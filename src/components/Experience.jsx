import { experience } from '../data/portfolioData';
import FadeIn from './FadeIn';
import SectionHeader from './SectionHeader';

const H = ({ children, size = 20 }) => (
  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: size, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.2, margin: 0 }}
    className="text-slate-900 dark:text-white">{children}</h3>
);

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-50/60 dark:bg-transparent" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>
        <SectionHeader label="Career" title="Work Experience" subtitle="Building production-grade software that scales" />
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 1, background: 'linear-gradient(to bottom, rgba(6,182,212,0.6), rgba(6,182,212,0.15), transparent)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {experience.map((job, i) => (
              <FadeIn key={job.id} delay={i * 0.12}>
                <div style={{ paddingLeft: 52, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 20, top: 22, transform: 'translateX(-50%)', width: 13, height: 13, borderRadius: '50%', border: '2px solid #06b6d4', zIndex: 2 }} className="bg-slate-50 dark:bg-[#050810]" />
                  {job.current && <div className="animate-ping-dot" style={{ position: 'absolute', left: 20, top: 22, transform: 'translateX(-50%)', width: 13, height: 13, borderRadius: '50%', background: 'rgba(6,182,212,0.35)', zIndex: 1 }} />}
                  <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
                    style={{ borderRadius: 20, padding: '26px 30px', transition: 'all 0.3s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(6,182,212,0.4)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(6,182,212,0.07)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = ''; e.currentTarget.style.boxShadow = ''; }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 16 }}>
                      <div>
                        <H size="clamp(17px, 2vw, 21px)">{job.role}</H>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, margin: '5px 0 0', letterSpacing: 0 }} className="text-cyan-600 dark:text-cyan-400">{job.company}</p>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                        {job.current && <span style={{ fontFamily: "'DM Sans', sans-serif", padding: '4px 13px', borderRadius: 50, fontSize: 11, fontWeight: 700, letterSpacing: 0, background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)' }} className="text-cyan-600 dark:text-cyan-400">Current</span>}
                        <span style={{ fontFamily: "'DM Sans', sans-serif", padding: '4px 13px', borderRadius: 50, fontSize: 12, fontWeight: 500, letterSpacing: 0 }} className="text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800">{job.period}</span>
                      </div>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {job.bullets.map((b, bi) => (
                        <li key={bi} style={{ display: 'flex', gap: 12 }}>
                          <span style={{ color: '#06b6d4', flexShrink: 0, marginTop: 3, fontWeight: 700 }}>▹</span>
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, lineHeight: 1.7, letterSpacing: 0 }} className="text-slate-600 dark:text-slate-400">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      {job.tech.map(t => (
                        <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", padding: '4px 11px', borderRadius: 7, fontSize: 12, fontWeight: 500, letterSpacing: 0, transition: 'all 0.2s' }}
                          className="text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60"
                          onMouseEnter={e => { e.target.style.color = '#06b6d4'; e.target.style.borderColor = 'rgba(6,182,212,0.4)'; }}
                          onMouseLeave={e => { e.target.style.color = ''; e.target.style.borderColor = ''; }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
