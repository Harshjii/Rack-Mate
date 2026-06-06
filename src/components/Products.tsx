import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_PRODUCTS } from '../data/products';

export const Products: React.FC = () => {
  const { toggleWishlist, isInWishlist, addToCart, setQuickViewProduct } = useApp();
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Cotton Kurtis', 'Printed Kurtis', 'Anarkali Kurtis', 'Office Wear', 'Designer Kurtis'];

  const filteredProducts = activeFilter === 'All'
    ? SAMPLE_PRODUCTS
    : SAMPLE_PRODUCTS.filter(p => p.category === activeFilter);

  return (
    <section id="shop" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="section-title">
        Our Exclusive <span>Collection</span>
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '-30px', marginBottom: '40px', fontSize: '1rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
        Discover our stunning range of premium women's kurtis, carefully tailored using rich colors and fabrics for a gorgeous silhouette.
      </p>

      {/* Filter Bar */}
      <div
        className="filter-bar"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '50px',
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            style={{
              padding: '10px 24px',
              borderRadius: '30px',
              fontSize: '0.88rem',
              fontWeight: 600,
              border: '1.5px solid',
              borderColor: activeFilter === cat ? 'var(--secondary)' : 'rgba(0,0,0,0.06)',
              backgroundColor: activeFilter === cat ? 'var(--secondary)' : 'transparent',
              color: activeFilter === cat ? '#fff' : 'var(--text-dark)',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <motion.div
        layout
        className="products-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '40px 30px',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        {filteredProducts.map((product) => {
          const liked = isInWishlist(product.id);

          return (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                backgroundColor: '#fff',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.02)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease',
              }}
              className="product-card"
              onClick={() => setQuickViewProduct(product)}
            >
              {/* Product Image & Badges */}
              <div
                className="product-card-img-wrapper"
                style={{
                  position: 'relative',
                  height: '360px',
                  backgroundColor: 'var(--bg-secondary)',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                  }}
                  className="product-img"
                />

                {/* Discount Badge */}
                {product.discount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '15px',
                      left: '15px',
                      backgroundColor: 'var(--secondary)',
                      color: 'white',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      zIndex: 3,
                    }}
                  >
                    -{product.discount}% OFF
                  </span>
                )}

                {/* Action Hover overlay */}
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
                  className="hover-overlay"
                >
                  {/* Quick View Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuickViewProduct(product);
                    }}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      backgroundColor: '#fff',
                      color: 'var(--text-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    }}
                    className="hover-action-btn"
                  >
                    <Eye size={18} />
                  </button>

                  {/* Add to Cart Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product, 'M', 1);
                    }}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    }}
                    className="hover-action-btn"
                  >
                    <ShoppingBag size={18} />
                  </button>
                </div>

                {/* Wishlist Button (Always visible on corner) */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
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
                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                  }}
                >
                  <Heart size={16} fill={liked ? 'var(--secondary)' : 'none'} />
                </button>
              </div>

              {/* Product Information */}
              <div className="product-card-info" style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span
                  style={{
                    textTransform: 'uppercase',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    fontWeight: 600,
                    marginBottom: '4px',
                  }}
                >
                  {product.category}
                </span>
                
                <h4
                  style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--text-dark)',
                    marginBottom: '8px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {product.name}
                </h4>

                {/* Star rating */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', color: '#FBBF24' }}>
                    <Star size={12} fill="#FBBF24" stroke="#FBBF24" />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)' }}>{product.rating}</span>
                </div>

                {/* Pricing & Quick Add */}
                <div
                  className="product-price-container"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 'auto',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--secondary)' }}>
                      ₹{product.salePrice.toLocaleString('en-IN')}
                    </span>
                    <span
                      style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                        textDecoration: 'line-through',
                        marginLeft: '8px',
                      }}
                    >
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product, 'M', 1);
                    }}
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-dark)',
                      padding: '8px 14px',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                    className="add-to-cart-btn"
                  >
                    Add
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Styled overrides for product card animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08);
        }
        .product-card:hover .product-img {
          transform: scale(1.06);
        }
        .product-card:hover .hover-overlay {
          opacity: 1 !important;
        }
        .hover-action-btn {
          transition: transform 0.2s, background-color 0.2s;
        }
        .hover-action-btn:hover {
          transform: scale(1.1);
        }
        .add-to-cart-btn:hover {
          background-color: var(--secondary) !important;
          color: white !important;
        }
        .products-grid {
          grid-template-columns: repeat(4, 1fr) !important;
        }
        @media (max-width: 1023px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 24px 16px !important;
          }
        }
        @media (max-width: 767px) {
          .filter-bar {
            justify-content: flex-start !important;
            overflow-x: auto !important;
            white-space: nowrap !important;
            flex-wrap: nowrap !important;
            padding: 5px 10px 15px 10px !important;
            margin-bottom: 25px !important;
            -webkit-overflow-scrolling: touch !important;
          }
          .filter-bar::-webkit-scrollbar {
            display: none !important;
          }
          .filter-bar button {
            flex-shrink: 0 !important;
          }
          .products-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 20px 12px !important;
          }
          .product-card-img-wrapper {
            height: 220px !important;
          }
          .product-card-info {
            padding: 12px !important;
          }
          .product-card-info h4 {
            font-size: 0.9rem !important;
            margin-bottom: 4px !important;
          }
        }
        @media (max-width: 479px) {
          .products-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .product-card-img-wrapper {
            height: 280px !important;
          }
          .product-price-container {
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
          }
          .product-price-container button {
            width: auto !important;
            padding: 8px 14px !important;
          }
        }
      `}} />
    </section>
  );
};
