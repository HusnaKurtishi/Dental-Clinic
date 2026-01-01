import React from 'react';
import { 
  Sparkles, Droplets, Braces, 
  Syringe, Shield, Smile 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Droplets size={32} />,
      title: "Teeth Cleaning",
      description: "Professional cleaning for optimal oral hygiene",
      price: "$120"
    },
    {
      icon: <Sparkles size={32} />,
      title: "Teeth Whitening",
      description: "Brighten your smile with our safe whitening treatments",
      price: "$350"
    },
    {
      icon: <Braces size={32} />,
      title: "Braces & Orthodontics",
      description: "Modern solutions for perfectly aligned teeth",
      price: "From $2,500"
    },
    {
      icon: <Syringe size={32} />,
      title: "Dental Implants",
      description: "Permanent solution for missing teeth",
      price: "From $3,000"
    },
    {
      icon: <Shield size={32} />,
      title: "Root Canal Treatment",
      description: "Pain-free treatment to save infected teeth",
      price: "From $900"
    },
    {
      icon: <Smile size={32} />,
      title: "Cosmetic Dentistry",
      description: "Complete smile makeovers and veneers",
      price: "From $800"
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Our Dental Services</h2>
        <p className="section-subtitle">
          Comprehensive dental care using the latest technology and techniques
        </p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-footer">
                <span className="service-price">{service.price}</span>
                <button 
                  className="btn btn-primary"
                  onClick={() => window.location.href = '#booking'}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .services {
          background: var(--light-bg);
        }
        
        [data-theme="dark"] .services {
          background: var(--dark-bg);
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        
        .service-card {
          text-align: center;
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .service-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, var(--primary-light), var(--accent-color));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 25px;
          color: white;
        }
        
        .service-card h3 {
          margin-bottom: 15px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .service-card h3 {
          color: var(--dark-text);
        }
        
        .service-card p {
          color: var(--light-text-secondary);
          margin-bottom: 25px;
          flex-grow: 1;
        }
        
        [data-theme="dark"] .service-card p {
          color: var(--dark-text-secondary);
        }
        
        .service-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-top: 20px;
        }
        
        .service-price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }
        
        .service-footer .btn {
          padding: 10px 20px;
          font-size: 0.9rem;
        }
        
        @media (max-width: 992px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;