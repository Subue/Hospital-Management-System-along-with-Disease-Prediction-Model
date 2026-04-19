import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Doctor from './pages/Doctor';
import PatientAppointments from './pages/PatientAppointments';
import PatientPredictor from './pages/PatientPredictor';
import PatientProfile from './pages/PatientProfile';
import Landing from './pages/Landing';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        {/* Strict Router Page Layout */}
        <Route path="/patient" element={<Navigate to="/patient/appointments" replace />} />
        <Route path="/patient/appointments" element={<PatientAppointments />} />
        <Route path="/patient/predictor" element={<PatientPredictor />} />
        <Route path="/patient/vault" element={<PatientProfile />} />

        {/* Doctor Console */}
        <Route path="/doctor" element={<Doctor />} />
      </Routes>
    </Router>
  );
}

export default App;
