import React, { useRef, useState } from 'react';

const categories = ['All', 'Languages', 'Frameworks', 'AI / ML', 'DevOps'];

const skills = [
  { name: 'Python',          level: 92, category: 'Languages',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Java',            level: 75, category: 'Languages',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'SQL',             level: 80, category: 'Languages',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'React',           level: 90, category: 'Frameworks',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'FastAPI',         level: 88, category: 'Frameworks',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
  { name: 'Supabase',        level: 78, category: 'Frameworks',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg' },
  { name: 'PyTorch',         level: 85, category: 'AI / ML',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
  { name: 'TensorFlow',      level: 80, category: 'AI / ML',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
  { name: 'Machine Learning',level: 88, category: 'AI / ML',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg' },
  { name: 'Data Viz',        level: 82, category: 'AI / ML',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/plotly/plotly-original.svg' },
  { name: 'Docker',          level: 76, category: 'DevOps',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'REST APIs',       level: 92, category: 'DevOps',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
];

const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%23333'/%3E%3Ctext x='50%25' y='50%25' dy='.35em' text-anchor='middle' fill='white' font-size='10'%3E?%3C/text%3E%3C/svg%3E";

function SkillBar({ skill, index }) {
  const ref = useRef(null);
  const [inView, setInView] = React.useState(false);
  const [animatedWidth, setAnimatedWidth] = React.useState(0);
  const [isResetting, setIsResetting] = React.useState(false);

  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  React.useEffect(() => {
    if (inView) {
      setAnimatedWidth(skill.level);
    }
  }, [inView, skill.level]);

  const handleTrigger = () => {
    setIsResetting(true);
    setAnimatedWidth(0);
    setTimeout(() => {
      setIsResetting(false);
      setAnimatedWidth(skill.level);
    }, 50);
  };

  return (
    <div ref={ref} className="glass-card"
      onMouseEnter={handleTrigger}
      onClick={handleTrigger}
      style={{ 
        padding: '20px', 
        opacity: 0, 
        animation: inView ? `fadeInCard 0.5s ease ${index * 0.04}s forwards` : 'none',
        cursor: 'pointer'
      }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--btn-sec-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px' }}>
            <img src={skill.logo} alt={skill.name}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK; }} />
          </div>
          <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{skill.name}</p>
        </div>
        <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ height: '5px', width: '100%', borderRadius: '9999px', background: 'var(--glass-border)' }}>
        <div className="skill-bar-fill" style={{ 
          width: inView ? `${animatedWidth}%` : '0%',
          transition: isResetting ? 'none' : 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
        }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  const filtered = activeTab === 'All' ? skills : skills.filter(s => s.category === activeTab);

  return (
    <section id="skills" style={{ padding: '80px 3% 0', maxWidth: '1450px', margin: '0 auto', width: '100%', position: 'relative' }}>
      <style>{`@keyframes fadeInCard { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:none; } }`}</style>

      {/* Header */}
      <div className="glass-card"
        style={{ padding: '36px 40px', marginBottom: '28px', borderRadius: '16px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px' }}>
          <div>
            <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--cyan)', marginBottom: '12px', fontWeight: 700 }}>Skills</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', lineHeight: 1.25 }}>
              A strong toolkit for{' '}
              <span className="gradient-text">modern AI-driven</span> applications.
            </h2>
          </div>
          <p style={{ maxWidth: '380px', color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.6 }}>
            Frontend polish · backend performance · machine learning tooling — across the full stack.
          </p>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveTab(cat)}
              className={`filter-btn ${activeTab === cat ? 'active' : ''}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skill grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '14px', paddingBottom: '80px' }}>
        {filtered.map((skill, i) => <SkillBar key={skill.name} skill={skill} index={i} />)}
      </div>
    </section>
  );
}
