import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/* Une seule à la fois, jamais d'empilement, 3 s puis disparition. */
export function Toast({ open, message, tone = 'neutral', icon, duration = 3000, onClose }) {
  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => onClose && onClose(), duration);
    return () => clearTimeout(t);
  }, [open, duration, onClose]);
  if (!open) return null;
  return (
    <div className={'f-toast f-toast--' + tone} role="status" aria-live="polite">
      {icon ? <Icon name={icon} size={20} color={tone === 'pr' ? 'var(--f-pr)' : 'var(--f-molten-500)'} /> : null}
      <span className="f-label">{message}</span>
    </div>
  );
}
