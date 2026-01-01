import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Contact & Location</h2>
        <p className="section-subtitle">
          Get in touch with us or visit our clinic
        </p>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-card card">
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3>Our Location</h3>
                  <p>123 Dental Street, Suite 100</p>
                  <p>Medical Plaza, New York, NY 10001</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h3>Phone Numbers</h3>
                  <p>Main: (555) 123-4567</p>
                  <p>Emergency: (555) 987-6543</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h3>Email Address</h3>
                  <p>info@brightsmiledental.com</p>
                  <p>appointments@brightsmiledental.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <Clock size={24} />
                </div>
                <div>
                  <h3>Working Hours</h3>
                  <div className="hours">
                    <div className="hour-row">
                      <span>Monday - Friday</span>
                      <span>8:00 AM - 7:00 PM</span>
                    </div>
                    <div className="hour-row">
                      <span>Saturday</span>
                      <span>9:00 AM - 4:00 PM</span>
                    </div>
                    <div className="hour-row">
                      <span>Sunday</span>
                      <span>Emergency Only</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="emergency-card card">
              <h3>🆕 Emergency Dental Care</h3>
              <p>We provide emergency dental services 24/7. Call us immediately for:</p>
              <ul>
                <li>Severe toothache</li>
                <li>Knocked-out tooth</li>
                <li>Broken tooth or filling</li>
                <li>Dental abscess</li>
              </ul>
              <button className="btn btn-primary">
                <Phone size={20} />
                Call Emergency: (555) 987-6543
              </button>
            </div>
          </div>
          
          <div className="map-container card">
            <div className="map-placeholder">
              <div className="map-overlay">
                <h3>BrightSmile Dental Clinic</h3>
                <p>📍 123 Dental Street, New York, NY</p>
                <button 
                  className="btn btn-secondary"
                  onClick={() => window.open('https://maps.google.com', '_blank')}
                >
                  Open in Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .contact-card {
          padding: 40px;
        }
        
        .contact-item {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
          padding-bottom: 30px;
          border-bottom: 1px solid var(--border-color);
        }
        
        [data-theme="dark"] .contact-item {
          border-bottom-color: var(--dark-border);
        }
        
        .contact-item:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }
        
        .contact-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--primary-light), var(--accent-color));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }
        
        .contact-item h3 {
          margin-bottom: 10px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .contact-item h3 {
          color: var(--dark-text);
        }
        
        .contact-item p {
          color: var(--light-text-secondary);
          margin-bottom: 5px;
        }
        
        [data-theme="dark"] .contact-item p {
          color: var(--dark-text-secondary);
        }
        
        .hours {
          width: 100%;
        }
        
        .hour-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          color: var(--light-text-secondary);
        }
        
        [data-theme="dark"] .hour-row {
          color: var(--dark-text-secondary);
        }
        
        .emergency-card {
          padding: 30px;
          background: linear-gradient(135deg, #fed7d7, #feebc8);
          border: 2px solid #feb2b2;
        }
        
        [data-theme="dark"] .emergency-card {
          background: linear-gradient(135deg, #742a2a, #744210);
          border-color: #742a2a;
        }
        
        .emergency-card h3 {
          margin-bottom: 20px;
          color: #c53030;
        }
        
        [data-theme="dark"] .emergency-card h3 {
          color: #fc8181;
        }
        
        .emergency-card p {
          margin-bottom: 15px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .emergency-card p {
          color: var(--dark-text);
        }
        
        .emergency-card ul {
          list-style: none;
          margin-bottom: 25px;
        }
        
        .emergency-card li {
          padding: 8px 0;
          padding-left: 28px;
          position: relative;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .emergency-card li {
          color: var(--dark-text);
        }
        
        .emergency-card li::before {
          content: '⚠️';
          position: absolute;
          left: 0;
        }
        
        .emergency-card .btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        
        .map-container {
          padding: 0;
          overflow: hidden;
        }
        
        .map-placeholder {
          height: 100%;
          min-height: 500px;
          background: linear-gradient(45deg, #e6f7ff, #d1ecff);
          position: relative;
        }
        
        [data-theme="dark"] .map-placeholder {
          background: linear-gradient(45deg, #2d3748, #4a5568);
        }
        
        .map-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.95);
          padding: 30px;
          backdrop-filter: blur(10px);
        }
        
        [data-theme="dark"] .map-overlay {
          background: rgba(45, 55, 72, 0.95);
        }
        
        .map-overlay h3 {
          margin-bottom: 10px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .map-overlay h3 {
          color: var(--dark-text);
        }
        
        .map-overlay p {
          margin-bottom: 20px;
          color: var(--light-text-secondary);
        }
        
        [data-theme="dark"] .map-overlay p {
          color: var(--dark-text-secondary);
        }
        
        @media (max-width: 992px) {
          .contact-content {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .contact-card {
            padding: 30px 25px;
          }
          
          .contact-item {
            flex-direction: column;
            gap: 15px;
          }
          
          .contact-icon {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;