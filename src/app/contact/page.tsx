import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, FileText } from "lucide-react";
import { siteConfig } from "@/content/data/profile";
import { buildPageMetadata } from "@/lib/seo";
import { CopyButton } from "@/components/ui/CopyButton";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Sumeet Singh directly via email, LinkedIn, or GitHub regarding Senior Software Engineer and Senior Backend Engineer opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[var(--border-subtle)] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
          Get in Touch
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Contact
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Direct email and LinkedIn are the fastest ways to reach me for Senior Software Engineer,
          Senior Backend Engineer, and Senior Java Backend Engineer opportunities or technical
          architecture discussions.
        </p>
      </header>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div>
            <Mail className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
              Email
            </h2>
            <p className="mt-1.5 font-mono text-sm text-[var(--text-secondary)] break-all">
              {siteConfig.email}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              Send email
            </a>
            <CopyButton value={siteConfig.email} label="Copy address" />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div>
            <Linkedin className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
              LinkedIn
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Professional history, role updates, and direct messaging.
            </p>
          </div>
          <div className="mt-5">
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              Open LinkedIn profile
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div>
            <Github className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
              GitHub
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Public repositories, FishyWatch ADRs, Java LLD, and exploratory prototypes.
            </p>
          </div>
          <div className="mt-5">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              github.com/thecaspian007
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Looking for my CV or engineering deep dives?
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Review detailed architecture case studies or access my resume directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume Page
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              Selected Work
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

