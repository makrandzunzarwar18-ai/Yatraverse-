import sys
import logging
from pathlib import Path
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Ensure the Backend directory is always on sys.path regardless of where CMD is opened
_backend_root = str(Path(__file__).resolve().parent.parent)
if _backend_root not in sys.path:
    sys.path.insert(0, _backend_root)

from app.core.config import settings
from app.database.mongodb import db_manager
from app.api.health import router as health_router
from app.api.itineraries import router as itineraries_router
from app.api.destinations import router as destinations_router
from app.api.businesses import router as businesses_router
from app.api.admin import router as admin_router
from app.api.auth import router as auth_router

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger("yatraverse")

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing Yatraverse FastAPI Server...")
    await db_manager.connect()
    yield
    logger.info("Shutting down Yatraverse Server...")
    await db_manager.disconnect()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Backend API for Yatraverse — AI-Powered Integrated Tourism Platform with Google Gemini AI",
    lifespan=lifespan
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:[0-9]+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(health_router, prefix="/api")
app.include_router(itineraries_router, prefix="/api")
app.include_router(destinations_router, prefix="/api")
app.include_router(businesses_router, prefix="/api")
app.include_router(admin_router, prefix="/api/admin")
app.include_router(auth_router, prefix="/api/auth")

@app.get("/")
async def root():
    return {
        "message": "Welcome to Yatraverse API",
        "documentation": "/docs",
        "health": "/api/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.HOST, port=settings.PORT, reload=True, app_dir=_backend_root)
