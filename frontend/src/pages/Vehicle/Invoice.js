
import React from "react";
//import { useLocation } from 'react-router-dom';
import { useLocation, useNavigate } from "react-router-dom";
import "./Invoice.css";

const Invoice = () => {
  const { state } = useLocation();   // ← data we just passed
  const nav       = useNavigate();

  if (!state) return <p>No invoice data.</p>;

  const {
    invoiceId,
    user,
    vehicle,
    bookedFrom,
    returnAt,
    total
  } = state;

  return (
    <div className="invoice-container">
        <h1>Thankyou Engage With Us</h1>
      <h2>Vehicle Rental Invoice</h2>

      <section className="invoice-section">
        <strong>Invoice&nbsp;ID:</strong> {invoiceId}
      </section>

      <section className="invoice-section">
        <h4>Customer</h4>
        <p>{user.name}</p>
        <p>{user.email}</p>
        <p>{user.phone}</p>
      </section>

      <section className="invoice-section">
        <h4>Vehicle</h4>
        <p>{vehicle.vehicle_name}</p>
        <p>No: {vehicle.vehicle_no}</p>
      </section>

      <section className="invoice-section">
        <h4>Dates</h4>
        <p>Booked&nbsp;From: {new Date(bookedFrom).toLocaleString()}</p>
        <p>Return&nbsp;At: {new Date(returnAt).toLocaleString()}</p>
      </section>

      <section className="invoice-section total">
        <strong>Total Price: ${total.toFixed(2)}</strong>
      </section>

      <button onClick={() => window.print()}>Print / Save PDF</button>
      <button onClick={() => nav("/")}>Back Home</button>
    </div>
  );
};

export default Invoice;
