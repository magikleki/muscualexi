import React from 'react';
import { Icon } from '../brand/Icon.jsx';
import { haptic } from '../lib/haptics.js';

/* Le composant le plus important : saisie de charge / reps à une main, mains moites.
   Appui long = répétition accélérée. Tap sur le chiffre = saisie clavier. */
export function Stepper({ value, step = 2.5, unit = 'kg', min = 0, max = 500, label, onChange, disabled = false }) {
  const [editing, setEditing] = React.useState(false);
  const [bump, setBump] = React.useState(false);
  const hold = React.useRef({ t: null, i: null });
  const inputRef = React.useRef(null);

  const commit = (next) => {
    const v = Math.min(max, Math.max(min, Math.round(next / step) * step));
    if (v === value) return;
    haptic('tick'); setBump(true); setTimeout(() => setBump(false), 200);
    onChange && onChange(Number(v.toFixed(2)));
  };
  const nudge = (dir) => commit(value + dir * step);
  const start = (dir) => {
    nudge(dir);
    hold.current.t = setTimeout(() => { hold.current.i = setInterval(() => nudge(dir), 90); }, 420);
  };
  const stop = () => { clearTimeout(hold.current.t); clearInterval(hold.current.i); hold.current = { t: null, i: null }; };
  React.useEffect(() => stop, []);
  React.useEffect(() => { if (editing && inputRef.current) inputRef.current.select(); }, [editing]);

  const btn = (dir, icon, aria) => (
    <button type="button" className="f-stepper__btn" aria-label={aria} disabled={disabled}
      onPointerDown={() => start(dir)} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nudge(dir); } }}>
      <Icon name={icon} size={26} strokeWidth={2} />
    </button>
  );

  return (
    <div className={'f-stepper' + (bump ? ' f-stepper--bump' : '')}>
      {btn(-1, 'minus', 'Retirer ' + step + ' ' + unit)}
      <div className="f-stepper__val">
        {label ? <span className="f-eyebrow">{label}</span> : null}
        {editing ? (
          <input ref={inputRef} className="f-stepper__input" type="number" inputMode="decimal" step={step}
            defaultValue={value} onBlur={(e) => { commit(Number(e.target.value)); setEditing(false); }}
            onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); }} />
        ) : (
          <button type="button" className="f-stepper__num" onClick={() => !disabled && setEditing(true)}
            aria-label={'Modifier la valeur, ' + value + ' ' + unit}>
            <span className="f-display-l">{value}</span>
            <span className="f-stepper__unit">{unit}</span>
          </button>
        )}
      </div>
      {btn(1, 'plus', 'Ajouter ' + step + ' ' + unit)}
    </div>
  );
}
