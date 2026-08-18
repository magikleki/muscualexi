import React from 'react';
import { Icon } from '../brand/Icon.jsx';
import { haptic } from '../lib/haptics.js';

/* « Démarrer la séance » — devient la barre de séance active en cours. */
export function Fab({ label = 'Démarrer la séance', active = false, elapsed, exercise, onClick, ...rest }) {
  return (
    <button type="button" className={'f-fab' + (active ? ' f-fab--active' : '')}
      onClick={(e) => { haptic('tick'); onClick && onClick(e); }} {...rest}>
      {active ? (
        <>
          <span style={{ display: 'grid', gap: 2, textAlign: 'left' }}>
            <span className="f-eyebrow">Séance en cours</span>
            <span className="f-label">{exercise}</span>
          </span>
          <span className="f-fab__elapsed">{elapsed}</span>
        </>
      ) : (
        <><Icon name="dumbbell" size={22} />{label}</>
      )}
    </button>
  );
}
