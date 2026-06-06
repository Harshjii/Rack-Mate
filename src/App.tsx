import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';

// Provider
import { AppProvider } from './context/AppContext';

// Layout Components
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { NewArrivals } from './components/NewArrivals';
import { PromoBanner } from './components/PromoBanner';
import { Testimonials } from './components/Testimonials';
import { InstagramFeed } from './components/InstagramFeed';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';

// Drawers & Modals
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { LoginModal } from './components/LoginModal';
import { QuickViewModal } from './components/QuickViewModal';

function AppContent() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  // Initialize Lenis Smooth Scroll & GSAP Custom Mouse Pointer Effects
  useEffect(() => {
    // 1. Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1.1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. GSAP Custom Cursor Movement
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      // Small delay follow for outer ring
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: 'power2.out',
      });
      // Direct placement for inner dot
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.08,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 3. Hover elements scaling cursor
    const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, select');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        gsap.to(cursor, { scale: 1.5, borderColor: 'var(--primary)', backgroundColor: 'rgba(245, 158, 11, 0.05)', duration: 0.2 });
        gsap.to(dot, { scale: 0.5, backgroundColor: 'var(--secondary)', duration: 0.2 });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(cursor, { scale: 1, borderColor: 'var(--secondary)', backgroundColor: 'transparent', duration: 0.2 });
        gsap.to(dot, { scale: 1, backgroundColor: 'var(--primary)', duration: 0.2 });
      });
    });

    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* Premium Cursor Indicators */}
      <div ref={cursorRef} className="custom-cursor" style={{ top: 0, left: 0 }} />
      <div ref={cursorDotRef} className="custom-cursor-dot" style={{ top: 0, left: 0 }} />

      {/* Primary Layout Sections */}
      <Navbar />
      <Hero />
      <NewArrivals />
      <Products />
      <PromoBanner />
      <InstagramFeed />
      <Testimonials />
      <Newsletter />
      <Footer />

      {/* Drawers / Modals (Controlled by Context state) */}
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <LoginModal />
      <QuickViewModal />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
