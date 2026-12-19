"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Cpu,
  FolderKanban,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig } from "@/content/data/profile";
import { useTheme } from "@/components/theme/ThemeProvider";
import type { CommandCategory, CommandPaletteItem } from "@/types/portfolio";

const CATEGORY_ORDER: CommandCategory[] = [
  "Navigation",
  "Case Studies",
  "Articles",
  "Skills",
  "Actions",
];

function CategoryIcon({ category }: { category: CommandCategory }) {
  const cls = "h-4 w-4 shrink-0 text-[var(--text-muted)]";
  switch (category) {
    case "Navigation":
      return <Compass className={cls} aria-hidden="true" />;
    case "Case Studies":
      return <FolderKanban className={cls} aria-hidden="true" />;
    case "Articles":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "Skills":
      return <Cpu className={cls} aria-hidden="true" />;
    case "Actions":
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

function scoreItem(item: CommandPaletteItem, tokens: string[]): number {
  const titleLower = item.title.toLowerCase();
  const subtitleLower = (item.subtitle ?? "").toLowerCase();
  const categoryLower = item.category.toLowerCase();
  const keywordsLower = item.keywords.join(" ").toLowerCase();
  const haystack = `${titleLower} ${subtitleLower} ${categoryLower} ${keywordsLower}`;

  for (const token of tokens) {
    if (!haystack.includes(token)) return -1;
  }

  let score = 0;
  for (const token of tokens) {
    if (titleLower.startsWith(token)) score += 10;
    else if (titleLower.includes(token)) score += 6;
    else if (keywordsLower.includes(token)) score += 3;
    else score += 1;
  }
  return score;
}

export function CommandPalette({ items }: { items: CommandPaletteItem[] }) {
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          if (prev) {
            setQuery("");
            setActiveIndex(0);
            return false;
          }
          return true;
        });
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        closePalette();
      }
    };

    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [open, closePalette]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(raf);
    };
  }, [open]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      const nav = items.filter((item) => item.category === "Navigation");
      const actions = items.filter((item) => item.category === "Actions").slice(0, 4);
      const studies = items
        .filter((item) => item.category === "Case Studies" && !item.external)
        .slice(0, 4);
      return [...nav, ...studies, ...actions];
    }

    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return items
      .map((item) => ({ item, score: scoreItem(item, tokens) }))
      .filter((entry) => entry.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 16)
      .map((entry) => entry.item);
  }, [items, query]);

  const groupedSections = useMemo(() => {
    const map = new Map<CommandCategory, CommandPaletteItem[]>();
    for (const category of CATEGORY_ORDER) {
      const group = filteredItems.filter((item) => item.category === category);
      if (group.length > 0) map.set(category, group);
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  const orderedItems = useMemo(
    () => groupedSections.flatMap(([, group]) => group),
    [groupedSections]
  );

  const clampedIndex =
    orderedItems.length === 0 ? 0 : Math.min(activeIndex, orderedItems.length - 1);

  useEffect(() => {
    itemRefs.current[clampedIndex]?.scrollIntoView({ block: "nearest" });
  }, [clampedIndex]);

  const executeItem = useCallback(
    async (item: CommandPaletteItem) => {
      if (item.actionId === "toggle-theme") {
        toggleTheme();
        closePalette();
        return;
      }

      if (item.actionId === "open-feedback") {
        closePalette();
        window.dispatchEvent(new CustomEvent("open-feedback-modal"));
        return;
      }

      if (item.actionId === "copy-email") {
        try {
          await navigator.clipboard.writeText(siteConfig.email);
          setNotice(`Copied ${siteConfig.email}`);
          window.setTimeout(() => setNotice(null), 1800);
        } catch {
          window.location.href = `mailto:${siteConfig.email}`;
        }
        return;
      }

      if (item.actionId === "download-resume") {
        const anchor = document.createElement("a");
        anchor.href = siteConfig.resumePath;
        anchor.download = "Sumeet_Singh_CV.pdf";
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        closePalette();
        return;
      }

      if (item.href) {
        if (item.external) {
          window.open(item.href, "_blank", "noopener,noreferrer");
        } else {
          router.push(item.href);
        }
        closePalette();
      }
    },
    [closePalette, router, toggleTheme]
  );

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (orderedItems.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % orderedItems.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + orderedItems.length) % orderedItems.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = orderedItems[clampedIndex];
      if (target) {
        void executeItem(target);
      }
    }
  };

  let runningIndex = -1;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search portfolio (Cmd+K)"
        title="Search (Cmd+K)"
        className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
      >
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden text-xs md:inline">Search</span>
        <kbd className="hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[var(--text-muted)] md:inline-block">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-xs"
          onClick={closePalette}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search portfolio"
            className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search case studies, skills (Kafka, WebRTC, AgentCore), articles, or actions..."
                aria-label="Search portfolio"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(0);
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close search"
                className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                ESC
              </button>
            </div>

            {notice && (
              <div className="border-b border-[var(--border-subtle)] bg-[var(--accent-soft)] px-4 py-1.5 font-mono text-xs text-[var(--accent-primary)]">
                {notice}
              </div>
            )}

            <div className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
              {orderedItems.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
                  No results matching &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-3">
                  {groupedSections.map(([category, group]) => (
                    <div key={category}>
                      <p className="px-2.5 pb-1 pt-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        {category}
                      </p>
                      <div className="space-y-0.5">
                        {group.map((item) => {
                          runningIndex += 1;
                          const index = runningIndex;
                          const isActive = index === clampedIndex;

                          return (
                            <button
                              key={item.id}
                              ref={(el) => {
                                itemRefs.current[index] = el;
                              }}
                              type="button"
                              onMouseEnter={() => setActiveIndex(index)}
                              onClick={() => void executeItem(item)}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                                isActive
                                  ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-3">
                                <CategoryIcon category={item.category} />
                                <span className="min-w-0">
                                  <span className="block truncate text-sm font-medium text-[var(--text-primary)]">
                                    {item.title}
                                  </span>
                                  {item.subtitle && (
                                    <span className="block truncate text-xs text-[var(--text-muted)]">
                                      {item.subtitle}
                                    </span>
                                  )}
                                </span>
                              </span>
                              {item.external && (
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </div>
              <span>esc close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
