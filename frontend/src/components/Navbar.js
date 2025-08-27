import { useState, useContext } from "react";
import "./NavbarStyles.css";
import { MenuItems } from "./MenuItems";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

const Navbar = () => {
  const [clicked, setClicked] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleClick = () => setClicked(!clicked);
  const toggleUserDropdown = () => setShowUserDropdown(!showUserDropdown);

  const logout = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
      setUser(null);
      navigate("/Auth/Login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <nav className="NavbarItems">
      <h1 className="navbar-logo">Dream Travel</h1>

      <div className="menu-icons" onClick={handleClick}>
        <i className={clicked ? "fas fa-times" : "fas fa-bars"}></i>
      </div>

      <ul className={clicked ? "nav-menu active" : "nav-menu"}>
        {MenuItems.map((item, index) => (
          <li key={index} className="nav-item">
            <Link className={item.Cname} to={item.url}>
              <i className={item.icon}></i> {item.title}
            </Link>

            {item.submenu && (
              <ul className="dropdown-menu">
                {item.submenu.map((subItem, subIndex) => (
                  <li key={subIndex}>
                    <Link className="dropdown-link" to={subItem.url}>
                      {subItem.icon && <i className={subItem.icon} style={{ paddingRight: '8px' }}></i>}
                      {subItem.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}

        {user ? (
          <div className="user-section">
            <li className="nav-item welcome-text" onClick={toggleUserDropdown}>
              <div className="user-dropdown-trigger">
                Hi, {user.fullName}
                <i className={`fas fa-chevron-${showUserDropdown ? 'up' : 'down'}`} style={{ marginLeft: '8px' }}></i>
              </div>
              {showUserDropdown && (
                <ul className="user-dropdown-menu">
                  <li>
                    <Link className="dropdown-link" to="/bookings">
                      <i className="fas fa-calendar-alt" style={{ paddingRight: '8px' }}></i>
                      My Bookings
                    </Link>
                  </li>
                  <li>
                    <button className="dropdown-link logout-link" onClick={logout}>
                      <i className="fas fa-sign-out-alt" style={{ paddingRight: '8px' }}></i>
                      Logout
                    </button>
                  </li>
                </ul>
              )}
            </li>
          </div>
        ) : (
          <li className="nav-item">
            <Link to="/Auth/SignUp">
              <button className="signup-button">Sign Up</button>
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;