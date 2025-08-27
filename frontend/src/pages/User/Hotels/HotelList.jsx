import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaHotel, FaMapMarkerAlt, FaStar, FaEye } from 'react-icons/fa';
import { getUserHotels } from '../../../services/userServices';
import { getUserData } from '../../../utils/auth';
import './HotelList.css';

const HotelList = () => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication on component mount
    const user = getUserData();
    if (!user) {
      console.warn('User not authenticated, redirecting to login');
      navigate('/login');
      return;
    }

    const fetchHotels = async () => {
      try {
        setError('');
        const response = await getUserHotels();
        
        if (response && response.data && response.data.hotels) {
          setHotels(response.data.hotels);
          setFilteredHotels(response.data.hotels);
        } else {
          setHotels([]);
          setFilteredHotels([]);
        }
      } catch (error) {
        console.error('Error fetching hotels:', error);
        setError('Failed to load hotels. Please try again.');
        setHotels([]);
        setFilteredHotels([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [navigate]);

  useEffect(() => {
    if (!hotels || hotels.length === 0) {
      setFilteredHotels([]);
      return;
    }

    const results = hotels.filter(hotel => {
      const name = hotel.hotel_name || '';
      const address = hotel.hotel_address || '';
      const search = searchTerm.toLowerCase();
      
      return name.toLowerCase().includes(search) || 
             address.toLowerCase().includes(search);
    });
    setFilteredHotels(results);
  }, [searchTerm, hotels]);

  const handleViewDetails = (hotel) => {
    if (!hotel || !hotel._id) {
      console.error('Invalid hotel data');
      return;
    }

    const user = getUserData();
    if (!user || !user.id) {
      console.warn('User not authenticated, redirecting to login');
      navigate('/login');
      return;
    }

    navigate(`/rooms/${hotel._id}`, { state: { hotel } });
  };

  const handleRetry = () => {
    setLoading(true);
    setError('');
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="hotel-list-loading">
        <div className="loading-spinner"></div>
        <p>Loading hotels...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="hotel-list-error">
        <h3>Error Loading Hotels</h3>
        <p>{error}</p>
        <button onClick={handleRetry} className="retry-btn">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="hotel-list-container1">
      {/* Hero Section */}
      <div className="hotel-list-hero">
        <div className="hero-overlay"></div>
        <img 
          src="/assets/Main.jpg" 
          alt="Luxury hotel" 
          className="hero-image"
          onError={(e) => {
            e.target.src = '/assets/placeholder-hotel.jpg';
          }}
        />
        <div className="hero-content">
          <h1>Discover Amazing Hotels</h1>
          <p>Find your perfect stay with luxury amenities</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="hotel-list-main">
        <div className="search-container">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by hotel name or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {filteredHotels.length === 0 ? (
          <div className="no-hotels">
            <h3>{searchTerm ? 'No matching hotels found' : 'No hotels available'}</h3>
            <p>{searchTerm ? 'Try a different search term' : 'Please check back later'}</p>
          </div>
        ) : (
          <div className="hotel-cards-container">
            <div className="hotel-cards-grid">
              {filteredHotels.map((hotel) => (
                <div key={hotel._id} className="hotel-card">
                  <div 
                    className="hotel-image-container"
                    style={{ 
                      backgroundImage: hotel.hotel_image ? `url(${hotel.hotel_image})` : 'none',
                      backgroundColor: hotel.hotel_image ? 'transparent' : '#f0f0f0'
                    }}
                  >
                    <div className="image-overlay"></div>
                    <div className="hotel-rating">
                      <FaStar className="star-icon" />
                      <span>{hotel.rating || '4.5'}</span>
                    </div>
                    <h3 className="hotel-name">
                      <FaHotel className="icon" /> {hotel.hotel_name || 'Unnamed Hotel'}
                    </h3>
                  </div>
                  <div className="hotel-details">
                    <p className="hotel-address">
                      <FaMapMarkerAlt className="icon" /> {hotel.hotel_address || 'Address not available'}
                    </p>
                    <button 
                      onClick={() => handleViewDetails(hotel)}
                      className="view-details-btn"
                      disabled={!hotel._id}
                    >
                      <FaEye className="btn-icon" /> View Rooms
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HotelList;