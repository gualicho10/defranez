// Panel privado de Eze: progreso de Yamila, todas sus fotos y las candidatas a cuadro.
import { readToken } from '../js/token.js';
import * as api from '../js/api.js';
import { days, expedition } from '../content/es/index.js';
import { esc } from '../js/md.js';
import { fmtShutter, fmtF } from '../js/format.js';
import { checkPrint } from '../js/print-check.js';

const root = document.getElementById('app');
const { token, cleanUrl } = readToken(location.href, localStorage, 'curso70d.admin');
history.replaceState(null, '', cleanUrl);
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const fmtDate = s => s ? new Date(s).toLocaleString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—';
const exifLine = e => e ? `${e.mode === 'auto' ? 'A+' : e.mode} · ${fmtF(e.fNumber)} · ${fmtShutter(e.exposure)} · ISO ${e.iso} · ${Math.round(e.focal)}mm` : 'sin datos técnicos';
const tagOf = p => p.day ? `Día ${p.day}` : p.challenge_id ? `Reto ${p.challenge_id.slice(1)}` : 'Libre';

async function main() {
  if (!token) { root.innerHTML = '<h1 class="h-display">Panel de <i>Eze</i></h1><p class="lede">Abrí el link con tu llave (?k=…).</p>'; return; }
  let o;
  try { o = await api.adminOverview(token); }
  catch (e) { root.innerHTML = '<h1 class="h-display">Sin acceso</h1><p class="lede">La llave no es válida para este panel.</p>'; return; }
  const p = o.progress || {}; const photos = o.photos || [];
  const done = days.filter(d => p.days?.[d.n]?.completedAt);
  const cur = days.find(d => !p.days?.[d.n]?.completedAt);
  root.innerHTML = `<div class="kicker">Panel privado · actualizado ${esc(fmtDate(o.updated_at))}</div>
    <h1 class="h-display">Cómo va <i>Yamila</i></h1>
    <div class="segs">${days.map(d => `<i class="${p.days?.[d.n]?.completedAt ? 'on' : ''}"></i>`).join('')}</div>
    <p class="lede mt">${done.length}/10 días completos${cur ? ` · ahora en el día ${cur.n}: <i>${esc(cur.title)}</i>` : ' · ¡terminó el curso!'}</p>
    <p class="muted">${photos.filter(x => !x.is_original).length} fotos subidas${p.cuadros?.sentAt ? ` · <b>Envió los cuadros el ${esc(fmtDate(p.cuadros.sentAt))}</b>` : ''}</p>
    <section><h2 class="h-section">Días</h2><ul class="daylist" id="days"></ul></section>
    <section id="cand"></section>
    <section><h2 class="h-section">Todas las fotos</h2><div class="grid" id="all"></div></section>`;
  const ul = root.querySelector('#days');
  for (const d of days) {
    const st = p.days?.[d.n] || {};
    const li = el(`<li class="${st.completedAt ? 'done' : cur?.n === d.n ? 'current' : 'locked'}"><a><span class="n">${String(d.n).padStart(2, '0')}</span><span class="t"></span><span class="s">${st.completedAt ? esc(fmtDate(st.completedAt)) : ''}</span></a></li>`);
    li.querySelector('.t').textContent = d.title;
    if (st.rating) {
      const r = el(`<div class="rating"><span class="st">${'★'.repeat(st.rating.stars)}<i>${'★'.repeat(5 - st.rating.stars)}</i></span> <span class="muted">${esc(fmtDate(st.rating.at))}</span><p></p></div>`);
      r.querySelector('p').textContent = st.rating.comment || ''; li.appendChild(r);
    }
    ul.appendChild(li);
  }
  const urls = photos.length ? await api.readUrls(token, photos.map(x => x.path)).catch(() => ({})) : {};

  // Candidatas
  const cands = photos.filter(x => x.is_candidate && !x.is_original);
  if (cands.length) {
    const sec = root.querySelector('#cand');
    sec.appendChild(el('<h2 class="h-section">Candidatas a <i>cuadro</i></h2>'));
    const note = cands.find(c => c.note)?.note; if (note) { const q = el('<p class="card"></p>'); q.textContent = '“' + note + '”'; sec.appendChild(q); }
    for (const c of cands) {
      const orig = photos.filter(x => x.is_original && x.note === 'orig:' + c.path).pop();
      const src = orig || c;
      const res = checkPrint(src.exif, src.feedback?.hist, src.feedback?.pixel);
      const card = el(`<article class="exercise"><div class="bd" style="display:flex;gap:14px;flex-wrap:wrap">
        <img alt="" style="width:220px;max-width:100%;object-fit:cover;border:1px solid var(--line)"><div style="flex:1;min-width:200px">
        <div class="label"></div><span class="verdict ${res.verdict}">${res.verdict === 'great' ? 'Excelente' : res.verdict === 'ok' ? 'Sirve' : 'Arriesgada'}</span>
        <p class="mono" style="font-size:12px"></p><ul class="checks"></ul><p class="dl"></p></div></div></article>`);
      if (urls[c.path]) card.querySelector('img').src = urls[c.path];
      card.querySelector('.label').textContent = tagOf(c);
      card.querySelector('.mono').textContent = exifLine(src.exif);
      for (const it of res.items) { const li = el(`<li class="${it.ok ? '' : 'no'}"></li>`); li.textContent = it.text; card.querySelector('.checks').appendChild(li); }
      const dl = card.querySelector('.dl');
      if (orig && urls[orig.path]) { const a = el('<a class="btn small" target="_blank" rel="noopener">Descargar original</a>'); a.href = urls[orig.path]; dl.appendChild(a); }
      else dl.textContent = 'Todavía no subió el original.';
      sec.appendChild(card);
    }
  }

  // Todas
  const grid = root.querySelector('#all');
  for (const x of [...photos].reverse().filter(x => !x.is_original)) {
    const a = el(`<a class="ph${x.is_candidate ? ' cand' : ''}" target="_blank" rel="noopener"><img alt="" loading="lazy"><span class="tag"></span></a>`);
    if (urls[x.path]) { a.href = urls[x.path]; a.querySelector('img').src = urls[x.path]; }
    a.title = exifLine(x.exif);
    a.querySelector('.tag').textContent = `${tagOf(x)} · ${fmtDate(x.created_at)}`;
    grid.appendChild(a);
  }
  if (!grid.childElementCount) grid.replaceWith(el('<p class="muted">Todavía no subió fotos.</p>'));
}
main();
