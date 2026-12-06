import { useId } from "react";

export type ArticleCoverVariant =
  | "multi-tenancy"
  | "idempotency"
  | "webrtc"
  | "vector-db"
  | "docker"
  | "sql"
  | "bloom-filter"
  | "postgres"
  | "elasticsearch"
  | "git"
  | "wavelet"
  | "time-series"
  | "image-pde";

interface ArticleIllustrationProps {
  variant?: ArticleCoverVariant;
  className?: string;
}

function SubtleGridDefs({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
        <path
          d="M 20 0 L 0 0 0 20"
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="0.7"
          opacity="0.7"
        />
      </pattern>
    </defs>
  );
}

export function ArticleIllustration({
  variant = "multi-tenancy",
  className = "",
}: ArticleIllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gridId = `grid-${variant}-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] ${className}`}
    >
      <svg
        viewBox="0 0 360 132"
        className="block h-full w-full"
        role="presentation"
      >
        <SubtleGridDefs id={gridId} />
        <rect width="360" height="132" fill={`url(#${gridId})`} />

        {variant === "multi-tenancy" && (
          <g>
            {/* Three tenant lanes converging through a central guard */}
            <rect x="20" y="18" width="74" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="1.2" />
            <text x="57" y="34" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-primary)">Tenant A</text>
            <rect x="20" y="54" width="74" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--accent-secondary)" strokeWidth="1.2" />
            <text x="57" y="70" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-primary)">Tenant B</text>
            <rect x="20" y="90" width="74" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="57" y="106" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-muted)">Tenant C</text>

            <path d="M94 30 H136 M94 66 H136 M94 102 H136" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="136" y="24" width="88" height="84" rx="6" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.4" />
            <text x="180" y="58" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="monospace" fill="var(--accent-primary)">Context</text>
            <text x="180" y="73" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-secondary)">RBAC · Quotas</text>

            <path d="M224 44 H262 M224 88 H262" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="262" y="26" width="78" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="301" y="47" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--text-primary)">Scoped DB</text>
            <rect x="262" y="72" width="78" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--accent-secondary)" strokeWidth="1.2" />
            <text x="301" y="93" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--accent-secondary)">Redis RL</text>
          </g>
        )}

        {variant === "idempotency" && (
          <g>
            {/* Duplicate deliveries converging onto atomic idempotency key */}
            <rect x="18" y="22" width="76" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="56" y="37" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--text-secondary)">msg #42 (1st)</text>
            <rect x="18" y="54" width="76" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeDasharray="3 2" strokeWidth="1.2" />
            <text x="56" y="69" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--text-muted)">msg #42 (retry)</text>

            <path d="M94 34 H134 M94 66 H134" stroke="var(--accent-primary)" strokeWidth="1.2" />
            <rect x="134" y="24" width="96" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.4" />
            <text x="182" y="47" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="monospace" fill="var(--accent-primary)">Idempotency</text>
            <text x="182" y="62" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-secondary)">Unique Guard</text>

            <path d="M230 44 H266" stroke="var(--accent-secondary)" strokeWidth="1.3" />
            <rect x="266" y="26" width="76" height="36" rx="4" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.2" />
            <text x="304" y="48" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="monospace" fill="var(--accent-secondary)">1× Commit</text>

            <path d="M182 78 V102 H266" stroke="var(--border-strong)" strokeDasharray="3 2" strokeWidth="1.2" fill="none" />
            <rect x="266" y="88" width="76" height="26" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.1" />
            <text x="304" y="105" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-muted)">Backoff · DLQ</text>
          </g>
        )}

        {variant === "webrtc" && (
          <g>
            {/* Signaling control plane + Janus SFU media wave */}
            <circle cx="48" cy="40" r="16" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="1.3" />
            <text x="48" y="43" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-primary)">Peer A</text>
            <circle cx="48" cy="94" r="16" fill="var(--bg-surface)" stroke="var(--accent-secondary)" strokeWidth="1.3" />
            <text x="48" y="97" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-primary)">Peer B</text>

            <rect x="130" y="18" width="102" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.3" />
            <text x="181" y="38" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="monospace" fill="var(--accent-primary)">Signaling API</text>

            <rect x="130" y="72" width="102" height="42" rx="5" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.3" />
            <text x="181" y="90" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="monospace" fill="var(--accent-secondary)">Janus SFU</text>
            <text x="181" y="104" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--text-secondary)">SRTP · ICE/TURN</text>

            <path d="M64 35 H130 M64 94 H130" stroke="var(--border-strong)" strokeWidth="1.2" />
            <path d="M181 52 V72" stroke="var(--border-strong)" strokeDasharray="3 2" strokeWidth="1.1" />
            <path d="M248 93 Q266 74 284 93 T320 93 T344 93" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.6" />
            <rect x="260" y="24" width="80" height="30" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.1" />
            <text x="300" y="43" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-muted)">ClickHouse</text>
          </g>
        )}

        {variant === "vector-db" && (
          <g>
            {/* HNSW nearest-neighbor graph */}
            <g stroke="var(--border-strong)" strokeWidth="1">
              <line x1="60" y1="36" x2="128" y2="26" />
              <line x1="60" y1="36" x2="118" y2="86" />
              <line x1="128" y1="26" x2="205" y2="52" />
              <line x1="118" y1="86" x2="205" y2="52" />
              <line x1="205" y1="52" x2="290" y2="34" stroke="var(--accent-primary)" strokeWidth="1.5" />
              <line x1="205" y1="52" x2="275" y2="96" stroke="var(--accent-secondary)" strokeWidth="1.5" />
              <line x1="290" y1="34" x2="275" y2="96" />
            </g>
            <circle cx="60" cy="36" r="7" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <circle cx="128" cy="26" r="7" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <circle cx="118" cy="86" r="7" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <circle cx="205" cy="52" r="11" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.5" />
            <circle cx="290" cy="34" r="8" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.4" />
            <circle cx="275" cy="96" r="8" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.4" />
            <text x="205" y="78" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--accent-primary)">cos(θ) ANN</text>
            <text x="290" y="18" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--text-muted)">top-k</text>
          </g>
        )}

        {variant === "docker" && (
          <g>
            {/* Layered container images & runtime */}
            <rect x="34" y="22" width="130" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.2" />
            <text x="99" y="37" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--accent-primary)">App Layer</text>
            <rect x="34" y="50" width="130" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="99" y="65" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-secondary)">Runtime &amp; Deps</text>
            <rect x="34" y="78" width="130" height="24" rx="4" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.2" />
            <text x="99" y="94" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--accent-secondary)">Base Image</text>

            <path d="M164 61 H208" stroke="var(--border-strong)" strokeWidth="1.3" />
            <rect x="208" y="24" width="120" height="78" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="268" y="45" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="monospace" fill="var(--text-primary)">Containerd</text>
            <rect x="222" y="56" width="40" height="32" rx="3" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1" />
            <text x="242" y="76" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--accent-primary)">c1</text>
            <rect x="274" y="56" width="40" height="32" rx="3" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1" />
            <text x="294" y="76" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--accent-secondary)">c2</text>
          </g>
        )}

        {variant === "sql" && (
          <g>
            {/* B-Tree index & query plan */}
            <rect x="135" y="16" width="90" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.3" />
            <text x="180" y="32" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--accent-primary)">Index Scan</text>
            <path d="M160 40 L95 66 M200 40 L265 66" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="48" y="66" width="94" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="95" y="82" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-primary)">Hash Join</text>
            <rect x="218" y="66" width="94" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--accent-secondary)" strokeWidth="1.2" />
            <text x="265" y="82" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--accent-secondary)">Filter / Agg</text>
            <text x="180" y="114" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-muted)">SELECT · JOIN · EXPLAIN</text>
          </g>
        )}

        {variant === "bloom-filter" && (
          <g>
            {/* Hash functions mapping key into bit array */}
            <rect x="22" y="42" width="66" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.3" />
            <text x="55" y="60" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--accent-primary)">key(x)</text>
            <path d="M88 50 L146 28 M88 56 L146 56 M88 62 L146 84" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="120" y="30" fontSize="8" fontFamily="monospace" fill="var(--text-muted)">h₁</text>
            <text x="120" y="52" fontSize="8" fontFamily="monospace" fill="var(--text-muted)">h₂</text>
            <text x="120" y="84" fontSize="8" fontFamily="monospace" fill="var(--text-muted)">h₃</text>

            {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
              const active = idx === 1 || idx === 4 || idx === 6;
              return (
                <g key={idx}>
                  <rect
                    x={156 + idx * 23}
                    y="44"
                    width="21"
                    height="26"
                    rx="2"
                    fill={active ? "var(--accent-secondary-soft)" : "var(--bg-surface)"}
                    stroke={active ? "var(--accent-secondary)" : "var(--border-strong)"}
                    strokeWidth="1.2"
                  />
                  <text
                    x={166.5 + idx * 23}
                    y="61"
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="monospace"
                    fill={active ? "var(--accent-secondary)" : "var(--text-muted)"}
                  >
                    {active ? "1" : "0"}
                  </text>
                </g>
              );
            })}
            <text x="248" y="96" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-muted)">O(k) probabilistic membership</text>
          </g>
        )}

        {variant === "postgres" && (
          <g>
            {/* Shared buffers, WAL, and MVCC tuples */}
            <rect x="24" y="24" width="96" height="78" rx="5" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.3" />
            <text x="72" y="46" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="monospace" fill="var(--accent-primary)">Shared</text>
            <text x="72" y="60" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="monospace" fill="var(--accent-primary)">Buffers</text>
            <text x="72" y="84" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--text-secondary)">8KB Pages</text>

            <path d="M120 46 H156 M120 80 H156" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="156" y="24" width="84" height="36" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="198" y="46" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-primary)">Planner</text>
            <rect x="156" y="68" width="84" height="34" rx="4" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.2" />
            <text x="198" y="89" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--accent-secondary)">WAL Log</text>

            <rect x="262" y="24" width="76" height="78" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="300" y="46" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-primary)">MVCC</text>
            <text x="300" y="64" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--text-muted)">xmin / xmax</text>
            <text x="300" y="82" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--text-muted)">Heap Tuples</text>
          </g>
        )}

        {variant === "elasticsearch" && (
          <g>
            {/* Inverted index tokens -> shard postings */}
            <rect x="22" y="24" width="88" height="22" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.1" />
            <text x="66" y="38" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-primary)">&quot;latency&quot;</text>
            <rect x="22" y="54" width="88" height="22" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.1" />
            <text x="66" y="68" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-primary)">&quot;kafka&quot;</text>
            <rect x="22" y="84" width="88" height="22" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.1" />
            <text x="66" y="98" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-primary)">&quot;shard&quot;</text>

            <path d="M110 35 H165 M110 65 H165 M110 95 H165" stroke="var(--accent-primary)" strokeWidth="1.2" />
            <rect x="165" y="24" width="80" height="82" rx="5" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.3" />
            <text x="205" y="58" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="monospace" fill="var(--accent-primary)">Inverted</text>
            <text x="205" y="73" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="monospace" fill="var(--accent-primary)">Index</text>

            <rect x="268" y="24" width="70" height="36" rx="4" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.2" />
            <text x="303" y="46" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--accent-secondary)">Shard P0</text>
            <rect x="268" y="70" width="70" height="36" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="303" y="92" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-muted)">Replica R0</text>
            <path d="M245 42 H268 M245 88 H268" stroke="var(--border-strong)" strokeWidth="1.2" />
          </g>
        )}

        {variant === "git" && (
          <g>
            {/* Commit DAG */}
            <path d="M44 66 H124 L174 38 H246 L296 66 H328" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
            <path d="M124 66 L174 94 H246 L296 66" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.4" />
            <circle cx="44" cy="66" r="8" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="1.4" />
            <circle cx="124" cy="66" r="8" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="1.4" />
            <circle cx="174" cy="38" r="8" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.4" />
            <circle cx="246" cy="38" r="8" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.4" />
            <circle cx="174" cy="94" r="8" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.4" />
            <circle cx="246" cy="94" r="8" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.4" />
            <circle cx="296" cy="66" r="9" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.5" />
            <text x="296" y="45" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--accent-primary)">HEAD</text>
          </g>
        )}

        {variant === "wavelet" && (
          <g>
            <path d="M24 66 Q44 66 56 48 T88 66 T120 34 T152 96 T184 22 T216 106 T248 48 T280 66 T336 66" fill="none" stroke="var(--accent-primary)" strokeWidth="1.7" />
            <path d="M24 66 Q80 54 140 66 T260 66 T336 66" fill="none" stroke="var(--accent-secondary)" strokeDasharray="4 3" strokeWidth="1.2" />
            <text x="180" y="118" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--text-muted)">ψ(t) · Time-Frequency Decomposition</text>
          </g>
        )}

        {variant === "time-series" && (
          <g>
            <path d="M26 92 L70 76 L114 82 L158 58 L202 64 L236 46" fill="none" stroke="var(--accent-primary)" strokeWidth="1.7" />
            <polygon points="236,46 334,20 334,54" fill="var(--accent-secondary-soft)" />
            <path d="M236 46 L334 36" fill="none" stroke="var(--accent-secondary)" strokeDasharray="4 3" strokeWidth="1.6" />
            <circle cx="236" cy="46" r="4.5" fill="var(--accent-primary)" />
            <text x="285" y="76" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--accent-secondary)">Forecast Band</text>
          </g>
        )}

        {variant === "image-pde" && (
          <g>
            <rect x="44" y="24" width="84" height="84" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <path d="M72 24 V108 M100 24 V108 M44 52 H128 M44 80 H128" stroke="var(--border-subtle)" strokeWidth="1" />
            <rect x="72" y="52" width="28" height="28" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.3" />
            <path d="M128 66 H184" stroke="var(--accent-primary)" strokeWidth="1.4" />
            <rect x="184" y="34" width="128" height="64" rx="5" fill="var(--accent-secondary-soft)" stroke="var(--accent-secondary)" strokeWidth="1.2" />
            <text x="248" y="62" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="monospace" fill="var(--accent-secondary)">∂u/∂t = ∇²u</text>
            <text x="248" y="78" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--text-secondary)">Anisotropic Filter</text>
          </g>
        )}
      </svg>
    </div>
  );
}
