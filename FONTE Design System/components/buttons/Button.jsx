import React from 'react';
import { Icon } from '../brand/Icon.jsx';
import { haptic } from '../lib/haptics.js';

export function Button({ variant = 'primary', size = 'md', icon, loading = false, disabled = false, onClick, children, className = '', ...rest }) {
  const cls = ['f-btn', 'f-btn--' + variant, 'f-btn--' + size, className].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} disabled={disabled} aria-busy={loading || undefined}
      onClick={(e) => { if (loading || disabled) return; haptic('tick'); onClick && onClick(e); }} {...rest}>
      {loading ? <span className="f-btn__spin" /> : icon ? <Icon name={icon} size={20} /> : null}
      {children}
    </button>
  );
}
