from typing import List, Dict
from fastapi import APIRouter, HTTPException, Depends
from app.core.security import get_current_user
from app.schemas.itinerary import TripPlanRequest, ItineraryResponse
from app.services.ai_itinerary_service import ai_itinerary_service
from app.database.mongodb import db_manager

router = APIRouter()

# In-memory storage cache if MongoDB is offline
_in_memory_itineraries: Dict[str, ItineraryResponse] = {}

@router.post("/itineraries/generate", response_model=ItineraryResponse, tags=["Itineraries"])
async def generate_itinerary(
    req: TripPlanRequest,
    _current_user: Dict = Depends(get_current_user),
):
    """
    Generate an AI itinerary using Google Gemini API,
    or returns verified fallback plan with explicit is_demo=True if offline.
    """
    if not req.destination or not req.destination.strip():
        raise HTTPException(status_code=400, detail="Target destination must not be empty.")
    if req.budget_inr <= 0:
        raise HTTPException(status_code=400, detail="Target budget must be greater than 0.")
    if req.duration_days < 1:
        raise HTTPException(status_code=400, detail="Trip duration must be at least 1 day.")
    if req.traveller_count < 1:
        raise HTTPException(status_code=400, detail="At least 1 traveler must be specified.")

    try:
        itinerary = await ai_itinerary_service.generate_itinerary(req)

        # Store in MongoDB if available, otherwise in memory
        if db_manager.is_connected and db_manager.db is not None:
            await db_manager.db["itineraries"].insert_one(itinerary.model_dump())
        else:
            _in_memory_itineraries[itinerary.id] = itinerary

        return itinerary
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate itinerary: {str(e)}")

@router.get("/itineraries/{itinerary_id}", response_model=ItineraryResponse, tags=["Itineraries"])
async def get_itinerary(itinerary_id: str):
    if db_manager.is_connected and db_manager.db is not None:
        doc = await db_manager.db["itineraries"].find_one({"id": itinerary_id})
        if doc:
            doc.pop("_id", None)
            return ItineraryResponse(**doc)

    if itinerary_id in _in_memory_itineraries:
        return _in_memory_itineraries[itinerary_id]

    raise HTTPException(status_code=404, detail="Itinerary not found")

@router.get("/itineraries", response_model=List[ItineraryResponse], tags=["Itineraries"])
async def list_itineraries():
    if db_manager.is_connected and db_manager.db is not None:
        cursor = db_manager.db["itineraries"].find({}).sort("created_at", -1).limit(20)
        results = []
        async for doc in cursor:
            doc.pop("_id", None)
            results.append(ItineraryResponse(**doc))
        return results

    return list(_in_memory_itineraries.values())
