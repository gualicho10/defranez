// Router por hash.
const SIMPLE = {
  '': 'home', 'curso': 'course', 'bitacora': 'logbook', 'expedicion': 'expedition',
  'cuadros': 'cuadros', 'ajustes': 'settings', 'bienvenida': 'welcome', 'indice': 'toc',
};
const TABS = ['leccion', 'salida', 'quiz'];
const HOME = () => ({ name: 'home', params: {} });

export function parseRoute(hash) {
  const parts = (hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts.length === 0) return HOME();
  if (parts[0] === 'dia') {
    const n = Number(parts[1]);
    const tab = parts[2] || 'leccion';
    if (!Number.isInteger(n) || n < 1 || n > 10 || !TABS.includes(tab)) return HOME();
    const section = Number(parts[3]);
    if (tab === 'leccion' && parts[3] !== undefined && Number.isInteger(section) && section >= 0) return { name: 'day', params: { n, tab, section } };
    return { name: 'day', params: { n, tab } };
  }
  if (parts.length === 1 && SIMPLE[parts[0]]) return { name: SIMPLE[parts[0]], params: {} };
  return HOME();
}

const views = {};
export function registerView(name, render) { views[name] = render; }

export function start(root, ctx, { guard } = {}) {
  const go = (keepScroll = false) => {
    let route = parseRoute(location.hash);
    if (guard) route = guard(route) || route;
    const render = views[route.name] || views.home;
    root.dataset.view = route.name;
    render(root, route.params, ctx);
    document.querySelectorAll('[data-nav]').forEach(a =>
      a.classList.toggle('active', a.dataset.nav === route.name || (route.name === 'day' && a.dataset.nav === 'course')));
    if (keepScroll !== true) window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', go);
  ctx.rerender = () => go(true);
  go();
}
