"use client";

import { useState } from "react";
import type { ProjectCategory, ProjectFrontmatter } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Backend Engineering",
  "Distributed Systems",
  "Cloud Infrastructure",
  "AI Engineering",
  "Real-Time Systems",
  "Architecture and Design",
];

export function WorkExplorer({ projects }: { projects: ProjectFrontmatter[] }) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(selected));

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by engineering category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              aria-pressed={active}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
        Showing {filtered.length} of {projects.length} engineering case studies
        {selected !== "All" ? ` in ${selected}` : ""}
      </p>

      <div className="mt-6 grid gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

