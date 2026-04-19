from pydantic import BaseModel
from typing import Optional

class UserCreate(BaseModel):
    username: str
    password: str
    role: str = "patient" # or doctor

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: str
    username: str
    role: str

class ProfileData(BaseModel):
    username: str
    age: Optional[str] = None
    gender: Optional[str] = None
    blood_group: Optional[str] = None
    weight: Optional[str] = None
    allergies: Optional[str] = None
    heart_rate: Optional[str] = None
    blood_pressure: Optional[str] = None
    contact: Optional[str] = None
    specialty: Optional[str] = None
    full_name: Optional[str] = None
    email: Optional[str] = None
    mobile_no: Optional[str] = None
