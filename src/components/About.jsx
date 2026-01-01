// src/components/About.jsx
import React from 'react';
import { Award, Shield, Heart, Users } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Award size={32} />,
      title: "Certified Specialists",
      description: "All our dentists are board-certified with advanced training"
    },
    {
      icon: <Shield size={32} />,
      title: "Sterilized Environment",
      description: "Highest standards of hygiene and safety protocols"
    },
    {
      icon: <Heart size={32} />,
      title: "Patient-First Approach",
      description: "Personalized care plans for optimal results"
    },
    {
      icon: <Users size={32} />,
      title: "Family Dentistry",
      description: "Comprehensive care for patients of all ages"
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About BrightSmile Dental</h2>
            <p className="about-description">
              For over 15 years, BrightSmile Dental Clinic has been providing exceptional 
              dental care with a focus on comfort, technology, and outstanding results. 
              Our mission is to help every patient achieve optimal oral health and a 
              confident, beautiful smile.
            </p>
            <div className="mission-values">
              <h3>Our Mission & Values</h3>
              <ul>
                <li>Compassionate, patient-centered care</li>
                <li>Continuous education and advanced technology</li>
                <li>Transparent communication and fair pricing</li>
                <li>Creating anxiety-free dental experiences</li>
              </ul>
            </div>
            <div className="certifications">
              <div className="cert-badge">ADA</div>
              <div className="cert-badge">ISO 9001</div>
              <div className="cert-badge">5-Star Rating</div>
            </div>
          </div>
          <div className="about-features">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }
        
        .about-description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--light-text-secondary);
          margin-bottom: 30px;
        }
        
        [data-theme="dark"] .about-description {
          color: var(--dark-text-secondary);
        }
        
        .mission-values {
          margin-bottom: 40px;
        }
        
        .mission-values h3 {
          font-size: 1.5rem;
          margin-bottom: 20px;
          color: var(--primary-color);
        }
        
        .mission-values ul {
          list-style: none;
        }
        
        .mission-values li {
          margin-bottom: 12px;
          padding-left: 28px;
          position: relative;
          color: var(--light-text-secondary);
        }
        
        [data-theme="dark"] .mission-values li {
          color: var(--dark-text-secondary);
        }
        
        .mission-values li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--secondary-color);
          font-weight: bold;
        }
        
        .certifications {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .cert-badge {
          padding: 10px 20px;
          background: var(--primary-light);
          color: white;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.9rem;
        }
        
        .about-features {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        .feature-card {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .feature-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, var(--primary-light), var(--accent-color));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          color: white;
        }
        
        .feature-card h4 {
          margin-bottom: 10px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .feature-card h4 {
          color: var(--dark-text);
        }
        
        .feature-card p {
          color: var(--light-text-secondary);
          font-size: 0.95rem;
        }
        
        [data-theme="dark"] .feature-card p {
          color: var(--dark-text-secondary);
        }
        
        @media (max-width: 992px) {
          .about-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          
          .about-features {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .about-features {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        @media (max-width: 480px) {
          .about-features {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;