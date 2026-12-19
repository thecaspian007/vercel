import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderGit2 } from "lucide-react";
import {
  getAllArticles,
  getAllProjects,
  getProjectBySlug,
} from "@/lib/content";
import { siteConfig } from "@/content/data/profile";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";
import { StickyToc } from "@/components/ui/StickyToc";
import { MdxContent } from "@/components/mdx/MdxContent";
import { JsonLd } from "@/components/ui/JsonLd";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Case Study Not Found",
      description: "Requested engineering case study was not found.",
      path: `/work/${slug}`,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const allProjects = getAllProjects();
  const allArticles = getAllArticles();

  const relatedArticles = allArticles.filter((a) =>
    project.relatedArticles.includes(a.slug)
  );
  const relatedProjects = allProjects.filter((p) =>
    project.relatedProjects.includes(p.slug)
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: project.title,
    description: project.summary,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
    url: `${siteConfig.siteUrl}/work/${project.slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to all engineering work
          </Link>
        </nav>

        <header className="border-b border-[var(--border-subtle)] pb-8">
          {!project.hideHeaderMeta && (
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--accent-primary)]">
              <span>{project.organization}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--text-muted)]">{project.timeline}</span>
            </div>
          )}

          <h1
            className={`${project.hideHeaderMeta ? "" : "mt-3 "}text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl`}
          >
            {project.title}
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="default">
                {tech}
              </Badge>
            ))}
          </div>

          {project.githubUrl && (
            <div className="mt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <FolderGit2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                View Public GitHub Repository
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>
          )}

          {project.metrics.length > 0 && (
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {metric.scope}
                  </span>
                  <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                    {metric.value}
                  </p>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <aside className="order-1 lg:order-2 lg:col-span-4">
            <StickyToc headings={project.headings} />
          </aside>

          <article className="order-2 min-w-0 lg:order-1 lg:col-span-8">
            <MdxContent source={project.content} />
          </article>
        </div>

        {!project.hideRelatedSection &&
          (relatedArticles.length > 0 || relatedProjects.length > 0) && (
            <section className="mt-14 border-t border-[var(--border-subtle)] pt-10">
            <div className="grid gap-8 md:grid-cols-2">
              {relatedArticles.length > 0 && (
                <div>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Related Technical Writing
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {relatedArticles.map((article) => (
                      <li key={article.slug}>
                        <Link
                          href={`/writing/${article.slug}`}
                          className="group flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <span>{article.title}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedProjects.length > 0 && (
                <div>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Related Case Studies
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {relatedProjects.map((rel) => (
                      <li key={rel.slug}>
                        <Link
                          href={`/work/${rel.slug}`}
                          className="group flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <span>{rel.title}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

