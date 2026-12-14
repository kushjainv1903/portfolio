import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { demos, github, projects } from "@/data/portfolio";
import { Section, Chips } from "@/components/ui/section";
import { GithubMark } from "@/components/ui/brand";
import { Demo } from "@/components/ui/demo";
import type { Snapshot } from "@/lib/github";
import { RepoMeta } from "@/components/ui/repo-meta";
import { Freshness } from "@/components/ui/freshness";
export function Projects({ data }: { data: Snapshot | null }) {
  return (
    <Section id="projects">
      <div className="space-y-7">
        {projects.map((project, i) => {
          const repo = data?.repos.find((r) => r.name === project.repo);
          return (
            <article className="project panel" key={project.repo}>
              <div className="screen">
                <Image
                  src={"/images/" + project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width:800px) 88vw, 520px"
                  className="object-contain"
                />
              </div>
              <div className="space-y-5">
                <p className="label">
                  {demos.role} · {project.role}
                </p>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                  {project.title}
                </h3>
                <p className="text-muted leading-7">
                  {project.problem}
                  <br />
                  {project.impact}
                </p>
                <Chips items={project.tags} />
                {repo && data && (
                  <Freshness asOf={data.asOf}>
                    <RepoMeta repo={repo} />
                  </Freshness>
                )}
                <div className="flex gap-3 flex-wrap pt-2">
                  {project.live ? (
                    <a className="btn primary" href={project.live}>
                      {demos.live}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <Demo index={i} title={project.title} />
                  )}
                  <a className="btn" href={github + "/" + project.repo}>
                    <GithubMark />
                    {demos.code}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
