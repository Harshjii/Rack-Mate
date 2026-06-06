import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const {
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    setLoginOpen,
    cartCount,
    wishlist,
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Shop', href: '#shop' },
    { name: 'New Arrivals', href: '#new-arrivals' },
    { name: 'Style Inspiration', href: '#style-inspiration' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 900,
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(0, 0, 0, 0.05)' : 'none',
        boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.02)' : 'none',
        transition: 'var(--transition-smooth)',
        padding: isScrolled ? '12px 6%' : '20px 6%',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        {/* Hamburger (Mobile) */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'none',
            color: 'var(--text-dark)',
          }}
          className="mobile-menu-btn"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src="/logo.png"
            alt="Rack Mate Logo"
            style={{
              height: '42px',
              objectFit: 'contain',
              transition: 'var(--transition-smooth)',
            }}
          />
        </a>

        {/* Nav Links (Desktop) */}
        <nav className="desktop-nav" style={{ display: 'flex', gap: '30px' }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '0.92rem',
                color: 'var(--text-dark)',
                letterSpacing: '0.3px',
                position: 'relative',
              }}
              className="nav-link-hover"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions (Search, Wishlist, Cart, User) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Search */}
          <button
            onClick={() => setSearchOpen(true)}
            style={{ color: 'var(--text-dark)' }}
            className="action-icon-hover"
          >
            <Search size={20} />
          </button>

          {/* User Account */}
          <button
            onClick={() => setLoginOpen(true)}
            style={{ color: 'var(--text-dark)' }}
            className="action-icon-hover header-user-btn"
          >
            <User size={20} />
          </button>

          {/* Wishlist */}
          <button
            onClick={() => setWishlistOpen(true)}
            style={{ color: 'var(--text-dark)', position: 'relative' }}
            className="action-icon-hover header-wishlist-btn"
          >
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-6px',
                  backgroundColor: 'var(--secondary)',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            style={{ color: 'var(--text-dark)', position: 'relative' }}
            className="action-icon-hover"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-6px',
                  backgroundColor: 'var(--primary)',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            backgroundColor: '#fff',
            borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
            padding: '24px 6%',
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
          }}
          className="mobile-menu-drawer"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: 'var(--text-dark)',
                padding: '4px 0',
              }}
            >
              {link.name}
            </a>
          ))}

          {/* Mobile Actions in Drawer */}
          <div
            style={{
              borderTop: '1px solid rgba(0, 0, 0, 0.08)',
              paddingTop: '20px',
              marginTop: '5px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px',
            }}
          >
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setSearchOpen(true);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: 'var(--text-dark)',
                textAlign: 'left',
              }}
            >
              <Search size={18} /> Search Products
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setLoginOpen(true);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: 'var(--text-dark)',
                textAlign: 'left',
              }}
            >
              <User size={18} /> My Account
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setWishlistOpen(true);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: 'var(--text-dark)',
                textAlign: 'left',
                position: 'relative',
                width: '100%',
              }}
            >
              <Heart size={18} /> My Wishlist
              {wishlist.length > 0 && (
                <span
                  style={{
                    backgroundColor: 'var(--secondary)',
                    color: 'white',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '10px',
                    marginLeft: 'auto',
                  }}
                >
                  {wishlist.length}
                </span>
              )}
            </button>
          </div>
        </div>
      )}

       {/* Embedded CSS for Navbar layout queries */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1024px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
        }
        @media (max-width: 768px) {
          header {
            padding: 10px 4% !important;
          }
          .header-user-btn,
          .header-wishlist-btn {
            display: none !important;
          }
        }
        .nav-link-hover::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: var(--secondary);
          transition: width 0.3s ease;
        }
        .nav-link-hover:hover::after {
          width: 100%;
        }
        .action-icon-hover {
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .action-icon-hover:hover {
          transform: scale(1.1);
          color: var(--secondary) !important;
        }
      `}} />
    </header>
  );
};
