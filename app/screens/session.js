/* Séance en cours. Densité serrée : toutes les séries d'un exercice visibles d'un coup.
   Un seul bouton primaire à l'écran — celui de l'exercice en cours. */

import {
  state, emit, sessionById, exerciseById, sortedExercises, lastPerformance,
  addBlock, removeBlock, moveBlock, addSet, updateSet, removeSet, setBlockNote,
  finishSession, deleteSession, GROUPS,
} from '../store.js';
import * as ui from '../ui.js';
import { fmtKg, fmtDate, fmtElapsed, fmtAgo } from '../format.js';
import { effectiveLoad, bestLoadBefore, sessionRecords, sessionSetCount } from '../stats.js';

let focusBySession = {};

const focusIndex = (session) => {
  const stored = focusBySession[session.id];
  if (stored != null && stored < session.blocks.length) return stored;
  const i = session.blocks.findIndex((b) => b.sets.some((s) => !s.done));
  return i >= 0 ? i : Math.max(0, session.blocks.length - 1);
};

/* ---------------------------------------------------------------- libellés */

export function loadLabel(ex) {
  if (!ex) return 'CHARGE';
  if (ex.kind === 'assisted') return 'ASSISTANCE';
  if (ex.kind === 'bodyweight') return 'LEST';
  return 'CHARGE';
}

export function setPrimaryText(ex, set) {
  if (!ex) return `${fmtKg(set.w)} kg`;
  if (ex.kind === 'bodyweight') return set.w > 0 ? `${fmtKg(set.w)} kg` : 'PdC';
  return `${fmtKg(set.w)} kg`;
}

/** Libellé d'un record : dit toujours de quoi les kilos parlent. */
export function recordLabel(ex, set) {
  if (!ex) return `${fmtKg(set.w)} kg`;
  if (ex.kind === 'assisted') return `${fmtKg(set.w)} kg d'assistance`;
  if (ex.kind === 'bodyweight') return set.w > 0 ? `poids du corps +${fmtKg(set.w)} kg` : 'poids du corps';
  return `${fmtKg(set.w)} kg`;
}

export function kindHint(ex) {
  if (!ex) return '';
  if (ex.kind === 'assisted') return 'Assistance — moins il y en a, plus tu es fort.';
  if (ex.kind === 'bodyweight') return 'Poids du corps, lest éventuel.';
  return '';
}

/**
 * Suggestion de charge : si la dernière fois toutes les séries ont tenu la même
 * charge sans perdre de répétitions, on propose le cran du dessus.
 * Renvoie null dès qu'il y a le moindre doute.
 */
export function suggestLoad(ex, sessionId) {
  if (!ex) return null;
  const last = lastPerformance(ex.id, sessionId);
  if (!last || last.sets.length < 2) return null;

  const first = last.sets[0];
  if (ex.kind === 'bodyweight' && first.w === 0) return null;
  const clean = last.sets.every((s) => s.w === first.w && s.r >= first.r);
  if (!clean) return null;

  const step = ex.step > 0 ? ex.step : 2.5;
  const to = ex.kind === 'assisted' ? Math.max(0, first.w - step) : first.w + step;
  if (to === first.w) return null;
  return { from: first.w, to, sets: last.sets, ts: last.ts };
}

/* ---------------------------------------------------------------- vue */

export function view(params) {
  const session = sessionById(params.id);
  if (!session) {
    return {
      title: 'Séance', eyebrow: '', actions: '',
      html: ui.empty({ title: 'Séance introuvable.', body: 'Elle a peut-être été supprimée.' }),
    };
  }

  const focus = focusIndex(session);

  return {
    title: session.name,
    eyebrow: `${fmtDate(session.startedAt).toUpperCase()} — <span data-elapsed="${session.startedAt}">${fmtElapsed(Date.now() - session.startedAt)}</span>`,
    eyebrowHtml: true,
    actions: `<button type="button" class="app-appbar-btn" data-act="finish">Terminer</button>`,
    html: `
      ${session.blocks.length
        ? `<div data-sortable>${session.blocks.map((b, i) => `
            <div class="app-sortrow app-mt2" data-i="${i}">
              ${ui.dragHandle()}
              <div class="app-sortrow__body">${i === focus ? activeBlock(b, i, session) : restingBlock(b, i)}</div>
            </div>`).join('')}</div>`
        : emptyBlocks()}
      <div class="app-mt3 app-stack--tight">
        ${ui.button('Ajouter un exercice', { variant: 'secondary', size: 'lg', act: 'add-exercise', iconName: 'plus' })}
        ${ui.button('Abandonner la séance', { variant: 'ghost', size: 'lg', act: 'cancel' })}
      </div>
    `,
  };
}

function emptyBlocks() {
  return ui.empty({ title: 'Séance vide.', body: 'Ajoute un premier exercice pour commencer.' });
}

function activeBlock(block, index, session) {
  const ex = exerciseById(block.exerciseId);
  const name = ex ? ex.name : 'Exercice supprimé';
  const nextIdx = block.sets.findIndex((s) => !s.done);
  const total = block.sets.length;
  const current = nextIdx >= 0 ? nextIdx + 1 : total;
  const allDone = nextIdx < 0;
  const ref = block.sets[nextIdx >= 0 ? nextIdx : total - 1] || { w: 20, r: 10 };
  const step = ex ? ex.step : 2.5;

  const last = lastPerformance(block.exerciseId, session.id);
  const sugg = suggestLoad(ex, session.id);
  // Le programme fait foi quand la séance en vient. Hors programme, la charge de la
  // séance type n'est qu'un point de départ : la suggestion la remplace.
  const planned = Boolean(session.programId);
  const startW = !planned && sugg && !block.sets.some((s) => s.done) ? sugg.to : ref.w;

  return `<section class="f-card f-card--accent" data-block="${index}">
    ${ui.eyebrow(allDone ? `${total} séries — terminé` : `Série ${current} sur ${total}`)}
    <h2 class="f-title app-mt1">${ui.esc(name)}</h2>
    ${kindHint(ex) ? `<p class="f-body app-small">${ui.esc(kindHint(ex))}</p>` : ''}
    ${last ? `<p class="f-body app-small app-mt2">Dernière fois — ${fmtAgo(last.ts).toLowerCase()} : ${
      last.sets.map((s) => `${setPrimaryText(ex, s)} × ${s.r}`).join(' · ')
    }</p>` : ''}
    ${sugg ? `<p class="f-body app-small app-hint">${planned
      ? `Le programme prévoit ${fmtKg(ref.w)} kg. Toutes tes séries sont passées la dernière fois.`
      : `Toutes tes séries sont passées : ${fmtKg(sugg.from)} → ${fmtKg(sugg.to)} kg proposé.`}</p>` : ''}
    ${block.note ? `<p class="f-body app-note-line app-mt2">${ui.esc(block.note)}</p>` : ''}

    <div class="app-sets app-mt3">
      ${block.sets.map((s, i) => ui.setRow({
        index: i + 1,
        primary: setPrimaryText(ex, s),
        secondary: `${s.r} reps`,
        state: s.done ? 'done' : (i === nextIdx ? 'active' : 'todo'),
        act: 'edit-set',
        data: { block: index, set: i },
      })).join('')}
    </div>

    <div class="app-stack--tight app-mt3">
      ${ui.stepper({ name: 'w', label: loadLabel(ex), value: startW, unit: 'kg', step, min: 0, decimals: 2 })}
      ${ui.stepper({ name: 'r', label: 'Répétitions', value: ref.r, unit: 'reps', step: 1, min: 1, decimals: 0 })}
    </div>

    <div class="app-mt3">
      ${allDone
        ? ui.button('Ajouter une série', { variant: 'primary', size: 'lg', act: 'add-set', data: { block: index } })
        : ui.button('Valider la série', { variant: 'primary', size: 'lg', act: 'validate', data: { block: index } })}
    </div>
    <div class="app-row-2 app-mt2">
      ${ui.button(block.note ? 'Modifier la note' : 'Note', { variant: 'ghost', act: 'note', data: { block: index } })}
      ${ui.button('Retirer', { variant: 'ghost', act: 'remove-block', data: { block: index } })}
    </div>
  </section>`;
}

function restingBlock(block, index) {
  const ex = exerciseById(block.exerciseId);
  const done = block.sets.filter((s) => s.done).length;
  const total = block.sets.length;
  return `<button type="button" class="f-card f-card--interactive app-resting" data-act="focus" data-block="${index}">
    <span class="app-row-between">
      <span>
        <span class="f-label app-block">${ui.esc(ex ? ex.name : 'Exercice supprimé')}</span>
        <span class="f-body app-small">${done} sur ${total} séries</span>
      </span>
      ${done === total && total > 0
        ? ui.icon('check', 20, 'var(--f-molten-500)')
        : ui.icon('chevron', 20, 'var(--f-ink-400)')}
    </span>
  </button>`;
}

/* ---------------------------------------------------------------- écran allumé */

let wakeLock = null;

async function keepAwake() {
  try {
    if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
  } catch (e) { /* refusé ou non supporté : la séance fonctionne quand même */ }
}

function releaseAwake() {
  if (!wakeLock) return;
  try { wakeLock.release(); } catch (e) { /* déjà relâché */ }
  wakeLock = null;
}

/* ---------------------------------------------------------------- interactions */

export function mount(root, params, nav) {
  const session = sessionById(params.id);
  if (!session) return () => {};

  const timer = setInterval(() => {
    document.querySelectorAll('[data-elapsed]').forEach((n) => {
      n.textContent = fmtElapsed(Date.now() - Number(n.dataset.elapsed));
    });
  }, 1000);

  ui.bindSteppers(root, null);

  ui.makeSortable(root.querySelector('[data-sortable]'), {
    itemSelector: '.app-sortrow',
    onDrop: async (from, to) => {
      const focus = focusIndex(session);
      // le focus suit l'exercice déplacé
      if (focus === from) focusBySession[session.id] = to;
      else if (from < focus && to >= focus) focusBySession[session.id] = focus - 1;
      else if (from > focus && to <= focus) focusBySession[session.id] = focus + 1;
      await moveBlock(session.id, from, to);
    },
  });

  keepAwake();
  const onVisible = () => { if (document.visibilityState === 'visible') keepAwake(); };
  document.addEventListener('visibilitychange', onVisible);

  const onClick = async (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn || !root.contains(btn)) return;
    const act = btn.dataset.act;
    const bi = Number(btn.dataset.block);

    if (act === 'focus') {
      focusBySession[session.id] = bi;
      emit();
    } else if (act === 'validate') {
      await validate(root, session, bi);
    } else if (act === 'add-set') {
      await addSet(session.id, bi);
    } else if (act === 'edit-set') {
      openSetEditor(session, bi, Number(btn.dataset.set));
    } else if (act === 'add-exercise') {
      openExercisePicker(session);
    } else if (act === 'note') {
      openNote(session, bi);
    } else if (act === 'remove-block') {
      const ok = await ui.confirmSheet({
        title: "Retirer l'exercice",
        body: 'Les séries déjà validées de cet exercice seront perdues.',
        confirmLabel: 'Retirer', danger: true,
      });
      if (ok) { delete focusBySession[session.id]; await removeBlock(session.id, bi); }
    } else if (act === 'cancel') {
      const ok = await ui.confirmSheet({
        title: 'Abandonner la séance',
        body: 'La séance et toutes ses séries seront supprimées.',
        confirmLabel: 'Abandonner', danger: true,
      });
      if (ok) { delete focusBySession[session.id]; await deleteSession(session.id); nav('home'); }
    }
  };

  root.addEventListener('click', onClick);

  // le bouton « Terminer » vit dans l'appbar, hors de root
  const appbar = document.getElementById('appbar');
  const onAppbar = async (e) => {
    if (!e.target.closest('[data-act="finish"]')) return;
    await finish(session, nav);
  };
  appbar.addEventListener('click', onAppbar);

  return () => {
    clearInterval(timer);
    root.removeEventListener('click', onClick);
    appbar.removeEventListener('click', onAppbar);
    document.removeEventListener('visibilitychange', onVisible);
    releaseAwake();
  };
}

async function validate(root, session, blockIndex) {
  const block = session.blocks[blockIndex];
  if (!block) return;
  const ex = exerciseById(block.exerciseId);
  const w = ui.stepperValue(root, 'w');
  const r = ui.stepperValue(root, 'r');
  if (w == null || r == null) return;

  const idx = block.sets.findIndex((s) => !s.done);
  const bodyweight = state.settings.bodyweight || 75;

  // référence du record : historique antérieur, plus la meilleure série déjà validée aujourd'hui
  const before = Math.max(
    bestLoadBefore(block.exerciseId, session.startedAt, bodyweight),
    ...block.sets.filter((s) => s.done).map((s) => effectiveLoad(ex, s, bodyweight)),
    0,
  );
  const load = effectiveLoad(ex, { w }, bodyweight);
  const isRecord = before > 0 && load > before;

  if (idx >= 0) {
    await updateSet(session.id, blockIndex, idx, { w, r, done: true });
  } else {
    await addSet(session.id, blockIndex);
    await updateSet(session.id, blockIndex, block.sets.length - 1, { w, r, done: true });
  }

  if (isRecord) {
    ui.haptic('success');
    ui.toast(`Record — ${ex ? ex.name : 'exercice'} ${recordLabel(ex, { w })}`, { kind: 'pr', iconName: 'trophy', duration: 3200 });
  } else {
    ui.haptic('confirm');
  }

  // passe à l'exercice suivant quand celui-ci est bouclé
  const updated = sessionById(session.id);
  const stillTodo = updated.blocks[blockIndex].sets.some((s) => !s.done);
  if (!stillTodo) {
    const next = updated.blocks.findIndex((b, i) => i > blockIndex && b.sets.some((s) => !s.done));
    if (next >= 0) {
      focusBySession[session.id] = next;
      emit(); // le focus n'est pas dans la base : il faut redemander un rendu
    }
  }
}

async function finish(session, nav) {
  const count = sessionSetCount(session);
  if (!count) {
    const ok = await ui.confirmSheet({
      title: 'Aucune série validée',
      body: 'Rien à enregistrer. La séance sera supprimée.',
      confirmLabel: 'Supprimer', danger: true,
    });
    if (ok) { delete focusBySession[session.id]; await deleteSession(session.id); nav('home'); }
    return;
  }

  const ok = await ui.confirmSheet({
    title: 'Terminer la séance',
    body: `${count} séries validées. Les séries non validées seront retirées.`,
    confirmLabel: 'Terminer',
  });
  if (!ok) return;

  const bodyweight = state.settings.bodyweight || 75;
  const records = sessionRecords(session, bodyweight);
  const finished = await finishSession(session.id);
  delete focusBySession[session.id];
  releaseAwake();
  ui.haptic(records.length ? 'success' : 'confirm');

  ui.openSheet({
    title: 'Séance enregistrée',
    half: true,
    body: `
      <p class="f-body">${sessionSetCount(finished)} séries · ${finished.blocks.length} exercices.</p>
      ${records.length ? `<div class="app-stack--tight app-mt3">
        ${records.map((r) => `<div class="app-row-between">
          <span class="f-label">${ui.esc(r.exercise.name)}</span>
          ${ui.prBadge(recordLabel(r.exercise, r.set), { burst: true })}
        </div>`).join('')}
      </div>` : ''}
      <div class="app-mt4">${ui.button('Fermer', { variant: 'primary', size: 'lg', act: 'sheet-close' })}</div>
    `,
    onMount: (sheet) => {
      sheet.addEventListener('click', (e) => {
        if (e.target.closest('[data-act="sheet-close"]')) ui.closeSheet();
      });
    },
  });
  nav('home');
}

/* ---------------------------------------------------------------- sheets */

function openSetEditor(session, blockIndex, setIndex) {
  const block = session.blocks[blockIndex];
  const set = block && block.sets[setIndex];
  if (!set) return;
  const ex = exerciseById(block.exerciseId);
  const step = ex ? ex.step : 2.5;

  ui.openSheet({
    title: `Série ${setIndex + 1} — ${ex ? ex.name : ''}`,
    body: `
      <div class="app-stack--tight">
        ${ui.stepper({ name: 'ew', label: loadLabel(ex), value: set.w, unit: 'kg', step, min: 0, decimals: 2 })}
        ${ui.stepper({ name: 'er', label: 'Répétitions', value: set.r, unit: 'reps', step: 1, min: 1, decimals: 0 })}
      </div>
      <div class="app-stack--tight app-mt4">
        ${ui.button(set.done ? 'Enregistrer' : 'Valider la série', { variant: 'primary', size: 'lg', act: 'save-set' })}
        ${set.done ? ui.button('Dévalider', { variant: 'secondary', size: 'lg', act: 'undo-set' }) : ''}
        ${ui.button('Supprimer la série', { variant: 'danger', size: 'lg', act: 'del-set' })}
      </div>
    `,
    onMount: (sheet) => {
      ui.bindSteppers(sheet, null);
      sheet.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const w = ui.stepperValue(sheet, 'ew');
        const r = ui.stepperValue(sheet, 'er');
        if (btn.dataset.act === 'save-set') {
          await updateSet(session.id, blockIndex, setIndex, { w, r, done: true });
          ui.haptic('confirm');
          ui.closeSheet();
        } else if (btn.dataset.act === 'undo-set') {
          await updateSet(session.id, blockIndex, setIndex, { w, r, done: false });
          ui.closeSheet();
        } else if (btn.dataset.act === 'del-set') {
          await removeSet(session.id, blockIndex, setIndex);
          ui.closeSheet();
        }
      });
    },
  });
}

function openNote(session, blockIndex) {
  const block = session.blocks[blockIndex];
  if (!block) return;
  ui.openSheet({
    title: 'Note',
    body: `
      <textarea class="app-field app-textarea" data-note rows="3" placeholder="Banc réglé cran 3, prise large…">${ui.esc(block.note)}</textarea>
      <div class="app-mt3">${ui.button('Enregistrer', { variant: 'primary', size: 'lg', act: 'save-note' })}</div>
    `,
    onMount: (sheet) => {
      const field = sheet.querySelector('[data-note]');
      field.focus();
      sheet.addEventListener('click', async (e) => {
        if (!e.target.closest('[data-act="save-note"]')) return;
        await setBlockNote(session.id, blockIndex, field.value.trim());
        ui.closeSheet();
      });
    },
  });
}

function openExercisePicker(session) {
  const list = sortedExercises();
  const used = new Set(session.blocks.map((b) => b.exerciseId));

  const render = (filter) => {
    const q = filter.trim().toLowerCase();
    const matching = list.filter((e) => !q || e.name.toLowerCase().includes(q));
    if (!matching.length) return `<p class="f-body app-mt3">Aucun exercice ne correspond. Tu peux en créer un depuis le profil.</p>`;
    return GROUPS.map((g) => {
      const items = matching.filter((e) => e.group === g);
      if (!items.length) return '';
      return `<p class="f-eyebrow app-mt3">${ui.esc(g)}</p>
        ${items.map((e) => `<button type="button" class="f-row" data-act="pick-ex" data-id="${e.id}">
          <span class="app-row-grow">
            <span class="f-label app-block">${ui.esc(e.name)}</span>
            ${used.has(e.id) ? '<span class="f-body app-small">Déjà dans la séance</span>' : ''}
          </span>
          <span class="f-row__val"></span>
          ${ui.icon('plus', 20, 'var(--f-ink-400)')}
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
      sheet.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-act="pick-ex"]');
        if (!btn) return;
        // le focus doit être posé avant la mutation : addBlock redessine l'écran,
        // et un focus écrit après ne serait pris en compte qu'au rendu suivant.
        focusBySession[session.id] = sessionById(session.id).blocks.length;
        await addBlock(session.id, btn.dataset.id);
        ui.haptic('tick');
        ui.closeSheet();
      });
    },
  });
}
