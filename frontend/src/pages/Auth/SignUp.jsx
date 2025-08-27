import React, { useState } from "react";
import "./SignUp.css";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false); 

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Signup successful!");
        navigate('/');
        setFormData({ fullName: "", email: "", password: "" });
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Something went wrong!");
    }
  };

  return (
    <>
    <div className="signup-background">
    <div className="signup-container">
      <div className="signup-card">
        {/* Left Image Section */}
        <div className="signup-image">
          <img src="/uploads/beach.jpg" alt="Travel" />
        </div>

        {/* Right Form Section */}
        <div className="signup-form">
          <h2>Join the Adventure</h2>
          <p>Create your travel journal account</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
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

            <button type="submit">Create Account</button>
            {message && <p style={{ marginTop: "10px", color: "#00796b" }}>{message}</p>}
            <p className="login-text">
              Already have an account? <Link to="/Auth/Login">Login</Link>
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

export default SignUp;

