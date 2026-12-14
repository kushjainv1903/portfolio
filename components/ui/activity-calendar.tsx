"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Heatmap = dynamic(() => import("./heatmap").then((mod) => mod.Heatmap), {
  ssr: false,
});

export function ActivityCalendar(props: { counts: number[]; start: string }) {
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
