import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
} from "lucide-react";
import {
  educationInfo,
  professionalSnapshot,
  siteConfig,
} from "@/content/data/profile";
import { skillDomains } from "@/content/data/skills";
import { experiences } from "@/content/data/experience";
import { mediumArticles } from "@/content/data/medium-articles";
import { getAllArticles } from "@/lib/content";
import { isResumePdfAvailable } from "@/lib/resume";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleIllustration } from "@/components/articles/ArticleIllustration";

export const metadata = buildPageMetadata({
  title: siteConfig.seoTitle,
  description: siteConfig.seoDescription,
  path: "/",
});

export default function AboutHomePage() {
  const articles = getAllArticles().slice(0, 4);
  const featuredMedium = mediumArticles.filter((m) => m.featuredOnHome);
  const resumeExists = isResumePdfAvailable();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.seoDescription,
    url: siteConfig.siteUrl,
    email: `mailto:${siteConfig.email}`,
    sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.medium],
    worksFor: {
      "@type": "Organization",
      name: "SiftHub",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: educationInfo.institution,
    },
    knowsAbout: [
      "Backend Engineering",
      "Java",
      "Spring Boot",
      "Python",
      "Distributed Systems",
      "Microservices",
      "AWS",
      "GCP",
      "Azure",
      "Kubernetes",
      "WebRTC",
      "Applied AI",
      "RAG",
      "AI Agents",
      "MCP",
    ],
  };

  return (
    <>
      <JsonLd data={personSchema} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section 1: Hero */}
        <section className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {siteConfig.name}
          </h1>

          <p className="mt-2 font-mono text-sm font-medium text-[var(--accent-primary)]">
            {siteConfig.role}
          </p>

          <p className="font-serif-editorial mt-3 max-w-3xl text-xl leading-snug text-[var(--text-primary)] sm:text-2xl">
            {siteConfig.headline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            {siteConfig.supportingDescription}
          </p>

          <div
            aria-label="Core technologies"
            className="mt-6 flex flex-wrap gap-2"
          >
            {siteConfig.highlightTechnologies.map((tech) => (
              <Badge key={tech} variant="accent">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              View Selected Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {resumeExists ? (
              <a
                href={siteConfig.resumePath}
                download="Sumeet_Singh_CV.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            ) : (
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume / CV
              </Link>
            )}

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Section 2: Education */}
        <section
          aria-labelledby="education-heading"
          className="border-b border-[var(--border-subtle)] py-12 sm:py-14"
        >
          <h2
            id="education-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Education
          </h2>

          <div className="mt-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <GraduationCap
                  className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                    {educationInfo.institution}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                    {educationInfo.program}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {educationInfo.duration}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {educationInfo.degrees.map((degree) => (
                <Badge key={degree} variant="accent">
                  {degree}
                </Badge>
              ))}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {educationInfo.notes}
            </p>
          </div>
        </section>

        {/* Section 3: Professional Snapshot */}
        <section
          aria-labelledby="snapshot-heading"
          className="border-b border-[var(--border-subtle)] py-12 sm:py-14"
        >
          <h2
            id="snapshot-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Professional Snapshot
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {professionalSnapshot.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.scope}
                  </span>
                  <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {item.label}
                  </p>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Career Journey */}
        <section
          aria-labelledby="career-heading"
          className="border-b border-[var(--border-subtle)] py-12 sm:py-16"
        >
          <h2
            id="career-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Career Journey
          </h2>

          <ol className="relative mt-8 space-y-8 border-l border-[var(--border-strong)] pl-6">
            {experiences.map((exp) => (
              <li key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)]"
                />
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {exp.organization}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent-primary)]">
                        {exp.role}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.focusAreas.map((area) => (
                      <Badge key={area} variant="subtle">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Section 5: Technical Expertise */}
        <section
          aria-labelledby="expertise-heading"
          className="border-b border-[var(--border-subtle)] py-12 sm:py-16"
        >
          <h2
            id="expertise-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Technical Expertise
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {skillDomains.map((group) => (
              <div
                key={group.domain}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {group.domain}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {group.description}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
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

        {/* Section 6: Technical Writing */}
        <section
          aria-labelledby="writing-heading"
          className="py-12 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="writing-heading"
              className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              Technical Writing
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                Medium (@sumeetprince.kumar)
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/writing"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
              >
                All articles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          {featuredMedium.length > 0 && (
            <div className="mt-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Selected Articles on Medium
                </h3>
                <Link
                  href="/writing#medium-articles-heading"
                  className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
                >
                  View all {mediumArticles.length} Medium articles →
                </Link>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {featuredMedium.map((post) => (
                  <a
                    key={post.url}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <ArticleIllustration
                      variant={post.coverVariant}
                      className="hidden h-16 w-28 shrink-0 sm:block"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                        {post.title}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        · Medium
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
