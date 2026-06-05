import React, { useState } from 'react';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const contactLinks = [
  {
    label: 'GitHub', href: 'https://github.com/Surendhar2252', description: 'Check out my repositories',
    color: 'from-slate-400 to-slate-200',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px', fill: 'currentColor' }} aria-hidden="true">
        <path d="M12 0.297c-6.63 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.387 0.6 0.113 0.82-0.258 0.82-0.577 0-0.285-0.01-1.04-0.015-2.04-3.338 0.724-4.042-1.61-4.042-1.61-0.546-1.387-1.333-1.756-1.333-1.756-1.089-0.744 0.083-0.729 0.083-0.729 1.205 0.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495 0.997 0.108-0.775 0.418-1.305 0.76-1.605-2.665-0.305-5.466-1.332-5.466-5.93 0-1.31 0.469-2.381 1.236-3.221-0.124-0.303-0.536-1.524 0.117-3.176 0 0 1.008-0.322 3.301 1.23 0.957-0.266 1.983-0.399 3.003-0.404 1.02 0.005 2.047 0.138 3.006 0.404 2.291-1.552 3.297-1.23 3.297-1.23 0.655 1.653 0.243 2.874 0.119 3.176 0.77 0.84 1.235 1.911 1.235 3.221 0 4.61-2.804 5.624-5.476 5.921 0.43 0.37 0.823 1.102 0.823 2.222 0 1.606-0.015 2.899-0.015 3.293 0 0.322 0.218 0.694 0.825 0.576 4.765-1.589 8.199-6.087 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn', href: 'https://www.linkedin.com/in/surendhar2005/', description: 'Connect professionally',
    color: 'from-blue-400 to-blue-600',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px', fill: 'currentColor' }} aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-0.026-3.038-1.852-3.038-1.853 0-2.136 1.445-2.136 2.939v5.668h-3.554v-11.5h3.414v1.571h0.049c0.476-0.9 1.637-1.852 3.369-1.852 3.601 0 4.267 2.368 4.267 5.456v6.325zm-16.358-13.1c-1.145 0-2.075-0.929-2.075-2.075s0.93-2.075 2.075-2.075 2.075 0.929 2.075 2.075-0.93 2.075-2.075 2.075zm1.777 13.1h-3.554v-11.5h3.554v11.5zm18.134-20.452h-22.002c-0.551 0-0.998 0.447-0.998 0.998v22.004c0 0.551 0.447 0.998 0.998 0.998h22.002c0.551 0 0.998-0.447 0.998-0.998v-22.004c0-0.551-0.447-0.998-0.998-0.998z" />
      </svg>
    ),
  },
  {
    label: 'Email', href: 'mailto:surendhardheivathal@gmail.com', description: 'surendhardheivathal@gmail.com',
    color: 'from-cyan-400 to-indigo-500',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px', fill: 'currentColor' }} aria-hidden="true">
        <path d="M12 12.713l-11.99-8.713v14.001c0 0.55 0.45 0.999 1 0.999h21.999c0.55 0 1-0.449 1-0.999v-14.001l-11.999 8.713zM12 9.734l10.683-7.765h-21.366l10.683 7.765z" />
      </svg>
    ),
  },
];

const inputStyle = (focused) => ({
  width: '100%', background: 'transparent', border: 'none',
  borderBottom: `1px solid ${focused ? 'var(--cyan)' : 'rgba(255,255,255,0.08)'}`,
  padding: '12px 4px', color: '#fff', fontSize: '15px',
  fontFamily: 'var(--font-sans)', outline: 'none', transition: 'border-color 0.25s ease',
});

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [focused, setFocused] = useState('');

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setStatus({ type: 'error', message: 'Name is required.' }); return; }
    if (!/\S+@\S+\.\S+/.test(form.email)) { setStatus({ type: 'error', message: 'Please enter a valid email.' }); return; }
    if (form.message.trim().length < 10) { setStatus({ type: 'error', message: 'Message must be at least 10 characters.' }); return; }

    setStatus({ type: 'success', message: 'Your message has been sent successfully!' });
    setForm({ name: '', email: '', message: '' });
    confetti({ particleCount: 100, spread: 60, origin: { y: 0.6 }, colors: ['#3b82f6', '#6366f1', '#ffffff'] });
    setTimeout(() => setStatus({ type: '', message: '' }), 5000);
  };

  return (
    <section id="contact" style={{ padding: '80px 3% 0', maxWidth: '1450px', margin: '0 auto', width: '100%', position: 'relative' }}>

      {/* Header */}
      <div className="glass-card"
        style={{ padding: '36px 40px', marginBottom: '28px', borderRadius: '16px' }}>
        <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--cyan)', marginBottom: '12px', fontWeight: 700 }}>Contact</p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', lineHeight: 1.25, marginBottom: '12px' }}>
          Let's build the <span className="gradient-text">next intelligent</span> product together.
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '680px', lineHeight: 1.6 }}>
          Whether you have a research prototype, startup idea, or ML integration challenge — I'm ready to take it from concept to production.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', paddingBottom: '80px' }}>

        {/* Left: social links */}
        <div className="glass-card"
          style={{ padding: '36px 40px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', fontWeight: 500 }}>Find me on</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {contactLinks.map(item => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 14px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)', transition: 'all 0.25s ease', color: 'var(--text-primary)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(99, 102, 241, 0.3)'; e.currentTarget.style.background='rgba(99, 102, 241, 0.02)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='var(--glass-border)'; e.currentTarget.style.background='rgba(255,255,255,0.02)'; }}>
                <span style={{ width: '36px', height: '36px', borderRadius: '6px', background: `linear-gradient(135deg, ${item.color.split(' ')[1]}, ${item.color.split(' ')[3] || '#4f46e5'})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
                  {item.icon}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '16px' }}>{item.label}</p>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.description}</p>
                </div>
                <svg style={{ width: '14px', height: '14px', color: 'var(--text-muted)', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            ))}
          </div>

          {/* Availability */}
          <div style={{ marginTop: '8px', borderRadius: '8px', border: '1px solid rgba(52,211,153,0.15)', background: 'rgba(52,211,153,0.03)', padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="pulse-dot" />
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#34d399' }}>Currently Available</p>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Open to internships, part-time roles, freelance projects, and research collaborations. Response time: &lt; 24 hours.
            </p>
          </div>
        </div>

        {/* Right: contact form */}
        <div className="glass-card" style={{ padding: '36px 40px', borderRadius: '16px' }}>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '24px' }}>Send a message</p>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {[
                { name: 'name', label: 'Full Name', type: 'text' },
                { name: 'email', label: 'Email Address', type: 'email' },
              ].map(field => (
                <div key={field.name} style={{ position: 'relative' }}>
                  <input type={field.type} name={field.name} id={`contact-${field.name}`} placeholder=" "
                    style={{ ...inputStyle(focused === field.name), fontSize: '17px' }}
                    value={form[field.name]} onChange={handleChange}
                    onFocus={() => setFocused(field.name)} onBlur={() => setFocused('')} />
                  <span style={{ position: 'absolute', bottom: 0, left: 0, height: '2px', width: focused === field.name ? '100%' : '0%', background: 'var(--accent-gradient)', transition: 'width 0.3s ease' }} />
                  <label htmlFor={`contact-${field.name}`} style={{ position: 'absolute', left: '4px', top: focused === field.name || form[field.name] ? '-14px' : '12px', fontSize: focused === field.name || form[field.name] ? '13px' : '16px', color: focused === field.name ? 'var(--cyan)' : 'var(--text-muted)', transition: 'all 0.25s ease', pointerEvents: 'none', fontWeight: focused === field.name || form[field.name] ? 600 : 400 }}>
                    {field.label}
                  </label>
                </div>
              ))}

              <div style={{ position: 'relative' }}>
                <textarea name="message" id="contact-message" placeholder=" " rows={4}
                  style={{ ...inputStyle(focused === 'message'), resize: 'none', minHeight: '100px', fontSize: '17px' }}
                  value={form.message} onChange={handleChange}
                  onFocus={() => setFocused('message')} onBlur={() => setFocused('')} />
                <span style={{ position: 'absolute', bottom: 0, left: 0, height: '2px', width: focused === 'message' ? '100%' : '0%', background: 'var(--accent-gradient)', transition: 'width 0.3s ease' }} />
                <label htmlFor="contact-message" style={{ position: 'absolute', left: '4px', top: focused === 'message' || form.message ? '-14px' : '12px', fontSize: focused === 'message' || form.message ? '13px' : '16px', color: focused === 'message' ? 'var(--cyan)' : 'var(--text-muted)', transition: 'all 0.25s ease', pointerEvents: 'none', fontWeight: focused === 'message' || form.message ? 600 : 400 }}>
                  Tell me about your project
                </label>
              </div>

              {status.message && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px', fontWeight: 500, color: status.type === 'success' ? 'var(--cyan)' : '#f43f5e' }}>
                  {status.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                  {status.message}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
                <button type="submit" className="liquid-btn"
                  style={{ padding: '12px 28px', fontSize: '15px', fontWeight: 700, color: '#0a0a0f', background: '#ffffff', borderRadius: '8px', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--cyan)'; e.currentTarget.style.color = '#ffffff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#0a0a0f'; }}>
                  Send Message <Send size={14} />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
