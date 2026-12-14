import { ArrowUpRight } from "lucide-react";
import { activity as a, github, handle } from "@/data/portfolio";
import { stats, dateLabel, type Snapshot } from "@/lib/github";
import { Section } from "@/components/ui/section";
import { ActivityCalendar } from "@/components/ui/activity-calendar";
import { RepoMeta } from "@/components/ui/repo-meta";
import { Freshness } from "@/components/ui/freshness";

function Languages({ languages }: { languages: Snapshot["languages"] }) {
  const total = languages.reduce((sum, l) => sum + l.bytes, 0);
  if (!total) return null;
  const list = languages.map(({ name, bytes }) => {
    const share = (bytes * 100) / total;
    return (
      <li key={name} className="language">
        <div className="flex justify-between gap-2">
          <span>{name}</span>
          <span className="text-muted tabular-nums">
            {share < 0.1 ? "<0.1" : share.toFixed(1)}%
          </span>
        </div>
        <div aria-hidden>
          <div style={{ width: share + "%" }} />
        </div>
      </li>
    );
  });
  return (
    <div className="panel mt-5">
      <h3 className="font-semibold text-xl mb-5">{a.languages}</h3>
      <ul className="langGrid">{list.slice(0, 6)}</ul>
      {list.length > 6 && (
        <details className="mt-5">
          <summary className="text-accent cursor-pointer py-2">
            {a.showAll}
          </summary>
          <ul className="langGrid mt-3">{list.slice(6)}</ul>
        </details>
      )}
    </div>
  );
}
function Content({ data }: { data: Snapshot }) {
  const s = stats(data);
  const span = (n: number) => n + " " + (n === 1 ? a.day : a.days);
  const values = [
    s.total,
    span(s.current),
    span(s.longest),
    s.peak ? dateLabel(s.peakDate, { day: "numeric", month: "short" }) : a.none,
  ];
  return (
    <>
      <div className="panel">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8 border-b border-edge pb-8">
          {a.stats.map((label, i) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-2 text-xl sm:text-3xl font-bold tracking-tight">
                {values[i]}
              </dd>
            </div>
          ))}
        </dl>
        <ActivityCalendar counts={data.counts} start={data.start} />
      </div>
      <Languages languages={data.languages} />
      <h3 className="mt-12 mb-6 text-2xl font-bold">{a.popular}</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {data.repos.slice(0, 6).map((repo) => (
          <a
            key={repo.name}
            className="panel repo flex flex-col gap-4 hover:border-accent"
            href={github + "/" + repo.name}
          >
            <h4 className="flex gap-4 justify-between font-bold text-xl tracking-tight">
              {repo.name}
              <ArrowUpRight aria-hidden className="shrink-0 text-accent" />
            </h4>
            <p className="text-muted mb-auto">
              {repo.description || a.noDescription}
            </p>
            <RepoMeta repo={repo} />
          </a>
        ))}
      </div>
    </>
  );
}
export function Dashboard({ data }: { data: Snapshot | null }) {
  const empty = <p className="panel text-muted">{a.empty}</p>;
  return (
    <Section id="github">
      <a
        className="inline-flex items-center text-accent mb-6 gap-2 hover:underline"
        href={github}
        aria-label={a.view + " @" + handle}
      >
        @{handle}
        <ArrowUpRight aria-hidden size={18} />
      </a>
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
