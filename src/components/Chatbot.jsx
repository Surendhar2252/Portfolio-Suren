import React, { useState, useRef, useEffect } from 'react';

const knowledgeBase = [
  { keywords: ['name'], response: 'I am Surendhar M S, an AI/ML Engineer and final-year AIML student at K.S. Rangasamy College of Technology (KSR CT).' },
  { keywords: ['role', 'job', 'title'], response: 'I work as an AI Engineer and I am a final-year AIML engineering student at KSR CT.' },
  { keywords: ['location', 'where', 'india', 'tirupur', 'tamil'], response: 'I am based in Tirupur, Tamil Nadu, India.' },
  { keywords: ['skills', 'python', 'react', 'machine learning', 'ai', 'devops', 'pytorch', 'tensorflow'], response: 'My key skills include Python, React, FastAPI, PyTorch, TensorFlow, LangChain, Docker, PostgreSQL, and CI/CD with Jenkins and Ansible.' },
  { keywords: ['brain tumor', 'cnn', 'tumor', 'model', 'medical'], response: 'I built a CNN-based deep learning model for brain tumor detection from MRI scans with 95%+ accuracy.' },
  { keywords: ['agricast', 'agri', 'agriculture', 'crop', 'prediction'], response: 'I built AgriCast, an AI-driven agricultural prediction tool for crop yield and weather forecasting.' },
  { keywords: ['intelliassist', 'gemini', 'chatbot', 'web-search', 'grounding'], response: 'I worked on IntelliAssist, a Gemini-based chatbot with web-search grounding and a polished React dashboard.' },
  { keywords: ['contact', 'email', 'reach', 'hire', 'available'], response: 'You can reach me at surendhardheivathal@gmail.com or use the contact form on this page. I\'m currently available for internships and freelance work!' },
  { keywords: ['college', 'university', 'study', 'education', 'ksr'], response: 'I am a final-year AIML student at K.S. Rangasamy College of Technology (KSR CT) in Tamil Nadu, India.' },
];

function findAnswer(text) {
  const q = text.toLowerCase();
  for (const item of knowledgeBase) {
    if (item.keywords.some(k => q.includes(k))) return item.response;
  }
  return 'I only answer questions about Surendhar M S and this portfolio. Please use the contact form for anything else!';
}

const bubbleStyle = (from) => from === 'user'
  ? { background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.25)', borderRadius: '12px 12px 2px 12px', alignSelf: 'flex-end' }
  : { background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px 12px 12px 2px', alignSelf: 'flex-start' };

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: "Hi! I'm Surendhar's portfolio assistant. Ask me about his skills, projects, or background." },
  ]);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg = { id: Date.now(), from: 'user', text: trimmed };
    const botMsg = { id: Date.now() + 1, from: 'bot', text: findAnswer(trimmed) };
    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', pointerEvents: 'none' }}>

      {/* Chat window */}
      <div style={{
        width: '320px', maxWidth: 'calc(100vw - 32px)',
        borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(11,15,25,0.96)', backdropFilter: 'blur(20px)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
        pointerEvents: open ? 'auto' : 'none',
        opacity: open ? 1 : 0, transform: open ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
        transition: 'all 0.2s ease',
        display: open ? 'flex' : 'none', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)', borderRadius: '16px 16px 0 0' }}>
          <div>
            <p style={{ fontWeight: 600, color: '#fff', fontSize: '13px' }}>Portfolio Chat</p>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Ask about Surendhar's profile</p>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close chat"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '4px 8px', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '12px' }}>
            ✕
          </button>
        </div>

        {/* Messages */}
        <div style={{ maxHeight: '280px', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{ maxWidth: '85%', padding: '10px 12px', fontSize: '13px', lineHeight: 1.5, color: '#e2e8f0', wordBreak: 'break-word', ...bubbleStyle(msg.from) }}>
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)', borderRadius: '0 0 16px 16px', display: 'flex', gap: '8px' }}>
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleSend(); } }}
            placeholder="Ask about projects, skills..."
            style={{ flex: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '13px', outline: 'none', fontFamily: 'var(--font-sans)', transition: 'all 0.2s' }}
            onFocus={e => e.target.style.borderColor = 'rgba(99, 102, 241, 0.4)'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
          <button onClick={handleSend}
            style={{ padding: '8px 14px', borderRadius: '8px', background: 'var(--accent-gradient)', border: 'none', color: '#ffffff', fontWeight: 600, fontSize: '13px', cursor: 'pointer', flexShrink: 0 }}>
            Send
          </button>
        </div>
      </div>

      {/* Toggle button */}
      <button onClick={() => setOpen(p => !p)} aria-label={open ? 'Close chatbot' : 'Open chatbot'}
        style={{
          width: '48px', height: '48px', borderRadius: '50%',
          background: 'var(--accent-gradient)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.25s ease',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
          pointerEvents: 'auto',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = open ? 'rotate(45deg) scale(1.05)' : 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(99, 102, 241, 0.4)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = open ? 'rotate(45deg)' : 'rotate(0deg)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(99, 102, 241, 0.3)'; }}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style={{ width: '22px', height: '22px', stroke: '#ffffff', fill: 'none', strokeWidth: 2 }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12.75L21 3.5 13.5 21 10.5 13.5 2.5 12.75Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21L21 3.5" />
        </svg>
      </button>
    </div>
  );
}
