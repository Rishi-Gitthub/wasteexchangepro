"""User document and authentication schemas."""

from enum import Enum

from beanie import Document, Indexed
from pydantic import BaseModel, ConfigDict, Field

from models.common import ESGMetrics, GeoPoint


class UserRole(str, Enum):
    BUYER = "Buyer"
    SELLER = "Seller"


class User(Document):
    model_config = ConfigDict(populate_by_name=True)

    company_name: str = Field(min_length=2, alias="companyName")
    email: Indexed(str, unique=True)
    role: UserRole
    gst_number: str = Field(min_length=5, alias="gstNumber")
    location: GeoPoint
    esg_metrics: ESGMetrics = Field(default_factory=ESGMetrics, alias="esgMetrics")
    password_hash: str = Field(exclude=True)

    class Settings:
        name = "users"


class UserRegister(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    company_name: str = Field(min_length=2, alias="companyName")
    email: str = Field(pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    password: str = Field(min_length=8, max_length=128)
    role: UserRole
    gst_number: str = Field(min_length=5, alias="gstNumber")
    location: GeoPoint


class UserLogin(BaseModel):
    email: str
    password: str


class UserRead(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    company_name: str = Field(alias="companyName")
    email: str
    role: UserRole
    gst_number: str = Field(alias="gstNumber")
    location: GeoPoint
    esg_metrics: ESGMetrics = Field(alias="esgMetrics")


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
