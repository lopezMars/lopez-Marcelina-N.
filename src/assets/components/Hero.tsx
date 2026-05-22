import { type CSSProperties, type FC, useEffect, useState } from 'react';
import {  Github, Linkedin, Mail } from 'lucide-react';

const Hero: FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const heroStyle: CSSProperties = {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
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
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    textAlign: 'center',
    width: '100%',
    zIndex: 2,
  };

  const avatarStyle: CSSProperties = {
    width: isMobile ? '150px' : '200px',
    height: isMobile ? '150px' : '200px',
    margin: '0 auto 30px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '4px solid white',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
    background: 'white',
  };

  const imageStyle: CSSProperties = {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    objectFit: 'cover',
  };

  const nameStyle: CSSProperties = {
    fontSize: isMobile ? '2.5rem' : '4rem',
    marginBottom: '15px',
    color: 'white',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
  };

  const titleStyle: CSSProperties = {
    fontSize: '1.5rem',
    color: '#fbbf24',
    marginBottom: '20px',
    fontWeight: '500',
  };

  const descriptionStyle: CSSProperties = {
    fontSize: '1.1rem',
    color: 'rgba(255,255,255,0.9)',
    maxWidth: '600px',
    margin: '0 auto 40px',
    lineHeight: 1.6,
  };

  const socialLinkStyle: CSSProperties = {
    color: 'white',
    transition: 'all 0.3s',
    background: 'rgba(255,255,255,0.2)',
    padding: '10px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
  };

  return (
    <section id="home" style={heroStyle}>
      <div style={overlayStyle} />
      <div style={containerStyle}>
        <div style={avatarStyle}>
          <img 
            src="/profile.png.jpeg" 
            alt="Marcelina Lopez"
            style={imageStyle}
          />
        </div>
        
        <h1 style={nameStyle}>
          Marcelina Lopez
        </h1>
        
        <p style={titleStyle}>
          IT Student 
        </p>
        
        <p style={descriptionStyle}>
          Passionate about creating elegant, user-friendly web applications with modern technologies.
          Building digital solutions that make a difference.
        </p>
        
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <a 
            href="#" 
            style={socialLinkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <Github size={20} />
          </a>
          <a 
            href="#" 
            style={socialLinkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <Linkedin size={20} />
          </a>
          <a 
            href="#" 
            style={socialLinkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(10px);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;