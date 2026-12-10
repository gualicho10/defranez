// Textos de UI. v1: español.
let strings = {};
export function setStrings(s) { strings = s; }
export function t(key, vars) {
  const s = strings[key];
  if (s === undefined) { console.warn('[i18n] falta', key); return key; }
  return vars ? s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? '')) : s;
}
