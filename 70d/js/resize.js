// Redimensiona una imagen en el navegador (respeta la orientación EXIF).
export async function resizeImage(file, maxSide = 2000, quality = 0.85) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(bmp, 0, 0, w, h);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', quality));
  // muestra chica para histograma
  const s = Math.min(1, 256 / Math.max(w, h)); const sc = document.createElement('canvas');
  sc.width = Math.max(1, Math.round(w * s)); sc.height = Math.max(1, Math.round(h * s));
  sc.getContext('2d').drawImage(c, 0, 0, sc.width, sc.height);
  const pixels = sc.getContext('2d').getImageData(0, 0, sc.width, sc.height).data;
  bmp.close?.();
  c.width = c.height = 0; sc.width = sc.height = 0; // libera memoria de canvas en iPhone
  if (!blob) throw Object.assign(new Error('resize_failed'), { code: 'resize' });
  return { blob, width: w, height: h, origWidth: Math.round(w / scale), origHeight: Math.round(h / scale), pixels };
}
