import React from 'react';

export function Card({ variant = 'flat', onClick, children, className = '', style, ...rest }) {
  const cls = ['f-card', variant !== 'flat' ? 'f-card--' + variant : '', className].filter(Boolean).join(' ');
  if (variant === 'interactive') return <button type="button" className={cls} onClick={onClick} style={style} {...rest}>{children}</button>;
  return <div className={cls} style={style} {...rest}>{children}</div>;
}
