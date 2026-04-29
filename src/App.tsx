import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Specialties from './components/Specialties';
import Experience from './components/Experience';
import Values from './components/Values';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Projects from './components/Projects';

const App: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 50,
        y: (e.clientY / window.innerHeight - 0.5) * 50
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div className="grid-bg"></div>
      <div 
        className="blob" 
        style={{ 
          top: '-100px', 
          right: '-100px',
          transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`
        }}
      ></div>
      <div 
        className="blob" 
        style={{ 
          bottom: '-200px', 
          left: '-200px', 
          background: 'rgba(16, 185, 129, 0.2)',
          transform: `translate(${mousePos.x * 0.8}px, ${mousePos.y * 0.8}px)`
        }}
      ></div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Experience />
        <Projects />
        <Values />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
