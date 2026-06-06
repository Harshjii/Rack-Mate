import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Eye } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/products';
import { useApp } from '../context/AppContext';

export const NewArrivals: React.FC = () => {
  const { toggleWishlist, isInWishlist, addToCart, setQuickViewProduct } = useApp();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  const slideRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const slideLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  // Autoplay effect
  useEffect(() => {
    const autoplayInterval = setInterval(() => {
      if (carouselRef.current) {
        const currentScroll = carouselRef.current.scrollLeft;
        const maxScroll = carouselRef.current.scrollWidth - carouselRef.current.offsetWidth;
        if (currentScroll >= maxScroll - 5) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
      }
    }, 4000);

    return () => clearInterval(autoplayInterval);
  }, []);

  // Duplicate the product array to simulate infinite scroll
  const doubledProducts = [...SAMPLE_PRODUCTS, ...SAMPLE_PRODUCTS];

  return (
    <section id="new-arrivals" style={{ backgroundColor: 'var(--bg-secondary)', overflow: 'hidden' }}>
      <div
        className="new-arrivals-header"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          maxWidth: '1400px',
          margin: '0 auto 40px auto',
        }}
      >
        <div style={{ textAlign: 'left' }}>
          <div className="section-title" style={{ textAlign: 'left', margin: 0 }}>
            New <span>Arrivals</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '10px' }}>
            Check out our latest arrivals and designer launches before they sell out!
          </p>
        </div>

        {/* Carousel controls */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={slideLeft}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-dark)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--secondary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dark)')}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={slideRight}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-dark)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--secondary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dark)')}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Slider viewport */}
      <div
        ref={carouselRef}
        style={{
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          gap: '30px',
          padding: '10px 0 30px 0',
          cursor: 'grab',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
        className="carousel-track"
      >
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          style={{
            display: 'flex',
            gap: '30px',
          }}
        >
          {doubledProducts.map((product, index) => {
            const liked = isInWishlist(product.id);

            return (
              <div
                key={`${product.id}-${index}`}
                style={{
                  width: '280px',
                  flexShrink: 0,
                  borderRadius: '20px',
                  overflow: 'hidden',
                  backgroundColor: '#fff',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.02)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  scrollSnapAlign: 'start',
                }}
                className="slider-card"
              >
                {/* Image */}
                <div style={{ position: 'relative', height: '350px', overflow: 'hidden' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                    }}
                    className="slider-card-img"
                  />

                  {/* Actions overlay */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      backgroundColor: 'rgba(0,0,0,0.15)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '12px',
                      zIndex: 2,
                    }}
                    className="slider-hover-overlay"
                  >
                    <button
                      onClick={() => setQuickViewProduct(product)}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        backgroundColor: '#fff',
                        color: 'var(--text-dark)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                      }}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => addToCart(product, 'M', 1)}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                      }}
                    >
                      <ShoppingBag size={16} />
                    </button>
                  </div>

                  {/* Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    style={{
                      position: 'absolute',
                      top: '15px',
                      right: '15px',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: liked ? 'var(--secondary)' : 'var(--text-dark)',
                      zIndex: 3,
                    }}
                  >
                    <Heart size={16} fill={liked ? 'var(--secondary)' : 'none'} />
                  </button>
                </div>

                {/* Details */}
                <div style={{ padding: '20px' }}>
                  <span style={{ textTransform: 'uppercase', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    {product.category}
                  </span>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {product.name}
                  </h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--secondary)' }}>
                        ₹{product.salePrice.toLocaleString('en-IN')}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: '6px' }}>
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product, 'M', 1)}
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-dark)',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                      className="slider-add-btn"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .carousel-track::-webkit-scrollbar {
          display: none;
        }
        .carousel-track {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .slider-card:hover .slider-card-img {
          transform: scale(1.05);
        }
        .slider-card:hover .slider-hover-overlay {
          opacity: 1 !important;
        }
        .slider-add-btn:hover {
          background-color: var(--secondary) !important;
          color: white !important;
        }
        @media (max-width: 768px) {
          .new-arrivals-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 15px !important;
            margin-bottom: 25px !important;
          }
          .new-arrivals-header > div:last-child {
            display: none !important;
          }
        }
      `}} />
    </section>
  );
};
