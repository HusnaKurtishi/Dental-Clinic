import React from 'react';
import { Calendar, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Advanced Care for a Confident Smile</h1>
            <p className="hero-subtitle">
              Experience premium dental care in a comfortable, state-of-the-art environment. 
              Our expert team is dedicated to your oral health and beautiful smile.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => window.location.href = '#booking'}
              >
                <Calendar size={20} />
                Book Appointment
              </button>
              <button className="btn btn-secondary">
                <Phone size={20} />
                Call Now: (555) 123-4567
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <h3>15+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h3>5,000+</h3>
                <p>Happy Patients</p>
              </div>
              <div className="stat">
                <h3>98%</h3>
                <p>Patient Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          padding-top: 140px;
          padding-bottom: 100px;
          background: linear-gradient(135deg, #f0f9ff 0%, #e6f7ff 100%);
          position: relative;
          overflow: hidden;
        }
        
        [data-theme="dark"] .hero {
          background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
        }
        
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        
        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 24px;
          color: var(--primary-dark);
          background: linear-gradient(90deg, var(--primary-dark), var(--primary-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        [data-theme="dark"] .hero-title {
          background: linear-gradient(90deg, #90cdf4, #63b3ed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--light-text-secondary);
          margin-bottom: 40px;
          max-width: 500px;
        }
        
        [data-theme="dark"] .hero-subtitle {
          color: var(--dark-text-secondary);
        }
        
        .hero-buttons {
          display: flex;
          gap: 20px;
          margin-bottom: 60px;
        }
        
        .hero-buttons .btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        
        .hero-stats {
          display: flex;
          gap: 40px;
        }
        
        .stat h3 {
          font-size: 2.5rem;
          color: var(--primary-color);
          margin-bottom: 8px;
        }
        
        .stat p {
          color: var(--light-text-secondary);
          font-weight: 500;
        }
        
        [data-theme="dark"] .stat p {
          color: var(--dark-text-secondary);
        }
        
        .hero-image {
          position: relative;
        }
        
        .image-placeholder {
          width: 100%;
          height: 500px;
          background: linear-gradient(45deg, #e6f7ff, #d1ecff);
          border-radius: 30px;
          position: relative;
          overflow: hidden;
        }
        
        [data-theme="dark"] .image-placeholder {
          background: linear-gradient(45deg, #2d3748, #4a5568);
        }
        
        .dentist-image {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 85%;
          background: linear-gradient(180deg, transparent 0%, #ffffff 100%);
          border-radius: 30px;
        }
        
        [data-theme="dark"] .dentist-image {
          background: linear-gradient(180deg, transparent 0%, var(--dark-card) 100%);
        }
        
        .floating-element {
          position: absolute;
          font-size: 2rem;
          animation: float 3s ease-in-out infinite;
        }
        
        .element-1 {
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }
        
        .element-2 {
          top: 60%;
          right: 15%;
          animation-delay: 1s;
        }
        
        .element-3 {
          top: 30%;
          right: 10%;
          animation-delay: 2s;
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @media (max-width: 992px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          
          .hero-title {
            font-size: 2.75rem;
          }
          
          .hero-buttons {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .hero-stats {
            justify-content: space-between;
          }
          
          .image-placeholder {
            height: 400px;
          }
        }
        
        @media (max-width: 768px) {
          .hero {
            padding-top: 120px;
          }
          
          .hero-title {
            font-size: 2.25rem;
          }
          
          .hero-subtitle {
            font-size: 1.1rem;
          }
          
          .stat h3 {
            font-size: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;