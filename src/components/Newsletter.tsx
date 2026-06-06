import React, { useState } from 'react';
import { Send, Check, Sparkles } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 2500);
    }
  };

  return (
    <section
      id="newsletter"
      className="newsletter-section"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        padding: '80px 8%',
      }}
    >
      <div
        className="glass-panel newsletter-glass-card"
        style={{
          maxWidth: '950px',
          margin: '0 auto',
          padding: '60px 40px',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          border: '1.5px solid rgba(255,255,255,0.7)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.03)',
        }}
      >
        {/* Soft decorative background circles */}
        <div
          style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            backgroundColor: 'rgba(245, 158, 11, 0.05)',
            filter: 'blur(20px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-40px',
            left: '-40px',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 45, 85, 0.04)',
            filter: 'blur(30px)',
          }}
        />

        {/* Content wrapper */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            maxWidth: '650px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--secondary)',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '2px',
              marginBottom: '15px',
            }}
          >
            <Sparkles size={14} /> Rack Mate Privileges
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-headings)',
              fontSize: '2.5rem',
              fontWeight: 800,
              color: 'var(--text-dark)',
              marginBottom: '12px',
            }}
          >
            Join The Rack Mate Fashion Club
          </h2>

          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              lineHeight: '1.6',
              marginBottom: '35px',
            }}
          >
            Subscribe to get early access to designer drops, styling lookbooks, and an exclusive <strong style={{ color: 'var(--text-dark)' }}>10% discount</strong> code on your first purchase.
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubscribe}
            className="newsletter-form"
            style={{
              display: 'flex',
              width: '100%',
              backgroundColor: '#fff',
              padding: '6px',
              borderRadius: '40px',
              border: '1.5px solid rgba(0, 0, 0, 0.06)',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.02)',
            }}
          >
            <input
              type="email"
              placeholder="Enter your premium email address..."
              required
              className="newsletter-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1,
                border: 'none',
                backgroundColor: 'transparent',
                padding: '0 24px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.92rem',
                color: 'var(--text-dark)',
              }}
            />

            <button
              type="submit"
              className="btn-secondary newsletter-submit-btn"
              disabled={isSubscribed}
              style={{
                padding: '12px 28px',
                borderRadius: '30px',
                fontSize: '0.9rem',
                height: '46px',
              }}
            >
              {isSubscribed ? (
                <>
                  <Check size={16} /> Subscribed
                </>
              ) : (
                <>
                  Subscribe <Send size={14} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Styled overrides for Newsletter mobile responsiveness */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .newsletter-section {
            padding: 60px 4% !important;
          }
          .newsletter-glass-card {
            padding: 40px 20px !important;
            border-radius: 20px !important;
          }
          .newsletter-glass-card h2 {
            font-size: 1.8rem !important;
          }
          .newsletter-form {
            flex-direction: column !important;
            background-color: transparent !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            gap: 12px !important;
          }
          .newsletter-input {
            width: 100% !important;
            background-color: #fff !important;
            border: 1.5px solid rgba(0, 0, 0, 0.06) !important;
            border-radius: 30px !important;
            height: 48px !important;
            padding: 0 24px !important;
          }
          .newsletter-submit-btn {
            width: 100% !important;
            justify-content: center !important;
            height: 48px !important;
          }
        }
      `}} />
    </section>
  );
};
