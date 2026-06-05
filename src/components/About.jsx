import React, { useRef, useState, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import aboutAiGraphic from '../assets/about_ai_graphic.png';

function CounterNumber({ end, suffix }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const duration = 1200; // ms
    const stepTime = 16;
    const steps = duration / stepTime;
    const inc = end / steps;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= end) {
        setCount(end);
        clearInterval(t);
      } else {
        setCount(Math.ceil(cur));
      }
    }, stepTime);
    return () => clearInterval(t);
  }, [inView, end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" style={{ 
      padding: '80px 3% 0', 
      maxWidth: '1450px', 
      margin: '0 auto', 
      width: '100%', 
      position: 'relative' 
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        gap: '60px',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
      }}>
        {/* Left column: AI Illustration */}
        <div style={{
          flex: '1 1 360px',
          maxWidth: '440px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <img 
            src={aboutAiGraphic} 
            alt="AI & Machine Learning Concept" 
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Right column: Content */}
        <div style={{
          flex: '1.6 1 550px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}>
          {/* Header text */}
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4.5vw, 46px)',
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: '20px',
            color: 'var(--text-primary)',
          }}>
            Passionate about <span className="gradient-text">AI &amp; Innovation</span>
          </h2>

          {/* Description */}
          <p style={{
            fontSize: '17px',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: '32px',
          }}>
            Final-year B.E. in Artificial Intelligence and Machine Learning student with hands-on expertise in developing intelligent systems using Python, TensorFlow, Flask, OpenCV, LSTM networks, and RAG architectures. Passionate about automation, computer vision, and deploying production-ready AI solutions.
          </p>

          {/* Education Journey Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '20px',
          }}>
            <GraduationCap size={24} style={{ color: 'var(--cyan)' }} />
            <h3 style={{
              fontSize: '20px',
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}>Education Journey</h3>
          </div>

          {/* Education Journey Timeline */}
          <div style={{
            position: 'relative',
            paddingLeft: '24px',
            borderLeft: '2px solid rgba(99, 102, 241, 0.3)',
            marginBottom: '40px',
            width: '100%',
            textAlign: 'left',
          }}>
            {/* Dot */}
            <div style={{
              position: 'absolute',
              left: '-6px',
              top: '6px',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: 'var(--purple)',
              boxShadow: '0 0 10px var(--purple)',
            }} />
            
            {/* Year */}
            <div style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--cyan)',
              marginBottom: '6px',
            }}>
              2022-2026
            </div>

            {/* Course Title */}
            <h4 style={{
              fontSize: '18px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '4px',
            }}>
              B.E. in Artificial Intelligence and Machine Learning
            </h4>

            {/* College */}
            <p style={{
              fontSize: '16px',
              color: 'var(--text-secondary)',
            }}>
              K.S.Rangasamy College of Technology, Tiruchengode
            </p>
          </div>

          {/* Stats Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            width: '100%',
          }}>
            {/* Card 1: Academic Year */}
            <div className="glass-card" style={{
              padding: '20px 16px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '120px',
            }}>
              <div style={{
                fontSize: '20px',
                fontWeight: 800,
                color: 'var(--text-primary)',
                lineHeight: 1.3,
                marginBottom: '6px',
                fontFamily: 'var(--font-sans)',
              }}>
                Final<br />Year<br />(2026)
              </div>
              <div style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                Academic Year
              </div>
            </div>

            {/* Card 2: Projects Completed */}
            <div className="glass-card" style={{
              padding: '20px 16px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '120px',
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: 800,
                color: 'var(--purple)',
                marginBottom: '6px',
                fontFamily: 'var(--font-sans)',
              }}>
                <CounterNumber end={3} suffix="+" />
              </div>
              <div style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                Projects Completed
              </div>
            </div>

            {/* Card 3: Certifications */}
            <div className="glass-card" style={{
              padding: '20px 16px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '120px',
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: 800,
                color: 'var(--purple)',
                marginBottom: '6px',
                fontFamily: 'var(--font-sans)',
              }}>
                <CounterNumber end={4} suffix="+" />
              </div>
              <div style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                Certifications Earned
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
