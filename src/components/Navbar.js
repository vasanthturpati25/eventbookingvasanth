import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const adminMenuItems = [
    { path: "/admin/dashboard", label: "Dashboard" },
    { path: "/admin/events", label: "Manage Events" },
    { path: "/admin/bookings", label: "Bookings" }
  ];

  const customerMenuItems = [
    { path: "/customer/dashboard", label: "Dashboard" },
    { path: "/customer/events", label: "Browse Events" },
    { path: "/customer/bookings", label: "My Bookings" }
  ];

  const menuItems = user.role === "admin" ? adminMenuItems : customerMenuItems;

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to={user.role === "admin" ? "/admin/dashboard" : "/customer/dashboard"} className="logo-link">
            <span className="logo-text">EventBook</span>
          </Link>
        </div>

        <nav className="navbar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${isActiveLink(item.path) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="navbar-user">
          <span className="user-name">{user.name}</span>
          <span className="user-role">({user.role})</span>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;