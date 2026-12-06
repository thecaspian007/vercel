import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllArticles, getAllProjects } from "@/lib/content";
import { plannedArticles } from "@/content/data/planned-writing";
import { mediumArticles } from "@/content/data/medium-articles";
import { siteConfig } from "@/content/data/profile";
import { buildPageMetadata } from "@/lib/seo";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleIllustration } from "@/components/articles/ArticleIllustration";
import { Badge } from "@/components/ui/Badge";

export const metadata = buildPageMetadata({
  title: "Technical Writing",
  description:
    "Engineering articles and architectural notes by Sumeet Singh covering multi-tenant SaaS design, idempotency and message delivery, real-time WebRTC systems, databases, and applied AI.",
  path: "/writing",
});

export default function WritingPage() {
  const articles = getAllArticles();
  const projectsBySlug = new Map(
    getAllProjects().map((p) => [p.slug, p.shortTitle])
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[var(--border-subtle)] pb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Engineering Notes &amp; Deep Dives
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          Practical backend architecture essays focused on reasoning, trade-offs, failure modes,
          and concrete Java/Spring Boot patterns, alongside articles published on Medium.
        </p>
      </header>

      <section className="mt-10" aria-labelledby="published-articles-heading">
        <h2
          id="published-articles-heading"
          className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          Architecture &amp; Backend Deep Dives ({articles.length})
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <div key={article.slug} className="flex flex-col gap-2">
              <ArticleCard article={article} />
              {article.relatedProjects.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 px-1 text-xs text-[var(--text-muted)]">
                  <span>Related work:</span>
                  {article.relatedProjects.map((slug) => (
                    <Link
                      key={slug}
                      href={`/work/${slug}`}
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      {projectsBySlug.get(slug) ?? slug}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="medium-articles-heading"
        className="mt-16 border-t border-[var(--border-subtle)] pt-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="medium-articles-heading"
            className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Published on Medium ({mediumArticles.length})
          </h2>
          <a
            href={siteConfig.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
          >
            medium.com/@sumeetprince.kumar
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {mediumArticles.map((post) => {
            const formattedDate = new Date(post.publishedAt).toLocaleDateString(
              "en-US",
              {
                year: "numeric",
                month: "short",
                day: "numeric",
              }
            );

            return (
              <article
                key={post.url}
                className="group flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-4 block"
                  >
                    <ArticleIllustration
                      variant={post.coverVariant}
                      className="aspect-[16/6] transition-colors group-hover:border-[var(--border-strong)]"
                    />
                  </a>

                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
                    <time dateTime={post.publishedAt}>{formattedDate}</time>
                    <span>Medium</span>
                  </div>

                  <h3 className="mt-2 text-base font-semibold tracking-tight text-[var(--text-primary)]">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1 transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <span>{post.title}</span>
                    </a>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {post.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="subtle">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Read on Medium
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="planned-articles-heading"
        className="mt-16 border-t border-[var(--border-subtle)] pt-12"
      >
        <div>
          <h2
            id="planned-articles-heading"
            className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Planned &amp; Draft Outlines ({plannedArticles.length})
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {plannedArticles.map((draft) => (
            <article
              key={draft.slug}
              className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/70 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant="warning">{draft.status}</Badge>
                <div className="flex flex-wrap gap-1.5">
                  {draft.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      #{tag.toLowerCase().replace(/\s+/g, "-")}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                {draft.title}
              </h3>

              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {draft.summary}
              </p>

              <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-[var(--text-muted)]">
                {draft.outline.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {draft.relatedProjects.length > 0 && (
                <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                  <span>Connected case studies:</span>
                  {draft.relatedProjects.map((slug) => (
                    <Link
                      key={slug}
                      href={`/work/${slug}`}
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      {projectsBySlug.get(slug) ?? slug}
                    </Link>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
