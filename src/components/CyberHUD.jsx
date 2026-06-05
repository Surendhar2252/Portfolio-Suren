import React, { useState, useEffect, useRef } from 'react';
import { Settings, Cpu, Database, Activity, RefreshCw, Layers } from 'lucide-react';

const THEMES = [
  {
    name: 'Cyberpunk Neon',
    cyan: '#06b6d4',
    purple: '#6366f1',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)',
    rainColor: '#06b6d4',
  },
  {
    name: 'Matrix Emerald',
    cyan: '#10b981',
    purple: '#34d399',
    gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    rainColor: '#10b981',
  },
  {
    name: 'Synthwave Purple',
    cyan: '#f43f5e',
    purple: '#d946ef',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #d946ef 100%)',
    rainColor: '#d946ef',
  }
];

export default function CyberHUD() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeThemeIdx, setActiveThemeIdx] = useState(0);
  const [matrixActive, setMatrixActive] = useState(false);
  
  // Mock AI Telemetry states
  const [cpu, setCpu] = useState(38.4);
  const [latency, setLatency] = useState(118);
  const [agentStatus, setAgentStatus] = useState('SYNCED');

  const canvasRef = useRef(null);

  // Apply theme to document elements
  useEffect(() => {
    const currentTheme = THEMES[activeThemeIdx];
    document.documentElement.style.setProperty('--cyan', currentTheme.cyan);
    document.documentElement.style.setProperty('--purple', currentTheme.purple);
    document.documentElement.style.setProperty('--accent-gradient', currentTheme.gradient);
  }, [activeThemeIdx]);

  // Fluctuating Telemetry data
  useEffect(() => {
    const timer = setInterval(() => {
      setCpu(prev => {
        const delta = (Math.random() - 0.5) * 4;
        const next = prev + delta;
        return parseFloat(Math.max(15, Math.min(85, next)).toFixed(1));
      });
      setLatency(prev => {
        const delta = Math.floor((Math.random() - 0.5) * 12);
        const next = prev + delta;
        return Math.max(80, Math.min(220, next));
      });
      setAgentStatus(prev => {
        const rand = Math.random();
        if (rand > 0.95) return 'RETRIEVING RAG';
        if (rand > 0.90) return 'ANALYZING';
        return 'SYNCED';
      });
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  // Matrix falling rain simulation
  useEffect(() => {
    if (!matrixActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Characters list (katakana, binary, latin digits)
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソ';
    const charArr = chars.split('');
    const fontSize = 16;
    const columns = Math.ceil(canvas.width / fontSize);

    // Array of drops (y coordinate)
    const drops = Array(columns).fill(1);

    const draw = () => {
      // Create trailing effect
      ctx.fillStyle = 'rgba(10, 10, 15, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = THEMES[activeThemeIdx].rainColor;
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = charArr[Math.floor(Math.random() * charArr.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        // Random reset to top once drop is past canvas height or randomized chance
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [matrixActive, activeThemeIdx]);

  return (
    <>
      {/* Matrix falling rain canvas */}
      {matrixActive && (
        <canvas
          ref={canvasRef}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: -1,
            pointerEvents: 'none',
            opacity: 0.12,
          }}
        />
      )}

      {/* Floating HUD Widget */}
      <div style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        fontFamily: 'monospace',
      }}>
        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open System Settings Widget"
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: 'rgba(10, 10, 15, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(12px)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 15px var(--cyan)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.1) rotate(45deg)';
            e.currentTarget.style.borderColor = 'var(--cyan)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
          }}
        >
          <Settings size={22} style={{ color: 'var(--cyan)' }} />
        </button>

        {/* HUD Overlay Panel */}
        {isOpen && (
          <div className="glass-card" style={{
            position: 'absolute',
            bottom: '68px',
            right: 0,
            width: '320px',
            background: 'rgba(10, 10, 15, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            animation: 'fadeInUpHUD 0.25s ease-out forwards',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}>
            <style>{`
              @keyframes fadeInUpHUD {
                from { opacity: 0; transform: translateY(15px); }
                to { opacity: 1; transform: translateY(0); }
              }
            `}</style>

            {/* Widget Title */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="pulse-dot" style={{ backgroundColor: '#10b981', width: '8px', height: '8px' }} />
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', color: '#fff' }}>SYSTEM DIAGNOSTICS</span>
              </div>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>v2.0.4-Sync</span>
            </div>

            {/* Live Telemetry */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* CPU load */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '11px' }}>
                  <Cpu size={14} style={{ color: 'var(--cyan)' }} />
                  <span>AI MODEL CORES</span>
                </div>
                <span style={{ fontSize: '11px', color: '#fff', fontWeight: 600 }}>{cpu}%</span>
              </div>
              <div style={{ height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${cpu}%`, background: 'var(--accent-gradient)', transition: 'width 0.5s ease' }} />
              </div>

              {/* RAG Latency */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                  <Activity size={14} style={{ color: 'var(--cyan)' }} />
                  <span>VECTOR LATENCY</span>
                </div>
                <span style={{ color: '#fff', fontWeight: 600 }}>{latency}ms</span>
              </div>

              {/* Active Agent */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                  <Database size={14} style={{ color: 'var(--cyan)' }} />
                  <span>RAG DATASTORE</span>
                </div>
                <span style={{ color: '#fff', fontWeight: 600 }}>Qdrant VDB</span>
              </div>

              {/* Status */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                  <Layers size={14} style={{ color: 'var(--cyan)' }} />
                  <span>AGENT PIPELINE</span>
                </div>
                <span style={{
                  color: agentStatus === 'SYNCED' ? '#10b981' : 'var(--cyan)',
                  fontWeight: 700,
                  fontSize: '9px',
                  border: `1px solid ${agentStatus === 'SYNCED' ? '#10b981' : 'var(--cyan)'}`,
                  padding: '2px 6px',
                  borderRadius: '4px',
                  background: 'rgba(0,0,0,0.2)'
                }}>{agentStatus}</span>
              </div>
            </div>

            {/* Customizers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '14px' }}>
              
              {/* Theme Selector */}
              <div>
                <p style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '8px' }}>SELECT INTERACTION THEME</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {THEMES.map((theme, idx) => (
                    <button
                      key={theme.name}
                      onClick={() => setActiveThemeIdx(idx)}
                      title={theme.name}
                      style={{
                        flex: 1,
                        padding: '6px',
                        borderRadius: '6px',
                        background: activeThemeIdx === idx ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.02)',
                        border: `1px solid ${activeThemeIdx === idx ? 'var(--cyan)' : 'rgba(255,255,255,0.08)'}`,
                        color: activeThemeIdx === idx ? '#fff' : 'var(--text-muted)',
                        fontSize: '9px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px',
                        fontWeight: 600,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: theme.cyan,
                        display: 'inline-block'
                      }} />
                      {theme.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Matrix Switch */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '12px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '11px', color: '#fff', fontWeight: 600 }}>MATRIX DIGITAL RAIN</span>
                  <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>Inject active background overlay</span>
                </div>
                
                {/* Switch Slider */}
                <button
                  onClick={() => setMatrixActive(!matrixActive)}
                  style={{
                    width: '44px',
                    height: '22px',
                    borderRadius: '11px',
                    background: matrixActive ? 'var(--cyan)' : 'rgba(255, 255, 255, 0.08)',
                    border: 'none',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease',
                  }}
                >
                  <span style={{
                    position: 'absolute',
                    top: '2px',
                    left: matrixActive ? '24px' : '2px',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: '#fff',
                    transition: 'left 0.2s ease',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                  }} />
                </button>
              </div>

            </div>
          </div>
        )}
      </div>
    </>
  );
}
