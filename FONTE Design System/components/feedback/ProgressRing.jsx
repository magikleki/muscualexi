import React from 'react';

/* Anneau fin pour objectifs hebdo, tracé animé au montage. */
export function ProgressRing({ value, max = 2, size = 96, thickness = 5, label = 'séances', color = 'var(--f-molten-500)' }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => { const t = requestAnimationFrame(() => setMounted(true)); return () => cancelAnimationFrame(t); }, []);
  const r = (size - thickness) / 2, c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value / max));
  return (
    <div className="f-progressring" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--f-ink-600)" strokeWidth={thickness} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={thickness} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={mounted ? c * (1 - pct) : c} />
      </svg>
      <span className="f-progressring__label">
        <span className="f-display-m">{value}<span style={{ color: 'var(--f-ink-400)' }}>/{max}</span></span>
        <span className="f-eyebrow">{label}</span>
      </span>
    </div>
  );
}
