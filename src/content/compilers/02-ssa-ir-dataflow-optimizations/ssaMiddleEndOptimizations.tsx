import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SsaDominanceOptLab } from './labs/SsaDominanceOptLab';

export function SsaPassPipelineSvg() {
  const stages = [
    {
      title: '1. SROA / mem2reg',
      sub: 'Scalar Replacement',
      detail: 'Stack alloca → SSA regs',
      x: 18,
      w: 144,
      tone: 'accent' as const,
    },
    {
      title: '2. SCCP',
      sub: 'Sparse Cond. Const.',
      detail: 'Fold constants + prune dead',
      x: 180,
      w: 144,
      tone: 'teal' as const,
    },
    {
      title: '3. GVN',
      sub: 'Global Value Num.',
      detail: 'Congruence + CSE hash',
      x: 342,
      w: 144,
      tone: 'purple' as const,
    },
    {
      title: '4. LICM + Alias',
      sub: 'Loop-Invariant Motion',
      detail: 'Hoist pure / non-alias',
      x: 504,
      w: 144,
      tone: 'warn' as const,
    },
    {
      title: '5. DCE & Vectorize',
      sub: 'Dead Code + Vector',
      detail: 'Pack vector lanes',
      x: 666,
      w: 156,
      tone: 'ok' as const,
    },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 840 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="SSA middle-end optimization pipeline flowing from Scalar Replacement of Aggregates (SROA) through Sparse Conditional Constant Propagation (SCCP), Global Value Numbering (GVN), Loop-Invariant Code Motion (LICM) with Type-Based Alias Analysis (TBAA), to Dead Code Elimination (DCE) and Vectorization with an iterative fixpoint feedback loop"
    >
      <defs>
        <marker
          id="comp02-pipe-arr"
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
          id="comp02-loop-arr"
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
        x="8"
        y="8"
        width="824"
        height="224"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        SSA Middle-End Pass Pipeline: Iterative Pass Composition Until Optimization Fixpoint
      </text>

      {stages.map((st, idx) => {
        const p = palette[st.tone];
        const cx = st.x + st.w / 2;
        return (
          <g key={st.title}>
            <rect
              x={st.x}
              y={48}
              width={st.w}
              height={96}
              rx={8}
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.6"
            />
            <text
              x={cx}
              y={72}
              textAnchor="middle"
              fontSize="10.8"
              fontWeight="700"
              fill="var(--text)"
            >
              {st.title}
            </text>
            <text
              x={cx}
              y={92}
              textAnchor="middle"
              fontSize="9.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={p.stroke}
            >
              {st.sub}
            </text>
            <text
              x={cx}
              y={114}
              textAnchor="middle"
              fontSize="9.2"
              fill="var(--text-secondary)"
            >
              {st.detail}
            </text>
            {idx < stages.length - 1 && (
              <line
                x1={st.x + st.w}
                y1={96}
                x2={stages[idx + 1].x - 2}
                y2={96}
                stroke="var(--text-muted)"
                strokeWidth="1.7"
                markerEnd="url(#comp02-pipe-arr)"
              />
            )}
          </g>
        );
      })}

      {/* Feedback loop strictly below stage boxes */}
      <path
        d="M 744 144 L 744 192 L 252 192 L 252 146"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.7"
        strokeDasharray="5 4"
        markerEnd="url(#comp02-loop-arr)"
      />
      <rect
        x="308"
        y="180"
        width="380"
        height="24"
        rx="12"
        fill="var(--bg-subtle)"
        stroke="var(--accent-border)"
        strokeWidth="1.3"
      />
      <text
        x="498"
        y="196"
        textAnchor="middle"
        fontSize="9.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        Pass Interaction Loop: each pass unlocks new constants &amp; dead blocks
      </text>
    </svg>
  );
}

export const ssaMiddleEndOptimizationsTopic: Topic = {
  id: 'ssa-middle-end-optimizations',
  number: '4.2',
  title: 'SSA Middle-End Optimizations, Aliasing, Vectorization & Lab',
  summary:
    'Trace how Scalar Replacement of Aggregates (SROA), Sparse Conditional Constant Propagation (SCCP), Global Value Numbering (GVN), Loop-Invariant Code Motion (LICM), Type-Based Alias Analysis (TBAA), and SIMD Vectorization compose, then experiment inside the interactive SsaDominanceOptLab.',
  status: 'ready',
  sections: [
    {
      id: 'scalar-ssa-passes-and-aliasing',
      number: '4.2.1',
      title: 'Scalar Middle-End Passes: SROA, SCCP, GVN, LICM & Alias Analysis',
      depth: 'internals',
      summary:
        'Unpack the core scalar optimization passes on SSA IR: Sparse Conditional Constant Propagation (SCCP), Dominator-scoped Global Value Numbering (GVN), Loop-Invariant Code Motion (LICM) speculation rules, and Escape Analysis / SROA + TBAA aliasing.',
      prerequisites: ['Section 4.1.2 (Dominator Trees & Minimal SSA Form)'],
      terms: [
        'Sparse Conditional Constant Propagation (SCCP)',
        'Global Value Numbering (GVN)',
        'Loop-Invariant Code Motion (LICM)',
        'SROA & Escape Analysis',
        'Type-Based Alias Analysis (TBAA)',
      ],
      slides: [
        {
          id: 'ssa-middle-end-pass-pipeline',
          title: 'The Middle-End Pass Pipeline: Why Phase Ordering Matters',
          subtitle:
            'How Scalar Replacement of Aggregates (SROA), Sparse Conditional Constant Propagation (SCCP), Global Value Numbering (GVN), Loop-Invariant Code Motion (LICM), and Dead Code Elimination (DCE) amplify one another',
          tag: 'Internals · Pass Composition',
          fragments: 2,
          takeaway:
            'No single compiler pass solves optimization alone: SROA exposes stack structs as SSA registers, enabling SCCP/GVN to fold constants, which unlocks LICM hoisting and Dead Code Elimination.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SsaPassPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Memory Must Become SSA First</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Frontends emit mutable stack slots (LLVM <code>alloca</code>) for local
                      variables so they don&apos;t compute Dominance Frontiers themselves. Running{' '}
                      <strong>Scalar Replacement of Aggregates (SROA / mem2reg)</strong> first
                      promotes non-escaping stack slots into pure SSA registers—waking up every
                      downstream scalar pass!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Pass Synergy &amp; Phase Ordering
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Inlining + <strong>SROA</strong> exposes constant fields;{' '}
                      <strong>SCCP</strong> folds conditional branches; pruning dead edges merges
                      paths so <strong>GVN</strong> deduplicates identical arithmetic; and{' '}
                      <strong>LICM</strong> hoists invariant calculations out of hot loops.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why production pass managers (LLVM NewPM, GCC GIMPLE pipelines) interleave{' '}
                <em>cleanup passes</em> (<code>InstCombine</code>, <code>SimplifyCFG</code>,{' '}
                <code>DCE</code>) between heavy global passes: shrinking dead blocks keeps
                dominance trees tiny and prevents later passes from wasting compile time on dead
                code.
              </p>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapter 10 covers scalar optimization ordering, algebraic simplification, and redundancy elimination.',
            },
          ],
          terms: ['SROA & Escape Analysis'],
        },
        {
          id: 'sccp-wegman-zadeck-trace',
          title: 'Sparse Conditional Constant Propagation (SCCP)',
          subtitle:
            'Co-iterating CFG reachability and SSA value lattices from optimistic ⊤ to fold branches and loops simultaneously',
          tag: 'Internals · Wegman–Zadeck SCCP',
          fragments: 0,
          takeaway:
            'By initializing SSA values to optimistic ⊤ and activating CFG edges only when branch conditions allow, SCCP folds constants through loops that pessimistic constant propagation gives up on.',
          visual: (
            <StateTrace
              title="Wegman–Zadeck SCCP Dual-Worklist Trace (CFG Edges + SSA Def-Use Edges)"
              columns={['Lattice / Worklist', 'Value State', 'SCCP Transition']}
              steps={[
                {
                  label: 'Optimistic Init',
                  status: 'normal',
                  summary:
                    'Set every SSA value to ⊤ (Undef/Optimistic) and mark all CFG edges unexecutable except Entry → B0.',
                  state: {
                    'CFGWorklist': '[ Entry → B0 ]',
                    'SSAWorklist': '[]',
                    'i0 (B0)': '⊤',
                    'i1 = φ(B0:i0, B2:i2)': '⊤  (unreached)',
                    'flag = (i1 > 5)': '⊤',
                  },
                },
                {
                  label: 'Eval B0 & B1 Header',
                  status: 'normal',
                  summary:
                    'B0 sets i0 = 1 and activates B0 → B1. At B1, B2 → B1 is still unexecutable, so φ computes 1 ⊓ ⊤ = 1!',
                  state: {
                    'CFGWorklist': '[ B1 → B3 ]  (1 > 5 is false!)',
                    'SSAWorklist': '[ uses(i1) ]',
                    'i0 (B0)': 'Const(1)',
                    'i1 = φ(B0:i0, B2:i2)': 'Const(1)  (1 ⊓ ⊤ = 1)',
                    'flag = (i1 > 5)': 'Const(false)',
                  },
                },
                {
                  label: 'Prune Dead Backedge',
                  status: 'normal',
                  summary:
                    'Because flag is Const(false), edge B1 → B2 (where i2 = 99) NEVER activates. B1 → B3 runs with i1 = 1.',
                  state: {
                    'CFGWorklist': '[]  (B1 → B2 stays DEAD)',
                    'SSAWorklist': '[ ret i1 ]',
                    'i0 (B0)': 'Const(1)',
                    'i1 = φ(B0:i0, B2:i2)': 'Const(1)',
                    'flag = (i1 > 5)': 'Const(false)',
                  },
                },
                {
                  label: 'Fixpoint & Rewrite',
                  status: 'ok',
                  summary:
                    'Worklists empty! Replace i1 with 1 everywhere, replace conditional branch with jmp B3, and delete B2.',
                  state: {
                    'CFGWorklist': '[]  (CONVERGED)',
                    'SSAWorklist': '[]  (CONVERGED)',
                    'i0 (B0)': 'Const(1)',
                    'i1 = φ(B0:i0, B2:i2)': 'Folded → 1 (φ deleted)',
                    'flag = (i1 > 5)': 'Folded → jmp B3 (B2 deleted)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Wegman &amp; Zadeck (1991) achieved two breakthroughs over dense iterative constant
                propagation:
              </p>
              <ul>
                <li>
                  <strong>Sparse:</strong> Values propagate directly along SSA def-use pointers
                  instead of copying full environment maps through every intermediate block—running
                  in <code>O(|Edges| + |SSA Ops|)</code> time.
                </li>
                <li>
                  <strong>Conditional:</strong> A naive constant propagator cannot fold{' '}
                  <code>i1 = φ(1, i2)</code> when a dead branch sets <code>i2 = 99</code> because
                  it assumes all CFG edges run. SCCP tracks reachability per edge!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Constant Propagation with Conditional Branches',
              authors: 'Wegman, M. N. & Zadeck, F. K.',
              venue: 'ACM TOPLAS, 13(2), pp. 181–210',
              year: 1991,
              note: 'Introduces Sparse Conditional Constant Propagation (SCCP) and the ⊤/C/⊥ lattice.',
            },
          ],
          terms: ['Sparse Conditional Constant Propagation (SCCP)'],
        },
        {
          id: 'gvn-and-licm-hoisting',
          title: 'Global Value Numbering (GVN) & Loop-Invariant Code Motion (LICM)',
          subtitle:
            'Hash-consing congruent computations down the Dominator Tree, and safely hoisting loop invariants into Preheaders',
          tag: 'Internals · Redundancy & Loops',
          fragments: 0,
          takeaway:
            'GVN assigns identical value numbers to expressions that compute the same runtime value even under different variable names, while LICM hoists loop invariants only when speculation cannot trap.',
          visual: (
            <Derivation
              title="GVN Hash-Consing & LICM Hoisting Safety Invariants"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'GVN Scoped Value-Number Hashing (Dominator DFS)',
                  tex: '\\text{VN}(a + b) = \\text{lookup}(\\langle +, \\text{sort}(\\text{VN}(a), \\text{VN}(b)) \\rangle) \\implies x \\equiv y',
                  note: 'Walking the Dominator Tree in DFS preorder with a scoped hash table detects that (c = a + b) in B0 and (d = b + a) in B2 share the same value number—eliminating d even across renamed registers!',
                },
                {
                  label: 'GVN-PRE (Partial Redundancy) & Congruence Partitioning',
                  tex: '\\text{phi}(\\text{VN}_1, \\text{VN}_1) \\equiv \\text{VN}_1, \\qquad \\text{op}(v_1, v_2) \\equiv \\text{op}(v_1\', v_2\') \\iff v_i \\equiv v_i\'',
                  note: 'Hopcroft-style optimistic GVN partitions values into congruence classes and eliminates redundant φ-nodes whose incoming arms carry identical value numbers.',
                },
                {
                  label: 'LICM Loop-Invariance Condition (SSA Defs Outside Loop L)',
                  tex: '\\text{Invariant}(I: x = \\text{op}(a, b)) \\iff \\text{def}(a) \\notin L \\;\\land\\; \\text{def}(b) \\notin L \\;\\land\\; \\text{Pure/AliasFree}(I)',
                  note: 'Because SSA makes every def unique, checking loop invariance of scalar operands is O(1): verify neither operand is defined inside loop L (and no alias store clobbers memory reads).',
                },
                {
                  label: 'LICM Hoisting Legality into Loop Preheader (Dominance vs. Speculation)',
                  tex: '\\text{Hoist}(I \\to \\text{Preheader}) \\iff \\bigl(I\\text{ dom all loop exits}\\bigr) \\;\\lor\\; \\bigl(\\text{SafeToSpeculate}(I)\\bigr)',
                  note: 'CRITICAL TRAP: Do NOT hoist a trapping integer divide (y / z) if the loop might execute 0 times unless y/z dominates all exits or z != 0 is proven! Pure arithmetic (a + 1) is always safe to speculate.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how loops must be canonicalized with a single-entry{' '}
                <strong>Loop Preheader</strong> block (just above the loop header) before{' '}
                <strong>Loop-Invariant Code Motion (LICM)</strong> runs: if the loop header had two
                external predecessors, hoisting an instruction would otherwise duplicate it into
                both entry paths.
              </p>
              <Callout kind="pitfall" title="Speculating Trapping Operations in LICM">
                In C/Rust, hoisting <code>x / n</code> or a potentially null pointer load{' '}
                <code>*p</code> out of an <code>if (n != 0)</code> guarded loop that runs zero
                times introduces a hardware fault (<code>SIGFPE</code> / <code>SIGSEGV</code>) on
                a path that never trapped in the original program! LLVM guards LICM hoisting via{' '}
                <code>isSafeToSpeculativelyExecute()</code> and dominance of all loop exits.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Global Code Motion / Global Value Numbering',
              authors: 'Click, C.',
              venue: 'ACM PLDI, pp. 246–257',
              year: 1995,
              note: 'Unifies GVN hash-consing with loop-aware code motion across dominator depth.',
            },
          ],
          terms: ['Global Value Numbering (GVN)', 'Loop-Invariant Code Motion (LICM)'],
        },
        {
          id: 'escape-sroa-and-tbaa-aliasing',
          title: 'Escape Analysis, SROA & Type-Based Alias Analysis (TBAA)',
          subtitle:
            'Why memory pointers defeat naive SSA—and how Escape Analysis, SROA, and TBAA prove two pointers cannot overlap',
          tag: 'Internals · Memory & Aliasing',
          fragments: 0,
          takeaway:
            'SSA only tracks virtual registers, not heap/stack memory; Escape Analysis + SROA dissolve local structs into registers, while TBAA / noalias metadata lets loads forward across disjoint stores.',
          visual: (
            <CodeWalkthrough
              title="How SROA Scalarization and TBAA Pointer Disambiguation Unlock SSA"
              filename="sroa_tbaa.c"
              language="c"
              code={`struct Point { int x; int y; };

// 1. Escape Analysis + SROA: struct never escapes function!
int dot_local(int a, int b) {
    struct Point p = { a, b }; // stack alloca -> SROA splits into p_x, p_y!
    return p.x * p.x + p.y * p.y; // zero stack loads/stores in machine code
}

// 2. Alias Analysis & TBAA: can *f clobber *i?
int sum_with_store(int *i, float *f, int n) {
    int acc = 0;
    for (int k = 0; k < n; k++) {
        *f = 3.14f;        // stores to float* (TBAA tag: !float)
        acc += (*i);       // loads int* (TBAA tag: !int) -> LICM hoists *i!
    }
    return acc;
}`}
              steps={[
                {
                  title: 'Non-Escaping Aggregate on Stack',
                  lines: [4, 5, 6],
                  tag: 'Escape + SROA',
                  explanation:
                    'Because &p is never stored to a global, passed to an unknown call, or returned, Escape Analysis proves p is stack-confined. SROA splits struct Point into two SSA scalars p_x = a and p_y = b—deleting the stack frame completely!',
                },
                {
                  title: 'The Pointer Aliasing Bottleneck',
                  lines: [10, 13, 14],
                  tag: 'Must/May Alias',
                  explanation:
                    'If f were an int* instead of float*, *f = 3 could overwrite *i on every iteration—forcing the CPU to reload *i from memory inside the loop and blocking LICM.',
                },
                {
                  title: 'Type-Based Alias Analysis (TBAA)',
                  lines: [13, 14],
                  tag: 'C/C++ Strict Aliasing',
                  explanation:
                    'Under C/C++ strict aliasing rules (except char*/memcpy), an int* and float* cannot legally alias the same object. LLVM attaches TBAA metadata nodes (!"int", !"float") so LICM proves NoAlias and hoists (*i) out of the loop!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Industrial alias pipelines stack multiple cheap-to-expensive queries before giving up
                with <code>MayAlias</code>:
              </p>
              <ul>
                <li>
                  <strong>BasicAA (Local Structural):</strong> Two distinct <code>alloca</code>s or
                  non-overlapping constant GEP offsets (<code>&amp;p.x</code> vs{' '}
                  <code>&amp;p.y</code>) are trivially <code>NoAlias</code>.
                </li>
                <li>
                  <strong>Language Guarantees:</strong> Rust <code>&amp;mut T</code> (mapped to LLVM{' '}
                  <code>noalias</code>) and C99 <code>restrict</code> give the optimizer stronger
                  exclusivity than C TBAA alone.
                </li>
                <li>
                  <strong>Points-To (Andersen / Steensgaard):</strong> Whole-function graph analyses
                  (inclusion-based cubic <code>O(N³)</code> vs. unification-based near-linear{' '}
                  <code>O(N α(N))</code>) resolve indirect pointer targets across calls.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Type-Based Alias Analysis',
              authors: 'Diwan, A., McKinley, K. S., & Moss, J. E. B.',
              venue: 'ACM PLDI, pp. 106–117',
              year: 1998,
              note: 'Demonstrates using static type hierarchies to disambiguate heap/pointer memory references.',
            },
            {
              label: 'Escape Analysis for Java',
              authors: 'Choi, J.-D., Gupta, M., Serrano, M., Sreedhar, V. C., & Midkiff, S.',
              venue: 'ACM OOPSLA, pp. 1–19',
              year: 1999,
              note: 'Connection-graph escape analysis enabling stack allocation and synchronization elimination.',
            },
          ],
          terms: ['Type-Based Alias Analysis (TBAA)'],
        },
        {
          id: 'check-scalar-ssa-passes',
          title: 'Diagnostic Check: SCCP, LICM Speculation & TBAA Aliasing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'LICM cannot hoist a potentially trapping operation (division, unchecked pointer load) out of a loop that may execute zero times unless dominance or safety is proven.',
          visual: (
            <CheckQuestion
              scenario="Inside a loop `for (int i = 0; i < n; i++) { sum += (x / d) + a[i]; }`, `x` and `d` are loop-invariant integers defined outside the loop, while `n` is an unknown runtime parameter."
              prompt="Why must Loop-Invariant Code Motion (LICM) refuse to hoist `x / d` into the loop Preheader unless `d != 0` or `n > 0` is guaranteed?"
              options={[
                {
                  id: 'a',
                  label: 'Hoisting x / d raises SIGFPE if n == 0 and d == 0 on a path that never ran the loop',
                  detail: 'Speculating a trapping divide violates exception-preservation semantics.',
                },
                {
                  id: 'b',
                  label: 'Global Value Numbering forbids integer division inside any Loop Preheader block',
                  detail: 'Preheaders only store φ-nodes and unconditional jumps to the loop header.',
                },
                {
                  id: 'c',
                  label: 'Type-Based Alias Analysis marks integers x and d as MayAlias inside every loop',
                  detail: 'Integer scalars share the same TBAA root node so divisions cannot move.',
                },
                {
                  id: 'd',
                  label: 'Sparse Conditional Constant Propagation sets n = ⊥ so preheaders lose SSA dominance',
                  detail: 'Preheaders fail to dominate loop exits whenever trip counts are symbolic.',
                },
              ]}
              correctId="a"
              explanation="When n == 0, the original loop executes zero iterations and never evaluates (x / d), even if d == 0. Hoisting (x / d) into the Preheader executes the division unconditionally before the loop guard—turning a valid execution into a divide-by-zero trap (SIGFPE). LICM only hoists trapping operations if they dominate all loop exits (must-execute) or safety is proven."
            />
          ),
          notes: (
            <p>
              Now we advance to the final State-of-the-Art section: SIMD vectorization (Loop + SLP),
              LLVM <code>MemorySSA</code>, our interactive POE lab, and the Chapter 4 synthesis check.
            </p>
          ),
        },
      ],
    },
    {
      id: 'vectorization-memoryssa-and-lab',
      number: '4.2.2',
      title: 'SIMD Vectorization (SLP & Loop), MemorySSA, SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Pack scalar operations into Single-Instruction Multiple-Data (SIMD) lanes via Loop and Superword-Level Parallelism (SLP) vectorization, scale alias queries via MemorySSA, master Dominance Frontiers and SCCP inside SsaDominanceOptLab, and complete Chapter 4.',
      prerequisites: ['Section 4.2.1 (SROA, SCCP, GVN, LICM & TBAA)'],
      terms: [
        'Loop Vectorization & Dependency Distance',
        'Superword-Level Parallelism (SLP)',
        'MemorySSA',
      ],
      slides: [
        {
          id: 'simd-loop-slp-and-memoryssa',
          title: 'SOTA Middle-End: Loop & SLP Vectorization + MemorySSA',
          subtitle:
            'Unlocking 4x–16x SIMD throughput across loops and straight-line basic blocks while keeping memory-dependence queries O(1)',
          tag: 'SOTA · Vectorization & Memory IR',
          fragments: 0,
          takeaway:
            'Loop Vectorization widens independent iterations using dependence-distance checks, SLP packs isomorphic straight-line expressions into SIMD lanes, and MemorySSA encodes memory def-use chains sparsely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Representative Throughput Scaling on 256-bit AVX2 / SIMD Lanes (Normalized Ops / Cycle)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Scalar SSA (1 element / iter, sequential dependency)',
                    sublabel: 'Loop-carried recurrence a[i] = a[i-1] + b[i] (distance = 1 blocks SIMD)',
                    value: 1,
                    displayValue: '1.0x (Scalar)',
                    tone: 'danger',
                  },
                  {
                    label: 'SLP Vectorization (Straight-line isomorphic tree packing)',
                    sublabel: 'Packs 4 independent float32 loads/adds in one BB into 128-bit vector ops',
                    value: 3.6,
                    displayValue: '~3.6x (4-wide)',
                    tone: 'teal',
                  },
                  {
                    label: 'Loop Vectorization (256-bit AVX2 + runtime alias guard)',
                    sublabel: '8-wide float32 lanes; runtime ptr-overlap check + scalar epilogue tail',
                    value: 7.2,
                    displayValue: '~7.2x (8-wide)',
                    tone: 'ok',
                  },
                  {
                    label: 'Loop Vectorization + Unroll/FMA (2x 256-bit vector pipes)',
                    sublabel: 'Hides 4-cycle FMA latency across dual execution ports when unrolled',
                    value: 12.8,
                    displayValue: '~12.8x (2x8-wide)',
                    tone: 'accent',
                  },
                ]}
                footnote="Illustrative speedups for contiguous float32 kernels; vectorization fails if a loop-carried RAW dependence distance < vector width W or gather/scatter cost exceeds scalar."
              />
              <Callout kind="production" title="MemorySSA: Giving Memory the Same Sparse Power as Registers">
                Running pairwise alias queries between every load and store costs{' '}
                <code>O(N²)</code>! Modern LLVM constructs <strong>MemorySSA</strong>—inserting{' '}
                <code>MemoryDef</code>, <code>MemoryUse</code>, and <code>MemoryPhi</code> virtual
                tokens directly into the SSA graph. Combined with <strong>Loop Vectorization</strong>{' '}
                (widening contiguous <code>i += W</code> iterations) and{' '}
                <strong>Superword-Level Parallelism (SLP)</strong> (bottom-up packing of isomorphic
                straight-line trees like <code>x[0..3] += y[0..3]</code>), compilers check memory
                clobbers in near-constant amortized time!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast the two complementary Single-Instruction Multiple-Data (<strong>SIMD</strong>)
                vectorizers in LLVM and GCC:
              </p>
              <ul>
                <li>
                  <strong>Loop Vectorizer:</strong> Targets countable loops. Checks{' '}
                  <em>loop-carried dependence distance</em> (a backward{' '}
                  <code>a[i] = a[i - 1] + 1</code> has distance 1 and cannot widen, whereas{' '}
                  <code>a[i] = a[i - 8] + 1</code> safely runs 8-wide!), emits cheap runtime
                  pointer-overlap checks when static alias analysis says <code>MayAlias</code>, and
                  uses an epilogue or masked tail for non-multiple trip counts.
                </li>
                <li>
                  <strong>Superword-Level Parallelism (SLP, Larsen &amp; Amarasinghe 2000):</strong>{' '}
                  Needs no loop at all! Starting from adjacent memory stores (e.g., RGBA pixel
                  channels or 4D vector math), SLP walks use-def chains backward to pack isomorphic
                  operations (same opcode, independent operands) into SIMD registers—skipping
                  bundles whenever shuffle/extract overhead exceeds the cost model threshold.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Exploiting Superword Level Parallelism with Multimedia Instruction Sets',
              authors: 'Larsen, S. & Amarasinghe, S.',
              venue: 'ACM PLDI, pp. 145–156',
              year: 2000,
              note: 'Introduces SLP bottom-up isomorphic instruction packing inside basic blocks.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Covers loop dependence vectors, vectorization legality, and profitability cost models.',
            },
          ],
          terms: [
            'Loop Vectorization & Dependency Distance',
            'Superword-Level Parallelism (SLP)',
            'MemorySSA',
          ],
        },
        {
          id: 'ssa-dominance-opt-lab',
          title: 'Interactive Lab: Dominance Frontiers, Minimal φ-Insertion & SCCP',
          subtitle:
            'Predict → Observe → Explain (POE) across Cooper–Harvey–Kennedy Dominance Frontiers and Wegman–Zadeck SCCP pruning',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Cooper–Harvey–Kennedy computes minimal φ locations via Reverse Postorder idom() runner walks, while SCCP couples edge reachability with optimistic ⊤ lattices to prune dead loops.',
          visual: <SsaDominanceOptLab />,
          notes: (
            <p>
              Start each preset at <strong>Step 0 (0. Predict)</strong> before stepping through the
              trace: compare minimal diamond and loop-header Dominance Frontier <code>φ</code>{' '}
              insertion (Presets 1–2) against Wegman–Zadeck SCCP conditional edge pruning and
              optimistic loop constant folding (Presets 3–4).
            </p>
          ),
        },
        {
          id: 'check-ch2-synthesis',
          title: 'Diagnostic Check: Loop/SLP Vectorization, MemorySSA & SSA Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Loop Vectorization relies on dependence distance >= W (or independent iterations) and runtime/TBAA alias proofs, while SLP packs isomorphic straight-line scalar ops.',
          visual: (
            <CheckQuestion
              scenario="A compiler encounters two kernels: Kernel A is `for (i = 1; i < n; i++) a[i] = a[i - 1] * 2 + b[i];`, and Kernel B computes four adjacent struct fields `out.r = r0 + k; out.g = g0 + k; out.b = b0 + k; out.a = a0 + k;` inside one basic block."
              prompt="How do the Loop Vectorizer and Superword-Level Parallelism (SLP) Vectorizer handle Kernel A and Kernel B?"
              options={[
                {
                  id: 'a',
                  label: 'Loop Vectorizer widens Kernel A to 8-wide SIMD; SLP skips Kernel B because k is shared',
                  detail: 'Shared scalar k prevents broadcasting into SIMD lanes without stack spills.',
                },
                {
                  id: 'b',
                  label: 'Both Loop and SLP vectorize Kernel A via TBAA; Kernel B requires a loop Preheader first',
                  detail: 'TBAA proves a[i] and a[i-1] cannot alias across successive loop iterations.',
                },
                {
                  id: 'c',
                  label: 'SCCP turns Kernel A into a constant; MemorySSA splits Kernel B into four separate loops',
                  detail: 'Optimistic lattice values resolve dynamic recurrence chains at compile time.',
                },
                {
                  id: 'd',
                  label: 'Kernel A blocks Loop Vectorization (distance 1); SLP packs Kernel B into a 4-wide SIMD op',
                  detail: 'a[i] reads a[i-1] serially, whereas Kernel B has four isomorphic independent additions.',
                },
              ]}
              correctId="d"
              explanation="In Kernel A, a[i] depends directly on a[i-1] from the previous iteration—a loop-carried Read-After-Write (RAW) recurrence of distance 1, so widening to 4 or 8 parallel lanes would read stale values! In Kernel B, the four contiguous stores (`out.r..a`) trace backward to four isomorphic additions (`+ k`), which the SLP Vectorizer packs into one broadcast + 4-wide vector add."
            />
          ),
          notes: (
            <p>
              With SSA IR constructed, simplified via SCCP/GVN/LICM/SROA, and vectorized, your IR is
              ready for <strong>Chapter 5: Loop Transformations, Dependence Analysis &amp; Polyhedral Compilation</strong>,
              where canonical loops, dependence vectors, tiling, and polyhedral scheduling optimize cache locality and parallelism!
            </p>
          ),
        },
      ],
    },
  ],
};
