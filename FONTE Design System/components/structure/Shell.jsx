import React from 'react';

/* Conteneur d'app : safe areas, header collant, scroll interne. */
export function Shell({ header, tabbar, dense = false, children, style }) {
  return (
    <div className="f-shell" style={style}>
      <div style={{ position: 'sticky', top: 0, zIndex: 20 }}>{header}</div>
      <div className={'f-shell__scroll' + (dense ? ' f-shell__scroll--dense' : '')}>{children}</div>
      {tabbar}
    </div>
  );
}
