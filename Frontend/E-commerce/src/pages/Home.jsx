import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaEye, FaHeart, FaArrowRight, FaTruck, FaShieldAlt, FaHeadset, FaGift } from 'react-icons/fa';

const Home = ({ setCartCount }) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/getAllProducts');
      
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
        // Get first 8 products as featured
        setFeaturedProducts(data.slice(0, 8));
      } else {
        setError('Failed to fetch products');
      }
    } catch (error) {
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      if (window.confirm('Please login to add items to cart. Would you like to go to login page?')) {
        navigate('/login');
      }
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/addToCart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId: productId,
          quantity: 1
        })
      });

      if (response.ok) {
        const cartResponse = await fetch('http://localhost:3000/api/getCart', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (cartResponse.ok) {
          const cartData = await cartResponse.json();
          const totalItems = cartData.items ? cartData.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
          setCartCount(totalItems);
        }
        
        showToast('Product added to cart successfully!', 'success');
      } else {
        showToast('Failed to add product to cart', 'error');
      }
    } catch (error) {
      showToast('Error adding product to cart', 'error');
    }
  };

  const showProductDetails = (product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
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

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading amazing products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
        <button className="btn btn-primary" onClick={fetchProducts}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="home-page">
      <style>{`
        .home-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .hero-section {
          background: linear-gradient(135deg, #28a745 0%, #20c997 50%, #17a2b8 100%);
          color: white;
          padding: 80px 0;
          position: relative;
          overflow: hidden;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" fill="white" fill-opacity="0.1"><polygon points="0,100 1000,0 1000,100"/></svg>');
          background-size: cover;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .hero-subtitle {
          font-size: 1.25rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .hero-btn {
          background: white;
          color: #28a745;
          border: none;
          padding: 15px 30px;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 50px;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }

        .hero-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          color: #28a745;
        }

        .features-section {
          padding: 60px 0;
          background: white;
        }

        .feature-card {
          text-align: center;
          padding: 30px 20px;
          border-radius: 15px;
          background: white;
          box-shadow: 0 5px 15px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
          height: 100%;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }

        .feature-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #28a745, #20c997);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
          font-size: 2rem;
        }

        .products-section {
          padding: 60px 0;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 3rem;
          color: #2c3e50;
        }

        .product-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
          height: 100%;
          border: none;
        }

        .product-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }

        .product-image-container {
          position: relative;
          overflow: hidden;
          background: #f8f9fa;
          height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.05);
        }

        .product-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(40, 167, 69, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .product-card:hover .product-overlay {
          opacity: 1;
        }

        .overlay-buttons {
          display: flex;
          gap: 10px;
        }

        .overlay-btn {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          border: none;
          background: white;
          color: #28a745;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .overlay-btn:hover {
          background: #28a745;
          color: white;
          transform: scale(1.1);
        }

        .product-info {
          padding: 20px;
        }

        .product-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 10px;
          color: #2c3e50;
          line-height: 1.4;
        }

        .product-description {
          color: #6c757d;
          font-size: 0.9rem;
          margin-bottom: 15px;
          line-height: 1.5;
        }

        .product-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .product-price {
          font-size: 1.3rem;
          font-weight: 700;
          color: #28a745;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #ffc107;
          font-weight: 600;
        }

        .add-to-cart-btn {
          width: 100%;
          background: linear-gradient(135deg, #28a745, #20c997);
          border: none;
          color: white;
          padding: 12px;
          border-radius: 10px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .add-to-cart-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(40, 167, 69, 0.3);
        }

        .view-all-btn {
          background: linear-gradient(135deg, #28a745, #20c997);
          border: none;
          color: white;
          padding: 15px 30px;
          border-radius: 50px;
          font-weight: 600;
          text-decoration: none;
          display: inline-block;
          transition: all 0.3s ease;
        }

        .view-all-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(40, 167, 69, 0.3);
          color: white;
        }

        .loading-container, .error-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 50vh;
        }

        .modal-content {
          border-radius: 20px;
          border: none;
        }

        .modal-header {
          background: linear-gradient(135deg, #28a745, #20c997);
          border-radius: 20px 20px 0 0;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .section-title {
            font-size: 2rem;
          }
          
          .hero-section {
            padding: 60px 0;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center hero-content">
            <div className="col-lg-6">
              <h1 className="hero-title">Discover Amazing Products</h1>
              <p className="hero-subtitle">
                Shop the latest trends with unbeatable prices. Quality products delivered right to your doorstep.
              </p>
              <Link to="/products" className="hero-btn">
                Start Shopping <FaArrowRight className="ms-2" />
              </Link>
            </div>
            <div className="col-lg-6 text-center">
              <div className="hero-image">
                <svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="50" y="100" width="300" height="200" rx="20" fill="rgba(255,255,255,0.1)"/>
                  <circle cx="200" cy="150" r="60" fill="rgba(255,255,255,0.2)"/>
                  <path d="M180 140 L200 160 L220 140" stroke="white" strokeWidth="3" fill="none"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaTruck />
                </div>
                <h5 className="fw-bold mb-2">Free Shipping</h5>
                <p className="text-muted mb-0">Free delivery on orders over $50</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaShieldAlt />
                </div>
                <h5 className="fw-bold mb-2">Secure Payment</h5>
                <p className="text-muted mb-0">100% secure payment processing</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaHeadset />
                </div>
                <h5 className="fw-bold mb-2">24/7 Support</h5>
                <p className="text-muted mb-0">Round the clock customer support</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaGift />
                </div>
                <h5 className="fw-bold mb-2">Easy Returns</h5>
                <p className="text-muted mb-0">30-day money back guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="products-section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          
          <div className="row g-4">
            {featuredProducts.map((product) => (
              <div key={product._id} className="col-lg-3 col-md-4 col-sm-6">
                <div className="product-card">
                  <div className="product-image-container">
                    <img 
                      src={`http://localhost:3000/${product.image}`} 
                      alt={product.title}
                      className="product-image"
                    />
                    <div className="product-overlay">
                      <div className="overlay-buttons">
                        <button 
                          className="overlay-btn"
                          onClick={() => addToCart(product._id)}
                          title="Add to Cart"
                        >
                          <FaShoppingCart />
                        </button>
                        <Link 
                          to={`/product/${product._id}`}
                          className="overlay-btn"
                          title="View Details"
                        >
                          <FaEye />
                        </Link>
                        <button 
                          className="overlay-btn"
                          title="Add to Wishlist"
                        >
                          <FaHeart />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="product-info">
                    <h5 className="product-title">{product.title}</h5>
                    <p className="product-description">
                      {product.description.length > 80 
                        ? `${product.description.substring(0, 80)}...` 
                        : product.description
                      }
                    </p>
                    <div className="product-meta">
                      <span className="product-price">${product.price}</span>
                      <span className="product-rating">
                        <FaStar /> {product.rating || 4.5}
                      </span>
                    </div>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product._id)}
                    >
                      <FaShoppingCart className="me-2" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/products" className="view-all-btn">
              View All Products <FaArrowRight className="ms-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Product Details Modal */}
      {showProductModal && selectedProduct && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-white">Product Details</h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white"
                  onClick={() => setShowProductModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6 text-center">
                    <img 
                      src={`http://localhost:3000/${selectedProduct.image}`}
                      alt={selectedProduct.title}
                      className="img-fluid rounded"
                      style={{ maxHeight: '400px', objectFit: 'contain' }}
                    />
                  </div>
                  <div className="col-md-6">
                    <h4 className="fw-bold mb-3">{selectedProduct.title}</h4>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="h4 text-success mb-0">${selectedProduct.price}</span>
                      <span className="text-warning">
                        <FaStar /> {selectedProduct.rating || 4.5}
                      </span>
                    </div>
                    <p className="text-muted mb-4">{selectedProduct.description}</p>
                    <button 
                      className="btn btn-success btn-lg w-100 mb-2"
                      onClick={() => {
                        addToCart(selectedProduct._id);
                        setShowProductModal(false);
                      }}
                    >
                      <FaShoppingCart /> Add to Cart
                    </button>
                    <button 
                      className="btn btn-outline-secondary w-100"
                      onClick={() => setShowProductModal(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
