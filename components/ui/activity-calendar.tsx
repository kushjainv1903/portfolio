"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Snapshot } from "@/lib/github";

const Heatmap = dynamic(() => import("./heatmap").then((mod) => mod.Heatmap), {
  ssr: false,
});

export type CalendarProps = Pick<Snapshot, "counts" | "levels" | "start">;

export function ActivityCalendar(props: CalendarProps) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "800px" },
    );
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={host} className="activityCalendar">
      {visible && <Heatmap {...props} />}
    </div>
  );
}

export function ContributionTotal({ total }: { total: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const formatted = total.toLocaleString("en-US");
  useEffect(() => {
    const node = ref.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const finish = () => {
      cancelAnimationFrame(frame);
      node.textContent = formatted;
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (reduce.matches || document.documentElement.hasAttribute("data-paused")) return;
      const start = performance.now();
      const numbers = new Intl.NumberFormat("en-US");
      function tick(time: number) {
        const t = Math.min(1, Math.max(0, time - start) / 600);
        node.textContent = numbers.format(Math.round(total * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(node);
    window.addEventListener("motionchange", finish);
    reduce.addEventListener("change", finish);
    return () => {
      finish();
      observer.disconnect();
      window.removeEventListener("motionchange", finish);
      reduce.removeEventListener("change", finish);
    };
  }, [total, formatted]);
  return (
    <strong className="total">
      <span className="sr-only">{formatted}</span>
      <span ref={ref} aria-hidden>{formatted}</span>
    </strong>
  );
}
