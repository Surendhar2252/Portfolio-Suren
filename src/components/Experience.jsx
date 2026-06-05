import React from 'react';

const experienceData = [
  {
    id: 1,
    role: 'AI/ML Engineering Intern',
    company: 'Research Lab, KSR CT',
    period: '2024 - Present',
    description: 'Building end-to-end ML pipelines for medical imaging and NLP tasks. Developed a CNN model for brain tumor detection achieving 95%+ accuracy, and deployed REST APIs using FastAPI with Docker for scalable inference.',
    tags: ['PyTorch', 'FastAPI', 'Python', 'OpenCV', 'Docker'],
  },
  {
    id: 2,
    role: 'Full-Stack Developer',
    company: 'Freelance Projects',
    period: '2023 - 2024',
    description: 'Designed and deployed full-stack applications using React and Node.js. Integrated Gemini AI for chatbot features (IntelliAssist), built Supabase-backed backends, and delivered responsive UIs with modern glassmorphic design.',
    tags: ['React', 'Node.js', 'Supabase', 'Gemini API', 'Tailwind CSS'],
  },
  {
    id: 3,
    role: 'DevOps & Automation Enthusiast',
    company: 'Personal Projects',
    period: '2022 - 2023',
    description: 'Explored CI/CD pipelines with Jenkins and Ansible for automated deployments. Built 2D game prototypes with Pygame and automated data collection workflows using Python scripting and PostgreSQL backends.',
    tags: ['Jenkins', 'Ansible', 'Pygame', 'Python', 'PostgreSQL'],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{
      padding: '80px 3%',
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
        }}>Experience</p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', marginBottom: '12px' }}>
          Professional Journey
        </h2>
        <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          A timeline of my professional accomplishments and technical contributions.
        </p>
      </div>

      {/* Timeline container */}
      <div style={{
        position: 'relative',
        paddingLeft: '32px',
        borderLeft: '1px solid var(--glass-border)',
        marginLeft: '8px',
      }}>
        {experienceData.map((item, i) => (
          <div key={item.id} style={{
            position: 'relative',
            marginBottom: i < experienceData.length - 1 ? '48px' : '0',
          }}>
            {/* Timeline node */}
            <div style={{
              position: 'absolute',
              left: '-38.5px', /* Center a 12px dot on a 1px border with 32px padding */
              top: '8px',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: 'var(--bg-color)',
              border: '2.5px solid var(--cyan)',
              zIndex: 2,
            }} />

            {/* Card wrapper */}
            <div
              className="glass-card"
              style={{ padding: '28px', borderRadius: '16px', transition: 'all 0.25s ease', cursor: 'default' }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateX(4px)';
                e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = '';
              }}
            >
              {/* Top row */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '16px',
                flexWrap: 'wrap',
                gap: '12px',
              }}>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {item.role}
                  </h3>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--cyan)' }}>
                    {item.company}
                  </div>
                </div>
                <span style={{
                  fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)',
                  background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)',
                  padding: '4px 10px', borderRadius: '6px',
                  textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap',
                }}>
                  {item.period}
                </span>
              </div>

              <p style={{
                fontSize: '16px', color: 'var(--text-secondary)',
                lineHeight: 1.6, marginBottom: '20px',
              }}>
                {item.description}
              </p>

              {/* Tag chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {item.tags.map(tag => (
                  <span key={tag} style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    padding: '4px 10px', borderRadius: '6px',
                    fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.1)'; e.currentTarget.style.color='#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.06)'; e.currentTarget.style.color='var(--text-secondary)'; }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
