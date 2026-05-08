import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">Y</span>
        HN Reader
      </Link>

      <div className="navbar-nav">
        <NavLink to="/" className="nav-link" end>
          Stories
        </NavLink>

        {user ? (
          <>
            <NavLink to="/bookmarks" className="nav-link">
              Bookmarks
            </NavLink>
            <span className="username-chip">@{user.username}</span>
            <button className="nav-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="nav-link">
              Login
            </NavLink>
            <NavLink to="/register">
              <button className="nav-btn primary">Register</button>
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
