import { education, certifications } from '../data/portfolioData';
import FadeIn from './FadeIn';
import SectionHeader from './SectionHeader';

const CardH = ({ children }) => (
  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(19px, 2.2vw, 22px)', fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.2, margin: '0 0 6px' }}
    className="text-slate-900 dark:text-white">{children}</h3>
);

export default function Education() {
  return (
    <section id="education" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionHeader label="Background" title="Education & Certifications" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 20 }}>

          {education.map((edu, i) => (
            <FadeIn key={i}>
              <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
                style={{ borderRadius: 20, padding: '30px 32px', height: '100%', transition: 'all 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(6,182,212,0.4)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(6,182,212,0.07)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=''; e.currentTarget.style.boxShadow=''; }}>
                <div style={{ width: 50, height: 50, borderRadius: 14, background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}>
                  <svg width="24" height="24" fill="none" stroke="#06b6d4" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <CardH>{edu.degree}</CardH>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, margin: '0 0 3px', letterSpacing: 0 }} className="text-cyan-600 dark:text-cyan-400">{edu.institution}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, margin: '0 0 24px', letterSpacing: 0 }} className="text-slate-400 dark:text-slate-500">{edu.period}</p>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }} className="text-slate-500">GPA</span>
                    {/* GPA — Space Grotesk 700, no squeeze */}
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1 }} className="text-slate-900 dark:text-white">{edu.gpa}</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 99, overflow: 'hidden' }} className="bg-slate-100 dark:bg-slate-800">
                    <div style={{ height: '100%', width: `${(edu.gpaRaw / edu.gpaMax) * 100}%`, background: 'linear-gradient(to right, #06b6d4, #3b82f6)', borderRadius: 99 }} />
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, marginTop: 7, letterSpacing: 0 }} className="text-slate-400 dark:text-slate-600">Out of {edu.gpaMax} — Strong academic standing</p>
                </div>
              </div>
            </FadeIn>
          ))}

          <FadeIn delay={0.1}>
            <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
              style={{ borderRadius: 20, padding: '30px 32px', height: '100%', transition: 'all 0.3s ease' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(6,182,212,0.4)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(6,182,212,0.07)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=''; e.currentTarget.style.boxShadow=''; }}>
              <div style={{ width: 50, height: 50, borderRadius: 14, background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}>
                <svg width="24" height="24" fill="none" stroke="#06b6d4" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <CardH>Certifications</CardH>
              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {certifications.map((cert, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-black/20 border border-slate-100 dark:border-slate-800/60"
                    style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 12, transition: 'border-color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor='rgba(6,182,212,0.35)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor=''}>
                    <div style={{ width: 30, height: 30, borderRadius: '50%', flexShrink: 0, background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 0 }} className="text-cyan-600 dark:text-cyan-400">{i + 1}</span>
                    </div>
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, margin: 0, letterSpacing: 0 }} className="text-slate-800 dark:text-slate-200">{cert.name}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, margin: 0, letterSpacing: 0 }} className="text-slate-400 dark:text-slate-500">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
