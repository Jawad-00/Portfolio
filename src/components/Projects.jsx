import { useState } from 'react';
import { projects } from '../data/portfolioData';
import FadeIn from './FadeIn';
import SectionHeader from './SectionHeader';

const GithubIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
  </svg>
);

function ProjectCard({ project, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <FadeIn delay={delay}>
      <article className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
        style={{ borderRadius: 20, padding: '26px 28px', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', transition: 'all 0.3s ease', transform: hov ? 'translateY(-4px)' : 'none', borderColor: hov ? 'rgba(6,182,212,0.45)' : '', boxShadow: hov ? '0 12px 40px rgba(6,182,212,0.08)' : 'none' }}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        {project.featured && (
          <span style={{ position: 'absolute', top: 16, right: 16, fontFamily: "'DM Sans', sans-serif", padding: '4px 12px', borderRadius: 50, fontSize: 11, fontWeight: 700, letterSpacing: 0, background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)' }} className="text-cyan-600 dark:text-cyan-400">Featured</span>
        )}
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10, display: 'block' }} className="text-cyan-500/70 dark:text-cyan-500/60">{project.category}</span>
        {/* Card title — Space Grotesk 700 */}
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(19px, 2.3vw, 23px)', fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.2, margin: '0 0 4px', transition: 'color 0.2s', color: hov ? '#0891b2' : undefined }} className="text-slate-900 dark:text-white">{project.title}</h3>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, margin: '0 0 12px', letterSpacing: 0 }} className="text-slate-400 dark:text-slate-500">{project.subtitle}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, lineHeight: 1.72, marginBottom: 16, letterSpacing: 0 }} className="text-slate-600 dark:text-slate-400">{project.description}</p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 18px', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {project.highlights.map((h, i) => (
            <li key={i} style={{ display: 'flex', gap: 10 }}>
              <span style={{ color: '#0e7490', flexShrink: 0, marginTop: 3, fontSize: 10 }}>◆</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, lineHeight: 1.6, letterSpacing: 0 }} className="text-slate-500 dark:text-slate-500">{h}</span>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
          {project.tech.map(t => (
            <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", padding: '3px 9px', borderRadius: 6, fontSize: 11, fontWeight: 500, letterSpacing: 0 }} className="text-slate-500 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50">{t}</span>
          ))}
        </div>
        <div style={{ borderTop: '1px solid', paddingTop: 14 }} className="border-slate-100 dark:border-slate-800">
          <a href={project.github} target="_blank" rel="noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s', letterSpacing: 0 }}
            className="text-slate-500 dark:text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400">
            <GithubIcon /> View on GitHub →
          </a>
        </div>
      </article>
    </FadeIn>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filtered   = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  return (
    <section id="projects" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeader label="Portfolio" title="Featured Projects" subtitle="Real-world applications built from scratch" />
        <FadeIn>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 44 }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{ fontFamily: "'DM Sans', sans-serif", padding: '9px 22px', borderRadius: 50, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s ease', letterSpacing: 0, background: filter === c ? '#06b6d4' : 'transparent', color: filter === c ? '#000' : '#94a3b8', border: filter === c ? '1.5px solid #06b6d4' : '1.5px solid #334155', boxShadow: filter === c ? '0 4px 16px rgba(6,182,212,0.25)' : 'none' }}>{c}</button>
            ))}
          </div>
        </FadeIn>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 480px), 1fr))', gap: 20 }}>
          {filtered.map((p, i) => <ProjectCard key={p.id} project={p} delay={i * 0.08} />)}
        </div>
      </div>
    </section>
  );
}
