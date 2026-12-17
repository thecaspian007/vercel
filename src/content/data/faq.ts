import type { AssistantFaqItem } from "@/types/portfolio";

export const askSumeetFaqs: AssistantFaqItem[] = [
  {
    id: "roles-and-focus",
    shortLabel: "Target roles & focus",
    question: "What roles are you targeting and what is your core expertise?",
    answer:
      "I am a Senior Software Engineer with 5+ years of experience targeting Senior Software Engineer, Senior Backend Engineer, and Senior Java Backend Engineer roles. My core strengths are backend engineering with Java and Spring Boot, distributed event-driven systems, cloud-native AWS/GCP/Kubernetes infrastructure, high-concurrency real-time systems, and applied AI / RAG workflows.",
  },
  {
    id: "sifthub-work",
    shortLabel: "Current work at SiftHub",
    question: "What are you building currently at SiftHub?",
    answer:
      "As a Senior Software Engineer at SiftHub (Dec 2024 to Present), I build multi-tenant SaaS architecture across Trial, Starter, and Enterprise tiers, including tenant isolation, <50 ms Java and Python rate-limiting microservices, usage-based billing, and multi-account org/sandbox switching supporting 30+ enterprise customers. I also built pipelines across 20+ SaaS integrations feeding RAG workflows, Amazon Bedrock AgentCore questionnaire autofill across 50+ vendor portals, and RBAC-controlled conversation sharing with immutable snapshots.",
    linkLabel: "Read SiftHub case study",
    linkHref: "/work/enterprise-ai-saas",
  },
  {
    id: "idfy-scale",
    shortLabel: "Scale & impact at IDfy",
    question: "What scale and impact did you deliver at IDfy?",
    answer:
      "From July 2021 to November 2024 (Software Engineer to Senior Software Engineer), I built and operated Java microservices powering IDfy's real-time Video KYC platform (WebRTC, Janus, Ant Media, RabbitMQ), supporting 100K+ daily calls, 7K+ concurrent sessions, and 900+ RPS peak IPL onboarding traffic for Dream11. I also contributed to RBI Video KYC review automation that expanded daily review capacity from 2,000 to 80,000 reviews and cut turnaround from ~2 days to under 60 seconds, along with custom enterprise domain routing.",
    linkLabel: "Read Video KYC case study",
    linkHref: "/work/real-time-video-kyc",
  },
  {
    id: "tech-stack",
    shortLabel: "Backend & cloud stack",
    question: "What is your primary backend and cloud stack?",
    answer:
      "My daily production stack centers on Java, Spring Boot, Python, FastAPI, REST/Webhooks/WebSockets, MySQL, PostgreSQL, MongoDB, Redis, and AWS (EKS, EC2, S3, RDS, IAM, Lambda, SQS/SNS, API Gateway, CloudWatch) with Kubernetes and Docker. I also have production and working experience with Go (Gin), Elixir/Phoenix, Kafka, RabbitMQ, ClickHouse, Elasticsearch, GCP (GKE, Cloud Run, Pub/Sub), Azure, Grafana, and Kibana.",
  },
  {
    id: "applied-ai",
    shortLabel: "Applied AI & AgentCore",
    question: "What is your Applied AI and LLM engineering experience?",
    answer:
      "At SiftHub, I engineered vendor-portal-agnostic RFP and security questionnaire autofill across 50+ vendor portals using Amazon Bedrock AgentCore page classification, LLM question extraction and answer generation, stateful multi-tab iteration, and RAG over 20+ enterprise SaaS connectors (Salesforce, Gong, Zoom, Notion, Confluence, Outlook, SharePoint), backed by vector databases, LangGraph, MCP, and Langfuse.",
    linkLabel: "Read AgentCore case study",
    linkHref: "/work/sifthub-agentcore-questionnaire-autofill",
  },
  {
    id: "system-design",
    shortLabel: "System design highlights",
    question: "What system design or architecture work best represents you?",
    answer:
      "In production, highlights include sub-50 ms multi-tenant rate limiting and overage throttling on AWS EKS and 40x review throughput scaling (2K to 80K/day) using event-driven queues and state-machine reliability. Outside work, my team (Team TechTitans) reached Top 8 semifinalist and Runner-up in the O'Reilly Architectural Katas (April 2024) for FishyWatch, and I won IDfy Bigg Hack with PII Data Vault.",
    linkLabel: "Read FishyWatch architecture",
    linkHref: "/work/fishywatch",
  },
  {
    id: "education",
    shortLabel: "Education",
    question: "What is your educational background?",
    answer:
      "I completed the five-year full-time Integrated Dual Degree program at BITS Pilani, Pilani Campus (2016 to 2021): M.Sc. Mathematics (Hons.) and B.E. Chemical Engineering (Hons.), paired with Computer Science, Data Science, and Statistics electives.",
  },
  {
    id: "resume-contact",
    shortLabel: "Resume & contact",
    question: "Where can I view your resume or contact you directly?",
    answer:
      "You can preview and download my CV on the Resume page, browse architecture case studies under Work, or click Get in touch below to send a message straight to ssumeet389@gmail.com.",
    linkLabel: "Open Resume / CV",
    linkHref: "/resume",
  },
];
