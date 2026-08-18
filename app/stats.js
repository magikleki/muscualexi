/* Calculs de progression : charge effective, 1RM estimé, records, régularité.
   Fonctions pures : elles prennent l'état en argument et ne le modifient jamais. */

import { state, exerciseById, doneSessions } from './store.js';
import { weekStart } from './format.js';

/** Charge réellement déplacée par la série, exprimée en kg.
    - charge libre : la charge affichée
    - poids du corps : poids de corps + lest
    - assisté : poids de corps moins l'assistance (donc monte quand l'assistance baisse) */
export function effectiveLoad(exercise, set, bodyweight = state.settings.bodyweight || 75) {
  if (!exercise || !set) return 0;
  const w = Number(set.w) || 0;
  if (exercise.kind === 'bodyweight') return bodyweight + w;
  if (exercise.kind === 'assisted') return Math.max(0, bodyweight - w);
  return w;
}

/** 1RM estimé, formule d'Epley. Au-delà de 12 reps l'estimation devient peu fiable. */
export function oneRepMax(load, reps) {
  const r = Number(reps) || 0;
  if (!load || r < 1) return 0;
  if (r === 1) return load;
  return load * (1 + r / 30);
}

export function setOneRepMax(exercise, set, bodyweight) {
  return oneRepMax(effectiveLoad(exercise, set, bodyweight), set.r);
}

/** Toutes les séries validées d'un exercice, de la plus ancienne à la plus récente. */
export function exerciseSets(exerciseId) {
  const out = [];
  doneSessions().forEach((s) => {
    (s.blocks || []).forEach((b) => {
      if (b.exerciseId !== exerciseId) return;
      b.sets.forEach((set) => {
        if (set.done) out.push({ ...set, ts: s.startedAt, sessionId: s.id });
      });
    });
  });
  return out.sort((a, b) => a.ts - b.ts);
}

/** Une entrée par séance : meilleure charge et meilleur 1RM estimé du jour. */
export function exerciseTimeline(exerciseId, bodyweight) {
  const ex = exerciseById(exerciseId);
  if (!ex) return [];
  const bySession = new Map();
  exerciseSets(exerciseId).forEach((set) => {
    const cur = bySession.get(set.sessionId) || { ts: set.ts, sessionId: set.sessionId, maxLoad: 0, max1RM: 0, sets: [] };
    const load = effectiveLoad(ex, set, bodyweight);
    const orm = oneRepMax(load, set.r);
    cur.maxLoad = Math.max(cur.maxLoad, load);
    cur.max1RM = Math.max(cur.max1RM, orm);
    cur.sets.push(set);
    bySession.set(set.sessionId, cur);
  });
  return [...bySession.values()].sort((a, b) => a.ts - b.ts);
}

/** Meilleure série jamais réalisée : charge effective la plus lourde, puis le plus de reps. */
export function bestSet(exerciseId, bodyweight) {
  const ex = exerciseById(exerciseId);
  if (!ex) return null;
  let best = null;
  let bestLoad = -1;
  exerciseSets(exerciseId).forEach((set) => {
    const load = effectiveLoad(ex, set, bodyweight);
    if (load > bestLoad || (load === bestLoad && best && set.r > best.r)) {
      best = set; bestLoad = load;
    }
  });
  return best ? { set: best, load: bestLoad } : null;
}

/** Record antérieur à `beforeTs`, utilisé pour savoir si une série tout juste validée en est un. */
export function bestLoadBefore(exerciseId, beforeTs, bodyweight) {
  const ex = exerciseById(exerciseId);
  if (!ex) return 0;
  let max = 0;
  exerciseSets(exerciseId).forEach((set) => {
    if (set.ts >= beforeTs) return;
    max = Math.max(max, effectiveLoad(ex, set, bodyweight));
  });
  return max;
}

/** Nombre de séances terminées dans la semaine contenant `ts`. */
export function sessionsInWeek(ts = Date.now()) {
  const start = weekStart(ts);
  const end = start + 7 * 86400000;
  return doneSessions().filter((s) => s.startedAt >= start && s.startedAt < end).length;
}

/** Régularité sur les `weeks` dernières semaines : [{ start, count }], plus ancienne d'abord. */
export function weeklyHistory(weeks = 8) {
  const thisWeek = weekStart(Date.now());
  const out = [];
  for (let i = weeks - 1; i >= 0; i -= 1) {
    const start = thisWeek - i * 7 * 86400000;
    const end = start + 7 * 86400000;
    out.push({ start, count: doneSessions().filter((s) => s.startedAt >= start && s.startedAt < end).length });
  }
  return out;
}

/** Exercices déjà travaillés, triés du plus récemment pratiqué au plus ancien. */
export function practisedExercises() {
  const seen = new Map();
  doneSessions().forEach((s) => {
    (s.blocks || []).forEach((b) => {
      if (!b.sets.some((x) => x.done)) return;
      if (!seen.has(b.exerciseId) || seen.get(b.exerciseId) < s.startedAt) seen.set(b.exerciseId, s.startedAt);
    });
  });
  return [...seen.entries()]
    .map(([id, ts]) => ({ exercise: exerciseById(id), lastAt: ts }))
    .filter((x) => x.exercise)
    .sort((a, b) => b.lastAt - a.lastAt);
}

/** Nombre de séries validées d'une séance. */
export function sessionSetCount(session) {
  return (session.blocks || []).reduce((n, b) => n + b.sets.filter((x) => x.done).length, 0);
}

/** Records battus pendant une séance donnée, pour le résumé de fin. */
export function sessionRecords(session, bodyweight) {
  const out = [];
  (session.blocks || []).forEach((b) => {
    const ex = exerciseById(b.exerciseId);
    if (!ex) return;
    const before = bestLoadBefore(b.exerciseId, session.startedAt, bodyweight);
    let bestHere = 0;
    let bestSetHere = null;
    b.sets.forEach((set) => {
      if (!set.done) return;
      const load = effectiveLoad(ex, set, bodyweight);
      if (load > bestHere) { bestHere = load; bestSetHere = set; }
    });
    if (bestHere > before && before > 0) out.push({ exercise: ex, load: bestHere, previous: before, set: bestSetHere });
  });
  return out;
}
