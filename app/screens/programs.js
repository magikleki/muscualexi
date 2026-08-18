/* Programmes : un plan sur plusieurs semaines, dont la progression est générée
   à partir des charges de départ de chaque séance type. */

import {
  state, sortedWorkouts, workoutById, exerciseById, programById,
  createProgram, saveProgram, deleteProgram, regenerateProgram, moveProgramEntry,
  programProgress, currentWeek, sessionsForProgramWeek,
} from '../store.js';
import * as ui from '../ui.js';
import { fmtKg, fmtDateLong } from '../format.js';
import { RATES, previewRange, DELOAD_EVERY } from '../progression.js';

/* ---------------------------------------------------------------- liste */

export function listView() {
  const programs = state.programs;
  return {
    title: 'Programmes',
    eyebrow: programs.length ? `${programs.length} programme${programs.length > 1 ? 's' : ''}` : '',
    actions: `<button type="button" class="app-appbar-btn" data-act="new">Nouveau</button>`,
    html: programs.length
      ? `<div class="f-card app-card--flush">${programs.map((p) => {
          const pr = programProgress(p);
          return `<button type="button" class="f-row" data-act="open" data-id="${p.id}">
            <span class="app-row-icon">${ui.icon('trend', 20, p.status === 'active' ? 'var(--f-molten-500)' : 'var(--f-ink-400)')}</span>
            <span class="app-row-grow">
              <span class="f-label app-block">${ui.esc(p.name)}</span>
              <span class="f-body app-small">${p.weeks} semaines · ${p.status === 'active' ? `semaine ${pr.week}` : 'archivé'}</span>
            </span>
            <span class="f-row__val">${pr.pctTotal} %</span>
            ${ui.icon('chevron', 20, 'var(--f-ink-400)')}
          </button>`;
        }).join('')}</div>`
      : ui.empty({
        iconName: 'trend',
        title: 'Aucun programme.',
        body: "Choisis une séance type et une durée : la progression des charges est générée pour chaque semaine.",
      }),
  };
}

export function listMount(root, params, nav) {
  const handler = (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    if (btn.dataset.act === 'open') nav('program-detail', { id: btn.dataset.id });
    if (btn.dataset.act === 'new') nav('program-new');
  };
  root.addEventListener('click', handler);
  const appbar = document.getElementById('appbar');
  appbar.addEventListener('click', handler);
  return () => { root.removeEventListener('click', handler); appbar.removeEventListener('click', handler); };
}

/* ---------------------------------------------------------------- création */

let draft = null;

function resetDraft() {
  const workouts = sortedWorkouts();
  draft = {
    name: 'Mon programme',
    workoutIds: workouts.slice(0, 2).map((w) => w.id),
    weeks: 8,
    rate: 'standard',
    deload: false,
  };
}

export function newView() {
  if (!draft) resetDraft();
  const workouts = sortedWorkouts();

  if (!workouts.length) {
    return {
      title: 'Nouveau programme',
      eyebrow: '',
      actions: '',
      html: ui.empty({ title: 'Aucune séance type.', body: 'Crée d\'abord une séance dans Profil → Séances.' }),
    };
  }

  return {
    title: 'Nouveau programme',
    eyebrow: 'Progression générée',
    actions: '',
    html: `
      <div class="f-card">
        ${ui.eyebrow('Nom du programme')}
        <input type="text" class="app-field app-mt2" data-name value="${ui.esc(draft.name)}" placeholder="Prise de force">
      </div>

      <p class="f-eyebrow app-mt4 app-px1">Séances de la semaine type</p>
      <div class="f-card app-card--flush app-mt2">
        ${workouts.map((w) => {
          const on = draft.workoutIds.includes(w.id);
          const rank = draft.workoutIds.indexOf(w.id) + 1;
          return `<button type="button" class="f-row" data-act="toggle-workout" data-id="${w.id}">
            <span class="app-row-icon">${on
              ? `<span class="app-rank">${rank}</span>`
              : ui.icon('plus', 20, 'var(--f-ink-400)')}</span>
            <span class="app-row-grow">
              <span class="f-label app-block">${ui.esc(w.name)}</span>
              <span class="f-body app-small">${w.items.length} exercices</span>
            </span>
            <span class="f-row__val"></span>
            ${on ? ui.icon('check', 20, 'var(--f-molten-500)') : ''}
          </button>`;
        }).join('')}
      </div>
      <p class="f-body app-small app-mt2 app-px1">L'ordre de sélection est l'ordre des séances dans la semaine.</p>

      <p class="f-eyebrow app-mt4 app-px1">Durée</p>
      <div class="app-mt2">${ui.stepper({ name: 'weeks', label: 'Semaines', value: draft.weeks, unit: 'semaines', step: 1, min: 2, decimals: 0 })}</div>

      <p class="f-eyebrow app-mt4 app-px1">Rythme de progression</p>
      <div class="app-mt2">${ui.segmented('rate', Object.entries(RATES).map(([k, v]) => ({ value: k, label: v.label })), draft.rate)}</div>
      <p class="f-body app-small app-mt2 app-px1">${ui.esc(RATES[draft.rate].hint)} Un cran vaut le pas de charge propre à chaque exercice.</p>

      <div class="f-card app-mt3">
        <div class="app-row-between">
          <span>
            <span class="f-label app-block">Semaine de décharge</span>
            <span class="f-body app-small">Une semaine allégée toutes les ${DELOAD_EVERY} semaines.</span>
          </span>
          <button type="button" class="f-chip" data-act="toggle-deload" aria-pressed="${draft.deload}">${draft.deload ? 'Activée' : 'Désactivée'}</button>
        </div>
      </div>

      ${previewCard()}

      <div class="app-mt4">${ui.button('Créer le programme', { variant: 'primary', size: 'lg', act: 'create' })}</div>
    `,
  };
}

function previewCard() {
  const workouts = draft.workoutIds.map(workoutById).filter(Boolean);
  const items = workouts.flatMap((w) => w.items).slice(0, 5);
  if (!items.length) return `<div class="f-card app-mt3" data-preview><p class="f-body">Sélectionne au moins une séance.</p></div>`;

  return `<div class="f-card app-mt3" data-preview>
    ${ui.eyebrow(`Aperçu — semaine 1 vers semaine ${draft.weeks}`)}
    <div class="app-stack--tight app-mt2">
      ${items.map((item) => {
        const ex = exerciseById(item.exerciseId);
        const r = previewRange(ex, item, draft.weeks, draft.rate, draft.deload);
        return `<div class="app-row-between">
          <span class="f-body app-small">${ui.esc(ex ? ex.name : '—')}</span>
          <span class="f-row__val">${ui.esc(r.from)} → ${ui.esc(r.to)}</span>
        </div>`;
      }).join('')}
    </div>
    ${draft.workoutIds.map(workoutById).filter(Boolean).flatMap((w) => w.items).length > 5
      ? `<p class="f-body app-small app-mt2">Et les autres exercices, sur le même principe.</p>` : ''}
  </div>`;
}

export function newMount(root, params, nav) {
  if (!draft) resetDraft();

  const nameField = root.querySelector('[data-name]');
  const onName = () => { draft.name = nameField.value.trim() || 'Mon programme'; };
  if (nameField) nameField.addEventListener('input', onName);

  ui.bindSteppers(root, (name, value) => {
    if (name !== 'weeks') return;
    draft.weeks = value;
    refreshPreview(root);
  });

  const onClick = async (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;

    if (act === 'toggle-workout') {
      const id = btn.dataset.id;
      draft.workoutIds = draft.workoutIds.includes(id)
        ? draft.workoutIds.filter((x) => x !== id)
        : [...draft.workoutIds, id];
      ui.haptic('tick');
      rerender(nav);
    } else if (act === 'segment') {
      draft.rate = btn.dataset.value;
      ui.haptic('tick');
      rerender(nav);
    } else if (act === 'toggle-deload') {
      draft.deload = !draft.deload;
      ui.haptic('tick');
      rerender(nav);
    } else if (act === 'create') {
      if (!draft.workoutIds.length) { ui.toast('Sélectionne au moins une séance.', { kind: 'danger' }); return; }
      const program = await createProgram({ ...draft });
      draft = null;
      ui.haptic('success');
      nav('program-detail', { id: program.id });
    }
  };

  root.addEventListener('click', onClick);
  return () => {
    root.removeEventListener('click', onClick);
    if (nameField) nameField.removeEventListener('input', onName);
  };
}

function refreshPreview(root) {
  const holder = root.querySelector('[data-preview]');
  if (holder) holder.outerHTML = previewCard();
}

/** Redessine l'écran de création sans empiler d'entrée de navigation. */
function rerender(nav) {
  nav.replace('program-new');
}

/* ---------------------------------------------------------------- détail */

export function detailView(params) {
  const program = programById(params.id);
  if (!program) return { title: 'Programme', eyebrow: '', actions: '', html: ui.empty({ title: 'Programme introuvable.' }) };

  const pr = programProgress(program);
  const week = pr.week;
  const planWeek = program.plan.find((w) => w.week === week);

  return {
    title: program.name,
    eyebrow: program.status === 'active' ? `Semaine ${week} sur ${program.weeks}` : 'Archivé',
    actions: '',
    html: `
      <div class="f-card">
        <div class="app-row-3">
          ${ui.stat({ label: 'Séances', value: `${pr.done}/${pr.planned}`, size: 'm' })}
          ${ui.stat({ label: 'Semaine', value: `${pr.pctWeek} %`, size: 'm' })}
          ${ui.stat({ label: 'Programme', value: `${pr.pctTotal} %`, size: 'm' })}
        </div>
        <p class="f-body app-small app-mt3">${pr.weeksOk} semaine${pr.weeksOk > 1 ? 's' : ''} tenue${pr.weeksOk > 1 ? 's' : ''} sur ${program.weeks} · démarré le ${fmtDateLong(program.startedAt)}</p>
      </div>

      <p class="f-eyebrow app-mt4 app-px1">Objectifs par semaine</p>
      <div class="f-card app-card--flush app-mt2">
        <table class="app-table">
          <thead>
            <tr><th>Sem.</th><th>Fait</th><th>Prévu</th><th>%</th><th></th></tr>
          </thead>
          <tbody>
            ${pr.weeks.map((w) => {
              const pct = w.planned ? Math.round((Math.min(w.done, w.planned) / w.planned) * 100) : 0;
              return `<tr class="${w.current ? 'app-table__row--current' : ''}${w.future ? ' app-table__row--future' : ''}">
                <td>${w.week}${w.deload ? ' <span class="f-eyebrow">déch.</span>' : ''}</td>
                <td class="f-tabular">${w.done}</td>
                <td class="f-tabular">${w.planned}</td>
                <td class="f-tabular">${w.future ? '—' : `${pct} %`}</td>
                <td>${w.future ? '' : (w.ok
                  ? ui.icon('check', 18, 'var(--f-ok)')
                  : ui.icon('close', 18, 'var(--f-ink-400)'))}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>

      ${planWeek ? `
        <p class="f-eyebrow app-mt4 app-px1">Semaine ${week} — glisse pour réordonner</p>
        <div class="app-mt2" data-sortable>
          ${planWeek.entries.map((entry, i) => entryCard(program, entry, i, week)).join('')}
        </div>` : ''}

      <div class="app-mt4 app-stack--tight">
        ${ui.button('Régénérer la progression', { variant: 'secondary', size: 'lg', act: 'regen' })}
        ${program.status === 'active'
          ? ui.button('Archiver le programme', { variant: 'ghost', size: 'lg', act: 'archive' })
          : ui.button('Réactiver le programme', { variant: 'ghost', size: 'lg', act: 'activate' })}
        ${ui.button('Supprimer le programme', { variant: 'danger', size: 'lg', act: 'del' })}
      </div>
    `,
  };
}

function entryCard(program, entry, index, week) {
  const doneIds = sessionsForProgramWeek(program.id, week).map((s) => s.workoutId);
  const done = doneIds.includes(entry.workoutId);
  return `<div class="app-sortrow app-mt2" data-i="${index}">
    ${ui.dragHandle()}
    <section class="f-card app-sortrow__body${done ? '' : ' f-card--accent'}">
      <div class="app-row-between">
        <span>
          ${ui.eyebrow(done ? 'Faite' : `Séance ${index + 1}`)}
          <span class="f-label app-block app-mt1">${ui.esc(entry.name)}</span>
        </span>
        ${done ? ui.icon('check', 20, 'var(--f-ok)') : ''}
      </div>
      <div class="app-stack--tight app-mt2">
        ${entry.items.map((item) => {
          const ex = exerciseById(item.exerciseId);
          return `<div class="app-row-between">
            <span class="f-body app-small">${ui.esc(ex ? ex.name : '—')}</span>
            <span class="f-row__val">${item.sets} × ${item.reps} · ${fmtKg(item.w)} kg</span>
          </div>`;
        }).join('')}
      </div>
    </section>
  </div>`;
}

export function detailMount(root, params, nav) {
  const program = programById(params.id);
  if (!program) return () => {};
  const week = currentWeek(program);

  ui.makeSortable(root.querySelector('[data-sortable]'), {
    itemSelector: '.app-sortrow',
    onDrop: (from, to) => moveProgramEntry(program.id, week - 1, from, to),
  });

  const onClick = async (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;

    if (act === 'regen') {
      const ok = await ui.confirmSheet({
        title: 'Régénérer la progression',
        body: 'Les charges de toutes les semaines seront recalculées depuis les séances types. Tes retouches manuelles seront perdues.',
        confirmLabel: 'Régénérer',
      });
      if (ok) { await regenerateProgram(program.id); ui.toast('Progression régénérée.'); }
    } else if (act === 'archive') {
      await saveProgram({ ...program, status: 'archived' });
    } else if (act === 'activate') {
      await Promise.all(state.programs.filter((p) => p.status === 'active' && p.id !== program.id)
        .map((p) => saveProgram({ ...p, status: 'archived' })));
      await saveProgram({ ...program, status: 'active' });
    } else if (act === 'del') {
      const ok = await ui.confirmSheet({
        title: 'Supprimer le programme',
        body: 'Les séances déjà enregistrées sont conservées.',
        confirmLabel: 'Supprimer', danger: true,
      });
      if (ok) { await deleteProgram(program.id); nav('programs'); }
    }
  };

  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
