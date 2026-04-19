from pydantic import BaseModel
from typing import Optional

class BillingCreate(BaseModel):
    patient_username: str
    amount: float
    description: str
    paid: bool = False
    
class BillingResponse(BillingCreate):
    id: str
    date: str
