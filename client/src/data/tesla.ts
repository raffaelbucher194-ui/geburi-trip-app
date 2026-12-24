/**
 * State of the Christmas surprise.
 * Add ?vorschau to the URL to test every stop with the time-travel bar. Preview stores nothing.
 */
export const TESLA_UNLOCK = new Date('2026-12-25T00:00:00');

const KEY = 'tesla-reveal';
const NAME_KEY = 'tesla-name';
const params = new URLSearchParams(window.location.search);
export const isPreview = params.has('vorschau');

// Preview clock: ?vorschau=2027-02-05T12:00 starts at that moment and keeps ticking
const previewStart = new Date(params.get('vorschau') || '2026-12-25T09:00');
const offset = isPreview && !isNaN(previewStart.getTime()) ? previewStart.getTime() - Date.now() : 0;
export const now = () => new Date(Date.now() + offset);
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
if (params.has('gesehen')) write(KEY, '1');
revealed = isPreview ? now() >= new Date('2026-12-26T00:00:00') : read(KEY) === '1';
if (revealed && !isPreview) window.history.replaceState(null, '', '/?gesehen');

export const isTeslaUnlocked = () => now() >= TESLA_UNLOCK;
export const isTeslaRevealed = () => revealed;
export function markTeslaRevealed() {
  revealed = true;
  write(KEY, '1');
  if (!isPreview) window.history.replaceState(null, '', '/?gesehen');
}
export const getCarName = () => read(NAME_KEY);
export const setCarName = (name: string) => write(NAME_KEY, name);
