import Link from "next/link";
import { FileText, Github, Linkedin } from "lucide-react";
import { siteConfig } from "@/content/data/profile";
import { FeedbackModal } from "@/components/layout/FeedbackModal";

function LeetCodeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

const circleButtonClass =
  "flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-primary)]";

export function Footer() {
  const profileIcons = [
    {
      label: "GitHub",
      ariaLabel: "GitHub profile",
      href: siteConfig.github,
      external: true,
      icon: <Github className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: "LinkedIn",
      ariaLabel: "LinkedIn profile",
      href: siteConfig.linkedin,
      external: true,
      icon: <Linkedin className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: "LeetCode",
      ariaLabel: "LeetCode profile",
      href: siteConfig.leetcode,
      external: true,
      icon: <LeetCodeIcon className="h-5 w-5" />,
    },
    {
      label: "Resume",
      ariaLabel: "Resume / CV",
      href: "/resume",
      external: false,
      icon: <FileText className="h-5 w-5" aria-hidden="true" />,
    },
  ];

  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
              Open to Senior Software Engineer &amp; Senior Backend Engineer conversations
            </h2>
            {/*
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              Hiring managers, engineering leads, and recruiters exploring Java, Spring Boot,
              distributed systems, cloud-native architecture, or applied AI backend roles are
              welcome to reach out directly.
            </p>
            */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <FeedbackModal />
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                Contact details
              </Link>
            </div>
          </div>

          <ul
            aria-label="Profiles and resume"
            className="flex shrink-0 flex-wrap items-center gap-3.5"
          >
            {profileIcons.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    title={item.label}
                    className={circleButtonClass}
                  >
                    {item.icon}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    aria-label={item.ariaLabel}
                    title={item.label}
                    className={circleButtonClass}
                  >
                    {item.icon}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
