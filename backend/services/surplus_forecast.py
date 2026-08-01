"""Lightweight cadence forecast for expected factory surplus uploads."""

from datetime import date, timedelta

import pandas as pd
from pydantic import BaseModel, ConfigDict, Field


class SurplusForecastRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    factory_id: str = Field(min_length=1, alias="factoryId")
    upload_dates: list[date] = Field(min_length=1, alias="uploadDates")


class SurplusForecast(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    factory_id: str = Field(alias="factoryId")
    predicted_upload_date: date = Field(alias="predictedUploadDate")
    average_cadence_days: int = Field(alias="averageCadenceDays")
    confidence: str


def forecast_next_surplus(payload: SurplusForecastRequest) -> SurplusForecast:
    """Predict the next upload from the median historical upload interval."""
    timeline = pd.Series(pd.to_datetime(payload.upload_dates)).sort_values().drop_duplicates()
    if len(timeline) < 2:
        cadence_days = 30
        confidence = "low"
    else:
        intervals = timeline.diff().dropna().dt.days
        cadence_days = max(1, round(float(intervals.median())))
        confidence = "high" if len(intervals) >= 4 else "medium"

    next_date = timeline.iloc[-1].date() + timedelta(days=cadence_days)
    return SurplusForecast(
        factoryId=payload.factory_id,
        predictedUploadDate=next_date,
        averageCadenceDays=cadence_days,
        confidence=confidence,
    )
