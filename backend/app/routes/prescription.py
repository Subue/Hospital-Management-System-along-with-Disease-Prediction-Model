from fastapi import APIRouter, HTTPException
from app.schemas.prescription_schema import PrescriptionCreate
from app.database import db
from datetime import datetime

router = APIRouter()
prescriptions_collection = db.get_collection("prescriptions")

@router.post("/")
async def create_prescription(prescription: PrescriptionCreate):
    new_pres = prescription.dict()
    new_pres["date_issued"] = datetime.now().strftime("%B %d, %Y")
    
    result = await prescriptions_collection.insert_one(new_pres)
    return {"message": "Prescription issued securely", "id": str(result.inserted_id)}

@router.get("/{patient_username}")
async def get_patient_prescriptions(patient_username: str):
    cursor = prescriptions_collection.find({"patient_username": patient_username})
    prescriptions = []
    async for document in cursor:
        document["_id"] = str(document["_id"])
        prescriptions.append(document)
    return prescriptions
