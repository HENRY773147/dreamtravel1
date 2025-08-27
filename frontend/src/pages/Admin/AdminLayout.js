import { useContext, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import AdminNavbar from './Component/AdminNavbar';
import './AdminLayout.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt,
  faHotel,
  faUserTie,
  faCar
} from '@fortawesome/free-solid-svg-icons';

const AdminLayout = ({ children }) => {
  const { user, setUser } = useContext(AuthContext);
  const [notifications, setNotifications] = useState();
  const prevNotifCountRef = useRef(0);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/logout", {}, { 
        withCredentials: true 
      });
      setUser(null);
      navigate("/Auth/Login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    const fetchCountsAndNotifications = async () => {
      try {

        // Fetch notifications
        const notifResponse = await axios.get('http://localhost:5000/api/notifications/summary');
        const totalNotifs = notifResponse.data.total || 0;

        // Check for new notifications
        if (totalNotifs > prevNotifCountRef.current) {
          try {
            const audio = new Audio('/notif.mp3.wav');
            await audio.play();
          } catch (audioError) {
            console.log("Audio playback failed:", audioError);
          }

          if (Notification.permission === 'granted') {
            new Notification('Dream Travel Admin', {
              body: `🔔 You have ${totalNotifs} new booking notification(s)`,
              icon: '/bell.png',
            });
          } else {
            console.log(`🔔 You have ${totalNotifs} new booking notification(s)`);
          }
        }

        prevNotifCountRef.current = totalNotifs;
        setNotifications(totalNotifs);
      } catch (err) {
        console.error('Admin polling error:', err);
      }
    };

    // Initial fetch
    fetchCountsAndNotifications();

    // Set up polling interval
    const intervalId = setInterval(fetchCountsAndNotifications, 60000);

    // Cleanup function
    return () => {
      clearInterval(intervalId);
    };
  }, [setNotifications]);

  return (
    <>
      <AdminNavbar 
        user={user} 
        notifications={notifications} 
        onLogout={handleLogout}
      />

      <div className="admin-container">
        {/* Sidebar Navigation */}
        <aside className="sidebar">
          <ul>
            <li>
              <Link to="/admin">
                <FontAwesomeIcon icon={faTachometerAlt} /> Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin/hotels">
                <FontAwesomeIcon icon={faHotel} /> Hotels
              </Link>
            </li>
            <li>
              <Link to="/admin/Guider/Edit">
                <FontAwesomeIcon icon={faUserTie} /> Guiders
              </Link>
            </li>
            <li>
              <Link to="/admin/Vehicle/Edit">
                <FontAwesomeIcon icon={faCar} /> Vehicles
              </Link>
            </li>
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className="admin-content">
          {children}
        </main>
      </div>
    </>
  );
};

export default AdminLayout;