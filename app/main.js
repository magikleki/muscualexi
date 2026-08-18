/* Coquille : routage, appbar, tabbar. Un seul point de rendu pour toute l'app. */

import { load, subscribe, activeSession } from './store.js';
import * as ui from './ui.js';
import * as home from './screens/home.js';
import * as session from './screens/session.js';
import * as history from './screens/history.js';
import * as progress from './screens/progress.js';
import * as profile from './screens/profile.js';

const ROUTES = {
  home: { tab: 'home', view: home.view, mount: home.mount },
  session: { tab: 'home', view: session.view, mount: session.mount },
  history: { tab: 'history', view: history.view, mount: history.mount },
  'history-detail': { tab: 'history', view: history.detailView, mount: history.detailMount },
  progress: { tab: 'progress', view: progress.view, mount: progress.mount },
  'exercise-detail': { tab: 'progress', view: progress.detailView, mount: progress.detailMount },
  profile: { tab: 'profile', view: profile.view, mount: profile.mount },
  programs: { tab: 'profile', view: profile.programsView, mount: profile.programsMount },
  'program-edit': { tab: 'profile', view: profile.programEditView, mount: profile.programEditMount },
  exercises: { tab: 'profile', view: profile.exercisesView, mount: profile.exercisesMount },
};

let route = { name: 'home', params: {} };
let cleanup = null;

const el = {
  appbar: null, back: null, inline: null, actions: null, eyebrow: null, title: null,
  scroll: null, tabbar: null, indicator: null,
};

export function nav(name, params = {}) {
  if (!ROUTES[name]) return;
  const changed = name !== route.name || JSON.stringify(params) !== JSON.stringify(route.params);
  route = { name, params };
  render({ resetScroll: changed });
}

function render({ resetScroll = false } = {}) {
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

  el.back.hidden = !view.back;
  el.back.dataset.target = view.back || '';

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
    const on = t.dataset.tab === active;
    if (on) t.setAttribute('aria-current', 'page');
    else t.removeAttribute('aria-current');
  });
  const current = tabs.find((t) => t.dataset.tab === active);
  if (current && el.indicator) {
    el.indicator.style.width = `${current.offsetWidth}px`;
    el.indicator.style.transform = `translateX(${current.offsetLeft}px)`;
  }
}

function updateCompact() {
  el.appbar.classList.toggle('f-appbar--compact', el.scroll.scrollTop > 24);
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

  el.back.addEventListener('click', () => {
    const target = el.back.dataset.target;
    if (target) nav(target);
  });

  el.scroll.addEventListener('scroll', updateCompact, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ui.sheetIsOpen()) ui.closeSheet();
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
  route = active ? { name: 'session', params: { id: active.id } } : { name: 'home', params: {} };
  render({ resetScroll: true });

  // abonné après le premier rendu : sinon load() déclenche un rendu de plus
  subscribe(() => render());

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* hors-ligne indisponible, l'app fonctionne quand même */ });
  }
}

boot();
