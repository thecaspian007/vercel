import { ArrowUpRight, Download } from "lucide-react";
import { educationInfo, siteConfig } from "@/content/data/profile";
import { achievements, experiences } from "@/content/data/experience";
import { skillDomains } from "@/content/data/skills";
import { isResumePdfAvailable } from "@/lib/resume";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";

export const metadata = buildPageMetadata({
  title: "Resume / CV",
  description:
    "Resume and engineering summary of Sumeet Singh — Senior Software Engineer specializing in Java, Spring Boot, distributed systems, cloud-native platforms, and applied AI.",
  path: "/resume",
});

export default function ResumePage() {
  const pdfAvailable = isResumePdfAvailable();
  const downloadHref = pdfAvailable
    ? siteConfig.resumePath
    : siteConfig.resumeGithubUrl;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {siteConfig.name} — Resume
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Senior Software Engineer · Backend Engineering, Distributed Systems &amp; Applied AI
          </p>
        </div>

        <div className="flex items-center">
          {pdfAvailable ? (
            <a
              href={downloadHref}
              download="Sumeet_Singh_CV.pdf"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          ) : (
            <a
              href={downloadHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          )}
        </div>
      </header>

      {/* Embedded PDF Preview */}
      {pdfAvailable && (
        <section className="mt-8" aria-label="PDF Resume Preview">
          <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 px-4 py-2.5 text-xs">
              <span className="font-mono text-[var(--text-secondary)]">
                Sumeet_Singh_CV.pdf
              </span>
              <a
                href={siteConfig.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
              >
                Open PDF in new tab
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              src={siteConfig.resumePath}
              title="Sumeet Singh Resume PDF Preview"
              className="h-[680px] w-full bg-white"
            />
          </div>
        </section>
      )}

      {/* Structured Online Resume Summary */}
      <div className="mt-10 space-y-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Professional Summary
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {siteConfig.supportingDescription} Focused on Java, Spring Boot, microservices,
            event-driven workflows, cloud-native infrastructure (AWS, GCP, Kubernetes), real-time
            WebRTC systems, and production RAG/LLM applications.
          </p>
        </section>

        <section className="border-t border-[var(--border-subtle)] pt-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Experience
          </h2>
          <div className="mt-4 space-y-6">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {exp.role} — {exp.organization}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {exp.summary}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[var(--text-secondary)]">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[var(--border-subtle)] pt-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Core Technical Skills
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {skillDomains.map((group) => (
              <div key={group.domain}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {group.domain}
                </h3>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {[...group.primary, ...group.working].map((skill) => (
                    <Badge key={skill} variant="accent">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[var(--border-subtle)] pt-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Education
          </h2>
          <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {educationInfo.institution}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {educationInfo.program}: {educationInfo.degrees.join(" & ")}
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {educationInfo.duration}
            </span>
          </div>
        </section>

        <section className="border-t border-[var(--border-subtle)] pt-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Achievements &amp; Certifications
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
            {achievements.map((a) => (
              <li key={a.title}>
                <strong className="text-[var(--text-primary)]">{a.title}</strong> — {a.detail}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
