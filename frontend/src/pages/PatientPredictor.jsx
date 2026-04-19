import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

function PatientPredictor() {
  const [symptoms, setSymptoms] = useState('');
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  useEffect(() => {
    if (localStorage.getItem('role') !== 'patient') navigate('/login');
  }, [navigate]);

  const handlePredict = async () => {
    setLoading(true);
    setPrediction(null);
    try {
      const resp = await api.post('/predict/', {
        symptoms: symptoms.split(',').map(s => s.trim()).filter(s => s.length > 0)
      });
      setPrediction(resp.data);
    } catch(err) {
      setPrediction({ error: "Sorry, our backend server is currently unreachable or models are missing." });
    }
    setLoading(false);
  };

  const bookAppointment = async () => {
    try {
      const targetDoc = prediction.doctor_type || "Dr. Smith";
      await api.post('/appointments/', {
        doctor_id: targetDoc,
        patient_username: username,
        date: new Date().toISOString().split('T')[0],
        reason: `Triage for predicted: ${prediction.disease}`
      });
      alert(`Appointment request submitted with ${targetDoc}! Navigate to Appointments to view.`);
      navigate('/patient/appointments');
    } catch(err) {
      alert('Error booking appointment.');
    }
  };

  return (
    <DashboardLayout role="Patient" title="Neural Symptom Diagnostics">
        <div className="card fade-in" style={{ maxWidth: '1100px' }}>
            <p className="subtitle" style={{color: '#64748b', fontSize: '1.2rem', marginBottom: '2.5rem'}}>Enter your symptoms separated by commas</p>
            <input 
                type="text" 
                placeholder="fever, cough, sore throat..." 
                value={symptoms} 
                onChange={(e) => setSymptoms(e.target.value)} 
                className="input"
                style={{fontSize: '1.2rem', padding: '1.5rem 2rem'}}
            />
            <button onClick={handlePredict} className="btn-pill" style={{background: '#8b5cf6', fontSize: '1.2rem', padding: '1.5rem', marginTop: '1rem', boxShadow: '0 8px 25px rgba(139, 92, 246, 0.4)'}} disabled={loading || !symptoms.trim()}>
                {loading ? 'Analyzing Neural Network...' : 'Analyze Symptoms'}
            </button>

            {prediction && (
            <div className={`result fade-in`} style={{marginTop: '4rem', padding: '3rem', borderRadius: '2rem', background: '#faf5ff', border: '1px solid #f3e8ff', boxShadow: 'inset 0 2px 10px rgba(139, 92, 246, 0.05)'}}>
                {prediction.error ? (
                    <p className="error" style={{margin: 0, fontSize: '1.2rem'}}>{prediction.error}</p>
                ) : (
                    <>
                    <h3 style={{fontSize: '2.2rem', marginTop: 0}}>Predicted Disease: <span className="highlight-disease" style={{color: '#7c3aed'}}>{prediction.disease}</span></h3>
                    <p className="prediction-detail" style={{fontSize: '1.3rem'}}><strong>Suggested Cures:</strong> <span style={{color: '#334155'}}>{prediction.cures}</span></p>
                    <p className="prediction-detail" style={{fontSize: '1.3rem'}}><strong>Recommended Doctor:</strong> <span style={{color: '#7c3aed', fontWeight: 'bold'}}>{prediction.doctor_type}</span></p>
                    <p className={`risk-badge risk-${(prediction.risk_level || '').split(' ')[0]}`} style={{fontSize: '1.2rem', padding: '1rem 2rem'}}>
                        Risk Level: {prediction.risk_level}
                    </p>
                    <button onClick={bookAppointment} className="btn-pill" style={{marginTop: '3rem', background: '#10b981', padding: '1.5rem', fontSize: '1.2rem', boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)'}}>
                        Route Triage with {prediction.doctor_type || "Dr. Smith"}
                    </button>
                    </>
                )}
            </div>
            )}
        </div>
    </DashboardLayout>
  );
}
export default PatientPredictor;
