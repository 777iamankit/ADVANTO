// src/components/Navbar.js
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ userRole, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    // Only navigate if we're not already on that page
    if (location.pathname !== path) {
      navigate(path);
    } else {
      // Force refresh if already on the same page
      window.location.reload();
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>Store Rating Platform</h2>
      </div>
      
      <div className="nav-links">
        {/* Dashboard Link */}
        <button 
          className="nav-link" 
          onClick={() => handleNavigation('/dashboard')}
        >
          Dashboard
        </button>

        {/* Profile Link - Add actual profile page or remove */}
        <button 
          className="nav-link" 
          onClick={() => handleNavigation('/profile')}
        >
          Profile
        </button>

        {/* Logout Button */}
        <button 
          className="nav-link logout-btn" 
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;