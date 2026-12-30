import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
} from '@/primitives';
import { LoopDependencePolyhedralLab } from './labs/LoopDependencePolyhedralLab';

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
        K(K-1)/2 runtime range checks—ballooning code size until `restrict` proves disjointness!
      </text>
    </svg>
  );
}

export const loopTransformsPolyhedralAndLabTopic: Topic = {
  id: 'loop-transforms-polyhedral-sota',
  number: '5.2',
  title: 'Loop Optimizations, Polyhedral Scheduling, SOTA & Lab',
  summary:
    'Trace Scalar Evolution (SCEV), Operator Strength Reduction, Tiling, Fusion/Fission, and Swing Modulo Scheduling; weigh Polyhedral ISL/Farkas compilation against runtime alias guards; study 2024–2026 MLIR/Halide/VPlan SOTA; debug production -Rpass-missed logs; and master dependence vectors inside LoopDependencePolyhedralLab.',
  status: 'ready',
  sections: [
    {
      id: 'scev-classical-transforms-and-modulo-scheduling',
      number: '5.2.1',
      title: 'SCEV, Strength Reduction, Tiling, Fusion/Fission & Modulo Scheduling',
      depth: 'internals',
      summary:
        'Model loop recurrences with Scalar Evolution (SCEV), eliminate induction variables via Operator Strength Reduction (OSR), apply Unroll-and-Jam, Tiling, Skewing, Fusion/Fission, and overlap iterations with Swing Modulo Scheduling.',
      prerequisites: ['Section 5.1.2 (Distance/Direction Vectors & Unimodular Validity)'],
      terms: [
        'Scalar Evolution (SCEV)',
        'Operator Strength Reduction (OSR)',
        'Loop Tiling (Blocking)',
        'Loop Fusion & Fission',
        'Swing Modulo Scheduling (ResMII / RecMII)',
      ],
      slides: [
        {
          id: 'scev-ive-and-osr',
          title: 'Scalar Evolution (SCEV), IV Elimination & Operator Strength Reduction',
          subtitle:
            'Representing affine induction chains algebraically as Chains of Recurrences to replace expensive loop multiplies with cheap pointer adds',
          tag: 'Internals · Scalar Evolution',
          fragments: 2,
          takeaway:
            'Scalar Evolution (SCEV) captures induction recurrences as `{start, +, step}<L>`, letting OSR rewrite `base + i * stride` multiplies into incremental pointer adds `p += stride` and eliminate dead IVs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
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
                      'Inside the original loop, computing `base + i * stride` executes an integer multiply on every iteration alongside maintaining basic IV `i`.',
                  },
                  {
                    title: 'OSR + Linear Function Test Replacement',
                    lines: [8, 9, 10, 12],
                    tag: 'SCEV + LSR',
                    explanation:
                      'Strength Reduction initializes pointer `p = base` and steps `p += stride`; LFTR replaces `i < N` with `p != end`, deleting `i` completely.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Chains of Recurrences (`{'{start, +, step}'}`)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      LLVM <code>ScalarEvolution</code> lowers every affine SSA cycle into a closed
                      algebraic tree: <code>i</code> is <code>{'{0, +, 1}<L>'}</code>, and a 2D
                      address <code>&amp;A[i][j]</code> inside loop <code>j</code> is{' '}
                      <code>{'{{A, +, 4*N}<outer>, +, 4}<inner>'}</code>. SCEV answers trip
                      counts, wrapping flags (<code>nsw</code>/<code>nuw</code>), and stride checks
                      in O(1)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Operator Strength Reduction + IV Elimination
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Once <strong>OSR</strong> materializes <code>p += stride</code>, basic IV{' '}
                      <code>i</code> is used only in the exit test <code>i &lt; N</code>.{' '}
                      <strong>Linear Function Test Replacement (LFTR)</strong> rewrites{' '}
                      <code>i &lt; N</code> to <code>p != end</code>—eliminating <code>i</code>{' '}
                      completely and freeing a precious CPU register!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Watch the subtle signed-overflow trap in C/C++: rewriting <code>i &lt; N</code> via
              SCEV is trivial when <code>i++</code> carries LLVM&apos;s <code>nsw</code> (No Signed
              Wrap) flag. For unsigned 32-bit counters on 64-bit targets, compilers must prove zero
              wraparound or widen the IV to 64 bits (<code>IndVarSimplify</code>) before emitting
              zero-overhead pointer arithmetic.
            </p>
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
          terms: ['Scalar Evolution (SCEV)', 'Operator Strength Reduction (OSR)'],
        },
        {
          id: 'classical-loop-transforms-taxonomy',
          title: 'Unroll-and-Jam, Tiling (Blocking), Skewing & Fusion / Fission',
          subtitle:
            'The classical transformation toolkit balancing instruction-level parallelism, L1/L2 cache capacity, and register pressure',
          tag: 'Internals · Loop Transformation Toolkit',
          fragments: 4,
          takeaway:
            'Unroll-and-Jam boosts register reuse, Tiling (strip-mine + interchange) pins working sets inside L1/L2 caches, Skewing exposes wavefront parallelism, and Fusion/Fission trades temporal locality against register spills.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Unrolling &amp; Unroll-and-Jam</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>Unrolling</strong> replicates the inner body <span className="mono">k</span>{' '}
                    times to cut branch overhead and break FMA latency chains.{' '}
                    <strong>Unroll-and-Jam</strong> unrolls an <em>outer</em> loop and fuses the
                    copies back into one inner loop—keeping <span className="mono">B[j]</span> in a
                    single register across <span className="mono">k</span> rows of{' '}
                    <span className="mono">A</span>!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Loop Tiling (Strip-Mine + Interchange)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Tiling splits <span className="mono">for i in 0..N</span> into an outer tile
                    loop <span className="mono">ii += B</span> and inner loop{' '}
                    <span className="mono">i in ii..ii+B</span>, then interchanges outer tile loops
                    together. Working blocks of size <span className="mono">B × B</span> stay warm in
                    32 KiB L1d instead of spilling to DRAM.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Skewing (Wavefront Parallelism)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    In 2D dynamic programming or Gauss–Seidel stencils (<span className="mono">d=(1,-1)</span>),
                    neither row nor column is independent. Skewing{' '}
                    <span className="mono">j&apos; = i + j</span> aligns loops with anti-diagonal
                    wavefronts so inner <span className="mono">j&apos;</span> runs parallel across SIMD
                    lanes or threads!
                  </p>
                </div>
              </Fragment>
              <Fragment index={4} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    4. Loop Fusion vs. Fission (Distribution)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>Fusion</strong> merges two consecutive loops sharing an array so values
                    pass via registers instead of DRAM (legal iff no negative backward dep is
                    created). <strong>Fission</strong> does the inverse: splits a bloated loop into
                    two smaller loops to cure register spilling or isolate a cyclic recurrence so
                    the remaining statements vectorize!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice the duality between <strong>Fusion</strong> and <strong>Fission</strong>:
              fusing loops maximizes temporal locality and cuts loop-control overhead, yet over-fusing
              exhausts the 16/32 architectural vector registers (forcing stack spills) and can trap
              an otherwise-vectorizable array statement inside a loop-carried recurrence. Production
              compilers fuse memory-bound passes up to a register-pressure budget and distribute
              when spills or mixed recurrences appear.
            </p>
          ),
          terms: ['Loop Tiling (Blocking)', 'Loop Fusion & Fission'],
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SwingModuloScheduleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Lower Bounds: ResMII &amp; RecMII</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      No modulo schedule can beat{' '}
                      <span className="mono">MII = max(ResMII, RecMII)</span>.{' '}
                      <strong>Resource MII</strong> is{' '}
                      <span className="mono">max_u ceil(ops_u / units_u)</span> (e.g. 4 loads / 2
                      load ports = 2). <strong>Recurrence MII</strong> is{' '}
                      <span className="mono">max_cycle ceil(sum_latency / sum_distance)</span> across
                      loop-carried cycles!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Swing Modulo Scheduling (SMS)?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Naive modulo schedulers place producers as early as possible and consumers late,
                      stretching live ranges and causing register spills.{' '}
                      <strong>SMS (Llosa et al.)</strong> alternates top-down and bottom-up
                      placement along Strongly Connected Components—minimizing live registers while
                      still hitting <code>MII</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Suppose a loop computes <code>sum = sum + A[i]</code> with 4-cycle floating-point
              latency (<code>sum_latency = 4</code>) across distance <code>d = 1</code>: then{' '}
              <code>RecMII = 4 / 1 = 4</code> cycles! Unrolling or accumulating into 4 independent
              partial sums increases the recurrence distance to 4 (still latency 4), dropping{' '}
              <code>RecMII</code> to <code>4 / 4 = 1</code> cycle so the pipeline saturates!
              LLVM&apos;s <code>MachinePipeliner</code> implements Swing Modulo Scheduling for
              in-order VLIW/DSP and embedded targets (Hexagon, PowerPC, ARM Cortex).
            </p>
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
          terms: ['Swing Modulo Scheduling (ResMII / RecMII)'],
        },
        {
          id: 'check-ch5-2-1',
          title: 'Diagnostic Check: SCEV, Tiling, Fusion/Fission & Modulo Scheduling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Initiation Interval II is bounded below by max(ResMII, RecMII), while Loop Fission isolates cyclic recurrences and cures register pressure.',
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
            <p>
              Next in Section 5.2.2, we step up to full Polyhedral Compilation (Farkas lemma &amp;{' '}
              <code>ISL</code>), modern 2024–2026 loop IRs (MLIR <code>affine</code>/
              <code>transform</code>, Halide/TVM, LLVM <code>VPlan</code>), production diagnostics,
              and the interactive <code>LoopDependencePolyhedralLab</code>.
            </p>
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
        'Unify affine transformations via Farkas Lemma and ISL polyhedral scheduling, weigh compile-time scaling against dynamic alias-versioning guards, inspect 2024–2026 MLIR/Halide/VPlan SOTA, diagnose -Rpass-missed logs, and experiment inside LoopDependencePolyhedralLab.',
      prerequisites: ['Section 5.2.1 (SCEV, Tiling, Fusion/Fission & Modulo Scheduling)'],
      terms: [
        'Polyhedral Compilation & SCoP',
        'Farkas Lemma & ISL',
        'Runtime Alias Versioning Guards',
        'MLIR affine & transform Dialects',
        'LLVM VPlan & -Rpass-missed',
      ],
      slides: [
        {
          id: 'polyhedral-farkas-isl-and-tradeoffs',
          title: 'Polyhedral Compilation (Farkas Lemma & ISL) vs. Scalability & Runtime Guards',
          subtitle:
            'Representing whole loop nests as integer polytopes to synthesize tiling, fusion, and skewing in one unified ILP solve—and where it hits production walls',
          tag: 'Advanced · Polyhedral Theory & Trade-Offs',
          fragments: 0,
          takeaway:
            'Farkas Lemma turns nonlinear affine dependence constraints into linear constraints over schedule coefficients solved by ISL, but exponential ILP compile times and O(K²) pointer-alias runtime guards restrict SCoPs to hot kernels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PolyhedralVsGuardsSvg />
              <Derivation
                title="Farkas Lemma Affine Scheduling Formulation (Feautrier / Pluto)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Static Control Part (SCoP) Domain Polyhedron',
                    tex: '\\mathcal{D}_S = \\{ \\vec{i} \\in \\mathbb{Z}^d \\mid A_S \\vec{i} + B_S \\vec{p} + \\vec{c}_S \\ge \\vec{0} \\}',
                    note: 'Bounds and array subscripts must be affine functions of outer IVs i⃗ and runtime parameters p⃗ (e.g. N, M).',
                  },
                  {
                    label: '2. Affine Multidimensional Schedule θ(i⃗)',
                    tex: '\\theta_S(\\vec{i}) = \\vec{\\phi}_S \\cdot \\vec{i} + \\vec{\\psi}_S \\cdot \\vec{p} + c_S, \\qquad \\forall (\\vec{i}, \\vec{j}) \\in \\mathcal{D}_{ij}: \\; \\theta_T(\\vec{j}) - \\theta_S(\\vec{i}) \\ge 1',
                    note: 'One unified affine map subsumes fusion, fission, skewing, reversal, interchange, and tiling!',
                  },
                  {
                    label: '3. Farkas Lemma Linearization + ISL Codegen',
                    tex: '\\theta_T(\\vec{j}) - \\theta_S(\\vec{i}) - 1 = \\lambda_0 + \\vec{\\lambda}^T (D \\vec{z} + \\vec{d}) \\ge 0, \\quad \\lambda_0, \\vec{\\lambda} \\ge 0',
                    note: 'Farkas Lemma eliminates quantified iteration vectors z=(i⃗,j⃗) into pure linear inequalities solved via Integer Linear Programming (Pluto) and projected into C/LLVM loops by ISL.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why did standalone polyhedral compilers (Polly, Graphite) stay opt-in under{' '}
                <code>-O3</code> in general-purpose C++ compilers despite breathtaking GEMM/stencil
                wins? Two classic Stage-4 engineering walls:
              </p>
              <ul>
                <li>
                  <strong>Compile-time scalability:</strong> Integer Linear Programming (ILP) and{' '}
                  <strong>ISL</strong> Presburger set operations explode super-linearly when a SCoP
                  exceeds ~10–15 statements or deep loop nests, blowing up CI build budgets.
                </li>
                <li>
                  <strong>Dynamic pointer-alias versioning explosion:</strong> Real C/C++ kernels
                  pass raw <code>float*</code> pointers whose aliasing is unknown statically.
                  Speculative SCoPs emit runtime non-overlap checks (<code>hi_A &lt;= lo_B || ...</code>)
                  growing as <code>O(K²)</code> in pointer count <code>K</code>—bloating instruction
                  cache and branching on short loops!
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
          terms: ['Polyhedral Compilation & SCoP', 'Farkas Lemma & ISL', 'Runtime Alias Versioning Guards'],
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. MLIR `affine` &amp; `transform`
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      MLIR&apos;s <code>affine</code> dialect retains exact polyhedral maps and
                      semi-affine bounds inside SSA IR (zero lossy SCoP recovery!). Meanwhile, the
                      composable <strong>MLIR `transform` dialect</strong> (2023–2026) expresses
                      tiling, fusion, and vectorization as first-class IR ops scripted by autotuners
                      or target backends.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Halide &amp; Apache TVM Schedules
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Halide</strong> and <strong>TVM TensorIR</strong> cleanly decouple{' '}
                      <em>what</em> to compute (functional algorithm) from <em>how</em> to order it
                      (explicit <strong>schedule trees</strong>: <code>split</code>,{' '}
                      <code>reorder</code>, <code>compute_at</code>, <code>vectorize</code>).
                      Search-based autoschedulers explore millions of schedules without invalidating
                      semantics!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. LLVM `VPlan` Vectorization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      LLVM&apos;s modern <strong>VPlan (Vectorization Plan)</strong> models candidate
                      vectorized CFGs as an explicit hierarchical IR before touching LLVM IR—enabling
                      target-accurate cost evaluation, masked tail/control-flow{' '}
                      <strong>predication</strong> (AVX-512/SVE), early exits, and{' '}
                      <strong>outer-loop vectorization</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why Schedule IRs Beat Monolithic Pass Flags">
                In MLIR <code>transform</code> and TVM MetaSchedule (2023–2026), kernel engineers
                write reproducible transformation scripts (tile to L2 → tile to L1 → vectorize
                inner lane → unroll-and-jam registers) that fail loudly at compile time if a
                precondition breaks—turning compiler performance tuning from guesswork into versioned
                engineering!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice how MLIR&apos;s <code>affine</code> dialect solves the classic SCoP extraction
              fragility: because high-level tensor lowering (Chapter 11) enters <code>affine.for</code>{' '}
              directly with affine maps attached, the compiler never has to reverse-engineer 1D
              pointer arithmetic from flattened CFG loops!
            </p>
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
          terms: ['MLIR affine & transform Dialects', 'LLVM VPlan & -Rpass-missed'],
        },
        {
          id: 'staff-prod-rpass-restrict-gemm',
          title: 'Staff Prod Forensics: -Rpass-missed, __restrict__ & GEMM Cache Blocking',
          subtitle:
            'Diagnosing missed vectorization in real builds, curing runtime alias-check explosion, and sizing 3-level GEMM tiles',
          tag: 'Production · Staff Diagnostics & Sizing',
          fragments: 2,
          takeaway:
            'Inspect `-Rpass-missed=loop-vectorize` to spot alias-check or dependence blockers, add `__restrict__` to crush O(K²) runtime guards, and size GEMM micro-tiles to 32 KiB L1d / 256 KiB L2 caches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                      'Clang prints exact optimization decisions—and exact blocker reasons—for every loop nest in the translation unit.',
                  },
                  {
                    title: 'Diagnose O(K^2) Guard Threshold',
                    lines: [5, 6, 7],
                    tag: 'Alias Explosion',
                    explanation:
                      'Without static non-aliasing, K = 6 pointers require 15 pairwise overlap checks, exceeding LLVM\'s guard cap (8) and aborting vectorization.',
                  },
                  {
                    title: 'Eliminate Guards with __restrict__',
                    lines: [10, 11],
                    tag: 'ScopedNoAlias',
                    explanation:
                      'Annotating disjoint pointer arguments with `__restrict__` drops runtime overlap checks to 0 and unlocks clean 8-wide SIMD codegen.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. GEMM L1 / L2 Cache Blocking Math</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <code>C[M×N] += A[M×K] * B[K×N]</code> in <code>float32</code> (4B):
                      pick register micro-tile <span className="mono">m_r=6 × n_r=16</span> (12
                      AVX2 accumulators in 16 YMM regs!). Pack <span className="mono">B_panel</span>{' '}
                      (<span className="mono">k_c × n_c = 256×128×4B = 128 KiB</span>) into{' '}
                      <strong>256 KiB L2</strong>, and <span className="mono">A_block</span> (
                      <span className="mono">m_c × k_c = 64×256×4B = 64 KiB</span>) or L1 slice{' '}
                      <span className="mono">k_c × n_r = 16 KiB</span> inside{' '}
                      <strong>32 KiB L1d</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Packed L1/L2 Blocking Hits &gt;90% Peak FLOPs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each <span className="mono">64 × 128 × 256</span> tile performs{' '}
                      <span className="mono">2·64·128·256 ≈ 4.19M FLOPs</span> while loading only{' '}
                      <span className="mono">(64·256 + 256·128)·4B = 192 KiB</span>—raising
                      Arithmetic Intensity from <strong>0.25 FLOP/B</strong> (untiled) to{' '}
                      <strong>~21.8 FLOP/B</strong>, saturating dual FMA units!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Another real production gotcha revealed by <code>-Rpass-analysis=loop-vectorize</code>:
              using a signed <code>int i</code> loop counter with a 64-bit stride on LP64 systems
              can block vectorization if LLVM cannot prove <code>i</code> doesn&apos;t wrap, or
              conversely using <code>size_t</code> helps SCEV prove contiguous 64-bit address
              evolution. Always verify hot kernels with <code>-Rpass-missed</code> and{' '}
              <code>llvm-mca</code> / <code>perf stat -e L1-dcache-load-misses</code>!
            </p>
          ),
          terms: ['LLVM VPlan & -Rpass-missed'],
        },
        {
          id: 'loop-dependence-polyhedral-lab',
          title: 'Interactive Lab: Iteration Spaces, Dependence Vectors & Polyhedral Tiling',
          subtitle:
            'Predict → Observe → Explain (POE) across Stride-N Interchange, Illegal RAW Swaps, Wavefront Skewing & L1 GEMM Tiling',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Every loop transformation reduces to checking unimodular legality U·d⃗ ≻ 0⃗ on Z^d, aligning inner stride with cache lines, and sizing tiles to L1d capacity without alias guards.',
          visual: <LoopDependencePolyhedralLab />,
          notes: (
            <p>
              Work through all four presets starting at <strong>0. Predict</strong>: compare legal
              stride-1 interchange (Preset 1) against an illegal <code>(&lt;, &gt;)</code> RAW
              interchange (Preset 2), unlock inner parallelism via wavefront skewing (Preset 3),
              and check 32 KiB L1 tile sizing + <code>__restrict__</code> alias checks (Preset 4).
            </p>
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
            <p>
              With Loop Normal Form, Dependence Analysis, Classical Loop Transforms, Polyhedral
              Scheduling, and Production Vectorization Diagnostics mastered, you are ready for{' '}
              <strong>
                Chapter 6: Interprocedural Analysis, Points-To Aliasing &amp; Whole-Program
                Optimization
              </strong>
              , where alias precision and inlining expand loop/SSA scopes across call boundaries
              before backend lowering in Chapter 7!
            </p>
          ),
        },
      ],
    },
  ],
};
