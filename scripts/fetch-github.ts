import { mkdir, rename, writeFile, readFile, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { handle, projects } from "../data/portfolio.ts";
import { DAY, iso, valid, type Snapshot, type Repo } from "../lib/github.ts";

const levels = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];
type CalendarDay = {
  date: string;
  contributionCount: number;
  contributionLevel: string;
};
type Calendar = {
  totalContributions: number;
  weeks: { contributionDays: CalendarDay[] }[];
};
type Page = {
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
  nodes: {
    name: string;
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

const calendarQuery = `query($login:String!) {
 user(login:$login) {
  contributionsCollection {
   contributionCalendar {
    totalContributions
    weeks { contributionDays { date contributionCount contributionLevel } }
   }
  }
 }
}`;
const reposQuery = `query($login:String!, $cursor:String) {
 user(login:$login) {
  repositories(first:50,after:$cursor,ownerAffiliations:[OWNER],privacy:PUBLIC,isFork:false,orderBy:{field:NAME,direction:ASC}) {
   pageInfo {hasNextPage endCursor}
   nodes {
    name stargazerCount updatedAt primaryLanguage {name}
    languages(first:100) {pageInfo {hasNextPage} edges {size node {name}}}
   }
  }
 }
}`;

export async function collect(token: string): Promise<Snapshot> {
  // Use GitHub's full profile calendar, including anonymized contributions.
  const { contributionsCollection } = await query<{
    contributionsCollection: { contributionCalendar: Calendar };
  }>(token, calendarQuery, {});
  const calendar = contributionsCollection.contributionCalendar;
  const days = calendar.weeks.flatMap((week) => week.contributionDays);
  const start = days[0]?.date;
  if (
    !start ||
    days.some((day, i) => day.date !== iso(Date.parse(start) + i * DAY))
  )
    throw Error("Incomplete contribution calendar");
  const counts = days.map((day) => day.contributionCount);
  if (counts.reduce((sum, n) => sum + n, 0) !== calendar.totalContributions)
    throw Error("Inconsistent contribution total");
  const repos: Repo[] = [];
  const sizes = new Map<string, number>();
  let cursor: string | null = null;
  do {
    const page: Page = (
      await query<{ repositories: Page }>(token, reposQuery, { cursor })
    ).repositories;
    for (const r of page.nodes) {
      if (projects.some((project) => project.repo === r.name)) {
        repos.push({
          name: r.name,
          language: r.primaryLanguage?.name ?? null,
          stars: r.stargazerCount,
          updated: r.updatedAt,
        });
      }
      if (r.languages.pageInfo.hasNextPage)
        throw Error("Incomplete language data");
      for (const { node, size } of r.languages.edges)
        sizes.set(node.name, (sizes.get(node.name) ?? 0) + size);
    }
    if (page.pageInfo.hasNextPage && !page.pageInfo.endCursor)
      throw Error("Missing cursor");
    cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (cursor);
  const languages = Array.from(sizes, ([name, bytes]) => ({
    name,
    bytes,
  })).sort((a, b) => b.bytes - a.bytes || a.name.localeCompare(b.name));
  return {
    asOf: days[days.length - 1].date,
    start,
    counts,
    levels: days.map((day) => levels.indexOf(day.contributionLevel)),
    repos,
    languages,
  };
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
