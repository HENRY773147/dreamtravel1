import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faSignOutAlt, faUser } from '@fortawesome/free-solid-svg-icons';
import './AdminNavbar.css';

const AdminNavbar = ({ user, notifications, onLogout }) => {
  const navigate = useNavigate();

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <Link to="/admin" className="admin-logo">
          Dream Travel <span>Admin</span>
        </Link>
      </div>
      
      <div className="admin-navbar-right">
        <div 
          className="admin-notification-icon"
          onClick={() => navigate('/admin/notifications')}
        >
          <FontAwesomeIcon icon={faBell} />
          {notifications > 0 && (
            <span className="admin-notification-badge">{notifications}</span>
          )}
        </div>
        
        <div className="admin-profile">
          <FontAwesomeIcon icon={faUser} className="admin-profile-icon" />
          <span className="admin-profile-name">
            {user?.fullName || 'Admin'}
          </span>
        </div>
        
        <button 
          className="admin-logout-btn"
          onClick={onLogout}
        >
          <FontAwesomeIcon icon={faSignOutAlt} />
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;