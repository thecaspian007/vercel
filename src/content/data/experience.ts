import type { ExperienceItem, AchievementItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "sifthub",
    organization: "SiftHub",
    role: "Senior Software Engineer",
    period: "December 2024 – Present",
    summary:
      "Building backend architecture, multi-tenant isolation, enterprise SaaS integrations, usage metering, and AI/RAG workflows for an enterprise AI sales and revenue intelligence platform supporting 30+ enterprise customers.",
    focusAreas: [
      "Enterprise SaaS",
      "Backend Architecture",
      "Multi-Tenant Systems",
      "Distributed Workflows",
      "AI and RAG Systems",
      "Enterprise Integrations",
      "Usage Tracking & Licensing",
    ],
    highlights: [
      "Contributed to multi-tenant architecture spanning Enterprise, Starter, and Trial tiers with tenant isolation, organization-level configuration, entitlements, quotas, rate limiting, and usage-based billing/overage tracking.",
      "Built and maintained backend pipelines supporting 20+ enterprise SaaS integrations (Salesforce, Zoom, Notion, Outlook, Gong, SharePoint, Confluence) and data ingestion into RAG workflows.",
      "Built automated RFP autofilling workflows across 50+ vendor portals alongside enterprise governance capabilities (RBAC, public/private/client sharing, immutable snapshots, read-only forks, and multi-account org/sandbox switching).",
    ],
    relatedProjects: ["enterprise-ai-saas"],
  },
  {
    id: "idfy-senior",
    organization: "IDfy",
    role: "Senior Software Engineer",
    period: "July 2023 – November 2024",
    summary:
      "Led and scaled backend and real-time communication services for IDfy's Video KYC platform, supporting high-concurrency enterprise financial workloads and automated review pipelines.",
    focusAreas: [
      "Real-Time Video KYC",
      "Backend Engineering",
      "Distributed Systems",
      "Production Reliability",
      "Cloud-Native Infrastructure",
    ],
    highlights: [
      "Operated and improved reliability for real-time P2P Video KYC infrastructure built with Java microservices, WebRTC, Janus, and RabbitMQ supporting 100K+ daily calls, 7K+ concurrent sessions, and 900+ RPS peak IPL-season onboarding traffic for Dream11.",
      "Contributed to RBI Video KYC review workflow automation that expanded daily review capacity from ~2,000 to 25,000 reviews and reduced turnaround time from ~2 days to under 5 minutes.",
      "Worked on custom domain infrastructure (DNS, Kubernetes Ingress, load balancers, and tenant-aware routing) for enterprise customers.",
    ],
    relatedProjects: [
      "real-time-video-kyc",
      "rbi-review-workflow",
      "custom-domain-infrastructure",
    ],
  },
  {
    id: "idfy-se",
    organization: "IDfy",
    role: "Software Engineer",
    period: "July 2021 – June 2023",
    summary:
      "Built core backend microservices, real-time communication workflows, third-party integrations, and operational data processing pipelines for enterprise identity verification.",
    focusAreas: [
      "Backend Services",
      "Real-Time Communication",
      "Microservices",
      "Integrations",
      "Data Processing",
    ],
    highlights: [
      "Developed Java-based backend services, asynchronous RabbitMQ workflows, and session lifecycle management for Video KYC operations serving major Indian financial institutions.",
      "Supported observability and analytics pipelines using ClickHouse, Logstash, Kibana, Grafana, and Metabase to diagnose production issues and monitor session health.",
    ],
    relatedProjects: ["real-time-video-kyc", "rbi-review-workflow"],
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "O'Reilly Architectural Katas — FishyWatch Finalist (Top 8)",
    context: "O'Reilly Architectural Katas (April 2024, Team TechTitans)",
    detail:
      "Shortlisted among the top 8 teams globally in the semifinals and received the highest jury and audience votes in the finals for the FishyWatch distributed aquaculture monitoring architecture.",
    url: "https://github.com/thecaspian007/FishyWatch-O-rielly-Katas-24",
  },
  {
    title: "IDfy Bigg Hack — PII Data Vault Winner",
    context: "IDfy Internal Hackathon",
    detail:
      "Winning project focused on secure storage and controlled access patterns for Personally Identifiable Information (PII).",
    needsConfirmation: true,
  },
  {
    title: "AWS Certification Training",
    context: "Cloud Architecture & AWS Services",
    detail:
      "Completed structured AWS certification training covering core compute, storage, networking, IAM, and serverless/containerized deployment patterns.",
    needsConfirmation: true,
  },
  {
    title: "15 Google Cloud Platform (GCP) Skill Badges",
    context: "Google Cloud Skills Boost",
    detail:
      "Earned 15 GCP skill badges spanning Kubernetes Engine (GKE), Cloud Run, Pub/Sub, observability, and cloud infrastructure.",
    needsConfirmation: true,
  },
];

