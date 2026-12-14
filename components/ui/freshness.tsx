"use client";
import { useEffect, useState } from "react";
import { DAY } from "@/lib/github";

// A failed schedule may leave an otherwise healthy static deployment online.
export function Freshness({
  asOf,
  children,
  fallback = null,
}: {
  asOf: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const [stale, set] = useState(false);
  useEffect(() => {
    const expires = Date.parse(asOf) + 3 * DAY;
    const timeout = setTimeout(
      () => set(true),
      Math.max(0, expires - Date.now()),
    );
    return () => clearTimeout(timeout);
  }, [asOf]);
  return stale ? fallback : children;
}
