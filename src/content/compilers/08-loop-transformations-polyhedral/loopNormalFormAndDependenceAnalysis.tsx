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
        x="342"
        y="210"
        width="108"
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
        x="222"
        y="126"
        width="68"
        height="18"
        rx="5"
        fill="var(--bg-elevated)"
        stroke="var(--warn)"
      />
      <text
        x="256"
        y="138"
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
    'Normalize Control-Flow Graph (CFG) loops into canonical preheader/header/latch form, trace induction variables and L1 cache stride thrashing, formalize loop-carried RAW/WAR/WAW dependences over Z^d, and verify loop transformations with GCD, Banerjee, and unimodular matrix invariants.',
  status: 'ready',
  sections: [
    {
      id: 'canonical-loops-and-cache-strides',
      number: '5.1.1',
      title: 'Canonical Loop Form, Induction Variables & Cache Stride Intuition',
      depth: 'concept',
      summary:
        'Normalize arbitrary backedges into single-preheader, single-latch canonical loops, separate basic vs. derived induction variables, and observe how row-major vs. column-major strides trigger L1 cache thrashing.',
      prerequisites: [
        'Chapter 4 (comp-02-ssa-opt: SSA IR, Dominator Trees & LICM)',
        'Computer Architecture (64-byte L1 cache lines & spatial locality)',
      ],
      terms: [
        'Canonical Loop Normal Form',
        'Preheader & Latch',
        'Basic & Derived Induction Variables',
        'Spatial Locality & Stride-N Thrashing',
      ],
      slides: [
        {
          id: 'canonical-loop-normal-form',
          title: 'Canonical Loop Normal Form: Preheader, Header, Latch & Dedicated Exits',
          subtitle:
            'Why middle-end loop optimizers refuse raw multi-entry or multi-backedge Control-Flow Graphs until LoopSimplify normalizes them',
          tag: 'Concept · Loop Normalization',
          fragments: 2,
          takeaway:
            'Canonical loop form guarantees a unique Preheader (safe target for LICM hoisting), a single Header dominating all loop blocks, a single Latch backedge, and Dedicated Exits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CanonicalLoopFormSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Preheader &amp; Single-Latch Invariants</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If multiple outside edges enter a loop header, hoisting loop-invariant setup
                      has no single home. Inserting a synthetic <strong>Preheader</strong> merges
                      all outside entries into one block; merging multiple backedges into one{' '}
                      <strong>Latch</strong> ensures each iteration has one trip-count increment.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Dedicated Exits &amp; LCSSA Form
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Dedicated Exit</strong> has predecessors strictly inside the loop,
                      so loop-closing transforms never corrupt sibling paths. Paired with{' '}
                      <strong>Loop-Closed SSA (LCSSA)</strong>—inserting trivial single-arg{' '}
                      <code>φ</code> nodes at exits—passes reason locally about loop-live values.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 4, you saw how Static Single Assignment (SSA) uses Dominance Frontiers to
                place <code>φ</code> nodes. In a raw CFG, a natural loop is defined solely by a
                backedge <code>Latch → Header</code> where <code>Header</code> dominates{' '}
                <code>Latch</code>.
              </p>
              <Callout kind="invariant" title="LoopSimplify Before Every Loop Pass">
                Both LLVM (<code>LoopSimplify</code> + <code>LCSSA</code>) and GCC canonicalize
                loops before Scalar Evolution (<code>SCEV</code>), unrolling, or vectorization.
                Notice what fails without a Preheader: Loop-Invariant Code Motion (LICM) would have
                to duplicate hoisted instructions across every outside predecessor!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Optimizing Compilers for Modern Architectures',
              authors: 'Allen, R. & Kennedy, K.',
              venue: 'Morgan Kaufmann',
              year: 2001,
              note: 'Chapter 1–2 establish natural loops, preheaders, and dependence foundations.',
            },
          ],
          terms: ['Canonical Loop Normal Form', 'Preheader & Latch'],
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                footnote="Even worse: when N = 4096 is a power of two, stride 16 KiB maps every row to the SAME L1 cache set (set-associative conflict thrashing!)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Basic vs. Derived Induction Variables</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <code>for (i=0; i&lt;4; i++)</code>, <code>i</code> is a{' '}
                      <strong>Basic Induction Variable (BIV)</strong> updated solely by{' '}
                      <code>i = i + 1</code>. Any affine expression{' '}
                      <code>p = base + c₁·i + c₀</code> is a <strong>Derived IV</strong> whose
                      consecutive-iteration address jump equals <code>c₁</code> bytes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Stride-N Destroys Spatial Locality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      C/C++/Rust store 2D arrays <strong>row-major</strong>: <code>A[0][0..15]</code>{' '}
                      share one 64B cache line. Walking <code>A[j][i]</code> in the inner loop
                      uses only 4B of each 64B fetch—wasting 93.75% of memory bandwidth and failing
                      contiguous SIMD vector loads!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace a tiny <code>4×4</code> matrix of 4-byte ints laid out linearly in memory from
                offset <code>0</code> to <code>60</code>:
              </p>
              <ul>
                <li>
                  <strong>Row-major inner loop (<code>A[i][j]</code>):</strong> Offsets{' '}
                  <code>0, 4, 8, 12</code> (Row 0), then <code>16, 20, 24, 28</code> (Row 1).
                  Sequential stride <code>+4B</code> triggers the hardware stream prefetcher!
                </li>
                <li>
                  <strong>Column-major inner loop (<code>A[j][i]</code>):</strong> Offsets{' '}
                  <code>0, 16, 32, 48</code>, then <code>4, 20, 36, 52</code>. For{' '}
                  <code>N = 4096</code>, the stride is <code>16,384 B</code>—exceeding a 4 KiB OS
                  page on every single inner iteration (causing both L1 misses and DTLB thrashing).
                </li>
              </ul>
            </>
          ),
          terms: ['Basic & Derived Induction Variables', 'Spatial Locality & Stride-N Thrashing'],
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
              explanation="When a header has two outside predecessors, LoopSimplify creates a unique Preheader dominating the header so LICM hoists `N * 4` once rather than duplicating it. Meanwhile, `A[j * N + i]` with inner loop `j` steps by `N * 4` bytes each iteration—thrashing L1 cache lines and DTLB pages until loops `i` and `j` are interchanged."
            />
          ),
          notes: (
            <p>
              Before the compiler can legally interchange <code>i</code> and <code>j</code> to fix
              stride-N misses, it must prove the transformation preserves every memory read/write
              order—bringing us to formal Dependence Analysis in Section 5.1.2.
            </p>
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
        'Model nested loops as integer lattices Z^d, classify RAW/WAR/WAW dependences via Distance and Direction vectors, prove independence with the GCD Test and Banerjee Inequality, and check transformation validity via unimodular matrices.',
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
          id: 'iteration-space-and-dependence-vectors',
          title: 'Iteration Space ℤᵈ, RAW/WAR/WAW & Distance / Direction Vectors',
          subtitle:
            'Pinpointing when iteration i⃗ writes or reads a location touched by a later iteration j⃗',
          tag: 'Mechanism · Formal Dependence Model',
          fragments: 2,
          takeaway:
            'A loop-carried dependence exists when two distinct iterations i⃗ ≺ j⃗ access the same memory cell with at least one write; distance d⃗ = j⃗ − i⃗ must be lexicographically positive (d⃗ ≻ 0⃗).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <IterationSpaceLatticeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Distance Vector vs. Direction Vector</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For source <span className="mono">i⃗</span> and sink{' '}
                      <span className="mono">j⃗</span> (with <span className="mono">i⃗ ≺ j⃗</span>),
                      the <strong>Distance vector</strong> is{' '}
                      <span className="mono">d⃗ = j⃗ − i⃗ ∈ ℤᵈ</span>. When distances vary symbolically
                      (e.g. <span className="mono">A[2i] = A[i]</span>), compilers summarize each
                      entry&apos;s sign as a <strong>Direction vector</strong>{' '}
                      <span className="mono">δ ∈ {'{<, =, >}'}ᵈ</span> where{' '}
                      <code>&lt;</code> means <span className="mono">d_k &gt; 0</span>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why `&lt;` Means Positive Distance (`i_src &lt; i_sink`)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Careful with notation! Direction <code>&lt;</code> denotes{' '}
                      <span className="mono">i_k &lt; j_k</span> (positive distance{' '}
                      <span className="mono">d_k &gt; 0</span>), <code>=</code> denotes{' '}
                      <span className="mono">d_k = 0</span>, and <code>&gt;</code> denotes{' '}
                      <span className="mono">i_k &gt; j_k</span> (<span className="mono">d_k &lt; 0</span>).
                      A dependence is plausible in sequential order iff its leading non-<code>=</code>{' '}
                      entry is <code>&lt;</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In <strong>Bernstein&apos;s Conditions</strong>, two statement instances{' '}
                <code>S(i⃗)</code> and <code>S(j⃗)</code> cannot reorder unless they are independent:
              </p>
              <ul>
                <li>
                  <strong>RAW (Read-After-Write / True):</strong> <code>S(i⃗)</code> writes{' '}
                  <code>x</code>, later <code>S(j⃗)</code> reads <code>x</code>. Irreducible data
                  flow.
                </li>
                <li>
                  <strong>WAR (Write-After-Read / Anti) &amp; WAW (Write-After-Write / Output):</strong>{' '}
                  Storage-reuse artifacts; array expansion or scalar privatization removes them!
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
            'The GCD Test is a fast necessary condition over unbounded Z; Banerjee bounds the linear form over [L, U]; and a unimodular transform U (|det U|=1) is legal iff U·d⃗ ≻ 0⃗ for every dependence d⃗.',
          visual: (
            <Derivation
              title="Dependence Testing & Unimodular Matrix Validity Laws"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Affine Subscript Collision Equation (Diophantine)',
                  tex: 'a \\cdot i_1 + c_1 = b \\cdot i_2 + c_2 \\iff a \\cdot i_1 - b \\cdot i_2 = c_2 - c_1, \\quad L \\le i_1, i_2 \\le U',
                  note: 'Example: A[2*i] written and A[2*i + 1] read yields 2*i_1 - 2*i_2 = 1.',
                },
                {
                  label: '2. GCD Test (Necessary Over Unbounded Integers ℤ)',
                  tex: '\\gcd(a, b) \\nmid (c_2 - c_1) \\implies \\text{NO dependence (Independent!)}',
                  note: 'Since gcd(2, 2) = 2 does not divide 1, A[2i] and A[2i+1] NEVER alias! Caveat: gcd(1, -1) = 1 always divides RHS—false positives happen when collision falls outside [L, U].',
                },
                {
                  label: '3. Banerjee Inequality (Bounded Interval [L, U] Check)',
                  tex: '\\sum_{k} \\left(a_k^+ L_k - a_k^- U_k\\right) \\le c_2 - c_1 \\le \\sum_{k} \\left(a_k^+ U_k - a_k^- L_k\\right)',
                  note: 'Where a_k^+ = max(a_k, 0) and a_k^- = max(-a_k, 0). Example: A[i] vs A[i + 10] for 0 <= i <= 5 gives i_1 - i_2 = 10, but max(i_1 - i_2) = 5 - 0 = 5 < 10 -> Independent!',
                },
                {
                  label: '4. Unimodular Matrix Validity Invariant (|det U| = 1)',
                  tex: 'U \\in \\mathbb{Z}^{d \\times d}, \\; |\\det(U)| = 1, \\quad \\forall \\vec{d} \\in \\mathcal{D}: \\; U\\vec{d} \\succ \\vec{0}',
                  note: '|det(U)| = 1 guarantees U maps Z^d bijectively onto Z^d (no skipped integer points or holes), while U*d ≻ 0 preserves every dependence source-before-sink order.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how <strong>GCD</strong> and <strong>Banerjee</strong> complement each other:
              </p>
              <ul>
                <li>
                  <strong>GCD Test</strong> checks <em>integrality</em> ignoring loop bounds{' '}
                  <code>[L, U]</code> (catches even/odd stride separation like <code>A[2i]</code>{' '}
                  vs. <code>A[2i+1]</code> in O(log max(a,b)) time).
                </li>
                <li>
                  <strong>Banerjee Inequality</strong> checks <em>real-valued bounds</em>{' '}
                  <code>[L, U]</code> (catches non-overlapping index windows like{' '}
                  <code>A[0..5]</code> vs. <code>A[10..15]</code>). Modern solvers like{' '}
                  <strong>Omega Test</strong> (Fourier–Motzkin + integer dark shadow) and{' '}
                  <strong>ISL</strong> decide exact Presburger arithmetic over both!
                </li>
              </ul>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ padding: '0.55rem 0.75rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <MathFormula
                  tex="U_{\text{swap}} = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}\;(\det=-1), \quad U_{\text{rev}} = \begin{pmatrix}-1 & 0 \\ 0 & 1\end{pmatrix}\;(\det=-1), \quad U_{\text{skew}} = \begin{pmatrix}1 & 0 \\ \alpha & 1\end{pmatrix}\;(\det=+1)"
                  display
                />
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Interchange U_swap</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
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
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Runs <span className="mono">i</span> backward (<span className="mono">i&apos; = -i</span>).
                      Legal on outer loop only if <span className="mono">d₁ = 0</span>; often used
                      to turn a negative inner distance <span className="mono">(1, -1)</span> into{' '}
                      <span className="mono">(1, +1)</span> so interchange becomes legal!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Skewing U_skew (α = 1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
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
                      'Because |det(U)| = 1, Cramer\'s rule ensures U^(-1) has exclusively integer entries, giving an exact 1-to-1 bijection over Z^d with zero runtime holes.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Because unimodular matrices form a mathematical group under multiplication (
              <code>GL(d, ℤ)</code> with determinant <code>±1</code>), composing Reversal, Skewing,
              and Interchange produces another unimodular matrix whose inverse is guaranteed to be
              integer-valued—preserving exact loop-bound projection via Fourier–Motzkin!
            </p>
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
            <p>
              With dependence theory and unimodular validity established, Topic 5.2 dives into the
              concrete compiler algorithms—Scalar Evolution (<code>SCEV</code>), Tiling,
              Fusion/Fission, Swing Modulo Scheduling, Polyhedral <code>ISL</code>, 2024–2026 SOTA
              (MLIR <code>transform</code>, Halide/TVM, LLVM <code>VPlan</code>), and production
              diagnostics.
            </p>
          ),
        },
      ],
    },
  ],
};
