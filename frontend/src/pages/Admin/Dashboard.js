import { useEffect, useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faHotel,
  faMapMarkedAlt,
  faUserTie,
  faCar
} from '@fortawesome/free-solid-svg-icons';
import './Dashboard.css';

const Dashboard = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/admin/counts');
        setData(response.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  if (loading) {
    return <div className="loading-spinner"></div>;
  }

  return (
    <div className="dashboard-content">

      <div className="cards">
        <div className="card">
          <FontAwesomeIcon icon={faUsers} className="card-icon" />
          <h2>Users</h2>
          <p>{data.users ?? 0}</p>
        </div>

        <div className="card">
          <FontAwesomeIcon icon={faHotel} className="card-icon" />
          <h2>Hotels</h2>
          <p>{data.hotels ?? 0}</p>
        </div>

        
        <div className="card">
          <FontAwesomeIcon icon={faUserTie} className="card-icon" />
          <h2>Guiders</h2>
          <p>{data.guiders ?? 0}</p>
        </div>

        <div className="card">
          <FontAwesomeIcon icon={faCar} className="card-icon" />
          <h2>Vehicles</h2>
          <p>{data.vehicles ?? 0}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;