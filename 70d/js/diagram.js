// Diagrama B&N interactivo: inyecta el SVG, resalta controles y explica al tocar.
import controls from '../content/es/controls.js';
const cache = new Map();
const LABEL = { top: 'Vista de arriba, el lente apunta hacia vos', back: 'Vista de atrás, lo que ves cuando sacás', front: 'Vista de frente, la cámara te mira', lens: 'El lente de costado' };

export async function renderDiagram(root, { view, highlight = [] }) {
  const box = document.createElement('figure'); box.className = 'diagram';
  box.innerHTML = '<div class="svg"></div><figcaption class="cap"><span class="v"></span><span>Tocá un botón para ver qué hace</span></figcaption><div class="ctl-card" hidden></div>';
  box.querySelector('.cap .v').textContent = LABEL[view] || '';
  root.appendChild(box);
  if (!cache.has(view)) cache.set(view, fetch(new URL(`../assets/svg/${view}.svg`, import.meta.url)).then(r => r.text()));
  box.querySelector('.svg').innerHTML = await cache.get(view);
  const card = box.querySelector('.ctl-card');
  const show = id => {
    const c = controls[id]; if (!c) return;
    card.hidden = false; card.innerHTML = '<b></b><span></span>';
    card.querySelector('b').textContent = c.name; card.querySelector('span').textContent = c.what;
  };
  for (const id of highlight) box.querySelector('#' + id)?.classList.add('hl');
  box.querySelectorAll('[id^="ctl-"]').forEach(g => g.addEventListener('click', () => show(g.id)));
  if (highlight[0]) show(highlight[0]);
  return box;
}
