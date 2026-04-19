from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from app.database import profiles_collection, prescriptions_collection
from app.utils.pdf_generator import generate_report_pdf

router = APIRouter()

@router.get("/{username}/download_report")
async def download_report(username: str):
    profile = await profiles_collection.find_one({"username": username})
    if not profile:
        profile = {}
    
    prescriptions = await prescriptions_collection.find({"patient_username": username}).to_list(100)
    
    # Safe output formatting preventing NoneTypes
    history = []
    for p in prescriptions:
        history.append({
            "medication": p.get("medication", "Unknown"),
            "dosage": p.get("dosage", "N/A"),
            "instructions": p.get("instructions", "")
        })
        
    filepath = generate_report_pdf(username, profile, history)
    
    return FileResponse(path=filepath, filename=f"Nova_Clinical_History_{username}.pdf", media_type='application/pdf')
