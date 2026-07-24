import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegister, RegisterInputRole } from '@workspace/api-client-react';
import { useAuth } from '@/lib/auth';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<RegisterInputRole>('farmer');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const registerMutation = useRegister({
    mutation: {
      onSuccess: (data) => {
        login(data.token, data.user);
        navigate(data.user.role === 'admin' ? '/admin' : '/dashboard');
      },
      onError: (err: any) => {
        setErrorMsg(err.data?.error || err.message || 'Failed to register. Please try again.');
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    registerMutation.mutate({ data: { name, email, password, role } });
  };

  return (
    <div className="d-flex min-vh-100 fade-in">
      {/* Left side styling */}
      <div className="col-lg-5 d-none d-lg-flex bg-crop-dark text-white flex-column justify-content-between p-5 position-relative overflow-hidden">
        <div className="position-relative z-1">
          <Link to="/" className="text-white text-decoration-none d-flex align-items-center gap-2 mb-5">
            <i className="bi bi-flower1 fs-3 text-crop-gold"></i>
            <span className="fs-4 fw-bold">CropAI</span>
          </Link>
          <h1 className="display-5 fw-bold mb-4">Start maximizing your yield today.</h1>
          <p className="lead opacity-75">
            Join thousands of farmers using AI to proactively protect their crops and optimize their harvests.
          </p>
        </div>
        
        {/* Decorative elements */}
        <div className="position-absolute end-0 top-50 opacity-10" style={{ transform: 'translate(20%, -50%)', fontSize: '25rem' }}>
          <i className="bi bi-globe-americas"></i>
        </div>
        
        <div className="position-relative z-1">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-check-circle-fill text-crop-emerald fs-4"></i>
              <span>Instant disease detection and remedies</span>
            </div>
            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-check-circle-fill text-crop-emerald fs-4"></i>
              <span>Accurate AI-driven yield predictions</span>
            </div>
            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-check-circle-fill text-crop-emerald fs-4"></i>
              <span>Comprehensive crop history tracking</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side form */}
      <div className="col-12 col-lg-7 d-flex align-items-center justify-content-center p-4 p-sm-5 bg-light">
        <div className="w-100" style={{ maxWidth: '480px' }}>
          
          <div className="text-center mb-5 d-lg-none">
            <Link to="/" className="text-primary text-decoration-none d-flex align-items-center justify-content-center gap-2">
              <i className="bi bi-flower1 fs-1"></i>
              <span className="fs-2 fw-bold text-dark">CropAI</span>
            </Link>
          </div>

          <div className="card shadow-soft border-0 p-4 p-md-5">
            <div className="mb-4">
              <h2 className="fw-bold mb-2">Create an Account</h2>
              <p className="text-muted">Enter your details to get started with CropAI.</p>
            </div>

            {errorMsg && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2" role="alert">
                <i className="bi bi-exclamation-triangle-fill"></i>
                <small>{errorMsg}</small>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-medium small">Full Name</label>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0 text-muted">
                    <i className="bi bi-person"></i>
                  </span>
                  <input 
                    type="text" 
                    className="form-control border-start-0 ps-0" 
                    placeholder="John Doe"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    minLength={2}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium small">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0 text-muted">
                    <i className="bi bi-envelope"></i>
                  </span>
                  <input 
                    type="email" 
                    className="form-control border-start-0 ps-0" 
                    placeholder="name@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium small">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0 text-muted">
                    <i className="bi bi-lock"></i>
                  </span>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    className="form-control border-start-0 border-end-0 ps-0" 
                    placeholder="Create a strong password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                  <button 
                    className="btn btn-outline-secondary border-start-0 bg-white text-muted" 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </button>
                </div>
                <div className="form-text small">Must be at least 6 characters.</div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium small">I am a...</label>
                <div className="row g-2">
                  <div className="col-6">
                    <div 
                      className={`card border cursor-pointer h-100 ${role === 'farmer' ? 'border-primary bg-crop-light shadow-sm' : ''}`}
                      onClick={() => setRole('farmer')}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="card-body text-center py-3">
                        <i className={`bi bi-person-badge fs-3 ${role === 'farmer' ? 'text-primary' : 'text-muted'}`}></i>
                        <h6 className={`mt-2 mb-0 fw-bold ${role === 'farmer' ? 'text-primary' : 'text-dark'}`}>Farmer</h6>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div 
                      className={`card border cursor-pointer h-100 ${role === 'admin' ? 'border-primary bg-crop-light shadow-sm' : ''}`}
                      onClick={() => setRole('admin')}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="card-body text-center py-3">
                        <i className={`bi bi-shield-lock fs-3 ${role === 'admin' ? 'text-primary' : 'text-muted'}`}></i>
                        <h6 className={`mt-2 mb-0 fw-bold ${role === 'admin' ? 'text-primary' : 'text-dark'}`}>Admin</h6>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2 fw-bold d-flex justify-content-center align-items-center gap-2"
                disabled={registerMutation.isPending}
              >
                {registerMutation.isPending ? (
                  <><span className="spinner-border spinner-border-sm" aria-hidden="true"></span> Creating Account...</>
                ) : (
                  <>Create Account <i className="bi bi-arrow-right"></i></>
                )}
              </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top">
              <p className="text-muted small mb-0">
                Already have an account? <Link to="/login" className="text-primary text-decoration-none fw-semibold">Sign in here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}