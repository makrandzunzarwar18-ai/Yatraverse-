from typing import List, Optional
from pydantic import BaseModel, Field

class AttractionItem(BaseModel):
    name: str
    description: str
    entry_fee_inr: float = 0.0
    recommended_time: str = "Morning"

class DestinationSchema(BaseModel):
    id: str
    slug: str
    name: str
    state: str
    region: str
    tagline: str
    description: str
    hero_image: str
    gallery_images: List[str] = Field(default_factory=list)
    starting_budget_inr: float
    recommended_duration_days: int
    best_season: str
    categories: List[str] = Field(default_factory=list)
    is_hidden_gem: bool = False
    rating: float = 4.8
    reviews_count: int = 0
    highlights: List[str] = Field(default_factory=list)
    must_visit_attractions: List[AttractionItem] = Field(default_factory=list)
    local_food_highlights: List[str] = Field(default_factory=list)
    hidden_spots: List[str] = Field(default_factory=list)
    local_culture_note: str = ""
    verified_guides_count: int = 0

class DestinationCreate(BaseModel):
    name: str = Field(..., min_length=2, description="Destination title")
    slug: Optional[str] = Field(None, description="Unique URL slug. Auto-generated if omitted.")
    state: str = Field(..., min_length=2)
    region: str = Field(..., description="North, South, East, West, North-East, or Islands")
    tagline: str = Field(..., min_length=5)
    description: str = Field(..., min_length=15)
    hero_image: str = Field(..., min_length=5)
    gallery_images: List[str] = Field(default_factory=list)
    starting_budget_inr: float = Field(..., gt=0)
    recommended_duration_days: int = Field(..., ge=1)
    best_season: str = Field(..., min_length=3)
    categories: List[str] = Field(default_factory=list)
    is_hidden_gem: bool = False
    rating: float = Field(4.8, ge=1.0, le=5.0)
    reviews_count: int = Field(10, ge=0)
    highlights: List[str] = Field(default_factory=list)
    must_visit_attractions: List[AttractionItem] = Field(default_factory=list)
    local_food_highlights: List[str] = Field(default_factory=list)
    hidden_spots: List[str] = Field(default_factory=list)
    local_culture_note: str = ""
    verified_guides_count: int = Field(5, ge=0)

class DestinationUpdate(BaseModel):
    name: Optional[str] = None
    state: Optional[str] = None
    region: Optional[str] = None
    tagline: Optional[str] = None
    description: Optional[str] = None
    hero_image: Optional[str] = None
    gallery_images: Optional[List[str]] = None
    starting_budget_inr: Optional[float] = None
    recommended_duration_days: Optional[int] = None
    best_season: Optional[str] = None
    categories: Optional[List[str]] = None
    is_hidden_gem: Optional[bool] = None
    rating: Optional[float] = None
    reviews_count: Optional[int] = None
    highlights: Optional[List[str]] = None
    must_visit_attractions: Optional[List[AttractionItem]] = None
    local_food_highlights: Optional[List[str]] = None
    hidden_spots: Optional[List[str]] = None
    local_culture_note: Optional[str] = None
    verified_guides_count: Optional[int] = None

class ExperienceSchema(BaseModel):
    id: str
    slug: str
    title: str
    location: str
    state: str
    category: str
    short_description: str
    full_description: str
    image_url: str
    duration_hours: float
    indicative_cost_inr: float
    host_name: str
    host_badge: str
    highlights: List[str]
    what_is_included: List[str]
    practical_notes: str
