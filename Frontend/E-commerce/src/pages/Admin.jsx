import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaTachometerAlt, 
  FaBox, 
  FaUsers, 
  FaClipboardList, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaSearch,
  FaBars,
  FaSignOutAlt,
  FaEye,
  FaEyeSlash,
  FaChartLine,
  FaShoppingCart,
  FaDollarSign
} from 'react-icons/fa';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Dashboard data
  const [dashboardStats, setDashboardStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalCarts: 0,
    totalRevenue: 0
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);
  
  // Products data
  const [products, setProducts] = useState([]);
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [showEditProductModal, setShowEditProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    price: '',
    category: 'General',
    stock: '100',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState(null);
  
  // Users data
  const [users, setUsers] = useState([]);
  
  // Orders data
  const [orderAnalytics, setOrderAnalytics] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    averageOrderValue: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    checkAuthAndFetchData();
  }, []);

  const checkAuthAndFetchData = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      // Check if user is admin
      const response = await fetch('http://localhost:3000/api/getAll', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const userData = await response.json();
        const tokenParts = token.split('.');
        const payload = JSON.parse(atob(tokenParts[1]));
        const currentUser = userData.find(user => user._id === payload.id);
        
        if (!currentUser || currentUser.role !== 'admin') {
          navigate('/');
          return;
        }

        // Fetch all data
        await Promise.all([
          fetchDashboardData(),
          fetchProductsData(),
          fetchUsersData(),
          fetchOrdersData()
        ]);
      } else {
        navigate('/login');
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      // Fetch users
      const usersRes = await fetch('http://localhost:3000/api/getAll', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      // Fetch products
      const productsRes = await fetch('http://localhost:3000/api/getAllProducts');

      // Fetch orders (using the new order system)
      const ordersRes = await fetch('http://localhost:3000/api/getAllOrders', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      let users = [];
      let products = [];
      let orders = [];

      // Handle users response
      if (usersRes.ok) {
        users = await usersRes.json();
      } else {
        console.warn('Failed to fetch users, using empty array');
      }

      // Handle products response
      if (productsRes.ok) {
        products = await productsRes.json();
      } else {
        console.warn('Failed to fetch products, using empty array');
      }

      // Handle orders response
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        orders = ordersData.orders || [];
      } else {
        console.warn('Failed to fetch orders, using empty array');
      }

      // Calculate totals
      const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

      setDashboardStats({
        totalUsers: users.length,
        totalProducts: products.length,
        totalCarts: orders.length, // Using orders instead of carts
        totalRevenue: totalRevenue
      });

      setRecentUsers(users.slice(-5));
      setRecentProducts(products.slice(-5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set default values if all requests fail
      setDashboardStats({
        totalUsers: 0,
        totalProducts: 0,
        totalCarts: 0,
        totalRevenue: 0
      });
    }
  };

  const fetchProductsData = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/getAllProducts');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchUsersData = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/getAll');
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchOrdersData = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/getAllCarts');
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
        
        const totalRevenue = data.reduce((sum, order) => sum + (order.total || 0), 0);
        setOrderAnalytics({
          totalOrders: data.length,
          totalRevenue: totalRevenue,
          averageOrderValue: data.length > 0 ? totalRevenue / data.length : 0
        });
        
        setRecentOrders(data.slice(-5));
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const showToast = (message, type = 'success') => {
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
    
    setTimeout(() => {
      if (toast.parentElement) {
        toast.remove();
      }
    }, 5000);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <style>{`
        .admin-dashboard {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .admin-header {
          background: white;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .admin-sidebar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          width: 280px;
          z-index: 1001;
          transition: transform 0.3s ease;
          box-shadow: 2px 0 10px rgba(0,0,0,0.1);
        }

        .admin-sidebar.collapsed {
          transform: translateX(-100%);
        }

        .sidebar-header {
          padding: 2rem 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .sidebar-title {
          color: white;
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0;
        }

        .sidebar-nav {
          padding: 1rem 0;
        }

        .nav-item {
          margin: 0.5rem 1rem;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          border-radius: 12px;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .nav-link:hover {
          background: rgba(255,255,255,0.1);
          color: white;
          transform: translateX(5px);
        }

        .nav-link.active {
          background: rgba(255,255,255,0.2);
          color: white;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .nav-icon {
          width: 20px;
          text-align: center;
        }

        .admin-main {
          margin-left: 280px;
          padding: 2rem;
          transition: margin-left 0.3s ease;
        }

        .admin-main.expanded {
          margin-left: 0;
        }

        .page-header {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: 0 5px 15px rgba(0,0,0,0.08);
        }

        .page-title {
          font-size: 2rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .page-subtitle {
          color: #6c757d;
          font-size: 1.1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 0 5px 15px rgba(0,0,0,0.08);
          transition: transform 0.3s ease;
          border-left: 4px solid #28a745;
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        .stat-card.users {
          border-left-color: #007bff;
        }

        .stat-card.products {
          border-left-color: #28a745;
        }

        .stat-card.orders {
          border-left-color: #ffc107;
        }

        .stat-card.revenue {
          border-left-color: #dc3545;
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          color: white;
          margin-bottom: 1rem;
        }

        .stat-icon.users {
          background: linear-gradient(135deg, #007bff, #0056b3);
        }

        .stat-icon.products {
          background: linear-gradient(135deg, #28a745, #1e7e34);
        }

        .stat-icon.orders {
          background: linear-gradient(135deg, #ffc107, #e0a800);
        }

        .stat-icon.revenue {
          background: linear-gradient(135deg, #dc3545, #c82333);
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #6c757d;
          font-weight: 500;
        }

        .content-card {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 0 5px 15px rgba(0,0,0,0.08);
          margin-bottom: 2rem;
        }

        .card-header {
          display: flex;
          justify-content: between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e9ecef;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #2c3e50;
          margin: 0;
        }

        .table {
          border-radius: 10px;
          overflow: hidden;
        }

        .table th {
          background: #f8f9fa;
          border: none;
          padding: 1rem;
          font-weight: 600;
          color: #2c3e50;
        }

        .table td {
          padding: 1rem;
          border: none;
          border-bottom: 1px solid #e9ecef;
          vertical-align: middle;
        }

        .table tbody tr:hover {
          background: #f8f9fa;
        }

        .btn-admin {
          border-radius: 8px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .btn-admin:hover {
          transform: translateY(-2px);
        }

        .admin-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        @media (max-width: 768px) {
          .admin-sidebar {
            transform: translateX(-100%);
          }
          
          .admin-sidebar.open {
            transform: translateX(0);
          }
          
          .admin-main {
            margin-left: 0;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
        <div className="sidebar-header">
          <h3 className="sidebar-title">QuickMart Admin</h3>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item">
            <a 
              href="#" 
              className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <span className="nav-icon"><FaTachometerAlt /></span>
              Dashboard
            </a>
          </div>
          <div className="nav-item">
            <a 
              href="#" 
              className={`nav-link ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              <span className="nav-icon"><FaBox /></span>
              Products
            </a>
          </div>
          <div className="nav-item">
            <a 
              href="#" 
              className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              <span className="nav-icon"><FaUsers /></span>
              Users
            </a>
          </div>
          <div className="nav-item">
            <a 
              href="#" 
              className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <span className="nav-icon"><FaClipboardList /></span>
              Orders
            </a>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className={`admin-main ${sidebarOpen ? 'expanded' : ''}`}>
        {/* Header */}
        <div className="admin-header mb-4">
          <div className="container-fluid">
            <div className="row align-items-center py-3">
              <div className="col-auto">
                <button 
                  className="btn btn-outline-secondary"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                  <FaBars />
                </button>
              </div>
              <div className="col">
                <h4 className="mb-0">Admin Dashboard</h4>
              </div>
              <div className="col-auto">
                <button className="btn btn-outline-danger" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Admin Dashboard</h1>
              <p className="page-subtitle">Welcome to QuickMart Admin Panel</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card users">
                <div className="stat-icon users">
                  <FaUsers />
                </div>
                <div className="stat-value">{dashboardStats.totalUsers}</div>
                <div className="stat-label">Total Users</div>
              </div>
              <div className="stat-card products">
                <div className="stat-icon products">
                  <FaBox />
                </div>
                <div className="stat-value">{dashboardStats.totalProducts}</div>
                <div className="stat-label">Total Products</div>
              </div>
              <div className="stat-card orders">
                <div className="stat-icon orders">
                  <FaShoppingCart />
                </div>
                <div className="stat-value">{dashboardStats.totalCarts}</div>
                <div className="stat-label">Total Orders</div>
              </div>
              <div className="stat-card revenue">
                <div className="stat-icon revenue">
                  <FaDollarSign />
                </div>
                <div className="stat-value">${dashboardStats.totalRevenue.toFixed(2)}</div>
                <div className="stat-label">Total Revenue</div>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-6">
                <div className="content-card">
                  <div className="card-header">
                    <h5 className="card-title">Recent Users</h5>
                  </div>
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentUsers.map((user) => (
                          <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                              <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                                {user.role}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="content-card">
                  <div className="card-header">
                    <h5 className="card-title">Recent Products</h5>
                  </div>
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Price</th>
                          <th>Category</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentProducts.map((product) => (
                          <tr key={product._id}>
                            <td>{product.title}</td>
                            <td>${product.price}</td>
                            <td>{product.category}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Users Management</h1>
              <p className="page-subtitle">Manage all registered users</p>
            </div>

            <div className="content-card">
              <div className="card-header">
                <h5 className="card-title">All Users</h5>
                <div className="input-group" style={{ maxWidth: '300px' }}>
                  <span className="input-group-text">
                    <FaSearch />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Joined</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users
                      .filter(user => 
                        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        user.email.toLowerCase().includes(searchQuery.toLowerCase())
                      )
                      .map((user) => (
                        <tr key={user._id}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>
                            <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                              {user.role}
                            </span>
                          </td>
                          <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                          <td>
                            <button className="btn btn-sm btn-outline-danger">
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Products Management</h1>
              <p className="page-subtitle">Manage all products in the store</p>
            </div>

            <div className="content-card">
              <div className="card-header">
                <h5 className="card-title">All Products</h5>
                <button 
                  className="btn btn-success btn-admin"
                  onClick={() => setShowAddProductModal(true)}
                >
                  <FaPlus /> Add Product
                </button>
              </div>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Title</th>
                      <th>Price</th>
                      <th>Category</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id}>
                        <td>
                          <img 
                            src={`http://localhost:3000/${product.image}`} 
                            alt={product.title}
                            style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                          />
                        </td>
                        <td>{product.title}</td>
                        <td>${product.price}</td>
                        <td>{product.category}</td>
                        <td>{product.stock}</td>
                        <td>
                          <div className="btn-group">
                            <button className="btn btn-sm btn-outline-primary">
                              <FaEdit />
                            </button>
                            <button className="btn btn-sm btn-outline-danger">
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Orders Management</h1>
              <p className="page-subtitle">Track and manage all orders</p>
            </div>

            <div className="content-card">
              <div className="card-header">
                <h5 className="card-title">All Orders</h5>
              </div>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id}>
                        <td>{order._id.slice(-8)}</td>
                        <td>{order.userId?.name || 'N/A'}</td>
                        <td>${order.total || 0}</td>
                        <td>
                          <span className="badge bg-warning">Processing</span>
                        </td>
                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                        <td>
                          <button className="btn btn-sm btn-outline-primary">
                            <FaEye />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Admin;
