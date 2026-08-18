/* État de l'application : chargement, mutations, persistance.
   Les écrans lisent `state` et s'abonnent à `subscribe`. Ils n'écrivent jamais dans IndexedDB directement.

   Vocabulaire
   -----------
   exercice  : un mouvement. { id, name, group, kind, step, archived }
               kind = 'weighted'   -> `w` est la charge en kg
                      'assisted'   -> `w` est l'assistance en kg (moins = mieux)
                      'bodyweight' -> `w` est le lest ajouté en kg (0 = poids du corps seul)
   séance    : un modèle réutilisable. { id, name, order, items:[{ exerciseId, sets, reps, w }] }
   programme : un plan sur plusieurs semaines, dont la progression est générée.
               { id, name, weeks, rate, deload, workoutIds, startedAt, status, plan }
   séance enregistrée : ce qui a réellement été fait.
               { id, workoutId, programId, programWeek, name, startedAt, endedAt, status, blocks }
*/

import * as db from './db.js';
import { buildPlan } from './progression.js';
import { weekStart } from './format.js';

export const GROUPS = ['Jambes', 'Pectoraux', 'Dos', 'Épaules', 'Bras', 'Gainage'];
export const KINDS = {
  weighted: { label: 'Charge libre', hint: 'Barre, haltères, machine chargée.' },
  assisted: { label: 'Assisté', hint: "Machine d'assistance : moins d'assistance = plus fort." },
  bodyweight: { label: 'Poids du corps', hint: 'Avec lest éventuel.' },
};

export const state = {
  ready: false,
  exercises: [],
  workouts: [],
  programs: [],
  sessions: [],
  settings: { weeklyGoal: 2, bodyweight: 75 },
};

const listeners = new Set();
export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export function emit() { listeners.forEach((fn) => fn()); }

/* ---------------------------------------------------------------- seeds */

const SEED_EXERCISES = [
  ['squat', 'Squat', 'Jambes', 'weighted', 2.5],
  ['rdl', 'Soulevé de terre roumain', 'Jambes', 'weighted', 2.5],
  ['presse', 'Presse à cuisses', 'Jambes', 'weighted', 5],
  ['fentes', 'Fentes haltères', 'Jambes', 'weighted', 2],
  ['leg-curl', 'Leg curl', 'Jambes', 'weighted', 2.5],
  ['leg-ext', 'Leg extension', 'Jambes', 'weighted', 2.5],
  ['mollets', 'Mollets debout', 'Jambes', 'weighted', 5],
  ['bench', 'Développé couché', 'Pectoraux', 'weighted', 2.5],
  ['incline-db', 'Développé incliné haltères', 'Pectoraux', 'weighted', 2],
  ['ecarte', 'Écarté poulie', 'Pectoraux', 'weighted', 2.5],
  ['dips-assist', 'Dips assistées', 'Pectoraux', 'assisted', 2.5],
  ['pompes', 'Pompes', 'Pectoraux', 'bodyweight', 2.5],
  ['pullup-assist', 'Tractions assistées', 'Dos', 'assisted', 2.5],
  ['row-barre', 'Rowing barre', 'Dos', 'weighted', 2.5],
  ['row-haltere', 'Rowing haltère', 'Dos', 'weighted', 2],
  ['tirage-vertical', 'Tirage vertical', 'Dos', 'weighted', 2.5],
  ['sdt', 'Soulevé de terre', 'Dos', 'weighted', 5],
  ['ohp', 'Développé militaire', 'Épaules', 'weighted', 2.5],
  ['elev-lat', 'Élévations latérales', 'Épaules', 'weighted', 1],
  ['oiseau', 'Oiseau', 'Épaules', 'weighted', 1],
  ['curl-barre', 'Curl barre', 'Bras', 'weighted', 2.5],
  ['curl-halteres', 'Curl haltères', 'Bras', 'weighted', 2],
  ['triceps-poulie', 'Extension triceps poulie', 'Bras', 'weighted', 2.5],
  ['crunch', 'Crunch', 'Gainage', 'bodyweight', 2.5],
  ['releve-jambes', 'Relevé de jambes', 'Gainage', 'bodyweight', 2.5],
].map(([id, name, group, kind, step]) => ({ id, name, group, kind, step, archived: false }));

const SEED_WORKOUTS = [
  {
    id: 'full-body-a', name: 'Full body A', order: 0,
    items: [
      { exerciseId: 'squat', sets: 4, reps: 12, w: 50 },
      { exerciseId: 'bench', sets: 4, reps: 12, w: 50 },
      { exerciseId: 'pullup-assist', sets: 3, reps: 10, w: 25 },
      { exerciseId: 'dips-assist', sets: 4, reps: 10, w: 21 },
    ],
  },
  {
    id: 'full-body-b', name: 'Full body B', order: 1,
    items: [
      { exerciseId: 'rdl', sets: 4, reps: 10, w: 40 },
      { exerciseId: 'ohp', sets: 4, reps: 10, w: 25 },
      { exerciseId: 'row-haltere', sets: 4, reps: 12, w: 20 },
      { exerciseId: 'fentes', sets: 3, reps: 12, w: 16 },
      { exerciseId: 'elev-lat', sets: 3, reps: 15, w: 8 },
    ],
  },
];

/* ---------------------------------------------------------------- chargement */

export async function load() {
  const [exercises, workouts, programs, sessions, settings] = await Promise.all([
    db.all('exercises'), db.all('workouts'), db.all('programs'), db.all('sessions'), db.all('settings'),
  ]);

  if (!exercises.length) {
    await db.putMany('exercises', SEED_EXERCISES);
    state.exercises = SEED_EXERCISES.slice();
  } else {
    state.exercises = exercises;
  }

  if (!workouts.length && !sessions.length) {
    await db.putMany('workouts', SEED_WORKOUTS);
    state.workouts = SEED_WORKOUTS.slice();
  } else {
    state.workouts = workouts;
  }

  state.programs = programs;
  state.sessions = sessions.sort((a, b) => b.startedAt - a.startedAt);
  settings.forEach(({ k, v }) => { state.settings[k] = v; });
  state.ready = true;
  emit();
}

/* ---------------------------------------------------------------- lectures */

export const exerciseById = (id) => state.exercises.find((e) => e.id === id) || null;
export const workoutById = (id) => state.workouts.find((w) => w.id === id) || null;
export const programById = (id) => state.programs.find((p) => p.id === id) || null;
export const sessionById = (id) => state.sessions.find((s) => s.id === id) || null;
export const activeSession = () => state.sessions.find((s) => s.status === 'active') || null;
export const doneSessions = () => state.sessions.filter((s) => s.status === 'done');
export const activeProgram = () => state.programs.find((p) => p.status === 'active') || null;

export const sortedWorkouts = () => [...state.workouts].sort((a, b) => (a.order || 0) - (b.order || 0));

export function sortedExercises() {
  return state.exercises
    .filter((e) => !e.archived)
    .sort((a, b) => {
      const g = GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group);
      return g !== 0 ? g : a.name.localeCompare(b.name, 'fr');
    });
}

/** Dernière charge et reps utilisés sur cet exercice, séances terminées comprises. */
export function lastUsed(exerciseId) {
  for (const s of state.sessions) {
    const block = (s.blocks || []).find((b) => b.exerciseId === exerciseId);
    if (!block) continue;
    const done = block.sets.filter((x) => x.done);
    const ref = done.length ? done[done.length - 1] : block.sets[block.sets.length - 1];
    if (ref) return { w: ref.w, r: ref.r };
  }
  return null;
}

/** Toutes les séries validées de cet exercice lors de la dernière séance où il apparaît. */
export function lastPerformance(exerciseId, excludeSessionId = null) {
  for (const s of doneSessions()) {
    if (s.id === excludeSessionId) continue;
    const block = (s.blocks || []).find((b) => b.exerciseId === exerciseId);
    if (!block) continue;
    const sets = block.sets.filter((x) => x.done);
    if (sets.length) return { ts: s.startedAt, sets };
  }
  return null;
}

/* ---------------------------------------------------------------- séances enregistrées */

function touch(session) {
  const i = state.sessions.findIndex((s) => s.id === session.id);
  if (i >= 0) state.sessions[i] = session; else state.sessions.unshift(session);
  state.sessions.sort((a, b) => b.startedAt - a.startedAt);
  return db.put('sessions', session).then(emit);
}

/**
 * Démarre une séance.
 * @param {string|null} workoutId  modèle de séance, null pour une séance libre
 * @param {object} [plan]          { programId, week, items } quand la séance vient d'un programme
 */
export async function startSession(workoutId, plan = null) {
  const workout = workoutId ? workoutById(workoutId) : null;
  const items = plan && plan.items ? plan.items : (workout ? workout.items : []);

  const session = {
    id: db.uid(),
    workoutId: workout ? workout.id : null,
    programId: plan ? plan.programId : null,
    programWeek: plan ? plan.week : null,
    name: workout ? workout.name : 'Séance libre',
    startedAt: Date.now(),
    endedAt: null,
    status: 'active',
    blocks: items.map((item) => ({
      exerciseId: item.exerciseId,
      note: '',
      target: { sets: item.sets, reps: item.reps, w: item.w },
      sets: Array.from({ length: item.sets }, () => ({ w: item.w, r: item.reps, done: false })),
    })),
  };
  await touch(session);
  return session;
}

export async function addBlock(sessionId, exerciseId) {
  const s = sessionById(sessionId);
  if (!s) return;
  const prev = lastUsed(exerciseId);
  const ex = exerciseById(exerciseId);
  const w = prev ? prev.w : (ex && ex.kind === 'bodyweight' ? 0 : 20);
  const r = prev ? prev.r : 10;
  s.blocks.push({ exerciseId, note: '', target: null, sets: [{ w, r, done: false }] });
  await touch(s);
}

export async function removeBlock(sessionId, blockIndex) {
  const s = sessionById(sessionId);
  if (!s) return;
  s.blocks.splice(blockIndex, 1);
  await touch(s);
}

/** Déplace un exercice dans la séance en cours. */
export async function moveBlock(sessionId, from, to) {
  const s = sessionById(sessionId);
  if (!s || from === to) return;
  const [moved] = s.blocks.splice(from, 1);
  s.blocks.splice(to, 0, moved);
  await touch(s);
}

export async function addSet(sessionId, blockIndex) {
  const s = sessionById(sessionId);
  const block = s && s.blocks[blockIndex];
  if (!block) return;
  const last = block.sets[block.sets.length - 1];
  block.sets.push(last ? { w: last.w, r: last.r, done: false } : { w: 20, r: 10, done: false });
  await touch(s);
}

export async function updateSet(sessionId, blockIndex, setIndex, patch) {
  const s = sessionById(sessionId);
  const set = s && s.blocks[blockIndex] && s.blocks[blockIndex].sets[setIndex];
  if (!set) return;
  Object.assign(set, patch);
  await touch(s);
}

export async function removeSet(sessionId, blockIndex, setIndex) {
  const s = sessionById(sessionId);
  const block = s && s.blocks[blockIndex];
  if (!block) return;
  block.sets.splice(setIndex, 1);
  if (!block.sets.length) s.blocks.splice(blockIndex, 1);
  await touch(s);
}

export async function setBlockNote(sessionId, blockIndex, note) {
  const s = sessionById(sessionId);
  const block = s && s.blocks[blockIndex];
  if (!block) return;
  block.note = note;
  await touch(s);
}

/** Termine la séance. Les séries non validées sont retirées. */
export async function finishSession(sessionId) {
  const s = sessionById(sessionId);
  if (!s) return null;
  s.blocks = s.blocks
    .map((b) => ({ ...b, sets: b.sets.filter((x) => x.done) }))
    .filter((b) => b.sets.length);
  s.status = 'done';
  s.endedAt = Date.now();
  await touch(s);
  return s;
}

export async function deleteSession(sessionId) {
  await db.del('sessions', sessionId);
  state.sessions = state.sessions.filter((s) => s.id !== sessionId);
  emit();
}

/* ---------------------------------------------------------------- séances types */

export async function saveWorkout(workout) {
  const value = { ...workout, id: workout.id || db.uid() };
  if (value.order == null) value.order = state.workouts.length;
  await db.put('workouts', value);
  const i = state.workouts.findIndex((w) => w.id === value.id);
  if (i >= 0) state.workouts[i] = value; else state.workouts.push(value);
  emit();
  return value;
}

export async function deleteWorkout(id) {
  await db.del('workouts', id);
  state.workouts = state.workouts.filter((w) => w.id !== id);
  emit();
}

/** Déplace un exercice dans un modèle de séance. */
export async function moveWorkoutItem(workoutId, from, to) {
  const w = workoutById(workoutId);
  if (!w || from === to) return;
  const items = [...w.items];
  const [moved] = items.splice(from, 1);
  items.splice(to, 0, moved);
  await saveWorkout({ ...w, items });
}

/* ---------------------------------------------------------------- programmes */

/** Crée un programme et génère sa progression semaine par semaine. */
export async function createProgram({ name, workoutIds, weeks, rate = 'standard', deload = false }) {
  const workouts = workoutIds.map(workoutById).filter(Boolean);
  const plan = buildPlan({ weeks, workouts, exerciseById, rate, deload });
  const program = {
    id: db.uid(),
    name,
    weeks,
    rate,
    deload,
    workoutIds,
    startedAt: weekStart(Date.now()),
    status: 'active',
    plan,
  };
  // un seul programme actif à la fois
  const others = state.programs.filter((p) => p.status === 'active');
  await Promise.all(others.map((p) => saveProgram({ ...p, status: 'archived' })));
  return saveProgram(program);
}

export async function saveProgram(program) {
  const value = { ...program, id: program.id || db.uid() };
  await db.put('programs', value);
  const i = state.programs.findIndex((p) => p.id === value.id);
  if (i >= 0) state.programs[i] = value; else state.programs.push(value);
  emit();
  return value;
}

export async function deleteProgram(id) {
  await db.del('programs', id);
  state.programs = state.programs.filter((p) => p.id !== id);
  emit();
}

/** Régénère le plan à partir des séances types actuelles, en écrasant les retouches manuelles. */
export async function regenerateProgram(programId) {
  const p = programById(programId);
  if (!p) return null;
  const workouts = p.workoutIds.map(workoutById).filter(Boolean);
  const plan = buildPlan({ weeks: p.weeks, workouts, exerciseById, rate: p.rate, deload: p.deload });
  return saveProgram({ ...p, plan });
}

/** Déplace une séance dans une semaine du plan. */
export async function moveProgramEntry(programId, weekIndex, from, to) {
  const p = programById(programId);
  if (!p || from === to) return;
  const plan = p.plan.map((w, i) => {
    if (i !== weekIndex) return w;
    const entries = [...w.entries];
    const [moved] = entries.splice(from, 1);
    entries.splice(to, 0, moved);
    return { ...w, entries };
  });
  await saveProgram({ ...p, plan });
}

/** Semaine en cours du programme, bornée à sa durée. */
export function currentWeek(program) {
  if (!program) return 1;
  const elapsed = Math.floor((weekStart(Date.now()) - program.startedAt) / (7 * 86400000));
  return Math.min(program.weeks, Math.max(1, elapsed + 1));
}

/** Séances enregistrées rattachées à une semaine du programme. */
export function sessionsForProgramWeek(programId, week) {
  return doneSessions().filter((s) => s.programId === programId && s.programWeek === week);
}

/**
 * Avancement d'un programme.
 * @returns { week, planned, done, pctWeek, totalPlanned, totalDone, pctTotal, weeks:[{week,planned,done,ok,deload,future}] }
 */
export function programProgress(program) {
  if (!program) return null;
  const week = currentWeek(program);
  const weeks = program.plan.map((w) => {
    const planned = w.entries.length;
    const done = sessionsForProgramWeek(program.id, w.week).length;
    return {
      week: w.week,
      planned,
      done,
      ok: planned > 0 && done >= planned,
      deload: w.deload,
      future: w.week > week,
      current: w.week === week,
    };
  });
  const cur = weeks.find((w) => w.week === week) || { planned: 0, done: 0 };
  const totalPlanned = weeks.reduce((n, w) => n + w.planned, 0);
  const totalDone = weeks.reduce((n, w) => n + Math.min(w.done, w.planned), 0);
  return {
    week,
    planned: cur.planned,
    done: cur.done,
    pctWeek: cur.planned ? Math.round((Math.min(cur.done, cur.planned) / cur.planned) * 100) : 0,
    totalPlanned,
    totalDone,
    pctTotal: totalPlanned ? Math.round((totalDone / totalPlanned) * 100) : 0,
    weeksOk: weeks.filter((w) => w.ok).length,
    weeks,
  };
}

/** Prochaine séance à faire dans la semaine en cours, ou null si la semaine est bouclée. */
export function nextPlanned(program) {
  if (!program || program.status !== 'active') return null;
  const week = currentWeek(program);
  const planWeek = program.plan.find((w) => w.week === week);
  if (!planWeek) return null;
  const doneIds = sessionsForProgramWeek(program.id, week).map((s) => s.workoutId);
  for (const entry of planWeek.entries) {
    const i = doneIds.indexOf(entry.workoutId);
    if (i < 0) return { ...entry, week, programId: program.id };
    doneIds.splice(i, 1);
  }
  return null;
}

/* ---------------------------------------------------------------- exercices */

export async function saveExercise(ex) {
  const value = { step: 2.5, archived: false, ...ex, id: ex.id || db.uid() };
  await db.put('exercises', value);
  const i = state.exercises.findIndex((e) => e.id === value.id);
  if (i >= 0) state.exercises[i] = value; else state.exercises.push(value);
  emit();
  return value;
}

/** On archive au lieu de supprimer : l'historique doit rester lisible. */
export async function archiveExercise(id) {
  const ex = exerciseById(id);
  if (!ex) return;
  await saveExercise({ ...ex, archived: true });
}

/** `silent` évite de redessiner l'écran à chaque cran d'un stepper de réglage. */
export async function setSetting(k, v, silent = false) {
  await db.put('settings', { k, v });
  state.settings[k] = v;
  if (!silent) emit();
}

/* ---------------------------------------------------------------- sauvegarde */

export async function exportAll() {
  const [exercises, workouts, programs, sessions, settings] = await Promise.all([
    db.all('exercises'), db.all('workouts'), db.all('programs'), db.all('sessions'), db.all('settings'),
  ]);
  return {
    format: 'fonte-backup',
    version: 2,
    exportedAt: new Date().toISOString(),
    exercises, workouts, programs, sessions, settings,
  };
}

export async function importAll(payload) {
  if (!payload || payload.format !== 'fonte-backup') {
    throw new Error("Ce fichier n'est pas une sauvegarde FONTE.");
  }
  if (!Array.isArray(payload.sessions) || !Array.isArray(payload.exercises)) {
    throw new Error('Sauvegarde incomplète.');
  }
  // une sauvegarde v1 range les modèles de séance sous « programs »
  const isV1 = payload.version === 1 || payload.workouts === undefined;
  const workouts = isV1 ? (payload.programs || []) : (payload.workouts || []);
  const programs = isV1 ? [] : (payload.programs || []);
  const sessions = payload.sessions.map((s) => (s.workoutId === undefined
    ? { ...s, workoutId: s.programId || null, programId: null, programWeek: null }
    : s));

  await db.wipe();
  await Promise.all([
    db.putMany('exercises', payload.exercises),
    db.putMany('workouts', workouts),
    db.putMany('programs', programs),
    db.putMany('sessions', sessions),
    db.putMany('settings', payload.settings || []),
  ]);
  state.settings = { weeklyGoal: 2, bodyweight: 75 };
  await load();
}
