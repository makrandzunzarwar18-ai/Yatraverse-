from typing import List, Optional, Literal
from pydantic import BaseModel, Field


class UserSignupRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=150)
    password: str = Field(..., min_length=6, max_length=128)


class UserLoginRequest(BaseModel):
    email: str = Field(..., min_length=5, max_length=150)
    password: str = Field(..., min_length=1, max_length=128)


class UserProfileResponse(BaseModel):
    id: str
    name: str
    email: str
    role: str = "user"
    is_active: bool = True
    is_guest: bool = False
    avatar_url: Optional[str] = None
    preferred_destinations: List[str] = []
    travel_interests: List[str] = []
    preferred_style: Literal["budget", "balanced", "premium"] = "balanced"
    created_at: str
    last_login: Optional[str] = None


class UserAuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserProfileResponse


class UserProfileUpdateRequest(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    preferred_style: Optional[Literal["budget", "balanced", "premium"]] = None
    preferred_destinations: Optional[List[str]] = None
    travel_interests: Optional[List[str]] = None
