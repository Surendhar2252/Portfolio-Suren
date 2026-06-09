import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import azhizenMockup from '../assets/azhizen_mockup.png';

const experiences = [
  {
    id: 1,
    role: 'Fullstack Developer Intern',
    company: 'Azhizen Solutions',
    location: 'Tiruchengode, Namakkal, Tamil Nadu, India',
    period: 'March, 2026 - April, 2026',
    description: 'Completed a full-stack developer internship, working on web architectures, building user interfaces, and integrating backend services.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Full-Stack'],
    metrics: [
      { icon: '📅', value: '2 Mos', label: 'Duration' },
      { icon: '💻', value: 'Fullstack', label: 'Role' },
      { icon: '📍', value: 'On-site', label: 'Location' }
    ],
    image: azhizenMockup,
    link: '#'
  }
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '80px 3% 0', maxWidth: '1450px', margin: '0 auto', width: '100%', position: 'relative' }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: '36px 40px', marginBottom: '28px', borderRadius: '16px' }}>
        <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--cyan)', marginBottom: '12px', fontWeight: 700 }}>Experience</p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', lineHeight: 1.25, marginBottom: '12px' }}>
          Professional{' '}
          <span className="gradient-text">Work Experience</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '680px', lineHeight: 1.6 }}>
          My journey in the industry, hands-on internships, and collaborative development.
        </p>
      </div>

      {/* Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px', paddingBottom: '40px' }}>
        {experiences.map(exp => (
          <div key={exp.id} className="glass-card"
            onMouseEnter={e => {
              const img = e.currentTarget.querySelector('.exp-image');
              if (img) img.style.transform = 'scale(1.06)';
            }}
            onMouseLeave={e => {
              const img = e.currentTarget.querySelector('.exp-image');
              if (img) img.style.transform = 'scale(1)';
            }}
            style={{ display: 'flex', flexDirection: 'column', borderRadius: '16px', padding: '24px', position: 'relative', overflow: 'hidden' }}>

            {/* Visual header */}
            <div style={{ width: '100%', height: '180px', borderRadius: '8px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)', marginBottom: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
              <img
                src={exp.image}
                alt={exp.company}
                className="exp-image"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}
              />
            </div>

            {/* Top row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{
                fontSize: '13px', fontWeight: 600, padding: '3px 8px', borderRadius: '6px',
                background: 'rgba(59, 130, 246, 0.08)',
                color: 'var(--cyan)',
                border: '1px solid rgba(59, 130, 246, 0.15)',
              }}>{exp.company}</span>
              
              <span style={{
                fontSize: '13.5px', fontWeight: 600, color: 'var(--text-muted)'
              }}>{exp.period}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{exp.role}</h3>
              <a href={exp.link} target="_blank" rel="noreferrer" aria-label={`Link to ${exp.company}`}
                style={{ color: 'var(--text-muted)', transition: 'all 0.2s ease', flexShrink: 0 }}
                onMouseEnter={e => { e.currentTarget.style.color='var(--cyan)'; e.currentTarget.style.transform='translate(2px,-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.transform='none'; }}>
                <ArrowUpRight size={18} />
              </a>
            </div>

            <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>{exp.description}</p>

            {/* Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '16px' }}>
              {exp.metrics.map(m => (
                <div key={m.label} style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '10px 4px', textAlign: 'center' }}>
                  <p style={{ fontSize: '14px', marginBottom: '2px' }}>{m.icon}</p>
                  <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>{m.value}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.3, marginTop: '2px' }}>{m.label}</p>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px', marginTop: 'auto' }}>
              {exp.tags.map(tag => (
                <span key={tag} className="tag-chip">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
