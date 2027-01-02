import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ChurchEncodingsSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Church encodings of Booleans, Pairs, and Numerals using pure lambda abstractions"
    >
      {/* Box 1: Booleans */}
      <rect x="12" y="10" width="256" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Church Booleans (Selectors)
      </text>
      <text x="26" y="48" fontSize="9.2" fill="var(--text-muted)">
        Data IS control flow: pick branch 1 or 2
      </text>
      <rect x="24" y="60" width="232" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="36" y="79" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        true  := λt. λf. t
      </text>
      <text x="36" y="96" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        false := λt. λf. f
      </text>
      <text x="36" y="111" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        if b then x else y := (b x y)
      </text>
      <rect x="24" y="128" width="232" height="74" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="36" y="147" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        and := λp. λq. p q false
      </text>
      <text x="36" y="166" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        true 10 20 → (λf. 10) 20 → 10
      </text>
      <text x="36" y="185" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        false 10 20 → (λf. f) 20 → 20
      </text>

      {/* Box 2: Pairs */}
      <rect x="282" y="10" width="256" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="296" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Church Pairs (Closures)
      </text>
      <text x="296" y="48" fontSize="9.2" fill="var(--text-muted)">
        Capture a, b; ask selector f to project
      </text>
      <rect x="294" y="60" width="232" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="306" y="79" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        pair := λa. λb. λf. f a b
      </text>
      <text x="306" y="96" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        fst  := λp. p true
      </text>
      <text x="306" y="111" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        snd  := λp. p false
      </text>
      <rect x="294" y="128" width="232" height="74" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="306" y="147" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        fst (pair 3 7) trace:
      </text>
      <text x="306" y="166" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (λf. f 3 7) true → true 3 7
      </text>
      <text x="306" y="185" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (λt. λf. t) 3 7 → 3 ✓
      </text>

      {/* Box 3: Numerals */}
      <rect x="552" y="10" width="256" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="566" y="32" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. Church Numerals (Iterators)
      </text>
      <text x="566" y="48" fontSize="9.2" fill="var(--text-muted)">
        Number n = apply f to x exactly n times
      </text>
      <rect x="564" y="60" width="232" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="576" y="79" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        c0 := λf. λx. x
      </text>
      <text x="576" y="96" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        c2 := λf. λx. f (f x)
      </text>
      <text x="576" y="111" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        succ := λn. λf. λx. f (n f x)
      </text>
      <rect x="564" y="128" width="232" height="74" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="576" y="147" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        add m n := λf. λx. m f (n f x)
      </text>
      <text x="576" y="166" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        mul m n := λf. m (n f)
      </text>
      <text x="576" y="185" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        c2 (+1) 0 → (+1)((+1) 0) = 2 ✓
      </text>
    </svg>
  );
}

function OmegaCpoKleeneSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Flat integer domain lifted with bottom element versus ascending Kleene chain F^n(bottom) converging to factorial"
    >
      <defs>
        <marker id="cpo-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="cpo-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Flat Domain Z_bot */}
      <rect x="14" y="10" width="320" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Flat Domain ℤ_⊥ (Information Order ⊑)
      </text>
      <text x="28" y="48" fontSize="9.2" fill="var(--text-muted)">
        ⊥ = non-termination; all concrete ints are incomparable
      </text>

      {/* Values row */}
      <rect x="34" y="70" width="46" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="57" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0</text>
      <rect x="96" y="70" width="46" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="119" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">1</text>
      <rect x="158" y="70" width="46" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="181" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">2</text>
      <rect x="220" y="70" width="46" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="243" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">−1</text>
      <text x="292" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">…</text>

      {/* Lines from bottom */}
      <line x1="174" y1="146" x2="57" y2="102" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#cpo-arr-acc)" />
      <line x1="174" y1="146" x2="119" y2="102" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#cpo-arr-acc)" />
      <line x1="174" y1="146" x2="181" y2="102" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#cpo-arr-acc)" />
      <line x1="174" y1="146" x2="243" y2="102" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#cpo-arr-acc)" />

      {/* Bottom element */}
      <rect x="124" y="148" width="100" height="30" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="174" y="167" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ⊥ (diverges)
      </text>
      <text x="174" y="202" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ⊥ ⊑ n for all n ∈ ℤ; 1 ⋢ 2 and 2 ⋢ 1
      </text>

      {/* Right: Kleene Chain in [N_bot -> N_bot] */}
      <rect x="350" y="10" width="456" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="364" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Kleene ω-Chain in Function Space [ℕ_⊥ → ℕ_⊥]
      </text>
      <text x="364" y="48" fontSize="9.2" fill="var(--text-muted)">
        f ⊑ g iff graph(f) ⊆ graph(g): each Fⁿ(⊥) extends domain by +1
      </text>

      <rect x="364" y="62" width="198" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="376" y="83" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        F⁰(⊥) = ∅ (all ↦ ⊥)
      </text>

      <rect x="364" y="104" width="198" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="376" y="125" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        F¹(⊥) = &#123;0 ↦ 1&#125;
      </text>

      <rect x="364" y="146" width="198" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="376" y="167" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        F²(⊥) = &#123;0↦1, 1↦1&#125;
      </text>

      <rect x="594" y="62" width="198" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="604" y="83" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        F³(⊥) = &#123;0↦1, 1↦1, 2↦2&#125;
      </text>

      <rect x="594" y="104" width="198" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="604" y="125" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        F⁴(⊥) = &#123;0↦1, 1↦1, 2↦2, 3↦6&#125;
      </text>

      <line x1="564" y1="163" x2="592" y2="163" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cpo-arr-ok)" />
      <rect x="594" y="146" width="198" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="606" y="167" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⊔ Fⁿ(⊥) = total fact!
      </text>

      <text x="578" y="202" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Kleene Theorem: Scott-continuous F ⇒ lfp(F) = ⊔ₙ Fⁿ(⊥)
      </text>
    </svg>
  );
}

export const churchEncodingsAndFixpointCombinatorsTopic: Topic = {
  id: 'church-encodings-and-fixpoint-combinators',
  number: '3.1',
  title: 'Church Encodings, Fixed-Point Combinators & ω-CPO Domain Theory',
  summary:
    'Represent Booleans, Pairs, and Numerals in pure λ-calculus, derive the CBN Y and CBV Z fixed-point combinators, and construct least fixed points via ω-CPOs, Scott continuity, and Kleene / Knaster–Tarski theorems.',
  status: 'ready',
  sections: [
    {
      id: 'church-encodings-yz-combinators',
      number: '3.1.1',
      title: 'Church Encodings & Self-Application Y / Z Fixed-Point Combinators',
      depth: 'concept',
      summary:
        'Encode data structures and arithmetic solely as higher-order functions, and implement recursion without built-in letrec using Y (Call-by-Name) and Z (Call-by-Value).',
      prerequisites: [
        'Chapter 2: Small-Step Operational Semantics & λ-Calculus (plsem-01-semantics)',
        'α/β-reduction and capture-avoiding substitution',
      ],
      terms: [
        'Church Encoding',
        'Church Numeral',
        'Fixed-Point Combinator (Y)',
        'Call-by-Value Z Combinator',
        'Self-Application (Ω)',
      ],
      slides: [
        {
          id: 'church-booleans-pairs-numerals',
          title: 'Church Encodings: Booleans, Pairs & Numerals in Pure λ-Calculus',
          subtitle: 'Why an untyped language with only functions (λx. e) is already Turing-complete',
          tag: 'Concept · Data as Functions',
          fragments: 2,
          takeaway:
            'Church encodings represent values by their elimination principle: a Boolean is a 2-branch selector, a Pair is a closed-over continuation receiver, and a Numeral n is an n-fold iterator.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Start Here · Vocabulary Primer (Why Pure Functions Suffice)
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  In Chapter 2, λ-calculus had only variables, functions (<code>λx. e</code>), and calls. A{' '}
                  <strong>Church encoding</strong> represents data (booleans, pairs, numbers) purely as functions that
                  choose or repeat callbacks. A language is <strong>Turing-complete</strong> if it can express any
                  computable algorithm (including unbounded loops). <strong>Denotational semantics</strong> (later in
                  this chapter) assigns every expression a mathematical meaning directly—using <strong>bottom</strong>{' '}
                  (<MathFormula tex="\bot" />) to represent non-termination!
                </p>
              </div>
              <ChurchEncodingsSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Hand Trace: succ c1 = c2</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Given <MathFormula tex="c_1 = \lambda f.\,\lambda x.\; f\,x" /> and{' '}
                      <MathFormula tex="\text{succ} = \lambda n.\,\lambda f.\,\lambda x.\; f\,(n\,f\,x)" />: substituting{' '}
                      <MathFormula tex="n \mapsto c_1" /> gives{' '}
                      <MathFormula tex="\lambda f.\,\lambda x.\; f\,((\lambda g.\,\lambda y.\; g\,y)\,f\,x) \to_\beta^* \lambda f.\,\lambda x.\; f\,(f\,x) = c_2" />
                      .
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Cost Trap: Predecessor Takes O(n) Time
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Addition <MathFormula tex="\text{add}\,m\,n" /> runs in <MathFormula tex="O(1)" /> closures, but{' '}
                      <strong>predecessor</strong> (<code>pred c_n</code>) must step a Church pair{' '}
                      <code>(0, 0) → (1, 0) → … → (n, n−1)</code> and extract <code>snd</code>—taking{' '}
                      <MathFormula tex="\Theta(n)" /> steps! That is why real runtimes supply primitive integers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Alonzo Church (1936) showed that a tiny calculus containing <em>only</em> variables, single-argument
                functions <MathFormula tex="\lambda x.\; e" />, and application <MathFormula tex="e_1\,e_2" /> needs no
                built-in integers, booleans, or structs. Every piece of data is encoded by <strong>what you do with it</strong>{' '}
                (its fold/eliminator):
              </p>
              <ul>
                <li>
                  <strong>Booleans:</strong> <code>true</code> returns its first argument; <code>false</code> returns
                  its second argument. So <code>if b then t else f</code> is literally <code>b t f</code>!
                </li>
                <li>
                  <strong>Pairs:</strong> <code>pair a b</code> returns a function waiting for a 2-arg callback{' '}
                  <code>f</code>, then calls <code>f a b</code>. Notice how this is identical to object-oriented
                  closures capturing private fields <code>a, b</code>!
                </li>
                <li>
                  <strong>Numerals:</strong> <MathFormula tex="c_n = \lambda f.\,\lambda x.\; f^n(x)" /> is a bounded{' '}
                  <code>for</code> loop executing <code>f</code> exactly <code>n</code> times starting from <code>x</code>.
                </li>
              </ul>
            </>
          ),
          terms: ['Church Encoding', 'Church Numeral'],
          references: [
            {
              label: 'The Calculi of Lambda-Conversion',
              authors: 'Church, A.',
              venue: 'Annals of Mathematics Studies, No. 6, Princeton University Press',
              year: 1941,
            },
          ],
        },
        {
          id: 'y-and-z-fixpoint-combinators',
          title: 'Recursion Without letrec: The Y and Call-by-Value Z Combinators',
          subtitle: 'How self-application M M manufactures unbounded loops—and why strict languages need η-expansion',
          tag: 'Concept · Fixed-Point Combinators',
          fragments: 0,
          takeaway:
            'Curry’s Y = λf. (λx. f (x x)) (λx. f (x x)) satisfies Y F =β F (Y F) under Call-by-Name, while strict Call-by-Value requires η-expanding (x x) into Z = λf. (λx. f (λv. x x v)) (λx. f (λv. x x v)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Deriving Fixed Points: Y F = F (Y F) vs. CBV Divergence"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Non-Terminating Self-Application Core (Ω)',
                    tex: '\\Omega \\;=\\; (\\lambda x.\\; x\\,x)\\,(\\lambda x.\\; x\\,x) \\;\\longrightarrow_\\beta\\; (\\lambda x.\\; x\\,x)\\,(\\lambda x.\\; x\\,x) \\;=\\; \\Omega',
                    note: 'Duplicating the argument (x x) regenerates an identical redex forever—giving us the engine of unbounded recursion.',
                  },
                  {
                    label: '2. Curry’s Y Combinator (Call-by-Name / Lazy)',
                    tex: 'Y \\;=\\; \\lambda f.\\; (\\lambda x.\\; f\\,(x\\,x))\\,(\\lambda x.\\; f\\,(x\\,x)) \\quad\\implies\\quad Y\\,F \\;\\longrightarrow_\\beta\\; F\\,(M_F\\,M_F) \\;=\\; F\\,(Y\\,F)',
                    note: 'Where M_F = λx. F (x x). Under Call-by-Name, F receives (M_F M_F) unevaluated and only forces it if the base case is false!',
                  },
                  {
                    label: '3. Why Y Explodes Under Call-by-Value (Strict)',
                    tex: 'Y\\,F \\;\\longrightarrow_\\beta\\; F\\,(M_F\\,M_F) \\;\\longrightarrow_\\beta\\; F\\,(F\\,(M_F\\,M_F)) \\;\\longrightarrow_\\beta\\; \\dots \\;\\text{(stack overflow!)}',
                    note: 'In OCaml, JS, or Python, evaluating an application F arg eagerly reduces arg = (M_F M_F) first, never reaching F’s body.',
                  },
                  {
                    label: '4. Plotkin’s Call-by-Value Z Combinator (η-Thunked)',
                    tex: 'Z \\;=\\; \\lambda f.\\; (\\lambda x.\\; f\\,(\\lambda v.\\; x\\,x\\,v))\\,(\\lambda x.\\; f\\,(\\lambda v.\\; x\\,x\\,v))',
                    note: 'Wrapping (x x) inside λv. x x v creates a lambda VALUE immediately! Self-application waits until F calls f(n−1).',
                  },
                ]}
              />

              <StateTrace
                title="CBV Trace of (Z factStep 2) where factStep = λf. λn. if n==0 then 1 else n * f(n−1)"
                columns={['Step', 'Current Expression', 'Why It Progresses']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Apply Z to factStep; self-application produces value (λv. N N v) instead of looping.',
                    state: {
                      Expr: 'Z factStep 2',
                      Self_Arg: 'N = λx. factStep (λv. x x v)',
                      Thunk: 'λv. N N v (already a Value!)',
                    },
                  },
                  {
                    label: 'n = 2',
                    summary: 'factStep receives f = (λv. N N v) and n = 2; takes else branch: 2 * f(1).',
                    state: {
                      Expr: '2 * ((λv. N N v) 1)',
                      Self_Arg: 'v ↦ 1',
                      Thunk: 'Forces N N 1 only now!',
                    },
                  },
                  {
                    label: 'n = 1',
                    summary: 'N N 1 reduces to factStep (λv. N N v) 1 → 1 * ((λv. N N v) 0).',
                    state: {
                      Expr: '2 * (1 * ((λv. N N v) 0))',
                      Self_Arg: 'v ↦ 0',
                      Thunk: 'Forces N N 0',
                    },
                  },
                  {
                    label: 'Base',
                    summary: 'At n = 0, if 0==0 returns 1 WITHOUT invoking f. Multiplication unwinds to 2.',
                    status: 'ok',
                    state: {
                      Expr: '2 * (1 * 1) = 2',
                      Self_Arg: 'done',
                      Thunk: 'not forced ✓',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Every recursive definition <code>fact(n) = if n == 0 then 1 else n * fact(n - 1)</code> is really an{' '}
                <strong>equation</strong> <MathFormula tex="f = F(f)" />, where the non-recursive wrapper{' '}
                <MathFormula tex="F = \lambda f.\,\lambda n.\; \dots" /> takes &quot;the recursive function to call next&quot;
                as an ordinary parameter <MathFormula tex="f" />. A fixed-point combinator is simply a higher-order
                function that solves <MathFormula tex="f = F(f)" />!
              </p>
              <Callout kind="pitfall" title="Anonymous Functions Can't Name Themselves—Except via Z">
                Try pasting <code>const Z = f =&gt; (x =&gt; f(v =&gt; x(x)(v)))(x =&gt; f(v =&gt; x(x)(v)))</code> into
                JavaScript or TypeScript: you can write full recursion using <em>only</em> arrow functions, with zero{' '}
                <code>function</code> names or <code>let rec</code>! Notice, however, that strongly typed Hindley–Milner
                and System F <strong>reject</strong> <code>x(x)</code> due to the occurs check (Chapter 4)—which is why
                typed languages require either an explicit <code>fix : (τ → τ) → τ</code> primitive or recursive types (Chapter 5).
              </Callout>
            </>
          ),
          terms: ['Fixed-Point Combinator (Y)', 'Call-by-Value Z Combinator', 'Self-Application (Ω)'],
          references: [
            {
              label: 'Call-by-name, call-by-value and the λ-calculus',
              authors: 'Plotkin, G. D.',
              venue: 'Theoretical Computer Science, 1(2), pp. 125–159',
              year: 1975,
            },
          ],
        },
        {
          id: 'check-church-yz',
          title: 'Diagnostic Check: Church Encodings & Y vs. Z Combinators',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          takeaway:
            'Under Call-by-Value, Curry’s Y combinator diverges eagerly on (x x), whereas Plotkin’s Z combinator suspends self-application behind a λv abstraction.',
          visual: (
            <CheckQuestion
              scenario="You translate a recursive factorial function using Curry’s Y = λf. (λx. f (x x)) (λx. f (x x)) into a strict Call-by-Value interpreter (like JavaScript or OCaml without lazy thunks)."
              prompt="What happens at runtime when you invoke (Y factStep) 3, and how does Z fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Y factStep 3 returns 6, because CBV skips unused arguments',
                  detail: 'Strict evaluation only forces arguments inside the else branch.',
                },
                {
                  id: 'b',
                  label: 'Y factStep hits infinite recursion immediately; Z wraps (x x) in λv. x x v so it is a value',
                  detail: 'CBV must evaluate (x x) before entering factStep, whereas λv. x x v is already a value.',
                },
                {
                  id: 'c',
                  label: 'Both Y and Z terminate with 6, but Z uses half as many β-steps',
                  detail: 'η-expansion caches recursive calls automatically.',
                },
                {
                  id: 'd',
                  label: 'Z diverges too unless you Church-encode the integer 3 first',
                  detail: 'Primitive integers break self-application.',
                },
              ]}
              correctId="b"
              explanation="In Call-by-Value, reducing (λx. F (x x)) (λx. F (x x)) yields F (M M). Before calling F, CBV demands evaluating the argument (M M) to a value—which steps to F (M M) again forever! Replacing (x x) with (λv. x x v) turns the recursive handle into an irreducible lambda value, deferring self-application until F actually calls f(n−1)."
            />
          ),
          notes: (
            <>
              <p>
                Notice that in lazy languages like Haskell, <code>fix f = let x = f x in x</code> works directly without{' '}
                <code>λv</code> because arguments are thunks by default (Call-by-Need).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'omega-cpo-kleene-knaster-tarski',
      number: '3.1.2',
      title: 'ω-CPOs, Scott Continuity & Kleene / Knaster–Tarski Fixed-Point Theorems',
      depth: 'mechanism',
      summary:
        'Why naive set theory cannot model untyped λ-calculus (Cantor’s theorem), and how ω-complete partial orders, bottom ⊥, Scott continuity, and Kleene / Knaster–Tarski theorems guarantee unique least fixed points.',
      prerequisites: ['Section 3.1.1 (Y and Z Fixed-Point Combinators)', 'Basic set theory & partial orders'],
      terms: [
        'Partial Order (poset)',
        'ω-Complete Partial Order (ω-CPO)',
        'Bottom Element (⊥)',
        'Scott Continuity',
        'Kleene Fixed-Point Theorem',
        'Knaster–Tarski Theorem',
      ],
      slides: [
        {
          id: 'cantor-paradox-and-omega-cpos',
          title: 'From Cantor’s Cardinality Wall to ω-CPOs with Bottom ⊥',
          subtitle: 'Replacing raw sets with partially ordered approximations of computation',
          tag: 'Mechanism · Domain Foundations',
          fragments: 2,
          takeaway:
            'No nontrivial set D satisfies D ≅ (D → D) by Cantor’s theorem (|2^D| > |D|); Domain Theory restores solutions by ordering elements by information content (⊑) and admitting only continuous functions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OmegaCpoKleeneSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Partial Order &amp; ω-Chain Completeness
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A poset <MathFormula tex="(D, \sqsubseteq)" /> is reflexive, antisymmetric, and transitive. It is a{' '}
                      <strong>pointed <MathFormula tex="\omega" />-CPO</strong> if: (a) it has a least element{' '}
                      <MathFormula tex="\bot" /> (non-termination / &quot;zero information&quot;), and (b) every ascending
                      countable chain <MathFormula tex="d_0 \sqsubseteq d_1 \sqsubseteq d_2 \sqsubseteq \dots" /> has a{' '}
                      <strong>least upper bound (supremum)</strong> <MathFormula tex="\bigsqcup_{n \ge 0} d_n \in D" />.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Information Order ≠ Numeric Order!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Watch out: <MathFormula tex="1 \sqsubseteq 2" /> is <strong>FALSE</strong> in{' '}
                      <MathFormula tex="\mathbb{Z}_\bot" />! The symbol <MathFormula tex="\sqsubseteq" /> means{' '}
                      <em>&quot;is less defined than or approximates&quot;</em>, never arithmetic <MathFormula tex="\le" />.
                      Only <MathFormula tex="\bot \sqsubseteq n" /> and <MathFormula tex="n \sqsubseteq n" /> hold on flat
                      values; on functions, <MathFormula tex="f \sqsubseteq g \iff \forall x.\; f(x) \sqsubseteq g(x)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you try to give a mathematical meaning <MathFormula tex="\llbracket e \rrbracket \in D" /> to
                untyped <MathFormula tex="\lambda" />-terms. Since every term can be applied to every other term (like{' '}
                <code>x x</code>), you need an isomorphism <MathFormula tex="D \cong (D \to D)" />. In plain set theory,
                if <MathFormula tex="|D| \ge 2" />, then <MathFormula tex="|D \to D| = |D|^{|D|} > |D|" /> by{' '}
                <strong>Cantor’s theorem</strong>—so no such set exists!
              </p>
              <p>
                Dana Scott (1969) solved this by replacing sets with <strong>domains</strong> (<MathFormula tex="\omega" />
                -CPOs) and restricting <MathFormula tex="D \to D" /> to <em>computable / Scott-continuous</em> maps. An
                infinite computation is not &quot;missing&quot;; it is the supremum of its finite prefixes!
              </p>
            </>
          ),
          terms: ['Partial Order (poset)', 'ω-Complete Partial Order (ω-CPO)', 'Bottom Element (⊥)'],
          references: [
            {
              label: 'A Type-Theoretical Alternative to ISWIM, CUCH, OWHY',
              authors: 'Scott, D. S.',
              venue: 'Oxford Memo (published Theoretical Computer Science 121, 1993)',
              year: 1969,
            },
          ],
        },
        {
          id: 'scott-continuity-kleene-knaster-tarski',
          title: 'Scott Continuity, Kleene’s Constructive Chain & Knaster–Tarski',
          subtitle: 'Two canonical fixed-point theorems that prove recursive definitions always have a canonical solution',
          tag: 'Mechanism · Fixed-Point Theorems',
          fragments: 0,
          takeaway:
            'Monotonicity guarantees a fixed point exists on complete lattices (Knaster–Tarski); Scott continuity (preserving suprema of ω-chains) gives the constructive Kleene recipe lfp(F) = ⊔_{n≥0} Fⁿ(⊥).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Monotonicity, Scott Continuity, Kleene & Knaster–Tarski Theorems"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Monotonicity (More Input Info ⇒ ≥ Output Info)',
                    tex: 'd_1 \\sqsubseteq d_2 \\;\\implies\\; f(d_1) \\sqsubseteq f(d_2)',
                    note: 'A computable function cannot "forget" output it already produced when given a better-defined input (e.g., halting-oracle is NOT monotone!).',
                  },
                  {
                    label: '2. Scott Continuity (Finite Outputs Need Only Finite Inputs)',
                    tex: 'f\\!\\left(\\bigsqcup_{n=0}^{\\infty} d_n\\right) \\;=\\; \\bigsqcup_{n=0}^{\\infty} f(d_n) \\quad \\text{for every } \\omega\\text{-chain } d_0 \\sqsubseteq d_1 \\sqsubseteq \\dots',
                    note: 'Intuitively: if f terminates on an infinite stream/function, it only inspected a finite prefix d_k of that chain!',
                  },
                  {
                    label: '3. Kleene Fixed-Point Theorem (Pointed ω-CPO + Scott Continuous F)',
                    tex: '\\mathrm{lfp}(F) \\;=\\; \\bigsqcup_{n=0}^{\\infty} F^n(\\bot) \\qquad\\text{Proof: } F\\!\\left(\\bigsqcup_{n\\ge 0} F^n(\\bot)\\right) = \\bigsqcup_{n\\ge 0} F^{n+1}(\\bot) = \\bigsqcup_{n\\ge 0} F^n(\\bot)',
                    note: 'Constructive! Computing F⁰(⊥), F¹(⊥), F²(⊥), … directly mirrors finite recursion unfolding steps. Also least: if F(y)=y, induction gives Fⁿ(⊥) ⊑ y, so ⊔ Fⁿ(⊥) ⊑ y.',
                  },
                  {
                    label: '4. Knaster–Tarski Theorem (Complete Lattice + Monotone F)',
                    tex: '\\mathrm{lfp}(F) \\;=\\; \\bigsqcap \\{\, x \\in L \\mid F(x) \\sqsubseteq x \\,\\}',
                    note: 'Requires NO ω-continuity—only monotonicity on a complete lattice (used for abstract interpretation, dataflow analysis, and coinductive greatest fixed points gfp(F) = ⊔{x | x ⊑ F(x)}!).',
                  },
                ]}
              />

              <Callout kind="invariant" title="Why Least Fixed Point (lfp) Instead of Greatest Fixed Point?">
                Consider the useless recursion <code>loop(n) = loop(n)</code>, whose functional is the identity{' '}
                <MathFormula tex="F(g) = g" />. <em>Every</em> function <MathFormula tex="g" /> satisfies{' '}
                <MathFormula tex="F(g) = g" />! Choosing the <strong>least</strong> fixed point{' '}
                <MathFormula tex="\text{lfp}(F) = \bigsqcup_n F^n(\bot) = \bot" /> correctly captures that{' '}
                <code>loop(n)</code> diverges rather than arbitrarily returning <code>42</code>.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the sharp division of labor between the two famous fixed-point theorems in PL and static analysis:
              </p>
              <ul>
                <li>
                  <strong>Kleene’s Theorem</strong> applies to <em>pointed <MathFormula tex="\omega" />-CPOs</em> (which
                  do <em>not</em> need top elements or binary joins of incompatible outputs like <code>1 ⊔ 2</code>!) and
                  requires <strong>Scott continuity</strong>. It builds <MathFormula tex="\text{lfp}(F)" /> constructively
                  from the bottom up in <MathFormula tex="\omega" /> steps—the mathematical backbone of denotational
                  semantics.
                </li>
                <li>
                  <strong>Knaster–Tarski’s Theorem</strong> applies to <em>complete lattices</em> (every subset has both a
                  join <MathFormula tex="\bigsqcup" /> and a meet <MathFormula tex="\bigsqcap" />) and only requires{' '}
                  <strong>monotonicity</strong> (even chains of transfinite ordinal length work!). Compiler dataflow
                  analyses (liveness, reaching definitions, Rust Polonius origin sets) and coinductive bisimulations rely
                  on Knaster–Tarski.
                </li>
              </ul>
            </>
          ),
          terms: ['Scott Continuity', 'Kleene Fixed-Point Theorem', 'Knaster–Tarski Theorem'],
          references: [
            {
              label: 'A Lattice-Theoretical Fixpoint Theorem and Its Applications',
              authors: 'Tarski, A.',
              venue: 'Pacific Journal of Mathematics, 5(2), pp. 285–309',
              year: 1955,
            },
            {
              label: 'Denotational Semantics: A Methodology for Language Development',
              authors: 'Schmidt, D. A.',
              venue: 'Allyn and Bacon / Kansas State University',
              year: 1986,
            },
          ],
        },
        {
          id: 'check-kleene-continuity',
          title: 'Diagnostic Check: Scott Continuity & Kleene Fixed Points',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          takeaway:
            'Monotonicity forbids halting-oracle behavior; Kleene’s theorem builds lfp(F) = ⊔ Fⁿ(⊥) for Scott-continuous F, picking ⊥ for ungrounded recursion.',
          visual: (
            <CheckQuestion
              scenario="Suppose F(g)(n) = if n == 0 then 1 else g(n − 1) on [ℕ_⊥ → ℕ_⊥], and someone defines a non-monotone functional H(g) = if g(0) == ⊥ then 1 else 0."
              prompt="Which statement accurately describes F and H in an ω-CPO?"
              options={[
                {
                  id: 'a',
                  label: 'H is monotone because both 0 and 1 are flat integers in ℕ_⊥',
                  detail: 'Mapping ⊥ to 1 and defined values to 0 preserves information order.',
                },
                {
                  id: 'b',
                  label: 'F²(⊥)(1) = 1 while F²(⊥)(2) = ⊥; H is NOT monotone because ⊥ ⊑ 5 yet H(λ_.⊥)=1 ⋢ 0=H(λ_.5)',
                  detail: 'Computable functionals cannot turn divergence (⊥) into 1 and then retract to 0 on more info.',
                },
                {
                  id: 'c',
                  label: 'Kleene’s theorem gives F(g) = g the constant function λn. 1 as its least fixed point',
                  detail: 'Least fixed points prefer terminating constants over ⊥.',
                },
                {
                  id: 'd',
                  label: 'Knaster–Tarski requires F to be Scott-continuous even on finite Boolean lattices',
                  detail: 'Monotonicity alone is insufficient on complete lattices.',
                },
              ]}
              correctId="b"
              explanation="For F, F⁰(⊥) = ∅, F¹(⊥) = {0↦1}, and F²(⊥) = {0↦1, 1↦1} (leaving n=2 as ⊥ until F³). Meanwhile H acts like a halting oracle: passing a less-defined input (⊥) yields 1, while passing a more-defined input (5) yields 0, violating monotonicity (1 ⋢ 0 in ℕ_⊥)!"
            />
          ),
          notes: (
            <>
              <p>
                Every non-monotone function is inherently <em>uncomputable</em>: if a program returned <code>1</code> only
                when its input diverged forever, it would solve the Halting Problem!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
