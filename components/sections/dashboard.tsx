import { ArrowUpRight, CalendarDays, Flame, Trophy } from "lucide-react";
import { activity as a, github, handle } from "@/data/portfolio";
import { stats, dateLabel, type Snapshot } from "@/lib/github";
import { Section } from "@/components/ui/section";
import { ActivityCalendar, ContributionTotal } from "@/components/ui/activity-calendar";
import { GithubMark } from "@/components/ui/brand";
import { Freshness } from "@/components/ui/freshness";

const colors: Record<string, string> = {
  "Jupyter Notebook": "#ed8541",
  Python: "#599ad0",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  CSS: "#ab80eb",
  HTML: "#ef6046",
  Kotlin: "#ba85ff",
  Dockerfile: "#39bcf5",
};

function Languages({ languages }: { languages: Snapshot["languages"] }) {
  const total = languages.reduce((sum, l) => sum + l.bytes, 0);
  if (!total) return null;
  const items = languages.map(({ name, bytes }) => ({
    name,
    share: (bytes * 100) / total,
    background: colors[name] ?? "#ada9bd",
  }));
  const list = items.map(({ name, share, background }) => (
    <li key={name} className="flex items-center gap-2">
      <span className="size-2 rounded-full" style={{ background }} />
      {name}
      <span className="ml-auto text-muted tabular-nums">
        {share < 0.1 ? "<0.1" : share.toFixed(1)}%
      </span>
    </li>
  ));
  return (
    <div className="panel languages">
      <h3 className="font-semibold">{a.languages}</h3>
      <div className="languageBar flex h-2 overflow-hidden rounded-full my-4" aria-hidden>
        {items.map(({ name, share, background }) => (
          <span key={name} style={{ width: share + "%", background }} />
        ))}
      </div>
      <ul className="langGrid">{list.slice(0, 6)}</ul>
      {list.length > 6 && (
        <details className="mt-2 text-sm">
          <summary className="text-accent cursor-pointer py-1">
            {a.showAll}
          </summary>
          <ul className="langGrid mt-2">{list.slice(6)}</ul>
        </details>
      )}
    </div>
  );
}

function Content({ data }: { data: Snapshot }) {
  const s = stats(data);
  const span = (n: number) => n + " " + (n === 1 ? a.day : a.days);
  const metrics = [
    { Icon: Flame, value: span(s.current) },
    { Icon: Trophy, value: span(s.longest) },
    {
      Icon: CalendarDays,
      value: s.peak ? dateLabel(s.peakDate, { day: "numeric", month: "short" }) : a.none,
    },
  ];
  return (
    <div className="githubGrid">
      <div className="panel contributions">
        <dl className="streaks">
          {metrics.map(({ Icon, value }, i) => (
            <div key={a.stats[i]}>
              <dt>
                <Icon aria-hidden size={16} className="text-accent" />
                {a.stats[i]}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ActivityCalendar counts={data.counts} levels={data.levels} start={data.start} />
        <div className="flex flex-wrap justify-between items-center gap-2 text-sm">
          <p>
            <ContributionTotal total={s.total} />{" "}
            {s.total === 1 ? a.contribution : a.contributions} {a.period}
          </p>
          <div className="flex items-center gap-1 text-xs text-muted">
            {a.less}
            {[0, 1, 2, 3, 4].map((v) => (
              <span className="day w-2.5" key={v} data-intensity={v} />
            ))}
            {a.more}
          </div>
        </div>
      </div>
      <Languages languages={data.languages} />
    </div>
  );
}

export function Dashboard({ data }: { data: Snapshot | null }) {
  const empty = <p className="panel text-muted">{a.empty}</p>;
  const profile = (
    <a
      className="inline-flex items-center text-accent gap-2 hover:underline"
      href={github}
      aria-label={a.view + " @" + handle}
    >
      <GithubMark />
      @{handle}
      <ArrowUpRight aria-hidden size={16} />
    </a>
  );
  return (
    <Section id="github" action={profile}>
      {data ? (
        <Freshness asOf={data.asOf} fallback={empty}>
          <Content data={data} />
        </Freshness>
      ) : (
        empty
      )}
    </Section>
  );
}
