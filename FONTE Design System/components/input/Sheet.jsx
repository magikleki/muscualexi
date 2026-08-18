import React from 'react';

/* Bottom sheet : poignée, ancrages mi-hauteur / plein, fermeture au drag,
   scroll de fond verrouillé. */
export function Sheet({ open, title, snap = 'half', onClose, children }) {
  const [dy, setDy] = React.useState(0);
  const drag = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = (e) => e.key === 'Escape' && onClose && onClose();
    addEventListener('keydown', esc);
    return () => { document.body.style.overflow = prev; removeEventListener('keydown', esc); };
  }, [open, onClose]);
  if (!open) return null;
  const down = (e) => { drag.current = e.clientY; };
  const move = (e) => { if (drag.current != null) setDy(Math.max(0, e.clientY - drag.current)); };
  const up = () => { drag.current = null; if (dy > 96) { onClose && onClose(); } setDy(0); };
  return (
    <>
      <div className="f-sheet__scrim f-sheet__scrim--open" onClick={onClose} />
      <div className={'f-sheet f-sheet--open f-sheet--' + snap} role="dialog" aria-modal="true" aria-label={title}
        style={{ transform: 'translateY(' + (dy ? dy : -4) + 'px)' }}>
        <div className="f-sheet__handle" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
        {title ? <h2 className="f-title f-sheet__title">{title}</h2> : null}
        {children}
      </div>
    </>
  );
}
