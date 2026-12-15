import re
from typing import List, Optional, Dict
from fastapi import APIRouter, HTTPException, Query, Depends, status
from app.schemas.destination import DestinationSchema, ExperienceSchema, DestinationCreate, DestinationUpdate
from app.core.security import get_current_admin
from app.database.mongodb import db_manager
from app.database.seed_data import DESTINATIONS_SEED, EXPERIENCES_SEED

router = APIRouter()

@router.get("/destinations", response_model=List[DestinationSchema], tags=["Destinations"])
async def list_destinations(
    region: Optional[str] = Query(None, description="Filter by geographic region: North, South, West, East, North-East"),
    state: Optional[str] = Query(None, description="Filter by Indian State/UT"),
    is_hidden_gem: Optional[bool] = Query(None, description="Filter only hidden gems"),
    category: Optional[str] = Query(None, description="Filter by category"),
    search: Optional[str] = Query(None, description="Search keyword in name, state, tagline, description")
):
    """
    Retrieve destinations from MongoDB database with full search & filtering support,
    falling back to verified benchmark dataset if database is offline.
    """
    if db_manager.is_connected and db_manager.db is not None:
        mongo_query = {}
        if region and region.lower() != "all":
            mongo_query["region"] = {"$regex": f"^{region}$", "$options": "i"}
        if state:
            mongo_query["state"] = {"$regex": f"^{state}$", "$options": "i"}
        if is_hidden_gem is not None:
            mongo_query["is_hidden_gem"] = is_hidden_gem
        if category and category.lower() != "all":
            mongo_query["categories"] = {"$regex": category, "$options": "i"}
        if search and search.strip():
            kw = re.escape(search.strip())
            mongo_query["$or"] = [
                {"name": {"$regex": kw, "$options": "i"}},
                {"state": {"$regex": kw, "$options": "i"}},
                {"tagline": {"$regex": kw, "$options": "i"}},
                {"description": {"$regex": kw, "$options": "i"}}
            ]

        cursor = db_manager.db["destinations"].find(mongo_query)
        docs = []
        async for doc in cursor:
            doc.pop("_id", None)
            docs.append(DestinationSchema(**doc))

        if docs or mongo_query:
            return docs

    # In-memory fallback
    results = []
    for d in DESTINATIONS_SEED:
        if region and region.lower() != "all" and d["region"].lower() != region.lower():
            continue
        if state and d["state"].lower() != state.lower():
            continue
        if is_hidden_gem is not None and d["is_hidden_gem"] != is_hidden_gem:
            continue
        if category and category.lower() != "all" and not any(category.lower() in c.lower() for c in d["categories"]):
            continue
        if search and search.strip():
            s = search.lower()
            if not (s in d["name"].lower() or s in d["state"].lower() or s in d["tagline"].lower() or s in d["description"].lower()):
                continue
        results.append(DestinationSchema(**d))

    return results

@router.get("/destinations/{slug}", response_model=DestinationSchema, tags=["Destinations"])
async def get_destination(slug: str):
    """
    Retrieve single destination by slug.
    """
    slug_clean = slug.strip().lower()

    if db_manager.is_connected and db_manager.db is not None:
        doc = await db_manager.db["destinations"].find_one({"slug": {"$regex": f"^{re.escape(slug_clean)}$", "$options": "i"}})
        if doc:
            doc.pop("_id", None)
            return DestinationSchema(**doc)

    found = next((d for d in DESTINATIONS_SEED if d["slug"].lower() == slug_clean), None)
    if not found:
        raise HTTPException(status_code=404, detail="Destination not found")
    return DestinationSchema(**found)

@router.post("/destinations", response_model=DestinationSchema, status_code=status.HTTP_201_CREATED, tags=["Destinations"])
async def create_destination(data: DestinationCreate, current_admin: Dict = Depends(get_current_admin)):
    """
    Create a new destination record. Protected by admin role.
    """
    from app.api.admin import admin_create_destination
    return await admin_create_destination(data=data, current_admin=current_admin)

@router.put("/destinations/{slug}", response_model=DestinationSchema, tags=["Destinations"])
async def update_destination(slug: str, updates: DestinationUpdate, current_admin: Dict = Depends(get_current_admin)):
    """
    Update an existing destination record. Protected by admin role.
    """
    from app.api.admin import admin_update_destination
    return await admin_update_destination(slug_or_id=slug, updates=updates, current_admin=current_admin)

@router.delete("/destinations/{slug}", tags=["Destinations"])
async def delete_destination(slug: str, current_admin: Dict = Depends(get_current_admin)):
    """
    Delete a destination record permanently. Protected by admin role.
    """
    from app.api.admin import admin_delete_destination
    return await admin_delete_destination(slug_or_id=slug, current_admin=current_admin)

@router.get("/experiences", response_model=List[ExperienceSchema], tags=["Experiences"])
async def list_experiences(
    category: Optional[str] = Query(None, description="Filter by experience category"),
    search: Optional[str] = Query(None, description="Search keyword in title, location, host")
):
    """
    Retrieve local artisan and guided experiences from MongoDB.
    """
    if db_manager.is_connected and db_manager.db is not None:
        mongo_query = {}
        if category and category.lower() != "all":
            mongo_query["category"] = {"$regex": f"^{category}$", "$options": "i"}
        if search and search.strip():
            kw = re.escape(search.strip())
            mongo_query["$or"] = [
                {"title": {"$regex": kw, "$options": "i"}},
                {"location": {"$regex": kw, "$options": "i"}},
                {"host_name": {"$regex": kw, "$options": "i"}},
                {"short_description": {"$regex": kw, "$options": "i"}}
            ]

        cursor = db_manager.db["experiences"].find(mongo_query)
        docs = []
        async for doc in cursor:
            doc.pop("_id", None)
            docs.append(ExperienceSchema(**doc))

        if docs or mongo_query:
            return docs

    # In-memory fallback
    results = []
    for e in EXPERIENCES_SEED:
        if category and category.lower() != "all" and e["category"].lower() != category.lower():
            continue
        if search and search.strip():
            s = search.lower()
            if not (s in e["title"].lower() or s in e["location"].lower() or s in e["host_name"].lower()):
                continue
        results.append(ExperienceSchema(**e))

    return results

@router.get("/experiences/{slug}", response_model=ExperienceSchema, tags=["Experiences"])
async def get_experience(slug: str):
    """
    Retrieve single experience by slug.
    """
    slug_clean = slug.strip().lower()

    if db_manager.is_connected and db_manager.db is not None:
        doc = await db_manager.db["experiences"].find_one({"slug": {"$regex": f"^{slug_clean}$", "$options": "i"}})
        if doc:
            doc.pop("_id", None)
            return ExperienceSchema(**doc)

    found = next((e for e in EXPERIENCES_SEED if e["slug"].lower() == slug_clean), None)
    if not found:
        raise HTTPException(status_code=404, detail="Experience not found")
    return ExperienceSchema(**found)
