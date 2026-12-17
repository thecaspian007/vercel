"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, RotateCcw, X } from "lucide-react";

function AnimatedChatbotIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="askBotBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient id="askBotBlueAccent" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="askBotScreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <filter id="askBotGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse className="bot-shadow" cx="100" cy="180" rx="34" ry="7" fill="#38bdf8" />

      <g className="bot-float">
        <g className="bot-antenna">
          <path
            d="M100 48 Q98 34 106 28"
            stroke="#94a3b8"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <g className="bubble-glow" filter="url(#askBotGlow)">
            <rect x="96" y="10" width="28" height="20" rx="6" fill="#7dd3fc" />
            <polygon points="103,29 109,29 101,35" fill="#7dd3fc" />
          </g>
        </g>

        <path
          d="M68 128 C52 132, 48 148, 56 154"
          stroke="#94a3b8"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="56" cy="154" r="6" fill="url(#askBotBlueAccent)" />

        <g className="bot-wave">
          <path
            d="M132 128 C148 124, 158 108, 158 96"
            stroke="#94a3b8"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="158" cy="94" r="8" fill="url(#askBotBlueAccent)" />
          <line
            x1="152"
            y1="89"
            x2="148"
            y2="82"
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="158"
            y1="86"
            x2="158"
            y2="79"
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="164"
            y1="89"
            x2="168"
            y2="82"
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        <path
          d="M72 124 Q100 116 128 124 C132 152, 118 168, 100 168 C82 168, 68 152, 72 124 Z"
          fill="url(#askBotBodyGrad)"
          stroke="#cbd5e1"
          strokeWidth="2"
        />
        <path
          d="M78 124 Q100 118 122 124 L118 140 Q100 144 82 140 Z"
          fill="url(#askBotBlueAccent)"
        />
        <circle
          cx="100"
          cy="140"
          r="8"
          fill="#e0f2fe"
          stroke="#38bdf8"
          strokeWidth="2.5"
          filter="url(#askBotGlow)"
        />

        <rect x="44" y="76" width="12" height="28" rx="6" fill="url(#askBotBlueAccent)" />
        <rect x="144" y="76" width="12" height="28" rx="6" fill="url(#askBotBlueAccent)" />

        <rect
          x="52"
          y="48"
          width="96"
          height="72"
          rx="34"
          fill="url(#askBotBodyGrad)"
          stroke="#cbd5e1"
          strokeWidth="2"
        />
        <path d="M84 48 Q100 42 116 48 Z" fill="url(#askBotBlueAccent)" />

        <rect x="64" y="60" width="72" height="48" rx="20" fill="url(#askBotScreenGrad)" />

        <ellipse cx="77" cy="94" rx="5" ry="2.5" fill="#f43f5e" opacity="0.4" />
        <ellipse cx="123" cy="94" rx="5" ry="2.5" fill="#f43f5e" opacity="0.4" />

        <g filter="url(#askBotGlow)">
          <g className="bot-eyes">
            <rect x="76" y="76" width="14" height="16" rx="7" fill="#7dd3fc" />
            <rect x="110" y="76" width="14" height="16" rx="7" fill="#7dd3fc" />
          </g>
          <path
            d="M90 95 Q100 103 110 95"
            stroke="#7dd3fc"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </g>
    </svg>
  );
}
import { askSumeetFaqs } from "@/content/data/faq";
import type { AssistantFaqItem } from "@/types/portfolio";

interface ChatEntry {
  entryId: string;
  faq: AssistantFaqItem;
}

export function AskSumeetWidget() {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<ChatEntry[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open && history.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [open, history]);

  const handleSelectFaq = (faq: AssistantFaqItem) => {
    setHistory((prev) => [
      ...prev,
      {
        entryId: `${faq.id}-${prev.length + 1}`,
        faq,
      },
    ]);
  };

  const handleGetInTouch = () => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("open-feedback-modal"));
  };

  const askedIds = new Set(history.map((item) => item.faq.id));

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {open ? (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="ask-sumeet-title"
          className="flex max-h-[min(80vh,560px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl sm:w-[390px]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
            <h2
              id="ask-sumeet-title"
              className="text-sm font-semibold tracking-tight text-[var(--text-primary)]"
            >
              Ask about Sumeet
            </h2>
            <div className="flex items-center gap-1">
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => setHistory([])}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask about Sumeet"
                className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
            <div className="max-w-[90%] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Hi! Pick a question below to explore Sumeet&apos;s backend experience, system scale,
              tech stack, or applied AI work.
            </div>

            {history.map(({ entryId, faq }) => (
              <div key={entryId} className="space-y-2.5">
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-medium leading-relaxed text-white dark:text-slate-950">
                    {faq.question}
                  </div>
                </div>

                <div className="max-w-[92%] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <p>{faq.answer}</p>
                  {faq.linkHref && faq.linkLabel && (
                    <Link
                      href={faq.linkHref}
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
                    >
                      {faq.linkLabel}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Suggested questions
            </p>
            <div className="mt-2 flex max-h-28 flex-wrap gap-1.5 overflow-y-auto pr-0.5">
              {askSumeetFaqs.map((faq) => {
                const alreadyAsked = askedIds.has(faq.id);
                return (
                  <button
                    key={faq.id}
                    type="button"
                    onClick={() => handleSelectFaq(faq)}
                    className={`rounded-md border px-2.5 py-1 text-left text-xs transition-colors ${
                      alreadyAsked
                        ? "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    }`}
                  >
                    {faq.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
              <span className="text-xs text-[var(--text-muted)]">
                Want to ask something else?
              </span>
              <button
                type="button"
                onClick={handleGetInTouch}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-medium text-white dark:text-slate-950 transition-opacity hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Get in touch
              </button>
            </div>
          </div>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask about Sumeet"
          title="Ask about Sumeet"
          className="ask-bot-trigger group relative flex h-20 w-20 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-none sm:h-24 sm:w-24"
        >
          <AnimatedChatbotIcon className="h-full w-full drop-shadow-md" />
        </button>
      )}
    </div>
  );
}

