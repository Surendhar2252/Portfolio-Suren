import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import intelliassistMockup from '../assets/intelliassist_mockup.png';
import brainTumorCnnMockup from '../assets/brain_tumor_cnn_mockup.png';
import agricastMockup from '../assets/agricast_mockup.png';

const filterTabs = ['All', 'AI / ML', 'Full-Stack', 'Automation'];

const projects = [
  {
    id: 1, title: 'IntelliAssist', category: 'AI / ML',
    description: 'A Gemini-based AI chatbot platform with web-search grounding, real-time responses, and a polished React dashboard.',
    tags: ['React', 'FastAPI', 'Gemini API', 'Python'],
    metrics: [{ icon: '🤖', value: 'Gemini', label: 'LLM Backend' }, { icon: '⚡', value: '<2s', label: 'Response time' }, { icon: '🔍', value: 'Live', label: 'Web grounding' }],
    featured: true, github: 'https://github.com/Surendhar2252', live: '#',
    image: intelliassistMockup,
  },
  {
    id: 2, title: 'Brain Tumor CNN', category: 'AI / ML',
    description: 'A CNN-based deep learning model for brain tumor detection from MRI scans with explainable attention heatmaps for clinician review.',
    tags: ['PyTorch', 'Python', 'OpenCV', 'FastAPI'],
    metrics: [{ icon: '🎯', value: '95%', label: 'Validation accuracy' }, { icon: '🧠', value: 'CNN', label: 'Architecture' }, { icon: '🖼️', value: 'MRI', label: 'Imaging data' }],
    featured: false, github: 'https://github.com/Surendhar2252', live: '#',
    image: brainTumorCnnMockup,
  },
  {
    id: 3, title: 'AgriCast', category: 'Full-Stack',
    description: 'An AI-driven agricultural prediction tool forecasting crop yields and weather patterns using ML models and real-time data.',
    tags: ['Python', 'React', 'TensorFlow', 'PostgreSQL'],
    metrics: [{ icon: '🌾', value: 'Crop', label: 'Yield prediction' }, { icon: '☁️', value: 'Real-time', label: 'Weather data' }, { icon: '📊', value: 'ML', label: 'Forecasting' }],
    featured: false, github: 'https://github.com/Surendhar2252', live: '#',
    image: agricastMockup,
  },
];

export default function Projects() {
  const [activeFilter, setFilter] = useState('All');
  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" style={{ padding: '80px 3% 0', maxWidth: '1450px', margin: '0 auto', width: '100%', position: 'relative' }}>

      {/* Header */}
      <div className="glass-card" style={{ padding: '36px 40px', marginBottom: '28px', borderRadius: '16px' }}>
        <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--cyan)', marginBottom: '12px', fontWeight: 700 }}>Projects</p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', lineHeight: 1.25, marginBottom: '12px' }}>
          Selected work in{' '}
          <span className="gradient-text">AI, automation,</span> and full-stack delivery.
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '680px', marginBottom: '28px', lineHeight: 1.6 }}>
          Real engineering complexity — model training, distributed APIs, responsive interfaces, and engineered pipelines.
        </p>

        {/* Filter tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {filterTabs.map(tab => (
            <button key={tab} onClick={() => setFilter(tab)}
              style={{
                borderRadius: '8px', padding: '10px 20px', fontSize: '15px', fontWeight: 600,
                cursor: 'pointer', transition: 'all 0.2s ease',
                background: activeFilter === tab ? 'var(--text-primary)' : 'rgba(255,255,255,0.02)',
                color: activeFilter === tab ? 'var(--bg-color)' : 'var(--text-secondary)',
                border: activeFilter === tab ? '1px solid var(--text-primary)' : '1px solid var(--glass-border)',
                outline: 'none',
              }}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Project cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px', paddingBottom: '80px' }}>
        {filtered.map(project => (
          <div key={project.id} className="glass-card"
            onMouseEnter={e => {
              const img = e.currentTarget.querySelector('.project-image');
              if (img) img.style.transform = 'scale(1.06)';
            }}
            onMouseLeave={e => {
              const img = e.currentTarget.querySelector('.project-image');
              if (img) img.style.transform = 'scale(1)';
            }}
            style={{ display: 'flex', flexDirection: 'column', borderRadius: '16px', padding: '24px', position: 'relative', overflow: 'hidden' }}>

            {/* Visual header */}
            <div style={{ width: '100%', height: '180px', borderRadius: '8px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)', marginBottom: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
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
              }}>{project.category}</span>
              
              {project.featured && (
                <span style={{
                  fontSize: '13px', fontWeight: 600, padding: '3px 8px', borderRadius: '6px',
                  background: 'rgba(99, 102, 241, 0.1)',
                  color: 'var(--purple)',
                  border: '1px solid rgba(99, 102, 241, 0.25)',
                }}>✦ Featured</span>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{project.title}</h3>
              <a href={project.github} target="_blank" rel="noreferrer" aria-label={`Link to ${project.title} on GitHub`}
                style={{ color: 'var(--text-muted)', transition: 'all 0.2s ease', flexShrink: 0 }}
                onMouseEnter={e => { e.currentTarget.style.color='var(--cyan)'; e.currentTarget.style.transform='translate(2px,-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.transform='none'; }}>
                <ArrowUpRight size={18} />
              </a>
            </div>

            <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>{project.description}</p>

            {/* Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '16px' }}>
              {project.metrics.map(m => (
                <div key={m.label} style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '10px 4px', textAlign: 'center' }}>
                  <p style={{ fontSize: '14px', marginBottom: '2px' }}>{m.icon}</p>
                  <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>{m.value}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.3, marginTop: '2px' }}>{m.label}</p>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px', marginTop: 'auto' }}>
              {project.tags.map(tag => (
                <span key={tag} style={{ fontSize: '13px', fontWeight: 600, padding: '3px 8px', borderRadius: '6px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', color: 'var(--text-secondary)' }}>{tag}</span>
              ))}
            </div>

            {/* Links */}
            <div style={{ display: 'flex' }}>
              <a href={project.github} target="_blank" rel="noreferrer"
                style={{ width: '100%', textAlign: 'center', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '15px', fontWeight: 600, transition: 'all 0.2s ease', background: 'rgba(255,255,255,0.02)', textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='var(--cyan)'; e.currentTarget.style.color='var(--text-primary)'; e.currentTarget.style.background='rgba(99, 102, 241, 0.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='var(--glass-border)'; e.currentTarget.style.color='var(--text-secondary)'; e.currentTarget.style.background='rgba(255,255,255,0.02)'; }}>
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
