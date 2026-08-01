"""Escrow order document. Checkout financial calculation is added in Step 6."""

from enum import Enum

from beanie import Document, PydanticObjectId
from pydantic import BaseModel, ConfigDict, Field


class EscrowStatus(str, Enum):
    PENDING = "pending"
    LOCKED = "locked"
    IN_TRANSIT = "in_transit"
    SETTLED = "settled"


class OrderFinancials(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    base_material_cost: float = Field(ge=0, alias="baseMaterialCost")
    buyer_fee: float = Field(ge=0, alias="buyerFee")
    seller_commission: float = Field(ge=0, alias="sellerCommission")
    buyer_total: float = Field(ge=0, alias="buyerTotal")
    seller_payout: float = Field(ge=0, alias="sellerPayout")


class LogisticsDetails(BaseModel):
    status: str = "pending"
    estimated_distance_km: float | None = Field(default=None, alias="estimatedDistanceKm")


class Order(Document):
    model_config = ConfigDict(populate_by_name=True)

    listing_id: PydanticObjectId = Field(alias="listingId")
    buyer_id: PydanticObjectId = Field(alias="buyerId")
    seller_id: PydanticObjectId = Field(alias="sellerId")
    financials: OrderFinancials
    logistics: LogisticsDetails = Field(default_factory=LogisticsDetails)
    escrow_status: EscrowStatus = Field(default=EscrowStatus.PENDING, alias="escrowStatus")

    class Settings:
        name = "orders"


class OrderRead(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    listing_id: str = Field(alias="listingId")
    buyer_id: str = Field(alias="buyerId")
    seller_id: str = Field(alias="sellerId")
    financials: OrderFinancials
    logistics: LogisticsDetails
    escrow_status: EscrowStatus = Field(alias="escrowStatus")
