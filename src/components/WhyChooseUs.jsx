import React from 'react';
import { 
  Award, Zap, Shield, 
  Users, Clock, Heart 
} from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <Award size={32} />,
      title: "Experienced Dentists",
      description: "Our team has 15+ years of collective experience"
    },
    {
      icon: <Zap size={32} />,
      title: "Modern Technology",
      description: "State-of-the-art equipment for precise treatment"
    },
    {
      icon: <Heart size={32} />,
      title: "Pain-Free Treatments",
      description: "Comfortable procedures with minimal discomfort"
    },
    {
      icon: <Shield size={32} />,
      title: "Sterilized Environment",
      description: "Highest standards of hygiene and safety"
    },
    {
      icon: <Users size={32} />,
      title: "Personalized Care",
      description: "Custom treatment plans for each patient"
    },
    {
      icon: <Clock size={32} />,
      title: "Flexible Scheduling",
      description: "Appointments that work with your busy life"
    }
  ];

  return (
    <section className="why-choose-us">
      <div className="container">
        <h2 className="section-title">Why Choose BrightSmile?</h2>
        <p className="section-subtitle">
          Experience the difference with our patient-centered approach
        </p>
        
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card card">
              <div className="reason-icon">
                {reason.icon}
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
        
        <div className="stats-banner">
          <div className="stat-item">
            <h3>15+</h3>
            <p>Years Experience</p>
          </div>
          <div className="stat-item">
            <h3>98%</h3>
            <p>Success Rate</p>
          </div>
          <div className="stat-item">
            <h3>5,000+</h3>
            <p>Happy Patients</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Emergency Support</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .why-choose-us {
          background: linear-gradient(135deg, var(--primary-light) 0%, #e6f7ff 100%);
        }
        
        [data-theme="dark"] .why-choose-us {
          background: linear-gradient(135deg, var(--primary-dark) 0%, #2d3748 100%);
        }
        
        .reasons-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-bottom: 60px;
        }
        
        .reason-card {
          text-align: center;
          padding: 40px 30px;
        }
        
        .reason-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, var(--primary-light), var(--accent-color));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 25px;
          color: white;
        }
        
        .reason-card h3 {
          margin-bottom: 15px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .reason-card h3 {
          color: var(--dark-text);
        }
        
        .reason-card p {
          color: var(--light-text-secondary);
        }
        
        [data-theme="dark"] .reason-card p {
          color: var(--dark-text-secondary);
        }
        
        .stats-banner {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: var(--shadow-lg);
        }
        
        [data-theme="dark"] .stats-banner {
          background: var(--dark-card);
        }
        
        .stat-item {
          text-align: center;
        }
        
        .stat-item h3 {
          font-size: 3rem;
          color: var(--primary-color);
          margin-bottom: 10px;
        }
        
        .stat-item p {
          color: var(--light-text-secondary);
          font-weight: 600;
        }
        
        [data-theme="dark"] .stat-item p {
          color: var(--dark-text-secondary);
        }
        
        @media (max-width: 992px) {
          .reasons-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .stats-banner {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .reasons-grid {
            grid-template-columns: 1fr;
          }
          
          .stats-banner {
            grid-template-columns: 1fr;
            padding: 30px 20px;
          }
          
          .stat-item h3 {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;