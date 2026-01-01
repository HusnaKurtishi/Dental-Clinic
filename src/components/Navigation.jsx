import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

const Navigation = ({ isDarkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Dentists', href: '#dentists' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Booking', href: '#booking' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-content">
          <a href="#home" className="logo">
            <span className="logo-icon">🦷</span>
            <div>
              <h2>BrightSmile</h2>
              <p>Dental Clinic</p>
            </div>
          </a>

          <div className="nav-items">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              onClick={toggleDarkMode}
              className="theme-toggle"
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="btn btn-primary mobile-hidden" onClick={() => window.location.href = '#booking'}>
              Book Now
            </button>
            <button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button className="btn btn-primary" onClick={() => {
              setIsMenuOpen(false);
              window.location.href = '#booking';
            }}>
              Book Appointment
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }
        
        [data-theme="dark"] .nav {
          background: rgba(45, 55, 72, 0.95);
        }
        
        .nav.scrolled {
          box-shadow: var(--shadow);
        }
        
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .logo {
          color: var(--dark-text);
        }
        
        .logo h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }
        
        .logo p {
          font-size: 0.875rem;
          color: var(--light-text-secondary);
        }
        
        [data-theme="dark"] .logo p {
          color: var(--dark-text-secondary);
        }
        
        .logo-icon {
          font-size: 2rem;
        }
        
        .nav-items {
          display: flex;
          gap: 32px;
          align-items: center;
        }
        
        .nav-link {
          color: var(--light-text);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }
        
        [data-theme="dark"] .nav-link {
          color: var(--dark-text);
        }
        
        .nav-link:hover {
          color: var(--primary-color);
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary-color);
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .theme-toggle {
          background: none;
          border: none;
          color: var(--light-text);
          cursor: pointer;
          padding: 8px;
          border-radius: 50%;
          transition: background-color 0.3s ease;
        }
        
        [data-theme="dark"] .theme-toggle {
          color: var(--dark-text);
        }
        
        .theme-toggle:hover {
          background-color: var(--border-color);
        }
        
        [data-theme="dark"] .theme-toggle:hover {
          background-color: var(--dark-border);
        }
        
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--light-text);
          cursor: pointer;
        }
        
        [data-theme="dark"] .menu-toggle {
          color: var(--dark-text);
        }
        
        .mobile-menu {
          display: none;
          background: var(--light-card);
          border-radius: 10px;
          padding: 20px;
          margin-top: 10px;
          box-shadow: var(--shadow);
        }
        
        [data-theme="dark"] .mobile-menu {
          background: var(--dark-card);
        }
        
        .mobile-nav-link {
          display: block;
          padding: 12px 0;
          color: var(--light-text);
          text-decoration: none;
          font-weight: 500;
          border-bottom: 1px solid var(--border-color);
        }
        
        [data-theme="dark"] .mobile-nav-link {
          color: var(--dark-text);
          border-bottom-color: var(--dark-border);
        }
        
        @media (max-width: 992px) {
          .nav-items {
            display: none;
          }
          
          .menu-toggle {
            display: block;
          }
          
          .mobile-hidden {
            display: none;
          }
          
          .mobile-menu {
            display: block;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navigation;