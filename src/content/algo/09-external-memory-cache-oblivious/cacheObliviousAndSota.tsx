import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { ExternalMemoryIoLab } from './labs/ExternalMemoryIoLab';

function IdealCacheHierarchySvg() {
  return (
    <svg
      viewBox="0 0 840 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Cache-Aware algorithm tuned for one specific (M2, B2) boundary versus Cache-Oblivious algorithm optimizing L1, L2, L3, and disk simultaneously without M or B parameters"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="198"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Cache-Aware (Single-Level Tuning) vs. Cache-Oblivious (All-Level Automatic Blocking)
      </text>

      {/* Left: Cache-Aware */}
      <rect x="24" y="46" width="388" height="146" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="218" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        A. Cache-Aware Code (Explicit M, B Constants)
      </text>
      <rect x="42" y="82" width="352" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="218" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L1 (32 KiB, 64 B) — tile tuned for L2 misses L1!
      </text>
      <rect x="42" y="116" width="352" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="218" y="134" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L2 (M₂ = 512 KiB, B₂ = 64 B) — optimal ONLY here
      </text>
      <rect x="42" y="150" width="352" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="218" y="168" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L3 / SSD — tuned constant fails on other CPUs
      </text>

      {/* Right: Cache-Oblivious */}
      <rect x="428" y="46" width="388" height="146" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="622" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Cache-Oblivious Code (Zero M, B Parameters)
      </text>
      {[
        { label: 'L1 (32 KiB, 64 B) — recursion hits base fit automatically', y: 82 },
        { label: 'L2 / L3 (MiB, 64 B) — larger tile fits automatically', y: 116 },
        { label: 'Dynamic RAM (DRAM) / SSD — top recursion stays optimal', y: 150 },
      ].map((row) => (
        <g key={row.label}>
          <rect x="446" y={row.y} width="352" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
          <text x="622" y={row.y + 18} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {row.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ZOrderTransposeSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Recursive 4-quadrant cache-oblivious matrix transpose paired with Z-order Morton curve memory indexing"
    >
      <defs>
        <marker
          id="algo9-z-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Cache-Oblivious 4-Quadrant Transpose &amp; Z-Order (Morton) Bit-Interleaved Layout
      </text>

      {/* Left: 4 quadrants */}
      <rect x="24" y="46" width="388" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="218" y="67" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Recursive Divide-and-Conquer (Zero M, B Tuning)
      </text>
      {[
        { lbl: 'Q₁₁ᵀ', x: 46, y: 80, tone: 'ok' },
        { lbl: 'Q₁₂ ↔ Q₂₁ᵀ', x: 146, y: 80, tone: 'accent' },
        { lbl: 'Q₂₁ ↔ Q₁₂ᵀ', x: 46, y: 132, tone: 'accent' },
        { lbl: 'Q₂₂ᵀ', x: 146, y: 132, tone: 'ok' },
      ].map((q) => (
        <g key={q.lbl}>
          <rect
            x={q.x}
            y={q.y}
            width="92"
            height="44"
            rx="6"
            fill="var(--bg-elevated)"
            stroke={`var(--${q.tone})`}
            strokeWidth="1.5"
          />
          <text x={q.x + 46} y={q.y + 26} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {q.lbl}
          </text>
        </g>
      ))}
      <text x="322" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Recurse until
      </text>
      <text x="322" y="123" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2·b² ≤ c·M
      </text>
      <text x="322" y="143" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        b×b fits in cache!
      </text>
      <text x="322" y="160" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Total: O(N² / B) I/Os
      </text>

      {/* Right: Z-order Morton curve */}
      <rect x="428" y="46" width="388" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="622" y="67" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Z-Order (Morton) Curve: Contiguous Sub-Tiles
      </text>
      {[
        { lbl: '00 (0)', x: 468, y: 84 },
        { lbl: '01 (1)', x: 560, y: 84 },
        { lbl: '10 (2)', x: 468, y: 136 },
        { lbl: '11 (3)', x: 560, y: 136 },
      ].map((cell) => (
        <g key={cell.lbl}>
          <rect x={cell.x} y={cell.y} width="74" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x={cell.x + 37} y={cell.y + 22} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {cell.lbl}
          </text>
        </g>
      ))}
      <line x1="542" y1="102" x2="556" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo9-z-arr)" />
      <line x1="597" y1="120" x2="505" y2="134" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo9-z-arr)" />
      <line x1="542" y1="154" x2="556" y2="154" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo9-z-arr)" />

      <text x="722" y="106" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Interleave (r, c) bits:
      </text>
      <text x="722" y="124" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        z = interleave(r, c)
      </text>
      <text x="722" y="144" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every 2ᵏ×2ᵏ block
      </text>
      <text x="722" y="160" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        is contiguous in RAM!
      </text>
    </svg>
  );
}

function FunnelSortDiagramSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cache-oblivious k-funnel merger architecture composing sqrt(k) leaf mergers into circular buffers feeding a root sqrt(k)-merger"
    >
      <defs>
        <marker
          id="algo9-fnl-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Cache-Oblivious k-Funnel Merger: Recursive √k-Mergers + k^(3/2) Intermediate Buffers
      </text>

      {/* Left: Top-level Funnel Sort split */}
      <rect x="24" y="46" width="248" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="148" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Funnel Sort on N Items
      </text>
      <text x="148" y="90" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Split into k = N^(1/3) arrays
      </text>
      <text x="148" y="108" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        each of size N^(2/3)
      </text>
      <text x="148" y="132" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Recursively sort each chunk
      </text>
      <rect x="40" y="140" width="216" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="148" y="158" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        3. Merge via N^(1/3)-Funnel
      </text>
      <text x="148" y="174" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        aux space: O(N^(2/3)) RAM
      </text>

      {/* Right: k-merger internal structure */}
      <rect x="288" y="46" width="528" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="552" y="67" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Anatomy of a k-Merger (Total Space S(k) = O(k²), Output Capacity = k³)
      </text>

      {[0, 1, 2].map((i) => {
        const bx = 310 + i * 170;
        return (
          <g key={`subf-${i}`}>
            <rect x={bx} y="136" width="144" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x={bx + 72} y="154" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Leaf √k-Merger
            </text>
            <text x={bx + 72} y="170" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              √k input streams
            </text>
            <line x1={bx + 72} y1="136" x2={552 + (i - 1) * 44} y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo9-fnl-arr)" />
          </g>
        );
      })}

      <rect x="406" y="76" width="292" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="552" y="97" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Root √k-Merger ← √k buffers of size 2k^(3/2)
      </text>
    </svg>
  );
}

function VebTreeLayoutSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Breadth-First Search heap layout incurring O(log2 N) block transfers versus recursive van Emde Boas height-halving layout achieving O(log_B N) transfers"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Static van Emde Boas (vEB) Tree Layout vs. Breadth-First Search (BFS) Array Order
      </text>

      {/* Left: Recursive Height-Halving Tree */}
      <rect x="24" y="46" width="320" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="184" y="66" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        Recursive Height-Halving (Height h)
      </text>

      {/* Top subtree */}
      <polygon points="184,76 130,116 238,116" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="184" y="106" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Top T₀ (⌈h/2⌉)
      </text>

      {/* Bottom subtrees */}
      {[0, 1, 2, 3].map((i) => {
        const cx = 78 + i * 70;
        return (
          <g key={`bt-${i}`}>
            <polygon
              points={`${cx},132 ${cx - 26},170 ${cx + 26},170`}
              fill="var(--bg-elevated)"
              stroke="var(--ok)"
              strokeWidth="1.4"
            />
            <text x={cx} y="162" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              B{i + 1}
            </text>
          </g>
        );
      })}
      <text x="184" y="186" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~√N bottom subtrees of height ⌊h/2⌋
      </text>

      {/* Right: Memory Arrays */}
      <rect x="360" y="46" width="456" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="378" y="68" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. Breadth-First Search (BFS) Order: Θ(log₂ N) Cache Misses
      </text>
      <rect x="378" y="76" width="420" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="588" y="94" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        [Lv 0] [Lv 1] [Lv 2 ..] [Lv 3 .......] [Lv 4 ..........]
      </text>

      <text x="378" y="126" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Static van Emde Boas (vEB) Order: O(log_B N) Cache Misses
      </text>
      <rect x="378" y="134" width="420" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="588" y="152" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        [ Top T₀ ] | [ B₁ ] | [ B₂ ] | [ B₃ ] | [ B₄ ]
      </text>
      <text x="588" y="182" textAnchor="middle" fontSize="9.4" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--ok)">
        Subtree of size ≤ B fits in ≤ 2 blocks ⇒ Ω(log₂ B) hops per I/O!
      </text>
    </svg>
  );
}

const VEB_LAYOUT_CODE = `// Pack complete binary search tree (root=1, height h) into out[] in static vEB order
void build_veb(const int *bfs_tree, int root, int h, int *out, int *cursor) {
    if (h <= 1) {
        out[(*cursor)++] = bfs_tree[root];
        return;
    }
    int h_top = h / 2;
    int h_bot = h - h_top;
    // 1. Lay out top subtree of height h_top contiguously
    build_veb(bfs_tree, root, h_top, out, cursor);

    // 2. Lay out all 2^h_top bottom subtrees of height h_bot contiguously
    int first_bot = root << h_top;
    int num_bots = 1 << h_top;
    for (int i = 0; i < num_bots; ++i) {
        build_veb(bfs_tree, first_bot + i, h_bot, out, cursor);
    }
}`;

export const cacheObliviousAndSotaTopic: Topic = {
  id: 'cache-oblivious-algorithms-and-sota',
  number: '11.2',
  title: 'Cache-Oblivious Algorithms, Funnel Sort, Static vEB & Production Trade-Offs',
  summary:
    'The Frigo–Leiserson–Prokop–Ramachandran Ideal-Cache model, recursive Z-order matrix transpose (O(N²/B)), cache-oblivious k-Funnel Sort, static van Emde Boas (vEB) trees (O(log_B N)), production engine trade-offs, and the interactive POE lab.',
  status: 'ready',
  sections: [
    {
      id: 'ideal-cache-and-z-order-transpose',
      number: '11.2.1',
      title: 'The Ideal-Cache Model (Prokop 1999) & Z-Order Matrix Transpose',
      depth: 'mechanism',
      summary:
        'Designing divide-and-conquer algorithms without (M, B) parameters that match optimal block transfers at every level of the memory hierarchy.',
      prerequisites: [
        'Chapter 3 (algo-02-divide-conquer: Divide-and-conquer recurrences)',
        'Section 11.1.1 (Aggarwal–Vitter (M, B) model)',
      ],
      terms: [
        'Cache-Oblivious Ideal-Cache Model',
        'Tall-Cache Assumption (M = Ω(B²))',
        'Z-Order (Morton) Matrix Layout',
      ],
      slides: [
        {
          id: 'ideal-cache-oblivious-model',
          title: 'The Cache-Oblivious Ideal-Cache Model (Frigo–Leiserson–Prokop–Ramachandran 1999)',
          subtitle:
            'Algorithms with zero (M, B) tuning parameters automatically optimize L1, L2, L3, and Solid-State Drive (SSD) Input/Output (I/O) transfers simultaneously',
          tag: 'Mechanism · Cache-Oblivious Model',
          fragments: 2,
          takeaway:
            'Analyzed under an ideal offline cache with Tall-Cache M = Ω(B²), cache-oblivious divide-and-conquer algorithms stay within O(1) of optimal I/Os even under hardware Least Recently Used (LRU) eviction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.45rem 0.7rem',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Plain-English Primer:</strong> A{' '}
                <strong>cache-oblivious</strong> algorithm never takes cache size <strong>M</strong> or block size{' '}
                <strong>B</strong> as inputs—no tile-size knobs and no hardware queries. The proof assumes a{' '}
                <strong>tall cache (M = Ω(B²))</strong>: e.g., if one block holds <strong className="mono">B = 4</strong>{' '}
                items, cache holds at least <strong className="mono">B² = 16</strong> items (at least 4 whole blocks at
                once).
              </div>
              <IdealCacheHierarchySvg />
              <Derivation
                title="Why Ideal Offline Cache Analysis Transfers to Real LRU Hardware"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define the Ideal-Cache Model',
                    tex: '\\text{Algorithm runs with no } (M, B) \\text{ inputs; optimal offline policy (OPT) evicts block used furthest in future}',
                    note: 'The algorithm never invokes M or B; (M, B) appear ONLY in the asymptotic proof!',
                  },
                  {
                    label: 'Sleator–Tarjan Resource Augmentation (1985)',
                    tex: 'Q_{\\text{LRU}}(N; M, B) \\le 2 \\cdot Q_{\\text{OPT}}(N; M/2, B)',
                    note: 'Hardware Least Recently Used (LRU) with cache M pays at most 2× the misses of omniscient OPT with half the cache M/2.',
                  },
                  {
                    label: 'Regularity + Multi-Level Corollary',
                    tex: 'Q_{\\text{OPT}}(N; M/2, B) = O(Q_{\\text{OPT}}(N; M, B)) \\implies Q_{\\text{LRU}} = \\Theta(Q_{\\text{OPT}}) \\text{ at every level } i',
                    note: 'Since M and B are absent from code, the exact same binary is optimal across L1, L2, L3, and virtual memory simultaneously.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Automatic Multi-Level Blocking</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Unlike cache-aware tiling (which hardcodes one tile size for L2), recursive divide-and-conquer
                      naturally crosses every cache threshold <MathFormula tex="M_1 &lt; M_2 &lt; M_3" /> as subproblems
                      shrink.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Tall-Cache Assumption: M = Ω(B²)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Real caches are much taller than wide (e.g., <MathFormula tex="M = 32\text{ KiB} \gg B^2 = 4\text{ KiB}" />{' '}
                      for <MathFormula tex="B = 64\text{ B}" />). Having <MathFormula tex="M/B = \Omega(B)" /> blocks lets
                      tiles and funnels keep <MathFormula tex="\Omega(B)" /> active streams resident at once.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Section 11.1 assumed we know <MathFormula tex="M" /> and <MathFormula tex="B" /> explicitly—which works
                great for a single disk boundary, but gets messy on real machines that stack L1, L2, L3, TLB pages, and
                SSD storage all at once. Tune a loop tile specifically for L2 and you often miss L1 or thrash L3, and
                the magic constant breaks the moment your binary runs on a different CPU.
              </p>
              <p>
                Cache-oblivious algorithms flip the design on its head: write a single recursive algorithm containing
                <em>zero</em> mentions of <MathFormula tex="M" /> or <MathFormula tex="B" />. Walk through the three
                steps in the derivation to see why the proof still guarantees real-world speed. First, we analyze the
                algorithm against an idealized omniscient cache (OPT). Next, Sleator and Tarjan’s theorem guarantees that
                ordinary hardware LRU eviction with cache <MathFormula tex="M" /> suffers at most twice the misses of
                OPT with cache <MathFormula tex="M/2" />. Because <MathFormula tex="M" /> and <MathFormula tex="B" />{' '}
                never appear in code, that exact same optimality applies to <em>every</em> cache tier simultaneously!
              </p>
              <p>
                Notice the tall-cache assumption (<MathFormula tex="M = \Omega(B^2)" />) highlighted below the diagram.
                With tiny numbers, if a block holds <MathFormula tex="B = 4" /> items, cache holds at least{' '}
                <MathFormula tex="16" /> items—true on real hardware with huge headroom (a 32 KiB L1 cache holds{' '}
                <MathFormula tex="512" /> cache lines of 64 B, far exceeding <MathFormula tex="B^2" />).
              </p>
            </>
          ),
          references: [
            {
              label: 'Cache-Oblivious Algorithms',
              authors: 'Frigo, M., Leiserson, C. E., Prokop, H., & Ramachandran, S.',
              venue: 'Proceedings of the 40th IEEE Symposium on Foundations of Computer Science (FOCS), pp. 285–297',
              year: 1999,
            },
            {
              label: 'Amortized Efficiency of List Update and Paging Rules',
              authors: 'Sleator, D. D. & Tarjan, R. E.',
              venue: 'Communications of the ACM, 28(2), pp. 202–208',
              year: 1985,
            },
          ],
        },
        {
          id: 'cache-oblivious-matrix-transpose',
          title: 'Cache-Oblivious Matrix Transpose (O(N²/B)) & Z-Order (Morton) Layout',
          subtitle:
            'Splitting matrices recursively into four quadrants eliminates Θ(N²) stride thrashing—and Morton ordering keeps every Random-Access Memory (RAM) block contiguous for Input/Output (I/O)',
          tag: 'Mechanism · Matrix & Spatial Locality',
          fragments: 2,
          takeaway:
            'Recursive 4-quadrant transpose automatically hits base tiles of size b = Θ(√M) fitting inside cache M, cutting misses from Θ(N²) down to optimal O(1 + N²/B).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ZOrderTransposeSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.5rem 0.7rem',
                  borderColor: 'var(--ok-border)',
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.65rem',
                }}
              >
                <div style={{ flex: '1 1 260px', minWidth: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                    Concrete 4×4 Z-Order (Morton) Example
                  </div>
                  Interleave the 2-bit row <code className="mono">r</code> and column <code className="mono">c</code>{' '}
                  (<code className="mono">r₁c₁r₀c₀</code>) to get each cell’s flat memory index <code className="mono">0..15</code>.
                  For example, <code className="mono">(r=1, c=2) = (01, 10)</code> interleaves to{' '}
                  <code className="mono">0110₂ = 6</code>—so every 2×2 corner stays contiguous (<code className="mono">0–3</code>,{' '}
                  <code className="mono">4–7</code>, <code className="mono">8–11</code>, <code className="mono">12–15</code>).
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, minmax(36px, 44px))',
                    gap: '0.25rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textAlign: 'center',
                  }}
                  aria-label="4 by 4 matrix filled with Z-order Morton memory indices 0 through 15"
                >
                  {[
                    0, 1, 4, 5,
                    2, 3, 6, 7,
                    8, 9, 12, 13,
                    10, 11, 14, 15,
                  ].map((z) => {
                    const quad = Math.floor(z / 4);
                    const bg =
                      quad === 0
                        ? 'var(--ok-soft)'
                        : quad === 1
                        ? 'var(--accent-soft)'
                        : quad === 2
                        ? 'var(--warn-soft)'
                        : 'var(--bg-elevated)';
                    const border =
                      quad === 0
                        ? 'var(--ok-border)'
                        : quad === 1
                        ? 'var(--accent-border)'
                        : quad === 2
                        ? 'var(--warn-border)'
                        : 'var(--border-strong)';
                    return (
                      <div
                        key={`z-${z}`}
                        style={{
                          padding: '0.28rem 0.2rem',
                          borderRadius: 5,
                          background: bg,
                          border: `1px solid ${border}`,
                          color: 'var(--text)',
                        }}
                      >
                        {z}
                      </div>
                    );
                  })}
                </div>
              </div>
              <Derivation
                title="Why Recursive Quadrant Transpose Incurs Only O(1 + N²/B) Block Transfers"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Stop conceptual recursion when two b × b tiles fit in M',
                    tex: '2b^2 \\le c M \\implies b = \\Theta(\\sqrt{M}) \\quad (\\text{algorithm itself recurses down to } 1\\times 1 \\text{ or small fixed base})',
                    note: 'The analysis picks the level where source and destination b × b quadrants fit together inside cache M.',
                  },
                  {
                    label: 'Count block transfers for one b × b base tile',
                    tex: 'Q_{\\text{tile}} \\le 2b \\left(\\left\\lceil \\frac{b}{B} \\right\\rceil + 1\\right) = O\\!\\left(\\frac{b^2}{B} + b\\right)',
                    note: 'Each of the b rows touches at most ⌈b/B⌉ + 1 blocks in row-major memory.',
                  },
                  {
                    label: 'Apply Tall-Cache M = Ω(B²) & sum over (N/b)² tiles',
                    tex: 'b = \\Theta(\\sqrt{M}) = \\Omega(B) \\implies b \\le O\\!\\left(\\frac{b^2}{B}\\right) \\implies Q_{\\text{total}} = \\left(\\frac{N}{b}\\right)^2 O\\!\\left(\\frac{b^2}{B}\\right) = O\\!\\left(1 + \\frac{N^2}{B}\\right)',
                    note: 'Every block brought into M is completely transposed before eviction—achieving the theoretical scan lower bound!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Naive Double-Loop Thrashing (Θ(N²))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Scanning row <MathFormula tex="i" /> of <MathFormula tex="A" /> writes column{' '}
                      <MathFormula tex="i" /> of <MathFormula tex="A^T" /> at stride <MathFormula tex="N" />. Whenever{' '}
                      <MathFormula tex="N &gt; M/B" />, each column line is evicted before row{' '}
                      <MathFormula tex="i+1" /> reuses it—causing <MathFormula tex="\Theta(N^2)" /> misses!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Z-Order (Morton) Contiguous Sub-Tiles
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Interleaving the binary bits of row <MathFormula tex="r" /> and column <MathFormula tex="c" />{' '}
                      stores every <MathFormula tex="2^k \times 2^k" /> quadrant contiguously in 1D memory, eliminating
                      row-stride Translation Lookaside Buffer (TLB) and cache conflicts for recursive matrix multiply (
                      <MathFormula tex="O(N^3 / (B\sqrt{M}))" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Matrix transpose is the cleanest showcase of cache-oblivious recursion. A naive nested loop reads row{' '}
                <MathFormula tex="i" /> nicely along contiguous memory, but writes column <MathFormula tex="i" /> at
                stride <MathFormula tex="N" />. Whenever <MathFormula tex="N" /> exceeds the number of blocks fitting in
                cache, each column cache line is evicted before row <MathFormula tex="i + 1" /> comes back to fill its
                neighboring slot—turning an <MathFormula tex="O(N^2/B)" /> job into <MathFormula tex="\Theta(N^2)" />{' '}
                thrashing.
              </p>
              <p>
                Splitting the matrix into four quadrants recursively solves this with zero tuning constants. The
                derivation picks whichever recursion level shrinks tiles down to side{' '}
                <MathFormula tex="b = \Theta(\sqrt{M})" /> so both source and destination quadrants fit inside cache
                together. Under tall cache (<MathFormula tex="M = \Omega(B^2)" />), <MathFormula tex="b \ge B" />, so
                every row inside that base tile transfers whole blocks—summing to optimal{' '}
                <MathFormula tex="O(1 + N^2/B)" /> misses across L1, L2, L3, and SSD simultaneously.
              </p>
              <p>
                Look at the concrete 4×4 Z-order (Morton) grid below the SVG to see why bit-interleaved storage pairs so
                naturally with quadrant recursion: cells 0–3, 4–7, 8–11, and 12–15 sit side by side in RAM rather than
                jumping by stride <MathFormula tex="N" />, eliminating row-stride TLB and cache conflicts. In real code,
                stopping recursion at a tiny compiler-friendly tile like <MathFormula tex="8 \times 8" /> or{' '}
                <MathFormula tex="16 \times 16" /> avoids call overhead while staying cache-oblivious for every larger
                tier.
              </p>
            </>
          ),
          references: [
            {
              label: 'Cache-Oblivious Algorithms',
              authors: 'Frigo, M., Leiserson, C. E., Prokop, H., & Ramachandran, S.',
              venue: 'Proceedings of the 40th IEEE Symposium on Foundations of Computer Science (FOCS), pp. 285–297',
              year: 1999,
            },
            {
              label: 'Cache-Oblivious Algorithms',
              authors: 'Prokop, H.',
              venue: 'Master’s Thesis, Massachusetts Institute of Technology (MIT)',
              year: 1999,
            },
          ],
        },
        {
          id: 'check-cache-oblivious-transpose',
          title: 'Diagnostic Check: Cache-Oblivious Transpose & Tall-Cache Threshold',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.2.1',
          fragments: 0,
          takeaway:
            'Recursive 4-quadrant transpose hits base tiles b = Θ(√M) inside cache M and requires Tall Cache M = Ω(B²) so b ≥ Ω(B) amortizes each row’s block transfer.',
          visual: (
            <CheckQuestion
              scenario="A high-performance numerical library replaces a naive row/column loop matrix transpose with recursive 4-quadrant divide-and-conquer transpose (without hardcoding L1, L2, or L3 sizes)."
              prompt="How does the recursive transpose achieve O(1 + N²/B) cache misses across every cache level simultaneously?"
              options={[
                {
                  id: 'a',
                  label: 'It probes CPUID cache parameters at startup and dynamically compiles blocked tile loops',
                  detail: 'Runtime hardware discovery sets explicit tile bounds before launching nested loops.',
                },
                {
                  id: 'b',
                  label: 'Recursion shrinks tiles to b = Θ(√M) fitting inside M, with M = Ω(B²) ensuring b ≥ Ω(B)',
                  detail: 'Each base quadrant stays resident while all b rows and columns are fully swapped.',
                },
                {
                  id: 'c',
                  label: 'Every quadrant recurses down to 1×1 elements so hardware prefetchers skip columns',
                  detail: 'Single-element base cases disable cache eviction across stride-N column accesses.',
                },
                {
                  id: 'd',
                  label: 'It converts column writes into a single sequential k-way merge pass of O(N/B) transfers',
                  detail: 'Matrix transpose is reduced to external sorting without touching 2D submatrices.',
                },
              ]}
              correctId="b"
              explanation="At every cache level (M_i, B_i), the recursive 4-quadrant call tree naturally reaches submatrices of side b = Θ(√M_i) where both b × b tiles fit simultaneously in M_i. Under the tall-cache assumption M_i = Ω(B_i²), b = Ω(B_i), so each row uses full B_i-element blocks and total misses across the entire matrix drop from Θ(N²) to O(1 + N²/B_i)."
            />
          ),
          notes: (
            <p>
              Keep your eye on how recursion shrinks subproblem dimensions relative to both{' '}
              <MathFormula tex="M" /> and <MathFormula tex="B" />. For any cache boundary, ask what tile side fits
              inside memory and why each row avoids wasting the rest of its transferred block.
            </p>
          ),
        },
      ],
    },
    {
      id: 'funnel-sort-and-veb-layout',
      number: '11.2.2',
      title: 'Cache-Oblivious k-Funnel Sort & Static van Emde Boas (vEB) Layout',
      depth: 'internals',
      summary:
        'Achieving optimal external-memory sorting and B-tree search I/Os without knowing M or B via recursive √k-mergers and height-halving static tree layouts.',
      prerequisites: ['Section 11.2.1 (Ideal-Cache model & Tall-Cache assumption)'],
      terms: [
        'k-Funnel Sort',
        'Static van Emde Boas (vEB) Layout',
        'Packed Memory Array (PMA)',
      ],
      slides: [
        {
          id: 'cache-oblivious-k-funnel-sort',
          title: 'Cache-Oblivious k-Funnel Sort (Prokop 1999)',
          subtitle:
            'Recursively composing √k-mergers linked by k^(3/2)-element Random-Access Memory (RAM) buffers hits optimal Θ((N/B) log_{M/B}(N/B)) Input/Output (I/O) transfers',
          tag: 'Internals · Cache-Oblivious Sorting',
          fragments: 2,
          takeaway:
            'Under Tall Cache M = Ω(B²), a k-merger fits in O(k²) space and drains k³ sorted items—so recursive N^(1/3)-Funnel Sort matches Aggarwal–Vitter sort(N) without knowing M or B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.45rem 0.7rem',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Plain-English k-Funnel Intuition:</strong> Instead of one
                flat heap touching all <strong className="mono">k</strong> input streams, a <strong>k-funnel</strong> is
                a tree of small <strong className="mono">√k</strong>-way mergers joined by circular RAM buffers. Example:
                a <strong>4-funnel</strong> uses 2 leaf 2-mergers feeding 2 buffers into 1 root 2-merger—draining{' '}
                <strong className="mono">4³ = 64</strong> sorted items with only <strong className="mono">O(4²)</strong>{' '}
                buffer space!
              </div>
              <FunnelSortDiagramSvg />
              <Derivation
                title="Space & I/O Optimality of Recursive k-Funnel Sort"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Recursive k-merger space S(k) and output capacity',
                    tex: 'S(k) = (\\sqrt{k} + 1) S(\\sqrt{k}) + 2k^2 = O(k^2), \\quad \\text{output capacity} = k^3 \\text{ elements}',
                    note: '√k leaf mergers each write into a buffer of size 2k^(3/2), totaling 2k² space for intermediate buffers.',
                  },
                  {
                    label: 'Anchor sub-funnel size inside cache M using Tall Cache',
                    tex: 'S(k) \\le cM \\implies k = \\Theta(\\sqrt{M}); \\quad M = \\Omega(B^2) \\implies k \\cdot B \\le M',
                    note: 'A k-merger of arity k = Θ(√M) fits completely in M while holding ≥ 1 block of size B per input stream.',
                  },
                  {
                    label: 'Verify total Funnel Sort I/O complexity',
                    tex: 'Q(N) = N^{1/3} Q(N^{2/3}) + O\\!\\left(\\frac{N}{B}\\log_{\\sqrt{M}} N^{1/3}\\right) = O\\!\\left(\\frac{N}{B}\\log_{M/B}\\!\\frac{N}{B}\\right)',
                    note: 'Since M = Ω(B²), log(M/B) ≥ ½ log M, so log_M N = Θ(log_{M/B}(N/B))—matching Aggarwal–Vitter!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Lazy Demand-Driven Buffer Fill</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When a root <MathFormula tex="\sqrt{k}" />-merger finds one of its input buffers empty, it
                      invokes the corresponding child <MathFormula tex="\sqrt{k}" />-merger to refill{' '}
                      <MathFormula tex="k^{3/2}" /> elements in one contiguous burst before resuming.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Split Input into N^(1/3) Chunks?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An <MathFormula tex="N^{1/3}" />-merger outputs <MathFormula tex="(N^{1/3})^3 = N" /> records
                      while needing only <MathFormula tex="O((N^{1/3})^2) = O(N^{2/3}) \ll N" /> auxiliary buffer memory!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                External merge sort in Section 11.1 matched the sorting lower bound by explicitly setting{' '}
                <MathFormula tex="k = M/B - 1" />. How can we hit that same optimal bound without knowing{' '}
                <MathFormula tex="M" /> or <MathFormula tex="B" />? If you try a naive binary merge sort, you lose the
                wide <MathFormula tex="\log_{M/B}" /> fan-in; if you try a flat <MathFormula tex="N^{1/3}" />-way heap,
                its stream pointers scatter wildly across cache.
              </p>
              <p>
                Prokop’s <strong>k-funnel</strong> builds a recursive tree of mergers whose fan-in shrinks by square
                roots: a <MathFormula tex="k" />-merger joins <MathFormula tex="\sqrt{k}" /> leaf{' '}
                <MathFormula tex="\sqrt{k}" />-mergers through circular buffers of size{' '}
                <MathFormula tex="2k^{3/2}" /> into one root <MathFormula tex="\sqrt{k}" />-merger. Follow the
                derivation steps: total buffer space solves to <MathFormula tex="S(k) = O(k^2)" />, yet draining the
                funnel produces <MathFormula tex="k^3" /> sorted items lazily on demand—filling each empty input buffer
                in one contiguous burst before the root resumes.
              </p>
              <p>
                For any unknown cache <MathFormula tex="(M, B)" />, look at the recursive sub-funnel of arity{' '}
                <MathFormula tex="k = \Theta(\sqrt{M})" />: it fits entirely inside <MathFormula tex="M" />, and tall
                cache (<MathFormula tex="M = \Omega(B^2)" />) guarantees <MathFormula tex="k \cdot B \le M" /> so every
                single one of its <MathFormula tex="k" /> input streams keeps a full block resident! Splitting{' '}
                <MathFormula tex="N" /> items into <MathFormula tex="N^{1/3}" /> chunks keeps top-level buffer space at{' '}
                <MathFormula tex="O(N^{2/3})" /> while matching Aggarwal–Vitter asymptotically.
              </p>
            </>
          ),
          references: [
            {
              label: 'Cache-Oblivious Algorithms',
              authors: 'Frigo, M., Leiserson, C. E., Prokop, H., & Ramachandran, S.',
              venue: 'Proceedings of the 40th IEEE Symposium on Foundations of Computer Science (FOCS), pp. 285–297',
              year: 1999,
            },
            {
              label: 'Cache-Oblivious Algorithms',
              authors: 'Prokop, H.',
              venue: 'Master’s Thesis, Massachusetts Institute of Technology (MIT)',
              year: 1999,
            },
          ],
        },
        {
          id: 'static-veb-tree-layout',
          title: 'Static van Emde Boas (vEB) Tree Memory Layout',
          subtitle:
            'Recursive height-halving packs Ω(log₂ B) binary tree hops per B-sized block—hitting O(log_B N) search I/Os',
          tag: 'Internals · Cache-Oblivious Search Trees',
          fragments: 2,
          takeaway:
            'Storing the top ⌈h/2⌉ subtree contiguously before its 2^⌈h/2⌉ bottom subtrees packs any subtree of size ≤ B into ≤ 2 blocks, yielding optimal O(log_B N) search I/Os without knowing B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--ok-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.45rem 0.7rem',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Concrete Height-4 Tree (N = 15 Nodes, Block B = 3):</strong>{' '}
                Split height 4 into top subtree <code className="mono">{'{0,1,2}'}</code> and 4 bottom subtrees{' '}
                <code className="mono">{'{3,7,8}'}</code>, <code className="mono">{'{4,9,10}'}</code>,{' '}
                <code className="mono">{'{5,11,12}'}</code>, <code className="mono">{'{6,13,14}'}</code>. Tracing path{' '}
                <strong className="mono">0 → 2 → 6 → 14</strong> touches <strong>3 blocks</strong> in BFS order{' '}
                (<code className="mono">[0,1,2] [3,4,5] [6,7,8] [9,10,11] [12,13,14]</code>), but only{' '}
                <strong>2 blocks</strong> in vEB order (<code className="mono">[0,1,2] [3,7,8] [4,9,10] [5,11,12] [6,13,14]</code>)!
              </div>
              <VebTreeLayoutSvg />
              <CodeWalkthrough
                title="Recursive Static van Emde Boas (vEB) Layout Builder"
                filename="veb_layout.c"
                language="c"
                code={VEB_LAYOUT_CODE}
                steps={[
                  {
                    title: 'Base case: single-node subtree',
                    lines: [2, 3, 4, 5],
                    explanation:
                      'When recursive height h <= 1, append the node directly at *cursor and advance the flat output array.',
                  },
                  {
                    title: 'Split tree height cleanly in half',
                    lines: [7, 8],
                    explanation:
                      'Divide total height h into h_top = h / 2 and h_bot = h - h_top (~√N nodes in the top subtree and ~√N bottom subtrees).',
                  },
                  {
                    title: 'Emit top subtree contiguously first',
                    lines: [10],
                    explanation:
                      'Recursively lay out the top subtree of height h_top so all upper search nodes sit tightly packed in memory.',
                  },
                  {
                    title: 'Emit each bottom subtree contiguously',
                    lines: [12, 13, 14, 15, 16],
                    explanation:
                      'Iterate left-to-right across the 2^h_top roots of height h_bot, packing each bottom subtree contiguously in turn.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. O(log_B N) Search Proof
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Stop conceptual recursion at the largest level whose subtrees have size{' '}
                      <MathFormula tex="\le B" /> (so subtree height <MathFormula tex="h_s \ge \frac{1}{2}\log_2 B" />).
                      Each contiguous subtree spans <MathFormula tex="\le 2" /> blocks, so a path of{' '}
                      <MathFormula tex="\log_2 N" /> hops crosses{' '}
                      <MathFormula tex="\le 2 \cdot \frac{\log_2 N}{\frac{1}{2}\log_2 B} = 4 \log_B N" /> blocks!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Dynamic Updates via Packed Memory Array (PMA)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Bender, Demaine &amp; Farach-Colton (2000) turned static <code>vEB</code> into dynamic{' '}
                      <strong>Cache-Oblivious B-Trees</strong> by placing leaves in a gapped{' '}
                      <strong>Packed Memory Array (PMA)</strong>, achieving amortized{' '}
                      <MathFormula tex="O(\log_B N)" /> inserts without knowing <MathFormula tex="B" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic B-tree achieves optimal <MathFormula tex="O(\log_B N)" /> searches by packing{' '}
                <MathFormula tex="B" /> keys into every node—which requires hardcoding <MathFormula tex="B" />. By
                contrast, storing a binary search tree in standard Breadth-First Search (BFS) heap order keeps the upper
                levels together, but doubles parent-to-child strides at every deeper level until almost every single
                comparison causes a cache miss (<MathFormula tex="\Theta(\log_2 N)" /> I/Os).
              </p>
              <p>
                Look at the concrete 15-node, height-4 example and walk through the C <code>build_veb</code> function
                line by line. At height <MathFormula tex="h" />, lines 7–8 cut the tree horizontally into a top subtree
                of height <MathFormula tex="h_{\text{top}} = \lfloor h/2 \rfloor" /> and{' '}
                <MathFormula tex="2^{h_{\text{top}}}" /> bottom subtrees of height{' '}
                <MathFormula tex="h_{\text{bot}} = h - h_{\text{top}}" />. Line 10 recursively packs the entire top
                triangle contiguously before lines 12–16 pack each bottom triangle in turn—keeping nodes{' '}
                <code>6</code> and <code>14</code> inside the very same block!
              </p>
              <p>
                For any unknown <MathFormula tex="B" />, focus conceptually on the recursion level where subtrees fit
                within <MathFormula tex="B" /> nodes (so subtree height is at least{' '}
                <MathFormula tex="\frac{1}{2}\log_2 B" />). Each contiguous subtree touches at most 2 blocks, giving{' '}
                <MathFormula tex="O(\log_2 N / \log_2 B) = O(\log_B N)" /> transfers. Note: this <em>memory layout</em>{' '}
                is distinct from the integer van Emde Boas priority queue; to handle dynamic inserts too, Bender,
                Demaine, and Farach-Colton place leaves inside a gapped Packed Memory Array (PMA).
              </p>
            </>
          ),
          references: [
            {
              label: 'Cache-Oblivious Algorithms',
              authors: 'Prokop, H.',
              venue: 'Master’s Thesis, Massachusetts Institute of Technology (MIT)',
              year: 1999,
            },
            {
              label: 'Cache-Oblivious B-Trees',
              authors: 'Bender, M. A., Demaine, E. D., & Farach-Colton, M.',
              venue: 'Proceedings of the 41st IEEE Symposium on Foundations of Computer Science (FOCS), pp. 399–409',
              year: 2000,
            },
          ],
        },
        {
          id: 'check-funnel-and-veb',
          title: 'Diagnostic Check: Funnel Sort Tall Cache & Static vEB Search',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.2.2',
          fragments: 0,
          takeaway:
            'Static van Emde Boas (vEB) recursive height-halving keeps every ≤ B-node subtree contiguous in memory, reducing search I/Os from O(log₂ N) to O(log_B N).',
          visual: (
            <CheckQuestion
              scenario="A read-only embedded dictionary stores N = 2²⁴ sorted keys inside a flat array queried across hardware targets with unknown cache-line and page sizes B. Switching from Breadth-First Search (BFS) order to static van Emde Boas (vEB) order cuts page misses by more than 4×."
              prompt="Why does the static vEB layout beat Breadth-First Search (BFS) order in Input/Output (I/O) transfers without hardcoding B?"
              options={[
                {
                  id: 'a',
                  label: 'Static vEB stores keys in a k-funnel circular buffer that sorts queries before searching',
                  detail: 'Batched funnel merging transforms every lookup into a linear sequential scan.',
                },
                {
                  id: 'b',
                  label: 'BFS level order wastes B slots on leaf pointers; vEB compresses keys into 1 block total',
                  detail: 'Recursive pointer compression guarantees O(1) cache misses regardless of N.',
                },
                {
                  id: 'c',
                  label: 'Static vEB places child nodes at stride N/B so hardware prefetchers load the full path',
                  detail: 'Fixed power-of-two strides trigger L1 stream prefetchers down the tree height.',
                },
                {
                  id: 'd',
                  label: 'Height-halving makes ≤ B-node subtrees contiguous, packing Θ(log₂ B) hops into ≤ 2 blocks',
                  detail: 'Every root-to-leaf query traverses at most O(log₂ N / log₂ B) = O(log_B N) blocks.',
                },
              ]}
              correctId="d"
              explanation="In Breadth-First Search (BFS) / Eytzinger array layout, parent-to-child strides double at every level, causing a cache miss on almost every step for Θ(log₂ N) I/Os. Recursive height-halving in the static van Emde Boas (vEB) layout ensures that at the recursion level where subtrees have size ≤ B (height ≥ ½ log₂ B), every subtree is contiguous in ≤ 2 blocks—yielding O(log_B N) I/Os for any unknown B."
            />
          ),
          notes: (
            <p>
              Compare how memory addresses jump as you step from parent to child along a root-to-leaf path. Ask how
              many consecutive binary decisions stay inside a single contiguous chunk of size{' '}
              <MathFormula tex="B" /> before a lookup must fetch another block.
            </p>
          ),
        },
      ],
    },
    {
      id: 'production-sota-and-external-io-lab',
      number: '11.2.3',
      title: 'Production Storage Engines, Cache-Oblivious Trade-Offs & Interactive Lab',
      depth: 'sota',
      summary:
        'When NVMe storage engines choose explicit (M, B) tuning (B-Trees, Log-Structured Merge-trees, O_DIRECT) vs. where cache-oblivious designs excel, followed by the interactive POE lab.',
      prerequisites: [
        'Section 11.1 (Aggarwal–Vitter (M, B) sorting & O_DIRECT)',
        'Section 11.2.1–11.2.2 (Ideal-Cache, Z-order transpose, Funnel Sort & static vEB)',
      ],
      terms: [
        'Log-Structured Merge-tree (LSM)',
        'Sorted String Table (SSTable)',
        'Morton / Z-Order Spatial Indexing',
      ],
      slides: [
        {
          id: 'sota-cache-aware-vs-oblivious',
          title: 'State of the Art: Explicit (M, B) Storage Engines vs. Cache-Oblivious Kernels',
          subtitle:
            'Why Non-Volatile Memory Express (NVMe) Solid-State Drive (SSD) databases tune explicit B-trees and Log-Structured Merge-trees (LSM) while Central Processing Unit (CPU) / Graphics Processing Unit (GPU) compute kernels embrace Z-order',
          tag: 'SOTA · Production Systems',
          fragments: 2,
          takeaway:
            'When (M, B) are known at the OS/SSD boundary, explicit k-way merges, B-trees, and LSM trees beat cache-oblivious code on constant factors; across multi-tier CPU/GPU caches, cache-oblivious layouts win.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Typical Block I/Os for Search & Out-of-Core Operations (N = 10⁹ Keys, B = 256 Keys/Page)"
                defaultScale="log"
                items={[
                  {
                    label: 'B+Tree Point Lookup (Cache-Aware B)',
                    sublabel: 'O(log_B N) — 4 page reads (often top 3 cached in Random-Access Memory (RAM)!)',
                    value: 4,
                    displayValue: '4 I/Os',
                    tone: 'ok',
                  },
                  {
                    label: 'Static van Emde Boas (vEB) Lookup (Cache-Oblivious)',
                    sublabel: 'O(log_B N) Input/Output (I/O) ops with ~2–4× constant overhead vs. B+Tree',
                    value: 10,
                    displayValue: '~10 I/Os',
                    tone: 'accent',
                  },
                  {
                    label: 'Breadth-First Search (BFS) Binary Tree (Cache-Unaware)',
                    sublabel: 'Θ(log₂ N) — misses almost every level beyond top of cache',
                    value: 25,
                    displayValue: '~25 I/Os',
                    tone: 'warn',
                  },
                  {
                    label: 'Linked-List Pointer Chase (Worst Case)',
                    sublabel: 'Θ(N) random block fetches when N ≫ M',
                    value: 10000,
                    displayValue: 'O(N) stall!',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: Log-Structured Merge-tree (LSM) engines batch writes sequentially into Sorted String Tables (SSTables) at O((1/B) log_T N) amortized I/Os per insert."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Where Cache-Aware (M, B) Rules Storage
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      On NVMe Solid-State Drives (SSDs), <strong>B+Trees</strong> (PostgreSQL/InnoDB),{' '}
                      <strong>Log-Structured Merge-trees (LSM)</strong> with <strong>Sorted String Tables (SSTables)</strong>{' '}
                      (RocksDB), and out-of-core engines (DuckDB) know <MathFormula tex="(M, B)" /> and pair{' '}
                      <code>O_DIRECT</code> (Direct I/O) + Single Instruction, Multiple Data (SIMD) radix runs for minimal
                      constant overhead.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Where Cache-Oblivious Rules Compute &amp; Spatial Data
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Across heterogeneous L1/L2/L3 CPU caches and Graphics Processing Unit (GPU) memory,{' '}
                      <strong>Morton / Z-order</strong> curves power 2D/3D GPU textures and spatial indexes (Parquet /
                      Delta Lake Z-ordering), while recursive blocking drives the{' '}
                      <strong>Fastest Fourier Transform in the West (FFTW)</strong> and Basic Linear Algebra Subprograms
                      (BLAS) matrix kernels.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the log-scale chart comparing search cost on <MathFormula tex="N = 10^9" /> keys with{' '}
                <MathFormula tex="B = 256" /> keys per page. Both the cache-aware B+Tree (4 I/Os) and the
                cache-oblivious static vEB tree (~10 I/Os) scale logarithmically in base <MathFormula tex="B" />,
                dramatically outperforming BFS binary trees (~25 I/Os) and completely avoiding the catastrophic{' '}
                <MathFormula tex="\Theta(N)" /> collapse of linked-list pointer chasing.
              </p>
              <p>
                That constant-factor gap (~2–4×) explains how real systems divide the territory. When an engine owns a
                dominant, known storage boundary—like PostgreSQL, InnoDB, RocksDB, or DuckDB sitting over NVMe SSDs—it
                chooses explicit <MathFormula tex="(M, B)" /> tuning: B+Trees, LSM trees with Sorted String Tables
                (SSTables), <code>O_DIRECT</code>, and SIMD-friendly flat buffers. When a single library must run fast
                across changing L1/L2/L3 CPU caches, GPUs, or lakehouse object stores (Parquet / Delta Lake Z-ordering,
                FFTW, BLAS), cache-oblivious recursion and Morton curves shine.
              </p>
              <Callout kind="research" title="B^ε-Trees & Fractal Trees: Bridging B-Trees and LSM">
                Brodal &amp; Fagerberg’s write-optimized B^ε-tree allocates an internal buffer of size{' '}
                <MathFormula tex="B - B^\varepsilon" /> per node, achieving{' '}
                <MathFormula tex="O(\frac{1}{B^{1-\varepsilon}}\log_B N)" /> amortized write I/Os—explaining the
                continuum between read-optimized B+Trees (<MathFormula tex="\varepsilon = 1" />) and write-optimized
                LSM trees (<MathFormula tex="\varepsilon \to 0" />).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Cache-Oblivious Algorithms',
              authors: 'Frigo, M., Leiserson, C. E., Prokop, H., & Ramachandran, S.',
              venue: 'Proceedings of the 40th IEEE Symposium on Foundations of Computer Science (FOCS), pp. 285–297',
              year: 1999,
            },
            {
              label: 'Cache-Oblivious B-Trees',
              authors: 'Bender, M. A., Demaine, E. D., & Farach-Colton, M.',
              venue: 'Proceedings of the 41st IEEE Symposium on Foundations of Computer Science (FOCS), pp. 399–409',
              year: 2000,
            },
          ],
        },
        {
          id: 'external-memory-io-lab',
          title: 'Interactive Lab: External-Memory (M, B) Sorting & Cache-Oblivious Layouts',
          subtitle:
            'Predict → Observe → Explain (POE) across k-way merge passes, Replacement Selection, O_DIRECT, Z-order transpose, k-Funnels, and static vEB trees',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through concrete (M, B) merge budgets, snowplow frozen-key splits, Z-order tiles, tall-cache k-funnels, and vEB block traces cements both external-memory and cache-oblivious bounds.',
          visual: <ExternalMemoryIoLab />,
          notes: (
            <p>
              1. Pick a preset in <strong>Mode A ((M, B) Sorting &amp; I/O)</strong> and stay on{' '}
              <strong>Step 0 (Predict)</strong> to lock in an answer before revealing costs. 2. Advance to{' '}
              <strong>Step 1 (Observe Trace)</strong> to inspect the exact I/O bars or snowplow trace, then read{' '}
              <strong>Step 2 (Explain)</strong> to verify the formula. 3. Switch to{' '}
              <strong>Mode B (Cache-Oblivious &amp; vEB)</strong> and test transpose, funnel tall-cache, and the 15-node
              vEB tree layout.
            </p>
          ),
        },
        {
          id: 'check-sota-external-vs-oblivious',
          title: 'Diagnostic Check: Cache-Aware (M, B) vs. Cache-Oblivious Engineering',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.2.3',
          fragments: 0,
          takeaway:
            'Although Funnel Sort and k-way External Merge Sort share the Θ((N/B) log_{M/B}(N/B)) bound, production NVMe sorters favor explicit (M, B) + O_DIRECT for lower constant factors and SIMD control.',
          visual: (
            <CheckQuestion
              scenario="An infrastructure team benchmarks a 10 TiB sort engine on dedicated Non-Volatile Memory Express (NVMe) Solid-State Drives (SSDs) with fixed Random-Access Memory (RAM) M = 64 GiB and block size B = 1 MiB, comparing an explicit k-way External Merge Sort against a recursive cache-oblivious k-Funnel Sort."
              prompt="Given identical Θ((N/B) log_{M/B}(N/B)) asymptotic Input/Output (I/O) transfers, why do production database engines prefer explicit (M, B) k-way merge sort with Direct I/O (O_DIRECT)?"
              options={[
                {
                  id: 'a',
                  label: 'Funnel Sort violates the Aggarwal–Vitter bound whenever M exceeds B² on NVMe drives',
                  detail: 'Tall-cache layouts only work on CPU L1 caches and fail on 4 KiB storage devices.',
                },
                {
                  id: 'b',
                  label: 'Known (M, B) enables Single Instruction, Multiple Data (SIMD) runs, async Direct Memory Access (DMA), and zero-copy O_DIRECT',
                  detail: 'Explicit fan-in avoids intermediate k^(3/2) funnel buffer copies and pointer recursion.',
                },
                {
                  id: 'c',
                  label: 'Explicit k-way merge reduces asymptotic I/Os from log_{M/B}(N/B) down to O(N/B)',
                  detail: 'Knowing exact memory size eliminates all logarithmic merge passes on large inputs.',
                },
                {
                  id: 'd',
                  label: 'Cache-oblivious sorting requires Operating System (OS) page caching and cannot use RAM',
                  detail: 'Funnel buffers rely on kernel page-table faults rather than heap allocations.',
                },
              ]}
              correctId="b"
              explanation="Both k-way External Merge Sort and Funnel Sort achieve optimal Θ((N/B) log_{M/B}(N/B)) I/Os asymptotically (under M = Ω(B²)). However, on dedicated storage hardware where M and B are explicitly known, production engines use explicit (M, B) k-way merge with O_DIRECT and async DMA double-buffering because flat SIMD-accelerated run sorting and a single loser-tree merge avoid Funnel Sort's extra intermediate buffer copies and recursive call overhead."
            />
          ),
          notes: (
            <p>
              Remember that the question states both algorithms already tie on big-<MathFormula tex="\Theta" /> I/O
              count. Focus on the practical engineering constants—buffer copies, memory alignment, vectorization, and
              async storage queues—when deciding which design wins on dedicated NVMe hardware.
            </p>
          ),
        },
      ],
    },
  ],
};
