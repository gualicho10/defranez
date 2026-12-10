// "Segunda opinión con Claude": arma el mensaje y lo comparte con la foto.
import { fmtShutter, fmtF, MODE_NAMES } from './format.js';

export function buildClaudePrompt({ exercise, exif, feedback }) {
  const lines = [
    'Hola Claude. Soy principiante aprendiendo fotografía con una Canon EOS 70D y el lente 18-135mm.',
    `Estoy haciendo este ejercicio: "${exercise?.title || ''}" — ${exercise?.brief || ''}`,
  ];
  if (exif) {
    lines.push(`Datos de la foto: ${fmtF(exif.fNumber)} · ${fmtShutter(exif.exposure)} · ISO ${exif.iso} · ${Math.round(exif.focal)} mm · modo ${MODE_NAMES[exif.mode]}${exif.flash ? ' · con flash' : ''}.`);
  } else {
    lines.push('Ojo: no tengo los datos técnicos de la foto, solo la imagen.');
  }
  if (feedback?.good?.length || feedback?.tips?.length) {
    lines.push(`La app del curso me dijo: ${[...(feedback.good || []), ...(feedback.tips || [])].join(' ')}`);
  }
  lines.push('Te adjunto la foto. Dame feedback amable y simple: 1 cosa que funcionó, 2 cosas concretas para mejorar la próxima (composición, luz, momento) y cómo ajustarlo en la cámara. Sin jerga, o explicándola.');
  return lines.join('\n\n');
}

export async function shareToClaude(file, text) {
  try {
    if (file && navigator.canShare?.({ files: [file] })) {
      await navigator.clipboard?.writeText(text).catch(() => {});
      await navigator.share({ files: [file], text });
      return 'shared';
    }
  } catch (e) { if (e?.name === 'AbortError') return 'cancelled'; }
  await navigator.clipboard?.writeText(text);
  window.open('https://claude.ai/new', '_blank', 'noopener');
  return 'copied';
}
