import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100 fade-in">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center position-relative overflow-hidden">
        <div className="container position-relative z-1 py-5">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8 col-xl-7 text-white">
              <span className="badge bg-white text-primary mb-3 px-3 py-2 rounded-pill shadow-sm">
                <i className="bi bi-stars me-1"></i> Powered by Advanced Machine Learning
              </span>
              <h1 className="display-3 fw-bold mb-4">AI-Powered Crop Disease Detection & Yield Prediction</h1>
              <p className="lead mb-5 opacity-75">
                Upload a photo of your crop leaf and instantly identify diseases, get treatment recommendations, and accurately forecast your harvest yield.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                <Link to="/register" className="btn btn-light btn-lg px-4 py-3 rounded-pill fw-bold text-primary shadow">
                  <i className="bi bi-camera me-2"></i> Detect Crop Disease
                </Link>
                <Link to="/register" className="btn btn-outline-light btn-lg px-4 py-3 rounded-pill fw-bold border-2">
                  <i className="bi bi-graph-up me-2"></i> Predict Crop Yield
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats overlapping hero */}
      <div className="container position-relative" style={{ marginTop: '-40px', zIndex: 2 }}>
        <div className="row g-3">
          <div className="col-6 col-md-3">
            <div className="card shadow-soft text-center py-3 border-0 rounded-4">
              <h3 className="fw-bold text-primary mb-0">10K+</h3>
              <p className="text-muted small mb-0 fw-medium">Active Farmers</p>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card shadow-soft text-center py-3 border-0 rounded-4">
              <h3 className="fw-bold text-primary mb-0">95%</h3>
              <p className="text-muted small mb-0 fw-medium">Model Accuracy</p>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card shadow-soft text-center py-3 border-0 rounded-4">
              <h3 className="fw-bold text-primary mb-0">8</h3>
              <p className="text-muted small mb-0 fw-medium">Crop Types</p>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card shadow-soft text-center py-3 border-0 rounded-4">
              <h3 className="fw-bold text-primary mb-0">24/7</h3>
              <p className="text-muted small mb-0 fw-medium">AI Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-5 my-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Everything you need to maximize your harvest</h2>
            <p className="text-muted">A complete suite of tools designed specifically for modern agriculture.</p>
          </div>
          <div className="row g-4">
            {[
              { icon: 'bi-camera', title: 'Disease Detection', desc: 'Instantly identify over 50 crop diseases from a single leaf photo.' },
              { icon: 'bi-bar-chart-fill', title: 'Yield Prediction', desc: 'Forecast harvest tonnage using soil, weather, and crop data.' },
              { icon: 'bi-lightning-charge', title: 'Real-time Analysis', desc: 'Get results in seconds, not days, allowing for immediate action.' },
              { icon: 'bi-journal-medical', title: 'Crop Library', desc: 'Access an extensive database of plant diseases, causes, and cures.' },
              { icon: 'bi-clock-history', title: 'History Tracking', desc: 'Keep a digital log of all your farm\'s health checks and yield estimates.' },
              { icon: 'bi-shield-check', title: 'Expert Insights', desc: 'Receive actionable prevention strategies and safe remedy suggestions.' }
            ].map((feature, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <div className="card border-0 bg-white shadow-soft h-100 p-4">
                  <div className="feature-icon mb-4 shadow-sm">
                    <i className={`bi ${feature.icon}`}></i>
                  </div>
                  <h4 className="fw-bold h5">{feature.title}</h4>
                  <p className="text-muted mb-0">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-crop-light py-5">
        <div className="container py-4">
          <h2 className="text-center fw-bold mb-5">How CropAI Works</h2>
          <div className="row g-4 text-center justify-content-center">
            <div className="col-md-4 position-relative">
              <div className="step-number mx-auto mb-3 shadow">1</div>
              <h5 className="fw-bold">Upload Image</h5>
              <p className="text-muted">Snap a clear picture of a healthy or symptomatic crop leaf and upload it securely.</p>
            </div>
            <div className="col-md-4 position-relative">
              <div className="step-number mx-auto mb-3 shadow">2</div>
              <h5 className="fw-bold">AI Analysis</h5>
              <p className="text-muted">Our advanced neural networks analyze the image against thousands of known patterns.</p>
            </div>
            <div className="col-md-4 position-relative">
              <div className="step-number mx-auto mb-3 shadow">3</div>
              <h5 className="fw-bold">Get Results</h5>
              <p className="text-muted">Receive an instant diagnosis with a confidence score and comprehensive treatment steps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Crops */}
      <section className="py-5 my-4">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Supported Crops</h2>
            <p className="text-muted">Our models are trained on diverse datasets for these essential agricultural staples.</p>
          </div>
          <div className="row g-3 justify-content-center">
            {['Tomato', 'Potato', 'Corn', 'Apple', 'Grape', 'Pepper'].map((crop) => (
              <div className="col-6 col-md-4 col-lg-2" key={crop}>
                <div className="card crop-card text-center py-4 border">
                  <i className="bi bi-flower1 text-primary fs-1 mb-2"></i>
                  <h6 className="fw-bold mb-0">{crop}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-5">
        <div className="container py-4 text-center">
          <h2 className="fw-bold mb-3">Ready to transform your farming?</h2>
          <p className="lead opacity-75 mb-4 max-w-2xl mx-auto">
            Join thousands of modern farmers using AI to protect their crops and optimize their yield.
          </p>
          <Link to="/register" className="btn btn-light btn-lg px-5 py-3 rounded-pill fw-bold text-primary shadow">
            Create Free Account
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}