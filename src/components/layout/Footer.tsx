import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, FileText } from "lucide-react";
import { siteConfig } from "@/content/data/profile";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              Connect
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              Open to Senior Software Engineer &amp; Senior Backend Engineer conversations
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Hiring managers, engineering leads, and recruiters exploring Java, Spring Boot,
              distributed systems, cloud-native architecture, or applied AI backend roles are
              welcome to reach out directly.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                Contact details
              </Link>
            </div>
          </div>

          <div className="md:col-span-4 md:justify-self-end">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Profiles &amp; CV
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume / CV
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
