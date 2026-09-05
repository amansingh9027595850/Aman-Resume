import { Download, Briefcase, GraduationCap, Code, Award, MapPin, Mail, Phone, ExternalLink, Sparkles, FolderGit2 } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Resume = () => {
  const contactInfo = [
    { icon: <MapPin size={15} />, text: 'Bahadrabad, Haridwar, Uttarakhand, India' },
    { icon: <Mail size={15} />, text: 'singhaman16079@gmail.com', href: 'mailto:singhaman16079@gmail.com' },
    { icon: <Phone size={15} />, text: '+91 9027595850', href: 'tel:9027595850' },
    { icon: <FaLinkedin size={15} />, text: 'LinkedIn', href: 'https://www.linkedin.com/in/aman-singh-5761b02ba' },
    { icon: <FaGithub size={15} />, text: 'GitHub', href: 'https://github.com/amansingh9027595850' }
  ];

  const experience = [
    {
      role: 'Web Development Intern (Offline)',
      company: 'DigiSwarm',
      location: 'Dehradun, India',
      period: 'June 2026 -- Aug. 2026',
      bullets: [
        'Developed and deployed responsive, high-performance web applications for live client projects, including Roshni Foundation, Yogsutra Yogshala, and Bansal Classes Dehradun.',
        'Built a modern React-based Single Page Application (SPA) using Vite for Bansal Classes Dehradun, optimizing component rendering and routing structure.',
        'Designed and implemented custom CSS layouts, smooth navigation page transition overlays, and filterable visual galleries for Roshni Foundation and Yogsutra Yogshala.',
        'Optimized web performance and semantic markup to align with SEO best practices, boosting search ranking visibility for key phrases like "best yoga centre in Dehradun".',
        'Utilized Git and GitHub for version control, conducting modular code commits and configuring automated deployment pipelines to Vercel for live hosting updates.'
      ]
    }
  ];

  const education = [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'COER University',
      location: 'Roorkee, India',
      period: 'Aug. 2023 -- July 2027',
      coursework: 'Object-Oriented Programming, Database Management Systems (DBMS), Operating Systems, Web Development',
      academicFocus: 'Full-Stack Web Development, RESTful Architecture, Algorithm Analysis, and Software Engineering Principles.'
    },
    {
      degree: 'Senior Secondary (Class XII)',
      institution: 'Diksha Rising Stars Public School',
      location: 'Haridwar, India',
      period: '2022 -- 2023',
      description: 'Completed senior secondary education focusing on Science, Mathematics, and Computer Science fundamentals.'
    }
  ];

  const skillCategories = [
    {
      category: 'Languages',
      skills: ['JavaScript (ES6+)', 'Python', 'C', 'C++', 'HTML5', 'CSS3', 'SQL']
    },
    {
      category: 'Frontend',
      skills: ['React.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design']
    },
    {
      category: 'Backend & Databases',
      skills: ['Node.js', 'Express.js', 'RESTful APIs', 'MongoDB', 'MySQL']
    },
    {
      category: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Canva', 'Vercel', 'Netlify']
    },
    {
      category: 'Core Concepts',
      skills: ['Object-Oriented Programming (OOPs)', 'Problem Solving', 'Database Systems', 'Agile']
    }
  ];

  const resumeProjects = [
    {
      title: 'AI Chatbot -- Conversational Assistant',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI API'],
      bullets: [
        'Developed a full-stack, AI-powered conversational agent capable of understanding, analyzing, and responding to user queries in real-time.',
        'Integrated OpenAI API/NLP models with a custom backend to deliver context-aware answers, automating repetitive query workflows.',
        'Built a responsive frontend using React and Tailwind CSS, introducing state management, conversation scrolling, and intuitive UI animations.',
        'Designed MongoDB schemas to persist user chat sessions, conversation histories, and context logs across multiple client sessions.'
      ],
      github: 'https://github.com/amansingh9027595850/Ai-Chatbot',
      live: 'https://v0-ai-assistant-for-tasks-henna.vercel.app/'
    },
    {
      title: 'DigiSwarm -- Agency Web Portal',
      tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
      bullets: [
        'Developed and deployed the official agency web platform for DigiSwarm, delivering interactive UI components and intuitive navigation.',
        'Implemented responsive multi-section layouts, smooth component interactions, and modern design patterns scaling across mobile and desktop devices.',
        'Configured SEO metadata, OpenGraph tags, and analytics integration to improve brand reach and organic visibility.'
      ],
      github: 'https://github.com/amansingh9027595850/DigiSwarm-V1',
      live: 'https://digi-swarm-v1.vercel.app/'
    },
    {
      title: 'Live Contest Tracker',
      tech: ['React', 'Node.js', 'Express', 'REST APIs', 'CSS'],
      bullets: [
        'Engineered a web application that consolidates and tracks competitive programming contest schedules from platforms like LeetCode, CodeChef, and Codeforces in real-time.',
        'Utilized asynchronous data fetching and background schedulers to query external APIs and update the active contest list dynamically.',
        'Implemented user-friendly search, filtering, and status indicators to let users organize contests by duration, platform, and start times.'
      ],
      github: 'https://github.com/amansingh9027595850/ContestUpdates',
      live: 'https://amansingh9027595850.github.io/ContestUpdates/'
    },
    {
      title: 'Student Mark Management System',
      tech: ['Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
      bullets: [
        'Created a centralized academic record platform for instructors to record, track, and analyze student grading metrics.',
        'Designed secure CRUD REST APIs in Express to safely create, read, update, and delete student data, ensuring database consistency.',
        'Built dashboard views with HTML5/CSS3 and JavaScript to visualize performance indicators, simplifying academic oversight.'
      ],
      github: 'https://github.com/amansingh9027595850',
      live: null
    }
  ];

  const additionalDetails = {
    certifications: [
      'Full-Stack Web Development',
      'Modern JavaScript (ES6+)',
      'React.js & Node.js Certifications'
    ],
    softSkills: [
      'Analytical Thinking',
      'Quick Learner',
      'Team Collaboration',
      'Time Management',
      'Agile Workflow'
    ],
    interests: [
      'Full-Stack Development',
      'Open Source Contribution',
      'Competitive Programming',
      'Building Developer Tools'
    ]
  };

  return (
    <div className="container section">
      {/* Header & Download CTA */}
      <div className="animate-fade-in resume-header">
        <div>
          <h2 className="section-title" style={{ marginBottom: '0.5rem', textAlign: 'left' }}>
            My <span className="gradient-text">Resume</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
            Full-Stack Developer • MERN Stack • Web Performance
          </p>
        </div>
        <a href="/Aman_Singh_Resume.pdf" download="Aman_Singh_Resume.pdf" className="btn btn-primary">
          <Download size={20} /> Download PDF
        </a>
      </div>

      {/* Contact Information Bar */}
      <div className="animate-fade-in delay-100 resume-contact-bar">
        {contactInfo.map((item, idx) => (
          item.href ? (
            <a 
              key={idx} 
              href={item.href} 
              target={item.href.startsWith('http') ? '_blank' : undefined} 
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="glass resume-contact-item"
            >
              <span className="gradient-text">{item.icon}</span>
              <span>{item.text}</span>
            </a>
          ) : (
            <div key={idx} className="glass resume-contact-item">
              <span className="gradient-text">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          )
        ))}
      </div>

      {/* Professional Summary */}
      <div className="animate-fade-in delay-100 glass" style={{ padding: '1.75rem 2rem', borderRadius: '1rem', marginBottom: '3rem', borderLeft: '4px solid var(--accent-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <Sparkles size={22} className="gradient-text" />
          <h3 style={{ fontSize: '1.35rem' }}>Professional Summary</h3>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.7' }}>
          Aspiring Full-Stack Developer with foundational knowledge in the <strong style={{ color: 'var(--text-primary)' }}>MERN stack</strong> and hands-on experience building web applications. Enthusiastic about learning modern development practices, optimizing user experiences, and contributing to scalable real-world projects.
        </p>
      </div>

      {/* Experience & Education 2-Column Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem' }}>
        
        {/* Experience Section */}
        <div className="animate-fade-in delay-100">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <Briefcase size={26} className="gradient-text" />
            <h3 style={{ fontSize: '1.6rem' }}>Experience</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {experience.map((exp, index) => (
              <div key={index} className="glass resume-card">
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>{exp.role}</h4>
                <div className="resume-item-header">
                  <span style={{ fontWeight: '600' }}>{exp.company} {exp.location && `• ${exp.location}`}</span>
                  <span>{exp.period}</span>
                </div>
                <ul className="resume-bullet-list">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="resume-bullet-item">{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        {/* Education Section */}
        <div className="animate-fade-in delay-200">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <GraduationCap size={26} className="gradient-text" />
            <h3 style={{ fontSize: '1.6rem' }}>Education</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {education.map((edu, index) => (
              <div key={index} className="glass resume-card">
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>{edu.degree}</h4>
                <div className="resume-item-header">
                  <span style={{ fontWeight: '600' }}>{edu.institution} {edu.location && `(${edu.location})`}</span>
                  <span>{edu.period}</span>
                </div>
                {edu.coursework && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem', lineHeight: '1.5' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Relevant Coursework:</strong> {edu.coursework}
                  </p>
                )}
                {edu.academicFocus && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Academic Focus:</strong> {edu.academicFocus}
                  </p>
                )}
                {edu.description && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technical Skills Categorized */}
      <div className="animate-fade-in delay-200" style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Code size={26} className="gradient-text" />
          <h3 style={{ fontSize: '1.6rem' }}>Technical Skills</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--accent-color)' }}>
                {cat.category}
              </h4>
              <div className="resume-tags">
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="resume-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Projects Highlight */}
      <div className="animate-fade-in delay-200" style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <FolderGit2 size={26} className="gradient-text" />
          <h3 style={{ fontSize: '1.6rem' }}>Key Featured Projects</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {resumeProjects.map((project, idx) => (
            <div key={idx} className="glass resume-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.75rem' }}>
                <h4 style={{ fontSize: '1.2rem' }}>{project.title}</h4>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} aria-label="GitHub repository">
                      <FaGithub size={18} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-color)' }} aria-label="Live Demo">
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <div className="resume-tags" style={{ marginBottom: '1rem' }}>
                {project.tech.map((t, tIdx) => (
                  <span key={tIdx} className="resume-tag" style={{ background: 'rgba(199, 120, 221, 0.1)', borderColor: 'rgba(199, 120, 221, 0.3)', color: 'var(--text-primary)' }}>
                    {t}
                  </span>
                ))}
              </div>

              <ul className="resume-bullet-list" style={{ marginTop: 'auto' }}>
                {project.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="resume-bullet-item">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Details (Certifications, Soft Skills, Interests) */}
      <div className="animate-fade-in delay-200" style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Award size={26} className="gradient-text" />
          <h3 style={{ fontSize: '1.6rem' }}>Additional Details</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {/* Certifications */}
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--accent-color)' }}>
              Certifications & Training
            </h4>
            <ul className="resume-bullet-list">
              {additionalDetails.certifications.map((item, idx) => (
                <li key={idx} className="resume-bullet-item">{item}</li>
              ))}
            </ul>
          </div>

          {/* Soft Skills */}
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--accent-color)' }}>
              Soft Skills
            </h4>
            <div className="resume-tags">
              {additionalDetails.softSkills.map((skill, idx) => (
                <span key={idx} className="resume-tag">{skill}</span>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--accent-color)' }}>
              Interests & Focus
            </h4>
            <div className="resume-tags">
              {additionalDetails.interests.map((interest, idx) => (
                <span key={idx} className="resume-tag">{interest}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Resume PDF Interactive Preview */}
      <div className="animate-fade-in delay-300 resume-preview-wrapper" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '800px', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.75rem', margin: 0 }}>Resume <span className="gradient-text">Preview</span></h3>
          <a href="/Aman_Singh_Resume.pdf" download="Aman_Singh_Resume.pdf" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            <Download size={16} /> Download Copy
          </a>
        </div>
        <div className="glass resume-preview-container">
          <iframe 
            src="/Aman_Singh_Resume.pdf" 
            width="100%" 
            height="100%" 
            style={{ border: 'none', borderRadius: '0.5rem' }} 
            title="Aman Singh Resume"
          />
        </div>
      </div>

      {/* Mobile Download CTA */}
      <div className="mobile-download-cta glass" style={{ flexDirection: 'column', alignItems: 'center', padding: '2rem', borderRadius: '1rem', marginTop: '3rem', textAlign: 'center' }}>
        <Download size={40} className="gradient-text" style={{ marginBottom: '1rem' }} />
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>View Full Resume</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
          Download the PDF to view my complete experience, education, projects, and credentials.
        </p>
        <a href="/Aman_Singh_Resume.pdf" download="Aman_Singh_Resume.pdf" className="btn btn-primary" style={{ width: '100%', maxWidth: '280px' }}>
          Download PDF
        </a>
      </div>
    </div>
  );
};

export default Resume;

