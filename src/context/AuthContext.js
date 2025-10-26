import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

// Default Data
const defaultEvents = [
  { 
    id: 1, name: "Music Festival", date: "2025-12-15", time: "18:00",
    seats: 150, price: 75, category: "festival", location: "Central Park",
    description: "Annual music festival with top artists.", image: "🎵", status: "active"
  },
  { 
    id: 2, name: "Tech Conference", date: "2025-11-20", time: "09:00",
    seats: 200, price: 150, category: "conference", location: "Convention Center",
    description: "Latest trends in technology and innovation.", image: "🎤", status: "active"
  }
];

const defaultBookings = [
  { 
    id: 1, eventId: 1, eventName: "Music Festival", customerName: "John Doe",
    customerEmail: "john@example.com", bookingDate: "2025-10-01",
    tickets: 2, totalAmount: 150, status: "confirmed"
  },
];

const defaultUsers = [
  { id: 1, name: "Admin User", email: "admin@eventbook.com", role: "admin", joinDate: "2024-01-01" },
  { id: 2, name: "Vasanth Customer", email: "vasanth@example.com", role: "customer", joinDate: "2024-10-01" }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || null);
  const [events, setEvents] = useState(() => JSON.parse(localStorage.getItem("events")) || defaultEvents);
  const [bookings, setBookings] = useState(() => JSON.parse(localStorage.getItem("bookings")) || defaultBookings);
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem("users")) || defaultUsers);

  // Local storage persistence
  useEffect(() => localStorage.setItem("user", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("events", JSON.stringify(events)), [events]);
  useEffect(() => localStorage.setItem("bookings", JSON.stringify(bookings)), [bookings]);
  useEffect(() => localStorage.setItem("users", JSON.stringify(users)), [users]);

  // Authentication
  const login = (role, name) => {
    const existingUser = users.find(u => u.role === role && u.name === name);
    const newUser = existingUser || {
      id: Date.now(),
      name,
      role,
      email: `${name.toLowerCase().replace(/\s+/g, '')}@example.com`,
      joinDate: new Date().toISOString().split('T')[0]
    };
    setUser(newUser);
  };

  const logout = () => setUser(null);

  // Event Management
  const addEvent = (event) => {
    const newEvent = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: "active",
      ...event,
      seats: parseInt(event.seats),
      price: event.price ? parseFloat(event.price) : 0
    };
    setEvents([...events, newEvent]);
  };

  const updateEvent = (updatedEvent) => {
    setEvents(events.map(event => event.id === updatedEvent.id ? { ...event, ...updatedEvent } : event));
  };

  const deleteEvent = (id) => {
    setEvents(events.filter(event => event.id !== id));
    setBookings(bookings.filter(b => b.eventId !== id));
  };

  // Booking Management
  const bookEvent = (eventId, eventName, customerName, tickets = 1) => {
    const event = events.find(e => e.id === eventId);
    if (!event || event.seats < tickets) return false;

    const newBooking = {
      id: Date.now(),
      eventId,
      eventName,
      customerName,
      customerEmail: user?.email || `${customerName.toLowerCase().replace(/\s+/g, '')}@example.com`,
      bookingDate: new Date().toISOString().split("T")[0],
      tickets,
      totalAmount: event.price * tickets,
      status: "confirmed"
    };

    setBookings([...bookings, newBooking]);
    setEvents(events.map(e => e.id === eventId ? { ...e, seats: e.seats - tickets } : e));
    return true;
  };

  const cancelBooking = (id) => {
    const bookingToCancel = bookings.find(b => b.id === id);
    if (!bookingToCancel) return;

    setBookings(bookings.filter(b => b.id !== id));
    setEvents(events.map(e => 
      e.id === bookingToCancel.eventId ? { ...e, seats: e.seats + bookingToCancel.tickets } : e
    ));
  };

  // User Management
  const addUser = (userData) => {
    const newUser = {
      id: Date.now(),
      joinDate: new Date().toISOString().split('T')[0],
      ...userData
    };
    setUsers([...users, newUser]);
  };

  // Analytics (Simple)
  const getDashboardStats = () => {
    const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
    return {
      totalRevenue,
      totalBookings: bookings.length,
      totalEvents: events.length,
      activeEvents: events.filter(e => e.status === "active").length,
    };
  };

  // Data Management
  const resetData = () => {
    setEvents(defaultEvents);
    setBookings(defaultBookings);
    setUsers(defaultUsers);
    setUser(null);
    localStorage.clear();
  };

  const exportData = () => {
    const data = { events, bookings, users, exportDate: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `eventbook-data-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
  };

  const importData = (jsonData) => {
    try {
      const data = JSON.parse(jsonData);
      if (data.events) setEvents(data.events);
      if (data.bookings) setBookings(data.bookings);
      if (data.users) setUsers(data.users);
      return true;
    } catch {
      return false;
    }
  };

  const value = {
    user,
    login,
    logout,
    events,
    bookings,
    users,
    addEvent,
    updateEvent,
    deleteEvent,
    bookEvent,
    cancelBooking,
    addUser,
    getDashboardStats,
    resetData,
    exportData,
    importData,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
