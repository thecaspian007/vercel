import { getAllProjects } from "@/lib/content";
import { additionalProjects } from "@/content/data/additional-projects";
import { mediumArticles } from "@/content/data/medium-articles";
import { siteConfig } from "@/content/data/profile";
import { skillDomains } from "@/content/data/skills";
import type { CommandPaletteItem } from "@/types/portfolio";

export function getCommandPaletteItems(): CommandPaletteItem[] {
  const projects = getAllProjects();

  const navigationItems: CommandPaletteItem[] = [
    {
      id: "nav-about",
      title: "About",
      subtitle: "Profile, education, experience timeline, and technical expertise",
      category: "Navigation",
      keywords: ["home", "about", "sumeet", "bits pilani", "sifthub", "idfy", "career"],
      href: "/",
    },
    {
      id: "nav-work",
      title: "Engineering Work",
      subtitle: "Production case studies and public repositories",
      category: "Navigation",
      keywords: ["work", "projects", "case studies", "repositories", "sifthub", "idfy"],
      href: "/work",
    },
    {
      id: "nav-writing",
      title: "Technical Writing",
      subtitle: "Published engineering articles on Medium",
      category: "Navigation",
      keywords: ["writing", "articles", "blog", "medium", "notes"],
      href: "/writing",
    },
    {
      id: "nav-resume",
      title: "Resume / CV",
      subtitle: "View and download Sumeet Singh CV",
      category: "Navigation",
      keywords: ["resume", "cv", "pdf", "download", "experience"],
      href: "/resume",
    },
    {
      id: "nav-contact",
      title: "Contact",
      subtitle: siteConfig.email,
      category: "Navigation",
      keywords: ["contact", "email", "hire", "github", "linkedin"],
      href: "/contact",
    },
  ];

  const caseStudyItems: CommandPaletteItem[] = projects.map((project) => ({
    id: `project-${project.slug}`,
    title: project.title,
    subtitle: `${project.organization} · ${project.keyOutcome}`,
    category: "Case Studies",
    keywords: [
      project.organization,
      project.shortTitle,
      project.role,
      project.summary,
      ...project.categories,
      ...project.stack,
    ],
    href: `/work/${project.slug}`,
  }));

  const publicRepoItems: CommandPaletteItem[] = additionalProjects
    .filter((item) => Boolean(item.githubUrl))
    .map((item) => ({
      id: `repo-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: item.title,
      subtitle: `${item.category} · GitHub repository`,
      category: "Case Studies",
      keywords: [item.category, item.description, ...item.stack],
      href: item.githubUrl,
      external: true,
    }));

  const articleItems: CommandPaletteItem[] = mediumArticles.map((article, index) => ({
    id: `article-${index}`,
    title: article.title,
    subtitle: `Medium · ${article.tags.join(", ")}`,
    category: "Articles",
    keywords: [article.summary, ...article.tags, "medium"],
    href: article.url,
    external: true,
  }));

  const skillItems: CommandPaletteItem[] = skillDomains.map((group) => {
    const allSkills = [...group.primary, ...group.working];
    return {
      id: `skill-${group.domain.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: group.domain,
      subtitle: allSkills.slice(0, 6).join(", "),
      category: "Skills",
      keywords: [group.description, ...allSkills],
      href: "/#expertise-heading",
    };
  });

  const actionItems: CommandPaletteItem[] = [
    {
      id: "action-download-resume",
      title: "Download Resume (PDF)",
      subtitle: "Download Sumeet_Singh_CV.pdf directly",
      category: "Actions",
      keywords: ["download", "resume", "cv", "pdf"],
      actionId: "download-resume",
    },
    {
      id: "action-get-in-touch",
      title: "Get in touch / Send feedback",
      subtitle: `Send a message directly to ${siteConfig.email}`,
      category: "Actions",
      keywords: ["feedback", "question", "message", "contact", "email", "get in touch"],
      actionId: "open-feedback",
    },
    {
      id: "action-copy-email",
      title: `Copy email (${siteConfig.email})`,
      subtitle: "Copy email address to clipboard",
      category: "Actions",
      keywords: ["copy", "email", "gmail", siteConfig.email],
      actionId: "copy-email",
    },
    {
      id: "action-toggle-theme",
      title: "Toggle Light / Dark theme",
      subtitle: "Switch color appearance",
      category: "Actions",
      keywords: ["theme", "dark", "light", "mode", "appearance"],
      actionId: "toggle-theme",
    },
    {
      id: "action-github",
      title: "Open GitHub (@thecaspian007)",
      subtitle: siteConfig.github,
      category: "Actions",
      keywords: ["github", "repositories", "code"],
      href: siteConfig.github,
      external: true,
    },
    {
      id: "action-linkedin",
      title: "Open LinkedIn profile",
      subtitle: "linkedin.com/in/sumeet-singh-724839133",
      category: "Actions",
      keywords: ["linkedin", "profile", "career"],
      href: siteConfig.linkedin,
      external: true,
    },
    {
      id: "action-leetcode",
      title: "Open LeetCode profile",
      subtitle: "leetcode.com/u/sumeet_singh369",
      category: "Actions",
      keywords: ["leetcode", "dsa", "algorithms", "coding"],
      href: siteConfig.leetcode,
      external: true,
    },
  ];

  return [
    ...navigationItems,
    ...actionItems,
    ...caseStudyItems,
    ...articleItems,
    ...skillItems,
    ...publicRepoItems,
  ];
}
