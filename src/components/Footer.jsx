import { personalInfo } from '../data/portfolioData';
const navLinks = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];
export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#030609] border-t border-slate-200 dark:border-slate-900" style={{ padding: '36px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }} className="text-slate-900 dark:text-white">
          J<span style={{ color: '#06b6d4' }}>.</span>
        </button>
        <nav style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 20px' }}>
          {navLinks.map(l => (
            <button key={l} onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', transition: 'color 0.2s', letterSpacing: 0 }}
              className="text-slate-400 dark:text-slate-600 hover:text-cyan-600 dark:hover:text-cyan-400">{l}</button>
          ))}
        </nav>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, margin: 0, letterSpacing: 0 }} className="text-slate-400 dark:text-slate-600">© {new Date().getFullYear()} {personalInfo.name}</p>
      </div>
    </footer>
  );
}
