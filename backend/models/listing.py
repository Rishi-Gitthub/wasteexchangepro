"""Industrial material listing document and payload schemas."""

from beanie import Document, PydanticObjectId
from pydantic import BaseModel, ConfigDict, Field


class Listing(Document):
    model_config = ConfigDict(populate_by_name=True)

    seller_id: PydanticObjectId = Field(alias="sellerId")
    material_category: str = Field(min_length=2, alias="materialCategory")
    purity_percent: float = Field(ge=0, le=100, alias="purityPercent")
    quantity_tons: float = Field(gt=0, alias="quantityTons")
    price_per_ton: float = Field(gt=0, alias="pricePerTon")
    ai_badges: list[str] = Field(default_factory=list, alias="aiBadges")
    is_active: bool = Field(default=True, alias="isActive")

    class Settings:
        name = "listings"


class ListingCreate(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    material_category: str = Field(min_length=2, alias="materialCategory")
    purity_percent: float = Field(ge=0, le=100, alias="purityPercent")
    quantity_tons: float = Field(gt=0, alias="quantityTons")
    price_per_ton: float = Field(gt=0, alias="pricePerTon")


class ListingRead(ListingCreate):
    id: str
    seller_id: str = Field(alias="sellerId")
    ai_badges: list[str] = Field(alias="aiBadges")
    is_active: bool = Field(alias="isActive")
