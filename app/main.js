/* Coquille : routage, appbar, tabbar. Un seul point de rendu pour toute l'app.

   La navigation est une pile. Les quatre onglets en sont les racines : toucher un
   onglet remet la pile à zéro. Tout le reste empile, et le retour dépile — que ce
   soit par le chevron, par le geste de glissement depuis le bord, ou par Échap. */

import { load, subscribe, activeSession } from './store.js';
import * as ui from './ui.js';
import * as home from './screens/home.js';
import * as session from './screens/session.js';
import * as history from './screens/history.js';
import * as progress from './screens/progress.js';
import * as records from './screens/records.js';
import * as profile from './screens/profile.js';
import * as workouts from './screens/workouts.js';
import * as programs from './screens/programs.js';

const ROUTES = {
  home: { tab: 'home', view: home.view, mount: home.mount, root: true },
  session: { tab: 'home', view: session.view, mount: session.mount },
  history: { tab: 'history', view: history.view, mount: history.mount, root: true },
  'history-detail': { tab: 'history', view: history.detailView, mount: history.detailMount },
  progress: { tab: 'progress', view: progress.view, mount: progress.mount, root: true },
  'exercise-detail': { tab: 'progress', view: progress.detailView, mount: progress.detailMount },
  records: { tab: 'progress', view: records.view, mount: records.mount },
  profile: { tab: 'profile', view: profile.view, mount: profile.mount, root: true },
  workouts: { tab: 'profile', view: workouts.listView, mount: workouts.listMount },
  'workout-edit': { tab: 'profile', view: workouts.editView, mount: workouts.editMount },
  exercises: { tab: 'profile', view: profile.exercisesView, mount: profile.exercisesMount },
  programs: { tab: 'profile', view: programs.listView, mount: programs.listMount },
  'program-new': { tab: 'profile', view: programs.newView, mount: programs.newMount },
  'program-detail': { tab: 'profile', view: programs.detailView, mount: programs.detailMount },
};

const TABS = ['home', 'history', 'progress', 'profile'];

let stack = [{ name: 'home', params: {} }];
let cleanup = null;

const el = {};
const current = () => stack[stack.length - 1];

export function nav(name, params = {}) {
  if (!ROUTES[name]) return;
  if (TABS.includes(name)) stack = [{ name, params }];
  else stack = [...stack, { name, params }];
  render({ resetScroll: true });
}

/** Remplace l'écran courant sans empiler : pour un simple rafraîchissement de filtre. */
export function replace(name, params = {}) {
  if (!ROUTES[name]) return;
  stack = [...stack.slice(0, -1), { name, params }];
  render({ resetScroll: false });
}

export function back() {
  if (ui.sheetIsOpen()) { ui.closeSheet(); return; }
  if (stack.length <= 1) return;
  stack = stack.slice(0, -1);
  render({ resetScroll: true });
}

nav.replace = replace;

function render({ resetScroll = false } = {}) {
  const route = current();
  const def = ROUTES[route.name] || ROUTES.home;
  const view = def.view(route.params);
  const keep = el.scroll.scrollTop;

  if (cleanup) { cleanup(); cleanup = null; }

  el.title.textContent = view.title;
  el.inline.textContent = view.title;
  if (view.eyebrowHtml) el.eyebrow.innerHTML = view.eyebrow || '';
  else el.eyebrow.textContent = view.eyebrow || '';
  el.eyebrow.hidden = !view.eyebrow;
  el.actions.innerHTML = view.actions || '';
  el.back.hidden = stack.length <= 1;

  el.scroll.innerHTML = view.html;
  el.scroll.scrollTop = resetScroll ? 0 : keep;

  const result = def.mount ? def.mount(el.scroll, route.params, nav) : null;
  cleanup = typeof result === 'function' ? result : null;

  updateTabs(def.tab);
  updateCompact();
}

function updateTabs(active) {
  const tabs = [...el.tabbar.querySelectorAll('.f-tabbar__tab')];
  tabs.forEach((t) => {
    if (t.dataset.tab === active) t.setAttribute('aria-current', 'page');
    else t.removeAttribute('aria-current');
  });
  const currentTab = tabs.find((t) => t.dataset.tab === active);
  if (currentTab && el.indicator) {
    el.indicator.style.width = `${currentTab.offsetWidth}px`;
    el.indicator.style.transform = `translateX(${currentTab.offsetLeft}px)`;
  }
}

function updateCompact() {
  el.appbar.classList.toggle('f-appbar--compact', el.scroll.scrollTop > 24);
}

/** Retour par glissement depuis le bord gauche, comme dans les apps iOS. */
function bindEdgeSwipe() {
  const EDGE = 28;      // largeur de la zone de départ
  const DISTANCE = 70;  // course horizontale minimale
  let tracking = false;
  let x0 = 0;
  let y0 = 0;

  el.scroll.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    tracking = t.clientX <= EDGE && stack.length > 1;
    x0 = t.clientX;
    y0 = t.clientY;
  }, { passive: true });

  el.scroll.addEventListener('touchmove', (e) => {
    if (!tracking || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - x0;
    const dy = Math.abs(t.clientY - y0);
    if (dx > DISTANCE && dy < 50) {
      tracking = false;
      ui.haptic('tick');
      back();
    } else if (dy > 50) {
      tracking = false; // c'est un défilement vertical, pas un retour
    }
  }, { passive: true });

  el.scroll.addEventListener('touchend', () => { tracking = false; }, { passive: true });
}

async function boot() {
  el.appbar = document.getElementById('appbar');
  el.back = document.getElementById('ab-back');
  el.inline = document.getElementById('ab-inline');
  el.actions = document.getElementById('ab-actions');
  el.eyebrow = document.getElementById('ab-eyebrow');
  el.title = document.getElementById('ab-title');
  el.scroll = document.getElementById('scroll');
  el.tabbar = document.getElementById('tabbar');
  el.indicator = document.getElementById('tab-indicator');

  el.tabbar.addEventListener('click', (e) => {
    const tab = e.target.closest('.f-tabbar__tab');
    if (!tab) return;
    ui.haptic('tick');
    nav(tab.dataset.tab);
  });

  el.back.addEventListener('click', back);
  el.scroll.addEventListener('scroll', updateCompact, { passive: true });
  bindEdgeSwipe();

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') back();
  });

  try {
    await load();
  } catch (err) {
    el.scroll.innerHTML = ui.empty({
      iconName: 'close',
      title: 'Base de données inaccessible.',
      body: "Safari a peut-être bloqué le stockage. Vérifie que la navigation privée est désactivée, puis relance l'app.",
    });
    return;
  }

  // reprend directement la séance en cours au lancement
  const active = activeSession();
  stack = active
    ? [{ name: 'home', params: {} }, { name: 'session', params: { id: active.id } }]
    : [{ name: 'home', params: {} }];
  render({ resetScroll: true });

  // abonné après le premier rendu : sinon load() déclenche un rendu de plus
  subscribe(() => render());

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* hors-ligne indisponible, l'app fonctionne quand même */ });
  }
}

boot();
