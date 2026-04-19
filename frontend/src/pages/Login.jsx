import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (isLogin) {
        const res = await api.post('/auth/login', { username, password });
        localStorage.setItem('token', res.data.access_token);
        localStorage.setItem('role', res.data.role);
        localStorage.setItem('username', res.data.username);
        
        if (res.data.role === 'doctor') {
            navigate('/doctor');
        } else {
            navigate('/patient');
        }
      } else {
        await api.post('/auth/register', { username, password, role });
        setIsLogin(true);
        alert('Registered successfully. Please login.');
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Authentication Failed");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="card" style={{ maxWidth: '400px', width: '100%', margin: '0 auto' }}>
        <h2>{isLogin ? 'Login to HMS' : 'Register for HMS'}</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            className="input" 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            className="input" 
            required 
          />
          {!isLogin && (
            <select value={role} onChange={(e) => setRole(e.target.value)} className="input" style={{marginBottom: '1rem', appearance: 'none', background: 'rgba(0,0,0,0.2)'}}>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          )}
          <button type="submit" className="btn">{isLogin ? 'Login' : 'Register'}</button>
        </form>
        <p style={{marginTop: '1rem', cursor: 'pointer', color: '#60a5fa'}} onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default Login;
