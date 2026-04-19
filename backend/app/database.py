from motor.motor_asyncio import AsyncIOMotorClient
import os

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017/")
client = AsyncIOMotorClient(MONGO_URL)
db = client.hms_db

users_collection = db.get_collection("users")
appointments_collection = db.get_collection("appointments")
billings_collection = db.get_collection("billings")
profiles_collection = db.get_collection("profiles")
prescriptions_collection = db.get_collection("prescriptions")

def get_db():
    return db
