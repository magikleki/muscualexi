import React from 'react';
import { Button } from '../buttons/Button.jsx';
import { haptic } from '../lib/haptics.js';

/* La barre qui refroidit : incandescente au départ, gris fer de gauche à droite.
   Halo au front de refroidissement. À zéro : pulsation unique + haptique alert. */
export function RestTimer({ duration = 120, remaining = 120, onAdd30, onSkip, exercise, setLabel }) {
  const done = remaining <= 0;
  const pct = Math.max(0, Math.min(100, (1 - remaining / duration) * 100));
  const fired = React.useRef(false);
  React.useEffect(() => { if (done && !fired.current) { fired.current = true; haptic('alert'); } if (!done) fired.current = false; }, [done]);
  const mm = Math.floor(Math.max(0, remaining) / 60), ss = Math.max(0, remaining) % 60;
  return (
    <div className={'f-resttimer' + (done ? ' f-resttimer--done' : '')}>
      <div className="f-resttimer__head">
        <span className="f-display-xl">{mm}:{String(ss).padStart(2, '0')}</span>
        <span style={{ display: 'grid', gap: 2, textAlign: 'right', paddingBottom: 6 }}>
          <span className="f-eyebrow">{setLabel}</span>
          <span className="f-label" style={{ color: 'var(--f-ink-200)' }}>{exercise}</span>
        </span>
      </div>
      <div className="f-resttimer__track" role="progressbar" aria-valuemin={0} aria-valuemax={duration}
        aria-valuenow={Math.max(0, remaining)} aria-label="Repos restant">
        <span className="f-resttimer__cooled" style={{ width: pct + '%' }} />
        <span className="f-resttimer__front" style={{ left: pct + '%' }} />
      </div>
      <div className="f-resttimer__actions">
        <Button variant="secondary" onClick={onAdd30}>+30 s</Button>
        <Button variant="ghost" onClick={onSkip}>Passer</Button>
      </div>
    </div>
  );
}
