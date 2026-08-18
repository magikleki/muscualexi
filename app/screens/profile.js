/* Profil : réglages, accès au contenu (séances, programmes, exercices), sauvegarde. */

import {
  state, emit, doneSessions, sortedExercises, exerciseById, activeProgram,
  saveExercise, archiveExercise, setSetting, exportAll, importAll, GROUPS, KINDS,
} from '../store.js';
import * as db from '../db.js';
import * as ui from '../ui.js';
import { fmtInt } from '../format.js';
import { sessionsInWeek } from '../stats.js';
import { APP_VERSION } from '../version.js';

/* ---------------------------------------------------------------- profil */

export function view() {
  const total = doneSessions().length;
  const goal = state.settings.weeklyGoal || 2;
  const bw = state.settings.bodyweight || 75;
  const program = activeProgram();

  return {
    title: 'Profil',
    eyebrow: '',
    actions: '',
    html: `
      <div class="f-card">
        <div class="app-row-2">
          ${ui.stat({ label: 'Séances au total', value: fmtInt(total), size: 'l' })}
          ${ui.stat({ label: 'Cette semaine', value: `${sessionsInWeek()}`, unit: `sur ${goal}`, size: 'l' })}
        </div>
      </div>

      <p class="f-eyebrow app-mt4 app-px1">Réglages</p>
      <div class="app-stack--tight app-mt2">
        ${ui.stepper({ name: 'goal', label: 'Séances par semaine', value: goal, unit: 'séances', step: 1, min: 1, decimals: 0 })}
        ${ui.stepper({ name: 'bw', label: 'Poids de corps', value: bw, unit: 'kg', step: 0.5, min: 30, decimals: 1 })}
      </div>
      <p class="f-body app-small app-mt2 app-px1">Le poids de corps sert à calculer la charge réelle des tractions, dips et exercices au poids du corps. Le modifier recalcule les statistiques passées.</p>

      <p class="f-eyebrow app-mt4 app-px1">Contenu</p>
      <div class="f-card app-card--flush app-mt2">
        ${navRow('Programmes', program ? `${program.name} en cours` : 'Aucun programme actif', 'programs', 'trend')}
        ${navRow('Séances', `${state.workouts.length} séance${state.workouts.length > 1 ? 's' : ''} type`, 'workouts', 'dumbbell')}
        ${navRow('Exercices', `${sortedExercises().length} exercices`, 'exercises', 'edit')}
      </div>

      <p class="f-eyebrow app-mt4 app-px1">Sauvegarde</p>
      <div class="f-card app-mt2">
        <p class="f-body">Tes séances ne quittent jamais cet appareil. Exporte un fichier de temps en temps : c'est la seule protection contre une suppression de l'app ou une réinstallation d'iOS.</p>
        <div class="app-stack--tight app-mt3">
          ${ui.button('Exporter mes données', { variant: 'primary', size: 'lg', act: 'export' })}
          ${ui.button('Importer une sauvegarde', { variant: 'secondary', size: 'lg', act: 'import' })}
        </div>
        <input type="file" accept="application/json,.json" data-import-input hidden>
      </div>

      <div class="f-card app-mt3">
        ${ui.eyebrow('Stockage')}
        <p class="f-body app-mt2" data-storage>Vérification…</p>
        <div class="app-mt3">${ui.button('Demander le stockage durable', { variant: 'ghost', size: 'lg', act: 'persist' })}</div>
      </div>

      <p class="f-body app-small app-mt4 app-center">FONTE · version ${APP_VERSION}</p>
    `,
  };
}

function navRow(label, sub, target, iconName) {
  return `<button type="button" class="f-row" data-act="nav" data-target="${target}">
    <span class="app-row-icon">${ui.icon(iconName, 20, 'var(--f-ink-400)')}</span>
    <span class="app-row-grow">
      <span class="f-label app-block">${ui.esc(label)}</span>
      <span class="f-body app-small">${ui.esc(sub)}</span>
    </span>
    <span class="f-row__val"></span>
    ${ui.icon('chevron', 20, 'var(--f-ink-400)')}
  </button>`;
}

export function mount(root, params, nav) {
  let dirty = false;

  ui.bindSteppers(root, (name, value) => {
    dirty = true;
    if (name === 'goal') setSetting('weeklyGoal', value, true);
    if (name === 'bw') setSetting('bodyweight', value, true);
  });

  showStorage(root);

  const onClick = async (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;

    if (act === 'nav') {
      nav(btn.dataset.target);
    } else if (act === 'export') {
      await doExport();
    } else if (act === 'import') {
      root.querySelector('[data-import-input]').click();
    } else if (act === 'persist') {
      const ok = await db.requestPersistence();
      ui.toast(ok ? 'Stockage durable accordé.' : 'Refusé par le navigateur.', { kind: ok ? '' : 'danger' });
      showStorage(root);
    }
  };

  const input = root.querySelector('[data-import-input]');
  const onFile = async () => {
    const file = input.files && input.files[0];
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const ok = await ui.confirmSheet({
        title: 'Importer la sauvegarde',
        body: `${(payload.sessions || []).length} séances dans ce fichier. Toutes les données actuelles de l'app seront remplacées.`,
        confirmLabel: 'Remplacer', danger: true,
      });
      if (!ok) return;
      await importAll(payload);
      ui.toast('Sauvegarde importée.');
    } catch (err) {
      ui.toast(err.message || 'Fichier illisible.', { kind: 'danger' });
    } finally {
      input.value = '';
    }
  };

  root.addEventListener('click', onClick);
  input.addEventListener('change', onFile);

  return () => {
    root.removeEventListener('click', onClick);
    input.removeEventListener('change', onFile);
    if (dirty) emit();
  };
}

async function showStorage(root) {
  const target = root.querySelector('[data-storage]');
  if (!target) return;
  const persisted = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : false;
  const est = await db.estimate();
  const used = est && est.usage != null ? `${fmtInt(est.usage / 1024)} Ko utilisés` : 'taille inconnue';
  target.textContent = persisted
    ? `Stockage durable actif — ${used}. iOS ne purgera pas la base.`
    : `Stockage non durable — ${used}. Ajoute l'app à l'écran d'accueil et demande le stockage durable.`;
}

async function doExport() {
  const data = await exportAll();
  const json = JSON.stringify(data, null, 2);
  const stamp = new Date().toISOString().slice(0, 10);
  const filename = `fonte-${stamp}.json`;
  const file = new File([json], filename, { type: 'application/json' });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Sauvegarde FONTE' });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  ui.toast('Sauvegarde générée.');
}

/* ---------------------------------------------------------------- exercices */

export function exercisesView() {
  const list = sortedExercises();
  return {
    title: 'Exercices',
    eyebrow: `${list.length} exercices`,
    actions: `<button type="button" class="app-appbar-btn" data-act="new-exercise">Nouveau</button>`,
    html: GROUPS.map((g) => {
      const items = list.filter((e) => e.group === g);
      if (!items.length) return '';
      return `<p class="f-eyebrow app-mt4 app-px1">${ui.esc(g)}</p>
        <div class="f-card app-card--flush app-mt2">
          ${items.map((e) => `<button type="button" class="f-row" data-act="edit-ex" data-id="${e.id}">
            <span class="app-row-icon">${ui.icon('dumbbell', 20, 'var(--f-ink-400)')}</span>
            <span class="app-row-grow">
              <span class="f-label app-block">${ui.esc(e.name)}</span>
              <span class="f-body app-small">${ui.esc(KINDS[e.kind].label)} · pas de ${e.step} kg</span>
            </span>
            <span class="f-row__val"></span>
            ${ui.icon('edit', 20, 'var(--f-ink-400)')}
          </button>`).join('')}
        </div>`;
    }).join(''),
  };
}

export function exercisesMount(root, params, nav) {
  const handler = (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    if (btn.dataset.act === 'edit-ex') editExercise(exerciseById(btn.dataset.id));
    if (btn.dataset.act === 'new-exercise') editExercise(null);
  };
  root.addEventListener('click', handler);
  const appbar = document.getElementById('appbar');
  appbar.addEventListener('click', handler);
  return () => { root.removeEventListener('click', handler); appbar.removeEventListener('click', handler); };
}

function editExercise(ex) {
  const isNew = !ex;
  const value = ex || { name: '', group: 'Jambes', kind: 'weighted', step: 2.5 };

  ui.openSheet({
    title: isNew ? 'Nouvel exercice' : value.name,
    body: `
      <input type="text" class="app-field" data-ex-name value="${ui.esc(value.name)}" placeholder="Nom de l'exercice">

      <p class="f-eyebrow app-mt3">Groupe</p>
      <div class="f-chips app-mt2">
        ${GROUPS.map((g) => `<button type="button" class="f-chip" data-act="group" data-value="${g}" aria-pressed="${g === value.group}">${g}</button>`).join('')}
      </div>

      <p class="f-eyebrow app-mt3">Type</p>
      <div class="f-chips app-mt2">
        ${Object.entries(KINDS).map(([k, v]) => `<button type="button" class="f-chip" data-act="kind" data-value="${k}" aria-pressed="${k === value.kind}">${v.label}</button>`).join('')}
      </div>
      <p class="f-body app-small app-mt2" data-kind-hint>${ui.esc(KINDS[value.kind].hint)}</p>

      <div class="app-mt3">${ui.stepper({ name: 'step', label: 'Pas de charge', value: value.step, unit: 'kg', step: 0.25, min: 0.25, decimals: 2 })}</div>

      <div class="app-stack--tight app-mt4">
        ${ui.button('Enregistrer', { variant: 'primary', size: 'lg', act: 'save-ex' })}
        ${isNew ? '' : ui.button('Archiver', { variant: 'danger', size: 'lg', act: 'archive-ex' })}
      </div>`,
    onMount: (sheet) => {
      ui.bindSteppers(sheet, null);
      let group = value.group;
      let kind = value.kind;

      sheet.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const act = btn.dataset.act;

        if (act === 'group' || act === 'kind') {
          const scope = btn.parentElement;
          scope.querySelectorAll('.f-chip').forEach((c) => c.setAttribute('aria-pressed', String(c === btn)));
          if (act === 'group') group = btn.dataset.value;
          else {
            kind = btn.dataset.value;
            sheet.querySelector('[data-kind-hint]').textContent = KINDS[kind].hint;
          }
          ui.haptic('tick');
        } else if (act === 'save-ex') {
          const name = sheet.querySelector('[data-ex-name]').value.trim();
          if (!name) { ui.toast('Il faut un nom.', { kind: 'danger' }); return; }
          await saveExercise({ ...(ex || {}), name, group, kind, step: ui.stepperValue(sheet, 'step') });
          ui.closeSheet();
        } else if (act === 'archive-ex') {
          const ok = await ui.confirmSheet({
            title: 'Archiver l\'exercice',
            body: 'Il disparaît des listes mais reste visible dans l\'historique.',
            confirmLabel: 'Archiver', danger: true,
          });
          if (ok) { await archiveExercise(ex.id); ui.closeSheet(); }
        }
      });
    },
  });
}
