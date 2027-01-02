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
        x="266"
        y="180"
        width="464"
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
        fontSize="9.6"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        Pass Interaction Loop: each pass unlocks new constants &amp; dead blocks
      </text>
    </svg>
  );
}

function MemorySsaDiagramSvg() {
  return (
    <svg
      viewBox="0 0 840 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between naive pairwise alias checking and LLVM MemorySSA using MemoryDef, MemoryUse, and MemoryPhi tokens to skip non-aliasing stores in sparse SSA fashion"
    >
      <defs>
        <marker
          id="comp02-mssa-arr"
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
          id="comp02-mssa-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left panel: MemorySSA token chain */}
      <rect
        x="14"
        y="10"
        width="444"
        height="218"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. MemorySSA Token Chain (Sparse Memory Versioning)
      </text>

      {/* Token 0: liveOnEntry */}
      <rect x="34" y="48" width="224" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="46" y="67" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0 = liveOnEntry  (initial memory)
      </text>

      <line x1="146" y1="78" x2="146" y2="94" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#comp02-mssa-arr)" />

      {/* Token 1: MemoryDef(0) */}
      <rect x="34" y="96" width="224" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="46" y="116" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1 = MemoryDef(0)  store *f = 3.14
      </text>

      <line x1="146" y1="128" x2="146" y2="144" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#comp02-mssa-arr)" />

      {/* Token 2: MemoryUse */}
      <rect x="34" y="146" width="224" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="46" y="166" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        MemoryUse(0)  load *i   (int*)
      </text>

      {/* Curved bypass showing TBAA skips MemoryDef(1) */}
      <path d="M 258 162 Q 308 116 258 63" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#comp02-mssa-ok)" />
      <rect x="278" y="98" width="166" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="361" y="114" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        TBAA: float* ≠ int*
      </text>
      <text x="361" y="128" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        clobber jumps 1 → 0!
      </text>

      {/* Join note */}
      <rect x="34" y="188" width="404" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="236" y="206" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        At join B3:  3 = MemoryPhi(B1: 1, B2: 2)  merges memory versions!
      </text>

      {/* Right panel: Three Token Types + Payoff */}
      <rect
        x="472"
        y="10"
        width="354"
        height="218"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="486" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        B. How MemorySSA Replaces O(N²) Alias Scans
      </text>

      <rect x="486" y="48" width="326" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="498" y="66" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        MemoryDef(prev)
      </text>
      <text x="498" y="82" fontSize="9.1" fill="var(--text-secondary)">
        Any store, memset, or call that may modify memory.
      </text>

      <rect x="486" y="102" width="326" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="498" y="120" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        MemoryUse(def)
      </text>
      <text x="498" y="136" fontSize="9.1" fill="var(--text-secondary)">
        A load pointing directly to its nearest aliasing clobber.
      </text>

      <rect x="486" y="156" width="326" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="498" y="174" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        MemoryPhi(B1: d1, B2: d2)
      </text>
      <text x="498" y="190" fontSize="9.1" fill="var(--text-secondary)">
        Placed at join blocks using the exact same DF algorithm!
      </text>

      <text x="649" y="216" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Queries follow 1 cached clobber pointer instead of scanning every prior store.
      </text>
    </svg>
  );
}

export const ssaMiddleEndOptimizationsTopic: Topic = {
  id: 'ssa-middle-end-optimizations',
  number: '4.2',
  title: 'SSA Middle-End Optimizations, Aliasing, Vectorization & Lab',
  summary:
    'Trace how Scalar Replacement of Aggregates (SROA), Sparse Conditional Constant Propagation (SCCP), Global Value Numbering (GVN), Loop-Invariant Code Motion (LICM), Type-Based Alias Analysis (TBAA), MemorySSA, and SIMD Vectorization compose, then experiment inside the interactive SsaDominanceOptLab.',
  status: 'ready',
  sections: [
    {
      id: 'scalar-ssa-passes-and-aliasing',
      number: '4.2.1',
      title: 'Scalar Middle-End Passes: SROA, SCCP, GVN, LICM & Alias Analysis',
      depth: 'internals',
      summary:
        'Learn every pass term in plain English first, then unpack the core scalar optimization passes on SSA IR: Sparse Conditional Constant Propagation (SCCP), Dominator-scoped Global Value Numbering (GVN) with a worked hand trace, Loop-Invariant Code Motion (LICM) speculation rules, and Escape Analysis / SROA + TBAA aliasing.',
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
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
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
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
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
                Read the 5 boxes left to right as a relay race — each pass hands cleaner IR to the
                next one:
              </p>
              <ul>
                <li>
                  <strong>Stage 1 (SROA / mem2reg):</strong> Converts local stack slots (like struct
                  fields) into pure SSA virtual registers. Until this runs, values sit hidden behind
                  loads and stores.
                </li>
                <li>
                  <strong>Stage 2 (SCCP):</strong> Propagates constants <em>and</em> deletes branches
                  whose conditions become constant <code>true</code> or <code>false</code>.
                </li>
                <li>
                  <strong>Stage 3 (GVN):</strong> Gives every distinct computed value a unique ID
                  so duplicate math gets eliminated even when variable names differ.
                </li>
                <li>
                  <strong>Stage 4 (LICM + Alias):</strong> Moves unchanging computations out of
                  loops so they execute once instead of millions of times — using alias analysis to
                  prove memory stores inside the loop cannot overwrite the hoisted read.
                </li>
                <li>
                  <strong>Stage 5 (DCE &amp; Vectorize):</strong> Deletes unused instructions and
                  packs independent scalar lanes into wide SIMD instructions.
                </li>
              </ul>
              <p>
                Look at the dashed blue feedback arrow running from Stage 5 back to Stage 2:
                deleting a dead branch or hoisting a store frequently exposes brand-new constants,
                so production pass managers (LLVM NewPM, GCC GIMPLE) repeat lightweight cleanup
                passes (like Dead Code Elimination and algebraic simplification) between heavy
                global passes until nothing more shrinks!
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
          id: 'middle-end-passes-primer',
          title: 'On-Canvas Glossary: Every Middle-End Pass Defined Clearly',
          subtitle:
            'Keep these eight pass definitions in view before tracing SCCP, GVN, LICM, TBAA, and Vectorization',
          tag: 'Primer · Pass Definitions',
          fragments: 0,
          takeaway:
            'Each middle-end pass targets one orthogonal obstacle: SCCP handles constants + dead paths, GVN handles value equivalence, LICM handles loops, SROA/TBAA handle memory, and SIMD widens independent lanes.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem' }}>
                <div className="panel-box-title">Scalar &amp; Loop Optimization Passes</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <li>
                    <strong>SCCP (Sparse Conditional Constant Propagation):</strong> Tracks every
                    SSA value on a 3-level lattice{' '}
                    <code>{'{⊤ (unreached), Constant c, ⊥ (varies)}'}</code> while maintaining a
                    worklist of <em>only executable</em> CFG edges — folding constants and pruning
                    unreachable branches in one pass.
                  </li>
                  <li>
                    <strong>GVN (Global Value Numbering):</strong> Assigns an integer{' '}
                    <em>value number</em> (VN) to every runtime value. Two expressions are{' '}
                    <strong>congruent</strong> if they apply the same operator to operands with the
                    same value numbers. <em>Difference vs. CSE:</em> syntactic Common Subexpression
                    Elimination (CSE) only matches identical text like <code>a + b</code>; GVN
                    catches <code>c = a + b; d = b + a; e = c + 1; f = d + 1</code> even under
                    different variable names!
                  </li>
                  <li>
                    <strong>LICM (Loop-Invariant Code Motion):</strong> Moves an instruction whose
                    result never changes across loop iterations (<strong>loop-invariant</strong>)
                    into the <strong>Loop Preheader</strong> right before the loop. Must obey{' '}
                    <strong>hoisting safety</strong>: never speculatively move a trapping op (like{' '}
                    <code>x / d</code>) outside a loop that might run 0 times.
                  </li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem', borderColor: 'var(--teal-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Memory, Aliasing &amp; Vectorization Terms
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <li>
                    <strong>Escape Analysis:</strong> Checks whether a pointer or struct address
                    ever "escapes" the current function (stored to a global, returned, or passed to
                    an unknown call). Non-escaping objects are private to the function.
                  </li>
                  <li>
                    <strong>SROA (Scalar Replacement of Aggregates):</strong> Splits a non-escaping
                    stack struct or small array into separate scalar SSA registers (so{' '}
                    <code>p.x</code> and <code>p.y</code> never touch RAM!).
                  </li>
                  <li>
                    <strong>TBAA (Type-Based Alias Analysis):</strong> Uses language{' '}
                    <strong>strict aliasing</strong> rules (e.g., in C/C++, an <code>int*</code>{' '}
                    and a <code>float*</code> cannot legally point to the same object) to prove two
                    memory accesses do not overlap (<code>NoAlias</code>).
                  </li>
                  <li>
                    <strong>MemorySSA:</strong> Versions memory itself with{' '}
                    <code>MemoryDef</code>, <code>MemoryUse</code>, and <code>MemoryPhi</code>{' '}
                    tokens so alias queries jump straight to the nearest clobber instead of scanning
                    every store.
                  </li>
                  <li>
                    <strong>Loop vs. SLP Vectorization:</strong> <strong>Loop</strong> widens
                    independent loop iterations into SIMD lanes; <strong>SLP</strong> (Superword-Level
                    Parallelism) packs identical straight-line operations inside a single block.
                  </li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the single contrast students are asked about most often:{' '}
                <strong>GVN vs. CSE</strong>. Syntactic CSE asks: <em>"Did I already compute the
                exact text <code>x + y</code>?"</em> If the next line wrote <code>t = x; z = t + y</code>{' '}
                or <code>y + x</code>, naive CSE treats it as a new expression. GVN asks:{' '}
                <em>"Did I already compute <code>add(VN(x), VN(y))</code>?"</em> Since{' '}
                <code>VN(t) == VN(x)</code> and addition is commutative, GVN instantly proves{' '}
                <code>z</code> and the first sum are congruent and deletes the duplicate!
              </p>
              <p>
                Notice also how <strong>alias analysis</strong> underpins almost every memory
                optimization: two pointers can answer <code>MustAlias</code> (guaranteed same
                address), <code>NoAlias</code> (guaranteed disjoint — safe to reorder or hoist!),
                or <code>MayAlias</code> (conservative "might overlap — do not reorder!").
              </p>
            </>
          ),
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
                Walk through the two worklists side by side — SCCP is famous because it keeps{' '}
                <strong>two</strong> queues in sync:
              </p>
              <ul>
                <li>
                  <strong><code>CFGWorklist</code></strong> tracks control-flow edges proven to be
                  reachable. Initially only <code>Entry → B0</code> is queued; no other edge is
                  trusted to execute yet!
                </li>
                <li>
                  <strong><code>SSAWorklist</code></strong> tracks SSA values whose lattice cell
                  just stepped downward (from <code>⊤</code> to <code>Const(c)</code>, or from{' '}
                  <code>Const(c)</code> to <code>⊥</code>), so only their direct consumers get
                  re-evaluated.
                </li>
              </ul>
              <p>
                Now trace <strong>Step 2</strong> carefully: when <code>B0</code> computes{' '}
                <code>i0 = 1</code> and pushes edge <code>B0 → B1</code>, we evaluate{' '}
                <code>i1 = φ(B0: i0, B2: i2)</code>. Because backedge <code>B2 → B1</code> has{' '}
                <em>not</em> been marked executable, its contribution is <code>⊤</code> ("ignore
                for now!"). Since <code>1 ⊓ ⊤ = 1</code>, SCCP optimistically infers{' '}
                <code>i1 = Const(1)</code> and computes <code>flag = (1 &gt; 5) = Const(false)</code>.
                That kills the branch into <code>B2</code>! (And if <code>B1 → B2</code>{' '}
                <em>had</em> been executable, SCCP would later evaluate <code>i2 = 99</code>, drop{' '}
                <code>i1</code> safely down to <code>1 ⊓ 99 = ⊥</code>, and re-queue{' '}
                <code>uses(i1)</code> — monotonicity guarantees soundness either way.)
              </p>
              <p>
                Because values jump directly along SSA def-use edges instead of copying full maps
                through every block, Wegman &amp; Zadeck&apos;s (1991) SCCP runs in{' '}
                <code>O(|Edges| + |SSA Ops|)</code> time.
              </p>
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
                Decode each equation from top to bottom:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Hash-Consing Key):</strong> For a commutative operator like{' '}
                  <code>+</code> or <code>*</code>, sorting the two operand value numbers{' '}
                  <code>sort(VN(a), VN(b))</code> guarantees that <code>a + b</code> and{' '}
                  <code>b + a</code> produce the exact same hash key! Because we walk the{' '}
                  <strong>Dominator Tree</strong> top-down, every entry currently in the scoped
                  hash table is guaranteed to dominate our current block — so reusing that earlier
                  result is always legal! (When backtracking out of a child subtree, we pop that
                  child&apos;s hash entries.)
                </li>
                <li>
                  <strong>Step 2 (Congruence &amp; Trivial φs):</strong> If both inputs to a{' '}
                  <code>φ</code> share the same value number <code>VN₁</code>, the{' '}
                  <code>φ</code> computes <code>VN₁</code> regardless of which branch ran — so we
                  delete the <code>φ</code>! And <code>op(v₁, v₂)</code> is equivalent to{' '}
                  <code>op(v₁&apos;, v₂&apos;)</code> whenever the operands belong to the same
                  equivalence (congruence) class.
                </li>
                <li>
                  <strong>Step 3 (Loop Invariance):</strong> In SSA, <code>def(a) ∉ L</code> is an{' '}
                  <code>O(1)</code> check: follow the single definition pointer of <code>a</code>{' '}
                  and ask whether its block lies outside loop <code>L</code>. (And mark newly
                  hoisted instructions as outside <code>L</code> iteratively so chains like{' '}
                  <code>t1 = a + b; t2 = t1 * 2</code> hoist together!)
                </li>
                <li>
                  <strong>Step 4 (Preheader &amp; Hoisting Safety):</strong> Before running LICM,
                  the compiler inserts a single-entry <strong>Loop Preheader</strong> block right
                  above the loop header so hoisted code executes exactly once upon entering the
                  loop.
                </li>
              </ul>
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
          id: 'gvn-worked-trace',
          title: 'Worked Hand Trace: Global Value Numbering vs. Syntactic CSE',
          subtitle:
            'Hand-executing Dominator-Tree GVN hashing to catch commutative & renamed duplicates that CSE misses',
          tag: 'Worked Trace · GVN Step-by-Step',
          fragments: 0,
          takeaway:
            'Because GVN hashes canonicalized operator + operand value numbers (not raw variable names), a single match cascades into eliminating downstream expressions and redundant φ-nodes.',
          visual: (
            <StateTrace
              title="GVN Dominator-DFS Trace (B0 dominates B1 and B2; B3 joins B1, B2)"
              columns={['Instruction / Table', 'Value Number (VN)', 'CSE vs. GVN Verdict']}
              steps={[
                {
                  label: 'B0: Seed Params & c',
                  status: 'normal',
                  summary:
                    'Assign fresh value numbers to inputs a (VN1), b (VN2), constant 1 (VN3). Compute c = a + b → hash <+, (1, 2)> = VN4.',
                  state: {
                    'params & const': 'VN(a)=1,  VN(b)=2,  VN(1)=3',
                    'B0: c = a + b': 'key <+, (1,2)> MISS → new VN4 (owner: c)',
                    'Hash Table': '{ <+,1,2> → c (VN4) }',
                    'CSE sees': 'records text "a + b" → c',
                  },
                },
                {
                  label: 'B1: Commutative d',
                  status: 'normal',
                  summary:
                    'Enter B1 (child of B0). Evaluate d = b + a. Sorting operands gives <+, (1, 2)> → HIT! Replace d with c.',
                  state: {
                    'B1: d = b + a': 'key <+, (1,2)> HIT → VN4 (reuse c!)',
                    'B1: e = c + 1': 'key <+, (3,4)> MISS → new VN5 (owner: e)',
                    'Hash Table': '{ <+,1,2> → c,  <+,3,4> → e }',
                    'CSE sees': 'MISSES "b + a" (different spelling!)',
                  },
                },
                {
                  label: 'B2: Cascading f',
                  status: 'normal',
                  summary:
                    'Backtrack to B0 (pop B1 locals: e removed, c stays!). Enter B2: t = b + a hits VN4 (c), then f = t + 1 hits or creates VN5.',
                  state: {
                    'Scoped table pop': 'keep B0 {<+,1,2>→c}; drop B1-only e',
                    'B2: t = b + a': 'key <+, (1,2)> HIT → VN4 (reuse c!)',
                    'B2: f = t + 1': 'key <+, (3,4)> → VN5 (owner: f in B2)',
                    'CSE sees': 'MISSES both "b + a" and "t + 1"!',
                  },
                },
                {
                  label: 'B3: Redundant φ Collapse',
                  status: 'ok',
                  summary:
                    'At join B3, x = φ(B1: d, B2: t) sees φ(VN4, VN4) → identical value numbers! Delete φ and replace x with c everywhere.',
                  state: {
                    'B3: x = φ(B1:d, B2:t)': 'φ(VN4, VN4) → VN4 (replace with c!)',
                    'Instructions deleted': 'd, t, and φ-node x ALL eliminated',
                    'Note on e vs. f': 'e (B1) & f (B2) share VN5 if hoisted!',
                    'Result': '3 redundant ops removed in 1 DFS walk',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle but important scoping rule shown in <strong>Step 3</strong>:
              </p>
              <ul>
                <li>
                  Why did we pop <code>e = c + 1</code> out of the hash table when leaving{' '}
                  <code>B1</code>? Because <code>B1</code> does <em>not</em> dominate{' '}
                  <code>B2</code>! Inside <code>B2</code>, variable <code>e</code> wasn&apos;t
                  computed yet, so replacing <code>f</code> with <code>e</code> would violate SSA
                  dominance.
                </li>
                <li>
                  Even so, <code>c</code> lives in <code>B0</code> (which dominates both{' '}
                  <code>B1</code> and <code>B2</code>), so GVN cleanly replaces <code>d</code> in{' '}
                  <code>B1</code> with <code>c</code>, replaces <code>t</code> in <code>B2</code>{' '}
                  with <code>c</code>, and then collapses <code>x = φ(B1: d, B2: t)</code> straight
                  to <code>c</code>!
                </li>
                <li>
                  And if a separate pass (like <strong>GVN-PRE</strong> — Partial Redundancy
                  Elimination) sees that both branches <code>B1</code> and <code>B2</code> compute{' '}
                  <code>VN5 = c + 1</code>, it can hoist <code>c + 1</code> up into <code>B0</code>{' '}
                  so <code>e</code> and <code>f</code> disappear too!
                </li>
              </ul>
            </>
          ),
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
                Walk through both C functions line by line:
              </p>
              <ul>
                <li>
                  <strong>Function 1 (<code>dot_local</code>, lines 4–6):</strong> Even though the
                  source code declares <code>struct Point p</code>, its address <code>&amp;p</code>{' '}
                  never leaves this function. Escape Analysis marks it local, and SROA cracks the
                  struct into two independent SSA registers (<code>p_x = a</code>,{' '}
                  <code>p_y = b</code>). The final machine code emits just two multiplies and an add
                  — zero stack bytes allocated!
                </li>
                <li>
                  <strong>Function 2 (<code>sum_with_store</code>, lines 10–16):</strong> Inside
                  the loop, <code>*f = 3.14f</code> writes to memory and <code>*i</code> reads from
                  memory. Without knowing whether pointers <code>f</code> and <code>i</code> point
                  to the same address, the compiler must reload <code>*i</code> on every single
                  iteration. Because C/C++ strict aliasing forbids an <code>int*</code> and a{' '}
                  <code>float*</code> from aliasing (unless accessed via <code>char*</code> or{' '}
                  <code>memcpy</code>), TBAA tags answer <code>NoAlias</code> — letting LICM hoist
                  the load of <code>*i</code> right above the loop!
                </li>
              </ul>
              <p>
                Industrial alias pipelines stack queries from cheapest to most expensive before
                giving up with <code>MayAlias</code>:
              </p>
              <ul>
                <li>
                  <strong>BasicAA (Local Structural):</strong> Two separate local stack allocations
                  or non-overlapping constant struct field offsets (<code>&amp;p.x</code> vs.{' '}
                  <code>&amp;p.y</code>) are trivially <code>NoAlias</code>.
                </li>
                <li>
                  <strong>Language Guarantees:</strong> Rust&apos;s exclusive mutable references{' '}
                  <code>&amp;mut T</code> (emitted as LLVM <code>noalias</code>) and C99{' '}
                  <code>restrict</code> promise the compiler directly that two pointers do not
                  overlap.
                </li>
                <li>
                  <strong>Points-To Analysis (Andersen vs. Steensgaard):</strong> Whole-program
                  pointer graph analyses covered in depth in Chapter 6 —{' '}
                  <em>inclusion-based</em> (Andersen, more precise, tracks directional edges{' '}
                  <code>p ⊇ q</code> in up to <code>O(N³)</code>) vs. <em>unification-based</em>{' '}
                  (Steensgaard, merges pointer targets into shared buckets in near-linear{' '}
                  <code>O(N α(N))</code>).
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
              scenario="Inside a loop for (int i = 0; i < n; i++) { sum += (x / d) + a[i]; }, x and d are loop-invariant integers defined outside the loop, while n is an unknown runtime parameter."
              prompt="Why must Loop-Invariant Code Motion (LICM) refuse to hoist x / d into the loop Preheader unless d != 0 or n > 0 is guaranteed?"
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
            <>
              <p>
                Always run the <strong>zero-trip-count mental test</strong> on LICM! Plug in{' '}
                <code>n = 0</code> and <code>d = 0</code>:
              </p>
              <ul>
                <li>
                  In the <strong>original program</strong>, <code>0 &lt; 0</code> is false, the loop
                  body runs zero times, and no divide-by-zero ever occurs.
                </li>
                <li>
                  If LICM blindly hoisted <code>x / d</code> into the Preheader, it would compute{' '}
                  <code>x / 0</code> <em>before</em> checking <code>i &lt; n</code> and crash with{' '}
                  <code>SIGFPE</code>!
                </li>
                <li>
                  Options B, C, and D are red herrings: Preheaders hold ordinary instructions (not
                  just φ-nodes), TBAA applies only to memory pointers (not SSA integer registers),
                  and SCCP never destroys dominance trees.
                </li>
              </ul>
              <p>
                Next, Section 4.2.2 moves to scaling memory queries with <strong>MemorySSA</strong>,
                widening scalar code into SIMD instructions, and running our interactive{' '}
                <code>SsaDominanceOptLab</code>!
              </p>
            </>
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
        'Scale alias queries via MemorySSA, pack scalar operations into Single-Instruction Multiple-Data (SIMD) lanes via Loop and Superword-Level Parallelism (SLP) vectorization, master Dominance Frontiers and SCCP inside SsaDominanceOptLab, and complete Chapter 4.',
      prerequisites: ['Section 4.2.1 (SROA, SCCP, GVN, LICM & TBAA)'],
      terms: [
        'Loop Vectorization & Dependency Distance',
        'Superword-Level Parallelism (SLP)',
        'MemorySSA',
      ],
      slides: [
        {
          id: 'memoryssa-worked-diagram',
          title: 'MemorySSA: Giving Memory the Same Sparse Power as Registers',
          subtitle:
            'Using MemoryDef, MemoryUse, and MemoryPhi tokens so alias queries jump straight to the nearest clobber',
          tag: 'SOTA · Sparse Memory IR',
          fragments: 0,
          takeaway:
            'MemorySSA applies the exact same Dominance Frontier φ-placement algorithm to memory versions — avoiding O(N²) pairwise store-vs-load alias scans.',
          visual: <MemorySsaDiagramSvg />,
          notes: (
            <>
              <p>
                Walk through Panel A from top to bottom on the exact <code>sum_with_store</code>{' '}
                example from the previous section:
              </p>
              <ul>
                <li>
                  <strong><code>0 = liveOnEntry</code></strong> represents the state of all memory
                  when the function starts.
                </li>
                <li>
                  <strong><code>1 = MemoryDef(0)</code></strong> is created by{' '}
                  <code>store *f = 3.14</code>. Notice it points back to version <code>0</code>.
                </li>
                <li>
                  <strong><code>MemoryUse(0)</code></strong> on <code>load *i</code> originally
                  starts looking at the previous memory version (<code>1</code>). When the memory
                  walker asks TBAA <em>"can <code>store *f</code> (float*) overwrite{' '}
                  <code>load *i</code> (int*)?"</em>, TBAA replies <code>NoAlias</code>! So the
                  walker follows the green curved arrow straight past <code>1</code> and caches{' '}
                  <code>MemoryUse(0)</code> directly.
                </li>
                <li>
                  At a CFG join block like <code>B3</code>, <strong><code>MemoryPhi</code></strong>{' '}
                  merges incoming memory versions using the <em>exact same</em> Dominance Frontier
                  algorithm you learned in Section 4.1.2!
                </li>
              </ul>
              <p>
                Read Panel B as your compact lookup table for the three token kinds. The massive
                engineering payoff is speed: instead of scanning backward through 500 prior stores
                every time GVN or LICM inspects a load, it follows a single cached clobber pointer!
              </p>
            </>
          ),
          terms: ['MemorySSA'],
        },
        {
          id: 'simd-loop-slp-and-memoryssa',
          title: 'SOTA Middle-End: Loop & SLP Vectorization + Throughput Scaling',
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
              <Callout kind="production" title="When Compilers Emit a Runtime Alias Check + Scalar Epilogue">
                Suppose a function takes two pointers <code>float *a, float *b</code> with no{' '}
                <code>restrict</code> / <code>noalias</code> keyword. Instead of giving up, LLVM
                often emits a tiny runtime bounds check (<code>do a and b overlap?</code>): if
                disjoint, jump to the fast 8-wide SIMD loop; if overlapping, fall back to the safe
                scalar loop — plus a short scalar <em>epilogue tail</em> handles any leftover
                elements when <code>n % 8 != 0</code>!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four bars from top to bottom to see why real-world vectorization speedups
                never hit a perfect flat <code>8.0x</code> or <code>16.0x</code>:
              </p>
              <ul>
                <li>
                  <strong>Bar 1 (1.0x — Scalar Blocked):</strong> A Read-After-Write (RAW)
                  recurrence like <code>a[i] = a[i - 1] + b[i]</code> has{' '}
                  <strong>dependence distance = 1</strong>: iteration <code>i</code> needs the
                  output of iteration <code>i - 1</code>, so running 8 iterations simultaneously
                  would read stale data! (By contrast, <code>a[i] = a[i - 8] + b[i]</code> has
                  distance 8, so 8-wide SIMD is legal!)
                </li>
                <li>
                  <strong>Bar 2 (~3.6x — SLP Vectorization):</strong> Superword-Level Parallelism
                  (Larsen &amp; Amarasinghe 2000) needs <em>no loop at all</em>. Starting from
                  adjacent stores (like RGBA color channels or <code>x, y, z, w</code> vector
                  fields), SLP walks backward to pack identical independent instructions into one
                  4-wide vector register — stopping whenever shuffle/extract overhead costs more
                  than staying scalar.
                </li>
                <li>
                  <strong>Bar 3 (~7.2x — 8-Wide Loop Vectorization):</strong> 256-bit AVX2 holds
                  eight 32-bit floats at once. Small losses below <code>8.0x</code> come from the
                  runtime pointer-overlap check and the scalar epilogue loop handling remainder
                  iterations.
                </li>
                <li>
                  <strong>Bar 4 (~12.8x — Unroll + FMA):</strong> Fused Multiply-Add (FMA) runs{' '}
                  <code>a * b + c</code> in one instruction, and unrolling 2x feeds both vector
                  execution ports on modern CPUs so one vector finishes while the other is in
                  flight.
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
            <>
              <p>
                Work through all four presets in order — make your prediction at{' '}
                <strong>0. Predict</strong> before clicking <strong>Next</strong>, and use the color
                legend and symbol quick-key beneath the CFG whenever you want a quick reminder:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (DF + Minimal φ — Diamond):</strong> Watch the runner walk start
                  at <code>B1</code> and <code>B2</code>, halt immediately at{' '}
                  <code>idom(B3) = B0</code>, and place a single <code>φ</code> in <code>B3</code>.
                </li>
                <li>
                  <strong>Preset 2 (Loop Header DF — Backedge φ):</strong> Notice how{' '}
                  <code>B2</code> dominates itself (a predecessor of header <code>B1</code>) without
                  strictly dominating <code>B1</code> — placing <code>B1 ∈ DF(B2)</code> and wiring
                  the induction variable <code>i1 = φ(B0: i0, B2: i2)</code>!
                </li>
                <li>
                  <strong>Preset 3 (SCCP — Dead-Branch φ Pruning):</strong> Watch the red dashed
                  edge <code>B0 → B2</code> stay unexecutable so <code>x2 = 99</code> never drops{' '}
                  <code>x3</code> to <code>⊥</code>: the meet stays <code>42 ⊓ ⊤ = 42</code>.
                </li>
                <li>
                  <strong>Preset 4 (SCCP Optimistic Loop Lattice):</strong> Contrast this with a
                  pessimistic pass that sees <code>x2 = 99</code> and immediately gives up with{' '}
                  <code>x1 = ⊥</code>. Starting at optimistic <code>⊤</code> lets SCCP prove{' '}
                  <code>1 &gt; 10</code> is false and delete the entire dead loop!
                </li>
              </ul>
            </>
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
              scenario="A compiler encounters two kernels: Kernel A is for (i = 1; i < n; i++) a[i] = a[i - 1] * 2 + b[i];, and Kernel B computes four adjacent struct fields out.r = r0 + k; out.g = g0 + k; out.b = b0 + k; out.a = a0 + k; inside one basic block."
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
              explanation="In Kernel A, a[i] depends directly on a[i-1] from the previous iteration—a loop-carried Read-After-Write (RAW) recurrence of distance 1, so widening to 4 or 8 parallel lanes would read stale values! In Kernel B, the four contiguous stores (out.r..a) trace backward to four isomorphic additions (+ k), which the SLP Vectorizer packs into one broadcast + 4-wide vector add."
            />
          ),
          notes: (
            <>
              <p>
                Check both kernels one last time:
              </p>
              <ul>
                <li>
                  <strong>Kernel A (Loop Vectorizer blocked):</strong> Computing <code>a[i]</code>{' '}
                  requires <code>a[i - 1]</code> from the very previous iteration (dependence
                  distance 1). No amount of TBAA can change that because both accesses literally hit
                  the same array <code>a</code>!
                </li>
                <li>
                  <strong>Kernel B (SLP Vectorizer wins):</strong> Even though scalar{' '}
                  <code>k</code> is shared, CPUs easily <em>broadcast</em> (splat) a single scalar{' '}
                  <code>k</code> into all 4 lanes of a SIMD register, then add{' '}
                  <code>[r0, g0, b0, a0] + [k, k, k, k]</code> in a single instruction and store all
                  four contiguous fields together!
                </li>
              </ul>
              <p>
                Congratulations on finishing <strong>Chapter 4</strong>! You can now formulate
                monotone dataflow lattices and RPO worklists, construct minimal SSA IR with
                Dominance Frontiers and Block Arguments, trace SROA, SCCP, GVN, LICM, TBAA, and
                MemorySSA by hand, and distinguish Loop vs. SLP vectorization. You are ready for{' '}
                <strong>Chapter 5: Loop Transformations, Dependence Analysis &amp; Polyhedral Compilation</strong>,
                where canonical loops, dependence vectors, tiling, and polyhedral scheduling optimize
                cache locality and parallelism!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
