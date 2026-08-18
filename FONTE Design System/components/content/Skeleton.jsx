import React from 'react';

export function Skeleton({ width = '100%', height = 16, radius = 'var(--f-r-sm)', style }) {
  return <span className="f-skeleton" style={{ display: 'block', width, height, borderRadius: radius, ...style }} />;
}
