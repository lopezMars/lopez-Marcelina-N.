import { type CSSProperties, type FC } from 'react';
import { Code2, Database, Cloud, Shield, GraduationCap, Laptop } from 'lucide-react';

const About: FC = () => {
  const sectionStyle: CSSProperties = {
    padding: '80px 0',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    position: 'relative',
    overflow: 'hidden',
  };

  const overlayStyle: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="rgba(255,255,255,0.1)" fill-opacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>\')',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'bottom',
    backgroundSize: 'cover',
    opacity: 0.3,
  };

  const containerStyle: CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    position: 'relative',
    zIndex: 2,
  };

  const titleStyle: CSSProperties = {
    textAlign: 'center',
    fontSize: '2.5rem',
    color: 'white',
    marginBottom: '50px',
    position: 'relative',
  };

  const contentStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '50px',
    alignItems: 'center',
  };

  const textStyle: CSSProperties = {
    fontSize: '1.1rem',
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 1.8,
    marginBottom: '20px',
  };

  const featuresGridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
  };

  const featureCardStyle: CSSProperties = {
    padding: '25px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '12px',
    textAlign: 'center',
    transition: 'all 0.3s',
    cursor: 'pointer',
    border: '1px solid rgba(255,255,255,0.2)',
  };

  const features = [
    { icon: GraduationCap, title: 'IT Student', description: '3rd year student passionate about technology.' },
    { icon: Code2, title: 'Web Dev', description: 'Building modern web applications.' },
    { icon: Database, title: 'Databases', description: 'MySQL, PostgreSQL, MongoDB.' },
    { icon: Cloud, title: 'Cloud Skills', description: 'AWS, Cloud fundamentals.' },
    { icon: Shield, title: 'Security', description: 'Cybersecurity basics.' },
    { icon: Laptop, title: 'Tech Enthusiast', description: 'Always learning new tech.' },
  ];

  return (
    <section id="about" style={sectionStyle}>
      <div style={overlayStyle} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>About Me</h2>
        <div style={contentStyle}>
          <div>
            <p style={textStyle}>
              <strong>Hi! I'm Marcelina Lopez</strong> - an IT student dedicated to mastering 
              the art of software development and technology solutions.
            </p>
            <p style={textStyle}>
              As an Information Technology student, I'm building expertise in web development, 
              database management, and system analysis. My goal is to create innovative digital 
              solutions that solve real-world problems.
            </p>
            <p style={textStyle}>
              Currently focusing on full-stack development with React, TypeScript, and Node.js. 
              I enjoy turning complex problems into simple, elegant solutions through code.
            </p>
            <p style={textStyle}>
               <strong>Current Focus:</strong> Advanced web development and building my portfolio with real-world projects.
            </p>
          </div>
          <div style={featuresGridStyle}>
            {features.map((feature, index) => (
              <div
                key={index}
                style={featureCardStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                }}
              >
                <feature.icon size={40} style={{ color: '#fbbf24', marginBottom: '15px' }} />
                <h3 style={{ marginBottom: '10px', color: 'white', fontSize: '1rem' }}>{feature.title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)' }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #about > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;