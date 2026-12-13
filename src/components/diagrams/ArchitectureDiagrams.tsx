import React from "react";

export type DiagramVariant =
  | "enterprise-ai-saas"
  | "sifthub-agentcore-autofill"
  | "sifthub-conversation-snapshots"
  | "real-time-video-kyc"
  | "rbi-review-workflow"
  | "custom-domain-infrastructure"
  | "fishywatch";

interface ArchitectureDiagramProps {
  variant: DiagramVariant;
  caption?: string;
}

function DiagramFrame({
  title,
  legend,
  caption,
  children,
}: {
  title: string;
  legend?: Array<{ label: string; tone: "core" | "async" | "data" | "external" }>;
  caption?: string;
  children: React.ReactNode;
}) {
  const toneClasses: Record<"core" | "async" | "data" | "external", string> = {
    core: "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]",
    async:
      "border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]",
    data: "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]",
    external:
      "border-dashed border-[var(--border-strong)] bg-transparent text-[var(--text-muted)]",
  };

  return (
    <figure className="my-7 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--diagram-bg)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 px-4 py-2.5">
        <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
          {title}
        </span>
        {legend && (
          <div className="flex flex-wrap items-center gap-2">
            {legend.map((item) => (
              <span
                key={item.label}
                className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] ${toneClasses[item.tone]}`}
              >
                {item.label}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="overflow-x-auto p-4 sm:p-6">{children}</div>
      {caption && (
        <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 px-4 py-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function SvgArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--diagram-stroke)" />
      </marker>
    </defs>
  );
}

function NodeBox({
  x,
  y,
  w,
  h,
  title,
  subtitle,
  tone = "core",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  tone?: "core" | "async" | "data" | "external";
}) {
  const stroke =
    tone === "core"
      ? "var(--accent-primary)"
      : tone === "async"
        ? "var(--accent-secondary)"
        : "var(--diagram-stroke)";
  const fill =
    tone === "external" ? "transparent" : "var(--diagram-node)";

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.25}
        strokeDasharray={tone === "external" ? "4 3" : undefined}
      />
      <text
        x={x + w / 2}
        y={subtitle ? y + h / 2 - 4 : y + h / 2 + 4}
        textAnchor="middle"
        fill="var(--text-primary)"
        fontSize="12"
        fontWeight="600"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 13}
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="10"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}

export function ArchitectureDiagram({
  variant,
  caption,
}: ArchitectureDiagramProps) {
  if (variant === "enterprise-ai-saas") {
    return (
      <DiagramFrame
        title="Conceptual Architecture · Multi-Tenant Enterprise AI SaaS"
        caption={
          caption ??
          "Conceptual separation between tenant-scoped request handling (licensing, RBAC, rate limits) and asynchronous SaaS ingestion / RAG indexing pipelines. Illustrates architectural layers without exposing proprietary internal topology."
        }
        legend={[
          { label: "Core API / Control", tone: "core" },
          { label: "Async / Event Bus", tone: "async" },
          { label: "Storage / Indexes", tone: "data" },
          { label: "External SaaS / LLM", tone: "external" },
        ]}
      >
        <svg
          viewBox="0 0 820 330"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="Conceptual architecture of a multi-tenant enterprise AI SaaS platform"
        >
          <SvgArrowDefs id="arr-saas" />

          <NodeBox
            x={16}
            y={46}
            w={150}
            h={58}
            title="Enterprise Clients"
            subtitle="Web App · Shared Links"
            tone="external"
          />
          <NodeBox
            x={210}
            y={30}
            w={185}
            h={90}
            title="API Gateway & Guard"
            subtitle="Tenant Context · RBAC · Quotas"
            tone="core"
          />
          <NodeBox
            x={445}
            y={30}
            w={175}
            h={90}
            title="Core SaaS Services"
            subtitle="Java / Spring Boot (EKS)"
            tone="core"
          />
          <NodeBox
            x={660}
            y={46}
            w={144}
            h={58}
            title="Redis"
            subtitle="Rate Limits · Cache"
            tone="data"
          />

          <NodeBox
            x={16}
            y={215}
            w={165}
            h={72}
            title="20+ SaaS Sources"
            subtitle="Salesforce · Gong · Notion · Zoom"
            tone="external"
          />
          <NodeBox
            x={225}
            y={215}
            w={180}
            h={72}
            title="Event Bus & Workers"
            subtitle="SQS · SNS · AWS Lambda"
            tone="async"
          />
          <NodeBox
            x={445}
            y={170}
            w={175}
            h={64}
            title="Ingestion & RAG"
            subtitle="Chunking · Embeddings · Retrieval"
            tone="async"
          />
          <NodeBox
            x={445}
            y={254}
            w={175}
            h={56}
            title="MongoDB · RDS · S3"
            subtitle="Tenant Data · Snapshots"
            tone="data"
          />
          <NodeBox
            x={660}
            y={170}
            w={144}
            h={64}
            title="Vector Index & LLM"
            subtitle="Semantic Search · Bedrock"
            tone="data"
          />
          <NodeBox
            x={660}
            y={254}
            w={144}
            h={56}
            title="Observability"
            subtitle="CloudWatch · Grafana · Langfuse"
            tone="external"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-saas)">
            <path d="M 166 75 H 208" />
            <path d="M 395 75 H 443" />
            <path d="M 620 75 H 658" />
            <path d="M 532 120 V 168" />
            <path d="M 532 234 V 252" />
            <path d="M 181 251 H 223" />
            <path d="M 405 232 L 443 204" />
            <path d="M 620 202 H 658" />
            <path d="M 315 215 V 150 H 490 V 122" />
          </g>
        </svg>
      </DiagramFrame>
    );
  }

  if (variant === "sifthub-agentcore-autofill") {
    return (
      <DiagramFrame
        title="Conceptual Architecture · Vendor-Portal-Agnostic Questionnaire Autofill"
        caption={
          caption ??
          "Stateful autofill loop combining Amazon Bedrock AgentCore page classification, LLM question extraction and answer generation, and tenant-scoped RAG over 20+ SaaS integrations."
        }
        legend={[
          { label: "Agentic Control", tone: "core" },
          { label: "Sync & Retrieval", tone: "async" },
          { label: "Knowledge Index", tone: "data" },
          { label: "External Portals / SaaS", tone: "external" },
        ]}
      >
        <svg
          viewBox="0 0 820 290"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="Conceptual architecture of vendor-portal-agnostic questionnaire autofill using Amazon Bedrock AgentCore"
        >
          <SvgArrowDefs id="arr-ac" />

          <NodeBox
            x={16}
            y={40}
            w={165}
            h={72}
            title="50+ Vendor Portals"
            subtitle="Multi-Tab · Multi-Page Forms"
            tone="external"
          />
          <NodeBox
            x={225}
            y={32}
            w={195}
            h={88}
            title="AgentCore Classifier"
            subtitle="Page Classification · Stateful Loop"
            tone="core"
          />
          <NodeBox
            x={465}
            y={32}
            w={175}
            h={88}
            title="Question & Answer LLM"
            subtitle="Extraction · Grounded Drafting"
            tone="core"
          />
          <NodeBox
            x={675}
            y={44}
            w={130}
            h={64}
            title="Autofill State"
            subtitle="Tabs · Sections · Progress"
            tone="data"
          />

          <NodeBox
            x={16}
            y={188}
            w={165}
            h={72}
            title="20+ SaaS Sources"
            subtitle="Salesforce · Confluence · Gong"
            tone="external"
          />
          <NodeBox
            x={225}
            y={188}
            w={195}
            h={72}
            title="Connector Ingestion"
            subtitle="SQS · SNS · Normalization"
            tone="async"
          />
          <NodeBox
            x={465}
            y={188}
            w={175}
            h={72}
            title="Tenant RAG Retrieval"
            subtitle="Embeddings · Vector Search"
            tone="data"
          />
          <NodeBox
            x={675}
            y={188}
            w={130}
            h={72}
            title="Guardrails & ACL"
            subtitle="Tenant Isolation"
            tone="core"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-ac)">
            <path d="M 181 76 H 223" />
            <path d="M 420 76 H 463" />
            <path d="M 640 76 H 673" />
            <path d="M 740 108 V 148 H 322 V 122" />
            <path d="M 181 224 H 223" />
            <path d="M 420 224 H 463" />
            <path d="M 640 224 H 673" />
            <path d="M 552 188 V 122" />
          </g>
        </svg>
      </DiagramFrame>
    );
  }

  if (variant === "sifthub-conversation-snapshots") {
    return (
      <DiagramFrame
        title="Conceptual Architecture · Conversation Sharing & Immutable Snapshots"
        caption={
          caption ??
          "Snapshot creation and read-only fork architecture isolating live AI chats from shared links using RBAC, idempotency keys, and optimistic locking."
        }
        legend={[
          { label: "API / Concurrency Guard", tone: "core" },
          { label: "Storage / Snapshots", tone: "data" },
          { label: "Clients / Viewers", tone: "external" },
        ]}
      >
        <svg
          viewBox="0 0 820 260"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="Conceptual architecture for AI conversation sharing and immutable versioned snapshots"
        >
          <SvgArrowDefs id="arr-snap" />

          <NodeBox
            x={16}
            y={42}
            w={155}
            h={64}
            title="Workspace Author"
            subtitle="Live AI Chat Session"
            tone="external"
          />
          <NodeBox
            x={215}
            y={32}
            w={195}
            h={84}
            title="Share & Snapshot API"
            subtitle="RBAC · Idempotency · Version Check"
            tone="core"
          />
          <NodeBox
            x={455}
            y={32}
            w={175}
            h={84}
            title="Snapshot Store"
            subtitle="Immutable Versioned Copy"
            tone="data"
          />
          <NodeBox
            x={665}
            y={42}
            w={140}
            h={64}
            title="Shared Link Viewer"
            subtitle="Public / Private / Client"
            tone="external"
          />

          <NodeBox
            x={215}
            y={158}
            w={195}
            h={68}
            title="Optimistic Lock Guard"
            subtitle="Version Token · Race Prevention"
            tone="core"
          />
          <NodeBox
            x={455}
            y={158}
            w={175}
            h={68}
            title="Read-Only Fork"
            subtitle="Isolated Tenant Context"
            tone="data"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-snap)">
            <path d="M 171 74 H 213" />
            <path d="M 410 74 H 453" />
            <path d="M 630 74 H 663" />
            <path d="M 312 116 V 156" />
            <path d="M 410 192 H 453" />
            <path d="M 542 116 V 156" />
          </g>
        </svg>
      </DiagramFrame>
    );
  }

  if (variant === "real-time-video-kyc") {
    return (
      <DiagramFrame
        title="Conceptual Architecture · Real-Time Video KYC (Control vs. Media Plane)"
        caption={
          caption ??
          "Separation of signaling/session orchestration (Java microservices) from real-time RTP media routing (WebRTC + Janus), paired with asynchronous RabbitMQ post-call processing and ClickHouse/Logstash observability."
        }
        legend={[
          { label: "Control / Signaling", tone: "core" },
          { label: "Media / Async", tone: "async" },
          { label: "Telemetry / Store", tone: "data" },
          { label: "Clients / Banks", tone: "external" },
        ]}
      >
        <svg
          viewBox="0 0 820 320"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="Real-time Video KYC architecture separating signaling and Janus media server"
        >
          <SvgArrowDefs id="arr-vkyc" />

          <NodeBox
            x={16}
            y={42}
            w={165}
            h={62}
            title="Customer & Agent UI"
            subtitle="Browser WebRTC · ICE / STUN"
            tone="external"
          />
          <NodeBox
            x={245}
            y={30}
            w={205}
            h={78}
            title="Signaling & Session API"
            subtitle="Java Microservices · Auth · State"
            tone="core"
          />
          <NodeBox
            x={245}
            y={155}
            w={205}
            h={82}
            title="Janus Media Server"
            subtitle="WebRTC SFU · TURN · Recording"
            tone="async"
          />
          <NodeBox
            x={515}
            y={30}
            w={135}
            h={78}
            title="RabbitMQ"
            subtitle="Session Events & Jobs"
            tone="async"
          />
          <NodeBox
            x={682}
            y={30}
            w={122}
            h={78}
            title="Downstream Svcs"
            subtitle="KYC Checks · Webhooks"
            tone="core"
          />
          <NodeBox
            x={515}
            y={162}
            w={289}
            h={74}
            title="Observability & Analytics Pipeline"
            subtitle="Logstash · ClickHouse · Kibana · Grafana · Metabase"
            tone="data"
          />
          <NodeBox
            x={16}
            y={165}
            w={165}
            h={64}
            title="K8s / Cloud Infra"
            subtitle="GKE / AWS · Docker Pods"
            tone="data"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-vkyc)">
            <path d="M 181 68 H 243" />
            <path d="M 140 104 V 188 H 243" />
            <path d="M 347 108 V 153" />
            <path d="M 450 69 H 513" />
            <path d="M 650 69 H 680" />
            <path d="M 450 198 H 513" />
            <path d="M 582 108 V 160" />
          </g>

          <text x="195" y="58" fontSize="10" fill="var(--text-muted)">
            Signaling
          </text>
          <text x="155" y="146" fontSize="10" fill="var(--text-muted)">
            RTP Media
          </text>
        </svg>
      </DiagramFrame>
    );
  }

  if (variant === "rbi-review-workflow") {
    return (
      <DiagramFrame
        title="Conceptual Workflow · High-Throughput RBI Video KYC Review Pipeline"
        caption={
          caption ??
          "Queue-driven review pipeline transitioning KYC sessions from manual 2-day backlogs (2K/day) to automated pre-validation, prioritized routing, and sub-60-second turnaround (80K/day capacity)."
        }
        legend={[
          { label: "Orchestration / Rules", tone: "core" },
          { label: "RabbitMQ Queues", tone: "async" },
          { label: "Analytics / SLA", tone: "data" },
        ]}
      >
        <svg
          viewBox="0 0 820 240"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="RBI Video KYC automated review workflow diagram"
        >
          <SvgArrowDefs id="arr-rbi" />

          <NodeBox
            x={16}
            y={64}
            w={140}
            h={68}
            title="Call Completed"
            subtitle="Video · Geo · Artifacts"
            tone="external"
          />
          <NodeBox
            x={196}
            y={64}
            w={150}
            h={68}
            title="Ingestion Queue"
            subtitle="RabbitMQ · Idempotent"
            tone="async"
          />
          <NodeBox
            x={386}
            y={46}
            w={190}
            h={104}
            title="Automated Pre-Checks"
            subtitle="Artifact Validation · Rule Engine · Retry / DLQ"
            tone="core"
          />
          <NodeBox
            x={616}
            y={30}
            w={188}
            h={64}
            title="Reviewer Queue"
            subtitle="Priority Routing · <60s SLA"
            tone="core"
          />
          <NodeBox
            x={616}
            y={128}
            w={188}
            h={64}
            title="ClickHouse & Metabase"
            subtitle="Throughput · SLA Telemetry"
            tone="data"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-rbi)">
            <path d="M 156 98 H 194" />
            <path d="M 346 98 H 384" />
            <path d="M 576 80 L 614 64" />
            <path d="M 576 118 L 614 156" />
          </g>
        </svg>
      </DiagramFrame>
    );
  }

  if (variant === "custom-domain-infrastructure") {
    return (
      <DiagramFrame
        title="Conceptual Architecture · Enterprise Custom Domain Routing"
        caption={
          caption ??
          "Conceptual flow from enterprise customer CNAME configuration through cloud load balancers, TLS termination, and Kubernetes Ingress to tenant-aware backend services."
        }
        legend={[
          { label: "Ingress / Control", tone: "core" },
          { label: "DNS / Edge", tone: "external" },
          { label: "Cloud / K8s", tone: "data" },
        ]}
      >
        <svg
          viewBox="0 0 820 220"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="Custom domain infrastructure routing diagram"
        >
          <SvgArrowDefs id="arr-dns" />

          <NodeBox
            x={16}
            y={66}
            w={160}
            h={68}
            title="Tenant DNS"
            subtitle="kyc.customer.com (CNAME)"
            tone="external"
          />
          <NodeBox
            x={216}
            y={66}
            w={165}
            h={68}
            title="Cloud Load Balancer"
            subtitle="Health Checks · TLS Edge"
            tone="data"
          />
          <NodeBox
            x={421}
            y={66}
            w={175}
            h={68}
            title="Kubernetes Ingress"
            subtitle="Host Routing · Cert Lifecycle"
            tone="core"
          />
          <NodeBox
            x={636}
            y={66}
            w={168}
            h={68}
            title="Tenant Services"
            subtitle="Host Header → Tenant Config"
            tone="core"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-dns)">
            <path d="M 176 100 H 214" />
            <path d="M 381 100 H 419" />
            <path d="M 596 100 H 634" />
          </g>
        </svg>
      </DiagramFrame>
    );
  }

  return (
    <DiagramFrame
      title="FishyWatch Architecture · O'Reilly Architectural Katas (Team TechTitans)"
      caption={
        caption ??
        "Polyglot microservices and data-fabric architecture documented across ADR-000 through ADR-015 in FishyWatch-O-rielly-Katas-24, built to operate across connected and intermittently disconnected aquaculture farms."
      }
      legend={[
        { label: "Core / Orchestrator", tone: "core" },
        { label: "Ingestion / Alerts", tone: "async" },
        { label: "Polyglot Data Stores", tone: "data" },
        { label: "Farm Edge Hardware", tone: "external" },
      ]}
    >
      <svg
        viewBox="0 0 820 290"
        className="h-auto w-full min-w-[640px]"
        role="img"
        aria-label="FishyWatch distributed aquaculture monitoring architecture"
      >
        <SvgArrowDefs id="arr-fw" />

        <NodeBox
          x={16}
          y={45}
          w={165}
          h={72}
          title="Farm Sensors & Cams"
          subtitle="pH · Temp · O2 · Underwater Cam"
          tone="external"
        />
        <NodeBox
          x={16}
          y={155}
          w={165}
          h={68}
          title="Edge Gateway"
          subtitle="Offline Sync · MQTT-SN / CoAP"
          tone="async"
        />
        <NodeBox
          x={230}
          y={100}
          w={175}
          h={76}
          title="Data Acquisition & Fabric"
          subtitle="MQTT/TLS · HTTPS · Normalization"
          tone="async"
        />
        <NodeBox
          x={455}
          y={32}
          w={165}
          h={62}
          title="Core & Orchestrator"
          subtitle="Farms · Enclosures · API"
          tone="core"
        />
        <NodeBox
          x={455}
          y={114}
          w={165}
          h={62}
          title="Alerting Engine"
          subtitle="Thresholds · Weather Warnings"
          tone="async"
        />
        <NodeBox
          x={455}
          y={196}
          w={165}
          h={62}
          title="Insights & MLOps"
          subtitle="Harvest Models · Fish-ual Rec"
          tone="core"
        />
        <NodeBox
          x={660}
          y={32}
          w={144}
          h={226}
          title="Polyglot Storage"
          subtitle="Time-Series · SQL · NoSQL · Warehouse"
          tone="data"
        />

        <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-fw)">
          <path d="M 98 117 V 153" />
          <path d="M 181 82 L 228 122" />
          <path d="M 181 188 L 228 150" />
          <path d="M 405 120 L 453 68" />
          <path d="M 405 142 H 453" />
          <path d="M 405 162 L 453 222" />
          <path d="M 620 63 H 658" />
          <path d="M 620 145 H 658" />
          <path d="M 620 227 H 658" />
        </g>
      </svg>
    </DiagramFrame>
  );
}

