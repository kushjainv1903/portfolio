import { Star } from "lucide-react";
import { activity } from "@/data/portfolio";
import { dateLabel, type Repo } from "@/lib/github";
export function RepoMeta({ repo }: { repo: Repo }) {
  return (
    <div className="repoMeta flex items-center flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
      {repo.language && (
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent" />
          {repo.language}
        </span>
      )}
      <span className="flex gap-1 items-center">
        <Star size={15} aria-hidden />
        {repo.stars}
        <span className="sr-only"> {activity.stars}</span>
      </span>
      <span>
        {activity.updated}{" "}
        <time dateTime={repo.updated}>{dateLabel(repo.updated)}</time>
      </span>
    </div>
  );
}
