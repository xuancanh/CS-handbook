import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { EGraphAlive2Lab } from './labs/EGraphAlive2Lab';

export function Alive2RefinementSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Alive2 translation validation workflow encoding Source LLVM IR and Target LLVM IR into Z3 bitvector SMT formulas with poison and UB guards to prove refinement T <= S or emit a concrete counterexample"
    >
      <defs>
        <marker id="comp11-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="220"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Alive2 Translation Validation: SMT Refinement (T ⊑ S) Over Bitvectors, Poison &amp; Memory
      </text>

      <rect x="24" y="48" width="184" height="162" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="116" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        1. IR Pair (S, T)
      </text>
      <text x="116" y="96" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Before Pass: before.ll
      </text>
      <text x="116" y="118" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        After Pass: after.ll
      </text>
      <text x="116" y="148" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Includes nsw/nuw/exact
      </text>
      <text x="116" y="166" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &amp; memory/pointer bounds
      </text>

      <rect x="246" y="48" width="244" height="162" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="368" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        2. Z3 SMT Refinement Check
      </text>
      <text x="368" y="96" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Exists x such that:
      </text>
      <text x="368" y="118" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        not UB(S) &amp;&amp; [UB(T) or
      </text>
      <text x="368" y="138" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        (not poison(S) &amp;&amp; (poison(T)
      </text>
      <text x="368" y="158" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        or val(S) != val(T)))] ?
      </text>
      <text x="368" y="188" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        Bounded memory + loop unroll
      </text>

      <rect x="528" y="48" width="288" height="74" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="672" y="72" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        UNSAT =&gt; Sound (T ⊑ S Proven!)
      </text>
      <text x="672" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pass preserves definedness &amp; output
      </text>

      <rect x="528" y="136" width="288" height="74" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="672" y="160" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        SAT =&gt; Miscompile Counterexample!
      </text>
      <text x="672" y="184" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Prints exact `%x = #x7f` witness!
      </text>

      <line x1="208" y1="129" x2="242" y2="129" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp11-a2-arr)" />
      <line x1="490" y1="104" x2="524" y2="86" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#comp11-a2-arr)" />
      <line x1="490" y1="154" x2="524" y2="172" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#comp11-a2-arr)" />
    </svg>
  );
}

export function AeGraphVsEqSatSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Architectural comparison between Cranelift acyclic e-graphs (aegraphs) executing in one O(N) dominator-tree pass versus cyclic egglog / MLIR eqsat saturation"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="210"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        2024–2026 SOTA: Cranelift `aegraphs` (Fast JIT) vs. `egglog` &amp; MLIR `eqsat` (AOT)
      </text>

      <rect x="24" y="48" width="386" height="154" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="40" y="70" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Cranelift `aegraphs` (Wasmtime Production JIT)
      </text>
      <text x="40" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Acyclic Union(old, new) nodes in 1 DOM-tree pass
      </text>
      <text x="40" y="116" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Scoped Hashconsing = GVN + ISLE rewrites + LICM!
      </text>
      <text x="40" y="136" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Bounded width =&gt; O(N) compile time, 0 cycles
      </text>
      <text x="40" y="168" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ideal when JIT compile latency is an SLA!
      </text>

      <rect x="430" y="48" width="386" height="154" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="446" y="70" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        `egglog` (Datalog + E-Graphs) &amp; MLIR `eqsat`
      </text>
      <text x="446" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Unifies Datalog relational queries + E-graphs
      </text>
      <text x="446" y="116" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Bidirectional type/shape/cost inference + rewrites
      </text>
      <text x="446" y="136" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • MLIR `eqsat` / DialEgg saturates tensor &amp; affine IR
      </text>
      <text x="446" y="168" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Ideal for AOT kernel superopt &amp; domain dialects!
      </text>
    </svg>
  );
}

export const formalVerificationSalsaAndLabTopic: Topic = {
  id: 'formal-verification-salsa-and-lab',
  number: '9.2',
  title: 'Formal Verification (Alive2), Salsa Query Compilers, SOTA & Lab',
  summary:
    'Dissect `undef`, `poison`, and Undefined Behavior (`nsw`/`nuw` traps) that trigger silent miscompiles; verify pass soundness with `Alive2` SMT translation validation; bridge batch compilers to incremental LSP query engines (`Salsa` Red–Green); examine 2024–2026 Cranelift `aegraphs`, `egglog`, and MLIR `eqsat`; triage real LLVM bugs with `alive-tv` + `llvm-reduce`; and master EGraphAlive2Lab.',
  status: 'ready',
  sections: [
    {
      id: 'alive2-poison-ub-and-salsa',
      number: '9.2.1',
      title: 'undef/poison/UB Traps, Alive2 SMT Validation & Salsa Query Compilers',
      depth: 'internals',
      summary:
        'Understand why LLVM replaced `undef` with `poison` and `freeze`, formalize Alive2 translation validation (T refines S), and examine the Salsa Red–Green incremental query architecture powering `rust-analyzer` and `rustc`.',
      prerequisites: ['Section 9.1.2 (Equality Saturation & Superoptimization)'],
      terms: [
        'undef vs. poison vs. UB',
        'nsw / nuw Flags & freeze',
        'Alive2 Translation Validation',
        'Salsa Red–Green Incremental Queries',
      ],
      slides: [
        {
          id: 'undef-poison-ub-semantics',
          title: 'Silent Miscompiles: `undef`, `poison`, `nsw`/`nuw` & `freeze`',
          subtitle:
            'Why deferred undefined value (`poison`) fixes the inconsistencies of `undef`—and why missing `nsw` or branching on `poison` breaks optimizations',
          tag: 'Internals · IR Undefined Semantics',
          fragments: 2,
          takeaway:
            'In LLVM IR, `undef` allows different reads of the same SSA value to observe different bits (breaking GVN/CSE); `poison` propagates deferred UB cleanly through arithmetic until frozen (`freeze`) or triggering immediate UB on branch/deref.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Three Tiers of Undefinedness in LLVM IR & Their Optimization Traps"
                columns={['IR Construct', 'Semantics / Rule', 'Compiler Trap']}
                steps={[
                  {
                    label: 'undef (Legacy)',
                    summary: 'Each USE of an `undef` SSA register may independently yield an arbitrary bit pattern.',
                    status: 'fault',
                    state: {
                      'Example': '%x = add i32 undef, 0; %y = xor %x, %x',
                      'Hazard': 'Use 1 reads 0x5, Use 2 reads 0x9 => %x ^ %x != 0!',
                      'Broken Pass': 'CSE / GVN / `x + x -> x * 2` can be UNSOUND on undef!',
                      'LLVM Status': 'Being deprecated in favor of `poison` + `freeze`',
                    },
                  },
                  {
                    label: 'poison (Deferred UB)',
                    summary: '`add nsw INT_MAX, 1` yields a single tainted `poison` value rather than crashing immediately.',
                    status: 'normal',
                    state: {
                      'Example': '%y = add nsw i32 INT_MAX, 1  ; -> poison',
                      'Propagation': 'Arithmetic (`add`, `shl`) on `poison` returns `poison`',
                      'Safe Speculation': 'LICM can hoist `add nsw` above a guard without immediate UB!',
                      'Immediate UB': 'Branching (`br poison`), div-by-poison, or load/store of poison = UB!',
                    },
                  },
                  {
                    label: 'freeze (Sanitize)',
                    summary: '`%f = freeze i32 %v` pins `poison` to one fixed arbitrary concrete bitpattern.',
                    status: 'ok',
                    state: {
                      'Example': '%f = freeze i32 %v; %z = xor %f, %f',
                      'Guarantee': 'All uses of %f observe the EXACT SAME bitpattern!',
                      'Safe Optimization': 'Loop unswitching & `select` transforms insert `freeze` to prevent UB!',
                      'Cost': '1-register no-op in codegen (0 CPU instructions!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The `select` vs. Branch `poison` Trap</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Converting <code>if (cond) x = a; else x = b;</code> into branchless{' '}
                      <code>select cond, a, b</code> is UNSOUND if <code>a</code> is concrete and{' '}
                      <code>b</code> can be <code>poison</code>? Wait: in LLVM, <code>select</code>{' '}
                      does NOT propagate poison from the unselected arm! Yet turning{' '}
                      <code>cond &amp;&amp; (b == 0)</code> into <code>select</code> or{' '}
                      <code>and i1</code> DOES leak <code>poison</code> from the unexecuted arm
                      unless guarded with <code>freeze</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. `nsw` / `nuw` Flag Miscompiles
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In C, signed overflow is UB, so Clang emits <code>add nsw</code>. Unsigned
                      wraparound is well-defined modulo <span className="mono">2^W</span>, so Clang
                      emits plain <code>add</code> (no <code>nuw</code>). Forgetting to drop{' '}
                      <code>nsw</code> when reassociating <code>(a + b) - a</code> into{' '}
                      <code>b</code>—or falsely assuming <code>add</code> cannot wrap—triggers real
                      silent miscompiles!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Lee et al. (PLDI 2017, &ldquo;Taming Undefined Behavior in LLVM&rdquo;) discovered
              dozens of mutually inconsistent optimizations in LLVM where Loop Unswitching, GVN, and
              Select-to-Branch disagreed on <code>undef</code> vs. <code>poison</code>—prompting
              LLVM to introduce the <code>freeze</code> instruction and systematically migrate from{' '}
              <code>undef</code> to <code>poison</code>.
            </p>
          ),
          references: [
            {
              label: 'Taming Undefined Behavior in LLVM',
              authors: 'Lee, J. et al.',
              venue: 'ACM PLDI, pp. 633–647',
              year: 2017,
              note: 'Proves undef contradictions in GVN/CSE and proposes poison + freeze semantics.',
            },
          ],
          terms: ['undef vs. poison vs. UB', 'nsw / nuw Flags & freeze'],
        },
        {
          id: 'alive2-smt-validation',
          title: 'SMT Translation Validation & `Alive2` Refinement Calculus',
          subtitle:
            'Proving that Target IR `T` refines Source IR `S` across all bitvector inputs—instead of trusting compiler pass unit tests',
          tag: 'Internals · Formal Verification',
          fragments: 2,
          takeaway:
            '`Alive2` translates before/after LLVM IR into Z3 SMT bitvector formulas and checks refinement T ⊑ S: T may be MORE defined (never more UB/poison) and must match values whenever S is defined.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Alive2RefinementSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <Derivation
                    title="Alive2 Refinement Order (T ⊑ S)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: '1. No New Undefined Behavior',
                        tex: '\\forall \\vec{x}: \\; \\neg \\text{UB}_S(\\vec{x}) \\implies \\neg \\text{UB}_T(\\vec{x})',
                        note: 'If Source executes without UB, Target must never crash or trigger UB.',
                      },
                      {
                        label: '2. Poison & Value Refinement',
                        tex: '\\forall \\vec{x}: \\; (\\neg \\text{UB}_S \\land \\neg \\text{poison}_S) \\implies (\\neg \\text{poison}_T \\land \\text{val}_T(\\vec{x}) = \\text{val}_S(\\vec{x}))',
                        note: 'Target may replace poison with a concrete value (more defined), but never introduce poison or change defined results.',
                      },
                      {
                        label: '3. Memory Refinement',
                        tex: '\\text{Mem}_T(\\vec{x}) \\sqsubseteq \\text{Mem}_S(\\vec{x}) \\;\\text{(live blocks, provenance, non-OOB bytes match)}',
                        note: 'Alive2 also models bounded heap/stack allocations, pointer provenance, and `nocapture` aliasing.',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box">
                      <div className="panel-box-title">1. Translation Validation vs. CompCert</div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <strong>CompCert</strong> (Leroy, 2006) formally verifies the entire
                        compiler implementation once in Coq—rock-solid, but hard to add rapid SOTA
                        passes. <strong>Translation Validation</strong> (<code>Alive2</code>) leaves
                        LLVM in fast C++ and instead formally verifies each <em>individual pass
                        output</em> (<code>S → T</code>) via Z3 SMT—catching hundreds of real LLVM
                        bugs automatically!
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        2. Why SMT Works Best Per-Function / Peephole
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Z3 solves bitvector checks over loop-free functions or bounded-unrolled loops
                        in milliseconds, printing the exact input register/memory assignment when a
                        pass introduces silent miscompilation!
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Alive2 has found and prevented hundreds of bugs in LLVM&apos;s{' '}
              <code>InstCombine</code>, <code>GVN</code>, <code>EarlyCSE</code>, and{' '}
              <code>VectorCombine</code> passes! Look up <code>alive2.llvm.org</code> /{' '}
              <code>alive-tv</code>—it runs directly on LLVM&apos;s buildbots against the LLVM test
              suite.
            </p>
          ),
          references: [
            {
              label: 'Alive2: Bounded Translation Validation for LLVM',
              authors: 'Lopes, N. P. et al.',
              venue: 'ACM PLDI, pp. 65–79',
              year: 2021,
              note: 'Formalizes memory/poison refinement and SMT-based translation validation for LLVM.',
            },
            {
              label: 'Formal Certification of a Compiler Back-end (CompCert)',
              authors: 'Leroy, X.',
              venue: 'ACM POPL, pp. 42–54',
              year: 2006,
              note: 'Landmark Coq-verified C compiler establishing semantic preservation.',
            },
          ],
          terms: ['Alive2 Translation Validation'],
        },
        {
          id: 'salsa-red-green-bridge',
          title: 'Architectural Bridge: Incremental Query Compilers (`Salsa` Red–Green / LSP)',
          subtitle:
            'Inverting batch compiler pass pipelines into demand-driven memoized query DAGs for sub-10ms IDE responsiveness',
          tag: 'Internals · Query Compilers',
          fragments: 2,
          takeaway:
            '`Salsa` replaces rigid pass phases with memoized query functions `(Q, changed_at, verified_at, deps)`; Red–Green validation skips downstream work via Early Cutoff when a re-evaluated dependency produces an unchanged output.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="Salsa Red–Green Verification & Early Cutoff on an LSP Keystroke"
                actors={[
                  { id: 'ide', label: 'IDE / LSP Client', sublabel: 'User edits foo()' },
                  { id: 'bar', label: 'typecheck(bar)', sublabel: 'verified_at = R1' },
                  { id: 'sig', label: 'fn_sig(foo)', sublabel: 'changed_at = R1' },
                  { id: 'src', label: 'file_text(foo)', sublabel: 'changed_at = R2' },
                ]}
                steps={[
                  {
                    from: 'ide',
                    to: 'src',
                    label: 'Edit body inside foo() -> Bump Rev R1 -> R2',
                    detail: 'Input `file_text(foo)` is updated; its `changed_at` becomes R2.',
                    cost: 'O(1) bump',
                  },
                  {
                    from: 'ide',
                    to: 'bar',
                    label: 'Request diagnostics(bar) at R2',
                    detail: 'Salsa checks `bar.verified_at (R1) < R2` -> walks recorded dependency `fn_sig(foo)`.',
                    cost: 'Lazy pull',
                  },
                  {
                    from: 'bar',
                    to: 'sig',
                    label: 'Verify dependency `fn_sig(foo)`',
                    detail: '`fn_sig(foo)` depends on `file_text(foo)` (changed at R2 > R1) -> must re-parse foo header!',
                    cost: 'Check dep',
                  },
                  {
                    from: 'sig',
                    to: 'bar',
                    label: 'Early Cutoff! Output `fn()->i32` == old value (GREEN)',
                    detail: 'Because `fn_sig(foo)` returned an equal signature, `sig.changed_at` STAYS R1 (`verified_at = R2`). `typecheck(bar)` stays GREEN and returns cached IR in O(1)!',
                    cost: 'Early Cutoff',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Connecting Ch 2 Rowan CSTs + Ch 9 Salsa</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Remember Chapter 2&apos;s <strong>Rowan</strong> Green–Red lossless CST? In{' '}
                      <code>rust-analyzer</code>, Rowan supplies immutable structural sharing for
                      syntax trees, while <strong>Salsa</strong> (and <code>rustc</code>&apos;s
                      query system) orchestrates semantic queries (name resolution, trait solving,
                      type inference) on top—achieving work proportional to{' '}
                      <code>O(changed AST)</code> rather than <code>O(workspace)</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Query Compilers Ban Side Effects
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For Red–Green early cutoff to stay sound, every query MUST be a{' '}
                      <strong>pure deterministic function</strong> of the inputs and other queries
                      it reads! Hidden mutable global state or non-deterministic hash iteration
                      breaks memoization coherence—turning incremental caching into subtle stale
                      error bugs.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="No Dependency Cycles Allowed">
                If query <code>A</code> calls <code>B</code> and <code>B</code> calls{' '}
                <code>A</code> without an explicit fixed-point solver, Salsa detects the cycle on
                its active query stack and either recovers deterministically (for IDE resilience) or
                reports a recursive definition error!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice how the same Red–Green principle generalizes beyond IDEs: incremental build
              systems (Buck2, Bazel, Ninja) and Rust&apos;s <code>-C incremental</code> ThinLTO
              cache all rely on content-addressed early cutoff so changing whitespace or a function
              body never invalidates untouched downstream crates!
            </p>
          ),
          references: [
            {
              label: 'Salsa Incremental Recomputation Framework & Rustc Query System',
              authors: 'Matsakis, N. et al.',
              venue: 'salsa-rs / Rustc Dev Guide',
              year: 2024,
              note: 'Documents the Red–Green verification algorithm and early-cutoff dependency tracking.',
            },
          ],
          terms: ['Salsa Red–Green Incremental Queries'],
        },
        {
          id: 'check-ch9-2-1',
          title: 'Diagnostic Check: Alive2 Refinement & Salsa Early Cutoff',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Alive2 rejects optimizations that introduce UB or return a different value when Source is neither UB nor poison; Salsa early cutoff avoids re-running downstream queries whenever a dependency\'s output value stays equal.',
          visual: (
            <CheckQuestion
              scenario="An optimizer rewrites `%y = sdiv i32 %a, %b; %r = select i1 %cond, i32 %y, i32 0` into `br %cond` vs. hoisting `%y = sdiv i32 %a, %b` unconditionally above `if (%b != 0)`—or in a separate IR pass, removes `nsw` vs. adds `nsw`."
              prompt="Under Alive2's refinement relation T ⊑ S, which transformation is ALWAYS UNSOUND?"
              options={[
                {
                  id: 'a',
                  label: 'Hoisting `sdiv %a, %b` unconditionally above `if (%b != 0)` (introduces immediate division-by-zero UB in T when %b == 0 while S had no UB)',
                  detail: 'Adding immediate UB when Source was well-defined violates ¬UB_S => ¬UB_T.',
                },
                {
                  id: 'b',
                  label: 'Replacing `poison` in Target with a concrete constant `0` when Source returned `poison`',
                  detail: 'Making an expression MORE defined is a valid refinement (0 ⊑ poison).',
                },
                {
                  id: 'c',
                  label: 'Inserting `%f = freeze i32 %x` before duplicating uses of `%x`',
                  detail: '`freeze` pins poison to a consistent bitpattern so optimizations remain sound.',
                },
                {
                  id: 'd',
                  label: 'Dropping the `nsw` flag from `add nsw i32 %a, %b` -> `add i32 %a, %b`',
                  detail: 'Dropping `nsw` makes Target MORE defined (two\'s complement wrap instead of poison).',
                },
              ]}
              correctId="a"
              explanation="Division by zero (`sdiv` with `%b == 0`) is immediate Undefined Behavior (UB) in LLVM IR—not merely `poison`. Hoisting `sdiv` above its `%b != 0` guard causes Target `T` to execute UB on inputs where Source `S` skipped the division safely, violating `¬UB_S => ¬UB_T`. By contrast, refining `poison` to `0`, inserting `freeze`, or dropping `nsw` all preserve or increase definedness."
            />
          ),
          notes: (
            <p>
              Section 9.2.2 now concludes Chapter 9 with 2024–2026 SOTA (Cranelift{' '}
              <code>aegraphs</code>, <code>egglog</code>, MLIR <code>eqsat</code>), a real{' '}
              <code>alive-tv</code> + <code>llvm-reduce</code> miscompile triage workflow, and{' '}
              <code>EGraphAlive2Lab</code>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-aegraphs-egglog-alive-forensics-and-lab',
      number: '9.2.2',
      title: '2024–2026 SOTA (Cranelift aegraphs, egglog, MLIR eqsat), Alive2 + llvm-reduce & Lab',
      depth: 'sota',
      summary:
        'Explore 2024–2026 production E-graph architectures (Cranelift acyclic e-graphs, egglog, and MLIR eqsat), walk through isolating real LLVM miscompilations with `llvm-reduce` and `alive-tv`, and master EGraphAlive2Lab.',
      prerequisites: ['Section 9.2.1 (undef/poison/UB, Alive2 & Salsa)'],
      terms: ['Cranelift aegraphs', 'egglog & MLIR eqsat', 'llvm-reduce + alive-tv Forensics'],
      slides: [
        {
          id: 'sota-aegraphs-egglog-mlir-eqsat',
          title: '2024–2026 SOTA: Cranelift `aegraphs`, `egglog` & MLIR `eqsat`',
          subtitle:
            'Bringing equality saturation from research prototypes into production WebAssembly JITs and multi-dialect AI compilers',
          tag: 'SOTA · 2024–2026 Production',
          fragments: 2,
          takeaway:
            'Cranelift `aegraphs` fuse GVN, LICM, and ISLE rewrites in a single O(N) acyclic pass for Wasmtime; `egglog` unifies Datalog + E-graphs; and MLIR `eqsat` brings non-destructive rewriting to tensor/affine dialects.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AeGraphVsEqSatSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Cranelift `aegraphs` (Wasmtime)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Deployed as Cranelift&apos;s production mid-end (Fallin, 2023+),{' '}
                      <strong>acyclic e-graphs</strong> forbid cycles by construction: a{' '}
                      <code>Union(e1, e2)</code> node may only point to previously created E-nodes
                      during a single dominator-tree preorder pass. Scoped hashconsing performs GVN
                      automatically, ISLE rewrite rules add alternatives without deleting originals,
                      and elaboration selects the cheapest DAG while hoisting pure nodes (free
                      LICM)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. `egglog` &amp; MLIR `eqsat` / `DialEgg`
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>egglog</strong> (Zhang et al., PLDI 2023) merges Datalog fixed-point
                      reasoning with E-graphs—making relational analyses (types, tensor shapes,
                      alias/range facts) and equality rewrites run in one unified engine. In the
                      LLVM/MLIR ecosystem, <strong>MLIR `eqsat`</strong> (and <code>DialEgg</code>)
                      embeds E-class union operations natively into MLIR regions so tensor fusion
                      and algebraic simplification compose without phase-ordering fights!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how Cranelift&apos;s <code>aegraphs</code> directly answer the single biggest
              objection to E-graphs in JIT compilers (&ldquo;what if saturation blows up compile
              time?&rdquo;): by bounding union width and enforcing acyclicity, compile-time
              overhead stays strictly linear while eliminating whole classes of pass-ordering bugs!
            </p>
          ),
          references: [
            {
              label: 'Acyclic E-Graphs for Fast Production JIT Mid-Ends (Cranelift RFC)',
              authors: 'Fallin, C.',
              venue: 'Bytecode Alliance / Cranelift Design Docs',
              year: 2023,
              note: 'Designs O(N) acyclic e-graphs combining GVN, LICM, and ISLE rewrites in Wasmtime.',
            },
            {
              label: 'Better Together: Unifying Datalog and Equality Saturation (egglog)',
              authors: 'Zhang, Y. et al.',
              venue: 'ACM PLDI, Article 125',
              year: 2023,
              note: 'Combines bottom-up Datalog relational reasoning with E-graph congruence closure.',
            },
          ],
          terms: ['Cranelift aegraphs', 'egglog & MLIR eqsat'],
        },
        {
          id: 'prod-alive2-llvm-reduce-forensics',
          title: 'Staff Prod Forensics: Catching Real Miscompiles with `llvm-reduce` + `alive-tv`',
          subtitle:
            'The exact bisection and formal verification pipeline when `-O2` silently computes the wrong answer in production',
          tag: 'Production · Miscompile Triage',
          fragments: 2,
          takeaway:
            'Isolate the failing pass with `-opt-bisect-limit`, shrink 100K-line IR to a minimal reproducer with `llvm-reduce`, and run `alive-tv before.ll after.ll` to expose the exact SMT counterexample.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="End-to-End Compiler Miscompile Forensics: Bisect -> Reduce -> Alive2 Proof"
                filename="triage_miscompile.sh"
                language="bash"
                code={`# 1. Binary-search the exact LLVM optimization pass that broke output:
clang++ -O2 -mllvm -opt-bisect-limit=142 repro.cpp -o test_bin && ./test_bin
# Capture IR immediately BEFORE & AFTER the suspect pass (e.g. instcombine):
opt -passes=instcombine -S before.ll -o after.ll

# 2. Shrink a 50,000-line IR reproducer down to ~10 lines automatically:
llvm-reduce --test=./check_mismatch.sh before.ll -o min_before.ll
opt -passes=instcombine -S min_before.ll -o min_after.ll

# 3. Formally prove the bug & print concrete counterexample via Alive2:
alive-tv min_before.ll min_after.ll
# Output: ERROR: Value mismatch | Example: i32 %x = #x7fffffff (2147483647)`}
                steps={[
                  {
                    title: 'Bisect the Culprit Pass',
                    lines: [2, 4],
                    tag: '-opt-bisect-limit',
                    explanation:
                      'LLVM\'s `-opt-bisect-limit=N` disables passes past index N so binary search pinpoints the exact pass (`instcombine`, `gvn`, `licm`) introducing the wrong result.',
                  },
                  {
                    title: 'Delta-Minimize with llvm-reduce',
                    lines: [7, 8],
                    tag: 'llvm-reduce',
                    explanation:
                      '`llvm-reduce` systematically deletes unrelated functions, blocks, instructions, and flags while preserving your test oracle—shrinking massive IR in seconds.',
                  },
                  {
                    title: 'Verify & Extract Witness via alive-tv',
                    lines: [11, 12],
                    tag: 'alive-tv',
                    explanation:
                      '`alive-tv` compares `min_before.ll` vs `min_after.ll` in Z3 and outputs the exact `i32 %x` bitpattern proving refinement failure (or confirms UB in source!).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Compiler Bug vs. User UB?</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Nine times out of ten, a &ldquo;-O2 broke my code&rdquo; ticket is user UB
                      (signed overflow, strict-aliasing violation, uninitialized read). Running{' '}
                      <code>-fsanitize=undefined,address</code> checks user UB first; if clean and{' '}
                      <code>alive-tv before.ll after.ll</code> reports a mismatch, you have a{' '}
                      <strong>verified compiler miscompile</strong> ready for an upstream bug report!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why `llvm-reduce` Needs a Strict Oracle
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Ensure your <code>check_mismatch.sh</code> script tests BOTH that{' '}
                      <code>before.ll</code> stays UB-free (via UBSan or <code>alive-tv</code>) AND
                      that <code>after.ll</code> diverges—otherwise delta reduction may degenerate
                      into trivial source UB!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              For C/C++ frontends, <code>creduce</code> / <code>cvise</code> pair with{' '}
              <code>llvm-reduce</code> to minimize C++ source code before IR lowering, giving you a
              5-line C++ reproducer AND a Z3 counterexample!
            </p>
          ),
          terms: ['llvm-reduce + alive-tv Forensics'],
        },
        {
          id: 'egraph-alive2-lab',
          title: 'Interactive Lab: E-Graphs, Alive2 nsw/poison, Cranelift aegraph & Salsa',
          subtitle:
            'Predict → Observe → Explain (POE) across phase-ordering rescue, Alive2 SMT counterexamples, acyclic aegraphs & Salsa Red–Green cutoff',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Non-destructive E-graphs eliminate phase ordering, Alive2 verifies IR refinement against `poison`/UB traps, and Salsa early cutoff scales incremental IDE compilers.',
          visual: <EGraphAlive2Lab />,
          notes: (
            <p>
              Step through all four presets starting at <strong>0. Predict</strong>: watch an E-graph
              rescue `(a * 2) / 2` (Preset 1), catch a missing `nsw` miscompile in `alive-tv`
              (Preset 2), trace Cranelift `aegraphs` in 1 linear pass (Preset 3), and trigger Salsa
              Red–Green early cutoff on an LSP edit (Preset 4).
            </p>
          ),
        },
        {
          id: 'check-ch9-2-2',
          title: 'Diagnostic Check: Cranelift aegraphs & Alive2 Miscompile Triage',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'Cranelift `aegraphs` enforce strict acyclicity and bounded union widths for O(N) JIT latency; `llvm-reduce` + `alive-tv` isolate and formally witness LLVM pass miscompilations.',
          visual: (
            <CheckQuestion
              scenario="A team deploying a custom LLVM middle-end peephole sees sporadic wrong answers at `-O2` in production. UBSan on `-O0` passes cleanly. They bisect the pass to `custom-peephole` and minimize the IR with `llvm-reduce`."
              prompt="Which combination describes both how to formally verify the bug in LLVM AND how a JIT like Cranelift avoids phase-ordering bugs without exponential saturation?"
              options={[
                {
                  id: 'a',
                  label: 'Run `readelf --debug-dump=frames-interp` on the IR, and run unbounded cyclic `egg` inside Cranelift',
                  detail: 'ELF unwind tables detect integer `nsw` refinement violations in LLVM IR.',
                },
                {
                  id: 'b',
                  label: 'Disable SSA Dominance Frontiers with `-fno-plt`, and rely on `STOKE` MCMC at runtime inside Wasmtime',
                  detail: 'Stochastic assembly search runs inside the JIT hot loop on every Wasm call.',
                },
                {
                  id: 'c',
                  label: 'Run `Salsa` Red-Green verification on `after.ll`, and use Full LTO `mold` in Cranelift',
                  detail: 'Incremental IDE memoization proves bitvector equivalence across passes.',
                },
                {
                  id: 'd',
                  label: 'Run `alive-tv before.ll after.ll` to let Z3 prove refinement failure (or print the exact counterexample), while Cranelift uses single-pass acyclic `aegraphs` for O(N) mid-end rewriting',
                  detail: '`alive-tv` encodes bitvectors + poison/UB into Z3; Cranelift `aegraphs` combine GVN, LICM, and ISLE rewrites in one bounded DAG walk.',
                },
              ]}
              correctId="d"
              explanation="`alive-tv before.ll after.ll` performs SMT translation validation via Z3, printing the exact input register/memory counterexample if `after.ll` fails to refine `before.ll`. Meanwhile, Cranelift's `aegraphs` (acyclic e-graphs) eliminate phase ordering between GVN, LICM, and peephole rules in a single O(N) dominator-tree pass suitable for JIT latency SLAs."
            />
          ),
          notes: (
            <p>
              With Equality Saturation, Superoptimization, Formal Translation Validation, and Salsa
              Incremental Query Compilers mastered, you are ready for{' '}
              <strong>Chapter 10: Tiered JITs, Speculative Optimization &amp; Concurrent GC</strong>{' '}
              and <strong>Chapter 11: AI Compilers, MLIR, XLA, Triton &amp; WebAssembly</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
