import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/niels.jpg';

const About: React.FC = () => {
  return (
    <section id="about">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Wie ben <span>ik?</span></h2>
        
        <div className="about-content">
          <div className="profile-img-container">
            <img src={profileImg} alt="Niels van der Linden" className="profile-img" />
          </div>
          
          <div className="glass" style={{ padding: '40px', textAlign: 'left' }}>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
              Ik ben een IT-professional die gedijt bij het brengen van structuur en stabiliteit in complexe omgevingen. 
              Mijn passie ligt bij het optimaliseren van processen—niet alleen voor de techniek, maar vooral voor de mensen die ermee werken. 
              Als gecertificeerd Scrum Master (PSM I) en ervaren developer combineer ik technische diepgang met een mensgerichte aanpak.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
