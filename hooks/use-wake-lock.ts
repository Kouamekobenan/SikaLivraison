"use client";

import * as React from "react";

/**
 * Maintient l'écran du livreur éveillé (Wake Lock API) lorsqu'il est en ligne.
 */
export function useWakeLock(enabled: boolean) {
  React.useEffect(() => {
    if (!enabled || typeof navigator === "undefined" || !("wakeLock" in navigator)) {
      return;
    }

    let sentinel: WakeLockSentinel | null = null;
    let cancelled = false;

    const requestLock = async () => {
      try {
        if (document.visibilityState === "visible" && !cancelled) {
          sentinel = await (navigator as any).wakeLock.request("screen");
        }
      } catch {
        // Ignorer si le navigateur refuse (mode économie d'énergie, iOS ancien...)
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible" && !sentinel) {
        requestLock();
      }
    };

    requestLock();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", handleVisibility);
      sentinel?.release().catch(() => {});
    };
  }, [enabled]);
}
