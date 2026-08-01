"""MongoDB lifecycle and Beanie document registration."""

from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie

from core.config import settings
from models.listing import Listing
from models.order import Order
from models.user import User

mongo_client: AsyncIOMotorClient | None = None


async def connect_to_database() -> None:
    """Connect to MongoDB and register Beanie documents."""
    global mongo_client
    mongo_client = AsyncIOMotorClient(settings.mongodb_url)
    await mongo_client.admin.command("ping")
    await init_beanie(
        database=mongo_client[settings.mongodb_database],
        document_models=[User, Listing, Order],
    )


async def close_database_connection() -> None:
    """Close the MongoDB connection during application shutdown."""
    if mongo_client is not None:
        mongo_client.close()
