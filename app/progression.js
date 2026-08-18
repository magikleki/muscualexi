/* Génération de la progression d'un programme.

   Principe : à partir d'une séance type et de ses charges de départ, on produit
   une charge cible pour chaque semaine. La progression respecte la nature de
   l'exercice — ajouter 2,5 kg à des élévations latérales n'a pas le même sens
   qu'au squat — et reste toujours sur la grille du pas de l'exercice, pour
   éviter les charges impossibles à composer avec des disques.

   Sens de progression :
   - charge libre   : la charge monte
   - assisté        : l'assistance descend (moins d'aide = plus fort), plancher à 0
   - poids du corps : les répétitions montent, sauf si un lest est déjà utilisé
*/

export const RATES = {
  prudent: { label: 'Prudent', perWeek: 0.5, hint: 'Un cran toutes les deux semaines.' },
  standard: { label: 'Standard', perWeek: 1, hint: 'Un cran par semaine.' },
  soutenu: { label: 'Soutenu', perWeek: 1.5, hint: 'Trois crans toutes les deux semaines.' },
};

export const DELOAD_EVERY = 4;
const DELOAD_FACTOR = 0.9;

/** Arrondi de propreté : élimine les traînées de virgule flottante. */
const clean = (v) => Math.max(0, Math.round(v * 1000) / 1000);

/**
 * Ramène une valeur sur la grille des charges atteignables, c'est-à-dire
 * `base + n × pas`. La grille est relative à la charge de départ : si la séance
 * type est réglée à 21 kg, la semaine 1 vaut bien 21 kg, pas 20.
 */
export function snapFrom(base, value, step) {
  const s = step > 0 ? step : 2.5;
  return clean(base + Math.round((value - base) / s) * s);
}

/** Nombre de crans gagnés à la semaine `week` (1 = semaine de départ, donc 0 cran). */
export function stepsAtWeek(week, rate) {
  const perWeek = (RATES[rate] || RATES.standard).perWeek;
  return Math.round(perWeek * (week - 1));
}

/** Une semaine de décharge : allégée, et une série de moins. */
export function isDeloadWeek(week, deload) {
  return Boolean(deload) && week > 1 && week % DELOAD_EVERY === 0;
}

/**
 * Cible d'un exercice pour une semaine donnée.
 * @param {object} exercise  l'exercice, pour son `kind` et son `step`
 * @param {object} base      la ligne de la séance type : { sets, reps, w }
 * @param {number} week      numéro de semaine, à partir de 1
 * @param {string} rate      clé de RATES
 * @param {boolean} deload   insérer une semaine de décharge tous les 4
 * @returns {{sets:number, reps:number, w:number, deload:boolean}}
 */
export function targetForWeek(exercise, base, week, rate, deload) {
  const step = exercise && exercise.step > 0 ? exercise.step : 2.5;
  const kind = exercise ? exercise.kind : 'weighted';
  const gained = stepsAtWeek(week, rate);

  const start = Number(base.w) || 0;
  let w = start;
  let reps = Number(base.reps) || 1;
  let sets = Number(base.sets) || 1;

  if (kind === 'assisted') {
    w = Math.max(0, clean(start - step * gained));
  } else if (kind === 'bodyweight') {
    if (start > 0) w = clean(start + step * gained);
    else reps += gained;
  } else {
    w = clean(start + step * gained);
  }

  const isDeload = isDeloadWeek(week, deload);
  if (isDeload) {
    // on allège la contrainte, dans le sens propre à l'exercice
    if (kind === 'assisted') w = Math.max(0, clean(w + step));
    else if (kind === 'bodyweight' && start === 0) reps = Math.max(1, reps - 2);
    else w = Math.max(0, snapFrom(start, w * DELOAD_FACTOR, step));
    sets = Math.max(1, sets - 1);
  }

  return { sets, reps, w, deload: isDeload };
}

/**
 * Construit le plan complet d'un programme.
 * @returns [{ week, deload, entries: [{ workoutId, name, items:[{exerciseId, sets, reps, w}] }] }]
 */
export function buildPlan({ weeks, workouts, exerciseById, rate = 'standard', deload = false }) {
  const plan = [];
  for (let week = 1; week <= weeks; week += 1) {
    const entries = workouts.map((workout) => ({
      workoutId: workout.id,
      name: workout.name,
      items: workout.items.map((item) => {
        const ex = exerciseById(item.exerciseId);
        const t = targetForWeek(ex, item, week, rate, deload);
        return { exerciseId: item.exerciseId, sets: t.sets, reps: t.reps, w: t.w };
      }),
    }));
    plan.push({ week, deload: isDeloadWeek(week, deload), entries });
  }
  return plan;
}

/** Aperçu textuel d'un exercice sur la durée : « 50 → 67,5 kg ». Sert à l'écran de création. */
export function previewRange(exercise, base, weeks, rate, deload) {
  const first = targetForWeek(exercise, base, 1, rate, deload);
  const last = targetForWeek(exercise, base, weeks, rate, deload);
  const kind = exercise ? exercise.kind : 'weighted';
  if (kind === 'bodyweight' && first.w === 0) {
    return { from: `${first.reps} reps`, to: `${last.reps} reps` };
  }
  return { from: `${fmt(first.w)} kg`, to: `${fmt(last.w)} kg` };
}

const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('fr-FR', { maximumFractionDigits: 2 });
