import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { getAllProjects } from "@/lib/content";
import { additionalProjects } from "@/content/data/additional-projects";
import { buildPageMetadata } from "@/lib/seo";
import { WorkExplorer } from "@/components/projects/WorkExplorer";
import { Badge } from "@/components/ui/Badge";

export const metadata = buildPageMetadata({
  title: "Work & Case Studies",
  description:
    "Engineering case studies by Sumeet Singh covering multi-tenant enterprise AI SaaS, real-time WebRTC Video KYC, workflow automation, custom domain infrastructure, and O'Reilly Architectural Katas.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[var(--border-subtle)] pb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Engineering Work
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          Production backend platforms, distributed workflows, real-time communication systems,
          and architecture katas—ordered by production scope and engineering impact. Proprietary
          details and unverified figures are intentionally omitted or flagged for review.
        </p>
      </header>

      <section className="mt-8" aria-label="Featured engineering case studies">
        <WorkExplorer projects={projects} />
      </section>

      <section
        aria-labelledby="additional-projects-heading"
        className="mt-16 border-t border-[var(--border-subtle)] pt-12"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            Hackathons, Prototypes &amp; Practice
          </p>
          <h2
            id="additional-projects-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Additional Projects &amp; Public Repositories
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {additionalProjects.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="subtle">{item.category}</Badge>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {item.context}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>

                {item.note && (
                  <p className="mt-2.5 text-xs italic text-[var(--text-muted)]">
                    {item.note}
                  </p>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
                {item.githubUrl && (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Repository
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

