import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-crop-dark text-white py-5 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <Link to="/" className="text-white text-decoration-none d-flex align-items-center gap-2 mb-3">
              <i className="bi bi-flower1 fs-3 text-crop-gold"></i>
              <span className="fs-4 fw-bold">CropAI</span>
            </Link>
            <p className="text-white-50 pe-lg-5">
              Empowering farmers with AI-driven insights to detect diseases early, predict yields accurately, and maximize agricultural productivity.
            </p>
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="text-white-50 text-decoration-none fs-5 hover-white"><i className="bi bi-twitter-x"></i></a>
              <a href="#" className="text-white-50 text-decoration-none fs-5 hover-white"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-white-50 text-decoration-none fs-5 hover-white"><i className="bi bi-facebook"></i></a>
            </div>
          </div>
          <div className="col-lg-2 col-md-4">
            <h5 className="mb-3">Features</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/register" className="text-white-50 text-decoration-none">Disease Detection</Link></li>
              <li><Link to="/register" className="text-white-50 text-decoration-none">Yield Prediction</Link></li>
              <li><Link to="/disease-library" className="text-white-50 text-decoration-none">Crop Library</Link></li>
              <li><Link to="/register" className="text-white-50 text-decoration-none">Real-time Analysis</Link></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4">
            <h5 className="mb-3">Resources</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><a href="#" className="text-white-50 text-decoration-none">Help Center</a></li>
              <li><a href="#" className="text-white-50 text-decoration-none">API Documentation</a></li>
              <li><a href="#" className="text-white-50 text-decoration-none">Community Forum</a></li>
              <li><a href="#" className="text-white-50 text-decoration-none">Blog</a></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-4">
            <h5 className="mb-3">Newsletter</h5>
            <p className="text-white-50">Subscribe to get the latest farming tips and product updates.</p>
            <div className="input-group mb-3">
              <input type="email" className="form-control bg-dark border-secondary text-white" placeholder="Email address" />
              <button className="btn btn-primary" type="button">Subscribe</button>
            </div>
          </div>
        </div>
        <hr className="border-secondary mt-5 mb-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-white-50 small">
          <p className="mb-md-0">&copy; {new Date().getFullYear()} CropAI Inc. All rights reserved.</p>
          <div className="d-flex gap-3">
            <a href="#" className="text-white-50 text-decoration-none">Privacy Policy</a>
            <a href="#" className="text-white-50 text-decoration-none">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}