// Piezas compartidas por las vistas.
import { t } from '../i18n.js';
import { esc } from '../md.js';
import { icon } from '../icons.js';
import { fmtShutter, fmtF, MODE_NAMES } from '../format.js';
import { classifyFile, readExif } from '../exif.js';
import { resizeImage } from '../resize.js';
import { analyzeHistogram } from '../histogram.js';
import { evaluatePhoto, noExifMessage } from '../feedback.js';
import { buildClaudePrompt, shareToClaude } from '../claude-share.js';
import { markExercise } from '../progress.js';

export const h = (html) => { const tpl = document.createElement('template'); tpl.innerHTML = html.trim(); return tpl.content.firstElementChild; };

export function lcd({ mode, f, shutter, iso } = {}) {
  const parts = [];
  if (mode) parts.push(`<span class="mode">${esc(mode === 'auto' ? 'A+' : mode)}</span>`);
  if (f) parts.push(`<span><span class="k">F</span>${esc(String(f))}</span>`);
  if (shutter) parts.push(`<span><span class="k">VEL</span>${esc(fmtShutter(shutter).replace(' s', ''))}</span>`);
  if (iso) parts.push(`<span><span class="k">ISO</span>${esc(String(iso))}</span>`);
  return h(`<div class="lcd">${parts.join('')}</div>`);
}

export function lcdFromExif(e) {
  if (!e) return h('<div class="lcd"><span class="k">sin datos técnicos</span></div>');
  return h(`<div class="lcd"><span class="mode">${esc(e.mode === 'auto' ? 'A+' : e.mode)}</span>
    <span>${esc(fmtF(e.fNumber))}</span><span>${esc(fmtShutter(e.exposure))}</span><span><span class="k">ISO</span>${esc(String(e.iso))}</span><span>${Math.round(e.focal)}mm</span></div>`);
}

export function targetLcd(target = {}) {
  const mode = target.mode?.[0];
  const f = target.fMax ? '5.6' : target.fMin ? (target.fMin >= 11 ? '16' : '11') : null;
  const shutter = target.shutterMax || target.shutterMin || null;
  return lcd({ mode, f, shutter });
}

export function badge(b, { small = false, off = false } = {}) {
  const inner = b?.icon ? icon(b.icon, 'g') : `<span class="g t">${esc(b?.glyph || '·')}</span>`;
  return h(`<div class="badge${small ? ' sm' : ''}${off ? ' off' : ''}" title="${esc(b?.name || '')}"><div class="disc">${inner}</div></div>`);
}

export function segs(done, total = 10) {
  return h(`<div class="segs">${Array.from({ length: total }, (_, i) => `<i class="${i < done ? 'on' : ''}"></i>`).join('')}</div>`);
}

export function modal(content) {
  const m = h('<div class="modal"><div class="sheet"><button class="close" aria-label="Cerrar">×</button></div></div>');
  m.querySelector('.sheet').appendChild(content);
  const close = () => m.remove();
  m.addEventListener('click', e => { if (e.target === m) close(); });
  m.querySelector('.close').addEventListener('click', close);
  document.body.appendChild(m);
  return { el: m, close };
}

export async function qrSvg(text) {
  const { default: qrcode } = await import('https://esm.sh/qrcode-generator@1.4.4');
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
}

// Lista de fotos del servidor (cacheada en ctx).
export async function loadPhotos(ctx, force = false) {
  if (!force && ctx.photos) return ctx.photos;
  try { ctx.photos = await ctx.api.listPhotos(ctx.token); } catch { ctx.photos = ctx.photos || []; }
  return ctx.photos;
}

/** Procesa y encola una foto. Devuelve {exif, feedback, preview, file}. */
export async function uploadPhoto(ctx, { day = null, exerciseId = null, challengeId = null, file, target = {}, original = false, extra = {} }) {
  const kind = classifyFile(file);
  if (kind === 'raw') { const e = new Error('raw'); e.code = 'raw'; throw e; }
  if (kind === 'other') { const e = new Error('other'); e.code = 'other'; throw e; }
  const exif = kind === 'png' ? null : await readExif(file);
  const r = await resizeImage(file);
  const hist = analyzeHistogram(r.pixels);
  const feedback = evaluatePhoto(exif, target, hist);
  const folder = original ? 'cuadros' : (day ? 'd' + day : challengeId || 'libre');
  const student = ctx.student || localStorage.getItem('curso70d.student');
  const path = `${student}/${folder}/${Date.now()}.jpg`;
  const photo = { day, exercise_id: exerciseId, challenge_id: challengeId, exif, feedback: { ...feedback, hist, pixel: { width: r.origWidth, height: r.origHeight } }, is_original: original, is_candidate: original, ...extra };
  const blob = original ? file : r.blob;
  const preview = URL.createObjectURL(r.blob);
  (ctx.pendingPreviews ||= {})[path] = preview;
  await ctx.queue.enqueue({ id: path, path, blob, photo });
  if (exerciseId || challengeId) {
    ctx.setProgress(p => markExercise(p, day || 'x', exerciseId || challengeId, path), { render: false });
  }
  ctx.syncQueue().then(r2 => { if (!r2.sent && !navigator.onLine) ctx.toast(t('fb.queued')); }).catch(() => {});
  return { exif, feedback, hist, preview, file, path, pixel: { width: r.origWidth, height: r.origHeight } };
}

export function feedbackCard({ exif, feedback, file, exercise }) {
  const box = h(`<div class="fb"><div class="label">${t('fb.title')}</div></div>`);
  if (feedback.status === 'noexif') {
    box.appendChild(h(`<p class="noexif"></p>`)).textContent = noExifMessage();
  } else {
    box.appendChild(lcdFromExif(exif));
    for (const g of feedback.good) { const p = h('<p class="good mt"></p>'); p.textContent = g; box.appendChild(p); }
    if (feedback.tips.length) {
      const ul = h('<ul></ul>');
      for (const tip of feedback.tips) { const li = h('<li></li>'); li.textContent = tip; ul.appendChild(li); }
      box.appendChild(ul);
    }
  }
  const act = h(`<div class="actions"><button class="btn small outline">${t('fb.claude')}</button></div>`);
  act.querySelector('button').addEventListener('click', async () => {
    const text = buildClaudePrompt({ exercise, exif, feedback });
    const r = await shareToClaude(file, text).catch(() => 'copied');
    if (r === 'copied') window.__curso?.toast(t('fb.copied'), 5000);
  });
  box.appendChild(act);
  return box;
}

// Miniaturas: la más nueva primero, hasta 4; tocar amplía.
function addThumb(box, src) {
  const b = h('<button class="th" aria-label="Ver foto"><img alt=""></button>');
  if (src) b.querySelector('img').src = src; else b.classList.add('empty');
  b.addEventListener('click', () => { if (!src) return; const img = h('<img alt="" style="width:100%;display:block">'); img.src = src; modal(img); });
  box.prepend(b);
  const all = [...box.querySelectorAll('.th')];
  all.forEach((x, i) => { x.hidden = i >= 4; });
  box.querySelector('.more')?.remove();
  if (all.length > 4) box.appendChild(h(`<span class="more">+${all.length - 4}</span>`));
}

/** Tarjeta de ejercicio o reto con subida + feedback. */
export function exerciseCard(ctx, { item, index, day = null, isChallenge = false, onChange }) {
  const key = day || 'x';
  const st = ctx.progress.days?.[key]?.exercises?.[item.id];
  const card = h(`<article class="exercise${st?.done ? ' done' : ''}">
    <div class="top"><div class="lead">
      <div class="hd"><span class="n">${isChallenge ? 'R' : ''}${String(index + 1).padStart(2, '0')}</span><span class="t"></span></div>
      <div class="bd-top"><div class="label">${t('day.target')}</div><div class="lcdslot" style="margin-top:6px"></div><p class="brief"></p></div>
    </div><div class="thumbs"></div></div>
    <div class="bd"><p class="tip"></p>
      <div class="upload"><label class="btn small"><input type="file" accept="image/*">${t('day.upload')}</label>
      ${isChallenge ? '' : `<button class="linkbtn nophoto">${t('day.doneNoPhoto')}</button>`}</div>
      <p class="hint">${t('day.uploadHint')}</p>
      <div class="fbslot"></div></div></article>`);
  card.querySelector('.t').textContent = item.title;
  card.querySelector('.brief').textContent = item.brief;
  card.querySelector('.tip').textContent = item.tip;
  card.querySelector('.lcdslot').appendChild(targetLcd(item.target));
  const thumbs = card.querySelector('.thumbs'); const fbslot = card.querySelector('.fbslot');

  // miniaturas existentes
  (async () => {
    const ids = st?.photoIds || [];
    if (!ids.length) return;
    const photos = await loadPhotos(ctx);
    const known = photos.filter(p => ids.includes(p.path)).map(p => p.path);
    const urls = known.length ? await ctx.api.readUrls(ctx.token, known).catch(() => ({})) : {};
    for (const id of ids) addThumb(thumbs, urls[id] || ctx.pendingPreviews?.[id]);
    const last = photos.filter(p => ids.includes(p.path)).pop();
    const lastFb = ctx.lastFeedback?.[item.id] || (last && { exif: last.exif, feedback: last.feedback });
    if (lastFb?.feedback && !fbslot.childElementCount) fbslot.appendChild(feedbackCard({ ...lastFb, exercise: item }));
  })();

  card.querySelector('input').addEventListener('change', async e => {
    const file = e.target.files?.[0]; if (!file) return;
    fbslot.innerHTML = `<p class="muted mt">${t('day.uploading')}</p>`;
    try {
      const r = await uploadPhoto(ctx, { day, exerciseId: isChallenge ? null : item.id, challengeId: isChallenge ? item.id : null, file, target: item.target });
      (ctx.lastFeedback ||= {})[item.id] = r;
      addThumb(thumbs, r.preview);
      fbslot.innerHTML = ''; fbslot.appendChild(feedbackCard({ ...r, exercise: item }));
      card.classList.add('done');
      onChange?.();
    } catch (err) {
      fbslot.innerHTML = '';
      const p = h('<p class="mt"></p>');
      p.textContent = err.code === 'raw' ? t('fb.raw') : (err.code === 'resize' || /decode|bitmap|image/i.test(err.message)) ? t('err.heic') : t('err.generic');
      fbslot.appendChild(p);
    }
    e.target.value = '';
  });
  card.querySelector('.nophoto')?.addEventListener('click', () => {
    ctx.setProgress(p => markExercise(p, key, item.id), { render: false });
    card.classList.add('done'); onChange?.();
  });
  return card;
}
