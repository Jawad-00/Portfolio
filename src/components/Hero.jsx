import { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

const DownloadIcon = () => (
  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
  </svg>
);

export default function Hero() {
  const [mounted, setMounted]   = useState(false);
  const [wordIdx, setWordIdx]   = useState(0);
  const [display, setDisplay]   = useState('');
  const [deleting, setDeleting] = useState(false);
  const words = personalInfo.roles;

  useEffect(() => { const t = setTimeout(() => setMounted(true), 120); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const cur = words[wordIdx]; let t;
    if (!deleting && display.length < cur.length)      t = setTimeout(() => setDisplay(cur.slice(0, display.length + 1)), 75);
    else if (!deleting && display.length === cur.length) t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && display.length > 0)            t = setTimeout(() => setDisplay(cur.slice(0, display.length - 1)), 40);
    else { setDeleting(false); setWordIdx(i => (i + 1) % words.length); }
    return () => clearTimeout(t);
  }, [display, deleting, wordIdx, words]);

  const show = d => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.7s ease ${d}s, transform 0.7s ease ${d}s`,
  });

  const stats = [
    { value: '2+', label: 'Years Experience' },
    { value: '4+', label: 'Projects Shipped' },
    { value: '15+', label: 'Technologies' },
  ];

  const outlineBtn = { border: '1.5px solid', cursor: 'pointer', transition: 'all 0.2s ease', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 15, letterSpacing: 0, padding: '13px 28px', borderRadius: 50, background: 'transparent' };

  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-[#050810]"
      style={{ paddingTop: 110, paddingBottom: 60, paddingLeft: 24, paddingRight: 24 }}>

      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(6,182,212,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.04) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
      <div className="absolute pointer-events-none animate-glow-pulse" style={{ top: '22%', left: '18%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(6,182,212,0.1),transparent 70%)', filter: 'blur(50px)' }} />
      <div className="absolute pointer-events-none animate-glow-pulse" style={{ bottom: '20%', right: '15%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle,rgba(59,130,246,0.08),transparent 70%)', filter: 'blur(50px)', animationDelay: '1.5s' }} />

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div style={{ ...show(0.1), display: 'flex', justifyContent: 'center', marginBottom: 36 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif", padding: '8px 20px', borderRadius: 50, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', border: '1px solid rgba(6,182,212,0.3)', background: 'rgba(6,182,212,0.06)' }} className="text-cyan-600 dark:text-cyan-400">
            <span className="animate-ping-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#06b6d4', display: 'inline-block', flexShrink: 0 }} />
            Available for opportunities
          </span>
        </div>

        {/* Name — Space Grotesk 700 */}
        <div style={{ ...show(0.25), marginBottom: 18 }}>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(44px, 8.5vw, 92px)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.05,
            margin: 0,
          }} className="text-slate-900 dark:text-white">
            Jawad Bin<br />
            <span style={{ WebkitTextStroke: '2px #06b6d4', color: 'transparent' }}>Hamid</span>
          </h1>
        </div>

        {/* Typewriter */}
        <div style={{ ...show(0.4), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, minHeight: 50, marginBottom: 22 }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(18px, 3vw, 26px)', fontWeight: 600, letterSpacing: 0 }} className="text-cyan-600 dark:text-cyan-400">{display}</span>
          <span className="animate-cursor-blink" style={{ display: 'inline-block', width: 2, background: '#06b6d4', height: 'clamp(22px, 3vw, 32px)', borderRadius: 1 }} />
        </div>

        {/* Tagline */}
        <div style={{ ...show(0.55), marginBottom: 40 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(15px, 1.8vw, 18px)', fontWeight: 400, lineHeight: 1.75, maxWidth: 580, margin: '0 auto', letterSpacing: 0 }}
            className="text-slate-500 dark:text-slate-400">{personalInfo.tagline}</p>
        </div>

        {/* Buttons */}
        <div style={{ ...show(0.7), display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginBottom: 56 }}>
          <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ ...outlineBtn, border: 'none', background: '#06b6d4', color: '#000', boxShadow: '0 4px 20px rgba(6,182,212,0.25)' }}
            onMouseEnter={e => { e.currentTarget.style.background='#22d3ee'; e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 28px rgba(6,182,212,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background='#06b6d4'; e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 4px 20px rgba(6,182,212,0.25)'; }}>
            View Projects ↓
          </button>
          <a href="/Jawad-CV.pdf" download="Jawad-Bin-Hamid-CV.pdf" style={{ ...outlineBtn, borderColor: 'rgba(6,182,212,0.5)', color: '#0891b2' }}
            onMouseEnter={e => { e.currentTarget.style.background='rgba(6,182,212,0.08)'; e.currentTarget.style.transform='translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.transform='none'; }}>
            <DownloadIcon /><span className="dark:text-cyan-400">Download CV</span>
          </a>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" style={{ ...outlineBtn, borderColor: '#cbd5e1', color: '#64748b' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(6,182,212,0.5)'; e.currentTarget.style.color='#06b6d4'; e.currentTarget.style.transform='translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='#cbd5e1'; e.currentTarget.style.color='#64748b'; e.currentTarget.style.transform='none'; }}>
            GitHub ↗
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" style={{ ...outlineBtn, borderColor: '#cbd5e1', color: '#64748b' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(6,182,212,0.5)'; e.currentTarget.style.color='#06b6d4'; e.currentTarget.style.transform='translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='#cbd5e1'; e.currentTarget.style.color='#64748b'; e.currentTarget.style.transform='none'; }}>
            LinkedIn ↗
          </a>
        </div>

        {/* Stats */}
        <div style={{ ...show(0.9), display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, maxWidth: 420, margin: '0 auto 52px' }}>
          {stats.map((s, i) => (
            <div key={i} className="bg-slate-50 dark:bg-white/3 border border-slate-200 dark:border-slate-800" style={{ textAlign: 'center', padding: '18px 12px', borderRadius: 16 }}>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(24px, 4vw, 34px)', fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1 }} className="text-cyan-600 dark:text-cyan-400">{s.value}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 500, marginTop: 6, letterSpacing: 0 }} className="text-slate-500 dark:text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll */}
        <div style={{ opacity: mounted ? 1 : 0, transition: 'opacity 1s ease 1.3s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase' }} className="text-slate-400 dark:text-slate-600">scroll</span>
          <div className="animate-float" style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, #94a3b8, transparent)' }} />
        </div>
      </div>
    </section>
  );
}
