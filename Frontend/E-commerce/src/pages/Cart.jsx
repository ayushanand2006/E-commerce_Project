import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaArrowLeft, FaShoppingBag, FaTruck, FaBox, FaClipboardList } from 'react-icons/fa';

const Cart = ({ setCartCount }) => {
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrderAnimation, setShowOrderAnimation] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [checkoutForm, setCheckoutForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card'
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login to view your cart');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:3000/api/getCart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCartData(data);
        // Update cart count based on total items
        const totalItems = data.items ? data.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
        setCartCount(totalItems);
      } else {
        setError('Failed to fetch cart items');
      }
    } catch (error) {
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/updateCart/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ quantity: newQuantity })
      });

      if (response.ok) {
        fetchCart(); // Refresh cart
        showToast('Cart updated successfully!', 'success');
      } else {
        showToast('Failed to update cart', 'error');
      }
    } catch (error) {
      showToast('Error updating cart', 'error');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/deletedProduct/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchCart(); // Refresh cart
        showToast('Item removed from cart', 'success');
      } else {
        showToast('Failed to remove item', 'error');
      }
    } catch (error) {
      showToast('Error removing item', 'error');
    }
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

  const calculateSubtotal = () => {
    if (!cartData || !cartData.items) return 0;
    return cartData.items.reduce((sum, item) => {
      return sum + (item.productId.price * item.quantity);
    }, 0);
  };

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    return subtotal >= 50 ? 0 : 5.99;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping();
  };

  const [currentStep, setCurrentStep] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setShowOrderAnimation(true);
    setCurrentStep(0);
    setProgressPercent(0);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setShowOrderAnimation(false);
        alert('Please login to complete your order');
        return;
      }

      // Create order in backend
      const orderResponse = await fetch('http://localhost:3000/api/createOrder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          shippingAddress: {
            street: checkoutForm.address || '123 Main St',
            city: checkoutForm.city || 'City',
            state: checkoutForm.state || 'State',
            zipCode: checkoutForm.zipCode || '12345',
            country: 'USA'
          },
          paymentMethod: 'credit_card'
        })
      });

      if (!orderResponse.ok) {
        throw new Error('Failed to create order');
      }

      const orderData = await orderResponse.json();
      const newOrderId = orderData.order.orderNumber;
      setOrderId(newOrderId);
      
      // Simulate order processing with step-by-step progress
      const steps = [
        { name: 'Packaging', duration: 1000, color: '#e74c3c' },
        { name: 'Shipping', duration: 1500, color: '#f39c12' },
        { name: 'Tracking', duration: 1000, color: '#3498db' },
        { name: 'Complete', duration: 500, color: '#2ecc71' }
      ];

      const totalDuration = steps.reduce((sum, step) => sum + step.duration, 0);
      let elapsedTime = 0;

      const progressInterval = setInterval(() => {
        elapsedTime += 100;
        const progress = Math.min((elapsedTime / totalDuration) * 100, 100);
        setProgressPercent(progress);

        // Update current step
        let stepProgress = 0;
        for (let i = 0; i < steps.length; i++) {
          stepProgress += steps[i].duration;
          if (elapsedTime <= stepProgress) {
            setCurrentStep(i);
            break;
          }
        }

        if (progress >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setShowOrderAnimation(false);
            setShowOrderSuccess(true);
            // Clear cart and redirect to home after showing success message
            setTimeout(() => {
              setShowOrderSuccess(false);
              navigate('/');
            }, 5000);
          }, 500);
        }
      }, 100);

      // Clear cart after successful order
      setTimeout(() => {
        setCartCount(0);
      }, totalDuration + 500);

    } catch (error) {
      console.error('Error creating order:', error);
      setShowOrderAnimation(false);
      alert('Error creating order. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading cart...</p>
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
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cartData || !cartData.items || cartData.items.length === 0) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="card border-0 shadow-sm">
              <div className="card-body py-5">
                <FaShoppingBag className="text-muted mb-3" style={{ fontSize: '4rem' }} />
                <h3 className="fw-bold mb-3">Your cart is empty</h3>
                <p className="text-muted mb-4">Add some products to your cart to get started!</p>
                <Link to="/" className="btn btn-primary btn-lg">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showOrderAnimation) {
    return (
      <div className="order-processing-page">
        <style>{`
          .order-processing-page {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            overflow: hidden;
          }

          .processing-container {
            text-align: center;
            color: white;
            max-width: 500px;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 25px;
            backdrop-filter: blur(15px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
            position: relative;
            z-index: 2;
            margin: 1rem;
          }

          .processing-animation {
            position: relative;
            width: 200px;
            height: 200px;
            margin: 0 auto 2rem;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .spinner-ring {
            position: absolute;
            width: 100%;
            height: 100%;
            border: 4px solid rgba(255, 255, 255, 0.1);
            border-top: 4px solid #fff;
            border-radius: 50%;
            animation: spin 2s linear infinite;
          }

          .spinner-ring:nth-child(2) {
            width: 80%;
            height: 80%;
            animation-delay: -0.5s;
            border-top-color: #e74c3c;
          }

          .spinner-ring:nth-child(3) {
            width: 60%;
            height: 60%;
            animation-delay: -1s;
            border-top-color: #f39c12;
          }

          .spinner-ring:nth-child(4) {
            width: 40%;
            height: 40%;
            animation-delay: -1.5s;
            border-top-color: #3498db;
          }

          .center-icon {
            position: absolute;
            width: 60px;
            height: 60px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            animation: pulse 2s ease-in-out infinite;
          }

          .progress-bar {
            width: 100%;
            height: 12px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 6px;
            overflow: hidden;
            margin: 2rem 0;
            position: relative;
          }

          .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #e74c3c, #f39c12, #3498db, #2ecc71);
            border-radius: 6px;
            transition: width 0.3s ease;
            box-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
          }

          .progress-text {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: white;
            font-weight: 600;
            font-size: 0.9rem;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
          }

          .processing-title {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
            background: linear-gradient(45deg, #ffffff, #f0f0f0);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .processing-subtitle {
            font-size: 1.1rem;
            opacity: 0.9;
            margin-bottom: 2rem;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
          }

          .processing-steps {
            display: flex;
            justify-content: space-around;
            margin-top: 2rem;
            flex-wrap: wrap;
            gap: 1rem;
          }

          .step {
            text-align: center;
            opacity: 0.5;
            transition: all 0.3s ease;
            flex: 1;
            min-width: 80px;
          }

          .step.active {
            opacity: 1;
            transform: scale(1.1);
          }

          .step.completed {
            opacity: 0.8;
          }

          .step-icon {
            width: 50px;
            height: 50px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 0.5rem;
            font-size: 20px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            transition: all 0.3s ease;
          }

          .step.active .step-icon {
            background: linear-gradient(135deg, #e74c3c, #f39c12);
            border-color: #e74c3c;
            box-shadow: 0 0 20px rgba(231, 76, 60, 0.5);
            animation: pulse 1s ease-in-out infinite;
          }

          .step.completed .step-icon {
            background: linear-gradient(135deg, #2ecc71, #27ae60);
            border-color: #2ecc71;
            box-shadow: 0 0 15px rgba(46, 204, 113, 0.5);
          }

          .floating-particles {
            position: absolute;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }

          .particle {
            position: absolute;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            animation: float 6s ease-in-out infinite;
          }

          .particle:nth-child(1) { width: 20px; height: 20px; left: 10%; animation-delay: 0s; }
          .particle:nth-child(2) { width: 30px; height: 30px; right: 15%; animation-delay: 2s; }
          .particle:nth-child(3) { width: 15px; height: 15px; left: 20%; top: 60%; animation-delay: 4s; }
          .particle:nth-child(4) { width: 25px; height: 25px; right: 30%; top: 30%; animation-delay: 1s; }
          .particle:nth-child(5) { width: 18px; height: 18px; left: 60%; top: 20%; animation-delay: 3s; }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
            50% { transform: translateY(-30px) rotate(180deg); opacity: 1; }
          }

          @media (max-width: 768px) {
            .processing-container {
              padding: 1.5rem;
              margin: 0.5rem;
            }
            
            .processing-title {
              font-size: 1.5rem;
            }
            
            .processing-animation {
              width: 150px;
              height: 150px;
            }

            .center-icon {
              width: 50px;
              height: 50px;
              font-size: 20px;
            }

            .processing-steps {
              flex-direction: column;
              align-items: center;
              gap: 0.5rem;
            }

            .step {
              min-width: auto;
              width: 100%;
              max-width: 200px;
            }
          }

          @media (max-width: 480px) {
            .processing-container {
              padding: 1rem;
            }
            
            .processing-title {
              font-size: 1.3rem;
            }
            
            .processing-animation {
              width: 120px;
              height: 120px;
            }

            .center-icon {
              width: 40px;
              height: 40px;
              font-size: 18px;
            }
          }
        `}</style>

        <div className="floating-particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>

        <div className="processing-container">
          <div className="processing-animation">
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="center-icon">
              <FaBox />
            </div>
          </div>

          <h2 className="processing-title">Processing your order...</h2>
          <p className="processing-subtitle">Please wait while we prepare your items</p>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
            <div className="progress-text">{Math.round(progressPercent)}%</div>
          </div>

          <div className="processing-steps">
            <div className={`step ${currentStep >= 0 ? 'active' : ''} ${currentStep > 0 ? 'completed' : ''}`}>
              <div className="step-icon">
                <FaBox />
              </div>
              <small>Processing</small>
            </div>
            <div className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
              <div className="step-icon">
                <FaBox />
              </div>
              <small>Packaging</small>
            </div>
            <div className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
              <div className="step-icon">
                <FaTruck />
              </div>
              <small>Shipping</small>
            </div>
            <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
              <div className="step-icon">
                <FaCheck />
              </div>
              <small>Complete</small>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showOrderSuccess) {
    return (
      <div className="order-success-page">
        <style>{`
          .order-success-page {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #28a745 0%, #20c997 50%, #17a2b8 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            overflow: hidden;
          }

          .success-container {
            text-align: center;
            color: white;
            max-width: 700px;
            padding: 3rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 25px;
            backdrop-filter: blur(15px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
            position: relative;
            z-index: 2;
            animation: slideInUp 0.8s ease-out;
          }

          .success-icon {
            width: 120px;
            height: 120px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 2rem;
            font-size: 60px;
            color: #ffd700;
            border: 4px solid rgba(255, 255, 255, 0.3);
            animation: iconBounce 1s ease-out 0.5s both;
            box-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
          }

          .success-title {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
            animation: fadeInUp 0.8s ease-out 0.3s both;
            background: linear-gradient(45deg, #ffffff, #f0f0f0);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .success-subtitle {
            font-size: 1.3rem;
            margin-bottom: 2rem;
            opacity: 0.95;
            animation: fadeInUp 0.8s ease-out 0.5s both;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
          }

          .order-id-container {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
            padding: 2rem;
            border-radius: 15px;
            margin: 2rem 0;
            animation: fadeInUp 0.8s ease-out 0.7s both;
            border: 1px solid rgba(255, 255, 255, 0.3);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
          }

          .order-id {
            color: #ffd700;
            font-weight: bold;
            font-family: 'Courier New', monospace;
            font-size: 1.2em;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
            letter-spacing: 2px;
          }

          .success-message {
            font-size: 1.1rem;
            margin-bottom: 2rem;
            opacity: 0.95;
            animation: fadeInUp 0.8s ease-out 0.9s both;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
            line-height: 1.6;
          }

          .success-actions {
            display: flex;
            gap: 1.5rem;
            justify-content: center;
            flex-wrap: wrap;
            animation: fadeInUp 0.8s ease-out 1.1s both;
          }

          .success-btn {
            padding: 1rem 2rem;
            font-size: 1.1rem;
            font-weight: 600;
            border-radius: 12px;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          }

          .success-btn.primary {
            background: white;
            color: #28a745;
            border: none;
          }

          .success-btn.secondary {
            background: transparent;
            color: white;
            border: 2px solid white;
          }

          .success-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
            text-decoration: none;
          }

          .success-btn.primary:hover {
            color: #28a745;
          }

          .success-btn.secondary:hover {
            background: white;
            color: #28a745;
          }

          .confetti {
            position: absolute;
            width: 12px;
            height: 12px;
            background: #ffd700;
            animation: confettiFall 4s linear infinite;
          }

          .confetti:nth-child(1) { left: 5%; animation-delay: 0s; }
          .confetti:nth-child(2) { left: 15%; animation-delay: 0.5s; }
          .confetti:nth-child(3) { left: 25%; animation-delay: 1s; }
          .confetti:nth-child(4) { left: 35%; animation-delay: 1.5s; }
          .confetti:nth-child(5) { left: 45%; animation-delay: 2s; }
          .confetti:nth-child(6) { left: 55%; animation-delay: 2.5s; }
          .confetti:nth-child(7) { left: 65%; animation-delay: 3s; }
          .confetti:nth-child(8) { left: 75%; animation-delay: 3.5s; }
          .confetti:nth-child(9) { left: 85%; animation-delay: 4s; }
          .confetti:nth-child(10) { left: 95%; animation-delay: 4.5s; }

          @keyframes confettiFall {
            0% {
              transform: translateY(-100vh) rotate(0deg);
              opacity: 1;
            }
            100% {
              transform: translateY(100vh) rotate(720deg);
              opacity: 0;
            }
          }

          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(50px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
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

          @keyframes iconBounce {
            0% {
              transform: scale(0);
            }
            50% {
              transform: scale(1.2);
            }
            100% {
              transform: scale(1);
            }
          }

          @media (max-width: 768px) {
            .success-container {
              padding: 2rem 1rem;
              margin: 1rem;
            }
            
            .success-title {
              font-size: 2.2rem;
            }
            
            .success-actions {
              flex-direction: column;
              align-items: center;
            }
            
            .success-icon {
              width: 100px;
              height: 100px;
              font-size: 50px;
            }
          }
        `}</style>

        {/* Confetti Animation */}
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>

        <div className="success-container">
          <div className="success-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="currentColor" viewBox="0 0 16 16">
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.97a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
            </svg>
          </div>
          
          <h1 className="success-title">Order Placed Successfully!</h1>
          <p className="success-subtitle">Your order has been confirmed and is being processed</p>
          
          <div className="order-id-container">
            <h2>Order ID: <span className="order-id">{orderId}</span></h2>
          </div>
          
          <p className="success-message">
            Thank you for your purchase! You will receive an email confirmation shortly.
            You can track your order status in your profile.
          </p>
          
          <div className="success-actions">
            <Link to="/profile" className="success-btn primary">
              View My Orders
            </Link>
            <Link to="/" className="success-btn secondary">
              Continue Shopping
            </Link>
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
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2 className="fw-bold mb-1">Shopping Cart</h2>
              <p className="text-muted mb-0">
                {cartData.items.length} item{cartData.items.length !== 1 ? 's' : ''} in your cart
              </p>
            </div>
            <Link to="/" className="btn btn-outline-secondary">
              <FaArrowLeft className="me-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Cart Items */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 py-3">
              <h5 className="fw-bold mb-0">Cart Items</h5>
            </div>
            <div className="card-body p-0">
              {cartData.items.map((item) => (
                <div key={item._id} className="border-bottom p-4">
                  <div className="row align-items-center">
                    <div className="col-md-2 col-4">
                      <img 
                        src={`http://localhost:3000${item.productId.image}`} 
                        alt={item.productId.title}
                        className="img-fluid rounded"
                        style={{ height: '80px', objectFit: 'contain' }}
                      />
                    </div>
                    <div className="col-md-4 col-8">
                      <h6 className="fw-bold mb-1">{item.productId.title}</h6>
                      <p className="text-muted mb-0 small">{item.productId.description}</p>
                      <p className="text-success fw-bold mb-0">${item.productId.price}</p>
                    </div>
                    <div className="col-md-3 col-6">
                      <div className="d-flex align-items-center gap-2">
                        <button 
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => updateQuantity(item.productId._id, item.quantity - 1)}
                        >
                          <FaMinus />
                        </button>
                        <span className="fw-bold px-3">{item.quantity}</span>
                        <button 
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => updateQuantity(item.productId._id, item.quantity + 1)}
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                    <div className="col-md-2 col-4 text-end">
                      <p className="fw-bold mb-0">${(item.productId.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="col-md-1 col-2 text-end">
                      <button 
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => removeFromCart(item.productId._id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm sticky-top" style={{ top: '100px' }}>
            <div className="card-header bg-white border-0 py-3">
              <h5 className="fw-bold mb-0">Order Summary</h5>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal ({cartData.items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                <span>${calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>{calculateShipping() === 0 ? 'Free' : `$${calculateShipping().toFixed(2)}`}</span>
              </div>
              {calculateShipping() > 0 && (
                <div className="alert alert-info small mb-3">
                  <FaShoppingBag className="me-2" />
                  Add ${(50 - calculateSubtotal()).toFixed(2)} more for free shipping!
                </div>
              )}
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <span className="fw-bold">Total</span>
                <span className="fw-bold text-success">${calculateTotal().toFixed(2)}</span>
              </div>
              <button 
                className="btn btn-success w-100 mb-2"
                onClick={() => setShowCheckout(true)}
              >
                Proceed to Checkout
              </button>
              <Link to="/" className="btn btn-outline-secondary w-100">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Checkout</h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setShowCheckout(false)}
                />
              </div>
              <form onSubmit={handleCheckout}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className="mb-3">Shipping Information</h6>
                      <div className="mb-3">
                        <label className="form-label">First Name</label>
                        <input
                          type="text"
                          className="form-control"
                          value={checkoutForm.firstName}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, firstName: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Last Name</label>
                        <input
                          type="text"
                          className="form-control"
                          value={checkoutForm.lastName}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, lastName: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control"
                          value={checkoutForm.email}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, email: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Phone</label>
                        <input
                          type="tel"
                          className="form-control"
                          value={checkoutForm.phone}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, phone: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h6 className="mb-3">Address</h6>
                      <div className="mb-3">
                        <label className="form-label">Street Address</label>
                        <input
                          type="text"
                          className="form-control"
                          value={checkoutForm.address}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, address: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          className="form-control"
                          value={checkoutForm.city}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, city: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">ZIP Code</label>
                        <input
                          type="text"
                          className="form-control"
                          value={checkoutForm.zipCode}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, zipCode: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Payment Method</label>
                        <select
                          className="form-control"
                          value={checkoutForm.paymentMethod}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, paymentMethod: e.target.value }))}
                        >
                          <option value="card">Credit/Debit Card</option>
                          <option value="paypal">PayPal</option>
                          <option value="cod">Cash on Delivery</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <hr />
                  
                  <div className="row">
                    <div className="col-12">
                      <h6 className="mb-3">Order Summary</h6>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Subtotal</span>
                        <span>${calculateSubtotal().toFixed(2)}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Shipping</span>
                        <span>{calculateShipping() === 0 ? 'Free' : `$${calculateShipping().toFixed(2)}`}</span>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between">
                        <span className="fw-bold">Total</span>
                        <span className="fw-bold text-success">${calculateTotal().toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setShowCheckout(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success">
                    Place Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <style>{`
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

        .order-animation-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          padding: 2rem;
        }

        .order-animation {
          position: relative;
          width: 100%;
          max-width: 600px;
          height: 300px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          margin-bottom: 2rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .box-container {
          position: absolute;
          left: 50px;
          bottom: 80px;
        }

        .box {
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #ff6b6b, #ee5a24);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 32px;
          box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3);
          animation: boxToTruck 4s ease-in-out infinite;
        }

        .truck-container {
          position: absolute;
          left: 50px;
          bottom: 20px;
        }

        .truck {
          width: 120px;
          height: 60px;
          background: linear-gradient(45deg, #2ecc71, #27ae60);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 28px;
          box-shadow: 0 8px 25px rgba(46, 204, 113, 0.3);
          animation: truckMove 4s ease-in-out infinite;
        }

        .road {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 8px;
          background: linear-gradient(90deg, #34495e, #2c3e50);
          border-radius: 4px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .order-status {
          text-align: center;
          color: white;
          margin-top: 2rem;
        }

        .order-status h3 {
          font-size: 2.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          animation: bounce 2s ease-in-out infinite;
        }

        .order-status p {
          font-size: 1.3rem;
          opacity: 0.9;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
        }

        .floating-bubbles {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .bubble {
          position: absolute;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }

        .bubble:nth-child(1) {
          width: 40px;
          height: 40px;
          left: 10%;
          animation-delay: 0s;
        }

        .bubble:nth-child(2) {
          width: 60px;
          height: 60px;
          right: 15%;
          animation-delay: 2s;
        }

        .bubble:nth-child(3) {
          width: 30px;
          height: 30px;
          left: 20%;
          top: 60%;
          animation-delay: 4s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 1;
          }
        }

        @keyframes boxToTruck {
          0% {
            transform: translateX(0) translateY(0);
            opacity: 1;
          }
          25% {
            transform: translateX(100px) translateY(-20px);
            opacity: 1;
          }
          50% {
            transform: translateX(150px) translateY(-30px);
            opacity: 0.8;
          }
          75% {
            transform: translateX(180px) translateY(-10px);
            opacity: 0.5;
          }
          100% {
            transform: translateX(200px) translateY(0);
            opacity: 0;
          }
        }

        @keyframes truckMove {
          0% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(50px);
          }
          75% {
            transform: translateX(150px);
          }
          100% {
            transform: translateX(300px);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .order-success-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          animation: fadeIn 0.5s ease-out;
          overflow: hidden;
        }

        .order-success-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.1)"/></svg>') repeat;
          background-size: 50px 50px;
          animation: backgroundMove 20s linear infinite;
        }

        @keyframes backgroundMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        .order-success-content {
          text-align: center;
          color: white;
          max-width: 700px;
          padding: 3rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 25px;
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
          animation: fadeIn 0.8s ease-out 0.3s both;
          position: relative;
          z-index: 1;
        }

        .success-icon {
          margin-bottom: 2rem;
          animation: fadeIn 0.8s ease-out 0.5s both;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
        }

        .success-icon svg {
          width: 100px;
          height: 100px;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
        }

        .success-title {
          font-size: 3.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          animation: fadeIn 0.8s ease-out 0.7s both;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          background: linear-gradient(45deg, #ffffff, #f0f0f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .success-subtitle {
          font-size: 1.4rem;
          margin-bottom: 2rem;
          opacity: 0.95;
          animation: fadeIn 0.8s ease-out 0.9s both;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
        }

        .order-id-container {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
          padding: 2rem;
          border-radius: 15px;
          margin: 2rem 0;
          animation: fadeIn 0.8s ease-out 1.1s both;
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
        }

        .order-id {
          color: #ffd700;
          font-weight: bold;
          font-family: 'Courier New', monospace;
          font-size: 1.3em;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
          letter-spacing: 2px;
        }

        .success-message {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          opacity: 0.95;
          animation: fadeIn 0.8s ease-out 1.3s both;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
          line-height: 1.6;
        }

        .success-actions {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeIn 0.8s ease-out 1.5s both;
        }

        .success-actions .btn {
          padding: 1rem 2rem;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 12px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .success-actions .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        .confetti {
          position: absolute;
          width: 10px;
          height: 10px;
          background: #ffd700;
          animation: confettiFall 3s linear infinite;
        }

        .confetti:nth-child(1) { left: 10%; animation-delay: 0s; }
        .confetti:nth-child(2) { left: 20%; animation-delay: 0.5s; }
        .confetti:nth-child(3) { left: 30%; animation-delay: 1s; }
        .confetti:nth-child(4) { left: 40%; animation-delay: 1.5s; }
        .confetti:nth-child(5) { left: 50%; animation-delay: 2s; }
        .confetti:nth-child(6) { left: 60%; animation-delay: 2.5s; }
        .confetti:nth-child(7) { left: 70%; animation-delay: 3s; }
        .confetti:nth-child(8) { left: 80%; animation-delay: 3.5s; }
        .confetti:nth-child(9) { left: 90%; animation-delay: 4s; }

        @keyframes confettiFall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @media (max-width: 768px) {
          .success-title {
            font-size: 2.5rem;
          }
          
          .success-actions {
            flex-direction: column;
            align-items: center;
          }
          
          .order-success-content {
            padding: 2rem 1rem;
            margin: 1rem;
          }

          .success-icon svg {
            width: 80px;
            height: 80px;
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;
