import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'AI Chatbot -- Conversational Assistant',
      description: 'A full-stack, AI-powered conversational agent capable of understanding, analyzing, and responding to user queries in real-time. Integrated OpenAI API/NLP models with custom Express backend and MongoDB schemas for conversation persistence.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI API'],
      github: 'https://github.com/amansingh9027595850/Ai-Chatbot',
      live: 'https://v0-ai-assistant-for-tasks-henna.vercel.app/'
    },
    {
      title: 'DigiSwarm -- Agency Web Portal',
      description: 'The official agency web platform for DigiSwarm, delivering interactive UI components, intuitive navigation, responsive multi-section layouts, and configured SEO metadata for enhanced organic visibility.',
      tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
      github: 'https://github.com/amansingh9027595850/DigiSwarm-V1',
      live: 'https://digi-swarm-v1.vercel.app/'
    },
    {
      title: 'Live Contest Tracker',
      description: 'Engineered a web application that consolidates and tracks competitive programming contest schedules from platforms like LeetCode, CodeChef, and Codeforces in real-time with background schedulers.',
      tech: ['React', 'Node.js', 'Express', 'REST APIs', 'CSS'],
      github: 'https://github.com/amansingh9027595850/ContestUpdates',
      live: 'https://amansingh9027595850.github.io/ContestUpdates/'
    },
    {
      title: 'Student Mark Management System',
      description: 'A centralized academic record platform for instructors to record, track, and analyze student grading metrics. Features secure CRUD REST APIs and interactive performance indicator dashboards.',
      tech: ['Node.js', 'Express', 'MongoDB', 'HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/amansingh9027595850',
      live: null
    },
    {
      title: 'CashiFy',
      description: 'ReValuate is a premium, high-fidelity single-page web application designed to estimate realistic buyback prices for smartphones in India, modeled after the valuation factors used by platforms like Cashify.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Valuation Engine'],
      github: 'https://github.com/amansingh9027595850/CashiFy',
      live: 'https://cashi-fy.vercel.app/'
    },
    {
      title: 'Yogsutra-Yogshala',
      description: 'A high-end wellness sanctuary website focusing on authentic Yoga Science, breathwork, and deep spiritual connections. Features beautiful animations and responsive interfaces.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      github: 'https://github.com/amansingh9027595850/Yogsutra-Yogshala',
      live: 'https://www.yogsutrayogshala.com/'
    },
    {
      title: 'MasalaClub',
      description: 'A local grocery store and cafe community website. Offers convenience and clean layouts for Haladapani, Gopeshwar customers to view menu items and grocery availability.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/amansingh9027595850/MasalaClub',
      live: 'https://www.masalaclub.co.in/'
    },
    {
      title: 'Roshni Foundation',
      description: 'Official website for Roshni Foundation Nasha Mukti Kendra & Rehabilitation Centre, featuring a contact form integrated with FormSubmit.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'FormSubmit'],
      github: 'https://github.com/amansingh9027595850/Roshni',
      live: 'https://www.roshninashamuktikendra.com/'
    },
    {
      title: 'TODO-LIST',
      description: 'A clean and responsive To-Do List application to manage tasks, featuring persistent data storage using local storage.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
      github: 'https://github.com/amansingh9027595850/TODO-LIST',
      live: 'https://amansingh9027595850.github.io/TODO-LIST/'
    },
    {
      title: 'Currency_Converter',
      description: 'A dynamic web utility to convert currencies in real-time, fetching live exchange rates from a public API.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
      github: 'https://github.com/amansingh9027595850/Currency_Converter',
      live: 'https://amansingh9027595850.github.io/Currency_Converter/'
    }
  ];

  return (
    <div className="container section">
      <h2 className="section-title animate-fade-in">My <span className="gradient-text">Projects</span></h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {projects.map((project, index) => (
          <div key={index} className={`glass project-card animate-fade-in delay-${Math.min((index + 1) * 100, 400)}`} style={{ display: 'flex', flexDirection: 'column' }}
               onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
               onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flex: 1 }}>
              {project.description}
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {project.tech.map((tech, i) => (
                <span key={i} style={{ padding: '0.25rem 0.75rem', background: 'var(--surface)', borderRadius: '2rem', fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="project-buttons">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', flex: 1 }}>
                <FaGithub size={16} /> Code
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', flex: 1 }}>
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <a href="https://github.com/amansingh9027595850" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          View More on GitHub <FaGithub size={20} style={{ marginLeft: '0.5rem' }} />
        </a>
      </div>
    </div>
  );
};

export default Projects;
