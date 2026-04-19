from fastapi import APIRouter, HTTPException
from app.schemas.appointment_schema import AppointmentCreate
from app.database import appointments_collection
from bson import ObjectId

router = APIRouter()

@router.post("/")
async def book_appointment(appointment: AppointmentCreate):
    new_doc = {
        "doctor_id": appointment.doctor_id,
        "patient_username": appointment.patient_username,
        "date": appointment.date,
        "reason": appointment.reason,
        "status": "pending"
    }
    result = await appointments_collection.insert_one(new_doc)
    return {"message": "Appointment booked", "id": str(result.inserted_id)}

@router.get("/{role}/{username}")
async def get_appointments(role: str, username: str):
    if role == "doctor":
        query = {"doctor_id": username}
    else:
        query = {"patient_username": username}

    cursor = appointments_collection.find(query)
    appointments = []
    async for document in cursor:
        document["_id"] = str(document["_id"])
        appointments.append(document)
    return appointments

@router.put("/{appointment_id}")
async def update_appointment_status(appointment_id: str, data: dict):
    if "status" not in data:
        raise HTTPException(status_code=400, detail="Missing status")
    
    result = await appointments_collection.update_one(
        {"_id": ObjectId(appointment_id)},
        {"$set": {"status": data["status"]}}
    )
    if result.modified_count == 1:
        return {"message": "Status updated"}
    raise HTTPException(status_code=404, detail="Appointment not found")
