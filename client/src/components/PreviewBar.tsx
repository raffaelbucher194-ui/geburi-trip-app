/** Time travel for testing. Only rendered with ?vorschau in the URL. */
import { now } from '@/data/tesla';

const STOPS: [string, string][] = [
  ['2026-12-24T20:00', 'Heiligabend, noch gesperrt'],
  ['2026-12-24T23:59:45', '15 Sekunden vor Mitternacht'],
  ['2026-12-25T09:00', 'Weihnachten, die Fragen'],
  ['2027-01-01T09:00', 'Neujahr'],
  ['2027-01-10T09:00', 'Warten auf Modena'],
  ['2027-01-23T09:00', 'Modena läuft'],
  ['2027-01-27T09:00', 'Wochenende angekündigt'],
  ['2027-02-04T08:00', '30. Geburtstag'],
  ['2027-02-05T12:01', 'Wellness enthüllt'],
  ['2027-02-06T07:31', 'Drop-in enthüllt'],
  ['2027-02-06T13:00', 'Zurück in die Sauna'],
  ['2027-03-01T09:00', 'Warten auf den Mai'],
  ['2027-05-01T10:01', 'Trip-Playlist'],
  ['2027-07-01T09:00', 'Schlüsselübergabe'],
  ['2027-08-01T08:00', 'Die erste grosse Fahrt'],
];

export default function PreviewBar() {
  const selected = new URLSearchParams(window.location.search).get('vorschau') || '2026-12-25T09:00';
  const index = STOPS.findIndex(([value]) => value === selected);
  const go = (value: string) => { window.location.search = `?vorschau=${value}`; };
  const button = 'h-12 w-12 shrink-0 bg-black text-white rounded-sm text-2xl disabled:opacity-30';
  return (
    <>
      <div className="h-32" />
      <div className="fixed inset-x-0 bottom-0 z-[1000] bg-amber-400 text-black p-3" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        <label htmlFor="zeitreise" className="block text-sm font-medium mb-2">
          Vorschau vom {now().toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' })}. Anja sieht diese Leiste nicht.
        </label>
        <div className="flex gap-2">
          <button className={button} aria-label="Voriger Zeitpunkt" disabled={index <= 0} onClick={() => go(STOPS[index - 1][0])}>‹</button>
          <select id="zeitreise" value={selected} onChange={e => go(e.target.value)} className="h-12 flex-1 min-w-0 bg-white text-black rounded-sm px-3 text-base">
            {STOPS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <button className={button} aria-label="Nächster Zeitpunkt" disabled={index === STOPS.length - 1} onClick={() => go(STOPS[index + 1][0])}>›</button>
        </div>
      </div>
    </>
  );
}
