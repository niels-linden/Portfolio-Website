import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer style={{ padding: '60px 20px', textAlign: 'center', borderTop: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <p>Niels van der Linden &copy; {new Date().getFullYear()}</p>
      </div>
      <p style={{ fontSize: '0.9rem' }}>Built with React, TypeScript & Framer Motion.</p>
    </footer>
  );
};

export default Footer;
