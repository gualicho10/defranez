// Acceso a Supabase: RPC curso70d_* y Edge Function curso70d (Storage).
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';
import { SUPABASE_URL, SUPABASE_ANON, BUCKET } from './config.js';

const sb = createClient(SUPABASE_URL, SUPABASE_ANON, { auth: { persistSession: false } });

async function rpc(fn, args) {
  const { data, error } = await sb.rpc(fn, args);
  if (error) { const e = new Error(error.message); e.code = error.message; throw e; }
  return data;
}
async function fn(body) {
  const r = await fetch(`${SUPABASE_URL}/functions/v1/curso70d`, {
    method: 'POST', headers: { 'content-type': 'application/json', apikey: SUPABASE_ANON },
    body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'http_' + r.status);
  return j;
}

export const getState = token => rpc('curso70d_get_state', { p_token: token });
export const saveState = (token, progress) => rpc('curso70d_save_state', { p_token: token, p_progress: progress });
export const addPhoto = (token, photo) => rpc('curso70d_add_photo', { p_token: token, p_photo: photo });
export const listPhotos = token => rpc('curso70d_list_photos', { p_token: token });
export const setCandidate = (token, id, value, note = null) =>
  rpc('curso70d_set_candidate', { p_token: token, p_photo_id: id, p_value: value, p_note: note });
export const adminOverview = token => rpc('curso70d_admin_overview', { p_token: token });

export async function uploadBlob(token, path, blob) {
  const { token: upTok } = await fn({ token, action: 'upload-url', path });
  const { error } = await sb.storage.from(BUCKET).uploadToSignedUrl(path, upTok, blob, { contentType: blob.type || 'image/jpeg', upsert: true });
  if (error) throw new Error(error.message);
  return path;
}
const urlCache = new Map();
export async function readUrls(token, paths) {
  const now = Date.now(); const out = {}; const need = [];
  for (const p of paths) { const c = urlCache.get(p); if (c && c.exp > now) out[p] = c.url; else need.push(p); }
  if (need.length) {
    const { urls } = await fn({ token, action: 'read-urls', paths: need });
    for (const [p, u] of Object.entries(urls)) { urlCache.set(p, { url: u, exp: now + 50 * 60e3 }); out[p] = u; }
  }
  return out;
}
