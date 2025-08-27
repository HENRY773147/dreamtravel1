import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const BookGuideForm = () => {
  const { id } = useParams();
  const [guide, setGuide] = useState(null);

  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    destination: '',
    date: '',
    paymentMethod: ''
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchGuide = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/guides/${id}`);
        setGuide(res.data);
      } catch (err) {
        setMessage("❌ Could not load guide.");
      }
    };
    fetchGuide();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSendOTP = async () => {
    if (!form.email) {
      alert("Please enter your email first.");
      return;
    }
    try {
      await axios.post("http://localhost:5000/send-otp", { email: form.email });
      setOtpSent(true);
      alert("OTP sent to your email.");
    //} catch {
      //alert("Failed to send OTP.");
    //}
} catch (error) {
  console.error("OTP Error:", error.response?.data || error.message);
  alert("Failed to send OTP.");
}


  };

  const handleVerifyOTP = async () => {
    try {
      const res = await axios.post("http://localhost:5000/verify-otp", {
        email: form.email,
        otp
      });
      if (res.data.verified) {
        setIsVerified(true);
        alert("✅ Email verified!");
      } else {
        alert("❌ Invalid OTP.");
      }
    } catch {
      alert("❌ OTP verification failed.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isVerified) {
      alert("Please verify your email before booking.");
      return;
    }

    try {
      const payload = {
        ...form,
        guideId: guide._id,
        guideName: guide.name,
      };

      await axios.post('http://localhost:5000/book-guide', payload);
      setMessage('✅ Booking successful! Check your email for confirmation.');

      setForm({
        customerName: '',
        email: '',
        phone: '',
        destination: '',
        date: '',
        paymentMethod: ''
      });
      setOtpSent(false);
      setOtp('');
      setIsVerified(false);
    } catch (err) {
      console.error(err);
      setMessage('❌ Booking failed.');
    }
  };

  if (!guide) return <p>Loading guide...</p>;

  return (
    <div style={{ maxWidth: 500, margin: 'auto', padding: 20, marginTop:85 }}>
      <h2>Book Guide: {guide.name}</h2>

      {message && (
        <p style={{ color: message.startsWith('✅') ? 'green' : 'red' }}>{message}</p>
      )}

      <form onSubmit={handleSubmit}>

        <div style={{ marginBottom: 10 }}>
          <label>Your Name</label>
          <input
            type="text"
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            disabled={isVerified}
            style={{ width: '100%', padding: 8 }}
          />
          {!otpSent && !isVerified && (
            <button
              type="button"
              onClick={handleSendOTP}
              style={{ marginTop: 5, padding: '6px 12px' }}
            >
              Send OTP
            </button>
          )}
        </div>

        {otpSent && !isVerified && (
          <div style={{ marginBottom: 10 }}>
            <label>Enter OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={{ width: '100%', padding: 8 }}
            />
            <button
              type="button"
              onClick={handleVerifyOTP}
              style={{ marginTop: 5, padding: '6px 12px' }}
            >
              Verify OTP
            </button>
          </div>
        )}

        <div style={{ marginBottom: 10 }}>
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Destination</label>
          <input
            type="text"
            name="destination"
            value={form.destination}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Payment Method</label>
          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          >
            <option value="">-- Select Payment Method --</option>
            <option value="Cash">Cash</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Mobile Payment">Mobile Payment</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={!isVerified}
          style={{
            backgroundColor: isVerified ? '#4caf50' : 'gray',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: 5,
            cursor: isVerified ? 'pointer' : 'not-allowed'
          }}
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookGuideForm;
