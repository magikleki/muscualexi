import React from 'react';

/* Marque FONTE : carré r=18 en dégradé molten, F squelette en ink-900. */
export function Logo({ variant = 'color', size = 64, lockup = false, style }) {
  const id = React.useId();
  const bars = (fill) => (
    <>
      <rect x="20" y="16" width="8" height="32" fill={fill} />
      <rect x="20" y="16" width="26" height="8" rx="2" fill={fill} />
      <rect x="20" y="30" width="18" height="8" rx="2" fill={fill} />
    </>
  );
  const plate = variant === 'mono' ? null
    : <rect width="64" height="64" rx="18" fill={variant === 'flat' ? 'var(--f-molten-500)' : `url(#${id})`} />;
  const mark = (
    <svg viewBox="0 0 64 64" width={size} height={size} style={{ flex: '0 0 auto' }} role="img" aria-label="FONTE">
      {variant === 'color' && (
        <defs>
          <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FFA02B" /><stop offset=".45" stopColor="#FF5A1F" /><stop offset="1" stopColor="#E02D00" />
          </linearGradient>
        </defs>
      )}
      {plate}
      {bars(variant === 'mono' ? 'var(--f-ink-050)' : 'var(--f-ink-900)')}
    </svg>
  );
  if (!lockup) return mark;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14 * (size / 64), ...style }}>
      {mark}
      <span className="f-display-l" style={{ fontSize: size * 0.6, letterSpacing: '.14em', color: 'var(--f-ink-050)', lineHeight: 1 }}>FONTE</span>
    </span>
  );
}
