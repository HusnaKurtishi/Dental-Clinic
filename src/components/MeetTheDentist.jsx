import React from 'react';
import { Award, Star, GraduationCap, Calendar } from 'lucide-react';

const MeetTheDentist = () => {
  const dentists = [
    {
      name: "Dr. Sarah Johnson",
      specialization: "Cosmetic Dentistry Specialist",
      experience: "12 years",
      education: "DDS, University of Dental Medicine",
      awards: ["Best Dentist Award 2023", "ADA Member"],
      bio: "Specialized in smile makeovers and cosmetic procedures with a gentle touch."
    },
    {
      name: "Dr. Michael Chen",
      specialization: "Orthodontics & Implants",
      experience: "15 years",
      education: "MSD, Orthodontics Specialist",
      awards: ["Top Implant Specialist", "Invisalign Certified"],
      bio: "Expert in braces, aligners, and dental implants with cutting-edge technology."
    }
  ];

  return (
    <section id="dentists" className="dentists">
      <div className="container">
        <h2 className="section-title">Meet Our Expert Dentists</h2>
        <p className="section-subtitle">
          Our highly qualified team is dedicated to your dental health
        </p>
        
        <div className="dentists-grid">
          {dentists.map((dentist, index) => (
            <div key={index} className="dentist-card card">
              <div className="dentist-header">
                
                  <div className="image-placeholder">
                    <div className="dentist-initial">{dentist.name.charAt(0)}</div>
                  </div>
               
                <div className="dentist-info">
                  <h3>{dentist.name}</h3>
                  <p className="specialization">{dentist.specialization}</p>
                  <div className="rating">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
                    ))}
                    <span>5.0</span>
                  </div>
                </div>
              </div>
              
              <div className="dentist-details">
                <div className="detail">
                  <GraduationCap size={20} />
                  <span>{dentist.education}</span>
                </div>
                <div className="detail">
                  <Award size={20} />
                  <span>{dentist.experience} Experience</span>
                </div>
                
                <div className="awards">
                  {dentist.awards.map((award, idx) => (
                    <span key={idx} className="award-badge">{award}</span>
                  ))}
                </div>
                
                <p className="bio">{dentist.bio}</p>
              </div>
              
              <button 
                className="btn btn-primary full-width"
                onClick={() => window.location.href = '#booking'}
              >
                <Calendar size={20} />
                Book with {dentist.name.split(' ')[1]}
              </button>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .dentists-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        }
        
        .dentist-card {
          padding: 40px;
        }
        
        .dentist-header {
          display: flex;
          gap: 25px;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .image-placeholder {
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, var(--primary-light), var(--accent-color));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 2.5rem;
          font-weight: bold;
        }
        
        .dentist-info h3 {
          font-size: 1.5rem;
          margin-bottom: 8px;
          color: var(--light-text);
        }
        
        [data-theme="dark"] .dentist-info h3 {
          color: var(--dark-text);
        }
        
        .specialization {
          color: var(--primary-color);
          font-weight: 600;
          margin-bottom: 12px;
        }
        
        .rating {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .rating span {
          color: var(--light-text-secondary);
          font-weight: 600;
        }
        
        [data-theme="dark"] .rating span {
          color: var(--dark-text-secondary);
        }
        
        .dentist-details {
          margin-bottom: 30px;
        }
        
        .detail {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
          color: var(--light-text-secondary);
        }
        
        [data-theme="dark"] .detail {
          color: var(--dark-text-secondary);
        }
        
        .awards {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 20px 0;
        }
        
        .award-badge {
          padding: 8px 16px;
          background: var(--light-bg);
          border-radius: 50px;
          font-size: 0.85rem;
          color: var(--light-text);
          font-weight: 500;
        }
        
        [data-theme="dark"] .award-badge {
          background: var(--dark-border);
          color: var(--dark-text);
        }
        
        .bio {
          color: var(--light-text-secondary);
          line-height: 1.7;
        }
        
        [data-theme="dark"] .bio {
          color: var(--dark-text-secondary);
        }
        
        .full-width {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        
        @media (max-width: 992px) {
          .dentists-grid {
            grid-template-columns: 1fr;
          }
          
          .dentist-header {
            flex-direction: column;
            text-align: center;
          }
        }
        
        @media (max-width: 768px) {
          .dentist-card {
            padding: 30px 25px;
          }
        }
      `}</style>
    </section>
  );
};

export default MeetTheDentist;