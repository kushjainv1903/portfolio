import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { collect, update } from "./fetch-github.ts";
import { DAY, iso, fresh, stats, type Snapshot } from "../lib/github.ts";

const sample: Snapshot = {
  asOf: "2026-12-14",
  start: "2025-12-15",
  counts: Array(365).fill(0),
  levels: Array(365).fill(0),
  repos: [],
  languages: [],
};

test("Streak is active through yesterday, and a tie selects the most recent peak", () => {
  assert.deepEqual(
    stats({ start: "2026-01-01", counts: [1, 2, 3, 0, 3, 1, 0] }),
    { total: 10, longest: 3, current: 2, peak: 3, peakDate: "2026-01-05" },
  );
  assert.equal(stats({ ...sample, counts: [2, 0, 0] }).current, 0);
  assert.equal(stats(sample).total, 0);
});
test("Incomplete, stale and future data is rejected", () => {
  const now = Date.parse(sample.asOf);
  assert(fresh(sample, now));
  assert(!fresh(sample, now + 3 * DAY));
  assert(!fresh(sample, now - DAY));
  assert(!fresh({ ...sample, counts: [] }, now));
  assert(!fresh({ ...sample, levels: [] }, now));
  assert(!fresh({ ...sample, levels: Array(365).fill(1) }, now));
});
test("Failed or invalid refresh keeps previous bytes and unchanged writes are skipped", async () => {
  const dir = await mkdtemp(join(tmpdir(), "kush-test-"));
  const file = join(dir, "snapshot.json");
  try {
    assert.equal(await update(file, async () => sample), true);
    const old = await readFile(file, "utf8");
    assert.equal(await update(file, async () => sample), false);
    await assert.rejects(
      update(file, async () => {
        throw Error("API offline");
      }),
    );
    await assert.rejects(
      update(file, async () => ({ ...sample, counts: [-1] })),
    );
    assert.equal(await readFile(file, "utf8"), old);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
test("Profile counts and levels include all contributions across the full calendar", async (t) => {
  const days = Array.from({ length: 367 }, (_, i) => ({
    date: iso(Date.parse(sample.asOf) - (366 - i) * DAY),
    contributionCount: i === 0 ? 12 : 0,
    contributionLevel: i === 0 ? "FOURTH_QUARTILE" : "NONE",
  }));
  const calendar = {
    totalContributions: 12,
    weeks: [{ contributionDays: days }],
  };
  t.mock.method(globalThis, "fetch", async (_url: string, options: RequestInit) => {
    const { query, variables } = JSON.parse(String(options.body));
    if (query.includes("contributionsCollection")) {
      assert.match(query, /contributionCount contributionLevel/);
      return Response.json({
        data: { user: { contributionsCollection: { contributionCalendar: calendar } } },
      });
    }
    assert.match(query, /isFork:false/);
    const repositories = {
      pageInfo: variables.cursor
        ? { hasNextPage: false }
        : { hasNextPage: true, endCursor: "next" },
      nodes: [
        {
          name: variables.cursor ? "PatchLog" : "Other",
          stargazerCount: 1,
          updatedAt: sample.asOf,
          languages: {
            pageInfo: { hasNextPage: false },
            edges: [{ node: { name: "Python" }, size: 42 }],
          },
        },
      ],
    };
    return Response.json({ data: { user: { repositories } } });
  });
  const result = await collect("mock");
  assert(fresh(result, Date.parse(sample.asOf)));
  assert.equal(stats(result).total, 12);
  assert.equal(result.levels[0], 4);
  assert.deepEqual(result.repos.map((r) => r.name), ["PatchLog"]);
  assert.equal(result.languages[0].bytes, 84);

  calendar.totalContributions++;
  await assert.rejects(collect("mock"), /Inconsistent contribution total/);
  days.splice(42, 1);
  await assert.rejects(collect("mock"), /Incomplete contribution calendar/);
});
