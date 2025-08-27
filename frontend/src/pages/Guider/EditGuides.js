// src/pages/Guider/EditGuides.js
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './EditGuides.css';

const EditGuides = () => {
  const [guides, setGuides] = useState([]);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [message, setMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    fetchGuides();
    if (location.state?.fromAdmin) {
      navigate('.', { replace: true });
    }
  });

  const fetchGuides = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/guides');
      console.log("Fetched guides:", res.data); // ✅ Debug log
      setGuides(res.data);
    } catch (error) {
      console.error("Error fetching guides:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/guides/${id}`);
      setMessage('Guide deleted successfully.');
      setDeleteConfirm(null);
      fetchGuides();
    } catch (error) {
      console.error(error);
      setMessage('Error deleting guide');
    }
  };
 
  return (
    <div className="edit-container">
      {message && (
        <div className="alert alert-warning">
          {message}
          <button onClick={() => setMessage('')} className="btn btn-sm btn-outline-dark ms-3">
            OK
          </button>
        </div>
      )}

      {deleteConfirm && (
        <div className="alert alert-warning">
          Are you sure you want to delete this guide?
          <button onClick={() => handleDelete(deleteConfirm)} className="btn btn-danger mx-3">
            Delete
          </button>
          <button onClick={() => setDeleteConfirm(null)} className="btn btn-secondary">
            Cancel
          </button>
        </div>
      )}

      <Link to="/admin/Guider/Add" className="btn btn-dark mb-3">Add New Guide</Link>
      <Link to="/admin/Guider/Booked" className="btn btn-secondary">Booked Guides</Link>
      <Link to="/admin/Guider/Completed" className="btn btn-success">Completed Bookings</Link>
    

      <table className="table text-center">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Image</th>
            <th>Age</th>
            <th>Offer</th>
            <th>Price</th>
            <th>Best For</th>
            <th>Languages</th>
             <th>Phone</th>
            <th>Actions</th>
         
          </tr>
        </thead>
        <tbody>
          {guides.map((guide) => (
            <tr key={guide._id}>
              <td>{guide.name}</td>
              <td>
                <img src={guide.photoBase64} alt="guide" height="60" style={{ borderRadius: '10px' }} />
              </td>
              <td>{guide.age}</td>
              <td>{guide.offer}</td>
              <td>{guide.price}</td>
              <td>{guide.bestFor?.join(', ')}</td>
              <td>{guide.languages?.join(', ')}</td>
               <td>{guide.phone}</td>
              
              <td>
                <Link to={`/Guider/Update/${guide._id}`} className="btn btn-primary btn-sm mx-1">Edit</Link>
                <button onClick={() => setDeleteConfirm(guide._id)} className="btn btn-danger btn-sm">Delete</button>
                <Link to={`/admin/book/${guide._id}`} className="btn btn-success btn-sm">Book</Link>

              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Optional debug */}
      {/* <pre>{JSON.stringify(guides, null, 2)}</pre> */}
    </div>
  );
};

export default EditGuides;