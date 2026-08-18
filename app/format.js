/* Formatage français : virgule décimale, espace fine insécable pour les milliers.
   Aucun chiffre n'est affiché ailleurs qu'à travers ces fonctions. */

const THIN = ' ';

const groupFix = (s) => s.replace(/ /g, THIN);

/** Entier : 4820 -> "4 820" (espace fine) */
export function fmtInt(n) {
  return groupFix(Math.round(n).toLocaleString('fr-FR'));
}

/** Charge : 52.5 -> "52,5" ; 50 -> "50" */
export function fmtKg(n) {
  if (n == null || Number.isNaN(n)) return '—';
  const r = Math.round(n * 100) / 100;
  return groupFix(r.toLocaleString('fr-FR', { maximumFractionDigits: 2 }));
}

/** Une décimale forcée, pour le 1RM estimé : 61.25 -> "61,3" */
export function fmtKg1(n) {
  if (n == null || Number.isNaN(n)) return '—';
  return groupFix(n.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
}

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** "mardi 18 août" */
export function fmtDate(ts) {
  const d = new Date(ts);
  return `${JOURS[d.getDay()]} ${d.getDate()} ${MOIS[d.getMonth()]}`;
}

/** "18 août 2026" */
export function fmtDateLong(ts) {
  const d = new Date(ts);
  return `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
}

/** "AOÛT 2026", pour les en-têtes de mois de l'historique */
export function fmtMonth(ts) {
  const d = new Date(ts);
  return `${MOIS[d.getMonth()]} ${d.getFullYear()}`.toUpperCase();
}

/** Pastille de date : { d: "18", m: "AOÛ" } */
export function fmtDateChip(ts) {
  const d = new Date(ts);
  return { d: String(d.getDate()), m: MOIS[d.getMonth()].slice(0, 3).toUpperCase() };
}

/** Eyebrow relatif : "AUJOURD'HUI", "HIER", "IL Y A 4 JOURS" */
export function fmtAgo(ts) {
  const days = daysBetween(ts, Date.now());
  if (days <= 0) return "AUJOURD'HUI";
  if (days === 1) return 'HIER';
  if (days < 31) return `IL Y A ${days} JOURS`;
  const months = Math.round(days / 30.4);
  if (months < 12) return `IL Y A ${months} MOIS`;
  const years = Math.round(days / 365);
  return years <= 1 ? 'IL Y A UN AN' : `IL Y A ${years} ANS`;
}

/** Durée d'une séance : "46 min", "1 h 12" */
export function fmtDuration(ms) {
  const min = Math.round(ms / 60000);
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const rest = min % 60;
  return rest ? `${h} h ${String(rest).padStart(2, '0')}` : `${h} h`;
}

/** Chronomètre de séance : "24:18" */
export function fmtElapsed(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

/** Nombre de jours pleins entre deux instants, à minuit local. */
export function daysBetween(a, b) {
  const da = new Date(a); da.setHours(0, 0, 0, 0);
  const dbb = new Date(b); dbb.setHours(0, 0, 0, 0);
  return Math.round((dbb - da) / 86400000);
}

/** Lundi 00:00 de la semaine contenant ts. */
export function weekStart(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  const dow = (d.getDay() + 6) % 7; // lundi = 0
  d.setDate(d.getDate() - dow);
  return d.getTime();
}

/** "SEMAINE DU 18 AOÛT" */
export function fmtWeekLabel(ts) {
  const d = new Date(weekStart(ts));
  return `SEMAINE DU ${d.getDate()} ${MOIS[d.getMonth()].toUpperCase()}`;
}
