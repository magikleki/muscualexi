/* Accès IndexedDB. Aucune logique métier ici : uniquement lire, écrire, effacer.
   Tout reste sur l'appareil, aucune requête réseau.

   Historique du schéma
   --------------------
   v1 : exercises · programs (modèles de séance) · sessions · settings
   v2 : le vocabulaire change. Un « programme » devient un plan sur plusieurs
        semaines ; les anciens modèles deviennent des « séances ».
        - nouveau magasin `workouts`, qui reçoit le contenu de l'ancien `programs`
        - `programs` est vidé puis réutilisé pour les plans pluri-hebdomadaires
        - `sessions.programId` devient `sessions.workoutId`
*/

const NAME = 'fonte';
const VERSION = 2;
export const STORES = ['exercises', 'workouts', 'programs', 'sessions', 'settings'];

let handle = null;

export function open() {
  if (handle) return handle;
  handle = new Promise((resolve, reject) => {
    const req = indexedDB.open(NAME, VERSION);

    req.onupgradeneeded = (event) => {
      const db = req.result;
      const tx = req.transaction;
      const from = event.oldVersion;

      if (!db.objectStoreNames.contains('exercises')) db.createObjectStore('exercises', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('programs')) db.createObjectStore('programs', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'k' });
      if (!db.objectStoreNames.contains('sessions')) {
        const s = db.createObjectStore('sessions', { keyPath: 'id' });
        s.createIndex('startedAt', 'startedAt');
      }
      if (!db.objectStoreNames.contains('workouts')) db.createObjectStore('workouts', { keyPath: 'id' });

      if (from >= 1 && from < 2) migrateToV2(tx);
    };

    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('Base bloquée par un autre onglet.'));
  });
  return handle;
}

/** Déplace les anciens modèles vers `workouts` et réétiquette les séances enregistrées. */
function migrateToV2(tx) {
  const oldPrograms = tx.objectStore('programs');
  const workouts = tx.objectStore('workouts');
  const sessions = tx.objectStore('sessions');

  const readPrograms = oldPrograms.getAll();
  readPrograms.onsuccess = () => {
    readPrograms.result.forEach((p) => workouts.put(p));
    oldPrograms.clear();
  };

  const readSessions = sessions.getAll();
  readSessions.onsuccess = () => {
    readSessions.result.forEach((s) => {
      if (s.workoutId !== undefined) return;
      sessions.put({ ...s, workoutId: s.programId || null, programId: null, programWeek: null });
    });
  };
}

function run(store, mode, fn) {
  return open().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode);
    const req = fn(tx.objectStore(store));
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
    if (req) {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } else {
      tx.oncomplete = () => resolve();
    }
  }));
}

export const all = (store) => run(store, 'readonly', (s) => s.getAll());
export const get = (store, id) => run(store, 'readonly', (s) => s.get(id));
export const put = (store, value) => run(store, 'readwrite', (s) => s.put(value));
export const del = (store, id) => run(store, 'readwrite', (s) => s.delete(id));

/** Écriture groupée dans une seule transaction. */
export function putMany(store, values) {
  return open().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    const os = tx.objectStore(store);
    values.forEach((v) => os.put(v));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  }));
}

/** Vide toutes les tables. Utilisé par l'import de sauvegarde. */
export function wipe() {
  return open().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(STORES, 'readwrite');
    STORES.forEach((s) => tx.objectStore(s).clear());
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  }));
}

/** Identifiant local. crypto.randomUUID exige un contexte sécurisé ; repli sinon. */
export function uid() {
  if (globalThis.crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const r = () => Math.floor(Math.random() * 0x10000).toString(16).padStart(4, '0');
  return `${r()}${r()}-${r()}-${r()}-${r()}-${r()}${r()}${r()}`;
}

/** Demande à Safari de ne pas évincer la base. Sans effet si non supporté. */
export async function requestPersistence() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      if (await navigator.storage.persisted()) return true;
      return await navigator.storage.persist();
    }
  } catch (e) { /* non supporté : on continue sans */ }
  return false;
}

export async function estimate() {
  try {
    if (navigator.storage && navigator.storage.estimate) return await navigator.storage.estimate();
  } catch (e) { /* ignoré */ }
  return null;
}
