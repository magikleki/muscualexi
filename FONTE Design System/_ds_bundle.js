/* @ds-bundle: {"format":4,"namespace":"FONTEDesignSystem_e51d07","components":[{"name":"Icon","sourcePath":"components/brand/Icon.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"Fab","sourcePath":"components/buttons/Fab.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"Empty","sourcePath":"components/content/Empty.jsx"},{"name":"Row","sourcePath":"components/content/Row.jsx"},{"name":"Skeleton","sourcePath":"components/content/Skeleton.jsx"},{"name":"Stat","sourcePath":"components/content/Stat.jsx"},{"name":"PrBadge","sourcePath":"components/feedback/PrBadge.jsx"},{"name":"ProgressRing","sourcePath":"components/feedback/ProgressRing.jsx"},{"name":"RestTimer","sourcePath":"components/feedback/RestTimer.jsx"},{"name":"Sparkline","sourcePath":"components/feedback/Sparkline.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Chip","sourcePath":"components/input/Chip.jsx"},{"name":"Segmented","sourcePath":"components/input/Segmented.jsx"},{"name":"SetRow","sourcePath":"components/input/SetRow.jsx"},{"name":"Sheet","sourcePath":"components/input/Sheet.jsx"},{"name":"Stepper","sourcePath":"components/input/Stepper.jsx"},{"name":"HAPTIC_PATTERNS","sourcePath":"components/lib/haptics.js"},{"name":"ICON_PATHS","sourcePath":"components/lib/icons.js"},{"name":"ICON_NAMES","sourcePath":"components/lib/icons.js"},{"name":"AppBar","sourcePath":"components/structure/AppBar.jsx"},{"name":"Shell","sourcePath":"components/structure/Shell.jsx"},{"name":"FONTE_TABS","sourcePath":"components/structure/TabBar.jsx"},{"name":"TabBar","sourcePath":"components/structure/TabBar.jsx"}],"sourceHashes":{"components/brand/Icon.jsx":"841e3c042188","components/brand/Logo.jsx":"e4baf472c628","components/buttons/Button.jsx":"de648f40a8d2","components/buttons/Fab.jsx":"d80d6a5aa2a0","components/content/Card.jsx":"6c3c600cf8a0","components/content/Empty.jsx":"cf2c600b70c2","components/content/Row.jsx":"71ddca629c1a","components/content/Skeleton.jsx":"503ed6615e2a","components/content/Stat.jsx":"1e2fd42465d7","components/feedback/PrBadge.jsx":"add289e6880d","components/feedback/ProgressRing.jsx":"db874b3050f9","components/feedback/RestTimer.jsx":"b741f033d4eb","components/feedback/Sparkline.jsx":"f44d3b6337cd","components/feedback/Toast.jsx":"6e4c702f0015","components/input/Chip.jsx":"fe34b6c2da28","components/input/Segmented.jsx":"b46ed2719d37","components/input/SetRow.jsx":"c2f9d46b5c22","components/input/Sheet.jsx":"2f98eb0c7afa","components/input/Stepper.jsx":"5c1a867fada8","components/lib/countup.js":"277b6b0a736a","components/lib/haptics.js":"c15104f3c77f","components/lib/icons.js":"9d886b829fa3","components/structure/AppBar.jsx":"d6c7b1575155","components/structure/Shell.jsx":"b6a0037a2fa0","components/structure/TabBar.jsx":"d015d82a0b87","ui_kits/fonte-app/App.jsx":"775ea0dda84e","ui_kits/fonte-app/ExerciseScreen.jsx":"c755513f27e4","ui_kits/fonte-app/HomeScreen.jsx":"f872d6a4f502","ui_kits/fonte-app/SessionScreen.jsx":"783e8acb7a69","ui_kits/fonte-app/data.js":"319873c77f1a"},"inlinedExternals":[],"unexposedExports":[{"name":"countUp","sourcePath":"components/lib/countup.js"},{"name":"haptic","sourcePath":"components/lib/haptics.js"}]} */

(() => {

const __ds_ns = (window.FONTEDesignSystem_e51d07 = window.FONTEDesignSystem_e51d07 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
/* Marque FONTE : carré r=18 en dégradé molten, F squelette en ink-900. */
function Logo({
  variant = 'color',
  size = 64,
  lockup = false,
  style
}) {
  const id = React.useId();
  const bars = fill => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "20",
    y: "16",
    width: "8",
    height: "32",
    fill: fill
  }), /*#__PURE__*/React.createElement("rect", {
    x: "20",
    y: "16",
    width: "26",
    height: "8",
    rx: "2",
    fill: fill
  }), /*#__PURE__*/React.createElement("rect", {
    x: "20",
    y: "30",
    width: "18",
    height: "8",
    rx: "2",
    fill: fill
  }));
  const plate = variant === 'mono' ? null : /*#__PURE__*/React.createElement("rect", {
    width: "64",
    height: "64",
    rx: "18",
    fill: variant === 'flat' ? 'var(--f-molten-500)' : `url(#${id})`
  });
  const mark = /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 64 64",
    width: size,
    height: size,
    style: {
      flex: '0 0 auto'
    },
    role: "img",
    "aria-label": "FONTE"
  }, variant === 'color' && /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: id,
    x1: "0",
    y1: "1",
    x2: "1",
    y2: "0"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#FFA02B"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: ".45",
    stopColor: "#FF5A1F"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#E02D00"
  }))), plate, bars(variant === 'mono' ? 'var(--f-ink-050)' : 'var(--f-ink-900)'));
  if (!lockup) return mark;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14 * (size / 64),
      ...style
    }
  }, mark, /*#__PURE__*/React.createElement("span", {
    className: "f-display-l",
    style: {
      fontSize: size * 0.6,
      letterSpacing: '.14em',
      color: 'var(--f-ink-050)',
      lineHeight: 1
    }
  }, "FONTE"));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/content/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  variant = 'flat',
  onClick,
  children,
  className = '',
  style,
  ...rest
}) {
  const cls = ['f-card', variant !== 'flat' ? 'f-card--' + variant : '', className].filter(Boolean).join(' ');
  if (variant === 'interactive') return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    onClick: onClick,
    style: style
  }, rest), children);
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    style: style
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/Skeleton.jsx
try { (() => {
function Skeleton({
  width = '100%',
  height = 16,
  radius = 'var(--f-r-sm)',
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "f-skeleton",
    style: {
      display: 'block',
      width,
      height,
      borderRadius: radius,
      ...style
    }
  });
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressRing.jsx
try { (() => {
/* Anneau fin pour objectifs hebdo, tracé animé au montage. */
function ProgressRing({
  value,
  max = 2,
  size = 96,
  thickness = 5,
  label = 'séances',
  color = 'var(--f-molten-500)'
}) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);
  const r = (size - thickness) / 2,
    c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value / max));
  return /*#__PURE__*/React.createElement("div", {
    className: "f-progressring",
    style: {
      width: size,
      height: size
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    style: {
      transform: 'rotate(-90deg)'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: "var(--f-ink-600)",
    strokeWidth: thickness
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: color,
    strokeWidth: thickness,
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: mounted ? c * (1 - pct) : c
  })), /*#__PURE__*/React.createElement("span", {
    className: "f-progressring__label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-display-m"
  }, value, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--f-ink-400)'
    }
  }, "/", max)), /*#__PURE__*/React.createElement("span", {
    className: "f-eyebrow"
  }, label)));
}
Object.assign(__ds_scope, { ProgressRing });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressRing.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Sparkline.jsx
try { (() => {
/* Courbe minimale : pas d'axe, pas de grille, dernier point en molten. */
function Sparkline({
  points = [],
  width = 320,
  height = 72,
  stroke = 'var(--f-ink-400)'
}) {
  if (points.length < 2) return null;
  const min = Math.min(...points),
    max = Math.max(...points),
    span = max - min || 1;
  const pad = 6;
  const xy = points.map((p, i) => [pad + i * (width - pad * 2) / (points.length - 1), height - pad - (p - min) / span * (height - pad * 2)]);
  const d = xy.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ');
  const last = xy[xy.length - 1];
  return /*#__PURE__*/React.createElement("svg", {
    width: "100%",
    height: height,
    viewBox: '0 0 ' + width + ' ' + height,
    preserveAspectRatio: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: "none",
    stroke: stroke,
    strokeWidth: "1.75",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: last[0],
    cy: last[1],
    r: "4",
    fill: "var(--f-molten-500)"
  }));
}
Object.assign(__ds_scope, { Sparkline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Sparkline.jsx", error: String((e && e.message) || e) }); }

// components/input/Sheet.jsx
try { (() => {
/* Bottom sheet : poignée, ancrages mi-hauteur / plein, fermeture au drag,
   scroll de fond verrouillé. */
function Sheet({
  open,
  title,
  snap = 'half',
  onClose,
  children
}) {
  const [dy, setDy] = React.useState(0);
  const drag = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = e => e.key === 'Escape' && onClose && onClose();
    addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = prev;
      removeEventListener('keydown', esc);
    };
  }, [open, onClose]);
  if (!open) return null;
  const down = e => {
    drag.current = e.clientY;
  };
  const move = e => {
    if (drag.current != null) setDy(Math.max(0, e.clientY - drag.current));
  };
  const up = () => {
    drag.current = null;
    if (dy > 96) {
      onClose && onClose();
    }
    setDy(0);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "f-sheet__scrim f-sheet__scrim--open",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    className: 'f-sheet f-sheet--open f-sheet--' + snap,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title,
    style: {
      transform: 'translateY(' + (dy ? dy : -4) + 'px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-sheet__handle",
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up
  }), title ? /*#__PURE__*/React.createElement("h2", {
    className: "f-title f-sheet__title"
  }, title) : null, children));
}
Object.assign(__ds_scope, { Sheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/input/Sheet.jsx", error: String((e && e.message) || e) }); }

// components/lib/countup.js
try { (() => {
/* FONTE countUp — interpolation --f-out, jamais de saut sec. */
const OUT = t => 1 - Math.pow(1 - t, 3);
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUp(el, from, to, duration = 520, format = v => Math.round(v).toLocaleString('fr-FR')) {
  if (!el) return () => {};
  if (reduced() || duration <= 1) {
    el.textContent = format(to);
    return () => {};
  }
  let raf, start;
  const step = ts => {
    if (!start) start = ts;
    const t = Math.min(1, (ts - start) / duration);
    el.textContent = format(from + (to - from) * OUT(t));
    if (t < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}
Object.assign(__ds_scope, { countUp });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/lib/countup.js", error: String((e && e.message) || e) }); }

// components/content/Stat.jsx
try { (() => {
/* Grand chiffre + eyebrow + delta signé. countUp au montage et à chaque changement. */
function Stat({
  label,
  value,
  unit,
  delta,
  animate = true,
  format
}) {
  const ref = React.useRef(null);
  const prev = React.useRef(0);
  React.useEffect(() => {
    if (!animate) return;
    const stop = __ds_scope.countUp(ref.current, prev.current, value, 520, format);
    prev.current = value;
    return stop;
  }, [value, animate, format]);
  const fmt = format || (v => Math.round(v).toLocaleString('fr-FR'));
  return /*#__PURE__*/React.createElement("div", {
    className: "f-stat"
  }, label ? /*#__PURE__*/React.createElement("span", {
    className: "f-eyebrow"
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    className: "f-stat__val"
  }, /*#__PURE__*/React.createElement("span", {
    ref: ref,
    className: "f-display-l"
  }, animate ? fmt(0) : fmt(value)), unit ? /*#__PURE__*/React.createElement("span", {
    className: "f-stat__unit"
  }, unit) : null, delta != null ? /*#__PURE__*/React.createElement("span", {
    className: 'f-stat__delta f-stat__delta--' + (delta >= 0 ? 'up' : 'down')
  }, delta >= 0 ? '+' : '−', Math.abs(delta), "%") : null));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Stat.jsx", error: String((e && e.message) || e) }); }

// components/lib/haptics.js
try { (() => {
/* FONTE haptics — échoue silencieusement si non supporté. */
const HAPTIC_PATTERNS = {
  tick: 8,
  confirm: 18,
  alert: [30, 60, 30],
  success: [12, 40, 12, 40, 24]
};
function haptic(type = 'tick') {
  try {
    const p = HAPTIC_PATTERNS[type];
    if (p && navigator.vibrate) navigator.vibrate(p);
  } catch (e) {}
}
Object.assign(__ds_scope, { HAPTIC_PATTERNS, haptic });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/lib/haptics.js", error: String((e && e.message) || e) }); }

// components/input/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Chip({
  children,
  selected = false,
  onClick,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: "f-chip",
    "aria-pressed": selected,
    onClick: e => {
      __ds_scope.haptic('tick');
      onClick && onClick(e);
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/input/Chip.jsx", error: String((e && e.message) || e) }); }

// components/input/Segmented.jsx
try { (() => {
function Segmented({
  options,
  value,
  onChange,
  ariaLabel = 'Sélecteur'
}) {
  const i = Math.max(0, options.indexOf(value));
  const w = 100 / options.length;
  return /*#__PURE__*/React.createElement("div", {
    className: "f-segmented",
    role: "tablist",
    "aria-label": ariaLabel
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-segmented__pill",
    "aria-hidden": "true",
    style: {
      width: 'calc(' + w + '% - 2px)',
      transform: 'translateX(calc(' + i * 100 + '% + ' + i * 2 + 'px))',
      left: 3
    }
  }), options.map(o => /*#__PURE__*/React.createElement("button", {
    key: o,
    type: "button",
    role: "tab",
    "aria-selected": value === o,
    className: "f-segmented__opt",
    onClick: () => {
      __ds_scope.haptic('tick');
      onChange && onChange(o);
    }
  }, o)));
}
Object.assign(__ds_scope, { Segmented });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/input/Segmented.jsx", error: String((e && e.message) || e) }); }

// components/input/SetRow.jsx
try { (() => {
/* Ligne de série, mode dense : n° · charge · reps · RPE · état.
   Swipe latéral pour dupliquer / supprimer. */
function SetRow({
  index,
  weight,
  reps,
  rpe,
  state = 'todo',
  unit = 'kg',
  onToggle,
  onDuplicate,
  onDelete
}) {
  const [dx, setDx] = React.useState(0);
  const drag = React.useRef(null);
  const open = dx <= -56;
  const down = e => {
    drag.current = {
      x: e.clientX,
      base: dx
    };
  };
  const move = e => {
    if (!drag.current) return;
    setDx(Math.min(0, Math.max(-112, drag.current.base + e.clientX - drag.current.x)));
  };
  const up = () => {
    if (!drag.current) return;
    drag.current = null;
    setDx(d => d < -40 ? -112 : 0);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: 'f-setrow f-setrow--' + state
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-setrow__actions",
    "aria-hidden": !open
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "f-setrow__action f-setrow__action--dup",
    "aria-label": "Dupliquer la s\xE9rie",
    onClick: () => {
      setDx(0);
      onDuplicate && onDuplicate(index);
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "9",
    width: "11",
    height: "11",
    rx: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 6.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h.5"
  }))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "f-setrow__action f-setrow__action--del",
    "aria-label": "Supprimer la s\xE9rie",
    onClick: () => {
      setDx(0);
      onDelete && onDelete(index);
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4.5 7h15M9 7V4.5h6V7M6.5 7l1 12.5h9L17.5 7"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "f-setrow__body",
    style: {
      transform: 'translateX(' + dx + 'px)'
    },
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-setrow__n"
  }, index), /*#__PURE__*/React.createElement("span", {
    className: "f-setrow__v"
  }, weight, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--f-ink-400)'
    }
  }, unit)), /*#__PURE__*/React.createElement("span", {
    className: "f-setrow__v"
  }, reps, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--f-ink-400)'
    }
  }, "reps")), /*#__PURE__*/React.createElement("span", {
    className: "f-setrow__rpe"
  }, rpe ? 'RPE ' + rpe : ''), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "f-setrow__check",
    "aria-pressed": state === 'done',
    "aria-label": 'Valider la série ' + index,
    onClick: () => {
      __ds_scope.haptic('confirm');
      onToggle && onToggle(index);
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: state === 'done' ? 'var(--f-molten-500)' : 'var(--f-ink-600)',
    strokeWidth: "2",
    strokeLinecap: "round"
  }, state === 'done' ? /*#__PURE__*/React.createElement("path", {
    d: "M5 12.5l4.5 4.5L19 7"
  }) : /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8.5"
  })))));
}
Object.assign(__ds_scope, { SetRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/input/SetRow.jsx", error: String((e && e.message) || e) }); }

// components/lib/icons.js
try { (() => {
/* FONTE — jeu maison, grille 24, trait 1.75, bouts arrondis. */
const ICON_PATHS = {
  "plus": "M12 5v14M5 12h14",
  "minus": "M5 12h14",
  "check": "M4 12.5l5 5L20 6.5",
  "timer": "M9 3h6M12 13V8.5M19.5 13a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z",
  "history": "M3.5 12a8.5 8.5 0 1 0 2.9-6.4M3.5 5.5V11H9M12 8.5V12.5l3 1.8",
  "trend": "M3 17l5.5-6 4 3.5L21 6M21 6h-6M21 6v6",
  "profile": "M15.75 8.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.5 20c1.5-3.8 4.2-5.5 7.5-5.5s6 1.7 7.5 5.5",
  "dumbbell": "M3 9.5v5M6 7v10M18 7v10M21 9.5v5M6 12h12",
  "chevron": "M9.5 5l6.5 7-6.5 7",
  "close": "M6 6l12 12M18 6L6 18",
  "edit": "M4 20h4L20 8l-4-4L4 16v4M15 5l4 4",
  "trash": "M4.5 7h15M9 7V4.5h6V7M6.5 7l1 12.5h9L17.5 7M10 11v5M14 11v5",
  "flame": "M12 3c3.5 4 6 6.2 6 9.8A6 6 0 0 1 6 12.8C6 9.2 8.5 7 12 3zM12 20.2a2.7 2.7 0 0 1-.7-5.3c1.7 1 2.8 2.2 2.8 3.2a2.4 2.4 0 0 1-2.1 2.1z",
  "trophy": "M8 4h8v4.7a4 4 0 0 1-8 0V4zM16 5.2h2.6v1.4a3.6 3.6 0 0 1-3 3.5M8 5.2H5.4v1.4a3.6 3.6 0 0 0 3 3.5M12 12.8V16M9.7 20l.5-2.6h3.6l.5 2.6zM8.5 20h7"
};
const ICON_NAMES = Object.keys(ICON_PATHS);
Object.assign(__ds_scope, { ICON_PATHS, ICON_NAMES });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/lib/icons.js", error: String((e && e.message) || e) }); }

// components/brand/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Icon({
  name,
  size = 24,
  strokeWidth = 1.75,
  color = 'currentColor',
  style,
  ...rest
}) {
  const d = __ds_scope.ICON_PATHS[name];
  if (!d) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    "aria-hidden": "true",
    focusable: "false",
    style: {
      flex: '0 0 auto',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Icon.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  disabled = false,
  onClick,
  children,
  className = '',
  ...rest
}) {
  const cls = ['f-btn', 'f-btn--' + variant, 'f-btn--' + size, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    disabled: disabled,
    "aria-busy": loading || undefined,
    onClick: e => {
      if (loading || disabled) return;
      __ds_scope.haptic('tick');
      onClick && onClick(e);
    }
  }, rest), loading ? /*#__PURE__*/React.createElement("span", {
    className: "f-btn__spin"
  }) : icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20
  }) : null, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Fab.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* « Démarrer la séance » — devient la barre de séance active en cours. */
function Fab({
  label = 'Démarrer la séance',
  active = false,
  elapsed,
  exercise,
  onClick,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: 'f-fab' + (active ? ' f-fab--active' : ''),
    onClick: e => {
      __ds_scope.haptic('tick');
      onClick && onClick(e);
    }
  }, rest), active ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: 2,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-eyebrow"
  }, "S\xE9ance en cours"), /*#__PURE__*/React.createElement("span", {
    className: "f-label"
  }, exercise)), /*#__PURE__*/React.createElement("span", {
    className: "f-fab__elapsed"
  }, elapsed)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "dumbbell",
    size: 22
  }), label));
}
Object.assign(__ds_scope, { Fab });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Fab.jsx", error: String((e && e.message) || e) }); }

// components/content/Empty.jsx
try { (() => {
/* Ton direct, jamais d'excuse : une phrase qui dit quoi faire. */
function Empty({
  icon = 'dumbbell',
  message,
  actionLabel,
  onAction
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "f-empty"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-empty__icon"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 26,
    color: "var(--f-ink-400)"
  })), /*#__PURE__*/React.createElement("p", {
    className: "f-body",
    style: {
      maxWidth: '26ch'
    }
  }, message), actionLabel ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    onClick: onAction
  }, actionLabel) : null);
}
Object.assign(__ds_scope, { Empty });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Empty.jsx", error: String((e && e.message) || e) }); }

// components/content/Row.jsx
try { (() => {
function Row({
  icon,
  label,
  sub,
  value,
  chevron = true,
  onClick
}) {
  const Tag = onClick ? 'button' : 'div';
  return /*#__PURE__*/React.createElement(Tag, {
    type: onClick ? 'button' : undefined,
    className: "f-row",
    onClick: onClick
  }, icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20,
    color: "var(--f-ink-400)"
  }) : /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-label"
  }, label), sub ? /*#__PURE__*/React.createElement("span", {
    className: "f-eyebrow"
  }, sub) : null), value != null ? /*#__PURE__*/React.createElement("span", {
    className: "f-row__val"
  }, value) : /*#__PURE__*/React.createElement("span", null), chevron && onClick ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron",
    size: 18,
    color: "var(--f-ink-400)"
  }) : /*#__PURE__*/React.createElement("span", null));
}
Object.assign(__ds_scope, { Row });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Row.jsx", error: String((e && e.message) || e) }); }

// components/feedback/PrBadge.jsx
try { (() => {
/* Le seul moment euphorique du système. Une fois, pas en boucle. */
function PrBadge({
  label = 'Record',
  value,
  burst = true
}) {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    if (!burst) return;
    setOn(true);
    __ds_scope.haptic('success');
    const t = setTimeout(() => setOn(false), 560);
    return () => clearTimeout(t);
  }, [burst, value]);
  return /*#__PURE__*/React.createElement("span", {
    className: 'f-prbadge' + (on ? ' f-prbadge--burst' : '')
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "trophy",
    size: 18,
    color: "var(--f-pr)"
  }), label, value != null ? /*#__PURE__*/React.createElement("span", {
    className: "f-prbadge__val"
  }, value) : null);
}
Object.assign(__ds_scope, { PrBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/PrBadge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/RestTimer.jsx
try { (() => {
/* La barre qui refroidit : incandescente au départ, gris fer de gauche à droite.
   Halo au front de refroidissement. À zéro : pulsation unique + haptique alert. */
function RestTimer({
  duration = 120,
  remaining = 120,
  onAdd30,
  onSkip,
  exercise,
  setLabel
}) {
  const done = remaining <= 0;
  const pct = Math.max(0, Math.min(100, (1 - remaining / duration) * 100));
  const fired = React.useRef(false);
  React.useEffect(() => {
    if (done && !fired.current) {
      fired.current = true;
      __ds_scope.haptic('alert');
    }
    if (!done) fired.current = false;
  }, [done]);
  const mm = Math.floor(Math.max(0, remaining) / 60),
    ss = Math.max(0, remaining) % 60;
  return /*#__PURE__*/React.createElement("div", {
    className: 'f-resttimer' + (done ? ' f-resttimer--done' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-resttimer__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-display-xl"
  }, mm, ":", String(ss).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: 2,
      textAlign: 'right',
      paddingBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-eyebrow"
  }, setLabel), /*#__PURE__*/React.createElement("span", {
    className: "f-label",
    style: {
      color: 'var(--f-ink-200)'
    }
  }, exercise))), /*#__PURE__*/React.createElement("div", {
    className: "f-resttimer__track",
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": duration,
    "aria-valuenow": Math.max(0, remaining),
    "aria-label": "Repos restant"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-resttimer__cooled",
    style: {
      width: pct + '%'
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "f-resttimer__front",
    style: {
      left: pct + '%'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "f-resttimer__actions"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    onClick: onAdd30
  }, "+30 s"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    onClick: onSkip
  }, "Passer")));
}
Object.assign(__ds_scope, { RestTimer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/RestTimer.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
/* Une seule à la fois, jamais d'empilement, 3 s puis disparition. */
function Toast({
  open,
  message,
  tone = 'neutral',
  icon,
  duration = 3000,
  onClose
}) {
  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => onClose && onClose(), duration);
    return () => clearTimeout(t);
  }, [open, duration, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: 'f-toast f-toast--' + tone,
    role: "status",
    "aria-live": "polite"
  }, icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20,
    color: tone === 'pr' ? 'var(--f-pr)' : 'var(--f-molten-500)'
  }) : null, /*#__PURE__*/React.createElement("span", {
    className: "f-label"
  }, message));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/input/Stepper.jsx
try { (() => {
/* Le composant le plus important : saisie de charge / reps à une main, mains moites.
   Appui long = répétition accélérée. Tap sur le chiffre = saisie clavier. */
function Stepper({
  value,
  step = 2.5,
  unit = 'kg',
  min = 0,
  max = 500,
  label,
  onChange,
  disabled = false
}) {
  const [editing, setEditing] = React.useState(false);
  const [bump, setBump] = React.useState(false);
  const hold = React.useRef({
    t: null,
    i: null
  });
  const inputRef = React.useRef(null);
  const commit = next => {
    const v = Math.min(max, Math.max(min, Math.round(next / step) * step));
    if (v === value) return;
    __ds_scope.haptic('tick');
    setBump(true);
    setTimeout(() => setBump(false), 200);
    onChange && onChange(Number(v.toFixed(2)));
  };
  const nudge = dir => commit(value + dir * step);
  const start = dir => {
    nudge(dir);
    hold.current.t = setTimeout(() => {
      hold.current.i = setInterval(() => nudge(dir), 90);
    }, 420);
  };
  const stop = () => {
    clearTimeout(hold.current.t);
    clearInterval(hold.current.i);
    hold.current = {
      t: null,
      i: null
    };
  };
  React.useEffect(() => stop, []);
  React.useEffect(() => {
    if (editing && inputRef.current) inputRef.current.select();
  }, [editing]);
  const btn = (dir, icon, aria) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "f-stepper__btn",
    "aria-label": aria,
    disabled: disabled,
    onPointerDown: () => start(dir),
    onPointerUp: stop,
    onPointerLeave: stop,
    onPointerCancel: stop,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nudge(dir);
      }
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 26,
    strokeWidth: 2
  }));
  return /*#__PURE__*/React.createElement("div", {
    className: 'f-stepper' + (bump ? ' f-stepper--bump' : '')
  }, btn(-1, 'minus', 'Retirer ' + step + ' ' + unit), /*#__PURE__*/React.createElement("div", {
    className: "f-stepper__val"
  }, label ? /*#__PURE__*/React.createElement("span", {
    className: "f-eyebrow"
  }, label) : null, editing ? /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    className: "f-stepper__input",
    type: "number",
    inputMode: "decimal",
    step: step,
    defaultValue: value,
    onBlur: e => {
      commit(Number(e.target.value));
      setEditing(false);
    },
    onKeyDown: e => {
      if (e.key === 'Enter') e.target.blur();
    }
  }) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "f-stepper__num",
    onClick: () => !disabled && setEditing(true),
    "aria-label": 'Modifier la valeur, ' + value + ' ' + unit
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-display-l"
  }, value), /*#__PURE__*/React.createElement("span", {
    className: "f-stepper__unit"
  }, unit))), btn(1, 'plus', 'Ajouter ' + step + ' ' + unit));
}
Object.assign(__ds_scope, { Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/input/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/structure/AppBar.jsx
try { (() => {
/* Grand titre qui se compacte en titre inline au scroll. */
function AppBar({
  title,
  eyebrow,
  action,
  compact = false
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: 'f-appbar' + (compact ? ' f-appbar--compact' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-appbar__top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-title f-appbar__inline"
  }, compact ? title : ''), action), /*#__PURE__*/React.createElement("div", {
    className: "f-appbar__big"
  }, eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "f-eyebrow"
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h1", {
    className: "f-display-m"
  }, title)));
}
Object.assign(__ds_scope, { AppBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/structure/AppBar.jsx", error: String((e && e.message) || e) }); }

// components/structure/Shell.jsx
try { (() => {
/* Conteneur d'app : safe areas, header collant, scroll interne. */
function Shell({
  header,
  tabbar,
  dense = false,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "f-shell",
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    className: 'f-shell__scroll' + (dense ? ' f-shell__scroll--dense' : '')
  }, children), tabbar);
}
Object.assign(__ds_scope, { Shell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/structure/Shell.jsx", error: String((e && e.message) || e) }); }

// components/structure/TabBar.jsx
try { (() => {
const FONTE_TABS = [{
  id: 'seance',
  label: 'Séance',
  icon: 'dumbbell'
}, {
  id: 'historique',
  label: 'Historique',
  icon: 'history'
}, {
  id: 'progression',
  label: 'Progression',
  icon: 'trend'
}, {
  id: 'profil',
  label: 'Profil',
  icon: 'profile'
}];
function TabBar({
  tabs = FONTE_TABS,
  active,
  onChange
}) {
  const i = Math.max(0, tabs.findIndex(t => t.id === active));
  const w = 100 / tabs.length;
  return /*#__PURE__*/React.createElement("nav", {
    className: "f-tabbar",
    "aria-label": "Navigation principale"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-tabbar__ind",
    style: {
      width: w + '%',
      transform: 'translateX(' + i * 100 + '%)'
    }
  }), tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    type: "button",
    className: "f-tabbar__tab",
    "aria-current": t.id === active ? 'page' : undefined,
    onClick: () => {
      __ds_scope.haptic('tick');
      onChange && onChange(t.id);
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 22,
    color: t.id === active ? 'var(--f-molten-500)' : 'var(--f-ink-400)'
  }), t.label)));
}
Object.assign(__ds_scope, { FONTE_TABS, TabBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/structure/TabBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/fonte-app/App.jsx
try { (() => {
(() => {
  const {
    Shell,
    AppBar,
    TabBar,
    Empty,
    Card,
    Row,
    Stat
  } = window.FONTEDesignSystem_e51d07;
  function HistoryScreen({
    tab,
    onTab,
    onOpen
  }) {
    const d = window.FONTE_DATA;
    return /*#__PURE__*/React.createElement(Shell, {
      header: /*#__PURE__*/React.createElement(AppBar, {
        eyebrow: "8 S\xC9ANCES CE MOIS",
        title: "Historique"
      }),
      tabbar: /*#__PURE__*/React.createElement(TabBar, {
        active: tab,
        onChange: onTab
      })
    }, /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 0,
        overflow: 'hidden',
        marginTop: 'var(--f-s2)'
      }
    }, d.history.map(h => /*#__PURE__*/React.createElement(Row, {
      key: h.when,
      icon: "history",
      label: h.title,
      sub: h.when + ' · ' + h.dur,
      value: h.volume,
      onClick: onOpen
    }))));
  }
  function ProgressScreen({
    tab,
    onTab,
    onOpen
  }) {
    return /*#__PURE__*/React.createElement(Shell, {
      header: /*#__PURE__*/React.createElement(AppBar, {
        eyebrow: "12 SEMAINES",
        title: "Progression"
      }),
      tabbar: /*#__PURE__*/React.createElement(TabBar, {
        active: tab,
        onChange: onTab
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 'var(--f-s6)',
        paddingTop: 'var(--f-s2)'
      }
    }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(Stat, {
      label: "TONNAGE TOTAL",
      value: 52400,
      unit: "kg",
      delta: 9
    })), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 0,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement(Row, {
      icon: "trend",
      label: "Squat",
      sub: "42,5 \u2192 52,5 KG",
      value: "+24 %",
      onClick: onOpen
    }), /*#__PURE__*/React.createElement(Row, {
      icon: "trend",
      label: "D\xE9velopp\xE9 couch\xE9",
      sub: "45 \u2192 50 KG",
      value: "+11 %",
      onClick: onOpen
    }), /*#__PURE__*/React.createElement(Row, {
      icon: "trend",
      label: "Dips assist\xE9es",
      sub: "ASSISTANCE 27 \u2192 21 KG",
      value: "+22 %",
      onClick: onOpen
    }))));
  }
  function ProfileScreen({
    tab,
    onTab
  }) {
    return /*#__PURE__*/React.createElement(Shell, {
      header: /*#__PURE__*/React.createElement(AppBar, {
        eyebrow: "ALEX \u2014 DEPUIS MARS",
        title: "Profil"
      }),
      tabbar: /*#__PURE__*/React.createElement(TabBar, {
        active: tab,
        onChange: onTab
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 'var(--f-s6)',
        paddingTop: 'var(--f-s2)'
      }
    }, /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 0,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement(Row, {
      icon: "dumbbell",
      label: "Objectif hebdo",
      value: "2 s\xE9ances",
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(Row, {
      icon: "trend",
      label: "Unit\xE9",
      value: "kg",
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(Row, {
      icon: "timer",
      label: "Repos par d\xE9faut",
      value: "2:00",
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(Row, {
      icon: "flame",
      label: "Haptique",
      value: "Activ\xE9",
      onClick: () => {}
    })), /*#__PURE__*/React.createElement(Empty, {
      icon: "trophy",
      message: "Aucun record ce mois-ci. La prochaine s\xE9rie de squat s'en charge.",
      actionLabel: "Voir la progression",
      onAction: () => onTab('progression')
    })));
  }
  function App() {
    const [tab, setTab] = React.useState('seance');
    const [started, setStarted] = React.useState(false);
    const [detail, setDetail] = React.useState(false);
    if (detail) return /*#__PURE__*/React.createElement(ExerciseScreen, {
      tab: tab,
      onTab: t => {
        setDetail(false);
        setTab(t);
      },
      onBack: () => setDetail(false)
    });
    if (tab === 'seance') return started ? /*#__PURE__*/React.createElement(SessionScreen, {
      tab: tab,
      onTab: setTab
    }) : /*#__PURE__*/React.createElement(HomeScreen, {
      tab: tab,
      onTab: setTab,
      sessionActive: false,
      onStart: () => setStarted(true)
    });
    if (tab === 'historique') return /*#__PURE__*/React.createElement(HistoryScreen, {
      tab: tab,
      onTab: setTab,
      onOpen: () => setDetail(true)
    });
    if (tab === 'progression') return /*#__PURE__*/React.createElement(ProgressScreen, {
      tab: tab,
      onTab: setTab,
      onOpen: () => setDetail(true)
    });
    return /*#__PURE__*/React.createElement(ProfileScreen, {
      tab: tab,
      onTab: setTab
    });
  }
  Object.assign(window, {
    App,
    HistoryScreen,
    ProgressScreen,
    ProfileScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/fonte-app/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/fonte-app/ExerciseScreen.jsx
try { (() => {
(() => {
  const {
    Shell,
    AppBar,
    TabBar,
    Card,
    Stat,
    Segmented,
    Sparkline,
    PrBadge,
    Row,
    Chip,
    Button
  } = window.FONTEDesignSystem_e51d07;
  function ExerciseScreen({
    tab,
    onTab,
    onBack
  }) {
    const [range, setRange] = React.useState('3 mois');
    const pts = window.FONTE_DATA.squatHistory;
    return /*#__PURE__*/React.createElement(Shell, {
      header: /*#__PURE__*/React.createElement(AppBar, {
        eyebrow: "EXERCICE",
        title: "Squat",
        action: /*#__PURE__*/React.createElement(Button, {
          variant: "ghost",
          icon: "close",
          "aria-label": "Fermer",
          onClick: onBack
        })
      }),
      tabbar: /*#__PURE__*/React.createElement(TabBar, {
        active: tab,
        onChange: onTab
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 'var(--f-s6)',
        paddingTop: 'var(--f-s2)'
      }
    }, /*#__PURE__*/React.createElement(Card, {
      style: {
        display: 'grid',
        gap: 'var(--f-s4)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      label: "MEILLEURE S\xC9RIE",
      value: 52.5,
      unit: "kg \xD7 10",
      delta: 11,
      format: v => v.toFixed(1).replace('.', ',')
    }), /*#__PURE__*/React.createElement(PrBadge, {
      label: "PR",
      value: "18 ao\xFBt",
      burst: false
    })), /*#__PURE__*/React.createElement(Segmented, {
      options: ['4 semaines', '3 mois', '1 an'],
      value: range,
      onChange: setRange,
      ariaLabel: "P\xE9riode"
    }), /*#__PURE__*/React.createElement(Sparkline, {
      points: pts,
      height: 80
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-eyebrow"
    }, "IL Y A 3 MOIS \u2014 42,5 KG"), /*#__PURE__*/React.createElement("span", {
      className: "f-eyebrow",
      style: {
        color: 'var(--f-molten-500)'
      }
    }, "AUJOURD'HUI \u2014 52,5 KG"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "f-chips",
      style: {
        marginBottom: 'var(--f-s3)'
      }
    }, /*#__PURE__*/React.createElement(Chip, {
      selected: true
    }, "Charge"), /*#__PURE__*/React.createElement(Chip, null, "Volume"), /*#__PURE__*/React.createElement(Chip, null, "Reps"), /*#__PURE__*/React.createElement(Chip, null, "RPE moyen")), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 0,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement(Row, {
      icon: "history",
      label: "18 ao\xFBt",
      sub: "4 \xD7 12 \xB7 RPE 9",
      value: "52,5 kg",
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(Row, {
      icon: "history",
      label: "11 ao\xFBt",
      sub: "4 \xD7 12 \xB7 RPE 8",
      value: "50 kg",
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(Row, {
      icon: "history",
      label: "4 ao\xFBt",
      sub: "4 \xD7 12 \xB7 RPE 8",
      value: "47,5 kg",
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(Row, {
      icon: "history",
      label: "28 juillet",
      sub: "4 \xD7 10 \xB7 RPE 7",
      value: "45 kg",
      onClick: () => {}
    })))));
  }
  Object.assign(window, {
    ExerciseScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/fonte-app/ExerciseScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/fonte-app/HomeScreen.jsx
try { (() => {
(() => {
  const {
    Shell,
    AppBar,
    TabBar,
    Card,
    Stat,
    Row,
    ProgressRing,
    Fab,
    Button,
    Logo
  } = window.FONTEDesignSystem_e51d07;
  function HomeScreen({
    tab,
    onTab,
    onStart,
    sessionActive
  }) {
    const d = window.FONTE_DATA;
    return /*#__PURE__*/React.createElement(Shell, {
      header: /*#__PURE__*/React.createElement(AppBar, {
        eyebrow: "MARDI 18 AO\xDBT",
        title: 'Salut, ' + d.athlete.name,
        action: /*#__PURE__*/React.createElement(Logo, {
          variant: "color",
          size: 32
        })
      }),
      tabbar: /*#__PURE__*/React.createElement(TabBar, {
        active: tab,
        onChange: onTab
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 'var(--f-s6)',
        paddingTop: 'var(--f-s2)'
      }
    }, /*#__PURE__*/React.createElement(Card, {
      variant: "accent",
      style: {
        display: 'grid',
        gap: 'var(--f-s4)'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "f-eyebrow"
    }, "PROCHAINE S\xC9ANCE"), /*#__PURE__*/React.createElement("div", {
      className: "f-display-m",
      style: {
        marginTop: 4
      }
    }, "Full body A")), sessionActive ? /*#__PURE__*/React.createElement(Fab, {
      active: true,
      elapsed: d.session.elapsed,
      exercise: "Squat \u2014 s\xE9rie 3 sur 4",
      onClick: onStart
    }) : /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      icon: "dumbbell",
      onClick: onStart
    }, "D\xE9marrer la s\xE9ance")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 'var(--f-s5)',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(ProgressRing, {
      value: 1,
      max: d.athlete.goal,
      label: "s\xE9ances"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 'var(--f-s4)',
        flex: 1
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      label: "VOLUME \u2014 7 DERNIERS JOURS",
      value: 4820,
      unit: "kg",
      delta: 7
    }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "f-eyebrow",
      style: {
        padding: '0 4px'
      }
    }, "HISTORIQUE"), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 0,
        marginTop: 'var(--f-s2)',
        overflow: 'hidden'
      }
    }, d.history.map(h => /*#__PURE__*/React.createElement(Row, {
      key: h.when,
      icon: "history",
      label: h.title,
      sub: h.when,
      value: h.volume,
      onClick: () => onTab('historique')
    }))))));
  }
  Object.assign(window, {
    HomeScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/fonte-app/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/fonte-app/SessionScreen.jsx
try { (() => {
(() => {
  const {
    Shell,
    AppBar,
    TabBar,
    Button,
    Card,
    SetRow,
    Stepper,
    RestTimer,
    Sheet,
    Toast,
    PrBadge,
    Icon,
    Segmented
  } = window.FONTEDesignSystem_e51d07;
  function SessionScreen({
    tab,
    onTab
  }) {
    const data = window.FONTE_DATA.session;
    const [exercises, setExercises] = React.useState(data.exercises);
    const [resting, setResting] = React.useState(false);
    const [remaining, setRemaining] = React.useState(120);
    const [sheet, setSheet] = React.useState(false);
    const [toast, setToast] = React.useState(null);
    const [pr, setPr] = React.useState(false);
    const [weight, setWeight] = React.useState(52.5);
    const [reps, setReps] = React.useState(10);
    React.useEffect(() => {
      if (!resting) return;
      const i = setInterval(() => setRemaining(r => r > 0 ? r - 1 : 0), 1000);
      return () => clearInterval(i);
    }, [resting]);
    const validate = (exId, setIdx) => {
      setExercises(list => list.map(e => e.id !== exId ? e : {
        ...e,
        sets: e.sets.map(s => {
          if (s.i !== setIdx) return s;
          return {
            ...s,
            w: exId === 'squat' && s.s === 'active' ? weight : s.w,
            r: exId === 'squat' && s.s === 'active' ? reps : s.r,
            s: s.s === 'done' ? 'todo' : 'done'
          };
        })
      }));
      if (exId === 'squat' && setIdx === 3) {
        setPr(true);
        setToast('Record squat — 52,5 kg × 10.');
      }
      setResting(true);
      setRemaining(120);
    };
    const volume = exercises.reduce((t, e) => t + e.sets.filter(s => s.s === 'done').reduce((a, s) => a + s.w * s.r, 0), 0);
    return /*#__PURE__*/React.createElement(Shell, {
      dense: true,
      header: /*#__PURE__*/React.createElement(AppBar, {
        eyebrow: data.date,
        title: data.title,
        action: /*#__PURE__*/React.createElement("span", {
          style: {
            display: 'flex',
            gap: 4,
            alignItems: 'center'
          }
        }, /*#__PURE__*/React.createElement("span", {
          className: "f-fab__elapsed"
        }, data.elapsed), /*#__PURE__*/React.createElement(Button, {
          variant: "ghost",
          icon: "close",
          "aria-label": "Terminer la s\xE9ance",
          onClick: () => setSheet(true)
        }))
      }),
      tabbar: /*#__PURE__*/React.createElement(TabBar, {
        active: tab,
        onChange: onTab
      })
    }, resting ? /*#__PURE__*/React.createElement(Card, {
      variant: "accent",
      style: {
        marginBottom: 'var(--f-s3)'
      }
    }, /*#__PURE__*/React.createElement(RestTimer, {
      duration: 120,
      remaining: remaining,
      setLabel: "S\xC9RIE 3 SUR 4",
      exercise: "Squat \xB7 52,5 kg",
      onAdd30: () => setRemaining(r => r + 30),
      onSkip: () => setResting(false)
    })) : /*#__PURE__*/React.createElement(Card, {
      variant: "accent",
      style: {
        marginBottom: 'var(--f-s3)',
        display: 'grid',
        gap: 'var(--f-s3)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-eyebrow"
    }, "S\xC9RIE 3 SUR 4 \u2014 SQUAT"), pr ? /*#__PURE__*/React.createElement(PrBadge, {
      label: "PR",
      value: "52,5",
      burst: false
    }) : null), /*#__PURE__*/React.createElement(Stepper, {
      label: "CHARGE",
      value: weight,
      step: 2.5,
      unit: "kg",
      onChange: setWeight
    }), /*#__PURE__*/React.createElement(Stepper, {
      label: "R\xC9P\xC9TITIONS",
      value: reps,
      step: 1,
      unit: "reps",
      onChange: setReps
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      icon: "check",
      onClick: () => validate('squat', 3)
    }, "Valider la s\xE9rie")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 'var(--f-s4)'
      }
    }, exercises.map(e => /*#__PURE__*/React.createElement("section", {
      key: e.id
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        padding: '0 4px var(--f-s2)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-label"
    }, e.name), /*#__PURE__*/React.createElement("span", {
      className: "f-eyebrow"
    }, e.note)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 4
      }
    }, e.sets.map(s => /*#__PURE__*/React.createElement(SetRow, {
      key: s.i,
      index: s.i,
      weight: s.w,
      reps: s.r,
      rpe: s.rpe,
      state: s.s,
      onToggle: () => validate(e.id, s.i),
      onDuplicate: () => setExercises(l => l.map(x => x.id !== e.id ? x : {
        ...x,
        sets: [...x.sets, {
          ...s,
          i: x.sets.length + 1,
          s: 'todo'
        }]
      })),
      onDelete: () => setExercises(l => l.map(x => x.id !== e.id ? x : {
        ...x,
        sets: x.sets.filter(y => y.i !== s.i)
      }))
    }))))), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      icon: "plus",
      onClick: () => setSheet(true)
    }, "Ajouter un exercice"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: 'var(--f-s3) 4px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-eyebrow"
    }, "VOLUME VALID\xC9"), /*#__PURE__*/React.createElement("span", {
      className: "f-mono-set"
    }, volume.toLocaleString('fr-FR'), " kg"))), /*#__PURE__*/React.createElement(Sheet, {
      open: sheet,
      title: "Ajouter un exercice",
      snap: "half",
      onClose: () => setSheet(false)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 'var(--f-s4)'
      }
    }, /*#__PURE__*/React.createElement(Segmented, {
      options: ['Récents', 'Poussée', 'Tirage'],
      value: "R\xE9cents",
      onChange: () => {},
      ariaLabel: "Filtre"
    })), ['Soulevé de terre roumain', 'Rowing haltère', 'Presse à cuisses', 'Élévations latérales'].map(n => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: {
        borderBottom: 'var(--f-line)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "f-row",
      onClick: () => {
        setSheet(false);
        setToast(n + ' ajouté à la séance.');
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "dumbbell",
      size: 20,
      color: "var(--f-ink-400)"
    }), /*#__PURE__*/React.createElement("span", {
      className: "f-label"
    }, n), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement(Icon, {
      name: "chevron",
      size: 18,
      color: "var(--f-ink-400)"
    }))))), /*#__PURE__*/React.createElement(Toast, {
      open: !!toast,
      message: toast || '',
      tone: pr ? 'pr' : 'neutral',
      icon: pr ? 'trophy' : 'check',
      onClose: () => setToast(null)
    }));
  }
  Object.assign(window, {
    SessionScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/fonte-app/SessionScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/fonte-app/data.js
try { (() => {
window.FONTE_DATA = {
  athlete: {
    name: 'Alex',
    goal: 2
  },
  session: {
    title: 'Full body A',
    date: 'MARDI 18 AOÛT',
    elapsed: '24:18',
    exercises: [{
      id: 'squat',
      name: 'Squat',
      note: '4 × 12 · 50 kg',
      sets: [{
        i: 1,
        w: 50,
        r: 12,
        rpe: 7,
        s: 'done'
      }, {
        i: 2,
        w: 50,
        r: 12,
        rpe: 8,
        s: 'done'
      }, {
        i: 3,
        w: 52.5,
        r: 10,
        rpe: 9,
        s: 'active'
      }, {
        i: 4,
        w: 50,
        r: 12,
        s: 'todo'
      }]
    }, {
      id: 'bench',
      name: 'Développé couché',
      note: '4 × 12 · 50 kg',
      sets: [{
        i: 1,
        w: 50,
        r: 12,
        rpe: 7,
        s: 'done'
      }, {
        i: 2,
        w: 50,
        r: 12,
        s: 'todo'
      }, {
        i: 3,
        w: 50,
        r: 12,
        s: 'todo'
      }, {
        i: 4,
        w: 50,
        r: 12,
        s: 'todo'
      }]
    }, {
      id: 'pullup',
      name: 'Tractions assistées',
      note: '10 reps · 25 kg d\'assistance',
      sets: [{
        i: 1,
        w: 25,
        r: 10,
        s: 'todo'
      }, {
        i: 2,
        w: 25,
        r: 9,
        s: 'todo'
      }, {
        i: 3,
        w: 25,
        r: 8,
        s: 'todo'
      }]
    }, {
      id: 'dips',
      name: 'Dips assistées',
      note: '4 × 10 · 21 kg',
      sets: [{
        i: 1,
        w: 21,
        r: 10,
        s: 'todo'
      }, {
        i: 2,
        w: 21,
        r: 10,
        s: 'todo'
      }, {
        i: 3,
        w: 21,
        r: 10,
        s: 'todo'
      }, {
        i: 4,
        w: 21,
        r: 10,
        s: 'todo'
      }]
    }]
  },
  history: [{
    title: 'Full body B',
    when: 'IL Y A 4 JOURS',
    volume: '4 620 kg',
    dur: '46 min'
  }, {
    title: 'Full body A',
    when: 'IL Y A 7 JOURS',
    volume: '4 480 kg',
    dur: '51 min'
  }, {
    title: 'Full body B',
    when: 'IL Y A 11 JOURS',
    volume: '4 310 kg',
    dur: '44 min'
  }],
  squatHistory: [42.5, 45, 45, 47.5, 50, 52.5]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/fonte-app/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Fab = __ds_scope.Fab;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Empty = __ds_scope.Empty;

__ds_ns.Row = __ds_scope.Row;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.PrBadge = __ds_scope.PrBadge;

__ds_ns.ProgressRing = __ds_scope.ProgressRing;

__ds_ns.RestTimer = __ds_scope.RestTimer;

__ds_ns.Sparkline = __ds_scope.Sparkline;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.Segmented = __ds_scope.Segmented;

__ds_ns.SetRow = __ds_scope.SetRow;

__ds_ns.Sheet = __ds_scope.Sheet;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.HAPTIC_PATTERNS = __ds_scope.HAPTIC_PATTERNS;

__ds_ns.ICON_PATHS = __ds_scope.ICON_PATHS;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.AppBar = __ds_scope.AppBar;

__ds_ns.Shell = __ds_scope.Shell;

__ds_ns.FONTE_TABS = __ds_scope.FONTE_TABS;

__ds_ns.TabBar = __ds_scope.TabBar;

})();
