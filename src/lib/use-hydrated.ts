"use client";

import { useEffect, useState } from "react";

/**
 * Returns true after the component has mounted on the client.
 *
 * Use this in components that read from Zustand persist (or any other
 * client-only data source) to avoid hydration mismatches between the
 * server-rendered output (no localStorage) and the client (with localStorage).
 *
 *   const hydrated = useHydrated();
 *   const cartCount = hydrated ? count() : 0;
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
