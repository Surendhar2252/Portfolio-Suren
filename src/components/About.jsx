import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import aboutAiGraphic from '../assets/about_ai_graphic.png';

export default function About() {
  return (
    <section id="about" style={{ 
      padding: '80px 3% 0', 
      maxWidth: '1450px', 
      margin: '0 auto', 
      width: '100%', 
      position: 'relative' 
    }}>
      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 64px;
          align-items: center;
        }
        .about-image-wrapper {
          position: relative;
          transform: rotate(-2.5deg);
          padding: 6px;
          border-radius: 24px;
          border: 3px solid var(--cyan);
          box-shadow: 0 0 25px rgba(6, 182, 212, 0.25);
          background: var(--bg-card);
          transition: all 0.3s ease;
          max-width: 380px;
          justify-self: center;
          width: 100%;
        }
        .about-image-wrapper:hover {
          transform: rotate(0deg) scale(1.02);
          box-shadow: 0 0 35px rgba(6, 182, 212, 0.4);
        }
        .about-image {
          width: 100%;
          height: auto;
          border-radius: 18px;
          display: block;
          object-fit: cover;
        }
        .about-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }
        .about-contact-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 15px;
          transition: color 0.2s ease;
        }
        .about-contact-item:hover {
          color: var(--cyan);
        }
        .about-contact-icon {
          color: var(--cyan);
          flex-shrink: 0;
        }
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .about-image-wrapper {
            max-width: 320px;
          }
          .about-content {
            align-items: center;
            text-align: center;
          }
          .about-contact-list {
            align-items: center !important;
          }
        }
      `}</style>

      <div className="about-grid">
        {/* Left Column: Tilted Image Card */}
        <div className="about-image-wrapper">
          <img 
            src={aboutAiGraphic} 
            alt="AI & Machine Learning Concept" 
            className="about-image"
          />
        </div>

        {/* Right Column: Text and Contact Info */}
        <div className="about-content">
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4.5vw, 46px)',
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: '24px',
            color: 'var(--text-primary)',
          }}>
            About <span className="gradient-text">Me</span>
          </h2>

          <p style={{
            fontSize: '16.5px',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: '20px',
          }}>
            I'm a passionate and detail-oriented Artificial Intelligence and Machine Learning student with a deep interest in crafting intelligent applications and modern web interfaces. I specialize in combining robust backend ML models (using Python, TensorFlow, and RAG architectures) with intuitive, responsive web experiences.
          </p>

          <p style={{
            fontSize: '16.5px',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: '32px',
          }}>
            Beyond AI/ML research, I am proficient in full-stack development using technologies like React, Node.js, and modern databases. Whether it's training LSTM models, optimizing databases, or building polished user experiences, I aim to deliver high-performance solutions that bridge the gap between AI and the web.
          </p>

          {/* Contact Details List */}
          <div className="about-contact-list" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            alignItems: 'flex-start',
            width: '100%',
          }}>
            <a href="mailto:surendhardheivathal@gmail.com" className="about-contact-item">
              <Mail size={18} className="about-contact-icon" />
              <span>surendhardheivathal@gmail.com</span>
            </a>
            <a href="tel:+919750044448" className="about-contact-item">
              <Phone size={18} className="about-contact-icon" />
              <span>+91 97500 44448</span>
            </a>
            <div className="about-contact-item" style={{ cursor: 'default' }}>
              <MapPin size={18} className="about-contact-icon" />
              <span>Tamil Nadu, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
