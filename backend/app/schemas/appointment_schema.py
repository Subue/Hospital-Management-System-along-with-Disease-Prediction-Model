from pydantic import BaseModel

class AppointmentCreate(BaseModel):
    doctor_id: str
    patient_username: str
    date: str
    reason: str

class AppointmentUpdate(BaseModel):
    status: str

class AppointmentResponse(AppointmentCreate):
    id: str
    status: str
