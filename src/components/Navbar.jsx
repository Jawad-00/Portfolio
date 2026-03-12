import { useState, useEffect, useRef } from 'react';

const SunIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
  </svg>
);

const navLinks = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];

export default function Navbar({ dark, setDark }) {
  const [active, setActive]     = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 900);
  const menuRef                 = useRef(null);

  useEffect(() => {
    const fn = () => {
      setIsMobile(window.innerWidth < 900);
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.3 }
    );
    navLinks.forEach((l) => { const el = document.getElementById(l.toLowerCase()); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const fn = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  /* ─── DESKTOP NOTCH ──────────────────────────────── */
  if (!isMobile) {
    return (
      <div className="notch-nav">
        <div className="notch-inner">
          <button className="notch-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="text-slate-900 dark:text-white">J</span>
            <span style={{ color: '#06b6d4' }}>.</span>
          </button>

          <div className="notch-divider" />

          {navLinks.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className={`notch-link${active === l.toLowerCase() ? ' active' : ''}`}
            >
              {l}
            </button>
          ))}

          <div className="notch-divider" />

          <button className="notch-icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>

          <a href="/Jawad-CV.pdf" download="Jawad-Bin-Hamid-CV.pdf" className="notch-btn">
            <DownloadIcon />
            Download CV
          </a>
        </div>
      </div>
    );
  }

  /* ─── MOBILE NAV ─────────────────────────────────── */
  return (
    <header className="mobile-nav" ref={menuRef}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
          <button className="notch-logo" style={{ fontSize: 20 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="text-slate-900 dark:text-white">J</span>
            <span style={{ color: '#06b6d4' }}>.</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button className="notch-icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
            <a href="/Jawad-CV.pdf" download="Jawad-Bin-Hamid-CV.pdf" className="notch-btn" style={{ fontSize: 11, padding: '7px 12px' }}>
              <DownloadIcon /> CV
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px 4px', display: 'flex', flexDirection: 'column', gap: 5, flexShrink: 0 }}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} style={{
                  display: 'block', width: 22, height: 2, borderRadius: 2,
                  background: dark ? '#94a3b8' : '#475569',
                  transition: 'all 0.3s ease',
                  transform: menuOpen
                    ? i === 0 ? 'rotate(45deg) translateY(7px)' : i === 2 ? 'rotate(-45deg) translateY(-7px)' : 'none'
                    : 'none',
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu-panel" style={{ borderTop: dark ? '1px solid rgba(6,182,212,0.1)' : '1px solid rgba(0,0,0,0.06)', paddingBottom: 14, paddingTop: 8 }}>
            {navLinks.map((l) => (
              <button key={l} onClick={() => scrollTo(l)} style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '10px 12px', borderRadius: 10, border: 'none', marginBottom: 2,
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: active === l.toLowerCase() ? 600 : 500,
                letterSpacing: 0, cursor: 'pointer', transition: 'all 0.15s ease',
                background: active === l.toLowerCase() ? 'rgba(6,182,212,0.1)' : 'transparent',
                color: active === l.toLowerCase() ? '#06b6d4' : dark ? '#94a3b8' : '#64748b',
              }}>
                {l}
              </button>
            ))}
            <a href="/Jawad-CV.pdf" download="Jawad-Bin-Hamid-CV.pdf" style={{
              display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0 0',
              padding: '10px 12px', borderRadius: 10, border: 'none',
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
              background: 'rgba(6,182,212,0.1)', color: '#06b6d4', textDecoration: 'none',
            }}>
              <DownloadIcon /> Download CV
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
