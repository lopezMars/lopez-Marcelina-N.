import { type CSSProperties, type FC, useEffect, useState } from 'react';
import { Home, User, Award, Mail, Menu, X } from 'lucide-react';

const Navbar: FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleScroll();
    handleResize();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const navbarStyle: CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    transition: 'all 0.3s ease',
    backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.1)',
    backdropFilter: scrolled ? 'none' : 'blur(10px)',
    boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.1)' : 'none',
  };

  const containerStyle: CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '15px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const logoStyle: CSSProperties = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: scrolled ? '#667eea' : 'white',
    textDecoration: 'none',
    transition: 'color 0.3s',
  };

  const desktopNavStyle: CSSProperties = {
    display: 'flex',
    gap: '30px',
    alignItems: 'center',
  };

  const navLinkStyle: CSSProperties = {
    color: scrolled ? '#333' : 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'color 0.3s',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  };

  const mobileMenuButtonStyle: CSSProperties = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: scrolled ? '#333' : 'white',
  };

  const mobileMenuStyle: CSSProperties = {
    position: 'fixed',
    top: '70px',
    right: '20px',
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    minWidth: '200px',
    zIndex: 999,
  };

  const navLinks = [
    { name: 'Home', icon: Home, href: '#home' },
    { name: 'About', icon: User, href: '#about' },
    { name: 'Certificates', icon: Award, href: '#certificates' },
    { name: 'Contact', icon: Mail, href: '#contact' },
  ];

  return (
    <nav style={navbarStyle}>
      <div style={containerStyle}>
        <a href="#home" style={logoStyle}>
          ML
        </a>
        
        {!isMobile ? (
          <div style={desktopNavStyle}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                style={navLinkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#667eea')}
                onMouseLeave={(e) => (e.currentTarget.style.color = scrolled ? '#333' : 'white')}
              >
                <link.icon size={18} />
                <span>{link.name}</span>
              </a>
            ))}
          </div>
        ) : (
          <>
            <button style={mobileMenuButtonStyle} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            {isMenuOpen && (
              <div style={mobileMenuStyle}>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    style={{ ...navLinkStyle, color: '#333', padding: '10px' }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <link.icon size={18} />
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;