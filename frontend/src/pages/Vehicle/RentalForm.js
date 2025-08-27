import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./RentalForm.css";

const MS_HOUR = 1000 * 60 * 60;
const MS_DAY  = MS_HOUR * 24;

const RentalForm = () => {
  const { state } = useLocation();
  const cartItemsInitial = useMemo(() => state?.cartItems || [], [state]);
  const initialCartTotal = state?.totalPrice || 0;
  const navigate = useNavigate();

  /*  user details */
  const [userDetails, setUserDetails] = useState({
    name  : "",
    email : "",
    phone : "",
  });

  const [bookingDateTime, setBookingDateTime] = useState("");
  const [returnDateTime,  setReturnDateTime ] = useState("");

  const [priceSummary, setPriceSummary] = useState({
    items : cartItemsInitial,
    total : initialCartTotal
  });

  /* dynamic price recompute  */
  useEffect(() => {
    if (!bookingDateTime || !returnDateTime) return;

    const diffMs = new Date(returnDateTime) - new Date(bookingDateTime);

    const items = cartItemsInitial.map(item => {
      let duration = Math.ceil(diffMs / MS_HOUR);
      let rental_type = "hour";

      if (duration >= 24) {
        rental_type = "day";
        duration = Math.ceil(diffMs / MS_DAY);
      }

      const price =
        rental_type === "hour"
          ? duration * item.vehicle_price
          : duration * item.vehicle_price * 24;

      return { ...item, duration, rental_type, price };
    });

    const total = items.reduce((s, i) => s + i.price, 0);
    setPriceSummary({ items, total });
  }, [bookingDateTime, returnDateTime, cartItemsInitial]);

  
console.log("cartItemsInitial:", cartItemsInitial);

  const handleUserChange = e =>
    setUserDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));

 /* …top of file stays exactly the same … */

const handleSubmit = async e => {
  e.preventDefault();

  /* quick sanity‑check on date order */
  if (new Date(returnDateTime) <= new Date(bookingDateTime)) {
    alert("Return time must be after booking time");
    return;
  }

  /* build payload we already had */
  const bookings = priceSummary.items.map(item => ({
    vehicle_id   : item.vehicle_id,
    vehicle_name : item.vehicle_name,
    vehicle_no   : item.vehicle_no,
    rental_type  : item.rental_type,
    duration     : item.duration,
    price        : item.price,
    bookedFrom   : new Date(bookingDateTime),
    returnAt     : new Date(returnDateTime),
    returned     : false
  }));

  const orderData = {
    user  : userDetails,
    bookings,
    total : priceSummary.total
  };

  /* generate invoice id *once* so e‑mail & UI show the same number */
  const invoiceId = `INV-${Math.floor(100000 + Math.random() * 900000)}`;

  try {
    /* store booking in DB */
    await axios.post("http://localhost:5000/api/bookings", orderData);

    /* send e‑mail with invoice details */
    const emailData = {
      invoiceId,
      email      : userDetails.email,
      name       : userDetails.name,
      vehicle    : priceSummary.items[0],   //  first vehicle
      bookedFrom : bookingDateTime,
      returnAt   : returnDateTime,
      total      : priceSummary.total
    };
    await axios.post(
      "http://localhost:5000/api/email/send-invoice",
      emailData
    );

    /*  navigate to on‑screen invoice */
    navigate("/invoice", {
      state: {
        invoiceId,
        user      : userDetails,
        vehicle   : priceSummary.items[0],
        bookedFrom: bookingDateTime,
        returnAt  : returnDateTime,
        total     : priceSummary.total
      }
    });
  } catch (err) {
    console.error("Order / e‑mail error:", err);
    alert("Something went wrong while confirming the order.");
  }
};


  
  return (
    <div className="rental-form-page">
    <div className="rental-form-container">
      <h2>Confirm Your Rental</h2>

      <form className="rental-form" onSubmit={handleSubmit}>
        {/* user information */}
        <div className="form-group">
          <label>Name</label>
          <input name="name" value={userDetails.name}
                 onChange={handleUserChange} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input name="email" type="email" value={userDetails.email}
                 onChange={handleUserChange} required />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input name="phone" value={userDetails.phone}
                 onChange={handleUserChange} required />
        </div>

        {/* booking window */}
        <div className="form-group">
          <label>Booking Date & Time</label>
          <input type="datetime-local" value={bookingDateTime}
                 onChange={e => setBookingDateTime(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Return Date & Time</label>
          <input type="datetime-local" value={returnDateTime}
                 onChange={e => setReturnDateTime(e.target.value)} required />
        </div>

        {/* cart summary */}
        <h4>Your Vehicles</h4>
        <div className="cart-summary">
          {priceSummary.items.map((item, idx) => (
            <div key={idx} className="cart-summary-item">
              <img src={`http://localhost:5000/uploads/${item.vehicle_image}`} alt="" />
              <div>
                <strong>{item.vehicle_name}</strong><br />
                ID: {item.vehicle_id}<br />
                No: {item.vehicle_no}<br />
               {item.rental_type} × {item.duration}

              </div>
              <div>${item.price.toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="total">
          Total Price: ${priceSummary.total.toFixed(2)}
        </div>

        <button type="submit" className="confirm-btn">
          Confirm Order
        </button>
      </form>
    </div>
    </div>
  );
};

export default RentalForm;

