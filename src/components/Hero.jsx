import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import developerHeroImg from '../assets/developer_hero.png';

const words = ['Intelligent', 'Scalable', 'Impactful'];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // 3D Tilt states
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    let timer;
    const currentWord = words[wordIdx];

    if (isDeleting) {
      timer = setTimeout(() => setSubText(prev => prev.slice(0, -1)), 55);
    } else {
      timer = setTimeout(() => setSubText(currentWord.slice(0, subText.length + 1)), 110);
    }

    if (!isDeleting && subText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && subText === '') {
      setIsDeleting(false);
      setWordIdx(prev => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [subText, isDeleting, wordIdx]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const headerHeight = 72;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Rotate max 15 degrees
    const rotX = -((y - centerY) / centerY) * 15;
    const rotY = ((x - centerX) / centerX) * 15;
    
    setTilt({ x: rotX, y: rotY });
    cardRef.current.style.setProperty('--glow-x', `${x}px`);
    cardRef.current.style.setProperty('--glow-y', `${y}px`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="hero" style={{
      minHeight: 'calc(100vh - 72px)',
      display: 'flex',
      alignItems: 'center',
      padding: '40px 3% 80px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        maxWidth: '1450px',
        width: '100%',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '40px',
        zIndex: 10,
      }}>
        {/* Left: Content */}
        <div style={{
          flex: 1.1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          maxWidth: '560px',
        }}>
          {/* Available Pill */}
          <div style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--text-secondary)',
            marginBottom: '16px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '4px 10px',
            borderRadius: '6px',
          }}>
            <span className="pulse-dot" style={{ backgroundColor: '#10b981', display: 'inline-block' }} />
            Available for New Projects
          </div>

          {/* Title with typewriter */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4.2vw, 52px)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '20px',
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
          }}>
            Hi, I'm Surendhar.<br />
            I build{' '}
            <span className="gradient-text typewriter-cursor" style={{ paddingRight: '4px' }}>
              {subText}
            </span><br />
            AI-powered products.
          </h1>

          {/* Description */}
          <p style={{
            fontSize: 'clamp(14px, 1.5vw, 15.5px)',
            color: 'var(--text-secondary)',
            marginBottom: '32px',
            maxWidth: '460px',
            lineHeight: 1.65,
          }}>
            AI/ML Engineer &amp; Full-Stack Developer specializing in intelligent systems,
            scalable backends, and delightful user experiences — from prototype to production.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary" 
              style={{ padding: '10px 20px', fontSize: '13px', textDecoration: 'none' }}
            >
              See Resume <ArrowRight size={14} />
            </a>
            <button onClick={() => scrollTo('contact')} className="btn-secondary" style={{ padding: '10px 20px', fontSize: '13px' }}>
              Get in Touch
            </button>
          </div>

          {/* Quick stats */}
          <div style={{ display: 'flex', gap: '36px', marginTop: '48px', flexWrap: 'wrap' }}>
            {[
              { val: '15+', label: 'Projects' },
              { val: '95%', label: 'ML Accuracy' },
              { val: '12+', label: 'Technologies' },
            ].map(s => (
              <div key={s.label}>
                <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '20px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                }}>{s.val}</div>
                <div style={{
                  fontSize: '10px',
                  color: 'var(--text-muted)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginTop: '2px',
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image Container */}
        <div style={{
          flex: 0.9,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
        }}>
          <div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: isHovered 
                ? '0 30px 60px rgba(99, 102, 241, 0.25), 0 0 40px rgba(59, 130, 246, 0.15)' 
                : '0 20px 50px rgba(99, 102, 241, 0.12), 0 0 30px rgba(59, 130, 246, 0.08)',
              border: isHovered 
                ? '1px solid rgba(99, 102, 241, 0.3)' 
                : '1px solid var(--glass-border)',
              background: 'var(--bg-card)',
              backdropFilter: 'blur(16px)',
              padding: '10px',
              maxWidth: '380px',
              width: '100%',
              aspectRatio: '1/1',
              cursor: 'pointer',
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${isHovered ? 1.05 : 1}, ${isHovered ? 1.05 : 1}, 1)`,
              transition: 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease, border-color 0.3s ease',
            }}
          >
            {/* Hover Glow Gradient Overlay */}
            {isHovered && (
              <div style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 'inherit',
                pointerEvents: 'none',
                background: `radial-gradient(200px circle at var(--glow-x, 0px) var(--glow-y, 0px), rgba(99, 102, 241, 0.18), transparent 70%)`,
                zIndex: 2,
              }} />
            )}
            
            <img 
              src={developerHeroImg} 
              alt="AI Neural Syncing System" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '16px',
                zIndex: 1,
                position: 'relative',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
