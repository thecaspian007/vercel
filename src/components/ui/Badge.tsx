import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "subtle" | "warning";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default:
      "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
    accent:
      "border-transparent bg-[var(--accent-soft)] text-[var(--accent-primary)]",
    subtle:
      "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]",
    warning:
      "border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning-text)]",
  };

  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-xs font-medium ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

