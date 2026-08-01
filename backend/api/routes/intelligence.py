"""FastAPI endpoints for WasteXchange's initial AI services."""

from fastapi import APIRouter

from models.listing import Listing
from models.user import User
from services.ai_matchmaker import (
    BuyerRequirements,
    MatchCandidate,
    MatchResult,
    find_knn_matches,
)
from services.pricing_engine import PriceEstimate, PricingRequest, calculate_optimal_price
from services.surplus_forecast import (
    SurplusForecast,
    SurplusForecastRequest,
    forecast_next_surplus,
)

router = APIRouter(prefix="/api/intelligence", tags=["AI Intelligence"])


@router.get("/status")
async def intelligence_status() -> dict[str, list[str]]:
    return {"services": ["knn-matchmaker", "surplus-forecast", "pricing-engine"]}


@router.post("/matchmaking", response_model=list[MatchResult])
async def matchmaking(payload: BuyerRequirements) -> list[MatchResult]:
    listings = await Listing.find(Listing.is_active == True).to_list()  # noqa: E712
    candidates: list[MatchCandidate] = []
    for listing in listings:
        seller = await User.get(listing.seller_id)
        if seller is None:
            continue
        candidates.append(
            MatchCandidate(
                listingId=str(listing.id),
                sellerId=str(listing.seller_id),
                materialCategory=listing.material_category,
                quantityTons=listing.quantity_tons,
                pricePerTon=listing.price_per_ton,
                purityPercent=listing.purity_percent,
                sellerLocation=seller.location,
                aiBadges=listing.ai_badges,
            )
        )
    return find_knn_matches(payload, candidates)


@router.post("/surplus-forecast", response_model=SurplusForecast)
async def surplus_forecast(payload: SurplusForecastRequest) -> SurplusForecast:
    return forecast_next_surplus(payload)


@router.post("/pricing", response_model=PriceEstimate)
async def pricing(payload: PricingRequest) -> PriceEstimate:
    return calculate_optimal_price(payload)
