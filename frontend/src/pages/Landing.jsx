import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Landing() {
    const navigate = useNavigate();
    const [publicData, setPublicData] = useState(null);

    useEffect(() => {
        const fetchInfo = async () => {
            try {
                const res = await api.get('/public/info');
                setPublicData(res.data);
            } catch(err) {
                console.error("Failed fetching public data");
            }
        };
        fetchInfo();
    }, []);

    return (
        <div style={{ minHeight: '100vh', width: '100%', background: '#f4f7f6', overflowX: 'hidden', fontFamily: "'Inter', sans-serif" }}>
            
            {/* Top Navigation */}
            <nav style={{ width: '100%', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4rem', background: 'rgba(255, 255, 255, 0.75)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0, 0, 0, 0.05)', position: 'sticky', top: 0, zIndex: 100, boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                   <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #10b981, #059669)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}>+</div>
                   <h2 style={{ fontSize: '1.5rem', margin: 0, color: '#1e293b', fontWeight: '900', letterSpacing: '0.5px' }}>Clinical Systems</h2>
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <button onClick={() => navigate('/login')} className="btn-pill" style={{ background: '#3b82f6', width: 'auto', padding: '0.8rem 2.5rem', color: '#fff', fontWeight: 'bold', fontSize: '1rem' }}>Patient Access</button>
                    <button onClick={() => navigate('/login')} className="btn-pill" style={{ background: '#0f172a', width: 'auto', padding: '0.8rem 2.5rem', color: '#fff', fontWeight: 'bold', fontSize: '1rem' }}>Physician Login</button>
                </div>
            </nav>

            <main style={{ padding: '8rem 5rem', maxWidth: '1400px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-10rem', left: '50%', transform: 'translateX(-50%)', width: '100vw', height: '600px', background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(244,247,246,0) 70%)', zIndex: -1, pointerEvents: 'none' }}></div>
                
                <h1 className="fade-in" style={{ fontSize: '5.5rem', fontWeight: '900', color: '#0f172a', margin: '0', letterSpacing: '-2px', lineHeight: '1.1' }}>
                    Next-Generation <br/><span style={{ color: '#10b981', textShadow: '0 10px 40px rgba(16,185,129,0.2)' }}>Medical Architecture</span>
                </h1>
                <p className="fade-in" style={{ fontSize: '1.5rem', color: '#64748b', marginTop: '2rem', maxWidth: '800px', margin: '2rem auto 4rem auto', lineHeight: '1.6' }}>
                    Securing critical health telemetry and routing operational flow directly between elite physicians and integrated patients.
                </p>

                {publicData && (
                <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '4rem', marginTop: '4rem' }}>
                    
                    {/* Telemetry Block */}
                    <div style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(20px)', borderRadius: '2.5rem', padding: '4rem', border: '1px solid #e2e8f0', boxShadow: '0 20px 50px rgba(0,0,0,0.03)', textAlign: 'left' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', color: '#0f172a' }}>Network Telemetry</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ padding: '2rem', background: '#eff6ff', borderRadius: '1.5rem', border: '1px solid #bfdbfe' }}>
                                <p style={{ margin: '0 0 0.5rem 0', color: '#3b82f6', fontWeight: '900', letterSpacing: '1px' }}>TOTAL PATIENTS SECURED</p>
                                <p style={{ fontSize: '4rem', margin: 0, fontWeight: '900', color: '#1e3a8a' }}>{publicData.total_patients_served.toLocaleString('en-IN')}+</p>
                            </div>
                            <div style={{ padding: '2rem', background: '#dcfce7', borderRadius: '1.5rem', border: '1px solid #bbf7d0' }}>
                                <p style={{ margin: '0 0 0.5rem 0', color: '#166534', fontWeight: '900', letterSpacing: '1px' }}>ACTIVE MEDICAL SPECIALISTS</p>
                                <p style={{ fontSize: '4rem', margin: 0, fontWeight: '900', color: '#14532d' }}>{publicData.total_doctors.toLocaleString('en-IN')}</p>
                            </div>
                        </div>
                    </div>

                    {/* Directory Array */}
                    <div style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(20px)', borderRadius: '2.5rem', padding: '4rem', border: '1px solid #e2e8f0', boxShadow: '0 20px 50px rgba(0,0,0,0.03)', textAlign: 'left' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#0f172a' }}>Physician Directory</h2>
                        <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '3rem' }}>Direct connections to authorized specialists across our clinical grid.</p>
                        
                        {publicData.doctors.length === 0 ? <p style={{color: '#94a3b8', fontSize: '1.2rem', fontWeight: 'bold'}}>No physicians actively connected to grid.</p> : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxHeight: '350px', overflowY: 'auto', paddingRight: '1rem' }} className="custom-scroll">
                            {publicData.doctors.map((doc, idx) => (
                                <div key={idx} style={{ padding: '1.5rem 2rem', background: '#ffffff', borderRadius: '1.5rem', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 5px 15px rgba(0,0,0,0.02)' }}>
                                    <h3 style={{ margin: 0, fontSize: '1.4rem', color: '#3b82f6' }}>Dr. {doc.username.charAt(0).toUpperCase() + doc.username.slice(1)}</h3>
                                    <span style={{ padding: '0.5rem 1.5rem', background: '#f8fafc', color: '#1e293b', border: '1px solid #e2e8f0', borderRadius: '999px', fontSize: '0.9rem', fontWeight: '900' }}>{doc.specialty}</span>
                                </div>
                            ))}
                        </div>
                        )}
                    </div>
                </div>
                )}

                {/* Secure Communications Footer */}
                <div className="fade-in" style={{ marginTop: '5rem', padding: '3rem 4rem', background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(20px)', borderRadius: '2.5rem', border: '1px solid #e2e8f0', boxShadow: '0 10px 40px rgba(0,0,0,0.02)', textAlign: 'left', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '3rem' }}>
                    <div>
                        <h3 style={{color: '#0f172a', fontSize: '1.6rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.8rem'}}>
                            <span style={{color: '#10b981'}}>●</span> Clinical Systems Headquarters
                        </h3>
                        <p style={{color: '#64748b', fontSize: '1.2rem', margin: '0.3rem 0', fontWeight: '500'}}>1280 Health Parkway Nexus, Sector 7G</p>
                        <p style={{color: '#64748b', fontSize: '1.2rem', margin: '0.3rem 0', fontWeight: '500'}}>Cyberabad Metro District, 500081</p>
                    </div>
                    <div>
                        <h3 style={{color: '#0f172a', fontSize: '1.6rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.8rem'}}>
                            <span style={{color: '#3b82f6'}}>●</span> Secure Communications
                        </h3>
                        <p style={{color: '#64748b', fontSize: '1.2rem', margin: '0.3rem 0', fontWeight: '500'}}>Emergency Grid: <strong style={{color: '#1e293b'}}>+1 (800) 555-0199</strong></p>
                        <p style={{color: '#64748b', fontSize: '1.2rem', margin: '0.3rem 0', fontWeight: '500'}}>Central Command: <strong style={{color: '#1e293b'}}>dispatch@clinicalsystems.internal</strong></p>
                    </div>
                </div>

            </main>
        </div>
    );
}

export default Landing;
