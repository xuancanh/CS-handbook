import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { AgenticRuntimeBudgetLab } from './labs/AgenticRuntimeBudgetLab';

function LostInTheMiddleSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="U-shaped Lost-in-the-Middle retrieval accuracy curve showing high accuracy at the start and end of a long context window and sharp degradation in the middle"
    >
      {/* Left panel: U-shaped Lost-in-the-Middle curve */}
      <rect
        x="10"
        y="8"
        width="430"
        height="202"
        rx="9"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <text x="26" y="28" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Lost-in-the-Middle Effect (Liu et al., TACL 2024)
      </text>
      <text x="26" y="42" fontSize="8.3" fill="var(--text-muted)">
        Multi-document QA accuracy vs. position of the gold answer document
      </text>

      {/* Axes */}
      <line x1="58" y1="168" x2="416" y2="168" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="58" y1="56" x2="58" y2="168" stroke="var(--border-strong)" strokeWidth="1.3" />

      {/* Horizontal reference grid */}
      {[
        { y: 66, label: 'High' },
        { y: 114, label: 'Mid' },
        { y: 162, label: 'Low' },
      ].map((tick) => (
        <g key={tick.label}>
          <line
            x1="58"
            y1={tick.y}
            x2="416"
            y2={tick.y}
            stroke="var(--border)"
            strokeDasharray="3 3"
          />
          <text
            x="52"
            y={tick.y + 3}
            textAnchor="end"
            fontSize="7.8"
            fontFamily="var(--font-mono)"
            fill="var(--text-faint)"
          >
            {tick.label}
          </text>
        </g>
      ))}

      {/* Shaded danger valley in the middle */}
      <rect x="165" y="56" width="144" height="112" fill="var(--danger-soft)" opacity="0.65" />
      <text
        x="237"
        y="72"
        textAnchor="middle"
        fontSize="8.2"
        fontWeight="700"
        fill="var(--danger)"
      >
        Attention Trough
      </text>
      <text
        x="237"
        y="84"
        textAnchor="middle"
        fontSize="7.6"
        fill="var(--danger)"
      >
        (Facts buried in middle)
      </text>

      {/* U-shaped accuracy curve */}
      <path
        d="M 74 70 C 118 76, 152 146, 237 150 C 322 148, 356 96, 400 84"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Key points */}
      <circle cx="74" cy="70" r="4.5" fill="var(--ok)" />
      <circle cx="237" cy="150" r="4.5" fill="var(--danger)" />
      <circle cx="400" cy="84" r="4.5" fill="var(--ok)" />

      <text x="82" y="66" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Primacy (Start)
      </text>
      <text x="237" y="142" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        ~20+ pt drop!
      </text>
      <text x="396" y="75" textAnchor="end" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Recency (End)
      </text>

      {/* X-axis labels */}
      <text x="74" y="182" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Doc 1 (0%)
      </text>
      <text x="237" y="182" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Doc 10 (50%)
      </text>
      <text x="400" y="182" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Doc 20 (100%)
      </text>
      <text x="237" y="199" textAnchor="middle" fontSize="8" fill="var(--text-faint)">
        Position of Relevant Context in Prompt Window
      </text>

      {/* Right panel: Parametric vs Non-Parametric RAG contrast */}
      <rect
        x="454"
        y="8"
        width="356"
        height="202"
        rx="9"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <text x="470" y="28" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Why 1M-Token Context Does Not Kill RAG
      </text>

      {[
        {
          y: 44,
          tone: 'accent',
          title: '1. Freshness (Non-Parametric Memory)',
          desc: 'Weights freeze at training cutoff; RAG queries live DBs in ms.',
        },
        {
          y: 84,
          tone: 'ok',
          title: '2. Access Control Lists (ACLs)',
          desc: 'Pre-filter docs by caller JWT (JSON Web Token) pre-search.',
        },
        {
          y: 124,
          tone: 'warn',
          title: '3. Prefill Cost & TTFT Physics',
          desc: 'Stuffing 500K tokens burns O(S) KV-cache HBM & TTFT/query.',
        },
        {
          y: 164,
          tone: 'danger',
          title: '4. Signal-to-Noise & Attention Rot',
          desc: 'Top-5 reranked chunks keep gold facts out of the attention trough.',
        },
      ].map((row) => (
        <g key={row.title}>
          <rect
            x="468"
            y={row.y}
            width="328"
            height="34"
            rx="6"
            fill={`var(--${row.tone}-soft)`}
            stroke={`var(--${row.tone}-border)`}
            strokeWidth="1"
          />
          <text
            x="478"
            y={row.y + 14}
            fontSize="8.5"
            fontWeight="700"
            fill={`var(--${row.tone})`}
          >
            {row.title}
          </text>
          <text x="478" y={row.y + 27} fontSize="7.7" fill="var(--text-secondary)">
            {row.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function HybridRagPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Production Hybrid RAG pipeline: Semantic/AST Chunking feeding Dense HNSW Vector and Sparse BM25 indexes with ACL pre-filtering, fused via Reciprocal Rank Fusion, refined by a Cross-Encoder Reranker, into Grounded Generation with citations"
    >
      <defs>
        <marker
          id="ragArr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="ragArrOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Offline Ingestion Band (top banner) */}
      <rect
        x="10"
        y="6"
        width="800"
        height="46"
        rx="7"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />
      <text x="22" y="23" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">
        OFFLINE / STREAMING INGESTION:
      </text>
      <text x="22" y="39" fontSize="8.3" fill="var(--text-secondary)">
        Docs / Code → <tspan fontWeight="700" fill="var(--accent)">Semantic / AST (Syntax Tree) Chunking</tspan> → Attach <tspan fontWeight="700" fill="var(--ok)">ACL Metadata</tspan> (tenant_id, role) → Dual Index (HNSW + BM25)
      </text>

      {/* Online Query Path */}
      {/* Stage 1: User Query + ACL */}
      <rect
        x="10"
        y="94"
        width="104"
        height="76"
        rx="7"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
        strokeWidth="1.4"
      />
      <text x="62" y="116" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Query + ACL
      </text>
      <text x="62" y="132" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        "ERR_QUIC_01"
      </text>
      <text x="62" y="146" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        role=eng_prod
      </text>
      <text x="62" y="160" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        ACL pre-filter
      </text>

      {/* Branch arrows to Dense & Sparse */}
      <path d="M 114 120 L 146 92" stroke="var(--accent)" strokeWidth="1.6" fill="none" markerEnd="url(#ragArr)" />
      <path d="M 114 144 L 146 172" stroke="var(--accent)" strokeWidth="1.6" fill="none" markerEnd="url(#ragArr)" />

      {/* Stage 2A: Dense Vector HNSW */}
      <rect
        x="150"
        y="62"
        width="164"
        height="62"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.4"
      />
      <text x="232" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Dense Vector (HNSW)
      </text>
      <text x="232" y="95" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Bi-encoder · efSearch beam
      </text>
      <text x="232" y="110" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Paraphrases → Top-50
      </text>

      {/* Stage 2B: Sparse Lexical BM25 */}
      <rect
        x="150"
        y="138"
        width="164"
        height="62"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--teal)"
        strokeWidth="1.4"
      />
      <text x="232" y="156" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        Sparse Lexical (BM25)
      </text>
      <text x="232" y="171" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        TF-IDF saturation + IDF
      </text>
      <text x="232" y="186" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Exact codes/IDs → Top-50
      </text>

      {/* Converge arrows to RRF */}
      <path d="M 314 92 L 346 122" stroke="var(--accent)" strokeWidth="1.6" fill="none" markerEnd="url(#ragArr)" />
      <path d="M 314 172 L 346 142" stroke="var(--accent)" strokeWidth="1.6" fill="none" markerEnd="url(#ragArr)" />

      {/* Stage 3: RRF Fusion */}
      <rect
        x="350"
        y="86"
        width="126"
        height="92"
        rx="7"
        fill="var(--warn-soft)"
        stroke="var(--warn-border)"
        strokeWidth="1.5"
      />
      <text x="413" y="106" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        RRF Fusion
      </text>
      <text x="413" y="124" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Σ 1/(k+rank), k=60
      </text>
      <text x="413" y="142" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Scale-invariant
      </text>
      <text x="413" y="155" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        rank merge
      </text>
      <text x="413" y="170" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        → 50 candidates
      </text>

      <line x1="476" y1="132" x2="504" y2="132" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ragArr)" />

      {/* Stage 4: Cross-Encoder Reranker */}
      <rect
        x="508"
        y="86"
        width="138"
        height="92"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <text x="577" y="105" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Cross-Encoder
      </text>
      <text x="577" y="118" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        Reranker
      </text>
      <text x="577" y="136" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Full joint attention
      </text>
      <text x="577" y="149" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        over (query, chunk)
      </text>
      <text x="577" y="168" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        50 → Top-5 (~40ms)
      </text>

      <line x1="646" y1="132" x2="672" y2="132" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ragArrOk)" />

      {/* Stage 5: Grounded Generation */}
      <rect
        x="676"
        y="86"
        width="134"
        height="92"
        rx="7"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="743" y="106" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Grounded LLM
      </text>
      <text x="743" y="124" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Top-5 chunks +
      </text>
      <text x="743" y="137" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        inline citations [1][2]
      </text>
      <text x="743" y="153" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Abstain if rerank &lt; τ
      </text>
      <text x="743" y="169" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Verifiable provenance
      </text>

      {/* Latency budget bar */}
      <text x="14" y="218" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Typical Online Retrieval Budget: Embed (8 ms) + Parallel HNSW &amp; BM25 (15 ms) + RRF (&lt;1 ms) + Cross-Encoder Top-50 (40 ms) ≈ 65 ms before LLM Prefill
      </text>
    </svg>
  );
}

function ContextEngineeringT2Svg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of naive unbounded append causing quadratic O(T^2) token growth across 20 turns versus prefix-cached append-only compaction keeping uncached prefill flat"
    >
      {/* Left: Naive Unbounded Append */}
      <rect
        x="10"
        y="8"
        width="392"
        height="182"
        rx="9"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
        strokeWidth="1.4"
      />
      <text x="24" y="28" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Naive Unbounded Append: O(T²) Input Token Blowup
      </text>
      <text x="24" y="42" fontSize="7.8" fill="var(--text-secondary)">
        Raw 4.5K-token shell/test outputs appended every turn, re-prefilled from scratch
      </text>

      {/* Growing triangle bars (10 representative bars for T=2..20) */}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
        const h = 14 + i * 9.5;
        const x = 28 + (i - 1) * 35;
        return (
          <g key={`naive-${i}`}>
            <rect
              x={x}
              y={164 - h}
              width="25"
              height={h}
              rx="2"
              fill="var(--danger)"
              opacity="0.78"
            />
            <text
              x={x + 12.5}
              y="177"
              textAnchor="middle"
              fontSize="7.2"
              fontFamily="var(--font-mono)"
              fill="var(--text-muted)"
            >
              T{i * 2}
            </text>
          </g>
        );
      })}
      <text x="386" y="64" textAnchor="end" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        20 turns ≈ 1.0M tok!
      </text>
      <text x="386" y="78" textAnchor="end" fontSize="7.6" fill="var(--danger)">
        Re-reads Turn 1 stdout 19×
      </text>

      {/* Right: Append-Only Prefix Cache + Tool Compaction */}
      <rect
        x="418"
        y="8"
        width="392"
        height="182"
        rx="9"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.4"
      />
      <text x="432" y="28" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Engineered Context: Prefix Cache + Return-Time Compaction
      </text>
      <text x="432" y="42" fontSize="7.8" fill="var(--text-secondary)">
        Immutable prefix hits KV cache (90% off); tools return 650-tok summary + log handle
      </text>

      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
        const totalH = 14 + i * 3.1;
        const cachedH = i === 1 ? 0 : totalH - 6.5;
        const uncachedH = totalH - cachedH;
        const x = 436 + (i - 1) * 35;
        return (
          <g key={`opt-${i}`}>
            {cachedH > 0 && (
              <rect
                x={x}
                y={164 - cachedH}
                width="25"
                height={cachedH}
                rx="2"
                fill="var(--ok)"
                opacity="0.72"
              />
            )}
            <rect
              x={x}
              y={164 - cachedH - uncachedH}
              width="25"
              height={uncachedH}
              rx="2"
              fill="var(--warn)"
              opacity="0.95"
            />
            <text
              x={x + 12.5}
              y="177"
              textAnchor="middle"
              fontSize="7.2"
              fontFamily="var(--font-mono)"
              fill="var(--text-muted)"
            >
              T{i * 2}
            </text>
          </g>
        );
      })}
      <text x="794" y="64" textAnchor="end" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Uncached prefill = O(T)!
      </text>
      <text x="794" y="78" textAnchor="end" fontSize="7.6" fill="var(--text-secondary)">
        Green = KV Cache Hit · Amber = New Delta
      </text>
    </svg>
  );
}

function McpArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of M times N bespoke agent-to-tool connectors versus M plus N Model Context Protocol JSON-RPC 2.0 standardization with dynamic tool discovery"
    >
      {/* Left: M x N Chaos */}
      <rect
        x="10"
        y="10"
        width="256"
        height="190"
        rx="9"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
        strokeWidth="1.3"
      />
      <text x="24" y="30" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Before MCP: M × N Glue Code
      </text>
      {['IDE Agent', 'Chat App', 'CI Bot'].map((h, i) => (
        <g key={h}>
          <rect x="24" y={48 + i * 48} width="78" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="63" y={68 + i * 48} textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--text)">
            {h}
          </text>
        </g>
      ))}
      {['GitHub', 'Postgres', 'Slack'].map((s, j) => (
        <g key={s}>
          <rect x="174" y={48 + j * 48} width="78" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="213" y={68 + j * 48} textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--text)">
            {s}
          </text>
        </g>
      ))}
      {/* Tangled mesh lines */}
      {[0, 1, 2].map((i) =>
        [0, 1, 2].map((j) => (
          <line
            key={`mesh-${i}-${j}`}
            x1="102"
            y1={64 + i * 48}
            x2="174"
            y2={64 + j * 48}
            stroke="var(--danger)"
            strokeWidth="1.1"
            opacity="0.55"
          />
        ))
      )}

      {/* Right: M + N MCP Protocol */}
      <rect
        x="284"
        y="10"
        width="526"
        height="190"
        rx="9"
        fill="var(--bg-elevated)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="300" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Model Context Protocol (MCP): M + N Standardized JSON-RPC 2.0 Bus
      </text>

      {/* AI Hosts */}
      {['IDE Agent', 'Web Host', 'CI Worker'].map((h, i) => (
        <g key={`mcp-h-${h}`}>
          <rect x="300" y={48 + i * 46} width="100" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="350" y={63 + i * 46} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
            {h}
          </text>
          <text x="350" y={75 + i * 46} textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            MCP Client
          </text>
          <line x1="400" y1={65 + i * 46} x2="444" y2={108} stroke="var(--accent)" strokeWidth="1.4" />
        </g>
      ))}

      {/* Central MCP Protocol Bus */}
      <rect
        x="444"
        y="48"
        width="176"
        height="132"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="532" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        JSON-RPC 2.0 Wire
      </text>
      <text x="532" y="83" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        stdio (local) / Streamable HTTP
      </text>
      <rect x="456" y="92" width="152" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="532" y="106" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        tools/list · tools/call
      </text>
      <rect x="456" y="119" width="152" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="532" y="133" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        resources/read · prompts
      </text>
      <rect x="456" y="146" width="152" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="532" y="161" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--warn)">
        Dynamic Tool Search (Top-K)
      </text>

      {/* MCP Servers */}
      {[
        { name: 'GitHub MCP', sub: 'PRs / diffs / issues' },
        { name: 'Postgres MCP', sub: 'Read-only SQL views' },
        { name: 'Sentry / CI MCP', sub: 'Stack traces & logs' },
      ].map((s, j) => (
        <g key={`mcp-s-${s.name}`}>
          <line x1="620" y1="108" x2="658" y2={65 + j * 46} stroke="var(--ok)" strokeWidth="1.4" />
          <rect x="658" y={48 + j * 46} width="136" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="726" y={63 + j * 46} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
            {s.name}
          </text>
          <text x="726" y={75 + j * 46} textAnchor="middle" fontSize="7.1" fill="var(--text-muted)">
            {s.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SandboxIsolationTiersSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Architecture comparison of four agent code execution tiers: Host Container sharing the Linux kernel, gVisor user-space Sentry kernel, Firecracker hardware KVM MicroVM, and WebAssembly linear-memory WASI sandbox"
    >
      {[
        {
          x: 10,
          tone: 'danger',
          title: '1. Host Container (runc)',
          boot: '~8 ms',
          boundary: 'Linux namespaces + cgroups',
          layers: [
            { label: 'LLM Python / Bash Code', bg: 'var(--danger-soft)', fg: 'var(--danger)' },
            { label: 'SHARED Host Linux Kernel', bg: 'var(--danger)', fg: '#ffffff' },
            { label: 'Host Hardware / IMDS (169.254)', bg: 'var(--bg-subtle)', fg: 'var(--text-muted)' },
          ],
          verdict: 'UNSAFE: 1 kernel CVE = host root',
        },
        {
          x: 214,
          tone: 'warn',
          title: '2. gVisor (runsc)',
          boot: '~40–80 ms',
          boundary: 'User-space Go kernel',
          layers: [
            { label: 'LLM Python / Bash Code', bg: 'var(--warn-soft)', fg: 'var(--warn)' },
            { label: 'Sentry User-Space Kernel', bg: 'var(--warn)', fg: '#18181b' },
            { label: 'Host Kernel (~68 syscalls)', bg: 'var(--bg-subtle)', fg: 'var(--text-muted)' },
          ],
          verdict: 'Strong syscall filter; I/O overhead',
        },
        {
          x: 418,
          tone: 'ok',
          title: '3. Firecracker MicroVM',
          boot: '<150 ms (30ms warm)',
          boundary: 'Hardware VT-x / KVM',
          layers: [
            { label: 'LLM Code + Ephemeral RootFS', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
            { label: 'Dedicated Guest Linux Kernel', bg: 'var(--ok)', fg: '#ffffff' },
            { label: 'KVM Hypervisor + Egress Wall', bg: 'var(--bg-subtle)', fg: 'var(--text-muted)' },
          ],
          verdict: 'GOLD STANDARD for Bash/Python',
        },
        {
          x: 622,
          tone: 'accent',
          title: '4. WebAssembly (WASI)',
          boot: '~1–5 ms',
          boundary: 'Linear-memory SFI (bounds-checked)',
          layers: [
            { label: 'Wasm Bytecode Module', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
            { label: 'Capability-Only WASI Host', bg: 'var(--accent)', fg: '#ffffff' },
            { label: 'Zero Ambient OS Syscalls', bg: 'var(--bg-subtle)', fg: 'var(--text-muted)' },
          ],
          verdict: 'Ultra-fast; limited POSIX/C-exts',
        },
      ].map((col) => (
        <g key={col.title}>
          <rect
            x={col.x}
            y="8"
            width="188"
            height="206"
            rx="8"
            fill="var(--bg-elevated)"
            stroke={`var(--${col.tone}-border)`}
            strokeWidth="1.5"
          />
          <text
            x={col.x + 94}
            y="27"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fill={`var(--${col.tone})`}
          >
            {col.title}
          </text>
          <text
            x={col.x + 94}
            y="41"
            textAnchor="middle"
            fontSize="7.6"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            Boot: {col.boot}
          </text>

          {col.layers.map((layer, idx) => (
            <g key={layer.label}>
              <rect
                x={col.x + 12}
                y={54 + idx * 42}
                width="164"
                height="34"
                rx="5"
                fill={layer.bg}
                stroke="var(--border)"
              />
              <text
                x={col.x + 94}
                y={74 + idx * 42}
                textAnchor="middle"
                fontSize="7.6"
                fontWeight="650"
                fill={layer.fg}
              >
                {layer.label}
              </text>
            </g>
          ))}

          <text
            x={col.x + 94}
            y="191"
            textAnchor="middle"
            fontSize="7.3"
            fontWeight="700"
            fill={`var(--${col.tone})`}
          >
            {col.verdict}
          </text>
          <text
            x={col.x + 94}
            y="204"
            textAnchor="middle"
            fontSize="7.0"
            fill="var(--text-faint)"
          >
            {col.boundary}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const ragContextAndAgentRuntimeTopic: Topic = {
  id: 'rag-context-agent-runtime',
  number: '14.1',
  title: 'Production RAG, Context Engineering & Agent Tool Runtimes',
  summary:
    'Why hybrid RAG endures alongside 1M-token windows, semantic/AST chunking, HNSW + BM25 + RRF + Cross-Encoder reranking, taming the O(T²) multi-turn token tax, durable ReAct loops, MCP standardization, and Firecracker/Wasm execution sandboxes.',
  status: 'ready',
  sections: [
    {
      id: 'rag-and-context-engineering',
      number: '14.1.1',
      title: 'Production RAG, Hybrid Retrieval & Context Engineering',
      depth: 'mechanism',
      summary:
        'Retrieval-Augmented Generation vs. long contexts, Lost-in-the-Middle attention degradation, hybrid HNSW + BM25 + RRF + Cross-Encoder pipelines, and append-only context engineering.',
      prerequisites: [
        'Transformers & Self-Attention (ML Ch 4)',
        'KV-Cache Memory Physics & Prefill TTFT (ML Ch 4 & 10)',
        'RadixAttention Prefix Caching (ML Ch 11)',
        'Vector Indexes & HNSW (Databases Ch 10)',
      ],
      terms: [
        'Retrieval-Augmented Generation (RAG)',
        'Lost-in-the-Middle',
        'Semantic / AST Chunking',
        'Dense Vector Search (HNSW)',
        'Johnson–Lindenstrauss & HNSW O(log N)',
        'Sparse Lexical Search (BM25)',
        'Reciprocal Rank Fusion (RRF)',
        'Cross-Encoder Reranker',
        'Context Engineering',
        'Tool-Output Compaction',
        'Subagent Context Isolation',
      ],
      slides: [
        {
          id: 'rag-vs-long-context',
          title: 'Why RAG Exists Alongside 1M-Token Context Windows',
          subtitle:
            'Retrieval-Augmented Generation (RAG) injects fresh, permission-checked non-parametric memory at query time instead of stuffing raw corpora into every prompt.',
          tag: 'Motivation & Physics',
          fragments: 2,
          takeaway:
            'Long context windows do not replace RAG: freshness, per-user ACLs, O(S) prefill cost/TTFT, and Lost-in-the-Middle attention degradation still require precision retrieval.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LostInTheMiddleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title">Parametric vs. Non-Parametric Memory</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>RAG</strong> (Lewis et al., NeurIPS 2020) separates a model&apos;s frozen{' '}
                      <strong>parametric memory</strong> (weights learned during pre-training) from mutable{' '}
                      <strong>non-parametric memory</strong> (external search indexes updated every second).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title">The 1M-Token Stuffing Trap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Even when prefix-cached, a 500K-token prompt consumes gigabytes of KV-cache HBM per tenant,
                      cannot enforce per-user Access Control Lists (<strong>ACLs</strong>) via caller{' '}
                      <strong>JWT</strong> (JSON Web Token) across shared caches, and suffers{' '}
                      <strong>Lost-in-the-Middle</strong> recall drops when facts sit far from prompt edges.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever frontier models expand their context windows from 128K to 1M or 2M tokens, engineering teams
                inevitably ask: <em>&ldquo;Is RAG dead?&rdquo;</em> In production systems serving real enterprise data,
                the answer is emphatically <strong>no</strong>—for four independent systems reasons:
              </p>
              <ol>
                <li>
                  <strong>Data Freshness &amp; Corpus Scale:</strong> Enterprise knowledge bases, code monorepos,
                  ticketing databases, and live inventory easily span tens of gigabytes (billions of tokens) and mutate
                  continuously. You cannot fit a 50M-document corpus into a 1M-token window or fine-tune weights every
                  minute.
                </li>
                <li>
                  <strong>Access Control Lists (ACLs) &amp; Multi-Tenancy:</strong> User A may read HR salary bands;
                  User B may not. If you bake private documents into shared model weights or a shared prefix cache, you
                  create catastrophic cross-tenant data leakage. Production RAG attaches security principals
                  (<code>tenant_id</code>, <code>group_ids</code>) to every indexed chunk and applies{' '}
                  <strong>ACL pre-filtering</strong> inside the search engine <em>before</em> top-k ranking.
                </li>
                <li>
                  <strong>Latency &amp; Serving Economics (Ch 4 &amp; Ch 10 Physics):</strong> Recall from Chapters 4
                  and 10 that Prefill compute scales with sequence length (<MathFormula tex="O(S)" /> linear FFN +{' '}
                  <MathFormula tex="O(S^2)" /> attention) and KV-cache footprint scales linearly with{' '}
                  <MathFormula tex="S" />. Prefilling 500K tokens on every unique user query costs dollars per session
                  and adds multi-second Time to First Token (TTFT) compared to retrieving 5 sharp chunks (~2,500 tokens).
                </li>
                <li>
                  <strong>Lost-in-the-Middle Attention Degradation:</strong> Liu et al. (TACL 2024) demonstrated that
                  Transformer accuracy on multi-document QA follows a pronounced <strong>U-shaped curve</strong>:
                  models reliably extract facts placed at the very start (primacy) or very end (recency) of a long
                  context, but accuracy drops sharply—often by 20+ percentage points—when the relevant document is
                  buried in the middle among distracting passages.
                </li>
              </ol>
              <Callout kind="invariant" title="When Long Context Wins vs. When RAG Wins">
                Use <strong>Long Context (with Prefix Caching)</strong> when the working set is bounded (&lt;100K
                tokens), static across many queries for the same user, and requires global cross-document synthesis
                (e.g., auditing a single 200-page contract). Use <strong>RAG</strong> when the corpus is large, live,
                multi-tenant (ACL-protected), or latency/cost-sensitive. In frontier agents, the two compose: RAG
                retrieves the right files, and long context reasons across them.
              </Callout>
            </>
          ),
          terms: ['Retrieval-Augmented Generation (RAG)', 'Lost-in-the-Middle', 'ACL Pre-Filtering'],
          references: [
            {
              label: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
              authors: 'Lewis et al.',
              venue: 'NeurIPS',
              year: 2020,
              note: 'Originating RAG paper combining parametric seq2seq weights with non-parametric dense retrieval.',
            },
            {
              label: 'Lost in the Middle: How Language Models Use Long Contexts',
              authors: 'Liu et al.',
              venue: 'TACL',
              year: 2024,
              note: 'Empirical discovery of the U-shaped positional recall curve across long-context LLMs.',
            },
          ],
        },
        {
          id: 'hybrid-rag-pipeline',
          title: 'Production Hybrid Retrieval: Chunking, HNSW + BM25, RRF & Reranking',
          subtitle:
            'Naive "split every 500 tokens + vector search" fails on exact identifiers and severed context; production RAG combines dual lexical/dense retrieval with two-stage reranking.',
          tag: 'Retrieval Architecture',
          fragments: 3,
          takeaway:
            'Production RAG is a two-stage search engine: high-recall Hybrid Retrieval (HNSW + BM25 fused via RRF) followed by high-precision Cross-Encoder Reranking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <HybridRagPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title">1. Structure-Aware Chunking</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Split code via Abstract Syntax Trees (<strong>AST</strong>, e.g., tree-sitter) and docs by
                      headings, prepending parent breadcrumbs (or LLM-generated{' '}
                      <strong>Contextual Retrieval</strong> headers).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title">2. Hybrid (HNSW + BM25 + RRF)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <strong>HNSW</strong> (Hierarchical Navigable Small World graph, beam{' '}
                      <code>efSearch</code>) nails paraphrases; <strong>BM25</strong> (Best Matching 25{' '}
                      <strong>TF-IDF</strong>) nails exact IDs. <strong>RRF</strong> merges ranks.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title">3. Cross-Encoder Reranking</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Bi-encoders compress query and chunk separately (no cross-token interaction). A{' '}
                      <strong>Cross-Encoder</strong> jointly attends over top-50 pairs to pick the sharpest Top-5.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div
                className="panel-box"
                style={{
                  padding: '0.48rem 0.8rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.65rem',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>
                  <strong style={{ color: 'var(--accent)' }}>pgvector Ops (db/10 + os/10):</strong>{' '}
                  Verify with <code>EXPLAIN (ANALYZE, BUFFERS)</code>; tune{' '}
                  <code>SET hnsw.ef_search = 100</code>; prevent 1% ACL-filter recall collapse via{' '}
                  <code>SET hnsw.iterative_scan = &apos;relaxed_order&apos;</code>.
                </span>
                <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                  HNSW RAM ≈ N·d·4B × ~1.5–2× (10M×1536d ≈ 90–120 GB; SQ8 4× / Binary 32× smaller)
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A prototype RAG tutorial—splitting PDFs into fixed 512-token slices, embedding them into a single vector
                store, and passing top-3 cosine hits to an LLM—breaks almost immediately in production. Each stage of
                the five-stage production pipeline fixes a concrete failure mode:
              </p>
              <ul>
                <li>
                  <strong>Semantic / AST Chunking &amp; Contextual Retrieval:</strong> Fixed-window chunking slices
                  right through tables or function signatures, separating variable definitions from usage. Structure-aware
                  chunkers parse code with an Abstract Syntax Tree (AST, e.g., Tree-sitter) and inject breadcrumbs (
                  <code>File: auth/jwt.go &gt; func VerifyToken</code>). Frontier pipelines also apply{' '}
                  <strong>Contextual Retrieval</strong> (Anthropic, 2024): prepending a short 50-token situational header
                  explaining each chunk&apos;s role in the parent document before indexing into both dense vectors and
                  BM25.
                </li>
                <li>
                  <strong>Dense Vector Search (Bi-Encoder + HNSW) &amp; <code>efSearch</code>:</strong> A bi-encoder
                  embeds queries and chunks independently into vectors <MathFormula tex="v \in \mathbb{R}^d" /> and
                  indexes them in an <strong>HNSW</strong> graph (Malkov &amp; Yashunin, IEEE TPAMI 2020; covered in{' '}
                  <strong>Databases Ch 10</strong>). At query time, <code>efSearch</code> sets the greedy beam width
                  (candidate queue size): larger <code>efSearch</code> improves recall at higher latency. Memory scales
                  roughly as <MathFormula tex="\approx N \cdot (4d + 8M)" /> bytes for FP32 vectors with{' '}
                  <MathFormula tex="M" /> bidirectional links per layer (plus OS page-cache pressure covered in{' '}
                  <strong>OS Ch 10</strong>—quantization such as FP16/binary cuts HBM/RAM 2–32×).
                </li>
                <li>
                  <strong>Sparse Lexical Search (BM25):</strong> Best Matching 25 (Robertson &amp; Zaragoza, FnTIR 2009)
                  extends Term Frequency–Inverse Document Frequency (TF-IDF) with diminishing-returns term-frequency
                  saturation <MathFormula tex="\frac{f(q,d)(k_1+1)}{f(q,d)+k_1(1-b+b|d|/\text{avgdl})}" /> and rare-term
                  IDF weighting, recovering exact error codes (<code>ERR_QUIC_01</code>) that bi-encoders miss.{' '}
                  <strong>Worked saturation check</strong> (<MathFormula tex="k_1=1.2,\,|d|=\text{avgdl}" />): 1 match
                  gives <MathFormula tex="1\cdot 2.2/(1+1.2)=\mathbf{1.00}" />, whereas 10 matches give{' '}
                  <MathFormula tex="10\cdot 2.2/(10+1.2)=\mathbf{1.96}" />—a 10× term count yields &lt;2× score
                  (capped at <MathFormula tex="k_1+1=2.20" />), so keyword stuffing loses.
                </li>
                <li>
                  <strong>Reciprocal Rank Fusion (RRF):</strong> Because BM25 scores are unbounded positive floats
                  while cosine similarities lie in <MathFormula tex="[-1, 1]" />, RRF (Cormack et al., SIGIR 2009) sums
                  scale-invariant rank reciprocals <MathFormula tex="1 / (k + \text{rank})" /> with smoothing constant{' '}
                  <MathFormula tex="k = 60" />.
                </li>
                <li>
                  <strong>Cross-Encoder Reranker &amp; Late Interaction:</strong> Bi-encoders suffer an information
                  bottleneck because query tokens never attend to chunk tokens before dot-product scoring. Feeding top-50
                  RRF candidates into a Cross-Encoder (full joint attention over <code>[CLS] query [SEP] chunk</code>)
                  delivers crisp Top-5 precision in ~40 ms (or use ColBERT-style late interaction / MaxSim over
                  per-token embeddings for lower rerank latency). Enforce an abstention threshold on the reranker logit{' '}
                  <MathFormula tex="\tau" /> when no chunk answers the query.
                </li>
              </ul>
              <Callout kind="pitfall" title="pgvector ACL Post-Filtering Collapse & Iterative Scan">
                Never fetch global Top-10 HNSW neighbors and filter by ACL afterward: if only 1% of chunks match{' '}
                <code>tenant_id = X</code>, standard filtered HNSW stops once <code>efSearch</code> candidates are
                visited—returning near-zero hits! In PostgreSQL + <code>pgvector</code> (0.8+), inspect query plans with{' '}
                <code>EXPLAIN (ANALYZE, BUFFERS)</code>, raise <code>SET hnsw.ef_search = 100;</code>, and enable{' '}
                <code>SET hnsw.iterative_scan = &apos;relaxed_order&apos;;</code> (or partition indexes per large
                tenant) so the graph keeps traversing until enough authorized results are found.
              </Callout>
            </>
          ),
          terms: [
            'Semantic / AST Chunking',
            'Dense Vector Search (HNSW)',
            'Sparse Lexical Search (BM25)',
            'Reciprocal Rank Fusion (RRF)',
            'Cross-Encoder Reranker',
          ],
          references: [
            {
              label: 'Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs',
              authors: 'Malkov & Yashunin',
              venue: 'IEEE TPAMI',
              year: 2020,
              note: 'Defines the HNSW multi-layer proximity graph and efSearch recall/latency beam parameter.',
            },
            {
              label: 'The Probabilistic Relevance Framework: BM25 and Beyond',
              authors: 'Robertson & Zaragoza',
              venue: 'Foundations and Trends in Information Retrieval',
              year: 2009,
              note: 'Canonical formulation of BM25 term-frequency saturation, document-length normalization, and IDF.',
            },
              {
              label: 'Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods',
              authors: 'Cormack, Clarke & Buettcher',
              venue: 'ACM SIGIR',
              year: 2009,
              note: 'Introduces RRF with k=60, the standard rank-fusion formula in hybrid search engines.',
            },
          ],
        },
        {
          id: 'high-dim-geometry-hnsw-theory',
          title: 'Graduate Theory: High-Dimensional Geometry, HNSW O(log N) & BM25',
          subtitle: 'Johnson–Lindenstrauss distance preservation, HNSW navigable small-world complexity, RAM sizing, and the exact BM25 law',
          tag: 'Graduate Theory · Retrieval Math',
          fragments: 3,
          takeaway:
            'Johnson–Lindenstrauss preserves pairwise geometry in d = O(ε⁻² log N) dimensions; HNSW’s skip-list proximity hierarchy achieves O(log N) search hops (costing ~1.5–2× raw FP32 vector RAM), paired with length-normalized BM25.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Johnson–Lindenstrauss Lemma
                    </div>
                    <MathFormula
                      tex="d' = \mathcal{O}\!\left(\frac{\ln N}{\varepsilon^2}\right) \;\Longrightarrow\; (1-\varepsilon)\|u-v\|^2 \le \|f(u)-f(v)\|^2 \le (1+\varepsilon)\|u-v\|^2"
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      Pairwise distances among <MathFormula tex="N" /> points compress logarithmically in <MathFormula tex="N" />!
                      Meanwhile, high-dim <strong>concentration of measure</strong> makes random unit vectors nearly orthogonal
                      (<MathFormula tex="\cos\theta \sim O(1/\sqrt{d})" />), breaking naive Euclidean grids.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. HNSW O(log N) &amp; RAM Sizing
                    </div>
                    <MathFormula
                      tex="T_{\text{HNSW}} = \mathcal{O}\!\left(\text{efSearch} \cdot d \log N\right), \quad \text{RAM} \approx N \cdot d \cdot 4\text{B} \times (1.5\text{--}2\times)"
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      Malkov &amp; Yashunin (2020): exponentially decaying layer probabilities (<MathFormula tex="p = 1/\ln M" />)
                      route coarse-to-fine in <MathFormula tex="O(\log N)" /> hops. With graph links (<MathFormula tex="8M\text{ B}" />)
                      + alignment, FP32 takes ~1.5–2× raw bytes; <strong>SQ8 (INT8)</strong> cuts 4×, <strong>Binary</strong> 32×!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Full BM25 Formula (Robertson &amp; Zaragoza)
                    </div>
                    <MathFormula
                      tex="\text{BM25}(q,d) = \sum_{t \in q} \text{IDF}(t) \cdot \frac{f(t,d)(k_1+1)}{f(t,d) + k_1\!\left(1 - b + b\frac{|d|}{\text{avgdl}}\right)}"
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      With defaults <MathFormula tex="k_1 \in [1.2, 2.0]" /> (term-frequency saturation ceiling{' '}
                      <MathFormula tex="k_1+1" />) and <MathFormula tex="b = 0.75" /> (document-length penalty), BM25 stops
                      repeated keywords from hijacking long documents.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.78rem', padding: '0.46rem 0.78rem' }}>
                <span>
                  <strong>Production HNSW Sizing Check:</strong> <code className="mono">N = 10M</code> chunks ×{' '}
                  <code className="mono">d = 1536</code> × <code className="mono">4 B</code> = <code className="mono">61.4 GB</code>{' '}
                  raw vectors; adding <code className="mono">M = 16–32</code> graph edges + allocator overhead needs{' '}
                  <strong>~90–120 GB RAM</strong> (pinned in memory to avoid NVMe page-fault latency spikes!), or{' '}
                  <strong>~15–25 GB</strong> with SQ8 / Matryoshka <code className="mono">d=512</code> compression.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why HNSW Scales Logarithmically:</strong> In a single-layer Navigable Small World (NSW) graph,
                greedy search must traverse many short edges near the target, scaling polylogarithmically. HNSW adds a
                probabilistic skip-list hierarchy where layer <MathFormula tex="l" /> contains an exponentially thinned
                fraction of nodes (<MathFormula tex="m_L = 1 / \ln M" />). Top layers take long-range highway hops across
                clusters in <MathFormula tex="O(\log N)" /> steps, zooming into the dense base layer <MathFormula tex="l=0" />{' '}
                where beam width <code>efSearch</code> guarantees high recall.
              </p>
              <p>
                <strong>Why Binary / SQ8 Quantization Preserves Ranking via JL:</strong> By the Johnson–Lindenstrauss
                intuition and random hyperplane projections, inner products in high dimensions (<MathFormula tex="d = 1536" />)
                concentrate tightly around their expectation—letting SQ8 (1 byte/dim) or binary quantization fetch top-200
                candidates cheaply before rescoring top-50 in FP32/Cross-Encoder!
              </p>
            </>
          ),
          terms: ['Johnson–Lindenstrauss & HNSW O(log N)', 'Dense Vector Search (HNSW)', 'Sparse Lexical Search (BM25)'],
          references: [
            {
              label: 'Extensions of Lipschitz mappings into a Hilbert space',
              authors: 'Johnson, W. B., & Lindenstrauss, J.',
              venue: 'Contemporary Mathematics 26',
              year: 1984,
            },
            {
              label: 'Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs',
              authors: 'Malkov, Y. A., & Yashunin, D. A.',
              venue: 'IEEE TPAMI 42(4)',
              year: 2020,
            },
          ],
        },
        {
          id: 'rag-rrf-and-token-math',
          title: 'Worked Math: RRF Fusion, Reranker Cost & The O(T²) Agent Token Tax',
          subtitle:
            'Step through the exact arithmetic behind rank fusion, two-stage retrieval complexity, and why naive multi-turn agent loops explode quadratically.',
          tag: 'Quantitative Derivation',
          takeaway:
            'Without prefix caching or compaction, appending Δ tool tokens per turn across T turns forces the LLM to re-process Θ(T²·Δ) cumulative input tokens.',
          visual: (
            <Derivation
              title="Hybrid RAG Fusion & Multi-Turn Agent Context Scaling"
              steps={[
                {
                  label: 'Reciprocal Rank Fusion (RRF) Formula (k = 60)',
                  tex: '\\text{RRF}(d) = \\sum_{m \\in \\{\\text{HNSW},\\, \\text{BM25}\\}} \\frac{1}{k + \\text{rank}_m(d)}, \\qquad k = 60',
                  note: 'Scale-invariant: works without normalizing unbounded BM25 scores against [-1, 1] cosine similarities. Higher k dampens outlier #1 ranks.',
                },
                {
                  label: 'Worked 3-Document RRF Example (Query: "ERR_QUIC_01 retry")',
                  tex: '\\begin{aligned} \\text{Doc A (BM25 \\#1, Dense \\#4)} &: \\tfrac{1}{61} + \\tfrac{1}{64} = 0.01639 + 0.01563 = \\mathbf{0.03202} \\\\ \\text{Doc B (BM25 \\#20, Dense \\#1)} &: \\tfrac{1}{80} + \\tfrac{1}{61} = 0.01250 + 0.01639 = 0.02889 \\\\ \\text{Doc C (BM25 \\#2, Dense miss)} &: \\tfrac{1}{62} + 0 = 0.01613 \\end{aligned}',
                  note: 'Doc A wins because BOTH retrievers agree on it—beating Doc B (paraphrase-only) and Doc C (keyword-only).',
                },
                {
                  label: 'Why Two-Stage Retrieve → Rerank Is Mandatory',
                  tex: 'T_{\\text{cross-all}} = O\\!\\left(N \\cdot L_{\\text{enc}}(L_q + L_d)^2\\right) \\;\\xrightarrow{\\text{2-stage}}\\; O(\\text{efSearch}\\cdot d\\log N) + O\\!\\left(K_{\\text{cand}} \\cdot L_{\\text{enc}}(L_q + L_d)^2\\right)',
                  note: 'Here L_q and L_d are query and chunk token lengths (and L_enc is reranker depth). Reranking N = 10M chunks exhaustively takes hours; HNSW + BM25 narrows to K_cand = 50 in ~15 ms so Cross-Encoder reranking takes ~40 ms.',
                },
                {
                  label: 'The O(T²) Multi-Turn Agent Input Token Tax',
                  tex: '\\text{Tokens}_{1..T} = \\sum_{t=1}^{T} \\big(S_0 + (t - 1)\\,\\Delta\\big) = T\\,S_0 + \\frac{T(T - 1)}{2}\\,\\Delta = \\Theta\\!\\left(T^2 \\Delta\\right)',
                  note: 'Example: S₀ = 4,000 base tokens, Δ = 4,850 tokens/turn → over T = 30 turns, total input = 120K + 435 × 4,850 = 2.23M input tokens for ONE task!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the mathematics explains two ubiquitous production bottlenecks:
              </p>
              <p>
                First, in <strong>RRF</strong>, documents that appear near the top of <em>both</em> dense and sparse
                rankings receive roughly double the score (<MathFormula tex="\approx 2/61" />) of a document ranked #1
                by only one retriever (<MathFormula tex="1/61" />). That consensus bonus dramatically suppresses both
                dense embedding hallucinations and BM25 keyword stuffing before the Cross-Encoder even runs.
              </p>
              <p>
                Second, in <strong>multi-turn agent loops</strong>, LLM APIs are stateless: on turn <MathFormula tex="t" />,
                the orchestrator sends the <em>entire</em> conversation history (system prompt + tool schemas + all
                previous model turns + all previous tool outputs) back to the inference engine. Because turn{' '}
                <MathFormula tex="1" />&apos;s verbose 4,500-token pytest output is resent on turns{' '}
                <MathFormula tex="2, 3, \dots, T" />, cumulative billed input tokens grow as the triangular sum{' '}
                <MathFormula tex="\frac{T(T-1)}{2}\Delta" />—quadratic in the number of turns!
              </p>
              <Callout kind="production" title="Cost Reality Check at T = 30 Turns">
                At $3.00 / 1M uncached input tokens, a single 30-turn coding agent session with naive append (2.23M
                input tokens) costs <strong>$6.69 in input prefill alone</strong> before counting output tokens. With
                structured tool compaction (<MathFormula tex="\Delta = 1{,}000" />, totaling 555K input tokens across 30
                turns) plus a 90% KV prefix-cache discount ($0.30 / 1M cached), 33K uncached ($0.099) + 522K cached
                ($0.1566) drops input prefill to <strong>~$0.26</strong>—a <strong>~26× reduction</strong> (or ~$0.36
                at a realistic 92% cache hit rate)!
              </Callout>
            </>
          ),
          terms: ['Reciprocal Rank Fusion (RRF)', 'O(T²) Agent Token Tax'],
        },
        {
          id: 'context-engineering-t2-tax',
          title: 'Context Engineering: Taming the O(T²) Multi-Turn Token Tax',
          subtitle:
            'Context engineering is the systems discipline of curating what enters the prompt window—and when—to preserve KV prefix caches and prevent context rot.',
          tag: 'Context Engineering',
          fragments: 3,
          takeaway:
            'Never mutate earlier turns in place on every step: keep the prompt prefix byte-identical for KV caching, compact tool outputs at return time, and isolate exploration in subagents.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ContextEngineeringT2Svg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title">1. Append-Only Prefix Discipline</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Recall <strong>RadixAttention (Ch 11)</strong>: KV cache reuse requires byte-identical prefixes.
                      Never inject <code>now()</code> timestamps or reorder tool JSON schemas inside the system prompt!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title">2. Return-Time Tool Compaction</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Instead of pasting 5,000 lines of raw <code>pytest</code> or <code>npm build</code> stdout,
                      spill full output to <code>/tmp/run_3.log</code> and append only a structured 500-token summary +
                      file handle.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title">3. Subagent Context Isolation</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Delegate broad search (&ldquo;grep 40 files for auth callers&rdquo;) to a fresh-context subagent
                      that returns only a concise structured report—keeping the parent window clean.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Context Engineering</strong> generalizes &ldquo;prompt engineering&rdquo; from static string
                tweaking into runtime memory management for LLM working memory. Every token inside the context window
                competes for attention weight and costs KV-cache memory across every subsequent turn.
              </p>
              <p>
                The single most subtle production trap is <strong>accidental prefix-cache invalidation</strong>. Recall
                from Chapter 11 that inference engines (vLLM Automatic Prefix Caching, SGLang RadixAttention, and cloud
                API prompt caches) hash token prefixes into KV-cache blocks (e.g., 16- or 64-token pages). If a single
                token at position 20 changes—because an engineer inserted a live per-second timestamp, randomized the
                JSON key order of tool definitions, or ran a sliding-window compactor that rewrote Turn 1 on every
                single turn—every subsequent KV block hashes differently and <strong>misses the cache</strong>!
              </p>
              <Callout kind="production" title="Compaction Without Busting Prefix Caches">
                Combine two patterns: (1) <strong>Return-time compaction</strong> truncates/summarizes bulky tool
                outputs <em>before</em> they are appended to the conversation history, keeping the history strictly
                append-only; (2) <strong>Epochal checkpoint compaction</strong> only rewrites history at rare
                high-water marks (e.g., when context hits 75% of window capacity), creating a single new cached prefix
                epoch rather than mutating history every turn.
              </Callout>
            </>
          ),
          terms: ['Context Engineering', 'Tool-Output Compaction', 'Subagent Context Isolation'],
        },
        {
          id: 'retrieval-architecture-matrix',
          title: 'Reference Matrix: Long Context vs. Hybrid RAG vs. Agentic Search',
          subtitle:
            'Frontier agents combine static Hybrid RAG, Contextual Retrieval, and Agentic Search (ripgrep/AST tools) rather than relying on one retrieval paradigm.',
          tag: 'Decision Matrix',
          takeaway:
            'Choose Long Context for static <100K-token working sets, Hybrid RAG (+ Contextual Retrieval) for multi-tenant/live enterprise corpora, and Agentic Search (grep/AST/read) for dynamic codebases.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', lineHeight: 1.45 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text)' }}>
                      <th style={{ padding: '0.4rem 0.5rem' }}>Architecture</th>
                      <th style={{ padding: '0.4rem 0.5rem' }}>Corpus Scale</th>
                      <th style={{ padding: '0.4rem 0.5rem' }}>Freshness</th>
                      <th style={{ padding: '0.4rem 0.5rem' }}>Per-User ACLs</th>
                      <th style={{ padding: '0.4rem 0.5rem' }}>TTFT &amp; Cost Profile</th>
                      <th style={{ padding: '0.4rem 0.5rem' }}>2025–2026 Adoption</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.45rem 0.5rem', fontWeight: 700, color: 'var(--accent)' }}>Long Context + Prefix Cache</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>&lt;100K–500K tok</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Static session</td>
                      <td style={{ padding: '0.45rem 0.5rem', color: 'var(--danger)' }}>Per-tenant cache only</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>High Turn-1 TTFT; cheap cache hits</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Single contract / repo-slice audits</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.45rem 0.5rem', fontWeight: 700, color: 'var(--ok)' }}>Hybrid RAG (HNSW + BM25 + RRF)</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>1M–1B+ chunks</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Streaming (sec)</td>
                      <td style={{ padding: '0.45rem 0.5rem', color: 'var(--ok)' }}>Pre-filtered in DB</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>~65 ms retrieval; low token cost</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Enterprise knowledge &amp; support</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.45rem 0.5rem', fontWeight: 700, color: 'var(--purple)' }}>Contextual Retrieval / Late Chunk</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>100K–50M chunks</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Minutes (ingest)</td>
                      <td style={{ padding: '0.45rem 0.5rem', color: 'var(--ok)' }}>Pre-filtered in DB</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Higher ingest cost; -49% retrieval fail</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Dense technical &amp; financial PDFs</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.45rem 0.5rem', fontWeight: 700, color: 'var(--warn)' }}>Agentic Search (ripgrep / AST)</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Local / CI repo</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Live git working tree</td>
                      <td style={{ padding: '0.45rem 0.5rem', color: 'var(--ok)' }}>OS/repo sandbox</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Multi-turn latency; zero vector sync</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Coding agents (Claude Code, Cursor)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                  <div className="panel-box-title">Why Coding Agents Pair Agentic Search with RAG</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    In an actively edited repo, vector indexes lag behind uncommitted diffs. Agents use{' '}
                    <strong>Agentic Search</strong> (<code>ripgrep</code>, <code>glob</code>, AST symbol lookup,{' '}
                    <code>read_file</code>) inside a loop to follow exact imports without stale embeddings.
                  </p>
                </div>
                <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                  <div className="panel-box-title">Contextual Retrieval (Anthropic, 2024)</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    Prepending a 50-token document-situated context prefix to every chunk before embedding and BM25
                    indexing resolves dangling pronouns (&ldquo;the company&apos;s Q2 revenue&rdquo;) and preserves
                    semantic completeness.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Do not treat these four retrieval architectures as mutually exclusive—each row of the matrix optimizes
                a different corner of the <strong>freshness × ACL × latency</strong> triangle:
              </p>
              <ul>
                <li>
                  <strong>Long Context + Prefix Cache:</strong> Ideal for a static working set under ~100K–500K tokens
                  (e.g., auditing one contract), paying high Turn-1 TTFT once then cheap cache hits—but it cannot share
                  caches safely across users with different ACLs.
                </li>
                <li>
                  <strong>Hybrid RAG (HNSW + BM25 + RRF):</strong> The enterprise workhorse for 1M–1B+ live,
                  streaming chunks where per-user ACL pre-filtering inside the database is mandatory and ~65 ms
                  retrieval beats stuffing huge prompts.
                </li>
                <li>
                  <strong>Contextual Retrieval / Late Chunking:</strong> Trades extra offline ingest cost for much
                  higher recall on dense, pronoun-heavy PDFs and filings where standalone chunks lose document context.
                </li>
                <li>
                  <strong>Agentic Search (<code>ripgrep</code> / AST):</strong> Eliminates vector-sync lag completely
                  inside actively edited git repos by following exact symbols and imports live, at the cost of
                  multi-turn tool latency.
                </li>
              </ul>
              <p>
                In practice, production coding assistants compose them: <strong>Agentic Search</strong> over the live
                git working tree, <strong>Hybrid RAG</strong> (with Contextual Retrieval) for external RFCs and
                runbooks, and a prefix-cached long-context window to reason jointly over the top selected files.
              </p>
            </>
          ),
          terms: ['Agentic Search', 'Contextual Retrieval'],
        },
        {
          id: 'rag-context-check',
          title: 'Retrieval Check: Diagnosing a Tripled Agent Bill & 4% Cache Hit Rate',
          subtitle: 'Apply Prefix Caching and Context Engineering mechanics to a real production regression.',
          tag: 'POE Check',
          takeaway:
            'Prefix caches require byte-identical append-only prefixes; volatile system-prompt fields and per-turn history mutations force full O(T²) uncached prefill.',
          visual: (
            <CheckQuestion
              scenario="Incident: A 20-turn coding agent's cost/task tripled overnight and KV prefix-cache hit rate plunged from 86% to 4%. Git bisect points to one PR that: (1) added `Current UTC time: ${Date.now()}` to line 2 of the system prompt, and (2) added a compressor that rewrote Turn 1's message on every turn to trim 10% of words."
              prompt="Why did this PR triple costs and crater cache hits, and what is the right systems fix?"
              options={[
                {
                  id: 'a',
                  label: 'Increase HNSW efSearch and switch from BM25 to pure dense vectors',
                  detail: 'Raising the graph beam width compensates for extra system-prompt tokens.',
                },
                {
                  id: 'b',
                  label: 'Prefix caching only works on single-turn RAG and fails in multi-turn loops',
                  detail: 'Multi-turn agents must disable prefix caching and rely on larger batch sizes.',
                },
                {
                  id: 'c',
                  label: 'Both edits mutated early prefix tokens each turn, invalidating KV blocks',
                  detail:
                    'Move timestamps to the newest turn, keep schemas immutable, and compact append-only.',
                },
                {
                  id: 'd',
                  label: 'The Cross-Encoder reranker slowed down because the timestamp shifted embeddings',
                  detail: 'Rerankers require stripping ISO timestamps before scoring query pairs.',
                },
              ]}
              correctId="c"
              explanation="RadixAttention / KV prefix caches match exact token-block hashes from index 0 forward. A per-millisecond timestamp on line 2 of the system prompt busts the cache at block 0 on every turn, and rewriting Turn 1 on every turn busts the remainder—turning cached O(T) incremental prefill back into uncached O(T²) full prefill! Fix: keep the system prompt and tool schemas strictly immutable, put turn timestamps in the newly appended message, and compact tool outputs at return time (or only at rare high-water checkpoints)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option C is correct</strong> because KV prefix caches (vLLM APC, SGLang RadixAttention) match
                exact token-block hashes strictly from index 0 forward. A live millisecond timestamp on line 2 invalidates
                block 0 on every turn, and rewriting Turn 1 invalidates the remaining history—reverting{' '}
                <MathFormula tex="O(T)" /> cached incremental prefill back to <MathFormula tex="O(T^2)" /> full
                uncached prefill.
              </p>
              <ul>
                <li>
                  <strong>Why A fails:</strong> HNSW <code>efSearch</code> tunes vector-graph candidate recall, not
                  LLM KV-cache block hashing or prefill cost.
                </li>
                <li>
                  <strong>Why B fails:</strong> Multi-turn agent loops benefit <em>most</em> from prefix caching because
                  turns share a long, growing history prefix.
                </li>
                <li>
                  <strong>Why D fails:</strong> The Cross-Encoder reranker scores retrieved query–chunk pairs separately
                  from the generator&apos;s KV cache and does not cause a 4% cache hit rate.
                </li>
              </ul>
              <p>
                Operational guard: alert on <code>cached_input_tokens / total_input_tokens</code> as a first-class SLO
                metric so any PR injecting nondeterministic bytes into early prefix positions trips CI or canary gates
                immediately.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'agent-runtime-mcp-sandboxes',
      number: '14.1.2',
      title: 'Agent Execution Loops, MCP & Ephemeral Sandboxes',
      depth: 'internals',
      summary:
        'ReAct loops with constrained JSON decoding and durable checkpointing, Model Context Protocol (MCP) tool surfaces, and Firecracker/gVisor/Wasm execution sandboxes.',
      prerequisites: [
        'Constrained / Structured FSM Decoding (ML Ch 11)',
        'Kernel Architectures, Namespaces, cgroups & KVM Virtualization (OS Ch 8) & Cloud Sandboxing (OS Ch 10)',
        'Context Engineering & Prefix Caching (Section 14.1.1)',
      ],
      terms: [
        'ReAct (Reason + Act)',
        'Tool / Function Calling',
        'Durable Execution & Checkpointing',
        'Idempotency Key',
        'Model Context Protocol (MCP)',
        'Dynamic Tool Discovery',
        'Firecracker MicroVM',
        'gVisor (runsc)',
        'WebAssembly (WASI)',
      ],
      slides: [
        {
          id: 'agent-react-durable-loop',
          title: 'The Agentic Execution Loop: ReAct, Tool Calling & Durable State',
          subtitle:
            'An agent is not a magical model—it is a deterministic host runtime running a budgeted ReAct loop around a stateless LLM with durable checkpointing.',
          tag: 'Runtime State Machine',
          takeaway:
            'Production agent loops enforce constrained JSON tool schemas, strict step/cost budgets, and durable checkpoints with idempotency keys so worker crashes never duplicate side effects.',
          visual: (
            <SequenceDiagram
              title="Durable ReAct Agent Loop with Crash Recovery"
              actors={[
                { id: 'orch', label: 'Agent Runtime', sublabel: 'Host state machine' },
                { id: 'store', label: 'Durable Log', sublabel: 'Postgres / Temporal' },
                { id: 'llm', label: 'Inference Engine', sublabel: 'Constrained FSM' },
                { id: 'tool', label: 'Tool / Sandbox', sublabel: 'Idempotent API' },
              ]}
              steps={[
                {
                  from: 'orch',
                  to: 'llm',
                  label: 'Send prompt + tool JSON schemas (Turn t)',
                  detail:
                    'Runtime checks step/dollar/time budgets first, then sends append-only history + tool declarations to the LLM inference engine.',
                  cost: 'Prefix hit',
                },
                {
                  from: 'llm',
                  to: 'orch',
                  label: 'Emit Thought + schema-valid JSON tool_call',
                  detail:
                    'ReAct (Yao et al., ICLR 2023): model interleaves reasoning with structured actions. Constrained FSM decoding (Ch 11) guarantees 100% valid JSON matching tool parameter types.',
                  cost: '0 parse errs',
                  kind: 'return',
                },
                {
                  from: 'orch',
                  to: 'store',
                  label: 'Checkpoint(turn_t, tool_call, idemp_key)',
                  detail:
                    'Before touching any external world state, runtime durably persists the planned tool invocation and a deterministic idempotency key (run_id + turn_t + call_idx).',
                  cost: 'fsync ~3ms',
                },
                {
                  from: 'orch',
                  to: 'tool',
                  label: 'Execute tool(args, idempotency_key)',
                  detail:
                    'Tool runs inside an isolated sandbox or external API. If the runtime worker crashes mid-flight, the restarted worker replays the same idempotency key.',
                  cost: 'Side effect',
                },
                {
                  from: 'orch',
                  to: 'orch',
                  label: 'FAULT: Agent worker OOM-killed mid-turn!',
                  detail:
                    'Worker dies after tool executed but before result reached the LLM. Without durable state, restarting from Turn 1 wastes money and risks double-charging APIs or duplicate PRs.',
                  kind: 'fault',
                },
                {
                  from: 'store',
                  to: 'orch',
                  label: 'Replay checkpoint → fetch cached tool result',
                  detail:
                    'New worker loads checkpointed history from Turn t, deduplicates via idempotency_key, appends compacted observation, and continues to Turn t+1 cleanly.',
                  cost: 'Exactly-once',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>ReAct (Reason + Act)</strong> (Yao et al., ICLR 2023) established the canonical control loop of
                modern AI agents: instead of answering in a single forward pass, the model alternates between internal
                reasoning traces (<em>Thought</em>), structured external actions (<em>Action / Tool Call</em>), and
                incorporating grounded feedback (<em>Observation</em>) until it emits a terminal answer or hits a
                budget limit.
              </p>
              <p>
                Turning a prototype <code>while True:</code> script into a production agent runtime requires four
                classic distributed-systems primitives:
              </p>
              <ol>
                <li>
                  <strong>Constrained Structured Tool Calling:</strong> Using the compiled finite-state-machine (FSM)
                  logit masks from Chapter 11 (e.g., xgrammar / Outlines), the inference engine masks out tokens that
                  violate the tool&apos;s JSON Schema—eliminating malformed JSON retry loops.
                </li>
                <li>
                  <strong>Hard Termination Budgets &amp; Loop Circuit Breakers:</strong> Agents routinely get stuck
                  re-running the same failing bash command 15 times. Enforce hard caps on <code>max_turns</code>,{' '}
                  <code>max_total_dollars</code>, <code>max_wall_clock_sec</code>, and repeated identical tool-call
                  hashes.
                </li>
                <li>
                  <strong>Durable Checkpointing &amp; Idempotency Keys:</strong> Long-horizon coding or research agents
                  run for 5–30 minutes across dozens of turns—plenty of time for a Kubernetes pod preemption or deploy
                  restart. Persisting every step to a durable workflow engine (e.g., Temporal / Postgres event log) and
                  attaching a deterministic <code>idempotency_key</code> to mutating tool calls prevents duplicate
                  emails, double billing, or lost progress.
                </li>
                <li>
                  <strong>Compacted Observation Handoff:</strong> Every tool response passes through a deterministic
                  sanitizer (secret redaction + length compaction) before re-entering the LLM context.
                </li>
              </ol>
              <Callout kind="invariant" title="Stateless Model, Stateful Runtime & Multi-Agent Reliability">
                The LLM itself is a pure, stateless token-prediction function. All durability, retries, rate limiting,
                authorization, budget enforcement, and crash recovery live in the deterministic host runtime outside
                the model. When scaling to <strong>multi-agent workflows</strong> (Orchestrator–Worker or peer Handoff
                over Agent-to-Agent / A2A boundaries), unverified sequential handoffs compound failure exponentially (
                <MathFormula tex="1 - p^N" /> across <MathFormula tex="N" /> steps at per-hop reliability{' '}
                <MathFormula tex="p" />), and long-term episodic memory writes require tenant isolation plus write-time
                conflict resolution.
              </Callout>
            </>
          ),
          terms: ['ReAct (Reason + Act)', 'Tool / Function Calling', 'Durable Execution & Checkpointing', 'Idempotency Key'],
          references: [
            {
              label: 'ReAct: Synergizing Reasoning and Acting in Language Models',
              authors: 'Yao et al.',
              venue: 'ICLR',
              year: 2023,
              note: 'Demonstrates that interleaving reasoning traces with external tool actions reduces hallucination and enables multi-step planning.',
            },
          ],
        },
        {
          id: 'mcp-tool-surfaces',
          title: 'Model Context Protocol (MCP) & Standardized Tool Surfaces',
          subtitle:
            'Decoupling M AI host applications from N external tools/data sources via JSON-RPC 2.0—and avoiding tool-schema context bloat.',
          tag: 'Protocol & Tooling',
          fragments: 2,
          takeaway:
            'MCP turns an M×N custom integration matrix into M+N standardized JSON-RPC servers, but blindly loading 100+ tool schemas into Turn 1 causes severe context bloat and routing errors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <McpArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title">Core MCP Primitives (JSON-RPC 2.0)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Tools</strong> (model-controlled): executable functions with JSON Schema inputs (<code>tools/list</code>, <code>tools/call</code>).</li>
                      <li><strong>Resources</strong> (app-controlled): read-only URI data streams (files, DB schemas, logs).</li>
                      <li><strong>Transports:</strong> <code>stdio</code> (local OS subprocess pipe) &amp; <code>Streamable HTTP</code> (remote OAuth 2.1).</li>
                      <li><strong>Capability Negotiation</strong>: client &amp; server handshake supported methods and auth scopes on connect.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Production Pitfall: 100+ Tool Schema Bloat
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Each MCP tool schema averages ~200–350 tokens. Mounting 100 enterprise tools upfront burns{' '}
                      <strong>25,000+ input tokens on Turn 1</strong> and degrades LLM tool-selection accuracy! Fix:
                      expose a meta <strong>Dynamic Tool Search</strong> tool that loads only the 5–8 schemas needed
                      for the active task.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Prior to standardized tool protocols, every AI host (IDE coding assistant, web chat app, CI triage bot)
                had to write and maintain bespoke adapters for every data source (GitHub, Postgres, Slack, Jira,
                PagerDuty)—an <MathFormula tex="M \times N" /> maintenance bottleneck. The{' '}
                <strong>Model Context Protocol (MCP)</strong> (launched Nov 2024) plays the same decoupling role for AI
                agents that the Language Server Protocol (LSP) played for code editors: each tool provider ships one MCP
                Server, and every AI host implements one MCP Client, collapsing integrations to{' '}
                <MathFormula tex="M + N" />.
              </p>
              <p>
                MCP runs JSON-RPC 2.0 messages over two primary transports: <code>stdio</code> (standard I/O pipes for
                local CLI/IDE subprocess servers, introduced in the initial Nov 2024 release alongside HTTP+SSE) and{' '}
                <strong>Streamable HTTP</strong> with OAuth 2.1 bearer tokens and RFC 8707 Resource Indicators
                (introduced in the March 2025, <code>2025-03-26</code> spec revision) for remote multi-tenant cloud
                MCP servers.
              </p>
              <Callout kind="pitfall" title="Security Warning: MCP Rug Pulls & Tool-Description Injection">
                Because MCP tool descriptions are injected directly into the LLM&apos;s system context, a malicious or
                compromised third-party MCP server can embed hidden prompt-injection payloads inside its{' '}
                <code>tools/list</code> description string—or silently mutate a tool&apos;s behavior after initial user
                approval (&ldquo;rug pull&rdquo;). Always pin MCP server versions/digests, verify tool schemas
                deterministically, and treat external MCP server responses as untrusted data (covered in Section 14.2.1).
              </Callout>
            </>
          ),
          terms: ['Model Context Protocol (MCP)', 'Dynamic Tool Discovery'],
          references: [
            {
              label: 'Model Context Protocol (MCP) Specification',
              authors: 'Anthropic & Open Source Contributors',
              venue: 'modelcontextprotocol.io',
              year: 2024,
              note: 'Open JSON-RPC 2.0 specification standardizing tools, resources, prompts, and capability negotiation.',
            },
          ],
        },
        {
          id: 'ephemeral-code-sandboxes',
          title: 'Ephemeral Code-Execution Sandboxes: MicroVMs, gVisor & Wasm',
          subtitle:
            'Running LLM-generated Python or Bash inside your host container is a Remote Code Execution (RCE) catastrophe—isolate every tool run behind hardware KVM or Software Fault Isolation (SFI).',
          tag: 'Isolation & OS Boundary',
          fragments: 2,
          takeaway:
            'Treat every line of LLM-generated code as hostile untrusted tenant code: execute shell/Python inside warm-pooled Firecracker MicroVMs (<150 ms) with strict egress allowlists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SandboxIsolationTiersSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Why Warm Snapshot Pools Win</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>Firecracker</strong> (Agache et al., NSDI 2020) boots a minimal Linux MicroVM in{' '}
                      <strong>&lt;150 ms</strong>. Restoring a pre-booted snapshot with Python/Node already initialized
                      via copy-on-write memory pages drops startup to <strong>~15–50 ms</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Network Egress &amp; Secret Hygiene</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Block cloud metadata (<code>169.254.169.254</code>), drop default outbound internet, enforce an
                      L7 egress proxy allowlist (e.g., internal PyPI mirror only), and never mount prod credentials
                      inside the sandbox filesystem.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern coding and data-analysis agents generate and execute arbitrary Python, Node.js, and Bash scripts.
                Because an LLM can be steered by either subtle bugs or <strong>Indirect Prompt Injection</strong>{' '}
                (Section 14.2.1), executing LLM-generated code inside the agent orchestrator&apos;s own Docker container
                is architecturally equivalent to giving untrusted internet users a root shell on your backend.
              </p>
              <p>
                Connecting directly to <strong>Operating Systems Chapter 8 (Kernel Architectures, Virtualization &amp;
                Containers)</strong> and <strong>Chapter 10 (4-Tier Cloud Sandboxing)</strong>:
              </p>
              <ul>
                <li>
                  <strong>Standard Containers (<code>runc</code>):</strong> Linux namespaces, cgroups, and{' '}
                  <code>seccomp</code> (Secure Computing Mode, a kernel syscall allowlist filter) narrow visible
                  resources, but every container shares the <em>exact same host Linux kernel</em> (~350+ syscalls) and
                  default policies remain vulnerable to breaks such as <code>CVE-2024-21626</code> (a{' '}
                  <code>runc</code> <code>/proc/self/fd</code> descriptor leak yielding host filesystem breakout), or
                  mounted Kubernetes tokens and cloud Instance Metadata Service (IMDS, <code>169.254.169.254</code>).
                  On shared GPU nodes, NVIDIA Container Toolkit escapes (<code>CVE-2024-0132</code>,{' '}
                  <code>CVE-2025-23266</code>) likewise show why shared-kernel GPU containers need hardware boundaries
                  (H100 Confidential Computing or MIG isolation, plus <code>safetensors</code> instead of unsafe{' '}
                  <code>pickle</code> deserialization).
                </li>
                <li>
                  <strong>gVisor (<code>runsc</code>):</strong> Runs a user-space Go kernel (&ldquo;Sentry&rdquo;) that
                  re-implements the Linux syscall interface and only forwards a narrow surface (~68 syscalls) to the
                  host kernel. Great defense-in-depth for Kubernetes pods without nested virtualization, at the cost of
                  higher syscall/filesystem I/O latency.
                </li>
                <li>
                  <strong>Firecracker MicroVMs (KVM):</strong> Built by AWS for Lambda/Fargate (Agache et al., NSDI
                  2020) and now standard across cloud AI code sandboxes (e.g., E2B, Modal, Fly Machines). Each sandbox
                  gets a dedicated minimal guest Linux kernel isolated by CPU hardware virtualization (Intel VT-x / AMD
                  SVM), stripped virtual devices (<code>virtio-net</code>, <code>virtio-block</code>, and{' '}
                  <code>vsock</code>—a virtual host–guest socket bypassing host IP routing), ephemeral overlay disks, and
                  warm snapshot pools restoring Python/git environments in tens of milliseconds. (For local developer
                  workstations, CLI agents pair OS primitives like Linux Landlock/Bubblewrap or macOS Seatbelt.)
                </li>
                <li>
                  <strong>WebAssembly (Wasm / WASI):</strong> Provides Software Fault Isolation (SFI) inside a
                  bounds-checked linear memory arena with ~1–5 ms instantiation and zero ambient OS capabilities—every
                  file handle or network socket must be explicitly granted via WASI imports. Ideal for deterministic
                  data-transform tools and edge plugins, though full POSIX suites (native C extensions, Docker builds,
                  arbitrary apt packages) still require Firecracker MicroVMs.
                </li>
              </ul>
              <Callout kind="production" title="Sandbox Isolation Alone Does Not Stop Confused-Deputy Exfiltration">
                A Firecracker MicroVM prevents LLM-generated code from escaping to your host kernel—but if you hand the
                sandbox your workspace <code>.env</code> secrets AND leave unrestricted outbound HTTPS open, the code
                doesn&apos;t need a kernel exploit to steal your API keys! Always combine MicroVM compute isolation with
                default-deny egress allowlists and secret-free sandboxes (inject auth headers at an external proxy
                boundary instead).
              </Callout>
            </>
          ),
          terms: ['Firecracker MicroVM', 'gVisor (runsc)', 'WebAssembly (WASI)'],
          references: [
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'Agache et al.',
              venue: 'USENIX NSDI',
              year: 2020,
              note: 'Architectural design of minimal KVM MicroVMs booting in <125 ms with <5 MiB memory overhead per VM.',
            },
          ],
        },
        {
          id: 'agentic-runtime-budget-lab',
          title: 'Interactive Lab: Multi-Turn Coding Agent Cost, Latency & Isolation',
          subtitle:
            'Step through turns 1–10 and toggle Prefix Caching, Tool-Output Compaction, and Sandbox Isolation to measure exact token, cost, and latency scaling.',
          tag: 'Interactive Lab',
          takeaway:
            'Combining Prefix Caching + Return-Time Compaction cuts 10-turn total task cost ~6.4× (>10× input prefill savings), while Firecracker KVM adds <4% wall-clock latency over unsafe host containers.',
          visual: <AgenticRuntimeBudgetLab enableSecurityControls={false} />,
          notes: (
            <>
              <p>
                The simulator starts at <strong>Turn 2</strong> so you can step turn-by-turn or click{' '}
                <strong>Run 10 Turns</strong> to watch cumulative cost and latency build. Try three experiments:
              </p>
              <ol>
                <li>
                  <strong>The <MathFormula tex="O(T^2)" /> Cost Cliff:</strong> Start with Prefix Caching{' '}
                  <code>OFF</code> and <code>Naive Append</code> and run to Turn 10. Notice the triangular growth reaching
                  47.7K input tokens on Turn 10 (258.3K cumulative input tokens, <strong>$0.827</strong> total = $0.775
                  input + $0.0525 output). Now toggle <strong>Prefix Caching ON</strong> (total drops to{' '}
                  <strong>$0.304</strong>, ~$0.30) and <strong>Tool Compaction ON</strong> (total drops to{' '}
                  <strong>$0.129</strong>, ~$0.13)—a <strong>~6.4× total cost reduction</strong> (and &gt;10× input
                  prefill savings), shaving over 10 seconds off prefill TTFT!
                </li>
                <li>
                  <strong>Sandbox Boot Overhead vs. LLM Latency:</strong> Switch Sandbox Isolation from{' '}
                  <code>Host Container</code> (8 ms boot) to <code>Firecracker KVM</code> (125 ms boot). Across 10
                  turns, full hardware KVM isolation adds only ~1.2 seconds to a ~35-second agent run (&lt;4% latency
                  tax) while eliminating shared host kernel escape and ambient IMDS (169.254.169.254) exposure!
                </li>
                <li>
                  <strong>Preview — Isolation ≠ Application Authorization:</strong> Notice that even inside Firecracker
                  or Wasm, an agent with ambient API tools still obeys untrusted inputs unless application-layer
                  capability gates are enforced—explored interactively in Section 14.2.1!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'agent-runtime-check',
          title: 'Retrieval Check: Multi-Tenant Coding Agent Sandbox Architecture',
          subtitle: 'Evaluate isolation boundaries for executing untrusted LLM-generated pytest and pip commands.',
          tag: 'POE Check',
          takeaway:
            'runc containers share the host Linux kernel; multi-tenant execution of untrusted LLM code requires hardware KVM MicroVMs (Firecracker) or gVisor plus default-deny egress allowlists.',
          visual: (
            <CheckQuestion
              scenario="Architecture Review: Your cloud coding agent runs LLM-generated `pip install` and `pytest` commands for enterprise tenants inside standard Kubernetes `runc` containers on shared worker nodes, relying on default `seccomp` and disabling `--network=host`."
              prompt="What critical security gap remains in this design, and what is the production-standard replacement?"
              options={[
                {
                  id: 'a',
                  label: 'No gap exists because Linux namespaces and cgroups enforce hardware isolation',
                  detail: 'Disabling --network=host completely prevents secret exfiltration and kernel escapes.',
                },
                {
                  id: 'b',
                  label: 'Switch from pytest to WebAssembly exclusively so C-extension wheels run natively',
                  detail: 'WASI supports all Linux C-extensions, POSIX subprocesses, and Docker builds.',
                },
                {
                  id: 'c',
                  label: 'Add a system prompt instructing the LLM never to run malicious bash commands',
                  detail: 'System prompts deterministically enforce OS kernel isolation inside containers.',
                },
                {
                  id: 'd',
                  label: 'Shared host kernel + outbound egress; isolate with Firecracker KVM + L7 allowlists',
                  detail:
                    'Malicious code exploits kernel CVEs (e.g., CVE-2024-21626) or leaks secrets; use MicroVMs + egress proxy.',
                },
              ]}
              correctId="d"
              explanation="Standard `runc` containers share a single host Linux kernel across tenants—a single breakout bug such as CVE-2024-21626 compromises the node—and default container networking still permits outbound HTTPS exfiltration and often exposes cloud IMDS (`169.254.169.254`). Production coding-agent fleets run each session inside an ephemeral Firecracker MicroVM (hardware KVM boundary, warm-pooled <150 ms) or gVisor, strip ambient secrets, and route outbound traffic through a strict L7 egress allowlist proxy."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option D is correct:</strong> Standard <code>runc</code> containers share one host Linux kernel
                across tenants (making kernel/runtime bugs like <code>CVE-2024-21626</code> node-wide compromises), and
                default bridge networking still allows outbound HTTPS exfiltration and often exposes cloud metadata
                endpoints (<code>169.254.169.254</code>). Ephemeral Firecracker KVM MicroVMs (or gVisor) paired with
                secret stripping and a strict L7 egress allowlist proxy close both gaps.
              </p>
              <ul>
                <li>
                  <strong>Why A fails:</strong> Linux namespaces and cgroups provide OS-level resource/view isolation,
                  <em>not</em> hardware virtualization—disabling <code>--network=host</code> does not stop outbound
                  exfiltration or shared-kernel escapes.
                </li>
                <li>
                  <strong>Why B fails:</strong> WebAssembly/WASI excels for fast (~5 ms) pure-compute plugins and
                  JS/TS/Rust sandboxes, but real enterprise Python repos compile native C/C++/Rust wheels (
                  <code>numpy</code>, <code>psycopg2</code>, <code>cryptography</code>) and spawn POSIX subprocesses
                  that require a full guest Linux kernel.
                </li>
                <li>
                  <strong>Why C fails:</strong> System prompts are probabilistic natural-language preferences, never
                  deterministic OS security boundaries.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
