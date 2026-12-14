"use client";
import { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { demos as d } from "@/data/portfolio";

function Learning() {
  const [score, set] = useState(42);
  const tier = [30, 50, 75, 90].filter((n) => score >= n).length;
  return (
    <label>
      {d.accuracy}
      <input
        type="range"
        min={0}
        max={100}
        value={score}
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {score}% · {d.tiers[tier]}
      </output>
    </label>
  );
}
function Patch() {
  const [step, set] = useState(0);
  return (
    <>
      {d.ticket}
      <output>{d.states[step]}</output>
      <button className="btn primary" onClick={() => set((step + 1) % 3)}>
        {d.advance[step]}
      </button>
    </>
  );
}
function Measure() {
  const [xyz, set] = useState([30, 40, 0]);
  return (
    <>
      <p className="mb-4">{d.ar}</p>
      {xyz.map((v, i) => (
        <label key={i}>
          {d.axes[i]} · {v} {d.unit}
          <input
            type="range"
            min={0}
            max={150}
            value={v}
            onChange={(e) =>
              set(xyz.map((n, k) => (i === k ? +e.target.value : n)))
            }
          />
        </label>
      ))}
      {d.distance}
      <output>
        {Math.hypot(...xyz).toFixed(1)} {d.unit}
      </output>
    </>
  );
}
export function Demo({ index, title }: { index: number; title: string }) {
  const modal = useRef<HTMLDialogElement>(null);
  const Example = [Learning, Patch, Measure][index];
  return (
    <>
      <button
        className="btn primary"
        aria-haspopup="dialog"
        onClick={() => modal.current?.showModal()}
      >
        <Play size={16} />
        {d.preview}
      </button>
      <dialog
        ref={modal}
        aria-label={title}
        className="demo"
        onClick={(e) => {
          if (e.currentTarget === e.target) modal.current?.close();
        }}
      >
        <div className="panel m-auto w-full max-w-lg">
          <div className="flex justify-between items-center gap-4">
            <h3 className="text-2xl font-bold">{title}</h3>
            <button
              className="circle shrink-0"
              aria-label={d.close}
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          <p className="my-6 text-muted">{d.note}</p>
          <Example />
        </div>
      </dialog>
    </>
  );
}
