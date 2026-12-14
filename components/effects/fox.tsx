"use client";
import { useEffect } from "react";

export function Fox() {
  useEffect(() => {
    const media = matchMedia(
      "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
    );
    let dispose: (() => void) | undefined;
    let version = 0;
    function sync() {
      const current = ++version;
      dispose?.();
      dispose = undefined;
      if (
        !media.matches ||
        navigator.maxTouchPoints ||
        document.hidden ||
        document.documentElement.hasAttribute("data-paused")
      )
        return;
      import("./fox-sprite").then(({ mount }) => {
        if (version === current) dispose = mount();
      });
    }
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("motionchange", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      version++;
      dispose?.();
      media.removeEventListener("change", sync);
      window.removeEventListener("motionchange", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return null;
}
