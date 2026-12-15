from fastapi import APIRouter
from app.core.config import settings
from app.database.mongodb import db_manager

router = APIRouter()

@router.get("/health", tags=["System"])
async def health_check():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT,
        "ai_provider": "Google Gemini",
        "gemini_model": settings.GEMINI_MODEL,
        "gemini_configured": bool(settings.GEMINI_API_KEY),
        "mongodb_connected": db_manager.is_connected,
        "demo_mode": settings.DEMO_MODE
    }
