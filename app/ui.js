/* Briques d'interface : rendu des composants FONTE en DOM natif.
   Les écrans produisent des chaînes HTML ; les interactions passent par des attributs
   data-act interceptés en délégation. Aucune valeur de style en dur : tout vient des tokens. */

import { ICON_PATHS } from '../ds/lib/icons.js';
import { haptic } from '../ds/lib/haptics.js';

export { haptic };

export function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Icône du jeu maison. Trait 1,75, jamais de remplissage. */
export function icon(name, size = 24, color = 'currentColor') {
  const d = ICON_PATHS[name];
  if (!d) return '';
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false" style="flex:0 0 auto">
    <path d="${d}" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/* ---------------------------------------------------------------- composants */

export function eyebrow(text) {
  return `<p class="f-eyebrow">${esc(text)}</p>`;
}

export function button(label, { variant = 'secondary', size = '', act = '', data = {}, iconName = '', disabled = false, type = 'button' } = {}) {
  const attrs = Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ');
  const cls = `f-btn f-btn--${variant}${size === 'lg' ? ' f-btn--lg' : ''}`;
  return `<button type="${type}" class="${cls}" ${act ? `data-act="${esc(act)}"` : ''} ${attrs} ${disabled ? 'disabled' : ''}>
    ${iconName ? icon(iconName, 20) : ''}<span>${esc(label)}</span></button>`;
}

export function empty({ iconName = 'dumbbell', title, body, action = '' }) {
  return `<div class="f-empty">
    <div class="f-empty__icon">${icon(iconName, 26, 'var(--f-ink-400)')}</div>
    <div>
      <h2 class="f-title">${esc(title)}</h2>
      ${body ? `<p class="f-body app-mt1">${esc(body)}</p>` : ''}
    </div>
    ${action}
  </div>`;
}

/** Grand chiffre + unité. `size` : 'xl' | 'l' | 'm'. */
export function stat({ label, value, unit = '', size = 'l', id = '' }) {
  return `<div class="f-stat">
    ${label ? `<p class="f-eyebrow">${esc(label)}</p>` : ''}
    <div class="f-stat__val">
      <span class="f-display-${size}" ${id ? `id="${esc(id)}"` : ''}>${esc(value)}</span>
      ${unit ? `<span class="f-stat__unit">${esc(unit)}</span>` : ''}
    </div>
  </div>`;
}

/** Stepper FONTE. Boutons 56×56, appui long accéléré, tap sur le chiffre = clavier. */
export function stepper({ name, label, value, unit, step = 2.5, min = 0, decimals = 1 }) {
  const shown = formatStepValue(value, decimals);
  return `<div class="f-stepper" data-stepper="${esc(name)}" data-step="${step}" data-min="${min}" data-value="${value}" data-decimals="${decimals}">
    <button type="button" class="f-stepper__btn" data-act="step-down" aria-label="Diminuer ${esc(label.toLowerCase())}">${icon('minus', 26)}</button>
    <div class="f-stepper__val">
      <p class="f-eyebrow">${esc(label)}</p>
      <div class="f-stepper__num" data-act="step-edit" role="button" tabindex="0">
        <span class="f-display-l" data-stepper-out>${shown}</span>
        <span class="f-stepper__unit">${esc(unit)}</span>
      </div>
    </div>
    <button type="button" class="f-stepper__btn" data-act="step-up" aria-label="Augmenter ${esc(label.toLowerCase())}">${icon('plus', 26)}</button>
  </div>`;
}

export function formatStepValue(v, decimals = 1) {
  const n = Number(v) || 0;
  const rounded = Math.round(n * 100) / 100;
  return rounded.toLocaleString('fr-FR', { maximumFractionDigits: decimals });
}

/** Ligne de série. `state` : 'todo' | 'active' | 'done'. */
export function setRow({ index, primary, secondary, state: st = 'todo', act = '', data = {} }) {
  const attrs = Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ');
  return `<div class="f-setrow f-setrow--nr${st === 'done' ? ' f-setrow--done' : ''}${st === 'active' ? ' f-setrow--active' : ''}">
    <button type="button" class="f-setrow__body" ${act ? `data-act="${esc(act)}"` : ''} ${attrs}>
      <span class="f-setrow__n">${index}</span>
      <span class="f-setrow__v">${esc(primary)}</span>
      <span class="f-setrow__v">${esc(secondary)}</span>
      <span class="f-setrow__check">${st === 'done'
        ? `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="var(--f-molten-500)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        : ''}</span>
    </button>
  </div>`;
}

export function prBadge(text, { burst = false } = {}) {
  return `<span class="f-prbadge${burst ? ' f-prbadge--burst' : ''}">${icon('trophy', 18)}<span class="f-prbadge__val">${esc(text)}</span></span>`;
}

/** Courbe minimale, dernier point en molten. */
export function sparkline(points, { height = 72 } = {}) {
  if (!points || points.length < 2) return '';
  const width = 320;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const pad = 8;
  const xy = points.map((p, i) => [
    pad + (i * (width - pad * 2)) / (points.length - 1),
    height - pad - ((p - min) / span) * (height - pad * 2),
  ]);
  const d = xy.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ');
  const last = xy[xy.length - 1];
  return `<svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${d}" fill="none" stroke="var(--f-ink-400)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="4" fill="var(--f-molten-500)"/>
  </svg>`;
}

/** Anneau de progression : régularité de la semaine. */
export function progressRing({ value, max, size = 96, label = '', sub = '' }) {
  const r = (size - 10) / 2;
  const c = 2 * Math.PI * r;
  const ratio = max > 0 ? Math.min(1, value / max) : 0;
  return `<div class="f-progressring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--f-ink-600)" stroke-width="6"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--f-molten-500)" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - ratio)).toFixed(1)}"
        transform="rotate(-90 ${size / 2} ${size / 2})"/>
    </svg>
    <div class="f-progressring__label">
      <span class="f-display-m">${esc(label)}</span>
      ${sub ? `<span class="f-eyebrow">${esc(sub)}</span>` : ''}
    </div>
  </div>`;
}

export function segmented(name, options, selected) {
  return `<div class="f-segmented" role="tablist" data-segmented="${esc(name)}">
    ${options.map((o) => `<button type="button" class="f-segmented__opt" role="tab"
      aria-selected="${o.value === selected}" data-act="segment" data-segment="${esc(name)}" data-value="${esc(o.value)}">${esc(o.label)}</button>`).join('')}
  </div>`;
}

/* ---------------------------------------------------------------- toast */

let toastTimer = null;

/** Une seule toast à la fois : la nouvelle remplace l'ancienne. */
export function toast(text, { kind = '', iconName = '', duration = 2600 } = {}) {
  document.querySelectorAll('.f-toast').forEach((n) => n.remove());
  clearTimeout(toastTimer);
  const node = document.createElement('div');
  node.className = `f-toast${kind ? ` f-toast--${kind}` : ''}`;
  node.setAttribute('role', 'status');
  node.innerHTML = `${iconName ? icon(iconName, 20, kind === 'pr' ? 'var(--f-pr)' : 'currentColor') : ''}<span class="f-label">${esc(text)}</span>`;
  document.body.appendChild(node);
  toastTimer = setTimeout(() => node.remove(), duration);
  return node;
}

/* ---------------------------------------------------------------- bottom sheet */

let sheetState = null;

export function openSheet({ title, body, half = false, onMount = null, onClose = null }) {
  closeSheet(true);
  const scrim = document.createElement('div');
  scrim.className = 'f-sheet__scrim';
  const sheet = document.createElement('div');
  sheet.className = `f-sheet${half ? ' f-sheet--half' : ''}`;
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.innerHTML = `<div class="f-sheet__handle" data-act="sheet-close"></div>
    ${title ? `<h2 class="f-title f-sheet__title">${esc(title)}</h2>` : ''}
    <div class="app-sheet-body">${body}</div>`;
  document.body.append(scrim, sheet);

  // Reflow forcé plutôt que requestAnimationFrame : rAF ne se déclenche pas quand
  // la page ne compose pas d'images, et la sheet resterait alors hors écran.
  void sheet.offsetHeight;
  scrim.classList.add('f-sheet__scrim--open');
  sheet.classList.add('f-sheet--open');

  // Safari iOS n'envoie pas de `click` aux <div> ordinaires : sans pointerdown,
  // tapoter à côté de la sheet ne la fermerait pas sur iPhone.
  scrim.addEventListener('pointerdown', (e) => { e.preventDefault(); closeSheet(); });
  scrim.addEventListener('click', () => closeSheet());
  sheetState = { scrim, sheet, onClose };
  if (onMount) onMount(sheet);
  const focusable = sheet.querySelector('input, button, select, textarea');
  if (focusable && focusable.dataset.autofocus === 'yes') focusable.focus();
  return sheet;
}

export function closeSheet(immediate = false) {
  if (!sheetState) return;
  const { scrim, sheet, onClose } = sheetState;
  sheetState = null;
  if (onClose) onClose();
  if (immediate) { scrim.remove(); sheet.remove(); return; }
  scrim.classList.remove('f-sheet__scrim--open');
  sheet.classList.remove('f-sheet--open');
  setTimeout(() => { scrim.remove(); sheet.remove(); }, 320);
}

export const sheetIsOpen = () => sheetState !== null;

/** Confirmation dans une sheet. Résout à true si l'action est confirmée. */
export function confirmSheet({ title, body, confirmLabel = 'Confirmer', danger = false }) {
  return new Promise((resolve) => {
    let settled = false;
    const done = (v) => { if (settled) return; settled = true; resolve(v); };
    openSheet({
      title,
      half: true,
      body: `<p class="f-body">${esc(body)}</p>
        <div class="app-stack app-mt4">
          ${button(confirmLabel, { variant: danger ? 'danger' : 'primary', size: 'lg', act: 'confirm-yes' })}
          ${button('Annuler', { variant: 'ghost', size: 'lg', act: 'sheet-close' })}
        </div>`,
      onMount: (sheet) => {
        sheet.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-act]');
          if (!btn) return;
          if (btn.dataset.act === 'confirm-yes') { done(true); closeSheet(); }
          if (btn.dataset.act === 'sheet-close') { done(false); closeSheet(); }
        });
      },
      onClose: () => done(false),
    });
  });
}

/* ---------------------------------------------------------------- steppers */

/** Branche les steppers présents dans `root`. onChange(name, value) à chaque cran. */
export function bindSteppers(root, onChange) {
  root.querySelectorAll('[data-stepper]').forEach((box) => {
    const step = Number(box.dataset.step) || 1;
    const min = Number(box.dataset.min) || 0;
    const decimals = Number(box.dataset.decimals) || 0;
    const out = box.querySelector('[data-stepper-out]');
    const name = box.dataset.stepper;

    const apply = (next) => {
      const clamped = Math.max(min, Math.round(next * 1000) / 1000);
      box.dataset.value = String(clamped);
      out.textContent = formatStepValue(clamped, decimals);
      box.classList.add('f-stepper--bump');
      setTimeout(() => box.classList.remove('f-stepper--bump'), 200);
      haptic('tick');
      if (onChange) onChange(name, clamped);
    };

    box.querySelectorAll('[data-act="step-up"], [data-act="step-down"]').forEach((btn) => {
      const dir = btn.dataset.act === 'step-up' ? 1 : -1;
      let holdTimer = null;
      let repeatTimer = null;
      const stop = () => { clearTimeout(holdTimer); clearInterval(repeatTimer); holdTimer = null; repeatTimer = null; };

      btn.addEventListener('click', (e) => { e.preventDefault(); apply(Number(box.dataset.value) + dir * step); });
      // appui long : démarrage 420 ms, cadence 90 ms
      btn.addEventListener('pointerdown', () => {
        holdTimer = setTimeout(() => {
          repeatTimer = setInterval(() => apply(Number(box.dataset.value) + dir * step), 90);
        }, 420);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, stop));
    });

    // un tap sur le chiffre ouvre la saisie clavier.
    // On ne réattache que l'écouteur du chiffre après coup : les boutons +/- gardent le leur.
    const holder = box.querySelector('.f-stepper__val');
    const attachEdit = () => {
      const num = holder.querySelector('[data-act="step-edit"]');
      if (!num) return;
      num.addEventListener('click', () => {
        const input = document.createElement('input');
        input.className = 'f-stepper__input';
        input.type = 'text';
        input.inputMode = 'decimal';
        input.value = formatStepValue(Number(box.dataset.value), decimals);
        const previous = holder.innerHTML;
        holder.innerHTML = '';
        holder.appendChild(input);
        input.focus();
        input.select();
        let committed = false;
        const commit = () => {
          if (committed) return;
          committed = true;
          const parsed = parseFloat(String(input.value).replace(',', '.'));
          holder.innerHTML = previous;
          if (!Number.isNaN(parsed)) {
            const clamped = Math.max(min, Math.round(parsed * 1000) / 1000);
            box.dataset.value = String(clamped);
            holder.querySelector('[data-stepper-out]').textContent = formatStepValue(clamped, decimals);
            if (onChange) onChange(name, clamped);
          }
          attachEdit();
        };
        input.addEventListener('blur', commit);
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') input.blur(); });
      }, { once: true });
    };
    attachEdit();
  });
}

/* ---------------------------------------------------------------- glisser-déposer */

/** Poignée de saisie, à placer dans chaque ligne réordonnable. */
export function dragHandle() {
  return `<span class="app-handle" data-handle aria-label="Déplacer" role="button" tabindex="0">
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M5 9h14M5 15h14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
    </svg></span>`;
}

/**
 * Rend une liste réordonnable au doigt. Les lignes sont réarrangées en direct
 * pendant le glissé ; `onDrop(from, to)` n'est appelé qu'au relâchement, et c'est
 * lui qui persiste. Le rendu suivant repart de l'état, pas du DOM manipulé ici.
 */
export function makeSortable(container, { itemSelector, onDrop }) {
  if (!container) return;
  let dragged = null;
  let originIndex = 0;
  let anchorY = 0;

  const items = () => [...container.querySelectorAll(itemSelector)];

  const onDown = (e) => {
    const handle = e.target.closest('[data-handle]');
    if (!handle || !container.contains(handle)) return;
    const item = handle.closest(itemSelector);
    if (!item) return;
    e.preventDefault();
    dragged = item;
    originIndex = items().indexOf(item);
    anchorY = e.clientY;
    item.classList.add('app-drag');
    handle.setPointerCapture(e.pointerId);
    haptic('tick');
  };

  const onMove = (e) => {
    if (!dragged) return;
    e.preventDefault();
    dragged.style.transform = `translateY(${e.clientY - anchorY}px)`;

    for (const other of items()) {
      if (other === dragged) continue;
      const r = other.getBoundingClientRect();
      const middle = r.top + r.height / 2;
      const draggedIsAfter = Boolean(
        other.compareDocumentPosition(dragged) & Node.DOCUMENT_POSITION_FOLLOWING,
      );
      if (e.clientY < middle && draggedIsAfter) {
        container.insertBefore(dragged, other);
      } else if (e.clientY > middle && !draggedIsAfter) {
        container.insertBefore(dragged, other.nextSibling);
      } else {
        continue;
      }
      anchorY = e.clientY;
      dragged.style.transform = '';
      haptic('tick');
      break;
    }
  };

  const onUp = () => {
    if (!dragged) return;
    const node = dragged;
    dragged = null;
    node.style.transform = '';
    node.classList.remove('app-drag');
    const to = items().indexOf(node);
    if (to >= 0 && to !== originIndex && onDrop) onDrop(originIndex, to);
  };

  container.addEventListener('pointerdown', onDown);
  container.addEventListener('pointermove', onMove);
  container.addEventListener('pointerup', onUp);
  container.addEventListener('pointercancel', onUp);
}

export const stepperValue = (root, name) => {
  const box = root.querySelector(`[data-stepper="${name}"]`);
  return box ? Number(box.dataset.value) : null;
};
