import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, PlayCircle } from "lucide-react";
import type { ProjectFrontmatter } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";

export function ProjectCard({
  project,
  compact = false,
}: {
  project: ProjectFrontmatter;
  compact?: boolean;
}) {
  const hasExternalLinks = Boolean(project.productUrl || project.videoUrl);

  return (
    <article className="group flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6">
      <div>
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
              <Link
                href={`/work/${project.slug}`}
                className="transition-colors hover:text-[var(--accent-primary)]"
              >
                {project.title}
              </Link>
            </h3>

            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>
                <strong className="font-semibold text-[var(--text-primary)]">Problem: </strong>
                {project.problemStatement}
              </p>
              <p>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Contribution:{" "}
                </strong>
                {project.contribution}
              </p>
            </div>
          </div>

          {project.image && (
            <Link
              href={`/work/${project.slug}`}
              className="block shrink-0 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] md:w-72"
            >
              <Image
                src={project.image}
                alt={`${project.title} visual overview`}
                width={800}
                height={450}
                className="aspect-[16/9] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>
          )}
        </div>

        <div className="mt-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
          <span className="font-mono font-semibold uppercase tracking-wide text-[var(--accent-secondary)]">
            Key Outcome:{" "}
          </span>
          {project.keyOutcome}
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, compact ? 6 : 8).map((tech) => (
            <Badge key={tech} variant="default">
              {tech}
            </Badge>
          ))}
        </div>

        {hasExternalLinks && (
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {project.productUrl && (
              <a
                href={project.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                {project.productLabel ?? "Official Reference"}
                <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <PlayCircle className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                {project.videoLabel ?? "Video Presentation"}
                <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
