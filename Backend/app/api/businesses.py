import uuid
from datetime import datetime
from typing import List, Dict
from fastapi import APIRouter
from app.schemas.business import BusinessListingCreate, BusinessListingResponse, BusinessListingDetail
from app.database.mongodb import db_manager

router = APIRouter()

_in_memory_businesses: List[Dict] = []

@router.post("/businesses", response_model=BusinessListingResponse, tags=["Businesses"])
@router.post("/businesses/register", response_model=BusinessListingResponse, tags=["Businesses"])
async def register_business(data: BusinessListingCreate):
    """
    Register a local tourism partner business (homestay, guide, artisan).
    Persists submission in MongoDB with status 'submitted'.
    """
    sub_id = f"biz-{uuid.uuid4().hex[:8]}"
    created_at = datetime.utcnow().isoformat()
    record = {
        **data.model_dump(),
        "id": sub_id,
        "status": "submitted",
        "created_at": created_at
    }

    if db_manager.is_connected and db_manager.db is not None:
        to_insert = dict(record)
        await db_manager.db["businesses"].insert_one(to_insert)
    else:
        _in_memory_businesses.append(record)

    return BusinessListingResponse(
        id=sub_id,
        status="submitted",
        message="Thank you! Your business listing has been received and queued for community verification.",
        created_at=created_at
    )

@router.get("/businesses", response_model=List[BusinessListingDetail], tags=["Businesses"])
async def list_businesses():
    """
    Retrieve registered local tourism partner businesses.
    """
    if db_manager.is_connected and db_manager.db is not None:
        cursor = db_manager.db["businesses"].find({}).sort("created_at", -1).limit(50)
        results = []
        async for doc in cursor:
            doc.pop("_id", None)
            results.append(BusinessListingDetail(**doc))
        return results

    return [BusinessListingDetail(**b) for b in _in_memory_businesses]
