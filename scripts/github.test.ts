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
test("Only commits count, even on mixed activity days, with pagination and byte aggregation", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, options: RequestInit) => {
      const { variables: v } = JSON.parse(String(options.body));
      const pageInfo = { hasNextPage: false };
      const days = [];
      for (let d = Date.parse(v.from); d <= Date.parse(v.to); d += DAY)
        days.push({ date: iso(d), contributionCount: 12 });
      const user = v.from
        ? {
            contributionsCollection: {
              contributionCalendar: { weeks: [{ contributionDays: days }] },
              commitContributionsByRepository: [
                {
                  contributions: {
                    pageInfo,
                    nodes: [{ occurredAt: v.from, commitCount: 2 }],
                  },
                },
              ],
            },
          }
        : {
            repositories: {
              pageInfo: v.cursor
                ? pageInfo
                : { hasNextPage: true, endCursor: "next" },
              nodes: [
                {
                  name: v.cursor ? "B" : "A",
                  description: null,
                  stargazerCount: v.cursor ? 3 : 1,
                  updatedAt: sample.asOf,
                  languages: {
                    pageInfo,
                    edges: [{ node: { name: "Python" }, size: 42 }],
                  },
                },
              ],
            },
          };
      return Response.json({ data: { user } });
    },
  );
  const result = await collect("mock", new Date(sample.asOf));
  assert.equal(stats(result).total, 8);
  assert.equal(result.repos[0].name, "B");
  assert.equal(result.languages[0].bytes, 84);
});
