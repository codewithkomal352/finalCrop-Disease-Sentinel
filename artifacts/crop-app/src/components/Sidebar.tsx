import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/auth';

export default function Sidebar({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { isAdmin, logout } = useAuth();
  const location = useLocation();

  const farmerLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: 'bi-grid-1x2' },
    { name: 'Detect Disease', path: '/disease/detect', icon: 'bi-camera' },
    { name: 'Disease History', path: '/disease/history', icon: 'bi-clock-history' },
    { name: 'Predict Yield', path: '/yield/predict', icon: 'bi-graph-up' },
    { name: 'Yield History', path: '/yield/history', icon: 'bi-calendar-check' }
  ];

  const adminLinks = [
    { name: 'Admin Dashboard', path: '/admin', icon: 'bi-speedometer2' },
    { name: 'Users', path: '/admin/users', icon: 'bi-people' },
    { name: 'All Predictions', path: '/admin/predictions', icon: 'bi-database' }
  ];

  const links = isAdmin ? adminLinks : farmerLinks;

  return (
    <>
      <div 
        className={`offcanvas-lg offcanvas-start sidebar d-flex flex-column p-3 flex-shrink-0 ${isOpen ? 'show' : ''}`}
        tabIndex={-1}
        style={{ visibility: 'visible' }}
      >
        <div className="d-flex align-items-center justify-content-between mb-4 px-2">
          <Link to="/" className="text-white text-decoration-none d-flex align-items-center gap-2">
            <i className="bi bi-flower1 fs-3 text-crop-gold"></i>
            <span className="fs-4 fw-bold">CropAI</span>
          </Link>
          <button className="btn-close btn-close-white d-lg-none" onClick={onClose}></button>
        </div>

        <ul className="nav nav-pills flex-column mb-auto">
          {links.map((link) => (
            <li className="nav-item" key={link.path}>
              <Link 
                to={link.path} 
                className={`nav-link d-flex align-items-center gap-3 ${location.pathname === link.path || location.pathname.startsWith(link.path + '/') && link.path !== '/dashboard' && link.path !== '/admin' ? 'active' : ''}`}
                onClick={onClose}
              >
                <i className={`bi ${link.icon} fs-5`}></i>
                {link.name}
              </Link>
            </li>
          ))}
          <hr className="border-secondary mx-3" />
          <li className="nav-item">
            <Link 
              to="/disease-library" 
              className="nav-link d-flex align-items-center gap-3"
              onClick={onClose}
            >
              <i className="bi bi-book fs-5"></i>
              Disease Library
            </Link>
          </li>
        </ul>

        <hr className="border-secondary mx-3" />
        <div className="px-2">
          <button 
            onClick={logout} 
            className="btn btn-outline-light w-100 d-flex justify-content-center align-items-center gap-2"
          >
            <i className="bi bi-box-arrow-right"></i>
            Log out
          </button>
        </div>
      </div>
      {isOpen && <div className="offcanvas-backdrop fade show d-lg-none" onClick={onClose}></div>}
    </>
  );
}