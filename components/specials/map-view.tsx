"use client";

import * as React from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapPoint {
  lat: number;
  lng: number;
  label?: string;
}

interface LiveTrackingMapProps {
  pickup?: MapPoint | null;
  dropoff?: MapPoint | null;
  rider?: MapPoint | null;
}

const DALOA_CENTER: [number, number] = [6.8774, -6.4502];

function createPinIcon(text: string, bg: string) {
  return L.divIcon({
    className: "",
    html: `<div style="width:28px;height:28px;border-radius:9999px;background:${bg};color:#fff;font-weight:900;font-size:12px;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,0.28);">${text}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function createMotoIcon() {
  return L.divIcon({
    className: "",
    html: `<div style="width:34px;height:34px;border-radius:9999px;background:#121115;color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center;border:2.5px solid #E52E2D;box-shadow:0 4px 12px rgba(229,46,45,0.45);">🏍️</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });
}

export function LiveTrackingMap({ pickup, dropoff, rider }: LiveTrackingMapProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<L.Map | null>(null);
  const layerGroupRef = React.useRef<L.LayerGroup | null>(null);

  React.useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: DALOA_CENTER,
      zoom: 14,
      zoomControl: true,
      attributionControl: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  React.useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    const boundsPoints: [number, number][] = [];

    if (pickup) {
      const pt: [number, number] = [pickup.lat, pickup.lng];
      boundsPoints.push(pt);
      L.marker(pt, { icon: createPinIcon("A", "#E52E2D") })
        .bindPopup(pickup.label || "Enlèvement (Point A)")
        .addTo(group);
    }

    if (dropoff) {
      const pt: [number, number] = [dropoff.lat, dropoff.lng];
      boundsPoints.push(pt);
      L.marker(pt, { icon: createPinIcon("B", "#16A34A") })
        .bindPopup(dropoff.label || "Livraison (Point B)")
        .addTo(group);
    }

    if (pickup && dropoff) {
      L.polyline(
        [
          [pickup.lat, pickup.lng],
          [dropoff.lat, dropoff.lng],
        ],
        { color: "#E52E2D", weight: 3, dashArray: "6 6", opacity: 0.7 }
      ).addTo(group);
    }

    if (rider) {
      const pt: [number, number] = [rider.lat, rider.lng];
      boundsPoints.push(pt);
      L.marker(pt, { icon: createMotoIcon(), zIndexOffset: 500 })
        .bindPopup(rider.label || "Position actuelle du livreur")
        .addTo(group);
    }

    if (boundsPoints.length === 1) {
      map.setView(boundsPoints[0], 15, { animate: true });
    } else if (boundsPoints.length >= 2) {
      map.fitBounds(L.latLngBounds(boundsPoints), { padding: [36, 36], maxZoom: 16 });
    } else {
      map.setView(DALOA_CENTER, 13);
    }
  }, [pickup, dropoff, rider]);

  return (
    <div
      ref={containerRef}
      className="w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-[#E8DEC9] bg-[#F4EDE2] z-0"
    />
  );
}
