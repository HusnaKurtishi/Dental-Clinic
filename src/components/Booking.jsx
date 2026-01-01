import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail } from 'lucide-react';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const services = [
    'Teeth Cleaning',
    'Teeth Whitening',
    'Braces & Orthodontics',
    'Dental Implants',
    'Root Canal Treatment',
    'Cosmetic Dentistry',
    'Dental Checkup',
    'Emergency Dental'
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', 
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Appointment request submitted! We will contact you shortly to confirm.');
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      time: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="booking" className="booking">
      <div className="container">
        <h2 className="section-title">Book Your Appointment</h2>
        <p className="section-subtitle">
          Schedule your visit with our dental experts
        </p>
        
        <div className="booking-content">
          <form onSubmit={handleSubmit} className="booking-form card">
            <div className="form-group">
              <label>
                <User size={20} />
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>
                  <Phone size={20} />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>
                  <Mail size={20} />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>
                <Calendar size={20} />
                Select Service *
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Choose a service</option>
                {services.map((service, index) => (
                  <option key={index} value={service}>{service}</option>
                ))}
              </select>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>
                  <Calendar size={20} />
                  Preferred Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div className="form-group">
                <label>
                  <Clock size={20} />
                  Preferred Time *
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  {timeSlots.map((time, index) => (
                    <option key={index} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Any specific concerns or questions?"
                rows="4"
              />
            </div>
            
            <button type="submit" className="btn btn-primary submit-btn">
              Book Appointment
            </button>
            
            <p className="form-note">
              * We'll contact you within 24 hours to confirm your appointment
            </p>
          </form>
          
          <div className="booking-info">
            <div className="info-card card">
              <h3>📞 Call Us</h3>
              <p className="info-text">(555) 123-4567</p>
              <p className="info-subtext">Available 24/7 for emergencies</p>
            </div>
            
            <div className="info-card card">
              <h3>🕒 Office Hours</h3>
              <div className="hours">
                <div className="hour-item">
                  <span>Mon - Fri</span>
                  <span>8:00 AM - 7:00 PM</span>
                </div>
                <div className="hour-item">
                  <span>Saturday</span>
                  <span>9:00 AM - 4:00 PM</span>
                </div>
                <div className="hour-item">
                  <span>Sunday</span>
                  <span>Emergency Only</span>
                </div>
              </div>
            </div>
            
            <div className="info-card card">
              <h3>📍 Visit Us</h3>
              <p className="info-text">123 Dental Street</p>
              <p className="info-subtext">Suite 100, Medical Plaza</p>
              <p className="info-subtext">New York, NY 10001</p>
            </div>
            
            <div className="info-card card">
              <h3>✨ Why Book Online?</h3>
              <ul className="benefits">
                <li>Instant confirmation</li>
                <li>Flexible scheduling</li>
                <li>No waiting time</li>
                <li>24/7 booking available</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .booking-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 40px;
        }
        
        .booking-form {
          padding: 40px;
        }
        
        .form-group {
          margin-bottom: 25px;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        
        label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          font-weight: 600;
          color: var(--light-text);
        }
        
        [data-theme="dark"] label {
          color: var(--dark-text);
        }
        
        input, select, textarea {
          width: 100%;
          padding: 14px 20px;
          border: 2px solid var(--border-color);
          border-radius: 10px;
          font-size: 1rem;
          background: var(--light-bg);
          color: var(--light-text);
          transition: border-color 0.3s ease;
        }
        
        [data-theme="dark"] input,
        [data-theme="dark"] select,
        [data-theme="dark"] textarea {
          background: var(--dark-bg);
          border-color: var(--dark-border);
          color: var(--dark-text);
        }
        
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .submit-btn {
          width: 100%;
          padding: 16px;
          font-size: 1.1rem;
          margin: 20px 0;
        }
        
        .form-note {
          text-align: center;
          color: var(--light-text-secondary);
          font-size: 0.9rem;
        }
        
        [data-theme="dark"] .form-note {
          color: var(--dark-text-secondary);
        }
        
        .booking-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .info-card {
          padding: 30px;
        }
        
        .info-card h3 {
          margin-bottom: 20px;
          color: var(--primary-color);
        }
        
        .info-text {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 5px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .info-text {
          color: var(--dark-text);
        }
        
        .info-subtext {
          color: var(--light-text-secondary);
          font-size: 0.95rem;
        }
        
        [data-theme="dark"] .info-subtext {
          color: var(--dark-text-secondary);
        }
        
        .hours {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .hour-item {
          display: flex;
          justify-content: space-between;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--border-color);
        }
        
        [data-theme="dark"] .hour-item {
          border-bottom-color: var(--dark-border);
        }
        
        .benefits {
          list-style: none;
        }
        
        .benefits li {
          padding: 8px 0;
          padding-left: 28px;
          position: relative;
          color: var(--light-text-secondary);
        }
        
        [data-theme="dark"] .benefits li {
          color: var(--dark-text-secondary);
        }
        
        .benefits li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--secondary-color);
          font-weight: bold;
        }
        
        @media (max-width: 992px) {
          .booking-content {
            grid-template-columns: 1fr;
          }
          
          .form-row {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .booking-form {
            padding: 30px 25px;
          }
        }
      `}</style>
    </section>
  );
};

export default Booking;