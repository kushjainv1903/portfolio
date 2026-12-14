import { mkdir, rename, writeFile, readFile, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { handle } from "../data/portfolio.ts";
import { DAY, iso, valid, type Snapshot, type Repo } from "../lib/github.ts";

type Activity = {
  contributionCalendar: { weeks: { contributionDays: { date: string }[] }[] };
  commitContributionsByRepository: {
    contributions: {
      pageInfo: { hasNextPage: boolean };
      nodes: { occurredAt: string; commitCount: number }[];
    };
  }[];
};
type Page = {
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
  nodes: {
    name: string;
    description: string | null;
    stargazerCount: number;
    updatedAt: string;
    primaryLanguage: { name: string } | null;
    languages: {
      pageInfo: { hasNextPage: boolean };
      edges: { size: number; node: { name: string } }[];
    };
  }[];
};

async function query<T>(
  token: string,
  query: string,
  variables: object,
): Promise<T> {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    signal: AbortSignal.timeout(30000),
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: handle, ...variables } }),
  });
  if (!response.ok) throw Error("GitHub HTTP " + response.status);
  const result = await response.json();
  if (result.errors?.length || !result.data?.user) {
    throw Error(
      "GitHub query failed. " + (result.errors?.[0]?.message ?? "Missing user"),
    );
  }
  return result.data.user;
}

const calendarQuery = `query($login:String!, $from:DateTime!, $to:DateTime!) {
 user(login:$login) {
  contributionsCollection(from:$from,to:$to) {
   contributionCalendar { weeks { contributionDays { date } } }
   commitContributionsByRepository(maxRepositories:100) {
    contributions(first:100) {
     pageInfo { hasNextPage }
     nodes { occurredAt commitCount }
    }
   }
  }
 }
}`;
const reposQuery = `query($login:String!, $cursor:String) {
 user(login:$login) {
  repositories(first:50,after:$cursor,ownerAffiliations:[OWNER],privacy:PUBLIC,orderBy:{field:NAME,direction:ASC}) {
   pageInfo {hasNextPage endCursor}
   nodes {
    name description stargazerCount updatedAt primaryLanguage {name}
    languages(first:100) {pageInfo {hasNextPage} edges {size node {name}}}
   }
  }
 }
}`;

export async function collect(
  token: string,
  now = new Date(),
): Promise<Snapshot> {
  const asOf = iso(now.getTime());
  const end = Date.parse(asOf);
  const previousYear = new Date(end);
  previousYear.setUTCFullYear(previousYear.getUTCFullYear() - 1);
  const start = previousYear.getTime() + DAY;
  const days = new Map<string, number>();
  // Stay below GitHub's 100-node limit for daily commit groups in each repository.
  for (let lo = start; lo <= end; lo += 92 * DAY) {
    const hi = Math.min(lo + 91 * DAY, end);
    const from = iso(lo) + "T00:00:00Z",
      to = iso(hi) + "T23:59:59Z";
    const { contributionsCollection: activity } = await query<{
      contributionsCollection: Activity;
    }>(token, calendarQuery, { from, to });
    for (const week of activity.contributionCalendar.weeks) {
      for (const { date } of week.contributionDays) {
        if (date >= iso(lo) && date <= iso(hi)) days.set(date, 0);
      }
    }
    if (activity.commitContributionsByRepository.length >= 100)
      throw Error("Repository limit reached");
    for (const { contributions } of activity.commitContributionsByRepository) {
      if (contributions.pageInfo.hasNextPage)
        throw Error("Incomplete commit history");
      for (const { occurredAt, commitCount } of contributions.nodes) {
        const date = occurredAt.slice(0, 10);
        if (!days.has(date) || date < iso(lo) || date > iso(hi))
          throw Error("Unexpected contribution date");
        days.set(date, days.get(date)! + commitCount);
      }
    }
  }
  const counts = Array.from(
    { length: (end - start) / DAY + 1 },
    (_, i) => days.get(iso(start + i * DAY)) ?? -1,
  );
  const repos: Repo[] = [];
  const sizes = new Map<string, number>();
  let cursor: string | null = null;
  do {
    const page: Page = (
      await query<{ repositories: Page }>(token, reposQuery, { cursor })
    ).repositories;
    for (const r of page.nodes) {
      repos.push({
        name: r.name,
        description: r.description,
        language: r.primaryLanguage?.name ?? null,
        stars: r.stargazerCount,
        updated: r.updatedAt,
      });
      if (r.languages.pageInfo.hasNextPage)
        throw Error("Incomplete language data");
      for (const { node, size } of r.languages.edges)
        sizes.set(node.name, (sizes.get(node.name) ?? 0) + size);
    }
    if (page.pageInfo.hasNextPage && !page.pageInfo.endCursor)
      throw Error("Missing cursor");
    cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (cursor);
  repos.sort(
    (a, b) =>
      b.stars - a.stars ||
      b.updated.localeCompare(a.updated) ||
      a.name.localeCompare(b.name),
  );
  const languages = Array.from(sizes, ([name, bytes]) => ({
    name,
    bytes,
  })).sort((a, b) => b.bytes - a.bytes || a.name.localeCompare(b.name));
  return { asOf, start: iso(start), counts, repos, languages };
}

export async function update(file: string, fetchData: () => Promise<Snapshot>) {
  const data = await fetchData();
  if (!valid(data)) throw Error("Invalid GitHub snapshot");
  const json = JSON.stringify(data, null, 2) + "\n";
  const old = await readFile(file, "utf8").catch(
    (err: NodeJS.ErrnoException) => {
      if (err.code !== "ENOENT") throw err;
    },
  );
  if (old === json) return false;
  await mkdir(dirname(file), { recursive: true });
  const temp = file + "." + process.pid + ".tmp";
  try {
    await writeFile(temp, json, { flag: "wx" });
    await rename(temp, file);
  } finally {
    await rm(temp, { force: true });
  }
  return true;
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === resolve("scripts/fetch-github.ts")
) {
  const token = process.env.GH_STATS_TOKEN;
  if (!token) throw Error("Missing GH_STATS_TOKEN");
  update("data/live/github.json", () => collect(token))
    .then((changed) => console.log(changed ? "Snapshot updated" : "No changes"))
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}
