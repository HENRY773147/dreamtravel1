// BookedGuide.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './BookedGuide.css';

const BookedGuide = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/guide-bookings/active");
      const activeBookings = res.data.filter(b => b.status !== "Cancelled");
      setBookings(activeBookings);
    } catch (err) {
      setError('Failed to fetch bookings.');
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/guide-bookings/${id}`, { status: newStatus });
      fetchBookings(); // refresh
    } catch (err) {
      setError('Failed to update status.');
      console.error(err);
    }
  };

  if (loading) return <p className="status-text">Loading bookings...</p>;
  if (error) return <p className="status-text error">{error}</p>;
  if (bookings.length === 0) return <p className="status-text">No bookings found.</p>;

  return (
    <div className="booked-container">
      <h2 className="page-title">📋 Booked Guide List</h2>
      <div className="table-responsive">
        <table className="booked-table">
          <thead>
            <tr>
              <th>Guide</th>
              <th>Customer</th>
              <th>Destination</th>
              <th>Date</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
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
                  <span className={`badge badge-${b.status.toLowerCase()}`}>
                    {b.status}
                  </span>
                </td>
                <td>
                  {b.status === 'Pending' && (
                    <>
                      <button className="btn-update success" onClick={() => updateStatus(b._id, 'Completed')}>✅ Complete</button>
                      <button className="btn-update danger" onClick={() => updateStatus(b._id, 'Cancelled')}>❌ Cancel</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookedGuide;
