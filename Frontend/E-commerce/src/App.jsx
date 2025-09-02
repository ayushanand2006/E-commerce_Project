import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Products from './pages/Products';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import ProductDetail from './pages/ProductDetail';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // Verify token and get user data
        const response = await fetch('http://localhost:3000/api/getAll', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const userData = await response.json();
          // Find the current user by decoding the token
          try {
            const tokenParts = token.split('.');
            if (tokenParts.length === 3) {
              const payload = JSON.parse(atob(tokenParts[1]));
              const currentUser = userData.find(user => user._id === payload.id);
              
              if (currentUser) {
                setIsAuthenticated(true);
                setUser(currentUser);
              } else {
                // User not found
                localStorage.removeItem('token');
                setIsAuthenticated(false);
                setUser(null);
              }
            } else {
              // Invalid token format
              localStorage.removeItem('token');
              setIsAuthenticated(false);
              setUser(null);
            }
          } catch (decodeError) {
            console.error('Token decode error:', decodeError);
            localStorage.removeItem('token');
            setIsAuthenticated(false);
            setUser(null);
          }
        } else {
          // Token expired or invalid
          localStorage.removeItem('token');
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        setUser(null);
      }
    }
    setLoading(false);
  };

  const handleLogin = (userData, token) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('token');
    setCartCount(0);
  };

  // Protected Route Component
  const ProtectedRoute = ({ children, requireAuth = false, requireAdmin = false }) => {
    if (loading) {
      return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      );
    }

    if (requireAuth && !isAuthenticated) {
      return <Navigate to="/login" replace />;
    }

    if (requireAdmin && (!isAuthenticated || user?.role !== 'admin')) {
      return <Navigate to="/" replace />;
    }

    return children;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Navbar 
          isAuthenticated={isAuthenticated}
          user={user}
          onLogout={handleLogout}
          cartCount={cartCount}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home setCartCount={setCartCount} />} />
            <Route path="/login" element={
              <ProtectedRoute requireAuth={false}>
                <Login onLogin={handleLogin} />
              </ProtectedRoute>
            } />
            <Route path="/register" element={
              <ProtectedRoute requireAuth={false}>
                <Register onLogin={handleLogin} />
              </ProtectedRoute>
            } />
            <Route path="/cart" element={
              <ProtectedRoute requireAuth={true}>
                <Cart setCartCount={setCartCount} />
              </ProtectedRoute>
            } />
            <Route path="/products" element={<Products setCartCount={setCartCount} />} />
            <Route path="/profile" element={
              <ProtectedRoute requireAuth={true}>
                <Profile user={user} />
              </ProtectedRoute>
            } />

            <Route path="/admin" element={
              <ProtectedRoute requireAuth={true} requireAdmin={true}>
                <Admin />
              </ProtectedRoute>
            } />
            <Route path="/product/:id" element={<ProductDetail setCartCount={setCartCount} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
