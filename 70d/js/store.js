// Persistencia local: progreso en localStorage, cola de fotos en IndexedDB.
import { get, set } from 'https://esm.sh/idb-keyval@6.2.1';
const PKEY = 'curso70d.progress';
export const loadLocal = () => { try { return JSON.parse(localStorage.getItem(PKEY)); } catch { return null; } };
export const saveLocal = p => localStorage.setItem(PKEY, JSON.stringify(p));
export const queueStore = { get: () => get('curso70d.queue'), set: v => set('curso70d.queue', v) };
export const photoCache = { get: id => get('curso70d.ph.' + id), set: (id, v) => set('curso70d.ph.' + id, v) };
