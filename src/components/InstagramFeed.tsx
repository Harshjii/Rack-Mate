import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Play } from 'lucide-react';

interface Reel {
  url: string;
  image: string;
  likes: string;
  comments: string;
  caption: string;
}

const REELS: Reel[] = [
  {
    url: 'https://www.instagram.com/p/DLhylixvEZi/',
    image: '/products/floral_cotton.png',
    likes: '12.4K',
    comments: '430',
    caption: 'Styling the Floral Cotton Kurti for casual summer days! 🌸✨ #RackMate #OOTD',
  },
  {
    url: 'https://www.instagram.com/p/DLbtZHbRCf3/',
    image: '/products/festive_anarkali.png',
    likes: '18.9K',
    comments: '680',
    caption: 'Twirling in royalty! Festive Anarkali looks that make heads turn. 💫👑 #AnarkaliLove',
  },
  {
    url: 'https://www.instagram.com/p/DLeSU4bRTx_/',
    image: '/products/designer_party.png',
    likes: '15.2K',
    comments: '512',
    caption: 'Bespoke designs and luxury borders. The Designer Party launch is here. ❤️🔥 #FashionInspo',
  },
  {
    url: 'https://www.instagram.com/p/DJn7MD2R7VN/',
    image: '/products/elegant_pink.png',
    likes: '22.1K',
    comments: '920',
    caption: 'Elegant pink curves tailored to perfection. Experience the comfort! 💕👗 #RackMateStyle',
  },
];

export const InstagramFeed: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll effect (disabled on mobile for better touch swipe UX)
  useEffect(() => {
    if (window.innerWidth <= 768) return;
    const scrollContainer = containerRef.current;
    if (!scrollContainer) return;

    let direction = 1;
    const interval = setInterval(() => {
      const maxScroll = scrollContainer.scrollWidth - scrollContainer.offsetWidth;
      const currentScroll = scrollContainer.scrollLeft;

      if (currentScroll >= maxScroll - 2) {
        direction = -1;
      } else if (currentScroll <= 2) {
        direction = 1;
      }

      scrollContainer.scrollBy({ left: 1.5 * direction, behavior: 'auto' });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="style-inspiration" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="section-title">
        Style <span>Inspiration</span>
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '-30px', marginBottom: '60px', fontSize: '1rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
        Check out our official Instagram Reels for daily styling tips, lookbooks, and customer style guides.
      </p>

      {/* Horizontal Carousel */}
      <div
        ref={containerRef}
        style={{
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          gap: '24px',
          padding: '20px 0 40px 0',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
        className="reels-container"
      >
        {REELS.map((reel, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="instagram-reel-card"
            style={{
              flexShrink: 0,
              width: '290px',
              height: '480px',
              scrollSnapAlign: 'start',
            }}
          >
            {/* Glassmorphic Card Frame */}
            <div
              onClick={() => window.open(reel.url, '_blank')}
              className="glass-panel reel-glass-card"
              style={{
                width: '100%',
                height: '100%',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
                position: 'relative',
              }}
            >
              {/* Media Frame wrapper */}
              <div
                style={{
                  flex: 1,
                  borderRadius: '12px',
                  overflow: 'hidden',
                  position: 'relative',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                <img
                  src={reel.image}
                  alt="Reel Preview"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />

                {/* Instagram Branding badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    color: 'white',
                    padding: '4px 10px',
                    borderRadius: '15px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  }}
                >
                  <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#E1306C' }}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  Reels
                </div>

                {/* Play Icon in center */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.25)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    transition: 'transform 0.3s ease',
                  }}
                  className="reel-play-btn"
                >
                  <Play size={24} fill="white" style={{ marginLeft: '4px' }} />
                </div>

                {/* Stats overlays */}
                <div
                  style={{
                    position: 'absolute',
                    right: '12px',
                    bottom: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    color: 'white',
                    zIndex: 5,
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center' }}>
                      <Heart size={16} fill="white" />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{reel.likes}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center' }}>
                      <MessageCircle size={16} fill="white" />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{reel.comments}</span>
                  </div>
                </div>
              </div>

              {/* Instagram Handle & Caption details */}
              <div style={{ padding: '12px 4px 4px 4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                      color: 'white',
                      fontSize: '0.65rem',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    RM
                  </div>
                  <strong style={{ fontSize: '0.82rem', color: 'var(--text-dark)' }}>rack_mate</strong>
                </div>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {reel.caption}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .reels-container::-webkit-scrollbar {
          display: none;
        }
        .reels-container {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .reel-glass-card {
          transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease;
        }
        .reel-glass-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(225, 48, 108, 0.08) !important;
          border-color: rgba(225, 48, 108, 0.2) !important;
        }
        .reel-glass-card:hover .reel-play-btn {
          transform: translate(-50%, -50%) scale(1.15);
          background-color: var(--secondary) !important;
        }
        .instagram-reel-card {
          flex-shrink: 0 !important;
          width: calc(25% - 18px) !important;
          height: 480px !important;
          scroll-snap-align: start;
        }
        @media (max-width: 1023px) {
          .instagram-reel-card {
            width: calc(50% - 12px) !important;
            height: 440px !important;
          }
        }
        @media (max-width: 767px) {
          .instagram-reel-card {
            width: 100% !important;
            height: 460px !important;
          }
          #style-inspiration {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
          .reels-container {
            gap: 16px !important;
          }
        }
      `}} />
    </section>
  );
};
