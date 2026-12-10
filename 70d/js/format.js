// Formatos de datos técnicos.
export function fmtShutter(sec) {
  if (!sec || sec <= 0) return '—';
  if (sec >= 1) return `${+sec.toFixed(1)} s`.replace('.0 s', ' s');
  return `1/${Math.round(1 / sec)} s`;
}
export const fmtF = f => (f ? `f/${+f.toFixed(1)}` : '—');
export const MODE_NAMES = { auto: 'Automático', P: 'P', Av: 'Av', Tv: 'Tv', M: 'M', other: 'otro modo' };
