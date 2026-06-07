import React from 'react';

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const GithubIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
const LinkedinIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ borderTop: '1px solid var(--glass-border)', background: 'var(--bg-color)', backdropFilter: 'blur(16px)', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1450px', margin: '0 auto', padding: '48px 3%', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '32px' }}>

        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 900, color: '#0a0a0f' }}>SM</span>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '17px' }}>Surendhar M S</span>
          </div>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '280px' }}>
            AI/ML & Full-Stack engineer building the next generation of intelligent applications.
          </p>
          <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399', animation: 'pulse-dot 2s infinite' }} />
            <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Available for opportunities</span>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', marginBottom: '16px', fontWeight: 700 }}>Navigation</p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {navLinks.map(link => (
              <li key={link.href}>
                <a href={link.href}
                  onClick={e => { e.preventDefault(); scrollTo(link.href.replace('#', '')); }}
                  style={{ fontSize: '16px', color: 'var(--text-secondary)', transition: 'color 0.3s ease' }}
                  onMouseEnter={e => e.target.style.color = 'var(--cyan)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', marginBottom: '16px', fontWeight: 700 }}>Connect</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { href: 'https://github.com/Surendhar2252?tab=repositories', label: 'GitHub', icon: <GithubIcon /> },
              { href: 'https://www.linkedin.com/in/surendhar2005/', label: 'LinkedIn', icon: <LinkedinIcon /> },
              { href: 'mailto:surendhardheivathal@gmail.com', label: 'Email', icon: null },
            ].map(s => (
              <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                style={{ fontSize: '16px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                {s.icon} {s.label} →
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--glass-border)', maxWidth: '1450px', margin: '0 auto', padding: '20px 3%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Surendhar M S. Crafted with React, Vite & passion.
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Portfolio-2 — Best of Both Worlds</p>
      </div>
    </footer>
  );
}
