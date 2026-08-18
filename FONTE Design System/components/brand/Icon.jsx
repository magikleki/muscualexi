import React from 'react';
import { ICON_PATHS } from '../lib/icons.js';

export function Icon({ name, size = 24, strokeWidth = 1.75, color = 'currentColor', style, ...rest }) {
  const d = ICON_PATHS[name];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false"
      style={{ flex: '0 0 auto', ...style }} {...rest}>
      <path d={d} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
