import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
        404 · Route Not Found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
        This page could not be found
      </h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        The requested case study, article, or route does not exist or may have moved.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
        >
          View Work
        </Link>
      </div>
    </div>
  );
}

