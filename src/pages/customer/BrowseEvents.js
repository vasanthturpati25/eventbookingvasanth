import React, { useState, useMemo } from "react";
import { useAuth } from "../../context/AuthContext";
import "./BrowseEvents.css";

const BrowseEvents = () => {
  const { events, user, bookEvent } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showBookModal, setShowBookModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "concert", label: "Concerts" },
    { value: "conference", label: "Conferences" },
    { value: "workshop", label: "Workshops" },
    { value: "sports", label: "Sports" },
    { value: "theater", label: "Theater" }
  ];

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
      const isAvailable = event.seats > 0;

      return matchesSearch && matchesCategory && isAvailable;
    });
  }, [events, searchTerm, selectedCategory]);

  const handleBookClick = (event) => {
    setSelectedEvent(event);
    setTicketCount(1);
    setShowBookModal(true);
  };

  const handleConfirmBooking = () => {
    if (selectedEvent && ticketCount <= selectedEvent.seats) {
      bookEvent(selectedEvent.id, selectedEvent.name, user.name, ticketCount);
      setShowBookModal(false);
      setSelectedEvent(null);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="browse-events">
      {/* Header Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1>Discover Events</h1>
          <p>Find and book amazing events near you</p>
        </div>
        <div className="welcome-actions">
          <div className="stat-card">
            <div className="stat-content">
              <h3>{filteredEvents.length}</h3>
              <p>Available Events</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="content-section">
        <div className="section-header">
          <h2>Find Your Event</h2>
        </div>
        
        <div className="filters-section">
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Events List */}
      <div className="content-section">
        <div className="section-header">
          <h2>Available Events</h2>
        </div>
        
        {filteredEvents.length === 0 ? (
          <div className="empty-state">
            <p>No events found</p>
          </div>
        ) : (
          <div className="events-list">
            {filteredEvents.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-info">
                  <div className="event-header">
                    <h4>{event.name}</h4>
                    <div className="event-price">
                      {event.price > 0 ? `$${event.price}` : 'Free'}
                    </div>
                  </div>
                  <p>{event.description || "Join us for an amazing experience!"}</p>
                  <div className="event-details">
                    <span>Date: {formatDate(event.date)}</span>
                    <span>Location: {event.location || "Venue TBA"}</span>
                    <span>Seats: {event.seats} available</span>
                  </div>
                  <div className="event-footer">
                    <span className="event-category">{event.category}</span>
                    <button 
                      className={`book-btn ${event.seats > 0 ? 'available' : 'sold-out'}`}
                      onClick={() => handleBookClick(event)}
                      disabled={event.seats === 0}
                    >
                      {event.seats > 0 ? "Book Now" : "Sold Out"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookModal && selectedEvent && (
        <div className="modal-overlay">
          <div className="booking-modal">
            <div className="modal-header">
              <h3>Confirm Booking</h3>
              <button 
                className="close-btn"
                onClick={() => setShowBookModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-content">
              <div className="event-summary">
                <h4>{selectedEvent.name}</h4>
                <p>Date: {formatDate(selectedEvent.date)}</p>
                <p>Location: {selectedEvent.location || "Venue TBA"}</p>
                <p>Seats Available: {selectedEvent.seats}</p>
              </div>

              <div className="booking-details">
                <div className="ticket-selection">
                  <label>Number of Tickets:</label>
                  <div className="ticket-controls">
                    <button 
                      onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                      disabled={ticketCount <= 1}
                    >
                      -
                    </button>
                    <span>{ticketCount}</span>
                    <button 
                      onClick={() => setTicketCount(ticketCount + 1)}
                      disabled={ticketCount >= selectedEvent.seats}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="price-summary">
                  <div className="price-line total">
                    <span>Total Amount</span>
                    <span>${(ticketCount * (selectedEvent.price || 0)).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowBookModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleConfirmBooking}
              >
                Confirm Booking (${(ticketCount * (selectedEvent.price || 0)).toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrowseEvents;