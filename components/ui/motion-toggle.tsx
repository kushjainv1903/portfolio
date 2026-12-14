"use client";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { copy } from "@/data/portfolio";

export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      className="circle motionToggle"
      aria-label={paused ? copy.play : copy.pause}
      onClick={() => {
        document.documentElement.toggleAttribute("data-paused", !paused);
        window.dispatchEvent(new Event("motionchange"));
        setPaused(!paused);
      }}
    >
      {paused ? <Play size={16} /> : <Pause size={16} />}
    </button>
  );
}
