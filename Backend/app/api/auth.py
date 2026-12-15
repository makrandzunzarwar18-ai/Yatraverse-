import re
import uuid
from datetime import datetime, timezone
from typing import Dict
from fastapi import APIRouter, HTTPException, Depends, status
from pymongo.errors import DuplicateKeyError

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
)
from app.database.mongodb import db_manager
from app.schemas.auth import (
    UserSignupRequest,
    UserLoginRequest,
    UserProfileResponse,
    UserAuthResponse,
    UserProfileUpdateRequest,
)

router = APIRouter()

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
DEFAULT_AVATAR = (
    "https://lh3.googleusercontent.com/aida-public/"
    "AB6AXuCUbsI9DaDne3OJ63enzaL4UiNMAOswj5y4qcvlfOcJ0fx94mhPc5Tm03yrpzYa-3QFZl-1htXKjdl5ZIv9M-6KKnCALus7PtSE3Ord4YT3a0i92sbSs-Gar_emtJguukCoTu5bzGfk1ka--FmHTCNs-t3o6To2vY9zxxQqeu3rQWBFuNrf9-84HSno7e_kp-PIZQ7UWfcr-q7-oyLvT-VJFGNgyIjFR_sOduxm291PJv3IU_ckeHSS7w"
)


def _to_profile_response(doc: dict) -> UserProfileResponse:
    return UserProfileResponse(
        id=doc["id"],
        name=doc["name"],
        email=doc["email"],
        role=doc.get("role", "user"),
        is_active=doc.get("is_active", True),
        is_guest=False,
        avatar_url=doc.get("avatar_url") or DEFAULT_AVATAR,
        preferred_destinations=doc.get("preferred_destinations", []),
        travel_interests=doc.get("travel_interests", []),
        preferred_style=doc.get("preferred_style", "balanced"),
        created_at=doc.get("created_at", datetime.now(timezone.utc).isoformat()),
        last_login=doc.get("last_login"),
    )


@router.post("/signup", response_model=UserAuthResponse, status_code=status.HTTP_201_CREATED, tags=["User Auth"])
async def user_signup(payload: UserSignupRequest):
    """
    Register a new user in MongoDB with PBKDF2-HMAC-SHA256 hashed password and issue a JWT token.
    """
    if not db_manager.is_connected or db_manager.db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is currently unavailable. Please try again shortly.",
        )

    clean_name = payload.name.strip()
    clean_email = payload.email.strip().lower()

    if len(clean_name) < 2:
        raise HTTPException(status_code=400, detail="Full name must be at least 2 characters.")
    if not EMAIL_REGEX.match(clean_email):
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")
    if len(payload.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters long.")

    existing = await db_manager.db["users"].find_one({"email": clean_email})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists. Please log in instead.",
        )

    user_id = f"user-{uuid.uuid4().hex[:12]}"
    now_iso = datetime.now(timezone.utc).isoformat()
    user_doc = {
        "id": user_id,
        "name": clean_name,
        "email": clean_email,
        "password_hash": hash_password(payload.password),
        "role": "user",
        "is_active": True,
        "avatar_url": DEFAULT_AVATAR,
        "preferred_destinations": [],
        "travel_interests": [],
        "preferred_style": "balanced",
        "created_at": now_iso,
        "last_login": now_iso,
    }

    try:
        insert_res = await db_manager.db["users"].insert_one(dict(user_doc))
        if not insert_res.acknowledged or not insert_res.inserted_id:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database did not acknowledge user registration.",
            )
    except DuplicateKeyError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists. Please log in instead.",
        )
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to persist user account in MongoDB: {str(exc)}",
        )

    token = create_access_token({
        "sub": user_id,
        "email": clean_email,
        "name": clean_name,
        "role": "user",
    })

    return UserAuthResponse(
        access_token=token,
        token_type="bearer",
        user=_to_profile_response(user_doc),
    )


@router.post("/login", response_model=UserAuthResponse, tags=["User Auth"])
async def user_login(payload: UserLoginRequest):
    """
    Authenticate an existing user against MongoDB using hashed password verification.
    """
    if not db_manager.is_connected or db_manager.db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is currently unavailable. Please try again shortly.",
        )

    clean_email = payload.email.strip().lower()
    if not EMAIL_REGEX.match(clean_email):
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")

    user_doc = await db_manager.db["users"].find_one({"email": clean_email})
    if not user_doc or not verify_password(payload.password, user_doc.get("password_hash", "")):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password. Please check your credentials and try again.",
        )

    if not user_doc.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This user account is inactive. Please contact support.",
        )

    last_login_iso = datetime.now(timezone.utc).isoformat()
    await db_manager.db["users"].update_one(
        {"id": user_doc["id"]},
        {"$set": {"last_login": last_login_iso}},
    )
    user_doc["last_login"] = last_login_iso

    token = create_access_token({
        "sub": user_doc["id"],
        "email": user_doc["email"],
        "name": user_doc["name"],
        "role": "user",
    })

    return UserAuthResponse(
        access_token=token,
        token_type="bearer",
        user=_to_profile_response(user_doc),
    )


@router.get("/me", response_model=UserProfileResponse, tags=["User Auth"])
async def get_user_me(current_user: Dict = Depends(get_current_user)):
    """
    Validate user session JWT and return the latest user profile from MongoDB.
    """
    if not db_manager.is_connected or db_manager.db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is currently unavailable.",
        )

    user_doc = await db_manager.db["users"].find_one({"id": current_user.get("sub")})
    if not user_doc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account not found. Please log in again.",
        )
    if not user_doc.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This user account is inactive.",
        )

    return _to_profile_response(user_doc)


@router.put("/profile", response_model=UserProfileResponse, tags=["User Auth"])
async def update_user_profile(
    updates: UserProfileUpdateRequest,
    current_user: Dict = Depends(get_current_user),
):
    """
    Update authenticated user profile preferences in MongoDB.
    """
    if not db_manager.is_connected or db_manager.db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is currently unavailable.",
        )

    update_fields = {k: v for k, v in updates.model_dump(exclude_unset=True).items() if v is not None}
    if "name" in update_fields:
        update_fields["name"] = update_fields["name"].strip()

    if update_fields:
        await db_manager.db["users"].update_one(
            {"id": current_user.get("sub")},
            {"$set": update_fields},
        )

    user_doc = await db_manager.db["users"].find_one({"id": current_user.get("sub")})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found.")

    return _to_profile_response(user_doc)


@router.post("/logout", tags=["User Auth"])
async def user_logout():
    return {"message": "Logged out successfully"}
