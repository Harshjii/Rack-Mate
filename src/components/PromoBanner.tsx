import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export const PromoBanner: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bannerRef.current) return;
      const rect = bannerRef.current.getBoundingClientRect();
      const top = rect.top;
      // scroll position relative to banner entrance
      if (top < window.innerHeight && top > -rect.height) {
        setScrollY(window.pageYOffset || document.documentElement.scrollTop);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // background image parallax translateY
  const bgTranslateY = (scrollY * 0.12) % 100;

  return (
    <div
      ref={bannerRef}
      className="promo-banner-container"
      style={{
        position: 'relative',
        height: '460px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1F2937', // luxury deep charcoal fallback
      }}
    >
      {/* Background Image (Parallax) */}
      <div
        style={{
          position: 'absolute',
          top: '-50px',
          left: 0,
          width: '100%',
          height: 'calc(100% + 100px)',
          backgroundImage: 'url("/products/festive_anarkali.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
          transform: `translateY(${bgTranslateY}px)`,
          transition: 'transform 0.1s ease-out',
          zIndex: 1,
        }}
      />

      {/* Dark gradient overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, rgba(31,41,55,0.95) 0%, rgba(31,41,55,0.7) 50%, rgba(31,41,55,0.95) 100%)',
          zIndex: 2,
        }}
      />

      {/* Floating Fabric Curves (SVGs floating slowly in wind) */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none', zIndex: 3 }}>
        {/* Soft fabric wave left */}
        <svg
          style={{
            position: 'absolute',
            left: '-10%',
            top: '10%',
            width: '400px',
            opacity: 0.12,
            animation: 'floatFabricLeft 15s infinite ease-in-out',
          }}
          viewBox="0 0 200 200"
          fill="none"
        >
          <path d="M 0 60 C 50 120, 100 0, 200 80 L 200 200 L 0 200 Z" fill="var(--primary)" />
        </svg>

        {/* Soft fabric wave right */}
        <svg
          style={{
            position: 'absolute',
            right: '-10%',
            bottom: '10%',
            width: '450px',
            opacity: 0.1,
            animation: 'floatFabricRight 18s infinite ease-in-out',
          }}
          viewBox="0 0 200 200"
          fill="none"
        >
          <path d="M 0 120 C 80 40, 120 180, 200 60 L 200 200 L 0 200 Z" fill="var(--secondary)" />
        </svg>
      </div>

      {/* Content panel */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'relative',
          zIndex: 4,
          textAlign: 'center',
          color: 'white',
          padding: '0 24px',
          maxWidth: '800px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--primary)',
            fontSize: '0.9rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            marginBottom: '20px',
          }}
        >
          <Sparkles size={16} /> Exclusive Seasonal Offer
        </div>
        
        <h2
          style={{
            fontFamily: 'var(--font-headings)',
            fontSize: '3.6rem',
            fontWeight: 800,
            marginBottom: '20px',
            lineHeight: '1.2',
          }}
        >
          Flat 30% OFF On New Collection
        </h2>
        
        <p
          style={{
            fontSize: '1.05rem',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '35px',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: '1.6',
          }}
        >
          Upgrade your ethnic wardrobe with our luxurious designer kurtis. Experience fine cotton weaves, bespoke motifs, and modern styling.
        </p>

        <a href="#shop" className="btn-secondary" style={{ padding: '16px 36px', fontSize: '1rem' }}>
          Shop Now <ArrowRight size={18} />
        </a>
      </motion.div>

      {/* Fabric movement keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes floatFabricLeft {
          0% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-20px) rotate(3deg) scale(1.05); }
          100% { transform: translateY(0) rotate(0deg) scale(1); }
        }
        @keyframes floatFabricRight {
          0% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(15px) rotate(-4deg) scale(1.03); }
          100% { transform: translateY(0) rotate(0deg) scale(1); }
        }
        @media (max-width: 768px) {
          .promo-banner-container {
            height: auto !important;
            padding: 80px 24px !important;
          }
          .promo-banner-container h2 {
            font-size: 2.2rem !important;
          }
        }
        @media (max-width: 480px) {
          .promo-banner-container {
            padding: 60px 16px !important;
          }
          .promo-banner-container h2 {
            font-size: 1.8rem !important;
          }
        }
      `}} />
    </div>
  );
};
