import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectFrontmatter } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";

export function ProjectCard({
  project,
  compact = false,
}: {
  project: ProjectFrontmatter;
  compact?: boolean;
}) {
  return (
    <article className="group flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
            {project.organization} · {project.timeline}
          </span>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {project.role}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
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

        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {project.categories.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="font-mono text-[11px] text-[var(--text-muted)]"
              >
                #{cat.toLowerCase().replace(/\s+/g, "-")}
              </span>
            ))}
          </div>
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5"
          >
            Read case study
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

