import type { PlannedArticle } from "@/types/portfolio";

export const plannedArticles: PlannedArticle[] = [
  {
    slug: "building-usage-based-billing-and-rate-limiting",
    title: "Building Usage-Based Billing and Rate Limiting",
    summary:
      "Practical patterns for combining sliding-window Redis rate limiters with asynchronous usage metering, quota entitlements, and overage reconciliation in multi-tenant SaaS.",
    tags: ["SaaS", "Redis", "Rate Limiting", "Billing"],
    relatedProjects: ["enterprise-ai-saas"],
    status: "Outline",
    outline: [
      "Separating fast-path enforcement (Redis token bucket) from durable billing ledgers",
      "Modeling plan entitlements, soft limits, and hard overage caps",
      "Handling bursty AI/LLM token and ingestion workloads without double-charging",
    ],
  },
  {
    slug: "designing-reliable-event-driven-workflows",
    title: "Designing Reliable Event-Driven Workflows",
    summary:
      "Choreography vs. orchestration, saga compensation, state transitions, and avoiding split-brain state across microservices and message queues.",
    tags: ["Distributed Systems", "Event-Driven", "Microservices"],
    relatedProjects: ["rbi-review-workflow", "enterprise-ai-saas"],
    status: "Outline",
    outline: [
      "When to pick orchestrators over pure pub/sub choreography",
      "Explicit workflow state machines and idempotent step transitions",
      "Queue partitioning, backpressure, and DLQ replay tooling",
    ],
  },
  {
    slug: "designing-rag-pipelines-for-enterprise-data",
    title: "Designing RAG Pipelines for Enterprise Data",
    summary:
      "Architectural considerations for ingesting heterogeneous enterprise connectors, normalizing permissions, chunking documents, and enforcing tenant isolation in vector search.",
    tags: ["RAG", "AI Engineering", "Vector Search", "Security"],
    relatedProjects: ["enterprise-ai-saas"],
    status: "Outline",
    outline: [
      "Connector ingestion pipelines, incremental sync, and document normalization",
      "Permission-aware retrieval (ACL filtering before vs. after vector similarity)",
      "Balancing chunk granularity, metadata enrichment, and retrieval latency",
    ],
  },
  {
    slug: "production-considerations-for-llm-powered-applications",
    title: "Production Considerations for LLM-Powered Applications",
    summary:
      "Moving LLM features beyond prototypes: structured outputs, fallback models, cost/latency budgets, evaluation harnesses, and trace observability.",
    tags: ["LLMs", "Production", "Observability", "AWS Bedrock"],
    relatedProjects: ["enterprise-ai-saas"],
    status: "Planned",
    outline: [
      "Latency budgets, streaming UX, and model tiering",
      "Guardrails, deterministic fallbacks, and schema validation",
      "Tracing prompts, context retrieval, and token usage with tools like Langfuse",
    ],
  },
  {
    slug: "lessons-from-building-and-operating-microservices",
    title: "Lessons from Building and Operating Microservices",
    summary:
      "Hard-won lessons on service boundaries, shared database anti-patterns, contract versioning, and operational overhead in production backend teams.",
    tags: ["Microservices", "Java", "Spring Boot", "Architecture"],
    relatedProjects: ["real-time-video-kyc", "rbi-review-workflow"],
    status: "Planned",
    outline: [
      "Modular monoliths vs. distributed services: aligning boundaries with change velocity",
      "Avoiding distributed monoliths and synchronous call-chain cascades",
      "Backward-compatible API and event schema evolution",
    ],
  },
  {
    slug: "designing-cloud-native-backend-systems",
    title: "Designing Cloud-Native Backend Systems",
    summary:
      "Notes on running Java and Python workloads on Kubernetes (EKS/GKE), graceful shutdowns, health probes, ingress routing, and multi-AZ resilience.",
    tags: ["Kubernetes", "AWS", "GCP", "Cloud-Native"],
    relatedProjects: ["custom-domain-infrastructure", "enterprise-ai-saas"],
    status: "Planned",
    outline: [
      "Graceful SIGTERM handling and zero-downtime rolling deployments",
      "Readiness vs. liveness probes for services with DB and broker dependencies",
      "Ingress, DNS routing, and TLS termination patterns for tenant domains",
    ],
  },
  {
    slug: "observability-and-debugging-in-distributed-systems",
    title: "Observability and Debugging in Distributed Systems",
    summary:
      "Correlating logs, metrics, and queue telemetry across asynchronous boundaries using Grafana, Kibana/Logstash, ClickHouse, and CloudWatch.",
    tags: ["Observability", "Grafana", "ClickHouse", "Debugging"],
    relatedProjects: ["real-time-video-kyc", "rbi-review-workflow"],
    status: "Planned",
    outline: [
      "Propagation of correlation and trace IDs across HTTP and message brokers",
      "Designing actionable dashboards around SLIs rather than noisy infra metrics",
      "Debugging tail latency and silent consumer lag in production",
    ],
  },
];

