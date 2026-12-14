export const DAY = 86_400_000;
export const iso = (date: number) => new Date(date).toISOString().slice(0, 10);
export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  updated: string;
};
export type Snapshot = {
  asOf: string;
  start: string;
  counts: number[];
  repos: Repo[];
  languages: { name: string; bytes: number }[];
};
const natural = (value: unknown) =>
  Number.isSafeInteger(value) && Number(value) >= 0;
export function valid(data: Snapshot) {
  if (
    !data ||
    !Array.isArray(data.counts) ||
    !Array.isArray(data.repos) ||
    !Array.isArray(data.languages)
  )
    return false;
  return (
    [365, 366].includes(data.counts.length) &&
    Date.parse(data.asOf) - Date.parse(data.start) ===
      DAY * (data.counts.length - 1) &&
    data.counts.every(natural) &&
    data.repos.every(
      (r) =>
        /^[\w.-]+$/.test(r.name) &&
        natural(r.stars) &&
        Number.isFinite(Date.parse(r.updated)) &&
        (r.language === null || typeof r.language === "string") &&
        (r.description === null || typeof r.description === "string"),
    ) &&
    data.languages.every((l) => typeof l.name === "string" && natural(l.bytes))
  );
}
export function fresh(data: Snapshot, now = Date.now()) {
  if (!valid(data)) return false;
  const age = now - Date.parse(data.asOf);
  return age >= 0 && age < 3 * DAY;
}
export function stats({ counts, start }: Pick<Snapshot, "counts" | "start">) {
  let total = 0,
    current = 0,
    longest = 0,
    peak = -1,
    peakIndex = 0;
  counts.forEach((value, i) => {
    total += value;
    if (value) current++;
    else if (i !== counts.length - 1) current = 0;
    longest = Math.max(longest, current);
    if (value >= peak) {
      peak = value;
      peakIndex = i;
    }
  });
  return {
    total,
    current,
    longest,
    peak,
    peakDate: iso(Date.parse(start) + peakIndex * DAY),
  };
}
export function dateLabel(
  date: string,
  format: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
) {
  return new Date(date).toLocaleDateString("en-GB", {
    ...format,
    timeZone: "UTC",
  });
}
