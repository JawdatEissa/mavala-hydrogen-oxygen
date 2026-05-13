/**
 * @param {string} handle
 * @returns {string}
 */
export function normalizeHandleForMatch(handle) {
  if (!handle) return '';
  const h = String(handle).toLowerCase();
  if (/^mavala-shade-\d+-.+/.test(h)) {
    return h.replace(/^mavala-shade-\d+-/, 'mavala-shade-');
  }
  return h;
}
