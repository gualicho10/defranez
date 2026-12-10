// Iconos de línea dibujados a mano (grilla 24). Trazo = currentColor.
const P = {
  // navegación
  home: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2"/><path d="M12 1.8v3.4M12 18.8v3.4M1.8 12h3.4M18.8 12h3.4"/>',
  course: '<path d="M3 5.5c3-1.2 6-1.2 9 .8 3-2 6-2 9-.8v13c-3-1.2-6-1.2-9 .8-3-2-6-2-9-.8z"/><path d="M12 6.3v13"/>',
  toc: '<path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><circle cx="4.2" cy="6.5" r="1.1" fill="currentColor"/><circle cx="4.2" cy="12" r="1.1" fill="currentColor"/><circle cx="4.2" cy="17.5" r="1.1" fill="currentColor"/>',
  logbook: '<rect x="3" y="3" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1"/><path d="M13.5 21l3.2-4.2 2.2 2.6 2.1-1.6"/>',
  expedition: '<path d="M1.8 20.5l7.4-12.5 4.2 6.8 2.6-3.6 6.2 9.3z"/><path d="M7.4 11l1.8 1.4 1.6-1.6"/><path d="M15 3.2v4.4M15 3.4l3.8 1.1-3.8 1.1"/>',
  cuadros: '<rect x="2.5" y="4.5" width="8.5" height="11" rx=".6"/><rect x="13" y="8.5" width="8.5" height="11" rx=".6"/><path d="M4.8 13l2.2-2.6 2.2 2.6M15.3 17l2.2-2.6 2.2 2.6"/>',
  settings: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><path d="M12 3.5v3.6"/><path d="M12 1.2v1.6" stroke-width="2.4"/>',
  // medallas
  shutter: '<rect x="2.5" y="7" width="19" height="13" rx="2.5"/><path d="M8 7l1.6-2.6h4.8L16 7"/><circle cx="12" cy="13.4" r="4"/><circle cx="12" cy="13.4" r="1.4" fill="currentColor"/><path d="M18 9.6h1.2"/>',
  focus: '<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"/><rect x="9" y="9" width="6" height="6"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',
  light: '<circle cx="12" cy="12" r="4.4"/><path d="M12 1.6v3M12 19.4v3M1.6 12h3M19.4 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',
  aperture: '<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5l3.6 7.3M21.4 10.6l-8.1 1.2M17.8 19.6l-5.6-5.9M6.6 19.8l1.4-8M2.6 10.4l7.2 3.8M8.6 3.2l-.6 8.2"/><path d="M9.8 9.6l4.6-.4 1.8 4.2-3.1 3-4-2.2z" fill="currentColor" stroke="none" opacity=".25"/>',
  time: '<circle cx="12" cy="13.5" r="8"/><path d="M12 13.5V8.6M12 13.5l3.4 2"/><path d="M9.6 2.5h4.8M12 2.5v3M19.2 5.8l1.6 1.6"/>',
  portrait: '<rect x="3.5" y="2.5" width="17" height="19" rx="1"/><circle cx="12" cy="9.8" r="3.3"/><path d="M6.4 21.5c.7-4 2.9-6.2 5.6-6.2s4.9 2.2 5.6 6.2"/>',
  palette: '<path d="M12 2.6C6.5 2.6 2.6 6.6 2.6 11.6c0 4.8 3.6 8.8 8.4 8.8 1.6 0 2.3-1 1.8-2.3-.6-1.5.2-2.8 1.8-2.8h2.3c2.6 0 4.5-1.8 4.5-4.4 0-4.6-4.2-8.3-9.4-8.3z"/><circle cx="7.4" cy="11" r="1.3" fill="currentColor"/><circle cx="10" cy="6.9" r="1.3" fill="currentColor"/><circle cx="15" cy="7" r="1.3" fill="currentColor"/>',
  golden: '<path d="M1.6 17h20.8M4.5 20.6h15"/><path d="M6 17a6 6 0 0 1 12 0"/><path d="M12 5.4v2.4M5.2 8.6l1.7 1.6M18.8 8.6l-1.7 1.6M2.2 13.4h2.4M19.4 13.4h2.4"/>',
  wide: '<path d="M1.6 18.5l5.6-8.4 3.6 5 3.4-6.8 8.2 10.2z"/><path d="M2.6 5.6c6-2.6 12.8-2.6 18.8 0"/><path d="M2.6 5.6l1.8-1.4M2.6 5.6l1.8 1.3M21.4 5.6l-1.8-1.4M21.4 5.6l-1.8 1.3"/>',
  grad: '<path d="M12 2.6l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4L12 17.2l-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/>'
};

export const BADGE_ICONS = ['shutter', 'focus', 'light', 'aperture', 'time', 'portrait', 'palette', 'golden', 'wide', 'grad'];

export function icon(name, cls = 'ic') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;
}
