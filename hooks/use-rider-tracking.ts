"use client";

import * as React from "react";
import { getRealtimeSocket } from "../lib/realtime/channels";
import { ridersApi } from "../lib/api/client";

export function useRiderTracking(isOnline: boolean) {
  const [coords, setCoords] = React.useState<{ lat: number; lng: number } | null>(null);

  React.useEffect(() => {
    if (!isOnline || typeof window === "undefined" || !("geolocation" in navigator)) {
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const next = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setCoords(next);
        const socket = getRealtimeSocket();
        if (socket?.connected) {
          socket.emit("rider:location", {
            lat: next.lat,
            lng: next.lng,
            heading: pos.coords.heading ?? undefined,
          });
        } else {
          ridersApi.updateLocation(next).catch(() => {});
        }
      },
      () => {
        // Geolocation permission denied or unavailable — ignore silently
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10_000,
        timeout: 15_000,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [isOnline]);

  return coords;
}
