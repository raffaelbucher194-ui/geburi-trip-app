import { useEffect, useMemo, useRef, useState } from "react";
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { LocateFixed, MapPin } from "lucide-react";
import { MapView } from "@/components/Map";
import { getMapPlaces, type MapPlace } from "@/data/tripData";
import { getCurrentEvent, getNextEvent } from "@/data/tripEngine";

const LABEL = { past: "Besucht", current: "Jetzt hier", next: "Nächster Halt" };
// react-leaflet ships without leaflet types in this project
const Pin = Marker as any;

const pinIcon = (state: string) =>
  L.divIcon({ className: "", html: `<div class="trip-pin ${state}"></div>`, iconSize: [26, 26], iconAnchor: [13, 31], popupAnchor: [0, -30] });
const meIcon = L.divIcon({ className: "", html: '<div class="trip-me"></div>', iconSize: [18, 18], iconAnchor: [9, 9] });

const load = () => getMapPlaces(getCurrentEvent()?.id, getNextEvent());

export default function TripMap() {
  const map = useRef<any>(null);
  const [places, setPlaces] = useState<MapPlace[]>(load);
  const [me, setMe] = useState<[number, number] | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const interval = setInterval(() => setPlaces(load()), 15000);
    return () => clearInterval(interval);
  }, []);

  // Only refit when a place is added, so the map does not jump while she is looking around
  const placeKey = useMemo(() => places.map(p => p.name).join(), [places]);
  const fit = () => {
    if (map.current && places.length)
      map.current.fitBounds(L.latLngBounds(places.map(p => [p.lat, p.lng])), { padding: [45, 45], maxZoom: 11 });
  };
  useEffect(fit, [placeKey]);

  const locate = () => {
    if (!navigator.geolocation) return setMessage("Dieser Browser kann den Standort nicht bestimmen.");
    setMessage("Standort wird gesucht …");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const pos: [number, number] = [coords.latitude, coords.longitude];
        setMe(pos);
        setMessage("");
        map.current?.flyTo(pos, 13);
      },
      error => setMessage(error.code === 1
        ? "Der Standort ist nicht freigegeben. Du kannst ihn in den Browser-Einstellungen erlauben."
        : "Der Standort wurde nicht gefunden. Versuch es draussen nochmals."),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  };

  return (
    <div>
      {/* isolate keeps Leaflet's high z-indexes below the sticky tabs */}
      <div className="isolate h-[52vh] rounded-sm overflow-hidden border-2 border-border">
        <MapView onMapReady={m => { if (map.current !== m) { map.current = m; fit(); } }}>
          {places.map(p => (
            <Pin key={p.name} position={[p.lat, p.lng]} icon={pinIcon(p.state)} zIndexOffset={p.state === "past" ? 0 : 1000}>
              <Popup><strong>{p.name}</strong><br />{LABEL[p.state]}</Popup>
            </Pin>
          ))}
          {me && <Pin position={me} icon={meIcon} />}
        </MapView>
      </div>

      <button onClick={locate} className="mt-3 min-h-12 w-full flex items-center justify-center gap-2 bg-secondary rounded-sm">
        <LocateFixed className="w-5 h-5" /> Wo bin ich?
      </button>
      <p aria-live="polite" className="text-sm text-muted-foreground text-center mt-2">{message}</p>

      <ul className="mt-3 space-y-2">
        {places.map(p => (
          <li key={p.name}>
            <button onClick={() => map.current?.flyTo([p.lat, p.lng], 12)} className="w-full min-h-12 flex items-center gap-3 px-3 py-2 bg-secondary/40 rounded-sm text-left">
              <MapPin className={`w-5 h-5 shrink-0 ${p.state === "past" ? "text-muted-foreground" : "text-[#FF3B30]"}`} />
              <span className="flex-1">{p.name}</span>
              <span className="text-sm text-muted-foreground">{LABEL[p.state]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
