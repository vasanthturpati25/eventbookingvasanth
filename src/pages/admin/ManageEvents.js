import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "./ManageEvents.css";

const ManageEvents = () => {
  const { events, addEvent, deleteEvent, updateEvent } = useAuth();
  const [newEvent, setNewEvent] = useState({ 
    name: "", 
    date: "", 
    seats: "", 
    price: "",
    category: "concert",
    location: "",
    description: "" 
  });
  const [editingEvent, setEditingEvent] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleAdd = () => {
    if (!newEvent.name || !newEvent.date || !newEvent.seats) {
      return alert("Please fill in all required fields!");
    }
    
    const eventData = {
      ...newEvent,
      seats: parseInt(newEvent.seats),
      price: newEvent.price ? parseFloat(newEvent.price) : 0,
      id: Date.now().toString(),
      status: "active"
    };
    
    addEvent(eventData);
    setNewEvent({ 
      name: "", 
      date: "", 
      seats: "", 
      price: "",
      category: "concert",
      location: "",
      description: "" 
    });
    setIsFormVisible(false);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setNewEvent({
      name: event.name,
      date: event.date,
      seats: event.seats.toString(),
      price: event.price?.toString() || "",
      category: event.category || "concert",
      location: event.location || "",
      description: event.description || ""
    });
    setIsFormVisible(true);
  };

  const handleUpdate = () => {
    if (!newEvent.name || !newEvent.date || !newEvent.seats) {
      return alert("Please fill in all required fields!");
    }
    
    const updatedEvent = {
      ...editingEvent,
      ...newEvent,
      seats: parseInt(newEvent.seats),
      price: newEvent.price ? parseFloat(newEvent.price) : 0
    };
    
    updateEvent(updatedEvent);
    setEditingEvent(null);
    setNewEvent({ 
      name: "", 
      date: "", 
      seats: "", 
      price: "",
      category: "concert",
      location: "",
      description: "" 
    });
    setIsFormVisible(false);
  };

  const handleCancel = () => {
    setEditingEvent(null);
    setNewEvent({ 
      name: "", 
      date: "", 
      seats: "", 
      price: "",
      category: "concert",
      location: "",
      description: "" 
    });
    setIsFormVisible(false);
  };

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [
    { value: "concert", label: "Concert" },
    { value: "conference", label: "Conference" },
    { value: "workshop", label: "Workshop" },
    { value: "sports", label: "Sports" },
    { value: "theater", label: "Theater" },
    { value: "festival", label: "Festival" },
    { value: "exhibition", label: "Exhibition" },
    { value: "other", label: "Other" }
  ];

  return (
    <div className="manage-events">
      <div className="events-header">
        <div className="header-content">
          <h1>Manage Events</h1>
          <p>Create, edit, and manage your events</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setIsFormVisible(true)}
        >
          Create New Event
        </button>
      </div>

      <div className="events-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="events-stats">
          <span>Total Events: <strong>{events.length}</strong></span>
        </div>
      </div>

      {isFormVisible && (
        <div className="event-form-container">
          <div className="event-form">
            <div className="form-header">
              <h3>{editingEvent ? 'Edit Event' : 'Create New Event'}</h3>
              <button className="close-btn" onClick={handleCancel}>✕</button>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label>Event Name *</label>
                <input
                  type="text"
                  placeholder="Enter event name"
                  value={newEvent.name}
                  onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={newEvent.category}
                  onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Available Seats *</label>
                <input
                  type="number"
                  placeholder="Enter number of seats"
                  value={newEvent.seats}
                  onChange={(e) => setNewEvent({ ...newEvent, seats: e.target.value })}
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  placeholder="Enter ticket price"
                  value={newEvent.price}
                  onChange={(e) => setNewEvent({ ...newEvent, price: e.target.value })}
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  placeholder="Enter event location"
                  value={newEvent.location}
                  onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                />
              </div>

              <div className="form-group full-width">
                <label>Description</label>
                <textarea
                  placeholder="Enter event description"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  rows="4"
                />
              </div>
            </div>

            <div className="form-actions">
              <button className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={editingEvent ? handleUpdate : handleAdd}
              >
                {editingEvent ? 'Update Event' : 'Create Event'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="events-list">
        {filteredEvents.length === 0 ? (
          <div className="empty-state">
            <p>No Events Found</p>
            {!searchTerm && (
              <button 
                className="btn btn-primary"
                onClick={() => setIsFormVisible(true)}
              >
                Create Your First Event
              </button>
            )}
          </div>
        ) : (
          filteredEvents.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-header">
                <h3>{event.name}</h3>
                <div className="event-actions">
                  <button 
                    className="btn btn-edit"
                    onClick={() => handleEdit(event)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-delete"
                    onClick={() => deleteEvent(event.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="event-content">
                <p>{event.description}</p>
                
                <div className="event-details">
                  <div className="detail-item">
                    <span>Date: {event.date}</span>
                  </div>
                  <div className="detail-item">
                    <span>Location: {event.location || 'TBA'}</span>
                  </div>
                  <div className="detail-item">
                    <span>Seats: {event.seats}</span>
                  </div>
                  {event.price > 0 && (
                    <div className="detail-item">
                      <span>Price: ${event.price}</span>
                    </div>
                  )}
                  <div className="detail-item">
                    <span>Category: {event.category}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageEvents;