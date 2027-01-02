import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
} from '@/primitives';
import { LoopDependencePolyhedralLab } from './labs/LoopDependencePolyhedralLab';

export function TilingAndFissionSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of untiled vs L1-tiled matrix reuse and Loop Fission isolating a cyclic recurrence so the independent second loop can vectorize"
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
        Worked Visual: L1 Cache Tiling (Working-Set Fit) &amp; Loop Fission (Rescuing SIMD)
      </text>

      {/* Left card: Tiling */}
      <rect
        x="24"
        y="46"
        width="386"
        height="176"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="40" y="66" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Loop Tiling (N=256 floats, 32 KiB L1d cache)
      </text>

      {/* Untiled box */}
      <rect
        x="40"
        y="78"
        width="164"
        height="90"
        rx="7"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.4"
      />
      <text x="122" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Untiled (N×N×3)
      </text>
      <text x="122" y="122" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        768 KiB &gt;&gt; 32 KiB
      </text>
      <text x="122" y="142" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        B evicted before reuse
      </text>
      <text x="122" y="158" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~0.25 FLOP / byte
      </text>

      {/* Tiled box */}
      <rect
        x="228"
        y="78"
        width="164"
        height="90"
        rx="7"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.4"
      />
      <text x="310" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Tiled (Bt=32×32×3)
      </text>
      <text x="310" y="122" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        12 KiB &lt; 32 KiB L1d!
      </text>
      <text x="310" y="142" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reused 32× inside L1
      </text>
      <text x="310" y="158" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~5.33 FLOP / byte (21×)
      </text>

      <text x="217" y="198" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tile rule: 3 × Bt² × 4B ≤ 32,768 B ⇒ Bt ≤ 52 (pick Bt = 32)
      </text>

      {/* Right card: Fission */}
      <rect
        x="430"
        y="46"
        width="386"
        height="176"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="446" y="66" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Loop Fission (Splitting a Mixed Loop for SIMD)
      </text>

      <rect
        x="446"
        y="78"
        width="354"
        height="48"
        rx="7"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeWidth="1.3"
      />
      <text x="460" y="97" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Combined Loop — Blocked from SIMD by S1!
      </text>
      <text x="460" y="114" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        for i:  S1: A[i]=A[i-1]+1;   S2: B[i]=C[i]*2;
      </text>

      <rect
        x="446"
        y="138"
        width="170"
        height="48"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.3"
      />
      <text x="531" y="156" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text-muted)">
        Loop 1 (Scalar RAW)
      </text>
      <text x="531" y="174" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        A[i] = A[i-1] + 1
      </text>

      <rect
        x="630"
        y="138"
        width="170"
        height="48"
        rx="7"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.5"
      />
      <text x="715" y="156" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        Loop 2 (8-wide AVX2!)
      </text>
      <text x="715" y="174" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        B[i] = C[i] * 2
      </text>

      <text x="623" y="206" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fusion merges when arrays share data; Fission splits to isolate recurrences
      </text>
    </svg>
  );
}

export function SwingModuloScheduleSvg() {
  const rows = [
    { iter: 'Iter k=0', color: 'var(--accent)', bg: 'var(--accent-soft)', startCol: 0 },
    { iter: 'Iter k=1', color: 'var(--teal)', bg: 'var(--teal-soft)', startCol: 1 },
    { iter: 'Iter k=2', color: 'var(--purple)', bg: 'var(--purple-soft)', startCol: 2 },
    { iter: 'Iter k=3', color: 'var(--ok)', bg: 'var(--ok-soft)', startCol: 3 },
  ];

  const colW = 104;
  const colX0 = 154;

  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Software pipelining and Swing Modulo Scheduling across Initiation Interval II showing Prologue, overlapped Steady-State Kernel executing three iterations simultaneously, and Epilogue drain"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="248"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Swing Modulo Scheduling (Software Pipelining Across Initiation Interval II = 2 Cycles)
      </text>

      {/* Phase headers */}
      <rect x={colX0} y={44} width={colW * 2 - 4} height={22} rx={6} fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x={colX0 + colW - 2} y={59} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        PROLOGUE (FILL)
      </text>

      <rect x={colX0 + colW * 2} y={44} width={colW * 2 - 4} height={22} rx={6} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x={colX0 + colW * 3 - 2} y={59} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        STEADY KERNEL (II=2)
      </text>

      <rect x={colX0 + colW * 4} y={44} width={colW * 2 - 4} height={22} rx={6} fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x={colX0 + colW * 5 - 2} y={59} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        EPILOGUE (DRAIN)
      </text>

      {/* Cycle time slots */}
      {[0, 1, 2, 3, 4, 5].map((c) => (
        <text
          key={`cyc-${c}`}
          x={colX0 + c * colW + colW / 2 - 2}
          y={82}
          textAnchor="middle"
          fontSize="8.4"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          t=[{c * 2}..{c * 2 + 1}]
        </text>
      ))}

      {/* Kernel vertical highlight band */}
      <rect
        x={colX0 + colW * 2 - 2}
        y={88}
        width={colW * 2}
        height={132}
        rx={6}
        fill="var(--ok-soft)"
        opacity="0.25"
        stroke="var(--ok)"
        strokeDasharray="4 3"
      />

      {rows.map((r, idx) => {
        const y = 96 + idx * 30;
        const stages = ['S0: LD', 'S1: MUL', 'S2: ST'];
        return (
          <g key={r.iter}>
            <text
              x={24}
              y={y + 16}
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={r.color}
            >
              {r.iter}
            </text>
            {stages.map((st, sIdx) => {
              const bx = colX0 + (r.startCol + sIdx) * colW;
              return (
                <g key={`${r.iter}-${st}`}>
                  <rect
                    x={bx}
                    y={y}
                    width={colW - 6}
                    height={24}
                    rx={6}
                    fill={r.bg}
                    stroke={r.color}
                    strokeWidth="1.3"
                  />
                  <text
                    x={bx + (colW - 6) / 2}
                    y={y + 15.5}
                    textAnchor="middle"
                    fontSize="8.6"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {st}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      <text
        x="420"
        y="242"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Steady-State Kernel overlaps LD(k+2) || MUL(k+1) || ST(k) every II = max(ResMII, RecMII) cycles!
      </text>
    </svg>
  );
}

export function ScopTrianglePolytopeSvg() {
  const pts: Array<{ i: number; j: number }> = [];
  for (let i = 0; i <= 3; i++) {
    for (let j = 0; j <= i; j++) {
      pts.push({ i, j });
    }
  }
  const ox = 86;
  const oy = 72;
  const step = 46;

  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Triangular integer polytope representing a Static Control Part loop nest 0 <= i <= 3 and 0 <= j <= i beside qualifying and disqualified code examples"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="226"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        What Is a Polyhedron / SCoP? Turning Loop Bounds into a Geometric Shape
      </text>

      {/* Left: triangle polytope */}
      <rect
        x="24"
        y="44"
        width="290"
        height="176"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="38" y="62" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 ≤ i ≤ 3,  0 ≤ j ≤ i  (10 pts)
      </text>

      {/* Shaded triangle polygon */}
      <polygon
        points={`${ox},${oy + 6} ${ox},${oy + 3 * step + 6} ${ox + 3 * step},${oy + 3 * step + 6}`}
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />

      {[0, 1, 2, 3].map((k) => (
        <g key={`ax-${k}`}>
          <text
            x={ox - 24}
            y={oy + k * step + 10}
            textAnchor="middle"
            fontSize="8.4"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            i={k}
          </text>
          <text
            x={ox + k * step}
            y={oy + 3 * step + 28}
            textAnchor="middle"
            fontSize="8.4"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            j={k}
          </text>
        </g>
      ))}

      {pts.map(({ i, j }) => (
        <circle
          key={`p-${i}-${j}`}
          cx={ox + j * step}
          cy={oy + i * step + 6}
          r="6"
          fill="var(--accent)"
        />
      ))}

      {/* Right: SCoP YES vs NO + key definitions */}
      <rect
        x="332"
        y="44"
        width="236"
        height="84"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.4"
      />
      <text x="346" y="64" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        YES — Valid SCoP (Affine!)
      </text>
      <text x="346" y="84" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        for (i=0; i&lt;N; i++)
      </text>
      <text x="346" y="100" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &nbsp;&nbsp;for (j=0; j&lt;=i; j++)
      </text>
      <text x="346" y="116" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &nbsp;&nbsp;&nbsp;&nbsp;A[2*i+j] += B[i][j];
      </text>

      <rect
        x="580"
        y="44"
        width="236"
        height="84"
        rx="8"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.4"
      />
      <text x="594" y="64" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        NO — Breaks SCoP Rules
      </text>
      <text x="594" y="84" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        while (p != NULL) p=p-&gt;next;
      </text>
      <text x="594" y="100" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        A[idx[i]] += 1;  // indirect!
      </text>
      <text x="594" y="116" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        A[i * j] += 1;   // nonlinear!
      </text>

      <rect
        x="332"
        y="140"
        width="484"
        height="80"
        rx="8"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="1.4"
      />
      <text x="346" y="160" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        Why Compilers Love Polytopes (Affine Map + ISL)
      </text>
      <text x="346" y="180" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Affine map: i&apos; = a·i + b·j + c  (no i*j, no ptr chasing, no modulo)
      </text>
      <text x="346" y="198" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ISL transforms the whole triangle at once &amp; emits valid nested for-loops!
      </text>
    </svg>
  );
}

export function PolyhedralVsGuardsSvg() {
  return (
    <svg
      viewBox="0 0 840 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Polyhedral compilation flow using SCoP extraction, Farkas Lemma affine scheduling via ISL, and dynamic runtime alias-check versioning guards"
    >
      <defs>
        <marker
          id="comp08-poly-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="234"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Polyhedral Scheduling Pipeline &amp; Runtime Alias Versioning Guards
      </text>

      {[
        {
          title: '1. SCoP Extraction',
          sub: 'Affine bounds & idx',
          detail: 'D·i⃗ + d ≥ 0 polytopes',
          x: 22,
          w: 178,
          fill: 'var(--accent-soft)',
          stroke: 'var(--accent)',
        },
        {
          title: '2. Farkas Lemma + ISL',
          sub: 'Affine schedule θ(i⃗)',
          detail: 'θ(j⃗) - θ(i⃗) ≥ 1',
          x: 226,
          w: 186,
          fill: 'var(--purple-soft)',
          stroke: 'var(--purple)',
        },
        {
          title: '3. Runtime Versioning',
          sub: 'If pointers MayAlias',
          detail: 'O(K²) overlap guards',
          x: 438,
          w: 182,
          fill: 'var(--warn-soft)',
          stroke: 'var(--warn)',
        },
        {
          title: '4. Fast Poly Kernel',
          sub: 'Tiled + Vectorized',
          detail: 'Else scalar fallback',
          x: 646,
          w: 172,
          fill: 'var(--ok-soft)',
          stroke: 'var(--ok)',
        },
      ].map((b, idx, arr) => {
        const cx = b.x + b.w / 2;
        return (
          <g key={b.title}>
            <rect
              x={b.x}
              y={54}
              width={b.w}
              height={98}
              rx={9}
              fill={b.fill}
              stroke={b.stroke}
              strokeWidth="1.6"
            />
            <text x={cx} y={80} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
              {b.title}
            </text>
            <text
              x={cx}
              y={102}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={b.stroke}
            >
              {b.sub}
            </text>
            <text
              x={cx}
              y={126}
              textAnchor="middle"
              fontSize="8.4"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {b.detail}
            </text>
            {idx < arr.length - 1 && (
              <line
                x1={b.x + b.w}
                y1={103}
                x2={arr[idx + 1].x - 2}
                y2={103}
                stroke="var(--text-muted)"
                strokeWidth="1.8"
                markerEnd="url(#comp08-poly-arr)"
              />
            )}
          </g>
        );
      })}

      <rect
        x="24"
        y="174"
        width="792"
        height="48"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="38" y="194" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Trade-off Wall:
      </text>
      <text x="128" y="194" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ILP schedule synthesis scales poorly beyond ~12-deep loop nests; unknown aliasing forces
      </text>
      <text x="38" y="211" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        K(K-1)/2 runtime range checks—ballooning code size until restrict proves disjointness!
      </text>
    </svg>
  );
}

export const loopTransformsPolyhedralAndLabTopic: Topic = {
  id: 'loop-transforms-polyhedral-sota',
  number: '5.2',
  title: 'Loop Optimizations, Polyhedral Scheduling, SOTA & Lab',
  summary:
    'Trace Scalar Evolution (SCEV), Operator Strength Reduction (OSR), Tiling, Fusion/Fission, and Swing Modulo Scheduling; build intuition for SCoPs and Polyhedral ISL/Farkas compilation vs. runtime alias guards; study 2024–2026 MLIR/Halide/VPlan SOTA; debug production -Rpass-missed logs; and master dependence vectors inside LoopDependencePolyhedralLab.',
  status: 'ready',
  sections: [
    {
      id: 'scev-classical-transforms-and-modulo-scheduling',
      number: '5.2.1',
      title: 'SCEV, Strength Reduction, Tiling, Fusion/Fission & Modulo Scheduling',
      depth: 'internals',
      summary:
        'Model loop recurrences with Scalar Evolution (SCEV), eliminate induction variables via Operator Strength Reduction (OSR), apply Unroll-and-Jam, Tiling, Skewing, Fusion/Fission with worked numbers, and overlap iterations with Swing Modulo Scheduling.',
      prerequisites: ['Section 5.1.2 (Distance/Direction Vectors & Unimodular Validity)'],
      terms: [
        'Scalar Evolution (SCEV)',
        'IV Elimination (IVE) & Operator Strength Reduction (OSR)',
        'Unroll-and-Jam & Loop Tiling (Blocking)',
        'Loop Skewing, Fusion & Fission',
        'Swing Modulo Scheduling (II, ResMII, RecMII)',
      ],
      slides: [
        {
          id: 'scev-ive-and-osr',
          title: 'Scalar Evolution (SCEV), IV Elimination & Operator Strength Reduction',
          subtitle:
            'Representing affine induction chains algebraically to replace expensive loop multiplies with cheap pointer adds',
          tag: 'Internals · Scalar Evolution',
          fragments: 2,
          takeaway:
            'Scalar Evolution (SCEV) captures induction recurrences as {start, +, step}<L>, letting OSR rewrite base + i * stride multiplies into incremental pointer adds p += stride and eliminate dead IVs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="LLVM ScalarEvolution (SCEV) → Operator Strength Reduction (OSR) & IV Elimination"
                filename="scev_osr_iv.c"
                language="c"
                code={`// Before OSR & IndVarSimplify:
for (int i = 0; i < N; i++) {
    int *p = base + i * stride;   // SCEV: {base, +, 4*stride}<L> (imul each iter!)
    sum += *p;
}

// After OSR + IV Elimination (LSR in LLVM):
int *p = base;                    // Promoted derived IV becomes primary pointer
int *end = base + N * stride;     // Trip-count test rewritten to pointer compare!
while (p != end) {
    sum += *p;
    p += stride;                  // Single ADD replaces i++, i*stride, and base+...
}`}
                steps={[
                  {
                    title: 'Affine Derived IV Multiply',
                    lines: [2, 3],
                    tag: 'Pre-OSR',
                    explanation:
                      'Inside the original loop, computing base + i * stride executes an integer multiply on every iteration alongside maintaining basic IV i.',
                  },
                  {
                    title: 'OSR + Linear Function Test Replacement',
                    lines: [8, 9, 10, 12],
                    tag: 'SCEV + LSR',
                    explanation:
                      'Strength Reduction initializes pointer p = base and steps p += stride; LFTR replaces i < N with p != end, deleting i completely.',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">
                      1. SCEV Recurrences: <code>&#123;start, +, step&#125;</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      LLVM <strong>ScalarEvolution</strong> encodes any linear loop counter as{' '}
                      <code>&#123;start, +, step&#125;&lt;L&gt;</code>. With{' '}
                      <code>base = 0x1000</code> and <code>stride = 4</code> ints (16 bytes),{' '}
                      <code>p</code> is <code>&#123;0x1000, +, 16&#125;&lt;L&gt;</code>—generating{' '}
                      <code>0x1000, 0x1010, 0x1020, ...</code>! Nested loops simply nest braces:{' '}
                      <code>&#123;&#123;A, +, 4*N&#125;&lt;outer&gt;, +, 4&#125;&lt;inner&gt;</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. OSR + IV Elimination (IVE / LFTR)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>OSR</strong> (Operator Strength Reduction) replaces the multiply{' '}
                      <code>i * stride</code> with an incremental add <code>p += stride</code>. Once{' '}
                      <code>i</code> only feeds <code>i &lt; N</code>,{' '}
                      <strong>LFTR</strong> (Linear Function Test Replacement) rewrites the exit
                      test to <code>p != end</code>—allowing <strong>IVE</strong> to delete{' '}
                      <code>i</code> and free a CPU register!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle unit difference between C pointer math and LLVM IR bytes: in C,
                adding <code>stride</code> to an <code>int *</code> automatically multiplies by{' '}
                <code>sizeof(int) = 4</code>, which is why LLVM&apos;s byte-level SCEV writes{' '}
                <code>&#123;base, +, 4*stride&#125;&lt;L&gt;</code>.
              </p>
              <p>
                <strong>Watch the integer-wraparound safety check:</strong> Rewriting{' '}
                <code>i &lt; N</code> into <code>p != end</code> is only legal if the counter
                cannot overflow and wrap around! In LLVM, signed C increments carry the{' '}
                <code>nsw</code> (No Signed Wrap) flag (because signed overflow is undefined
                behavior in C/C++), and unsigned counters carry <code>nuw</code> (No Unsigned Wrap).
                If neither flag can be proved (e.g., 32-bit <code>unsigned i</code> on a 64-bit
                CPU), <code>IndVarSimplify</code> either keeps the loop test intact or widens{' '}
                <code>i</code> to 64 bits first.
              </p>
            </>
          ),
          references: [
            {
              label: 'Operator Strength Reduction',
              authors: 'Cooper, K. D., Simpson, L. T. & Vick, C. A.',
              venue: 'ACM TOPLAS 23(5), pp. 603–625',
              year: 2001,
              note: 'Fast SSA-based OSR using Tarjan SCCs on the SSA graph.',
            },
          ],
          terms: [
            'Scalar Evolution (SCEV)',
            'IV Elimination (IVE) & Operator Strength Reduction (OSR)',
          ],
        },
        {
          id: 'classical-loop-transforms-taxonomy',
          title: 'Unroll-and-Jam, Tiling (Blocking), Skewing & Fusion / Fission',
          subtitle:
            'The classical transformation toolkit balancing instruction-level parallelism, L1/L2 cache capacity, and register pressure',
          tag: 'Internals · Loop Transformation Toolkit',
          fragments: 4,
          takeaway:
            'Unroll-and-Jam boosts register reuse, Tiling (strip-mine + interchange) pins working sets inside L1/L2 caches, Skewing exposes parallel coordinates, and Fusion/Fission trades temporal locality against register spills.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Unrolling &amp; Unroll-and-Jam</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    <strong>Unrolling</strong> copies the inner loop body <span className="mono">k</span>{' '}
                    times (fewer branches, more instruction-level parallelism).{' '}
                    <strong>Unroll-and-Jam</strong> unrolls the <em>outer</em> loop (say{' '}
                    <code>i += 2</code>) and jams both copies into one inner loop <code>j</code>:
                    now <code>B[j]</code> loads once into a CPU register and serves both{' '}
                    <code>A[i][j]</code> and <code>A[i+1][j]</code>—halving memory reads!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Loop Tiling / Blocking (Strip-Mine + Swap)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    Split <span className="mono">for i in 0..N</span> into outer tile{' '}
                    <span className="mono">ii += B</span> and inner{' '}
                    <span className="mono">i in ii..ii+B</span>, then swap tile loops outside.
                    With <code>B = 32</code> floats, three sub-matrices take{' '}
                    <code>3 × 32² × 4B = 12 KiB</code>—staying hot inside 32 KiB L1d instead of
                    spilling to DRAM!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Skewing (Straightening Diagonal Chains)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    When a 2D recurrence like <code>A[i][j] = A[i-1][j+1] + 1</code> has{' '}
                    <span className="mono">d = (1, -1)</span>, neither loop swaps directly.
                    Skewing <span className="mono">j&apos; = i + j</span> converts{' '}
                    <span className="mono">d = (1, -1)</span> to <span className="mono">(1, 0)</span>{' '}
                    so inner <span className="mono">j&apos;</span> runs cleanly across SIMD lanes
                    (and optional swap gives independent threads!).
                  </p>
                </div>
              </Fragment>
              <Fragment index={4} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    4. Loop Fusion vs. Fission (Distribution)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    <strong>Fusion</strong> merges consecutive loops sharing <code>tmp[i]</code> so
                    values pass through registers instead of bouncing to DRAM (legal iff no backward
                    dependence is introduced). <strong>Fission</strong> splits one fat loop into two
                    smaller loops to cure register spilling or isolate a cyclic recurrence so the
                    other statements vectorize!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of these four transforms as knobs balancing three finite CPU resources:
                <strong>registers</strong> (tiny, ~16–32 vector regs), <strong>L1/L2 caches</strong>{' '}
                (kilobytes), and <strong>execution pipelines</strong> (SIMD lanes &amp; cores).
              </p>
              <ul>
                <li>
                  <strong>Too much Unroll-and-Jam or Fusion:</strong> live variables exceed the
                  CPU&apos;s 16 AVX2 <code>YMM</code> registers, forcing the compiler to{' '}
                  <strong>spill</strong> values onto the stack in memory—ironically making the loop
                  slower!
                </li>
                <li>
                  <strong>Tiling trade-off:</strong> Tile size <code>B</code> too small adds loop
                  overhead; too large overflows L1d and brings back capacity misses.
                </li>
                <li>
                  <strong>Skewing trade-off:</strong> Loop bounds become triangular (like{' '}
                  <code>jp = i..i+M</code>), adding slight branch/index arithmetic in exchange for
                  unlocking SIMD or multi-core parallelism.
                </li>
              </ul>
            </>
          ),
          terms: ['Unroll-and-Jam & Loop Tiling (Blocking)', 'Loop Skewing, Fusion & Fission'],
        },
        {
          id: 'tiling-and-fusion-worked-numbers',
          title: 'Worked Numbers: L1 Cache Tiling & Loop Fission Rescuing SIMD',
          subtitle:
            'Comparing working-set bytes, arithmetic intensity, and why splitting one loop unlocks 8-wide AVX2',
          tag: 'Internals · Worked Numerical Intuition',
          fragments: 0,
          takeaway:
            'Tiling shrinks GEMM working sets from 768 KiB to 12 KiB (21× higher FLOP/byte ratio), while Fission isolates a single loop-carried RAW statement so sibling array ops vectorize.',
          visual: <TilingAndFissionSvg />,
          notes: (
            <>
              <p>Trace the exact arithmetic shown in both halves of the diagram:</p>
              <ul>
                <li>
                  <strong>Left (Tiling <code>C += A * B</code> for <code>N = 256</code> floats):</strong>{' '}
                  Each matrix holds <code>256 × 256 × 4B = 256 KiB</code>, so all three occupy{' '}
                  <code>768 KiB</code>—24× larger than a 32 KiB L1d cache! Each tile of size{' '}
                  <code>Bt × Bt</code> performs <code>2 · Bt³</code> FLOPs (multiply + add) while
                  reading <code>3 · Bt² · 4B = 12 · Bt²</code> bytes. Dividing gives{' '}
                  <strong>Arithmetic Intensity</strong> = <code>(2 · Bt³) / (12 · Bt²) = Bt / 6</code>.
                  Picking <code>Bt = 32</code> yields <code>3 × 1024 × 4B = 12 KiB</code> (safely
                  inside L1d) and <code>32 / 6 ≈ 5.33 FLOP/byte</code>!
                </li>
                <li>
                  <strong>Right (Fission vs. Fusion):</strong> In the combined loop, statement{' '}
                  <code>S1: A[i] = A[i-1] + 1</code> has a distance-1 RAW dependence (each step
                  waits for the previous result), preventing AVX2 from running 8 iterations at once.
                  Splitting <code>S1</code> and <code>S2</code> into two loops keeps only{' '}
                  <code>S1</code> scalar while <code>S2: B[i] = C[i] * 2</code> runs 8-wide AVX2!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'swing-modulo-scheduling',
          title: 'Swing Modulo Scheduling: Software Pipelining Across Initiation Interval II',
          subtitle:
            'Overlapping successive loop iterations in flight so hardware pipelines stay saturated between ResMII and RecMII bounds',
          tag: 'Internals · Software Pipelining',
          fragments: 2,
          takeaway:
            'Modulo scheduling starts a new iteration every II >= max(ResMII, RecMII) cycles; Swing Modulo Scheduling orders instructions along critical recurrences without exploding register lifetimes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SwingModuloScheduleSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Lower Bounds: II, ResMII &amp; RecMII</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Initiation Interval (II)</strong> = cycles between starting iteration{' '}
                      <code>k</code> and iteration <code>k+1</code>. It cannot beat{' '}
                      <span className="mono">MII = max(ResMII, RecMII)</span>.{' '}
                      <strong>ResMII</strong> ={' '}
                      <span className="mono">max ceil(ops / units)</span> (e.g. 2 loads / 2 ports =
                      1; 3 muls / 1 pipe = 3). <strong>RecMII</strong> ={' '}
                      <span className="mono">max ceil(latency / distance)</span> (e.g. 4-cycle add /
                      dist 1 = 4!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Swing Modulo Scheduling (SMS)?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Software pipelining</strong> overlaps stages of consecutive iterations:
                      a <em>Prologue</em> fills the pipe, the <em>Steady Kernel</em> repeats every{' '}
                      <code>II</code> cycles, and an <em>Epilogue</em> drains tail iterations.{' '}
                      <strong>SMS</strong> places instructions bidirectionally (top-down and
                      bottom-up) along recurrence cycles—keeping live register counts minimal while
                      still hitting <code>MII</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the time column <code>t = [4..5]</code> inside the green dashed{' '}
                <strong>STEADY KERNEL</strong> box in the SVG above:
              </p>
              <ul>
                <li>
                  Iteration <code>k = 0</code> is executing its final stage <code>S2: ST</code>.
                </li>
                <li>
                  Simultaneously, iteration <code>k = 1</code> is executing <code>S1: MUL</code>.
                </li>
                <li>
                  Simultaneously, iteration <code>k = 2</code> is starting <code>S0: LD</code>.
                </li>
              </ul>
              <p>
                Three iterations are in flight at once! Each iteration still takes 6 cycles from
                start to finish (3 stages × 2 cycles), yet one full iteration <em>finishes</em>{' '}
                every <code>II = 2</code> cycles—a 3× throughput jump.
              </p>
              <p>
                <strong>How to break a <code>RecMII</code> bottleneck:</strong> Suppose{' '}
                <code>sum = sum + A[i]</code> has 4-cycle floating-point add latency across distance{' '}
                <code>d = 1</code>: <code>RecMII = 4 / 1 = 4</code> cycles. Accumulating into 4
                independent partial sums (<code>s0, s1, s2, s3</code>) raises the distance of each
                cycle to <code>4</code>, dropping <code>RecMII</code> to <code>4 / 4 = 1</code>{' '}
                cycle! LLVM&apos;s <code>MachinePipeliner</code> implements SMS for DSP/in-order
                targets such as Hexagon, PowerPC, and embedded ARM Cortex.
              </p>
            </>
          ),
          references: [
            {
              label: 'Swing Modulo Scheduling: A Lifetime-Sensitive Approach',
              authors: 'Llosa, J., González, A., Ayguadé, E. & Valero, M.',
              venue: 'IEEE/ACM PACT, pp. 80–86',
              year: 1996,
              note: 'Introduces lifetime-minimizing bidirectional ordering for modulo scheduling.',
            },
          ],
          terms: ['Swing Modulo Scheduling (II, ResMII, RecMII)'],
        },
        {
          id: 'check-ch5-2-1',
          title: 'Diagnostic Check: SCEV, Tiling, Fusion/Fission & Modulo Scheduling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Initiation Interval II is bounded below by max(ResMII, RecMII), while splitting an accumulator across multiple registers increases recurrence distance and lowers RecMII.',
          visual: (
            <CheckQuestion
              scenario="An inner DSP loop executes 2 loads (2 load pipes available -> ResMII = 1), 3 FP multiplies (1 pipe -> ResMII = 3), and has a loop-carried accumulation `acc = acc + val` with 4-cycle FP add latency and distance 1."
              prompt="What is the Minimum Initiation Interval (MII) for Swing Modulo Scheduling, and how can a compiler reduce it?"
              options={[
                {
                  id: 'a',
                  label: 'MII = max(3, 4) = 4 cycles (RecMII-bound); split acc into 2+ partial accumulators (or unroll) to hit ResMII = 3',
                  detail: 'Increasing recurrence distance d from 1 to 2 halves RecMII from 4/1=4 to 4/2=2, dropping MII to max(3, 2) = 3.',
                },
                {
                  id: 'b',
                  label: 'MII = ResMII + RecMII = 7 cycles; apply Loop Fusion to drop latency to 1 cycle',
                  detail: 'Resource and recurrence bounds add linearly across pipeline stages.',
                },
                {
                  id: 'c',
                  label: 'MII = 1 cycle because Swing Modulo Scheduling executes all 3 FP multiplies in parallel',
                  detail: 'Overlapping iterations bypasses physical multiplier pipe limits.',
                },
                {
                  id: 'd',
                  label: 'MII = 2 cycles using Loop Tiling inside the Prologue stage',
                  detail: 'Strip-mining eliminates loop-carried FP addition latency.',
                },
              ]}
              correctId="a"
              explanation="MII = max(ResMII, RecMII). Here ResMII = max(2/2, 3/1) = 3 cycles, while the 4-cycle distance-1 recurrence forces RecMII = 4/1 = 4 cycles, so MII = 4. Accumulating into two independent registers (distance 2, or unrolling with fast-math reduction reassociation) drops RecMII to 4/2 = 2, letting the loop schedule at the resource limit II = 3."
            />
          ),
          notes: (
            <>
              <p>Verify every option against the two lower-bound formulas:</p>
              <ul>
                <li>
                  <strong>Option A (correct):</strong> Resource bound ={' '}
                  <code>max(ceil(2/2), ceil(3/1)) = max(1, 3) = 3</code>. Recurrence bound ={' '}
                  <code>ceil(4 / 1) = 4</code>. So <code>MII = max(3, 4) = 4</code>. Using 2
                  partial accumulators turns distance <code>1</code> into <code>2</code>, dropping{' '}
                  <code>RecMII</code> to <code>4/2 = 2</code> and giving{' '}
                  <code>MII = max(3, 2) = 3</code>!
                </li>
                <li>
                  <strong>Option B (wrong):</strong> You take the <code>max</code>, not the sum,
                  because hardware resource use and recurrence wait overlap in time.
                </li>
                <li>
                  <strong>Option C (wrong):</strong> Software pipelining can never conjure extra
                  physical multiplier units—1 pipe running 3 multiplies cannot beat 3 cycles.
                </li>
                <li>
                  <strong>Option D (wrong):</strong> Tiling improves cache locality across outer
                  loops; it does not alter instruction-level FP add latency.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'polyhedral-sota-and-production-tuning',
      number: '5.2.2',
      title: 'Polyhedral Compilation, MLIR/Halide/VPlan SOTA, Production Forensics & Lab',
      depth: 'sota',
      summary:
        'Start with a plain-English geometric SCoP primer, unify affine transformations via Farkas Lemma and ISL polyhedral scheduling, weigh compile-time scaling against dynamic alias-versioning guards, inspect 2024–2026 MLIR/Halide/VPlan SOTA, diagnose -Rpass-missed logs, and experiment inside LoopDependencePolyhedralLab.',
      prerequisites: ['Section 5.2.1 (SCEV, Tiling, Fusion/Fission & Modulo Scheduling)'],
      terms: [
        'Polyhedral Compilation & SCoP',
        'Affine Map, Farkas Lemma & ISL',
        'Runtime Alias Versioning Guards',
        'MLIR affine & transform Dialects',
        'Halide/TVM Schedules, LLVM VPlan & -Rpass-missed',
      ],
      slides: [
        {
          id: 'polyhedral-model-plain-english-primer',
          title: 'Plain-English Polyhedral Primer: SCoP, Affine Maps, Farkas & ISL',
          subtitle:
            'Understanding the exact vocabulary before reading the polyhedral optimization equations',
          tag: 'SOTA · Zero-Jargon Primer',
          fragments: 2,
          takeaway:
            'A SCoP restricts loops to affine bounds and indices so every iteration nest forms a geometric polytope—letting ISL synthesize fused, tiled, and skewed loops in one pass.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <ScopTrianglePolytopeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. SCoP, Affine Map &amp; ISL</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      A <strong>SCoP</strong> (Static Control Part) is a loop region where bounds
                      and array indices are <strong>affine maps</strong>—sums of constants and
                      integer multiples of loop counters like <code>2*i + j + 1</code> (no{' '}
                      <code>i*j</code> or <code>while</code>). <strong>ISL</strong> (Integer Set
                      Library) manipulates these shapes mathematically and prints clean nested{' '}
                      <code>for</code> loops back out!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Farkas Lemma &amp; Runtime Alias Guards
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Farkas Lemma</strong> is a linear-algebra shortcut that turns
                      &ldquo;valid for <em>every</em> dot in the triangle&rdquo; into a finite list
                      of inequalities solved automatically for an optimal schedule{' '}
                      <code>θ</code>. When C pointers might overlap (<em>MayAlias</em>), compilers
                      guard the fast polyhedral loop with <code>K(K-1)/2</code>{' '}
                      <strong>runtime alias guards</strong> checking non-overlapping address ranges.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the blue triangle on the left of the diagram: the triangular loop{' '}
                <code>for (i=0; i&lt;4; i++) for (j=0; j&lt;=i; j++)</code> runs{' '}
                <code>1 + 2 + 3 + 4 = 10</code> iterations, each drawn as a solid blue dot inside a
                polygon!
              </p>
              <p>
                Earlier in Section 5.1.2, you learned three separate matrix tricks (interchange,
                reversal, skewing) plus tiling and fusion as hand-picked steps. The{' '}
                <strong>polyhedral model</strong> unifies <em>all</em> of them into a single
                question: &ldquo;Assign every dot <code>i⃗</code> an integer execution timestamp{' '}
                <code>θ(i⃗)</code> such that every producer dot gets a strictly smaller timestamp
                than every consumer dot (<code>θ(consumer) − θ(producer) ≥ 1</code>).&rdquo;
              </p>
              <p>
                Next slide shows the exact three-line Farkas Lemma formulation used by production
                polyhedral tools like Pluto and LLVM Polly—and why real C++ compilers hit two walls
                with it.
              </p>
            </>
          ),
          terms: ['Polyhedral Compilation & SCoP', 'Affine Map, Farkas Lemma & ISL'],
        },
        {
          id: 'polyhedral-farkas-isl-and-tradeoffs',
          title: 'Polyhedral Compilation (Farkas Lemma & ISL) vs. Scalability & Runtime Guards',
          subtitle:
            'Representing whole loop nests as integer polytopes to synthesize tiling, fusion, and skewing in one unified ILP solve—and where it hits production walls',
          tag: 'Advanced · Polyhedral Theory & Trade-Offs',
          fragments: 0,
          takeaway:
            'Farkas Lemma turns universally quantified dependence constraints into linear constraints over schedule coefficients solved by ISL, but exponential ILP compile times and O(K²) pointer-alias runtime guards restrict SCoPs to hot kernels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PolyhedralVsGuardsSvg />
              <Derivation
                title="Farkas Lemma Affine Scheduling Formulation (Feautrier / Pluto)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Static Control Part (SCoP) Domain Polyhedron',
                    tex: '\\mathcal{D}_S = \\{ \\vec{i} \\in \\mathbb{Z}^d \\mid A_S \\vec{i} + B_S \\vec{p} + \\vec{c}_S \\ge \\vec{0} \\}',
                    note: 'Bounds and subscripts are affine functions of loop vars i⃗ and runtime params p⃗ (like N, M). E.g. 0 ≤ i ≤ N-1 becomes i ≥ 0 and -i + N - 1 ≥ 0.',
                  },
                  {
                    label: '2. Affine Multidimensional Schedule θ(i⃗)',
                    tex: '\\theta_S(\\vec{i}) = \\vec{\\phi}_S \\cdot \\vec{i} + \\vec{\\psi}_S \\cdot \\vec{p} + c_S, \\qquad \\forall (\\vec{i}, \\vec{j}) \\in \\mathcal{D}_{ij}: \\; \\theta_T(\\vec{j}) - \\theta_S(\\vec{i}) \\ge 1',
                    note: 'Example: for A[i] = A[i-1] + 1, choosing θ(i) = 1·i + 0 gives θ(i) - θ(i-1) = 1 ≥ 1! One schedule map subsumes fusion, fission, skewing, reversal, interchange, and tiling.',
                  },
                  {
                    label: '3. Farkas Lemma Linearization + ISL Codegen',
                    tex: '\\theta_T(\\vec{j}) - \\theta_S(\\vec{i}) - 1 = \\lambda_0 + \\vec{\\lambda}^T (D \\vec{z} + \\vec{d}) \\ge 0, \\quad \\lambda_0, \\vec{\\lambda} \\ge 0',
                    note: 'Eliminates quantified loop vector z=(i⃗,j⃗) into pure linear inequalities solved by Integer Linear Programming (Pluto) and printed as nested C/LLVM loops by ISL.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Plain-English reading of the symbols in Steps 1–3:</strong>
              </p>
              <ul>
                <li>
                  <code>D_S</code> = the set of valid iteration dots for statement <code>S</code>;{' '}
                  <code>p⃗</code> = runtime loop bounds like <code>N</code>.
                </li>
                <li>
                  <code>θ_S(i⃗)</code> = the execution timestamp formula whose unknown weights{' '}
                  <code>φ⃗_S, ψ⃗_S, c_S</code> the compiler wants to solve for.
                </li>
                <li>
                  <code>D·z⃗ + d⃗ ≥ 0</code> = all inequality bounds describing valid producer/consumer
                  pairs <code>z⃗ = (i⃗, j⃗)</code>. Multiplying those non-negative bounds by unknown
                  non-negative weights <code>λ⃗ ≥ 0</code> and adding <code>λ_0 ≥ 0</code>{' '}
                  automatically guarantees the result is <code>≥ 0</code> for <em>every</em> point!
                </li>
              </ul>
              <p>
                <strong>Why Polly and Graphite stayed opt-in under <code>-O3</code>:</strong>
              </p>
              <ul>
                <li>
                  <strong>Compile-time scalability:</strong> Integer Linear Programming (ILP) and{' '}
                  <strong>ISL</strong> Presburger set operations grow super-linearly past ~10–15
                  statements or deep nests, hurting CI build times.
                </li>
                <li>
                  <strong>O(K²) runtime alias-guard explosion:</strong> Passing <code>K</code> raw{' '}
                  <code>float*</code> pointers without <code>restrict</code> forces{' '}
                  <code>K(K-1)/2</code> overlap checks (<code>K = 6 → 15</code> checks;{' '}
                  <code>K = 8 → 28</code> checks)—bloating instruction cache and branches on short
                  loops!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Practical Automatic Polyhedral Parallelizer and Locality Optimizer (Pluto)',
              authors: 'Bondhugula, U., Hartono, A., Ramanujam, J. & Sadayappan, P.',
              venue: 'ACM PLDI, pp. 101–113',
              year: 2008,
              note: 'Formulates communication-minimizing tiling and parallelism via Farkas Lemma ILP.',
            },
            {
              label: 'isl: An Integer Set Library for the Polyhedral Model',
              authors: 'Verdoolaege, S.',
              venue: 'Mathematical Software (ICMS), LNCS 6327, pp. 299–302',
              year: 2010,
              note: 'Core Presburger set and AST generation library powering LLVM Polly, GCC Graphite, and PPCG.',
            },
          ],
          terms: [
            'Polyhedral Compilation & SCoP',
            'Affine Map, Farkas Lemma & ISL',
            'Runtime Alias Versioning Guards',
          ],
        },
        {
          id: 'sota-2024-2026-mlir-halide-vplan',
          title: '2024–2026 SOTA: MLIR affine/transform, Halide/TVM Schedules & LLVM VPlan',
          subtitle:
            'How modern AI and CPU compilers combine polyhedral precision with composable schedule IRs and predicated vector planning',
          tag: 'SOTA · 2024–2026 Loop Infrastructure',
          fragments: 3,
          takeaway:
            'Instead of brittle black-box C++ heuristics, 2024–2026 compilers separate math from schedule (Halide/TVM, MLIR transform dialect) and unify outer-loop + masked predication in LLVM VPlan.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. MLIR <code>affine</code> &amp; <code>transform</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      MLIR&apos;s <code>affine</code> dialect keeps exact polyhedral maps directly
                      inside SSA IR (zero fragile SCoP recovery from pointer math!). The composable{' '}
                      <strong>MLIR <code>transform</code> dialect</strong> (2023–2026) represents
                      tiling, fusion, and vectorization as explicit IR ops scripted by autotuners or
                      target backends.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Halide &amp; Apache TVM Schedules
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Halide</strong> and <strong>TVM TensorIR</strong> split{' '}
                      <em>what</em> to compute (pure math) from <em>how</em> to loop it (explicit{' '}
                      <strong>schedule trees</strong>: <code>split</code>, <code>reorder</code>,{' '}
                      <code>compute_at</code>, <code>vectorize</code>). Autoschedulers search
                      millions of legal schedules without ever changing the math!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. LLVM <code>VPlan</code> Vectorization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>VPlan (Vectorization Plan)</strong> models candidate vectorized loops
                      as a separate blueprint IR before rewriting LLVM IR—supporting exact cost
                      models, <strong>predication</strong> (per-lane bitmasks on AVX-512/SVE for
                      branches and tail elements), and <strong>outer-loop vectorization</strong>{' '}
                      (packing outer iterations across SIMD lanes!).
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why Schedule IRs Beat Monolithic Pass Flags">
                In MLIR <code>transform</code> and TVM MetaSchedule (2023–2026), kernel engineers
                write reproducible transformation scripts (tile to L2 → tile to L1 → vectorize
                inner lane → unroll-and-jam registers) that fail loudly at compile time if a
                precondition breaks—turning compiler tuning from guesswork into versioned code!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                A concrete example makes <strong>Halide / TVM schedule separation</strong> click
                immediately. Suppose you define a 1-line blur filter:{' '}
                <code>blur(x, y) = (in(x-1, y) + in(x, y) + in(x+1, y)) / 3</code>.
              </p>
              <ul>
                <li>
                  The math never changes. To tune for a CPU with 32 KiB L1d and 8-wide AVX2, you
                  write a separate schedule recipe: <code>split(y, yo, yi, 32)</code> (tile rows),{' '}
                  <code>parallel(yo)</code> (threads on outer tiles), and{' '}
                  <code>vectorize(x, 8)</code> (AVX2 SIMD across inner columns).
                </li>
                <li>
                  Notice how MLIR&apos;s <code>affine</code> dialect solves the brittle SCoP
                  extraction problem from the previous slide: high-level tensor ops from Chapter 11
                  (AI Compilers, MLIR, Triton &amp; XLA) enter <code>affine.for</code> with exact
                  loop bounds and index maps already preserved!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Halide: A Language and Compiler for Optimizing Parallelism, Locality, and Recomputation in Image Processing Pipelines',
              authors: 'Ragan-Kelley, J. et al.',
              venue: 'ACM PLDI, pp. 519–530',
              year: 2013,
              note: 'Pioneered separating pure functional algorithm definitions from schedule trees.',
            },
            {
              label: 'MLIR: Scaling Compiler Infrastructure for Domain Specific Computation',
              authors: 'Lattner, C. et al.',
              venue: 'IEEE/ACM CGO, pp. 2–14',
              year: 2021,
              note: 'Introduces MLIR multi-level dialects including affine and structured loop transforms.',
            },
          ],
          terms: ['MLIR affine & transform Dialects', 'Halide/TVM Schedules, LLVM VPlan & -Rpass-missed'],
        },
        {
          id: 'staff-prod-rpass-restrict-gemm',
          title: 'Staff Prod Forensics: -Rpass-missed, __restrict__ & GEMM Cache Blocking',
          subtitle:
            'Diagnosing missed vectorization in real builds, curing runtime alias-check explosion, and sizing 3-level GEMM tiles',
          tag: 'Production · Staff Diagnostics & Sizing',
          fragments: 2,
          takeaway:
            'Inspect -Rpass-missed=loop-vectorize to spot alias-check or dependence blockers, add __restrict__ to crush O(K²) runtime guards, and size GEMM micro-tiles to 32 KiB L1d / 256 KiB L2 caches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <CodeWalkthrough
                title="Reading Clang Optimization Remarks & Fixing Runtime Alias-Check Explosion"
                filename="prod_vectorize_forensics.sh"
                language="bash"
                code={`# 1. Ask Clang WHY a hot loop stayed scalar:
clang++ -O3 -march=native -Rpass=loop-vectorize \\
  -Rpass-missed=loop-vectorize -Rpass-analysis=loop-vectorize kernel.cpp

# Typical Staff Incident Output (6 pointer args => 6*5/2 = 15 runtime checks!):
# remark: loop not vectorized: cannot prove pointers are disjoint;
#         runtime pointer checks exceed threshold (15 > 8) [-Rpass-missed=loop-vectorize]

# 2. Production Fix: promise non-aliasing in C/C++ signature:
# void saxpy_multi(int n, float *__restrict__ out, const float *__restrict__ a, ...)
# -> Emits 0 runtime overlap guards, drops scalar fallback bloat, and vectorizes 8-wide AVX2!`}
                steps={[
                  {
                    title: 'Emit Vectorization Remarks',
                    lines: [2, 3],
                    tag: '-Rpass-missed',
                    explanation:
                      '-Rpass-missed tells Clang to print the exact reason a loop could not be vectorized or unrolled.',
                  },
                  {
                    title: 'Diagnose O(K^2) Guard Threshold',
                    lines: [5, 6, 7],
                    tag: 'Alias Explosion',
                    explanation:
                      'Without static non-aliasing, K = 6 pointers require 6*5/2 = 15 pairwise overlap checks, exceeding LLVM\'s guard cap (8) and aborting vectorization.',
                  },
                  {
                    title: 'Eliminate Guards with __restrict__',
                    lines: [10, 11],
                    tag: 'ScopedNoAlias',
                    explanation:
                      'Annotating disjoint pointer arguments with __restrict__ drops runtime overlap checks to 0 and unlocks clean 8-wide SIMD codegen.',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. GEMM L1 / L2 Cache Blocking Math</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      For <code>C[M×N] += A[M×K] * B[K×N]</code> in <code>float32</code> (4B):
                      pick register micro-tile <span className="mono">m_r=6 × n_r=16</span> (12
                      AVX2 accumulators in 16 YMM regs, leaving 4 regs to stream A &amp; B!). Pack{' '}
                      <span className="mono">B_panel</span> (
                      <span className="mono">256×128×4B = 128 KiB</span>) +{' '}
                      <span className="mono">A_block</span> (
                      <span className="mono">64×256×4B = 64 KiB</span>) inside{' '}
                      <strong>256 KiB L2</strong>, and L1 slice{' '}
                      <span className="mono">256×16×4B = 16 KiB</span> inside{' '}
                      <strong>32 KiB L1d</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Arithmetic Intensity Hits &gt;90% Peak FLOPs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Arithmetic Intensity</strong> = FLOPs divided by bytes transferred.
                      Each <span className="mono">64 × 128 × 256</span> tile runs{' '}
                      <span className="mono">2·64·128·256 = 4.19M FLOPs</span> while loading{' '}
                      <span className="mono">(64·256 + 256·128)·4B = 192 KiB (196,608 B)</span>—jumping
                      from <strong>0.25 FLOP/B</strong> (untiled) to{' '}
                      <strong>21.3 FLOP/B</strong>, keeping dual FMA units busy!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three production flags in <code>prod_vectorize_forensics.sh</code>:
              </p>
              <ul>
                <li>
                  <code>-Rpass=loop-vectorize</code> confirms loops that <em>did</em> vectorize
                  (prints vector width and interleaving factor).
                </li>
                <li>
                  <code>-Rpass-missed=loop-vectorize</code> lists loops that stayed scalar and the
                  exact blocker (e.g. <code>15 &gt; 8</code> runtime checks).
                </li>
                <li>
                  <code>-Rpass-analysis=loop-vectorize</code> adds deeper details like signed/unsigned
                  counter wraparound or unaligned memory warnings.
                </li>
              </ul>
              <p>
                <strong>Warning on <code>__restrict__</code>:</strong> It is a <em>promise</em> to
                the compiler—if two pointers you marked <code>__restrict__</code> actually overlap
                at runtime, the program has undefined behavior (silent wrong results). Double-check
                call sites before adding it!
              </p>
              <p>
                After compiling, confirm real hardware behavior with <code>llvm-mca</code> (static
                pipeline throughput analyzer) and{' '}
                <code>perf stat -e L1-dcache-load-misses</code> (actual CPU miss counters).
              </p>
            </>
          ),
          terms: ['Halide/TVM Schedules, LLVM VPlan & -Rpass-missed'],
        },
        {
          id: 'loop-dependence-polyhedral-lab',
          title: 'Interactive Lab: Iteration Spaces, Dependence Vectors & Polyhedral Tiling',
          subtitle:
            'Predict → Observe → Explain across Stride-N Interchange, Illegal RAW Swaps, Skewing & L1 GEMM Tiling',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Every loop transformation reduces to checking unimodular legality U·d⃗ ≻ 0⃗ on Z^d, aligning inner stride with cache lines, and sizing tiles to L1d capacity without alias guards.',
          visual: <LoopDependencePolyhedralLab />,
          notes: (
            <>
              <p>
                Work through all four presets starting at <strong>0. Predict</strong> before
                clicking <strong>Next</strong>:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Stride-N &amp; Interchange):</strong> Compare column-major walk{' '}
                  <code>1..4</code> across 4 cache lines against row-major walk after swapping with{' '}
                  <code>U = [[0, 1], [1, 0]]</code>. Watch misses fall from 16 to 4 in the 4×4 model.
                </li>
                <li>
                  <strong>Preset 2 (RAW &amp; Illegal Interchange):</strong> Notice in Step 2 how
                  the red dependence arrow points <em>backward</em> from <code>W:2nd</code> to{' '}
                  <code>R:1st</code>, proving <code>U·d = (-1, +1) ≺ 0</code> breaks correctness.
                </li>
                <li>
                  <strong>Preset 3 (Skewing &amp; Parallelism):</strong> Watch skewing{' '}
                  <code>U = [[1, 0], [1, 1]]</code> turn diagonal arrows into straight-down arrows{' '}
                  <code>(1, 0)</code> (inner SIMD), and then optional swapping turn them into
                  straight-right arrows <code>(0, 1)</code> (independent CPU threads!).
                </li>
                <li>
                  <strong>Preset 4 (L1 Tiling &amp; __restrict__):</strong> Check the tile-sizing
                  inequality <code>3·Bt²·4B ≤ 32 KiB</code> and watch <code>__restrict__</code>{' '}
                  eliminate <code>O(K²)</code> runtime overlap guards.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-ch5-2-2',
          title: 'Diagnostic Check: Polyhedral Scheduling, VPlan & -Rpass-missed Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Adding __restrict__ eliminates O(K²) runtime pointer-overlap checks while L1/L2 cache blocking transforms memory-bound kernels into compute-bound FMA loops.',
          visual: (
            <CheckQuestion
              scenario="A staff engineer compiles a stencil kernel taking 7 `float*` array pointers with `clang++ -O3 -Rpass-missed=loop-vectorize` and sees: `loop not vectorized: cannot prove pointers are disjoint; runtime pointer checks exceed threshold (21 > 8)`."
              prompt="What caused the `21` runtime checks, and what is the cleanest production fix?"
              options={[
                {
                  id: 'a',
                  label: 'LLVM VPlan lacks predication support for 7 arrays; rewrite the loop with `goto` backedges',
                  detail: 'Manually lowering loops to goto forces VPlan to skip alias checks.',
                },
                {
                  id: 'b',
                  label: 'Farkas Lemma failed because 7 arrays exceed 32 KiB L1d; shrink tile size to B = 2',
                  detail: 'Reducing the L1 tile size lowers the number of pointer arguments checked.',
                },
                {
                  id: 'c',
                  label: 'Swing Modulo Scheduling inserted 21 prologue stages; pass `-fno-unroll-loops`',
                  detail: 'Disabling unrolling keeps runtime guard counts below the 8-check cap.',
                },
                {
                  id: 'd',
                  label: 'Pairwise overlap tests over K=7 pointers cost K(K-1)/2 = 21 checks; mark non-aliasing pointers `__restrict__`',
                  detail: 'Static `restrict` / `ScopedNoAlias` guarantees disjoint memory, dropping runtime guards from 21 to 0.',
                },
              ]}
              correctId="d"
              explanation="With K = 7 potentially-aliasing pointers, proving pairwise non-overlap at runtime requires 7 * 6 / 2 = 21 range-intersection checks—exceeding LLVM's runtime-check profitability threshold (8), so the vectorizer aborts. Annotating disjoint pointer parameters with `__restrict__` (or `restrict` in C99) lets LLVM emit zero runtime guards and vectorize cleanly."
            />
          ),
          notes: (
            <>
              <p>Review each option to cement the production debugging rule:</p>
              <ul>
                <li>
                  <strong>Option A (wrong):</strong> VPlan supports masked predication across
                  many arrays; converting loops to raw <code>goto</code> hurts canonical form and
                  makes alias analysis worse, not better.
                </li>
                <li>
                  <strong>Option B (wrong):</strong> Farkas Lemma and L1 tile size govern loop
                  scheduling and cache reuse—they have nothing to do with pairwise pointer-overlap
                  checks.
                </li>
                <li>
                  <strong>Option C (wrong):</strong> Swing Modulo Scheduling handles instruction
                  pipelining in the backend, not mid-end vectorization alias guards.
                </li>
                <li>
                  <strong>Option D (correct):</strong> There are{' '}
                  <code>C(7, 2) = 7 × 6 / 2 = 21</code> unordered pairs of pointers that might
                  overlap in memory, exceeding LLVM&apos;s threshold of 8. Adding{' '}
                  <code>__restrict__</code> (only when callers truly pass disjoint buffers!) emits{' '}
                  <code>ScopedNoAlias</code> metadata and drops checks from 21 to 0.
                </li>
              </ul>
              <p>
                Next up: <strong>Chapter 6: Interprocedural Analysis, Points-To Aliasing &amp;
                Devirtualization</strong>, where compilers prove non-aliasing automatically across
                function boundaries before lowering to machine instructions in{' '}
                <strong>Chapter 7: Instruction Selection, Register Allocation &amp; Codegen</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
