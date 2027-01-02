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
        Result: unknown or E-matching timeout!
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

const VOCAB_PRIMER_ITEMS: Array<{ term: string; def: string }> = [
  {
    term: 'ITP',
    def: 'Interactive Theorem Prover (Lean 4, Rocq): human/tactic/AI guides proof search while a tiny kernel checks every step.',
  },
  {
    term: 'Curry–Howard',
    def: 'Propositions correspond to types, and proofs correspond to terminating programs of those types.',
  },
  {
    term: 'Dependent Type',
    def: 'A type parameterized by a runtime value—e.g. Vec α n encodes the exact list length n inside its type.',
  },
  {
    term: 'Π-type',
    def: 'Dependent function type Π(x : A). B(x), representing universal quantification ∀x : A, B(x).',
  },
  {
    term: 'Σ-type',
    def: 'Dependent pair type Σ(x : A). B(x), bundling a witness value x with a proof that B(x) holds (∃).',
  },
  {
    term: 'Prop vs Type',
    def: 'Prop holds logical proofs erased at runtime (zero cost); Type holds runtime data kept in compiled code.',
  },
  {
    term: 'De Bruijn TCB',
    def: 'Keeping the Trusted Computing Base (TCB) to a small ~5k–15k-LOC kernel separate from untrusted search tools.',
  },
  {
    term: 'Tactic',
    def: 'An untrusted script or metaprogram (simp, omega, Aesop, Ltac2) that builds a kernel-checkable proof term.',
  },
  {
    term: 'LRAT',
    def: 'Linear Resolution Asymmetric Tautology: a compact, independently checkable UNSAT proof log from a SAT solver.',
  },
  {
    term: 'Proof by Reflection',
    def: 'Encoding a goal as data and running a kernel-verified decision checker inside the prover for massive speedup.',
  },
  {
    term: 'SMT Hammer',
    def: 'Automation that queries external solvers (Z3, CVC5, Vampire) and reconstructs a native kernel-checked proof.',
  },
  {
    term: 'sorry / Admitted',
    def: 'Placeholder commands that silently admit an unproven axiom—voiding every theorem that depends on them.',
  },
];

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
        'See why push-button SMT solvers hit undecidability (unknown) on unbounded structural induction, alternating quantifiers, and non-linear algebraic identities—and how Interactive Theorem Provers (Lean 4, Rocq) overcome them.',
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
                    <div className="panel-box-title">1. Why Z3 Cannot Automatically Prove rev (rev xs) == xs</div>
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
                      Modular multiplication over large integers—taking the remainder of <code>a * b</code> after
                      dividing by a huge prime <MathFormula tex="p = 2^{255} - 19" /> (used in Curve25519)—or compiler
                      pass equivalence across arbitrary ASTs creates non-linear equations and nested quantifiers that
                      trap SMT E-matching loops until they return <code>unknown</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Automated SMT solvers such as Z3 and CVC5 are extraordinarily effective when you hand them
                quantifier-free verification conditions: bitvector masks, linear integer inequalities, array bounds, and
                loop-free policy rules. Under the hood, their DPLL(T) engine combines a fast Boolean SAT solver with
                specialized decision procedures for each theory, returning a crisp <em>sat</em> (counterexample) or{' '}
                <em>unsat</em> (proved) answer without asking you to guide the reasoning.
              </p>
              <p>
                That push-button magic breaks down as soon as a claim ranges over unbounded recursive data or
                multiplied unknowns. Asking Z3 to prove <code>rev (rev xs) = xs</code> for every finite list forces it
                into heuristic quantifier instantiation (E-matching): it keeps unfolding <code>rev</code> on longer and
                longer concrete shapes, never stepping back to invent the distribution lemma{' '}
                <code>rev (xs ++ [x]) = x :: rev xs</code> or apply structural induction. The same stall happens with
                large-integer modular multiplication in cryptography, such as Curve25519 arithmetic modulo{' '}
                <code>2^255 − 19</code>, where products of unknown variables make first-order arithmetic undecidable.
              </p>
              <p>
                <strong>Interactive Theorem Provers (ITPs)</strong>—led today by <strong>Lean 4</strong> and{' '}
                <strong>Rocq</strong> (formerly Coq)—solve this bottleneck by splitting responsibilities in two. Humans,
                tactic scripts, SAT solvers, or even language models propose the induction steps and helper lemmas,
                while a tiny, deterministic kernel verifies every single logical deduction before accepting a theorem.
              </p>
            </>
          ),
          terms: ['Interactive Theorem Proving (ITP)', 'Structural Induction', 'Quantifier Alternation'],
        },
        {
          id: 'worked-proof-term-and-itp-primer',
          title: 'Vocabulary Primer & Tiny Worked Example: A Proof Is Just a Program',
          subtitle:
            'Twelve core ITP terms in plain English—and how proving ∀ n : Nat, n + 0 = n is literally writing a recursive function',
          tag: 'Primer · Worked Example',
          fragments: 2,
          takeaway:
            'Before diving into dependent type theory, anchor on one core idea: a theorem statement is a type, and its proof by induction (Nat.rec) is a total recursive program verified by a small type-checker.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">A. Plain-English Vocabulary Primer (Zero External Lookup)</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: '0.45rem',
                    }}
                  >
                    {VOCAB_PRIMER_ITEMS.map((item) => (
                      <div
                        key={item.term}
                        style={{
                          minWidth: 0,
                          padding: '0.4rem 0.5rem',
                          borderRadius: 6,
                          background: 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          fontSize: '0.73rem',
                          lineHeight: 1.38,
                        }}
                      >
                        <strong style={{ color: 'var(--accent)', display: 'block', marginBottom: 2 }}>
                          {item.term}
                        </strong>
                        <span style={{ color: 'var(--text-secondary)' }}>{item.def}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">
                    B. Tiny Worked Example: Proving ∀ n : Nat, n + 0 = n as a Program (Nat.rec)
                  </div>
                  <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                    <pre
                      style={{
                        margin: 0,
                        padding: '0.55rem 0.65rem',
                        background: 'var(--bg-code)',
                        borderRadius: 6,
                        fontSize: '0.74rem',
                        lineHeight: 1.48,
                        overflowX: 'auto',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <code>{`-- Theorem statement IS the return type!
theorem add_zero (n : Nat) : n + 0 = n :=
  match n with
  | 0     => rfl
  | k + 1 => congrArg Nat.succ (add_zero k)

-- Equivalent primitive recursor call:
-- Nat.rec rfl (fun k ih => congrArg Nat.succ ih) n`}</code>
                    </pre>
                    <div
                      style={{
                        minWidth: 0,
                        fontSize: '0.79rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.35rem',
                        justifyContent: 'center',
                      }}
                    >
                      <div>
                        <strong style={{ color: 'var(--ok)' }}>Base case (n = 0):</strong>{' '}
                        <code>0 + 0</code> simplifies by definition to <code>0</code>, so <code>rfl</code> (reflexivity)
                        returns a proof of <code>0 = 0</code>.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--accent)' }}>Inductive step (n = k + 1):</strong> The recursive
                        call <code>add_zero k</code> hands back the induction hypothesis <code>ih : k + 0 = k</code>.
                        Wrapping it in <code>congrArg Nat.succ</code> adds 1 to both sides, proving{' '}
                        <code>(k + 1) + 0 = k + 1</code>!
                      </div>
                      <div>
                        <strong style={{ color: 'var(--text)' }}>Why it works:</strong> Calling <code>add_zero 3</code>{' '}
                        constructs a finite 3-step proof chain. Because <code>k</code> shrinks toward <code>0</code>,
                        the function always terminates—so the type-checker trusts it for <em>every</em> natural number.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep the twelve-term primer on screen as your personal cheat sheet while working through the rest of
                Chapter 7. Every scary-sounding phrase in Lean 4 or Rocq papers boils down to a clean software
                engineering idea: dependent types let specifications mention runtime values, tactics automate tedious
                term construction, certificates like LRAT let fast C++ solvers stay untrusted, and the De Bruijn TCB
                keeps the trusted core small enough for experts to audit line by line.
              </p>
              <p>
                The worked example <code>add_zero</code> demystifies the single biggest mental leap in theorem proving.
                In Lean 4, natural numbers are built from <code>0</code> and <code>Nat.succ k</code>, and addition
                recurses on its <em>second</em> argument, so <code>n + 0</code> actually already reduces to{' '}
                <code>n</code> in Lean&rsquo;s default definition—whereas writing the explicit pattern match mirrors how
                induction works whenever <code>+</code> is defined on its first argument (as in <code>0 + n = n</code>).
                Either way, notice the shape of the code: the theorem statement <code>(n : Nat) : n + 0 = n</code> is
                literally a function signature, the base case returns <code>rfl</code>, and the inductive step makes a
                recursive call on the strictly smaller argument <code>k</code>.
              </p>
              <p>
                That recursive pattern match compiles directly to Lean&rsquo;s primitive induction combinator,{' '}
                <code>Nat.rec</code>. Because the kernel sees that every recursive call shrinks <code>n</code> toward
                zero, it accepts the program as a mathematically complete proof covering infinitely many natural
                numbers—without ever executing infinitely many test cases.
              </p>
            </>
          ),
          terms: [
            'Interactive Theorem Proving (ITP)',
            'Structural Induction',
            'De Bruijn Criterion (TCB)',
          ],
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
              scenario="An engineer asks Z3 to verify ∀ xs: List Int, reverse(reverse(xs)) == xs using uninterpreted recursive axioms for reverse and append."
              prompt="Why does Z3 typically time out or return unknown instead of proving this universally quantified identity?"
              options={[
                {
                  id: 'a',
                  label: 'Z3 is a first-order SMT solver without built-in structural induction lemma synthesis; E-matching unfolds reverse indefinitely',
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
              explanation="DPLL(T) decides quantifier-free formulas in decidable theories, whereas quantified recursive definitions force Z3 into heuristic E-matching loops. Without discovering the structural induction principle and intermediate helper lemmas, SMT returns unknown—precisely the gap Lean 4 and Rocq fill."
            />
          ),
          notes: (
            <>
              <p>
                A common misconception is that Z3 fails on list reversal because it lacks integers, datatypes, or
                computational power. In reality, Z3 supports all of those theories natively; what trips it up is the
                need to synthesize a brand-new induction hypothesis and helper lemma across an unbounded quantifier{' '}
                <code>∀ xs</code>. Whenever an SMT solver is handed recursive axioms with quantifiers, its E-matching
                engine simply unrolls definitions in a loop until the timeout expires.
              </p>
              <p>
                Specialized inductive extensions (such as Vampire with induction rules or Z3&rsquo;s Spacer CHC engine)
                can automate narrow families of inductive properties, which is handy for loop invariants. For full
                compiler passes, OS microkernels, and cryptographic libraries, teams step up to Lean 4 or Rocq so humans
                and automation can supply explicit induction steps backed by a tiny proof-checking kernel.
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
        'Derive the Curry–Howard Isomorphism, Martin–Löf Dependent Type Theory (Π-types, Σ-types, inductive families), Prop vs. Type universe hierarchy preventing Girard’s paradox, and the De Bruijn Trusted Computing Base (TCB).',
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
            'Under Curry–Howard, a proposition is a type and a proof is a well-typed terminating program: Π encodes ∀, Σ encodes ∃ witnesses, and inductive families (Vec α n) embed invariants in types.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Curry–Howard Dictionary: Intuitionistic Logic ↔ Dependent Type Theory"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Function Type A → B  ↔  Implication (A ⇒ B)',
                    tex: 'A \\to B \\;\\leftrightarrow\\; (A \\Rightarrow B) \\qquad \\text{e.g. } \\lambda h : P.\\, h : P \\to P',
                    note: 'A proof of A ⇒ B is a function transforming any proof of A into a proof of B.',
                  },
                  {
                    label: '2. Product A × B (AND), Sum A + B (OR), Empty ⊥ (FALSE)',
                    tex: 'A \\times B \\;\\leftrightarrow\\; (A \\land B), \\quad A + B \\;\\leftrightarrow\\; (A \\lor B), \\quad \\mathbf{0} \\;\\leftrightarrow\\; \\bot',
                    note: 'AND: pair (p, q) : P × Q. OR: tagged union inl p : P + Q. FALSE (⊥): uninhabited empty type—impossible to construct!',
                  },
                  {
                    label: '3. Universal Quantifier  ↔  Π-Type (Dependent Function)',
                    tex: '\\forall (x : A),\\; B(x) \\quad\\longleftrightarrow\\quad \\Pi (x : A).\\; B(x)',
                    note: 'Return type B(x) depends on the runtime value x. Example: replicate : Π (n : Nat), α → Vec α n.',
                  },
                  {
                    label: '4. Existential Witness  ↔  Σ-Type (Dependent Pair)',
                    tex: '\\exists (x : A),\\; P(x) \\quad\\longleftrightarrow\\quad \\Sigma (x : A).\\; P(x) \\quad\\text{(e.g. } \\{x : \\text{Nat} \\mid x < n\\}\\text{)}',
                    note: 'Bundles witness x with proof certificate h : P x. Example: ⟨2, by decide⟩ : Σ (x : Nat), x < 5.',
                  },
                  {
                    label: '5. Inductive Families & Equality (Eq a b)',
                    tex: '\\text{Vec}\\;\\alpha\\; n \\qquad\\qquad \\text{data } (a = b) : \\text{Prop} \\text{ where } \\text{refl} : (a = a)',
                    note: 'Only reflexivity refl builds equality (e.g. rfl : 2 + 2 = 4); rewriting substitutes equals for equals.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Universe Hierarchy (Prop : Type 0 : Type 1 : ...)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Types themselves have types called <strong>universes</strong>: e.g.{' '}
                      <code>Nat : Type 0</code>, <code>Type 0 : Type 1</code>, and <code>Prop : Type 0</code> (with{' '}
                      <code>(2 + 2 = 4) : Prop</code>). If we allowed <code>Type : Type</code>,{' '}
                      <strong>Girard&rsquo;s Paradox</strong> (type-theoretic cousin of Russell&rsquo;s Paradox) would
                      build a looping inhabitant of <code>False</code>! Stratifying{' '}
                      <MathFormula tex="\text{Type}_0 : \text{Type}_1 : \dots" /> blocks self-referential collapse.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Prop Proof Irrelevance &amp; Zero-Cost Extraction</div>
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
                The Curry–Howard dictionary is one of the cleanest unifications in computer science. Familiar
                programming types line up one-for-one with intuitionistic logic: a function <code>A → B</code> proves
                implication (given evidence for <code>A</code>, produce evidence for <code>B</code>); a product pair{' '}
                <code>A × B</code> proves conjunction (both hold); a tagged sum <code>A + B</code> proves disjunction
                (either <code>inl a</code> or <code>inr b</code>); and the empty type <code>⊥</code> (<code>False</code>)
                has zero constructors, so any closed terminating program claiming to return <code>⊥</code> is impossible.
              </p>
              <p>
                Martin–Löf dependent type theory extends this dictionary from propositional logic to full predicate
                logic by letting types refer directly to runtime values. A <strong>Π-type</strong>{' '}
                <code>Π(x : A). B(x)</code> generalizes ordinary functions so the return type changes with the input
                value—for instance, <code>replicate n a</code> promises to return a vector of exact length{' '}
                <code>n</code>. A <strong>Σ-type</strong> <code>Σ(x : A). P(x)</code> generalizes pairs so the second
                field certifies a property of the first—such as a bounded array index carrying a proof that{' '}
                <code>x &lt; n</code>.
              </p>
              <p>
                Two engineering guardrails keep this expressive language both consistent and fast. First, universes are
                stratified into <code>Prop : Type 0 : Type 1 : …</code> so a type can never contain itself and trigger
                Girard&rsquo;s Paradox. Second, separating logical proofs in <code>Prop</code> from runtime data in{' '}
                <code>Type</code> unlocks <strong>proof erasure</strong>: an array lookup{' '}
                <code>get (a : Array α) (i : Nat) (h : i &lt; a.size) : α</code> enforces bounds safety statically, yet
                compiles down to a bare <code>(a, i)</code> access with zero proof object allocated and zero runtime
                branch overhead.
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
                In 1968, Nicolaas Govert de Bruijn designed <strong>Automath</strong> around a radical software
                engineering principle: <em>you do not need to trust the prover, only the checker</em>. Writing a
                powerful proof search engine requires hundreds of thousands of lines of heuristics, caches, macro
                expanders, rewriting tables, and external solvers—and large heuristic codebases inevitably contain bugs.
                Instead of trying to verify the entire prover, a De Bruijn architecture forces every frontend tool to
                emit a self-contained, explicit proof term in the Calculus of Inductive Constructions (CIC).
              </p>
              <p>
                That term is then handed to a tiny, deterministic <strong>kernel</strong>—roughly 5,000 to 15,000 lines
                of code—whose only job is to check typing rules (<code>Γ ⊢ t : Goal</code>), strict positivity,
                termination, and universe consistency. If Lean 4&rsquo;s 200,000-line elaborator, its <code>simp</code>{' '}
                rewriter, or an LLM suggestion suffers a bug, the worst possible outcome is a loud kernel rejection
                error, never a silently forged theorem.
              </p>
              <Callout kind="invariant" title="Independent External Kernel Checkers (lean4checker, coqchk)">
                Because proof terms are exported as serialized declarations, Lean 4 and Rocq even support running{' '}
                <strong>independent secondary kernels</strong> (<code>lean4checker</code>, <code>coqchk</code>, or{' '}
                <code>nanoda</code>) in CI to guard against bugs in the primary C++ or OCaml kernel itself!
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
          title: 'Diagnostic Check: Dependent Types, Prop Erasure & De Bruijn TCB',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Prop enables zero-overhead proof erasure, Π/Σ unify specifications with types, and the De Bruijn TCB means untrusted tactics cannot forge proofs past the small kernel.',
          visual: (
            <CheckQuestion
              scenario="A verified array parser in Lean 4 defines readU32 (buf : ByteArray) (off : Nat) (h : off + 4 ≤ buf.size) : UInt32 and uses an untrusted custom tactic macro to discharge h at 200 call sites."
              prompt="Which two properties hold of the compiled executable and its soundness guarantee?"
              options={[
                {
                  id: 'a',
                  label: 'The proof h in Prop is erased at compilation (zero runtime cost), AND a bug in the custom tactic macro cannot introduce an unsound proof because the Lean kernel type-checks the elaborated term',
                  detail: 'Prop irrelevance allows erasure, while the De Bruijn criterion keeps tactics outside the TCB.',
                },
                {
                  id: 'b',
                  label: 'Because h is erased at runtime, the Lean kernel also skips checking h during compilation',
                  detail: 'Erasure happens AFTER kernel type-checking; every call site still has its proof term verified statically.',
                },
                {
                  id: 'c',
                  label: 'Every custom tactic macro automatically becomes part of the Trusted Computing Base (TCB)',
                  detail: 'Tactics produce proof terms checked by the kernel, keeping macros outside the TCB.',
                },
                {
                  id: 'd',
                  label: 'Adding Type : Type would make readU32 faster without affecting logical consistency',
                  detail: 'Type : Type enables Girard’s paradox, allowing proofs of False and destroying consistency.',
                },
              ]}
              correctId="a"
              explanation="Lean 4 checks every elaborated proof term h : off + 4 ≤ buf.size inside the deterministic kernel before code generation (De Bruijn Criterion: buggy tactics fail at kernel check time). Afterward, because off + 4 ≤ buf.size lives in Prop, code generation erases h completely so readU32 compiles to a direct bounds-check-free memory read."
            />
          ),
          notes: (
            <>
              <p>
                Notice the strict ordering between verification and optimization: the kernel <em>always</em> checks
                every single call site&rsquo;s proof term <code>h : off + 4 ≤ buf.size</code> first, and code
                generation erases <code>Prop</code> arguments only after type-checking succeeds. That separation is
                why a buggy custom tactic macro can never slip an unchecked memory read into the final binary.
              </p>
              <p>
                There is one subtle rule that keeps erasure sound: Lean 4 forbids arbitrary <em>large elimination</em>{' '}
                from <code>Prop</code> into <code>Type</code> (except for single-constructor subsingletons like{' '}
                <code>Eq</code>). If runtime code were allowed to inspect which branch of an erased proof succeeded,
                deleting the proof at compile time would break execution.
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
        'Contrast direct term-mode proof construction against backward tactic metaprogramming (simp, Aesop, Ltac2), inspect structural termination & strict-positivity guards, and trace verified extraction to C, Rust, and native executables.',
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
            'Tactics (simp, Aesop, omega, Ltac2) interactively synthesize proof terms via metaprograms; meanwhile, the kernel enforces structural/well-founded termination and strict positivity so False stays uninhabited.',
          visual: (
            <CodeWalkthrough
              title="Lean 4: Direct Term Proofs vs. Tactic Automation & Structural Recursion"
              filename="term_tactic_vec.lean"
              language="rust"
              code={LEAN_TERM_VS_TACTIC}
              steps={[
                {
                  title: 'Term Mode Pattern Matching (match xs)',
                  lines: [2, 3, 4, 5],
                  tag: 'Term Mode',
                  explanation:
                    'You can write proofs directly as dependent pattern-matching functions—using by ... locally only where small tactic bursts (simp) save boilerplate.',
                },
                {
                  title: 'Backward Tactic Elaboration',
                  lines: [6, 7],
                  tag: 'Tactic Mode',
                  explanation:
                    'Lean 4’s elaborator translates simp [...] into explicit Eq.trans / congrArg proof terms in CIC, then submits the pure term to the kernel.',
                },
                {
                  title: 'Indexed Inductive Family (Vec α n)',
                  lines: [10, 11, 12],
                  tag: 'Dependent Family',
                  explanation:
                    'Vec α n enforces strict positivity: Vec only appears as a return type or positive constructor argument, preventing diagonalization paradoxes.',
                },
                {
                  title: 'Kernel Structural Termination Check',
                  lines: [14, 15, 16],
                  tag: 'Totality',
                  explanation:
                    'In revLen, recursive call revLen xs operates on a strict structural subterm of .cons _ xs. Non-terminating recursion is rejected so False cannot be inhabited via infinite loops!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In day-to-day proof engineering, you blend two styles fluidly. <strong>Term mode</strong> treats proofs
                just like typed functional programs: you match on inputs, apply helper lemmas directly, and compose
                explicit proof objects that read cleanly and remain resilient to refactoring. <strong>Tactic mode</strong>{' '}
                (entered via <code>by</code> in Lean 4 or <code>Proof.</code> in Rocq) works backward from the goal:
                you invoke automated metaprograms that transform the proof state until zero subgoals remain, and the
                elaborator compiles the finished script into a plain CIC term for the kernel.
              </p>
              <p>
                Comparing the two flagship ecosystems highlights their design philosophies. <strong>Lean 4</strong>{' '}
                (Moura &amp; Ullrich, CADE 2021) is self-hosted in Lean itself—its macro hygiene, <code>simp</code>{' '}
                term-rewriting engine, <code>omega</code> (Presburger integer arithmetic), and <strong>Aesop</strong>{' '}
                (best-first tableau search, CPP 2023) run as fast compiled native metaprograms. <strong>Rocq</strong>{' '}
                (formerly Coq) pairs a battle-tested OCaml kernel with typed <strong>Ltac2</strong> and{' '}
                <strong>Ssreflect</strong> tactics alongside decades of mature verified systems libraries.
              </p>
              <Callout kind="pitfall" title="Why Strict Positivity Rejects (Bad → False) → Bad">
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
            'Extraction removes Prop proofs and lowers verified functional models to C (CompCert, KaRaMeL), Rust/C (Fiat-Crypto, Aeneas), or Lean 4’s native Perceus reference-counted C runtime.',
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
                A formal proof living inside a theorem prover only protects users once its verified behavior reaches
                shipping machine code. <strong>Verified code extraction</strong> bridges that gap by stripping away
                every <code>Prop</code> argument and translating the remaining computational <code>Type</code> terms
                into mainstream systems languages. In the Rocq ecosystem, extraction targets OCaml and Haskell out of
                the box, while specialized pipelines such as Fiat-Crypto and Bedrock2 emit dependency-free C, Rust, or
                Go with no garbage collector. In the F* ecosystem, the KaRaMeL compiler lowers <code>Low*</code> into
                readable, constant-time C deployed directly inside browsers and TLS libraries.
              </p>
              <p>
                Lean 4 takes a unified path: it is itself a compiled programming language backed by C code generation
                and <strong>Perceus reference counting</strong>, which reuses heap buffers in place whenever an
                object&rsquo;s reference count is one. Always remember the <strong>extraction TCB caveat</strong>: the
                translator and downstream compiler (<code>gcc</code>, <code>clang</code>, or <code>rustc</code>) sit in
                your deployment TCB unless you verify the compiler itself (<code>CompCert</code>) or target verified
                machine-code emission (<code>CakeML</code>).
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
            'Total type theory forbids non-terminating loops and negative inductive occurrences because both allow constructing an inhabitant of False.',
          visual: (
            <CheckQuestion
              scenario="A developer wants to turn off Lean 4’s termination checker with partial def on a helper lemma inside a security proof, reasoning 'the function always halts on valid inputs anyway.'"
              prompt="Why does Lean 4 strictly forbid partial functions inside Prop theorems (or treating a partial definition as unfolding in the kernel)?"
              options={[
                {
                  id: 'a',
                  label: 'partial functions are opaque in the kernel and cannot prove False because a looping partial def bad : False would otherwise make every theorem trivially true',
                  detail: 'In Lean 4, partial elaborates via an opaque Nonempty axiom (opaque), preventing the kernel from unfolding it or inhabiting False directly.',
                },
                {
                  id: 'b',
                  label: 'Because partial functions always fail to compile to C binaries',
                  detail: 'Lean 4 allows partial for executable runtime code (using an Inhabited witness); it is forbidden from unfolding in logical proofs.',
                },
                {
                  id: 'c',
                  label: 'Because partial disables Prop erasure during extraction',
                  detail: 'Prop erasure applies to all proofs regardless of executable partial definitions.',
                },
                {
                  id: 'd',
                  label: 'Only Rocq requires termination; Lean 4 proves theorems using Turing-complete partial functions',
                  detail: 'Any theorem-proving kernel allowing non-terminating reduction in logic becomes unsound.',
                },
              ]}
              correctId="a"
              explanation="Under Curry–Howard, a proof of False is any terminating expression of type False. If the kernel allowed non-terminating recursion (def loop : False := loop) to unfold or type-check as a logical proof, you could prove 1 = 2 instantly. Lean 4 therefore makes partial definitions opaque (requiring an Inhabited witness, impossible for False) so they compile for execution without ever compromising logical soundness."
            />
          ),
          notes: (
            <>
              <p>
                Under Curry–Howard, soundness depends on <em>totality</em>: every well-typed proof term must reduce to
                a value in finitely many steps. Allowing an unchecked recursive equation like{' '}
                <code>def loop : False := loop</code> into the kernel would immediately inhabit <code>False</code> and
                let you prove <code>1 = 2</code> by contradiction (<em>ex falso quodlibet</em>). That is why Lean 4
                marks <code>partial def</code> as <code>opaque</code> inside the logic while demanding an{' '}
                <code>Inhabited</code> return type (which <code>False</code> lacks) so it can still compile ordinary
                executable code safely.
              </p>
              <p>
                Whenever a function genuinely terminates for non-structural reasons—such as Euclidean GCD, Quicksort,
                or binary search—attach a <code>termination_by</code> clause with a decreasing well-founded measure so
                the kernel verifies totality explicitly.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
