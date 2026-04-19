from fastapi import APIRouter, HTTPException
from app.schemas.user_schema import ProfileData
from app.database import db

router = APIRouter()
profiles_collection = db.get_collection("profiles")

@router.get("/{username}")
async def get_profile(username: str):
    profile = await profiles_collection.find_one({"username": username})
    if not profile:
        return {"username": username, "age": "", "gender": "", "blood_group": "", "weight": "", "allergies": ""}
    profile["_id"] = str(profile["_id"])
    return profile

@router.put("/")
async def update_profile(profile: ProfileData):
    await profiles_collection.update_one(
        {"username": profile.username},
        {"$set": profile.dict()},
        upsert=True
    )
    return {"message": "Profile updated successfully"}
