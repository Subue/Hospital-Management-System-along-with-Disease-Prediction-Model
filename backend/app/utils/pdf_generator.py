from fpdf import FPDF
import os
from datetime import datetime

class HospitalPDF(FPDF):
    def header(self):
        self.set_font('helvetica', 'B', 20)
        self.cell(0, 10, 'NOVA CLINICAL SYSTEMS', 0, 1, 'C')
        self.set_font('helvetica', 'I', 10)
        self.cell(0, 10, 'Enterprise Medical Gateway', 0, 1, 'C')
        self.ln(10)

def generate_bill_pdf(patient_username: str, amount: float, desc: str, bill_id: str):
    pdf = HospitalPDF()
    pdf.add_page()
    pdf.set_font("helvetica", "B", 14)
    pdf.cell(0, 10, f"OFFICIAL INVOICE #{bill_id[-6:].upper()}", 0, 1, 'L')
    pdf.set_font("helvetica", "", 12)
    pdf.cell(0, 10, f"Patient ID: {patient_username}", 0, 1, 'L')
    pdf.cell(0, 10, f"Date: {datetime.now().strftime('%Y-%m-%d %H:%M')}", 0, 1, 'L')
    pdf.ln(5)
    pdf.set_font("helvetica", "B", 12)
    pdf.cell(100, 10, "Service Description", 1)
    pdf.cell(40, 10, "Total", 1, 1, 'C')
    
    pdf.set_font("helvetica", "", 12)
    pdf.cell(100, 10, str(desc), 1)
    pdf.cell(40, 10, f"Rs. {amount}", 1, 1, 'C')
    
    pdf.ln(20)
    pdf.set_font("helvetica", "B", 12)
    pdf.cell(0, 10, "System Status: SECURE SYSTEM ISSUED", 0, 1, 'C')
    
    filepath = f"temp_bill_{patient_username}.pdf"
    pdf.output(filepath)
    return filepath

def generate_report_pdf(patient_username: str, profile_data: dict, history: list):
    pdf = HospitalPDF()
    pdf.add_page()
    pdf.set_font("helvetica", "B", 16)
    pdf.cell(0, 10, "MEDICAL DIAGNOSTIC REPORT", 0, 1, 'C')
    pdf.ln(10)
    
    pdf.set_font("helvetica", "B", 12)
    pdf.cell(0, 10, f"Patient: {patient_username.upper()}", 0, 1)
    
    pdf.set_font("helvetica", "", 12)
    pdf.cell(0, 10, f"Blood Group: {profile_data.get('blood_group', 'N/A')}", 0, 1)
    pdf.cell(0, 10, f"Heart Rate: {profile_data.get('heart_rate', 'N/A')} BPM", 0, 1)
    pdf.cell(0, 10, f"Blood Pressure: {profile_data.get('blood_pressure', 'N/A')}", 0, 1)
    pdf.cell(0, 10, f"Allergies: {profile_data.get('allergies', 'None recorded')}", 0, 1)
    pdf.ln(10)
    
    pdf.set_font("helvetica", "B", 14)
    pdf.cell(0, 10, "Prescription History:", 0, 1)
    pdf.set_font("helvetica", "", 12)
    for pres in history:
        pdf.cell(0, 10, f"- {pres.get('medication')} ({pres.get('dosage')}): {pres.get('instructions')}", 0, 1)
        
    filepath = f"temp_report_{patient_username}.pdf"
    pdf.output(filepath)
    return filepath
