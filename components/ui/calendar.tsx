"use client";
import dynamic from "next/dynamic";
import { useRef, useState, useEffect } from "react";
import { owner, calendar } from "@/data/portfolio";
const Cal = dynamic(() => import("@calcom/embed-react"), { ssr: false });
export function Calendar() {
  const slot = useRef<HTMLDivElement>(null);
  const [status, set] = useState<"waiting" | "loading" | "ready" | "failed">(
    "waiting",
  );
  useEffect(() => {
    const el = slot.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          set("loading");
        }
      },
      { rootMargin: "350px" },
    );
    observer.observe(el);
    const label = new MutationObserver(() => {
      const frame = el.querySelector("iframe");
      if (frame) frame.title = calendar.title;
    });
    label.observe(el, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      label.disconnect();
    };
  }, []);
  useEffect(() => {
    if (status !== "loading") return;
    const timer = setTimeout(() => set("failed"), 18000);
    let active = true;
    import("@calcom/embed-react")
      .then(({ getCalApi }) => getCalApi({ namespace: "portfolio" }))
      .then((api) => {
        if (!active) return;
        api("on", {
          action: "linkReady",
          callback: () => {
            if (active) set("ready");
          },
        });
        api("on", {
          action: "linkFailed",
          callback: () => {
            if (active) set("failed");
          },
        });
      })
      .catch(() => {
        if (active) set("failed");
      });
    return () => {
      clearTimeout(timer);
      active = false;
    };
  }, [status]);
  return (
    <div ref={slot} className="min-h-64 text-center">
      <p role="status" className="text-muted">
        {status === "loading"
          ? calendar.loading
          : status === "failed"
            ? calendar.failed
            : null}
      </p>
      {status !== "waiting" && (
        <Cal
          namespace="portfolio"
          calLink={owner.cal}
          config={{ theme: "dark" }}
          style={{ width: "100%", overflow: "auto" }}
        />
      )}
    </div>
  );
}
