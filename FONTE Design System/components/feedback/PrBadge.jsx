import React from 'react';
import { Icon } from '../brand/Icon.jsx';
import { haptic } from '../lib/haptics.js';

/* Le seul moment euphorique du système. Une fois, pas en boucle. */
export function PrBadge({ label = 'Record', value, burst = true }) {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    if (!burst) return;
    setOn(true); haptic('success');
    const t = setTimeout(() => setOn(false), 560);
    return () => clearTimeout(t);
  }, [burst, value]);
  return (
    <span className={'f-prbadge' + (on ? ' f-prbadge--burst' : '')}>
      <Icon name="trophy" size={18} color="var(--f-pr)" />
      {label}{value != null ? <span className="f-prbadge__val">{value}</span> : null}
    </span>
  );
}
