import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, FileText } from "lucide-react";
import { siteConfig } from "@/content/data/profile";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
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

          <div className="md:col-span-5">
            <ul className="space-y-2.5">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <span className="flex items-center gap-3">
                    <Github
                      className="h-4 w-4 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-medium text-[var(--text-primary)]">
                        GitHub
                      </span>
                      <span className="block font-mono text-xs text-[var(--text-muted)]">
                        @thecaspian007
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin
                      className="h-4 w-4 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-medium text-[var(--text-primary)]">
                        LinkedIn
                      </span>
                      <span className="block font-mono text-xs text-[var(--text-muted)]">
                        sumeet-singh
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <Link
                  href="/resume"
                  className="group flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <span className="flex items-center gap-3">
                    <FileText
                      className="h-4 w-4 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-medium text-[var(--text-primary)]">
                        Resume
                      </span>
                      <span className="block font-mono text-xs text-[var(--text-muted)]">
                        Preview &amp; download PDF
                      </span>
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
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
