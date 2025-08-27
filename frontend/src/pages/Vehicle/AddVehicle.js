import { useState } from 'react';
import axios from 'axios';
import './AddVehicle.css';

const AddVehicle = () => {
  const [vehicleID, setVehicleID] = useState('');
  const [vehicleName, setVehicleName] = useState('');
  const [vehicleNo, setVehicleNo] = useState('');
  const [vehicleOwner, setVehicleOwner] = useState('');
  const [vehiclePrice, setVehiclePrice] = useState('');
  const [vehiclePassengers, setVehiclePassengers] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('vehicle_id', vehicleID);
    formData.append('vehicle_name', vehicleName);
    formData.append('vehicle_no', vehicleNo);
    formData.append('vehicle_owner', vehicleOwner);
    formData.append('vehicle_price', vehiclePrice);
    formData.append('Passengers',vehiclePassengers);
    formData.append('vehicle_image', imageFile); // Append the image file

    try {
      const res = await axios.post('http://localhost:5000/api/vehicles/add', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage(res.data.message); // Success message from the server
    } catch (err) {
      console.error('Error uploading vehicle:', err);
      setMessage('Error uploading vehicle');
    }
  };

  return (
    <div className="add-vehicle-form">
      <h2>Add Vehicle</h2>
      {message && <div className="alert alert-info">{message}</div>}
      
      <form onSubmit={handleSubmit}>
      <div className="form-group">
          <label>Vehicle ID:</label>
          <input 
            type="text" 
            className="form-control" 
            value={vehicleID} 
            onChange={(e) => setVehicleID(e.target.value)} 
            required
          />
        </div>

        <div className="form-group">
          <label>Vehicle Name:</label>
          <input 
            type="text" 
            className="form-control" 
            value={vehicleName} 
            onChange={(e) => setVehicleName(e.target.value)} 
            required
          />
        </div>
        
        <div className="form-group">
          <label>Vehicle Number:</label>
          <input 
            type="text" 
            className="form-control" 
            value={vehicleNo} 
            onChange={(e) => setVehicleNo(e.target.value)} 
            required
          />
        </div>
        
        <div className="form-group">
          <label>Vehicle Owner:</label>
          <input 
            type="text" 
            className="form-control" 
            value={vehicleOwner} 
            onChange={(e) => setVehicleOwner(e.target.value)} 
            required
          />
        </div>

        <div className="form-group">
          <label>Passengers:</label>
          <input 
            type="number" 
            className="form-control" 
            value={vehiclePassengers} 
            onChange={(e) => setVehiclePassengers(e.target.value)} 
            required
          />
        </div>

        <div className="form-group">
          <label>Vehicle Price($ /hour):</label>
          <input 
          type="text"
            className="form-control" 
            value={vehiclePrice} 
            onChange={(e) => setVehiclePrice(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Vehicle Image:</label>
          <input 
            type="file" 
            className="form-control" 
            onChange={(e) => setImageFile(e.target.files[0])} 
            required
          />
        </div>

        <button type="submit" className="btn btn-primary mt-3">Add Vehicle</button>
      </form>
    </div>
  );
};

export default AddVehicle;

