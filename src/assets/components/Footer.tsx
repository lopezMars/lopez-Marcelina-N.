import { type CSSProperties, type FC } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: FC = () => {
  const footerStyle: CSSProperties = {
    backgroundColor: '#1a1a2e',
    color: 'white',
    padding: '40px 0',
  };

  const containerStyle: CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    textAlign: 'center',
  };

  const socialLinksStyle: CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '20px',
  };

  const linkStyle: CSSProperties = {
    color: 'white',
    transition: 'all 0.3s',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    textDecoration: 'none',
  };

  const copyrightStyle: CSSProperties = {
    color: 'rgba(255,255,255,0.7)',
    marginTop: '20px',
    fontSize: '0.875rem',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={socialLinksStyle}>
          <a
            href="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#667eea')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'white')}
          >
            <Github size={20} />
          </a>
          <a
            href="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#667eea')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'white')}
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#667eea')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'white')}
          >
            <Mail size={20} />
          </a>
        </div>
        <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
          Made with by Marcelina Lopez
        </p>
        <p style={copyrightStyle}>
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;