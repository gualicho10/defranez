// Registro de vistas.
import { welcome, home, course, day } from './main.js';
import { logbook, expedition, cuadros, settings } from './more.js';
export function registerAll(register) {
  const views = { welcome, home, course, day, logbook, expedition, cuadros, settings };
  for (const [name, fn] of Object.entries(views)) {
    register(name, (root, params, ctx) => {
      if (name !== 'welcome') document.body.classList.remove('no-chrome');
      return fn(root, params, ctx);
    });
  }
}
