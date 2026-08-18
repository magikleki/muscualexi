/* Historique : la liste des séances terminées, et le détail d'une séance. */

import { state, doneSessions, sessionById, exerciseById, deleteSession } from '../store.js';
import * as ui from '../ui.js';
import { fmtDate, fmtDuration, fmtMonth, fmtDateChip } from '../format.js';
import { sessionSetCount, sessionRecords } from '../stats.js';
import { setPrimaryText, kindHint, recordLabel } from './session.js';

/* ---------------------------------------------------------------- liste */

export function view() {
  const sessions = doneSessions();

  if (!sessions.length) {
    return {
      title: 'Historique',
      eyebrow: '',
      actions: '',
      html: ui.empty({
        iconName: 'history',
        title: 'Aucune séance enregistrée.',
        body: 'Commence par un full body depuis l\'accueil.',
      }),
    };
  }

  const groups = [];
  sessions.forEach((s) => {
    const key = fmtMonth(s.startedAt);
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(s);
    else groups.push({ key, items: [s] });
  });

  return {
    title: 'Historique',
    eyebrow: `${sessions.length} séance${sessions.length > 1 ? 's' : ''}`,
    actions: '',
    html: groups.map((g) => `
      <p class="f-eyebrow app-mt4 app-px1">${ui.esc(g.key)}</p>
      <div class="f-card app-card--flush app-mt2">${g.items.map(row).join('')}</div>
    `).join(''),
  };
}

function row(session) {
  const chip = fmtDateChip(session.startedAt);
  const dur = session.endedAt ? fmtDuration(session.endedAt - session.startedAt) : '—';
  return `<button type="button" class="f-row" data-act="open" data-id="${session.id}">
    <span class="app-datechip"><span class="f-display-m app-datechip__d">${chip.d}</span><span class="f-eyebrow">${chip.m}</span></span>
    <span class="app-row-grow">
      <span class="f-label app-block">${ui.esc(session.name)}</span>
      <span class="f-body app-small">${sessionSetCount(session)} séries · ${dur}</span>
    </span>
    <span class="f-row__val"></span>
    ${ui.icon('chevron', 20, 'var(--f-ink-400)')}
  </button>`;
}

export function mount(root, params, nav) {
  const onClick = (e) => {
    const btn = e.target.closest('[data-act="open"]');
    if (!btn) return;
    nav('history-detail', { id: btn.dataset.id });
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}

/* ---------------------------------------------------------------- détail */

export function detailView(params) {
  const session = sessionById(params.id);
  if (!session) {
    return { title: 'Séance', eyebrow: '', actions: '', html: ui.empty({ title: 'Séance introuvable.', body: 'Elle a été supprimée.' }) };
  }

  const bodyweight = state.settings.bodyweight || 75;
  const records = sessionRecords(session, bodyweight);
  const dur = session.endedAt ? fmtDuration(session.endedAt - session.startedAt) : '—';

  return {
    title: session.name,
    eyebrow: fmtDate(session.startedAt).toUpperCase(),
    actions: '',
    back: 'history',
    html: `
      <div class="f-card">
        <div class="app-row-3">
          ${ui.stat({ label: 'Séries', value: String(sessionSetCount(session)), size: 'm' })}
          ${ui.stat({ label: 'Exercices', value: String(session.blocks.length), size: 'm' })}
          ${ui.stat({ label: 'Durée', value: dur, size: 'm' })}
        </div>
      </div>

      ${records.length ? `
        <p class="f-eyebrow app-mt4 app-px1">Records de la séance</p>
        <div class="f-card app-mt2 app-stack--tight">
          ${records.map((r) => `<div class="app-row-between">
            <span class="f-label">${ui.esc(r.exercise.name)}</span>
            ${ui.prBadge(recordLabel(r.exercise, r.set))}
          </div>`).join('')}
        </div>` : ''}

      ${session.blocks.map(blockCard).join('')}

      <div class="app-mt4">${ui.button('Supprimer la séance', { variant: 'danger', size: 'lg', act: 'delete' })}</div>
    `,
  };
}

function blockCard(block) {
  const ex = exerciseById(block.exerciseId);
  const sets = block.sets.filter((s) => s.done);
  if (!sets.length) return '';
  return `<section class="f-card app-mt3">
    <h2 class="f-label">${ui.esc(ex ? ex.name : 'Exercice supprimé')}</h2>
    ${kindHint(ex) ? `<p class="f-body app-small">${ui.esc(kindHint(ex))}</p>` : ''}
    ${block.note ? `<p class="f-body app-note-line app-mt2">${ui.esc(block.note)}</p>` : ''}
    <div class="app-sets app-mt2">
      ${sets.map((s, i) => ui.setRow({
        index: i + 1,
        primary: setPrimaryText(ex, s),
        secondary: `${s.r} reps`,
        state: 'done',
      })).join('')}
    </div>
  </section>`;
}

export function detailMount(root, params, nav) {
  const onClick = async (e) => {
    if (!e.target.closest('[data-act="delete"]')) return;
    const ok = await ui.confirmSheet({
      title: 'Supprimer la séance',
      body: 'Cette séance et ses séries seront définitivement effacées.',
      confirmLabel: 'Supprimer', danger: true,
    });
    if (ok) { await deleteSession(params.id); nav('history'); }
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
