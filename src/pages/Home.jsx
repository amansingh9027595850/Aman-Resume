import { ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import heroImg from '../assets/aman_singh.png';

const Home = () => {
  return (
    <div style={{ paddingBottom: '6rem' }}>
      <div className="container" style={{ minHeight: 'calc(100vh - 4rem)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap-reverse', gap: '4rem', padding: '4rem 2rem' }}>
        <div style={{ flex: '1 1 500px', maxWidth: '700px' }}>
          <h1 className="animate-fade-in" style={{ fontSize: '4rem', marginBottom: '1rem', lineHeight: '1.1' }}>
            Hi, I'm <br />
            <span className="gradient-text">Aman Singh</span>
          </h1>
          <p className="animate-fade-in delay-100" style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            A passionate software developer building modern, responsive, and dynamic web applications.
          </p>
          <div className="animate-fade-in delay-200" style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/projects" className="btn btn-primary">
              View My Work <ArrowRight size={20} />
            </Link>
            <a href="https://github.com/amansingh9027595850" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FaGithub size={20} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/aman-singh-5761b02ba" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FaLinkedin size={20} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="animate-fade-in delay-300" style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ 
            position: 'relative', 
            width: '100%', 
            maxWidth: '400px', 
            aspectRatio: '1/1',
            borderRadius: '50%',
            padding: '3px',
            background: 'var(--gradient-text)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
          }}>
            <img 
              src={heroImg} 
              alt="Aman Singh" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                borderRadius: '50%',
                border: '2px solid var(--bg-color)'
              }} 
            />
          </div>
        </div>
      </div>

      {/* Find Me On Section */}
      <div className="animate-fade-in delay-400" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '4rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', letterSpacing: '2px' }}>FIND ME ON</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
          Feel free to <span className="highlight">connect</span> with me
        </p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="https://github.com/amansingh9027595850" target="_blank" rel="noopener noreferrer" className="glass" style={{ borderRadius: '50%', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s ease' }}
             onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.borderColor = 'var(--accent-color)'; }}
             onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}>
            <FaGithub size={22} style={{ color: 'var(--accent-color)' }} />
          </a>
          <a href="https://www.linkedin.com/in/aman-singh-5761b02ba" target="_blank" rel="noopener noreferrer" className="glass" style={{ borderRadius: '50%', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s ease' }}
             onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.borderColor = 'var(--accent-color)'; }}
             onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}>
            <FaLinkedin size={22} style={{ color: 'var(--accent-color)' }} />
          </a>
          <a href="https://www.instagram.com/amsingh8902?igsh=OGlkMWRmbm5xZzEw" target="_blank" rel="noopener noreferrer" className="glass" style={{ borderRadius: '50%', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s ease' }}
             onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.borderColor = 'var(--accent-color)'; }}
             onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}>
            <FaInstagram size={22} style={{ color: 'var(--accent-color)' }} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
