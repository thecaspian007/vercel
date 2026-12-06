import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import {
  getAllArticles,
  getAllProjects,
  getArticleBySlug,
} from "@/lib/content";
import { siteConfig } from "@/content/data/profile";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";
import { StickyToc } from "@/components/ui/StickyToc";
import { MdxContent } from "@/components/mdx/MdxContent";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleIllustration } from "@/components/articles/ArticleIllustration";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "Requested technical article was not found.",
      path: `/writing/${slug}`,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/writing/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt ?? article.publishedAt,
    tags: article.tags,
  });
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedProjects = getAllProjects().filter((p) =>
    article.relatedProjects.includes(p.slug)
  );

  const formattedDate = new Date(article.publishedAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/writing/${article.slug}`,
    keywords: article.tags.join(", "),
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to technical writing
          </Link>
        </nav>

        <header className="border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
            <time dateTime={article.publishedAt}>{formattedDate}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {article.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="accent">
                {tag}
              </Badge>
            ))}
          </div>

          <ArticleIllustration
            variant={article.coverVariant}
            className="mt-7 aspect-[16/5] max-h-60"
          />
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <aside className="order-1 lg:order-2 lg:col-span-4">
            <StickyToc headings={article.headings} />
          </aside>

          <article className="order-2 min-w-0 lg:order-1 lg:col-span-8">
            <MdxContent source={article.content} />
          </article>
        </div>

        {relatedProjects.length > 0 && (
          <section className="mt-14 border-t border-[var(--border-subtle)] pt-10">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Related Engineering Case Studies
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <div>
                    <span className="block">{project.title}</span>
                    <span className="mt-0.5 block font-mono text-xs text-[var(--text-muted)]">
                      {project.organization}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

