import { ArrowUpRight } from "lucide-react";
import { demos, github, projects } from "@/data/portfolio";
import { Section } from "@/components/ui/section";
import { GithubMark } from "@/components/ui/brand";
import { Demo } from "@/components/ui/demo";
import type { Snapshot } from "@/lib/github";
import { RepoMeta } from "@/components/ui/repo-meta";
import { Freshness } from "@/components/ui/freshness";
export function Projects({ data }: { data: Snapshot | null }) {
  return (
    <Section id="projects">
      <div className="workList">
        {projects.map((project, i) => {
          const repo = data?.repos.find((r) => r.name === project.repo);
          return (
            <article className="project" key={project.repo}>
              <div className="projectCopy">
                <p className="label">0{i + 1} &nbsp;/&nbsp; {project.role}</p>
                <h3>{project.title}</h3>
                <p className="projectStory">{project.problem} {project.impact}</p>
                <p className="tags">{project.tags.join("  ·  ")}</p>
                {repo && data && (
                  <Freshness asOf={data.asOf}>
                    <RepoMeta repo={repo} />
                  </Freshness>
                )}
                <div className="flex gap-3 flex-wrap pt-2">
                  {project.live && (
                    <a className="btn primary" href={project.live}>
                      {demos.live}
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  <a className="codeLink" href={github + "/" + project.repo}>
                    <GithubMark />
                    {demos.code}
                  </a>
                </div>
              </div>
              <Demo index={i} />
            </article>
          );
        })}
      </div>
    </Section>
  );
}
