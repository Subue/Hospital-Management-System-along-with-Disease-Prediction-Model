# 🏥 Clinical Systems Command - Hospital Management & ML Diagnostics

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/scikit_learn-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" />
</div>

## 🌐 Complete Enterprise Architecture
An end-to-end, multi-role hospital management infrastructure featuring full biometric telemetry logging, automated financial invoice generation (PDF), and a Scikit-Learn back-ended predictive disease model mapping natively into a patient's integrated Health Vault.

---

## ⚡ Core Features

- **Master Frontdoor Telemetry:** Unauthenticated public directory pulling real-time physician data natively from MongoDB schemas alongside hospital capacity metrics.
- **Triple-Role Authentication Node:** Fully secured login architectures separating logic boundaries into `Admin`, `Doctor`, and `Patient` layouts using Python JWT mapping.
- **Biometric Health Vault:** Patients can natively encrypt and log vital telemetry (Blood Pressure, Heart Rate, Allergies, Dimensions) routing directly to remote physicians.
- **ML Disease Predictor:** Specialized backend Python pipelines route active symptom clusters (e.g. Skin Rash, Chills, Joint Pain) through a Scikit-Learn forest, returning weighted probabilistic diagnoses directly onto the frontend matrix.
- **Diagnostic PDF Ledgers:** Integrated Python `fpdf` memory streaming creates dynamically formatted physical A4 invoices for diagnostic fees which users can auto-download natively out of their browsers with zero disk bloat.
- **Real-Time Physician Routing:** Integrated command nodes where doctors define precise public communications relays & clinical specialties for hospital indexing.

---

## 💻 Tech Stack

### Frontend (React / Vite)
- **Framework:** React + Vite (ES6 Modular Layout)
- **Routing:** React Router v6
- **Communications:** Axios API Dispatch
- **Aesthetic Core:** Native Vanilla CSS with dynamic webkit modifications & frosted-glass UI layers.

### Backend (Python / FastAPI)
- **Server:** FastAPI utilizing dynamic Uvicorn ASI Workers
- **Database:** MongoDB (Motor Asynchronous Drive) + NoSQL Document Logic
- **Machine Learning Integration:** Pandas + Scikit-Learn Decision Matrix
- **Data Engineering:** PDF Binary Stream Compilers (`fpdf`)

---

## 🚀 Installation & Network Deployment

### 1. Database Configuration
Ensure MongoDB is running locally on `localhost:27017` or inject your cloud URI into `backend/app/database.py`.

### 2. Backend Initialization (Python)
Navigate to the root and install the secure payload matrix:
```bash
pip install -r requirements.txt
```
Boot the backend asynchronous dispatch nodes:
```bash
cd backend
uvicorn main:app --reload
```

### 3. Frontend Initialization (Node)
In a secondary terminal window, install external React routing components:
```bash
cd frontend
npm install
```
Mount the live-reload Vite development interface:
```bash
npm run dev
```

---

## 🛡️ Administrative Notes
The application binds completely independently of layout constraints. The master front-door (`http://localhost:5173/`) is unauthenticated, while deep structural commands (e.g. PDF generation, ML diagnostics) require explicit network access tokens (JWT).
