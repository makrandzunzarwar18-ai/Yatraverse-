import os
from pathlib import Path
from typing import List
from pydantic_settings import BaseSettings
from dotenv import load_dotenv

# Search and load .env from Backend folder and root workspace folder
_root_dir = Path(__file__).resolve().parent.parent.parent
load_dotenv(_root_dir / ".env")
load_dotenv(_root_dir / "Backend" / ".env")
load_dotenv()

class Settings(BaseSettings):
    PROJECT_NAME: str = "Yatraverse API"
    VERSION: str = "1.0.0"
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    PORT: int = int(os.getenv("PORT", "8000"))
    HOST: str = os.getenv("HOST", "127.0.0.1")
    CORS_ORIGINS: List[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "http://127.0.0.1:8000"
    ]

    # Google Gemini AI Settings
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    GEMINI_MODEL: str = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")

    # MongoDB Settings
    MONGODB_URI: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017/yatraverse")
    MONGODB_DB_NAME: str = os.getenv("MONGODB_DB_NAME", "yatraverse")

    # Explicit Demo Mode
    DEMO_MODE: bool = os.getenv("DEMO_MODE", "true").lower() in ("true", "1", "yes")

    # Admin Authentication & Security
    ADMIN_EMAIL: str = os.getenv("ADMIN_EMAIL", "admin@yatraverse.com")
    ADMIN_PASSWORD: str = os.getenv("ADMIN_PASSWORD", "Admin@Yatraverse2026")
    ADMIN_NAME: str = os.getenv("ADMIN_NAME", "Yatraverse Chief Administrator")
    JWT_SECRET: str = os.getenv("JWT_SECRET", "yatraverse-secure-admin-jwt-key-2026-production")
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_HOURS: int = 24

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
