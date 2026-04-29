import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section sensing
      const sections = ['about', 'specialismen', 'ervaring', 'projects', 'omgeving', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Over Mij', href: '#about' },
    { name: 'Specialismen', href: '#specialismen' },
    { name: 'Ervaring', href: '#ervaring' },
    { name: 'Projecten', href: '#projects' },
    { name: 'Visie', href: '#omgeving' },
  ];

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="nav-container">
        <a href="#" className="logo">
          NIELS<span>.VDL</span>
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href} 
                className={activeSection === link.href.slice(1) ? 'active' : ''}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-outline" style={{ padding: '8px 20px' }}>
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
