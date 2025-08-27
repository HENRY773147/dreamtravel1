import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRoomsByHotel, deleteRoom } from '../../../services/adminService';
import {  
  FaBed, 
  FaCalendarAlt,
  FaMoneyBillWave,
  FaStar,
  FaWifi,
  FaTv,
  FaSnowflake,
  FaSwimmingPool,
  FaCoffee,
  FaImage
} from 'react-icons/fa';
import './RoomList1.css';

const RoomList = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getRoomsByHotel(id);
        if (response.data && Array.isArray(response.data.rooms)) {
          setRooms(response.data.rooms);
        } else {
          setRooms([]);
        }
      } catch (error) {
        console.error('Error fetching rooms:', error);
        setRooms([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, [id]);

  const formatDate = (dateString) => {
    try {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    } catch {
      return 'Invalid date';
    }
  };

  const handleDelete = async (roomId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this room?');
    if (!confirmDelete) return;

    try {
      await deleteRoom(roomId);
      setRooms(prevRooms => prevRooms.filter(room => room._id !== roomId));
    } catch (error) {
      console.error('Error deleting room:', error);
      alert('Failed to delete room. Please try again.');
    }
  };

  const getAmenityIcon = (amenity) => {
    try {
      switch(amenity.toLowerCase()) {
        case 'wifi': return <FaWifi />;
        case 'tv': return <FaTv />;
        case 'ac': return <FaSnowflake />;
        case 'pool': return <FaSwimmingPool />;
        case 'breakfast': return <FaCoffee />;
        default: return <FaStar />;
      }
    } catch {
      return <FaStar />;
    }
  };

  if (loading) {
    return (
      <div className="rooms-loading">
        <div className="spinner" />
        <p>Loading rooms...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rooms-error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="rooms-preview-container">
      <div className="rooms-header">
        <h2>Available Rooms</h2>
        <button
          className="add-room-button"
          onClick={() => navigate(`/admin/hotels/${id}/rooms/add`)}
        >
          Add New Room
        </button>
      </div>

      {rooms.length === 0 ? (
        <div className="no-rooms">
          <p>No rooms available for this hotel.</p>
        </div>
      ) : (
        <div className="rooms-grid">
          {rooms.map((room) => (
            <div key={room._id} className="room-card">
              <div className="room-images-container">
                {room.images && room.images.length > 0 ? (
                  <div className="room-images-grid">
                    {room.images.slice(0, 4).map((image, idx) => (
                      <div key={idx} className="room-image-wrapper">
                        <img 
                          src={image} 
                          alt={`Room ${idx + 1}`} 
                          className="room-image"
                          onError={(e) => {
                            e.target.src = '/placeholder-room.jpg';
                            e.target.alt = 'Room placeholder';
                          }}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-images-placeholder">
                    <FaImage size={40} />
                    <span>No images available</span>
                  </div>
                )}
                <div className="room-rating">
                  <FaStar className="star-icon" />
                  <span>4.8</span>
                </div>
              </div>
              
              <div className="room-details">
                <h3>{room.type || 'Standard Room'}</h3>
                <div className="room-features">
                  <span><FaBed /> {room.bed_count || '1'} Beds</span>
                  <span><FaMoneyBillWave /> Rs.{room.price || '0'}/night</span>
                </div>
                
                <div className="amenities-grid">
                  {['Wifi', 'TV', 'AC', 'Breakfast'].map((amenity, i) => (
                    <div key={i} className="amenity-item">
                      {getAmenityIcon(amenity)}
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
                
                {room.book_dates && room.book_dates.length > 0 && (
                  <div className="booked-dates">
                    <h4><FaCalendarAlt /> Booked Dates:</h4>
                    <div className="date-chips">
                      {room.book_dates.map((date, i) => (
                        <span key={i} className="date-chip">
                          {formatDate(date)}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="room-actions">
                  <button 
                    className="edit-button"
                    onClick={() => navigate(`/admin/hotels/rooms/edit/${room._id}`, { 
                      state: { 
                        roomData: room,
                        hotelId: id
                      } 
                    })}
                  >
                    Edit Room
                  </button>
                  
                  <button 
                    className="delete-button"
                    onClick={() => handleDelete(room._id)}
                  >
                    Delete Room
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RoomList;