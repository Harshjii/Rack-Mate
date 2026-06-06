import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/products';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mouse Parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 150 };
  const cardRotateX = useSpring(useTransform(mouseY, [-300, 300], [15, -15]), springConfig);
  const cardRotateY = useSpring(useTransform(mouseX, [-300, 300], [-15, 15]), springConfig);
  const bgTranslateX = useSpring(useTransform(mouseX, [-300, 300], [-30, 30]), springConfig);
  const bgTranslateY = useSpring(useTransform(mouseY, [-300, 300], [-30, 30]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left - rect.width / 2;
    const y = touch.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleTouchEnd = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Gyroscope Parallax Orientation Animation on mobile
  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      // Map gamma (-20 to 20 deg) to mouseX (-300 to 300)
      const x = Math.max(-20, Math.min(20, e.gamma)) * 15;
      // Map beta (15 to 55 deg) to mouseY (-300 to 300)
      const y = Math.max(-20, Math.min(20, e.beta - 35)) * 15;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [mouseX, mouseY]);

  // Canvas Fabric Wave Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Wave parameters representing floating fabric
    let phase = 0;
    const waveCount = 3;
    const colors = [
      'rgba(245, 158, 11, 0.08)',  // Gold
      'rgba(255, 45, 85, 0.06)',   // Pink
      'rgba(250, 246, 240, 0.12)',  // Beige
    ];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw waves
      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();
        const amplitude = 40 + i * 20;
        const frequency = 0.0015 + i * 0.0005;

        ctx.strokeStyle = colors[i];
        ctx.lineWidth = 3 - i * 0.5;

        // Gradient color paths
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        if (i % 2 === 0) {
          gradient.addColorStop(0, 'rgba(245, 158, 11, 0.01)');
          gradient.addColorStop(0.5, colors[i]);
          gradient.addColorStop(1, 'rgba(255, 45, 85, 0.01)');
        } else {
          gradient.addColorStop(0, 'rgba(255, 45, 85, 0.01)');
          gradient.addColorStop(0.5, colors[i]);
          gradient.addColorStop(1, 'rgba(245, 158, 11, 0.01)');
        }
        ctx.strokeStyle = gradient;

        for (let x = 0; x < width; x += 5) {
          const y =
            height * 0.5 +
            Math.sin(x * frequency + phase * (1 + i * 0.2)) * amplitude +
            Math.cos(x * 0.0008 - phase * 0.5) * (amplitude * 0.6);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      phase += 0.01;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Use products to display inside 3D floaters
  const floatingProducts = [SAMPLE_PRODUCTS[0], SAMPLE_PRODUCTS[3], SAMPLE_PRODUCTS[5]];

  return (
    <section
      id="home"
      className="hero-section"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '0 8%',
        position: 'relative',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      {/* Fabric wave canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Floating lighting overlays */}
      <motion.div
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
          zIndex: 1,
          x: bgTranslateX,
          y: bgTranslateY,
        }}
      />
      <motion.div
        style={{
          position: 'absolute',
          bottom: '15%',
          right: '15%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 45, 85, 0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
          zIndex: 1,
          x: useTransform(mouseX, (val) => -val * 0.1),
          y: useTransform(mouseY, (val) => -val * 0.1),
        }}
      />

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          animate={{
            y: [0, -40, 0],
            x: [0, Math.sin(i) * 30, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            width: `${10 + i * 8}px`,
            height: `${10 + i * 8}px`,
            top: `${20 + i * 12}%`,
            left: `${15 + i * 14}%`,
            backgroundColor: i % 2 === 0 ? 'var(--primary)' : 'var(--secondary)',
          }}
        />
      ))}

      {/* Hero Grid Container */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '40px',
          alignItems: 'center',
          width: '100%',
          zIndex: 5,
        }}
        className="hero-grid"
      >
        {/* Left column: Headings */}
        <div style={{ textAlign: 'left' }}>
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontFamily: 'var(--font-headings)',
              fontSize: '3.8rem',
              fontWeight: 800,
              color: 'var(--text-dark)',
              lineHeight: '1.15',
              marginBottom: '20px',
            }}
          >
            Discover Elegant Kurtis That <span style={{ color: 'var(--secondary)' }}>Define</span> Your Style
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              lineHeight: '1.65',
              marginBottom: '40px',
              maxWidth: '550px',
            }}
          >
            Premium ethnic wear crafted for modern women. Experience ultimate comfort, exquisite elegance, and timeless fashion curves.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}
          >
            <a href="#shop" className="btn-secondary" style={{ padding: '14px 32px' }}>
              Shop Collection <ArrowRight size={16} />
            </a>
            <a href="#new-arrivals" className="btn-glass" style={{ color: 'var(--text-dark)', borderColor: 'rgba(0,0,0,0.15)', padding: '14px 32px' }}>
              Explore New Arrivals
            </a>
          </motion.div>
        </div>

        {/* Right column: 3D floating kurti cards rotating slowly */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{
            position: 'relative',
            height: '500px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '1000px',
          }}
          className="hero-cards-container"
        >
          {/* Main 3D Card Stack */}
          <motion.div
            style={{
              position: 'relative',
              width: '280px',
              height: '380px',
              transformStyle: 'preserve-3d',
              rotateX: cardRotateX,
              rotateY: cardRotateY,
            }}
          >
            {floatingProducts.map((product, idx) => {
              // Floating offsets
              const floats = [
                { yRange: [0, -10, 0], delay: 0, rotate: -6, left: '-40px', zIndex: 2 },
                { yRange: [-5, 5, -5], delay: 1, rotate: 6, left: '60px', zIndex: 1 },
                { yRange: [5, -5, 5], delay: 2, rotate: 0, left: '10px', zIndex: 3 },
              ];
              const conf = floats[idx];

              return (
                <motion.div
                  key={product.id}
                  animate={{
                    y: conf.yRange,
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: conf.delay,
                  }}
                  style={{
                    position: 'absolute',
                    width: '220px',
                    height: '290px',
                    left: conf.left,
                    top: idx === 1 ? '70px' : idx === 0 ? '-30px' : '20px',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
                    border: '1.5px solid rgba(255,255,255,0.7)',
                    transform: `rotate(${conf.rotate}deg)`,
                    transformStyle: 'preserve-3d',
                    zIndex: conf.zIndex,
                    cursor: 'pointer',
                  }}
                  whileHover={{
                    scale: 1.05,
                    rotate: conf.rotate + (idx === 0 ? -2 : 2),
                    boxShadow: '0 30px 60px rgba(255, 45, 85, 0.15)',
                    transition: { duration: 0.3 },
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: '100%',
                      padding: '16px',
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                      color: 'white',
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>{product.category}</span>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '2px' }}>{product.name}</h4>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Smooth Scroll Indicator */}
      <motion.div
        className="hero-scroll-indicator"
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        style={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          zIndex: 5,
        }}
      >
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '2px', textTransform: 'uppercase' }}>
          Scroll Down
        </span>
        <div
          style={{
            width: '20px',
            height: '35px',
            borderRadius: '10px',
            border: '2px solid var(--text-muted)',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '4px',
              height: '8px',
              borderRadius: '2px',
              backgroundColor: 'var(--secondary)',
              position: 'absolute',
              top: '6px',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          />
        </div>
      </motion.div>

      {/* Style overrides for responsive layout */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 960px) {
          .hero-section {
            height: 100vh !important;
            height: 100dvh !important;
            padding: 80px 5% 40px 5% !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            align-items: center !important;
          }
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            align-items: center !important;
            gap: 20px !important;
            width: 100% !important;
          }
          .hero-grid > div {
            text-align: center !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          h1 {
            font-size: 2.2rem !important;
            margin-bottom: 12px !important;
            text-align: center !important;
          }
          .hero-section p {
            font-size: 0.95rem !important;
            margin-bottom: 24px !important;
            max-width: 450px !important;
            text-align: center !important;
          }
          .hero-cards-container {
            height: 260px !important;
            transform: scale(0.65) !important;
            margin-top: 0px !important;
            margin-bottom: 0px !important;
          }
          .hero-scroll-indicator {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .hero-section {
            padding-top: 70px !important;
          }
          .hero-section .btn-secondary,
          .hero-section .btn-glass {
            width: 100% !important;
            justify-content: center !important;
            padding: 10px 24px !important;
            font-size: 0.9rem !important;
          }
        }
        @media (max-width: 480px) {
          h1 {
            font-size: 1.8rem !important;
            line-height: 1.25 !important;
          }
          .hero-section p {
            font-size: 0.9rem !important;
            margin-bottom: 16px !important;
          }
          .hero-cards-container {
            transform: scale(0.5) !important;
            height: 200px !important;
          }
        }
        @media (max-width: 380px) {
          h1 {
            font-size: 1.6rem !important;
          }
          .hero-cards-container {
            transform: scale(0.42) !important;
            height: 160px !important;
          }
        }
        @media (max-height: 650px) and (max-width: 960px) {
          .hero-section {
            height: auto !important;
            padding-bottom: 40px !important;
          }
        }
      `}} />
    </section>
  );
};
