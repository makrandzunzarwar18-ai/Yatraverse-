from typing import List, Dict, Optional
from pydantic import BaseModel, Field
from app.schemas.destination import DestinationSchema

class AdminLoginRequest(BaseModel):
    email: str = Field(..., pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$", description="Administrator email address")
    password: str = Field(..., min_length=4, description="Administrator password")

class AdminLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    admin_email: str
    name: str
    role: str = "admin"

class AdminProfile(BaseModel):
    email: str
    name: str
    role: str = "admin"
    is_authenticated: bool = True

class DashboardStats(BaseModel):
    total_destinations: int
    total_experiences: int
    hidden_gems_count: int
    total_reviews_logged: int
    destinations_by_region: Dict[str, int]
    destinations_by_state: Dict[str, int]
    recent_destinations: List[DestinationSchema]
    database_connected: bool
    mode: str

class AdminMessageResponse(BaseModel):
    success: bool
    message: str
    destination_slug: Optional[str] = None

