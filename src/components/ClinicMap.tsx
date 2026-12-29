"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CLINIC_COORDS, CLINIC_INFO } from "@/data/clinic";

const customPin = L.divIcon({
  className: "ekdant-map-pin",
  html: `<div style="display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:9999px;background:#1B4F91;border:3px solid #FFFFFF;box-shadow:0 6px 16px rgba(15,41,82,0.32);">
    <span style="width:10px;height:10px;border-radius:9999px;background:#FFFFFF;"></span>
  </div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -18],
});

export default function ClinicMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: CLINIC_COORDS,
      zoom: 15,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    L.marker(CLINIC_COORDS, { icon: customPin })
      .addTo(map)
      .bindPopup(
        `<div style="font-family:system-ui,sans-serif;line-height:1.35;">
          <strong style="color:#0F2952;">${CLINIC_INFO.fullName}</strong><br/>
          <span style="font-size:12px;color:#475569;">${CLINIC_INFO.addressLine1}<br/>${CLINIC_INFO.addressLine2}</span>
        </div>`
      );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-[260px] w-full sm:h-[300px]"
      aria-label="Interactive map of Ekdant Dental Clinic in Jagatpura, Jaipur"
    />
  );
}
