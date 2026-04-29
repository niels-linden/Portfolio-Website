import React from 'react';
import { motion } from 'framer-motion';
import { CloudArrowUpIcon, CodeIcon, UsersThreeIcon } from '@phosphor-icons/react';

const Specialties: React.FC = () => {
  const items = [
    {
      icon: <CloudArrowUpIcon size={40} />,
      title: 'Systeembeheer & Cloud',
      text: 'Ervaring met Docker-omgevingen, platformbeheer en DevOps-ondersteuning. Sterk in het borgen van systeemstabiliteit en performance.'
    },
    {
      icon: <CodeIcon size={40} />,
      title: 'Functional Analysis & Logic',
      text: 'Gevorderd in PHP/Laravel (SQL) en in staat om complexe code te vertalen naar functionele workflows en heldere documentatie.'
    },
    {
      icon: <UsersThreeIcon size={40} />,
      title: 'Proces & Coaching',
      text: 'Gecertificeerd Scrum Master (PSM I) met een scherp oog voor structuur, transparantie en verbinding binnen technische teams.'
    }
  ];

  return (
    <section id="specialismen">
      <h2 className="section-title">Mijn <span>Focus</span></h2>
      <div className="pills-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {items.map((item, index) => (
          <motion.div
            key={index}
            className="glass card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            style={{ padding: '40px' }}
          >
            <div style={{ color: 'var(--accent-primary)', marginBottom: '20px' }}>{item.icon}</div>
            <h3 style={{ marginBottom: '15px' }}>{item.title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Specialties;
