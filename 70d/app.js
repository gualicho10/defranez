// Arranque: token → progreso (local + Supabase) → vistas.
import { readToken } from './js/token.js';
import { setStrings, t } from './js/i18n.js';
import { start, registerView } from './js/router.js';
import { emptyProgress, mergeProgress, completeAllReady } from './js/progress.js';
import { createQueue } from './js/queue.js';
import * as api from './js/api.js';
import { loadLocal, saveLocal, queueStore } from './js/store.js';
import ui from './content/es/ui.js';
import { days, expedition } from './content/es/index.js';
import { registerAll } from './js/views/index.js';

setStrings(ui);
document.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = t(el.dataset.t); });

const root = document.getElementById('app');
// La llave queda en la URL a propósito: en iPhone, "Agregar a inicio" guarda la URL actual
// y la app de inicio no comparte el almacenamiento de Safari.
const { token } = readToken(location.href, localStorage);

function toast(msg, ms = 3200) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el); setTimeout(() => el.remove(), ms);
}

function showNoToken() {
  root.innerHTML = `<div class="stripes" style="margin:-48px -28px 34px"></div>
    <div class="kicker">EOS 70D</div><h1 class="h-display">${t('notoken.title')}</h1><p class="lede">${t('notoken.body')}</p>
    <label class="label mt" style="display:block">${t('notoken.paste')}<input id="paste-link" type="url" style="display:block;width:100%;margin-top:6px;font:16px var(--sans);padding:10px;border:1px solid var(--ink);background:var(--paper)"></label>
    <button class="btn red block mt" id="paste-go">${t('notoken.go')}</button>`;
  root.querySelector('#paste-go').addEventListener('click', () => {
    const m = /[?&]k=([0-9a-f]{32})/.exec(root.querySelector('#paste-link').value);
    if (m) location.href = location.pathname + '?k=' + m[1]; else toast(t('notoken.bad'));
  });
}

async function boot() {
  if (!token) return showNoToken();
  const ctx = {
    token, api, toast, content: { days, expedition },
    progress: mergeProgress(emptyProgress(), loadLocal()), note: localStorage.getItem('curso70d.note') || '',
    online: navigator.onLine,
  };

  // Guardado: local inmediato, remoto con debounce.
  let timer = null;
  let synced = false;
  const mergeIn = remote => completeAllReady(mergeProgress(ctx.progress, remote), days, new Date());
  const pushRemote = async () => {
    try {
      const st = await api.getState(token);
      ctx.progress = mergeIn(st.progress); saveLocal(ctx.progress); synced = true;
      await api.saveState(token, ctx.progress);
    } catch { /* sin señal: se reintenta en el próximo cambio o al volver internet */ }
  };
  ctx.setProgress = (fn, { render = true } = {}) => {
    ctx.progress = fn(ctx.progress); saveLocal(ctx.progress);
    clearTimeout(timer); timer = setTimeout(pushRemote, 1500);
    if (render) ctx.rerender?.();
  };

  // Cola de subidas.
  ctx.queue = createQueue(queueStore, async item => {
    const student = ctx.student || localStorage.getItem('curso70d.student');
    if (!student) throw new Error('no_student'); // reintentar cuando haya señal
    let path = item.path;
    if (!path.startsWith(student + '/')) path = student + '/' + path.split('/').slice(1).join('/');
    if (!(item.blob instanceof Blob) || !item.blob.size) { const e = new Error('bad_blob'); e.permanent = true; throw e; }
    try {
      await api.uploadBlob(token, path, item.blob);
      await api.addPhoto(token, { ...item.photo, path });
    } catch (e) {
      if (/bad_path|forbidden|invalid_token|413|too large/i.test(e.message)) e.permanent = true;
      throw e;
    }
  });
  ctx.syncQueue = async () => {
    const r = await ctx.queue.drain();
    if (r.dropped) toast(t('err.dropped'), 6000);
    if (r.sent) { ctx.photos = null; ctx.rerender?.(); }
    return r;
  };

  // Estado remoto.
  try {
    const st = await api.getState(token);
    if (st.role !== 'student') { localStorage.removeItem('curso70d.token'); return showNoToken(); }
    ctx.student = st.student;
    ctx.note = st.note || ''; localStorage.setItem('curso70d.note', ctx.note);
    ctx.progress = mergeIn(st.progress); saveLocal(ctx.progress); synced = true; pushRemote();
  } catch (e) {
    if (String(e.message).includes('invalid_token')) { localStorage.removeItem('curso70d.token'); return showNoToken(); }
    ctx.student = localStorage.getItem('curso70d.student');
  }
  if (ctx.student) localStorage.setItem('curso70d.student', ctx.student);

  document.querySelectorAll('.sidebar,.topbar,.tabbar').forEach(el => { el.hidden = false; });
  window.addEventListener('online', () => { ctx.online = true; ctx.syncQueue(); pushRemote(); });
  window.addEventListener('offline', () => { ctx.online = false; });
  setInterval(() => ctx.syncQueue().catch(() => {}), 60e3);
  ctx.syncQueue().catch(() => {});

  registerAll(registerView);
  window.__curso = ctx;
  start(root, ctx, {
    guard: r => (!ctx.progress.onboarded && r.name !== 'welcome') ? { name: 'welcome', params: {} } : r,
  });
}

const T0 = performance.now();
boot();
// Pantalla de inicio: se muestra al menos 1,6 s y se desvanece.
setTimeout(() => {
  const sp = document.getElementById('splash'); if (!sp) return;
  sp.classList.add('out'); setTimeout(() => sp.remove(), 600);
}, Math.max(0, 1600 - (performance.now() - T0)));
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  // Si ya había una versión y llega otra, recargar una vez para no mezclar archivos viejos y nuevos.
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !sessionStorage.getItem('curso70d.reloaded')) { sessionStorage.setItem('curso70d.reloaded', '1'); location.reload(); }
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(() => navigator.serviceWorker.ready).then(() => {
    // Precalienta: módulos de esta carga + los que se piden más tarde (EXIF, QR), para abrir sin señal.
    const later = ['https://esm.sh/exifr@7.1.3', 'https://esm.sh/qrcode-generator@1.4.4'];
    const warm = () => {
      const urls = performance.getEntriesByType('resource').map(e => e.name)
        .filter(u => u.startsWith(location.origin) || u.includes('esm.sh') || u.includes('fonts.'));
      for (const u of [...new Set([...urls, ...later])]) fetch(u, { mode: u.startsWith(location.origin) ? 'same-origin' : 'cors' }).catch(() => {});
      Promise.all(later.map(u => import(u))).catch(() => {});
    };
    if (navigator.serviceWorker.controller) warm();
    else navigator.serviceWorker.addEventListener('controllerchange', warm, { once: true });
  }).catch(() => {});
}
