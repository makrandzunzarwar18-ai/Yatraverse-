from typing import Optional
from pydantic import BaseModel, Field

class BusinessListingCreate(BaseModel):
    business_name: str = Field(..., min_length=2)
    contact_person: str = Field(..., min_length=2)
    category: str = Field(...)
    city_or_district: str = Field(..., min_length=2)
    state: str = Field(..., min_length=2)
    email: str = Field(..., pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    contact_number: str = Field(..., min_length=8)
    description: str = Field(..., min_length=10)
    website_or_social: Optional[str] = None
    years_in_operation: Optional[int] = None
    gi_tagged_or_certified: Optional[bool] = False

class BusinessListingResponse(BaseModel):
    id: str
    status: str
    message: str
    created_at: str

class BusinessListingDetail(BusinessListingCreate):
    id: str
    status: str = "submitted"
    created_at: str
