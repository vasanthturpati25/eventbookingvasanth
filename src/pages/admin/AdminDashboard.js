import React from "react";
import { useAuth } from "../../context/AuthContext";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const { events, bookings, resetData } = useAuth();

  const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
  const confirmedBookings = bookings.filter(booking => booking.status === 'confirmed').length;
  const recentBookings = bookings.slice(-5).reverse();

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Admin Dashboard</h1>
          <p>Welcome back! Here's your overview.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={resetData}>
            Reset Data
          </button>
        </div>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-content">
            <h3>{events.length}</h3>
            <p>Total Events</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>{bookings.length}</h3>
            <p>Total Bookings</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>${totalRevenue}</h3>
            <p>Total Revenue</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>{confirmedBookings}</h3>
            <p>Confirmed</p>
          </div>
        </div>
      </div>

      <div className="content-section">
        <div className="section-header">
          <h2>Recent Bookings</h2>
        </div>
        <div className="bookings-list">
          {recentBookings.length > 0 ? (
            recentBookings.map((booking) => (
              <div key={booking.id} className="booking-item">
                <div className="booking-details">
                  <h4>{booking.customerName}</h4>
                  <p>{booking.eventName}</p>
                </div>
                <div className="booking-meta">
                  <span>{booking.bookingDate}</span>
                  <span className={`status ${booking.status}`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>No recent bookings</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;