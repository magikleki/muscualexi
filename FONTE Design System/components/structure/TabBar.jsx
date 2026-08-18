import React from 'react';
import { Icon } from '../brand/Icon.jsx';
import { haptic } from '../lib/haptics.js';

export const FONTE_TABS = [
  { id: 'seance', label: 'Séance', icon: 'dumbbell' },
  { id: 'historique', label: 'Historique', icon: 'history' },
  { id: 'progression', label: 'Progression', icon: 'trend' },
  { id: 'profil', label: 'Profil', icon: 'profile' }
];

export function TabBar({ tabs = FONTE_TABS, active, onChange }) {
  const i = Math.max(0, tabs.findIndex(t => t.id === active));
  const w = 100 / tabs.length;
  return (
    <nav className="f-tabbar" aria-label="Navigation principale">
      <span className="f-tabbar__ind" style={{ width: w + '%', transform: 'translateX(' + i * 100 + '%)' }} />
      {tabs.map(t => (
        <button key={t.id} type="button" className="f-tabbar__tab" aria-current={t.id === active ? 'page' : undefined}
          onClick={() => { haptic('tick'); onChange && onChange(t.id); }}>
          <Icon name={t.icon} size={22} color={t.id === active ? 'var(--f-molten-500)' : 'var(--f-ink-400)'} />
          {t.label}
        </button>
      ))}
    </nav>
  );
}
