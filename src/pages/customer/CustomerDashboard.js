import React from "react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import "./CustomerDashboard.css";

const CustomerDashboard = () => {
  const { user, events, bookings } = useAuth();

  const userBookings = bookings.filter(booking => booking.customerName === user.name);
  const upcomingEvents = events
    .filter(event => new Date(event.date) >= new Date())
    .slice(0, 3);

  const recentBookings = userBookings.slice(0, 3);

  return (
    <div className="customer-dashboard">
      <div className="welcome-section">
        <div className="welcome-content">
          <h1>Welcome back, {user.name}!</h1>
          <p>Ready to discover your next amazing experience?</p>
        </div>
        <div className="welcome-actions">
          <Link to="/customer/events" className="btn btn-primary">
            Browse Events
          </Link>
          <Link to="/customer/bookings" className="btn btn-secondary">
            My Bookings
          </Link>
        </div>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-content">
            <h3>{userBookings.length}</h3>
            <p>Total Bookings</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>{upcomingEvents.length}</h3>
            <p>Upcoming Events</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>${userBookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0)}</h3>
            <p>Total Spent</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="content-section">
          <div className="section-header">
            <h2>Upcoming Events</h2>
            <Link to="/customer/events" className="view-all-link">
              View All
            </Link>
          </div>
          
          {upcomingEvents.length === 0 ? (
            <div className="empty-state">
              <p>No upcoming events</p>
              <Link to="/customer/events" className="btn btn-primary">
                Browse Events
              </Link>
            </div>
          ) : (
            <div className="events-list">
              {upcomingEvents.map(event => (
                <div key={event.id} className="event-card">
                  <div className="event-info">
                    <h4>{event.name}</h4>
                    <p>Date: {new Date(event.date).toLocaleDateString()} • Seats: {event.seats}</p>
                  </div>
                  <div className="event-price">
                    {event.price > 0 ? `$${event.price}` : 'Free'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="content-section">
          <div className="section-header">
            <h2>Recent Bookings</h2>
            <Link to="/customer/bookings" className="view-all-link">
              View All
            </Link>
          </div>
          
          {recentBookings.length === 0 ? (
            <div className="empty-state">
              <p>No bookings yet</p>
              <Link to="/customer/events" className="btn btn-primary">
                Browse Events
              </Link>
            </div>
          ) : (
            <div className="bookings-list">
              {recentBookings.map(booking => (
                <div key={booking.id} className="booking-card">
                  <h4>{booking.eventName}</h4>
                  <p>Booked on {new Date(booking.bookingDate).toLocaleDateString()}</p>
                  <span className="status confirmed">{booking.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;