import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser, FaSignOutAlt, FaBars } from 'react-icons/fa';

const Navbar = ({ isAuthenticated, user, onLogout, cartCount }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results or filter products
      console.log('Searching for:', searchQuery);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-bottom border-gray-200 shadow-sm sticky-top">
      {/* Top Bar with Offers & Support */}
      <div className="bg-dark text-white py-2 px-4">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <span>Free shipping on orders over $50</span>
          </div>
          <div className="d-flex align-items-center gap-4">
            <a href="#" className="text-white text-decoration-none hover-text-success">Help</a>
            <a href="#" className="text-white text-decoration-none hover-text-success">Track Order</a>
            <a href="#" className="d-flex align-items-center text-white text-decoration-none hover-text-success">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                className="bi bi-telephone me-1" viewBox="0 0 16 16">
                <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
              </svg>
              Support
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container py-3">
        <div className="d-flex justify-content-between align-items-center">
          {/* Brand Logo */}
          <div className="d-flex align-items-center">
            <Link to="/" className="d-flex align-items-center text-decoration-none gap-2">
              <div className="bg-success p-2 rounded-3 shadow">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white"
                  className="bi bi-bag" viewBox="0 0 16 16">
                  <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                </svg>
              </div>
              <span className="fs-4 fw-bold text-dark">QuickMart</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="w-50 d-none d-md-block">
            <form onSubmit={handleSearch} className="input-group">
              <span className="input-group-text bg-white border-end-0 text-success">
                <FaSearch />
              </span>
              <input 
                type="text" 
                className="form-control border-start-0" 
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          {/* Mobile Menu Button */}
          <div className="d-md-none">
            <button 
              className="btn btn-outline-secondary"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              <FaBars />
            </button>
          </div>

          {/* Nav Links and User Actions */}
          <div className="d-none d-md-flex align-items-center gap-3">
            {/* Cart Button */}
            <Link to="/cart" className="d-flex flex-column align-items-center text-decoration-none text-dark me-4">
              <div className="position-relative">
                <FaShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount}
                  </span>
                )}
              </div>
              <small>Cart</small>
            </Link>



            {/* Admin Link (if user is admin) */}
            {user && user.role === 'admin' && (
              <Link to="/admin" className="d-flex flex-column align-items-center text-decoration-none text-dark me-4">
                <FaUser size={24} />
                <small>Admin</small>
              </Link>
            )}

            {/* User Actions */}
            {isAuthenticated ? (
              <div className="dropdown">
                <button className="btn user-greeting-btn border-0 d-flex align-items-center gap-2" 
                  type="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <div className="position-relative">
                    <div className="rounded-circle d-flex justify-content-center align-items-center shadow-sm bg-light"
                      style={{width: '40px', height: '40px'}}>
                      <FaUser size={20} className="text-muted" />
                    </div>
                    <span className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-white"
                      style={{width: '10px', height: '10px'}}></span>
                  </div>
                  <div className="greeting-text ms-1">
                    <p className="mb-0 text-muted small fw-light">Hello,</p>
                    <p className="mb-0 fw-semibold small text-dark">{user?.firstName || 'User'}</p>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor"
                    className="bi bi-chevron-down ms-1 text-muted" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z" />
                  </svg>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 py-2">
                  <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item d-flex align-items-center gap-2 text-danger" 
                      onClick={handleLogout}>
                      <FaSignOutAlt />
                      Log out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link to="/login" className="btn btn-outline-primary">Login</Link>
                <Link to="/register" className="btn btn-primary">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="d-md-none bg-light border-top">
          <div className="container py-3">
            <form onSubmit={handleSearch} className="mb-3">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-success">
                  <FaSearch />
                </span>
                <input 
                  type="text" 
                  className="form-control border-start-0" 
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>
            <div className="d-flex flex-column gap-2">
              <Link to="/cart" className="btn btn-outline-secondary d-flex align-items-center gap-2">
                <FaShoppingCart /> Cart {cartCount > 0 && `(${cartCount})`}
              </Link>

              {user && user.role === 'admin' && (
                <Link to="/admin" className="btn btn-outline-secondary d-flex align-items-center gap-2">
                  <FaUser /> Admin
                </Link>
              )}
              {isAuthenticated ? (
                <button className="btn btn-outline-danger d-flex align-items-center gap-2" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </button>
              ) : (
                <div className="d-flex gap-2">
                  <Link to="/login" className="btn btn-outline-primary flex-fill">Login</Link>
                  <Link to="/register" className="btn btn-primary flex-fill">Register</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
