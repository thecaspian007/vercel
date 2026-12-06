import type { Metadata } from "next";
import { siteConfig } from "@/content/data/profile";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  tags,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${siteConfig.siteUrl}${path}`;
  const fullTitle =
    path === "/" ? siteConfig.seoTitle : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type,
      ...(type === "article" && {
        publishedTime,
        modifiedTime,
        tags,
        authors: [siteConfig.name],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

