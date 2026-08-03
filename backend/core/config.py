"""Environment-backed application settings."""

from dataclasses import dataclass
from os import getenv
from dotenv import load_dotenv

load_dotenv()


@dataclass(frozen=True)
class Settings:
    mongodb_url: str = getenv("MONGODB_URL", "mongodb://localhost:27017")
    mongodb_database: str = getenv("MONGODB_DATABASE", "wastexchange")
    jwt_secret_key: str = getenv(
        "JWT_SECRET_KEY",
        "",
    )
    jwt_algorithm: str = getenv("JWT_ALGORITHM", "HS256")
    jwt_access_token_expire_minutes: int = int(
        getenv("JWT_ACCESS_TOKEN_EXPIRE_MINUTES", "60")
    )
    cors_origins: tuple[str, ...] = tuple(
        origin.strip()
        for origin in getenv(
            "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
        ).split(",")
        if origin.strip()
    )


settings = Settings()

if not settings.jwt_secret_key:
    raise RuntimeError("Set JWT_SECRET_KEY in backend/.env before starting the API")
