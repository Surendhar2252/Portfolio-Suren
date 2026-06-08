import React, { useState, useEffect, useRef } from 'react';

const words = ['AI / ML Engineer', 'Full-Stack Developer', 'Frontend Developer', 'Automation Engineer'];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentWord = words[wordIdx];

    if (isDeleting) {
      timer = setTimeout(() => setSubText(prev => prev.slice(0, -1)), 55);
    } else {
      timer = setTimeout(() => setSubText(currentWord.slice(0, subText.length + 1)), 100);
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
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" style={{
      minHeight: 'calc(100vh - 72px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '100px 3% 100px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 64px;
          align-items: center;
          max-width: 1250px;
          width: 100%;
          margin: 0 auto;
          z-index: 10;
          position: relative;
        }
        .hero-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }
        .hero-badge {
          align-self: flex-start;
          background: rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.2);
          color: var(--cyan);
          padding: 8px 18px;
          border-radius: 9999px;
          fontSize: 14px;
          fontWeight: 600;
          margin-bottom: 28px;
          display: inline-flex;
        }
        .hero-right {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .hero-social-link {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: var(--btn-sec-bg);
          border: 1px solid var(--glass-border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          transition: all 0.2s ease;
        }
        .hero-social-link:hover {
          border-color: var(--cyan);
          background: var(--btn-sec-hover-bg);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
        }
        @keyframes float-card {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes orbit-slow {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 48px;
          }
          .hero-left {
            align-items: center;
            text-align: center;
          }
          .hero-badge {
            align-self: center !important;
          }
          .hero-right {
            justify-content: center;
            margin-top: 24px;
          }
        }
      `}</style>

      {/* Soft blue glowing orb behind the avatar and text */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 75%)',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      <div className="hero-grid">
        {/* Left Column: Text & CTA */}
        <div className="hero-left">
          <div className="hero-badge">
            AI / ML & Full Stack Developer
          </div>

          {/* Title */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(44px, 5.5vw, 76px)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '20px',
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
          }}>
            Surendhar <span className="gradient-text">M S</span>
          </h1>

          {/* Typewriter Subtitle */}
          <div style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(20px, 2.5vw, 28px)',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            marginBottom: '28px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            minHeight: '40px',
          }}>
            <span>I'm a</span>
            <span className="gradient-text typewriter-cursor" style={{ paddingRight: '4px', fontWeight: 600 }}>
              {subText}
            </span>
          </div>

          {/* Short Description */}
          <p style={{
            fontSize: 'clamp(17px, 1.8vw, 20px)',
            color: 'var(--text-secondary)',
            marginBottom: '40px',
            maxWidth: '650px',
            lineHeight: 1.8,
          }}>
            I build intelligent, responsive, and scalable web applications integrating advanced AI/ML architectures and full-stack solutions.
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => scrollTo('projects')} 
              className="btn-primary" 
              style={{ 
                padding: '14px 32px', 
                fontSize: '15px', 
                borderRadius: '8px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              View My Work <span style={{ transition: 'transform 0.2s' }}>→</span>
            </button>
            <a 
              href={`${import.meta.env.BASE_URL}resume.pdf`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary" 
              style={{ 
                padding: '14px 32px', 
                fontSize: '15px', 
                borderRadius: '8px',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              Open CV
            </a>
          </div>
        </div>

        {/* Right Column: Image Card & Badges */}
        <div className="hero-right">
          {/* Orbital backgrounds */}
          <div style={{
            position: 'absolute',
            width: '480px',
            height: '480px',
            border: '1px solid var(--glass-border)',
            borderRadius: '50%',
            pointerEvents: 'none',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }} />
          <div className="orbiting-ring" style={{
            position: 'absolute',
            width: '540px',
            height: '270px',
            border: '1px dashed rgba(59, 130, 246, 0.1)',
            borderRadius: '50%',
            pointerEvents: 'none',
            top: '50%',
            left: '50%',
            animation: 'orbit-slow 40s linear infinite',
          }} />

          {/* Floating Profile Card */}
          <div className="hero-profile-card" style={{
            width: '340px',
            height: '430px',
            borderRadius: '24px',
            border: '1px solid var(--glass-border)',
            background: 'var(--bg-card)',
            backdropFilter: 'blur(16px)',
            padding: '16px',
            position: 'relative',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
            animation: 'float-card 6s ease-in-out infinite',
            zIndex: 2,
          }}>
            {/* Inner Image */}
            <img 
              src={new URL('../assets/developer_hero.png', import.meta.url).href} 
              alt="Surendhar M S Portrait" 
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '16px',
                objectFit: 'cover',
                border: '1px solid var(--glass-border)',
                background: 'var(--bg-color)',
              }}
            />



            {/* Overlapping Badge: Code Badge */}
            <div style={{
              position: 'absolute',
              bottom: '36px',
              right: '-20px',
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, var(--cyan) 0%, var(--purple) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 8px 20px rgba(99, 102, 241, 0.35)',
              zIndex: 10,
            }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
