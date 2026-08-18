import React from 'react';
import { haptic } from '../lib/haptics.js';

export function Chip({ children, selected = false, onClick, ...rest }) {
  return (
    <button type="button" className="f-chip" aria-pressed={selected}
      onClick={(e) => { haptic('tick'); onClick && onClick(e); }} {...rest}>{children}</button>
  );
}
