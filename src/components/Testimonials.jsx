import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Jessica Miller",
      role: "Patient for 5 years",
      content: "The best dental experience I've ever had! Dr. Johnson transformed my smile with veneers. The entire team is so caring and professional.",
      rating: 5,
      date: "2 weeks ago"
    },
    {
      name: "Robert Chen",
      role: "Implants Patient",
      content: "My dental implant procedure was seamless and pain-free. The modern technology they use made all the difference. Highly recommended!",
      rating: 5,
      date: "1 month ago"
    },
    {
      name: "Maria Garcia",
      role: "Orthodontics Patient",
      content: "My Invisalign treatment was perfect. The results exceeded my expectations. The staff is friendly and the clinic is immaculate.",
      rating: 5,
      date: "3 months ago"
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2 className="section-title">Patient Testimonials</h2>
        <p className="section-subtitle">
          Hear from our satisfied patients about their experiences
        </p>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card card">
              <Quote className="quote-icon" size={32} />
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              <div className="testimonial-author">
                <div>
                  <h4>{testimonial.name}</h4>
                  <p className="role">{testimonial.role}</p>
                </div>
                <span className="date">{testimonial.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .testimonials {
          background: var(--light-bg);
        }
        
        [data-theme="dark"] .testimonials {
          background: var(--dark-bg);
        }
        
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        
        .testimonial-card {
          position: relative;
          padding: 40px 30px;
        }
        
        .quote-icon {
          color: var(--primary-light);
          opacity: 0.2;
          position: absolute;
          top: 20px;
          right: 20px;
        }
        
        .rating {
          display: flex;
          gap: 5px;
          margin-bottom: 25px;
        }
        
        .testimonial-content {
          font-size: 1.1rem;
          line-height: 1.7;
          color: var(--light-text-secondary);
          margin-bottom: 30px;
          font-style: italic;
        }
        
        [data-theme="dark"] .testimonial-content {
          color: var(--dark-text-secondary);
        }
        
        .testimonial-author {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid var(--border-color);
        }
        
        [data-theme="dark"] .testimonial-author {
          border-top-color: var(--dark-border);
        }
        
        .testimonial-author h4 {
          font-size: 1.1rem;
          margin-bottom: 5px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .testimonial-author h4 {
          color: var(--dark-text);
        }
        
        .role {
          color: var(--light-text-secondary);
          font-size: 0.9rem;
        }
        
        [data-theme="dark"] .role {
          color: var(--dark-text-secondary);
        }
        
        .date {
          color: var(--light-text-secondary);
          font-size: 0.85rem;
        }
        
        [data-theme="dark"] .date {
          color: var(--dark-text-secondary);
        }
        
        @media (max-width: 992px) {
          .testimonials-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;