export const identityLabel = p => p?.displayName || p?.person || p?.id || '';
export const identityMessage = p => p?.displayNameMessage || '';
export const identityTitle = p => [identityLabel(p), identityMessage(p)].filter(Boolean).join(' · ');
export function identityHTML(p, esc) { return esc(identityLabel(p)) + (identityMessage(p) ? ` <small class="identity-status">${esc(identityMessage(p))}</small>` : ''); }
const key = 'psure.internal.english-names.v061';
export function readPresentationMode(meta, storage = globalThis.sessionStorage) { if (!meta.displayNamesAvailable) return false; try { const saved = storage.getItem(key); if (saved === '0' || saved === '1') return saved === '1'; } catch { } return !!meta.internalPresentationMode; }
export function savePresentationMode(enabled, storage = globalThis.sessionStorage) { try { storage.setItem(key, enabled ? '1' : '0'); } catch { } }
