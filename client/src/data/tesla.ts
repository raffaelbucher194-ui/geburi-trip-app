/**
 * State of the Christmas surprise.
 * Add ?vorschau to the URL to test it before the unlock date. Preview stores nothing.
 */
export const TESLA_UNLOCK = new Date('2026-12-25T00:00:00');

const KEY = 'tesla-reveal';
const NAME_KEY = 'tesla-name';
export const isPreview = new URLSearchParams(window.location.search).has('vorschau');
let revealed = false;

function read(key: string): string {
  if (isPreview) return '';
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
}
function write(key: string, value: string) {
  if (isPreview) return;
  try { localStorage.setItem(key, value); } catch { /* private mode: keep in memory only */ }
}

// The home-screen app on iPhone has its own storage. ?gesehen carries the state over when she installs it.
if (new URLSearchParams(window.location.search).has('gesehen')) write(KEY, '1');
revealed = read(KEY) === '1';
if (revealed) window.history.replaceState(null, '', '/?gesehen');

export const isTeslaUnlocked = () => isPreview || new Date() >= TESLA_UNLOCK;
export const isTeslaRevealed = () => revealed;
export function markTeslaRevealed() {
  revealed = true;
  write(KEY, '1');
  if (!isPreview) window.history.replaceState(null, '', '/?gesehen');
}
export const getCarName = () => read(NAME_KEY);
export const setCarName = (name: string) => write(NAME_KEY, name);
