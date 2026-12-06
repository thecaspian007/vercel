"use client";

import { useEffect, useId, useState } from "react";
import { useTheme } from "@/components/theme/ThemeProvider";

interface MermaidDiagramProps {
  chart?: string;
  caption?: string;
  title?: string;
}

export function MermaidDiagram({
  chart = "",
  caption,
  title,
}: MermaidDiagramProps) {
  const { theme, mounted } = useTheme();
  const rawId = useId();
  const safeId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const normalizedChart = chart.replace(/\\n/g, "\n").trim();

  useEffect(() => {
    if (!mounted || !normalizedChart) return;
    let cancelled = false;

    async function renderChart() {
      try {
        const mermaidModule = await import("mermaid");
        const mermaid = mermaidModule.default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: theme === "dark" ? "dark" : "neutral",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        });

        const { svg: renderedSvg } = await mermaid.render(
          `${safeId}-${theme}`,
          normalizedChart
        );
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      }
    }

    renderChart();
    return () => {
      cancelled = true;
    };
  }, [normalizedChart, theme, mounted, safeId]);

  return (
    <figure className="my-7 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--diagram-bg)]">
      {title && (
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 px-4 py-2 font-mono text-xs font-medium text-[var(--text-secondary)]">
          {title}
        </div>
      )}
      <div className="overflow-x-auto p-4 sm:p-6">
        {svg && !error ? (
          <div
            className="flex min-w-[420px] justify-center [&_svg]:max-w-full [&_svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <pre className="m-0 overflow-x-auto rounded bg-[var(--bg-code)] p-3 font-mono text-xs text-[var(--text-secondary)]">
            {normalizedChart}
          </pre>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 px-4 py-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
