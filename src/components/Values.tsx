import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon } from '@phosphor-icons/react';

const Values: React.FC = () => {
  const values = [
    {
      title: 'Focus & Structuur',
      text: 'Ik gedij bij afgebakende taken en een voorspelbare planning in een prikkelarme of hybride omgeving.'
    },
    {
      title: 'Stabiliteit',
      text: 'Mijn kracht ligt in het stabiel houden en optimaliseren van IT-omgevingen (Functioneel Beheer / Cloud Admin).'
    },
    {
      title: 'Cultuur',
      text: 'Een veilige, gelijkwaardige sfeer waar eerlijkheid en reflectie centraal staan is voor mij essentieel.'
    }
  ];

  return (
    <section id="omgeving">
      <h2 className="section-title">Werkomgeving & <span>Visie</span></h2>
      <div className="values-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {values.map((v, i) => (
          <motion.div 
            key={i}
            className="glass value-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            style={{ textAlign: 'center', padding: '30px', border: '1px dashed var(--accent-secondary)' }}
          >
            <h4 style={{ color: 'var(--accent-secondary)', marginBottom: '10px' }}>{v.title}</h4>
            <p style={{ color: 'var(--text-secondary)' }}>{v.text}</p>
          </motion.div>
        ))}
      </div>
      <motion.div 
        className="fade-up" 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        style={{ marginTop: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}
      >
        <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <CheckCircleIcon size={24} color="var(--accent-secondary)" weight="fill" /> 
          Geregistreerd in het doelgroepregister (Inclusief Werkgeverschap)
        </p>
      </motion.div>
    </section>
  );
};

export default Values;
