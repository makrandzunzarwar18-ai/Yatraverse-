from typing import List, Optional, Any
from pydantic import BaseModel, Field, model_validator

class TripPlanRequest(BaseModel):
    destination: str = Field(..., description="Target destination or region")
    budget_inr: float = Field(..., gt=0, description="Total target budget in INR")
    budget_scope: str = Field(default="group_total", description="group_total (default: combined for entire group) or per_person")
    currency: str = Field(default="INR", description="Currency code (e.g. INR)")
    duration_days: int = Field(..., ge=1, description="Duration of the trip in days")
    traveller_count: int = Field(default=3, ge=1, description="Total number of travelers")
    adults_count: int = Field(default=2, ge=0, description="Adult travelers aged 13-99")
    children_count: int = Field(default=1, ge=0, description="Child travelers aged 3-12")
    infants_count: int = Field(default=0, ge=0, description="Infant travelers aged 0-2")
    traveller_type: str = Field(default="family", description="solo, couple, family, friends, or group")
    interests: List[str] = Field(default_factory=list, description="List of travel interest topics")
    travel_style: str = Field(default="balanced", description="budget, balanced, or premium")
    departure_city: Optional[str] = None
    travel_month: Optional[str] = None
    custom_preferences: Optional[str] = None
    prioritize_peaceful: Optional[bool] = False
    include_local_food: Optional[bool] = False
    add_hiking: Optional[bool] = False
    support_homestays: Optional[bool] = False

    @model_validator(mode="before")
    @classmethod
    def calculate_total_travelers(cls, data: Any) -> Any:
        if isinstance(data, dict):
            adults = data.get("adults_count")
            children = data.get("children_count")
            infants = data.get("infants_count")
            if adults is not None or children is not None or infants is not None:
                a = adults if adults is not None else 2
                c = children if children is not None else 1
                inf = infants if infants is not None else 0
                data["adults_count"] = a
                data["children_count"] = c
                data["infants_count"] = inf
                data["traveller_count"] = max(1, a + c + inf)
            elif "traveller_count" in data and ("adults_count" not in data or data["adults_count"] is None):
                tc = data.get("traveller_count", 2)
                data["adults_count"] = tc
                data["children_count"] = 0
                data["infants_count"] = 0
        return data

class ActivityItem(BaseModel):
    time_slot: str = Field(..., description="morning, afternoon, or evening")
    title: str
    description: str
    location: str
    estimated_cost_inr: float
    duration_hours: float
    tags: List[str] = Field(default_factory=list)
    is_hidden_gem: bool = False
    is_verified: bool = True
    verification_source: Optional[str] = "database_verified"

class DayPlan(BaseModel):
    day_number: int
    theme: str
    date_label: Optional[str] = None
    activities: List[ActivityItem]
    day_budget_inr: float
    transit_tips: Optional[str] = None

class BudgetBreakdown(BaseModel):
    accommodation_inr: float
    food_inr: float
    local_transport_inr: float
    activities_and_entries_inr: float
    contingency_buffer_inr: float
    intercity_travel_inr: float = 0.0
    intercity_included: bool = False
    total_estimated_inr: float
    target_budget_inr: float
    variance_inr: float
    status: str
    budget_scope: str = "group_total"
    currency: str = "INR"
    per_person_estimated_inr: Optional[float] = None

class StaySuggestion(BaseModel):
    name: str
    type: str
    location: str
    price_per_night_inr: float
    rating: float = 4.8
    highlights: List[str] = Field(default_factory=list)
    image_url: str = "https://lh3.googleusercontent.com/aida-public/AB6AXuCo5Kpjufvbq2C7IProUadp8X_fAQyBq3T-C7O41wY3BYr7AFg-O0luB9ouVyTyFlnRyA9JhlJ4mDrN7x8BeTpXsS6ej_E-oE_zexqwaRKrE3s4qqzCZA3OeZ2Vh7YDTbdj4mTuxfl94YbZEuQfahcYe60HvNFqPP9L416bb5FgVI9ld0Xxfp1D307h06NCPF7tS3CvDsJKD5vUyVGJJlmfQ1-7fsv0p-FAgjJW90rHLhBfJ3g0_W0Q-g"
    is_local_partner: bool = True

class FoodSuggestion(BaseModel):
    dish_name: str
    category: str
    location_or_joint: str
    approx_cost_inr: float
    description: str
    is_vegetarian: bool = False

class RouteStop(BaseModel):
    stop_number: int
    name: str
    type: str
    distance_from_prev_km: Optional[float] = 0.0
    travel_time_mins: Optional[int] = 0

class ItineraryResponse(BaseModel):
    id: str
    title: str
    destination: str
    destination_slug: Optional[str] = None
    trip_summary: str
    duration_days: int
    traveller_count: int
    adults_count: Optional[int] = 2
    children_count: Optional[int] = 1
    infants_count: Optional[int] = 0
    traveller_type: str
    travel_style: str
    interests: List[str]
    budget: BudgetBreakdown
    budget_scope: str = "group_total"
    days: List[DayPlan]
    stays: List[StaySuggestion]
    food_trails: List[FoodSuggestion]
    hidden_gems: List[str]
    route_stops: List[RouteStop]
    practical_tips: List[str]
    is_demo: bool = False
    destination_grounded: bool = True
    verified_attractions_count: int = 0
    created_at: str
    generation_source: str = "gemini"
