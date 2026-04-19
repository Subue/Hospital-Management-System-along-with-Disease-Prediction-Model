import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

function Admin() {
    const [stats, setStats] = useState({ total_users: 0, doctors: 0, patients: 0, appointments: 0, revenue: 0 });
    const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem('role') !== 'admin') {
            navigate('/login');
        }
        const fetchStats = async () => {
            try {
                const res = await api.get('/admin/stats');
                setStats(res.data);
            } catch(err) {
                console.error(err);
            }
        };
        fetchStats();
    }, [navigate]);

    return (
        <DashboardLayout role="Admin" title="Global Command Node">
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)', gap: '3rem' }}>
                <div className="card fade-in" style={{ padding: '3rem', textAlign: 'center' }}>
                    <h3 style={{fontSize: '1.2rem', color: '#64748b', letterSpacing: '1px'}}>TOTAL DOCTORS</h3>
                    <p style={{fontSize: '4rem', fontWeight: '900', color: '#10b981', margin: '1rem 0'}}>{stats.doctors}</p>
                </div>
                <div className="card fade-in" style={{ padding: '3rem', textAlign: 'center' }}>
                    <h3 style={{fontSize: '1.2rem', color: '#64748b', letterSpacing: '1px'}}>TOTAL PATIENTS</h3>
                    <p style={{fontSize: '4rem', fontWeight: '900', color: '#3b82f6', margin: '1rem 0'}}>{stats.patients}</p>
                </div>
                <div className="card fade-in" style={{ padding: '3rem', textAlign: 'center' }}>
                    <h3 style={{fontSize: '1.2rem', color: '#64748b', letterSpacing: '1px'}}>LEDGER REVENUE</h3>
                    <p style={{fontSize: '3rem', fontWeight: '900', color: '#8b5cf6', margin: '1.5rem 0'}}>₹{stats.revenue.toLocaleString('en-IN')}</p>
                </div>
            </div>
            <div className="card fade-in" style={{ marginTop: '3rem', padding: '3rem' }}>
                <h3 style={{fontSize: '2rem'}}>System Health & Telemetry</h3>
                <p style={{fontSize: '1.2rem', color: '#64748b'}}>Total active network appointments: <span style={{fontWeight: '900', color: '#1e293b'}}>{stats.appointments}</span> across the grid.</p>
                <p style={{background: '#dcfce7', padding: '1rem 2rem', display: 'inline-block', borderRadius: '999px', color: '#166534', fontWeight: '900'}}>All Systems Operational</p>
            </div>
        </DashboardLayout>
    );
}

export default Admin;
