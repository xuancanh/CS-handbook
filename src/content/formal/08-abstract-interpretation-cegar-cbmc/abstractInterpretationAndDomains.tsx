import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function OverVsUnderApproxSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Concrete Reachable States, Sound Over-Approximation, and Under-Approximation Bug-Finding"
    >
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Rice&apos;s Theorem Trade-Off: Sound Over-Approximation vs. Under-Approximation Bug-Finding
      </text>

      {/* Left: Sound Over-Approximation */}
      <rect x="28" y="44" width="374" height="154" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="44" y="64" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        A. Sound Over-Approximation (Abstract Interpretation)
      </text>
      <ellipse cx="148" cy="126" rx="100" ry="44" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 2" strokeWidth="1.5" />
      <ellipse cx="142" cy="128" rx="64" ry="26" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="142" y="131" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        Concrete R
      </text>
      <text x="148" y="96" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--accent)">
        Abstract A# ⊇ R
      </text>
      <rect x="262" y="80" width="128" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="326" y="99" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Bad States B
      </text>
      <text x="326" y="114" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Zero false negs!
      </text>
      <text x="44" y="188" fontSize="8" fill="var(--text-secondary)">
        If A# ∩ B = ∅ ⇒ PROVEN SAFE! Overlap in A# \ R = False Positive.
      </text>

      {/* Right: Under-Approximation */}
      <rect x="418" y="44" width="374" height="154" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="434" y="64" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        B. Under-Approximation (Fuzzing / Unbounded-Unchecked BMC)
      </text>
      <ellipse cx="534" cy="126" rx="92" ry="40" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <ellipse cx="520" cy="128" rx="52" ry="22" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="520" y="131" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        Tested U ⊆ R
      </text>
      <text x="580" y="102" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        R \ U missed
      </text>
      <rect x="646" y="80" width="134" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="713" y="99" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Deep Bug in R \ U
      </text>
      <text x="713" y="114" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        False Negative!
      </text>
      <text x="434" y="188" fontSize="8" fill="var(--text-secondary)">
        If U ∩ B ≠ ∅ ⇒ REAL BUG! But U ∩ B = ∅ does NOT prove safety.
      </text>
    </svg>
  );
}

function GaloisConnectionSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Galois connection commuting soundness diagram between concrete transformer f and abstract transformer f-sharp"
    >
      <defs>
        <marker id="ai-gc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ai-gc-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Cousot &amp; Cousot (1977): Galois Connection (α, γ) &amp; Sound Abstract Transformer f#
      </text>

      {/* Top Left: Concrete Pre */}
      <rect x="44" y="48" width="230" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="159" y="68" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C ⊆ γ(a) ∈ P(Σ)
      </text>
      <text x="159" y="84" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Concrete states (e.g. {'{2, 4}'})
      </text>

      {/* Top Arrow: Concrete f */}
      <line x1="274" y1="72" x2="536" y2="72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ai-gc-arr)" />
      <text x="405" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        f(C) : exact step (x := x + 1)
      </text>

      {/* Top Right: Concrete Post */}
      <rect x="542" y="48" width="234" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="659" y="68" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f(γ(a)) ⊆ γ(f#(a))
      </text>
      <text x="659" y="84" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Exact post ({'{3, 5}'}) ⊆ [3, 5]
      </text>

      {/* Vertical arrows: alpha and gamma */}
      <line x1="130" y1="96" x2="130" y2="140" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ai-gc-arr)" />
      <text x="86" y="122" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        α(C)
      </text>
      <line x1="188" y1="142" x2="188" y2="98" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ai-gc-ok)" />
      <text x="232" y="122" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        γ(a)
      </text>

      <line x1="659" y1="142" x2="659" y2="98" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ai-gc-ok)" />
      <text x="720" y="122" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        γ(f#(a))
      </text>

      {/* Bottom Left: Abstract Pre */}
      <rect x="44" y="144" width="230" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="159" y="164" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        a = α(C) = [2, 4] ∈ D#
      </text>
      <text x="159" y="180" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Tightest abstract summary
      </text>

      {/* Bottom Arrow: Abstract f# */}
      <line x1="274" y1="168" x2="536" y2="168" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ai-gc-ok)" />
      <text x="405" y="159" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f#(a) ⊒ α(f(γ(a)))
      </text>

      {/* Bottom Right: Abstract Post */}
      <rect x="542" y="144" width="234" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="659" y="164" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f#(a) = [3, 5] ∈ D#
      </text>
      <text x="659" y="180" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Sound: never omits a real state!
      </text>
    </svg>
  );
}

function AbstractDomainsGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2D geometric comparison of Intervals, Difference-Bounds/Octagons, and Convex Polyhedra abstract domains"
    >
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Geometric Expressiveness of Numerical Abstract Domains in 2D (x, y)
      </text>

      {/* Panel 1: Intervals */}
      <rect x="26" y="44" width="244" height="154" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="148" y="64" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        1. Intervals: l ≤ x ≤ u  (O(n))
      </text>
      <line x1="68" y1="168" x2="224" y2="168" stroke="var(--border-strong)" />
      <line x1="68" y1="168" x2="68" y2="76" stroke="var(--border-strong)" />
      <rect x="92" y="92" width="102" height="62" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="92" y1="154" x2="194" y2="92" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="148" y="186" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Axis box misses diagonal x = y!
      </text>

      {/* Panel 2: Octagons */}
      <rect x="288" y="44" width="244" height="154" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="410" y="64" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        2. Octagons: ±x ± y ≤ c  (O(n³))
      </text>
      <line x1="330" y1="168" x2="486" y2="168" stroke="var(--border-strong)" />
      <line x1="330" y1="168" x2="330" y2="76" stroke="var(--border-strong)" />
      <polygon
        points="376,92 436,92 460,114 460,140 436,156 376,156 352,136 352,112"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.8"
      />
      <text x="410" y="186" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        45° octagonal edges capture x − y ≤ c
      </text>

      {/* Panel 3: Convex Polyhedra */}
      <rect x="550" y="44" width="244" height="154" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="672" y="64" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        3. Polyhedra: Σ aᵢxᵢ ≤ c  (Exp.)
      </text>
      <line x1="592" y1="168" x2="748" y2="168" stroke="var(--border-strong)" />
      <line x1="592" y1="168" x2="592" y2="76" stroke="var(--border-strong)" />
      <polygon
        points="622,150 640,90 730,104 714,158"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.8"
      />
      <text x="672" y="186" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Arbitrary slopes 2x + 3y ≤ 12
      </text>
    </svg>
  );
}

const COUPLED_BUFFER_C = `// Why Non-Relational Intervals Fail on Coupled Buffer Loops
void zero_prefix(uint8_t *buf, int n) {
  int i = 0;
  int j = 0;                 // Relational invariant: i == j
  while (i < n) {
    // Interval domain only knows: i ∈ [0, n-1], j ∈ [0, n]
    // j could equal n! -> FALSE POSITIVE out-of-bounds warning!
    buf[j] = 0;              // Octagon tracks j - i <= 0 -> j <= i < n -> SAFE!
    i = i + 1;
    j = j + 1;
  }
}`;

export const abstractInterpretationAndDomainsTopic: Topic = {
  id: 'abstract-interpretation-and-domains',
  number: '4.1',
  title: 'Abstract Interpretation, Galois Connections & Abstract Domains',
  summary:
    'Master Cousot & Cousot (1977) abstract interpretation: sound over-approximation vs. bug-finding, complete lattices and Galois connections (α, γ), Knaster–Tarski fixed points with widening (∇) and narrowing (Δ), and non-relational vs. relational abstract domains.',
  status: 'ready',
  sections: [
    {
      id: 'sound-over-under-approximation',
      number: '4.1.1',
      title: 'Sound Over-Approximation vs. Under-Approximation Intuition',
      depth: 'concept',
      summary:
        'Understand why Rice’s Theorem prevents exact automatic program verification, contrast sound over-approximation (no missed bugs) against under-approximation (no false positives), and hand-trace Control-Flow Graph (CFG) joins in Signs and Intervals.',
      prerequisites: [
        'formal-04-logic-transitions (Chapter 1: Transition Systems & Inductive Invariants)',
        'formal-02-alloy-mc (Chapter 3: Bounded Checking & Unbounded Safety)',
      ],
      terms: [
        'Soundness (Over-Approximation)',
        'Under-Approximation',
        'False Positive vs. False Negative',
        'Abstract Domain',
        'Join (⊔)',
      ],
      slides: [
        {
          id: 'rice-theorem-over-vs-under',
          title: 'Why Static Analyzers Approximate: Soundness vs. Completeness',
          subtitle:
            'Rice’s Theorem proves no analyzer can be simultaneously sound, complete, and terminating—so production tools pick a side',
          tag: 'Basics · First-Principles Intuition',
          fragments: 2,
          takeaway:
            'Sound over-approximation computes A# ⊇ R (never misses a real bug, may emit false positives); under-approximation explores U ⊆ R (every warning is real, may miss deep bugs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.55rem 0.85rem',
                  background: 'var(--bg-subtle)',
                  borderLeft: '3px solid var(--accent)',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong style={{ color: 'var(--text)' }}>Opening Question:</strong> Imagine shipping a payment
                  service containing <code>avg = total / count;</code> and asking a tool: &ldquo;Can{' '}
                  <code>count</code> <em>ever</em> be zero across every possible input, request order, and loop
                  count?&rdquo; Running tests checks only finite examples, while checking every execution path literally
                  hits an infinite state space. Static analyzers solve this by trading exactness for guaranteed bounds.
                </p>
              </div>
              <OverVsUnderApproxSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Sound Over-Approximation (<MathFormula tex="\mathcal{A}^\sharp \supseteq \mathcal{R}" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Used by safety verifiers (<strong>Astrée</strong>, <strong>Linux eBPF Verifier</strong>): abstract
                      states cover <em>every</em> concrete execution. If the over-approximation never hits a bad state{' '}
                      <MathFormula tex="B" />, the program is <strong>100% proven safe</strong>. Warnings inside{' '}
                      <MathFormula tex="\mathcal{A}^\sharp \setminus \mathcal{R}" /> are <em>false positives</em> (FP).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      2. Under-Approximation (<MathFormula tex="\mathcal{U} \subseteq \mathcal{R}" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Used by fuzzers, symbolic bug-finders, and <em>unbounded-unchecked</em> Bounded Model Checking:
                      every trace in <MathFormula tex="\mathcal{U}" /> is genuinely reachable, giving zero false alarms—but
                      bugs outside <MathFormula tex="\mathcal{U}" /> become silent <em>false negatives</em> (FN).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you ask an automated tool whether a line like <code>total / count</code> can ever divide by
                zero across every possible input. Because arbitrary programs can simulate Turing machines,{' '}
                <strong>Rice&apos;s Theorem</strong> (1953) proves that no algorithm can decide any non-trivial runtime
                behavior exactly for every program while always terminating. Rather than giving up, verification tools
                deliberately approximate the true set of reachable states <MathFormula tex="\mathcal{R}" />.
              </p>
              <p>
                There are only two safe directions to approximate. An <strong>over-approximation</strong>{' '}
                <MathFormula tex="\mathcal{A}^\sharp \supseteq \mathcal{R}" /> widens the reachable set until it is
                easy to compute; if none of those states trigger division by zero, the real program cannot either,
                though extra invented states may raise false alarms. An <strong>under-approximation</strong>{' '}
                <MathFormula tex="\mathcal{U} \subseteq \mathcal{R}" /> explores only guaranteed-real executions; any
                bug it hits is real, yet staying quiet never rules out bugs lurking past the explored region.
              </p>
              <Callout kind="invariant" title="Soundness vs. Soundiness in Practice">
                A verifier is <strong>sound</strong> when <MathFormula tex="\mathcal{R} \subseteq \gamma(\mathcal{A}^\sharp)" />{' '}
                holds without exceptions. Many developer linters deliberately trade strict soundness for low alert noise
                (known as <em>soundiness</em>, for instance ignoring reflection or inline assembly), whereas kernel
                verifiers like <strong>eBPF</strong> and avionics tools like <strong>Astrée</strong> enforce full
                mathematical soundness so zero unsafe memory accesses slip past.
              </Callout>
            </>
          ),
          terms: ['Soundness (Over-Approximation)', 'Under-Approximation', 'False Positive vs. False Negative'],
          references: [
            {
              label: 'Abstract Interpretation: A Unified Lattice Model for Static Analysis of Programs',
              authors: 'Cousot, P. & Cousot, R.',
              venue: 'ACM SIGACT-SIGPLAN Symposium on Principles of Programming Languages (POPL)',
              year: 1977,
            },
          ],
        },
        {
          id: 'vocabulary-primer-and-tool-map',
          title: 'Vocabulary Primer & Map of the Three Verification Families',
          subtitle:
            'Every core Chapter 4 term defined in plain English alongside how Abstract Interpretation, CEGAR, and BMC fit together',
          tag: 'Basics · Zero-Lookup Primer',
          fragments: 3,
          takeaway:
            'Abstract Interpretation computes sound over-approximations via lattices and widening; BMC (CBMC/Kani) checks exact bit-level paths up to bound k; CEGAR iteratively refines coarse abstractions using SMT feasibility checks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.45rem',
                  fontSize: '0.75rem',
                  lineHeight: 1.38,
                }}
              >
                {[
                  ['Soundness', 'No real bug is missed (safe verdict guarantees safety).'],
                  ['Completeness', 'No false alarms (every warning is a real bug).'],
                  ['Over-Approximation', 'Includes all real states plus possible extra ones (A# ⊇ R).'],
                  ['Under-Approximation', 'Covers a real subset of runs; can miss deep bugs (U ⊆ R).'],
                  ['False Positive (FP)', 'Tool warns about a bug that cannot happen at runtime.'],
                  ['False Negative (FN)', 'Tool reports safe even though a real bug exists.'],
                  ["Rice's Theorem", 'No terminating tool decides non-trivial runtime properties exactly.'],
                  ['Lattice', 'Ordered set where any two items have a unique merge and overlap.'],
                  ['Join (⊔) / Meet (⊓)', 'Join merges possibilities (least upper bound); Meet intersects (greatest lower).'],
                  ['Galois Connection', 'Formal link (α, γ) keeping abstract values aligned with concrete sets.'],
                  ['Widening (∇)', 'Extrapolation operator that forces loop analysis to finish finitely.'],
                  ['CEGAR / SSA / BMC', 'CEGAR refines predicates; SSA assigns each write once; BMC unrolls k steps.'],
                ].map(([term, def]) => (
                  <div
                    key={term}
                    style={{
                      minWidth: 0,
                      padding: '0.42rem 0.55rem',
                      borderRadius: '6px',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '0.1rem' }}>{term}</div>
                    <div style={{ color: 'var(--text-secondary)' }}>{def}</div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.75rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)', marginBottom: '0.3rem' }}>
                      1. Abstract Interpretation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>Always sound over-approximation</strong> for unbounded loops. Uses domains like Signs,
                      Intervals, or Octagons plus widening (<MathFormula tex="\nabla" />) to guarantee termination.
                      Examples: <em>Astrée, Frama-C, Linux eBPF</em>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.75rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)', marginBottom: '0.3rem' }}>
                      2. Bounded Model Checking (BMC)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>Exact bit-precise checking up to bound k.</strong> Unrolls loops into Single Static
                      Assignment (SSA) equations for a SAT/SMT solver. Proves full safety only if unwinding assertions
                      pass. Examples: <em>CBMC, AWS Kani</em>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.75rem', borderColor: 'var(--purple-border, var(--border-strong))' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)', marginBottom: '0.3rem' }}>
                      3. CEGAR Refinement Loop
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>Iterative abstraction refinement.</strong> Starts with coarse Boolean predicates, checks
                      any reported error trace with an SMT solver, and adds new predicates whenever a trace turns out
                      impossible. Examples: <em>SLAM, CPAchecker</em>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Verification literature often blends three distinct techniques together, so it helps to anchor the
                vocabulary before diving into equations. Think of <strong>Join (<MathFormula tex="\sqcup" />)</strong> as
                the safe union when two code branches reconverge, and <strong>Meet (<MathFormula tex="\sqcap" />)</strong>{' '}
                as the intersection when an <code>if</code> guard filters out impossible values. A{' '}
                <strong>Galois connection</strong> simply formalizes how exact sets of integers relate to compact
                summaries like intervals, while <strong>widening (<MathFormula tex="\nabla" />)</strong> prevents a loop
                analysis from counting upward forever.
              </p>
              <p>
                The three panels at the bottom preview the entire chapter. <strong>Abstract Interpretation</strong>{' '}
                trades some precision for speed and guaranteed unbounded soundness, making it ideal inside compilers
                and the Linux kernel. <strong>Bounded Model Checking (CBMC and Kani)</strong> flips the trade-off: it
                models every single bit of machine arithmetic faithfully, but only up to a chosen loop-unrolling depth{' '}
                <MathFormula tex="k" /> unless an unwinding check proves the loop always exits earlier.{' '}
                <strong>CEGAR</strong> sits in between, starting with a cheap coarse model and asking an SMT solver to
                sharpen it on demand whenever a suspicious path appears.
              </p>
            </>
          ),
          terms: [
            'Soundness (Over-Approximation)',
            'Under-Approximation',
            'False Positive vs. False Negative',
            'Join (⊔)',
          ],
        },
        {
          id: 'worked-signs-interval-join-trace',
          title: 'Hand-Trace: Merging Branches with Signs & Intervals (Join ⊔)',
          subtitle:
            'Tracing concrete values vs. Sign ({⊥, −, 0, +, ⊤}) and Interval ([l, u]) abstractions across a branch and loop',
          tag: 'Worked Example · Join Precision Loss',
          fragments: 0,
          takeaway:
            'At every Control-Flow Graph (CFG) merge point, abstract interpretation takes the least upper bound (Join ⊔)—which merges disjoint concrete sets into a single convex box and introduces safe over-approximation.',
          visual: (
            <StateTrace
              title="Branch & Guard Trace: if (c) x = -1; else x = 5; assert(x != 0);"
              columns={['Abstract Domain', 'State / Join Value', 'Diagnostic Meaning']}
              steps={[
                {
                  label: '1. Branch True (x = -1)',
                  status: 'normal',
                  summary: 'Then-branch assigns concrete value x = -1.',
                  state: {
                    'Concrete Set': '{ -1 }  (exact singleton)',
                    'Signs {⊥,-,0,+,⊤}': '−  (strictly negative)',
                    'Intervals [l, u]': '[-1, -1]',
                  },
                },
                {
                  label: '2. Branch False (x = 5)',
                  status: 'normal',
                  summary: 'Else-branch assigns concrete value x = 5.',
                  state: {
                    'Concrete Set': '{ 5 }  (exact singleton)',
                    'Signs {⊥,-,0,+,⊤}': '+  (strictly positive)',
                    'Intervals [l, u]': '[5, 5]',
                  },
                },
                {
                  label: '3. CFG Merge (Join ⊔)',
                  status: 'fault',
                  summary:
                    'At the join after if/else, both Sign (− ⊔ + = ⊤) and Interval ([-1,-1] ⊔ [5,5] = [-1,5]) include 0!',
                  state: {
                    'Concrete Set': '{ -1, 5 }  (never 0!)',
                    'Signs {⊥,-,0,+,⊤}': '⊤  (may be negative, 0, or positive)',
                    'Intervals [l, u]': '[-1, 5]  (0 ∈ [-1, 5] — gap lost!)',
                  },
                },
                {
                  label: '4. Check assert(x != 0)',
                  status: 'ok',
                  summary:
                    'Non-relational domains emit a False Positive on x != 0; only a disjunctive or parity domain (x odd) preserves safety.',
                  state: {
                    'Concrete Set': 'SAFE (neither -1 nor 5 is 0)',
                    'Signs {⊥,-,0,+,⊤}': 'FALSE POSITIVE (⊤ overlaps 0)',
                    'Intervals [l, u]': 'FALSE POSITIVE (0 ∈ [-1, 5])',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through Step 3 closely, because it exposes the core trade-off behind every static analyzer. On the
                true branch, <code>x</code> holds exactly <code>-1</code>; on the false branch, <code>x</code> holds
                exactly <code>5</code>. In real execution, <code>x</code> can only ever be <code>-1</code> or{' '}
                <code>5</code>—never zero. Yet when the two edges of the Control-Flow Graph (CFG) reconverge, the
                analyzer must combine those two abstract facts into a <em>single</em> element of its chosen domain.
              </p>
              <p>
                Neither Signs nor Intervals can express a gap in the middle of the number line. The Sign{' '}
                <strong>Join (<MathFormula tex="\sqcup" />)</strong> merges strictly negative (<MathFormula tex="-" />)
                and strictly positive (<MathFormula tex="+" />) into unknown (<MathFormula tex="\top" />), while the
                Interval Join stretches <MathFormula tex="[-1, -1]" /> and <MathFormula tex="[5, 5]" /> into the
                continuous range <MathFormula tex="[-1, 5]" />. Both summaries are completely sound because they still
                cover <code>-1</code> and <code>5</code>, yet both accidentally swallow <code>0</code>—producing a
                classic <strong>false positive</strong> on <code>assert(x != 0)</code> unless the analyzer adds parity
                tracking (<MathFormula tex="x \equiv 1 \pmod 2" />) or keeps branches separate.
              </p>
            </>
          ),
          terms: ['Abstract Domain', 'Join (⊔)'],
        },
        {
          id: 'check-over-vs-under',
          title: 'Diagnostic Check: Over-Approximation vs. Under-Approximation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'A sound over-approximating verifier guarantees zero false negatives when it returns SAFE, whereas a warning may stem from join/abstraction imprecision.',
          visual: (
            <CheckQuestion
              scenario="A security team evaluates two static analyzers for an in-kernel packet parser. Tool Alpha computes a sound over-approximation of reachable memory offsets; Tool Beta executes bounded symbolic paths up to depth 8."
              prompt="Which conclusion is mathematically justified when each tool finishes without reporting an out-of-bounds read?"
              options={[
                {
                  id: 'a',
                  label: 'Tool Beta proves the parser has zero out-of-bounds reads for all packet sizes',
                  detail: 'Bounded symbolic execution up to depth 8 is an under-approximation; deeper loops remain unchecked.',
                },
                {
                  id: 'b',
                  label: 'Tool Alpha proves no out-of-bounds read exists on any reachable path, whereas Tool Beta only clears paths up to depth 8',
                  detail: 'Sound over-approximation covers all concrete executions (R ⊆ γ(A#)), so zero overlap with bad states proves safety.',
                },
                {
                  id: 'c',
                  label: 'Both tools are incomplete and equally likely to miss a 2-byte overflow on depth 3',
                  detail: 'Sound over-approximation never misses a reachable concrete bug (zero false negatives).',
                },
                {
                  id: 'd',
                  label: 'Tool Alpha can never emit false positives because its warnings are witnessed by concrete paths',
                  detail: 'Over-approximation trades false positives (warnings in A# \\ R) to guarantee zero missed bugs.',
                },
              ]}
              correctId="b"
              explanation="Sound over-approximation guarantees R ⊆ γ(A#). Therefore, if A# has zero intersection with unsafe memory states, R has zero intersection too—proving total absence of the bug class. Under-approximating path/bounded tools (U ⊆ R) find real bugs with zero false alarms, but passing up to depth 8 leaves deeper executions unproven."
            />
          ),
          notes: (
            <>
              <p>
                Whenever you evaluate a verification report in practice, ask one question first: did this tool{' '}
                <strong>over-approximate</strong> or <strong>under-approximate</strong>? A silent run from a sound
                over-approximating verifier like Tool Alpha carries the weight of a mathematical proof because every
                reachable execution was accounted for, even though its warnings require checking for false positives.
                By contrast, Tool Beta&apos;s depth-limited exploration gives high confidence when it flags a real crash
                trace, yet silence beyond depth 8 leaves deeper packet loops unverified.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'galois-connections-fixpoints-widening',
      number: '4.1.2',
      title: 'Galois Connections (α, γ), Knaster–Tarski Fixed Points & Widening (∇)',
      depth: 'mechanism',
      summary:
        'Formalize Cousot & Cousot (1977) complete lattices, Galois connections (α, γ), sound abstract transformers f# ⊒ α ∘ f ∘ γ, Knaster–Tarski least fixed points, and Widening (∇) / Narrowing (Δ) for infinite-height domains.',
      prerequisites: ['Section 4.1.1 (Over-Approximation & Abstract Joins)'],
      terms: [
        'Complete Lattice',
        'Galois Connection (α, γ)',
        'Best Abstract Transformer',
        'Knaster–Tarski Fixed Point',
        'Ascending Chain Condition (ACC)',
        'Widening (∇) & Narrowing (Δ)',
      ],
      slides: [
        {
          id: 'galois-connection-and-soundness',
          title: 'Complete Lattices, Galois Connections (α, γ) & Sound Transformers',
          subtitle:
            'Cousot & Cousot (1977) turned ad-hoc compiler dataflow heuristics into an exact algebraic correspondence between concrete sets and abstract lattices',
          tag: 'Foundations · Formal Theory',
          fragments: 2,
          takeaway:
            'A Galois connection α(C) ⊑ a ⇔ C ⊆ γ(a) anchors every abstract element to concrete states, and an abstract transformer f# is sound iff α ∘ f ∘ γ ⊑ f#.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <GaloisConnectionSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.76rem',
                  lineHeight: 1.42,
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Inline Symbol Key &amp; 3-Element Example:</strong>{' '}
                <MathFormula tex="\Sigma" /> = program states; <MathFormula tex="\mathcal{P}(\Sigma)" /> = all subsets of
                states; <MathFormula tex="C" /> = a concrete set; <MathFormula tex="D^\sharp" /> = abstract domain ordered
                by precision <MathFormula tex="\sqsubseteq" /> (&ldquo;at least as precise as&rdquo;). Example:{' '}
                <MathFormula tex="C = \{-2, 0, 4\} \subseteq \mathbb{Z}" /> abstracts via{' '}
                <MathFormula tex="\alpha(C) = [-2, 4]" /> (Intervals) or <MathFormula tex="\top" /> (Signs), and{' '}
                <MathFormula tex="\gamma([-2, 4]) = \{-2, -1, 0, 1, 2, 3, 4\}" />—clearly{' '}
                <MathFormula tex="C \subseteq \gamma(\alpha(C))" />!
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Galois Connection <MathFormula tex="(\mathcal{P}(\Sigma), \subseteq) \underset{\alpha}{\overset{\gamma}{\leftrightarrows}} (D^\sharp, \sqsubseteq)" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Abstraction <MathFormula tex="\alpha : \mathcal{P}(\Sigma) \to D^\sharp" /> maps concrete state sets to
                      their tightest abstract representation; concretization{' '}
                      <MathFormula tex="\gamma : D^\sharp \to \mathcal{P}(\Sigma)" /> maps back to represented states,
                      satisfying the adjunction{' '}
                      <MathFormula tex="\alpha(C) \sqsubseteq a \iff C \subseteq \gamma(a)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      2. Soundness &amp; Best Transformer <MathFormula tex="f^\sharp_{\text{best}}" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Transformer <MathFormula tex="f^\sharp" /> is <strong>sound</strong> for concrete step{' '}
                      <MathFormula tex="f" /> iff <MathFormula tex="\alpha \circ f \circ \gamma \sqsubseteq f^\sharp" />{' '}
                      (equivalently <MathFormula tex="f(\gamma(a)) \subseteq \gamma(f^\sharp(a))" />). Equality defines the{' '}
                      <em>best abstract transformer</em> <MathFormula tex="f^\sharp_{\text{best}} = \alpha \circ f \circ \gamma" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                No external Discrete Math reference is needed to read these symbols. A <strong>partial order</strong>{' '}
                simply ranks abstract values from more precise to less precise (so{' '}
                <MathFormula tex="[2, 4] \sqsubseteq [0, 10]" /> because the narrower interval makes a stronger claim). A{' '}
                <strong>lattice</strong> adds unique least upper bounds (<strong>Join</strong>{' '}
                <MathFormula tex="\sqcup" />) and greatest lower bounds (<strong>Meet</strong>{' '}
                <MathFormula tex="\sqcap" />) for every pair of values, and a <strong>complete lattice</strong> extends
                those merges to arbitrary—even infinite—subsets, anchoring everything between bottom{' '}
                <MathFormula tex="\bot" /> (unreachable / empty) and top <MathFormula tex="\top" /> (completely unknown).
              </p>
              <p>
                The Galois adjunction <MathFormula tex="\alpha(C) \sqsubseteq a \iff C \subseteq \gamma(a)" /> guarantees
                two everyday sanity laws. First, <em>extensivity</em> (<MathFormula tex="C \subseteq \gamma(\alpha(C))" />)
                says abstracting a concrete set like <MathFormula tex="\{-2, 0, 4\}" /> into{' '}
                <MathFormula tex="[-2, 4]" /> and expanding it back never drops any real number. Second,{' '}
                <em>reductivity</em> (<MathFormula tex="\alpha(\gamma(a)) \sqsubseteq a" />) says re-abstracting a
                concretized summary never loses precision—and for Intervals it is an exact equality (a{' '}
                <em>Galois insertion</em>), meaning no two distinct intervals represent the exact same set of integers.
              </p>
              <Callout kind="research" title="When γ Exists Without α (Polyhedra)">
                Convex Polyhedra do <em>not</em> have a best abstraction <MathFormula tex="\alpha" /> for infinite sets
                like a circle <MathFormula tex="x^2 + y^2 \le 1" /> because no smallest finite-sided polygon encloses a
                smooth disk. Cousot &amp; Cousot (1992) showed that soundness only requires a monotonic{' '}
                <MathFormula tex="\gamma" /> satisfying <MathFormula tex="f(\gamma(a)) \subseteq \gamma(f^\sharp(a))" />.
              </Callout>
            </>
          ),
          terms: ['Complete Lattice', 'Galois Connection (α, γ)', 'Best Abstract Transformer'],
          references: [
            {
              label: 'Systematic Design of Program Analysis Frameworks',
              authors: 'Cousot, P. & Cousot, R.',
              venue: 'ACM POPL',
              year: 1979,
            },
          ],
        },
        {
          id: 'knaster-tarski-widening-narrowing',
          title: 'Knaster–Tarski Fixed Points, Widening (∇) & Narrowing (Δ)',
          subtitle:
            'Why infinite ascending chains stall Kleene iteration—and how Cousot widening forces convergence in finite steps',
          tag: 'Mechanisms · Fixed-Point Acceleration',
          fragments: 0,
          takeaway:
            'Kleene iteration converges finitely only under the Ascending Chain Condition (ACC); infinite-height domains like Intervals rely on Widening (∇) to jump to a sound post-fixpoint and Narrowing (Δ) to trim excess over-approximation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.76rem',
                  lineHeight: 1.4,
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Equation Key:</strong>{' '}
                <MathFormula tex="F" /> = concrete loop-body transformer; <MathFormula tex="F^\sharp" /> = its sound
                abstract version on <MathFormula tex="D^\sharp" />; <MathFormula tex="\text{lfp}(F^\sharp)" /> = smallest
                stable invariant (<MathFormula tex="F^\sharp(x) \sqsubseteq x" />, called a <em>post-fixpoint</em>);{' '}
                <MathFormula tex="\nabla" /> = widening (jumps up to terminate); <MathFormula tex="\Delta" /> = narrowing
                (steps down to recover precision); <strong>ACC</strong> = no infinite strictly rising sequence.
              </div>
              <Derivation
                title="Fixed-Point Soundness & Acceleration on i = 0; while (i < 100) i++;"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Knaster–Tarski Theorem (Least Fixed Point)',
                    tex: '\\text{lfp}(F^\\sharp) = \\bigsqcap \\{ x \\in D^\\sharp \\mid F^\\sharp(x) \\sqsubseteq x \\}, \\quad \\alpha(\\text{lfp}(F)) \\sqsubseteq \\text{lfp}(F^\\sharp)',
                    note: 'Every monotone transformer F# on a complete lattice has a least fixed point, which soundly over-approximates concrete reachable states lfp(F).',
                  },
                  {
                    label: '2. Kleene Iteration Fails ACC on Intervals',
                    tex: 'X_0 = [0, 0], \\; X_1 = [0, 1], \\; X_2 = [0, 2], \\; \\dots \\; (101 \\text{ steps, or } \\infty \\text{ if unbounded!})',
                    note: 'Intervals have infinite ascending chains (violating Ascending Chain Condition): waiting for X_{k+1} == X_k can take millions of steps or never terminate!',
                  },
                  {
                    label: '3. Interval Widening (∇) Operator',
                    tex: '[a, b] \\nabla [c, d] = \\big[(c < a ? -\\infty : a), \\; (d > b ? +\\infty : b)\\big] \\implies [0,0] \\nabla [0,1] = [0, +\\infty)',
                    note: 'Widening satisfies x ⊔ y ⊑ x ∇ y and stabilizes every infinite chain in finite steps—jumping immediately to post-fixpoint X_post = [0, +∞).',
                  },
                  {
                    label: '4. Descending Narrowing (Δ) Recovers Guard Precision',
                    tex: 'Y_0 = [0, +\\infty), \\quad Y_1 = Y_0 \\Delta F^\\sharp(Y_0) = [0, +\\infty) \\Delta ([0, 0] \\sqcup ([0, 99] + 1)) = [0, 100]',
                    note: 'Narrowing satisfies (y ⊑ x) ⇒ y ⊑ (x Δ y) ⊑ x, descending strictly inside sound post-fixpoints to recover i ∈ [0, 100] in one step!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                A loop invariant is mathematically a <em>fixed point</em>: an abstract state that does not grow any
                larger when you run the loop body one more time. By the <strong>Knaster–Tarski Theorem</strong>, every
                monotone function <MathFormula tex="F^\sharp" /> on a complete lattice has a smallest such invariant,
                computed conceptually by intersecting all states that already satisfy{' '}
                <MathFormula tex="F^\sharp(x) \sqsubseteq x" />. On a tiny lattice like Signs, you simply iterate until
                two steps match. On Intervals, however, climbing <MathFormula tex="[0, 0], [0, 1], [0, 2], \dots" />{' '}
                never stops unless we intervene.
              </p>
              <p>
                That intervention is <strong>widening (<MathFormula tex="\nabla" />)</strong>, which detects any bound
                that keeps growing and extrapolates it straight to infinity. Interestingly, widening is neither
                commutative, associative, nor even monotone in its standard interval formula—yet it remains 100% sound
                because every step still satisfies <MathFormula tex="x \sqcup y \sqsubseteq x \nabla y" />. Once
                widening halts at a safe over-approximation like <MathFormula tex="[0, +\infty)" />, a descending pass
                with <strong>narrowing (<MathFormula tex="\Delta" />)</strong> feeds that state back through the loop
                guard <code>i &lt; 100</code> to recover the crisp invariant <MathFormula tex="[0, 100]" />.
              </p>
              <Callout kind="production" title="Delayed Widening & Thresholds in Astrée">
                Jumping to <MathFormula tex="+\infty" /> on iteration 1 can destroy precision for short bounded loops.
                Production analyzers apply <em>widening with thresholds</em> (stepping through constants harvested from
                loop guards, such as <MathFormula tex="\{0, 8, 64, 100, +\infty\}" />) or <em>delayed widening</em> (running
                2–3 exact joins before enabling <MathFormula tex="\nabla" />).
              </Callout>
            </>
          ),
          terms: ['Knaster–Tarski Fixed Point', 'Ascending Chain Condition (ACC)', 'Widening (∇) & Narrowing (Δ)'],
        },
        {
          id: 'check-galois-and-widening',
          title: 'Diagnostic Check: Galois Soundness & Widening/Narrowing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Soundness demands f(γ(a)) ⊆ γ(f#(a)), and Widening (∇) forces loop convergence on infinite-height domains before Narrowing (Δ) tightens guard bounds.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements an Interval analyzer for for (int i = 0; i < 64; i++) { ... }. On iteration 1, i grows from [0, 0] to [0, 1], so widening ∇ jumps to [0, +∞)."
              prompt="Which algebraic condition proves an abstract transformer f# is sound, and how does the analyzer tighten [0, +∞) back to [0, 64]?"
              options={[
                {
                  id: 'a',
                  label: 'Soundness requires α(f(γ(a))) ⊑ f#(a); applying Narrowing (Δ) with the loop guard i < 64 recovers [0, 64]',
                  detail: 'Post-fixpoint [0, +∞) filtered by i < 64 yields ([0, 63] + 1) ⊔ [0, 0] = [0, 64], which Narrowing retains safely.',
                },
                {
                  id: 'b',
                  label: 'Soundness requires f#(α(C)) ⊑ α(f(C)); re-running Join (⊔) from [0, +∞) shrinks +∞ to 64',
                  detail: 'Reversing ⊑ breaks soundness, and Join with +∞ stays +∞ ([0,+∞) ⊔ [0,64] = [0,+∞)).',
                },
                {
                  id: 'c',
                  label: 'Intervals satisfy the Ascending Chain Condition, so widening is never needed when i < 64',
                  detail: 'The Interval lattice over Z has infinite ascending chains; static analyzers do not wait for arbitrary N.',
                },
                {
                  id: 'd',
                  label: 'Narrowing (Δ) may drop below the least fixed point and become unsound if applied more than once',
                  detail: 'Every Narrowing iterate from a post-fixpoint remains a sound post-fixpoint containing all reachable states.',
                },
              ]}
              correctId="a"
              explanation="Soundness means the abstract step covers every concrete image: f(γ(a)) ⊆ γ(f#(a)), equivalently α ∘ f ∘ γ ⊑ f#. Widening jumps to post-fixpoint [0, +∞) to guarantee termination; then Narrowing (Δ) takes descending steps F#(Y) inside that post-fixpoint—using the guard i < 64 to recover [0, 64]."
            />
          ),
          notes: (
            <>
              <p>
                Separating <strong>termination</strong> from <strong>precision</strong> is one of Cousot &amp;
                Cousot&apos;s cleanest design ideas. During the ascending phase, widening (<MathFormula tex="\nabla" />)
                makes no attempt to guess the exact loop trip count—its sole job is reaching a sound post-fixpoint in
                finite steps. Then the descending phase with narrowing (<MathFormula tex="\Delta" />) safely trims away
                impossible values using the program&apos;s own branch guards, never dropping below the true reachable
                states. Because Join (<MathFormula tex="\sqcup" />) always expands toward the larger bound, it can never
                shrink <MathFormula tex="+\infty" /> back down on its own.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'abstract-domains-relational-vs-nonrelational',
      number: '4.1.3',
      title: 'Non-Relational vs. Relational Abstract Domains (Intervals, Congruences, Octagons, Polyhedra)',
      depth: 'internals',
      summary:
        'Compare non-relational domains (Signs, Intervals, Congruences) against relational domains (Difference-Bound Matrices, Octagons, Convex Polyhedra) and Reduced Products—linking geometric precision to O(n) vs. O(n³) vs. exponential cost cliffs.',
      prerequisites: ['Section 4.1.2 (Lattices, Galois Connections & Widening)'],
      terms: [
        'Non-Relational Domain',
        'Congruence Domain',
        'Difference-Bound Matrix (DBM)',
        'Octagon Abstract Domain',
        'Convex Polyhedra Domain',
        'Reduced Product',
      ],
      slides: [
        {
          id: 'domain-spectrum-geometry-complexity',
          title: 'Abstract Domain Spectrum: Precision Geometry vs. Scaling Complexity',
          subtitle:
            'Moving from O(n) Cartesian boxes to O(n³) Octagons and exponential Convex Polyhedra',
          tag: 'Internals · Domain Trade-Offs',
          fragments: 0,
          takeaway:
            'Non-relational domains cost O(n) per join but lose variable correlations; Octagons (±x ± y ≤ c) capture pointer-offset invariants in O(n³) via Floyd–Warshall closure, while full Polyhedra risk exponential Chernikova blowup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AbstractDomainsGeometrySvg />
              <MetricChart
                title="Typical Per-Program-Point Cost (n = 64 active variables, relative ops)"
                defaultScale="log"
                items={[
                  {
                    label: 'Signs & Intervals (Non-Relational)',
                    sublabel: 'O(n) space & join · tracks lᵢ ≤ xᵢ ≤ uᵢ independently',
                    value: 64,
                    displayValue: 'O(n) ≈ 64 ops',
                    tone: 'ok',
                  },
                  {
                    label: 'Congruences (x ≡ c mod m)',
                    sublabel: 'O(n) space · alignment & stride invariants (pointer mod 8)',
                    value: 128,
                    displayValue: 'O(n) ≈ 128 ops (gcd)',
                    tone: 'teal',
                  },
                  {
                    label: 'Difference-Bound (x − y ≤ c)',
                    sublabel: 'O(n²) DBM · O(n³) Floyd–Warshall transitive closure',
                    value: 262144,
                    displayValue: 'O(n³) ≈ 2.6 × 10⁵',
                    tone: 'accent',
                  },
                  {
                    label: 'Octagons (±x ± y ≤ c)',
                    sublabel: '2n × 2n DBM (Miné 2006) · O(n³) strong closure',
                    value: 2097152,
                    displayValue: 'O((2n)³) ≈ 2.1 × 10⁶',
                    tone: 'warn',
                  },
                  {
                    label: 'Convex Polyhedra (Σ aᵢxᵢ ≤ c)',
                    sublabel: 'Cousot–Halbwachs (1978) · Chernikova dualization worst-case O(2ⁿ)',
                    value: 1000000000,
                    displayValue: 'Worst-case exp. (2ⁿ)',
                    tone: 'danger',
                  },
                ]}
                footnote="Because O(n³) explodes above ~50–100 variables, Astrée partitions program variables into small Octagon packs of 2–8 coupled variables!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Choosing an abstract domain is always a tug-of-war between <strong>shape expressiveness</strong> and{' '}
                <strong>runtime cost</strong>. Non-relational domains—Signs, Intervals, and Congruences (
                <MathFormula tex="x \equiv r \pmod m" />, meaning <MathFormula tex="x" /> leaves remainder{' '}
                <MathFormula tex="r" /> when divided by <MathFormula tex="m" />, merged via the greatest common divisor{' '}
                <MathFormula tex="\gcd" />)—keep one independent summary per variable, so memory and joins grow linearly
                in <MathFormula tex="O(n)" />. They excel at single-variable bounds and pointer alignment, yet they
                cannot link two variables together.
              </p>
              <p>
                Relational domains pay higher polynomial or exponential cost to preserve links across variables.
                Difference-Bound Matrices (DBMs) and <strong>Octagons</strong> (Miné 2006) encode constraints of the
                form <MathFormula tex="\pm x \pm y \le c" /> using <MathFormula tex="2n" /> signed entries (one for{' '}
                <MathFormula tex="+x" /> and one for <MathFormula tex="-x" />). Keeping those bounds transitive—so{' '}
                <MathFormula tex="x - y \le c_1" /> and <MathFormula tex="y - z \le c_2" /> imply{' '}
                <MathFormula tex="x - z \le c_1 + c_2" />—runs the classic Floyd–Warshall all-pairs shortest-path loop in{' '}
                <MathFormula tex="O(n^3)" /> time. Full <strong>Convex Polyhedra</strong> (Cousot &amp; Halbwachs 1978)
                capture arbitrary sloped inequalities <MathFormula tex="\sum a_i x_i \le c" />, yet switching between
                linear inequalities and geometric corner vertices (Chernikova&apos;s algorithm) can explode exponentially
                as variable counts grow.
              </p>
            </>
          ),
          terms: [
            'Non-Relational Domain',
            'Congruence Domain',
            'Difference-Bound Matrix (DBM)',
            'Octagon Abstract Domain',
            'Convex Polyhedra Domain',
          ],
          references: [
            {
              label: 'The Octagon Abstract Domain',
              authors: 'Miné, A.',
              venue: 'Higher-Order and Symbolic Computation, 19(1), pp. 31–100',
              year: 2006,
            },
            {
              label: 'Automatic Discovery of Linear Restraints Among Variables of a Program',
              authors: 'Cousot, P. & Halbwachs, N.',
              venue: 'ACM POPL',
              year: 1978,
            },
          ],
        },
        {
          id: 'coupled-loop-intervals-vs-octagons',
          title: 'Worked Collapse: Why Intervals Miss i == j & Reduced Products',
          subtitle:
            'Tracing a real buffer-zeroing loop where non-relational Intervals emit a false positive that Octagons eliminate',
          tag: 'Internals · Precision & Reduced Products',
          fragments: 2,
          takeaway:
            'Intervals forget diagonal relations like i == j; Octagons preserve j − i ≤ 0 in O(n³), and Reduced Products cross-tighten Interval × Congruence × Bitwise domains.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <CodeWalkthrough
                title="Coupled Loop Counters: Interval False Alarm vs. Octagon Proof"
                filename="coupled_loop.c"
                language="c"
                code={COUPLED_BUFFER_C}
                steps={[
                  {
                    title: '1. Relational Initialization',
                    lines: [3, 4],
                    explanation:
                      'Intervals record i ∈ [0, 0] and j ∈ [0, 0]. Octagon additionally records j − i ≤ 0 and i − j ≤ 0 (hence j == i).',
                  },
                  {
                    title: '2. Loop Guard Filters Only i',
                    lines: [5, 6, 7],
                    explanation:
                      'Condition i < n refines i ∈ [0, n-1] in Intervals, but leaves j ∈ [0, n] untouched because Cartesian boxes cannot propagate bounds across variables!',
                  },
                  {
                    title: '3. Octagon Closure Proves buf[j] Safe',
                    lines: [8, 9, 10],
                    explanation:
                      'Octagon combines (i ≤ n − 1) with (j − i ≤ 0) via Floyd–Warshall closure to deduce j ≤ n − 1, proving buf[j] is strictly in-bounds—and i++; j++; preserves j − i == 0!',
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.7rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  lineHeight: 1.45,
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ fontFamily: 'var(--font-sans)', color: 'var(--text)' }}>Iteration Trace:</strong>{' '}
                (i=0, j=0) → (i=1, j=1) → … → (i=k, j=k) &nbsp;|&nbsp;{' '}
                <span style={{ color: 'var(--warn)' }}>Intervals:</span> i∈[0, n−1], j∈[0, n] (misses j=i!) &nbsp;|&nbsp;{' '}
                <span style={{ color: 'var(--ok)' }}>Octagon:</span> j−i≤0 ∧ i≤n−1 ⇒ j≤n−1 (SAFE)
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Variable Packing for Scalability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Running one giant Octagon over 10,000 program variables would cost{' '}
                      <MathFormula tex="10^{12}" /> ops! Instead, production analyzers group variables syntactically
                      into small packs (e.g., <code>(i, j, n)</code> per loop), keeping cost near-linear.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      2. Reduced Product (<MathFormula tex="D_1 \times D_2" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Combining <strong>Intervals</strong> (<MathFormula tex="x \in [1, 7]" />) with{' '}
                      <strong>Congruences</strong> (<MathFormula tex="x \equiv 0 \pmod 4" />) via a reduction operator{' '}
                      <MathFormula tex="\rho" /> tightens <MathFormula tex="[1, 7]" /> down to{' '}
                      <MathFormula tex="[4, 4]" />—the exact same principle behind Linux eBPF&apos;s{' '}
                      <code>tnum × interval</code> sync!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the concrete counter sequence <code>i = 0, j = 0</code> → <code>i = 1, j = 1</code> → … →{' '}
                <code>i = k, j = k</code>. Every real iteration increments both variables in lockstep, so{' '}
                <code>j</code> is always strictly equal to <code>i</code>. Yet once widening and narrowing finish for
                an Interval analyzer, the box only remembers <MathFormula tex="i \in [0, n]" /> and{' '}
                <MathFormula tex="j \in [0, n]" /> separately. When execution enters the loop body, the guard{' '}
                <code>i &lt; n</code> trims <code>i</code> down to <MathFormula tex="[0, n - 1]" />, while{' '}
                <code>j</code> remains stuck at <MathFormula tex="[0, n]" />—allowing the impossible corner{' '}
                <code>(i = 0, j = n)</code> and triggering a false out-of-bounds warning on <code>buf[j]</code>.
              </p>
              <p>
                An Octagon solves this cleanly because it tracks <em>differences</em>: entering the loop preserves both{' '}
                <MathFormula tex="j - i \le 0" /> and <MathFormula tex="i - j \le 0" />, and applying{' '}
                <code>i &lt; n</code> lets Floyd–Warshall closure deduce <MathFormula tex="j \le n - 1" /> immediately.
                To keep that cubic cost practical on real programs, analyzers pack only coupled loop variables together
                rather than building one giant matrix. Even better, a <strong>Reduced Product</strong>{' '}
                <MathFormula tex="D_1 \sqcap_{\rho} D_2" /> lets two domains share discoveries mid-analysis rather than
                merely intersecting final reports: knowing both <MathFormula tex="x \in [1, 7]" /> and{' '}
                <MathFormula tex="x \equiv 0 \pmod 4" /> immediately shrinks <MathFormula tex="x" /> to{' '}
                <MathFormula tex="[4, 4]" />.
              </p>
            </>
          ),
          terms: ['Reduced Product', 'Octagon Abstract Domain'],
        },
        {
          id: 'check-abstract-domains',
          title: 'Diagnostic Check: Choosing the Right Abstract Domain',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.3',
          fragments: 0,
          takeaway:
            'Difference-Bound / Octagon domains capture linear pairs (±x ± y ≤ c) like len <= cap in O(n³) without the exponential dualization blowup of full Convex Polyhedra.',
          visual: (
            <CheckQuestion
              scenario="A static verifier for a ring-buffer library needs to prove read_pos <= write_pos and write_pos - read_pos <= capacity across 40 local variables per function, without exponential worst-case solver blowup."
              prompt="Which abstract domain is the sweet spot for these invariants, and what is its per-pack closure complexity?"
              options={[
                {
                  id: 'a',
                  label: 'Signs domain ({⊥, −, 0, +, ⊤}); O(n) closure proves write_pos − read_pos ≤ capacity',
                  detail: 'Signs cannot represent variable differences or numeric upper bounds like capacity.',
                },
                {
                  id: 'b',
                  label: 'Cartesian Intervals ([l, u]); O(n) join preserves write_pos − read_pos ≤ capacity',
                  detail: 'Intervals track each variable independently and lose difference bounds at joins.',
                },
                {
                  id: 'c',
                  label: 'Full Convex Polyhedra; guaranteed O(n²) worst-case time via Chernikova double-description',
                  detail: 'Polyhedra handle arbitrary coefficients, but Chernikova has exponential worst-case blowup in n.',
                },
                {
                  id: 'd',
                  label: 'Difference-Bound / Octagon domain (±x ± y ≤ c); O(n³) Floyd–Warshall closure over n variables',
                  detail: 'Difference constraints capture x − y ≤ c directly in polynomial O(n³) time (and faster with small packs).',
                },
              ]}
              correctId="d"
              explanation="Both read_pos <= write_pos (read_pos - write_pos <= 0) and write_pos - read_pos <= capacity (when capacity is constant or partitioned) are difference-bound / octagonal constraints of the form ±x ± y ≤ c. Octagons maintain them exactly with O(n²) storage and O(n³) Floyd–Warshall closure, avoiding Convex Polyhedra's exponential worst case."
            />
          ),
          notes: (
            <>
              <p>
                Match each invariant shape to the cheapest domain that can actually hold it. Single-variable ranges
                belong in <strong>Signs</strong> or <strong>Intervals</strong>; pointer alignment, strides, and bitmasks
                belong in <strong>Congruences</strong> or tristate numbers; and coupled buffer indices like{' '}
                <code>read_pos</code> and <code>write_pos</code> belong in <strong>Difference-Bound Matrices</strong> or{' '}
                <strong>Octagons</strong>. Reserve full <strong>Convex Polyhedra</strong> for tiny hot kernels with
                only a handful of variables where arbitrary sloped coefficients truly justify the exponential worst-case
                risk.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
