import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateGuide = () => {
  const params = useParams();
  const navigate = useNavigate();

  // Extract guide ID from params (your route uses :id)
  const guideId = params.id;

  // Debug logs
  console.log('All URL params:', params);
  console.log('Current URL:', window.location.pathname);
  console.log('Extracted guideId:', guideId);

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    age: '',
    offer: '',
    price: '',
    bestFor: [],
    languages: [],
    phone: '',
    photoBase64: '',
    photoFile: null,
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGuide = async () => {
      if (!guideId) {
        setError('No guide ID found in URL. Please check your route configuration.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');
        
        console.log('Making request to:', `http://localhost:5000/api/guides/${guideId}`);
        
        const response = await axios.get(`http://localhost:5000/api/guides/${guideId}`);
        const guide = response.data;
        
        console.log('Fetched guide data:', guide);
        
        setFormData({
          username: guide.username || '',
          password: '', // Don't populate password for security
          name: guide.name || '',
          age: guide.age || '',
          offer: guide.offer || '',
          price: guide.price || '',
          bestFor: Array.isArray(guide.bestFor) ? guide.bestFor : [],
          languages: Array.isArray(guide.languages) ? guide.languages : [],
          phone: guide.phone || '',
          photoBase64: guide.photoBase64 || '',
          photoFile: null,
        });
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching guide:', err);
        console.error('Response status:', err.response?.status);
        console.error('Response data:', err.response?.data);
        
        let errorMsg = 'Unknown error';
        if (err.response?.status === 404) {
          errorMsg = `Guide not found. ID: ${guideId} may not exist in the database.`;
        } else if (err.response?.data?.message) {
          errorMsg = err.response.data.message;
        } else if (err.message) {
          errorMsg = err.message;
        }
        
        setError(`Error loading guide: ${errorMsg}`);
        setMessage(`Error loading guide: ${errorMsg}`);
        setLoading(false);
      }
    };

    fetchGuide();
  }, [guideId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "bestFor" || name === "languages") {
      setFormData(prev => ({ 
        ...prev, 
        [name]: value.split(',').map(v => v.trim()).filter(v => v.length > 0)
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({ ...prev, photoFile: file }));

    // Show preview
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoBase64: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!guideId) {
      setMessage('Error: No guide ID available for update');
      return;
    }

    const data = new FormData();

    // Only append fields that have values
    const fields = ['username', 'name', 'age', 'offer', 'price', 'phone'];
    fields.forEach(field => {
      if (formData[field] && formData[field].toString().trim()) {
        data.append(field, formData[field]);
      }
    });

    // Only append password if it's provided (user wants to change it)
    if (formData.password && formData.password.trim()) {
      data.append('password', formData.password);
    }

    if (formData.languages.length > 0) {
      data.append('languages', JSON.stringify(formData.languages));
    }
    
    if (formData.bestFor.length > 0) {
      data.append('bestFor', JSON.stringify(formData.bestFor));
    }
    
    if (formData.photoFile) {
      data.append('photo', formData.photoFile);
    }

    console.log('Submitting update for guide ID:', guideId);

    try {
      const response = await axios.put(`http://localhost:5000/api/guides/${guideId}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setMessage("Guide updated successfully!");
      console.log('Update response:', response.data);
      
      // Navigate back to previous page after success
      setTimeout(() => {
        navigate(-1); // Go back to previous page
      }, 1500); // 1.5 second delay to show success message
    } catch (err) {
      console.error('Update error:', err);
      let errorMessage = 'Failed to update guide';
      
      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.response?.data?.errors) {
        errorMessage = Array.isArray(err.response.data.errors) 
          ? err.response.data.errors.join(', ')
          : err.response.data.errors;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setMessage(errorMessage);
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading guide information...</p>
        </div>
      </div>
    );
  }

  // Show error state if no guide ID or other errors
  if (!guideId || error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          <h4>Error</h4>
          <p>{error || 'No guide ID found in URL'}</p>
          <div className="mt-3">
            <strong>Current URL:</strong> {window.location.pathname}<br/>
            <strong>URL Parameters:</strong> {JSON.stringify(params)}<br/>
            <strong>Expected URL format:</strong> /guides/update/GUIDE_ID or /update-guide/GUIDE_ID
          </div>
          <button className="btn btn-primary mt-3" onClick={() => navigate('/guides')}>
            Back to Guides
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <div className="card">
            <div className="card-header">
              <h3 className="mb-0">Update Guide Information</h3>
              <small className="text-muted">Guide ID: {guideId}</small>
            </div>
            <div className="card-body">
              {message && (
                <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-danger'}`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit} encType="multipart/form-data">
                {/* Basic Information */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Name *</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Age *</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      name="age" 
                      value={formData.age} 
                      onChange={handleChange} 
                      min="18"
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Phone</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      placeholder="+1234567890"
                    />
                  </div>
                </div>

                {/* Account Information */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Username *</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="username" 
                      value={formData.username} 
                      onChange={handleChange} 
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Password</label>
                    <input 
                      type="password" 
                      className="form-control" 
                      name="password" 
                      value={formData.password} 
                      onChange={handleChange} 
                      placeholder="Leave blank to keep current password"
                    />
                    <div className="form-text">Only fill if you want to change the password</div>
                  </div>
                </div>

                {/* Service Information */}
                <div className="row mb-3">
                  <div className="col-md-8">
                    <label className="form-label">Service Offer</label>
                    <textarea 
                      className="form-control" 
                      name="offer" 
                      value={formData.offer} 
                      onChange={handleChange} 
                      rows="3"
                      placeholder="Describe the services you offer as a guide..."
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Price (USD)</label>
                    <div className="input-group">
                      <span className="input-group-text">$</span>
                      <input 
                        type="number" 
                        className="form-control" 
                        name="price" 
                        value={formData.price} 
                        onChange={handleChange} 
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </div>

                {/* Languages and Specialties */}
                <div className="mb-3">
                  <label className="form-label">Languages (comma separated)</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="languages" 
                    value={formData.languages.join(', ')} 
                    onChange={handleChange} 
                    placeholder="English, Spanish, French, German..."
                  />
                  <div className="form-text">List all languages you can guide in</div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Best For (comma separated)</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="bestFor" 
                    value={formData.bestFor.join(', ')} 
                    onChange={handleChange} 
                    placeholder="Tourists, Business travelers, Families, Adventure seekers..."
                  />
                  <div className="form-text">Types of clients you specialize in guiding</div>
                </div>

                {/* Photo Upload */}
                <div className="mb-4">
                  <label className="form-label">Profile Photo</label>
                  <input 
                    type="file" 
                    className="form-control" 
                    onChange={handleFileChange} 
                    accept="image/*" 
                  />
                  <div className="form-text">Upload a new photo (optional) - JPG, PNG, or GIF format</div>
                </div>

                {/* Current Photo Preview */}
                {formData.photoBase64 && (
                  <div className="mb-4">
                    <label className="form-label">Current Photo:</label>
                    <div className="mt-2">
                      <img 
                        src={formData.photoBase64} 
                        alt="Guide Profile" 
                        className="img-thumbnail"
                        style={{ 
                          maxWidth: '200px', 
                          maxHeight: '200px',
                          objectFit: 'cover'
                        }} 
                      />
                    </div>
                  </div>
                )}

                {/* Form Actions */}
                <div className="d-flex gap-2 justify-content-end">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success">
                    Update Guide
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default UpdateGuide;