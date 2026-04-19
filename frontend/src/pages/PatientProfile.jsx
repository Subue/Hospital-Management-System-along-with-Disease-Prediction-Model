import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

function PatientProfile() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [bills, setBills] = useState([]);
  const [profile, setProfile] = useState({ age: '', gender: '', blood_group: '', weight: '', allergies: '', heart_rate: '', blood_pressure: '', contact: '', full_name: '', email: '', mobile_no: '' });
  
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  useEffect(() => {
    if (localStorage.getItem('role') !== 'patient') navigate('/login');
    const fetchData = async () => {
        try {
            const resProf = await api.get(`/profile/${username}`);
            setProfile({
                age: resProf.data.age || '',
                gender: resProf.data.gender || '',
                blood_group: resProf.data.blood_group || '',
                weight: resProf.data.weight || '',
                allergies: resProf.data.allergies || '',
                heart_rate: resProf.data.heart_rate || '',
                blood_pressure: resProf.data.blood_pressure || '',
                full_name: resProf.data.full_name || '',
                email: resProf.data.email || '',
                mobile_no: resProf.data.mobile_no || '',
                contact: resProf.data.contact || ''
            });

            const resPres = await api.get(`/prescriptions/${username}`);
            setPrescriptions(resPres.data);

            const resBills = await api.get(`/billing/patient/${username}`);
            setBills(resBills.data);
        } catch(err) {
            console.error(err);
        }
    };
    if (username) fetchData();
  }, [navigate, username]);

  const handleProfileSave = async (e) => {
      e.preventDefault();
      try {
          await api.put('/profile/', { username, ...profile });
          alert("Medical Record & Biometrics securely updated!");
      } catch(err) {
          alert("Failed to update profile.");
      }
  };

  const downloadMedicalHistory = async () => {
        try {
            const response = await api.get(`/patient/${username}/download_report`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Medical_Report_${username}.pdf`);
            document.body.appendChild(link);
            link.click();
        } catch(err) {
            alert("Failed to download PDF.");
        }
  };

  const downloadBill = async (billId) => {
        try {
            const response = await api.get(`/billing/download/${billId}`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Nova_Invoice_${billId}.pdf`);
            document.body.appendChild(link);
            link.click();
        } catch(err) {
            alert("Failed to download Invoice PDF.");
        }
  };

  return (
    <DashboardLayout role="Patient" title="Health Vault Sync">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '4rem' }} className="fade-in">
            <form onSubmit={handleProfileSave}>
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <p className="subtitle" style={{color: '#64748b', fontSize: '1.2rem', marginBottom: '2rem', marginTop: 0, fontWeight: 'bold'}}>Identity & Demographic Details</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '2rem', marginBottom: '3rem' }}>
                        <div>
                            <label style={{fontSize: '1rem', color: '#64748b', fontWeight: '800', letterSpacing: '1px'}}>LEGAL FULL NAME</label>
                            <input type="text" className="input" value={profile.full_name} onChange={e => setProfile({...profile, full_name: e.target.value})} placeholder="e.g. John Doe" style={{marginTop: '0.8rem'}} />
                        </div>
                        <div>
                            <label style={{fontSize: '1rem', color: '#64748b', fontWeight: '800', letterSpacing: '1px'}}>EMAIL ADDRESS</label>
                            <input type="email" className="input" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} placeholder="e.g. john@example.com" style={{marginTop: '0.8rem'}} />
                        </div>
                        <div>
                            <label style={{fontSize: '1rem', color: '#64748b', fontWeight: '800', letterSpacing: '1px'}}>PRIMARY MOBILE NUMBER</label>
                            <input type="tel" className="input" value={profile.mobile_no} onChange={e => setProfile({...profile, mobile_no: e.target.value})} placeholder="e.g. +1 555-0100" style={{marginTop: '0.8rem'}} />
                        </div>
                    </div>

                    <p className="subtitle" style={{color: '#64748b', fontSize: '1.2rem', borderTop: '1px solid #e2e8f0', paddingTop: '2rem', marginBottom: '2rem', fontWeight: 'bold'}}>Secure Biological Telemetry</p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                            <div>
                                <label style={{fontSize: '1rem', color: '#64748b', fontWeight: '800', letterSpacing: '1px'}}>AGE</label>
                                <input type="number" className="input" value={profile.age} onChange={e => setProfile({...profile, age: e.target.value})} placeholder="e.g. 34" style={{marginTop: '0.8rem'}} />
                            </div>
                            <div>
                                <label style={{fontSize: '1rem', color: '#64748b', fontWeight: '800', letterSpacing: '1px'}}>GENDER</label>
                                <select className="input" value={profile.gender} onChange={e => setProfile({...profile, gender: e.target.value})} style={{marginTop: '0.8rem', outline: 'none'}}>
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label style={{fontSize: '1rem', color: '#64748b', fontWeight: '800', letterSpacing: '1px'}}>BLOOD GROUP</label>
                                <input type="text" className="input" value={profile.blood_group} onChange={e => setProfile({...profile, blood_group: e.target.value})} placeholder="e.g. O+" style={{marginTop: '0.8rem'}} />
                            </div>
                        <div style={{display: 'flex', flexDirection: 'column'}}>
                            <label style={{color: '#64748b', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '0.5px'}}>WEIGHT (KG)</label>
                            <input type="text" className="input" value={profile.weight} onChange={e => setProfile({...profile, weight: e.target.value})} style={{margin: 0, borderRadius: '999px'}} />
                        </div>
                        </div>
                        <div style={{display: 'flex', flexDirection: 'column', gridColumn: '1 / -1'}}>
                            <label style={{color: '#64748b', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '0.5px'}}>EMERGENCY CONTACT NUMBER</label>
                            <input type="text" className="input" value={profile.contact} onChange={e => setProfile({...profile, contact: e.target.value})} style={{margin: 0, borderRadius: '999px'}} />
                        </div>
                        <div style={{display: 'flex', flexDirection: 'column', gridColumn: '1 / -1'}}>
                            <label style={{color: '#64748b', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '0.5px'}}>KNOWN ALLERGIES</label>
                            <textarea className="input" value={profile.allergies} onChange={e => setProfile({...profile, allergies: e.target.value})} rows="4" placeholder="List any drug or food allergies..." style={{marginTop: '0.8rem', borderRadius: '1.5rem'}}></textarea>
                        </div>
                        <button type="submit" className="btn-pill" style={{background: '#10b981', padding: '1.5rem', fontSize: '1.2rem', boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)'}}>Encrypt & Save Profile</button>
                        <button type="button" onClick={downloadMedicalHistory} className="btn-pill" style={{background: '#8b5cf6', padding: '1.5rem', fontSize: '1.2rem', boxShadow: '0 8px 25px rgba(139, 92, 246, 0.4)', marginTop: '2rem'}}>Download Official Medical PDF</button>
                </div>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                <div className="card" style={{ height: 'fit-content', background: '#ffffff', border: '1px solid #e2e8f0', padding: '3rem' }}>
                    <h3 style={{ color: '#0f172a', display: 'flex', justifyContent: 'space-between', margin: 0, fontSize: '2rem' }}>
                        Live Biometrics <span style={{color: '#f43f5e'}}>♥</span>
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '1.5rem', marginTop: '2.5rem' }}>
                        <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '1.5rem', border: '1px solid #f1f5f9', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.02)' }}>
                            <p style={{margin: 0, color: '#94a3b8', fontSize: '0.9rem', fontWeight: '800', letterSpacing: '1.5px'}}>HEART RATE</p>
                            <input 
                               type="number" 
                               value={profile.heart_rate} 
                               onChange={e => setProfile({...profile, heart_rate: e.target.value})}
                               placeholder="72"
                               style={{ background: 'transparent', border: 'none', borderBottom: '2px solid #e2e8f0', color: '#0f172a', fontSize: '3.5rem', fontWeight: '900', width: '90px', marginTop: '1rem', outline: 'none' }} 
                            />
                            <span style={{fontSize: '1.3rem', color: '#64748b', fontWeight: '800'}}> BPM</span>
                        </div>
                        <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '1.5rem', border: '1px solid #f1f5f9', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.02)' }}>
                            <p style={{margin: 0, color: '#94a3b8', fontSize: '0.9rem', fontWeight: '800', letterSpacing: '1.5px'}}>BLOOD PRESS.</p>
                            <input 
                               type="text" 
                               value={profile.blood_pressure} 
                               onChange={e => setProfile({...profile, blood_pressure: e.target.value})}
                               placeholder="120/80"
                               style={{ background: 'transparent', border: 'none', borderBottom: '2px solid #e2e8f0', color: '#0f172a', fontSize: '3.5rem', fontWeight: '900', width: '100%', marginTop: '1rem', outline: 'none' }} 
                            />
                        </div>
                    </div>
                </div>

                <div className="card" style={{ height: 'fit-content', padding: '3rem' }}>
                    <h3 style={{fontSize: '2rem'}}>Prescription History</h3>
                    <p style={{fontSize: '1.1rem', color: '#64748b'}}>Authentic distribution tracker from licensed healthcare providers.</p>
                    
                    {prescriptions.length === 0 ? <div style={{padding: '3rem', background: '#f8fafc', border: '2px dashed #e2e8f0', borderRadius: '1.5rem', textAlign: 'center', color: '#94a3b8', marginTop: '2rem', fontSize: '1.2rem', fontWeight: 'bold'}}>No prescriptions on record.</div> : (
                        <ul style={{listStyle: 'none', padding: 0, marginTop: '2rem'}}>
                            {prescriptions.map(pres => (
                                <li key={pres._id} style={{padding: '2rem', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '1.5rem', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.03)'}}>
                                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                        <strong style={{color: '#2563eb', fontSize: '1.4rem'}}>{pres.medication}</strong>
                                        <span style={{fontSize: '1rem', background: '#dbeafe', color: '#1e3a8a', padding: '0.5rem 1.2rem', borderRadius: '999px', fontWeight: '900'}}>{pres.dosage}</span>
                                    </div>
                                    <div style={{fontSize: '1.1rem', color: '#475569', marginTop: '1rem', lineHeight: '1.6'}}>
                                        {pres.instructions}
                                    </div>
                                    <div style={{fontSize: '0.9rem', color: '#94a3b8', marginTop: '1.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem', fontWeight: 'bold'}}>
                                        Issued: <span style={{color: '#64748b'}}>{pres.date_issued}</span> &nbsp;|&nbsp; Physician: <span style={{color: '#64748b'}}>Dr. {pres.doctor_username}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="card" style={{ height: 'fit-content', padding: '3rem' }}>
                    <h3 style={{fontSize: '2rem'}}>Financial Ledger</h3>
                    <p style={{fontSize: '1.1rem', color: '#64748b'}}>Download official diagnostic invoices directly.</p>
                    
                    {bills.length === 0 ? <div style={{padding: '3rem', background: '#f8fafc', border: '2px dashed #e2e8f0', borderRadius: '1.5rem', textAlign: 'center', color: '#94a3b8', marginTop: '2rem', fontSize: '1.2rem', fontWeight: 'bold'}}>No invoices generated.</div> : (
                        <ul style={{listStyle: 'none', padding: 0, marginTop: '2rem'}}>
                            {bills.map(bill => (
                                <li key={bill._id} style={{padding: '2rem', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '1.5rem', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <div>
                                        <strong style={{color: '#1e293b', fontSize: '1.4rem'}}>Rs. {bill.amount.toLocaleString('en-IN')}</strong>
                                        <div style={{fontSize: '1.1rem', color: '#64748b', marginTop: '0.5rem'}}>{bill.description}</div>
                                        <div style={{fontSize: '0.9rem', color: '#94a3b8', marginTop: '0.5rem', fontWeight: 'bold'}}>{bill.date}</div>
                                    </div>
                                    <div>
                                        <button onClick={() => downloadBill(bill._id)} className="btn-pill" style={{background: '#10b981', padding: '0.8rem 1.5rem', fontSize: '1rem'}}>Download Invoice</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    </DashboardLayout>
  );
}
export default PatientProfile;
