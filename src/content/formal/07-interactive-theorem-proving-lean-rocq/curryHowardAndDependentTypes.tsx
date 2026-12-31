import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function SmtLimitsVsItpSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing SMT solver returning unknown on unbounded structural induction and alternating quantifiers versus Interactive Theorem Prover constructing a kernel-checked proof term"
    >
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Proof Assistants Exist: Where Automated SMT Stalls vs. Interactive Theorem Proving (ITP)
      </text>

      {/* Left: SMT Limits */}
      <rect x="26" y="46" width="376" height="152" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="42" y="67" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        A. Automated SMT (Z3 / CVC5) Undecidable Zones
      </text>
      <text x="42" y="88" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Arbitrary Induction: ∀ xs: List α, rev(rev(xs)) == xs
      </text>
      <text x="42" y="107" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Alternating Quantifiers: ∀ε&gt;0 ∃δ&gt;0 ∀x: ...
      </text>
      <text x="42" y="126" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Non-linear Algebra: (a * b) mod p = ... (Curve25519)
      </text>
      <rect x="42" y="142" width="344" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="214" y="160" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Result: `unknown` or E-matching timeout!
      </text>
      <text x="214" y="175" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Undecidable in first-order logic; SMT cannot invent induction lemmas
      </text>

      {/* Right: ITP Kernel */}
      <rect x="418" y="46" width="376" height="152" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="67" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Interactive Theorem Proving (Lean 4 / Rocq)
      </text>
      <text x="434" y="88" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Explicit Induction: nil case + cons x xs inductive step
      </text>
      <text x="434" y="107" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Higher-Order Types: Π-functions, Σ-witnesses, Vec α n
      </text>
      <text x="434" y="126" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Deterministic Kernel: type-checks proof term Γ ⊢ t : P
      </text>
      <rect x="434" y="142" width="344" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="606" y="160" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Result: QED for ALL inputs (∞ domain) in ~10k-LOC TCB!
      </text>
      <text x="606" y="175" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Human/Tactic/LLM supplies strategy; small kernel checks soundness
      </text>
    </svg>
  );
}

function DeBruijnKernelSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="De Bruijn criterion architecture separating untrusted tactics, elaborator, and LLMs from the small deterministic kernel Trusted Computing Base"
    >
      <defs>
        <marker id="itp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="12" y="8" width="796" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The De Bruijn Criterion: Untrusted Proof Search vs. Small Trusted Kernel (TCB)
      </text>

      {/* Untrusted Frontend */}
      <rect x="26" y="48" width="236" height="136" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="144" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Untrusted Elaborator &amp; Tactics
      </text>
      <text x="144" y="88" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        simp / Aesop / Ltac2 / omega
      </text>
      <text x="144" y="106" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        SMT Hammers / CaDiCaL / LLMs
      </text>
      <rect x="40" y="122" width="208" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="144" y="142" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        200k+ LOC heuristic search
      </text>
      <text x="144" y="157" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Bugs here CANNOT forge a theorem
      </text>

      <line x1="262" y1="116" x2="314" y2="116" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#itp-arr)" />
      <text x="288" y="104" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Term t
      </text>

      {/* Explicit Proof Term */}
      <rect x="320" y="64" width="174" height="104" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="407" y="86" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Explicit CIC Proof Term
      </text>
      <text x="407" y="107" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        λ (x : α) (h : P x). ...
      </text>
      <text x="407" y="127" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Self-contained object
      </text>
      <text x="407" y="145" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Independent of tactic script
      </text>

      <line x1="494" y1="116" x2="546" y2="116" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#itp-arr)" />
      <text x="520" y="104" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Check
      </text>

      {/* Tiny Kernel */}
      <rect x="552" y="48" width="242" height="136" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="673" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Trusted Kernel (~5k–15k LOC)
      </text>
      <text x="673" y="88" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Type-check Γ ⊢ t : Goal
      </text>
      <text x="673" y="106" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Positivity &amp; Termination
      </text>
      <text x="673" y="124" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Universe Consistency
      </text>
      <rect x="568" y="138" width="210" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="673" y="159" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Accept ⇒ Sound Theorem ✓
      </text>
    </svg>
  );
}

const LEAN_TERM_VS_TACTIC = `-- 1. Term Mode: direct Curry-Howard lambda proof
theorem rev_append_term {α} (xs ys : List α) :
    (xs ++ ys).reverse = ys.reverse ++ xs.reverse :=
  match xs with
  | [] => by simp
  | x :: rest => by
      simp [List.reverse_cons, rev_append_term rest ys, List.append_assoc]

-- 2. Tactic Mode + Structural Termination on Indexed Vec
inductive Vec (α : Type) : Nat → Type where
  | nil  : Vec α 0
  | cons : α → Vec α n → Vec α (n + 1)

def revLen {α} : {n : Nat} → Vec α n → Nat
  | 0,     .nil       => 0
  | n + 1, .cons _ xs => 1 + revLen xs  -- n shrinks structurally!`;

export const curryHowardAndDependentTypesTopic: Topic = {
  id: 'curry-howard-dependent-types',
  number: '7.1',
  title: 'Curry–Howard, Dependent Types & Trusted Kernel Architecture',
  summary:
    'Understand why automated SMT solvers stall on arbitrary induction and alternating quantifiers, build Martin–Löf dependent type theory (Π-types, Σ-types, inductive families, Prop vs. Type universes) and the De Bruijn TCB, and trace Lean 4 / Rocq tactic elaboration, termination checks, and verified extraction.',
  status: 'ready',
  sections: [
    {
      id: 'smt-limits-vs-proof-assistants',
      number: '7.1.1',
      title: 'Limits of Automated SMT Solvers vs. Interactive Proof Assistants',
      depth: 'concept',
      summary:
        'See why push-button SMT solvers hit undecidability (`unknown`) on unbounded structural induction, alternating quantifiers, and non-linear algebraic identities—and how Interactive Theorem Provers (Lean 4, Rocq) overcome them.',
      prerequisites: [
        'formal-03-smt-z3 (Chapter 5: CDCL, DPLL(T)/Z3 SMT Theories & Loop Invariants)',
      ],
      terms: [
        'Interactive Theorem Proving (ITP)',
        'Structural Induction',
        'Quantifier Alternation',
        'Undecidability of First-Order Logic',
      ],
      slides: [
        {
          id: 'why-smt-returns-unknown',
          title: 'Where Push-Button SMT Stalls: Induction, Quantifiers & Non-Linear Algebra',
          subtitle:
            'Z3 dominates bitvectors and linear arithmetic—but arbitrary recursive structures and algebraic group laws require human/tactic induction',
          tag: 'Basics -> First-Principles Intuition',
          fragments: 2,
          takeaway:
            'SMT solvers cannot invent induction hypotheses for recursive structures or decide general quantified non-linear arithmetic; Interactive Theorem Provers (ITPs) split the hard search from deterministic proof checking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SmtLimitsVsItpSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Z3 Cannot Automatically Prove `rev (rev xs) == xs`</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unfolding recursive <code>rev</code> for length 1, 2, 3 works in Bounded Model Checking, but for{' '}
                      <em>every finite list</em> <MathFormula tex="\forall xs" />, proving{' '}
                      <code>rev (rev xs) = xs</code> requires discovering an auxiliary lemma{' '}
                      <code>rev (xs ++ [x]) = x :: rev xs</code> and applying <strong>structural induction</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Cryptographic &amp; Compiler Proofs Need Arbitrary Lemmas</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Modular arithmetic over <MathFormula tex="2^{255} - 19" /> (Curve25519) or compiler pass
                      equivalence across arbitrary ASTs involves non-linear multiplication and nested quantifiers—which
                      cause SMT E-matching loops to return <code>unknown</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trade-off: in Chapter 5 we gave Z3 loop-free verification conditions and let it search. Here,
                we step into <strong>Interactive Theorem Proving (ITP)</strong>—systems like <strong>Lean 4</strong> and{' '}
                <strong>Rocq</strong> (formerly Coq)—where the user (assisted by automation and AI) guides the proof
                structure while a tiny kernel guarantees mathematical certainty.
              </p>
            </>
          ),
          terms: ['Interactive Theorem Proving (ITP)', 'Structural Induction', 'Quantifier Alternation'],
        },
        {
          id: 'check-smt-vs-itp-limits',
          title: 'Diagnostic Check: SMT Undecidability vs. Proof Assistants',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'SMT shines on quantifier-free decidable theories (QF_BV, LIA, EUF); ITPs excel when proofs require structural induction, higher-order invariants, or non-linear algebraic lemmas.',
          visual: (
            <CheckQuestion
              scenario="An engineer asks Z3 to verify `∀ xs: List Int, reverse(reverse(xs)) == xs` using uninterpreted recursive axioms for `reverse` and `append`."
              prompt="Why does Z3 typically time out or return `unknown` instead of proving this universally quantified identity?"
              options={[
                {
                  id: 'a',
                  label: 'Z3 is a first-order SMT solver without built-in structural induction lemma synthesis; E-matching unfolds `reverse` indefinitely',
                  detail: 'Proving recursive list identities requires structural induction plus auxiliary distribution lemmas like reverse(xs ++ ys) = reverse(ys) ++ reverse(xs).',
                },
                {
                  id: 'b',
                  label: 'Z3 cannot represent integer elements inside lists',
                  detail: 'Z3 natively supports Int and algebraic datatypes; the bottleneck is inductive generalization over unbounded lists.',
                },
                {
                  id: 'c',
                  label: 'Reverse of a list is non-computable by Turing machines',
                  detail: 'List reversal is trivial to compute; universally quantified inductive reasoning is what is undecidable in general.',
                },
                {
                  id: 'd',
                  label: 'Z3 only handles Boolean SAT and lacks an Array or Datatype theory',
                  detail: 'Z3 has rich theories including Arrays, BitVec, LIA, and Datatypes—yet induction remains outside standard DPLL(T).',
                },
              ]}
              correctId="a"
              explanation="DPLL(T) decides quantifier-free formulas in decidable theories, whereas quantified recursive definitions force Z3 into heuristic E-matching loops. Without discovering the structural induction principle and intermediate helper lemmas, SMT returns `unknown`—precisely the gap Lean 4 and Rocq fill."
            />
          ),
          notes: (
            <>
              <p>
                Even specialized inductive SMT extensions (like Vampire or Z3 Spacer) only automate restricted classes of
                inductive lemmas—real compilers, kernels, and crypto libraries rely on ITPs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'curry-howard-dependent-types-tcb',
      number: '7.1.2',
      title: 'Curry–Howard, Dependent Types (Π, Σ), Universes & De Bruijn TCB',
      depth: 'mechanism',
      summary:
        'Derive the Curry–Howard Isomorphism, Martin–Löf Dependent Type Theory (Π-types, Σ-types, inductive families), `Prop` vs. `Type` universe hierarchy preventing Girard’s paradox, and the De Bruijn Trusted Computing Base (TCB).',
      prerequisites: ['Section 7.1.1 (Why Proof Assistants Exist)'],
      terms: [
        'Curry–Howard Isomorphism',
        'Dependent Function Type (Π-type)',
        'Dependent Pair Type (Σ-type)',
        'Inductive Family',
        'Universe Hierarchy (Prop / Type)',
        'Proof Irrelevance & Erasure',
        'De Bruijn Criterion (TCB)',
      ],
      slides: [
        {
          id: 'curry-howard-and-pi-sigma',
          title: 'Curry–Howard & Martin–Löf Dependent Types: Propositions as Types',
          subtitle: 'Every logical connective corresponds to a type constructor—and Π/Σ types lift predicate logic into software',
          tag: 'Foundations · Curry–Howard & CIC',
          fragments: 2,
          takeaway:
            'Under Curry–Howard, a proposition is a type and a proof is a well-typed terminating program: `Π` encodes `∀`, `Σ` encodes `∃` witnesses, and inductive families (`Vec α n`) embed invariants in types.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Curry–Howard Dictionary: Intuitionistic Logic ↔ Dependent Type Theory"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Propositional Connectives ↔ Simple Types',
                    tex: 'A \\to B \\;\\leftrightarrow\\; (A \\Rightarrow B), \\quad A \\times B \\;\\leftrightarrow\\; (A \\land B), \\quad A + B \\;\\leftrightarrow\\; (A \\lor B), \\quad \\mathbf{0} \\;\\leftrightarrow\\; \\bot',
                    note: 'A proof of A ∧ B is a pair (a, b); a proof of False (⊥) is an element of the empty type (impossible!).',
                  },
                  {
                    label: '2. Universal Quantifier ↔ Π-Type (Dependent Function)',
                    tex: '\\forall (x : A),\\; B(x) \\quad\\longleftrightarrow\\quad \\Pi (x : A).\\; B(x)',
                    note: 'Return type B(x) depends on the runtime VALUE x! E.g. replicate : Π (n : Nat), α → Vec α n.',
                  },
                  {
                    label: '3. Existential Witness ↔ Σ-Type (Dependent Pair)',
                    tex: '\\exists (x : A),\\; P(x) \\quad\\longleftrightarrow\\quad \\Sigma (x : A).\\; P(x) \\quad\\text{(e.g. } \\{x : \\text{Nat} \\mid x < n\\}\\text{)}',
                    note: 'Pairs a concrete witness `x` with a proof certificate `h : P x`—foundation of refinement types!',
                  },
                  {
                    label: '4. Inductive Families & Equality (`Eq a b`)',
                    tex: '\\text{Vec}\\;\\alpha\\; n \\qquad\\qquad \\text{data } (a = b) : \\text{Prop} \\text{ where } \\text{refl} : (a = a)',
                    note: 'Martin-Löf identity type: only reflexivity `refl` constructs equality; rewriting substitutes equals for equals.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Universe Hierarchy (`Prop : Type 0 : Type 1 : ...`)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If we allowed <code>Type : Type</code>, <strong>Girard&rsquo;s Paradox</strong> (type-theoretic
                      cousin of Russell&rsquo;s Paradox) would allow constructing a looping inhabitant of{' '}
                      <code>False</code>! Stratifying universes <MathFormula tex="\text{Type}_0 : \text{Type}_1 : \dots" />{' '}
                      prevents self-referential collapse.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. `Prop` Proof Irrelevance &amp; Zero-Cost Extraction</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Lean 4 and Rocq, proofs live in sort <code>Prop</code> (all proofs of <code>p : P</code> are
                      treated as equal/computationally irrelevant). When compiling or extracting to C/Rust, every{' '}
                      <code>Prop</code> argument (like bounds proofs <code>h : i &lt; arr.size</code>) is{' '}
                      <strong>erased completely</strong>—leaving zero runtime overhead!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think about how powerful <code>Prop</code> erasure is in systems code: an array lookup{' '}
                <code>get (a : Array α) (i : Nat) (h : i &lt; a.size) : α</code> guarantees bounds safety statically at
                compile time, yet at runtime the compiled binary receives only <code>(a, i)</code>—no proof object
                allocated, no branch check needed!
              </p>
            </>
          ),
          terms: [
            'Curry–Howard Isomorphism',
            'Dependent Function Type (Π-type)',
            'Dependent Pair Type (Σ-type)',
            'Universe Hierarchy (Prop / Type)',
            'Proof Irrelevance & Erasure',
          ],
          references: [
            {
              label: 'Intuitionistic Type Theory',
              authors: 'Per Martin-Löf',
              venue: 'Bibliopolis (Notes by Giovanni Sambin)',
              year: 1984,
            },
            {
              label: 'The Formulae-as-Types Notion of Construction',
              authors: 'William A. Howard',
              venue: 'To H.B. Curry: Essays on Combinatory Logic',
              year: 1980,
            },
          ],
        },
        {
          id: 'de-bruijn-tcb-architecture',
          title: 'The De Bruijn Criterion & Small Trusted Computing Base (TCB)',
          subtitle: 'Separating wild untrusted automation (tactics, SAT, LLMs) from a tiny ~10k-LOC deterministic proof checker',
          tag: 'Architecture · De Bruijn TCB',
          fragments: 0,
          takeaway:
            'The De Bruijn Criterion ensures no bug in tactics, simplifiers, or AI provers can corrupt soundness: everything must emit an explicit proof term verified by a tiny ~5k–15k LOC kernel.',
          visual: <DeBruijnKernelSvg />,
          notes: (
            <>
              <p>
                In 1968, Nicolaas Govert de Bruijn designed <strong>Automath</strong> around a radical engineering
                principle: <em>you do not need to trust the prover, only the checker!</em> Even if Lean 4&rsquo;s
                200,000-line elaborator, macro engine, <code>simp</code> cache, or an LLM suggestion has a bug, the
                worst that can happen is a kernel rejection error—never a false theorem.
              </p>
              <Callout kind="invariant" title="Independent External Kernel Checkers (`lean4checker`, `coqchk`)">
                Because proof terms are exported as serialized declarations, Lean 4 and Rocq even support running{' '}
                <strong>independent secondary kernels</strong> (<code>lean4checker</code>, <code>coqchk</code>,
                or <code>nanoda</code>) in CI to guard against bugs in the primary C++/OCaml kernel itself!
              </Callout>
            </>
          ),
          terms: ['De Bruijn Criterion (TCB)'],
          references: [
            {
              label: 'The Mathematical Language AUTOMATH, Its Usage, and Some of Its Extensions',
              authors: 'Nicolaas Govert de Bruijn',
              venue: 'Symposium on Automatic Demonstration (LNM 125)',
              year: 1970,
            },
          ],
        },
        {
          id: 'check-curry-howard-tcb',
          title: 'Diagnostic Check: Dependent Types, `Prop` Erasure & De Bruijn TCB',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            '`Prop` enables zero-overhead proof erasure, `Π`/`Σ` unify specifications with types, and the De Bruijn TCB means untrusted tactics cannot forge proofs past the small kernel.',
          visual: (
            <CheckQuestion
              scenario="A verified array parser in Lean 4 defines `readU32 (buf : ByteArray) (off : Nat) (h : off + 4 ≤ buf.size) : UInt32` and uses an untrusted custom tactic macro to discharge `h` at 200 call sites."
              prompt="Which two properties hold of the compiled executable and its soundness guarantee?"
              options={[
                {
                  id: 'a',
                  label: 'The proof `h` in `Prop` is erased at compilation (zero runtime cost), AND a bug in the custom tactic macro cannot introduce an unsound proof because the Lean kernel type-checks the elaborated term',
                  detail: 'Prop irrelevance allows erasure, while the De Bruijn criterion keeps tactics outside the TCB.',
                },
                {
                  id: 'b',
                  label: 'Because `h` is erased at runtime, the Lean kernel also skips checking `h` during compilation',
                  detail: 'Erasure happens AFTER kernel type-checking; every call site still has its proof term verified statically.',
                },
                {
                  id: 'c',
                  label: 'Every custom tactic macro automatically becomes part of the Trusted Computing Base (TCB)',
                  detail: 'Tactics produce proof terms checked by the kernel, keeping macros outside the TCB.',
                },
                {
                  id: 'd',
                  label: 'Adding `Type : Type` would make `readU32` faster without affecting logical consistency',
                  detail: 'Type : Type enables Girard’s paradox, allowing proofs of False and destroying consistency.',
                },
              ]}
              correctId="a"
              explanation="Lean 4 checks every elaborated proof term `h : off + 4 ≤ buf.size` inside the deterministic kernel before code generation (De Bruijn Criterion: buggy tactics fail at kernel check time). Afterward, because `off + 4 ≤ buf.size` lives in `Prop`, code generation erases `h` completely so `readU32` compiles to a direct bounds-checked-free memory read."
            />
          ),
          notes: (
            <>
              <p>
                Notice why <code>Prop</code> cannot inspect a witness to branch at runtime (no arbitrary{' '}
                <em>large elimination</em> from <code>Prop</code> into <code>Type</code> unless single-constructor
                subsingleton): if runtime code could branch on an erased proof, erasure would be unsound!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'tactics-termination-extraction',
      number: '7.1.3',
      title: 'Tactic vs. Term Mode, Termination Checkers & Code Extraction',
      depth: 'internals',
      summary:
        'Contrast direct term-mode proof construction against backward tactic metaprogramming (`simp`, `Aesop`, `Ltac2`), inspect structural termination & strict-positivity guards, and trace verified extraction to C, Rust, and native executables.',
      prerequisites: ['Section 7.1.2 (Curry–Howard, CIC & De Bruijn TCB)'],
      terms: [
        'Term Mode vs. Tactic Mode',
        'Lean 4 Elaborator',
        'Aesop / simp / Ltac2',
        'Structural Termination Checker',
        'Strict Positivity Check',
        'Verified Code Extraction',
      ],
      slides: [
        {
          id: 'term-vs-tactic-and-termination',
          title: 'Term Mode, Tactic Elaboration & Structural Termination Guards',
          subtitle: 'How backward tactic scripts compile into kernel terms—and why total termination + positivity keep logic consistent',
          tag: 'Core Mechanisms · Lean 4 & Rocq',
          fragments: 0,
          takeaway:
            'Tactics (`simp`, `Aesop`, `omega`, `Ltac2`) interactively synthesize proof terms via metaprograms; meanwhile, the kernel enforces structural/well-founded termination and strict positivity so `False` stays uninhabited.',
          visual: (
            <CodeWalkthrough
              title="Lean 4: Direct Term Proofs vs. Tactic Automation & Structural Recursion"
              filename="term_tactic_vec.lean"
              language="rust"
              code={LEAN_TERM_VS_TACTIC}
              steps={[
                {
                  title: 'Term Mode Pattern Matching (`match xs`)',
                  lines: [2, 3, 4, 5],
                  tag: 'Term Mode',
                  explanation:
                    'You can write proofs directly as dependent pattern-matching functions—using `by ...` locally only where small tactic bursts (`simp`) save boilerplate.',
                },
                {
                  title: 'Backward Tactic Elaboration',
                  lines: [6, 7],
                  tag: 'Tactic Mode',
                  explanation:
                    'Lean 4’s elaborator translates `simp [...]` into explicit `Eq.trans` / `congrArg` proof terms in CIC, then submits the pure term to the kernel.',
                },
                {
                  title: 'Indexed Inductive Family (`Vec α n`)',
                  lines: [10, 11, 12],
                  tag: 'Dependent Family',
                  explanation:
                    '`Vec α n` enforces strict positivity: `Vec` only appears as a return type or positive constructor argument, preventing diagonalization paradoxes.',
                },
                {
                  title: 'Kernel Structural Termination Check',
                  lines: [14, 15, 16],
                  tag: 'Totality',
                  explanation:
                    'In `revLen`, recursive call `revLen xs` operates on a strict structural subterm of `.cons _ xs`. Non-terminating recursion is rejected so `False` cannot be inhabited via infinite loops!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Compare the two ecosystems: <strong>Lean 4</strong> (Moura &amp; Ullrich, CADE 2021) is self-hosted in
                Lean itself—its macro hygiene, <code>simp</code> term-rewriting engine, <code>omega</code> (Presburger
                integer arithmetic), and <strong>Aesop</strong> (best-first tableau search, CPP 2023) run as fast
                compiled native metaprograms. <strong>Rocq</strong> (formerly Coq) pairs a battle-tested OCaml kernel
                with typed <strong>Ltac2</strong> / <strong>Ssreflect</strong> tactics and decades of verified systems
                libraries.
              </p>
              <Callout kind="pitfall" title="Why Strict Positivity Rejects `(Bad → False) → Bad`">
                If you could declare <code>inductive Bad | mk : (Bad → False) → Bad</code>, you could define{' '}
                <code>f (x : Bad) : False := match x with | mk g =&gt; g x</code> and immediately derive{' '}
                <code>f (mk f) : False</code>! Both Lean 4 and Rocq enforce <strong>strict positivity</strong> on every
                inductive definition inside the kernel.
              </Callout>
            </>
          ),
          terms: [
            'Term Mode vs. Tactic Mode',
            'Lean 4 Elaborator',
            'Aesop / simp / Ltac2',
            'Structural Termination Checker',
            'Strict Positivity Check',
          ],
          references: [
            {
              label: 'The Lean 4 Theorem Prover and Programming Language',
              authors: 'Leonardo de Moura, Sebastian Ullrich',
              venue: 'CADE-28 (LNCS 12699)',
              year: 2021,
            },
            {
              label: 'Aesop: White-Box Best-First Proof Search for Lean',
              authors: 'Jannis Limperg, Asta Halkjær From',
              venue: 'ACM CPP',
              year: 2023,
            },
          ],
        },
        {
          id: 'verified-code-extraction-pipelines',
          title: 'Verified Code Extraction: From Proof Terms to C, Rust & Native Binaries',
          subtitle: 'Erasing Prop proofs and lowering verified pure/monadic specifications into production artifacts',
          tag: 'Internals · Extraction',
          fragments: 2,
          takeaway:
            'Extraction removes `Prop` proofs and lowers verified functional models to C (`CompCert`, `KaRaMeL`), Rust/C (`Fiat-Crypto`, `Aeneas`), or Lean 4’s native Perceus reference-counted C runtime.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Rocq / F* Extraction to Production C &amp; Rust</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Rocq Extraction:</strong> Translates <code>Set</code>/<code>Type</code> terms to OCaml,
                      Haskell, or (via Bedrock2 / Fiat-Crypto) direct <strong>C / Rust / Go</strong> without garbage
                      collection.
                    </li>
                    <li>
                      <strong>F* + KaRaMeL (KReMLin):</strong> Lowers a first-order subset of F* (<code>Low*</code>)
                      to clean, constant-time C used in <strong>HACL*</strong> and Firefox NSS.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Lean 4 Native Compilation (Perceus RC)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Unlike Coq/Isabelle where the prover is an interpreter separate from deployment,{' '}
                    <strong>Lean 4 compiles directly to C</strong> using <strong>Perceus reference counting</strong>{' '}
                    (in-place destructive updates when refcount = 1!). Proofs in <code>Prop</code> vanish, while
                    verified algorithms run at near-C speed—or compile cleanly for differential fuzzing (like AWS Cedar).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Remember the <strong>extraction TCB caveat</strong>: if Rocq extracts a program to OCaml or C, the
                extraction tool and downstream compiler (<code>gcc</code>/<code>clang</code>/<code>rustc</code>) sit in
                your deployment TCB—unless you verify the compiler itself (<code>CompCert</code>) or emit machine code
                verified end-to-end (<code>CakeML</code>)!
              </p>
            </>
          ),
          terms: ['Verified Code Extraction'],
        },
        {
          id: 'check-termination-and-extraction',
          title: 'Diagnostic Check: Termination, Positivity & Extraction TCB',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Total type theory forbids non-terminating loops and negative inductive occurrences because both allow constructing an inhabitant of `False`.',
          visual: (
            <CheckQuestion
              scenario="A developer wants to turn off Lean 4’s termination checker with `partial def` on a helper lemma inside a security proof, reasoning 'the function always halts on valid inputs anyway.'"
              prompt="Why does Lean 4 strictly forbid `partial` functions inside `Prop` theorems (or treating a `partial` definition as unfolding in the kernel)?"
              options={[
                {
                  id: 'a',
                  label: '`partial` functions are opaque in the kernel and cannot prove `False` because a looping `partial def bad : False` would otherwise make every theorem trivially true',
                  detail: 'In Lean 4, `partial` elaborates via an opaque `Nonempty` axiom (`opaque`), preventing the kernel from unfolding it or inhabiting `False` directly.',
                },
                {
                  id: 'b',
                  label: 'Because `partial` functions always fail to compile to C binaries',
                  detail: 'Lean 4 allows `partial` for executable runtime code (using an `Inhabited` witness); it is forbidden from unfolding in logical proofs.',
                },
                {
                  id: 'c',
                  label: 'Because `partial` disables `Prop` erasure during extraction',
                  detail: 'Prop erasure applies to all proofs regardless of executable partial definitions.',
                },
                {
                  id: 'd',
                  label: 'Only Rocq requires termination; Lean 4 proves theorems using Turing-complete partial functions',
                  detail: 'Any theorem-proving kernel allowing non-terminating reduction in logic becomes unsound.',
                },
              ]}
              correctId="a"
              explanation="Under Curry–Howard, a proof of `False` is any terminating expression of type `False`. If the kernel allowed non-terminating recursion (`def loop : False := loop`) to unfold or type-check as a logical proof, you could prove `1 = 2` instantly. Lean 4 therefore makes `partial` definitions `opaque` (requiring an `Inhabited` witness, impossible for `False`) so they compile for execution without ever compromising logical soundness."
            />
          ),
          notes: (
            <>
              <p>
                Whenever a function genuinely terminates for non-structural reasons (e.g., Euclidean GCD or binary
                search), use <code>termination_by</code> with a well-founded measure so the kernel verifies totality
                explicitly.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
