// Vistas: Bitácora, Expedición, Dos cuadros, Ajustes.
import { t } from '../i18n.js';
import { md, esc } from '../md.js';
import { h, badge, modal, qrSvg, exerciseCard, loadPhotos, uploadPhoto, lcdFromExif } from './parts.js';
import { unlockedChallenges } from '../progress.js';
import { checkPrint, pairTips } from '../print-check.js';
import { PUBLIC_URL } from '../config.js';

const label = (ctx, p) => p.day ? t('logbook.day', { n: p.day }) : p.challenge_id ? t('logbook.challenge', { n: p.challenge_id.slice(1) }) : '';

async function photoGrid(ctx, photos, { onClick, tagFor = p => label(ctx, p) } = {}) {
  const grid = h('<div class="grid"></div>');
  const urls = photos.length ? await ctx.api.readUrls(ctx.token, photos.map(p => p.path)).catch(() => ({})) : {};
  for (const p of photos) {
    const cell = h(`<button class="ph${p.is_candidate ? ' cand' : ''}"><img alt="" loading="lazy"><span class="tag"></span></button>`);
    const src = urls[p.path] || ctx.pendingPreviews?.[p.path];
    if (src) cell.querySelector('img').src = src; else cell.appendChild(h(`<span class="pend">${t('logbook.pending')}</span>`));
    cell.querySelector('.tag').textContent = tagFor(p);
    if (onClick) cell.addEventListener('click', () => onClick(p, src, cell));
    grid.appendChild(cell);
  }
  return grid;
}

function photoDetail(ctx, p, src) {
  const box = h('<div></div>');
  if (src) { const img = h('<img alt="" style="width:100%;display:block">'); img.src = src; box.appendChild(img); }
  const cap = h('<div class="label mt"></div>'); cap.textContent = `${label(ctx, p)} · ${new Date(p.created_at).toLocaleDateString('es-AR')}`; box.appendChild(cap);
  box.appendChild(lcdFromExif(p.exif));
  for (const g of p.feedback?.good || []) { const x = h('<p class="good"></p>'); x.textContent = g; box.appendChild(x); }
  for (const g of p.feedback?.tips || []) { const x = h('<p class="muted"></p>'); x.textContent = '→ ' + g; box.appendChild(x); }
  modal(box);
}

// ── Bitácora ───────────────────────────────────────────
export async function logbook(root, params, ctx) {
  root.innerHTML = `<div class="kicker">EOS 70D</div><h1 class="h-display">${t('logbook.title')}</h1><p class="muted">…</p>`;
  const photos = (await loadPhotos(ctx, true)).filter(p => !p.is_original);
  const pend = Object.keys(ctx.pendingPreviews || {}).filter(k => !photos.some(p => p.path === k)).map(path => ({ path, day: null }));
  root.querySelector('p').remove();
  if (!photos.length && !pend.length) { root.appendChild(h(`<p class="lede">${t('logbook.empty')}</p>`)); return; }
  const groups = new Map();
  for (const p of [...photos].reverse()) {
    const k = p.day ? `d${p.day}` : p.challenge_id || 'libre';
    if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p);
  }
  if (pend.length) root.appendChild(await photoGrid(ctx, pend, { tagFor: () => t('logbook.pending') }));
  for (const [, list] of groups) {
    const hd = h('<h2 class="h-section"></h2>'); hd.textContent = label(ctx, list[0]) || 'Libre';
    root.appendChild(hd);
    root.appendChild(await photoGrid(ctx, list, { onClick: (p, src) => photoDetail(ctx, p, src) }));
  }
}

// ── Expedición ─────────────────────────────────────────
export function expedition(root, params, ctx) {
  const x = ctx.content.expedition; const p = ctx.progress;
  root.innerHTML = `<div class="kicker">Parte 3</div><h1 class="h-display">${t('exp.title')}</h1>`;
  if (!p.day10CompletedAt) { root.appendChild(h(`<p class="lede">${t('exp.locked')}</p>`)); return; }
  root.appendChild(h(`<div class="prose">${md(x.intro)}</div>`));
  const open = unlockedChallenges(p, new Date());
  x.challenges.forEach((c, i) => {
    if (i < open) root.appendChild(exerciseCard(ctx, { item: c, index: i, isChallenge: true }));
    else {
      const daysLeft = Math.max(1, Math.ceil((Date.parse(p.day10CompletedAt) + i * 2 * 86400e3 - Date.now()) / 86400e3));
      const card = h(`<article class="exercise locked"><div class="hd"><span class="n">R${String(i + 1).padStart(2, '0')}</span><span class="t"></span></div><div class="bd"><p class="muted">${t('exp.next', { n: daysLeft })}</p></div></article>`);
      card.querySelector('.t').textContent = c.title; root.appendChild(card);
    }
  });
  root.appendChild(h(`<a class="btn red block mt" href="#/cuadros">${t('exp.cuadros')}</a>`));
}

// ── Dos cuadros ────────────────────────────────────────
export async function cuadros(root, params, ctx) {
  const x = ctx.content.expedition.cuadros; const p = ctx.progress;
  root.innerHTML = `<div class="kicker">Final</div><h1 class="h-display">${t('cuadros.title')}</h1><p class="lede"></p>`;
  root.querySelector('.lede').textContent = x.intro;
  if (!p.day10CompletedAt) { root.appendChild(h(`<p class="muted">${t('exp.locked')}</p>`)); return; }
  const ol = h('<ol class="steps"></ol>'); for (const s of x.steps) { const li = document.createElement('li'); li.textContent = s; ol.appendChild(li); } root.appendChild(ol);
  if (p.cuadros?.sentAt) root.appendChild(h(`<p class="card">${t('cuadros.sent', { d: new Date(p.cuadros.sentAt).toLocaleDateString('es-AR') })}</p>`));

  const all = await loadPhotos(ctx, true);
  const pool = all.filter(ph => !ph.is_original);
  const originals = all.filter(ph => ph.is_original);
  const origOf = ph => originals.filter(o => o.note === 'orig:' + ph.path).pop();
  const cands = pool.filter(ph => ph.is_candidate);

  // Elegir
  root.appendChild(h(`<h2 class="h-section">${t('cuadros.pick')}</h2>`));
  root.appendChild(await photoGrid(ctx, pool.slice().reverse(), {
    onClick: async (ph, src, cell) => {
      const on = !ph.is_candidate;
      if (on && pool.filter(q => q.is_candidate).length >= 5) return ctx.toast(t('cuadros.max'));
      try { await ctx.api.setCandidate(ctx.token, ph.id, on); ph.is_candidate = on; cell.classList.toggle('cand', on); ctx.rerender(); }
      catch { ctx.toast(t('err.generic')); }
    },
  }));

  // Candidatas: original + chequeo
  const checked = [];
  if (cands.length) {
    const urls = await ctx.api.readUrls(ctx.token, cands.map(c => c.path)).catch(() => ({}));
    for (const c of cands) {
      const o = origOf(c);
      const src = o || c;
      const res = checkPrint(src.exif, src.feedback?.hist, src.feedback?.pixel || (o ? null : { width: c.exif?.width, height: c.exif?.height }));
      checked.push({ c, src, res });
      const card = h(`<article class="exercise"><div class="hd"><span class="n">▭</span><span class="t"></span></div><div class="bd">
        <div class="row-gap" style="display:flex;gap:14px;align-items:flex-start"><img alt="" style="width:110px;height:110px;object-fit:cover;border:1px solid var(--line)"><div>
        <span class="verdict ${res.verdict}">${t('cuadros.verdict.' + res.verdict)}</span><ul class="checks"></ul></div></div>
        <div class="upload"></div></div></article>`);
      card.querySelector('.t').textContent = label(ctx, c) || 'Foto';
      if (urls[c.path]) card.querySelector('img').src = urls[c.path];
      const ul = card.querySelector('.checks');
      for (const it of res.items) { const li = h(`<li class="${it.ok ? '' : 'no'}"></li>`); li.textContent = it.text; ul.appendChild(li); }
      const up = card.querySelector('.upload');
      if (o) up.appendChild(h(`<p class="label">${t('cuadros.originalOk')}</p>`));
      else {
        const lab = h(`<label class="btn small outline"><input type="file" accept="image/jpeg,image/*">${t('cuadros.original')}</label>`);
        lab.querySelector('input').addEventListener('change', async e => {
          const file = e.target.files?.[0]; if (!file) return;
          up.innerHTML = `<p class="muted">${t('day.uploading')}</p>`;
          try {
            const r = await uploadPhoto(ctx, { day: c.day, file, original: true, extra: { note: 'orig:' + c.path } });
            await ctx.syncQueue().catch(() => {});
            // guardar dimensiones reales para el chequeo
            r && (ctx.photos = null);
            ctx.rerender();
          } catch (err) { up.innerHTML = ''; up.appendChild(h(`<p></p>`)).textContent = err.code === 'raw' ? t('fb.raw') : t('err.generic'); }
        });
        up.appendChild(lab);
      }
      root.appendChild(card);
    }
  }

  // Par
  if (checked.length >= 2) {
    root.appendChild(h(`<h2 class="h-section">${t('cuadros.pair')}</h2>`));
    const intro = h('<p class="muted"></p>'); intro.textContent = x.pairIntro; root.appendChild(intro);
    const sel = [0, 1];
    const mk = (i) => {
      const s = h('<select class="btn small outline" style="margin-right:8px"></select>');
      checked.forEach((k, j) => { const o = h(`<option value="${j}"></option>`); o.textContent = `${j + 1}. ${label(ctx, k.c) || 'Foto'}`; s.appendChild(o); });
      s.value = String(sel[i]); s.addEventListener('change', () => { sel[i] = +s.value; paint(); }); return s;
    };
    const row = h('<div class="mt"></div>'); row.append(mk(0), mk(1)); root.appendChild(row);
    const tips = h('<ul class="checks"></ul>'); root.appendChild(tips);
    const paint = () => {
      tips.innerHTML = '';
      const a = checked[sel[0]].src.exif || {}, b = checked[sel[1]].src.exif || {};
      for (const tip of pairTips(a, b)) { const li = h('<li></li>'); li.textContent = tip; tips.appendChild(li); }
    };
    paint();
  }

  // Enviar
  if (cands.length) {
    const note = h(`<label class="label mt" style="display:block">${t('cuadros.note')}<textarea rows="3" style="display:block;width:100%;margin-top:6px;font:16px var(--serif);padding:10px;border:1px solid var(--ink);background:var(--paper)"></textarea></label>`);
    root.appendChild(note);
    const send = h(`<button class="btn red block mt">${t('cuadros.send')}</button>`);
    send.addEventListener('click', async () => {
      send.disabled = true;
      try {
        const txt = note.querySelector('textarea').value.trim() || null;
        for (const c of cands) await ctx.api.setCandidate(ctx.token, c.id, true, txt);
        ctx.setProgress(q => ({ ...q, cuadros: { sentAt: new Date().toISOString() } }));
        ctx.toast(t('saved'));
      } catch { ctx.toast(t('err.generic')); send.disabled = false; }
    });
    root.appendChild(send);
  }
}

// ── Ajustes ────────────────────────────────────────────
export async function settings(root, params, ctx) {
  root.innerHTML = `<div class="kicker">EOS 70D</div><h1 class="h-display">${t('settings.title')}</h1>
    <section><h2 class="h-section">${t('settings.phone')}</h2><p class="muted">${t('settings.phoneB')}</p><div class="qr"></div></section>
    <section><h2 class="h-section">${t('settings.badges')}</h2><div class="badges named"></div></section>
    <section><p class="card">${t('settings.share')}</p><p class="queue muted"></p></section>
    <p class="label mt">${t('settings.version')} 1.0</p>`;
  qrSvg(`${PUBLIC_URL}?k=${ctx.token}`).then(svg => { root.querySelector('.qr').innerHTML = svg; }).catch(() => {});
  const bs = root.querySelector('.badges');
  for (const d of ctx.content.days) {
    const b = badge(d.badge, { small: true, off: !ctx.progress.days?.[d.n]?.completedAt });
    const wrap = h('<div class="center"></div>'); wrap.appendChild(b);
    const nm = h('<div class="bname"></div>'); nm.textContent = d.badge.name; wrap.appendChild(nm);
    bs.appendChild(wrap);
  }
  const q = root.querySelector('.queue');
  const n = await ctx.queue.size();
  if (n) {
    q.textContent = t('settings.queue', { n }) + ' ';
    const b = h(`<button class="linkbtn">${t('settings.retry')}</button>`);
    b.addEventListener('click', () => ctx.syncQueue().then(() => ctx.rerender()).catch(() => ctx.toast(t('err.generic'))));
    q.appendChild(b);
  }
}
