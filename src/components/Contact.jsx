import { personalInfo } from '../data/portfolioData';
import FadeIn from './FadeIn';
import SectionHeader from './SectionHeader';

const DownloadIcon = () => (
  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
  </svg>
);

const contactItems = [
  {
    label: 'Email', value: 'jawadbinhamid@gmail.com', href: 'mailto:jawadbinhamid@gmail.com',
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>,
  },
  {
    label: 'Phone', value: '0316-0513468', href: 'tel:03160513468',
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>,
  },
  {
    label: 'Location', value: 'Rawalpindi, Pakistan', href: null,
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-50/60 dark:bg-transparent" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <SectionHeader label="Get In Touch" title="Let's Work Together" subtitle="Have a project in mind or a role to fill? My inbox is always open." />
        <FadeIn delay={0.1}>
          <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800" style={{ borderRadius: 28, padding: '36px 32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 28 }}>
              {contactItems.map(item => (
                <div key={item.label} className="bg-slate-50 dark:bg-black/20 border border-slate-100 dark:border-slate-800/50"
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '18px 14px', borderRadius: 16 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06b6d4', marginBottom: 10 }}>{item.icon}</div>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 5 }} className="text-slate-400 dark:text-slate-500">{item.label}</span>
                  {item.href
                    ? <a href={item.href} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s', wordBreak: 'break-all', letterSpacing: 0 }} className="text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400">{item.value}</a>
                    : <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 0 }} className="text-slate-700 dark:text-slate-200">{item.value}</span>
                  }
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
              <div style={{ flex: 1, height: 1 }} className="bg-slate-200 dark:bg-slate-800" />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' }} className="text-slate-400 dark:text-slate-600">or connect via</span>
              <div style={{ flex: 1, height: 1 }} className="bg-slate-200 dark:bg-slate-800" />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 26 }}>
              {[
                { label: 'GitHub', href: personalInfo.github, icon: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg> },
                { label: 'LinkedIn', href: personalInfo.linkedin, icon: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif", padding: '9px 20px', borderRadius: 50, fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s', letterSpacing: 0 }}
                  className="text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-cyan-400/50 hover:text-cyan-600 dark:hover:text-cyan-400">
                  {s.icon} {s.label}
                </a>
              ))}
              <a href="/Jawad-CV.pdf" download="Jawad-Bin-Hamid-CV.pdf"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif", padding: '9px 20px', borderRadius: 50, fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s', letterSpacing: 0, color: '#0891b2', border: '1px solid rgba(6,182,212,0.4)', background: 'rgba(6,182,212,0.05)' }}
                className="dark:text-cyan-400"
                onMouseEnter={e => e.currentTarget.style.background='rgba(6,182,212,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background='rgba(6,182,212,0.05)'}>
                <DownloadIcon /> Download CV
              </a>
            </div>

            <div style={{ textAlign: 'center' }}>
              <a href={`mailto:${personalInfo.email}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif", padding: '14px 32px', borderRadius: 50, fontSize: 14, fontWeight: 700, background: '#06b6d4', color: '#000', textDecoration: 'none', transition: 'all 0.2s ease', letterSpacing: 0 }}
                onMouseEnter={e => { e.currentTarget.style.background='#22d3ee'; e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 28px rgba(6,182,212,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='#06b6d4'; e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}>
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
                Send Me an Email
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
