"""Mock index-led pricing for an industrial waste listing."""

from math import asin, cos, radians, sin, sqrt

from pydantic import BaseModel, ConfigDict, Field

from models.common import GeoPoint

MATERIAL_BASE_INDEX: dict[str, float] = {
    "aluminum": 1680.0,
    "copper": 7250.0,
    "plastic": 420.0,
    "paper": 115.0,
    "steel": 510.0,
    "e-waste": 950.0,
}


class PricingRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    material_category: str = Field(min_length=2, alias="materialCategory")
    quantity_tons: float = Field(gt=0, alias="quantityTons")
    seller_location: GeoPoint = Field(alias="sellerLocation")
    buyer_location: GeoPoint = Field(alias="buyerLocation")
    base_index: float | None = Field(default=None, gt=0, alias="baseIndex")


class PriceEstimate(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    base_index_per_ton: float = Field(alias="baseIndexPerTon")
    distance_km: float = Field(alias="distanceKm")
    distance_penalty_per_ton: float = Field(alias="distancePenaltyPerTon")
    recommended_price_per_ton: float = Field(alias="recommendedPricePerTon")
    estimated_listing_value: float = Field(alias="estimatedListingValue")


def _distance_km(first: GeoPoint, second: GeoPoint) -> float:
    longitude_1, latitude_1 = first.coordinates
    longitude_2, latitude_2 = second.coordinates
    latitude_delta = radians(latitude_2 - latitude_1)
    longitude_delta = radians(longitude_2 - longitude_1)
    a = sin(latitude_delta / 2) ** 2 + cos(radians(latitude_1)) * cos(
        radians(latitude_2)
    ) * sin(longitude_delta / 2) ** 2
    return 6371 * 2 * asin(sqrt(a))


def calculate_optimal_price(payload: PricingRequest) -> PriceEstimate:
    """Combine a material base index with a transparent transport-distance penalty."""
    base_index = payload.base_index or MATERIAL_BASE_INDEX.get(
        payload.material_category.casefold(), 500.0
    )
    distance_km = _distance_km(payload.seller_location, payload.buyer_location)
    distance_penalty = distance_km * 0.35
    recommended_price = base_index + distance_penalty
    return PriceEstimate(
        baseIndexPerTon=round(base_index, 2),
        distanceKm=round(distance_km, 2),
        distancePenaltyPerTon=round(distance_penalty, 2),
        recommendedPricePerTon=round(recommended_price, 2),
        estimatedListingValue=round(recommended_price * payload.quantity_tons, 2),
    )
