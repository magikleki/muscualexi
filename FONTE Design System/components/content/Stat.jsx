import React from 'react';
import { countUp } from '../lib/countup.js';

/* Grand chiffre + eyebrow + delta signé. countUp au montage et à chaque changement. */
export function Stat({ label, value, unit, delta, animate = true, format }) {
  const ref = React.useRef(null);
  const prev = React.useRef(0);
  React.useEffect(() => {
    if (!animate) return;
    const stop = countUp(ref.current, prev.current, value, 520, format);
    prev.current = value;
    return stop;
  }, [value, animate, format]);
  const fmt = format || ((v) => Math.round(v).toLocaleString('fr-FR'));
  return (
    <div className="f-stat">
      {label ? <span className="f-eyebrow">{label}</span> : null}
      <span className="f-stat__val">
        <span ref={ref} className="f-display-l">{animate ? fmt(0) : fmt(value)}</span>
        {unit ? <span className="f-stat__unit">{unit}</span> : null}
        {delta != null ? (
          <span className={'f-stat__delta f-stat__delta--' + (delta >= 0 ? 'up' : 'down')}>
            {delta >= 0 ? '+' : '−'}{Math.abs(delta)}%
          </span>
        ) : null}
      </span>
    </div>
  );
}
