import FadeIn from './FadeIn';

export default function SectionHeader({ label, title, subtitle }) {
  return (
    <FadeIn>
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <span style={{
          display: 'block',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11, fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#06b6d4',
          marginBottom: 16,
        }}>
          {label}
        </span>
        <h2 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 'clamp(34px, 5.5vw, 58px)',
          fontWeight: 700,
          letterSpacing: '-0.01em',
          lineHeight: 1.15,
          margin: '0 0 18px',
        }} className="text-slate-900 dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(15px, 1.6vw, 17px)',
            fontWeight: 400, lineHeight: 1.75,
            maxWidth: 520, margin: '0 auto', letterSpacing: 0,
          }} className="text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        )}
      </div>
    </FadeIn>
  );
}
