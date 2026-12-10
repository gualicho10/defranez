// Histograma de luminancia sobre píxeles RGBA.
export function analyzeHistogram(data) {
  const n = data.length / 4; if (!n) return { clippedHighlights: 0, crushedShadows: 0, mean: 0 };
  let hi = 0, lo = 0, sum = 0;
  for (let i = 0; i < data.length; i += 4) {
    const y = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    sum += y; if (y >= 250) hi++; else if (y <= 5) lo++;
  }
  return { clippedHighlights: hi / n, crushedShadows: lo / n, mean: sum / n };
}
