//tracking.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Footer from './Footer';
import Chatbot from './chatbot';

function Tracking() {
  const [childName, setChildName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [safetyKey, setSafetyKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const navigate = useNavigate();

  const generateSafetyKey = async () => {
    if (!childName.trim() || !phoneNumber.trim() || !email.trim()) {
      alert('Please fill in all required fields: Child Name, Phone Number, and Email.');
      return;
    }
    try {
      const response = await axios.post('http://localhost:5000/api/childtracking/register', {
        name: childName,
        phoneNumber,
        email,
      });
      setSafetyKey(response.data.safetyKey);
     navigate('/components/Printkey', { state: { safetyKey: response.data.safetyKey } });
    } catch (error) {
      alert('Registration failed: ' + error.response?.data?.message || error.message);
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
      }}>"Secure their tiny steps, wherever it leads."</h1>
      <div style={{
        padding: '0.5rem',
        borderRadius: '0.5rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        gap: '50px',
        maxWidth: '1200px',
        margin: '2rem auto 0'
      }}>
        <div style={{ flex: 1, marginBottom: '1rem' }}>
          <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Enter your child's full name</p>
          <input
            type="text"
            placeholder="Child Full Name"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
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
          <p style={{ fontSize: '1.125rem', margin: '0.5rem 0' }}>Enter parents/guardian phone number</p>
          <input
            type="tel"
            placeholder="Guardian/Parent's Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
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
          <p style={{ fontSize: '1.125rem', margin: '0.5rem 0' }}>Enter Guardian/Parent's Email</p>
          <input
            type="email"
            placeholder="Guardian/Parent's Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
          <button
            onClick={generateSafetyKey}
            style={{
              width: '100%',
              backgroundColor: '#15803d',
              color: '#fff',
              fontWeight: 'bold',
              padding: '0.5rem 1rem',
              borderRadius: '0.25rem',
              border: 'none',
              cursor: 'pointer',
              marginTop: '0.5rem'
            }}
            disabled={!childName.trim() || !phoneNumber.trim() || !email.trim()}
            onMouseOver={(e) => e.target.style.backgroundColor = '#166534'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#15803d'}
          >
            REGISTER
          </button>
          {showKey && (
            <div style={{ marginTop: '1rem' }}>
              <input
                type="text"
                value={safetyKey}
                readOnly
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  backgroundColor: '#4b5563',
                  border: '1px solid #6b7280',
                  borderRadius: '0.25rem',
                  color: '#fff'
                }}
                placeholder="child safety key"
              />
              <p style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.25rem' }}>
                * Once display this key you must remember this 5 digit code
              </p>
            </div>
          )}
          <button
            style={{
              width: '100%',
              backgroundColor: '#b91c1c',
              color: '#fff',
              fontWeight: 'bold',
              padding: '1rem',
              borderRadius: '0.25rem',
              border: 'none',
              cursor: 'pointer',
              marginTop: '1rem'
            }}
            onClick={() => navigate('/components/inform')}
            onMouseOver={(e) => e.target.style.backgroundColor = '#991b1b'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#b91c1c'}
          >
            ---Inform Them---
          </button>
        </div>
        <div style={{
          flex: 1,
          padding: '0.25rem',
          borderRadius: '0.5rem',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          <ul style={{
            listStylePosition: 'inside',
            color: '#d1d5db',
            fontSize: '1.5rem',
            marginTop: '0.25rem',
            maxWidth: '350px'
          }}>
            <li style={{ marginBottom: '1rem' }}>· Register your child here</li>
            <li style={{ marginBottom: '1rem' }}>
              · Child must remember the safety key or note down and keep it safe with child
            </li>
            <li style={{ marginBottom: '1rem' }}>
              · When the child wants to share his/her location to parents press the{' '}
              <span style={{ color: '#ef4444', fontSize: '1.25rem' }}>"Inform Them"</span> button and enter the{' '}
              <span style={{ color: '#22c55e' }}>safety key</span>
            </li>
            <li>· Parents will inform child location and child status</li>
          </ul>
        </div>
      </div>
    </div>
    <Footer/>
    <Chatbot />
    </>
  );
}

export default Tracking;