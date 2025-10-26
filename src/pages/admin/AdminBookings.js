import React from "react";
import { useAuth } from "../../context/AuthContext";
import "./AdminBookings.css";

const AdminBookings = () => {
  const { bookings } = useAuth();

  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
  const confirmedBookings = bookings.filter(booking => booking.status === 'confirmed').length;

  return (
    <div className="admin-bookings">
      <div className="bookings-header">
        <h1>All Bookings</h1>
        <p>Manage and monitor all customer bookings</p>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-content">
            <h3>{totalBookings}</h3>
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

      <div className="bookings-section">
        {bookings.length === 0 ? (
          <div className="empty-state">
            <p>No Bookings Yet</p>
            <p>When customers book events, they will appear here.</p>
          </div>
        ) : (
          <div className="bookings-list">
            <div className="bookings-header-row">
              <div className="header-cell">Customer</div>
              <div className="header-cell">Event</div>
              <div className="header-cell">Booking Date</div>
              <div className="header-cell">Amount</div>
              <div className="header-cell">Status</div>
            </div>
            
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-item">
                <div className="booking-cell customer-cell">
                  <span>{booking.customerName}</span>
                </div>
                
                <div className="booking-cell event-cell">
                  <span>{booking.eventName}</span>
                </div>
                
                <div className="booking-cell date-cell">
                  <span>{booking.bookingDate}</span>
                </div>
                
                <div className="booking-cell amount-cell">
                  <span>${booking.totalAmount || '0'}</span>
                </div>
                
                <div className="booking-cell status-cell">
                  <span className={`status ${booking.status || 'pending'}`}>
                    {booking.status || 'Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookings;