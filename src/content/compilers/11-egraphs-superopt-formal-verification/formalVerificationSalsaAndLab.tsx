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
      aria-label="Alive2 translation validation workflow encoding Source LLVM IR and Target LLVM IR into Z3 bitvector SMT formulas with poison and UB guards to prove refinement T refines S or emit a concrete counterexample"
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
        Before pass: before.ll
      </text>
      <text x="116" y="118" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        After pass: after.ll
      </text>
      <text x="116" y="148" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Includes nsw / nuw / exact
      </text>
      <text x="116" y="166" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &amp; memory / pointer bounds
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
        Prints exact %x = #x7f witness!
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
      aria-label="Architectural comparison between Cranelift acyclic e-graphs (aegraphs) executing in one O(N) dominator-tree pass versus cyclic egglog and MLIR eqsat saturation"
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
        2024–2026 SOTA: Cranelift aegraphs (Fast JIT) vs. egglog &amp; MLIR eqsat (AOT)
      </text>

      <rect x="24" y="48" width="386" height="154" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="40" y="70" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Cranelift aegraphs (Wasmtime Production JIT)
      </text>
      <text x="40" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Acyclic Union(old, new) nodes in 1 DOM-tree pass
      </text>
      <text x="40" y="116" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Scoped Hashconsing = GVN + ISLE rewrites + LICM
      </text>
      <text x="40" y="136" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Bounded width =&gt; O(N) compile time, zero cycles
      </text>
      <text x="40" y="168" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ideal when JIT compile latency is an SLA!
      </text>

      <rect x="430" y="48" width="386" height="154" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="446" y="70" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        egglog (Datalog + E-Graphs) &amp; MLIR eqsat
      </text>
      <text x="446" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Unifies Datalog relational queries + E-graphs
      </text>
      <text x="446" y="116" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Bidirectional type / shape / cost inference
      </text>
      <text x="446" y="136" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • MLIR eqsat / DialEgg saturates tensor dialects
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
    'Dissect undef, poison, and Undefined Behavior (nsw/nuw traps) that trigger silent miscompiles; verify pass soundness with Alive2 SMT translation validation; bridge batch compilers to incremental LSP query engines (Salsa Red–Green); examine 2024–2026 Cranelift aegraphs, egglog, and MLIR eqsat; triage real LLVM bugs with alive-tv + llvm-reduce; and master EGraphAlive2Lab.',
  status: 'ready',
  sections: [
    {
      id: 'alive2-poison-ub-and-salsa',
      number: '9.2.1',
      title: 'undef/poison/UB Traps, Alive2 SMT Validation & Salsa Query Compilers',
      depth: 'internals',
      summary:
        'Understand why LLVM replaced undef with poison and freeze, formalize Alive2 translation validation (T refines S) via Z3 SMT bitvector formulas, and examine the Salsa Red–Green incremental query architecture powering rust-analyzer and rustc.',
      prerequisites: ['Section 9.1.2 (Equality Saturation & Superoptimization)'],
      terms: [
        'UB, undef, poison & freeze',
        'nsw & nuw Overflow Flags',
        'SMT Solver, Bitvectors & Alive2 (T ⊑ S)',
        'Salsa Red–Green & Early Cutoff',
      ],
      slides: [
        {
          id: 'undef-poison-ub-semantics',
          title: 'Silent Miscompiles: UB, undef, poison, nsw/nuw & freeze',
          subtitle:
            'Why deferred undefined value (poison) fixes the contradictions of undef—and how overflow flags govern optimization soundness',
          tag: 'Internals · IR Undefined Semantics',
          fragments: 2,
          takeaway:
            'Immediate UB invalidates the entire execution; undef lets each read pick a different bitpattern (breaking CSE/GVN); poison carries deferred UB safely until freeze pins it or a branch/deref triggers UB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Three Tiers of Undefinedness in LLVM IR & Their Optimization Traps"
                columns={['IR Construct', 'Semantics / Rule', 'Compiler Trap']}
                steps={[
                  {
                    label: 'undef (Legacy)',
                    summary: 'Each USE of an undef SSA register may independently yield a different arbitrary bit pattern.',
                    status: 'fault',
                    state: {
                      'Example': '%x = add i32 undef, 0; %y = xor %x, %x',
                      'Hazard': 'Use 1 reads 0x5, Use 2 reads 0x9 => %x ^ %x != 0!',
                      'Broken Pass': 'CSE / GVN / x + x -> x * 2 can be UNSOUND on undef',
                      'LLVM Status': 'Being deprecated in favor of poison + freeze',
                    },
                  },
                  {
                    label: 'poison (Deferred UB)',
                    summary: 'add nsw INT_MAX, 1 yields one tainted poison value rather than causing immediate Undefined Behavior (UB).',
                    status: 'normal',
                    state: {
                      'Example': '%y = add nsw i32 INT_MAX, 1  ; -> poison',
                      'Propagation': 'Arithmetic (add, shl) on poison returns poison',
                      'Safe Speculation': 'LICM can hoist add nsw above a guard without UB',
                      'Immediate UB': 'Branching (br poison), div-by-0/poison, or load/store of poison = UB',
                    },
                  },
                  {
                    label: 'freeze (Sanitize)',
                    summary: '%f = freeze i32 %v pins poison to one fixed arbitrary concrete bitpattern for all downstream uses.',
                    status: 'ok',
                    state: {
                      'Example': '%f = freeze i32 %v; %z = xor %f, %f',
                      'Guarantee': 'All uses of %f observe the EXACT SAME bitpattern',
                      'Safe Optimization': 'Loop unswitching & select transforms insert freeze to block UB',
                      'Cost': 'No extra CPU instructions in typical codegen (register pin)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Immediate UB vs. Select / Branch Poison</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>UB (Undefined Behavior)</strong> means the compiler may assume that
                      execution path can never occur—such as dividing by zero or branching on{' '}
                      <code>poison</code>. In LLVM, <code>select c, a, b</code> only propagates{' '}
                      <code>poison</code> from the selected arm (or from <code>c</code>). By
                      contrast, rewriting short-circuit <code>cond &amp;&amp; (b == 0)</code> into
                      eager <code>and i1</code> can leak <code>poison</code> from the unexecuted{' '}
                      <code>b == 0</code> check unless guarded with <strong>freeze</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. nsw (No Signed Wrap) &amp; nuw (No Unsigned Wrap)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Two overflow flags tell LLVM when wrapping yields <code>poison</code>:
                      <strong> nsw</strong> (no signed wrap) and <strong>nuw</strong> (no unsigned
                      wrap). Plain <code>add</code> without flags wraps cleanly modulo{' '}
                      <span className="mono">2^W</span>. Because C leaves signed overflow as UB but
                      defines unsigned wrap, Clang emits <code>add nsw</code> for signed ints and
                      plain <code>add</code> for unsigned ints. Forgetting to drop <code>nsw</code>{' '}
                      when reassociating <code>(a + b) - a → b</code> causes silent miscompiles!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three rows of the state trace carefully—confusing{' '}
                <strong>UB</strong>, <strong>undef</strong>, and <strong>poison</strong> is the
                number-one source of subtle compiler bugs in LLVM. In Row 1, legacy{' '}
                <code>undef</code> allows <em>every individual read</em> of the same SSA variable{' '}
                <code>%x</code> to pick a fresh arbitrary bitpattern. That breaks algebra you take
                for granted: <code>%x ^ %x</code> is not guaranteed to be <code>0</code> because the
                first operand might pick <code>0x5</code> and the second might pick <code>0x9</code>!
              </p>
              <p>
                Row 2 explains why LLVM introduced <strong>poison</strong> (Lee et al., PLDI 2017).
                When an instruction flagged <strong>nsw</strong> (no signed wrap) or{' '}
                <strong>nuw</strong> (no unsigned wrap) overflows, it does not crash immediately; it
                returns a single tainted <code>poison</code> value. That lets Loop-Invariant Code
                Motion (LICM) speculatively hoist <code>add nsw</code> out of a loop safely—as long
                as the result is never branched on or dereferenced on the dead path. Row 3 shows{' '}
                <strong>freeze</strong>: when a transformation needs to copy a value or branch on a
                potentially poisoned condition without risking UB, <code>freeze %v</code> picks one
                consistent arbitrary bitpattern for all subsequent uses of <code>%f</code>, usually
                compiling down to zero machine instructions!
              </p>
            </>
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
          terms: ['UB, undef, poison & freeze', 'nsw & nuw Overflow Flags'],
        },
        {
          id: 'alive2-smt-validation',
          title: 'SMT Translation Validation & Alive2 Refinement Calculus',
          subtitle:
            'Proving that Target IR T refines Source IR S across all bitvector inputs—instead of trusting pass unit tests alone',
          tag: 'Internals · Formal Verification',
          fragments: 2,
          takeaway:
            'Alive2 translates before/after LLVM IR into Z3 SMT bitvector formulas and checks refinement T ⊑ S: Target may be more defined (never more UB or poison) and must match Source values whenever Source is defined.',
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
                    title="Alive2 Refinement Calculus (T ⊑ S)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: '1. No New Undefined Behavior',
                        tex: '\\forall \\vec{x}: \\; \\neg \\text{UB}_S(\\vec{x}) \\implies \\neg \\text{UB}_T(\\vec{x})',
                        note: 'Read T ⊑ S as "Target T refines Source S." Whenever Source avoids UB, Target must also avoid UB.',
                      },
                      {
                        label: '2. Poison & Value Refinement',
                        tex: '\\forall \\vec{x}: \\; (\\neg \\text{UB}_S \\land \\neg \\text{poison}_S) \\implies (\\neg \\text{poison}_T \\land \\text{val}_T(\\vec{x}) = \\text{val}_S(\\vec{x}))',
                        note: 'Target may replace poison with a concrete value (more defined), but never introduce poison or change defined results.',
                      },
                      {
                        label: '3. Memory Refinement',
                        tex: '\\text{Mem}_T(\\vec{x}) \\sqsubseteq \\text{Mem}_S(\\vec{x}) \\;\\text{(live blocks, provenance, non-OOB bytes match)}',
                        note: 'Alive2 models bounded heap/stack allocations, pointer provenance, and aliasing attributes such as nocapture.',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box">
                      <div className="panel-box-title">1. SMT Bitvectors &amp; Alive2 vs. CompCert</div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        An <strong>SMT (Satisfiability Modulo Theories) solver</strong> such as Z3
                        decides logical formulas over domain theories—here <strong>bitvector
                        theory</strong>, which models exact fixed-width integer arithmetic, shifts,
                        and overflow. While <strong>CompCert</strong> (Leroy, 2006) verifies an
                        entire C compiler implementation once in Coq, <strong>Alive2</strong> keeps
                        LLVM in fast C++ and runs <em>translation validation</em> on each individual
                        pass pair (<code>before.ll → after.ll</code>).
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        2. What UNSAT vs. SAT Means in Practice
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Alive2 asks Z3 to search for a counterexample input <code>x</code> that
                        breaks <code>T ⊑ S</code>. <strong>UNSAT</strong> means no failing input
                        exists (the pass output is proven sound within Alive2&apos;s loop/memory
                        bounds). <strong>SAT</strong> means Z3 found a concrete witness—like{' '}
                        <code>%x = #x7f</code>—proving a silent miscompilation!
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the refinement diagram from left to right. Given a single function before and
                after an optimization pass (<code>S = before.ll</code>, <code>T = after.ll</code>),{' '}
                <strong>Alive2</strong> translates every IR instruction into a triple of Z3{' '}
                <strong>SMT bitvector</strong> expressions: its numeric value, a boolean indicating
                whether it is <code>poison</code>, and a boolean indicating whether it triggered
                immediate UB. Notice the clever proof-by-contradiction pattern in Box 2: instead of
                asking Z3 &ldquo;is refinement true for every input?&rdquo;, Alive2 asserts the{' '}
                <em>negation</em>—&ldquo;does there exist <em>any</em> input <code>x</code> where{' '}
                <code>S</code> is safe and <code>T</code> misbehaves?&rdquo;
              </p>
              <p>
                Step through the three clauses of the <strong>refinement calculus</strong> (
                <code>T ⊑ S</code>, pronounced &ldquo;Target refines Source&rdquo;) on the bottom
                left. Crucially, refinement is <em>one-way</em>, not strict equality: if Source
                returns <code>poison</code>, Target is allowed to return <code>0</code> or{' '}
                <code>true</code> (becoming <em>more defined</em>). That is why dropping an{' '}
                <code>nsw</code> flag is always sound—plain wrapping is more defined than{' '}
                <code>poison</code>—while adding <code>nsw</code> without proving no overflow fails
                Alive2 immediately. Over the last few years, Alive2 running on LLVM buildbots has
                caught hundreds of real miscompilation bugs in <code>InstCombine</code>,{' '}
                <code>GVN</code>, <code>EarlyCSE</code>, and <code>VectorCombine</code>!
              </p>
            </>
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
          terms: ['SMT Solver, Bitvectors & Alive2 (T ⊑ S)'],
        },
        {
          id: 'salsa-red-green-bridge',
          title: 'Architectural Bridge: Incremental Query Compilers (Salsa Red–Green / LSP)',
          subtitle:
            'Inverting batch compiler pass pipelines into demand-driven memoized query DAGs for sub-10ms IDE responsiveness',
          tag: 'Internals · Query Compilers',
          fragments: 2,
          takeaway:
            'Salsa replaces rigid pass phases with memoized query functions (value, changed_at, verified_at, deps); Red–Green validation skips downstream work via early cutoff when a recomputed dependency yields an unchanged value.',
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
                    detail: 'Input file_text(foo) is updated; its changed_at revision becomes R2 (marked RED).',
                    cost: 'O(1) bump',
                  },
                  {
                    from: 'ide',
                    to: 'bar',
                    label: 'Request diagnostics(bar) at R2',
                    detail: 'Salsa sees bar.verified_at (R1) < R2, so it walks recorded dependency fn_sig(foo).',
                    cost: 'Lazy pull',
                  },
                  {
                    from: 'bar',
                    to: 'sig',
                    label: 'Verify dependency fn_sig(foo)',
                    detail: 'fn_sig(foo) reads file_text(foo) (changed at R2 > R1), so Salsa re-parses foo header only.',
                    cost: 'Check dep',
                  },
                  {
                    from: 'sig',
                    to: 'bar',
                    label: 'Early Cutoff! Output fn()->i32 == old value (GREEN)',
                    detail: 'Because fn_sig(foo) returned an equal signature, sig.changed_at STAYS R1 (verified_at = R2). typecheck(bar) stays GREEN and returns cached results in O(1)!',
                    cost: 'Early Cutoff',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Salsa Red–Green &amp; Early Cutoff</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Salsa</strong> is an incremental query framework used by{' '}
                      <code>rust-analyzer</code> (and mirrored by <code>rustc</code>) to power
                      interactive <strong>LSP (Language Server Protocol)</strong> editors. Each
                      cached query stores its output, <code>changed_at</code>,{' '}
                      <code>verified_at</code>, and read dependencies. When an upstream query
                      recomputes to the exact same value, <strong>early cutoff</strong> leaves{' '}
                      <code>changed_at</code> unchanged—keeping every downstream caller{' '}
                      <strong>GREEN</strong> without re-running it! (It pairs cleanly with immutable
                      lossless <strong>CST — Concrete Syntax Tree</strong> libraries like Rowan from
                      Chapter 2.)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Query Compilers Ban Side Effects
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For Red–Green early cutoff to remain sound, every query must be a{' '}
                      <strong>pure deterministic function</strong> of its inputs and the other
                      queries it reads. Hidden mutable global state or non-deterministic hash
                      iteration breaks memoization coherence—turning incremental caching into subtle
                      stale diagnostics that vanish only after restarting the IDE.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="No Dependency Cycles Allowed">
                If query <code>A</code> calls <code>B</code> and <code>B</code> calls{' '}
                <code>A</code> without an explicit fixed-point solver, Salsa detects the cycle on
                its active query stack and either recovers deterministically (for IDE resilience) or
                reports a recursive definition error.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Up to now, we treated a compiler as a batch pipeline that runs Pass 1, Pass 2, and
                Pass 3 over a whole file whenever source code changes. That model collapses inside an
                editor speaking the <strong>Language Server Protocol (LSP)</strong>, where users
                expect diagnostics and autocomplete within 10 milliseconds of every keystroke! Walk
                through the four steps of the <strong>Salsa Red–Green</strong> sequence diagram
                above: suppose you edit a constant inside <code>foo()</code>&apos;s body without
                touching its parameter list or return type.
              </p>
              <p>
                In Step 1, Salsa updates the leaf input <code>file_text(foo)</code> and bumps the
                global revision counter from <code>R1</code> to <code>R2</code>. In Step 2, when the
                IDE asks for <code>diagnostics(bar)</code>, Salsa does <em>not</em> eagerly
                invalidate <code>bar</code>; it checks whether any dependency of{' '}
                <code>typecheck(bar)</code> changed since <code>R1</code>. In Step 3, it checks{' '}
                <code>fn_sig(foo)</code>, sees its input is RED (<code>changed_at = R2</code>), and
                recomputes only <code>foo</code>&apos;s tiny signature header. Step 4 is the payoff:{' '}
                <strong>early cutoff</strong>! Because the new signature{' '}
                <code>fn() -&gt; i32</code> equals the cached one from <code>R1</code>, Salsa bumps{' '}
                <code>sig.verified_at</code> to <code>R2</code> while keeping{' '}
                <code>sig.changed_at</code> pinned at <code>R1</code>. That means{' '}
                <code>typecheck(bar)</code> immediately turns GREEN and returns its cached result
                without touching <code>bar</code>&apos;s body at all—turning{' '}
                <code>O(workspace)</code> rebuilds into <code>O(changed AST)</code>!
              </p>
            </>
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
          terms: ['Salsa Red–Green & Early Cutoff'],
        },
        {
          id: 'check-ch9-2-1',
          title: 'Diagnostic Check: Alive2 Refinement & Salsa Early Cutoff',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Alive2 rejects optimizations that introduce UB or return a different value when Source is neither UB nor poison; Salsa early cutoff avoids re-running downstream queries whenever a dependency output value stays equal.',
          visual: (
            <CheckQuestion
              scenario="An optimizer considers rewriting %y = sdiv i32 %a, %b; %r = select i1 %cond, i32 %y, i32 0 by hoisting sdiv unconditionally above if (%b != 0)—versus three other candidate IR rewrites."
              prompt="Under Alive2's refinement relation T ⊑ S, which transformation is ALWAYS UNSOUND?"
              options={[
                {
                  id: 'a',
                  label: 'Hoisting sdiv %a, %b unconditionally above if (%b != 0) (introduces immediate division-by-zero UB in T when %b == 0 while S had no UB)',
                  detail: 'Adding immediate UB when Source was well-defined violates ¬UB_S => ¬UB_T.',
                },
                {
                  id: 'b',
                  label: 'Replacing poison in Target with a concrete constant 0 when Source returned poison',
                  detail: 'Making an expression MORE defined is a valid refinement (0 ⊑ poison).',
                },
                {
                  id: 'c',
                  label: 'Inserting %f = freeze i32 %x before duplicating uses of %x',
                  detail: 'freeze pins poison to one consistent bitpattern so optimizations remain sound.',
                },
                {
                  id: 'd',
                  label: 'Dropping the nsw flag from add nsw i32 %a, %b -> add i32 %a, %b',
                  detail: 'Dropping nsw makes Target MORE defined (two\'s-complement wrap instead of poison).',
                },
              ]}
              correctId="a"
              explanation="Division by zero (sdiv with %b == 0) is immediate Undefined Behavior (UB) in LLVM IR—not merely poison. Hoisting sdiv above its %b != 0 guard causes Target T to execute UB on inputs where Source S skipped the division safely, violating ¬UB_S => ¬UB_T. By contrast, refining poison to 0, inserting freeze, or dropping nsw all preserve or increase definedness."
            />
          ),
          notes: (
            <p>
              Option A is the classic illegal speculation bug: integer division by zero is{' '}
              <em>immediate UB</em>, not deferrable <code>poison</code>, so executing{' '}
              <code>sdiv</code> unconditionally above its guard breaks refinement clause 1 (
              <code>¬UB_S ⇒ ¬UB_T</code>). Notice how cleanly Options B, C, and D contrast with A:
              replacing <code>poison</code> with <code>0</code>, pinning a value with{' '}
              <code>freeze</code>, and dropping <code>nsw</code> all make Target <em>more</em>{' '}
              defined (never less), so Alive2 accepts all three. Section 9.2.2 now closes the
              chapter with 2024–2026 production E-graphs (Cranelift <code>aegraphs</code>,{' '}
              <code>egglog</code>, MLIR <code>eqsat</code>), a real <code>llvm-reduce</code> +{' '}
              <code>alive-tv</code> forensics workflow, and <code>EGraphAlive2Lab</code>.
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
        'Explore 2024–2026 production E-graph architectures (Cranelift acyclic e-graphs, egglog, and MLIR eqsat), walk through isolating real LLVM miscompilations with llvm-reduce and alive-tv, and master EGraphAlive2Lab.',
      prerequisites: ['Section 9.2.1 (undef/poison/UB, Alive2 & Salsa)'],
      terms: ['Cranelift aegraphs', 'egglog & MLIR eqsat', 'llvm-reduce + alive-tv Forensics'],
      slides: [
        {
          id: 'sota-aegraphs-egglog-mlir-eqsat',
          title: '2024–2026 SOTA: Cranelift aegraphs, egglog & MLIR eqsat',
          subtitle:
            'Bringing equality saturation from research prototypes into production WebAssembly JITs and multi-dialect AI compilers',
          tag: 'SOTA · 2024–2026 Production',
          fragments: 2,
          takeaway:
            'Cranelift aegraphs fuse GVN, LICM, and ISLE rewrites in a single O(N) acyclic pass for Wasmtime; egglog unifies Datalog + E-graphs; and MLIR eqsat brings non-destructive rewriting to tensor and affine dialects.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AeGraphVsEqSatSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Cranelift aegraphs (Wasmtime)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Deployed as Cranelift&apos;s production mid-end (Fallin, 2023+),{' '}
                      <strong>aegraphs (acyclic e-graphs)</strong> forbid cycles by construction: a{' '}
                      <code>Union(e1, e2)</code> node may only point to previously created E-nodes
                      during a single dominator-tree preorder walk. Scoped hashconsing performs GVN
                      automatically, <strong>ISLE</strong> (Cranelift&apos;s rewrite-rule DSL) adds
                      alternatives without deleting originals, and elaboration picks the cheapest
                      DAG while hoisting pure nodes (free LICM)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. egglog &amp; MLIR eqsat / DialEgg
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>egglog</strong> (Zhang et al., PLDI 2023) merges Datalog fixed-point
                      reasoning with E-graphs—letting relational analyses (types, tensor shapes,
                      alias or range facts) and equality rewrites run together in one engine. In the
                      LLVM/MLIR ecosystem, <strong>MLIR eqsat</strong> (and <code>DialEgg</code>)
                      embeds E-class union operations natively inside MLIR regions so tensor fusion
                      and algebraic simplification compose without phase-ordering fights.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                For years, production compiler engineers loved E-graphs in theory but asked one
                skeptical question: &ldquo;what happens if saturation blows up compile time inside a
                real Just-In-Time (JIT) compiler?&rdquo; The left side of the diagram shows
                Cranelift&apos;s brilliant answer: <strong>acyclic e-graphs (aegraphs)</strong>,
                shipping in Wasmtime today. By enforcing that every <code>Union(old, new)</code>{' '}
                node may only point backward to already-created nodes during one preorder walk of
                the dominator tree, cycles become mathematically impossible! Bounding the number of
                alternatives per union gives guaranteed <code>O(N)</code> compile time—while fusing
                Global Value Numbering (GVN), Loop-Invariant Code Motion (LICM), and ISLE peephole
                rewrites into a single pass.
              </p>
              <p>
                The right side shows the opposite end of the latency-versus-optimality spectrum:
                Ahead-of-Time (AOT) and tensor compilers that can spend extra milliseconds for
                massive kernel speedups. <strong>egglog</strong> unifies Datalog relational queries
                with E-graph congruence closure, making bidirectional type inference, shape
                propagation, and rewriting feel like one cohesive language rather than brittle glue
                code. <strong>MLIR eqsat</strong> (and the <code>DialEgg</code> bridge) brings those
                ideas directly into Multi-Level IR (MLIR) dialects—letting teams apply non-destructive
                equality saturation to linear algebra, affine loops, and GPU kernels without hand-tuning
                pass order.
              </p>
            </>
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
          title: 'Staff Prod Forensics: Catching Real Miscompiles with llvm-reduce + alive-tv',
          subtitle:
            'The exact bisection and formal verification pipeline when -O2 silently computes the wrong answer in production',
          tag: 'Production · Miscompile Triage',
          fragments: 2,
          takeaway:
            'Isolate the failing pass with -opt-bisect-limit, shrink 100K-line IR to a minimal reproducer with llvm-reduce, and run alive-tv before.ll after.ll to expose the exact SMT counterexample.',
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
                      'LLVM flag -opt-bisect-limit=N disables optimization passes past index N so binary search pinpoints the exact pass (instcombine, gvn, or licm) introducing the wrong result.',
                  },
                  {
                    title: 'Delta-Minimize with llvm-reduce',
                    lines: [7, 8],
                    tag: 'llvm-reduce',
                    explanation:
                      'llvm-reduce is LLVM\'s automated delta-minimization tool: it deletes unrelated functions, blocks, instructions, and flags while keeping check_mismatch.sh passing—shrinking massive IR in seconds.',
                  },
                  {
                    title: 'Verify & Extract Witness via alive-tv',
                    lines: [11, 12],
                    tag: 'alive-tv',
                    explanation:
                      'alive-tv is Alive2\'s command-line translation validator: it compares min_before.ll vs. min_after.ll in Z3 and prints the exact i32 %x bitpattern proving refinement failure (or confirms UB in source).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Compiler Bug vs. User UB?</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Nine times out of ten, a &ldquo;-O2 broke my code&rdquo; ticket is actually
                      user UB (signed overflow, strict-aliasing violation, or uninitialized read).
                      Run <code>-fsanitize=undefined,address</code> first; if clean and{' '}
                      <code>alive-tv before.ll after.ll</code> reports a mismatch, you have a{' '}
                      <strong>verified compiler miscompile</strong> ready for an upstream bug report!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why llvm-reduce Needs a Strict Oracle
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Make sure <code>check_mismatch.sh</code> verifies BOTH that{' '}
                      <code>before.ll</code> stays UB-free (via UBSan or <code>alive-tv</code>) AND
                      that <code>after.ll</code> diverges. Otherwise delta reduction will cheerfully
                      delete safety checks and hand you a trivial 3-line source-UB program!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Memorize this three-command triage workflow—it separates guessing about
                &ldquo;compiler magic&rdquo; from formal root-cause proof. First, never start by
                blaming LLVM: run UBSan and ASan on your unoptimized build to rule out user UB. Once
                you suspect a real miscompilation, Step 1 uses <code>-opt-bisect-limit=N</code> to
                binary-search hundreds of optimization passes down to the exact single pass that
                flipped the output from right to wrong, and captures <code>before.ll</code> and{' '}
                <code>after.ll</code> around it.
              </p>
              <p>
                Step 2 calls <strong>llvm-reduce</strong>, an automated delta-minimizer that strips
                out every function, basic block, instruction, and metadata flag not required to
                reproduce the failure—regularly shrinking a 50,000-line IR dump into 10 readable
                lines. (If you want to minimize the original C or C++ source before IR lowering,
                pair it with <code>cvise</code> or <code>creduce</code>.) Finally, Step 3 hands that
                tiny pair to <strong>alive-tv</strong>, Alive2&apos;s standalone CLI validator. In
                milliseconds, Z3 either confirms the optimization was valid (meaning the bug was
                actually source UB or a later backend pass) or hands you a concrete counterexample
                like <code>i32 %x = #x7fffffff</code> that turns any bug report into an instant fix!
              </p>
            </>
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
            'Non-destructive E-graphs eliminate phase ordering, Alive2 verifies IR refinement against poison/UB traps, Cranelift aegraphs run in O(N), and Salsa early cutoff scales incremental IDE compilers.',
          visual: <EGraphAlive2Lab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Predict → Observe → Explain cycle—pick a
                prediction button at <strong>0. Predict</strong> before clicking <strong>Next</strong>
                . In <strong>Preset 1 (E-Graph Phase Ordering)</strong>, watch E-class{' '}
                <code>c3</code> hold both <code>a * 2</code> and <code>a &lt;&lt; 1</code> at once
                so Rule 2 still merges root <code>c4</code> with <code>c1</code> (<code>a</code>),
                and extraction picks the 0-op leaf.
              </p>
              <p>
                In <strong>Preset 2 (Alive2 nsw/poison Trap)</strong>, observe why omitting{' '}
                <code>nsw</code> makes <code>(x + 1) &gt;s x → true</code> fail at{' '}
                <code>%x = 127</code> (two&apos;s-complement wrap to <code>-128</code>), and how
                requiring <code>add nsw</code> turns overflow into <code>poison</code> so Z3 proves{' '}
                <code>UNSAT</code> (sound refinement). In <strong>Preset 3 (Cranelift aegraphs)</strong>
                , notice how restricting <code>Union(old, new)</code> to backward-pointing acyclic
                edges lets a JIT fuse GVN, LICM, and ISLE rewrites in a single <code>O(N)</code>{' '}
                pass. Finally, in <strong>Preset 4 (Salsa Red–Green LSP)</strong>, watch{' '}
                <code>fn_sig(foo)</code> keep <code>changed_at = R1</code> after recomputation,
                triggering early cutoff so <code>typecheck(bar)</code> stays GREEN!
              </p>
            </>
          ),
        },
        {
          id: 'check-ch9-2-2',
          title: 'Diagnostic Check: Cranelift aegraphs & Alive2 Miscompile Triage',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'Cranelift aegraphs enforce strict acyclicity and bounded union widths for O(N) JIT latency; llvm-reduce + alive-tv isolate and formally witness LLVM pass miscompilations.',
          visual: (
            <CheckQuestion
              scenario="A team deploying a custom LLVM middle-end peephole sees sporadic wrong answers at -O2 in production. UBSan on -O0 passes cleanly. They bisect the pass to custom-peephole and minimize the IR with llvm-reduce."
              prompt="Which combination describes both how to formally verify the bug in LLVM AND how a JIT like Cranelift avoids phase-ordering bugs without exponential saturation?"
              options={[
                {
                  id: 'a',
                  label: 'Run readelf --debug-dump=frames-interp on the IR, and run unbounded cyclic egg inside Cranelift',
                  detail: 'ELF unwind tables detect integer nsw refinement violations in LLVM IR.',
                },
                {
                  id: 'b',
                  label: 'Disable SSA Dominance Frontiers with -fno-plt, and rely on STOKE MCMC at runtime inside Wasmtime',
                  detail: 'Stochastic assembly search runs inside the JIT hot loop on every Wasm call.',
                },
                {
                  id: 'c',
                  label: 'Run Salsa Red-Green verification on after.ll, and use Full LTO mold in Cranelift',
                  detail: 'Incremental IDE memoization proves bitvector equivalence across passes.',
                },
                {
                  id: 'd',
                  label: 'Run alive-tv before.ll after.ll to let Z3 prove refinement failure (or print the exact counterexample), while Cranelift uses single-pass acyclic aegraphs for O(N) mid-end rewriting',
                  detail: 'alive-tv encodes bitvectors + poison/UB into Z3; Cranelift aegraphs combine GVN, LICM, and ISLE rewrites in one bounded DAG walk.',
                },
              ]}
              correctId="d"
              explanation="alive-tv before.ll after.ll performs SMT translation validation via Z3, printing the exact input register/memory counterexample if after.ll fails to refine before.ll. Meanwhile, Cranelift aegraphs (acyclic e-graphs) eliminate phase ordering between GVN, LICM, and peephole rules in a single O(N) dominator-tree pass suitable for JIT latency SLAs."
            />
          ),
          notes: (
            <p>
              Option D pairs the right tool with each job: <code>alive-tv before.ll after.ll</code>{' '}
              checks formal bitvector/poison/UB refinement directly in Z3, while Cranelift&apos;s{' '}
              <code>aegraphs</code> bound E-graph rewriting to one acyclic dominator-tree pass so
              JIT latency stays linear. Notice why A, B, and C fail—they scramble unrelated tools:
              ELF unwind tables, PLT linking flags, stochastic offline search, and IDE memoization
              do not perform SMT translation validation or O(N) JIT rewriting. With Equality
              Saturation, Superoptimization, Alive2 verification, and Salsa query compilers solid,
              you are ready for <strong>Chapter 10: Tiered JITs, Speculative Optimization &amp;
              Concurrent GC</strong> and <strong>Chapter 11: AI Compilers, MLIR, XLA, Triton &amp;
              WebAssembly</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
