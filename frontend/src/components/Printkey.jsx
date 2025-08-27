import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';
function Printkey() {
    const location = useLocation();
const safetyKey = location.state?.safetyKey || '';
  return (
    <>
   <div style={{
      minHeight: '100vh',
      width: '100%',
      backgroundImage: "url('/safe.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      color: '#fff'
    }}>
        <br />
        <br />
        <div style={{
            padding: '4rem',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            borderRadius: '8px',
            maxWidth: '650px',
            margin: 'auto',
            textAlign: 'center',
            marginTop: '100px'
            }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Dream Travel</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Your safety key is generated successfully.</p>
            <p style={{ fontSize: '3.2rem', marginBottom: '1rem',fontWeight:'bold' }}> {safetyKey}</p>
            
            <p style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.50rem' }}>
                * Use this code for send your Loacation and status to your guardians
              </p>
      
      </div>
    </div>
<Footer/>
    </>
  )
}

export default Printkey
