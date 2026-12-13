import Image from "next/image";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { getAllProjects } from "@/lib/content";
import { additionalProjects } from "@/content/data/additional-projects";
import { buildPageMetadata } from "@/lib/seo";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Badge } from "@/components/ui/Badge";

export const metadata = buildPageMetadata({
  title: "Work & Case Studies",
  description:
    "Engineering case studies by Sumeet Singh covering multi-tenant enterprise AI SaaS, real-time WebRTC Video KYC, workflow automation, custom domain infrastructure, and O'Reilly Architectural Katas.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getAllProjects();
  const sifthubProjects = projects.filter((p) => p.organization === "SiftHub");
  const idfyProjects = projects.filter((p) => p.organization === "IDfy");
  const otherCaseStudies = projects.filter(
    (p) => p.organization !== "SiftHub" && p.organization !== "IDfy"
  );

  const projectGroups: Array<{
    id: string;
    title: string;
    subtitle?: string;
    items: typeof projects;
  }> = [
    {
      id: "sifthub",
      title: "SiftHub",
      items: sifthubProjects,
    },
    {
      id: "idfy",
      title: "IDfy",
      items: idfyProjects,
    },
    {
      id: "architecture-katas",
      title: "Architecture & System Design",
      subtitle: "O'Reilly Architectural Katas",
      items: otherCaseStudies,
    },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[var(--border-subtle)] pb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Engineering Work
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          Case studies of production systems built at SiftHub and IDfy covering multi-tenant SaaS,
          agentic workflows, and real-time Video KYC, alongside O&apos;Reilly Architectural Katas and
          public repositories.
        </p>
      </header>

      <div className="mt-10 space-y-12">
        {projectGroups.map((group) => (
          <section key={group.id} aria-labelledby={`${group.id}-heading`}>
            <div className="flex flex-col gap-1 border-b border-[var(--border-subtle)] pb-3 sm:flex-row sm:items-baseline sm:justify-between">
              <h2
                id={`${group.id}-heading`}
                className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                {group.title}
              </h2>
              {group.subtitle && (
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {group.subtitle}
                </span>
              )}
            </div>

            <div className="mt-6 grid gap-6">
              {group.items.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section
        aria-labelledby="additional-projects-heading"
        className="mt-16 border-t border-[var(--border-subtle)] pt-12"
      >
        <h2
          id="additional-projects-heading"
          className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          Additional Projects &amp; Public Repositories
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {additionalProjects.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              <div>
                {item.image && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                    <Image
                      src={item.image}
                      alt={`${item.title} preview`}
                      width={800}
                      height={450}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="p-5">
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
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-5 py-3.5">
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
