import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

// Pages
import Login from "./pages/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageEvents from "./pages/admin/ManageEvents";
import AdminBookings from "./pages/admin/AdminBookings";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import BrowseEvents from "./pages/customer/BrowseEvents";
import MyBookings from "./pages/customer/MyBookings";

// Components
import Navbar from "./components/Navbar";

function App() {
  const { user } = useAuth();

  if (!user) return <Login />;

  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        {/* Admin Routes */}
        {user.role === "admin" && (
          <>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/events" element={<ManageEvents />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </>
        )}

        {/* Customer Routes */}
        {user.role === "customer" && (
          <>
            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
            <Route path="/customer/events" element={<BrowseEvents />} />
            <Route path="/customer/bookings" element={<MyBookings />} />
            <Route path="*" element={<Navigate to="/customer/dashboard" replace />} />
          </>
        )}
      </Routes>
    </div>
  );
}

export default App;
