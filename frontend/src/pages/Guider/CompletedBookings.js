// CompletedBookings.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './BookedGuide.css';

const CompletedBookings = () => {
  const [completed, setCompleted] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCompleted = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get('http://localhost:5000/api/admin/guide-bookings/completed/all');
      setCompleted(res.data);
    } catch (err) {
      setError('Failed to fetch completed bookings.');
      console.error(err);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/guide-bookings/${id}`);
      setCompleted(prev => prev.filter(b => b._id !== id));
    } catch (err) {
      console.error("Failed to delete booking", err);
      alert("❌ Failed to delete booking");
    }
  };

  useEffect(() => {
    fetchCompleted();
  }, []);

  if (loading) return <p className="status-text">Loading completed bookings...</p>;
  if (error) return <p className="status-text error">{error}</p>;
  if (completed.length === 0) return <p className="status-text">No completed bookings found.</p>;

  return (
    <div className="booked-container">
      <h2 className="page-title">✅ Completed Guide Bookings</h2>
      <div className="table-responsive">
        <table className="booked-table">
          <thead>
            <tr>
              <th>Guide</th>
              <th>Customer</th>
              <th>Destination</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {completed.map(b => (
              <tr key={b._id}>
                <td>
                  <img
                    src={b.guidePhotoBase64 || "/default-guide.png"}
                    alt="guide"
                    className="guide-img"
                  />
                  <div>{b.guideName}</div>
                </td>
                <td>
                  <div>{b.customerName}</div>
                  <div>📧 {b.email}</div>
                  <div>📞 {b.phone}</div>
                </td>
                <td>{b.destination}</td>
                <td>{new Date(b.date).toLocaleDateString()}</td>
                <td>
                  <span className="badge badge-completed">
                    Completed
                  </span>
                </td>
                <td>
                  <button className="btn-update danger" onClick={() => handleDelete(b._id)}>🗑 Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompletedBookings;
