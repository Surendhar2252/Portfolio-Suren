import React from 'react';

const educationData = [
  {
    id: 1,
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Kongu Matric Hr. Sec. School, Uthukuli, Tirupur, Tamil Nadu, India',
    period: '2019 - 2020',
    description: 'Completed secondary school education with foundational training in Science, Mathematics, and Computer science, graduating with a percentage of 71.6%.',
    tags: [],
  },
  {
    id: 2,
    degree: 'Higher Secondary Education',
    institution: 'Kongu Matric Hr. Sec. School, Uthukuli, Tirupur, Tamil Nadu, India',
    period: '2020 - 2022',
    description: 'Completed Higher Secondary Education focusing on Science and Mathematics, graduating with an overall score of 84.6%.',
    tags: [],
  },
  {
    id: 3,
    degree: 'B.E. in CSE (AIML)',
    institution: 'K.S.Rangasamy College of Technology, Tiruchengode, Tamil Nadu, India',
    period: '2022 - Present',
    description: 'Pursuing B.E. in Computer Science and Engineering with specialization in AI and Machine Learning. Maintaining a strong academic performance with a CGPA of 8.3.',
    tags: [],
  },
  {
    id: 4,
    degree: 'Fullstack Developer Intern',
    institution: 'Azhizen Solutions, Tiruchengode, Namakkal, Tamil Nadu, India',
    period: 'March, 2026 - April, 2026',
    description: 'Completed a full-stack developer internship, working on web architectures, building user interfaces, and integrating backend services.',
    tags: [],
  },
];

export default function Education() {
  return (
    <section id="education" style={{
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
        }}>Education</p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', marginBottom: '12px' }}>
          Educational Path
        </h2>
        <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          A timeline of my academic background and foundational learning.
        </p>
      </div>

      {/* Timeline container */}
      <div style={{
        position: 'relative',
        paddingLeft: '32px',
        borderLeft: '1px solid var(--glass-border)',
        marginLeft: '8px',
      }}>
        {educationData.map((item, i) => (
          <div key={item.id} style={{
            position: 'relative',
            marginBottom: i < educationData.length - 1 ? '48px' : '0',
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
              className="glass-card experience-card"
              style={{ padding: '28px', borderRadius: '16px', cursor: 'default' }}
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
                    {item.degree}
                  </h3>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--cyan)' }}>
                    {item.institution}
                  </div>
                </div>
                <span style={{
                  fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)',
                  background: 'var(--btn-sec-bg)', border: '1px solid var(--glass-border)',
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
              {item.tags.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {item.tags.map(tag => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
