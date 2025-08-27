import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./RentalForm.css";
import axios from "axios";

const GuideBookingForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, totalPrice } = location.state || { cartItems: [], totalPrice: 0 };

  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [bookingDateTime, setBookingDateTime] = useState("");
  const [returnDateTime, setReturnDateTime] = useState("");

  const handleInputChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const orderData = {
      user: userDetails,
      cart: cartItems,
      total: totalPrice,
      bookingDateTime,
      returnDateTime
    };

    try {
      await axios.post("http://localhost:5000/api/guide-bookings", orderData);
      alert("Guide booking confirmed successfully!");
      navigate("/");
    } catch (error) {
      console.error("Order error:", error);
      alert("Error confirming guide booking");
    }
  };

  return (
    <div className="rental-form-container">
      <h2>Confirm Your Guide Booking</h2>
      <form onSubmit={handleSubmit} className="rental-form">
        <div className="form-group">
          <label>Name</label>
          <input name="name" value={userDetails.name} onChange={handleInputChange} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input name="email" type="email" value={userDetails.email} onChange={handleInputChange} required />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input name="phone" value={userDetails.phone} onChange={handleInputChange} required />
        </div>

        <div className="form-group">
          <label>Booking Date & Time</label>
          <input
            type="datetime-local"
            value={bookingDateTime}
            onChange={(e) => setBookingDateTime(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Return Date & Time</label>
          <input
            type="datetime-local"
            value={returnDateTime}
            onChange={(e) => setReturnDateTime(e.target.value)}
            required
          />
        </div>

        <h4>Your Guides</h4>
        <div className="cart-summary">
          {cartItems.map((guide, idx) => (
            <div key={idx} className="cart-summary-item">
              <img
                src={`http://localhost:5000/uploads/${guide.photo}`}
                alt={guide.name}
              />
              <div>
                <strong>{guide.name}</strong><br />
                {guide.bestFor?.join(', ')}<br />
                Languages: {guide.languages?.join(', ')}
              </div>
              <div>${guide.price?.toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="total">Total Price: ${totalPrice.toFixed(2)}</div>

        <button type="submit" className="confirm-btn">Confirm Booking</button>
      </form>
    </div>
  );
};

export default GuideBookingForm;
