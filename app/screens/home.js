/* Accueil : ce qu'il y a à faire aujourd'hui, la régularité de la semaine,
   les dernières séances. Quand un programme est actif, c'est lui qui commande. */

import {
  state, activeSession, doneSessions, startSession, sortedWorkouts,
  activeProgram, nextPlanned, programProgress,
} from '../store.js';
import * as ui from '../ui.js';
import { fmtAgo, fmtWeekLabel, fmtDate, fmtDuration, fmtElapsed, fmtDateChip } from '../format.js';
import { sessionsInWeek, sessionSetCount } from '../stats.js';

/** Séance suivante hors programme : celle qui suit la dernière faite, en rotation. */
export function nextWorkout() {
  const workouts = sortedWorkouts();
  if (!workouts.length) return null;
  const last = doneSessions().find((s) => s.workoutId);
  if (!last) return workouts[0];
  const i = workouts.findIndex((w) => w.id === last.workoutId);
  return i < 0 ? workouts[0] : workouts[(i + 1) % workouts.length];
}

export function view() {
  const active = activeSession();
  const goal = state.settings.weeklyGoal || 2;
  const doneThisWeek = sessionsInWeek();
  const recent = doneSessions().slice(0, 3);

  return {
    title: 'Accueil',
    eyebrow: fmtWeekLabel(Date.now()),
    actions: '',
    html: `
      ${active ? activeCard(active) : nextCard()}

      <div class="f-card app-mt3">
        <div class="app-row-between">
          <div>
            ${ui.eyebrow('Régularité de la semaine')}
            <p class="f-title app-mt1">${doneThisWeek} sur ${goal}</p>
            <p class="f-body">${weekComment(doneThisWeek, goal)}</p>
          </div>
          ${ui.progressRing({ value: doneThisWeek, max: goal, size: 96, label: String(doneThisWeek), sub: `sur ${goal}` })}
        </div>
      </div>

      ${recent.length ? `
        <p class="f-eyebrow app-mt4 app-px1">Dernières séances</p>
        <div class="f-card app-card--flush app-mt2">
          ${recent.map(historyRow).join('')}
        </div>
        <div class="app-mt3">${ui.button("Tout l'historique", { variant: 'ghost', size: 'lg', act: 'go-history' })}</div>
      ` : ''}
    `,
  };
}

function activeCard(session) {
  return `<div class="f-card f-card--accent">
    ${ui.eyebrow(`En cours — ${fmtDate(session.startedAt)}`)}
    <h2 class="f-title app-mt1">${ui.esc(session.name)}</h2>
    <div class="app-row-between app-mt3">
      <span class="f-display-l" data-elapsed="${session.startedAt}">${fmtElapsed(Date.now() - session.startedAt)}</span>
      <span class="f-body">${sessionSetCount(session)} séries validées</span>
    </div>
    <div class="app-mt4">${ui.button('Reprendre la séance', { variant: 'primary', size: 'lg', act: 'resume' })}</div>
  </div>`;
}

function nextCard() {
  const program = activeProgram();
  if (program) return programCard(program);

  const workout = nextWorkout();
  const last = doneSessions()[0];
  const eyebrowText = last ? `Dernière séance — ${fmtAgo(last.startedAt)}` : 'Aucune séance enregistrée';

  if (!workout) {
    return `<div class="f-card f-card--accent">
      ${ui.eyebrow(eyebrowText)}
      <h2 class="f-title app-mt1">Séance libre</h2>
      <p class="f-body app-mt1">Aucune séance type définie. Tu peux en créer une depuis le profil, ou partir d'une séance vide.</p>
      <div class="app-mt4">${ui.button('Démarrer une séance libre', { variant: 'primary', size: 'lg', act: 'start-free' })}</div>
    </div>`;
  }

  return `<div class="f-card f-card--accent">
    ${ui.eyebrow(eyebrowText)}
    <h2 class="f-title app-mt1">${ui.esc(workout.name)}</h2>
    <p class="f-body app-mt1">${workout.items.length} exercices · ${workout.items.reduce((n, i) => n + i.sets, 0)} séries prévues</p>
    <div class="app-mt4 app-stack--tight">
      ${ui.button('Démarrer la séance', { variant: 'primary', size: 'lg', act: 'start', data: { workout: workout.id } })}
      ${ui.button('Choisir une autre séance', { variant: 'ghost', size: 'lg', act: 'pick' })}
    </div>
  </div>`;
}

function programCard(program) {
  const pr = programProgress(program);
  const next = nextPlanned(program);

  if (!next) {
    return `<div class="f-card f-card--accent">
      ${ui.eyebrow(`${program.name} — semaine ${pr.week} sur ${program.weeks}`)}
      <h2 class="f-title app-mt1">Semaine bouclée</h2>
      <p class="f-body app-mt1">${pr.done} séances sur ${pr.planned}. Prochaine échéance lundi.</p>
      <div class="app-mt4">${ui.button('Séance supplémentaire', { variant: 'ghost', size: 'lg', act: 'pick' })}</div>
    </div>`;
  }

  return `<div class="f-card f-card--accent">
    ${ui.eyebrow(`${program.name} — semaine ${pr.week} sur ${program.weeks}`)}
    <h2 class="f-title app-mt1">${ui.esc(next.name)}</h2>
    <p class="f-body app-mt1">${next.items.length} exercices · ${next.items.reduce((n, i) => n + i.sets, 0)} séries prévues</p>
    <div class="app-progressbar app-mt3" aria-hidden="true"><span style="width:${pr.pctWeek}%"></span></div>
    <p class="f-body app-small app-mt1">${pr.done} sur ${pr.planned} cette semaine · ${pr.pctWeek} %</p>
    <div class="app-mt4 app-stack--tight">
      ${ui.button('Démarrer la séance', { variant: 'primary', size: 'lg', act: 'start-planned' })}
      ${ui.button('Choisir une autre séance', { variant: 'ghost', size: 'lg', act: 'pick' })}
    </div>
  </div>`;
}

function weekComment(done, goal) {
  if (done === 0) return goal === 1 ? 'Séance à faire.' : `${goal} séances à faire.`;
  if (done >= goal) return 'Objectif atteint.';
  const left = goal - done;
  return left === 1 ? 'Encore une séance.' : `Encore ${left} séances.`;
}

function historyRow(session) {
  const chip = fmtDateChip(session.startedAt);
  const dur = session.endedAt ? fmtDuration(session.endedAt - session.startedAt) : '—';
  return `<button type="button" class="f-row" data-act="open-session" data-id="${session.id}">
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
  const elapsed = root.querySelector('[data-elapsed]');
  let timer = null;
  if (elapsed) {
    const from = Number(elapsed.dataset.elapsed);
    timer = setInterval(() => { elapsed.textContent = fmtElapsed(Date.now() - from); }, 1000);
  }

  const onClick = async (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;

    if (act === 'resume') {
      const s = activeSession();
      if (s) nav('session', { id: s.id });
    } else if (act === 'start') {
      const s = await startSession(btn.dataset.workout);
      ui.haptic('confirm');
      nav('session', { id: s.id });
    } else if (act === 'start-planned') {
      const program = activeProgram();
      const next = nextPlanned(program);
      if (!next) return;
      const s = await startSession(next.workoutId, { programId: next.programId, week: next.week, items: next.items });
      ui.haptic('confirm');
      nav('session', { id: s.id });
    } else if (act === 'start-free') {
      const s = await startSession(null);
      ui.haptic('confirm');
      nav('session', { id: s.id });
    } else if (act === 'pick') {
      openPicker(nav);
    } else if (act === 'go-history') {
      nav('history');
    } else if (act === 'open-session') {
      nav('history-detail', { id: btn.dataset.id });
    }
  };

  root.addEventListener('click', onClick);

  // #scroll survit aux rendus : sans ce retrait, les écouteurs s'empilent
  // et un seul appui déclencherait l'action autant de fois qu'il y a eu de rendus.
  return () => {
    clearInterval(timer);
    root.removeEventListener('click', onClick);
  };
}

function openPicker(nav) {
  const workouts = sortedWorkouts();
  ui.openSheet({
    title: 'Démarrer une séance',
    body: `<div class="app-stack--tight">
      ${workouts.map((w) => `<button type="button" class="f-card f-card--interactive app-pick" data-act="pick-one" data-id="${w.id}">
        <span class="f-label app-block">${ui.esc(w.name)}</span>
        <span class="f-body app-small">${w.items.length} exercices · ${w.items.reduce((n, i) => n + i.sets, 0)} séries</span>
      </button>`).join('')}
      <button type="button" class="f-card f-card--interactive app-pick" data-act="pick-one" data-id="">
        <span class="f-label app-block">Séance libre</span>
        <span class="f-body app-small">Partir d'une page blanche.</span>
      </button>
    </div>`,
    onMount: (sheet) => {
      sheet.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-act="pick-one"]');
        if (!btn) return;
        ui.closeSheet();
        const s = await startSession(btn.dataset.id || null);
        ui.haptic('confirm');
        nav('session', { id: s.id });
      });
    },
  });
}
