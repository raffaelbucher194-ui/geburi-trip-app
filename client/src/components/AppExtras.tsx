/** Home-screen install hint and calendar reminders, shown once the surprise is open */
import { BellRing, Smartphone } from 'lucide-react';

const isInstalled = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;

export default function AppExtras() {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      <div className="chalk-board rounded-sm p-5">
        <h3 className="font-display text-2xl flex items-center gap-2 mb-1"><BellRing className="w-5 h-5 text-[#FF3B30]" /> Keinen Halt verpassen</h3>
        <p className="text-sm text-muted-foreground mb-4">Dein Kalender meldet sich, sobald sich etwas öffnet. Verraten wird nichts.</p>
        <a href="/erinnerungen.ics" className="relative z-10 min-h-12 flex items-center justify-center bg-[#FF3B30] text-white rounded-sm font-display text-xl">Erinnerungen hinzufügen</a>
      </div>
      {!isInstalled() && (
        <div className="chalk-board rounded-sm p-5">
          <h3 className="font-display text-2xl flex items-center gap-2 mb-1"><Smartphone className="w-5 h-5 text-[#FF3B30]" /> Als App aufs iPhone</h3>
          <ol className="text-sm text-muted-foreground list-decimal pl-5 space-y-1">
            <li>Diese Seite in Safari öffnen</li>
            <li>Auf «Teilen» tippen</li>
            <li>«Zum Home-Bildschirm» wählen</li>
          </ol>
        </div>
      )}
    </div>
  );
}
