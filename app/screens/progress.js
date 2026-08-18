/* Progression : régularité hebdomadaire, puis charge max et 1RM estimé par exercice. */

import { state, exerciseById } from '../store.js';
import * as ui from '../ui.js';
import { fmtKg, fmtKg1, fmtDate, fmtAgo } from '../format.js';
import {
  practisedExercises, bestSet, exerciseTimeline, exerciseSets,
  effectiveLoad, oneRepMax, sessionsInWeek, weeklyHistory,
} from '../stats.js';
import { setPrimaryText, kindHint } from './session.js';

const PERIODS = [
  { value: '30', label: '30 jours', days: 30 },
  { value: '90', label: '3 mois', days: 90 },
  { value: 'all', label: 'Tout', days: null },
];
let period = '90';

/* ---------------------------------------------------------------- liste */

export function view() {
  const exercises = practisedExercises();
  const goal = state.settings.weeklyGoal || 2;
  const weeks = weeklyHistory(8);
  const maxCount = Math.max(goal, ...weeks.map((w) => w.count), 1);

  if (!exercises.length) {
    return {
      title: 'Progression',
      eyebrow: '',
      actions: '',
      html: ui.empty({
        iconName: 'trend',
        title: 'Rien à mesurer pour l\'instant.',
        body: 'Enregistre une première séance et la progression apparaîtra ici.',
      }),
    };
  }

  return {
    title: 'Progression',
    eyebrow: '',
    actions: '',
    html: `
      <div class="f-card">
        ${ui.eyebrow('Régularité — 8 dernières semaines')}
        <div class="app-row-between app-mt2">
          <p class="f-title">${sessionsInWeek()} sur ${goal} cette semaine</p>
        </div>
        <div class="app-bars app-mt3">
          ${weeks.map((w, i) => `<div class="app-bar" title="${new Date(w.start).toLocaleDateString('fr-FR')}">
            <div class="app-bar__fill${w.count >= goal ? ' app-bar__fill--goal' : ''}" style="height:${Math.round((w.count / maxCount) * 100)}%"></div>
            <span class="f-eyebrow app-bar__lbl">${i === weeks.length - 1 ? 'S' : w.count || ''}</span>
          </div>`).join('')}
        </div>
        <p class="f-body app-small app-mt2">Objectif : ${goal} séance${goal > 1 ? 's' : ''} par semaine. Dernière colonne = semaine en cours.</p>
      </div>

      <div class="f-card app-card--flush app-mt3">
        <button type="button" class="f-row" data-act="open-records">
          <span class="app-row-icon">${ui.icon('trophy', 20, 'var(--f-pr)')}</span>
          <span class="app-row-grow">
            <span class="f-label app-block">Records</span>
            <span class="f-body app-small">La meilleure série de chaque exercice</span>
          </span>
          <span class="f-row__val"></span>
          ${ui.icon('chevron', 20, 'var(--f-ink-400)')}
        </button>
      </div>

      <p class="f-eyebrow app-mt4 app-px1">Exercices travaillés</p>
      <div class="f-card app-card--flush app-mt2">
        ${exercises.map(exerciseRow).join('')}
      </div>
    `,
  };
}

function exerciseRow({ exercise, lastAt }) {
  const best = bestSet(exercise.id, state.settings.bodyweight || 75);
  return `<button type="button" class="f-row" data-act="open-ex" data-id="${exercise.id}">
    <span class="app-row-icon">${ui.icon('dumbbell', 20, 'var(--f-ink-400)')}</span>
    <span class="app-row-grow">
      <span class="f-label app-block">${ui.esc(exercise.name)}</span>
      <span class="f-body app-small">${fmtAgo(lastAt).toLowerCase()}</span>
    </span>
    <span class="f-row__val">${best ? `${fmtKg(best.load)} kg` : '—'}</span>
    ${ui.icon('chevron', 20, 'var(--f-ink-400)')}
  </button>`;
}

export function mount(root, params, nav) {
  const onClick = (e) => {
    if (e.target.closest('[data-act="open-records"]')) { nav('records'); return; }
    const btn = e.target.closest('[data-act="open-ex"]');
    if (!btn) return;
    nav('exercise-detail', { id: btn.dataset.id });
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}

/* ---------------------------------------------------------------- détail exercice */

export function detailView(params) {
  const ex = exerciseById(params.id);
  if (!ex) return { title: 'Exercice', eyebrow: '', actions: '', html: ui.empty({ title: 'Exercice introuvable.' }) };

  const bodyweight = state.settings.bodyweight || 75;
  const conf = PERIODS.find((p) => p.value === period) || PERIODS[1];
  const since = conf.days ? Date.now() - conf.days * 86400000 : 0;

  const timeline = exerciseTimeline(ex.id, bodyweight).filter((p) => p.ts >= since);
  const best = bestSet(ex.id, bodyweight);
  const best1RM = Math.max(0, ...exerciseSets(ex.id).map((s) => oneRepMax(effectiveLoad(ex, s, bodyweight), s.r)));

  return {
    title: ex.name,
    eyebrow: `${ex.group} — ${labelForKind(ex.kind)}`,
    actions: '',
    back: 'progress',
    html: `
      <div class="f-card">
        <div class="app-row-2">
          ${ui.stat({ label: 'Charge max', value: best ? fmtKg(best.load) : '—', unit: best ? 'kg' : '', size: 'l' })}
          ${ui.stat({ label: '1RM estimé', value: best1RM ? fmtKg1(best1RM) : '—', unit: best1RM ? 'kg' : '', size: 'l' })}
        </div>
        ${best ? `<p class="f-body app-small app-mt2">Meilleure série : ${ui.esc(setPrimaryText(ex, best.set))} × ${best.set.r} reps, ${fmtDate(best.set.ts)}.</p>` : ''}
        ${kindHint(ex) ? `<p class="f-body app-small app-mt1">${ui.esc(kindHint(ex))}</p>` : ''}
      </div>

      <div class="app-mt3">${ui.segmented('period', PERIODS.map(({ value, label }) => ({ value, label })), period)}</div>

      <div class="f-card app-mt3">
        ${ui.eyebrow('Charge max par séance')}
        ${timeline.length >= 2
          ? `<div class="app-mt2">${ui.sparkline(timeline.map((p) => p.maxLoad), { height: 90 })}</div>
             <div class="app-row-between app-mt2">
               <span class="f-body app-small">${fmtDate(timeline[0].ts)}</span>
               <span class="f-body app-small">${fmtDate(timeline[timeline.length - 1].ts)}</span>
             </div>`
          : `<p class="f-body app-mt2">Il faut au moins deux séances sur la période pour tracer une courbe.</p>`}
      </div>

      <p class="f-eyebrow app-mt4 app-px1">Séances</p>
      ${timeline.length
        ? [...timeline].reverse().map((p) => sessionBlock(ex, p)).join('')
        : `<div class="f-card app-mt2"><p class="f-body">Aucune séance sur cette période.</p></div>`}
    `,
  };
}

function labelForKind(kind) {
  if (kind === 'assisted') return 'assisté';
  if (kind === 'bodyweight') return 'poids du corps';
  return 'charge libre';
}

function sessionBlock(ex, point) {
  return `<section class="f-card app-mt2">
    <div class="app-row-between">
      <span class="f-label">${fmtDate(point.ts)}</span>
      <span class="f-row__val">${fmtKg(point.maxLoad)} kg</span>
    </div>
    <div class="app-sets app-mt2">
      ${point.sets.map((s, i) => ui.setRow({
        index: i + 1,
        primary: setPrimaryText(ex, s),
        secondary: `${s.r} reps`,
        state: 'done',
      })).join('')}
    </div>
  </section>`;
}

export function detailMount(root, params, nav) {
  const onClick = (e) => {
    const btn = e.target.closest('[data-act="segment"]');
    if (!btn) return;
    period = btn.dataset.value;
    nav('exercise-detail', params);
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
