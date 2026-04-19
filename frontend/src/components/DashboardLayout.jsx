import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

function DashboardLayout({ role, title, children }) {
    const navigate = useNavigate();
    const location = useLocation();
    const username = localStorage.getItem('username');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%', margin: 0, padding: 0, background: '#f4f7f6', overflowX: 'hidden' }}>
            {/* Top Navigation */}
            <nav style={{ width: '100%', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 3rem', background: 'rgba(255, 255, 255, 0.75)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0, 0, 0, 0.05)', position: 'sticky', top: 0, zIndex: 100, boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                       <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #10b981, #059669)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}>+</div>
                       <h2 style={{ fontSize: '1.5rem', margin: 0, color: '#1e293b', fontWeight: '900', letterSpacing: '0.5px' }}>Clinical Systems</h2>
                    </div>

                    {/* Integrated Page Routing Layer */}
                    {role === 'Patient' && (
                    <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center', marginLeft: '2rem' }}>
                        <Link to="/patient/appointments" style={{ textDecoration: 'none', fontWeight: '900', borderBottom: location.pathname.includes('appointments') ? '3px solid #3b82f6' : '3px solid transparent', paddingBottom: '0.4rem', color: location.pathname.includes('appointments') ? '#3b82f6' : '#64748b', transition: 'all 0.3s' }}>Appointments</Link>
                        <Link to="/patient/predictor" style={{ textDecoration: 'none', fontWeight: '900', borderBottom: location.pathname.includes('predictor') ? '3px solid #8b5cf6' : '3px solid transparent', paddingBottom: '0.4rem', color: location.pathname.includes('predictor') ? '#8b5cf6' : '#64748b', transition: 'all 0.3s' }}>Neural Predictor</Link>
                        <Link to="/patient/vault" style={{ textDecoration: 'none', fontWeight: '900', borderBottom: location.pathname.includes('vault') ? '3px solid #10b981' : '3px solid transparent', paddingBottom: '0.4rem', color: location.pathname.includes('vault') ? '#10b981' : '#64748b', transition: 'all 0.3s' }}>Health Vault</Link>
                    </div>
                    )}
                    {role === 'Doctor' && (
                    <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center', marginLeft: '2rem' }}>
                        <span style={{ fontWeight: '900', color: '#3b82f6', borderBottom: '3px solid #3b82f6', paddingBottom: '0.4rem' }}>Operations Command</span>
                    </div>
                    )}
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.5rem 1.5rem', background: 'rgba(255,255,255,0.9)', borderRadius: '999px', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: '1rem', boxShadow: '0 2px 8px rgba(59, 130, 246, 0.4)' }}>
                            {username ? username[0].toUpperCase() : 'U'}
                        </div>
                        <div>
                            <p style={{ margin: 0, color: '#0f172a', fontWeight: '800', fontSize: '0.9rem', lineHeight: '1.2' }}>{username}</p>
                            <p style={{ margin: 0, color: '#64748b', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>{role} Dashboard</p>
                        </div>
                    </div>
                    <button onClick={handleLogout} className="btn-pill" style={{ background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '0.8rem 2rem', fontSize: '0.9rem', fontWeight: 'bold', cursor: 'pointer', borderRadius: '999px' }}>Disconnect</button>
                </div>
            </nav>

            {/* Main Content Area */}
            <main style={{ flex: 1, padding: '4rem 5%', maxWidth: '1600px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
                <header style={{ marginBottom: '3rem' }}>
                  <h1 style={{ margin: 0, fontSize: '3.5rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-1.5px' }}>{title}</h1>
                </header>
                {children}
            </main>
        </div>
    )
}
export default DashboardLayout;
