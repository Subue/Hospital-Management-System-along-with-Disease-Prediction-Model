import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

function PatientAppointments() {
  const [myAppointments, setMyAppointments] = useState([]);
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  useEffect(() => {
    if (localStorage.getItem('role') !== 'patient') navigate('/login');
    const fetchData = async () => {
        try {
            const resApp = await api.get(`/appointments/patient/${username}`);
            setMyAppointments(resApp.data);
        } catch(err) {
            console.error(err);
        }
    };
    if (username) fetchData();
  }, [navigate, username]);

  const statusColor = (status) => {
      if(status === 'pending') return '#fbbf24';
      if(status.startsWith('Approved')) return '#10b981';
      return '#3b82f6';
  }

  return (
    <DashboardLayout role="Patient" title="My Appointments">
        <div className="card fade-in" style={{ maxWidth: '1100px' }}>
            {myAppointments.length === 0 ? <p style={{color: '#94a3b8', fontSize: '1.2rem', fontWeight: 'bold'}}>You have no booked appointments yet.</p> : (
                <ul style={{listStyle: 'none', padding: 0}}>
                    {myAppointments.map(app => (
                    <li key={app._id} style={{padding: '2rem', background: '#f8fafc', borderRadius: '1.5rem', marginBottom: '1.5rem', border: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.02)'}}>
                        <div>
                            <strong style={{color: '#0f172a', fontSize: '1.5rem', fontWeight: '900'}}>Doctor: <span style={{color: '#3b82f6'}}>{app.doctor_id}</span></strong> <br/>
                            <div style={{marginTop: '0.8rem', color: '#64748b', fontSize: '1.1rem', lineHeight: '1.6'}}>
                                Requested On: <strong style={{color: '#334155'}}>{app.date}</strong> <br/>
                                Reason: <strong style={{color: '#334155'}}>{app.reason}</strong>
                            </div>
                        </div>
                        <div style={{fontWeight: '900', padding: '0.8rem 2.5rem', borderRadius: '999px', background: '#ffffff', border: '1px solid #e2e8f0', color: statusColor(app.status), fontSize: '1.1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.03)'}}>
                            {app.status}
                        </div>
                    </li>
                    ))}
                </ul>
            )}
        </div>
    </DashboardLayout>
  );
}
export default PatientAppointments;
