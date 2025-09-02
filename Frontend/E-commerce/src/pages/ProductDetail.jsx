import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart, FaArrowLeft, FaMinus, FaPlus } from 'react-icons/fa';

const ProductDetail = ({ setCartCount }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isInCart, setIsInCart] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/getSingleProduct/${id}`);

      if (response.ok) {
        const data = await response.json();
        setProduct(data);
        
        // Check if product is already in cart
        const token = localStorage.getItem('token');
        if (token) {
          checkCartStatus(data._id);
        }
      } else {
        setError('Product not found');
      }
    } catch (error) {
      setError('Error loading product');
    } finally {
      setLoading(false);
    }
  };

  const checkCartStatus = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3000/api/getCart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const cartData = await response.json();
        const cartItem = cartData.items?.find(item => item.productId._id === productId);
        if (cartItem) {
          setIsInCart(true);
          setQuantity(cartItem.quantity);
        }
      }
    } catch (error) {
      console.error('Error checking cart status:', error);
    }
  };

  const addToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      // Show login prompt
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
          productId: product._id,
          quantity: quantity
        })
      });

      if (response.ok) {
        setIsInCart(true);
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
        
        showToast('Product added to cart successfully!', 'success');
      } else {
        showToast('Failed to add product to cart', 'error');
      }
    } catch (error) {
      showToast('Error adding product to cart', 'error');
    }
  };

  const updateCartQuantity = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/updateCart/${product._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ quantity: quantity })
      });

      if (response.ok) {
        showToast('Cart updated successfully!', 'success');
      } else {
        showToast('Failed to update cart', 'error');
      }
    } catch (error) {
      showToast('Error updating cart', 'error');
    }
  };

  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : 'danger'} border-0 position-fixed top-0 end-0 m-3`;
    toast.style.zIndex = '9999';
    toast.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">
          ${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `;
    
    document.body.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', () => {
      document.body.removeChild(toast);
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
            <p className="mt-3">Loading product details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="alert alert-danger" role="alert">
              {error || 'Product not found'}
            </div>
            <Link to="/" className="btn btn-primary">Back to Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none">Home</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">{product.title}</li>
        </ol>
      </nav>

      {/* Back Button */}
      <div className="mb-4">
        <Link to="/" className="btn btn-outline-secondary">
          <FaArrowLeft className="me-2" />
          Back to Products
        </Link>
      </div>

      <div className="row">
        {/* Product Image */}
        <div className="col-lg-6 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <img 
                src={`http://localhost:3000/${product.image}`}
                alt={product.title}
                className="img-fluid rounded"
                style={{ width: '100%', height: '400px', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h1 className="fw-bold mb-3">{product.title}</h1>
              
              {/* Rating */}
              <div className="d-flex align-items-center mb-3">
                <div className="d-flex align-items-center me-3">
                  <FaStar className="text-warning me-1" />
                  <FaStar className="text-warning me-1" />
                  <FaStar className="text-warning me-1" />
                  <FaStar className="text-warning me-1" />
                  <FaStar className="text-warning me-1" />
                  <span className="ms-2 text-muted">(4.5)</span>
                </div>
                <span className="badge bg-success">In Stock</span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <h2 className="text-success fw-bold mb-0">${product.price}</h2>
                <small className="text-muted">Free shipping on orders over $50</small>
              </div>

              {/* Description */}
              <div className="mb-4">
                <h6 className="fw-bold mb-2">Description</h6>
                <p className="text-muted">{product.description}</p>
              </div>

              {/* Quantity Selector */}
              <div className="mb-4">
                <h6 className="fw-bold mb-2">Quantity</h6>
                <div className="d-flex align-items-center gap-3">
                  <div className="input-group" style={{ width: '150px' }}>
                    <button 
                      className="btn btn-outline-secondary"
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <FaMinus />
                    </button>
                    <input
                      type="number"
                      className="form-control text-center"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      min="1"
                    />
                    <button 
                      className="btn btn-outline-secondary"
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <FaPlus />
                    </button>
                  </div>
                  <span className="text-muted">Available: 50+</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-grid gap-3 mb-4">
                {isInCart ? (
                  <button 
                    className="btn btn-success btn-lg"
                    onClick={updateCartQuantity}
                  >
                    <FaShoppingCart className="me-2" />
                    Update Cart ({quantity})
                  </button>
                ) : (
                  <button 
                    className="btn btn-success btn-lg"
                    onClick={addToCart}
                  >
                    <FaShoppingCart className="me-2" />
                    Add to Cart
                  </button>
                )}
                <button className="btn btn-outline-danger btn-lg">
                  <FaHeart className="me-2" />
                  Add to Wishlist
                </button>
              </div>

              {/* Product Features */}
              <div className="border-top pt-4">
                <h6 className="fw-bold mb-3">Product Features</h6>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="fas fa-check text-success me-2"></i>
                    High-quality materials
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check text-success me-2"></i>
                    1-year warranty
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check text-success me-2"></i>
                    Fast shipping
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check text-success me-2"></i>
                    30-day return policy
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      <div className="row mt-5">
        <div className="col-12">
          <h3 className="fw-bold mb-4">You might also like</h3>
          <div className="row g-4">
            {/* This would be populated with related products */}
            <div className="col-md-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <p className="text-muted">Related products will appear here</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
