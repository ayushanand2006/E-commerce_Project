import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaShoppingCart, FaStar, FaEye, FaHeart } from 'react-icons/fa';

const Products = ({ setCartCount }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/getAllProducts');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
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
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        showToast('Please login to add items to cart', 'error');
        return;
      }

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
        showToast('Product added to cart!', 'success');
        // Update cart count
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
      } else {
        showToast('Failed to add product to cart', 'error');
      }
    } catch (error) {
      showToast('Error adding product to cart', 'error');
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

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.title.localeCompare(b.title);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  const categories = ['all', ...new Set(products.map(product => product.category))];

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
    <div className="products-page">
      <style>{`
        .products-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: 40px 0;
        }

        .page-header {
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: white;
          padding: 40px 0;
          margin-bottom: 40px;
          border-radius: 0 0 30px 30px;
        }

        .page-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .page-subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
        }

        .filters-section {
          background: white;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          margin-bottom: 30px;
        }

        .search-input {
          border: 2px solid #e9ecef;
          border-radius: 15px;
          padding: 12px 20px;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          border-color: #28a745;
          box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
        }

        .filter-select {
          border: 2px solid #e9ecef;
          border-radius: 15px;
          padding: 12px 20px;
          transition: all 0.3s ease;
        }

        .filter-select:focus {
          border-color: #28a745;
          box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
        }

        .results-info {
          background: white;
          border-radius: 15px;
          padding: 15px 25px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.08);
          margin-bottom: 30px;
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

        .product-category {
          background: linear-gradient(135deg, #28a745, #20c997);
          color: white;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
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

        .view-details-btn {
          width: 100%;
          background: transparent;
          border: 2px solid #28a745;
          color: #28a745;
          padding: 12px;
          border-radius: 10px;
          font-weight: 600;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          text-align: center;
          margin-bottom: 10px;
        }

        .view-details-btn:hover {
          background: #28a745;
          color: white;
          transform: translateY(-2px);
        }

        .no-products {
          background: white;
          border-radius: 20px;
          padding: 60px 40px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .no-products-icon {
          font-size: 4rem;
          color: #6c757d;
          margin-bottom: 20px;
        }

        .clear-filters-btn {
          background: linear-gradient(135deg, #28a745, #20c997);
          border: none;
          color: white;
          padding: 12px 25px;
          border-radius: 25px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .clear-filters-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(40, 167, 69, 0.3);
          color: white;
        }

        .loading-container, .error-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 50vh;
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: 2rem;
          }
          
          .filters-section {
            padding: 20px;
          }
          
          .product-title {
            font-size: 1rem;
          }
        }
      `}</style>

      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">All Products</h1>
          <p className="page-subtitle">Discover our amazing collection of products</p>
        </div>
      </div>

      <div className="container">
        {/* Search and Filters */}
        <div className="filters-section">
          <div className="row g-3">
            {/* Search */}
            <div className="col-lg-6 col-md-12">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <FaSearch />
                </span>
                <input
                  type="text"
                  className="form-control search-input border-start-0"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="col-lg-3 col-md-6">
              <select
                className="form-select filter-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="col-lg-3 col-md-6">
              <select
                className="form-select filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Sort by Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p className="mb-0">
            Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> products
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <FaSearch className="no-products-icon" />
            <h3 className="fw-bold mb-3">No products found</h3>
            <p className="text-muted mb-4">
              Try adjusting your search or filter criteria
            </p>
            <button 
              className="clear-filters-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSortBy('name');
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {filteredProducts.map((product) => (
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
                    <div className="mb-3">
                      <span className="product-category">{product.category}</span>
                    </div>
                    <Link 
                      to={`/product/${product._id}`}
                      className="view-details-btn"
                    >
                      <FaEye className="me-2" />
                      View Details
                    </Link>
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
        )}
      </div>
    </div>
  );
};

export default Products;
