import React, { useState, useMemo } from "react";
import { useAuth } from "../../context/AuthContext";
import "./MyBookings.css";

const MyBookings = () => {
  const { bookings, user, cancelBooking, events } = useAuth();
  const [filterStatus, setFilterStatus] = useState("all");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const myBookings = useMemo(() => {
    let filtered = bookings.filter((b) => b.customerName === user.name);

    if (filterStatus !== "all") {
      filtered = filtered.filter(b => b.status === filterStatus);
    }

    filtered.sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate));

    return filtered;
  }, [bookings, user.name, filterStatus]);

  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setShowCancelModal(true);
  };

  const handleConfirmCancel = () => {
    if (selectedBooking) {
      cancelBooking(selectedBooking.id);
      setShowCancelModal(false);
      setSelectedBooking(null);
    }
  };

  const getEventDetails = (eventId) => {
    return events.find(e => e.id === eventId) || {};
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const statusOptions = [
    { value: "all", label: "All Bookings" },
    { value: "confirmed", label: "Confirmed" },
    { value: "pending", label: "Pending" },
    { value: "cancelled", label: "Cancelled" }
  ];

  const stats = {
    total: myBookings.length,
    confirmed: myBookings.filter(b => b.status === 'confirmed').length,
    pending: myBookings.filter(b => b.status === 'pending').length,
    cancelled: myBookings.filter(b => b.status === 'cancelled').length,
    totalSpent: myBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0)
  };

  return (
    <div className="my-bookings">
      {/* Header Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1>My Bookings</h1>
          <p>Manage and view all your event bookings</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-content">
            <h3>{stats.total}</h3>
            <p>Total Bookings</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <h3>{stats.confirmed}</h3>
            <p>Confirmed</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <h3>${stats.totalSpent}</h3>
            <p>Total Spent</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="content-section">
        <div className="section-header">
          <h2>Your Bookings</h2>
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Bookings List */}
        {myBookings.length === 0 ? (
          <div className="empty-state">
            <p>
              {filterStatus === "all" 
                ? "You haven't made any bookings yet."
                : `No ${filterStatus} bookings found.`
              }
            </p>
          </div>
        ) : (
          <div className="bookings-list">
            {myBookings.map((booking) => {
              const event = getEventDetails(booking.eventId);
              return (
                <div key={booking.id} className="booking-card">
                  <div className="booking-header">
                    <h4>{booking.eventName}</h4>
                    <span className={`status ${booking.status}`}>
                      {booking.status}
                    </span>
                  </div>
                  
                  <div className="booking-details">
                    <p>Booked on {formatDate(booking.bookingDate)}</p>
                    {event.date && (
                      <p>Event Date: {formatDate(event.date)}</p>
                    )}
                    <p>Tickets: {booking.tickets || 1}</p>
                    <p>Location: {event.location || "Venue TBA"}</p>
                    <p className="booking-price">
                      Total: ${booking.totalAmount || (booking.tickets || 1) * (event.price || 0)}
                    </p>
                  </div>

                  <div className="booking-actions">
                    {booking.status === 'confirmed' && (
                      <button 
                        className="btn btn-secondary"
                        onClick={() => handleCancelClick(booking)}
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Cancel Booking Modal */}
      {showCancelModal && selectedBooking && (
        <div className="modal-overlay">
          <div className="booking-modal">
            <div className="modal-header">
              <h3>Cancel Booking</h3>
              <button 
                className="close-btn"
                onClick={() => setShowCancelModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-content">
              <h4>Are you sure you want to cancel this booking?</h4>
              <div className="event-summary">
                <p><strong>Event:</strong> {selectedBooking.eventName}</p>
                <p><strong>Tickets:</strong> {selectedBooking.tickets || 1}</p>
                <p><strong>Amount:</strong> ${selectedBooking.totalAmount || (selectedBooking.tickets || 1) * (getEventDetails(selectedBooking.eventId).price || 0)}</p>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowCancelModal(false)}
              >
                Keep Booking
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleConfirmCancel}
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;