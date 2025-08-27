//inform.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Footer from './Footer';

function Inform() {
  const [safetyKey, setSafetyKey] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  const handleSend = async () => {
    if (!safetyKey.trim() || !status.trim()) {
      alert('Please fill in both Safety Key and Status.');
      return;
    }
    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      const { latitude, longitude } = position.coords;
      await axios.post('http://localhost:5000/api/childtracking/inform', {
        safetyKey,
        status,
        latitude,
        longitude,
      });
      alert('Location and status sent successfully!');
      navigate('/');
    } catch (error) {
      alert('Error sending information: ' + error.response?.data?.message || error.message);
    }
  };

  return (
    <>
    <div style={{
      minHeight: '100vh',
      width: '100%',
      backgroundImage: "url('/child.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      color: '#fff'
    }}>
      <br />
      <br />
      <br />
      <br />
      <br />
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        marginBottom: '1rem',
        textAlign: 'center'
      }}>Tell them you are here....</h1>
      <div style={{
        padding: '0.5rem',
        borderRadius: '0.5rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        maxWidth: '800px',
        margin: '5rem auto 0'
      }}>
        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Enter your provided safety key</p>
          <input
            type="number"
            placeholder="safety key"
            value={safetyKey}
            onChange={(e) => setSafetyKey(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              backgroundColor: '#4b5563',
              border: '1px solid #6b7280',
              borderRadius: '0.25rem',
              color: '#fff',
              fontSize: '1rem'
            }}
          />
          <p style={{ fontSize: '1.125rem', margin: '0.5rem 0' }}>Enter the status you want to inform them</p>
          <textarea
            placeholder="describe your status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              height: '8rem',
              backgroundColor: '#4b5563',
              border: '1px solid #6b7280',
              borderRadius: '0.25rem',
              color: '#fff',
              fontSize: '1rem',
              resize: 'none'
            }}
          />
          <button
            style={{
              width: '100%',
              backgroundColor: '#c2410c',
              color: '#fff',
              fontWeight: 'bold',
              padding: '1rem',
              borderRadius: '0.25rem',
              border: 'none',
              cursor: 'pointer',
              marginTop: '1rem',
              fontSize: '1.5rem',
              marginLeft: '2px'
            }}
            onClick={handleSend}
            onMouseOver={(e) => e.target.style.backgroundColor = '#9a3412'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#c2410c'}
          >
            ---SEND---
          </button>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default Inform;