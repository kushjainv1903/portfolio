"use client";
import { useState } from "react";
import { activity as a } from "@/data/portfolio";
import { DAY, iso, dateLabel } from "@/lib/github";
const monthFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  timeZone: "UTC",
});
const month = (isoDate: string) =>
  monthFormatter.format(new Date(isoDate)).slice(0, 3);
export function Heatmap({
  start,
  counts,
}: {
  start: string;
  counts: number[];
}) {
  const [selected, select] = useState(counts.length - 1);
  const first = Date.parse(start);
  const offset = (new Date(first).getUTCDay() + 6) % 7;
  const columns = Math.ceil((counts.length + offset) / 7);
  const half = Math.ceil(columns / 2);
  const date = (i: number) => iso(first + i * DAY);
  const format = (i: number) =>
    dateLabel(date(i)) +
    " · " +
    counts[i] +
    " " +
    (counts[i] === 1 ? a.commit : a.commits);
  const peak = Math.max(...counts, 1);
  const value = (i: number) =>
    counts[i] ? Math.ceil(4 * Math.sqrt(counts[i] / peak)) : 0;
  return (
    <>
      <div className="flex flex-wrap justify-between gap-3 mb-6">
        <h3 className="font-semibold">{a.period}</h3>
        <span className="text-accent tabular-nums text-sm">
          {format(selected)}
        </span>
      </div>
      <div
        className="calendarGrid"
        role="slider"
        tabIndex={0}
        aria-label={a.explore}
        aria-valuemin={0}
        aria-valuemax={counts.length - 1}
        aria-valuenow={selected}
        aria-valuetext={format(selected)}
        aria-describedby="heatHint"
        onKeyDown={(e) => {
          const moves: Record<string, number> = {
            ArrowDown: 1,
            ArrowUp: -1,
            ArrowRight: 7,
            ArrowLeft: -7,
            Home: -selected,
            End: counts.length - 1 - selected,
          };
          if (Object.hasOwn(moves, e.key)) {
            e.preventDefault();
            select(
              Math.max(0, Math.min(counts.length - 1, selected + moves[e.key])),
            );
          }
        }}
      >
        {[0, half].map((col) => {
          const size = Math.min(half, columns - col);
          return (
            <div
              key={col}
              className="heatHalf"
              aria-hidden
              style={{
                gridTemplateColumns: "repeat(" + size + ",minmax(0,1fr))",
              }}
            >
              {Array.from({ length: size }, (_, j) => {
                const index = (j + col) * 7 - offset;
                const label = month(date(index + 6));
                const show = j < size - 2 && label !== month(date(index - 1));
                return (
                  <span className="month" key={j} style={{ gridColumn: j + 1 }}>
                    {show ? label : null}
                  </span>
                );
              })}
              {Array.from({ length: size * 7 }, (_, j) => {
                const i = col * 7 + j - offset;
                if (i < 0 || i >= counts.length) return null;
                return (
                  <span
                    key={i}
                    className="day"
                    style={{
                      gridRow: 2 + (j % 7),
                      gridColumn: 1 + Math.floor(j / 7),
                    }}
                    data-intensity={value(i)}
                    data-active={selected === i}
                    onPointerEnter={() => select(i)}
                    onClick={() => select(i)}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap justify-between mt-5 items-center text-muted gap-3 text-xs">
        <p id="heatHint">{a.legend}</p>
        <div className="flex items-center gap-1.5">
          {a.less}
          {[0, 1, 2, 3, 4].map((v) => (
            <span className="day w-3" key={v} data-intensity={v} />
          ))}
          {a.more}
        </div>
      </div>
    </>
  );
}
