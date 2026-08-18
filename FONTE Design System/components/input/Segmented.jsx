import React from 'react';
import { haptic } from '../lib/haptics.js';

export function Segmented({ options, value, onChange, ariaLabel = 'Sélecteur' }) {
  const i = Math.max(0, options.indexOf(value));
  const w = 100 / options.length;
  return (
    <div className="f-segmented" role="tablist" aria-label={ariaLabel}>
      <span className="f-segmented__pill" aria-hidden="true"
        style={{ width: 'calc(' + w + '% - 2px)', transform: 'translateX(calc(' + (i * 100) + '% + ' + (i * 2) + 'px))', left: 3 }} />
      {options.map((o) => (
        <button key={o} type="button" role="tab" aria-selected={value === o} className="f-segmented__opt"
          onClick={() => { haptic('tick'); onChange && onChange(o); }}>{o}</button>
      ))}
    </div>
  );
}
