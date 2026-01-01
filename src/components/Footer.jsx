import React from 'react';
import { 
  Facebook, Instagram, Twitter, 
  MapPin, Phone, Mail, Clock 
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="logo">
              <span className="logo-icon">🦷</span>
              <div>
                <h2>BrightSmile</h2>
                <p>Dental Clinic</p>
              </div>
            </div>
            <p className="footer-description">
              Providing exceptional dental care with compassion and cutting-edge technology since 2008.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#dentists">Our Dentists</a></li>
              <li><a href="#booking">Book Appointment</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Our Services</h3>
            <ul className="footer-links">
              <li>Teeth Cleaning</li>
              <li>Teeth Whitening</li>
              <li>Dental Implants</li>
              <li>Braces & Orthodontics</li>
              <li>Root Canal Treatment</li>
              <li>Cosmetic Dentistry</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={18} />
                <span>123 Dental Street, NY 10001</span>
              </div>
              <div className="contact-item">
                <Phone size={18} />
                <span>(555) 123-4567</span>
              </div>
              <div className="contact-item">
                <Mail size={18} />
                <span>info@brightsmiledental.com</span>
              </div>
              <div className="contact-item">
                <Clock size={18} />
                <span>Mon-Fri: 8AM-7PM</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} BrightSmile Dental Clinic. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--primary-dark);
          color: white;
          padding: 60px 0 30px;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 2fr;
          gap: 40px;
          margin-bottom: 50px;
        }
        
        .footer-section h3 {
          font-size: 1.2rem;
          margin-bottom: 25px;
          color: white;
        }
        
        .footer-description {
          color: rgba(255, 255, 255, 0.8);
          margin: 20px 0;
          line-height: 1.6;
        }
        
        .social-links {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }
        
        .social-link {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transition: all 0.3s ease;
        }
        
        .social-link:hover {
          background: var(--primary-light);
          transform: translateY(-3px);
        }
        
        .footer-links {
          list-style: none;
        }
        
        .footer-links li {
          margin-bottom: 12px;
        }
        
        .footer-links a, .footer-links li {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-links a:hover {
          color: white;
          padding-left: 5px;
        }
        
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          color: rgba(255, 255, 255, 0.8);
        }
        
        .footer-bottom {
          padding-top: 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }
        
        .footer-bottom p {
          color: rgba(255, 255, 255, 0.6);
        }
        
        .footer-legal {
          display: flex;
          gap: 30px;
        }
        
        .footer-legal a {
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-legal a:hover {
          color: white;
        }
        
        @media (max-width: 992px) {
          .footer-content {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
          
          .footer-legal {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;