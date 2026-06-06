import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WishlistDrawer: React.FC = () => {
  const { wishlist, isWishlistOpen, setWishlistOpen, toggleWishlist, addToCart } = useApp();

  const handleMoveToCart = (product: any) => {
    addToCart(product, product.sizes[0] || 'M', 1);
    toggleWishlist(product);
  };

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: '#000',
              zIndex: 1000,
            }}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '100%',
              maxWidth: '450px',
              height: '100%',
              backgroundColor: '#fff',
              zIndex: 1001,
              boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '24px',
                borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Heart style={{ color: 'var(--secondary)', fill: 'var(--secondary)' }} />
                <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-headings)' }}>My Wishlist</h3>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-dark)',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Content List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
              {wishlist.length === 0 ? (
                <div
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    gap: '15px',
                  }}
                >
                  <Heart size={64} style={{ opacity: 0.2, color: 'var(--secondary)' }} />
                  <p style={{ fontWeight: 500, fontSize: '1.1rem' }}>Your wishlist is empty</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Save your favorite styles here to shop them later.
                  </p>
                  <button
                    onClick={() => setWishlistOpen(false)}
                    className="btn-secondary"
                    style={{ marginTop: '10px' }}
                  >
                    Explore Kurtis
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {wishlist.map((product, index) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={product.id}
                      style={{
                        display: 'flex',
                        gap: '15px',
                        paddingBottom: '20px',
                        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                        position: 'relative',
                      }}
                    >
                      {/* Image */}
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          width: '85px',
                          height: '110px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-secondary)',
                        }}
                      />

                      {/* Info */}
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <h4 style={{ fontSize: '1.0rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>
                            {product.name}
                          </h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {product.category}
                          </p>
                        </div>

                        {/* Pricing and Action buttons */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
                          <div>
                            <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--secondary)' }}>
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
                            onClick={() => handleMoveToCart(product)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              backgroundColor: 'var(--primary)',
                              color: 'white',
                              padding: '6px 12px',
                              borderRadius: '20px',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--primary-hover)')}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--primary)')}
                          >
                            <ShoppingCart size={12} />
                            Add to Cart
                          </button>
                        </div>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => toggleWishlist(product)}
                        style={{
                          position: 'absolute',
                          top: 0,
                          right: 0,
                          color: 'var(--text-muted)',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--secondary)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                      >
                        <Trash2 size={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
