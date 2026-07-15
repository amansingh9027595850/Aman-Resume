import { User, Code, Server, Layout } from 'lucide-react';
import { GitHubCalendar } from 'react-github-calendar';
import { SiCplusplus, SiJavascript, SiMongodb, SiTailwindcss, SiExpress } from 'react-icons/si';
import { FaNodeJs, FaReact, FaGitAlt, FaPython, FaBootstrap, FaWordpress } from 'react-icons/fa';
import heroImg from '../assets/aman_singh.png';

const About = () => {
  const skills = [
    { name: 'Frontend Development', icon: <Layout className="gradient-text" />, desc: 'React, HTML, CSS, JavaScript, responsive design.' },
    { name: 'Backend Development', icon: <Server className="gradient-text" />, desc: 'Node.js, Express, RESTful APIs, databases.' },
    { name: 'Programming', icon: <Code className="gradient-text" />, desc: 'Python, Java, C++, problem-solving and algorithms.' }
  ];

  const techSkills = [
    { name: 'C++', icon: <SiCplusplus size={24} /> },
    { name: 'JavaScript', icon: <SiJavascript size={24} /> },
    { name: 'Node.js', icon: <FaNodeJs size={24} /> },
    { name: 'React.js', icon: <FaReact size={24} /> },
    { name: 'Express.js', icon: <SiExpress size={24} /> },
    { name: 'MongoDB', icon: <SiMongodb size={24} /> },
    { name: 'Git', icon: <FaGitAlt size={24} /> },
    { name: 'Python', icon: <FaPython size={24} /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss size={24} /> },
    { name: 'Bootstrap', icon: <FaBootstrap size={24} /> },
    { name: 'WordPress', icon: <FaWordpress size={24} /> }
  ];

  return (
    <div className="container section">
      <h2 className="section-title animate-fade-in">About <span className="gradient-text">Me</span></h2>
      
      <div className="animate-fade-in delay-100" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
        <div className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <img 
              src={heroImg} 
              alt="Aman Singh" 
              style={{ 
                width: '45px', 
                height: '45px', 
                borderRadius: '50%', 
                objectFit: 'cover',
                border: '2px solid var(--accent-color)',
                boxShadow: '0 0 10px rgba(199, 120, 221, 0.3)'
              }} 
            />
            <h3 style={{ fontSize: '1.5rem' }}>My Background</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            I am a dedicated <span className="highlight">software developer</span> with a strong foundation in <span className="highlight">modern web technologies</span>. 
            I love turning complex problems into simple, beautiful, and intuitive designs.
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            When I'm not coding, I'm exploring new technologies, contributing to open-source projects, 
            or seeking inspiration for my next big idea.
          </p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Core Skills</h3>
          {skills.map((skill, index) => (
            <div key={index} className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ padding: '1rem', background: 'var(--surface)', borderRadius: '0.75rem' }}>
                {skill.icon}
              </div>
              <div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{skill.name}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{skill.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="animate-fade-in delay-200" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '2rem', marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.75rem', marginBottom: '2rem' }}>Professional <span className="gradient-text">Skillset</span></h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '800px' }}>
          {techSkills.map((skill, index) => (
            <div key={index} className="glass" style={{ padding: '1rem 2rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', minWidth: '150px', transition: 'all 0.3s ease', cursor: 'default' }} 
                 onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'var(--accent-color)'; }}
                 onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}>
              {skill.icon}
              <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="animate-fade-in delay-300" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '4rem' }}>
        <h3 style={{ fontSize: '1.75rem', marginBottom: '2rem' }}>My GitHub <span className="gradient-text">Contributions</span></h3>
        <div className="glass" style={{ padding: '2rem', borderRadius: '1rem', width: '100%', overflowX: 'auto', display: 'flex', justifyContent: 'center' }}>
          <GitHubCalendar 
            username="amansingh9027595850" 
            colorScheme="dark"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
