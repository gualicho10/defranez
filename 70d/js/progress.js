// Modelo de progreso del curso (puro, inmutable).
export const emptyProgress = () => ({ v: 1, onboarded: false, days: {}, badges: [] });

const clone = p => JSON.parse(JSON.stringify(p || emptyProgress()));
const dayOf = (p, n) => (p.days[n] ||= { exercises: {}, quiz: {} });

export function isDayComplete(p, dayDef) {
  const d = p?.days?.[dayDef.n];
  if (!d) return false;
  return dayDef.exercises.every(e => d.exercises?.[e.id]?.done)
    && dayDef.quiz.every((_, i) => d.quiz?.[i] !== undefined);
}
export const isDayUnlocked = (p, n) => n === 1 || !!p?.days?.[n - 1]?.completedAt;

export function markExercise(p, n, exerciseId, photoId) {
  const q = clone(p); const d = dayOf(q, n);
  const e = (d.exercises[exerciseId] ||= { done: true, photoIds: [] });
  e.done = true; e.photoIds ||= [];
  if (photoId && !e.photoIds.includes(photoId)) e.photoIds.push(photoId);
  return q;
}
export function answerQuiz(p, n, qi, choice) {
  const q = clone(p); dayOf(q, n).quiz[qi] = choice; return q;
}
export function markRead(p, n) { const q = clone(p); dayOf(q, n).read = true; return q; }

export function completeDayIfReady(p, dayDef, now) {
  if (!isDayComplete(p, dayDef) || p.days[dayDef.n].completedAt) return p;
  const q = clone(p); const iso = now.toISOString();
  q.days[dayDef.n].completedAt = iso;
  if (!q.badges.includes('day-' + dayDef.n)) q.badges.push('day-' + dayDef.n);
  if (dayDef.n === 10) q.day10CompletedAt = iso;
  return q;
}

export function unlockedChallenges(p, now, total = 6, everyDays = 2) {
  if (!p?.day10CompletedAt) return 0;
  const days = (now - Date.parse(p.day10CompletedAt)) / 86400e3;
  if (!Number.isFinite(days)) return 0;
  return Math.max(0, Math.min(total, 1 + Math.floor(days / everyDays)));
}

const earliest = (a, b) => (!a ? b : !b ? a : (a < b ? a : b));
export function mergeProgress(a, b) {
  const A = { ...emptyProgress(), ...(a || {}) }, B = { ...emptyProgress(), ...(b || {}) };
  const m = { v: 1, onboarded: !!(A.onboarded || B.onboarded), days: {}, badges: [...new Set([...(A.badges || []), ...(B.badges || [])])] };
  const d10 = earliest(A.day10CompletedAt, B.day10CompletedAt); if (d10) m.day10CompletedAt = d10;
  const cu = A.cuadros?.sentAt || B.cuadros?.sentAt ? { sentAt: earliest(A.cuadros?.sentAt, B.cuadros?.sentAt) } : null;
  if (cu) m.cuadros = cu;
  for (const n of new Set([...Object.keys(A.days || {}), ...Object.keys(B.days || {})])) {
    const x = A.days?.[n] || {}, y = B.days?.[n] || {};
    const ex = {};
    for (const id of new Set([...Object.keys(x.exercises || {}), ...Object.keys(y.exercises || {})])) {
      const ids = [...new Set([...(x.exercises?.[id]?.photoIds || []), ...(y.exercises?.[id]?.photoIds || [])])];
      ex[id] = { done: true, photoIds: ids };
    }
    const d = { exercises: ex, quiz: { ...(y.quiz || {}), ...(x.quiz || {}) } };
    if (x.read || y.read) d.read = true;
    const c = earliest(x.completedAt, y.completedAt); if (c) d.completedAt = c;
    const r = !x.rating ? y.rating : !y.rating ? x.rating : (x.rating.at >= y.rating.at ? x.rating : y.rating);
    if (r) d.rating = r;
    m.days[n] = d;
  }
  return m;
}

/** Próximo paso del curso: primer día sin completar y qué parte le falta. */
export function nextStep(p, dayDefs) {
  const days = p?.days || {};
  const started = Object.values(days).some(d => d.read || d.completedAt || Object.keys(d.exercises || {}).length);
  const d = dayDefs.find(x => !days[x.n]?.completedAt);
  if (!d) return { n: null, step: null, started: true };
  const st = days[d.n] || {};
  const exDone = d.exercises.every(e => st.exercises?.[e.id]?.done);
  const step = exDone ? 'quiz' : st.read ? 'out' : 'read';
  return { n: d.n, step, started };
}

/** Opinión del día: 1–5 y un comentario corto para Eze. */
export function rateDay(p, n, { stars, comment = '' }, now) {
  const q = structuredClone(p); q.days ||= {}; q.days[n] ||= {};
  q.days[n].rating = { stars: Math.max(1, Math.min(5, Math.round(+stars || 1))), comment: String(comment).trim().slice(0, 600), at: now.toISOString() };
  return q;
}

/** Marca completos todos los días listos (p. ej. ejercicios en un equipo y quiz en otro). */
export function completeAllReady(p, dayDefs, now) {
  return dayDefs.reduce((q, d) => completeDayIfReady(q, d, now), p);
}
