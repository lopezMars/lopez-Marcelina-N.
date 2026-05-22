import { type CSSProperties, type FC, useState, type ChangeEvent, type FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import { Send, CheckCircle, AlertCircle, Mail, Phone, MapPin, Loader } from 'lucide-react';
import type { Message } from '../../types';

const Contact: FC = () => {
  const [formData, setFormData] = useState<Message>({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');

    try {
      const { error } = await supabase.from('messages').insert([formData]);
      if (error) throw error;
      
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    } finally {
      setLoading(false);
    }
  };

  const sectionStyle: CSSProperties = {
    padding: '80px 0',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  };

  const containerStyle: CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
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
    backgroundColor: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
  };

  const infoStyle: CSSProperties = {
    padding: '40px',
    backgroundColor: '#f8f9fa',
  };

  const formStyle: CSSProperties = {
    padding: '40px',
  };

  const contactInfo = [
    { icon: Mail, text: 'marcelina.lopez@email.com', href: 'mailto:marcelina.lopez@email.com' },
    { icon: Phone, text: '0916562123', href: 'tel:+15551234567' },
    { icon: MapPin, text: 'Mabinay Negros Oriental', href: '#' },
  ];

  return (
    <section id="contact" style={sectionStyle}>
      <div style={containerStyle}>
        <h2 style={titleStyle}>Get In Touch</h2>
        <div style={contentStyle}>
          <div style={infoStyle}>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', color: '#333' }}>Let's Talk</h3>
            <p style={{ color: '#666', marginBottom: '30px', lineHeight: 1.6 }}>
              I'm always interested in hearing about new opportunities, collaborations, or just having a chat.
              Feel free to reach out!
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    textDecoration: 'none',
                    color: '#666',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#667eea';
                    e.currentTarget.style.transform = 'translateX(5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#666';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <item.icon size={24} style={{ color: '#667eea' }} />
                  <span>{item.text}</span>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} style={formStyle}>
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="name" style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#667eea')}
                placeholder="Your name"
              />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#667eea')}
                placeholder="your@email.com"
              />
            </div>
            
            <div style={{ marginBottom: '25px' }}>
              <label htmlFor="message" style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                  transition: 'border-color 0.3s',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#667eea')}
                placeholder="Your message..."
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'transform 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              {loading ? (
                <Loader size={20} style={{ animation: 'spin 1s linear infinite' }} />
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Message</span>
                </>
              )}
            </button>
            
            {status === 'success' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '15px', padding: '10px', background: '#d4edda', color: '#155724', borderRadius: '8px' }}>
                <CheckCircle size={18} />
                <span>Message sent successfully!</span>
              </div>
            )}
            
            {status === 'error' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '15px', padding: '10px', background: '#f8d7da', color: '#721c24', borderRadius: '8px' }}>
                <AlertCircle size={18} />
                <span>Failed to send message. Please try again.</span>
              </div>
            )}
          </form>
        </div>
      </div>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          #contact > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;