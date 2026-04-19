from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from app.database import billings_collection
from app.schemas.billing_schema import BillingCreate
from app.utils.pdf_generator import generate_bill_pdf
from bson import ObjectId
import os
import datetime

router = APIRouter()

@router.post("/", response_description="Add new bill")
async def create_bill(bill: BillingCreate):
    bill_dict = bill.dict()
    bill_dict["date"] = datetime.datetime.now().strftime("%Y-%m-%d")
    new_bill = await billings_collection.insert_one(bill_dict)
    return {"id": str(new_bill.inserted_id), "status": "success"}

@router.get("/patient/{username}")
async def get_patient_bills(username: str):
    bills = await billings_collection.find({"patient_username": username}).to_list(100)
    for b in bills:
        b["_id"] = str(b["_id"])
    return bills

@router.get("/download/{bill_id}")
async def download_bill(bill_id: str):
    bill = await billings_collection.find_one({"_id": ObjectId(bill_id)})
    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")
    
    # Fire off to python PDF Engine constraint
    filepath = generate_bill_pdf(bill["patient_username"], bill["amount"], bill["description"], str(bill["_id"]))
    
    # Transport physical binary FileResponse safely
    return FileResponse(path=filepath, filename=f"Nova_Clinical_Invoice_{bill_id}.pdf", media_type='application/pdf')
