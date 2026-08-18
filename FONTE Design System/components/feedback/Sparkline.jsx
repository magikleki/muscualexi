import React from 'react';

/* Courbe minimale : pas d'axe, pas de grille, dernier point en molten. */
export function Sparkline({ points = [], width = 320, height = 72, stroke = 'var(--f-ink-400)' }) {
  if (points.length < 2) return null;
  const min = Math.min(...points), max = Math.max(...points), span = max - min || 1;
  const pad = 6;
  const xy = points.map((p, i) => [pad + (i * (width - pad * 2)) / (points.length - 1), height - pad - ((p - min) / span) * (height - pad * 2)]);
  const d = xy.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ');
  const last = xy[xy.length - 1];
  return (
    <svg width="100%" height={height} viewBox={'0 0 ' + width + ' ' + height} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="4" fill="var(--f-molten-500)" />
    </svg>
  );
}
