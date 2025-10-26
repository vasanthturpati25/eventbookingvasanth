import React from "react";
import { useAuth } from "../context/AuthContext";
import "./Login.css"; // We'll create this CSS file

const Login = () => {
  const { login } = useAuth();

  const handleAdminLogin = () => {
    login("admin", "Admin User");
  };

  const handleCustomerLogin = () => {
    login("customer", "Vasanth Customer");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="app-logo">
            <span className="logo-icon">🎪</span>
            <h1>EventBooking</h1>
          </div>
          <p className="app-tagline">Your Gateway to Amazing Events</p>
        </div>

        <div className="login-content">
          <h2>Welcome Back</h2>
          <p className="login-subtitle">Choose your role to continue</p>

          <div className="login-buttons">
            <button 
              className="login-btn admin-btn"
              onClick={handleAdminLogin}
            >
              <div className="btn-content">
                <span className="btn-icon">👨‍💼</span>
                <div className="btn-text">
                  <span className="btn-title">Admin</span>
                  <span className="btn-subtitle">Manage events & bookings</span>
                </div>
              </div>
              <span className="btn-arrow">→</span>
            </button>

            <button 
              className="login-btn customer-btn"
              onClick={handleCustomerLogin}
            >
              <div className="btn-content">
                <span className="btn-icon">👤</span>
                <div className="btn-text">
                  <span className="btn-title">Customer</span>
                  <span className="btn-subtitle">Book events & tickets</span>
                </div>
              </div>
              <span className="btn-arrow">→</span>
            </button>
          </div>

          <div className="login-footer">
            <p>Don't have an account? <span className="signup-link">Contact administrator</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;