import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { ArticleFrontmatter } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { ArticleIllustration } from "@/components/articles/ArticleIllustration";

export function ArticleCard({ article }: { article: ArticleFrontmatter }) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  return (
    <article className="group flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]">
      <div>
        <Link href={`/writing/${article.slug}`} className="block mb-4">
          <ArticleIllustration
            variant={article.coverVariant}
            className="aspect-[16/6] transition-colors group-hover:border-[var(--border-strong)]"
          />
        </Link>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
          <time dateTime={article.publishedAt}>{formattedDate}</time>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {article.readingTime}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          <Link
            href={`/writing/${article.slug}`}
            className="transition-colors hover:text-[var(--accent-primary)]"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {article.summary}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {article.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="subtle">
              {tag}
            </Badge>
          ))}
        </div>
        <Link
          href={`/writing/${article.slug}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5"
        >
          Read article
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
