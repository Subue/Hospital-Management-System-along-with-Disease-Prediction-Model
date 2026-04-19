from fastapi import APIRouter
from app.database import users_collection, appointments_collection, billings_collection

router = APIRouter()

@router.get("/stats")
async def get_admin_stats():
    total_users = await users_collection.count_documents({})
    doctors = await users_collection.count_documents({"role": "doctor"})
    patients = await users_collection.count_documents({"role": "patient"})
    
    total_appointments = await appointments_collection.count_documents({})
    
    bills = await billings_collection.find().to_list(1000)
    revenue = sum(b.get("amount", 0) for b in bills if b.get("paid", False))
    
    return {
        "total_users": total_users,
        "doctors": doctors,
        "patients": patients,
        "appointments": total_appointments,
        "revenue": revenue
    }
