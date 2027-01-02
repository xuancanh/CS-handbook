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
import { SystemFExistentialRefinementLab } from './labs/SystemFExistentialRefinementLab';

function DependentVsRefinementSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Full Dependent Types Pi and Sigma with proof terms versus SMT-backed Refinement Types with decidable QF_LIA Verification Conditions"
    >
      {/* Left: Dependent Types */}
      <rect x="12" y="10" width="388" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Full Dependent Types (Π / Σ — Lean 4, Coq, Idris)
      </text>
      <text x="26" y="48" fontSize="9.1" fill="var(--text-muted)">
        Types are first-class expressions evaluated during type checking
      </text>

      <rect x="24" y="60" width="364" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="36" y="79" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Π(x : A). B(x)   — return type B depends on VALUE x
      </text>
      <text x="36" y="96" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Σ(x : A). B(x)   — pair whose 2nd field type depends on 1st
      </text>
      <text x="36" y="113" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        append : Vec A n → Vec A m → Vec A (n + m)
      </text>

      <rect x="24" y="132" width="364" height="74" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="36" y="151" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Power &amp; Tradeoff:
      </text>
      <text x="36" y="169" fontSize="8.2" fill="var(--text-secondary)">
        • Arbitrary theorems expressible via Curry–Howard proof terms
      </text>
      <text x="36" y="187" fontSize="8.2" fill="var(--text-secondary)">
        • Requires explicit proofs (e.g., `n + m = m + n` commutativity!)
      </text>

      {/* Right: Refinement Types */}
      <rect x="420" y="10" width="388" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. SMT Refinement Types (Liquid Haskell, F*, Verus)
      </text>
      <text x="434" y="48" fontSize="9.1" fill="var(--text-muted)">
        Base type + logical predicate checked automatically by Z3/CVC5
      </text>

      <rect x="432" y="60" width="364" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="444" y="79" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123; v : Int | 0 ≤ v ∧ v &lt; len(arr) &#125;
      </text>
      <text x="444" y="96" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Subtyping: &#123;v | P₁&#125; &lt;: &#123;v | P₂&#125;  ⇔  Γ ∧ P₁ ⇒ P₂
      </text>
      <text x="444" y="113" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Decidable if P ∈ QF_LIA (linear arithmetic + arrays/EUF)
      </text>

      <rect x="432" y="132" width="364" height="74" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="444" y="151" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Why Industry Adopts Refinements:
      </text>
      <text x="444" y="169" fontSize="8.2" fill="var(--text-secondary)">
        • Zero manual proof terms for routine arithmetic (`i + 1 &lt; n`)
      </text>
      <text x="444" y="187" fontSize="8.2" fill="var(--text-secondary)">
        • Predicates erase completely: 0 bytes &amp; 0 cycles at runtime!
      </text>
    </svg>
  );
}

export const dependentRefinementTypesAndSotaTopic: Topic = {
  id: 'dependent-refinement-types-and-sota',
  number: '5.2',
  title: 'Undecidability, Dependent (Π/Σ) & Refinement Types, and 2024–2026 Verifiers',
  summary:
    'Understand Wells (1999) System F undecidability and how RankNTypes & GADTs stay practical, compare Dependent (Π/Σ) vs. SMT-decidable Refinement Types, survey 2024–2026 SOTA (Liquid Haskell, F*, Verus, Lean 4, Rust RPITIT), and apply them to zero-cost opaque APIs, typestates, and bounds-check elimination.',
  status: 'ready',
  sections: [
    {
      id: 'wells-undecidability-gadts-dependent-refinements',
      number: '5.2.1',
      title: 'Wells (1999) Undecidability, RankNTypes, GADTs & Π/Σ vs. Refinements',
      depth: 'internals',
      summary:
        'Why unannotated System F type reconstruction is undecidable, how bidirectional RankNTypes and GADTs type-equality witnesses keep inference tractable, and how decidable refinement subtyping fragments work.',
      prerequisites: ['Section 5.1.1 (Explicit System F)', 'Section 5.1.2 (Existentials & Recursive Types)'],
      terms: [
        'System F Undecidability (Wells 1999)',
        'Bidirectional Type Checking (RankNTypes)',
        'GADT (Generalized Algebraic Data Type)',
        'Dependent Types (Π / Σ)',
        'Refinement Type',
      ],
      slides: [
        {
          id: 'wells-1999-rankn-and-gadts',
          title: 'Wells (1999) Undecidability, RankNTypes & GADT Type-Equality Witnesses',
          subtitle: 'Where full inference ends—and how bidirectional checking and local equalities keep compilers practical',
          tag: 'Internals · Inference Boundaries',
          fragments: 2,
          takeaway:
            'Reconstructing omitted System F types is undecidable (Wells 1999); GHC RankNTypes recovers decidability via bidirectional annotation propagation, while GADTs pack local type-equality witnesses (a ~ Int) refined inside pattern matches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="From Wells (1999) Undecidability to Bidirectional RankNTypes & GADT Witnesses"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Wells (1999) Undecidability Theorem',
                    tex: '\\text{Given unannotated } e,\\; \\exists \\Delta, \\Gamma, \\tau.\\; \\mathrm{erase}(e\') = e \\wedge \\Delta; \\Gamma \\vdash e\' : \\tau \\quad\\text{is UNDECIDABLE!}',
                    note: 'Joe Wells (Annals of Pure and Applied Logic, 1999) reduced the undecidable Semi-Unification Problem directly to Curry-style System F typability AND type checking.',
                  },
                  {
                    label: '2. Bidirectional Checking for RankNTypes (Peyton Jones et al. 2007)',
                    tex: '\\Gamma \\vdash e \\Rightarrow \\tau \\;(\\text{infer}) \\qquad\\text{vs.}\\qquad \\Gamma \\vdash e \\Leftarrow \\tau \\;(\\text{check against known } \\forall\\alpha.\\,\\sigma)',
                    note: 'If a Rank-2/Rank-N parameter has an explicit signature annotation, checking mode pushes ∀α downward into the lambda body—requiring annotations ONLY on higher-rank arguments!',
                  },
                  {
                    label: '3. GADT Type-Equality Witnesses (System FC)',
                    tex: '\\texttt{LitInt} : \\text{Int} \\to \\text{Expr}\\,\\text{Int} \\quad\\equiv\\quad \\forall a.\\; (a \\sim \\text{Int}) \\Rightarrow \\text{Int} \\to \\text{Expr}\\,a',
                    note: 'Matching LitInt(n) on e : Expr a brings an existential coercion witness (a ~ Int) into scope for THAT match branch only—leaving outer branches untouched!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why GADT Pattern Matching Needs Annotations</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because branch 1 knows <MathFormula tex="a \sim \text{Int}" /> and branch 2 knows{' '}
                      <MathFormula tex="a \sim \text{Bool}" />, there is no unique principal Hindley–Milner type
                      without a user signature! GHC’s <strong>OutsideIn(X)</strong> algorithm solves local equality
                      constraints inside each branch without leaking them outside.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Zero-Overhead Tagged AST Interpreters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Without GADTs, writing an evaluator <code>eval(Expr) → Value</code> requires wrapping every
                      return in a tagged <code>enum Value &#123; VInt(i64), VBool(bool) &#125;</code> and matching tags
                      at every addition. With GADTs, <code>eval :: Expr a → a</code> returns unboxed raw types directly!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the inference ladder lines up across Chapters 4 and 5:
              </p>
              <ul>
                <li><strong>Rank-1 (Hindley–Milner, Ch 4):</strong> 100% decidable with zero annotations (Algorithm W).</li>
                <li><strong>Rank-2:</strong> Kfoury &amp; Tiuryn proved Rank-2 inference is still decidable, though brittle.</li>
                <li><strong>Arbitrary Rank / Full System F:</strong> Undecidable without hints (Wells 1999), so GHC/OCaml/Rust use <em>bidirectional</em> checking guided by explicit signatures on higher-rank parameters and GADTs.</li>
              </ul>
            </>
          ),
          terms: [
            'System F Undecidability (Wells 1999)',
            'Bidirectional Type Checking (RankNTypes)',
            'GADT (Generalized Algebraic Data Type)',
          ],
          references: [
            {
              label: 'Typability and Type Checking in System F Are Equivalent and Undecidable',
              authors: 'Wells, J. B.',
              venue: 'Annals of Pure and Applied Logic, 98(1–3), pp. 111–156',
              year: 1999,
            },
            {
              label: 'Practical Type Inference for Arbitrary-Rank Types',
              authors: 'Peyton Jones, S., Vytiniotis, D., Weirich, S., & Shields, M.',
              venue: 'Journal of Functional Programming, 17(1), pp. 1–82',
              year: 2007,
            },
          ],
        },
        {
          id: 'dependent-pi-sigma-vs-refinement-types',
          title: 'Dependent Types (Π / Σ) vs. Decidable Refinement Subtyping',
          subtitle: 'Crossing the Curry–Howard threshold from "values separate from types" to value-indexed invariants',
          tag: 'Internals · Dependent & Refinement Types',
          fragments: 2,
          takeaway:
            'Full Dependent Types (Π/Σ) let arbitrary terminating expressions appear inside types (requiring explicit proofs for equality), whereas Refinement Types restrict predicates to SMT-decidable logics like QF_LIA for automated subtyping.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DependentVsRefinementSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Dependent Π &amp; Σ Elimination</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\Pi(x : A).\, B(x)" />, applying <code>f</code> to argument <code>a</code>{' '}
                      substitutes the <em>value</em> <code>a</code> into the type: <code>f(a) : B[a/x]</code>! And a
                      dependent pair <MathFormula tex="\Sigma(n : \mathbb{N}).\, \text{Vec}\,A\,n" /> packages a
                      runtime length <code>n</code> together with a vector statically guaranteed to have length{' '}
                      <code>n</code>—precisely modeling variable-length network packets safely.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Keeping Refinement Subtyping Decidable
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Why is general refinement subtyping <MathFormula tex="\{v \mid P_1\} <: \{v \mid P_2\}" />{' '}
                      undecidable if <MathFormula tex="P" /> allows arbitrary recursive code? By Rice’s Theorem!
                      Liquid Types (Rondon–Kawaguci–Jhala, PLDI 2008) restrict <MathFormula tex="P" /> to{' '}
                      <strong>Quantifier-Free Linear Integer Arithmetic + Uninterpreted Functions (QF_LIA + EUF)</strong>{' '}
                      so SMT solvers decide every Verification Condition (VC) automatically!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a famous ergonomic pain point in full dependent type theory called <strong>definitional vs.
                propositional equality</strong>: in Lean 4 or Coq, <code>0 + n</code> reduces definitionally to{' '}
                <code>n</code>, so <code>Vec A (0 + n)</code> equals <code>Vec A n</code> automatically. However,{' '}
                <code>n + 0</code> does <em>not</em> reduce definitionally when addition recurses on the left argument!
                So returning a <code>Vec A (n + 0)</code> where <code>Vec A n</code> is expected requires writing an
                explicit inductive proof rewrite!
              </p>
              <p>
                By contrast, an SMT-backed refinement checker treats <code>+</code> as commutative arithmetic in Z3,
                proving <code>n + 0 = n</code> silently in microseconds—at the cost of restricting what can appear in
                refinement predicates!
              </p>
            </>
          ),
          terms: ['Dependent Types (Π / Σ)', 'Refinement Type'],
          references: [
            {
              label: 'Liquid Types',
              authors: 'Rondon, P. M., Kawaguchi, M., & Jhala, R.',
              venue: 'PLDI 2008, pp. 159–169',
              year: 2008,
            },
          ],
        },
        {
          id: 'check-wells-dependent-refinement',
          title: 'Diagnostic Check: Wells Undecidability, GADTs & Refinements',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          takeaway:
            'Bidirectional annotations handle RankNTypes despite Wells (1999), GADTs supply local type-equality witnesses, and QF_LIA keeps refinement subtyping decidable via SMT.',
          visual: (
            <CheckQuestion
              scenario="Your team wants compile-time array bounds elimination (`i < arr.len()`) across a large systems codebase without forcing engineers to manually prove integer commutativity (`a + b == b + a`) via inductive lemmas."
              prompt="Which type-theoretic mechanism fits this requirement best, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Unannotated Curry-style System F, because Wells (1999) proved its inference is linear-time',
                  detail: 'System F reconstructs arithmetic bounds automatically.',
                },
                {
                  id: 'b',
                  label: 'Equi-recursive types (μα. τ), because μ encodes arbitrary integer inequalities',
                  detail: 'Amadio–Cardelli coinduction checks array indices.',
                },
                {
                  id: 'c',
                  label: 'SMT-backed Refinement Types restricted to decidable QF_LIA predicates (e.g., Verus / Liquid Haskell), emitting VCs to Z3 automatically',
                  detail: 'Z3 decides linear integer arithmetic and path conditions automatically without manual inductive proof terms.',
                },
                {
                  id: 'd',
                  label: 'Pure Hindley–Milner Algorithm W, using the occurs check to validate i < len',
                  detail: 'HM unification handles integer inequalities directly.',
                },
              ]}
              correctId="c"
              explanation="While full dependent types (Π/Σ in Coq/Lean) can express arbitrary theorems, checking `a + b == b + a` requires manual propositional equality proofs. Refinement types restricted to decidable SMT fragments (QF_LIA + EUF, used by Liquid Haskell, F*, and Verus) automatically discharge linear arithmetic Verification Conditions via Z3!"
            />
          ),
          notes: (
            <>
              <p>
                Notice also how <code>const generics</code> in Rust (<code>[T; N]</code>) sit halfway: they allow
                compile-time constant integer parameters without full arbitrary-expression <MathFormula tex="\Pi" />
                -types or full SMT refinement arithmetic yet.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-verifiers-and-production-apis',
      number: '5.2.2',
      title: '2024–2026 SOTA (Liquid Haskell, F*, Verus, Lean 4, Rust RPITIT) & Production Patterns',
      depth: 'sota',
      summary:
        'Survey 2024–2026 refinement/dependent verifiers (Liquid Haskell, F*, Verus, Lean 4) and Rust’s `impl Trait` / RPITIT opaque existentials, then apply them to zero-cost opaque APIs, typestate state machines, and static bounds elimination.',
      prerequisites: ['Section 5.2.1 (GADTs, Dependent & Refinement Types)'],
      terms: [
        'Verus (SMT-Verified Rust)',
        'Liquid Haskell / F*',
        'Lean 4',
        'Opaque Existential (impl Trait / RPITIT)',
        'Typestate Pattern',
      ],
      slides: [
        {
          id: 'sota-2024-2026-verifiers-and-rpitit',
          title: '2024–2026 SOTA: Verus, F*, Liquid Haskell, Lean 4 & Rust RPITIT',
          subtitle: 'How modern production verifiers and compilers turn System F existentials and SMT refinements into real binaries',
          tag: 'SOTA · 2024–2026 Ecosystem',
          fragments: 2,
          takeaway:
            '2024–2026 production verification pairs affine ownership with SMT refinements (Verus on Rust, F* for HACL* crypto, Liquid Haskell), Lean 4 dependent proofs, and zero-allocation opaque existentials (Rust impl Trait / RPITIT).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="2024–2026 Advanced Type & Verification Systems by Proof Automation vs. Expressiveness"
                items={[
                  {
                    label: 'Verus (Rust + Z3 SMT)',
                    value: 94,
                    displayValue: 'SOSP 2024 · Systems / OS Kernels',
                    tone: 'ok',
                    sublabel: 'Exploits Rust ownership/linearity so Z3 avoids heavy separation-logic framing (Atmosphere microkernel, IronKV).',
                  },
                  {
                    label: 'F* + KaRaMeL (C Extraction)',
                    value: 90,
                    displayValue: 'HACL* / SymCrypt / Firefox NSS',
                    tone: 'accent',
                    sublabel: 'Dijkstra monads + Z3 verifying constant-time TLS 1.3 & post-quantum ML-KEM cryptography compiled to C.',
                  },
                  {
                    label: 'Lean 4 (Dependent Π/Σ)',
                    value: 92,
                    displayValue: 'Mathlib4 + AWS Cedar Specs',
                    tone: 'accent',
                    sublabel: 'Fast reference-counted functional compiler + full dependent type theory used for math & policy verification.',
                  },
                  {
                    label: 'Rust impl Trait / RPITIT (1.75+)',
                    value: 88,
                    displayValue: 'Zero-Cost Opaque Existentials',
                    tone: 'ok',
                    sublabel: 'Return-Position impl Trait in Traits compiles as static existential ∃T: Trait. T without Box<dyn Trait>.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Verus (OOPSLA 2023 / SOSP 2024) &amp; F* / Liquid Haskell</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Verus</strong> (Lattuada et al., OOPSLA 2023; SOSP 2024) embeds SMT-checked{' '}
                      <code>requires</code>/<code>ensures</code> refinement contracts directly into Rust: because Rust’s
                      borrow checker already guarantees aliasing exclusivity (Chapter 7), Z3 verifies concurrent lock-free
                      page tables and storage engines at ~10× higher automation than manual separation logic! Meanwhile{' '}
                      <strong>F*</strong> powers production crypto in Windows/Firefox/Linux, and{' '}
                      <strong>Liquid Haskell</strong> verifies GHC Core via Z3/CVC5.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Rust <code>impl Trait</code> &amp; RPITIT = Opaque Existentials!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When a Rust trait method returns <code>fn iter(&amp;self) -&gt; impl Iterator&lt;Item = u32&gt;</code>{' '}
                      (<strong>RPITIT</strong>, stabilized in Rust 1.75), it is <em>not</em> a boxed heap{' '}
                      <code>dyn Trait</code>! Semantically it is a <strong>statically resolved existential type</strong>{' '}
                      <MathFormula tex="\exists T : \text{Iterator}.\; T" />: callers cannot name or inspect the
                      concrete iterator struct (preserving API abstraction), yet the compiler knows the exact concrete
                      type at monomorphization time for zero-cost inlining!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Lean 4</strong> (Moura &amp; Ullrich, 2021–2026) also reshaped practical dependent
                programming: unlike older theorem provers whose extracted code was slow, Lean 4 is a self-hosted native
                compiler using Perceus-style reference counting with in-place reuse—allowing teams (such as AWS for
                Cedar authorization policies) to write both formal dependent proofs and high-speed executable models in
                one codebase.
              </p>
            </>
          ),
          terms: ['Verus (SMT-Verified Rust)', 'Liquid Haskell / F*', 'Lean 4', 'Opaque Existential (impl Trait / RPITIT)'],
          references: [
            {
              label: 'Verus: Verifying Rust Programs using Linear Ghost Types',
              authors: 'Lattuada, A., Hance, T., Cho, C., Brun, M., Subasinghe, I., Zhou, Y., Howell, J., Parno, B., & Hawblitzel, C.',
              venue: 'OOPSLA 2023 (PACMPL 7) & SOSP 2024',
              year: 2024,
            },
            {
              label: 'The Lean 4 Theorem Prover and Programming Language',
              authors: 'de Moura, L. & Ullrich, S.',
              venue: 'CADE-28, LNCS 12699, pp. 625–635',
              year: 2021,
            },
          ],
        },
        {
          id: 'production-opaque-typestate-bounds-elimination',
          title: 'Production Patterns: Opaque APIs, Typestate & Bounds Elimination',
          subtitle: 'Eliminating allocations, illegal state transitions, and hot-loop bounds panics statically',
          tag: 'Production · Staff Systems Patterns',
          fragments: 2,
          takeaway:
            'Combine RPITIT opaque existentials (zero heap alloc), phantom/affine Typestates (compile-time protocol enforcement), and SMT refinements (eliminating inner-loop bounds branches) for provably fast systems.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Three Production Patterns Built Directly on Chapter 5 Type Theory"
                language="rust"
                code={`// 1. Zero-Cost Opaque Existential API (RPITIT, Rust 1.75+)
trait Store {
    fn scan(&self, prefix: &[u8]) -> impl Iterator<Item = &[u8]> + '_;
} // Callers treat return type as opaque ∃I: Iterator. I — ZERO Box<dyn>!

// 2. Typestate State Machine (Phantom Type + Affine Move)
struct Conn<State> { fd: RawFd, _state: PhantomData<State> }
struct Disconnected; struct Authenticated;
impl Conn<Disconnected> {
    fn auth(self, tok: &str) -> Result<Conn<Authenticated>, Err> { /* moves self! */ }
}
impl Conn<Authenticated> {
    fn query(&mut self, sql: &str) -> Rows { /* unreachable before auth() */ }
}

// 3. Static Bounds-Check Elimination (Verus-style SMT Refinement)
fn parse_u32_be(buf: &[u8], off: usize) -> u32
    requires off + 4 <= buf.len()   // Z3 proves buf[off..off+4] in bounds
{ /* LLVM/Verus eliminates all 4 panic branches in hot packet loop */ }`}
                steps={[
                  {
                    lines: [1, 2, 3, 4],
                    title: 'Pattern 1: Zero-Cost Opaque Existential (RPITIT)',
                    explanation:
                      'Exposing concrete BTreeMapRangeIter breaks SemVer if you swap storage engines later; returning Box<dyn Iterator> adds a heap allocation + vtable jump per call. Returning `impl Iterator` gives existential abstraction with static monomorphization!',
                  },
                  {
                    lines: [6, 7, 8, 9, 10, 11, 12, 13, 14],
                    title: 'Pattern 2: Phantom Typestate State Machine',
                    explanation:
                      'Parameterized by phantom state tags (zero bytes at runtime!), `auth(self)` consumes `Conn<Disconnected>` via affine move (Ch 7) and returns `Conn<Authenticated>`. Calling `query` before `auth` is a compile error, not a runtime 401 panic.',
                  },
                  {
                    lines: [16, 17, 18, 19],
                    title: 'Pattern 3: Static Array-Bounds Elimination',
                    explanation:
                      'In high-throughput parsers (100 Gbps NIC / QUIC), every `slice[i]` bounds check emits a compare + conditional branch to `core::panicking::panic_bounds_check`. Refinement preconditions (`off + 4 <= buf.len()`) prove safety statically and strip out bounds branches.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Callout kind="production" title="Wait: When Can `impl Trait` Still Not Replace `dyn Trait`?">
                    Watch the crucial difference from Slide 5.1.1! A single <code>fn</code> returning{' '}
                    <code>impl Iterator</code> must still pick <em>one</em> concrete hidden type across all{' '}
                    <code>return</code> branches, and you cannot store two different concrete types in one{' '}
                    <code>Vec&lt;impl Trait&gt;</code>! Heterogeneous collections still need boxed{' '}
                    <code>Vec&lt;Box&lt;dyn Trait&gt;&gt;</code> (or an <code>enum</code> sum type).
                  </Callout>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="invariant" title="Typestate Needs Both Phantom Types AND Affine Moves">
                    Notice why typestate works cleanly in Rust yet breaks in Java/Go: without affine move semantics
                    (Chapter 7), a caller could hold a stale reference to the old <code>Disconnected</code> handle and
                    reuse it after <code>auth()</code> transitions the underlying socket!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three production patterns in the code listing above: (1) returning{' '}
                <code>impl Iterator</code> hides the concrete iterator type behind a compile-time existential boundary
                with zero heap allocation; (2) phantom typestates (<code>Conn&lt;Disconnected&gt;</code> →{' '}
                <code>Conn&lt;Authenticated&gt;</code>) encode protocol transitions with zero runtime bytes by consuming{' '}
                <code>self</code>; and (3) refinement preconditions like <code>off + 4 &lt;= buf.len()</code> let the
                verifier discharge slice bounds checks before LLVM lowers hot parsing loops.
              </p>
              <p>
                Notice how seamlessly Chapter 5 bridges Type Theory to Chapter 6 (Semantic Type Soundness &amp; RustBelt)
                and Chapter 7 (Ownership, Dynamic Dispatch &amp; Borrows)! Existential hiding, GADT/typestate protocols,
                and affine moves reinforce each other in modern systems languages.
              </p>
            </>
          ),
          terms: ['Opaque Existential (impl Trait / RPITIT)', 'Typestate Pattern'],
        },
        {
          id: 'system-f-existential-refinement-lab',
          title: 'Interactive Lab: System F, Skolem Escape, GADTs & SMT Refinements',
          subtitle:
            'Predict–Observe–Explain (POE) at Step 0: step through Rank-2 System F instantiation, existential Skolem escape, GADT equality witnesses, and Z3 refinement VCs',
          tag: 'Interactive Lab · 4 Presets',
          takeaway:
            'Hands-on exploration of System F type application, existential α ∉ ftv(τ_body) checks, GADT branch-local equality witnesses, and SMT QF_LIA Verification Conditions.',
          visual: <SystemFExistentialRefinementLab />,
          notes: (
            <>
              <p>
                Try predicting all four scenarios at Step 0 before stepping through the derivations. In particular,
                contrast Preset 2 (why returning <code>x.val</code> leaks rigid Skolem <MathFormula tex="\alpha" />) with
                Preset 4 (how Z3 produces concrete counterexample <code>idx = len − 1</code> when checking{' '}
                <code>¬VC</code>).
              </p>
            </>
          ),
          terms: [
            'System F (Polymorphic λ-Calculus)',
            'Existential Type (∃α.τ)',
            'GADT (Generalized Algebraic Data Type)',
            'Refinement Type',
          ],
        },
      ],
    },
  ],
};
