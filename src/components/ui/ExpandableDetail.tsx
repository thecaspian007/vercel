"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface ExpandableDetailProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function ExpandableDetail({
  title,
  subtitle,
  defaultOpen = false,
  children,
}: ExpandableDetailProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="my-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[var(--bg-subtle)]/60"
      >
        <div>
          <span className="block text-sm font-semibold text-[var(--text-primary)]">
            {title}
          </span>
          {subtitle && (
            <span className="mt-0.5 block text-xs text-[var(--text-muted)]">
              {subtitle}
            </span>
          )}
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="border-t border-[var(--border-subtle)] px-4 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          {children}
        </div>
      )}
    </div>
  );
}

