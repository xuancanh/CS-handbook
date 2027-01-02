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

export function CacheLineAndSimdSvg() {
  const cols = [0, 1, 2, 3, 4, 5, 6, 7];
  const cellW = 54;
  const cellX0 = 36;

  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Diagram comparing a 64-byte L1 cache line holding 16 4-byte floats, contiguous row-major reads filling an 8-lane AVX2 SIMD register, and strided column-major reads wasting 93.75 percent of each fetched line"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="232"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Self-Contained Hardware Refresher: 64-Byte Cache Line, Row-Major Layout &amp; SIMD Lanes
      </text>

      {/* Top row: 64B cache line */}
      <text x="36" y="54" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
        One 64-Byte L1/L2 Cache Line = 16 floats (4B each) or 8 doubles (8B each) — fetched together on ANY miss
      </text>
      {cols.map((k) => {
        const x = cellX0 + k * (cellW + 4);
        return (
          <g key={`cl-${k}`}>
            <rect
              x={x}
              y={62}
              width={cellW}
              height={32}
              rx={5}
              fill="var(--ok-soft)"
              stroke="var(--ok)"
              strokeWidth="1.3"
            />
            <text
              x={x + cellW / 2}
              y={81}
              textAnchor="middle"
              fontSize="8.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              A[0][{k}]
            </text>
          </g>
        );
      })}
      <rect
        x={cellX0 + 8 * (cellW + 4)}
        y={62}
        width={304}
        height={32}
        rx={5}
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.3"
      />
      <text
        x={cellX0 + 8 * (cellW + 4) + 152}
        y={81}
        textAnchor="middle"
        fontSize="8.6"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        A[0][8] .. A[0][15]  (bytes 32..63)
      </text>

      {/* Bracket for AVX2 256-bit SIMD */}
      <path
        d="M 36 100 L 36 108 L 496 108 L 496 100"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.8"
      />
      <rect
        x="156"
        y="112"
        width="220"
        height="22"
        rx="6"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="1.2"
      />
      <text
        x="266"
        y="126.5"
        textAnchor="middle"
        fontSize="8.4"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--purple)"
      >
        1 AVX2 SIMD Load = 8 floats (256-bit)
      </text>

      {/* Bottom 2 comparison boxes */}
      <rect
        x="36"
        y="148"
        width="374"
        height="76"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.4"
      />
      <text x="52" y="168" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Row-Major Inner Loop: A[i][j]  (stride +4 bytes)
      </text>
      <text x="52" y="187" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 miss loads 16 floats → next 15 reads are L1 hits!
      </text>
      <text x="52" y="206" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Contiguous bytes → single SIMD vector load instruction
      </text>

      <rect
        x="430"
        y="148"
        width="374"
        height="76"
        rx="8"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.4"
      />
      <text x="446" y="168" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Column-Major Inner Loop: A[j][i]  (stride +N*4 bytes)
      </text>
      <text x="446" y="187" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Uses 4B, discards 60B (93.75% bandwidth wasted!)
      </text>
      <text x="446" y="206" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Non-contiguous → blocks simple SIMD (needs slow gather)
      </text>
    </svg>
  );
}

export function CanonicalLoopFormSvg() {
  const blocks = [
    {
      title: 'Preheader',
      sub: 'Single entry -> Header',
      detail: 'Hoisted LICM + SCEV init',
      x: 24,
      y: 108,
      w: 164,
      tone: 'accent' as const,
    },
    {
      title: 'Loop Header',
      sub: 'Dom(all body) + φ(i)',
      detail: 'Condition: i < N ?',
      x: 240,
      y: 108,
      w: 170,
      tone: 'purple' as const,
    },
    {
      title: 'Loop Body',
      sub: 'Compute A[i]',
      detail: 'Uses basic/derived IVs',
      x: 462,
      y: 52,
      w: 164,
      tone: 'teal' as const,
    },
    {
      title: 'Single Latch',
      sub: 'i_next = i + 1',
      detail: 'Unique backedge -> Header',
      x: 462,
      y: 164,
      w: 164,
      tone: 'ok' as const,
    },
    {
      title: 'Dedicated Exit',
      sub: 'LCSSA φ(result)',
      detail: 'Only pred(s) inside loop',
      x: 676,
      y: 108,
      w: 142,
      tone: 'warn' as const,
    },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
  };

  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Canonical LLVM LoopSimplify normal form showing a single Preheader entering the Loop Header, flowing through the Loop Body to a Single Latch with a unique backedge to Header, and exiting via a Dedicated Exit block"
    >
      <defs>
        <marker
          id="comp08-canon-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker
          id="comp08-back-arr"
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
        x="8"
        y="8"
        width="824"
        height="262"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        LoopSimplify Normal Form: Preheader, Header, Latch &amp; Exit
      </text>

      {/* Preheader -> Header */}
      <line
        x1="188"
        y1="146"
        x2="236"
        y2="146"
        stroke="var(--text-muted)"
        strokeWidth="1.8"
        markerEnd="url(#comp08-canon-arr)"
      />
      {/* Header -> Body */}
      <path
        d="M 410 132 L 436 132 L 436 90 L 458 90"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.8"
        markerEnd="url(#comp08-canon-arr)"
      />
      {/* Body -> Latch */}
      <line
        x1="544"
        y1="128"
        x2="544"
        y2="160"
        stroke="var(--text-muted)"
        strokeWidth="1.8"
        markerEnd="url(#comp08-canon-arr)"
      />
      {/* Latch -> Header backedge */}
      <path
        d="M 462 202 L 325 202 L 325 186"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2"
        strokeDasharray="5 3"
        markerEnd="url(#comp08-back-arr)"
      />
      <rect
        x="340"
        y="210"
        width="112"
        height="20"
        rx="6"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.1"
      />
      <text
        x="396"
        y="223"
        textAnchor="middle"
        fontSize="8.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        unique backedge
      </text>

      {/* Header -> Dedicated Exit (overhead route) */}
      <path
        d="M 325 108 L 325 42 L 747 42 L 747 104"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="1.8"
        markerEnd="url(#comp08-canon-arr)"
      />
      <text
        x="686"
        y="34"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--warn)"
      >
        exit edge (i == N)
      </text>

      {blocks.map((b) => {
        const p = palette[b.tone];
        const cx = b.x + b.w / 2;
        return (
          <g key={b.title}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={76}
              rx={8}
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.6"
            />
            <text
              x={cx}
              y={b.y + 22}
              textAnchor="middle"
              fontSize="10.4"
              fontWeight="700"
              fill="var(--text)"
            >
              {b.title}
            </text>
            <text
              x={cx}
              y={b.y + 41}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={p.stroke}
            >
              {b.sub}
            </text>
            <text
              x={cx}
              y={b.y + 60}
              textAnchor="middle"
              fontSize="8.2"
              fill="var(--text-secondary)"
            >
              {b.detail}
            </text>
          </g>
        );
      })}

      <text
        x="420"
        y="254"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Invariant: Preheader dominates Header; Latch is the sole predecessor across the backedge
      </text>
    </svg>
  );
}

export function IterationSpaceLatticeSvg() {
  return (
    <svg
      viewBox="0 0 840 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-dimensional integer iteration space Z^2 showing Read-After-Write loop-carried dependence arrow with distance vector (1, -1) and direction vector (<, >)"
    >
      <defs>
        <marker
          id="comp08-dep-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker
          id="comp08-war-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="254"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        2D Iteration Space ℤ² &amp; Lexicographic Dependence Vectors
      </text>

      {/* Left panel: 3x3 lattice */}
      <rect
        x="24"
        y="44"
        width="360"
        height="202"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="40" y="64" fontSize="9.4" fontWeight="700" fill="var(--text-muted)">
        A[i][j] = A[i-1][j+1] + 1  (i=1..3, j=0..2)
      </text>

      {/* Column labels */}
      {[0, 1, 2].map((j) => (
        <text
          key={`lj-${j}`}
          x={114 + j * 88}
          y={86}
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          j={j}
        </text>
      ))}
      {/* Row labels */}
      {[1, 2, 3].map((i, rIdx) => (
        <text
          key={`li-${i}`}
          x={56}
          y={118 + rIdx * 48}
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          i={i}
        </text>
      ))}

      {[1, 2, 3].map((i, rIdx) =>
        [0, 1, 2].map((j) => {
          const cx = 114 + j * 88;
          const cy = 114 + rIdx * 48;
          const isSrc = i === 1 && j === 2;
          const isSink = i === 2 && j === 1;
          const isNext = i === 3 && j === 0;
          return (
            <g key={`pt-${i}-${j}`}>
              <circle
                cx={cx}
                cy={cy}
                r="16"
                fill={
                  isSrc
                    ? 'var(--ok-soft)'
                    : isSink
                    ? 'var(--accent-soft)'
                    : isNext
                    ? 'var(--teal-soft)'
                    : 'var(--bg-elevated)'
                }
                stroke={
                  isSrc
                    ? 'var(--ok)'
                    : isSink
                    ? 'var(--accent)'
                    : isNext
                    ? 'var(--teal)'
                    : 'var(--border-strong)'
                }
                strokeWidth="1.5"
              />
              <text
                x={cx}
                y={cy + 3.5}
                textAnchor="middle"
                fontSize="8.6"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                {i},{j}
              </text>
            </g>
          );
        }),
      )}

      {/* Arrow (1,2) -> (2,1) */}
      <line
        x1="276"
        y1="124"
        x2="216"
        y2="152"
        stroke="var(--warn)"
        strokeWidth="2.2"
        markerEnd="url(#comp08-dep-arr)"
      />
      {/* Arrow (2,1) -> (3,0) */}
      <line
        x1="188"
        y1="172"
        x2="128"
        y2="200"
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#comp08-war-arr)"
      />
      <rect
        x="220"
        y="124"
        width="74"
        height="19"
        rx="5"
        fill="var(--bg-elevated)"
        stroke="var(--warn)"
      />
      <text
        x="257"
        y="137"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--warn)"
      >
        d=(1,-1)
      </text>

      {/* Right panel: Formal properties */}
      <rect
        x="400"
        y="44"
        width="416"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="416" y="66" fontSize="10" fontWeight="700" fill="var(--text)">
        Three Bernstein Dependence Hazards + Distance / Direction
      </text>

      {[
        {
          title: 'RAW (True / Flow)',
          desc: 'Write(i) then Read(j): must preserve order!',
          tone: 'var(--warn)',
          bg: 'var(--warn-soft)',
          y: 80,
        },
        {
          title: 'WAR (Anti) & WAW (Output)',
          desc: 'Name-reuse hazards: removable via privatization/renaming',
          tone: 'var(--teal)',
          bg: 'var(--teal-soft)',
          y: 132,
        },
        {
          title: 'Lexicographic Invariant',
          desc: 'd = j - i = (1, -1) -> dir (<, >): d ≻ 0 iff valid!',
          tone: 'var(--accent)',
          bg: 'var(--accent-soft)',
          y: 184,
        },
      ].map((card) => (
        <g key={card.title}>
          <rect
            x="416"
            y={card.y}
            width="384"
            height="44"
            rx="7"
            fill={card.bg}
            stroke={card.tone}
            strokeWidth="1.3"
          />
          <text x="428" y={card.y + 18} fontSize="9.4" fontWeight="700" fill={card.tone}>
            {card.title}
          </text>
          <text
            x="428"
            y={card.y + 34}
            fontSize="8.6"
            fontFamily="var(--font-mono)"
            fill="var(--text-secondary)"
          >
            {card.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const loopNormalFormAndDependenceAnalysisTopic: Topic = {
  id: 'loop-normal-form-and-dependence',
  number: '5.1',
  title: 'Canonical Loops, Dependence Analysis & Affine Theory',
  summary:
    'Start from a 10–30× matrix-sum mystery with self-contained cache-line and SIMD definitions, normalize Control-Flow Graph (CFG) loops into canonical preheader/header/latch form, trace induction variables and L1 cache stride thrashing, formalize loop-carried RAW/WAR/WAW dependences over Z^d with a worked 4×4 grid, and verify loop transformations with GCD, Banerjee, and unimodular matrix invariants.',
  status: 'ready',
  sections: [
    {
      id: 'canonical-loops-and-cache-strides',
      number: '5.1.1',
      title: 'Canonical Loop Form, Induction Variables & Cache Stride Intuition',
      depth: 'concept',
      summary:
        'See why two loops performing identical math run 10–30× apart, learn cache-line and SIMD basics inline, normalize arbitrary backedges into single-preheader/single-latch canonical loops, separate basic vs. derived induction variables, and observe how row-major vs. column-major strides trigger L1 cache thrashing.',
      prerequisites: [
        'Chapter 4 (comp-02-ssa-opt: SSA IR, Dominator Trees & LICM); cache lines, row-major memory layout, and SIMD lanes are defined inline below.',
      ],
      terms: [
        '64-Byte Cache Line & Spatial Locality',
        'Row-Major vs. Column-Major & SIMD Lanes',
        'Canonical Loop Normal Form',
        'Preheader, Header, Latch, Backedge & LCSSA',
        'Trip Count & Basic / Derived Induction Variables',
        'Stride-N Access & Thrashing',
      ],
      slides: [
        {
          id: 'motivating-problem-cache-and-simd-primer',
          title: 'Why Loop Order Matters: 10-30x Speedups, Cache Lines & SIMD Lanes',
          subtitle:
            'Two identical matrix sums run vastly differently on real CPUs—explained from first principles with zero external lookup',
          tag: 'Concept · Motivating Problem & Hardware Primer',
          fragments: 2,
          takeaway:
            'CPUs fetch 64-byte cache lines (16 floats) at a time and execute 8- or 16-wide SIMD instructions on contiguous bytes—so matching inner-loop order to memory layout yields 10–30× speedups.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CacheLineAndSimdSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Memory Hierarchy &amp; Cache Lines</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      DRAM takes <strong>~200+ cycles</strong> to read. Fast on-chip SRAM caches bridge
                      that gap: <strong>L1d</strong> (~32 KiB, ~4 cycles) and <strong>L2</strong>{' '}
                      (~256 KiB–1 MiB, ~12–14 cycles). Hardware never loads one 4-byte{' '}
                      <code>float</code> alone—it fetches an aligned <strong>64-byte cache line</strong>{' '}
                      (16 <code>float</code>s or 8 <code>double</code>s). Reading adjacent elements
                      in that line is called <strong>spatial locality</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Row-Major vs. Column-Major &amp; SIMD
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      C, C++, and Rust store 2D arrays <strong>row-major</strong>: elements of the
                      same row (<code>A[i][0], A[i][1], ...</code>) sit side by side. Fortran and
                      MATLAB store <strong>column-major</strong> (<code>A[0][j], A[1][j], ...</code>).
                      Modern <strong>SIMD</strong> (Single Instruction, Multiple Data) registers—such
                      as 256-bit AVX2 (8 <code>float</code>s) or 512-bit AVX-512 (16 <code>float</code>s)—load
                      adjacent elements in one instruction, making unit-stride loops 10–30× faster!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you sum every element of a <code>4096 × 4096</code> matrix of 4-byte{' '}
                <code>float</code>s (<code>64 MiB</code> total—much bigger than L1d and L2 caches):
              </p>
              <ul>
                <li>
                  Loop A puts row <code>i</code> outside and column <code>j</code> inside:{' '}
                  <code>sum += A[i][j]</code>. It performs 16.7 million additions, misses L1 once
                  per 16 elements (1.05M misses), and runs at full memory + SIMD speed.
                </li>
                <li>
                  Loop B simply swaps those two lines: <code>sum += A[j][i]</code>. It performs the
                  <em>exact same</em> 16.7 million additions, yet jumps <code>4096 × 4 = 16 KiB</code>{' '}
                  on every inner step—triggering ~16.7M cache misses, defeating the hardware
                  prefetcher, and running <strong>10–30× slower</strong>!
                </li>
              </ul>
              <p>
                This entire chapter teaches how a compiler answers two questions:{' '}
                <strong>(1) Is transforming a loop mathematically legal</strong> (will it produce the
                exact same answer for every input)? and{' '}
                <strong>(2) Which transformation maximizes cache reuse and SIMD/thread parallelism?</strong>
              </p>
            </>
          ),
          terms: ['64-Byte Cache Line & Spatial Locality', 'Row-Major vs. Column-Major & SIMD Lanes'],
        },
        {
          id: 'canonical-loop-normal-form',
          title: 'Canonical Loop Normal Form: Preheader, Header, Latch & Dedicated Exits',
          subtitle:
            'Why middle-end loop optimizers normalize raw Control-Flow Graphs first, plus a plain-English vocabulary primer',
          tag: 'Concept · Loop Normalization',
          fragments: 2,
          takeaway:
            'Canonical loop form guarantees a unique Preheader (safe target for LICM hoisting), a single Header dominating all loop blocks, a single Latch backedge, Dedicated Exits, and LCSSA phi nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <CanonicalLoopFormSvg />
              <div
                className="panel-box"
                style={{ padding: '0.55rem 0.8rem', background: 'var(--bg-subtle)' }}
              >
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Plain-English Loop Vocabulary Primer (Every Term Used in This Chapter)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.32rem 1rem',
                    fontSize: '0.77rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.4,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>Preheader:</strong> Synthetic block outside the loop merging all
                    outside entries into one landing pad for hoisted setup code.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Loop Header:</strong> Single entry block inside the loop; dominates
                    every other loop block and holds loop-carried <code>φ</code> nodes.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Latch:</strong> Single block at the end of the body that updates the
                    counter and branches back to the Header.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Backedge:</strong> The edge <code>Latch → Header</code> where{' '}
                    <code>Header</code> dominates <code>Latch</code> (defines the natural loop).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Dedicated Exit:</strong> Outside block entered <em>only</em> from inside
                    the loop (no outside siblings jumping straight into it).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Loop-Closed SSA (LCSSA) &amp; Trip Count:</strong> Trivial 1-input{' '}
                    <code>φ</code> at every exit isolating loop-live values; <em>trip count</em> is
                    total body executions (e.g. <code>N</code> for <code>0..N-1</code>).
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Preheader &amp; Single-Latch Invariants</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If two outside branches jump into a loop Header, hoisting loop-invariant setup
                      (like <code>stride = N * 4</code>) has no single safe home. Inserting a{' '}
                      <strong>Preheader</strong> merges them into one block; merging multiple
                      backedges into one <strong>Latch</strong> ensures one counter update per trip.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Dedicated Exits &amp; LCSSA Form
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If an exit block also receives an outside branch, rewriting a loop-live value
                      breaks the outside branch. A <strong>Dedicated Exit</strong> separates them,
                      and <strong>LCSSA</strong> places a single-arg <code>φ(result)</code> there so
                      every use outside the loop reads from the exit <code>φ</code>, not the body.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram above from left to right. Remember from Chapter 4 that a
                block <strong>dominates</strong> another block if every path from function entry must
                pass through it first.
              </p>
              <ul>
                <li>
                  <strong>Preheader (blue):</strong> Before entering the loop, every outside caller
                  (say, a fast-path check and a slow-path check) is redirected here. That means any
                  loop-invariant computation hoisted by <strong>LICM</strong> (Loop-Invariant Code
                  Motion) runs exactly once before iteration 0—with zero code duplication.
                </li>
                <li>
                  <strong>Loop Header (purple):</strong> Tests <code>i &lt; N</code> and merges{' '}
                  <code>i</code> from the Preheader (initial <code>0</code>) and from the Latch
                  (updated <code>i_next</code>) using an SSA <code>φ</code> node.
                </li>
                <li>
                  <strong>Loop Body (teal) &amp; Single Latch (green):</strong> Notice the dashed
                  green arrow labeled <code>unique backedge</code>. Having exactly one Latch lets
                  passes compute the loop&apos;s <strong>trip count</strong> cleanly from one
                  increment instruction (<code>i_next = i + 1</code>).
                </li>
                <li>
                  <strong>Dedicated Exit (amber):</strong> When <code>i == N</code>, control jumps
                  along the top amber edge. Because no external path also jumps to this block,
                  placing an LCSSA <code>φ</code> node here keeps all outside references to loop
                  results cleanly decoupled whenever the loop is unrolled, peeled, or vectorized.
                </li>
              </ul>
              <Callout kind="invariant" title="LoopSimplify Runs Before Every Loop Pass">
                Both LLVM (<code>LoopSimplify</code> + <code>LCSSA</code>) and GCC enforce this
                exact shape before Scalar Evolution (<code>SCEV</code>), unrolling, tiling, or
                vectorization.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Optimizing Compilers for Modern Architectures',
              authors: 'Allen, R. & Kennedy, K.',
              venue: 'Morgan Kaufmann',
              year: 2001,
              note: 'Chapters 1–2 establish natural loops, preheaders, and dependence foundations.',
            },
          ],
          terms: ['Canonical Loop Normal Form', 'Preheader, Header, Latch, Backedge & LCSSA'],
        },
        {
          id: 'induction-vars-and-cache-strides',
          title: 'Basic vs. Derived Induction Variables & Stride-N Cache Thrashing',
          subtitle:
            'Tracing a concrete 4×4 matrix in row-major memory to see how inner-loop address stride governs L1 data cache miss rates',
          tag: 'Concept · Memory Stride Intuition',
          fragments: 2,
          takeaway:
            'A Basic Induction Variable increments by a constant step (i += 1); a Derived IV computes affine addresses like base + (j * N + i) * 4, where stride-N column walks thrash 64-byte L1 cache lines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <MetricChart
                title="4096×4096 float32 Matrix Sum on 64B L1 Cache Lines (16 floats / line)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Row-major walk: A[i][j] (derived IV stride = +4 bytes)',
                    sublabel: '16 consecutive reads hit the exact same 64B line (6.25% miss rate)',
                    value: 1,
                    displayValue: '1.0M misses (1.0x)',
                    tone: 'ok',
                  },
                  {
                    label: 'Column-major walk: A[j][i] (derived IV stride = +16 KiB)',
                    sublabel: 'Every inner step jumps 256 cache lines; 32 KiB L1 evicts before reuse',
                    value: 16,
                    displayValue: '16.0M misses (16x!)',
                    tone: 'danger',
                  },
                ]}
                footnote="When N = 4096 is a power of two, stride 16 KiB maps every row to the same L1 cache set (set-associative conflict thrashing)."
              />
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.78rem', background: 'var(--bg-subtle)' }}
              >
                <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
                  Tiny 4×4 Row-Major Byte-Offset Trace (4-byte ints, base = 0, total = 64B)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.4rem 1rem',
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  <div style={{ minWidth: 0, color: 'var(--ok)' }}>
                    <strong>Row inner A[i][j] (Stride-1 / +4B):</strong> 0, 4, 8, 12 | 16, 20, 24, 28
                  </div>
                  <div style={{ minWidth: 0, color: 'var(--danger)' }}>
                    <strong>Col inner A[j][i] (Stride-N / +16B):</strong> 0, 16, 32, 48 | 4, 20, 36, 52
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Basic vs. Derived Induction Variables</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <code>for (i = 0; i &lt; 4; i++)</code> (trip count = 4), <code>i</code> is
                      a <strong>Basic Induction Variable (BIV)</strong> updated solely by{' '}
                      <code>i = i + 1</code>. Any linear formula{' '}
                      <code>p = base + c₁·i + c₀</code> is a <strong>Derived IV</strong> whose byte
                      jump per iteration is its <strong>stride</strong> <code>c₁</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Stride-N Access Kills Performance
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Stride-N</strong> access jumps <code>N</code> elements between
                      consecutive iterations. In a <code>4096×4096</code> row-major array,{' '}
                      <code>A[j][i]</code> jumps <code>16,384 B</code> per inner step—crossing a{' '}
                      4 KiB virtual-memory page each time (causing both L1 cache misses and TLB
                      page-table lookup misses!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two bar items in the chart above and verify the arithmetic yourself:
              </p>
              <ul>
                <li>
                  Total elements in a <code>4096 × 4096</code> matrix ={' '}
                  <code>16,777,216</code> floats (<code>64 MiB</code>).
                </li>
                <li>
                  Because one 64-byte cache line holds <code>64 / 4 = 16</code> consecutive{' '}
                  <code>float</code>s, walking row-by-row (<code>A[i][j]</code>, stride{' '}
                  <code>+4B</code>) needs <code>16,777,216 / 16 = 1,048,576 ≈ 1.0M</code> cache-line
                  fetches—a <strong>6.25% miss rate</strong> (15 hits for every 1 miss!).
                </li>
                <li>
                  Walking column-by-column (<code>A[j][i]</code>, stride <code>+16 KiB</code>)
                  touches a completely different cache line on every single inner step. Since 4096
                  rows × 64B = 256 KiB exceeds the 32 KiB L1d cache, line 0 is evicted long before
                  column <code>i = 1</code> comes back for <code>A[0][1]</code>—yielding{' '}
                  <strong>~16.0M misses (16× worse)</strong>.
                </li>
              </ul>
              <p>
                Notice how compilers spot this purely from the <strong>Derived IV</strong>:{' '}
                <code>&amp;A[j][i] = base + (j * N + i) * 4</code>. When <code>j</code> is the inner
                loop variable, the coefficient of <code>j</code> is <code>4 * N</code> bytes—telling
                the optimizer immediately that inner stride is <code>N</code> instead of <code>1</code>!
              </p>
            </>
          ),
          terms: ['Trip Count & Basic / Derived Induction Variables', 'Stride-N Access & Thrashing'],
        },
        {
          id: 'check-ch5-1-1',
          title: 'Diagnostic Check: Canonical Loop Form & Stride-N Cache Effects',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'A dedicated Preheader gives LICM a single dominating landing pad outside the loop, while matching the inner loop IV to unit memory stride preserves 64B cache-line spatial locality.',
          visual: (
            <CheckQuestion
              scenario="A compiler middle-end tries to hoist `stride = N * 4` out of a C loop `for (j = 0; j < N; j++) sum += A[j * N + i];` where `A` is row-major `float[N][N]` and the loop header currently has two outside incoming branches (fast-path and slow-path)."
              prompt="Which two facts govern canonical normalization and memory efficiency here?"
              options={[
                {
                  id: 'a',
                  label: 'LICM can hoist directly into the Latch, and `j * N + i` already achieves 100% cache-line reuse',
                  detail: 'Storing hoisted constants in the Latch keeps them inside the loop body.',
                },
                {
                  id: 'b',
                  label: 'LoopSimplify inserts a single Preheader for hoisting, while inner loop `j` suffers stride-N cache misses',
                  detail: 'Preheader merges outside entries; inner `j` jumps `N*4` bytes per iteration instead of `+4` bytes.',
                },
                {
                  id: 'c',
                  label: 'LCSSA removes the need for a Header, converting Derived IV `j * N + i` into a register constant',
                  detail: 'Loop-Closed SSA eliminates phi nodes at headers whenever stride exceeds 64B.',
                },
                {
                  id: 'd',
                  label: 'Dedicated Exits fix the stride-N cache misses without permuting loop `i` and `j`',
                  detail: 'Exit phi nodes automatically transpose row-major arrays in L1 hardware.',
                },
              ]}
              correctId="b"
              explanation="When a header has two outside predecessors, LoopSimplify creates a unique Preheader dominating the header so LICM hoists `N * 4` once rather than duplicating it. Meanwhile, `A[j * N + i]` with inner loop `j` steps by `N * 4` bytes each iteration—thrashing L1 cache lines and TLB pages until loops `i` and `j` are interchanged."
            />
          ),
          notes: (
            <>
              <p>Walk through all four choices to lock in the core invariants:</p>
              <ul>
                <li>
                  <strong>Why A is wrong:</strong> The Latch executes on <em>every</em> iteration
                  inside the loop—hoisting there wouldn&apos;t move code out of the loop at all, and
                  stride <code>N * 4</code> misses nearly every cache line.
                </li>
                <li>
                  <strong>Why B is right:</strong> Creating a Preheader merges the fast-path and
                  slow-path predecessors into one safe block outside the loop for LICM, and
                  inspecting the coefficient of inner IV <code>j</code> reveals the stride-
                  <code>N</code> thrashing.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> LCSSA adds single-argument <code>φ</code> nodes
                  at loop <em>exits</em>—it never removes Headers or turns array indices into
                  constants.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> Dedicated Exits only isolate control-flow exits;
                  hardware caches never transpose row-major arrays on their own.
                </li>
              </ul>
              <p>
                Next in Section 5.1.2, we prove <em>when</em> a compiler is allowed to swap loops{' '}
                <code>i</code> and <code>j</code> (or skew/tile them) without changing program
                output.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dependence-vectors-gcd-banerjee-unimodular',
      number: '5.1.2',
      title: 'Iteration Spaces, Dependence Vectors, GCD/Banerjee Tests & Unimodular Validity',
      depth: 'mechanism',
      summary:
        'Start with a concrete 4×4 worked trace before any equations, model nested loops as integer lattices Z^d, classify RAW/WAR/WAW dependences via Distance and Direction vectors, prove independence with the GCD Test and Banerjee Inequality, and check transformation validity via unimodular matrices.',
      prerequisites: ['Section 5.1.1 (Canonical Loop Form & Induction Variables)'],
      terms: [
        'Iteration Space & Lexicographic Order',
        'RAW / WAR / WAW Loop-Carried Dependences',
        'Distance & Direction Vectors',
        'GCD Test & Banerjee Inequality',
        'Unimodular Matrix Transformation',
      ],
      slides: [
        {
          id: 'worked-4x4-iteration-space-and-hazards',
          title: 'Worked 4x4 Iteration Space: Tracing RAW, WAR & WAW Before the Math',
          subtitle:
            'Hand-executing a tiny 2D stencil loop step by step so distance vectors and direction symbols feel obvious',
          tag: 'Mechanism · Worked 4×4 On-Ramp',
          fragments: 2,
          takeaway:
            'Before solving Diophantine equations, literally list iteration (i, j) pairs in execution order: wherever a later pair touches the same array cell written or read earlier, draw a producer-to-consumer arrow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}
              >
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Tiny 4×4 Grid Trace: for i = 1..3 &#123; for j = 0..2 &#123; A[i][j] = A[i-1][j+1] + 1; &#125; &#125;
                </div>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: '0.77rem',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                      <th style={{ textAlign: 'left', padding: '0.25rem 0.4rem' }}>Exec #</th>
                      <th style={{ textAlign: 'left', padding: '0.25rem 0.4rem' }}>Iteration (i, j)</th>
                      <th style={{ textAlign: 'left', padding: '0.25rem 0.4rem' }}>Reads</th>
                      <th style={{ textAlign: 'left', padding: '0.25rem 0.4rem' }}>Writes</th>
                      <th style={{ textAlign: 'left', padding: '0.25rem 0.4rem' }}>Link Found</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['1', '(1, 0)', 'A[0][1]', 'A[1][0]', 'reads initial row 0'],
                      ['2', '(1, 1)', 'A[0][2]', 'A[1][1]', 'reads initial row 0'],
                      ['3', '(1, 2)', 'A[0][3]', 'A[1][2]', 'PRODUCER of A[1][2]'],
                      ['4', '(2, 0)', 'A[1][1]', 'A[2][0]', 'reads A[1][1] from #2'],
                      ['5', '(2, 1)', 'A[1][2]', 'A[2][1]', 'CONSUMER of A[1][2] from #3!'],
                      ['6', '(3, 0)', 'A[2][1]', 'A[3][0]', 'CONSUMER of A[2][1] from #5!'],
                    ].map(([step, iter, rd, wr, link], idx) => (
                      <tr
                        key={step}
                        style={{
                          borderBottom: '1px solid var(--border)',
                          background:
                            idx === 2
                              ? 'var(--ok-soft)'
                              : idx === 4
                              ? 'var(--warn-soft)'
                              : 'transparent',
                        }}
                      >
                        <td style={{ padding: '0.22rem 0.4rem' }}>{step}</td>
                        <td style={{ padding: '0.22rem 0.4rem', fontWeight: 700 }}>{iter}</td>
                        <td style={{ padding: '0.22rem 0.4rem' }}>{rd}</td>
                        <td style={{ padding: '0.22rem 0.4rem' }}>{wr}</td>
                        <td style={{ padding: '0.22rem 0.4rem' }}>{link}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Three Hazard Types (Bernstein&apos;s Conditions)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>RAW (Read-After-Write / True):</strong> <code>A[i] = A[i-1]</code>{' '}
                      — real data flow, cannot remove.{' '}
                      <strong>WAR (Write-After-Read / Anti):</strong> <code>A[i-1] = A[i]</code>{' '}
                      — later write overwrites an older read.{' '}
                      <strong>WAW (Write-After-Write / Output):</strong> <code>tmp = ...</code> —
                      two iterations write the same cell. WAR and WAW are <em>false</em> name-reuse
                      hazards removable by copying/renaming!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Iteration Space ℤᵈ &amp; Lexicographic Order ≺
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      The <strong>iteration space ℤᵈ</strong> is every integer loop tuple executed
                      by a <code>d</code>-deep loop (here <code>9</code> points inside a 4×4 grid).{' '}
                      <strong>Lexicographic order (≺)</strong> is dictionary order:{' '}
                      <code>(1, 2) ≺ (2, 1)</code> because the first differing coordinate has{' '}
                      <code>1 &lt; 2</code>. Subtracting consumer minus producer gives{' '}
                      <code>d = (2,1) − (1,2) = (+1, −1)</code>, direction <code>(&lt;, &gt;)</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and trace rows #3 and #5 in the table above—this single example drives the
                entire rest of Chapter 5:
              </p>
              <ul>
                <li>
                  At execution step <strong>#3</strong>, iteration <code>(i=1, j=2)</code> writes{' '}
                  <code>A[1][2]</code>.
                </li>
                <li>
                  At execution step <strong>#5</strong>, iteration <code>(i=2, j=1)</code> reads{' '}
                  <code>A[1][2]</code>. That is a <strong>RAW (true/flow)</strong> loop-carried
                  dependence because it crosses between two different iterations.
                </li>
                <li>
                  Notice the same pattern repeats between #2 → #4 (<code>A[1][1]</code>:{' '}
                  <code>(2,0) − (1,1) = (1, -1)</code>) and #5 → #6 (<code>A[2][1]</code>:{' '}
                  <code>(3,0) − (2,1) = (1, -1)</code>). Every single arrow in this loop has the
                  exact same <strong>distance vector</strong> <code>d = (1, -1)</code>!
                </li>
              </ul>
              <p>
                Why don&apos;t we also show <code>(2, 2)</code> and <code>(3, 1)</code>? To keep the
                table readable; they follow the exact same rule (step <code>(2,2)</code> consumes
                row 1&apos;s <code>A[1][3]</code>, which is outside <code>j = 0..2</code>, and{' '}
                <code>(3,1)</code> consumes <code>A[2][2]</code> with <code>d = (1, -1)</code>).
              </p>
            </>
          ),
          terms: [
            'Iteration Space & Lexicographic Order',
            'RAW / WAR / WAW Loop-Carried Dependences',
          ],
        },
        {
          id: 'iteration-space-and-dependence-vectors',
          title: 'Iteration Space ℤᵈ, RAW/WAR/WAW & Distance / Direction Vectors',
          subtitle:
            'Summarizing producer-to-consumer arrows concisely so compilers test loop transforms in O(1) per vector',
          tag: 'Mechanism · Formal Dependence Model',
          fragments: 2,
          takeaway:
            'A loop-carried dependence exists when two distinct iterations i⃗ ≺ j⃗ access the same memory cell with at least one write; distance d⃗ = j⃗ − i⃗ must be lexicographically positive (d⃗ ≻ 0⃗).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <IterationSpaceLatticeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Distance Vector vs. Direction Vector</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For producer <span className="mono">i⃗</span> and consumer{' '}
                      <span className="mono">j⃗</span> (with <span className="mono">i⃗ ≺ j⃗</span>),
                      the <strong>Distance vector</strong> is{' '}
                      <span className="mono">d⃗ = j⃗ − i⃗ ∈ ℤᵈ</span>. When distances vary across
                      iterations (e.g. <span className="mono">A[2i] = A[i]</span>), compilers keep
                      only each entry&apos;s sign as a <strong>Direction vector</strong>{' '}
                      <span className="mono">δ ∈ &#123;&lt;, =, &gt;&#125;ᵈ</span>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Watch the Sign Convention: &lt; Means d &gt; 0!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Direction symbols compare the <em>producer index</em> against the{' '}
                      <em>consumer index</em>: <code>&lt;</code> means{' '}
                      <span className="mono">i_k &lt; j_k</span> (so{' '}
                      <span className="mono">d_k = j_k − i_k &gt; 0</span>!), <code>=</code> means{' '}
                      <span className="mono">d_k = 0</span>, and <code>&gt;</code> means{' '}
                      <span className="mono">i_k &gt; j_k</span> (<span className="mono">d_k &lt; 0</span>).
                      A sequential loop runs producer before consumer iff the first non-
                      <code>=</code> direction is <code>&lt;</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the 3×3 lattice on the left alongside the three hazard cards on the right:
              </p>
              <ul>
                <li>
                  The green node <code>(1, 2)</code> writes <code>A[1][2]</code>; the orange arrow
                  marked <code>d=(1,-1)</code> moves <strong>1 row down</strong> (<code>i: 1 → 2</code>)
                  and <strong>1 column left</strong> (<code>j: 2 → 1</code>) to the blue node{' '}
                  <code>(2, 1)</code>, which reads <code>A[1][2]</code>. The teal arrow repeats the
                  exact same <code>(1, -1)</code> step to <code>(3, 0)</code>.
                </li>
                <li>
                  Why is the direction vector written <code>(&lt;, &gt;)</code>? Because along{' '}
                  <code>i</code>, producer <code>1 &lt; 2</code> consumer (symbol{' '}
                  <code>&lt;</code>, positive distance <code>+1</code>); along <code>j</code>,
                  producer <code>2 &gt; 1</code> consumer (symbol <code>&gt;</code>, negative
                  distance <code>-1</code>).
                </li>
                <li>
                  <strong>Bernstein&apos;s Conditions:</strong> Two statement executions can reorder
                  safely if and only if they do <em>not</em> form a RAW (write-then-read), WAR
                  (read-then-write), or WAW (write-then-write) pair on the same memory address.
                  Reads-after-reads (RAR) commute freely!
                </li>
              </ul>
            </>
          ),
          terms: [
            'Iteration Space & Lexicographic Order',
            'RAW / WAR / WAW Loop-Carried Dependences',
            'Distance & Direction Vectors',
          ],
        },
        {
          id: 'gcd-banerjee-and-unimodular-theorems',
          title: 'Exact Tests: GCD Test, Banerjee Inequality & Unimodular Validity',
          subtitle:
            'Proving two affine subscripts never collide inside loop bounds [L, U] and verifying linear loop transforms U',
          tag: 'Mechanism · Dependence Solvers',
          fragments: 0,
          takeaway:
            'The GCD Test is a necessary (NOT sufficient) divisibility check over unbounded Z; Banerjee bounds the expression over [L, U]; and a unimodular transform U (|det U| = 1) is legal iff U·d⃗ ≻ 0⃗ for every dependence d⃗.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.78rem', background: 'var(--bg-subtle)', fontSize: '0.78rem', color: 'var(--text-secondary)' }}
              >
                <strong>Symbol Legend:</strong> <code>i₁, i₂</code> = two loop iterations in bounds{' '}
                <code>[L, U]</code> &nbsp;|&nbsp; <code>a, b</code> = index multipliers &nbsp;|&nbsp;{' '}
                <code>c₁, c₂</code> = constant offsets &nbsp;|&nbsp;{' '}
                <code>a⁺ = max(a, 0)</code>, <code>a⁻ = max(-a, 0)</code> &nbsp;|&nbsp;{' '}
                <code>U</code> = integer matrix with <code>det(U) = ±1</code> (<strong>unimodular</strong>).
              </div>
              <Derivation
                title="Dependence Testing & Unimodular Matrix Validity Laws"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Affine Subscript Collision Equation (Diophantine)',
                    tex: 'a \\cdot i_1 + c_1 = b \\cdot i_2 + c_2 \\iff a \\cdot i_1 - b \\cdot i_2 = c_2 - c_1, \\quad L \\le i_1, i_2 \\le U',
                    note: 'Same memory cell? Example: writing A[2*i] and reading A[2*i + 1] asks whether 2*i_1 - 2*i_2 = 1 has integer solutions.',
                  },
                  {
                    label: '2. GCD Test (Necessary, NOT Sufficient Over Unbounded ℤ)',
                    tex: '\\gcd(a, b) \\nmid (c_2 - c_1) \\implies \\text{NO dependence (Independent!)}',
                    note: 'gcd(2, 2) = 2 does not divide 1, so A[2i] and A[2i+1] NEVER collide! Passing GCD does NOT prove a real dependence: gcd(1, -1) = 1 always divides 10 even if bounds [0, 5] never overlap!',
                  },
                  {
                    label: '3. Banerjee Inequality (Bounded Interval [L, U] Check)',
                    tex: '\\sum_{k} \\left(a_k^+ L_k - a_k^- U_k\\right) \\le c_2 - c_1 \\le \\sum_{k} \\left(a_k^+ U_k - a_k^- L_k\\right)',
                    note: 'Splits each coefficient into positive (a⁺) and negative (a⁻) parts to compute exact min/max over [L, U]. For A[i] vs A[i+10] with i ∈ [0, 5]: i₁ - i₂ = 10, but min = 0 - 5 = -5 and max = 5 - 0 = 5 < 10 -> Independent!',
                  },
                  {
                    label: '4. Unimodular Matrix Validity Invariant (|det U| = 1)',
                    tex: 'U \\in \\mathbb{Z}^{d \\times d}, \\; |\\det(U)| = 1, \\quad \\forall \\vec{d} \\in \\mathcal{D}: \\; U\\vec{d} \\succ \\vec{0}',
                    note: 'det = ±1 keeps the transformed iteration grid 1-to-1 over integers (no skipped points or holes). U·d ≻ 0 guarantees every producer still executes lexicographically BEFORE its consumer!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 steps above one by one—no external number-theory or linear-algebra
                textbook is needed:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Collision Equation):</strong> Writing <code>A[a·i₁ + c₁]</code> and
                  reading <code>A[b·i₂ + c₂]</code> touches the same element iff the two subscripts
                  are equal. Rearranging puts unknown iterations <code>i₁, i₂</code> on the left and
                  constants on the right.
                </li>
                <li>
                  <strong>Step 2 (GCD Test — Necessary, NOT Sufficient!):</strong>{' '}
                  <code>gcd(a, b)</code> is the largest integer dividing both <code>a</code> and{' '}
                  <code>b</code>. Any integer combination <code>a·i₁ - b·i₂</code> must be a multiple
                  of <code>gcd(a, b)</code>. So if <code>gcd(a, b)</code> does <em>not</em> divide{' '}
                  <code>c₂ - c₁</code>, no integer solution exists anywhere in <code>ℤ</code>—100%
                  safe! Conversely, if it <em>does</em> divide, a solution might lie outside the
                  actual loop bounds <code>[L, U]</code> (a false positive).
                </li>
                <li>
                  <strong>Step 3 (Banerjee Inequality):</strong> To find the smallest possible value
                  of <code>a·i</code> on <code>[L, U]</code>: if <code>a &gt; 0</code> plug in{' '}
                  <code>L</code>; if <code>a &lt; 0</code> plug in <code>U</code>. Writing{' '}
                  <code>a⁺ = max(a, 0)</code> and <code>a⁻ = max(-a, 0)</code> packs both cases into
                  one formula! In <code>1·i₁ + (-1)·i₂ = 10</code> on <code>[0, 5]</code>, the left
                  side can never exceed <code>5 - 0 = 5</code>, proving independence.
                </li>
                <li>
                  <strong>Step 4 (Why <code>T·d ≻ 0</code> Guarantees Legality):</strong> When a
                  linear transform matrix <code>T</code> (often called <code>U</code>) maps every
                  iteration <code>i⃗ → T·i⃗</code>, linearity gives{' '}
                  <code>T·j⃗ − T·i⃗ = T·(j⃗ − i⃗) = T·d⃗</code>. As long as the new distance vector{' '}
                  <code>T·d⃗</code> stays lexicographically positive (<code>≻ 0⃗</code>), its first
                  nonzero component is positive, so the transformed producer <code>T·i⃗</code> still
                  runs strictly before consumer <code>T·j⃗</code>!
                </li>
              </ul>
              <p>
                Modern compilers also deploy exact integer solvers such as the{' '}
                <strong>Omega Test</strong> and <strong>ISL</strong> (Section 5.2.2) when GCD and
                Banerjee both report a conservative &ldquo;maybe.&rdquo;
              </p>
            </>
          ),
          references: [
            {
              label: 'Dependence Analysis for Supercomputing',
              authors: 'Banerjee, U.',
              venue: 'Kluwer Academic Publishers',
              year: 1988,
              note: 'Derives the exact GCD and Banerjee inequality bounds for affine loop subscripts.',
            },
            {
              label: 'The Omega Test: A Fast and Practical Integer Programming Algorithm for Dependence Analysis',
              authors: 'Pugh, W.',
              venue: 'ACM Supercomputing (SC), pp. 4–13',
              year: 1991,
              note: 'Extends Fourier–Motzkin elimination to exact integer dependence checking.',
            },
          ],
          terms: ['GCD Test & Banerjee Inequality', 'Unimodular Matrix Transformation'],
        },
        {
          id: 'unimodular-matrices-algebra',
          title: 'Unimodular Loop Algebra: Interchange, Reversal & Skewing',
          subtitle:
            'Expressing loop transformations as integer linear matrices U and checking direction vectors in one dot product',
          tag: 'Mechanism · Matrix Transforms',
          fragments: 3,
          takeaway:
            'Interchange, Reversal, and Skewing are all 2×2 unimodular matrices with |det U| = 1; multiplying U by every dependence vector d⃗ immediately tells you whether a transform is legal and which loops become parallel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <div style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <MathFormula
                  tex="U_{\text{swap}} = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}\;(\det=-1), \quad U_{\text{rev}} = \begin{pmatrix}-1 & 0 \\ 0 & 1\end{pmatrix}\;(\det=-1), \quad U_{\text{skew}} = \begin{pmatrix}1 & 0 \\ \alpha & 1\end{pmatrix}\;(\det=+1)"
                  display
                />
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Interchange U_swap</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Maps <span className="mono">(i, j) → (j, i)</span>. Legal iff no dependence
                      has direction <span className="mono">(&lt;, &gt;)</span>, because{' '}
                      <span className="mono">U_swap · (1, -1)ᵀ = (-1, 1)ᵀ ≺ 0</span> (flips to{' '}
                      <span className="mono">(&gt;, &lt;)</span>—breaking RAW!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Reversal U_rev</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Runs <span className="mono">i</span> backward (<span className="mono">i&apos; = -i</span>).
                      Legal on outer loop only if <span className="mono">d₁ = 0</span>; reversing
                      the <em>inner</em> loop turns <span className="mono">(1, -1)</span> into{' '}
                      <span className="mono">(1, +1)</span> so interchange becomes legal!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Skewing U_skew (α = 1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Maps <span className="mono">(i, j) → (i, i + j)</span>. Multiplies{' '}
                      <span className="mono">d = (1, -1)ᵀ</span> into{' '}
                      <span className="mono">d&apos; = (1, 0)ᵀ</span> (dir{' '}
                      <span className="mono">(&lt;, =)</span>). Inner loop{' '}
                      <span className="mono">j&apos;</span> now has zero dependence and runs in parallel!
                    </p>
                  </div>
                </Fragment>
              </div>
              <CodeWalkthrough
                title="Why |det(U)| = 1 Matters: Non-Unimodular Matrix Hole Bug"
                filename="unimodular_invariant.c"
                language="c"
                code={`// Suppose someone tries U_bad = [[2, 0], [0, 1]] (det = 2 != +-1):
// Lattice points (i', j') = (2*i, j) ONLY hit even i', leaving odd holes!
// Bounds translation i' in [0..2N) would require modulo guards: if (i' % 2 == 0).
// By contrast, U_skew = [[1, 0], [1, 1]] has det = +1, so U_skew^(-1) = [[1, 0], [-1, 1]]
// is ALSO an integer matrix: every (i', j') maps back to a unique integer (i, j)!`}
                steps={[
                  {
                    title: 'Non-Unimodular Stretching Leaves Holes',
                    lines: [1, 2, 3],
                    tag: 'det(U) = 2',
                    explanation:
                      'When |det(U)| != 1, the image of Z^2 is only a strict sublattice: odd coordinates in i\' have no integer preimage, forcing expensive modulo guards inside loop bounds.',
                  },
                  {
                    title: 'Unimodular Inverse Stays Integral',
                    lines: [4, 5],
                    tag: '|det(U)| = 1',
                    explanation:
                      'Because |det(U)| = 1, the inverse matrix U^(-1) has exclusively integer entries, giving an exact 1-to-1 bijection over Z^d with zero runtime holes.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to multiply a 2×2 matrix by a vector (no external lookup):</strong> For{' '}
                <code>U = [[a, b], [c, d]]</code> and vector <code>(x, y)ᵀ</code>, the top output is{' '}
                <code>a·x + b·y</code> and the bottom output is <code>c·x + d·y</code>. The{' '}
                <strong>determinant</strong> is <code>det(U) = a·d − b·c</code>.
              </p>
              <p>
                Now test all three matrices directly on our worked distance vector{' '}
                <code>d = (1, -1)ᵀ</code>:
              </p>
              <ul>
                <li>
                  <strong>Interchange <code>[[0, 1], [1, 0]]</code>:</strong>{' '}
                  <code>det = 0·0 − 1·1 = −1</code>. Output ={' '}
                  <code>(0·1 + 1·(−1), 1·1 + 0·(−1)) = (−1, +1)</code>. First nonzero entry is{' '}
                  <code>−1 &lt; 0</code> → <strong>ILLEGAL!</strong> (Consumer runs before producer.)
                </li>
                <li>
                  <strong>Outer Reversal <code>[[−1, 0], [0, 1]]</code>:</strong>{' '}
                  <code>det = −1</code>. Output = <code>(−1, −1)</code> → <strong>ILLEGAL!</strong>{' '}
                  (Reversing <em>inner</em> loop <code>j</code> instead uses{' '}
                  <code>[[1, 0], [0, −1]]</code>, giving <code>(1, +1) ≻ 0</code>—legal, and now
                  swapping is legal too!)
                </li>
                <li>
                  <strong>Skewing <code>[[1, 0], [1, 1]]</code>:</strong>{' '}
                  <code>det = 1·1 − 0·1 = +1</code>. Output ={' '}
                  <code>(1·1 + 0·(−1), 1·1 + 1·(−1)) = (1, 0) ≻ 0</code> → <strong>LEGAL</strong>{' '}
                  and inner loop <code>j&apos; = i + j</code> has distance <code>0</code> (100%
                  SIMD-parallel!). To rewrite the loop body, use the integer inverse{' '}
                  <code>U⁻¹ = [[1, 0], [−1, 1]]</code>, which gives <code>i = i&apos;</code> and{' '}
                  <code>j = j&apos; − i&apos;</code>.
                </li>
              </ul>
              <p>
                <strong>Why <code>|det(U)| = 1</code> keeps the inverse integral:</strong> For any
                2×2 matrix, <code>U⁻¹ = (1 / det(U)) · [[d, −b], [−c, a]]</code>. When{' '}
                <code>det(U) = ±1</code>, dividing by <code>±1</code> produces pure integers—so
                loop bounds project cleanly without fractional indices or <code>% 2</code> guards!
              </p>
            </>
          ),
        },
        {
          id: 'check-ch5-1-2',
          title: 'Diagnostic Check: GCD Test, Banerjee & Unimodular Validity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'A unimodular matrix U with |det U| = 1 preserves the integer lattice Z^d, and is semantically legal iff U*d⃗ ≻ 0⃗ for every dependence vector d⃗.',
          visual: (
            <CheckQuestion
              scenario="A 2D loop `for (i=1; i<N; i++) for (j=0; j<M-1; j++) A[i][j] = A[i-1][j+1] + B[i][j];` has a single RAW dependence vector d = (1, -1)^T (direction (<, >))."
              prompt="Which unimodular transformation U is BOTH valid and turns the inner loop into a completely parallel (distance = 0) loop?"
              options={[
                {
                  id: 'a',
                  label: 'Interchange U = [[0, 1], [1, 0]], yielding U·d = (-1, 1)^T',
                  detail: 'Swapping i and j moves the negative offset out of the inner loop.',
                },
                {
                  id: 'b',
                  label: 'Scaling U = [[2, 0], [0, 1]], yielding U·d = (2, -1)^T',
                  detail: 'Doubling the outer stride separates dependent iterations by 2.',
                },
                {
                  id: 'c',
                  label: 'Skewing U = [[1, 0], [1, 1]], yielding U·d = (1, 0)^T (direction (<, =))',
                  detail: 'det(U) = +1 preserves Z^2, U·d ≻ 0 holds, and d_inner = 0 unlocks SIMD/parallel inner execution.',
                },
                {
                  id: 'd',
                  label: 'Outer Reversal U = [[-1, 0], [0, 1]], yielding U·d = (-1, -1)^T',
                  detail: 'Reversing i allows A[i-1][j+1] to pre-compute before A[i][j].',
                },
              ]}
              correctId="c"
              explanation="Interchange yields (-1, 1)^T ≺ 0 and outer reversal yields (-1, -1)^T ≺ 0—both violate lexicographic order and read stale values. Scaling has det(U) = 2 (non-unimodular, leaving integer holes). Skewing U = [[1, 0], [1, 1]] has det = +1 and maps (1, -1)^T to (1, 0)^T: U·d ≻ 0 is valid AND inner distance = 0!"
            />
          ),
          notes: (
            <>
              <p>Check each option&apos;s determinant and product <code>U · (1, −1)ᵀ</code>:</p>
              <ul>
                <li>
                  <strong>Option A (Interchange):</strong> <code>det = −1</code> (unimodular), but{' '}
                  <code>U·d = (−1, +1)ᵀ</code>. Leading entry is <code>−1 &lt; 0</code> → reads
                  stale memory (illegal).
                </li>
                <li>
                  <strong>Option B (Scaling):</strong> <code>det = 2·1 − 0 = 2</code> (NOT
                  unimodular—skips odd rows and leaves holes!). Plus inner distance stays{' '}
                  <code>−1</code>, not <code>0</code>.
                </li>
                <li>
                  <strong>Option C (Skewing):</strong> <code>det = +1</code> (unimodular),{' '}
                  <code>U·d = (1, 1 + (−1))ᵀ = (1, 0)ᵀ ≻ 0</code> (legal!), and inner distance is{' '}
                  <code>0</code> (parallel/SIMD!).
                </li>
                <li>
                  <strong>Option D (Outer Reversal):</strong> <code>det = −1</code>, but{' '}
                  <code>U·d = (−1, −1)ᵀ</code>. Leading entry is <code>−1 &lt; 0</code> → illegal!
                </li>
              </ul>
              <p>
                With legality proved, Topic 5.2 covers the compiler algorithms that exploit it:
                Scalar Evolution (<code>SCEV</code>), Tiling, Fusion/Fission, Swing Modulo
                Scheduling, Polyhedral <code>ISL</code>, 2024–2026 SOTA (MLIR{' '}
                <code>transform</code>, Halide/TVM, LLVM <code>VPlan</code>), and production
                diagnostics.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
