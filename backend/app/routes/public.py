from fastapi import APIRouter
from app.database import users_collection

router = APIRouter()

@router.get("/info", response_description="Get public hospital telemetry")
async def get_public_info():
    doctors_cursor = users_collection.find({"role": "doctor"})
    doctors = await doctors_cursor.to_list(length=100)
    
    from app.database import db
    profiles_collection = db.get_collection("profiles")
    
    doctor_list = []
    for doc in doctors:
        prof = await profiles_collection.find_one({"username": doc["username"]})
        spec = prof.get("specialty", "Specialist") if prof else "Specialist"
        doctor_list.append({"username": doc["username"], "specialty": spec})
    
    return {
        "hospital_name": "Clinical Systems Command",
        "total_patients_served": patient_count + 5000, 
        "total_doctors": doctor_count,
        "doctors": doctor_list
    }
