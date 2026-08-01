"""Shared value objects used by marketplace documents."""

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class GeoPoint(BaseModel):
    """MongoDB GeoJSON Point coordinate pair: [longitude, latitude]."""

    type: Literal["Point"] = "Point"
    coordinates: list[float] = Field(min_length=2, max_length=2)


class ESGMetrics(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    tons_diverted: float = Field(default=0, ge=0, alias="tonsDiverted")
    co2_saved_kg: float = Field(default=0, ge=0, alias="co2SavedKg")
    revenue_generated: float = Field(default=0, ge=0, alias="revenueGenerated")
