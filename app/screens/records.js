/* Records : la meilleure série jamais réalisée sur chaque exercice travaillé. */

import { state } from '../store.js';
import * as ui from '../ui.js';
import { fmtDate, fmtKg, fmtKg1 } from '../format.js';
import { practisedExercises, bestSet, oneRepMax, effectiveLoad } from '../stats.js';
import { recordLabel } from './session.js';

export function view() {
  const bodyweight = state.settings.bodyweight || 75;

  const rows = practisedExercises()
    .map(({ exercise }) => {
      const best = bestSet(exercise.id, bodyweight);
      return best ? { exercise, ...best } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.set.ts - a.set.ts);

  if (!rows.length) {
    return {
      title: 'Records',
      eyebrow: '',
      actions: '',
      html: ui.empty({
        iconName: 'trophy',
        title: 'Aucun record pour l\'instant.',
        body: 'Un record est établi dès que tu dépasses ta meilleure charge sur un exercice.',
      }),
    };
  }

  return {
    title: 'Records',
    eyebrow: `${rows.length} exercice${rows.length > 1 ? 's' : ''}`,
    actions: '',
    html: `
      <p class="f-body app-small app-px1">La meilleure série de chaque exercice, la plus récente en premier.</p>
      <div class="app-mt3 app-stack--tight">
        ${rows.map((r) => {
          const orm = oneRepMax(effectiveLoad(r.exercise, r.set, bodyweight), r.set.r);
          return `<button type="button" class="f-card f-card--interactive app-pick" data-act="open" data-id="${r.exercise.id}">
            <span class="app-row-between">
              <span>
                ${ui.eyebrow(`${r.exercise.group} — ${fmtDate(r.set.ts)}`)}
                <span class="f-label app-block app-mt1">${ui.esc(r.exercise.name)}</span>
                <span class="f-body app-small">${ui.esc(recordLabel(r.exercise, r.set))} × ${r.set.r} reps · 1RM estimé ${fmtKg1(orm)} kg</span>
              </span>
              ${ui.prBadge(`${fmtKg(r.load)} kg`)}
            </span>
          </button>`;
        }).join('')}
      </div>
    `,
  };
}

export function mount(root, params, nav) {
  const onClick = (e) => {
    const btn = e.target.closest('[data-act="open"]');
    if (!btn) return;
    nav('exercise-detail', { id: btn.dataset.id });
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
