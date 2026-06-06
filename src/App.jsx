import React, { useState, useEffect } from 'react';
import { Home, User, Briefcase, Code2, History, Mail, Menu, X, Sun, Moon } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';

// ─── Nav items ────────────────────────────────────────────
const navItems = [
  { id: 'hero',       label: 'Home',       icon: Home },
  { id: 'about',      label: 'About',      icon: User },
  { id: 'skills',     label: 'Skills',     icon: Code2 },
  { id: 'projects',   label: 'Projects',   icon: Briefcase },
  { id: 'experience', label: 'Experience', icon: History },
  { id: 'contact',    label: 'Contact',    icon: Mail },
];

// ─── Fixed Header Nav ─────────────────────────────────────
function Header({ activeSection, theme, setTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      // Calculate offset if header is fixed
      const headerHeight = 72;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <>
      <header className="header-fixed">
        <div className="header-inner">
          <div className="header-logo" onClick={() => handleClick('hero')}>
            Surendhar M S
          </div>
          
          <nav className="header-nav">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={`header-nav-item ${isActive ? 'active' : ''}`}
                  id={`nav-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Light / Dark Mode Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle light and dark theme"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px',
                marginLeft: '8px',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </nav>

          <button
            className="hamburger-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-menu-drawer ${isOpen ? 'open' : ''}`}>
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={`mobile-nav-item ${isActive ? 'active' : ''}`}
              id={`mob-nav-${item.id}`}
            >
              <IconComponent size={16} />
              {item.label}
            </button>
          );
        })}

        {/* Mobile Theme Switcher */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="mobile-nav-item"
          style={{ marginTop: 'auto', borderTop: '1px solid var(--glass-border)', paddingTop: '16px', justifyContent: 'flex-start', width: '100%' }}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          <span>Theme: {theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`mobile-menu-overlay ${isOpen ? 'visible' : ''}`}
        onClick={() => setIsOpen(false)}
      />
    </>
  );
}

// ─── Main App ─────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showTop, setShowTop]             = useState(false);
  const [theme, setTheme]                 = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  // Apply light/dark class to HTML element
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Scroll tracking
  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (sy / total) * 100 : 0;
      setShowTop(sy > 400);
      document.documentElement.style.setProperty('--scroll-progress', `${pct}%`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Card cursor tracking for Web3 gradient borders
  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll('.glass-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const ids = navItems.map(n => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setActiveSection(e.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -50% 0px', threshold: 0 }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}>
      <ParticleBackground />
      {/* Scroll progress bar */}
      <div className="scroll-progress-bar" />

      {/* Header navbar */}
      <Header activeSection={activeSection} theme={theme} setTheme={setTheme} />

      {/* Main content */}
      <main style={{ paddingBottom: '60px', paddingTop: '72px' }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />

      {/* Back to top */}
      <button
        aria-label="Back to top"
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>

      {/* SVG Liquid Filter for contact form button */}
      <svg xmlns="http://www.w3.org/2000/svg" version="1.1" style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="liquid">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
