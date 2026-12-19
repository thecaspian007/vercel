import React from "react";

export type DiagramVariant =
  | "sifthub-connectors-ai-teammate"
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
  if (variant === "sifthub-connectors-ai-teammate") {
    return (
      <DiagramFrame
        title="SiftHub Connectors & AI Teammate · Ingestion, Elasticsearch Hybrid k-NN, Reranking & HITL"
        caption={
          caption ??
          "Ingestion pipeline syncs 20+ SaaS connectors into chunked embeddings + filename/BM25 fields in Elasticsearch; AI Teammate queries run hybrid k-NN + lexical search, reranking, grounded LLM synthesis, and HITL feedback."
        }
        legend={[
          { label: "Ingestion / Query API", tone: "core" },
          { label: "Async / Vector / AI", tone: "async" },
          { label: "Elasticsearch / Store", tone: "data" },
          { label: "SaaS & Users", tone: "external" },
        ]}
      >
        <svg
          viewBox="0 0 820 350"
          className="h-auto w-full min-w-[660px]"
          role="img"
          aria-label="SiftHub connectors ingestion and AI Teammate k-NN retrieval architecture"
        >
          <SvgArrowDefs id="arr-conn" />

          <NodeBox
            x={16}
            y={28}
            w={165}
            h={72}
            title="20+ SaaS Connectors"
            subtitle="Salesforce · Slack · Confluence · Drive"
            tone="external"
          />
          <NodeBox
            x={222}
            y={28}
            w={175}
            h={72}
            title="Sync & Chunking"
            subtitle="SQS · Delta Cursors · Overlap Chunks"
            tone="core"
          />
          <NodeBox
            x={438}
            y={28}
            w={165}
            h={72}
            title="Embedding Service"
            subtitle="Dense Vectors + Metadata"
            tone="async"
          />
          <NodeBox
            x={638}
            y={28}
            w={166}
            h={188}
            title="Elasticsearch Vector DB"
            subtitle="k-NN Vectors · Filename & BM25 · ACLs"
            tone="data"
          />

          <NodeBox
            x={16}
            y={144}
            w={165}
            h={72}
            title="AI Teammate Query"
            subtitle="Web · Slack · Teams · Extension"
            tone="external"
          />
          <NodeBox
            x={222}
            y={144}
            w={175}
            h={72}
            title="Hybrid Retrieval"
            subtitle="k-NN Semantic + Filename Search"
            tone="core"
          />
          <NodeBox
            x={438}
            y={144}
            w={165}
            h={72}
            title="Reranking Model"
            subtitle="Cross-Encoder · Authority Boost"
            tone="async"
          />
          <NodeBox
            x={222}
            y={254}
            w={175}
            h={68}
            title="Grounded LLM Answer"
            subtitle="Context Synthesis + Citations"
            tone="core"
          />
          <NodeBox
            x={438}
            y={254}
            w={165}
            h={68}
            title="HITL Verification"
            subtitle="SME Review · Approved Q&A"
            tone="async"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-conn)">
            <path d="M 181 64 H 220" />
            <path d="M 397 64 H 436" />
            <path d="M 603 64 H 636" />
            <path d="M 181 180 H 220" />
            <path d="M 397 180 H 436" />
            <path d="M 636 168 H 605" />
            <path d="M 397 166 H 636" />
            <path d="M 520 216 L 365 252" />
            <path d="M 397 288 H 436" />
            <path d="M 603 288 H 721 V 218" />
          </g>
        </svg>
      </DiagramFrame>
    );
  }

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
        title="Video KYC Architecture · WebRTC Signaling, ICE/STUN/TURN, Janus & Ant Media Fallback"
        caption={
          caption ??
          "Peer signaling (SDP/Trickle ICE) negotiates direct or TURN-relayed SRTP paths into Janus (primary media server) with Ant Media Server as failover, while Java/Golang microservices manage session state and RabbitMQ handles async post-call pipelines."
        }
        legend={[
          { label: "Control / Signaling", tone: "core" },
          { label: "Media / Async", tone: "async" },
          { label: "Telemetry / Store", tone: "data" },
          { label: "Clients / NAT", tone: "external" },
        ]}
      >
        <svg
          viewBox="0 0 820 360"
          className="h-auto w-full min-w-[660px]"
          role="img"
          aria-label="Real-time Video KYC architecture with WebRTC ICE/STUN/TURN, Janus primary, Ant Media fallback, and packet routing"
        >
          <SvgArrowDefs id="arr-vkyc" />

          <NodeBox
            x={16}
            y={30}
            w={170}
            h={72}
            title="Customer & Agent"
            subtitle="RTCPeerConnection · Opus/VP8"
            tone="external"
          />
          <NodeBox
            x={16}
            y={152}
            w={170}
            h={68}
            title="ICE / STUN / TURN"
            subtitle="Host · srflx · Relay (TCP/443)"
            tone="external"
          />
          <NodeBox
            x={245}
            y={26}
            w={210}
            h={80}
            title="Signaling & Control Plane"
            subtitle="Java & Golang · SDP · Call Alloc"
            tone="core"
          />
          <NodeBox
            x={245}
            y={144}
            w={210}
            h={76}
            title="Janus Media Server (Primary)"
            subtitle="SFU · SRTP · NACK/PLI · .mjr Rec"
            tone="async"
          />
          <NodeBox
            x={245}
            y={252}
            w={210}
            h={68}
            title="Ant Media Server (Fallback)"
            subtitle="Failover Media Relay & Recording"
            tone="async"
          />
          <NodeBox
            x={520}
            y={26}
            w={135}
            h={80}
            title="RabbitMQ"
            subtitle="Call Events · Jobs"
            tone="async"
          />
          <NodeBox
            x={685}
            y={26}
            w={120}
            h={80}
            title="KYC & Webhooks"
            subtitle="Object Store · Sync"
            tone="core"
          />
          <NodeBox
            x={520}
            y={148}
            w={285}
            h={72}
            title="Telemetry & Analytics"
            subtitle="ClickHouse · Logstash · Kibana · Metabase"
            tone="data"
          />
          <NodeBox
            x={520}
            y={252}
            w={285}
            h={68}
            title="Cloud Runtime"
            subtitle="K8s (GKE / AWS) · Docker Pods"
            tone="data"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-vkyc)">
            <path d="M 186 64 H 243" />
            <path d="M 101 102 V 150" />
            <path d="M 186 184 H 243" />
            <path d="M 135 220 V 286 H 243" />
            <path d="M 350 106 V 142" />
            <path d="M 455 66 H 518" />
            <path d="M 655 66 H 683" />
            <path d="M 455 184 H 518" />
            <path d="M 588 106 V 146" />
          </g>

          <text x="192" y="54" fontSize="9.5" fill="var(--text-muted)">
            SDP / Trickle ICE
          </text>
          <text x="194" y="176" fontSize="9.5" fill="var(--text-muted)">
            SRTP / RTP
          </text>
          <text x="148" y="276" fontSize="9.5" fill="var(--text-muted)">
            Fallback path
          </text>
        </svg>
      </DiagramFrame>
    );
  }

  if (variant === "rbi-review-workflow") {
    return (
      <DiagramFrame
        title="RBI V-CIP Audit Pipeline · Media Storage, Frame/Speech Extraction, OCR & PII Masking"
        caption={
          caption ??
          "Post-call recorded media flows to object storage (MP4/HLS for UI seeking) while RabbitMQ triggers Elixir and Java workers for key-frame/speech extraction, Indian OVD OCR validation, and bounding-box PII masking."
        }
        legend={[
          { label: "Elixir / Java Services", tone: "core" },
          { label: "RabbitMQ / Extraction", tone: "async" },
          { label: "Storage / Telemetry", tone: "data" },
        ]}
      >
        <svg
          viewBox="0 0 820 340"
          className="h-auto w-full min-w-[660px]"
          role="img"
          aria-label="RBI Video KYC post-call review architecture with video storage, frame and speech extraction, OCR, and PII masking"
        >
          <SvgArrowDefs id="arr-rbi" />

          <NodeBox
            x={16}
            y={30}
            w={165}
            h={72}
            title="Video & Upload Input"
            subtitle="Janus/Ant Rec · Aadhaar · PAN · DL"
            tone="external"
          />
          <NodeBox
            x={225}
            y={30}
            w={175}
            h={72}
            title="Media & Object Store"
            subtitle="MP4/HLS · HTTP Range · Signed URL"
            tone="data"
          />
          <NodeBox
            x={225}
            y={142}
            w={175}
            h={72}
            title="RabbitMQ Event Bus"
            subtitle="Idempotent Jobs · Retry / DLQ"
            tone="async"
          />
          <NodeBox
            x={445}
            y={26}
            w={185}
            h={80}
            title="Video & Speech AI"
            subtitle="Doc Frame Extract · ASR · Face Match"
            tone="async"
          />
          <NodeBox
            x={445}
            y={138}
            w={185}
            h={80}
            title="OVD OCR & Cross-Check"
            subtitle="Aadhaar · PAN · Voter/DL · Bank · CKYC"
            tone="core"
          />
          <NodeBox
            x={445}
            y={246}
            w={185}
            h={68}
            title="PII Masking Guard"
            subtitle="BBox Redaction · DTO Masking"
            tone="core"
          />
          <NodeBox
            x={666}
            y={64}
            w={138}
            h={96}
            title="Maker-Checker UI"
            subtitle="Video Seek · Masked Docs · Elixir/Java"
            tone="core"
          />
          <NodeBox
            x={666}
            y={204}
            w={138}
            h={86}
            title="Audit & SLA Store"
            subtitle="ClickHouse · Metabase · 80K/day"
            tone="data"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-rbi)">
            <path d="M 181 66 H 223" />
            <path d="M 98 102 V 178 H 223" />
            <path d="M 312 102 V 140" />
            <path d="M 400 162 L 443 74" />
            <path d="M 400 178 H 443" />
            <path d="M 630 66 L 664 96" />
            <path d="M 538 218 V 244" />
            <path d="M 630 278 L 664 140" />
            <path d="M 630 190 L 664 236" />
            <path d="M 735 160 V 202" />
          </g>
        </svg>
      </DiagramFrame>
    );
  }

  if (variant === "custom-domain-infrastructure") {
    return (
      <DiagramFrame
        title="Custom Domain Routing · Branded CNAME / Reverse Proxy to Multi-Tenant K8s Origin"
        caption={
          caption ??
          "Customers serve KYC under branded URLs (kyc.amex.com via CNAME or amex.com/video-kyc via reverse proxy) through TLS/SNI termination, Kubernetes Ingress host routing, and strict tenant allowlist validation."
        }
        legend={[
          { label: "Ingress / Control", tone: "core" },
          { label: "DNS / CDN Edge", tone: "external" },
          { label: "Cloud / Cache", tone: "data" },
        ]}
      >
        <svg
          viewBox="0 0 820 270"
          className="h-auto w-full min-w-[660px]"
          role="img"
          aria-label="Custom domain infrastructure routing diagram for branded enterprise URLs"
        >
          <SvgArrowDefs id="arr-dns" />

          <NodeBox
            x={16}
            y={30}
            w={175}
            h={66}
            title="Branded Subdomain"
            subtitle="kyc.amex.com (CNAME + CAA)"
            tone="external"
          />
          <NodeBox
            x={16}
            y={136}
            w={175}
            h={66}
            title="Customer Reverse Proxy"
            subtitle="amex.com/video-kyc (X-Fwd-Host)"
            tone="external"
          />
          <NodeBox
            x={235}
            y={76}
            w={165}
            h={82}
            title="Cloud Load Balancer"
            subtitle="TLS / SNI Termination · Health"
            tone="data"
          />
          <NodeBox
            x={440}
            y={76}
            w={175}
            h={82}
            title="Kubernetes Ingress"
            subtitle="Host / Path Rules · ACME Certs"
            tone="core"
          />
          <NodeBox
            x={652}
            y={34}
            w={152}
            h={72}
            title="Domain Registry"
            subtitle="Redis Cache · Host Allowlist"
            tone="data"
          />
          <NodeBox
            x={652}
            y={136}
            w={152}
            h={72}
            title="KYC & Onboarding"
            subtitle="Tenant Branding · Java Svcs"
            tone="core"
          />

          <g stroke="var(--diagram-stroke)" strokeWidth="1.2" fill="none" markerEnd="url(#arr-dns)">
            <path d="M 191 63 L 233 98" />
            <path d="M 191 169 L 233 136" />
            <path d="M 400 117 H 438" />
            <path d="M 615 98 L 650 72" />
            <path d="M 615 136 L 650 168" />
            <path d="M 728 106 V 134" />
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

