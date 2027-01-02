import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function MultiTurnPrefixWasteSvg() {
  const turns = [
    { label: 'Turn 1', cached: 0, sys: 230, newTok: 20, total: '30.5K' },
    { label: 'Turn 5', cached: 250, sys: 230, newTok: 22, total: '32.5K' },
    { label: 'Turn 10', cached: 278, sys: 230, newTok: 22, total: '35.0K' },
    { label: 'Turn 20', cached: 334, sys: 230, newTok: 22, total: '40.0K' },
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison showing a 20-turn coding agent recomputing 30,000 shared prefix tokens every turn and wasting 94.3 percent of prefill compute (705,000 paid vs 40,000 unique) versus reusing cached KV blocks"
    >
      {/* Left: Naive Re-Prefill */}
      <rect x="12" y="10" width="446" height="200" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="235" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--danger)">
        Without Prefix Caching: 20-Turn Coding Agent Session
      </text>
      <text x="235" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every turn re-sends [System + Tools + Repo (30K) + Past Turns] + 500 new tok
      </text>

      {turns.map((t, idx) => {
        const y = 58 + idx * 29;
        const redundantW = idx === 0 ? 0 : t.cached;
        return (
          <g key={t.label}>
            <text x="24" y={y + 15} fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.label}
            </text>
            {idx === 0 ? (
              <>
                <rect x="76" y={y} width={t.sys} height="21" rx="4" fill="var(--accent)" />
                <text x={76 + t.sys / 2} y={y + 14} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#ffffff">
                  30K System + Tools + Repo (1st time)
                </text>
                <rect x={76 + t.sys + 2} y={y} width={t.newTok} height="21" rx="3" fill="var(--ok)" />
              </>
            ) : (
              <>
                <rect x="76" y={y} width={redundantW} height="21" rx="4" fill="var(--danger)" opacity="0.88" />
                <text x={76 + redundantW / 2} y={y + 14} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#ffffff">
                  RE-COMPUTED IDENTICAL KV ({t.total} − 0.5K!)
                </text>
                <rect x={76 + redundantW + 2} y={y} width={t.newTok} height="21" rx="3" fill="var(--ok)" />
              </>
            )}
          </g>
        );
      })}

      <rect x="24" y="176" width="422" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="235" y="193" textAnchor="middle" fontSize="8.3" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">
        Total Prefill Paid: 705,000 tokens · Unique Tokens: 40,000 → 94.3% WASTED!
      </text>

      {/* Right: Causal Invariance Insight */}
      <rect x="472" y="10" width="336" height="200" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="640" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--ok)">
        The Causal Invariance Guarantee (Ch 4)
      </text>

      <rect x="486" y="44" width="308" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="640" y="61" textAnchor="middle" fontSize="8.5" fontWeight="750" fill="var(--text)">
        Why Re-Computing Is Pure Waste:
      </text>
      <text x="640" y="77" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Causal attention forbids tokens 1..30,000 from seeing
      </text>
      <text x="640" y="91" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--ok)">
        future tokens → their K, V tensors are BIT-IDENTICAL!
      </text>

      <rect x="486" y="112" width="308" height="88" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="640" y="129" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--accent)">
        With Persistent Prefix Caching (RadixAttention):
      </text>
      <text x="498" y="147" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Turn 1: Prefill 30.5K tok (~3.2 s TTFT)
      </text>
      <text x="498" y="163" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Turns 2..20: Reuse KV → prefill ONLY 500 tok!
      </text>
      <text x="498" y="179" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        • TTFT drops 3,200 ms → ~60 ms (&gt;50× faster!)
      </text>
      <text x="498" y="193" fontSize="7.6" fill="var(--text-muted)">
        Works across turns, few-shot prompts, AND different users!
      </text>
    </svg>
  );
}

function RadixAttentionTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="SGLang RadixAttention diagram showing a compressed prefix trie mapping shared token spans directly to PagedAttention KV blocks in HBM with reference-counted LRU leaf eviction"
    >
      {/* Left: Radix Tree in CPU Host Metadata */}
      <rect x="12" y="10" width="526" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="275" y="29" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--text)">
        SGLang RadixAttention: LRU Radix Tree Over Paged KV Blocks (NeurIPS 2024)
      </text>

      {/* Root */}
      <rect x="230" y="38" width="90" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="275" y="53" textAnchor="middle" fontSize="8.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--text)">
        ROOT (∅)
      </text>

      {/* Root -> System Prompt Edge */}
      <line x1="275" y1="60" x2="275" y2="76" stroke="var(--accent)" strokeWidth="2.0" />
      <rect x="114" y="76" width="322" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="275" y="90" textAnchor="middle" fontSize="8.3" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
        [System Prompt + Tool Schemas · 4,096 tok]
      </text>
      <text x="275" y="103" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        KV Blocks #10..#265 · ref_count = 2 (PINNED across all users!)
      </text>

      {/* Branches from System Prompt */}
      <line x1="210" y1="108" x2="150" y2="128" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="340" y1="108" x2="430" y2="128" stroke="var(--warn)" strokeWidth="1.8" />

      {/* Left Child: Shared Repo A */}
      <rect x="30" y="128" width="244" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="152" y="142" textAnchor="middle" fontSize="8.1" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        [Repo A Context · 8,192 tok]
      </text>
      <text x="152" y="155" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        KV Blocks #266..#777 · SHARED (same tenant / keyed salt)
      </text>

      {/* Grandchildren under Repo A */}
      <line x1="100" y1="160" x2="84" y2="178" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="204" y1="160" x2="224" y2="178" stroke="var(--purple)" strokeWidth="1.6" />

      <rect x="22" y="178" width="124" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="84" y="193" textAnchor="middle" fontSize="7.6" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        User 1 · Turn 3
      </text>
      <text x="84" y="205" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        active (ref=1) · +120 tok
      </text>

      <rect x="154" y="178" width="136" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="222" y="193" textAnchor="middle" fontSize="7.6" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--purple)">
        User 2 (Same Tenant)
      </text>
      <text x="222" y="205" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        active (ref=1) · 98% HIT!
      </text>

      {/* Right Child: Old LRU Leaf */}
      <rect x="336" y="128" width="188" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="430" y="144" textAnchor="middle" fontSize="8.0" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">
        [Old Session #94 · 2,048 tok]
      </text>
      <text x="430" y="157" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ref_count = 0 · last_used = 4m ago
      </text>
      <text x="430" y="168" textAnchor="middle" fontSize="7.1" fontWeight="750" fill="var(--danger)">
        EVICTED FIRST when HBM fills!
      </text>

      {/* Right: Physical HBM Pool Explanation */}
      <rect x="550" y="10" width="258" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="679" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--accent)">
        Key Engineering Properties
      </text>

      {[
        {
          y: 44,
          col: 'var(--ok)',
          bg: 'var(--ok-soft)',
          title: 'Zero-Copy Block Sharing',
          desc: 'Edges store pointers to PagedAttention KV block IDs in HBM—no tensor copying!',
        },
        {
          y: 98,
          col: 'var(--accent)',
          bg: 'var(--accent-soft)',
          title: 'Dynamic Edge Splitting',
          desc: 'When a new prompt diverges mid-edge, split the edge in O(1) metadata ops.',
        },
        {
          y: 152,
          col: 'var(--warn)',
          bg: 'var(--warn-soft)',
          title: 'Safe LRU Leaf Eviction',
          desc: 'Active nodes are pinned (ref>0); HBM pressure evicts oldest unpinned LEAVES first, keeping hot roots alive!',
        },
      ].map((card) => (
        <g key={card.title}>
          <rect x="562" y={card.y} width="234" height="46" rx="6" fill={card.bg} stroke={card.col} strokeWidth="1.1" />
          <text x="572" y={card.y + 15} fontSize="8.0" fontWeight="750" fill={card.col}>
            {card.title}
          </text>
          <text x="572" y={card.y + 28} fontSize="7.3" fill="var(--text-secondary)">
            {card.desc.slice(0, 44)}
          </text>
          <text x="572" y={card.y + 39} fontSize="7.3" fill="var(--text-secondary)">
            {card.desc.slice(44)}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ClusterRoutingAndOffloadSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of naive round-robin load balancing shattering prefix cache hit rate versus prefix-aware sticky routing paired with tiered CPU DRAM and NVMe KV cache offloading"
    >
      {/* Top Left: Round-Robin Failure */}
      <rect x="12" y="10" width="388" height="106" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="206" y="29" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--danger)">
        Anti-Pattern: L7 Round-Robin Across 16 GPU Replicas
      </text>
      <text x="206" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Turn 1 → GPU #1 · Turn 2 → GPU #2 · Turn 3 → GPU #3 …
      </text>
      <rect x="26" y="54" width="360" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.1" />
      <text x="206" y="71" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--danger)">
        Prefix Cache Hit Rate Collapses: 1 / 16 = 6.25%!
      </text>
      <text x="206" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Every replica redundantly caches &amp; recomputes the SAME 30K prefix!
      </text>

      {/* Top Right: Prefix-Aware Sticky Router */}
      <rect x="420" y="10" width="388" height="106" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="614" y="29" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--ok)">
        Fix: Prefix-Aware / Approximate-Radix Router (SGLang Router)
      </text>
      <text x="614" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Match longest cached prefix → route sticky to warm GPU #4!
      </text>
      <rect x="434" y="54" width="360" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.1" />
      <text x="614" y="71" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--ok)">
        Restores 85–95% Hit Rate + Load-Skew Overflow Guard
      </text>
      <text x="614" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        If GPU #4 queue &gt; threshold, spill over to least-loaded replica!
      </text>

      {/* Bottom: Tiered KV Cache Hierarchy (Mooncake / LMCache) */}
      <rect x="12" y="126" width="796" height="90" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="410" y="145" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--accent)">
        Tiered KV-Cache Offloading (Mooncake FAST 2025 / LMCache): Moving KV Beats Recomputing Prefill!
      </text>

      {[
        { x: 26, w: 180, title: 'L1: GPU HBM3', spec: '80 GB · 3.35 TB/s', lat: '0.7 ms / 2.5 GB KV', col: 'var(--ok)', bg: 'var(--ok-soft)' },
        { x: 222, w: 184, title: 'L2: Host CPU DRAM', spec: '50 GB/s PCIe5 (900 Grace)', lat: '~50 ms PCIe5 (44× < prefill!)', col: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 422, w: 184, title: 'L3: RDMA KV Pool / NVMe', spec: '10–100 TB · 400 Gbps', lat: '~50–150 ms cross-node', col: 'var(--purple)', bg: 'var(--purple-soft)' },
        { x: 622, w: 172, title: 'Fallback: Re-Prefill', spec: '16K tok · 70B (2× H100)', lat: '~2,200 ms FLOPs!', col: 'var(--danger)', bg: 'var(--danger-soft)' },
      ].map((tier, idx) => (
        <g key={tier.title}>
          <rect x={tier.x} y="156" width={tier.w} height="50" rx="6" fill={tier.bg} stroke={tier.col} strokeWidth="1.3" />
          <text x={tier.x + tier.w / 2} y="172" textAnchor="middle" fontSize="8.2" fontWeight="750" fill={tier.col}>
            {tier.title}
          </text>
          <text x={tier.x + tier.w / 2} y="185" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {tier.spec}
          </text>
          <text x={tier.x + tier.w / 2} y="198" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill={tier.col}>
            {tier.lat}
          </text>
          {idx < 3 && (
            <text x={tier.x + tier.w + 8} y="185" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text-muted)">
              →
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function ConstrainedFsmPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Structured decoding pipeline converting a JSON schema into a compiled Finite State Machine that masks illegal vocabulary logits to negative infinity before softmax"
    >
      {/* Top: Schema -> Compiled FSM */}
      <rect x="12" y="10" width="796" height="92" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="410" y="29" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--text)">
        1. Compile JSON Schema / CFG → Finite State Machine (FSM) Transitions
      </text>
      <text x="410" y="43" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Target Schema: &#123;&quot;action&quot;: &quot;search&quot; | &quot;run&quot;, &quot;limit&quot;: integer&#125;
      </text>

      {[
        { x: 26, w: 120, id: 'S₀', edge: '{"action":"', col: 'var(--accent)' },
        { x: 180, w: 130, id: 'S₁ (Active!)', edge: 'search | run', col: 'var(--ok)' },
        { x: 344, w: 132, id: 'S₂', edge: '","limit":', col: 'var(--accent)' },
        { x: 510, w: 118, id: 'S₃', edge: '[0-9]+', col: 'var(--purple)' },
        { x: 662, w: 130, id: 'S₄ (Done)', edge: '}', col: 'var(--teal)' },
      ].map((st, idx) => (
        <g key={st.id}>
          <rect
            x={st.x}
            y="54"
            width={st.w}
            height="38"
            rx="6"
            fill={idx === 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={st.col}
            strokeWidth={idx === 1 ? '2.0' : '1.3'}
          />
          <text x={st.x + st.w / 2} y="69" textAnchor="middle" fontSize="8.2" fontWeight="750" fontFamily="var(--font-mono)" fill={st.col}>
            {st.id}
          </text>
          <text x={st.x + st.w / 2} y="84" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {st.edge}
          </text>
          {idx < 4 && (
            <text x={st.x + st.w + 17} y="77" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--text-muted)">
              →
            </text>
          )}
        </g>
      ))}

      {/* Bottom: Logit Masking before Softmax */}
      <rect x="12" y="112" width="466" height="100" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="245" y="131" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        2. Apply Vocabulary Bitmask to Raw Logits at State S₁ (Before Softmax!)
      </text>

      {[
        { tok: '"search"', raw: '+8.2', mask: 'ALLOW', final: '+8.2 → 71%', ok: true, y: 142 },
        { tok: '"run"', raw: '+7.3', mask: 'ALLOW', final: '+7.3 → 29%', ok: true, y: 162 },
        { tok: '"query"', raw: '+9.5!', mask: 'MASK (−∞)', final: '−∞ → 0.0%', ok: false, y: 182 },
      ].map((row) => (
        <g key={row.tok}>
          <text x="26" y={row.y + 12} fontSize="8.1" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.tok}
          </text>
          <text x="116" y={row.y + 12} fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            logit {row.raw}
          </text>
          <rect
            x="196"
            y={row.y}
            width="92"
            height="16"
            rx="3"
            fill={row.ok ? 'var(--ok-soft)' : 'var(--danger-soft)'}
            stroke={row.ok ? 'var(--ok-border)' : 'var(--danger-border)'}
            strokeWidth="1"
          />
          <text x="242" y={row.y + 11} textAnchor="middle" fontSize="7.4" fontWeight="750" fontFamily="var(--font-mono)" fill={row.ok ? 'var(--ok)' : 'var(--danger)'}>
            {row.mask}
          </text>
          <text x="304" y={row.y + 12} fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill={row.ok ? 'var(--ok)' : 'var(--danger)'}>
            ⇒ {row.final}
          </text>
        </g>
      ))}

      {/* Bottom Right: Tokenization Boundary Hazard */}
      <rect x="492" y="112" width="316" height="100" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="650" y="131" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--warn)">
        Subtle Trap: BPE Multi-Char Boundaries!
      </text>
      <text x="506" y="150" fontSize="8.0" fill="var(--text-secondary)">
        LLMs don&apos;t emit 1 ASCII character at a time—a single
      </text>
      <text x="506" y="165" fontSize="8.0" fill="var(--text-secondary)">
        BPE token like <tspan fontFamily="var(--font-mono)" fontWeight="750" fill="var(--warn)">&apos;&quot;, &quot;limit&quot;: &apos;</tspan> spans multiple FSM states!
      </text>
      <text x="506" y="184" fontSize="7.9" fontWeight="700" fill="var(--text)">
        Fix: Pre-walk every token&apos;s characters across the FSM
      </text>
      <text x="506" y="198" fontSize="7.9" fill="var(--text-secondary)">
        to build a direct <tspan fontFamily="var(--font-mono)">state → allowed_token_bitmask[128K]</tspan>!
      </text>
    </svg>
  );
}

function SloGoodputCurveSvg() {
  return (
    <svg
      viewBox="0 0 820 224"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Latency versus QPS curve showing the Goodput cliff where queuing delay causes P99 TPOT to cross the SLO budget well before 100 percent raw GPU saturation"
    >
      {/* Left Plot: Latency vs QPS */}
      <rect x="12" y="10" width="496" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="260" y="29" textAnchor="middle" fontSize="10.0" fontWeight="750" fill="var(--text)">
        SLO Latency–Throughput Curve: Goodput vs. Raw Saturation
      </text>

      {/* Goodput shaded region */}
      <rect x="64" y="42" width="268" height="134" fill="var(--ok-soft)" opacity="0.45" />
      <rect x="332" y="42" width="154" height="134" fill="var(--danger-soft)" opacity="0.5" />
      <text x="198" y="56" textAnchor="middle" fontSize="8.1" fontWeight="750" fill="var(--ok)">
        SLO-Compliant Goodput Zone
      </text>
      <text x="409" y="56" textAnchor="middle" fontSize="8.1" fontWeight="750" fill="var(--danger)">
        SLO Breach (Queue Explosion)
      </text>

      {/* Axes */}
      <line x1="64" y1="176" x2="486" y2="176" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="64" y1="42" x2="64" y2="176" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="275" y="198" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-secondary)">
        Offered Traffic (QPS / GPU Replica) →
      </text>
      <text x="24" y="114" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--text-secondary)" transform="rotate(-90 24 114)">
        P99 TPOT (ms)
      </text>

      {/* SLO Threshold Horizontal Line */}
      <line x1="64" y1="104" x2="486" y2="104" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="5 4" />
      <text x="72" y="99" fontSize="7.9" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--warn)">
        Interactive SLO Budget (TPOT ≤ 50 ms / 20 tok/s)
      </text>

      {/* Curve 1: Baseline (unoptimized) */}
      <path d="M 76 146 Q 170 142 220 104 T 268 48" fill="none" stroke="var(--danger)" strokeWidth="2.4" />
      <circle cx="220" cy="104" r="4" fill="var(--danger)" />
      <text x="150" y="135" fontSize="7.7" fontWeight="700" fill="var(--danger)">
        Naive BF16 (Goodput = 1.0×)
      </text>

      {/* Curve 2: Stacked Ch 6+10+11 */}
      <path d="M 76 164 Q 250 160 332 104 T 426 46" fill="none" stroke="var(--ok)" strokeWidth="2.8" />
      <circle cx="332" cy="104" r="4.5" fill="var(--ok)" />
      <line x1="332" y1="104" x2="332" y2="176" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="3 3" />
      <text x="332" y="188" textAnchor="middle" fontSize="7.8" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        Max Goodput Knee
      </text>
      <text x="234" y="162" fontSize="7.8" fontWeight="750" fill="var(--ok)">
        FP8 + Disagg + Radix + Spec (3.5×+ Goodput!)
      </text>

      {/* Right Box: SLO Profiles */}
      <rect x="522" y="10" width="286" height="204" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="665" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--text)">
        Production SLO Tiers (Goodput Targets)
      </text>
      {[
        {
          y: 44,
          col: 'var(--purple)',
          bg: 'var(--purple-soft)',
          tier: 'Voice / Real-Time Copilot',
          slo: 'TTFT ≤ 300 ms · TPOT ≤ 20 ms (50+ tok/s)',
          tech: 'Requires low B + EAGLE/Prompt-Lookup!',
        },
        {
          y: 100,
          col: 'var(--accent)',
          bg: 'var(--accent-soft)',
          tier: 'Interactive Chat & Agents',
          slo: 'TTFT ≤ 800 ms · TPOT ≤ 50 ms (20 tok/s)',
          tech: 'RadixAttention + Disagg Prefill/Decode + FP8',
        },
        {
          y: 156,
          col: 'var(--ok)',
          bg: 'var(--ok-soft)',
          tier: 'Offline Batch / Async Evals',
          slo: 'No strict TPOT · Maximize tok/s/$',
          tech: 'Max batch B=256+ · Speculation OFF!',
        },
      ].map((p) => (
        <g key={p.tier}>
          <rect x="534" y={p.y} width="262" height="48" rx="6" fill={p.bg} stroke={p.col} strokeWidth="1.2" />
          <text x="544" y={p.y + 15} fontSize="8.1" fontWeight="750" fill={p.col}>
            {p.tier}
          </text>
          <text x="544" y={p.y + 29} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {p.slo}
          </text>
          <text x="544" y={p.y + 42} fontSize="7.3" fill="var(--text-secondary)">
            {p.tech}
          </text>
        </g>
      ))}
    </svg>
  );
}

function StackedEconomicsSvg() {
  const rows = [
    {
      stage: '0. Baseline (BF16, Static Batch)',
      cost: '$4.76',
      w: 360,
      col: 'var(--danger)',
      note: '350 tok/s on 2× H100 ($6/hr)',
    },
    {
      stage: '1. + Ch 10 PagedAttn + Cont. Batch + Disagg',
      cost: '$1.59',
      w: 124,
      col: 'var(--warn)',
      note: '3.0× Goodput (1,050 tok/s)',
    },
    {
      stage: '2. + Ch 6 FP8 Weights & KV-Cache',
      cost: '$0.76',
      w: 62,
      col: 'var(--accent)',
      note: '2.1× HBM BW & capacity (2,200 tok/s)',
    },
    {
      stage: '3. + Ch 11 Radix Prefix Caching (85% hit)',
      cost: '$0.48',
      w: 42,
      col: 'var(--teal)',
      note: 'Cuts Prefill GPU pool share ~5×',
    },
    {
      stage: '4. + Ch 11 EAGLE / Prompt-Lookup (SLO tier)',
      cost: '$0.31',
      w: 28,
      col: 'var(--ok)',
      note: 'Meets 25 ms TPOT with fewer GPUs!',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked H100 cost per million output tokens waterfall showing 15x cost reduction from stacking PagedAttention, FP8 quantization, Radix prefix caching, and speculative decoding"
    >
      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="410" y="29" textAnchor="middle" fontSize="10.0" fontWeight="750" fill="var(--text)">
        Worked 70B Serving Economics ($3.00 / H100-hr Cloud Cost · Interactive SLO $/1M Output Tokens)
      </text>

      {rows.map((r, idx) => {
        const y = 44 + idx * 29;
        return (
          <g key={r.stage}>
            <text x="26" y={y + 15} fontSize="8.2" fontWeight="650" fill="var(--text)">
              {r.stage}
            </text>
            <rect x="276" y={y + 2} width="368" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
            <rect x="276" y={y + 2} width={r.w} height="18" rx="4" fill={r.col} />
            <text x={282 + r.w} y={y + 14} fontSize="8.0" fontWeight="750" fontFamily="var(--font-mono)" fill={r.col}>
              {r.cost} / 1M
            </text>
            <text x="654" y={y + 14} fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {r.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const prefixCachingAndServingEconomicsTopic: Topic = {
  id: 'prefix-caching-serving-economics',
  number: '11.2',
  title: 'Radix Prefix Caching, Structured Outputs & Serving Economics',
  summary:
    'Eliminating 95% redundant agentic Prefill compute via SGLang RadixAttention, prefix-aware cluster routing, and tiered KV offloading; guaranteeing zero-overhead JSON/CFG compliance via Outlines and XGrammar; and engineering Goodput SLOs and $/1M-token serving economics.',
  status: 'ready',
  sections: [
    {
      id: 'radix-prefix-caching',
      number: '11.2.1',
      title: 'RadixAttention Prefix Caching, Sticky Routing & Tiered KV Offloading',
      depth: 'internals',
      summary:
        'Why multi-turn agents waste 95% of Prefill compute, how SGLang RadixAttention indexes PagedAttention KV blocks in an LRU Radix Tree, tracing edge splits and LRU leaf eviction step-by-step, and scaling prefix caching across 16+ replicas with sticky routing and CPU DRAM/RDMA KV offloading.',
      prerequisites: [
        'Causal attention mask & immutable past KV vectors (Ch 4)',
        'PagedAttention physical KV blocks & block tables (Ch 10)',
        'TTFT vs. TPOT & Prefill-Decode disaggregation (Ch 10)',
      ],
      terms: [
        'Prefix Caching',
        'RadixAttention',
        'Radix Tree (Compressed Trie)',
        'LRU Leaf Eviction',
        'Prefix-Aware Sticky Routing',
        'Tiered KV Offloading',
      ],
      slides: [
        {
          id: 'ml-08-prefix-waste',
          title: 'The Multi-Turn & Agentic Prefix Waste Problem',
          subtitle: 'Re-sending a 30,000-token system prompt + codebase across 20 turns wastes ~95% of Prefill FLOPs',
          tag: 'Motivation',
          takeaway:
            'Because causal attention makes past KV vectors immutable, recomputing a 30K-token system prompt and codebase across 20 agent turns wastes ~95% of Prefill compute.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <MultiTurnPrefixWasteSvg />
              <div className="lab-banner lab-banner--warn" style={{ padding: '0.52rem 0.85rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--warn)' }}>Not Just Multi-Turn Chats:</strong> Identical prefixes repeat everywhere in production AI—shared <strong>system prompts &amp; MCP tool schemas</strong> (Model Context Protocol, Ch 14) across sessions, <strong>few-shot examples</strong>, <strong>Tree-of-Thought branches</strong> (multi-path reasoning, Ch 13), and <strong>self-consistency sampling</strong>!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Consider a real-world coding agent executing a 20-turn debugging loop against a repository: <code>10,000</code> tokens of system instructions + tool JSON schemas + <code>20,000</code> tokens of repository files, adding ~<code>500</code> tokens of tool output/reply per turn.
              </p>
              <p>
                Because the LLM serving API is stateless at the HTTP layer, the client sends the full conversation history on every turn. Without persistent KV caching, Turn <code>k</code> recomputes Prefill for <code>30,000 + 500·k</code> tokens. Summing <code>k = 1..20</code> yields <strong>705,000 Prefill tokens</strong> (<code>20 × 30,000 + 500 × 210</code>)—even though only <strong>40,000 unique tokens</strong> ever existed (<code>94.3%</code> wasted compute)!
              </p>
              <Callout kind="invariant" title="Exact Prefix Immutability Invariant">
                Under causal masking (Chapter 4), the Key and Value tensors at position <code>i</code> depend ONLY on tokens <code>1..i</code> and NEVER on tokens <code>i+1..S</code>. Therefore, if two requests share an identical token prefix <code>x₁..x_m</code> (even from <em>different users</em>!), their first <code>m</code> KV-cache blocks are mathematically identical and 100% reusable!
              </Callout>
            </>
          ),
          terms: ['Prefix Waste', 'Causal Prefix Invariance'],
        },
        {
          id: 'ml-08-radix-attention',
          title: 'SGLang RadixAttention: Indexing Paged KV Blocks in an LRU Radix Tree',
          subtitle: 'Zheng et al. (NeurIPS 2024) — Turning ephemeral KV memory into a cross-request prefix cache',
          tag: 'Internals',
          takeaway:
            'RadixAttention indexes PagedAttention physical KV blocks inside a CPU Radix Tree—reusing shared prefixes across turns and users in O(1) GPU compute while safely evicting unpinned LRU leaves.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <RadixAttentionTreeSvg />
              <div className="lab-banner lab-banner--ok" style={{ padding: '0.5rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--ok)' }}>Why a Radix Tree?</strong> Unlike flat hash tables, a <strong>Radix Tree</strong> supports arbitrary-length <strong>longest-prefix matching</strong>, O(1) edge splits, and automatic ancestor pinning.{' '}
                  <strong style={{ color: 'var(--danger)' }}>Security Rule:</strong> Never share cached blocks across untrusted tenants without a keyed tenant cache-salt!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In early <strong>vLLM v0</strong> (before Automatic Prefix Caching was enabled by default in vLLM v1), the moment a request finished generating <code>EOS</code>, its PagedAttention KV blocks were immediately returned to the free list—destroying gigabytes of freshly computed prefix KV state!
              </p>
              <p>
                <strong>SGLang RadixAttention (Zheng et al., NeurIPS 2024)</strong> and <strong>vLLM v1 Automatic Prefix Caching</strong> (enabled via <code>--enable-prefix-caching</code> and tracked via Prometheus metric <code>vllm:gpu_prefix_cache_hit_rate</code>) flip the lifecycle:
              </p>
              <ol>
                <li>
                  <strong>Keep Finished KV Blocks Resident:</strong> Do NOT free a request&apos;s KV blocks when it finishes! Instead, decrement its <code>ref_count</code> along the Radix Tree path from root to leaf and leave the blocks cached in HBM.
                </li>
                <li>
                  <strong>Longest-Prefix Lookup on Arrival:</strong> When a new request arrives, walk the CPU Radix Tree matching its token IDs (microseconds on CPU!). Every matched edge hands back its existing PagedAttention physical HBM block IDs immediately—<strong>0 GPU Prefill FLOPs</strong> for the matched prefix!
                </li>
                <li>
                  <strong>Reference-Counted LRU Leaf Eviction:</strong> Active running requests hold <code>ref_count ≥ 1</code> on every node from root to their tip (so active KV blocks can NEVER be evicted). When HBM needs free blocks, a priority queue evicts the <strong>least-recently-used leaf node with <code>ref_count == 0</code></strong>. Compared to <strong>Belady&apos;s MIN (1966)</strong> clairvoyant optimal offline replacement, online LRU leaf eviction naturally preserves shared root system prompts while reclaiming stale conversation tails.
                </li>
              </ol>
              <Callout kind="pitfall" title="Security: Multi-Tenant Timing Side Channels & Cache Salts">
                Never share a global prefix cache blindly across mutually untrusted tenants! An attacker can probe guesses of another tenant&apos;s secret system prompt or PII token-by-token and measure TTFT (~50 ms cache hit vs. ~500 ms cache miss) to exfiltrate prefixes via a <strong>timing side channel</strong>. Production multi-tenant APIs isolate blocks with per-tenant <strong>keyed hashes / cache salts</strong> (prepending an unguessable tenant token or cryptographic key to the block hash).
              </Callout>
              <Callout kind="pitfall" title="Cache-Busting Timestamps in System Prompts!">
                A classic production bug: putting <code>Current time: 2026-12-20T14:02:19Z</code> on line 1 of your system prompt! Because RadixAttention matches strictly from token 0 forward, changing 1 token at position 5 invalidates the ENTIRE 30,000-token prefix cache downstream! Always keep static instructions &amp; tool schemas at the very front, and place volatile timestamps/user IDs at the end of the prompt.
              </Callout>
            </>
          ),
          terms: ['RadixAttention', 'Radix Tree (Compressed Trie)', 'Reference-Counted Pinning', 'LRU Leaf Eviction', 'Prefix Timing Side Channel'],
          references: [
            {
              label: 'SGLang: Efficient Execution of Structured Language Model Programs',
              authors: 'L. Zheng, L. Yin, Z. Xie, C. Sun, J. Huang, C. H. Yu, S. Cao, C. Kozyrakis, I. Stoica, J. E. Gonzalez, C. Barrett, Y. Sheng',
              venue: 'NeurIPS',
              year: 2024,
            },
            {
              label: 'A Study of Replacement Algorithms for a Virtual-Storage Computer',
              authors: 'L. A. Belady',
              venue: 'IBM Systems Journal',
              year: 1966,
              note: 'Establishes the offline optimal MIN eviction bound used to benchmark online LRU policies.',
            },
          ],
        },
        {
          id: 'ml-08-radix-state-trace',
          title: 'Worked Walkthrough: Prefix Insertion, Edge Split & LRU Eviction',
          subtitle: 'Step-by-step state trace on a tiny 5-block HBM pool',
          tag: 'State Trace',
          takeaway:
            'Edge splitting reuses shared prefixes across diverging requests without copying HBM tensors, while LRU leaf eviction reclaims stale tails first so shared roots stay hot.',
          visual: (
            <StateTrace
              title="RadixAttention Metadata & 5-Block HBM Pool Trace (16 tokens/block)"
              columns={['Engine State', 'Current Value', 'Change']}
              steps={[
                {
                  label: 'Req 1 Arrives (Cold)',
                  summary:
                    'Req 1 sends [Sys(16), RepoA(16), Q1(16)] (48 tokens). Tree is empty → 0% hit, allocates 3 physical HBM blocks (#0, #1, #2) and prefills all 48 tokens.',
                  state: {
                    'Radix Tree Edges': 'ROOT → [Sys+RepoA+Q1 : blks #0,#1,#2 (ref=1)]',
                    'HBM Free Blocks': '2 / 5 free (blks #3, #4)',
                    'Prefill Computed': '48 tokens (0% cache hit)',
                    'Eviction Candidates': 'none (all nodes ref > 0)',
                  },
                },
                {
                  label: 'Req 1 Finishes',
                  summary:
                    'Req 1 emits EOS. Instead of freeing blocks #0..#2, RadixAttention simply decrements ref_count 1 → 0 and records last_used = t₁.',
                  status: 'ok',
                  state: {
                    'Radix Tree Edges': 'ROOT → [Sys+RepoA+Q1 : blks #0,#1,#2 (ref=0, t₁)]',
                    'HBM Free Blocks': '2 / 5 free (blks #0..#2 stay WARM!)',
                    'Prefill Computed': '0 tokens (idle)',
                    'Eviction Candidates': 'Leaf [Sys+RepoA+Q1] (t₁)',
                  },
                },
                {
                  label: 'Req 2 Splits Edge (Hit!)',
                  summary:
                    'Req 2 (different user!) sends [Sys(16), RepoA(16), Q2(16)]. Matches 32 tokens → splits edge after RepoA, reuses blocks #0 & #1 (ZERO copy!), allocates ONLY blk #3 for Q2!',
                  status: 'ok',
                  state: {
                    'Radix Tree Edges': 'ROOT → [Sys+RepoA : #0,#1 (ref=1)] ──▶ [Q1 : #2 (ref=0, t₁)] & [Q2 : #3 (ref=1)]',
                    'HBM Free Blocks': '1 / 5 free (blk #4)',
                    'Prefill Computed': '16 tokens ONLY (66.7% cache hit!)',
                    'Eviction Candidates': 'Leaf [Q1 : #2] (ref=0, t₁)',
                  },
                },
                {
                  label: 'Req 3 Triggers LRU Evict',
                  summary:
                    'Req 3 sends [Sys(16), RepoB(16), Q3(16)] needing 2 blocks while only 1 (#4) is free! Splits [Sys+RepoA], evicts unpinned LRU leaf [Q1 : #2], and reuses [Sys : #0]!',
                  status: 'fault',
                  state: {
                    'Radix Tree Edges': 'ROOT → [Sys : #0 (ref=2)] ──▶ [RepoA : #1 → Q2 : #3] & [RepoB+Q3 : #4,#2 (ref=1)]',
                    'HBM Free Blocks': '0 / 5 free (evicted blk #2 from Q1!)',
                    'Prefill Computed': '32 tokens (33.3% hit on Sys; blk #0 pinned!)',
                    'Eviction Candidates': 'none (Req 2 & Req 3 active)',
                  },
                },
                {
                  label: 'Cache-Aware Scheduling',
                  summary:
                    'Next waiting queue has [Req 4: Sys+RepoA+Q4] and [Req 5: FreshPrompt]. SGLang schedules Req 4 FIRST (longest-prefix-match scheduling) so RepoA (#1) is reused before eviction!',
                  status: 'ok',
                  state: {
                    'Radix Tree Edges': 'ROOT → [Sys : #0] ──▶ [RepoA : #1 → Q4] (reused before eviction!)',
                    'HBM Free Blocks': 'Reclaims stale leaves only after warm matches run',
                    'Prefill Computed': 'Minimizes thrashing vs. naive FIFO queue',
                    'Eviction Candidates': 'LRU leaves with ref=0',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice Step 5 (<strong>Cache-Aware Scheduling</strong>): under heavy request queues, strict FIFO (First-In-First-Out) scheduling can thrash the prefix cache—evicting <code>RepoA</code> to run <code>RepoC</code>, only to immediately re-prefill <code>RepoA</code> for the very next queued request! SGLang sorts waiting requests by longest matched prefix in the Radix Tree (with starvation guards so fresh prompts still make guaranteed progress).
              </p>
              <Callout kind="production" title="Block-Granularity Alignment (vLLM APC vs. SGLang)">
                In PagedAttention, physical KV blocks hold a fixed number of tokens (typically <code>16</code> or <code>64</code> tokens). A prefix match reuses full aligned blocks directly; any partial trailing tokens inside an incomplete block are simply prefilled alongside the new suffix tokens.
              </Callout>
            </>
          ),
          terms: ['Edge Splitting', 'Cache-Aware Scheduling', 'Longest-Prefix-Match Scheduling'],
        },
        {
          id: 'ml-08-cache-aware-routing-offload',
          title: 'Cluster-Scale Prefix Caching: Sticky Routing & Tiered KV Offloading',
          subtitle: 'Why Round-Robin destroys prefix hits across 16 replicas, and how Mooncake/LMCache tier KV to DRAM & RDMA',
          tag: 'Distributed Serving',
          takeaway:
            'Naive round-robin shatters prefix hit rates to 1/N across N replicas—production clusters combine prefix-aware sticky routing with tiered CPU DRAM/NVMe/RDMA KV offloading where transfer beats recompute by 50×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <ClusterRoutingAndOffloadSvg />
              <div className="lab-banner" style={{ padding: '0.5rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Worked Offload Math (Llama-3 70B GQA-8, 2× H100 TP=2, 16K Prefix):</strong> KV-cache size is <span className="mono">16,384 × 320 KB ≈ 5.0 GB</span> (or <strong>2.5 GB in FP8</strong>). Streaming 2.5 GB from NUMA-local CPU DRAM over PCIe Gen5 (<span className="mono">50 GB/s</span>) takes <strong>50 ms</strong>—vs. <strong>~2,200 ms</strong> to recompute 16K prefill FLOPs (a <strong>44× TTFT win</strong> even on an HBM miss!).
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Problem 1 — Cluster Cache Fragmentation:</strong> On a single GPU replica, RadixAttention effortlessly hits 85–95% prefix cache reuse. The moment you scale out to <code>N = 16</code> replicas behind a standard Kubernetes Service / L7 Round-Robin load balancer, consecutive turns of the same user session bounce across 16 disjoint HBM radix trees—crashing your hit rate to <code>1/16 = 6.25%</code>!
              </p>
              <p>
                <strong>Solution 1 — L7 Consistent-Hash / Approximate-Radix Routing + Disaggregated P/D Bridge:</strong> An L7 ingress router (e.g., Envoy consistent-hash ring over prefix token chunks, SGLang Router&apos;s approximate-radix tree, or vLLM Production Stack) steers matching prefixes to the <strong>warm Prefill worker</strong>—with a <strong>load-skew circuit breaker</strong> that spills over to the least-loaded replica if queue depth exceeds <code>2×</code> cluster mean. Paired with Chapter 10 <strong>Disaggregated Prefill/Decode</strong>, the warm Prefill worker skips cached prefix FLOPs, computes only the uncached suffix delta, and streams delta KV over RDMA to a Decode worker!
              </p>
              <p>
                <strong>Solution 2 — Tiered KV Offloading (Mooncake [FAST 2025] / LMCache / vLLM Offloading):</strong> GPU HBM is tiny (80 GB), while every 8-GPU host has <strong>1–2 TB of cheap CPU DRAM</strong> plus fast local NVMe and 400 Gbps RDMA NICs. When HBM evicts an inactive Radix leaf, asynchronously DMA-copy its KV blocks down to Host DRAM or a cluster-wide RDMA KV pool. Because Prefill FLOPs are expensive while GQA/MLA KV caches are compact, <strong>fetching cached KV over PCIe or RDMA is 10–50× faster than re-running Prefill!</strong>
              </p>
              <Callout kind="pitfall" title="NUMA-Pinning (numactl) Caveat for PCIe CPU DRAM Offload">
                Dual-socket 8-GPU servers split GPUs across two NUMA CPU sockets. If your Mooncake/LMCache host DRAM buffer is allocated on the <em>remote</em> NUMA socket relative to a GPU&apos;s PCIe root complex, DMA transfers cross the CPU UPI/Infinity Fabric interconnect—halving effective PCIe Gen5 bandwidth and spiking TTFT tail latency! Always pin each worker and its host KV pool with <code>numactl --cpunodebind=&lt;node&gt; --membind=&lt;node&gt;</code>.
              </Callout>
              <Callout kind="research" title="Mooncake (FAST 2025) & KVCache-Centric Serving">
                Moonshot AI&apos;s <strong>Mooncake</strong> architecture (serving Kimi at massive scale) treats underutilized CPU DRAM, SSD, and RDMA bandwidth across the entire GPU cluster as one unified disaggregated KV-cache pool—decoupling KV-cache persistence from any single GPU&apos;s 80 GB HBM limit!
              </Callout>
            </>
          ),
          terms: ['Prefix-Aware Sticky Routing', 'Load-Skew Circuit Breaker', 'Tiered KV Offloading', 'Mooncake', 'LMCache'],
          references: [
            {
              label: 'Mooncake: A KVCache-centric Disaggregated Architecture for LLM Serving',
              authors: 'R. Qin, Z. Li, W. He, M. Zhang, Y. Wu, W. Zheng, X. Xu et al.',
              venue: 'USENIX FAST',
              year: 2025,
            },
            {
              label: 'SGLang: Efficient Execution of Structured Language Model Programs',
              authors: 'L. Zheng et al.',
              venue: 'NeurIPS',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-08-prefix-check',
          title: 'Retrieval Check: Prefix Cache Collapse Under Scale-Out',
          subtitle: 'Predict → Observe → Explain on a 16-replica Kubernetes scale-out incident',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`You scale an agentic coding service (25K-token shared codebase prefix, 20-turn sessions) from 1 GPU replica to 16 GPU replicas behind a standard Kubernetes L7 Round-Robin Ingress.
Even though per-replica QPS drops 16×, median TTFT JUMPS from 110 ms → 1,450 ms!`}
              prompt="Why did scaling out 16× cause median TTFT to worsen by >13×, and what is the primary fix?"
              options={[
                {
                  id: 'a',
                  label: 'Round-Robin scattered requests across 16 disjoint HBM trees, dropping cache hits to ~6% → use prefix-aware sticky routing',
                  detail: 'Each turn lands on a cold replica that must recompute all 25K prefix tokens from scratch on every request.',
                },
                {
                  id: 'b',
                  label: 'Scaling out to 16 replicas increased Tensor Parallelism AllReduce latency across InfiniBand by 16× per Prefill pass',
                  detail: 'Horizontal replicas always synchronize KV weights via collective AllReduce operations on every prompt token.',
                },
                {
                  id: 'c',
                  label: 'RadixAttention LRU eviction runs O(N²) over replica count, stalling the CPU scheduler whenever new turns arrive',
                  detail: 'Radix trees must synchronously replicate every edge split and eviction across all 16 GPU serving workers.',
                },
                {
                  id: 'd',
                  label: 'Kubernetes L7 Ingress added 1,340 ms of TCP/TLS handshake and HTTP header parsing latency per agent request',
                  detail: 'Ingress proxy serialization dominates LLM Prefill compute whenever prompt length exceeds 16K tokens.',
                },
              ]}
              correctId="a"
              explanation="Horizontal replicas are independent serving engines (no TP AllReduce between them!). On 1 replica, all 20 turns hit the same HBM Radix Tree (~92% hit rate → 110 ms TTFT). Round-Robin across 16 replicas gave each turn only a 1/16 (~6%) chance of landing on the replica holding its 25K KV prefix, forcing full 25K Prefill recomputation (~1,450 ms TTFT)! Switching to prefix-aware / L7 consistent-hash sticky routing (plus optional RDMA/DRAM KV sharing like Mooncake/LMCache) restores >90% hit rates while balancing load."
            />
          ),
          notes: (
            <>
              <p>
                This exact regression catches almost every team that first enables RadixAttention or vLLM <code>--enable-prefix-caching</code> on Kubernetes. With <code>1</code> replica, all 20 turns share a single HBM Radix Tree (~92% hit rate → 110 ms TTFT). Splitting traffic Round-Robin across <code>16</code> disjoint replicas drops the odds of hitting a warm replica to <code>1/16 ≈ 6.25%</code>, forcing full 25K-token Prefill recomputation on ~15 out of 16 turns and spiking median TTFT to 1,450 ms.
              </p>
              <p>
                The other options misdiagnose the physics: independent horizontal replicas do <em>not</em> synchronize via Tensor Parallelism AllReduce, Radix Tree metadata ops run locally on CPU in microseconds, and L7 Ingress serialization takes sub-milliseconds rather than 1.3 seconds. Always pair prefix-aware sticky routing (with a load-skew overflow guard) with per-replica <code>vllm:gpu_prefix_cache_hit_rate</code> alerting whenever scaling replica counts or editing ingress policies.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'structured-decoding-economics',
      number: '11.2.2',
      title: 'Constrained Decoding (FSM / XGrammar) & LLM Serving Economics',
      depth: 'sota',
      summary:
        'Enforcing 100% valid JSON, SQL, and tool-call schemas via compiled Finite State Machines, cutting 128K-vocab mask latency from 50 ms to <40 µs with Outlines and XGrammar, defining Goodput SLO curves, and computing stacked H100 cost-per-million-tokens economics.',
      prerequisites: [
        'BPE subword tokenization & Softmax over vocabulary logits (Ch 4)',
        'Quantization FP8 (Ch 6), PagedAttention & Disaggregation (Ch 10)',
        'Speculative Decoding (11.1) & Radix Prefix Caching (11.2.1)',
      ],
      terms: [
        'Structured / Constrained Decoding',
        'Finite State Machine (FSM)',
        'Context-Free Grammar (CFG)',
        'Logit Masking',
        'Outlines',
        'XGrammar',
        'Jump-Forward Decoding',
        'Goodput',
      ],
      slides: [
        {
          id: 'ml-08-constrained-decoding-fsm',
          title: 'Structured / Constrained Decoding: Guaranteed JSON, SQL & Tool Schemas',
          subtitle: 'Compiling schemas into Finite State Machines to mask illegal vocabulary logits to −∞ before softmax',
          tag: 'Mechanism',
          takeaway:
            'Constrained decoding guarantees 100% schema-valid JSON, SQL, or function calls by compiling the grammar into an FSM and overwriting illegal token logits with −∞ before softmax.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <ConstrainedFsmPipelineSvg />
              <div className="lab-banner lab-banner--ok" style={{ padding: '0.5rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--ok)' }}>Why Prompting Alone Fails in Production:</strong> Prompting &quot;output valid JSON only&quot; still fails 0.5–3% of the time (markdown fences, trailing commas, hallucinated enum keys)—breaking downstream parsers at scale. FSM logit masking reduces syntax errors to <strong>literally 0.00%</strong> without retraining!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Definitions (from first principles):</strong>
              </p>
              <ul>
                <li>
                  <strong>Finite State Machine (FSM):</strong> A directed graph of discrete states and character-labeled transitions (equivalent to Regular Expressions—covering flat JSON schemas, enums, regex patterns, and typed numbers).
                </li>
                <li>
                  <strong>Context-Free Grammar (CFG) / Pushdown Automaton (PDA):</strong> An FSM augmented with a <em>stack</em> so it can match arbitrarily nested recursive structures (recursive JSON objects/arrays, valid SQL queries, Python/TypeScript ASTs).
                </li>
                <li>
                  <strong>Logit Masking:</strong> Before applying <code>softmax(z)</code> over the model&apos;s raw vocabulary scores <code>z ∈ ℝ^|V|</code> (e.g., <code>|V| = 128,256</code> for Llama-3), set <code>z[v] = −∞</code> for every token <code>v</code> that violates the grammar from the current parser state. Since <code>e^(−∞) = 0</code>, illegal tokens can NEVER be sampled!
                </li>
              </ul>
              <Callout kind="pitfall" title="Grammar Constraints Can Hurt Reasoning If Over-Applied!">
                Forcing a model directly into rigid JSON fields like <code>&#123;&quot;answer&quot;: 42&#125;</code> without a scratchpad prevents chain-of-thought reasoning! Production tool schemas either include a free-text <code>&quot;reasoning&quot;</code> field <em>first</em> or allow unconstrained thinking tokens before entering the FSM-constrained JSON block.
              </Callout>
            </>
          ),
          terms: ['Structured Decoding', 'Finite State Machine (FSM)', 'Context-Free Grammar (CFG)', 'Logit Masking'],
        },
        {
          id: 'ml-08-xgrammar-zero-overhead',
          title: 'Why Naive Masking Stalls GPUs — and How Outlines & XGrammar Hit <40 µs',
          subtitle: 'Pre-computing context-independent bitmasks & overlapping CPU mask prep with GPU execution',
          tag: 'SOTA Engine',
          fragments: 2,
          takeaway:
            'Naive per-step regex scanning costs ~50 ms on a 128K vocabulary (slower than the 70B LLM!), while XGrammar splits tokens into pre-cached bitmasks + async GPU overlap for <40 µs overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <MetricChart
                title="Per-Token Vocabulary Masking Overhead on 128K-Token Vocab (Lower = Better)"
                defaultScale="log"
                items={[
                  {
                    label: 'Naive Runtime Regex Scan',
                    sublabel: 'Check all 128K tokens every decode step on CPU',
                    value: 50000,
                    displayValue: '~50,000 µs',
                    tone: 'danger',
                  },
                  {
                    label: 'Reference 70B GPU Decode Step',
                    sublabel: 'Target H100 forward pass budget (for scale!)',
                    value: 25000,
                    displayValue: '~25,000 µs',
                    tone: 'warn',
                  },
                  {
                    label: 'Outlines (Willard & Louf, 2023)',
                    sublabel: 'Pre-compiled FSM state → allowed token index',
                    value: 250,
                    displayValue: '~150–400 µs',
                    tone: 'accent',
                  },
                  {
                    label: 'XGrammar (Dong et al., MLSys 2025)',
                    sublabel: 'Adaptive bitmasks + CFG stack + CPU/GPU overlap',
                    value: 38,
                    displayValue: '<40 µs!',
                    tone: 'ok',
                  },
                ]}
                footnote="Log₁₀ scale highlights the >1,000× speedup from naive regex scanning (50 ms—slower than the GPU!) down to XGrammar (<0.04 ms, <0.2% of a decode step)."
              />
              <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.73rem' }}>
                      How XGrammar Achieves &lt;40 <span style={{ textTransform: 'none' }}>µs</span> for Full CFGs
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>1. Context-Independent Split:</strong> ~99% of vocabulary tokens depend ONLY on the current local rule (not the recursion stack!) and are pre-compiled into compact <strong>bitmasks</strong>.<br />
                      <strong>2. Async Overlap:</strong> Compute the next step&apos;s tiny ~1% context-dependent check on CPU <em>in parallel</em> while the GPU runs its current forward pass!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.73rem' }}>
                      Bonus Speedup: SGLang Jump-Forward Decoding
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Whenever the FSM enters a <strong>single-path deterministic span</strong> (e.g., JSON boilerplate <span className="mono">&apos;&#123;&quot;status&quot;: &quot;ok&quot;, &quot;items&quot;: [&apos;</span>), there is only 1 valid string! Skip 8 sequential decode steps entirely and fast-forward all constant tokens in 1 mini-prefill pass — <strong>faster than unconstrained decoding!</strong>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A naive implementation of constrained decoding loops over all <code>128,256</code> vocabulary strings on every decode step and tests each against a regex/JSON parser—taking <strong>30–80 ms on CPU</strong> and completely stalling a $30,000 H100 GPU!
              </p>
              <ul>
                <li>
                  <strong>Outlines (Willard &amp; Louf, 2023):</strong> Pioneered offline indexing of the FSM against the tokenizer vocabulary: for every FSM state <code>s</code>, precompute the exact subset of valid token IDs once when the schema is compiled. Runtime lookup drops to <code>~150–400 µs</code> for regular schemas, though deeply nested CFGs can cause state explosion.
                </li>
                <li>
                  <strong>XGrammar (Dong et al., MLSys 2025):</strong> Supports full recursive Context-Free Grammars—including nested JSON, <strong>EBNF</strong> (<em>Extended Backus-Naur Form</em>, a standard notation for formal syntax rules), SQL, and code—at <strong>&lt;40 µs per token</strong> by partitioning tokens into <em>context-independent</em> (~99%, cached as compressed 16 KB bitmasks) vs. <em>context-dependent</em> (~1%, checked dynamically against the pushdown stack), plus persistent grammar caching and asynchronous CPU-GPU execution overlap. XGrammar is now the default structured-output backend in vLLM, SGLang, and TensorRT-LLM!
                </li>
              </ul>
              <Callout kind="production" title="Jump-Forward Can Conflict With Strict Probability Sampling">
                SGLang&apos;s Jump-Forward Decoding (also called compressed FSM fast-forwarding) gives massive 1.5–2× speedups on verbose JSON schemas, but re-tokenizing deterministic boilerplate spans can occasionally cross BPE token boundaries differently than step-by-step generation—engines handle this via careful token-boundary retokenization!
              </Callout>
            </>
          ),
          terms: ['Outlines', 'XGrammar', 'Context-Independent Token Bitmask', 'Jump-Forward Decoding'],
          references: [
            {
              label: 'Efficient Guided Generation for Large Language Models (Outlines)',
              authors: 'B. T. Willard, R. Louf',
              venue: 'arXiv:2307.09702',
              year: 2023,
            },
            {
              label: 'XGrammar: Flexible and Efficient Structured Generation Engine for Large Language Models',
              authors: 'Y. Dong, C. F. Ruan, Y. Cai, R. Lai, Z. Xu, Y. Zhao, T. Chen',
              venue: 'MLSys',
              year: 2025,
            },
          ],
        },
        {
          id: 'ml-08-caching-grammar-matrix',
          title: 'Reference Matrix: Prefix Caching, Offloading & Constrained Decoding',
          subtitle: 'Comparing SGLang RadixAttention, vLLM v1 APC, Mooncake/LMCache, Outlines & XGrammar',
          tag: 'Decision Matrix',
          takeaway:
            'Pair RadixAttention or vLLM v1 APC with L7 sticky routing + tenant cache salts for prefix reuse, and default to XGrammar for zero-overhead CFG/JSON compliance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.8rem', overflowX: 'auto' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.3rem', fontSize: '0.73rem', color: 'var(--accent)' }}>
                  Prefix Caching &amp; Tiered KV Offloading Engines
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem', lineHeight: 1.38 }}>
                  <thead>
                    <tr style={{ borderBottom: '1.5px solid var(--border-strong)', color: 'var(--text)' }}>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>System</th>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>Index Structure</th>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>Match Granularity</th>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>Tiered Offload / Multi-Node</th>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>Tenant Isolation</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.34rem 0.45rem', fontWeight: 700, color: 'var(--ok)' }}>SGLang RadixAttention</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Compressed Radix Tree</td>
                      <td className="mono" style={{ padding: '0.34rem 0.45rem' }}>Token-level + O(1) split</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>HiCache (DRAM) + SGLang Router</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Keyed tenant prefix / salt</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.34rem 0.45rem', fontWeight: 700, color: 'var(--accent)' }}>vLLM v1 APC</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Prefix-chained block hash</td>
                      <td className="mono" style={{ padding: '0.34rem 0.45rem' }}>Fixed block (16–64 tok)</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>LMCache / KV connector</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Per-tenant <span className="mono">cache_salt</span></td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.34rem 0.45rem', fontWeight: 700, color: 'var(--purple)' }}>Mooncake / LMCache</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Distributed KV pool</td>
                      <td className="mono" style={{ padding: '0.34rem 0.45rem' }}>Paged block chunks</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>CPU DRAM (NUMA) + NVMe + RDMA</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Namespace / keyed block IDs</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="panel-box" style={{ padding: '0.55rem 0.8rem', overflowX: 'auto' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.3rem', fontSize: '0.73rem', color: 'var(--purple)' }}>
                  Structured / Constrained Decoding Backends
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem', lineHeight: 1.38 }}>
                  <thead>
                    <tr style={{ borderBottom: '1.5px solid var(--border-strong)', color: 'var(--text)' }}>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>Backend</th>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>Grammar Expressiveness</th>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>Mask Latency (128K vocab)</th>
                      <th style={{ textAlign: 'left', padding: '0.32rem 0.45rem' }}>Speculative / Jump-Forward Compat</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.34rem 0.45rem', fontWeight: 700, color: 'var(--accent)' }}>Outlines (2023)</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Regex / Flat JSON (FSM)</td>
                      <td className="mono" style={{ padding: '0.34rem 0.45rem' }}>~150–400 µs</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Good for FSM; Jump-Forward on literal spans</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.34rem 0.45rem', fontWeight: 750, color: 'var(--ok)' }}>XGrammar (MLSys 2025)</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Full Recursive CFG / EBNF / SQL</td>
                      <td className="mono" style={{ padding: '0.34rem 0.45rem', fontWeight: 700, color: 'var(--ok)' }}>&lt;40 µs (async bitmask)</td>
                      <td style={{ padding: '0.34rem 0.45rem' }}>Composes with Draft + Target speculation masks</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Use the top table to match cache structure to fleet scale: <strong>SGLang RadixAttention</strong> excels at arbitrary token-level prefix sharing with O(1) edge splits, <strong>vLLM v1 APC</strong> (on by default via <code>--enable-prefix-caching</code>, exporting <code>vllm:gpu_prefix_cache_hit_rate</code>) chains fixed-size 16–64 token block hashes, and <strong>Mooncake / LMCache</strong> tier cold KV blocks into NUMA-local DRAM, NVMe, and RDMA pools once working sets exceed 80 GB HBM. Always pass a per-tenant <code>cache_salt</code> on multi-tenant endpoints to block TTFT timing side channels.
              </p>
              <p>
                In the bottom table, <strong>XGrammar</strong> replaces <strong>Outlines</strong> as the default structured-output backend in both vLLM and SGLang because its async bitmasks cut 128K-vocab overhead from 150–400 µs to &lt;40 µs while supporting full recursive CFGs, EBNF, and SQL—and composing seamlessly with Jump-Forward and speculative decoding masks.
              </p>
            </>
          ),
          terms: ['vLLM v1 APC', 'cache_salt', 'XGrammar vs. Outlines'],
        },
        {
          id: 'ml-08-slo-goodput-curves',
          title: 'SLO Engineering: TTFT, TPOT & Goodput per GPU',
          subtitle: 'Why raw offline throughput is a vanity metric—production fleets optimize Goodput under dual latency SLOs',
          tag: 'Serving SLOs',
          takeaway:
            'Production serving optimizes Goodput—maximum QPS per GPU where ≥99% of requests satisfy BOTH TTFT and TPOT SLOs—because queuing latency explodes well before 100% GPU utilization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SloGoodputCurveSvg />
              <div className="lab-banner" style={{ padding: '0.5rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Core Metric — Goodput per Dollar:</strong> Define <span className="mono">Goodput = max QPS/GPU</span> subject to <span className="mono">P99 TTFT ≤ T_prefill</span> AND <span className="mono">P99 TPOT ≤ T_decode</span>. Every technique from Chapters 5–10 shifts the Goodput knee rightward—meaning <strong>fewer GPUs to serve the same SLA!</strong>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic benchmarking mistake is quoting <em>peak offline throughput</em> (e.g., &quot;4,500 tokens/sec at B=256!&quot;) when evaluating an interactive serving stack. At <code>B=256</code>, each user may wait <code>4 seconds</code> for TTFT and receive tokens at <code>120 ms/tok</code> (8 tok/s—painfully slow for reading or coding!).
              </p>
              <p>
                Following <strong>DistServe (Zhong et al., OSDI 2024)</strong>, Principal AI infra engineers measure <strong>Goodput</strong>: the maximum sustained request rate (or tokens/sec) per GPU at which <code>≥95–99%</code> of requests simultaneously satisfy both:
              </p>
              <ul>
                <li><strong>TTFT SLO</strong> (governed by Prefill compute + queuing + Radix prefix cache hit rate), and</li>
                <li><strong>TPOT / ITL SLO</strong> (governed by Decode HBM bandwidth + active batch size <code>B</code> + speculative decoding).</li>
              </ul>
              <Callout kind="production" title="Little’s Law Governs GPU Concurrency">
                By Little&apos;s Law (<code>B = λ · W</code>, where <code>λ</code> is steady-state request arrival rate in req/s and <code>W</code> is mean request residence time in seconds), if a GPU serves <code>λ = 4 req/s</code> and each request takes <code>W = 8 s</code> to generate 400 tokens, average active concurrency is <code>B = 32</code>. Cutting TPOT by 2× via FP8 or Speculative Decoding halves residence time <code>W</code>—immediately freeing KV-cache HBM and cutting queue latency!
              </Callout>
            </>
          ),
          terms: ['Goodput', 'SLO (Service Level Objective)', 'Pareto Frontier'],
          references: [
            {
              label: 'DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving',
              authors: 'Y. Zhong, S. Liu, J. Chen, J. Hu, Y. Zhu, X. Liu, X. Jin, H. Zhang',
              venue: 'USENIX OSDI',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-08-serving-economics-stack',
          title: 'Worked H100 Serving Economics: $/1M Tokens & Stacked ROI',
          subtitle: 'Combining Ch 6 + Ch 10 + Ch 11 cuts serving cost ~15× and explains API Input vs. Output vs. Cached pricing',
          tag: 'Economics',
          fragments: 2,
          takeaway:
            'Stacking PagedAttention + Disaggregation (Ch 10), FP8 quantization (Ch 6), Radix prefix caching, and SLO-targeted speculation drives ~15× cost-per-million-token reduction ($4.76 → $0.31).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StackedEconomicsSvg />
              <div className="lab-grid-2" style={{ gap: '0.68rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.73rem' }}>
                      1. Why Output Tokens Cost 3×–5× More Than Input Tokens
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Prefill (Input)</strong> runs compute-bound GEMMs at ~50–65% H100 MFU (<span className="mono">~15,000+ tok/s/GPU</span>). <strong>Decode (Output)</strong> streams 70B weights + KV per token at ~10–25% MFU under interactive SLOs (<span className="mono">~1,500–3,000 tok/s/GPU</span>)—directly driving the 1:3 to 1:5 API price ratio!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.73rem' }}>
                      2. Why Cached Input Tokens Get a 50%–90% API Discount
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      When your prompt hits <strong>RadixAttention</strong> (HBM or DRAM offload), the provider skips <strong>100% of Prefill FLOPs</strong> and pays only tiny KV storage + transfer cost! Designing prompts with stable prefixes directly cuts agentic API bills by 5×–10×!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Worked Unit-Economics Formula:</strong>
              </p>
              <p>
                <code>Cost per 1M tokens = ($/GPU-hr × Num_GPUs) / (Goodput_tok_per_sec × 3,600 / 1,000,000)</code>.
              </p>
              <p>
                Plug in 2× H100 SXM5 at <code>$3.00/GPU-hr</code> (<code>$6.00/hr</code>, typical reserved/cloud market rate in 2025–2026):
              </p>
              <ul>
                <li>
                  <strong>Baseline (<code>350 tok/s</code>):</strong> <code>350 × 3,600 = 1.26M tok/hr</code> → <code>$6.00 / 1.26 = $4.76 / 1M tokens</code>.
                </li>
                <li>
                  <strong>Full Ch 6 + Ch 10 + Ch 11 Stack (<code>~5,400 effective SLO tok/s</code> equivalent after FP8, Disaggregation, 85% Radix prefix hit reclaiming Prefill GPUs, and EAGLE on low-latency tier):</strong> <code>$6.00 / 19.4M ≈ $0.31 / 1M tokens</code> — a <strong>15× cost collapse</strong> using the EXACT SAME silicon!
                </li>
              </ul>
              <Callout kind="production" title="Do Not Double-Count Throughput Gains">
                Remember Section 11.1.2! At high batch (<code>B ≥ 64</code>), FP8 + Continuous Batching already saturates Tensor Cores—so Speculative Decoding does NOT multiply peak offline throughput on top of batch saturation. Instead, Speculative Decoding&apos;s economic ROI is <strong>meeting strict interactive TPOT SLOs (e.g., ≤25 ms) with fewer Tensor-Parallel GPUs</strong> (e.g., 2× H100 instead of 4× H100 TP=4)!
              </Callout>
            </>
          ),
          terms: ['Cost per Million Tokens', 'Input/Output Pricing Asymmetry', 'Prompt Cache Discount', 'Stacked ROI'],
        },
        {
          id: 'ml-08-economics-check',
          title: 'Retrieval Check: End-to-End Serving Stack Synthesis',
          subtitle: 'Predict → Observe → Explain combining Prefix Caching, XGrammar & Speculative Decoding',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`You are architecting a 70B JSON-emitting coding agent on an 8-replica H100 cluster:
• Every turn sends a 25,000-token shared repo + tool-schema prefix and generates 400 tokens of structured JSON diffs.
• Interactive SLO: P99 TTFT ≤ 400 ms, P99 TPOT ≤ 25 ms, 0.00% JSON parse failures.
• Active concurrency per 2× H100 replica is B = 6 (well below H100's compute knee).`}
              prompt="Which combination of Chapter 11 mechanisms composes cleanly to hit ALL three goals simultaneously?"
              options={[
                {
                  id: 'a',
                  label: 'Round-Robin routing + Runtime Python regex checking per step + Static batching at B=64',
                  detail: 'Balances replicas evenly, validates JSON inline on CPU, and maximizes GPU utilization via large static batches.',
                },
                {
                  id: 'b',
                  label: 'Disable KV caching to save HBM + Retry invalid JSON generations up to 3 times on the client',
                  detail: 'Recomputes prefixes to keep HBM free and handles schema syntax errors cleanly at the application layer.',
                },
                {
                  id: 'c',
                  label: 'RadixAttention + Sticky Prefix Routing + XGrammar bitmasks + EAGLE/Prompt-Lookup Speculation',
                  detail: 'Reuses 25K prefixes via sticky radix trees, masks JSON at <40 µs, and cuts B=6 TPOT ~2.5–3× losslessly.',
                },
                {
                  id: 'd',
                  label: 'EAGLE speculation alone solves TTFT, JSON validity, and multi-turn Prefill KV reuse together',
                  detail: 'Speculative decoding accelerates both Prefill and Decode while enforcing strict JSON output syntax.',
                },
              ]}
              correctId="c"
              explanation="Each bottleneck maps orthogonally to a Chapter 11 mechanism: (1) RadixAttention + Prefix-Aware Sticky Routing eliminates 95% of the 25K Prefill compute so TTFT easily beats 400 ms across 8 replicas; (2) XGrammar pre-compiled bitmasks (+ Jump-Forward on JSON keys) guarantee 0.00% parse errors at <40 µs overhead; and (3) because B=6 is well inside the HBM-bound sweet spot AND output contains code diffs, EAGLE or Prompt-Lookup speculation slashes TPOT by 2.5–3× to beat 25 ms cleanly!"
            />
          ),
          notes: (
            <>
              <p>
                Each Chapter 11 mechanism targets an orthogonal bottleneck in this architecture: <strong>RadixAttention + sticky prefix routing</strong> keeps the 25K codebase prefix warm across all 8 replicas (hitting P99 TTFT ≤ 400 ms), <strong>XGrammar bitmasks</strong> guarantee 0.00% JSON parse failures at &lt;40 µs per step, and <strong>EAGLE / Prompt-Lookup speculation</strong> cuts B=6 decode latency by 2.5–3× because 6 concurrent requests sit well below the H100 compute knee (hitting TPOT ≤ 25 ms).
              </p>
              <p>
                By contrast, static <code>B=64</code> batching plus inline Python regex (Option A) blows interactive TPOT budgets, while client-side JSON retries (Option B) triple GPU spend and tail latency. Even better, in SGLang/vLLM you apply the exact same XGrammar FSM bitmask to the Draft model <em>and</em> Target verification—eliminating illegal syntax tokens for both models and boosting acceptance rate <code>α</code> even higher!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
