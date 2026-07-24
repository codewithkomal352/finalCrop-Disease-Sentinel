import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLogin } from '@workspace/api-client-react';
import { useAuth } from '@/lib/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const loginMutation = useLogin({
    mutation: {
      onSuccess: (data) => {
        login(data.token, data.user);
        navigate(data.user.role === 'admin' ? '/admin' : '/dashboard');
      },
      onError: (err: any) => {
        setErrorMsg(err.data?.error || err.message || 'Failed to login. Please check your credentials.');
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    loginMutation.mutate({ data: { email, password } });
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
          <h1 className="display-5 fw-bold mb-4">Welcome back to your digital farm.</h1>
          <p className="lead opacity-75">
            Sign in to access your crop disease histories, yield predictions, and advanced agricultural analytics.
          </p>
        </div>
        
        {/* Decorative elements */}
        <div className="position-absolute end-0 bottom-0 opacity-25" style={{ transform: 'translate(20%, 20%)', fontSize: '20rem' }}>
          <i className="bi bi-tree"></i>
        </div>
        
        <div className="position-relative z-1">
          <div className="d-flex align-items-center gap-3">
            <div className="bg-white rounded-circle p-1 d-flex justify-content-center align-items-center" style={{ width: '40px', height: '40px' }}>
              <i className="bi bi-shield-check text-primary fs-5"></i>
            </div>
            <span className="fw-medium">Secure & Encrypted Connection</span>
          </div>
        </div>
      </div>

      {/* Right side form */}
      <div className="col-12 col-lg-7 d-flex align-items-center justify-content-center p-4 p-sm-5 bg-light">
        <div className="w-100" style={{ maxWidth: '450px' }}>
          
          <div className="text-center mb-5 d-lg-none">
            <Link to="/" className="text-primary text-decoration-none d-flex align-items-center justify-content-center gap-2">
              <i className="bi bi-flower1 fs-1"></i>
              <span className="fs-2 fw-bold text-dark">CropAI</span>
            </Link>
          </div>

          <div className="card shadow-soft border-0 p-4 p-md-5">
            <div className="mb-4">
              <h2 className="fw-bold mb-2">Sign In</h2>
              <p className="text-muted">Enter your email and password to access your account.</p>
            </div>

            {errorMsg && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2" role="alert">
                <i className="bi bi-exclamation-triangle-fill"></i>
                <small>{errorMsg}</small>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-medium small">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0 text-muted">
                    <i className="bi bi-envelope"></i>
                  </span>
                  <input 
                    type="email" 
                    className="form-control border-start-0 ps-0 focus-ring-none" 
                    placeholder="name@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="d-flex justify-content-between mb-1">
                  <label className="form-label fw-medium small mb-0">Password</label>
                  <a href="#" className="text-primary text-decoration-none small">Forgot password?</a>
                </div>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0 text-muted">
                    <i className="bi bi-lock"></i>
                  </span>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    className="form-control border-start-0 border-end-0 ps-0" 
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                  <button 
                    className="btn btn-outline-secondary border-start-0 bg-white text-muted" 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </button>
                </div>
              </div>

              <div className="mb-4 form-check">
                <input type="checkbox" className="form-check-input" id="rememberMe" />
                <label className="form-check-label small" htmlFor="rememberMe">Remember me for 30 days</label>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2 fw-bold d-flex justify-content-center align-items-center gap-2"
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? (
                  <><span className="spinner-border spinner-border-sm" aria-hidden="true"></span> Signing in...</>
                ) : (
                  <>Sign In <i className="bi bi-arrow-right"></i></>
                )}
              </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top">
              <p className="text-muted small mb-0">
                Don't have an account? <Link to="/register" className="text-primary text-decoration-none fw-semibold">Register here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}