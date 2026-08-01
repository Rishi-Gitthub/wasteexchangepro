"""KNN-based matching for a buyer's industrial-material requirements."""

from math import asin, cos, radians, sin, sqrt

from pydantic import BaseModel, ConfigDict, Field
from sklearn.neighbors import NearestNeighbors

from models.common import GeoPoint


class BuyerRequirements(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    material_category: str = Field(min_length=2, alias="materialCategory")
    volume_tons: float = Field(gt=0, alias="volumeTons")
    location: GeoPoint
    max_results: int = Field(default=10, ge=1, le=50, alias="maxResults")


class MatchCandidate(BaseModel):
    listing_id: str = Field(alias="listingId")
    seller_id: str = Field(alias="sellerId")
    material_category: str = Field(alias="materialCategory")
    quantity_tons: float = Field(alias="quantityTons")
    price_per_ton: float = Field(alias="pricePerTon")
    purity_percent: float = Field(alias="purityPercent")
    seller_location: GeoPoint = Field(alias="sellerLocation")
    ai_badges: list[str] = Field(default_factory=list, alias="aiBadges")


class MatchResult(MatchCandidate):
    match_score: float = Field(alias="matchScore")
    distance_km: float = Field(alias="distanceKm")


def _haversine_km(first: GeoPoint, second: GeoPoint) -> float:
    longitude_1, latitude_1 = first.coordinates
    longitude_2, latitude_2 = second.coordinates
    delta_latitude = radians(latitude_2 - latitude_1)
    delta_longitude = radians(longitude_2 - longitude_1)
    a = sin(delta_latitude / 2) ** 2 + cos(radians(latitude_1)) * cos(
        radians(latitude_2)
    ) * sin(delta_longitude / 2) ** 2
    return 6371 * 2 * asin(sqrt(a))


def find_knn_matches(
    requirements: BuyerRequirements, candidates: list[MatchCandidate]
) -> list[MatchResult]:
    """Return same-material listings ordered by KNN proximity.

    Feature scaling keeps listing volume and GeoJSON coordinates comparable. This
    deterministic baseline can later be replaced by a trained marketplace model.
    """
    material_matches = [
        candidate
        for candidate in candidates
        if candidate.material_category.casefold() == requirements.material_category.casefold()
        and candidate.quantity_tons >= requirements.volume_tons
    ]
    if not material_matches:
        return []

    def feature_vector(volume: float, point: GeoPoint) -> list[float]:
        longitude, latitude = point.coordinates
        return [volume / 1000, longitude / 180, latitude / 90]

    neighbor_count = min(requirements.max_results, len(material_matches))
    model = NearestNeighbors(n_neighbors=neighbor_count, metric="euclidean")
    model.fit(
        [
            feature_vector(candidate.quantity_tons, candidate.seller_location)
            for candidate in material_matches
        ]
    )
    distances, indices = model.kneighbors(
        [feature_vector(requirements.volume_tons, requirements.location)]
    )

    results: list[MatchResult] = []
    for rank, (distance, index) in enumerate(zip(distances[0], indices[0], strict=True)):
        candidate = material_matches[index]
        badges = list(candidate.ai_badges)
        if rank == 0 and "Best Match" not in badges:
            badges.append("Best Match")
        result_data = candidate.model_dump(by_alias=True)
        result_data["aiBadges"] = badges
        result_data["matchScore"] = round(max(0, 100 - distance * 100), 2)
        result_data["distanceKm"] = round(
            _haversine_km(requirements.location, candidate.seller_location), 2
        )
        results.append(
            MatchResult(**result_data)
        )
    return results
