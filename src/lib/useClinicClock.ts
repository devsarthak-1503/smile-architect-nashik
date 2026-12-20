"use client";

import { useSyncExternalStore } from "react";

function subscribeMinuteTick(onStoreChange: () => void) {
  const intervalId = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(intervalId);
}

function getClientMinuteBucket(): number {
  return Math.floor(Date.now() / 60_000);
}

function getServerSnapshot(): number | null {
  return null;
}

/**
 * Hydration-safe clock hook returning the current minute bucket on the client
 * and `null` during SSR so IST-dependent UI never causes hydration mismatches.
 */
export function useClinicMinuteBucket(): number | null {
  return useSyncExternalStore(
    subscribeMinuteTick,
    getClientMinuteBucket,
    getServerSnapshot
  );
}
