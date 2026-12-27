import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function IselDagTilingSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Instruction Selection Directed Acyclic Graph tiling comparing separate shift-add-load RISC tiles against a single x86-64 scaled-index addressing tile"
    >
      <defs>
        <marker
          id="comp3-isel-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="294"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        DAG Tiling in Instruction Selection (ISel): Lowering *(base + (i &lt;&lt; 2) + 8)
      </text>

      {/* Left panel: Expression DAG */}
      <rect
        x="22"
        y="44"
        width="438"
        height="244"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="36" y="64" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        EXPRESSION DAG (AFTER SSA LEGALIZATION)
      </text>

      {/* Large CISC Tile Boundary */}
      <rect
        x="46"
        y="74"
        width="398"
        height="204"
        rx="12"
        fill="var(--ok-soft)"
        fillOpacity="0.45"
        stroke="var(--ok)"
        strokeWidth="1.8"
        strokeDasharray="6 4"
      />
      <text x="56" y="90" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        CISC Tile: 1 instr (mov eax, [rdi + rsi*4 + 8])
      </text>

      {/* Edges in DAG */}
      <line x1="214" y1="126" x2="214" y2="148" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp3-isel-arr)" />
      <line x1="200" y1="178" x2="154" y2="198" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp3-isel-arr)" />
      <line x1="228" y1="178" x2="366" y2="198" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp3-isel-arr)" />
      <line x1="130" y1="226" x2="96" y2="240" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="170" y1="226" x2="256" y2="240" stroke="var(--text-muted)" strokeWidth="1.5" />

      {/* DAG Nodes */}
      {/* Load */}
      <rect x="160" y="100" width="108" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="214" y="117" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Load i32
      </text>

      {/* Add +8 */}
      <rect x="160" y="152" width="108" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="214" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Add (ptr)
      </text>

      {/* Add base + off */}
      <rect x="96" y="200" width="108" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="150" y="217" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Add base+off
      </text>

      {/* Shl */}
      <rect x="214" y="242" width="104" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="266" y="259" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shl(i, 2)
      </text>

      {/* Leaves */}
      <rect x="56" y="242" width="80" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="96" y="259" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        base(rdi)
      </text>

      <rect x="330" y="200" width="90" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="375" y="217" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        imm +8
      </text>

      {/* Right panel: Naive vs Optimal Tile Comparison */}
      <rect
        x="476"
        y="44"
        width="342"
        height="244"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="492" y="64" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        TILING COST &amp; REGISTER PRESSURE
      </text>

      {/* Naive 3-tile sequence */}
      <rect x="490" y="76" width="314" height="92" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="502" y="95" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Naive 3-Tile Cover (3 instrs, 2 temps)
      </text>
      <text x="502" y="115" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        shl  r10, rsi, 2       ; temp t1
      </text>
      <text x="502" y="133" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        add  r11, rdi, r10     ; temp t2
      </text>
      <text x="502" y="151" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        mov  eax, [r11 + 8]    ; load
      </text>

      {/* Optimal 1-tile sequence */}
      <rect x="490" y="180" width="314" height="94" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="502" y="200" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Fused x86-64 Tile (1 instr, 0 temps)
      </text>
      <text x="502" y="222" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        mov  eax, [rdi + rsi*4 + 8]
      </text>
      <text x="502" y="244" fontSize="9.6" fill="var(--text-secondary)">
        Saves 2 ALU ops + eliminates r10, r11 live ranges
      </text>
      <text x="502" y="261" fontSize="9.6" fill="var(--text-secondary)">
        before Register Allocation even starts.
      </text>
    </svg>
  );
}

export const instructionSelectionAndSchedulingTopic: Topic = {
  id: 'instruction-selection-and-scheduling',
  number: '6.1',
  title: 'Instruction Selection & Latency Scheduling',
  summary:
    'Map target-independent Static Single Assignment (SSA) Intermediate Representation (IR) onto real Instruction Set Architecture (ISA) patterns using Maximal Munch, Bottom-Up Rewrite System (BURS) Dynamic Programming, LLVM SelectionDAG vs. GlobalISel, and critical-path instruction scheduling.',
  status: 'ready',
  sections: [
    {
      id: 'isel-dag-tiling-and-burs',
      number: '6.1.1',
      title: 'DAG Tiling Intuition, Maximal Munch & BURS DP',
      depth: 'concept',
      summary:
        'Understand why lowering Static Single Assignment (SSA) IR to machine instructions is a minimum-cost DAG covering problem, and contrast greedy Maximal Munch against optimal Bottom-Up Rewrite System (BURS) Dynamic Programming (DP).',
      prerequisites: [
        'Chapter 4 (comp-02-ssa-opt: SSA IR, Dominance & Dataflow Optimizations)',
        'Chapter 5 (comp-08-loop-polyhedral: Loop Transformations & Modulo Scheduling)',
      ],
      terms: [
        'Instruction Selection (ISel)',
        'Directed Acyclic Graph (DAG)',
        'Maximal Munch',
        'Bottom-Up Rewrite System (BURS)',
      ],
      slides: [
        {
          id: 'backend-pipeline-and-isel-intuition',
          title: 'From Target-Independent SSA IR to Machine Instructions',
          subtitle:
            'Why Instruction Selection (ISel) covers expression Directed Acyclic Graphs (DAGs) with ISA tiles before Instruction-Level Parallelism (ILP) scheduling and Register Allocation (RA)',
          tag: 'Concept · Backend Pipeline',
          fragments: 2,
          takeaway:
            'Fusing multiple IR operations into one addressing-mode or multiply-add tile shrinks code size AND eliminates intermediate virtual registers before Register Allocation (RA).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <IselDagTilingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Tree / DAG Covering?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Target-independent <strong>Intermediate Representation (IR)</strong> breaks
                      addressing math into simple <code>shl</code>, <code>add</code>, and{' '}
                      <code>load</code> nodes. Real CPUs offer compound instructions (x86-64{' '}
                      <code>[base + idx*scale + disp]</code> or ARM64 <code>madd</code>).{' '}
                      <strong>Instruction Selection (ISel)</strong> partitions the{' '}
                      <strong>Directed Acyclic Graph (DAG)</strong> into non-overlapping machine
                      tiles of minimum total cost.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. The Phase-Ordering Triangle
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      ISel, <strong>Instruction Scheduling</strong> (exposing{' '}
                      <strong>Instruction-Level Parallelism (ILP)</strong>), and{' '}
                      <strong>Register Allocation (RA)</strong> interact: larger ISel tiles reduce
                      live temporaries, while aggressive early scheduling stretches live ranges and
                      increases register spills.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an essential subtlety when moving from expression trees to{' '}
                <strong>DAGs</strong>: if an intermediate node like <code>Shl(i, 2)</code> has{' '}
                <em>two</em> consumers (say it is used both in the load address and returned later),
                a pure tree matcher cannot swallow it inside a private addressing-mode tile unless it
                clones the shift or materializes it in a register.
              </p>
              <Callout kind="invariant" title="Tree vs. DAG Boundary">
                Optimal tree covering takes linear time via Dynamic Programming, whereas optimal
                covering on an arbitrary DAG with shared subexpressions is NP-complete. Production
                compilers break shared edges into virtual registers or restrict pattern matching to
                single-use DAG chains.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapter 11 covers Instruction Selection via tree pattern matching and peephole rewriting.',
            },
          ],
          terms: ['Instruction Selection (ISel)', 'Directed Acyclic Graph (DAG)'],
        },
        {
          id: 'maximal-munch-vs-burs-dp',
          title: 'Maximal Munch vs. BURS Dynamic Programming (DP)',
          subtitle:
            'Why greedy top-down Maximal Munch can get trapped in suboptimal covers while Bottom-Up Rewrite Systems (BURS) guarantee minimum-cost trees',
          tag: 'Concept · Optimal Tree Covering',
          fragments: 0,
          takeaway:
            'BURS precomputes minimum-cost bottom-up Dynamic Programming (DP) state transitions at compiler-build time so runtime tree matching runs in O(N) with optimal cost.',
          visual: (
            <Derivation
              title="BURS (Bottom-Up Rewrite System) Dynamic Programming Recurrence"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Greedy Maximal Munch (Top-Down)',
                  tex: '\\text{Munch}(n) = \\arg\\max_{\\text{tile } t \\text{ matches } n} |\\text{nodes}(t)|',
                  note: 'At the root, greedily pick the largest matching tile (most IR nodes) and recurse on uncovered subtrees. Fast O(N), but locally greedy choices at the root can force expensive leaf instructions.',
                },
                {
                  label: '2. Bottom-Up DP Cost Table (Aho–Ganapathi–Tjiang)',
                  tex: 'C(n, nt) = \\min_{r:\\; nt \\to pat(n)} \\left( \\text{cost}(r) + \\sum_{c \\in \\text{leaves}(pat)} C(c, nt_c) \\right)',
                  note: 'For every node n bottom-up and every nonterminal state nt (e.g., reg, disp_addr, imm), compute the exact minimum cumulative cost across all matching rewrite rules r.',
                },
                {
                  label: '3. Chain Rules (Register ↔ Addressing Conversions)',
                  tex: 'C(n, nt) = \\min\\big(C(n, nt),\\; \\text{cost}(nt \\to nt\') + C(n, nt\')\\big)',
                  note: 'Closure over zero-node chain rules (e.g., loading an immediate into a register: reg -> imm at cost 1) lets DP evaluate whether folding or materializing is cheaper.',
                },
                {
                  label: '4. BURS Table Compression (twig / iburg)',
                  tex: '\\text{state}(n) = \\delta\\big(\\text{op}(n),\\; \\text{state}(c_1),\\; \\text{state}(c_2)\\big)',
                  note: 'Because normalized relative costs form finite equivalence classes, BURS compiles all DP transitions into a static automaton table at compiler-build time—giving optimal covering in O(N) at compile time!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A classic counterexample where <strong>Maximal Munch</strong> loses to{' '}
                <strong>BURS DP</strong> occurs on Complex Instruction Set Computer (CISC) ISAs
                with asymmetric addressing modes: swallowing a root <code>Add</code> +{' '}
                <code>Load</code> might leave a sub-expression that cannot use an index register,
                forcing two extra <code>mov</code> instructions (total cost 5), whereas picking a
                smaller root tile lets the child fold into a 1-cycle scaled load (total cost 3).
              </p>
              <Callout kind="production" title="Where BURS Lives in Practice">
                Tools like <code>iburg</code> (Fraser, Hanson &amp; Proebsting, 1992) and early{' '}
                <code>llc</code>/<code>JikesRVM</code> backends generate BURS matchers directly from
                cost-annotated tree grammars, whereas LLVM TableGen uses priority-ordered DAG
                pattern matching with explicit <code>AddedComplexity</code> weights.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Code Generation Using Tree Matching and Dynamic Programming',
              authors: 'Aho, A. V., Ganapathi, M., & Tjiang, S. W. K.',
              venue: 'ACM TOPLAS, 11(4)',
              year: 1989,
              note: 'Foundational bottom-up dynamic programming algorithm for optimal tree-pattern instruction selection.',
            },
            {
              label: 'Engineering a Simple, Efficient Code-Generator Generator',
              authors: 'Fraser, C. W., Hanson, D. R., & Proebsting, T. A.',
              venue: 'ACM LOPLAS, 1(3)',
              year: 1992,
              note: 'Introduces iburg and BURS finite-state cost compression.',
            },
          ],
          terms: ['Maximal Munch', 'Bottom-Up Rewrite System (BURS)'],
        },
        {
          id: 'check-isel-tiling-and-phase-ordering',
          title: 'Diagnostic Check: Maximal Munch vs. BURS DP & DAG Sharing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'BURS guarantees minimum-cost tree covering via bottom-up DP, but shared DAG nodes with multiple uses require materialization or cloning rather than silent swallowing.',
          visual: (
            <CheckQuestion
              scenario="An IR expression contains `addr = base + (i << 2); x = load(addr); return x + addr;`, where `addr` has two consumers in the same Basic Block."
              prompt="Why cannot a sound Instruction Selection pass simply swallow `base + (i << 2)` exclusively inside x86-64 `mov eax, [rdi + rsi*4]` without handling the second use?"
              options={[
                {
                  id: 'a',
                  label: 'BURS Dynamic Programming only matches binary trees of height three or less',
                  detail: 'Taller addressing expressions always exceed the finite automaton state table.',
                },
                {
                  id: 'b',
                  label: 'The shared DAG edge means `addr` is still live for `x + addr` and needs a value',
                  detail: 'Swallowing `addr` inside `load` leaves `x + addr` missing unless recomputed via `lea`.',
                },
                {
                  id: 'c',
                  label: 'Maximal Munch refuses scaled addressing modes whenever an integer addition follows',
                  detail: 'Top-down matchers always split shift and load into separate instructions.',
                },
                {
                  id: 'd',
                  label: 'x86-64 forbids scaled index registers inside any instruction after a `load`',
                  detail: 'Hardware decoders require base-plus-displacement addressing on return values.',
                },
              ]}
              correctId="b"
              explanation="In a Directed Acyclic Graph (DAG), `addr` has out-degree 2 (used by `load` and by `x + addr`). Swallowing `addr` silently inside the memory operand of `mov` would leave the second use undefined; the selector must either emit `lea rcx, [rdi + rsi*4]` into a register for both uses, or intentionally clone the address arithmetic if cheaper."
            />
          ),
          notes: (
            <p>
              Recognizing multi-use DAG nodes is why LLVM&apos;s TableGen matcher checks{' '}
              <code>hasOneUse()</code> before folding an arithmetic node into a complex addressing
              mode.
            </p>
          ),
        },
      ],
    },
    {
      id: 'llvm-isel-and-instruction-scheduling',
      number: '6.1.2',
      title: 'LLVM SelectionDAG, GlobalISel & Critical-Path Scheduling',
      depth: 'mechanism',
      summary:
        'Trace how LLVM lowers SSA IR through SelectionDAG vs. GlobalISel Generic Machine IR (gMIR), and schedule instructions across Read-After-Write (RAW), Write-After-Read (WAR), and Write-After-Write (WAW) hazards.',
      prerequisites: ['Section 6.1.1 (DAG Tiling & BURS DP)'],
      terms: [
        'SelectionDAG',
        'GlobalISel (gMIR)',
        'RAW / WAR / WAW Hazards',
        'List Scheduling',
      ],
      slides: [
        {
          id: 'llvm-selectiondag-vs-globalisel',
          title: 'LLVM SelectionDAG vs. GlobalISel Lowering Pipeline',
          subtitle:
            'Comparing per-Basic-Block (BB) SelectionDAG rebuilding against GlobalISel’s function-wide Generic Machine IR (gMIR) and Register Bank Selection (RegBankSelect)',
          tag: 'Mechanism · Production ISel',
          fragments: 2,
          takeaway:
            'SelectionDAG optimizes aggressively inside a single Basic Block (BB) at high memory/compile cost; GlobalISel keeps one linear Generic Machine IR (gMIR) across the Control-Flow Graph (CFG) for faster, cross-block selection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="GlobalISel 4-Stage Pipeline on a 64-bit Add + Cross-Block Constant"
                columns={['Pipeline Stage', 'IR Form & State', 'Lowering Transformation']}
                steps={[
                  {
                    label: 'IRTranslator',
                    summary:
                      'Translates LLVM SSA IR across the entire Control-Flow Graph (CFG) into flat Generic Machine IR (gMIR) with virtual registers and Low-Level Types (LLTs).',
                    state: {
                      Representation: 'gMIR (function-wide, linear)',
                      Instruction: '%2:_(s64) = G_ADD %0:_(s64), %1:_(s64)',
                      Types: 'LLT s64 (size-only, no target reg class)',
                      Scope: 'Cross-Basic-Block (BB) preserved',
                    },
                  },
                  {
                    label: 'Legalizer',
                    summary:
                      'Rewrites operations/types unsupported by the target ISA (e.g., s128 add on 64-bit CPU) into legal s64 carry chains.',
                    state: {
                      Representation: 'Legalized gMIR',
                      Instruction: '%2:_(s64) = G_ADD %0, %1 (legal on x86-64/AArch64)',
                      Types: 'All ops legal for target ISA',
                      Scope: 'In-place IR mutation (no DAG alloc)',
                    },
                  },
                  {
                    label: 'RegBankSelect',
                    summary:
                      'Maps each virtual register onto a target Register Bank (e.g., GPR General-Purpose vs. FPR Floating-Point/SIMD) without choosing final classes yet.',
                    state: {
                      Representation: 'RegBank-assigned gMIR',
                      Instruction: '%2:gpr(s64) = G_ADD %0:gpr, %1:gpr',
                      Types: 'gpr vs. fpr bank resolved',
                      Scope: 'Avoids costly GPR<->FPR cross-domain copies',
                    },
                  },
                  {
                    label: 'InstructionSelect',
                    summary:
                      'Bottom-up matches legal gMIR instructions into concrete target opcodes (e.g., ADD64rr) and constrains operands to exact Register Classes (GR64).',
                    status: 'ok',
                    state: {
                      Representation: 'Target MachineInstr (MIR)',
                      Instruction: '%2:gr64 = ADD64rr %0:gr64, %1:gr64',
                      Types: 'Exact target RegisterClass (GR64)',
                      Scope: 'Ready for Machine Scheduling & RegAlloc',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">SelectionDAG Bottleneck</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      LLVM&apos;s classic <code>SelectionDAG</code> builds a heavy pointer-rich DAG{' '}
                      <em>per Basic Block (BB)</em>, runs Combine + Legalize + Select, and converts
                      back to linear Machine IR. Rebuilding the DAG makes <code>-O0</code>/JIT
                      compiles slow and blinds ISel to constants or address folds across BB edges.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why GlobalISel (gMIR) Wins on Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      GlobalISel mutates a single linear <code>MachineInstr</code> representation in
                      place, cuts compile-time overhead sharply at <code>-O0</code>/<code>-O1</code>,
                      and enables cross-block instruction selection and RegBank decisions (critical
                      on AArch64 NEON vs. scalar GPRs).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly GlobalISel separates concerns: <strong>Legalizer</strong> asks
                &ldquo;can the hardware compute 128-bit arithmetic?&rdquo;,{' '}
                <strong>RegBankSelect</strong> asks &ldquo;should this 64-bit bitwise op run in
                integer GPRs or vector FPRs?&rdquo;, and <strong>InstructionSelect</strong> binds the
                concrete opcode.
              </p>
              <Callout kind="production" title="Production Status in LLVM">
                AArch64 uses GlobalISel by default at <code>-O0</code> (giving markedly faster
                debug builds and FastISel fallback elimination) while x86-64 still relies heavily
                on <code>SelectionDAG</code> at <code>-O2</code>/<code>-O3</code> for mature
                addressing-mode combines.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'LLVM: A Compilation Framework for Lifelong Program Analysis & Transformation',
              authors: 'Lattner, C. & Adve, V.',
              venue: 'IEEE/ACM CGO',
              year: 2004,
              note: 'Origin of the LLVM two-level IR and modular codegen architecture.',
            },
          ],
          terms: ['SelectionDAG', 'GlobalISel (gMIR)'],
        },
        {
          id: 'instruction-scheduling-critical-path',
          title: 'Critical-Path List Scheduling & Data-Dependence Hazards',
          subtitle:
            'Hiding multi-cycle Read-After-Write (RAW) load/multiply latencies without blowing up live ranges or breaking Write-After-Read (WAR) / Write-After-Write (WAW) dependencies',
          tag: 'Mechanism · Latency Scheduling',
          fragments: 0,
          takeaway:
            'List scheduling orders ready instructions by critical-path latency-to-sink; running it BEFORE Register Allocation (RA) maximizes Instruction-Level Parallelism (ILP) at the risk of higher register pressure.',
          visual: (
            <CodeWalkthrough
              title="x86-64 Critical-Path List Scheduling: Hiding a 4-Cycle Load Latency"
              filename="schedule_demo.asm"
              language="nasm"
              code={`; Unscheduled (in-order stalls on L1 load & imul):
mov  eax, [rdi]        ; 4-cycle load latency (RAW def: eax)
imul eax, eax, 3       ; stalls 4 cycles waiting for eax!
mov  ecx, [rsi]        ; independent load delayed!
add  ecx, 7            ; stalls behind imul in naive order
add  eax, ecx          ; final sum

; List-Scheduled (critical-path priority):
mov  eax, [rdi]        ; issue load 1 at cycle 0 (crit path = 8)
mov  ecx, [rsi]        ; issue independent load 2 at cycle 1!
add  ecx, 7            ; overlaps load-1 L1 latency window
imul eax, eax, 3       ; eax now ready; 3-cycle mul starts cleanly
add  eax, ecx          ; join both pipelines with minimal stalls`}
              steps={[
                {
                  title: 'Identify True (RAW) Dependencies',
                  lines: [2, 3, 6],
                  tag: 'RAW Hazard',
                  explanation:
                    'Instruction `imul eax, eax, 3` has a Read-After-Write (RAW) true data dependence on `mov eax, [rdi]`. Because an L1 cache hit takes ~4 cycles, issuing them back-to-back stalls in-order pipes and shrinks lookahead windows.',
                },
                {
                  title: 'Compute Critical Path Height',
                  lines: [4, 5, 6],
                  tag: 'Dependence DAG',
                  explanation:
                    'Build the intra-block dependence DAG weighted by machine-model latency: Path(load rdi -> imul -> add) = 4 + 3 + 1 = 8 cycles, whereas Path(load rsi -> add 7 -> add) = 4 + 1 + 1 = 6 cycles.',
                },
                {
                  title: 'Interleave Ready Roots (Pre-RA)',
                  lines: [9, 10, 11],
                  tag: 'List Schedule',
                  explanation:
                    'Critical-path List Scheduling picks the highest-priority ready instruction (`mov eax, [rdi]`), then immediately schedules the independent second load (`mov ecx, [rsi]`) and `add ecx, 7` inside the 4-cycle latency shadow!',
                },
                {
                  title: 'Pre-RA vs. Post-RA Trade-off',
                  lines: [10, 12, 13],
                  tag: 'WAR / WAW',
                  explanation:
                    'Before Register Allocation (Pre-RA), virtual registers mean NO false Write-After-Read (WAR) or Write-After-Write (WAW) anti/output edges—maximizing freedom, though keeping `eax` and `ecx` live together raises pressure. Post-RA scheduling must respect physical register WAR/WAW edges.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Every production backend therefore schedules <strong>twice</strong> (or balances
                pressure explicitly):
              </p>
              <ul>
                <li>
                  <strong>Pre-RA Schedule (MachineScheduler):</strong> Tracks live register pressure
                  per register class; exposes ILP when pressure is below <code>K</code>, and
                  switches to a <em>register-pressure-reducing</em> heuristic (Sethi–Ullman /
                  bottom-up) whenever pressure nears the spill threshold.
                </li>
                <li>
                  <strong>Post-RA Schedule:</strong> Runs after physical registers are fixed; cannot
                  cause spills, but must honor false <strong>WAR</strong> (anti) and{' '}
                  <strong>WAW</strong> (output) edges created when two unrelated virtual registers
                  were assigned the same physical register.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapter 12 covers List Scheduling, RAW/WAR/WAW dependence graphs, and Software Pipelining.',
            },
          ],
          terms: ['RAW / WAR / WAW Hazards', 'List Scheduling'],
        },
        {
          id: 'check-scheduling-and-globalisel',
          title: 'Diagnostic Check: Pre-RA vs. Post-RA Scheduling & GlobalISel',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Pre-RA scheduling enjoys freedom from false WAR/WAW edges at the risk of register spills; Post-RA scheduling avoids spills but is constrained by physical register reuse.',
          visual: (
            <CheckQuestion
              scenario="A compiler schedules 12 independent array loads upfront before their 12 downstream multiply-adds (`Pre-RA List Scheduling`) on a CPU with 16 integer registers, while 6 loop pointers are already live."
              prompt="What is the primary failure mode of running latency-first Pre-RA List Scheduling without a register-pressure limit?"
              options={[
                {
                  id: 'a',
                  label: 'Overlapping 12 loaded values stretches live ranges past 16 registers and triggers spills',
                  detail: 'Stack spills inject extra loads and stores that destroy the planned latency savings.',
                },
                {
                  id: 'b',
                  label: 'Virtual registers create false Write-After-Read hazards that freeze the ready queue',
                  detail: 'Pre-RA scheduling must insert extra moves before any two independent loads can overlap.',
                },
                {
                  id: 'c',
                  label: 'GlobalISel Legalizer reverts all scaled loads back into unlegalized 128-bit operations',
                  detail: 'Instruction reordering invalidates Low-Level Types across basic block boundaries.',
                },
                {
                  id: 'd',
                  label: 'Post-RA scheduling removes Write-After-Write dependencies by allocating extra stack slots',
                  detail: 'Physical registers automatically rename independent loads without hardware renaming.',
                },
              ]}
              correctId="a"
              explanation="Before Register Allocation, virtual registers are unbounded (SSA has no false WAR/WAW hazards), so latency-only list scheduling eagerly hoists all 12 independent loads—creating 12 + 6 = 18 simultaneously live values on a 16-register machine and forcing costly memory spills."
            />
          ),
          notes: (
            <p>
              That exact interplay is why LLVM&apos;s bidirectional <code>MachineScheduler</code>{' '}
              tracks live-in/live-out register pressure continuously rather than blindly chasing
              critical-path height.
            </p>
          ),
        },
      ],
    },
  ],
};
