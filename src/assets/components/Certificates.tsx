import { type CSSProperties, type FC, useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { Certificate } from '../../types';
import { Award, ExternalLink, Calendar, Loader } from 'lucide-react';

const Certificates: FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .order('issue_date', { ascending: false });

      if (error) throw error;
      
      if (!data || data.length === 0) {
        setCertificates(myCertificates);
      } else {
        setCertificates(data);
      }
    } catch (error) {
      console.error('Error fetching certificates:', error);
      setCertificates(myCertificates);
    } finally {
      setLoading(false);
    }
  };

  // Your actual freeCodeCamp certificates
  const myCertificates: Certificate[] = [
    {
      id: 1,
      title: 'Legacy Responsive Web Design',
      issuer: 'freeCodeCamp',
      issue_date: '2024-03-22',
      image_url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400',
      description: 'Successfully completed the Legacy Responsive Web Design V8 Developer Certification representing approximately 300 hours of work.',
      credential_url: 'https://freecodecamp.org/certification/fccc7385138-c253-4466-844c-12bee2d122ef/responsive-web-design'
    },
    {
      id: 2,
      title: 'Front-End Development Libraries',
      issuer: 'freeCodeCamp',
      issue_date: '2025-06-13',
      image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
      description: 'Successfully completed the Front-End Development Libraries V8 Developer Certification representing approximately 300 hours of work.',
      credential_url: 'https://freecodecamp.org/certification/fccc7385138-c253-4466-844c-12bee2d122ef/front-end-development-libraries'
    }
  ];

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
    marginBottom: '15px',
    position: 'relative',
  };

  const subtitleStyle: CSSProperties = {
    textAlign: 'center',
    fontSize: '1.1rem',
    color: '#fbbf24',
    marginBottom: '50px',
    position: 'relative',
  };

  const gridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
    gap: '30px',
    maxWidth: '900px',
    margin: '0 auto',
  };

  const cardStyle: CSSProperties = {
    backgroundColor: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '12px',
    overflow: 'hidden',
    transition: 'all 0.3s',
    cursor: 'pointer',
    border: '1px solid rgba(255,255,255,0.2)',
  };

  const handleCardClick = (url?: string) => {
    if (!url) return;
    window.open(url, '_blank');
  };

  if (loading) {
    return (
      <section style={sectionStyle}>
        <div style={overlayStyle} />
        <div style={{ ...containerStyle, textAlign: 'center' }}>
          <Loader size={40} style={{ animation: 'spin 1s linear infinite', color: 'white' }} />
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </section>
    );
  }

  return (
    <section id="certificates" style={sectionStyle}>
      <div style={overlayStyle} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>freeCodeCamp Certifications</h2>
        <p style={subtitleStyle}>Marcelina N. Lopez | 600+ hours of dedication</p>
        <div style={gridStyle}>
          {certificates.map((cert) => (
            <div
              key={cert.id}
              style={cardStyle}
              onClick={() => handleCardClick(cert.credential_url)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
              }}
            >
              <img
                src={cert.image_url}
                alt={cert.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <Award size={20} style={{ color: '#fbbf24' }} />
                  <h3 style={{ fontSize: '1.2rem', color: 'white' }}>{cert.title}</h3>
                </div>
                <p style={{ color: '#fbbf24', fontWeight: '500', marginBottom: '8px', fontSize: '0.9rem' }}>
                  {cert.issuer}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'rgba(255,255,255,0.8)', fontSize: '0.875rem' }}>
                  <Calendar size={14} />
                  <span>{new Date(cert.issue_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.875rem', lineHeight: 1.5, marginBottom: '15px' }}>
                  {cert.description}
                </p>
                <div style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '8px',
                  color: '#fbbf24',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                }}>
                  <ExternalLink size={14} />
                  <span>Click to verify on freeCodeCamp</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Certificates;