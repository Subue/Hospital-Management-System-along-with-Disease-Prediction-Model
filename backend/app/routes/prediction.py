from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
import pandas as pd
import joblib
import os

router = APIRouter()

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))
MODEL_PATH = os.path.join(BASE_DIR, "disease_model.pkl")
VEC_PATH = os.path.join(BASE_DIR, "mlb.pkl")
ENC_PATH = os.path.join(BASE_DIR, "label_encoders.pkl")
CSV_PATH = os.path.join(BASE_DIR, "dataset.csv")

model = None
mlb = None
encoders = {}
doctor_map = {}

if os.path.exists(MODEL_PATH) and os.path.exists(VEC_PATH) and os.path.exists(ENC_PATH):
    model = joblib.load(MODEL_PATH)
    mlb = joblib.load(VEC_PATH)
    encoders = joblib.load(ENC_PATH)
    Y_COLUMNS = ['disease', 'risk_level', 'cures']
else:
    print(f"Warning: User ML models not found in {BASE_DIR}")

if os.path.exists(CSV_PATH):
    try:
        df = pd.read_csv(CSV_PATH)
        for _, row in df.iterrows():
            d = str(row.get('disease', '')).strip().lower()
            doc = str(row.get('doctor', '')).strip().title()
            if d and doc:
                doctor_map[d] = doc
    except Exception as e:
        print(f"Error loading doctor mapping: {e}")

class SymptomsInput(BaseModel):
    symptoms: List[str]

@router.post("/")
async def predict_disease(data: SymptomsInput):
    if model is None or mlb is None or not encoders:
        raise HTTPException(status_code=503, detail="ML model is not loaded.")
    
    valid_symptoms = [str(s).strip() for s in data.symptoms]
    if not valid_symptoms:
        return {"error": "No recognizable symptoms provided."}
    
    try:
        input_data = mlb.transform([valid_symptoms])
        prediction = model.predict(input_data)
        
        result = {}
        for i, col in enumerate(Y_COLUMNS):
            result[col] = encoders[col].inverse_transform([prediction[0][i]])[0]
            
        disease_name = str(result.get("disease", ""))
        rec_doctor = doctor_map.get(disease_name.lower(), "General Physician")

        return {
            "disease": disease_name,
            "cures": str(result.get("cures")),
            "doctor_type": rec_doctor, 
            "risk_level": str(result.get("risk_level"))
        }

    except Exception as e:
        return {"error": f"Prediction failed: {str(e)}. Try selecting recognized symptoms."}
