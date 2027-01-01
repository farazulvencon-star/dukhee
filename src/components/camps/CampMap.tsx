"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";

/*
 * ক্যাম্পের ম্যাপ (Leaflet + OpenStreetMap)। চিহ্ন = টিল বৃত্ত (ছবি/আইকন নয়)। চাপলে ছোট বাক্সে নাম, তারিখ, "বিস্তারিত"।
 * রং আসে globals.css-এর টোকেন থেকে (--color-primary-ink, --color-surface)। লেখা DOM দিয়ে বসানো — HTML স্ট্রিং নয়।
 */
export type MapPoint = { id: number; lat: number; lng: number; title: string; sub: string; href?: string; muted?: boolean };

export default function CampMap({ points, detailLabel, height = "h-80 sm:h-[26rem]", zoom = 14 }: { points: MapPoint[]; detailLabel?: string; height?: string; zoom?: number }) {
  const el = useRef<HTMLDivElement>(null);
  const key = JSON.stringify(points);

  useEffect(() => {
    let map: import("leaflet").Map | null = null;
    let dead = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (dead || !el.current) return;
      const css = getComputedStyle(document.documentElement);
      const ink = css.getPropertyValue("--color-primary-ink").trim();
      const muted = css.getPropertyValue("--color-muted").trim();
      const surface = css.getPropertyValue("--color-surface").trim();
      map = L.map(el.current, { scrollWheelZoom: false, attributionControl: true });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "&copy; OpenStreetMap" }).addTo(map);
      const pts: MapPoint[] = JSON.parse(key);
      for (const p of pts) {
        const box = document.createElement("div");
        const t = document.createElement("p"); t.textContent = p.title; t.style.fontWeight = "600"; t.style.margin = "0";
        const s = document.createElement("p"); s.textContent = p.sub; s.style.margin = "4px 0 0";
        box.append(t, s);
        if (p.href && detailLabel) { const a = document.createElement("a"); a.href = p.href; a.textContent = detailLabel; a.style.display = "inline-block"; a.style.marginTop = "6px"; box.append(a); }
        L.circleMarker([p.lat, p.lng], { radius: 10, color: surface, weight: 3, fillColor: p.muted ? muted : ink, fillOpacity: 1 }).addTo(map).bindPopup(box);
      }
      if (pts.length === 1) map.setView([pts[0].lat, pts[0].lng], zoom);
      else if (pts.length > 1) map.fitBounds(L.latLngBounds(pts.map((p) => [p.lat, p.lng] as [number, number])), { padding: [40, 40], maxZoom: 12 });
      else map.setView([23.7, 90.35], 7);
    })();
    return () => { dead = true; map?.remove(); };
  }, [key, detailLabel, zoom]);

  return <div ref={el} className={`${height} w-full overflow-hidden rounded-card border border-border bg-background`} role="region" aria-label="Map" />;
}
