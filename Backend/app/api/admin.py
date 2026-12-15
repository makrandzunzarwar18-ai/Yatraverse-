import re
import uuid
from typing import List, Optional, Dict
from fastapi import APIRouter, HTTPException, Depends, Query, status
from app.core.config import settings
from app.core.security import verify_admin_credentials, create_access_token, get_current_admin
from app.schemas.admin import AdminLoginRequest, AdminLoginResponse, AdminProfile, DashboardStats, AdminMessageResponse
from app.schemas.destination import DestinationSchema, DestinationCreate, DestinationUpdate
from app.database.mongodb import db_manager
from app.database.seed_data import DESTINATIONS_SEED, EXPERIENCES_SEED

router = APIRouter()

def _slugify(text: str) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9]+", "-", text).strip("-").lower()
    return cleaned or f"dest-{uuid.uuid4().hex[:6]}"

# =========================================================================
# 1. ADMIN AUTHENTICATION
# =========================================================================

@router.post("/auth/login", response_model=AdminLoginResponse, tags=["Admin Auth"])
async def admin_login(creds: AdminLoginRequest):
    """
    Authenticate administrator with email and password, returning a signed JWT access token.
    """
    if not verify_admin_credentials(creds.email, creds.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid administrator credentials. Access denied."
        )

    token_payload = {
        "sub": creds.email.lower().strip(),
        "role": "admin",
        "name": settings.ADMIN_NAME
    }
    token = create_access_token(token_payload)

    return AdminLoginResponse(
        access_token=token,
        token_type="bearer",
        admin_email=creds.email.lower().strip(),
        name=settings.ADMIN_NAME,
        role="admin"
    )

@router.get("/auth/me", response_model=AdminProfile, tags=["Admin Auth"])
async def get_admin_me(current_admin: Dict = Depends(get_current_admin)):
    """
    Verify existing admin session token and return current admin identity.
    """
    return AdminProfile(
        email=current_admin.get("sub", settings.ADMIN_EMAIL),
        name=current_admin.get("name", settings.ADMIN_NAME),
        role=current_admin.get("role", "admin"),
        is_authenticated=True
    )

# =========================================================================
# 2. ADMIN DASHBOARD STATS
# =========================================================================

@router.get("/dashboard/stats", response_model=DashboardStats, tags=["Admin Dashboard"])
async def get_dashboard_stats(current_admin: Dict = Depends(get_current_admin)):
    """
    Real-time aggregated destination and experience statistics from MongoDB.
    """
    destinations: List[dict] = []

    if db_manager.is_connected and db_manager.db is not None:
        cursor = db_manager.db["destinations"].find({})
        async for doc in cursor:
            doc.pop("_id", None)
            destinations.append(doc)
    
    if not destinations:
        destinations = list(DESTINATIONS_SEED)

    # Calculate real-time stats
    total_dests = len(destinations)
    total_exps = len(EXPERIENCES_SEED)
    if db_manager.is_connected and db_manager.db is not None:
        try:
            total_exps = await db_manager.db["experiences"].count_documents({})
        except Exception:
            total_exps = len(EXPERIENCES_SEED)

    hidden_gems = sum(1 for d in destinations if d.get("is_hidden_gem"))
    total_reviews = sum(d.get("reviews_count", 0) for d in destinations)

    by_region: Dict[str, int] = {}
    by_state: Dict[str, int] = {}

    for d in destinations:
        reg = d.get("region", "Unassigned")
        st = d.get("state", "Unassigned")
        by_region[reg] = by_region.get(reg, 0) + 1
        by_state[st] = by_state.get(st, 0) + 1

    # Sort recent destinations
    recent = [DestinationSchema(**d) for d in destinations[:6]]

    return DashboardStats(
        total_destinations=total_dests,
        total_experiences=total_exps,
        hidden_gems_count=hidden_gems,
        total_reviews_logged=total_reviews,
        destinations_by_region=by_region,
        destinations_by_state=by_state,
        recent_destinations=recent,
        database_connected=db_manager.is_connected,
        mode="MongoDB Live Database" if db_manager.is_connected else "In-Memory Storage Mode"
    )

# =========================================================================
# 3. DESTINATION CRUD (PROTECTED)
# =========================================================================

@router.get("/destinations", response_model=List[DestinationSchema], tags=["Admin Destinations"])
async def admin_list_destinations(
    search: Optional[str] = Query(None),
    region: Optional[str] = Query(None),
    state: Optional[str] = Query(None),
    is_hidden_gem: Optional[bool] = Query(None),
    current_admin: Dict = Depends(get_current_admin)
):
    """
    List all destinations with administrative metadata and filters.
    """
    destinations: List[dict] = []

    if db_manager.is_connected and db_manager.db is not None:
        mongo_query = {}
        if region and region.lower() != "all":
            mongo_query["region"] = {"$regex": f"^{region}$", "$options": "i"}
        if state:
            mongo_query["state"] = {"$regex": f"^{state}$", "$options": "i"}
        if is_hidden_gem is not None:
            mongo_query["is_hidden_gem"] = is_hidden_gem
        if search and search.strip():
            kw = re.escape(search.strip())
            mongo_query["$or"] = [
                {"name": {"$regex": kw, "$options": "i"}},
                {"state": {"$regex": kw, "$options": "i"}},
                {"tagline": {"$regex": kw, "$options": "i"}},
            ]
        cursor = db_manager.db["destinations"].find(mongo_query)
        async for doc in cursor:
            doc.pop("_id", None)
            destinations.append(doc)
    else:
        for d in DESTINATIONS_SEED:
            if region and region.lower() != "all" and d.get("region", "").lower() != region.lower():
                continue
            if state and d.get("state", "").lower() != state.lower():
                continue
            if is_hidden_gem is not None and d.get("is_hidden_gem") != is_hidden_gem:
                continue
            if search and search.strip():
                s = search.lower()
                if not (s in d.get("name", "").lower() or s in d.get("state", "").lower() or s in d.get("tagline", "").lower()):
                    continue
            destinations.append(d)

    return [DestinationSchema(**d) for d in destinations]

@router.get("/destinations/{slug_or_id}", response_model=DestinationSchema, tags=["Admin Destinations"])
async def admin_get_destination(slug_or_id: str, current_admin: Dict = Depends(get_current_admin)):
    """
    Retrieve single destination record for editing.
    """
    clean_val = slug_or_id.strip().lower()

    if db_manager.is_connected and db_manager.db is not None:
        doc = await db_manager.db["destinations"].find_one({
            "$or": [
                {"slug": {"$regex": f"^{re.escape(clean_val)}$", "$options": "i"}},
                {"id": {"$regex": f"^{re.escape(clean_val)}$", "$options": "i"}}
            ]
        })
        if doc:
            doc.pop("_id", None)
            return DestinationSchema(**doc)

    found = next((d for d in DESTINATIONS_SEED if d.get("slug", "").lower() == clean_val or d.get("id", "").lower() == clean_val), None)
    if not found:
        raise HTTPException(status_code=404, detail=f"Destination '{slug_or_id}' not found.")
    return DestinationSchema(**found)

@router.post("/destinations", response_model=DestinationSchema, status_code=status.HTTP_201_CREATED, tags=["Admin Destinations"])
async def admin_create_destination(
    data: DestinationCreate,
    current_admin: Dict = Depends(get_current_admin)
):
    """
    Create a new destination in MongoDB.
    """
    # 1. Determine slug
    slug = (data.slug or _slugify(data.name)).strip().lower()

    # 2. Check for duplicate slug
    if db_manager.is_connected and db_manager.db is not None:
        existing = await db_manager.db["destinations"].find_one({"slug": slug})
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"A destination with slug '{slug}' already exists. Please choose a different title or slug."
            )
    else:
        if any(d.get("slug", "").lower() == slug for d in DESTINATIONS_SEED):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"A destination with slug '{slug}' already exists."
            )

    # 3. Build document
    dest_id = f"dest-{uuid.uuid4().hex[:8]}"
    doc = {
        "id": dest_id,
        "slug": slug,
        **data.model_dump()
    }
    doc["slug"] = slug  # ensure computed slug is stored

    # 4. Persist to MongoDB if active
    if db_manager.is_connected and db_manager.db is not None:
        try:
            to_insert = dict(doc)
            await db_manager.db["destinations"].insert_one(to_insert)
        except Exception as e:
            err_str = str(e).lower()
            if "duplicate key" in err_str or "e11000" in err_str:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail=f"A destination with slug '{slug}' already exists in MongoDB."
                )
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Database operation failed. Destination could not be saved: {str(e)}"
            )

    # 5. Always synchronize in-memory catalog
    DESTINATIONS_SEED.insert(0, doc)

    return DestinationSchema(**doc)

@router.put("/destinations/{slug_or_id}", response_model=DestinationSchema, tags=["Admin Destinations"])
async def admin_update_destination(
    slug_or_id: str,
    updates: DestinationUpdate,
    current_admin: Dict = Depends(get_current_admin)
):
    """
    Update an existing destination record.
    """
    clean_val = slug_or_id.strip().lower()
    update_data = {k: v for k, v in updates.model_dump().items() if v is not None}

    if not update_data:
        raise HTTPException(status_code=400, detail="No fields provided for update.")

    updated_doc: Optional[dict] = None

    if db_manager.is_connected and db_manager.db is not None:
        filter_query = {
            "$or": [
                {"slug": {"$regex": f"^{re.escape(clean_val)}$", "$options": "i"}},
                {"id": {"$regex": f"^{re.escape(clean_val)}$", "$options": "i"}}
            ]
        }
        res = await db_manager.db["destinations"].find_one_and_update(
            filter_query,
            {"$set": update_data},
            return_document=True
        )
        if res:
            res.pop("_id", None)
            updated_doc = res

    # Synchronize in-memory catalog
    for idx, d in enumerate(DESTINATIONS_SEED):
        if d.get("slug", "").lower() == clean_val or d.get("id", "").lower() == clean_val:
            DESTINATIONS_SEED[idx] = {**d, **update_data}
            if not updated_doc:
                updated_doc = DESTINATIONS_SEED[idx]
            break

    if not updated_doc:
        raise HTTPException(status_code=404, detail=f"Destination '{slug_or_id}' not found for update.")

    return DestinationSchema(**updated_doc)

@router.delete("/destinations/{slug_or_id}", response_model=AdminMessageResponse, tags=["Admin Destinations"])
async def admin_delete_destination(
    slug_or_id: str,
    current_admin: Dict = Depends(get_current_admin)
):
    """
    Delete a destination record permanently.
    """
    clean_val = slug_or_id.strip().lower()
    deleted = False

    if db_manager.is_connected and db_manager.db is not None:
        filter_query = {
            "$or": [
                {"slug": {"$regex": f"^{re.escape(clean_val)}$", "$options": "i"}},
                {"id": {"$regex": f"^{re.escape(clean_val)}$", "$options": "i"}}
            ]
        }
        res = await db_manager.db["destinations"].delete_one(filter_query)
        if res.deleted_count > 0:
            deleted = True

    # Remove from in-memory catalog
    before_len = len(DESTINATIONS_SEED)
    DESTINATIONS_SEED[:] = [
        d for d in DESTINATIONS_SEED 
        if not (d.get("slug", "").lower() == clean_val or d.get("id", "").lower() == clean_val)
    ]
    if len(DESTINATIONS_SEED) < before_len:
        deleted = True

    if not deleted:
        raise HTTPException(status_code=404, detail=f"Destination '{slug_or_id}' not found to delete.")

    return AdminMessageResponse(
        success=True,
        message=f"Destination '{slug_or_id}' has been permanently removed.",
        destination_slug=slug_or_id
    )

