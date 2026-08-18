import React from 'react';
import { Icon } from '../brand/Icon.jsx';
import { Button } from '../buttons/Button.jsx';

/* Ton direct, jamais d'excuse : une phrase qui dit quoi faire. */
export function Empty({ icon = 'dumbbell', message, actionLabel, onAction }) {
  return (
    <div className="f-empty">
      <span className="f-empty__icon"><Icon name={icon} size={26} color="var(--f-ink-400)" /></span>
      <p className="f-body" style={{ maxWidth: '26ch' }}>{message}</p>
      {actionLabel ? <Button variant="secondary" onClick={onAction}>{actionLabel}</Button> : null}
    </div>
  );
}
