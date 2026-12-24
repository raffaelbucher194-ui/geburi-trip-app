/**
 * Past stops: this year's stops as a short list, the 2026 trip as one compact archive card.
 */
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { events2027, getDisplayEvent, getPastEvents, type TripEvent } from '@/data/tripData';

const is2027 = (event: TripEvent) => events2027.some(e => e.id === event.id);
const day = (event: TripEvent) => event.dateLabel ?? event.date.toLocaleDateString('de-CH', { weekday: 'short', day: 'numeric', month: 'numeric' });

function List({ events }: { events: TripEvent[] }) {
  return (
    <ul className="divide-y divide-border">
      {events.map(event => (
        <li key={event.id} className="py-3 flex flex-wrap justify-between gap-x-4">
          <span>{event.title}</span>
          <span className="text-sm text-muted-foreground">{day(event)}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PastEvents() {
  const past = getPastEvents().map(getDisplayEvent);
  const recent = past.filter(is2027).reverse();
  // Workdays, packing, drives and everyday meals are not worth remembering
  const archive = past.filter(e => !is2027(e) && !['work', 'free', 'travel'].includes(e.type)
    && !['Mittagessen', 'Abendessen & Chill', 'Warm Up für WOD 0'].includes(e.title));

  return (
    <div className="space-y-6">
      {recent.length > 0 && (
        <div className="chalk-board rounded-sm p-5">
          <h3 className="font-display text-2xl flex items-center gap-2 mb-1"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Bis zum Tesla</h3>
          <List events={recent} />
        </div>
      )}
      <details className="group chalk-board rounded-sm overflow-hidden">
        <summary className="relative z-10 list-none [&::-webkit-details-marker]:hidden cursor-pointer">
          <div className="h-44 bg-cover bg-center" style={{ backgroundImage: 'url(/images/lugano-lake.jpg)' }} />
          <div className="p-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl leading-none">Geburtstagstrip 2026</h3>
              <p className="text-muted-foreground mt-1">Solothurn, Tessin, Modena</p>
            </div>
            <ChevronDown className="w-6 h-6 shrink-0 transition-transform group-open:rotate-180" />
          </div>
        </summary>
        <div className="px-5 pb-3"><List events={archive} /></div>
      </details>
    </div>
  );
}
