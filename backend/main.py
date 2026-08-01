from contextlib import asynccontextmanager

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from api.routes.auth import router as auth_router
from api.routes.intelligence import router as intelligence_router
from api.routes.marketplace import router as marketplace_router
from core.database import close_database_connection, connect_to_database
from core.config import settings


@asynccontextmanager
async def lifespan(_: FastAPI):
    await connect_to_database()
    yield
    await close_database_connection()


app = FastAPI(
    title="WasteXchange API",
    version="0.1.0",
    description="Enterprise B2B industrial waste marketplace API.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(settings.cors_origins),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(intelligence_router)
app.include_router(marketplace_router)


@app.get("/health", tags=["Health"])
async def health_check() -> dict[str, str]:
    """Return the service health state."""
    return {"status": "ok", "service": "wastexchange-api"}


@app.websocket("/ws/guidance")
async def guidance_websocket(websocket: WebSocket) -> None:
    """Provide lightweight real-time marketplace guidance for the frontend chatbot."""
    await websocket.accept()
    await websocket.send_json(
        {
            "role": "assistant",
            "content": "Hi! I can help with listings, material quality, escrow, and logistics.",
        }
    )
    try:
        while True:
            message = (await websocket.receive_text()).strip().casefold()
            if "e-waste" in message or "ewaste" in message:
                response = "Select E-Waste, enter the available tonnage and purity, then upload your compliance documentation for verification."
            elif "upload" in message or "listing" in message:
                response = "Open Seller Dashboard, select Upload Listing, add quantity, purity, and price per ton, then publish for verification."
            elif "escrow" in message or "payment" in message:
                response = "Buyers fund the base cost plus a 2.5% platform fee. Funds remain in escrow until confirmed delivery; seller payout reflects a 3% commission."
            elif "logistics" in message or "delivery" in message:
                response = "After escrow is locked, track the route from Locked to Transit to Settled in the order logistics panel."
            else:
                response = "I can guide you through listing surplus, buying material, escrow, and delivery. What would you like to do?"
            await websocket.send_json({"role": "assistant", "content": response})
    except WebSocketDisconnect:
        return
