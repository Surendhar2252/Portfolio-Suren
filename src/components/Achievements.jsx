import React from 'react';

const achievementData = [
  {
    id: 1,
    title: 'Navonmesh 2.0 Top Finalist',
    issuer: 'National Level Tech Hackathon - 2024',
    description: 'Top 15 performer for building AgriCast, an intelligent deep learning prototype for crop price prediction.',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
        <path d="M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'TCS Codevita Season 13',
    issuer: 'Secured global rank of 5713',
    description: 'Achievement in securing a global rank of 5713 and demonstrating exceptional coding skills.',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    ),
  },
];

export default function Achievements() {
  return (
    <section id="achievements" style={{
      padding: '80px 3% 0',
      position: 'relative',
      maxWidth: '1450px',
      margin: '0 auto',
      width: '100%',
    }}>
      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <p style={{
          fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.2em',
          color: 'var(--cyan)', marginBottom: '12px', fontWeight: 700,
        }}>Achievements</p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', marginBottom: '12px' }}>
          Achievements
        </h2>
        <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Highlights of my academic and technical milestones.
        </p>
      </div>

      {/* Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
      }}>
        {achievementData.map(item => (
          <div key={item.id} className="glass-card" style={{
            padding: '32px',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              color: 'var(--cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {item.icon}
            </div>

            <div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--cyan)', marginBottom: '14px' }}>
                {item.issuer}
              </p>
              <p style={{ fontSize: '15.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
