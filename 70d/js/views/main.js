// Vistas: bienvenida, Hoy, Curso, Día.
import { t } from '../i18n.js';
import { md, esc } from '../md.js';
import { h, lcd, badge, segs, modal, qrSvg, exerciseCard } from './parts.js';
import { renderDiagram } from '../diagram.js';
import { isDayUnlocked, isDayComplete, markRead, answerQuiz, completeDayIfReady, rateDay, nextStep } from '../progress.js';
import { icon } from '../icons.js';
import { PUBLIC_URL } from '../config.js';

const completedCount = p => Object.values(p.days || {}).filter(d => d.completedAt).length;
export const currentDay = (ctx) => ctx.content.days.find(d => !ctx.progress.days?.[d.n]?.completedAt) || null;

const STEP_HREF = { read: '', out: '/salida', quiz: '/quiz' };
/** Botón grande "Empezar el curso" / "Seguir: día N, …" hacia lo que toca. */
export function nextButton(ctx, cls = 'btn red block') {
  const ns = nextStep(ctx.progress, ctx.content.days);
  if (!ns.n) return h(`<a class="${cls}" href="#/expedicion">${t('home.expedition')}</a>`);
  const main = ns.started ? t('next.go', { n: ns.n }) : t('next.start');
  const sub = t('next.sub', { step: t('next.' + ns.step) });
  return h(`<a class="${cls} two" href="#/dia/${ns.n}${STEP_HREF[ns.step]}"><span>${main}</span><span class="sub">${sub}</span></a>`);
}

// ── Bienvenida ─────────────────────────────────────────
export function welcome(root, params, ctx) {
  document.body.classList.add('no-chrome');
  let step = 0;
  const wrap = h('<div class="welcome"><div class="stripes"></div><div class="inner"></div></div>');
  root.innerHTML = ''; root.appendChild(wrap);
  const inner = wrap.querySelector('.inner');
  const dots = n => `<div class="dots">${[0, 1, 2, 3].map(i => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</div>`;
  const render = async () => {
    if (step === 0) {
      inner.innerHTML = `<div class="kicker">${t('welcome.kicker')}</div>
        <h1 class="h-display">${t('welcome.title')}</h1><p class="lede">${t('welcome.lede')}</p>
        ${ctx.note ? `<div class="note"></div><div class="label">— ${t('welcome.from')}</div>` : ''}
        <div class="grow"></div>${dots(0)}<button class="btn red block">${t('welcome.open')}</button>`;
      if (ctx.note) inner.querySelector('.note').textContent = ctx.note;
    } else {
      const k = `welcome.s${step}`;
      inner.innerHTML = `<div class="kicker">${String(step).padStart(2, '0')} · ${t(k + '.k')}</div>
        <h1 class="h-display">${t(k + '.t')}</h1><p class="lede">${t(k + '.b')}</p><div class="extra"></div>
        <div class="grow"></div>${dots(step)}<button class="btn block">${step === 3 ? t('welcome.start') : t('welcome.next')}</button>`;
      const extra = inner.querySelector('.extra');
      if (step === 2) {
        const q = h('<div class="qr"></div>'); extra.appendChild(q);
        qrSvg(`${PUBLIC_URL}?k=${ctx.token}`).then(svg => { q.innerHTML = svg; }).catch(() => q.remove());
      }
      if (step === 3) extra.appendChild(h(`<p class="card">${t('welcome.s3.share')}</p>`));
    }
    inner.querySelector('button').addEventListener('click', () => {
      if (step < 3) { step++; render(); window.scrollTo(0, 0); return; }
      document.body.classList.remove('no-chrome');
      ctx.setProgress(p => ({ ...p, onboarded: true }), { render: false });
      location.hash = '#/dia/1';
    });
  };
  render();
}

// ── Hoy ────────────────────────────────────────────────
export function home(root, params, ctx) {
  const p = ctx.progress; const d = currentDay(ctx);
  const done = completedCount(p);
  if (!d) {
    root.innerHTML = `<div class="kicker">${t('home.kicker')}</div><h1 class="h-display">${t('home.allDone')}</h1>
      <p class="lede">${esc(ctx.content.expedition.intro.split('\n')[0])}</p><a class="btn red" href="#/expedicion">${t('home.expedition')}</a>`;
  } else {
    root.innerHTML = `<div class="kicker">${t('home.kicker')} · ${t('home.day', { n: d.n })}</div>
      <h1 class="h-display"></h1><p class="lede"></p>
      <p class="mono muted" style="font-size:13px">${t('home.minutes', d.minutes)}</p>
      <div class="card mt"><div class="label">${t('day.learn')}</div><ul class="learn" style="margin:10px 0 0;padding-left:20px"></ul></div>
      <div class="cta mt"></div>`;
    root.querySelector('.cta').appendChild(nextButton(ctx));
    root.querySelector('h1').textContent = d.title;
    root.querySelector('.lede').textContent = d.subtitle;
    const ul = root.querySelector('.learn');
    for (const l of d.learn) { const li = document.createElement('li'); li.textContent = l; ul.appendChild(li); }
  }
  const prog = h(`<section class="mt"><h2 class="h-section">${t('home.progress')}</h2></section>`);
  prog.appendChild(segs(done));
  const bs = h('<div class="badges mt"></div>');
  for (const day of ctx.content.days) bs.appendChild(badge(day.badge, { small: true, off: !p.days?.[day.n]?.completedAt }));
  prog.appendChild(bs);
  root.appendChild(prog);
}

// ── Curso ──────────────────────────────────────────────
export function course(root, params, ctx) {
  const p = ctx.progress; const cur = currentDay(ctx);
  root.innerHTML = `<div class="kicker">EOS 70D</div><h1 class="h-display">${t('course.title')}</h1>
    <div class="cta"></div><p><a class="btn small outline" href="#/indice">${icon('toc')} ${t('nav.toc')}</a></p>`;
  root.querySelector('.cta').appendChild(nextButton(ctx));
  const part = (title, range) => root.appendChild(h(`<div class="part-h"><span class="p">${title}</span><span class="label">${range}</span></div>`));
  const list = days => {
    const ul = h('<ul class="daylist"></ul>');
    for (const d of days) {
      const done = !!p.days?.[d.n]?.completedAt; const open = isDayUnlocked(p, d.n);
      const cls = done ? 'done' : (cur?.n === d.n ? 'current' : open ? '' : 'locked');
      const li = h(`<li class="${cls}"><a href="#/dia/${d.n}"><span class="n">${String(d.n).padStart(2, '0')}</span><span class="t"></span><span class="s">${done ? '●' : open ? '○' : '—'}</span></a></li>`);
      li.querySelector('.t').textContent = d.title;
      ul.appendChild(li);
    }
    root.appendChild(ul);
  };
  part(t('course.part1'), t('course.days', { a: 1, b: 7 })); list(ctx.content.days.filter(d => d.part === 1));
  part(t('course.part2'), t('course.days', { a: 8, b: 10 })); list(ctx.content.days.filter(d => d.part === 2));
  part(t('course.part3'), '');
  const x = h(`<ul class="daylist"><li class="${p.day10CompletedAt ? '' : 'locked'}"><a href="#/expedicion"><span class="n">△</span><span class="t">${t('nav.expedition')}</span><span class="s">6</span></a></li>
    <li class="${p.day10CompletedAt ? '' : 'locked'}"><a href="#/cuadros"><span class="n">▭</span><span class="t">${t('nav.cuadros')}</span><span class="s">${p.cuadros?.sentAt ? '●' : '○'}</span></a></li></ul>`);
  root.appendChild(x);
}

const partDone = (p, d, k) => {
  const st = p.days?.[d.n] || {};
  if (st.completedAt) return true;
  if (k === 'leccion') return !!st.read;
  if (k === 'salida') return d.exercises.every(e => st.exercises?.[e.id]?.done);
  return d.quiz.every((_, i) => st.quiz?.[i] !== undefined);
};

// ── Día ────────────────────────────────────────────────
export function day(root, { n, tab, section }, ctx) {
  const d = ctx.content.days[n - 1];
  if (!isDayUnlocked(ctx.progress, n)) {
    root.innerHTML = `<div class="kicker">${t('home.day', { n })}</div><h1 class="h-display"></h1><p class="lede">${t('day.locked')}</p><div class="cta"></div>`;
    root.querySelector('h1').textContent = d.title; root.querySelector('.cta').appendChild(nextButton(ctx)); return;
  }
  root.innerHTML = `<div class="kicker">${t('home.day', { n })} · ${d.part === 1 ? 'Con el sobrino' : 'Paisaje'}</div>
    <h1 class="h-display"></h1><p class="lede"></p>
    <nav class="tabs">${['leccion', 'salida', 'quiz'].map(k => `<a href="#/dia/${n}/${k}" class="${k === tab ? 'active' : ''}${partDone(ctx.progress, d, k) ? ' ok' : ''}">${t('day.tab.' + k)}</a>`).join('')}</nav>
    <div class="body"></div>`;
  root.querySelector('h1').textContent = d.title;
  root.querySelector('.lede').textContent = d.subtitle;
  const body = root.querySelector('.body');
  const checkComplete = () => {
    const before = !!ctx.progress.days?.[n]?.completedAt;
    ctx.setProgress(p => completeDayIfReady(p, d, new Date()), { render: false });
    if (!before && ctx.progress.days?.[n]?.completedAt) celebrate(ctx, d);
  };
  ({ leccion: lesson, salida: outing, quiz })[tab](body, d, ctx, checkComplete);
  if (ctx.progress.days?.[n]?.completedAt) root.appendChild(rateCard(ctx, d));
  if (section !== undefined) setTimeout(() => document.getElementById(`s${n}-${section}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}

function lesson(body, d, ctx) {
  const learn = h(`<div class="card"><div class="label">${t('day.learn')}</div><ul style="margin:10px 0 0;padding-left:20px"></ul></div>`);
  for (const l of d.learn) { const li = document.createElement('li'); li.textContent = l; learn.querySelector('ul').appendChild(li); }
  body.appendChild(learn);
  d.sections.forEach((s, si) => {
    const sec = h(`<section id="s${d.n}-${si}" style="scroll-margin-top:70px"></section>`);
    const hd = h('<h2 class="h-section"></h2>'); hd.textContent = s.h; sec.appendChild(hd);
    sec.appendChild(h(`<div class="prose">${md(s.body)}</div>`));
    if (s.lcd) sec.appendChild(lcd(s.lcd));
    if (s.steps) {
      const ol = h('<ol class="steps"></ol>');
      for (const st of s.steps) { const li = document.createElement('li'); li.textContent = st; ol.appendChild(li); }
      sec.appendChild(ol);
    }
    if (s.diagram) renderDiagram(sec, s.diagram);
    body.appendChild(sec);
  });
  if (d.videos?.length) {
    const det = h(`<details class="more"><summary>${t('day.more')}</summary><div class="vids"></div></details>`);
    det.addEventListener('toggle', () => {
      const box = det.querySelector('.vids'); if (!det.open || box.childElementCount) return;
      for (const v of d.videos) {
        box.appendChild(h(`<div class="video"><iframe loading="lazy" allowfullscreen allow="encrypted-media; picture-in-picture" src="https://www.youtube-nocookie.com/embed/${esc(v.id)}"></iframe></div>`));
        const m = h('<div class="video-meta"></div>'); m.textContent = `${v.title} · ${v.minutes} min · ${v.lang === 'es' ? 'español' : 'inglés'}`; box.appendChild(m);
      }
    });
    body.appendChild(det);
  }
  const read = ctx.progress.days?.[d.n]?.read;
  const btn = h(`<button class="btn block mt ${read ? 'outline' : 'red'}">${read ? t('day.readOk') : t('day.readDone')}</button>`);
  btn.addEventListener('click', () => { ctx.setProgress(p => markRead(p, d.n), { render: false }); location.hash = `#/dia/${d.n}/salida`; });
  body.appendChild(btn);
}

function outing(body, d, ctx, checkComplete) {
  d.exercises.forEach((e, i) => body.appendChild(exerciseCard(ctx, { item: e, index: i, day: d.n, onChange: checkComplete })));
  const a = h(`<a class="btn block mt" href="#/dia/${d.n}/quiz">${t('day.tab.quiz')} →</a>`);
  body.appendChild(a);
}

function quiz(body, d, ctx, checkComplete) {
  body.appendChild(h(`<p class="lede">${t('day.quizIntro')}</p>`));
  d.quiz.forEach((q, qi) => {
    const box = h('<div class="q"><div class="qt"></div><div class="opts"></div><p class="why" hidden></p></div>');
    box.querySelector('.qt').textContent = `${qi + 1}. ${q.q}`;
    const why = box.querySelector('.why'); why.textContent = q.why;
    const paint = choice => {
      box.querySelectorAll('.opt').forEach((b, i) => {
        b.classList.toggle('right', choice !== undefined && i === q.answer);
        b.classList.toggle('wrong', choice !== undefined && i === choice && i !== q.answer);
      });
      why.hidden = choice === undefined;
    };
    q.options.forEach((o, i) => {
      const b = h('<button class="opt"></button>'); b.textContent = o;
      b.addEventListener('click', () => { ctx.setProgress(p => answerQuiz(p, d.n, qi, i), { render: false }); paint(i); checkComplete(); status(); });
      box.querySelector('.opts').appendChild(b);
    });
    paint(ctx.progress.days?.[d.n]?.quiz?.[qi]);
    body.appendChild(box);
  });
  const foot = h('<div class="mt"></div>'); body.appendChild(foot);
  const status = () => {
    const st = ctx.progress.days?.[d.n] || {};
    foot.innerHTML = '';
    if (st.completedAt) {
      foot.appendChild(badge(d.badge));
      foot.appendChild(h(`<p class="center label">${t('day.complete', { n: d.n })} · ${esc(d.badge.name)}</p>`));
      if (d.n < 10) foot.appendChild(h(`<a class="btn red block mt" href="#/dia/${d.n + 1}">${t('day.next', { n: d.n + 1 })}</a>`));
      else foot.appendChild(h(`<a class="btn red block mt" href="#/expedicion">${t('home.expedition')}</a>`));
    } else {
      const missing = [];
      if (!d.exercises.every(e => st.exercises?.[e.id]?.done)) missing.push(t('day.pending.ex'));
      if (!d.quiz.every((_, i) => st.quiz?.[i] !== undefined)) missing.push(t('day.pending.quiz'));
      if (missing.length) foot.appendChild(h(`<p class="muted">${t('day.pending', { what: missing.join(' y ') })}</p>`));
      if (!d.exercises.every(e => st.exercises?.[e.id]?.done)) foot.appendChild(h(`<a class="btn outline" href="#/dia/${d.n}/salida">${t('day.tab.salida')}</a>`));
    }
  };
  status();
}

function celebrate(ctx, d) {
  const c = h(`<div class="center"><div class="stripes thin" style="margin:-22px -22px 22px"></div><div class="kicker">${t('day.complete', { n: d.n })}</div></div>`);
  c.appendChild(badge(d.badge));
  const nm = h('<h2 class="h-section" style="margin-top:0"></h2>'); nm.textContent = d.badge.name; c.appendChild(nm);
  c.appendChild(rateCard(ctx, d, true));
  const go = h(`<a class="btn red block" href="${d.n < 10 ? `#/dia/${d.n + 1}` : '#/expedicion'}">${d.n < 10 ? t('day.next', { n: d.n + 1 }) : t('home.expedition')}</a>`);
  c.appendChild(go);
  const m = modal(c); go.addEventListener('click', m.close);
}

// Opinión del día (le llega a Eze vía el progreso sincronizado)
function rateCard(ctx, d, compact = false) {
  const prev = ctx.progress.days?.[d.n]?.rating;
  let stars = prev?.stars || 0;
  const c = h(`<section class="rate${compact ? ' compact' : ''}"><h2 class="h-section"></h2><p class="muted"></p>
    <div class="stars" role="radiogroup">${[1, 2, 3, 4, 5].map(i => `<button type="button" role="radio" data-v="${i}" aria-label="${t('rate.star', { n: i })}">${icon('grad')}<span>${i}</span></button>`).join('')}</div>
    <textarea rows="3" maxlength="600"></textarea><button type="button" class="btn block send"></button></section>`);
  c.querySelector('h2').textContent = t('rate.title');
  c.querySelector('p').textContent = t('rate.lede');
  const ta = c.querySelector('textarea'); ta.placeholder = t('rate.ph'); ta.value = prev?.comment || '';
  const send = c.querySelector('.send'); send.textContent = prev ? t('rate.update') : t('rate.send');
  const paint = () => c.querySelectorAll('.stars button').forEach(b => { const on = +b.dataset.v <= stars; b.classList.toggle('on', on); b.setAttribute('aria-checked', +b.dataset.v === stars); });
  c.querySelectorAll('.stars button').forEach(b => b.addEventListener('click', () => { stars = +b.dataset.v; paint(); }));
  paint();
  send.addEventListener('click', () => {
    if (!stars) return ctx.toast(t('rate.pick'));
    ctx.setProgress(p => rateDay(p, d.n, { stars, comment: ta.value }, new Date()), { render: false });
    send.textContent = t('rate.update'); ctx.toast(t('rate.sent'));
  });
  return c;
}

// ── Índice ─────────────────────────────────────────────
export function toc(root, params, ctx) {
  const p = ctx.progress; const cur = currentDay(ctx);
  root.innerHTML = `<div class="kicker">EOS 70D</div><h1 class="h-display">${t('toc.title')}</h1><p class="lede">${t('toc.lede')}</p><div class="cta"></div><div class="toc"></div>`;
  root.querySelector('.cta').appendChild(nextButton(ctx));
  const box = root.querySelector('.toc');
  const text = (tag, txt, attrs = '') => { const e = h(`<${tag} ${attrs}></${tag}>`); e.textContent = txt; return e; };
  const link = (href, txt) => { const li = h('<li></li>'); li.appendChild(text('a', txt, `href="${href}"`)); return li; };
  const sub = txt => text('li', txt, 'class="sub"');
  const parts = [[1, t('course.part1')], [2, t('course.part2')]];
  for (const [part, title] of parts) {
    box.appendChild(h(`<div class="part">${title}</div>`));
    for (const d of ctx.content.days.filter(x => x.part === part)) {
      const done = !!p.days?.[d.n]?.completedAt; const open = isDayUnlocked(p, d.n);
      const ch = h(`<div class="chap${open ? '' : ' locked'}"><a class="hd" href="#/dia/${d.n}"><span class="n">${String(d.n).padStart(2, '0')}</span><span class="t"></span><span class="s">${done ? '●' : cur?.n === d.n ? '○ hoy' : open ? '○' : '—'}</span></a><ul></ul></div>`);
      ch.querySelector('.t').textContent = d.title;
      const ul = ch.querySelector('ul');
      ul.appendChild(sub(t('toc.lesson')));
      d.sections.forEach((s, si) => ul.appendChild(link(`#/dia/${d.n}/leccion/${si}`, s.h)));
      ul.appendChild(sub(t('toc.outing')));
      d.exercises.forEach(e => ul.appendChild(link(`#/dia/${d.n}/salida`, e.title)));
      ul.appendChild(sub(t('toc.quiz')));
      if (!open) { const n = text('li', t('toc.lockedNote'), 'class="muted"'); ul.appendChild(n); }
      box.appendChild(ch);
    }
  }
  const x = ctx.content.expedition;
  box.appendChild(h(`<div class="part">${t('course.part3')}</div>`));
  const ex = h(`<div class="chap${p.day10CompletedAt ? '' : ' locked'}"><a class="hd" href="#/expedicion"><span class="n">△</span><span class="t"></span><span class="s">6</span></a><ul></ul></div>`);
  ex.querySelector('.t').textContent = t('nav.expedition');
  x.challenges.forEach((c, i) => ex.querySelector('ul').appendChild(link('#/expedicion', `${i + 1}. ${c.title}`)));
  box.appendChild(ex);
  const cu = h(`<div class="chap${p.day10CompletedAt ? '' : ' locked'}"><a class="hd" href="#/cuadros"><span class="n">▭</span><span class="t"></span><span class="s">${t('toc.final')}</span></a><ul></ul></div>`);
  cu.querySelector('.t').textContent = t('nav.cuadros');
  x.cuadros.steps.forEach(st => cu.querySelector('ul').appendChild(text('li', st, 'class="muted"')));
  box.appendChild(cu);
}

export { isDayComplete };
