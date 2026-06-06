import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LoginModal: React.FC = () => {
  const { isLoginOpen, setLoginOpen } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(isRegister ? `Successfully Registered ${formData.name}!` : `Successfully logged in as ${formData.email}!`);
    setLoginOpen(false);
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <AnimatePresence>
      {isLoginOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setLoginOpen(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: '#000',
              zIndex: 1200,
            }}
          />

          {/* Modal Container */}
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
              pointerEvents: 'none',
              zIndex: 1201,
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="glass-panel login-modal-card"
              style={{
                width: '90%',
                maxWidth: '450px',
                pointerEvents: 'auto',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                borderRadius: '24px',
                padding: '36px',
                position: 'relative',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setLoginOpen(false)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-dark)',
                }}
              >
                <X size={16} />
              </button>

              {/* Title */}
              <h3
                style={{
                  fontFamily: 'var(--font-headings)',
                  fontSize: '1.8rem',
                  color: 'var(--text-dark)',
                  marginBottom: '10px',
                  textAlign: 'center',
                }}
              >
                {isRegister ? 'Create Account' : 'Welcome Back'}
              </h3>
              <p
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  marginBottom: '30px',
                }}
              >
                {isRegister
                  ? 'Join the Rack Mate Fashion Club for exclusive premium offers'
                  : 'Log in to manage orders, tracks, and wishlist'}
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {isRegister && (
                  <div style={{ position: 'relative' }}>
                    <User
                      size={18}
                      style={{
                        position: 'absolute',
                        left: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-muted)',
                      }}
                    />
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '14px 16px 14px 48px',
                        borderRadius: '30px',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        backgroundColor: 'var(--bg-secondary)',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.9rem',
                      }}
                    />
                  </div>
                )}

                <div style={{ position: 'relative' }}>
                  <Mail
                    size={18}
                    style={{
                      position: 'absolute',
                      left: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                    }}
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 16px 14px 48px',
                      borderRadius: '30px',
                      border: '1px solid rgba(0, 0, 0, 0.1)',
                      backgroundColor: 'var(--bg-secondary)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                    }}
                  />
                </div>

                <div style={{ position: 'relative' }}>
                  <Lock
                    size={18}
                    style={{
                      position: 'absolute',
                      left: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                    }}
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 48px 14px 48px',
                      borderRadius: '30px',
                      border: '1px solid rgba(0, 0, 0, 0.1)',
                      backgroundColor: 'var(--bg-secondary)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {!isRegister && (
                  <div style={{ textAlign: 'right' }}>
                    <a
                      href="#forgot"
                      style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: 500 }}
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Password reset link sent to your email.');
                      }}
                    >
                      Forgot Password?
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-secondary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '14px',
                    borderRadius: '30px',
                    fontSize: '0.95rem',
                    marginTop: '10px',
                  }}
                >
                  {isRegister ? 'Sign Up' : 'Log In'}
                </button>
              </form>

              {/* Form toggle link */}
              <div
                style={{
                  textAlign: 'center',
                  marginTop: '24px',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                }}
              >
                {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  onClick={() => setIsRegister(!isRegister)}
                  style={{
                    color: 'var(--secondary)',
                    fontWeight: 600,
                    textDecoration: 'underline',
                  }}
                >
                  {isRegister ? 'Log In' : 'Create One'}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Styled overrides for LoginModal mobile responsiveness */}
          <style dangerouslySetInnerHTML={{ __html: `
            @media (max-width: 480px) {
              .login-modal-card {
                padding: 24px 20px !important;
                border-radius: 16px !important;
              }
              .login-modal-card h3 {
                font-size: 1.5rem !important;
                margin-bottom: 5px !important;
              }
              .login-modal-card p {
                margin-bottom: 20px !important;
              }
              .login-modal-card form {
                gap: 15px !important;
              }
            }
          `}} />
        </>
      )}
    </AnimatePresence>
  );
};
