"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Check, CircleDot, CircleDashed, ImageIcon, Play } from "lucide-react";
import { demos as d, projects } from "@/data/portfolio";

function Learning() {
  const [score, set] = useState(42);
  const tier = [30, 50, 75, 90].filter((n) => score >= n).length;
  return (
    <div className="learning">
      <div className="flow">
        <div className="gauge">
          <svg viewBox="0 0 100 100" fill="none" strokeWidth="5" aria-hidden>
            <circle cx="50" cy="50" r="45" stroke="currentColor" opacity=".15" />
            <circle cx="50" cy="50" r="45" pathLength="100" stroke="currentColor"
              strokeLinecap="round" strokeDasharray={score + " 100"} />
          </svg>
          <strong>{score}%</strong>
        </div>
        <div className="signal" aria-hidden />
        <div className="suggestion" aria-live="polite">
          <small>{d.mastery} · {d.tiers[tier]}</small>
          <strong key={tier}>{d.steps[tier]}</strong>
        </div>
      </div>
      <label>{d.accuracy}
        <input type="range" min={0} max={100} value={score}
          aria-valuetext={score + "%"} onChange={(e) => set(+e.target.value)} />
      </label>
    </div>
  );
}

function Patch() {
  const [step, set] = useState(0);
  return (
    <div className="ticket">
      <div className="ticketTitle"><span>#024</span> {d.ticket}</div>
      <ol aria-label={d.status}>
        {d.states.map((state, i) => (
          <li key={state} aria-current={step === i ? "step" : undefined} data-done={step > i}>
            {i < step || step === d.states.length - 1 ? <Check /> : i === step ? <CircleDot /> : <CircleDashed />}
            {state}
          </li>
        ))}
      </ol>
      <button onClick={() => set((step + 1) % 3)}>
        {d.advance[step]} <ArrowRight size={15} />
      </button>
    </div>
  );
}

function Measure() {
  const [xyz, set] = useState([60, 80, 30]);
  const [x, y, z] = xyz;
  // Project the eight corners of the adjustable box onto an oblique grid.
  const point = (i: number) => ({
    x: 84 + ((i & 1 ? .5 : -.5) * x - (i & 4 ? .5 : -.5) * z * .64) * .62,
    y: 77 + ((i & 4 ? .5 : -.5) * z * .38 - (i & 2 ? .5 : -.5) * y) * .62,
  });
  const points = Array.from({ length: 8 }, (_, i) => point(i));
  return (
    <div className="measure">
      <div>
        <svg viewBox="0 0 168 154" aria-hidden>
          {points.map((a, i) => [1, 2, 4].map(bit => {
            if (i & bit) return null;
            const b = points[i | bit];
            return <line key={bit} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke="currentColor" opacity=".46" strokeDasharray="3 2"/>;
          }))}
          <line x1={point(0).x} y1={point(0).y} x2={point(7).x} y2={point(7).y}
            stroke="currentColor" strokeWidth="2" />
          {[0,7].map(i => <circle key={i} cx={point(i).x} cy={point(i).y} r="4" fill="currentColor" />)}
        </svg>
        <output aria-label={d.distance}>{Math.hypot(...xyz).toFixed(1)} {d.unit}</output>
      </div>
      <fieldset>
        <legend className="sr-only">{d.ar}</legend>
        {xyz.map((v, i) => (
          <label key={i}>
            {d.axes[i]} <span>{v} {d.unit}</span>
            <input type="range" min={0} max={150} value={v} aria-label={d.axes[i]}
              aria-valuetext={v + " " + d.unit}
              onChange={(e) => set(xyz.map((n, k) => i === k ? +e.target.value : n))} />
          </label>
        ))}
      </fieldset>
    </div>
  );
}

export function Demo({ index }: { index: number }) {
  const [photo, setPhoto] = useState(false);
  const project = projects[index];
  const Example = [Learning, Patch, Measure][index];
  return (
    <div className="showcase" role="group" aria-label={project.title}>
      <div className="demoBar">
        <span>{photo ? d.screenshot : d.note}</span>
        <button onClick={() => setPhoto(!photo)}>
          {photo ? <Play size={14} /> : <ImageIcon size={14} />}
          {photo ? d.preview : d.screenshot}
        </button>
      </div>
      <div className="demoBody" hidden={photo}><Example /></div>
      {photo && <div className="screen">
        <Image src={"/images/" + project.image} alt={project.alt} fill
          sizes="(max-width:800px) 88vw, 620px" className="object-contain" />
      </div>}
    </div>
  );
}
