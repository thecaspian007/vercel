import React from "react";
import { AlertTriangle, Info, CheckCircle2 } from "lucide-react";

interface CalloutProps {
  type?: "info" | "placeholder" | "note";
  title?: string;
  children: React.ReactNode;
}

export function Callout({
  type = "info",
  title,
  children,
}: CalloutProps) {
  const config = {
    info: {
      icon: Info,
      container:
        "border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 text-[var(--text-secondary)]",
      titleColor: "text-[var(--accent-primary)]",
    },
    note: {
      icon: CheckCircle2,
      container:
        "border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary-soft)] text-[var(--text-secondary)]",
      titleColor: "text-[var(--accent-secondary)]",
    },
    placeholder: {
      icon: AlertTriangle,
      container:
        "border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--text-secondary)]",
      titleColor: "text-[var(--warning-text)]",
    },
  }[type];

  const Icon = config.icon;

  return (
    <aside
      className={`my-6 rounded-lg border px-4 py-3.5 text-sm leading-relaxed ${config.container}`}
    >
      <div className="flex items-start gap-2.5">
        <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.titleColor}`} aria-hidden="true" />
        <div className="min-w-0 flex-1">
          {title && (
            <p className={`mb-1 font-mono text-xs font-semibold uppercase tracking-wide ${config.titleColor}`}>
              {title}
            </p>
          )}
          <div className="[&>p]:m-0 [&>p+p]:mt-2">{children}</div>
        </div>
      </div>
    </aside>
  );
}

