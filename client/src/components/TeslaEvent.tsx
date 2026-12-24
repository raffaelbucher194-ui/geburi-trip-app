/**
 * Christmas surprise: a harmless "should we buy the car?" check that ends in the reveal.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import confetti from 'canvas-confetti';
import { Car, ChevronRight, Gift, Lock, RotateCcw } from 'lucide-react';
import { getCarName, markTeslaRevealed, setCarName } from '@/data/tesla';
import carSvg from '@/assets/reveal.svg?raw';

const QUESTIONS: { q: string; options: [string, string][] }[] = [
  { q: 'Wofür brauchen wir das Auto am meisten?', options: [
    ['Einkaufen', 'Notiert. Glaubt zwar niemand, aber notiert.'],
    ['Arbeitsweg', 'Sehr vernünftig. Fast schon verdächtig.'],
    ['Wettkämpfe, die wir «Ferien» nennen', 'Endlich ist jemand ehrlich.'],
  ] },
  { q: 'Wie oft haben wir in den letzten drei Jahren deinen Geburtstag in Modena verbracht?', options: [
    ['Einmal', 'Knapp daneben. Es waren drei von drei.'],
    ['Zweimal', 'Fast. Es waren drei von drei.'],
    ['Jedes einzelne Mal', 'Richtig. Andere bekommen Kuchen, du bekommst Burpees.'],
  ] },
  { q: 'Roadtrip nach Wien, Austrian Throwdown. Was muss zwingend in den Kofferraum?', options: [
    ['Schuhe, Grips, Gurt', 'Profi. Kofferraumvolumen: ausreichend.'],
    ['Snacks', 'Korrekte Priorität. Kofferraumvolumen: knapp.'],
    ['Alles, plus Foamroller', 'Wie immer also. Kofferraumvolumen: wir werden sehen.'],
  ] },
  { q: 'Madrid, Fall Series. Wer hat am meisten gelitten?', options: [
    ['Ich, Anja', 'Und trotzdem willst du jedes Mal wieder hin.'],
    ['Du', 'Danke. Endlich sieht es jemand.'],
    ['Michi', 'Er kann sich hier nicht wehren. Zählt also.'],
  ] },
  { q: 'Wer bestimmt unterwegs die Musik?', options: [
    ['Ich, Anja', 'So steht es ab jetzt im Protokoll.'],
    ['Du', 'Mutig. Das Protokoll wird dich daran erinnern.'],
    ['Wer das letzte Workout gewonnen hat', 'Das gibt Diskussionen bis Modena.'],
  ] },
  { q: 'Letzte Frage, rein fürs Formular: Wer wird als Halter eingetragen?', options: [
    ['Du', 'Hmm. Das System meldet einen Widerspruch.'],
    ['Wir beide', 'Schöner Gedanke. Das System meldet trotzdem einen Widerspruch.'],
    ['Müssen wir noch besprechen', 'Müssen wir nicht. Das ist schon entschieden.'],
  ] },
];

const primary = 'w-full min-h-14 bg-[#FF3B30] text-white rounded-sm font-display text-2xl tracking-wide px-6 py-3';

function Overlay({ children, className = '' }: { children: ReactNode; className?: string }) {
  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = before; };
  }, []);
  return createPortal(
    <div role="dialog" aria-modal="true" className={`fixed inset-0 z-[2000] overflow-y-auto bg-background text-foreground ${className}`}>
      {children}
    </div>,
    document.body,
  );
}

export function TeslaReveal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  useEffect(() => {
    const timers = 'Anja'.split('').map((_, i) => setTimeout(() => {
      setName('Anja'.slice(0, i + 1));
      if (i === 3) {
        const colors = ['#FF3B30', '#FFFFFF', '#FFB37A'];
        confetti({ particleCount: 140, spread: 100, startVelocity: 48, origin: { y: 0.4 }, colors, zIndex: 3000, disableForReducedMotion: true });
      }
    }, 1300 + i * 480));
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <Overlay>
      <div className="tesla-reveal pt-10 text-center overflow-hidden">
        <p className="text-lg font-medium">Halterin:</p>
        <h1 aria-label="Anja" className="font-display leading-none" style={{ fontSize: 'clamp(110px, 38vw, 220px)', minHeight: '1em' }}>{name}</h1>
        <div dangerouslySetInnerHTML={{ __html: carSvg }} />
      </div>
      <div className="max-w-xl mx-auto px-5 py-10 space-y-4 text-lg">
        <h2 className="font-display text-4xl leading-none">Wir kaufen ihn. Und er gehört dir.</h2>
        <p>Der Tesla Model 3 ist mein Weihnachtsgeschenk an dich. Im Juli 2027 bekommst du den Schlüssel.</p>
        <p>Dreimal Modena an deinem Geburtstag, Wien, zweimal Madrid: Unsere besten Ferien haben immer mit einer Sporttasche angefangen. Die nächsten fangen mit deinem Auto an.</p>
        <p>Frohe Weihnachten, Anja. Ich liebe dich.</p>
        <p className="text-muted-foreground">Bis zur Übergabe gibt es Zwischenstopps. Du kennst das Spiel: Du siehst immer nur den nächsten.</p>
        <button className={primary} onClick={onClose}>Zum nächsten Halt</button>
      </div>
    </Overlay>
  );
}

function Check({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const finished = step >= QUESTIONS.length;
  const answered = step + (picked === null ? 0 : 1);
  const charge = Math.max(4, Math.round(4 + (96 * answered) / QUESTIONS.length));
  const current = QUESTIONS[step];
  return (
    <Overlay>
      <div className="min-h-full max-w-xl mx-auto px-5 py-7 flex flex-col gap-6">
        <div className="flex items-center gap-3 font-medium tabular-nums">
          <div className="flex-1 h-8 p-1 border-2 border-foreground rounded-sm">
            <div className="h-full bg-emerald-500 transition-[width] duration-700" style={{ width: `${charge}%` }} />
          </div>
          <span className="w-14 text-right">{charge} %</span>
        </div>
        {finished ? (
          <>
            <h2 className="font-display text-5xl leading-none">Auswertung abgeschlossen</h2>
            <p className="text-lg text-foreground/80">Alle Antworten sind geprüft. Der Entscheid ist eindeutig.</p>
            <button className={`${primary} mt-auto`} onClick={onFinish}>Entscheid anzeigen</button>
          </>
        ) : (
          <>
            <p className="text-muted-foreground">Frage {step + 1} von {QUESTIONS.length}</p>
            <h2 className="font-display text-4xl leading-none">{current.q}</h2>
            <div className="grid gap-3">
              {current.options.map(([label], i) => (
                <button key={label} disabled={picked !== null} aria-pressed={picked === i} onClick={() => setPicked(i)}
                  className={`min-h-14 px-4 py-3 text-left text-lg rounded-sm border-2 ${picked === i ? 'bg-foreground text-background border-foreground' : 'bg-secondary border-border'} ${picked !== null && picked !== i ? 'opacity-40' : ''}`}>
                  {label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="text-xl font-medium min-h-14">{picked !== null && current.options[picked][1]}</p>
            {picked !== null && (
              <button className={`${primary} mt-auto`} onClick={() => { setStep(step + 1); setPicked(null); }}>
                {step + 1 < QUESTIONS.length ? 'Weiter' : 'Auswerten'}
              </button>
            )}
          </>
        )}
      </div>
    </Overlay>
  );
}

export default function TeslaEvent({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'card' | 'check' | 'reveal'>('card');
  return (
    <>
      <div className="chalk-board rounded-sm p-5 sm:p-8 glow-red">
        <div className="flex items-center gap-2 mb-4 text-[#FF3B30] font-medium">
          <ChevronRight className="w-5 h-5" /> Neues Event freigeschaltet
        </div>
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-[#FF3B30]/20 rounded-sm"><Car className="w-8 h-8 text-[#FF3B30]" /></div>
          <div>
            <h3 className="font-display text-3xl leading-none mb-2">Kaufen wir den Tesla?</h3>
            <p className="text-foreground/70">Vor dem nächsten Trip müssen wir das klären. Sechs kurze Fragen, dann steht der Entscheid fest.</p>
          </div>
        </div>
        <button className={primary} onClick={() => setPhase('check')}>Fragen starten</button>
      </div>
      {phase === 'check' && <Check onFinish={() => setPhase('reveal')} />}
      {phase === 'reveal' && <TeslaReveal onClose={() => { markTeslaRevealed(); onDone(); window.scrollTo(0, 0); }} />}
    </>
  );
}

export function CarName({ onReplay }: { onReplay: () => void }) {
  const [name, setName] = useState(getCarName);
  return (
    <div className="chalk-board rounded-sm p-5 mt-6">
      <label htmlFor="car-name" className="font-display text-2xl block mb-1">Wie heisst dein Tesla?</label>
      <p className="text-sm text-muted-foreground mb-3">Du bist die Halterin, du entscheidest.</p>
      <input id="car-name" value={name} maxLength={30} autoComplete="off" placeholder="Name des Autos"
        onChange={e => { setName(e.target.value); setCarName(e.target.value); }}
        className="w-full h-12 px-3 bg-background border-2 border-border rounded-sm text-base" />
      <button onClick={onReplay} className="mt-3 min-h-11 inline-flex items-center gap-2 text-sm text-muted-foreground">
        <RotateCcw className="w-4 h-4" /> Enthüllung nochmals ansehen
      </button>
    </div>
  );
}

export function ChristmasTeaser() {
  return (
    <div className="chalk-board rounded-sm p-5 sm:p-8 glow-red">
      <div className="flex items-center gap-2 mb-4 text-amber-400 font-medium"><Lock className="w-4 h-4" /> Noch geheim</div>
      <div className="flex items-start gap-4">
        <div className="p-3 bg-[#FF3B30]/20 rounded-sm"><Gift className="w-8 h-8 text-[#FF3B30]" /></div>
        <div>
          <h3 className="font-display text-3xl leading-none mb-2">Dein Geschenk wartet</h3>
          <p className="text-foreground/70">Öffnet sich am 25. Dezember. Bis dahin hilft auch Schütteln nicht.</p>
        </div>
      </div>
    </div>
  );
}
