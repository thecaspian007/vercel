import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  ArticleData,
  ArticleFrontmatter,
  ProjectData,
  ProjectFrontmatter,
  TocHeading,
} from "@/types/portfolio";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");
const PROJECTS_DIR = path.join(CONTENT_ROOT, "projects");
const WRITING_DIR = path.join(CONTENT_ROOT, "writing");

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split("\n");
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();
  let inFence = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const rawText = match[2].replace(/`/g, "").trim();
    const baseId = slugifyHeading(rawText);
    const count = seen.get(baseId) ?? 0;
    seen.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;

    headings.push({ id, text: rawText, level });
  }

  return headings;
}

function readMdxDirectory<TFrontmatter>(
  dir: string
): Array<{ frontmatter: TFrontmatter; content: string; headings: TocHeading[] }> {
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data, content } = matter(raw);
    const slug = (data.slug as string | undefined) || file.replace(/\.mdx$/, "");
    const frontmatter = { ...data, slug } as TFrontmatter;
    return {
      frontmatter,
      content,
      headings: extractHeadings(content),
    };
  });
}

export function getAllProjects(): ProjectData[] {
  const items = readMdxDirectory<ProjectFrontmatter>(PROJECTS_DIR);
  return items
    .map((item) => ({
      ...item.frontmatter,
      content: item.content,
      headings: item.headings,
    }))
    .sort((a, b) => a.priority - b.priority);
}

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getAllArticles(): ArticleData[] {
  const items = readMdxDirectory<ArticleFrontmatter>(WRITING_DIR);
  return items
    .map((item) => ({
      ...item.frontmatter,
      content: item.content,
      headings: item.headings,
    }))
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

