import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Menu, X, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="brand">
          <Activity color="var(--primary)" size={28} />
          <span className="brand-name">AthleteTrack <span className="text-gradient">AI</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="nav-links desktop-only">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/features" className="nav-link">Features</Link>
          <Link to="/login" className="btn btn-outline">Log In</Link>
          <Link to="/signup" className="btn btn-primary">Get Started</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu}>
          {isOpen ? <X color="white" /> : <Menu color="white" />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="mobile-menu glass">
            <Link to="/" className="nav-link" onClick={toggleMenu}>Home</Link>
            <Link to="/features" className="nav-link" onClick={toggleMenu}>Features</Link>
            <Link to="/login" className="nav-link" onClick={toggleMenu}>Log In</Link>
            <Link to="/signup" className="btn btn-primary" onClick={toggleMenu}>Get Started</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
