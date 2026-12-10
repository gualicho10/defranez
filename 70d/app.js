// Arranque: token → progreso (local + Supabase) → vistas.
import { readToken } from './js/token.js';
import { setStrings, t } from './js/i18n.js';
import { start, registerView } from './js/router.js';
import { emptyProgress, mergeProgress } from './js/progress.js';
import { createQueue } from './js/queue.js';
import * as api from './js/api.js';
import { loadLocal, saveLocal, queueStore } from './js/store.js';
import ui from './content/es/ui.js';
import { days, expedition } from './content/es/index.js';
import { registerAll } from './js/views/index.js';

setStrings(ui);
document.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = t(el.dataset.t); });

const root = document.getElementById('app');
const { token, cleanUrl } = readToken(location.href, localStorage);
if (cleanUrl !== location.href) history.replaceState(null, '', cleanUrl);

function toast(msg, ms = 3200) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el); setTimeout(() => el.remove(), ms);
}

function showNoToken() {
  root.innerHTML = `<div class="stripes" style="margin:-48px -28px 34px"></div>
    <div class="kicker">EOS 70D</div><h1 class="h-display">${t('notoken.title')}</h1><p class="lede">${t('notoken.body')}</p>`;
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
  const pushRemote = () => api.saveState(token, ctx.progress).catch(() => {});
  ctx.setProgress = (fn, { render = true } = {}) => {
    ctx.progress = fn(ctx.progress); saveLocal(ctx.progress);
    clearTimeout(timer); timer = setTimeout(pushRemote, 1500);
    if (render) ctx.rerender?.();
  };

  // Cola de subidas.
  ctx.queue = createQueue(queueStore, async item => {
    await api.uploadBlob(token, item.path, item.blob);
    await api.addPhoto(token, { ...item.photo, path: item.path });
  });
  ctx.syncQueue = async () => {
    const r = await ctx.queue.drain();
    if (r.sent) { ctx.photos = null; ctx.rerender?.(); }
    return r;
  };

  // Estado remoto.
  try {
    const st = await api.getState(token);
    if (st.role !== 'student') { localStorage.removeItem('curso70d.token'); return showNoToken(); }
    ctx.student = st.student;
    ctx.note = st.note || ''; localStorage.setItem('curso70d.note', ctx.note);
    ctx.progress = mergeProgress(ctx.progress, st.progress); saveLocal(ctx.progress); pushRemote();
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

boot();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
