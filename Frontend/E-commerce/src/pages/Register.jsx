import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaUser, FaUserTie } from 'react-icons/fa';

const Register = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const showToast = (message, type = 'success') => {
    // Create a simple toast without Bootstrap
    const toast = document.createElement('div');
    toast.className = `position-fixed top-0 end-0 m-3 p-3 text-white rounded shadow-lg`;
    toast.style.cssText = `
      z-index: 9999;
      background-color: ${type === 'success' ? '#28a745' : '#dc3545'};
      min-width: 300px;
      animation: slideIn 0.3s ease-out;
    `;
    
    toast.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div>${message}</div>
        <button type="button" class="btn-close btn-close-white" onclick="this.parentElement.parentElement.remove()"></button>
      </div>
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      if (toast.parentElement) {
        toast.remove();
      }
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!termsAccepted) {
      showToast('Please accept the terms and conditions', 'error');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        showToast('Registration successful! Please log in.', 'success');
        navigate('/login');
      } else {
        showToast(data.message || 'Registration failed', 'error');
      }
    } catch (error) {
      console.error('Registration error:', error);
      showToast('Network error. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-primary mb-2">Create Account</h2>
                  <p className="text-muted">Join us and start shopping</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="firstName" className="form-label text-muted fw-medium">
                        First Name
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">
                          <FaUser className="text-muted" />
                        </span>
                        <input 
                          type="text" 
                          className="form-control border-start-0 ps-0"
                          id="firstName"
                          name="firstName"
                          placeholder="Enter your first name" 
                          value={formData.firstName}
                          onChange={handleChange}
                          autoComplete="given-name"
                          required 
                        />
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="lastName" className="form-label text-muted fw-medium">
                        Last Name
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">
                          <FaUserTie className="text-muted" />
                        </span>
                        <input 
                          type="text" 
                          className="form-control border-start-0 ps-0"
                          id="lastName"
                          name="lastName"
                          placeholder="Enter your last name" 
                          value={formData.lastName}
                          onChange={handleChange}
                          autoComplete="family-name"
                          required 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label text-muted fw-medium">
                      Email Address
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <FaEnvelope className="text-muted" />
                      </span>
                      <input 
                        type="email" 
                        className="form-control border-start-0 ps-0"
                        id="email"
                        name="email"
                        placeholder="Enter your email" 
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required 
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label text-muted fw-medium">
                      Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <FaLock className="text-muted" />
                      </span>
                      <input 
                        type={showPassword ? "text" : "password"} 
                        className="form-control border-start-0 ps-0"
                        id="password"
                        name="password"
                        placeholder="Create a password" 
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="new-password"
                        required 
                      />
                      <button 
                        type="button" 
                        className="input-group-text bg-light border-start-0"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash className="text-muted" /> : <FaEye className="text-muted" />}
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label text-muted fw-medium">
                      Confirm Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <FaLock className="text-muted" />
                      </span>
                      <input 
                        type={showConfirmPassword ? "text" : "password"} 
                        className="form-control border-start-0 ps-0"
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="Confirm your password" 
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        autoComplete="new-password"
                        required 
                      />
                      <button 
                        type="button" 
                        className="input-group-text bg-light border-start-0"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <FaEyeSlash className="text-muted" /> : <FaEye className="text-muted" />}
                      </button>
                    </div>
                  </div>

                  <div className="mb-4 form-check">
                    <input 
                      type="checkbox" 
                      className="form-check-input" 
                      id="terms" 
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      required 
                    />
                    <label className="form-check-label text-muted" htmlFor="terms">
                      I agree to the <a href="#" className="text-decoration-none text-primary">Terms and Conditions</a>
                    </label>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-lg w-100 text-white fw-medium rounded-3 py-2 mb-3"
                    disabled={loading}
                    style={{ background: 'linear-gradient(135deg, #00a3cc 0%, #009688 100%)' }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </button>

                  <div className="text-center">
                    <p className="text-muted mb-0">
                      Already have an account?
                      <Link to="/login" className="text-decoration-none fw-medium text-primary ms-1">
                        Sign in
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% {
            transform: translate(0, 0) rotate(0deg);
          }
          100% {
            transform: translate(20px, -20px) rotate(10deg);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .form-control:focus,
        .btn:focus {
          box-shadow: 0 0 0 0.25rem rgba(0, 163, 204, 0.25);
          border-color: #009688;
        }
      `}</style>
    </div>
  );
};

export default Register;
