// Lee el token del curso desde ?k= y lo recuerda en storage.
const VALID = /^[0-9a-f]{32}$/;

export function readToken(url, storage, key = 'curso70d.token') {
  const u = new URL(url);
  const k = u.searchParams.get('k');
  if (k !== null) {
    u.searchParams.delete('k');
    const cleanUrl = u.toString();
    if (!VALID.test(k)) return { token: null, cleanUrl };
    storage.setItem(key, k);
    return { token: k, cleanUrl };
  }
  const stored = storage.getItem(key);
  return { token: stored && VALID.test(stored) ? stored : null, cleanUrl: u.toString() };
}
