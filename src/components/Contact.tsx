import React from 'react';
import { motion } from 'framer-motion';
import { EnvelopeIcon, GithubLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react';

const Contact: React.FC = () => {
  return (
    <section id="contact">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center' }}
      >
        <h2 className="section-title">Laten we <span>kennismaken</span></h2>
        <p style={{ marginBottom: '30px', color: 'var(--text-secondary)' }}>
          Benieuwd naar wat ik voor jouw team of project kan betekenen?
        </p>
        <a href="https://www.linkedin.com/in/niels-van-der-linden-45b538222/" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
          <EnvelopeIcon size={20} weight="bold" />
          Stuur een Bericht
        </a>
        <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <a href="https://www.linkedin.com/in/niels-van-der-linden-45b538222/" target="_blank" rel="noopener noreferrer" className="glass social-btn">
            <LinkedinLogoIcon size={28} />
          </a>
          <a href="https://github.com/niels-linden" target="_blank" rel="noopener noreferrer" className="glass social-btn">
            <GithubLogoIcon size={28} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
