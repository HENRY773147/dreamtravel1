import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './EditVehicle.css';


const EditVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [message, setMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    fetchVehicles();

    if (location.state?.fromAdmin) {
      navigate('.', { replace: true });
    }
  });
  
const fetchVehicles = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/vehicles');
      setVehicles(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (vehicle_id) => {
    try {
      await axios.delete(`http://localhost:5000/api/vehicles/${vehicle_id}`);
      setMessage("Vehicle deleted successfully.");
      setDeleteConfirm(null);
      fetchVehicles();
    } catch (error) {
      console.error(error);
      setMessage('Error deleting vehicle');
    }
  };

  return (
    <div className="edit-container">
      {message && (
        <div className="alert alert-warning">{message}
        <button
        onClick={() => setMessage('')}
        className="btn btn-sm btn-outline-dark ms-3"
      >
        OK
      </button>
    </div>
  
      )}

      {deleteConfirm && (
        <div className="alert alert-warning">
          Are you sure you want to delete vehicle ID {deleteConfirm}?
          <button onClick={() => handleDelete(deleteConfirm)} className="btn btn-danger mx-3">Delete</button>
          <button onClick={() => setDeleteConfirm(null)} className="btn btn-secondary">Cancel</button>
        </div>
      )}

<Link to="/admin/Vehicle/Add" className="btn btn-dark mb-3">Add New</Link>
 <Link to="/admin/Vehicle/Booked" className="btn btn-secondary">
    Booked Vehicles
  </Link>
  
      <table className="table text-center">
        <thead className="table-dark">
          <tr>
            <th>Vehicle ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Number</th>
            <th>Owner</th>
            <th>Passengers</th>
            <th>Price($ /hour)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map(vehicle => (
           
          <tr
      key={vehicle.vehicle_id}
      className={vehicle.isAvailable ? '' : 'table-danger'}
    >

              <td>{vehicle.vehicle_id}</td>
              <td><img src={`http://localhost:5000/uploads/${vehicle.vehicle_image}`} alt="" height="100" /></td>
              <td>{vehicle.vehicle_name}</td>
              <td>{vehicle.vehicle_no}</td>
              <td>{vehicle.vehicle_owner}</td>
              <td>{vehicle.Passengers}</td>
              <td>{vehicle.vehicle_price}</td>
             
              <td>
              <Link 
  to={`/admin/Vehicle/Update/${vehicle.vehicle_id}`}  className="btn btn-primary btn-sm mx-1">Edit</Link>
                <button onClick={() => setDeleteConfirm(vehicle.vehicle_id)} className="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    
  );
};

export default EditVehicles;
