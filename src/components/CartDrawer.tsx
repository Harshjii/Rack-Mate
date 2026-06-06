import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setCartOpen, removeFromCart, updateQuantity, cartTotal } = useApp();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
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
                <ShoppingBag style={{ color: 'var(--secondary)' }} />
                <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-headings)' }}>Your Shopping Cart</h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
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

            {/* Cart Items List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
              {cart.length === 0 ? (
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
                  <ShoppingBag size={64} style={{ opacity: 0.2, color: 'var(--primary)' }} />
                  <p style={{ fontWeight: 500, fontSize: '1.1rem' }}>Your cart is empty</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Add elegant kurtis to your cart to start shopping!
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="btn-primary"
                    style={{ marginTop: '10px' }}
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {cart.map((item, index) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={`${item.product.id}-${item.selectedSize}`}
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
                        src={item.product.image}
                        alt={item.product.name}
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
                          <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>
                            {item.product.name}
                          </h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                            Size: <strong style={{ color: 'var(--text-dark)' }}>{item.selectedSize}</strong>
                          </p>
                        </div>

                        {/* Quantity and Price */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              border: '1px solid rgba(0, 0, 0, 0.1)',
                              borderRadius: '20px',
                              padding: '2px 8px',
                            }}
                          >
                            <button
                              onClick={() => updateQuantity(item.product.id, item.selectedSize, -1)}
                              style={{ padding: '4px' }}
                            >
                              <Minus size={14} />
                            </button>
                            <span style={{ fontSize: '0.9rem', width: '28px', textAlign: 'center', fontWeight: 500 }}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.selectedSize, 1)}
                              style={{ padding: '4px' }}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          
                          <div style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--secondary)' }}>
                              ₹{(item.product.salePrice * item.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedSize)}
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

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div
                style={{
                  padding: '24px',
                  borderTop: '1px solid rgba(0, 0, 0, 0.08)',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                  }}
                >
                  <span style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Subtotal</span>
                  <span style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                    ₹{cartTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
                  Shipping and taxes calculated at checkout.
                </p>
                <button
                  className="btn-secondary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '16px',
                    borderRadius: '30px',
                    fontSize: '1rem',
                  }}
                  onClick={() => alert('Proceeding to premium secure payment checkout...')}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
