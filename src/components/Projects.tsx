import React from 'react';
import { motion } from 'framer-motion';
import { HardDrivesIcon, NetworkIcon, ShieldCheckIcon, CodeIcon, ArrowsCounterClockwiseIcon, CloudArrowUpIcon } from '@phosphor-icons/react';

// Project Images
import gaggiuinoWip from '../assets/projects/gaggiuino-internals-wip.jpg';
import gaggiuinoInternals from '../assets/projects/gaggiuino-internals-finished.jpg';
import gaggiuinoFinished from '../assets/projects/gaggiuino-finished.jpg';
import gaggiuinoCoffee from '../assets/projects/gaggiuino-coffee.jpg';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 'homelab',
      title: 'Home Lab: Infrastructuur & Stabiliteit',
      subtitle: 'Proeftuin voor Cloud & Systeembeheer',
      description: 'Als Software Developer met een groeiende passie voor Cloud en Infrastructuur, gebruik ik mijn Home Lab als een gecontroleerde testomgeving. Hier ligt de focus op het creëren van een schaalbare, veilige en 24/7 beschikbare architectuur.',
      details: [
        {
          icon: <HardDrivesIcon size={28} color="var(--accent-primary)" />,
          label: 'De Stack',
          text: "Opgebouwd op Proxmox VE. De core bestaat uit een Home Assistant VM, aangevuld met LXC-containers voor de Arr-stack, Immich en een dedicated Docker-omgeving voor projecthosting."
        },
        {
          icon: <NetworkIcon size={28} color="var(--accent-primary)" />,
          label: 'Architectuur & Netwerk',
          text: "Beheerd via een UniFi Controller voor VLAN-segmentatie. Services zijn veilig ontsloten via een Reverse Proxy en Cloudflare DNS voor robuuste externe bereikbaarheid."
        },
        {
          icon: <ShieldCheckIcon size={28} color="var(--accent-primary)" />,
          label: 'Beheer & Monitoring',
          text: "Implementatie van de 3-2-1-1-0 backup-regel via PBS en 24/7 service-monitoring middels Uptime Kuma. Dit garandeert een herstelbare omgeving met directe notificaties bij downtime."
        }
      ],
      tags: ['Proxmox', 'Home Assistant', 'UniFi', 'Uptime Kuma', 'PBS']
    },
    {
      id: 'gaggiuino',
      title: 'Gaggiuino: Systeemintegratie & Hardware',
      subtitle: 'Softwarematige precisie in een analoge machine',
      description: 'Dit project is de ultieme verbinding tussen hardware-modificaties en software-aansturing. Door een microcontroller te integreren in een espressomachine, heb ik volledige controle gekregen over druk en temperatuur.',
      details: [
        {
          icon: <CodeIcon size={28} color="var(--accent-secondary)" />,
          label: 'De Oplossing',
          text: "Integratie van een ESP32 microcontroller om druk (pressure profiling) en temperatuur via PID-controllers in C++ aan te sturen. Dit brengt enterprise-level precisie naar een standaard machine."
        },
        {
          icon: <ArrowsCounterClockwiseIcon size={28} color="var(--accent-secondary)" />,
          label: 'Mijn Rol',
          text: "Van het solderen van de PCB en het installeren van druksensoren tot het finetunen van softwareparameters. Ik heb de volledige build zelf uitgevoerd en geconfigureerd voor een stabiele gebruikerservaring."
        },
        {
          icon: <CloudArrowUpIcon size={28} color="var(--accent-secondary)" />,
          label: 'Data-gedreven Koffie',
          text: "Geen shot gaat verloren. Elke espresso wordt automatisch geüpload naar SEProfiler, waardoor ik extracties kan analyseren en herhalen met data-gedreven precisie."
        }
      ],
      tags: ['ESP32', 'C++', 'PID Control', 'IoT', 'Hardware Hacking']
    }
  ];

  return (
    <section id="projects">
      <h2 className="section-title">Technische <span>Projecten</span></h2>
      
      {projects.map((project, index) => (
        <motion.div 
          key={project.id}
          className="glass project-main-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2, duration: 0.8 }}
          style={{ padding: '40px', marginBottom: '40px' }}
        >
          <div className="project-header" style={{ marginBottom: '30px' }}>
            <h3 style={{ fontSize: '1.8rem', color: index % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)', marginBottom: '10px' }}>
              {project.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px' }}>
              {project.description}
            </p>
          </div>

          <div className="project-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            {project.details.map((detail, dIndex) => (
              <div key={dIndex} className="project-detail">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                  {detail.icon}
                  <h4 style={{ margin: 0 }}>{detail.label}</h4>
                </div>
                <p style={{ color: 'var(--text-secondary)' }}>
                  {detail.text}
                </p>
              </div>
            ))}
          </div>

          {project.id === 'gaggiuino' && (
            <div className="project-gallery" style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
              <motion.div whileHover={{ scale: 1.05 }} className="gallery-item glass" style={{ height: '200px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src={gaggiuinoWip} alt="Gaggiuino WIP" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="gallery-item glass" style={{ height: '200px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src={gaggiuinoInternals} alt="Gaggiuino Internals" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="gallery-item glass" style={{ height: '200px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src={gaggiuinoFinished} alt="Gaggiuino Finished" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="gallery-item glass" style={{ height: '200px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src={gaggiuinoCoffee} alt="Gaggiuino Result" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>
            </div>
          )}

          <div className="project-footer" style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
            {project.tags.map(tag => (
              <span 
                key={tag} 
                className="tag" 
                style={{ 
                  background: index % 2 === 0 ? 'rgba(99, 102, 241, 0.1)' : 'rgba(16, 185, 129, 0.1)', 
                  color: index % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)', 
                  padding: '5px 12px', 
                  borderRadius: '15px', 
                  fontSize: '0.85rem', 
                  border: `1px solid ${index % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)'}` 
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </section>
  );
};

export default Projects;
