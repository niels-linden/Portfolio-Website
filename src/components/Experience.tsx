import React from 'react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  const experiences = [
    {
      date: 'Software Engineering',
      title: 'Capgemini',
      content: 'Ontwikkelde schaalbare webapplicaties met een focus op clean code en Agile samenwerking binnen enterprise omgevingen.'
    },
    {
      date: 'IT-begeleiding & Lead',
      title: 'Spectrum Multimedia',
      content: 'Leidde ontwikkelteams en vertaalde technische keuzes naar begrijpelijke presentaties en rapportages voor stakeholders.'
    },
    {
      date: 'Maatschappelijke Betrokkenheid',
      title: 'Coaching & Groei',
      content: 'Bewezen ervaring in het ondersteunen van diverse doelgroepen (o.a. autisme) bij hun technische en persoonlijke groei.'
    }
  ];

  return (
    <section id="ervaring">
      <h2 className="section-title">Ervaring & <span>Impact</span></h2>
      <div className="timeline" style={{ position: 'relative' }}>
        {experiences.map((exp, index) => (
          <motion.div 
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
          >
            <span className="timeline-date" style={{ fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '5px', display: 'block' }}>
              {exp.date}
            </span>
            <h3 className="timeline-title" style={{ fontSize: '1.3rem', marginBottom: '10px' }}>
              {exp.title}
            </h3>
            <div className="timeline-content" style={{ color: 'var(--text-secondary)' }}>
              {exp.content}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
