import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import nauonmeshCert from '../assets/nauonmesh-cert.png';
import tcsCodevita from '../assets/tcs_codevita.png';

const achievementData = [
  {
    id: 1,
    title: 'Navonmesh 2.0 Top Finalist',
    issuer: 'National Level Tech Hackathon - 2024',
    description: 'Top 15 performer for building AgriCast, an intelligent deep learning prototype for crop price prediction.',
    tags: ['Machine Learning', 'AgriCast', 'Hackathon', 'Python'],
    metrics: [
      { icon: '🏆', value: 'Top 15', label: 'Ranking' },
      { icon: '💡', value: 'Prototype', label: 'AgriCast ML' },
      { icon: '📅', value: '2024', label: 'Year' }
    ],
    image: nauonmeshCert,
    link: `${import.meta.env.BASE_URL}Navonmesh_Participation_Certificate.pdf`
  },
  {
    id: 2,
    title: 'TCS Codevita Season 13',
    issuer: 'Secured global rank of 5713',
    description: 'Achievement in securing a global rank of 5713 and demonstrating exceptional competitive coding skills.',
    tags: ['Competitive Coding', 'Algorithms', 'Data Structures', 'C++ / Python'],
    metrics: [
      { icon: '🌍', value: '5713', label: 'Global Rank' },
      { icon: '⚡', value: 'Season 13', label: 'Event Edition' },
      { icon: '💻', value: 'Coding', label: 'Category' }
    ],
    image: tcsCodevita,
    link: `${import.meta.env.BASE_URL}TCS_CodeVita_Season13_surendhar_m_s.pdf`
  }
];

export default function Achievements() {
  return (
    <section id="achievements" style={{ padding: '80px 3% 0', maxWidth: '1450px', margin: '0 auto', width: '100%', position: 'relative' }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: '36px 40px', marginBottom: '28px', borderRadius: '16px' }}>
        <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--cyan)', marginBottom: '12px', fontWeight: 700 }}>Achievements</p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', lineHeight: 1.25, marginBottom: '12px' }}>
          Milestones &{' '}
          <span className="gradient-text">Recognitions</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '680px', lineHeight: 1.6 }}>
          Highlights of my academic and technical hackathon accomplishments, competitive programming achievements, and certifications.
        </p>
      </div>

      {/* Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px', paddingBottom: '80px' }}>
        {achievementData.map(item => (
          <div key={item.id} className="glass-card"
            onMouseEnter={e => {
              const img = e.currentTarget.querySelector('.achievement-image');
              if (img) img.style.transform = 'scale(1.06)';
            }}
            onMouseLeave={e => {
              const img = e.currentTarget.querySelector('.achievement-image');
              if (img) img.style.transform = 'scale(1)';
            }}
            style={{ display: 'flex', flexDirection: 'column', borderRadius: '16px', padding: '24px', position: 'relative', overflow: 'hidden' }}>

            {/* Visual header */}
            <div style={{ width: '100%', height: '180px', borderRadius: '8px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)', marginBottom: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
              <img
                src={item.image}
                alt={item.title}
                className="achievement-image"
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
              }}>{item.issuer}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{item.title}</h3>
              <a href={item.link} target="_blank" rel="noreferrer" aria-label={`Link to ${item.title} certificate`}
                style={{ color: 'var(--text-muted)', transition: 'all 0.2s ease', flexShrink: 0 }}
                onMouseEnter={e => { e.currentTarget.style.color='var(--cyan)'; e.currentTarget.style.transform='translate(2px,-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.transform='none'; }}>
                <ArrowUpRight size={18} />
              </a>
            </div>

            <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>{item.description}</p>

            {/* Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '16px' }}>
              {item.metrics.map(m => (
                <div key={m.label} style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '10px 4px', textAlign: 'center' }}>
                  <p style={{ fontSize: '14px', marginBottom: '2px' }}>{m.icon}</p>
                  <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>{m.value}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.3, marginTop: '2px' }}>{m.label}</p>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px', marginTop: 'auto' }}>
              {item.tags.map(tag => (
                <span key={tag} className="tag-chip">{tag}</span>
              ))}
            </div>

            {/* Links */}
            <div style={{ display: 'flex' }}>
              <a href={item.link} target="_blank" rel="noreferrer"
                className="btn-secondary"
                style={{ width: '100%', justifyContent: 'center', padding: '10px', borderRadius: '8px', fontSize: '15px', fontWeight: 600, textDecoration: 'none' }}>
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
