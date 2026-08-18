import React from 'react';
import { Icon } from '../brand/Icon.jsx';

export function Row({ icon, label, sub, value, chevron = true, onClick }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag type={onClick ? 'button' : undefined} className="f-row" onClick={onClick}>
      {icon ? <Icon name={icon} size={20} color="var(--f-ink-400)" /> : <span />}
      <span style={{ display: 'grid', gap: 2 }}>
        <span className="f-label">{label}</span>
        {sub ? <span className="f-eyebrow">{sub}</span> : null}
      </span>
      {value != null ? <span className="f-row__val">{value}</span> : <span />}
      {chevron && onClick ? <Icon name="chevron" size={18} color="var(--f-ink-400)" /> : <span />}
    </Tag>
  );
}
