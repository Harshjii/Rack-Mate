import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Star, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Reset states when product changes
  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0] || 'M');
      setQuantity(1);
      setIsAdded(false);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const handleAddToCart = () => {
    addToCart(quickViewProduct, selectedSize, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      setQuickViewProduct(null); // Close modal on success
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1300,
        }}
      >
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backgroundColor: '#000',
          }}
        />

        {/* Modal content */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          style={{
            position: 'relative',
            width: '90%',
            maxWidth: '850px',
            backgroundColor: '#fff',
            borderRadius: '24px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            display: 'flex',
            flexDirection: 'row',
            overflow: 'hidden',
            maxHeight: '90vh',
            zIndex: 1301,
          }}
          className="quickview-container"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.9)',
              color: 'var(--text-dark)',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
          >
            <X size={18} />
          </button>

          {/* Left Column: Image with Discount Badge */}
          <div className="quickview-image-wrapper" style={{ flex: 1, position: 'relative', minHeight: '350px', backgroundColor: 'var(--bg-secondary)' }}>
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            {quickViewProduct.discount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  backgroundColor: 'var(--secondary)',
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                }}
              >
                {quickViewProduct.discount}% OFF
              </span>
            )}
          </div>

          {/* Right Column: Content details */}
          <div
            className="quickview-info-wrapper"
            style={{
              flex: 1.2,
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflowY: 'auto',
            }}
          >
            <div>
              {/* Category */}
              <span
                style={{
                  textTransform: 'uppercase',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--primary)',
                  letterSpacing: '1px',
                  marginBottom: '8px',
                  display: 'inline-block',
                }}
              >
                {quickViewProduct.category}
              </span>

              {/* Title & Rating */}
              <h2
                style={{
                  fontFamily: 'var(--font-headings)',
                  fontSize: '2rem',
                  color: 'var(--text-dark)',
                  marginBottom: '10px',
                }}
              >
                {quickViewProduct.name}
              </h2>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', color: '#FBBF24' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < Math.floor(quickViewProduct.rating) ? '#FBBF24' : 'none'}
                      stroke="#FBBF24"
                    />
                  ))}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{quickViewProduct.rating}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>(120+ reviews)</span>
              </div>

              {/* Price */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '24px' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--secondary)' }}>
                  ₹{quickViewProduct.salePrice.toLocaleString('en-IN')}
                </span>
                <span
                  style={{
                    fontSize: '1.2rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'line-through',
                  }}
                >
                  ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6',
                  marginBottom: '28px',
                }}
              >
                {quickViewProduct.description}
              </p>

              {/* Sizes Selection */}
              <div style={{ marginBottom: '24px' }}>
                <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px' }}>
                  Select Size
                </span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {quickViewProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        border: '1.5px solid',
                        borderColor: selectedSize === size ? 'var(--secondary)' : 'rgba(0,0,0,0.1)',
                        backgroundColor: selectedSize === size ? 'var(--secondary)' : 'transparent',
                        color: selectedSize === size ? '#fff' : 'var(--text-dark)',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              {/* Quantity Select */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '30px',
                  padding: '6px 14px',
                  height: '48px',
                }}
              >
                <button
                  onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
                  style={{ padding: '4px', fontWeight: 'bold' }}
                >
                  -
                </button>
                <span style={{ width: '30px', textAlign: 'center', fontWeight: 600 }}>{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} style={{ padding: '4px', fontWeight: 'bold' }}>
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleAddToCart}
                className="btn-secondary"
                disabled={isAdded}
                style={{
                  flex: 1,
                  height: '48px',
                  justifyContent: 'center',
                  fontSize: '0.95rem',
                }}
              >
                {isAdded ? (
                  <>
                    <Check size={18} /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} /> Add to Cart
                  </>
                )}
              </button>

              {/* Wishlist toggle button */}
              <button
                onClick={() => toggleWishlist(quickViewProduct)}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isInWishlist(quickViewProduct.id) ? 'var(--secondary)' : 'var(--text-muted)',
                }}
              >
                <Heart size={20} fill={isInWishlist(quickViewProduct.id) ? 'var(--secondary)' : 'none'} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Styled overrides for QuickViewModal mobile responsiveness */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .quickview-container {
            flex-direction: column !important;
            max-height: 85vh !important;
            width: 95% !important;
            border-radius: 16px !important;
          }
          .quickview-image-wrapper {
            min-height: 200px !important;
            height: 220px !important;
            flex: none !important;
          }
          .quickview-info-wrapper {
            padding: 24px 20px !important;
            flex: 1 !important;
            overflow-y: auto !important;
          }
          .quickview-info-wrapper h2 {
            font-size: 1.5rem !important;
          }
        }
        @media (max-width: 480px) {
          .quickview-image-wrapper {
            height: 180px !important;
          }
          .quickview-info-wrapper {
            padding: 20px 16px !important;
          }
        }
      `}} />
    </AnimatePresence>
  );
};
