import React, { useState, useEffect } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaShoppingBag, FaClock, FaCheckCircle, FaTruck, FaBox } from 'react-icons/fa';

const Profile = ({ user }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login to view your profile');
        setLoading(false);
        return;
      }

      // Fetch real orders from the backend
      const response = await fetch('http://localhost:3000/api/getUserOrders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders || []);
      } else {
        // Fallback to mock data if backend is not available
        const mockOrders = [
          {
            _id: 'ORD-1234567890',
            orderNumber: 'ORD-1234567890',
            orderDate: new Date(Date.now() - 86400000 * 2).toISOString(),
            total: 89.99,
            status: 'delivered',
            items: [
              { productId: { title: 'Wireless Headphones', price: 49.99 }, quantity: 1 },
              { productId: { title: 'Smart Watch', price: 40.00 }, quantity: 1 }
            ]
          },
          {
            _id: 'ORD-1234567891',
            orderNumber: 'ORD-1234567891',
            orderDate: new Date(Date.now() - 86400000 * 5).toISOString(),
            total: 129.99,
            status: 'shipped',
            items: [
              { productId: { title: 'Laptop Stand', price: 29.99 }, quantity: 1 },
              { productId: { title: 'Mechanical Keyboard', price: 100.00 }, quantity: 1 }
            ]
          }
        ];
        setOrders(mockOrders);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Error fetching orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return <FaClock className="text-warning" />;
      case 'shipped':
        return <FaTruck className="text-info" />;
      case 'delivered':
        return <FaCheckCircle className="text-success" />;
      default:
        return <FaBox className="text-muted" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'processing':
        return 'Processing';
      case 'shipped':
        return 'Shipped';
      case 'delivered':
        return 'Delivered';
      default:
        return 'Unknown';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'warning';
      case 'shipped':
        return 'info';
      case 'delivered':
        return 'success';
      default:
        return 'secondary';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="fw-bold mb-3">My Profile</h1>
          <p className="text-muted">Manage your account and view order history</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="row mb-4">
        <div className="col-12">
          <ul className="nav nav-tabs" id="profileTabs" role="tablist">
            <li className="nav-item" role="presentation">
              <button
                className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <FaUser className="me-2" />
                Profile Information
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <FaShoppingBag className="me-2" />
                Order History ({orders.length})
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {/* Profile Information Tab */}
        {activeTab === 'profile' && (
          <div className="row">
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-white border-0 py-3">
                  <h5 className="fw-bold mb-0">Personal Information</h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">First Name</label>
                      <div className="form-control-plaintext">
                        {user?.firstName || 'Not provided'}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Last Name</label>
                      <div className="form-control-plaintext">
                        {user?.lastName || 'Not provided'}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email</label>
                      <div className="form-control-plaintext">
                        <FaEnvelope className="me-2 text-muted" />
                        {user?.email || 'Not provided'}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Phone</label>
                      <div className="form-control-plaintext">
                        <FaPhone className="me-2 text-muted" />
                        {user?.phone || 'Not provided'}
                      </div>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Address</label>
                      <div className="form-control-plaintext">
                        <FaMapMarkerAlt className="me-2 text-muted" />
                        {user?.address || 'Not provided'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-white border-0 py-3">
                  <h5 className="fw-bold mb-0">Account Summary</h5>
                </div>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="text-muted">Total Orders</span>
                    <span className="fw-bold">{orders.length}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="text-muted">Account Type</span>
                    <span className={`badge bg-${user?.role === 'admin' ? 'danger' : 'primary'}`}>
                      {user?.role === 'admin' ? 'Admin' : 'Customer'}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="text-muted">Member Since</span>
                    <span className="fw-bold">
                      {user?.createdAt ? formatDate(user.createdAt) : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Order History Tab */}
        {activeTab === 'orders' && (
          <div className="row">
            <div className="col-12">
              {orders.length === 0 ? (
                <div className="card border-0 shadow-sm">
                  <div className="card-body text-center py-5">
                    <FaShoppingBag className="text-muted mb-3" style={{ fontSize: '4rem' }} />
                    <h3 className="fw-bold mb-3">No orders yet</h3>
                    <p className="text-muted mb-4">
                      Start shopping to see your order history here
                    </p>
                    <a href="/" className="btn btn-primary">
                      Start Shopping
                    </a>
                  </div>
                </div>
              ) : (
                <div className="row g-4">
                  {orders.map((order) => (
                    <div key={order._id} className="col-12">
                      <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white border-0 py-3">
                          <div className="row align-items-center">
                            <div className="col-md-6">
                              <h6 className="fw-bold mb-1">Order #{order._id}</h6>
                              <small className="text-muted">
                                Placed on {formatDate(order.orderDate)}
                              </small>
                            </div>
                            <div className="col-md-6 text-md-end">
                              <div className="d-flex align-items-center justify-content-md-end gap-2">
                                {getStatusIcon(order.status)}
                                <span className={`badge bg-${getStatusColor(order.status)}`}>
                                  {getStatusText(order.status)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="card-body">
                          <div className="row">
                            <div className="col-md-8">
                              <h6 className="fw-bold mb-3">Order Items</h6>
                              {order.items.map((item, index) => (
                                <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                                  <div>
                                    <span className="fw-semibold">{item.productId.title}</span>
                                    <span className="text-muted ms-2">x{item.quantity}</span>
                                  </div>
                                  <span className="text-success fw-bold">
                                    ${(item.productId.price * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <div className="col-md-4 text-md-end">
                              <div className="border-start ps-3">
                                <h6 className="fw-bold mb-2">Order Total</h6>
                                <div className="fs-4 fw-bold text-success">
                                  ${order.total.toFixed(2)}
                                </div>
                                <button className="btn btn-outline-primary btn-sm mt-2">
                                  View Details
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .nav-tabs .nav-link {
          border: none;
          color: #6c757d;
          font-weight: 500;
        }

        .nav-tabs .nav-link.active {
          color: #198754;
          border-bottom: 3px solid #198754;
          background: none;
        }

        .nav-tabs .nav-link:hover {
          border: none;
          color: #198754;
        }

        .form-control-plaintext {
          padding: 0.5rem 0;
          color: #495057;
        }

        .card {
          transition: transform 0.2s ease-in-out;
        }

        .card:hover {
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .nav-tabs {
            flex-direction: column;
          }
          
          .nav-tabs .nav-link {
            text-align: left;
            border-bottom: 1px solid #dee2e6;
          }
          
          .nav-tabs .nav-link.active {
            border-bottom: 3px solid #198754;
          }
        }
      `}</style>
    </div>
  );
};

export default Profile;
