from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth, prediction, appointment, profile, prescription, admin, billing, patient, public

app = FastAPI(title="Modular HMS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Modular Hospital Management System API"}

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(prediction.router, prefix="/api/predict", tags=["prediction"])
app.include_router(appointment.router, prefix="/api/appointments", tags=["appointments"])
app.include_router(profile.router, prefix="/api/profile", tags=["profile"])
app.include_router(prescription.router, prefix="/api/prescriptions", tags=["prescriptions"])
app.include_router(admin.router, prefix="/api/admin", tags=["admin"])
app.include_router(billing.router, prefix="/api/billing", tags=["billing"])
app.include_router(patient.router, prefix="/api/patient", tags=["patient"])
app.include_router(public.router, prefix="/api/public", tags=["public"])
