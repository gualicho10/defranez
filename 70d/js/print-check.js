// ¿Sirve esta foto para imprimir en grande (50×70 cm)?
import { shakeLimit } from './feedback.js';
import { fmtShutter } from './format.js';

export const MIN_SHORT_SIDE = 3000;

export function checkPrint(exif, hist, pixel) {
  const w = pixel?.width || exif?.width || 0, h = pixel?.height || exif?.height || 0;
  const short = Math.min(w, h);
  const items = [];
  items.push({ key: 'resolution', ok: short >= MIN_SHORT_SIDE,
    text: short >= MIN_SHORT_SIDE ? `Resolución de sobra (${w}×${h}).`
      : short ? `Resolución baja (${w}×${h}): subí el original de la cámara, no una copia achicada.` : 'No sé la resolución: subí el original.' });
  if (exif) {
    const iso = exif.iso;
    items.push({ key: 'iso', ok: iso <= 1600,
      text: iso <= 400 ? `ISO ${iso}: textura limpia.` : iso <= 800 ? `ISO ${iso}: bien.` : iso <= 1600 ? `ISO ${iso}: algo de granito en grande; se ve bien a distancia.` : `ISO ${iso}: mucho granito para imprimir en grande.` });
    const shaky = exif.exposure > shakeLimit(exif.focal);
    items.push({ key: 'sharpness', ok: !shaky,
      text: shaky ? `${fmtShutter(exif.exposure)} a ${Math.round(exif.focal)} mm: riesgo de foto movida. Mirala con zoom al 100%.` : 'Velocidad segura: debería estar nítida.' });
  }
  if (hist) {
    const blown = hist.clippedHighlights > 0.02;
    items.push({ key: 'highlights', ok: !blown, text: blown ? 'Hay zonas quemadas: en papel se ven como blanco sin detalle.' : 'Las luces tienen detalle.' });
  }
  items.push({ key: 'orientation', ok: true, text: w >= h ? 'Horizontal.' : 'Vertical.' });
  const fail = items.some(i => !i.ok);
  const verdict = fail ? 'risky' : (exif && exif.iso <= 400 ? 'great' : 'ok');
  return { verdict, items };
}

const orient = e => ((e.width || 0) >= (e.height || 0) ? 'h' : 'v');
export function pairTips(a, b) {
  const tips = [];
  tips.push(orient(a) === orient(b)
    ? 'Misma orientación: van a quedar parejas una al lado de la otra.'
    : 'Tienen distinta orientación (una horizontal y otra vertical). Para un par, conviene que coincidan.');
  if (a.focal && b.focal) {
    const r = Math.max(a.focal, b.focal) / Math.min(a.focal, b.focal);
    tips.push(r < 2 ? 'Usaste zooms parecidos: la perspectiva conversa entre las dos.'
      : 'Una es más abierta y la otra más cerrada: funciona si una es el paisaje y la otra un detalle de ese lugar.');
  }
  tips.push('Miralas juntas en chiquito: si los colores se llevan bien, el par funciona.');
  return tips.slice(0, 3);
}
