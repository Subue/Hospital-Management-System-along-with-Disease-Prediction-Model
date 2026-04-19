from pydantic import BaseModel
from typing import Optional

class PrescriptionCreate(BaseModel):
    doctor_username: str
    patient_username: str
    medication: str
    dosage: str
    instructions: Optional[str] = None
    date_issued: Optional[str] = None

class PrescriptionResponse(PrescriptionCreate):
    id: str
