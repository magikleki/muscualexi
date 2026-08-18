/* Séances types : les modèles réutilisables qu'on assemble ensuite en programmes. */

import {
  sortedWorkouts, workoutById, exerciseById, sortedExercises,
  saveWorkout, deleteWorkout, moveWorkoutItem, GROUPS,
} from '../store.js';
import * as ui from '../ui.js';
import { fmtKg } from '../format.js';
import { loadLabel } from './session.js';

/* ---------------------------------------------------------------- liste */

export function listView() {
  const workouts = sortedWorkouts();
  return {
    title: 'Séances',
    eyebrow: `${workouts.length} séance${workouts.length > 1 ? 's' : ''} type`,
    actions: `<button type="button" class="app-appbar-btn" data-act="new-workout">Nouvelle</button>`,
    html: workouts.length
      ? `<div class="f-card app-card--flush">${workouts.map((w) => `
          <button type="button" class="f-row" data-act="open" data-id="${w.id}">
            <span class="app-row-icon">${ui.icon('dumbbell', 20, 'var(--f-ink-400)')}</span>
            <span class="app-row-grow">
              <span class="f-label app-block">${ui.esc(w.name)}</span>
              <span class="f-body app-small">${w.items.length} exercices · ${w.items.reduce((n, i) => n + i.sets, 0)} séries</span>
            </span>
            <span class="f-row__val"></span>
            ${ui.icon('chevron', 20, 'var(--f-ink-400)')}
          </button>`).join('')}</div>`
      : ui.empty({ title: 'Aucune séance type.', body: 'Crée un full body pour préremplir tes entraînements.' }),
  };
}

export function listMount(root, params, nav) {
  const handler = async (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    if (btn.dataset.act === 'open') nav('workout-edit', { id: btn.dataset.id });
    if (btn.dataset.act === 'new-workout') {
      const w = await saveWorkout({ name: 'Nouvelle séance', items: [] });
      nav('workout-edit', { id: w.id });
    }
  };
  root.addEventListener('click', handler);
  const appbar = document.getElementById('appbar');
  appbar.addEventListener('click', handler);
  return () => { root.removeEventListener('click', handler); appbar.removeEventListener('click', handler); };
}

/* ---------------------------------------------------------------- édition */

export function editView(params) {
  const workout = workoutById(params.id);
  if (!workout) return { title: 'Séance', eyebrow: '', actions: '', html: ui.empty({ title: 'Séance introuvable.' }) };

  return {
    title: workout.name,
    eyebrow: `${workout.items.length} exercices`,
    actions: '',
    html: `
      <div class="f-card">
        ${ui.eyebrow('Nom de la séance')}
        <input type="text" class="app-field app-mt2" data-name value="${ui.esc(workout.name)}" placeholder="Full body A">
      </div>

      <p class="f-eyebrow app-mt4 app-px1">Exercices — glisse pour réordonner</p>
      ${workout.items.length ? `<div class="f-card app-card--flush app-mt2" data-sortable>
        ${workout.items.map((item, i) => {
          const ex = exerciseById(item.exerciseId);
          return `<div class="app-sortrow" data-i="${i}">
            ${ui.dragHandle()}
            <button type="button" class="f-row app-sortrow__body" data-act="edit-item" data-i="${i}">
              <span class="app-row-grow">
                <span class="f-label app-block">${ui.esc(ex ? ex.name : 'Exercice supprimé')}</span>
                <span class="f-body app-small">${item.sets} × ${item.reps} · ${fmtKg(item.w)} kg</span>
              </span>
              <span class="f-row__val"></span>
              ${ui.icon('edit', 20, 'var(--f-ink-400)')}
            </button>
          </div>`;
        }).join('')}
      </div>` : `<div class="f-card app-mt2"><p class="f-body">Aucun exercice dans cette séance.</p></div>`}

      <div class="app-mt3 app-stack--tight">
        ${ui.button('Ajouter un exercice', { variant: 'primary', size: 'lg', act: 'add-item', iconName: 'plus' })}
        ${ui.button('Supprimer la séance', { variant: 'danger', size: 'lg', act: 'del-workout' })}
      </div>
    `,
  };
}

export function editMount(root, params, nav) {
  const workout = workoutById(params.id);
  if (!workout) return () => {};

  const nameField = root.querySelector('[data-name]');
  const onName = () => {
    const value = nameField.value.trim();
    if (value && value !== workout.name) saveWorkout({ ...workout, name: value });
  };
  if (nameField) nameField.addEventListener('change', onName);

  ui.makeSortable(root.querySelector('[data-sortable]'), {
    itemSelector: '.app-sortrow',
    onDrop: (from, to) => moveWorkoutItem(workout.id, from, to),
  });

  const onClick = async (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;

    if (act === 'add-item') {
      pickExercise((exId) => {
        const ex = exerciseById(exId);
        const items = [...workout.items, { exerciseId: exId, sets: 4, reps: 10, w: ex && ex.kind === 'bodyweight' ? 0 : 20 }];
        saveWorkout({ ...workout, items });
        ui.closeSheet();
      });
    } else if (act === 'edit-item') {
      editItem(workout, Number(btn.dataset.i));
    } else if (act === 'del-workout') {
      const ok = await ui.confirmSheet({
        title: 'Supprimer la séance',
        body: 'Les entraînements déjà enregistrés avec cette séance sont conservés.',
        confirmLabel: 'Supprimer', danger: true,
      });
      if (ok) { await deleteWorkout(workout.id); nav('workouts'); }
    }
  };

  root.addEventListener('click', onClick);
  return () => {
    root.removeEventListener('click', onClick);
    if (nameField) nameField.removeEventListener('change', onName);
  };
}

function editItem(workout, index) {
  const item = workout.items[index];
  if (!item) return;
  const ex = exerciseById(item.exerciseId);

  ui.openSheet({
    title: ex ? ex.name : 'Exercice',
    body: `
      <div class="app-stack--tight">
        ${ui.stepper({ name: 'sets', label: 'Séries', value: item.sets, unit: 'séries', step: 1, min: 1, decimals: 0 })}
        ${ui.stepper({ name: 'reps', label: 'Répétitions', value: item.reps, unit: 'reps', step: 1, min: 1, decimals: 0 })}
        ${ui.stepper({ name: 'w', label: loadLabel(ex), value: item.w, unit: 'kg', step: ex ? ex.step : 2.5, min: 0, decimals: 2 })}
      </div>
      <div class="app-stack--tight app-mt4">
        ${ui.button('Enregistrer', { variant: 'primary', size: 'lg', act: 'save-item' })}
        ${ui.button('Retirer de la séance', { variant: 'danger', size: 'lg', act: 'del-item' })}
      </div>`,
    onMount: (sheet) => {
      ui.bindSteppers(sheet, null);
      sheet.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const items = [...workout.items];
        if (btn.dataset.act === 'save-item') {
          items[index] = {
            ...item,
            sets: ui.stepperValue(sheet, 'sets'),
            reps: ui.stepperValue(sheet, 'reps'),
            w: ui.stepperValue(sheet, 'w'),
          };
          await saveWorkout({ ...workout, items });
          ui.closeSheet();
        } else if (btn.dataset.act === 'del-item') {
          items.splice(index, 1);
          await saveWorkout({ ...workout, items });
          ui.closeSheet();
        }
      });
    },
  });
}

/** Sélecteur d'exercice réutilisé par l'éditeur de séance et par les programmes. */
export function pickExercise(onPick) {
  const list = sortedExercises();
  const render = (q) => {
    const query = q.trim().toLowerCase();
    const matching = list.filter((e) => !query || e.name.toLowerCase().includes(query));
    if (!matching.length) return `<p class="f-body app-mt3">Aucun exercice ne correspond.</p>`;
    return GROUPS.map((g) => {
      const items = matching.filter((e) => e.group === g);
      if (!items.length) return '';
      return `<p class="f-eyebrow app-mt3">${ui.esc(g)}</p>
        ${items.map((e) => `<button type="button" class="f-row" data-act="pick" data-id="${e.id}">
          <span class="app-row-grow"><span class="f-label">${ui.esc(e.name)}</span></span>
          <span class="f-row__val"></span>${ui.icon('plus', 20, 'var(--f-ink-400)')}
        </button>`).join('')}`;
    }).join('');
  };

  ui.openSheet({
    title: 'Ajouter un exercice',
    body: `<input type="search" class="app-field" data-search placeholder="Chercher un exercice">
      <div data-results>${render('')}</div>`,
    onMount: (sheet) => {
      const search = sheet.querySelector('[data-search]');
      const results = sheet.querySelector('[data-results]');
      search.addEventListener('input', () => { results.innerHTML = render(search.value); });
      sheet.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-act="pick"]');
        if (btn) onPick(btn.dataset.id);
      });
    },
  });
}
