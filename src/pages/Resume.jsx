import { Download, Briefcase, GraduationCap } from 'lucide-react';

const Resume = () => {
  const experience = [
    {
      role: 'Python Intern',
      company: 'Self-Directed Projects',
      period: 'Aug 2023 - Present',
      description: 'Built multiple Python projects including Tic Tac Toe and Snake Game, demonstrating logic building and problem-solving skills. Gained practical experience in Python programming, game development, and turning ideas into working applications.'
    }
  ];

  const education = [
    {
      degree: 'B.Tech, Computer Science and Engineering',
      institution: 'COER University (Roorkee, India)',
      period: 'Aug 2023 - July 2027',
      description: 'Focusing on computer science fundamentals, data structures, algorithms, and full-stack MERN development.'
    },
    {
      degree: 'Senior Secondary (Class XII)',
      institution: 'Diksha Rising Stars Public School (Haridwar, India)',
      period: '2022 - 2023',
      description: 'Completed secondary education with physics, chemistry, and mathematics.'
    }
  ];

  return (
    <div className="container section">
      <div className="animate-fade-in resume-header">
        <h2 className="section-title" style={{ marginBottom: 0 }}>My <span className="gradient-text">Resume</span></h2>
        <a href="/Aman_Singh_Resume.pdf" download="Aman_Singh_Resume.pdf" className="btn btn-primary">
          <Download size={20} /> Download PDF
        </a>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        
        {/* Experience Section */}
        <div className="animate-fade-in delay-100">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <Briefcase size={28} className="gradient-text" />
            <h3 style={{ fontSize: '1.75rem' }}>Experience</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {experience.map((exp, index) => (
              <div key={index} className="glass resume-card">
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{exp.role}</h4>
                <div className="resume-item-header">
                  <span>{exp.company}</span>
                  <span>{exp.period}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)' }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Education Section */}
        <div className="animate-fade-in delay-200">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <GraduationCap size={28} className="gradient-text" />
            <h3 style={{ fontSize: '1.75rem' }}>Education</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {education.map((edu, index) => (
              <div key={index} className="glass resume-card">
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{edu.degree}</h4>
                <div className="resume-item-header">
                  <span>{edu.institution}</span>
                  <span>{edu.period}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)' }}>{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
        </div>

      <div className="animate-fade-in delay-300 resume-preview-wrapper" style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.75rem', marginBottom: '2rem' }}>Resume <span className="gradient-text">Preview</span></h3>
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
          Download the PDF to view my complete experience, education, and credentials.
        </p>
        <a href="/Aman_Singh_Resume.pdf" download="Aman_Singh_Resume.pdf" className="btn btn-primary" style={{ width: '100%', maxWidth: '280px' }}>
          Download PDF
        </a>
      </div>
    </div>
  );
};

export default Resume;
