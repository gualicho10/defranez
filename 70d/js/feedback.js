// Reglas de feedback sobre EXIF + histograma. Devuelve frases en español.
import phrases from '../content/es/feedback.js';
import { fmtShutter, fmtF, MODE_NAMES } from './format.js';

const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? ''));
export const safeShutter = focal => 1 / Math.max(1, (focal || 50) * 1.6);   // sin IS
export const shakeLimit = focal => safeShutter(focal) * 8;                    // con IS (3 pasos)

export function evaluatePhoto(exif, target = {}, hist) {
  if (!exif) return { status: 'noexif', good: [], tips: [] };
  const v = { f: fmtF(exif.fNumber), s: fmtShutter(exif.exposure), iso: exif.iso, focal: Math.round(exif.focal), mode: MODE_NAMES[exif.mode] };
  const P = phrases; const good = []; const tips = [];
  const kind = target.kind;

  if (target.mode?.length) {
    if (target.mode.includes(exif.mode)) good.push(fill(P.good.mode, v));
    else tips.push(fill(P.tips.mode, { ...v, want: target.mode.map(m => MODE_NAMES[m]).join(' o '), got: MODE_NAMES[exif.mode] }));
  }
  const moving = kind === 'motion';
  if (!moving && exif.exposure > shakeLimit(exif.focal)) {
    tips.push(fill(P.tips.shake, { ...v, safe: fmtShutter(safeShutter(exif.focal)) }));
  } else if (!moving && exif.focal && exif.exposure <= safeShutter(exif.focal) && kind !== 'freeze') good.push(P.good.steady);

  if (target.fMax && exif.fNumber > target.fMax + 0.05) tips.push(fill(P.tips.openUp, v));
  else if (target.fMax && kind === 'blurBg') good.unshift(fill(P.good.blurBg, v));
  if (target.fMin && exif.fNumber < target.fMin - 0.05) tips.push(fill(P.tips.closeDown, v));
  else if (target.fMin && (kind === 'landscape' || kind === 'allSharp')) good.unshift(fill(P.good.allSharp, v));

  if (target.shutterMax && exif.exposure > target.shutterMax * 1.05) tips.push(fill(P.tips.faster, { ...v, want: fmtShutter(target.shutterMax) }));
  else if (target.shutterMax && kind === 'freeze') good.unshift(fill(P.good.freeze, v));
  if (target.shutterMin && exif.exposure < target.shutterMin * 0.95) tips.push(fill(P.tips.slower, { ...v, want: fmtShutter(target.shutterMin) }));
  else if (target.shutterMin && moving) good.unshift(fill(P.good.motion, v));

  const isoMax = target.isoMax ?? 3200;
  if (exif.iso > isoMax) tips.push(fill(P.tips.iso, { ...v, max: isoMax }));
  else if (exif.iso && exif.iso <= 200) good.push(fill(P.good.lowIso, v));

  if (target.noFlash) { if (exif.flash) tips.push(P.tips.flash); else good.push(P.good.noFlash); }

  if (hist) {
    if (hist.clippedHighlights > 0.05) tips.push(P.tips.highlights);
    if (hist.crushedShadows > 0.10) tips.push(P.tips.shadows);
  }
  if (!good.length) {
    const g = P.good.generic; good.push(g[Math.round(exif.exposure * 1e4 + exif.iso) % g.length]);
  }
  return { status: 'ok', good: good.slice(0, 2), tips: tips.slice(0, 2) };
}

export const noExifMessage = () => phrases.noexif;
