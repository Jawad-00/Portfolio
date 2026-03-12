import { useState } from 'react';
import { skills } from '../data/portfolioData';
import FadeIn from './FadeIn';
import SectionHeader from './SectionHeader';

const cfg = {
  Frontend:  { dot: '#06b6d4', border: 'rgba(6,182,212,0.2)',   bg: 'rgba(6,182,212,0.04)'   },
  Backend:   { dot: '#10b981', border: 'rgba(16,185,129,0.2)',  bg: 'rgba(16,185,129,0.04)'  },
  Databases: { dot: '#8b5cf6', border: 'rgba(139,92,246,0.2)',  bg: 'rgba(139,92,246,0.04)'  },
  'AI / ML': { dot: '#f97316', border: 'rgba(249,115,22,0.2)',  bg: 'rgba(249,115,22,0.04)'  },
  Languages: { dot: '#f43f5e', border: 'rgba(244,63,94,0.2)',   bg: 'rgba(244,63,94,0.04)'   },
  Tools:     { dot: '#64748b', border: 'rgba(100,116,139,0.2)', bg: 'rgba(100,116,139,0.04)' },
};

function SkillCard({ category, items, delay }) {
  const [hov, setHov] = useState(null);
  const c = cfg[category] || cfg.Tools;
  return (
    <FadeIn delay={delay}>
      <div style={{ borderRadius: 20, padding: '22px 24px', height: '100%', background: c.bg, border: `1px solid ${c.border}`, transition: 'all 0.3s ease' }}
        onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow=`0 12px 36px ${c.border}`; }}
        onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: c.dot, boxShadow: `0 0 8px ${c.dot}`, flexShrink: 0 }} />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }} className="text-slate-800 dark:text-slate-200">{category}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {items.map(skill => (
            <span key={skill} onMouseEnter={() => setHov(skill)} onMouseLeave={() => setHov(null)}
              style={{ fontFamily: "'DM Sans', sans-serif", padding: '5px 12px', borderRadius: 8, fontSize: 13, fontWeight: 500, letterSpacing: 0, cursor: 'default', transition: 'all 0.2s ease', background: hov === skill ? c.dot : 'rgba(0,0,0,0.1)' }}>
              <span className={hov === skill ? 'text-black' : 'text-slate-700 dark:text-slate-300'}>{skill}</span>
            </span>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50/60 dark:bg-transparent" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: 1060, margin: '0 auto' }}>
        <SectionHeader label="Expertise" title="Technical Skills" subtitle="Technologies I use to build world-class software" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: 18 }}>
          {Object.entries(skills).map(([cat, items], i) => <SkillCard key={cat} category={cat} items={items} delay={i * 0.07} />)}
        </div>
      </div>
    </section>
  );
}
