// IDs de controles presentes en un SVG.
export const listSvgIds = svg => [...svg.matchAll(/id="(ctl-[\w-]+)"/g)].map(m => m[1]);
