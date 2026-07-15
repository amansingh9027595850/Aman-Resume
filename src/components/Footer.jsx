import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="glass" style={{ marginTop: 'auto', padding: '2rem 0', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a 
            href="https://github.com/amansingh9027595850" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            <FaGithub size={24} />
          </a>
          <a 
            href="https://www.linkedin.com/in/aman-singh-5761b02ba" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            <FaLinkedin size={24} />
          </a>
          <a 
            href="https://www.instagram.com/amsingh8902?igsh=OGlkMWRmbm5xZzEw" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            <FaInstagram size={24} />
          </a>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Designed and Developed by Aman Singh
        </p>
      </div>
    </footer>
  );
};

export default Footer;
