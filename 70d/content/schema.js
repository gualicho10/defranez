// Validación del contenido del curso.
const MODES = ['auto', 'P', 'Av', 'Tv', 'M'];
const VIEWS = ['top', 'back', 'front', 'lens'];
const KINDS = ['portrait', 'blurBg', 'allSharp', 'freeze', 'motion', 'lowLight', 'landscape', 'manual', 'free'];
const str = v => typeof v === 'string' && v.trim().length > 0;

function validateExercise(e, where, errs, idRe) {
  if (!idRe.test(e.id || '')) errs.push(`${where}: bad exercise id ${e.id}`);
  for (const k of ['title', 'brief', 'tip']) if (!str(e[k])) errs.push(`${where} ${e.id}: missing ${k}`);
  const t = e.target || {};
  if (t.mode && !t.mode.every(m => MODES.includes(m))) errs.push(`${where} ${e.id}: bad mode ${t.mode}`);
  if (t.kind && !KINDS.includes(t.kind)) errs.push(`${where} ${e.id}: bad kind ${t.kind}`);
}

export function validateDay(d, { controlIds = [] } = {}) {
  const errs = []; const w = `day ${d?.n}`;
  if (!Number.isInteger(d.n) || d.n < 1 || d.n > 10) errs.push(`${w}: bad n`);
  if (![1, 2].includes(d.part)) errs.push(`${w}: bad part`);
  for (const k of ['title', 'subtitle']) if (!str(d[k])) errs.push(`${w}: missing ${k}`);
  if (!d.minutes?.read || !d.minutes?.out) errs.push(`${w}: missing minutes`);
  if (!Array.isArray(d.learn) || d.learn.length !== 3) errs.push(`${w}: learn must have 3`);
  if (!Array.isArray(d.sections) || !d.sections.length) errs.push(`${w}: no sections`);
  for (const s of d.sections || []) {
    if (!str(s.h) || !str(s.body)) errs.push(`${w}: section missing h/body`);
    if (s.diagram) {
      if (!VIEWS.includes(s.diagram.view)) errs.push(`${w}: bad diagram view`);
      for (const id of s.diagram.highlight || []) if (!controlIds.includes(id)) errs.push(`${w}: unknown control ${id}`);
    }
    if (s.lcd?.mode && !MODES.includes(s.lcd.mode)) errs.push(`${w}: bad lcd mode`);
  }
  if ((d.videos || []).length > 2) errs.push(`${w}: max 2 videos`);
  for (const v of d.videos || []) {
    if (!/^[\w-]{11}$/.test(v.id || '')) errs.push(`${w}: bad video id ${v.id}`);
    if (!str(v.title) || !['es', 'en'].includes(v.lang)) errs.push(`${w}: bad video meta`);
  }
  const ids = new Set();
  for (const e of d.exercises || []) {
    validateExercise(e, w, errs, new RegExp(`^d${d.n}e\\d+$`));
    if (ids.has(e.id)) errs.push(`${w}: duplicate exercise ${e.id}`); ids.add(e.id);
  }
  if (!d.exercises?.length) errs.push(`${w}: no exercises`);
  if (!Array.isArray(d.quiz) || d.quiz.length !== 3) errs.push(`${w}: quiz must have 3`);
  for (const q of d.quiz || []) {
    if (!str(q.q) || !str(q.why) || !Array.isArray(q.options) || q.options.length < 3 || q.options.length > 4) errs.push(`${w}: bad quiz item`);
    else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) errs.push(`${w}: quiz answer out of range`);
  }
  if (!str(d.badge?.name) || !str(d.badge?.glyph)) errs.push(`${w}: missing badge`);
  return errs;
}

export function validateExpedition(x) {
  const errs = [];
  if (!x || !str(x.intro)) errs.push('expedition: missing intro');
  if (!Array.isArray(x?.challenges) || x.challenges.length !== 6) errs.push('expedition: needs 6 challenges');
  const ids = new Set();
  for (const c of x?.challenges || []) {
    validateExercise(c, 'expedition', errs, /^x[1-6]$/);
    if (ids.has(c.id)) errs.push(`expedition: duplicate ${c.id}`); ids.add(c.id);
  }
  if (!str(x?.cuadros?.intro) || !Array.isArray(x?.cuadros?.steps)) errs.push('expedition: missing cuadros');
  return errs;
}
