// Registro de vistas. Cada vista se arma en un contenedor aparte y se muestra
// solo si sigue siendo la última pedida (evita duplicados en vistas async).
import { welcome, home, course, day, toc } from './main.js';
import { logbook, expedition, cuadros, settings } from './more.js';
let seq = 0, last = '';
export function registerAll(register) {
  const views = { welcome, home, course, day, toc, logbook, expedition, cuadros, settings };
  for (const [name, fn] of Object.entries(views)) {
    register(name, async (root, params, ctx) => {
      const my = ++seq;
      document.querySelectorAll('.modal').forEach(m => m.remove());
      if (name !== 'welcome') document.body.classList.remove('no-chrome');
      const tmp = document.createElement('div');
      const done = fn(tmp, params, ctx);
      const changed = last !== JSON.stringify([name, params]); last = JSON.stringify([name, params]);
      if (done?.then) {
        if (changed) root.replaceChildren(Object.assign(document.createElement('p'), { className: 'muted', textContent: '…' }));
        await done;
      }
      if (my === seq) root.replaceChildren(...tmp.childNodes);
    });
  }
}
