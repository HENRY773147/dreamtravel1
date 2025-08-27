import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";
//const { setUser } = useContext(AuthContext); 
import Footer from "../../components/Footer";

import "./SignUp.css"; 
import { FiEye, FiEyeOff } from "react-icons/fi";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
 const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false); 

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      formData,
      { withCredentials: true }
    );

    const data = response.data;

    setMessage("✅ Login successful!");
    setFormData({ email: "", password: "" });
    setUser(data.user); // Make sure this matches your backend response structure

    
    // Save user for later use (like booking)
    localStorage.setItem("user", JSON.stringify(data.user));
    
    // Check the admin status from the response data
    if (data.user?.isAdmin) {
      navigate("/admin");
    } else {
      navigate("/");
    }

  } catch (err) {
    console.error("Login error:", err);
    setMessage("❌ Login failed. Please check credentials.");
  }
};

 return (
    <>
    <div className="signup-background">
    <div className="signup-container">
      <div className="signup-card">
        {/* Left Image */}
        <div className="signup-image">
          <img src="/uploads/images3.jpg" alt="Login" />
        </div>

        {/* Right Form */}
        <div className="signup-form">
          <h2>Welcome Back</h2>
          <p>Login to your travel journal</p>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
           
            {/* Password Field with Toggle */}
                       <div className="password-wrapper">
                         <input
                           type={showPassword ? "text" : "password"}
                           name="password"
                           placeholder="Password"
                           value={formData.password}
                           onChange={handleChange}
                           required
                         />
                         <span
                           className="toggle-password"
                           onClick={() => setShowPassword(!showPassword)}
                         >
                           {showPassword ? <FiEyeOff /> : <FiEye />}
                         </span>
                       </div>

            <button type="submit">Login</button>
            {message && <p style={{ marginTop: "10px", color: "#00796b" }}>{message}</p>}
            <p className="login-text">
              Don’t have an account? <Link to="/Auth/SignUp">Sign Up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
    </div>
     <Footer/>
    </>
  );
};

export default Login;

