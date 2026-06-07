import React, { useState, useEffect, useRef } from 'react';

const words = ['AI / ML Engineer', 'Full-Stack Developer', 'Automation Expert'];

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
      const headerHeight = 72;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" style={{
      minHeight: 'calc(100vh - 72px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 3% 80px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Soft blue glowing orb behind the avatar and text */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '550px',
        height: '550px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 75%)',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '800px',
        width: '100%',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        zIndex: 10,
        position: 'relative',
      }}>
        
        {/* Circular Glowing Avatar Container */}
        <div style={{
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          position: 'relative',
          marginBottom: '32px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'linear-gradient(135deg, var(--cyan) 0%, var(--purple) 100%)',
          padding: '4px',
          boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)',
        }}>
          {/* Inner Avatar Image */}
          <img 
            src={new URL('../assets/developer_hero.png', import.meta.url).href} 
            alt="Surendhar M S Portrait" 
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '4px solid var(--bg-color)',
              background: 'var(--bg-color)',
            }}
          />
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(36px, 5.5vw, 56px)',
          fontWeight: 800,
          lineHeight: 1.15,
          marginBottom: '16px',
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
        }}>
          Hi, I'm <span className="gradient-text">Surendhar M S</span>
        </h1>

        {/* Typewriter Subtitle */}
        <div style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(18px, 2.5vw, 24px)',
          fontWeight: 500,
          color: 'var(--text-secondary)',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px',
          minHeight: '36px',
        }}>
          <span>I'm a</span>
          <span className="gradient-text typewriter-cursor" style={{ paddingRight: '4px', fontWeight: 600 }}>
            {subText}
          </span>
        </div>

        {/* Short Description */}
        <p style={{
          fontSize: 'clamp(14px, 1.6vw, 16.5px)',
          color: 'var(--text-secondary)',
          marginBottom: '36px',
          maxWidth: '600px',
          lineHeight: 1.7,
        }}>
          I create beautiful, responsive web experiences using modern technologies.
          Passionate about AI architectures, clean code, and user-centered digital solutions.
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={() => scrollTo('projects')} 
            className="btn-primary" 
            style={{ 
              padding: '12px 28px', 
              fontSize: '14px', 
              borderRadius: '9999px',
              fontWeight: 600 
            }}
          >
            View My Work
          </button>
          <a 
            href={`${import.meta.env.BASE_URL}resume.pdf`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-secondary" 
            style={{ 
              padding: '12px 28px', 
              fontSize: '14px', 
              borderRadius: '9999px',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            Open CV
          </a>
        </div>

      </div>
    </section>
  );
}
