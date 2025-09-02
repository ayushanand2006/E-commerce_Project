import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarker, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="modern-footer">
      <style>{`
        .modern-footer {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          color: white;
          position: relative;
          margin-top: 5rem;
          overflow: hidden;
        }

        .footer-wave {
          position: absolute;
          top: -50px;
          left: 0;
          width: 100%;
          height: 50px;
          overflow: hidden;
        }

        .footer-wave svg {
          width: 100%;
          height: 100%;
          fill: #1a1a1a;
        }

        .footer-content {
          padding: 4rem 0 2rem 0;
          position: relative;
          z-index: 1;
        }

        .footer-section {
          margin-bottom: 2rem;
          transition: transform 0.3s ease;
        }

        .footer-section:hover {
          transform: translateY(-5px);
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 1.5rem;
        }

        .brand-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #28a745, #20c997);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 24px;
          box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
        }

        .brand-text {
          font-size: 1.8rem;
          font-weight: 700;
          background: linear-gradient(135deg, #28a745, #20c997);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-description {
          line-height: 1.8;
          color: #b0b0b0;
          margin-bottom: 2rem;
          font-size: 0.95rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          width: 45px;
          height: 45px;
          background: linear-gradient(135deg, #28a745, #20c997);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
          position: relative;
          overflow: hidden;
        }

        .social-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s ease;
        }

        .social-link:hover::before {
          left: 100%;
        }

        .social-link:hover {
          transform: translateY(-3px) scale(1.1);
          box-shadow: 0 8px 25px rgba(40, 167, 69, 0.4);
        }

        .footer-heading {
          color: #ffffff;
          font-weight: 600;
          margin-bottom: 1.5rem;
          position: relative;
          padding-bottom: 0.8rem;
          font-size: 1.2rem;
        }

        .footer-heading::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          background: linear-gradient(135deg, #28a745, #20c997);
          border-radius: 2px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 1rem;
        }

        .footer-links a {
          color: #b0b0b0;
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-block;
          position: relative;
          padding-left: 20px;
          font-size: 0.95rem;
        }

        .footer-links a::before {
          content: '→';
          position: absolute;
          left: 0;
          opacity: 0;
          transition: all 0.3s ease;
          color: #28a745;
          font-weight: bold;
        }

        .footer-links a:hover {
          color: #28a745;
          transform: translateX(10px);
        }

        .footer-links a:hover::before {
          opacity: 1;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding: 0.8rem 0;
        }

        .contact-icon {
          width: 45px;
          height: 45px;
          background: linear-gradient(135deg, #28a745, #20c997);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
          box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
        }

        .contact-text {
          color: #b0b0b0;
          line-height: 1.4;
          font-size: 0.95rem;
        }

        .newsletter-section {
          background: rgba(255, 255, 255, 0.05);
          padding: 2rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          margin-top: 1rem;
        }

        .newsletter-input {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          border-radius: 12px;
          padding: 0.8rem 1rem;
          transition: all 0.3s ease;
        }

        .newsletter-input::placeholder {
          color: #b0b0b0;
        }

        .newsletter-input:focus {
          background: rgba(255, 255, 255, 0.15);
          border-color: #28a745;
          box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
          color: white;
          outline: none;
        }

        .newsletter-btn {
          background: linear-gradient(135deg, #28a745, #20c997);
          border: none;
          border-radius: 12px;
          padding: 0.8rem 1.5rem;
          color: white;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
        }

        .newsletter-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(40, 167, 69, 0.4);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 2rem;
          margin-top: 3rem;
        }

        .footer-bottom-text {
          color: #b0b0b0;
          font-size: 0.9rem;
        }

        .footer-bottom-links {
          display: flex;
          gap: 2rem;
          justify-content: flex-end;
        }

        .footer-bottom-links a {
          color: #b0b0b0;
          text-decoration: none;
          transition: color 0.3s ease;
          font-size: 0.9rem;
        }

        .footer-bottom-links a:hover {
          color: #28a745;
        }

        .scroll-to-top {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #28a745, #20c997);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
          z-index: 1000;
          opacity: 0;
          visibility: hidden;
          transform: translateY(20px);
        }

        .scroll-to-top.visible {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .scroll-to-top:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(40, 167, 69, 0.4);
          color: white;
        }

        @media (max-width: 768px) {
          .footer-section {
            text-align: center;
            margin-bottom: 3rem;
          }
          
          .footer-heading::after {
            left: 50%;
            transform: translateX(-50%);
          }

          .social-links {
            justify-content: center;
          }

          .contact-item {
            justify-content: center;
            text-align: center;
            flex-direction: column;
            gap: 0.8rem;
          }

          .footer-bottom {
            text-align: center;
          }
          
          .footer-bottom-links {
            justify-content: center;
            margin-top: 1rem;
            flex-wrap: wrap;
            gap: 1rem;
          }

          .newsletter-section {
            margin-top: 2rem;
          }

          .scroll-to-top {
            bottom: 20px;
            right: 20px;
            width: 45px;
            height: 45px;
          }
        }
      `}</style>

      <div className="footer-wave">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path fill="#ffffff" fillOpacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      <div className="footer-content">
        <div className="container">
          <div className="row g-4">
            {/* Company Info */}
            <div className="col-lg-4 col-md-6 footer-section">
              <div className="footer-brand">
                <div className="brand-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                  </svg>
                </div>
                <span className="brand-text">QuickMart</span>
              </div>
              <p className="footer-description">
                Your one-stop destination for quality products at affordable prices. 
                We're committed to providing excellent service and a seamless shopping experience.
              </p>
              <div className="social-links">
                <a href="#" className="social-link" title="Facebook">
                  <FaFacebook size={18} />
                </a>
                <a href="#" className="social-link" title="Twitter">
                  <FaTwitter size={18} />
                </a>
                <a href="#" className="social-link" title="Instagram">
                  <FaInstagram size={18} />
                </a>
                <a href="#" className="social-link" title="LinkedIn">
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 footer-section">
              <h5 className="footer-heading">Quick Links</h5>
              <ul className="footer-links">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/products">Products</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
                <li>
                  <Link to="/help">Help Center</Link>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div className="col-lg-2 col-md-6 footer-section">
              <h5 className="footer-heading">Customer Service</h5>
              <ul className="footer-links">
                <li>
                  <Link to="/shipping">Shipping Info</Link>
                </li>
                <li>
                  <Link to="/returns">Returns</Link>
                </li>
                <li>
                  <Link to="/faq">FAQ</Link>
                </li>
                <li>
                  <Link to="/track-order">Track Order</Link>
                </li>
                <li>
                  <Link to="/size-guide">Size Guide</Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-lg-4 col-md-6 footer-section">
              <h5 className="footer-heading">Contact Us</h5>
              <div className="d-flex flex-column gap-3">
                <div className="contact-item">
                  <div className="contact-icon">
                    <FaMapMarker />
                  </div>
                  <div className="contact-text">123 Shopping St, E-commerce City, EC 12345</div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <FaPhone />
                  </div>
                  <div className="contact-text">+1 (555) 123-4567</div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <FaEnvelope />
                  </div>
                  <div className="contact-text">support@quickmart.com</div>
                </div>
              </div>
              
              {/* Newsletter Signup */}
              <div className="newsletter-section">
                <h6 className="footer-heading mb-3">Newsletter</h6>
                <p className="footer-description mb-3">Subscribe for updates and exclusive offers</p>
                <div className="input-group">
                  <input type="email" className="form-control newsletter-input" placeholder="Your email" />
                  <button className="btn newsletter-btn" type="button">Subscribe</button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <div className="row align-items-center">
              <div className="col-md-6">
                <p className="footer-bottom-text mb-0">
                  © 2024 QuickMart. All rights reserved.
                </p>
              </div>
              <div className="col-md-6 text-md-end">
                <div className="footer-bottom-links">
                  <Link to="/privacy">Privacy Policy</Link>
                  <Link to="/terms">Terms of Service</Link>
                  <Link to="/cookies">Cookie Policy</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <a href="#" className="scroll-to-top" onClick={scrollToTop} title="Scroll to top">
        <FaArrowUp />
      </a>
    </footer>
  );
};

export default Footer;
