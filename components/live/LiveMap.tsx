"use client";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type { CircleMarker, Map as LMap, Marker } from "leaflet";

export type LatLng = { lat: number; lng: number };
export type MapAmbulance = LatLng & { id: string; label: string };
export type MapCompany = MapAmbulance & { selected?: boolean };

const TILES = process.env.NEXT_PUBLIC_MAP_TILES || "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const AMBULANCE = `<div style="width:38px;height:38px;border-radius:12px;background:#e11d48;border:2px solid #fff;box-shadow:0 2px 6px #0006;display:grid;place-items:center"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10H6M8 8v4"/><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M14 18h-4"/><path d="M14 9h4l4 4v4a1 1 0 0 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg></div>`;
const DOT = `<div style="width:20px;height:20px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 0 0 3px #2563eb55"></div>`;
const PIN = `<svg viewBox="0 0 24 24" width="40" height="40" fill="#e11d48" stroke="#fff" stroke-width="1.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg>`;

const NONE: MapCompany[] = [];

/** Le Maroc entier (Sahara compris) : la carte ne sort pas de ce cadre. */
const MOROCCO: [[number, number], [number, number]] = [[20.4, -17.6], [36.2, -0.7]];

/** Carte Leaflet : la position de la personne et des ambulances qui bougent. */
export default function LiveMap({ me, meLabel, ambulances = [], companies = NONE, center, onPick, onPickCompany, onMoveMe, full = false, className = "h-72" }: {
  me?: LatLng | null; meLabel?: string; ambulances?: MapAmbulance[]; companies?: MapCompany[]; center?: LatLng | null;
  onPick?: (id: string) => void; onPickCompany?: (id: string) => void; onMoveMe?: (p: LatLng) => void; full?: boolean; className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const L = useRef<typeof import("leaflet") | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const dots = useRef(new Map<string, CircleMarker>());
  const mine = useRef<Marker | null>(null);
  const fitted = useRef("");
  const cb = useRef({ onPick, onPickCompany, onMoveMe });
  cb.current = { onPick, onPickCompany, onMoveMe };
  const [ready, setReady] = useState(false);
  const draggable = !!onMoveMe;

  useEffect(() => {
    let dead = false;
    const known = markers.current, knownDots = dots.current;
    import("leaflet").then((mod) => {
      if (dead || !box.current) return;
      const l = (mod as unknown as { default?: typeof mod }).default ?? mod;
      L.current = l;
      const bounds = l.latLngBounds(MOROCCO);
      const m = l.map(box.current, { scrollWheelZoom: false, attributionControl: true, zoomControl: !full, maxBounds: bounds.pad(0.05), maxBoundsViscosity: 1 });
      // Zoom minimum = le Maroc entier visible : impossible de dézoomer ou de glisser hors du Maroc.
      const lock = () => m.setMinZoom(Math.max(4, m.getBoundsZoom(bounds, false)));
      lock();
      m.fitBounds(bounds);
      m.on("resize", lock);
      l.tileLayer(TILES, { maxZoom: 19, bounds: bounds.pad(0.2), attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(m);
      m.on("zoomstart", () => box.current?.classList.add("zooming"));
      m.on("zoomend", () => setTimeout(() => box.current?.classList.remove("zooming"), 50));
      map.current = m;
      setReady(true);
    });
    return () => {
      dead = true;
      map.current?.remove();
      map.current = null;
      mine.current = null;
      known.clear();
      knownDots.clear();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const m = map.current, l = L.current;
    if (!ready || !m || !l) return;
    const icon = (html: string, size: number, cls = "") => l.divIcon({ html, className: cls, iconSize: [size, size], iconAnchor: [size / 2, draggable && size === 40 ? size : size / 2] });
    if (me) {
      if (!mine.current) {
        mine.current = l.marker([me.lat, me.lng], { icon: draggable ? icon(PIN, 40) : icon(DOT, 20), draggable, title: meLabel, alt: meLabel, zIndexOffset: draggable ? 500 : 0 }).addTo(m);
        mine.current.on("dragend", () => { const p = mine.current!.getLatLng(); cb.current.onMoveMe?.({ lat: p.lat, lng: p.lng }); });
        // Au clavier : flèches = environ 10 m.
        if (draggable) mine.current.getElement()?.addEventListener("keydown", (e) => {
          const step = ({ ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] } as Record<string, number[]>)[e.key];
          if (!step) return;
          e.preventDefault(); e.stopPropagation();
          const p = mine.current!.getLatLng();
          cb.current.onMoveMe?.({ lat: p.lat + step[0] * 0.0001, lng: p.lng + step[1] * 0.0001 });
        });
      } else mine.current.setLatLng([me.lat, me.lng]);
    }
    const seen = new Set<string>();
    for (const a of ambulances) {
      seen.add(a.id);
      const old = markers.current.get(a.id);
      if (old) old.setLatLng([a.lat, a.lng]);
      else {
        const mk = l.marker([a.lat, a.lng], { icon: icon(AMBULANCE, 38, "amb-marker"), title: a.label, alt: a.label }).addTo(m);
        mk.on("click", () => cb.current.onPick?.(a.id));
        markers.current.set(a.id, mk);
      }
    }
    for (const [id, mk] of markers.current) if (!seen.has(id)) { mk.remove(); markers.current.delete(id); }

    // Sociétés de l'annuaire : petits points, sous les ambulances.
    const listed = new Set<string>();
    for (const c of companies) {
      listed.add(c.id);
      const style = { radius: c.selected ? 11 : 6, weight: c.selected ? 4 : 2, color: c.selected ? "#0f172a" : "#ffffff", fillColor: "#e11d48", fillOpacity: 0.9 };
      const old = dots.current.get(c.id);
      if (old) old.setLatLng([c.lat, c.lng]).setStyle(style).setRadius(style.radius);
      else {
        const dot = l.circleMarker([c.lat, c.lng], { ...style, bubblingMouseEvents: false }).bindTooltip(document.createTextNode(c.label) as unknown as HTMLElement).addTo(m);
        dot.on("click", () => cb.current.onPickCompany?.(c.id));
        dots.current.set(c.id, dot);
      }
    }
    for (const [id, dot] of dots.current) if (!listed.has(id)) { dot.remove(); dots.current.delete(id); }

    // On ne recadre que si l'ensemble des repères change, ou si l'ambulance suivie sort du cadre : la carte ne saute pas sous le doigt.
    const lost = draggable && me ? !m.getBounds().contains([me.lat, me.lng]) : ambulances.length === 1 && me && !draggable && !m.getBounds().pad(-0.15).contains([ambulances[0].lat, ambulances[0].lng]);
    const key = `${me ? "me" : ""}|${[...seen].sort().join()}`;
    if (key !== fitted.current && !me && center) {
      fitted.current = key;
      m.setView([center.lat, center.lng], 12);
    } else if ((key !== fitted.current || lost) && (me || ambulances.length)) {
      fitted.current = key;
      const pts = [...(me ? [me] : []), ...ambulances.slice(0, 6)].map((p) => [p.lat, p.lng] as [number, number]);
      if (pts.length === 1) m.setView(pts[0], draggable ? 16 : full ? 13 : 14);
      else m.fitBounds(pts, { padding: [40, 40], maxZoom: 15 });
    }
  }, [ready, me, meLabel, ambulances, companies, center, draggable, full]);

  return <div ref={box} dir="ltr" className={`live-map w-full overflow-hidden bg-slate-100 ${full ? "live-map-full" : "rounded-2xl"} ${className}`} />;
}
