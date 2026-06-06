import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  initials: string;
}

const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Aanya Sharma',
    location: 'Mumbai, IN',
    rating: 5,
    text: 'I ordered the Festive Anarkali Kurti and the quality of the embroidery blew me away. The fit is absolutely perfect, and the fabric feels incredibly premium. Will definitely be purchasing more outfits!',
    initials: 'AS',
  },
  {
    id: '2',
    name: 'Priyanka Patel',
    location: 'Delhi, IN',
    rating: 5,
    text: 'The Floral Cotton Kurti is my absolute favorite summer wear. It is so breathable and comfortable for long office hours. The design is elegant, minimalist, and very stylish.',
    initials: 'PP',
  },
  {
    id: '3',
    name: 'Meera Rao',
    location: 'Bangalore, IN',
    rating: 5,
    text: 'Absolutely in love with the designer kurti. The color scheme is gorgeous and the detailing around the borders is top-notch. Shipping was prompt, and the customer service was highly professional.',
    initials: 'MR',
  },
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  useEffect(() => {
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="section-title">
        Client <span>Testimonials</span>
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '-30px', marginBottom: '60px', fontSize: '1rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
        Read what our beautiful community of modern women has to say about their Rack Mate outfits.
      </p>

      <div
        className="testimonials-container"
        style={{
          position: 'relative',
          maxWidth: '850px',
          margin: '0 auto',
          padding: '20px 40px',
        }}
      >
        {/* Quote Icon watermark */}
        <Quote
          size={120}
          className="testimonials-quote-icon"
          style={{
            position: 'absolute',
            top: '-40px',
            left: '20px',
            color: 'rgba(255, 45, 85, 0.04)',
            zIndex: 1,
          }}
        />

        <div style={{ position: 'relative', zIndex: 5, minHeight: '220px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-panel testimonials-card"
              style={{
                backgroundColor: '#fff',
                padding: '40px',
                borderRadius: '24px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.03)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}
            >
              {/* Star Rating */}
              <div style={{ display: 'flex', gap: '4px', color: '#FBBF24', marginBottom: '20px' }}>
                {[...Array(REVIEWS[activeIndex].rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#FBBF24" stroke="#FBBF24" />
                ))}
              </div>

              {/* Review Text */}
              <p
                className="testimonials-text"
                style={{
                  fontSize: '1.15rem',
                  fontStyle: 'italic',
                  color: 'var(--text-dark)',
                  lineHeight: '1.7',
                  fontFamily: 'var(--font-headings)',
                  marginBottom: '28px',
                }}
              >
                "{REVIEWS[activeIndex].text}"
              </p>

              {/* Customer details */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {/* Profile Badge initials */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '1rem',
                    boxShadow: '0 4px 12px rgba(255, 45, 85, 0.2)',
                  }}
                >
                  {REVIEWS[activeIndex].initials}
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                    {REVIEWS[activeIndex].name}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {REVIEWS[activeIndex].location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel arrows */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '15px',
            marginTop: '30px',
          }}
        >
          <button
            onClick={handlePrev}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-dark)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--secondary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dark)')}
          >
            <ChevronLeft size={18} />
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                style={{
                  width: activeIndex === idx ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: activeIndex === idx ? 'var(--secondary)' : 'rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-dark)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--secondary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dark)')}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Styled overrides for Testimonials responsive layout */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .testimonials-container {
            padding: 20px 0 !important;
          }
          .testimonials-card {
            padding: 24px 20px !important;
          }
          .testimonials-text {
            font-size: 1.0rem !important;
            margin-bottom: 20px !important;
            line-height: 1.6 !important;
          }
          .testimonials-quote-icon {
            width: 70px !important;
            height: 70px !important;
            top: -20px !important;
            left: 5px !important;
          }
        }
      `}} />
    </section>
  );
};
