import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCamera, FaHotel, FaMapMarkerAlt, FaUser, FaSpinner } from 'react-icons/fa';
import { addHotel } from '../../../services/adminService';
import './AddHotel.css';

const AddHotel = () => {
  const [formData, setFormData] = useState({
    hotel_name: '',
    hotel_address: '',
    hotel_owner: '',
    hotel_image: null
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, hotel_image: file });
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('hotel_name', formData.hotel_name);
      formDataToSend.append('hotel_address', formData.hotel_address);
      formDataToSend.append('hotel_owner', formData.hotel_owner);
      if (formData.hotel_image) {
        formDataToSend.append('hotel_image', formData.hotel_image);
      }

      await addHotel(formDataToSend);
      navigate('/admin/hotels');
    } catch (error) {
      console.error('Error adding hotel:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-hotel-container">
      <div className="form-container1">
        <h2 className="form-title1">
          <FaHotel className="title-icon1" />
          Add New Hotel
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="image-upload-container1">
            <div className="image-preview1">
              {previewImage ? (
                <img src={previewImage} alt="Hotel preview" className="preview-image1" />
              ) : (
                <FaCamera size={40} className="camera-icon1" />
              )}
            </div>
            <input
              accept="image/*"
              id="hotel-image-upload"
              type="file"
              onChange={handleImageChange}
              className="file-input1"
            />
            <label htmlFor="hotel-image-upload" className="upload-button1">
              <FaCamera className="button-icon1" />
              Upload Hotel Image
            </label>
            {formData.hotel_image && (
              <p className="file-name1">{formData.hotel_image.name}</p>
            )}
          </div>

          <div className="form-group1">
            <label className="form-label1">
              <FaHotel className="label-icon1" />
              Hotel Name
            </label>
            <input
              type="text"
              name="hotel_name"
              value={formData.hotel_name}
              onChange={handleChange}
              required
              className="form-input1"
            />
          </div>

          <div className="form-group1">
            <label className="form-label1">
              <FaMapMarkerAlt className="label-icon1" />
              Hotel Address
            </label>
            <input
              type="text"
              name="hotel_address"
              value={formData.hotel_address}
              onChange={handleChange}
              required
              className="form-input1"
            />
          </div>

          <div className="form-group1">
            <label className="form-label1">
              <FaUser className="label-icon1" />
              Hotel Owner
            </label>
            <input
              type="text"
              name="hotel_owner"
              value={formData.hotel_owner}
              onChange={handleChange}
              required
              className="form-input1"
            />
          </div>

          <button 
            type="submit" 
            className="submit-button1"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <FaSpinner className="spinner1" />
                Adding Hotel...
              </>
            ) : (
              <>
                <FaHotel className="button-icon1" />
                Add Hotel
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddHotel;