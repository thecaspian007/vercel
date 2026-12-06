import type { SkillDomain } from "@/types/portfolio";

export const skillDomains: SkillDomain[] = [
  {
    domain: "Backend",
    description:
      "Primary engineering focus: building strongly typed, concurrent APIs, multi-tenant services, and webhook/real-time backends.",
    primary: ["Java", "Spring Boot", "REST APIs", "Webhooks", "WebSockets"],
    working: [
      "Python",
      "FastAPI",
      "Elixir",
      "Phoenix",
      "GraphQL",
      "Firebase",
      "ngrok",
      "Nginx",
    ],
  },
  {
    domain: "Distributed Systems",
    description:
      "Designing asynchronous pipelines, decoupled microservices, and fault-tolerant event-driven workflows.",
    primary: [
      "Microservices",
      "Event-Driven Architecture",
      "Asynchronous Processing",
      "Distributed Workflows",
    ],
    working: ["Kafka", "RabbitMQ", "Amazon SQS", "Amazon SNS"],
  },
  {
    domain: "Databases",
    description:
      "Schema modeling, query optimization, caching layers, full-text search, analytical stores, and vector retrieval.",
    primary: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
    working: ["Supabase", "Elasticsearch", "ClickHouse", "Vector Databases"],
  },
  {
    domain: "Cloud and Infrastructure",
    description:
      "Deploying and operating containerized microservices, serverless glue, ingress routing, and managed cloud resources.",
    primary: ["AWS", "Kubernetes", "Docker", "AWS EKS", "EC2", "S3", "RDS", "IAM"],
    working: ["Lambda", "CloudWatch", "GCP", "GCP GKE", "Cloud Run", "Pub/Sub", "Azure"],
  },
  {
    domain: "Observability",
    description:
      "Production telemetry, log aggregation, operational dashboards, and incident debugging across distributed services.",
    primary: ["Grafana", "AWS CloudWatch", "Kibana", "Logstash"],
    working: ["Metabase", "GCP Log Explorer"],
  },
  {
    domain: "AI Engineering",
    description:
      "Applied AI backend engineering: ingestion, chunking, embedding pipelines, retrieval quality, and agentic orchestration.",
    primary: ["LLMs", "RAG", "Embeddings", "AWS Bedrock"],
    working: ["LangGraph", "MCP", "Langfuse", "Prompt Engineering", "Agentic Workflows"],
  },
  {
    domain: "Engineering Practices",
    description:
      "Core senior engineering habits applied across architecture reviews, production operations, and delivery.",
    primary: [
      "System Design",
      "API Design",
      "Performance Optimization",
      "Reliability Engineering",
      "Database Optimization",
    ],
    working: ["CI/CD", "Production Debugging"],
  },
];

