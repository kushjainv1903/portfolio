"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { owner } from "@/data/portfolio";
export function Portrait() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = frame.current!;
    const media = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let raf = 0;
    function clear() {
      cancelAnimationFrame(raf);
      el.removeAttribute("style");
    }
    function move(e: PointerEvent) {
      if (
        !media.matches ||
        navigator.maxTouchPoints ||
        document.documentElement.hasAttribute("data-paused")
      )
        return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect(),
          x = (e.clientX - box.left) / box.width,
          y = (e.clientY - box.top) / box.height;
        el.style.setProperty(
          "--tilt",
          "rotateX(" +
            (0.5 - y) * 13 +
            "deg) rotateY(" +
            (x - 0.5) * 17 +
            "deg)",
        );
        el.style.setProperty("--light", x * 100 + "% " + y * 100 + "%");
      });
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", clear);
    media.addEventListener("change", clear);
    window.addEventListener("motionchange", clear);
    return () => {
      clear();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", clear);
      media.removeEventListener("change", clear);
      window.removeEventListener("motionchange", clear);
    };
  }, []);
  return (
    <div ref={frame} className="portrait">
      <div>
        <Image
          src={owner.photo}
          alt={owner.alt}
          width={864}
          height={1152}
          sizes="(max-width:760px) 88vw, 430px"
        />
      </div>
    </div>
  );
}
