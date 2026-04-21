import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <header className="hero">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.p 
          className="role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Developer • DevOps • SysAdmin
        </motion.p>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          Niels van der Linden
        </motion.h1>
        <motion.p 
          className="tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Analytische IT-professional met een passie voor procesoptimalisatie, technisch beheer en maatschappelijke impact.
        </motion.p>
        <motion.div 
          className="hero-btns"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 0.5 }}
        >
          <a href="#ervaring" className="btn btn-primary" style={{ marginRight: '15px' }}>
            Mijn Ervaring
          </a>
          <a href="#about" className="btn btn-outline">
            Over Mij
          </a>
        </motion.div>
      </motion.div>
    </header>
  );
};

export default Hero;
