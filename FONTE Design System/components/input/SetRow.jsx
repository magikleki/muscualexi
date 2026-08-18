import React from 'react';
import { haptic } from '../lib/haptics.js';

/* Ligne de série, mode dense : n° · charge · reps · RPE · état.
   Swipe latéral pour dupliquer / supprimer. */
export function SetRow({ index, weight, reps, rpe, state = 'todo', unit = 'kg', onToggle, onDuplicate, onDelete }) {
  const [dx, setDx] = React.useState(0);
  const drag = React.useRef(null);
  const open = dx <= -56;
  const down = (e) => { drag.current = { x: e.clientX, base: dx }; };
  const move = (e) => { if (!drag.current) return; setDx(Math.min(0, Math.max(-112, drag.current.base + e.clientX - drag.current.x))); };
  const up = () => { if (!drag.current) return; drag.current = null; setDx(d => (d < -40 ? -112 : 0)); };

  return (
    <div className={'f-setrow f-setrow--' + state}>
      <div className="f-setrow__actions" aria-hidden={!open}>
        <button type="button" className="f-setrow__action f-setrow__action--dup" aria-label="Dupliquer la série"
          onClick={() => { setDx(0); onDuplicate && onDuplicate(index); }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M15 6.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h.5" /></svg>
        </button>
        <button type="button" className="f-setrow__action f-setrow__action--del" aria-label="Supprimer la série"
          onClick={() => { setDx(0); onDelete && onDelete(index); }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M4.5 7h15M9 7V4.5h6V7M6.5 7l1 12.5h9L17.5 7" /></svg>
        </button>
      </div>
      <div className="f-setrow__body" style={{ transform: 'translateX(' + dx + 'px)' }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <span className="f-setrow__n">{index}</span>
        <span className="f-setrow__v">{weight} <span style={{ color: 'var(--f-ink-400)' }}>{unit}</span></span>
        <span className="f-setrow__v">{reps} <span style={{ color: 'var(--f-ink-400)' }}>reps</span></span>
        <span className="f-setrow__rpe">{rpe ? 'RPE ' + rpe : ''}</span>
        <button type="button" className="f-setrow__check" aria-pressed={state === 'done'}
          aria-label={'Valider la série ' + index}
          onClick={() => { haptic('confirm'); onToggle && onToggle(index); }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke={state === 'done' ? 'var(--f-molten-500)' : 'var(--f-ink-600)'} strokeWidth="2" strokeLinecap="round">
            {state === 'done' ? <path d="M5 12.5l4.5 4.5L19 7" /> : <circle cx="12" cy="12" r="8.5" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
