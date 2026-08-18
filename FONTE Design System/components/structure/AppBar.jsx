import React from 'react';

/* Grand titre qui se compacte en titre inline au scroll. */
export function AppBar({ title, eyebrow, action, compact = false }) {
  return (
    <header className={'f-appbar' + (compact ? ' f-appbar--compact' : '')}>
      <div className="f-appbar__top">
        <span className="f-title f-appbar__inline">{compact ? title : ''}</span>
        {action}
      </div>
      <div className="f-appbar__big">
        {eyebrow ? <span className="f-eyebrow">{eyebrow}</span> : null}
        <h1 className="f-display-m">{title}</h1>
      </div>
    </header>
  );
}
