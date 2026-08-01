"""Role-protected marketplace, dashboards, and escrow actions."""

from decimal import Decimal, ROUND_HALF_UP

from beanie import PydanticObjectId
from fastapi import APIRouter, Depends, HTTPException, status
from pymongo import ReturnDocument

from api.dependencies import require_role
from models.listing import Listing, ListingCreate, ListingRead
from models.order import EscrowStatus, LogisticsDetails, Order, OrderFinancials, OrderRead
from models.user import User, UserRole

router = APIRouter(prefix="/api", tags=["Marketplace"])


def listing_to_read(listing: Listing) -> ListingRead:
    return ListingRead(
        id=str(listing.id),
        sellerId=str(listing.seller_id),
        materialCategory=listing.material_category,
        purityPercent=listing.purity_percent,
        quantityTons=listing.quantity_tons,
        pricePerTon=listing.price_per_ton,
        aiBadges=listing.ai_badges,
        isActive=listing.is_active,
    )


def order_to_read(order: Order) -> OrderRead:
    return OrderRead(
        id=str(order.id),
        listingId=str(order.listing_id),
        buyerId=str(order.buyer_id),
        sellerId=str(order.seller_id),
        financials=order.financials,
        logistics=order.logistics,
        escrowStatus=order.escrow_status,
    )


@router.get("/listings", response_model=list[ListingRead])
async def get_active_listings() -> list[ListingRead]:
    """Return active marketplace inventory for buyer discovery."""
    listings = await Listing.find(Listing.is_active == True).to_list()  # noqa: E712
    return [listing_to_read(listing) for listing in listings]


@router.post("/listings", response_model=ListingRead, status_code=status.HTTP_201_CREATED)
async def create_listing(
    payload: ListingCreate,
    seller: User = Depends(require_role(UserRole.SELLER)),
) -> ListingRead:
    listing = Listing(sellerId=seller.id, **payload.model_dump(by_alias=True))
    await listing.insert()
    return listing_to_read(listing)


@router.get("/dashboard/seller/inventory", response_model=list[ListingRead])
async def get_seller_inventory(
    seller: User = Depends(require_role(UserRole.SELLER)),
) -> list[ListingRead]:
    listings = await Listing.find(Listing.seller_id == seller.id).to_list()
    return [listing_to_read(listing) for listing in listings]


@router.get("/dashboard/buyer/orders", response_model=list[OrderRead])
async def get_buyer_orders(
    buyer: User = Depends(require_role(UserRole.BUYER)),
) -> list[OrderRead]:
    orders = await Order.find(Order.buyer_id == buyer.id).to_list()
    return [order_to_read(order) for order in orders]


@router.post("/orders/checkout/{listing_id}", response_model=OrderRead, status_code=status.HTTP_201_CREATED)
async def create_escrow_order(
    listing_id: PydanticObjectId,
    buyer: User = Depends(require_role(UserRole.BUYER)),
) -> OrderRead:
    """Lock an active listing and create the escrow ledger entry atomically."""
    candidate = await Listing.get(listing_id)
    if candidate is not None and candidate.seller_id == buyer.id:
        raise HTTPException(status_code=400, detail="Buyers cannot purchase their own listing")
    listing_document = await Listing.get_pymongo_collection().find_one_and_update(
        {"_id": listing_id, "is_active": True},
        {"$set": {"is_active": False}},
        return_document=ReturnDocument.AFTER,
    )
    if listing_document is None:
        raise HTTPException(status_code=409, detail="Listing is unavailable or already locked")

    listing = Listing.model_validate(listing_document)
    base_cost = (
        Decimal(str(listing.quantity_tons)) * Decimal(str(listing.price_per_ton))
    ).quantize(Decimal("0.01"), ROUND_HALF_UP)
    buyer_fee = (base_cost * Decimal("0.025")).quantize(Decimal("0.01"), ROUND_HALF_UP)
    seller_commission = (base_cost * Decimal("0.03")).quantize(Decimal("0.01"), ROUND_HALF_UP)
    financials = OrderFinancials(
        baseMaterialCost=float(base_cost),
        buyerFee=float(buyer_fee),
        sellerCommission=float(seller_commission),
        buyerTotal=float((base_cost + buyer_fee).quantize(Decimal("0.01"), ROUND_HALF_UP)),
        sellerPayout=float((base_cost - seller_commission).quantize(Decimal("0.01"), ROUND_HALF_UP)),
    )
    order = Order(
        listingId=listing.id,
        buyerId=buyer.id,
        sellerId=listing.seller_id,
        financials=financials,
        logistics=LogisticsDetails(status="locked"),
        escrowStatus=EscrowStatus.LOCKED,
    )
    try:
        await order.insert()
    except Exception:
        await Listing.get_pymongo_collection().update_one(
            {"_id": listing_id, "is_active": False}, {"$set": {"is_active": True}}
        )
        raise
    return order_to_read(order)
