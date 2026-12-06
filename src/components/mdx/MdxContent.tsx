import React from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagrams";
import { MermaidDiagram } from "@/components/diagrams/MermaidDiagram";
import { ExpandableDetail } from "@/components/ui/ExpandableDetail";
import { Callout } from "@/components/mdx/Callout";
import { slugifyHeading } from "@/lib/content";

function extractTextContent(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextContent).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractTextContent(node.props.children);
  }
  return "";
}

function createHeadingCounter() {
  const seen = new Map<string, number>();

  return function getHeadingId(children: React.ReactNode): string {
    const rawText = extractTextContent(children).trim();
    const base = slugifyHeading(rawText);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };
}

export function MdxContent({ source }: { source: string }) {
  const getHeadingId = createHeadingCounter();

  const components = {
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const id = getHeadingId(children);
      return (
        <h2 id={id} {...props}>
          {children}
        </h2>
      );
    },
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const id = getHeadingId(children);
      return (
        <h3 id={id} {...props}>
          {children}
        </h3>
      );
    },
    ArchitectureDiagram,
    MermaidDiagram,
    ExpandableDetail,
    Callout,
  };

  return (
    <div className="prose-engineering">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
          },
        }}
      />
    </div>
  );
}

