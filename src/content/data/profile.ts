export const siteConfig = {
  name: "Sumeet Singh",
  role: "Senior Software Engineer",
  headline:
    "Senior Software Engineer with 5+ years of experience building scalable backend systems, distributed platforms, cloud-native applications, real-time communication platforms, and AI-powered enterprise solutions.",
  supportingDescription:
    "Senior Software Engineer with 5+ years of experience building production-grade backend systems, cloud-native applications, distributed architectures, real-time communication platforms, and AI-powered enterprise solutions.",
  email: "ssumeet389@gmail.com",
  github: "https://github.com/thecaspian007",
  githubProfileRepo: "https://github.com/thecaspian007/thecaspian007",
  linkedin: "https://www.linkedin.com/in/sumeet-singh-724839133/",
  leetcode: "https://leetcode.com/u/sumeet_singh369/",
  medium: "https://medium.com/@sumeetprince.kumar",
  resumePath: "/resume/Sumeet_Singh_CV.pdf",
  resumeGithubUrl:
    "https://github.com/thecaspian007/thecaspian007/blob/main/assets/Sumeet_Singh.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sumeetsingh.dev",
  seoTitle: "Sumeet Singh | Senior Software Engineer",
  seoDescription:
    "Portfolio of Sumeet Singh, Senior Software Engineer specializing in backend engineering, distributed systems, Java, Spring Boot, cloud-native applications, and applied AI.",
  highlightTechnologies: [
    "Java",
    "Python",
    "Cloud (AWS · GCP · Azure)",
    "Kubernetes",
    "Distributed Systems",
    "LLMs & RAG",
    "AI Agents & MCP",
  ],
};

export interface SnapshotMetric {
  value: string;
  label: string;
  scope: string;
  context: string;
}

export const professionalSnapshot: SnapshotMetric[] = [
  {
    value: "5+ yrs",
    label: "Backend & Distributed Systems",
    scope: "Experience",
    context: "Production engineering across IDfy (2021–2024) and SiftHub (2024–Present).",
  },
  {
    value: "50+",
    label: "Automated RFP Vendor Portals",
    scope: "Applied AI",
    context: "Built vendor-portal-agnostic questionnaire autofill using Amazon Bedrock AgentCore page classification, LLM extraction, and stateful multi-tab iteration.",
  },
  {
    value: "30+",
    label: "Enterprise Customers",
    scope: "Platform Reach",
    context: "Supported on SiftHub's multi-tenant AI SaaS platform.",
  },
  {
    value: "20+",
    label: "SaaS Integrations",
    scope: "Ecosystem",
    context: "Enterprise connectors including Salesforce, Gong, Zoom, Notion, Confluence, Outlook, and SharePoint.",
  },
  {
    value: "900+ RPS",
    label: "Peak IPL Onboarding Load",
    scope: "Platform Scale",
    context: "Handled 900+ RPS during IPL season for Dream11 account onboarding and KYC on IDfy.",
  },
  {
    value: "100K+",
    label: "Daily Real-Time Calls",
    scope: "Platform Scale",
    context: "Supported on IDfy's Video KYC platform powered by WebRTC, Janus, and Ant Media servers.",
  },
  {
    value: "7K+",
    label: "Concurrent Video Sessions",
    scope: "Platform Scale",
    context: "Peak concurrent real-time sessions supported across enterprise KYC workloads.",
  },
  {
    value: "2K → 80K",
    label: "Daily Review Capacity",
    scope: "Team & Engineering Impact",
    context: "40× operational throughput expansion for RBI-compliant Video KYC review workflows.",
  },
  {
    value: "2d → <60s",
    label: "Review Turnaround Time",
    scope: "Operational Impact",
    context: "Reduced end-to-end KYC review turnaround from ~2 days to under 60 seconds.",
  },
];

export const educationInfo = {
  institution: "BITS Pilani, Pilani Campus",
  url: "https://www.bits-pilani.ac.in/pilani/",
  duration: "August 2016 – June 2021",
  program: "Five-year full-time Integrated Dual Degree Program",
  degrees: ["M.Sc. Mathematics (Hons.)", "B.E. Chemical Engineering (Hons.)"],
  notes:
    "Completed the five-year integrated dual-degree curriculum combining rigorous quantitative foundations in mathematics with Computer Science, Data Science and Statistics electives.",
};

export const engineeringPhilosophy = [
  {
    title: "Simplicity over unnecessary complexity",
    description:
      "Prefer boring, debuggable architectures (clear service boundaries, explicit contracts, and minimal moving parts) until scale or product constraints genuinely demand more.",
  },
  {
    title: "Designing for failure",
    description:
      "Networks partition, downstream SaaS APIs rate-limit, and queues redeliver messages. Idempotency, bounded retries, timeouts, and graceful degradation are baseline design requirements.",
  },
  {
    title: "Scalability with maintainability",
    description:
      "Throughput gains only hold if the team can evolve the codebase safely. Optimize hot paths and data models while keeping operational complexity within the team's bandwidth.",
  },
  {
    title: "Observability as a first-class concern",
    description:
      "Structured logs, correlation IDs, queue depth metrics, and latency distributions should ship with every feature; production debugging should rely on telemetry, not guesswork.",
  },
  {
    title: "Clear ownership",
    description:
      "Own services end-to-end from API and schema design through deployment, alerting, and incident post-mortems, with honest clarity about what worked and what did not.",
  },
  {
    title: "Pragmatic engineering decisions",
    description:
      "Balance correctness, delivery speed, and operational cost by documenting trade-offs explicitly rather than chasing architectural trends.",
  },
  {
    title: "Continuous learning",
    description:
      "Stay grounded in distributed systems fundamentals while thoughtfully applying emerging capabilities like LLMs, RAG pipelines, and agentic workflows where they solve real problems.",
  },
];
