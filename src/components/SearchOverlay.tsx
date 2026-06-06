import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_PRODUCTS } from '../data/products';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setSearchOpen, setQuickViewProduct } = useApp();
  const [query, setQuery] = useState('');

  const filteredProducts = query
    ? SAMPLE_PRODUCTS.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleProductClick = (product: any) => {
    setQuickViewProduct(product);
    setSearchOpen(false);
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="search-overlay-wrapper"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(15px)',
            zIndex: 1100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '80px 24px',
          }}
        >
          {/* Close Button */}
          <button
            onClick={() => {
              setSearchOpen(false);
              setQuery('');
            }}
            className="search-overlay-close-btn"
            style={{
              position: 'absolute',
              top: '30px',
              right: '30px',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-dark)',
              fontSize: '1.2rem',
            }}
          >
            <X size={24} />
          </button>

          {/* Search Box */}
          <div className="search-input-wrapper" style={{ width: '100%', maxWidth: '650px', position: 'relative', marginBottom: '40px' }}>
            <Search
              size={24}
              style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              placeholder="Search premium kurtis, categories, collections..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              style={{
                width: '100%',
                padding: '20px 20px 20px 60px',
                fontSize: '1.3rem',
                border: 'none',
                borderBottom: '2px solid var(--primary)',
                backgroundColor: 'transparent',
                fontFamily: 'var(--font-body)',
                color: 'var(--text-dark)',
              }}
            />
          </div>

          {/* Results Area */}
          <div
            style={{
              width: '100%',
              maxWidth: '650px',
              flex: 1,
              overflowY: 'auto',
              paddingRight: '10px',
            }}
          >
            {query && filteredProducts.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                <p style={{ fontSize: '1.1rem', marginBottom: '8px' }}>No products found for "{query}"</p>
                <p style={{ fontSize: '0.9rem' }}>Try searching for "Cotton", "Pink", "Anarkali", or "Printed"</p>
              </div>
            )}

            {!query && (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <p style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Popular Searches</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                  {['Cotton Kurti', 'Pink Kurti', 'Festive Collection', 'Office Wear', 'Anarkali Kurtis'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      style={{
                        padding: '8px 16px',
                        backgroundColor: 'var(--bg-secondary)',
                        borderRadius: '20px',
                        fontSize: '0.9rem',
                        color: 'var(--text-dark)',
                        fontWeight: 500,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--primary)';
                        e.currentTarget.style.color = '#fff';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                        e.currentTarget.style.color = 'var(--text-dark)';
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredProducts.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>
                  Found {filteredProducts.length} matching items
                </p>
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      padding: '12px',
                      borderRadius: '12px',
                      backgroundColor: '#fff',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                      cursor: 'pointer',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.06)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.02)';
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: '50px',
                        height: '65px',
                        objectFit: 'cover',
                        borderRadius: '6px',
                        backgroundColor: 'var(--bg-secondary)',
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-dark)' }}>{product.name}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{product.category}</p>
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <div>
                        <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--secondary)' }}>
                          ₹{product.salePrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <ArrowRight size={16} style={{ color: 'var(--primary)' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Styled overrides for SearchOverlay mobile responsiveness */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .search-overlay-wrapper {
            padding: 100px 16px 20px 16px !important;
          }
          .search-overlay-close-btn {
            top: 20px !important;
            right: 20px !important;
            width: 40px !important;
            height: 40px !important;
          }
          .search-input-wrapper {
            margin-bottom: 25px !important;
          }
          .search-input-wrapper input {
            font-size: 1.15rem !important;
            padding: 14px 16px 14px 48px !important;
          }
          .search-input-wrapper svg {
            left: 12px !important;
            width: 20px !important;
            height: 20px !important;
          }
        }
      `}} />
    </AnimatePresence>
  );
};
