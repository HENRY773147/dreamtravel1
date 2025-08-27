import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateVehicle = () => {
  const { vehicle_id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    vehicle_name: '',
    vehicle_no: '',
    vehicle_owner: '',
    Passengers:'',
    vehicle_price: '',
    vehicle_image: null,
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/vehicles`)
      .then(res => {
        const vehicle = res.data.find(v => v.vehicle_id === vehicle_id);
        if (vehicle) {
          const price = String(vehicle.vehicle_price).replace(/\$/g, '').replace('.00', '').trim();


          setFormData({
            vehicle_id: vehicle.vehicle_id,
            vehicle_name: vehicle.vehicle_name,
            vehicle_no: vehicle.vehicle_no,
            vehicle_owner: vehicle.vehicle_owner,
            Passengers:vehicle.Passengers,
            vehicle_price: price ||  '',
            vehicle_image: null, 
          });
        }
      });
  }, [vehicle_id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, vehicle_image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

  
    const data = new FormData();

      if (formData.vehicle_name) data.append('vehicle_name', formData.vehicle_name);
  if (formData.vehicle_no) data.append('vehicle_no', formData.vehicle_no);
  if (formData.vehicle_owner) data.append('vehicle_owner', formData.vehicle_owner);
  if (formData.Passengers) data.append('Passengers', formData.Passengers);
  if (formData.vehicle_price) {
    const parsedPrice = parseFloat(formData.vehicle_price);
    if (!isNaN(parsedPrice)) {
      data.append('vehicle_price', parsedPrice);
    }
  }
  if (formData.vehicle_image) {
    data.append('vehicle_image', formData.vehicle_image);
  }

    try {
      await axios.put(`http://localhost:5000/api/vehicles/${vehicle_id}`, data);
      setMessage('Vehicle updated successfully');
      /*setTimeout(() => navigate('/Vehicle/Edit'), 1500);*/
    } catch (error) {
      console.error(error);
      setMessage('Failed to update vehicle');
    }
  };

  return (
    <div className="edit-container">
      <h3>Edit Vehicle Information</h3>
      <p>Click update after changing any information</p>

      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="row mb-3">
          <div className="col">
  <label>Vehicle ID:</label>
  <input
    type="text"
    className="form-control"
    name="vehicle_id"
    value={formData.vehicle_id}
    readOnly
  />
</div>

          <div className="col">
            <label>Vehicle Name:</label>
            <input type="text" className="form-control" name="vehicle_name" value={formData.vehicle_name} onChange={handleChange} />
          </div>

          <div className="col">
            <label>Vehicle Number:</label>
            <input type="text" className="form-control" name="vehicle_no" value={formData.vehicle_no} onChange={handleChange} />
          </div>

          <div className="col">
            <label>Owner:</label>
            <input type="text" className="form-control" name="vehicle_owner" value={formData.vehicle_owner} onChange={handleChange} />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col">
            <label>Vehicle Price ($):</label>
            <input type="number" className="form-control" name="vehicle_price" value={formData.vehicle_price} onChange={handleChange} />
          </div>

          <div className="col">
            <label>Passengers:</label>
            <input type="number" className="form-control" name="Passengers" value={formData.Passengers} onChange={handleChange} />
          </div>

          <div className="col">
            <label>Upload New Image (optional):</label>
            <input type="file" className="form-control" onChange={handleFileChange} accept="image/*" />
          </div>
        </div>

        <button type="submit" className="btn btn-success">Update</button>
        <button type="button" onClick={() => navigate('/admin/Vehicle/Edit')} className="btn btn-danger mx-2">Cancel</button>
      </form>
    </div>
  );
};

export default UpdateVehicle;

