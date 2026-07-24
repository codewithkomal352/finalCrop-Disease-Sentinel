import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';

export default function Navbar() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-3 fade-in">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <i className="bi bi-flower1"></i> CropAI
        </Link>
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item">
              <Link to="/" className="nav-link px-3" onClick={() => setIsOpen(false)}>Home</Link>
            </li>
            <li className="nav-item">
              <a href="#features" className="nav-link px-3" onClick={() => setIsOpen(false)}>Features</a>
            </li>
            <li className="nav-item">
              <Link to="/disease-library" className="nav-link px-3" onClick={() => setIsOpen(false)}>Disease Library</Link>
            </li>
          </ul>
          <div className="d-flex gap-2">
            {isAuthenticated ? (
              <button 
                onClick={() => { navigate(isAdmin ? '/admin' : '/dashboard'); setIsOpen(false); }} 
                className="btn btn-primary px-4 rounded-pill"
              >
                {isAdmin ? 'Admin Dashboard' : 'Dashboard'}
              </button>
            ) : (
              <>
                <button onClick={() => { navigate('/login'); setIsOpen(false); }} className="btn btn-outline-primary px-4 rounded-pill">
                  Login
                </button>
                <button onClick={() => { navigate('/register'); setIsOpen(false); }} className="btn btn-primary px-4 rounded-pill">
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}