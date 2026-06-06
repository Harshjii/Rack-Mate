import { Mail, Phone, MapPin, MessageSquare, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="footer-section"
      style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'rgba(255,255,255,0.7)',
        padding: '80px 8% 40px 8%',
        position: 'relative',
        fontSize: '0.9rem',
      }}
    >
      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className="footer-scroll-top"
        style={{
          position: 'absolute',
          top: '-24px',
          right: '8%',
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          backgroundColor: 'var(--primary)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 20px rgba(245, 158, 11, 0.3)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--primary-hover)')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--primary)')}
      >
        <ArrowUp size={20} />
      </button>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '40px',
          maxWidth: '1400px',
          margin: '0 auto 60px auto',
        }}
      >
        {/* Brand Block */}
        <div>
          <img
            src="/logo.png"
            alt="Rack Mate Logo"
            style={{
              height: '40px',
              objectFit: 'contain',
              marginBottom: '20px',
              filter: 'brightness(10)', // make logo fit dark theme
            }}
          />
          <p style={{ lineHeight: '1.6', marginBottom: '25px', color: 'rgba(255,255,255,0.55)' }}>
            Rack Mate is a premium women's fashion house celebrating elegant silhouettes, curated prints, and modern cuts tailored with timeless ethnic curves.
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.06)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--secondary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)';
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.06)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#25D366'; // WhatsApp color
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)';
              }}
            >
              <MessageSquare size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{
              color: 'white',
              fontFamily: 'var(--font-headings)',
              fontSize: '1.2rem',
              fontWeight: 600,
              marginBottom: '20px',
            }}
          >
            Quick Links
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#home" className="footer-link">Home</a></li>
            <li><a href="#shop" className="footer-link">Shop Collection</a></li>
            <li><a href="#new-arrivals" className="footer-link">New Arrivals</a></li>
          </ul>
        </div>

        {/* Shop Categories */}
        <div>
          <h4
            style={{
              color: 'white',
              fontFamily: 'var(--font-headings)',
              fontSize: '1.2rem',
              fontWeight: 600,
              marginBottom: '20px',
            }}
          >
            Shop Categories
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#shop" className="footer-link">Cotton Kurtis</a></li>
            <li><a href="#shop" className="footer-link">Printed Kurtis</a></li>
            <li><a href="#shop" className="footer-link">Anarkali Kurtis</a></li>
            <li><a href="#shop" className="footer-link">Office Wear</a></li>
            <li><a href="#shop" className="footer-link">Designer Collection</a></li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4
            style={{
              color: 'white',
              fontFamily: 'var(--font-headings)',
              fontSize: '1.2rem',
              fontWeight: 600,
              marginBottom: '20px',
            }}
          >
            Contact Details
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <MapPin size={18} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
              <span>102 Fashion Heights, Bandra West, Mumbai, MH - 400050</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Phone size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
              <span>+91 98765 43210</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
              <span>care@rackmate.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Dividers */}
      <div
        className="footer-bottom-row"
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)' }}>
          © {new Date().getFullYear()} Rack Mate Fashion. All rights reserved. Crafted with Love.
        </span>

        {/* Payment stamp logos */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {['Visa', 'Mastercard', 'UPI', 'NetBanking'].map((pay) => (
            <span
              key={pay}
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '4px 10px',
                borderRadius: '4px',
              }}
            >
              {pay}
            </span>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .footer-link {
          transition: color 0.2s ease, padding-left 0.2s ease;
        }
        .footer-link:hover {
          color: var(--primary) !important;
          padding-left: 4px;
        }
        @media (max-width: 768px) {
          .footer-section {
            padding: 60px 5% 30px 5% !important;
          }
          .footer-scroll-top {
            right: 5% !important;
          }
          .footer-bottom-row {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 15px !important;
          }
        }
      `}} />
    </footer>
  );
};
