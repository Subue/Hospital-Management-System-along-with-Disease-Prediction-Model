import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';

function Doctor() {
  const [appointments, setAppointments] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null); 
  const [profileData, setProfileData] = useState(null);
  const [prescriptionForm, setPrescriptionForm] = useState({ medication: '', dosage: '', instructions: '' });
  const [invoiceFee, setInvoiceFee] = useState(1500);
  const [doctorProfile, setDoctorProfile] = useState({ specialty: '', contact: '', full_name: '', email: '', mobile_no: '' });

  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  const fetchAppointments = async () => {
    try {
      const res = await api.get(`/appointments/doctor/${username}`);
      setAppointments(res.data);
    } catch(err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (localStorage.getItem('role') !== 'doctor') navigate('/login');
    
    const pullAppointments = async () => {
        try {
            await fetchAppointments();
            
            const profRes = await api.get(`/profile/${username}`);
            if(profRes.data) {
                setDoctorProfile({
                    specialty: profRes.data.specialty || '',
                    contact: profRes.data.contact || '',
                    full_name: profRes.data.full_name || '',
                    email: profRes.data.email || '',
                    mobile_no: profRes.data.mobile_no || ''
                });
            }
        } catch(err) {
            console.error(err);
        }
    };
    pullAppointments();
  }, [navigate, username]);

  const handleApprove = async (appId) => {
    const scheduledDate = prompt("Enter Appointment Date & Time (e.g., Oct 25, 10:00 AM):");
    if(!scheduledDate) return;

    try {
       await api.put(`/appointments/${appId}`, { status: `Approved: ${scheduledDate}` });
       fetchAppointments();
    } catch(err) {
       alert("Error updating status");
    }
  }

  const viewRecord = async (patient_username) => {
      setSelectedPatient(patient_username);
      try {
          const res = await api.get(`/profile/${patient_username}`);
          setProfileData(res.data);
      } catch(err) {
          console.error(err);
      }
  }

  const closeRecord = () => {
      setSelectedPatient(null);
      setProfileData(null);
  }

  const issuePrescription = async (e) => {
      e.preventDefault();
      try {
          await api.post('/prescriptions/', {
             doctor_username: username,
             patient_username: selectedPatient,
             ...prescriptionForm
          });
          alert("Prescription officially issued to patient queue.");
          setPrescriptionForm({ medication: '', dosage: '', instructions: '' });
      } catch(err) {
          alert("Error distributing prescription.");
      }
  }

  const generateBill = async () => {
        try {
            const billData = {
                patient_username: selectedPatient,
                amount: invoiceFee,
                description: "Standard Diagnostic Consultation",
                paid: true
            };
            const res = await api.post('/billing/', billData);
            
            if(res.data.id){
                const response = await api.get(`/billing/download/${res.data.id}`, { responseType: 'blob' });
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `Nova_Invoice_${res.data.id}.pdf`);
                document.body.appendChild(link);
                link.click();
            }
        } catch(err) {
            alert("Error generating bill PDF");
        }
  }

  const pendingCount = appointments.filter(a => a.status === 'pending').length;
  // Dynamic INR Rupee mapping per appointment
  const estimatedRevenue = appointments.length * invoiceFee;

  const saveDoctorProfile = async (e) => {
      e.preventDefault();
      try {
          await api.put('/profile/', { username, ...doctorProfile });
          alert("Physician Profile Successfully Deployed to Network!");
      } catch (err) {
          alert("Failed saving profile info.");
      }
  };

  return (
    <DashboardLayout role="Doctor" title="Physician Workspace">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '3rem' }}>
            <div className="card" style={{ height: 'fit-content' }}>
                <h2 style={{fontSize: '2.2rem'}}>Your Appointments</h2>
                <p className="subtitle" style={{color: '#64748b', fontSize: '1.1rem', marginBottom: '2rem'}}>Manage patient triage bookings</p>
                {appointments.length === 0 ? <p style={{color: '#94a3b8', fontSize: '1.2rem', fontWeight: 'bold'}}>No scheduled appointments at this time.</p> : (
                <ul style={{listStyle: 'none', padding: 0}}>
                    {appointments.map(app => (
                    <li key={app._id} style={{padding: '2rem', background: '#f8fafc', borderRadius: '1.5rem', marginBottom: '1.5rem', border: '1px solid #f1f5f9', boxShadow: '0 4px 10px rgba(0,0,0,0.02)'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                            <div>
                                <strong style={{color: '#0f172a', fontSize: '1.4rem'}}>Patient: <span style={{color: '#3b82f6'}}>{app.patient_username}</span></strong> <br/>
                                <div style={{marginTop: '0.8rem', color: '#64748b', lineHeight: '1.6', fontSize: '1.1rem'}}>
                                    Requested On: <strong style={{color: '#334155'}}>{app.date}</strong> <br/>
                                    Reason: <strong style={{color: '#334155'}}>{app.reason}</strong> <br/>
                                </div>
                                <div style={{marginTop: '1rem'}}>
                                    <span style={{ fontWeight: '900', padding: '0.5rem 1.5rem', borderRadius: '999px', background: '#ffffff', border: '1px solid #e2e8f0', color: app.status === 'pending' ? '#b45309' : '#166534', fontSize: '0.9rem', boxShadow: '0 2px 5px rgba(0,0,0,0.02)'}}>
                                        {app.status.toUpperCase()}
                                    </span>
                                </div>
                            </div>
                            
                            <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                                {app.status === 'pending' ? (
                                    <button onClick={() => handleApprove(app._id)} className="btn-pill" style={{padding: '1rem 2rem', background: '#3b82f6', width: '200px'}}>Approve Date</button>
                                ) : (
                                    <button onClick={() => viewRecord(app.patient_username)} className="btn-pill" style={{padding: '1rem 2rem', background: '#10b981', width: '200px'}}>View Record</button>
                                )}
                            </div>
                        </div>
                    </li>
                    ))}
                </ul>
                )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                <div className="card" style={{ height: 'fit-content' }}>
                    <h3 style={{fontSize: '1.5rem'}}>Operations Intelligence</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '1.5rem', marginTop: '1.5rem' }}>
                        <div style={{ padding: '1.5rem', background: '#eff6ff', borderRadius: '1.5rem', border: '1px solid #bfdbfe', textAlign: 'center' }}>
                            <p style={{ margin: 0, color: '#3b82f6', fontSize: '0.85rem', fontWeight: '900', letterSpacing: '1px' }}>TOTAL PATIENTS</p>
                            <p style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0.5rem 0', color: '#1e3a8a' }}>{appointments.length}</p>
                        </div>
                        <div style={{ padding: '1.5rem', background: '#fef2f2', borderRadius: '1.5rem', border: '1px solid #fecaca', textAlign: 'center' }}>
                            <p style={{ margin: 0, color: '#ef4444', fontSize: '0.85rem', fontWeight: '900', letterSpacing: '1px' }}>PENDING</p>
                            <p style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0.5rem 0', color: '#991b1b' }}>{pendingCount}</p>
                        </div>
                    </div>
                </div>
                
                <div className="card" style={{ height: 'fit-content' }}>
                    <h3 style={{fontSize: '1.5rem'}}>Financial Operations</h3>
                    <div style={{ padding: '2rem', background: '#ffffff', borderRadius: '1.5rem', border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: 'inset 0 4px 15px rgba(0,0,0,0.02)', marginTop: '1.5rem' }}>
                        <p style={{ margin: 0, color: '#10b981', fontWeight: '900', letterSpacing: '1.5px', fontSize: '0.9rem' }}>ESTIMATED REVENUE</p>
                        {/* Displaying Revenue in INR Currency Formatting smoothly mapped off Appointment count */}
                        <p style={{ fontSize: '2.8rem', fontWeight: '900', margin: '0.5rem 0 1rem 0', color: '#059669', textShadow: '0 4px 15px rgba(16, 185, 129, 0.2)' }}>₹{estimatedRevenue.toLocaleString('en-IN')}</p>
                        <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem', fontWeight: 'bold' }}>*Calculated at ₹1,500 base diagnostic fee.</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Physician Administrative Profile Node */}
        <div className="card fade-in" style={{ marginTop: '4rem', padding: '4rem', borderRadius: '2rem' }}>
            <h3 style={{fontSize: '2rem', marginBottom: '1rem'}}>Physician Network Identity</h3>
            <p style={{color: '#64748b', fontSize: '1.2rem', marginBottom: '3rem'}}>Update your secure public specialization and hospital routing contact metadata.</p>

            <form onSubmit={saveDoctorProfile} style={{display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px'}}>
                <div style={{display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '2.5rem'}}>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <label style={{color: '#64748b', fontWeight: '900', fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '0.5px'}}>PHYSICIAN FULL NAME</label>
                        <input type="text" className="input" value={doctorProfile.full_name} onChange={e => setDoctorProfile({...doctorProfile, full_name: e.target.value})} style={{margin: 0, borderRadius: '1rem', background: '#f8fafc', padding: '1.5rem'}} placeholder="e.g. Dr. Meredith Grey" />
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <label style={{color: '#64748b', fontWeight: '900', fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '0.5px'}}>CLINICAL SPECIALITY</label>
                        <input type="text" className="input" value={doctorProfile.specialty} onChange={e => setDoctorProfile({...doctorProfile, specialty: e.target.value})} style={{margin: 0, borderRadius: '1rem', background: '#f8fafc', padding: '1.5rem'}} placeholder="e.g. Neurologist, Head Surgeon" />
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <label style={{color: '#64748b', fontWeight: '900', fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '0.5px'}}>DIRECT EMAIL TERMINAL</label>
                        <input type="email" className="input" value={doctorProfile.email} onChange={e => setDoctorProfile({...doctorProfile, email: e.target.value})} style={{margin: 0, borderRadius: '1rem', background: '#f8fafc', padding: '1.5rem'}} placeholder="e.g. doctor@hospital.com" />
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <label style={{color: '#64748b', fontWeight: '900', fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '0.5px'}}>SECURE MOBILE COMMS</label>
                        <input type="tel" className="input" value={doctorProfile.mobile_no} onChange={e => setDoctorProfile({...doctorProfile, mobile_no: e.target.value})} style={{margin: 0, borderRadius: '1rem', background: '#f8fafc', padding: '1.5rem'}} placeholder="Primary dispatch routing number" />
                    </div>
                </div>
                <button type="submit" className="btn-pill" style={{background: '#1e293b', padding: '1.5rem', fontSize: '1.2rem', boxShadow: '0 8px 25px rgba(30, 41, 59, 0.4)', marginTop: '1rem', width: '300px'}}>Deploy Secure Profile</button>
            </form>
        </div>

        {selectedPatient && profileData && (
            <div className="fade-in" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(241, 245, 249, 0.7)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
                <div className="card" style={{ width: '1200px', maxWidth: '95%', maxHeight: '90vh', overflowY: 'auto', border: '1px solid rgba(255,255,255,1)', boxShadow: '0 25px 80px rgba(0,0,0,0.1)', background: 'rgba(255, 255, 255, 0.95)' }}>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '1.5rem'}}>
                        <h2 style={{margin: 0, color: '#0f172a', fontSize: '2.2rem'}}>Active Record: <span style={{color: '#3b82f6'}}>{selectedPatient}</span></h2>
                        <span onClick={closeRecord} style={{cursor: 'pointer', fontSize: '3rem', color: '#f43f5e', lineHeight: '1', fontWeight: 'bold'}}>&times;</span>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '4rem' }}>
                        <div>
                            <h3 style={{color: '#64748b', marginBottom: '2rem', fontSize: '1.6rem'}}>Vital Details</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{padding: '2rem', background: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '1.5rem'}}>
                                    <strong style={{color: '#64748b', display: 'block', fontSize: '1rem', marginBottom: '0.5rem', letterSpacing: '1px'}}>AGE</strong> <span style={{color: '#0f172a', fontSize: '1.6rem', fontWeight: '900'}}>{profileData.age || 'N/A'}</span>
                                </div>
                                <div style={{padding: '2rem', background: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '1.5rem'}}>
                                    <strong style={{color: '#64748b', display: 'block', fontSize: '1rem', marginBottom: '0.5rem', letterSpacing: '1px'}}>GENDER</strong> <span style={{color: '#0f172a', fontSize: '1.6rem', fontWeight: '900'}}>{profileData.gender || 'N/A'}</span>
                                </div>
                                <div style={{padding: '2rem', background: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '1.5rem'}}>
                                    <strong style={{color: '#64748b', display: 'block', fontSize: '1rem', marginBottom: '0.5rem', letterSpacing: '1px'}}>BLOOD GROUP</strong> <span style={{color: '#ef4444', fontSize: '1.6rem', fontWeight: '900'}}>{profileData.blood_group || 'N/A'}</span>
                                </div>
                                <div style={{padding: '2rem', background: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '1.5rem'}}>
                                    <strong style={{color: '#64748b', display: 'block', fontSize: '1rem', marginBottom: '0.5rem', letterSpacing: '1px'}}>WEIGHT</strong> <span style={{color: '#0f172a', fontSize: '1.6rem', fontWeight: '900'}}>{profileData.weight || 'N/A'} <span style={{fontSize: '1rem', fontWeight: 'bold'}}>kg</span></span>
                                </div>
                                <div style={{padding: '2rem', background: '#ffffff', border: '2px solid #e2e8f0', borderRadius: '1.5rem'}}>
                                    <strong style={{color: '#94a3b8', display: 'block', fontSize: '1rem', marginBottom: '0.8rem', letterSpacing: '1px'}}>HEART RATE</strong> <span style={{color: '#0f172a', fontSize: '2rem', fontWeight: '900'}}>{profileData.heart_rate || 'N/A'} <span style={{fontSize: '1.1rem', fontWeight: 'bold', color: '#94a3b8'}}>BPM</span></span>
                                </div>
                                <div style={{padding: '2rem', background: '#ffffff', border: '2px solid #e2e8f0', borderRadius: '1.5rem'}}>
                                    <strong style={{color: '#94a3b8', display: 'block', fontSize: '1rem', marginBottom: '0.8rem', letterSpacing: '1px'}}>BLOOD PRESSURE</strong> <span style={{color: '#0f172a', fontSize: '2rem', fontWeight: '900'}}>{profileData.blood_pressure || 'N/A'}</span>
                                </div>
                            </div>
                            
                            <div style={{padding: '2.5rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '1.5rem'}}>
                                <h4 style={{color: '#dc2626', margin: '0 0 1rem 0', fontSize: '1.3rem'}}>Known Allergies</h4>
                                <p style={{margin: 0, color: '#991b1b', fontSize: '1.1rem', lineHeight: '1.6', fontWeight: 'bold'}}>{profileData.allergies || 'No known allergies reported.'}</p>
                            </div>
                        </div>

                        <div>
                            <h3 style={{color: '#64748b', marginBottom: '2rem', fontSize: '1.6rem'}}>Issue Prescription</h3>
                            <form onSubmit={issuePrescription} style={{background: '#ffffff', padding: '3rem', borderRadius: '2rem', border: '1px solid #e2e8f0', boxShadow: '0 10px 40px rgba(0,0,0,0.03)'}}>
                                <input 
                                    className="input" 
                                    placeholder="Medication Name (e.g. Amoxicillin)" 
                                    value={prescriptionForm.medication}
                                    onChange={(e) => setPrescriptionForm({...prescriptionForm, medication: e.target.value})}
                                    required
                                />
                                <input 
                                    className="input" 
                                    placeholder="Dosage (e.g. 500mg)" 
                                    value={prescriptionForm.dosage}
                                    onChange={(e) => setPrescriptionForm({...prescriptionForm, dosage: e.target.value})}
                                    required
                                />
                                <textarea 
                                    className="input" 
                                    placeholder="Instructions (e.g. Take twice daily after meals)" 
                                    value={prescriptionForm.instructions}
                                    onChange={(e) => setPrescriptionForm({...prescriptionForm, instructions: e.target.value})}
                                    rows="5"
                                    style={{borderRadius: '1.5rem'}}
                                ></textarea>
                                
                                <div style={{marginTop: '2rem', padding: '2rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '1.5rem'}}>
                                    <label style={{color: '#b91c1c', fontWeight: '900', fontSize: '1.1rem', letterSpacing: '1px', display: 'block', marginBottom: '1rem'}}>DIAGNOSTIC FEE (₹)</label>
                                    <input 
                                        type="number" 
                                        className="input" 
                                        value={invoiceFee}
                                        onChange={(e) => setInvoiceFee(e.target.value)}
                                        style={{background: '#ffffff', margin: 0}}
                                    />
                                    <button type="button" onClick={generateBill} className="btn-pill" style={{background: '#ef4444', marginTop: '1.5rem', boxShadow: '0 8px 25px rgba(239, 68, 68, 0.4)'}}>Generate Financial Invoice PDF</button>
                                </div>
                                <button type="submit" className="btn-pill" style={{background: '#3b82f6', marginTop: '1.5rem', boxShadow: '0 8px 25px rgba(59, 130, 246, 0.4)'}}>Authorize & Distribute</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </DashboardLayout>
  );
}

export default Doctor;
