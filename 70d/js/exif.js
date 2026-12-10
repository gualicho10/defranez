// Lectura y normalización de EXIF.
export function classifyFile(file) {
  const n = (file.name || '').toLowerCase(); const t = (file.type || '').toLowerCase();
  if (/\.(cr2|cr3|dng|nef|arw)$/.test(n)) return 'raw';
  if (t === 'image/jpeg' || /\.jpe?g$/.test(n)) return 'jpeg';
  if (t.includes('heic') || t.includes('heif') || /\.hei[cf]$/.test(n)) return 'heic';
  if (t === 'image/png' || /\.png$/.test(n)) return 'png';
  if (t.startsWith('image/')) return 'jpeg';
  return 'other';
}

const MODES = { 0: 'auto', 1: 'M', 2: 'P', 3: 'Av', 4: 'Tv' };

export function normalizeExif(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const exposure = Number(raw.ExposureTime); const fNumber = Number(raw.FNumber);
  if (!exposure || !fNumber) return null;
  const prog = raw.ExposureProgram;
  return {
    fNumber, exposure,
    iso: Number(raw.ISO ?? raw.ISOSpeedRatings ?? raw.PhotographicSensitivity) || 0,
    focal: Number(raw.FocalLength) || 0,
    mode: prog === undefined ? 'auto' : (MODES[prog] ?? 'other'),
    flash: typeof raw.Flash === 'number' ? (raw.Flash & 1) === 1 : /fired/i.test(String(raw.Flash || '')) && !/not fire|did not/i.test(String(raw.Flash)),
    width: Number(raw.ExifImageWidth ?? raw.ImageWidth ?? raw.PixelXDimension) || 0,
    height: Number(raw.ExifImageHeight ?? raw.ImageHeight ?? raw.PixelYDimension) || 0,
    model: String(raw.Model || ''),
    wb: raw.WhiteBalance === undefined ? null : (raw.WhiteBalance === 0 || /auto/i.test(String(raw.WhiteBalance)) ? 'auto' : 'manual'),
  };
}

export async function readExif(file) {
  try {
    const { default: exifr } = await import('https://esm.sh/exifr@7.1.3');
    const raw = await exifr.parse(file, { tiff: true, exif: true, translateValues: false, reviveValues: true });
    return normalizeExif(raw);
  } catch { return null; }
}
