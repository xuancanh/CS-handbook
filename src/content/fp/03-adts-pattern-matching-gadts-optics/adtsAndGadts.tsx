import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function SumProductAlgebraSvg() {
  return (
    <svg
      viewBox="0 0 800 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Visual comparison showing Product type multiplying inhabitant counts and Sum type adding inhabitant counts to make illegal states unrepresentable"
    >
      {/* Left: Product type (AND) */}
      <rect x="20" y="18" width="365" height="198" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="202" y="44" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--danger)">
        Bad: Product of Flags (× Multiplies!)
      </text>
      <rect x="44" y="64" width="317" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="202" y="86" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{ loading: Bool, data: T?, err: E? }'}
      </text>
      <text x="202" y="107" textAnchor="middle" fontSize="11" fill="var(--danger)" fontWeight="600">
        2 × 2 × 2 = 8 possible states!
      </text>
      <rect x="44" y="138" width="317" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="202" y="160" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
        Illegal combos compile cleanly:
      </text>
      <text x="202" y="178" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        loading=true AND data=Ok AND err=Timeout
      </text>
      <text x="202" y="193" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
        5 of 8 states are nonsensical bugs!
      </text>

      {/* Right: Sum type (OR) */}
      <rect x="415" y="18" width="365" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="597" y="44" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ok)">
        Good: Sum Type / ADT (+ Adds!)
      </text>
      <rect x="439" y="64" width="317" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="597" y="86" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Loading | Ready(T) | Failed(E)
      </text>
      <text x="597" y="107" textAnchor="middle" fontSize="11" fill="var(--ok)" fontWeight="600">
        1 + 1 + 1 = 3 exact states!
      </text>
      <rect x="439" y="138" width="317" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="597" y="160" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
        Compiler enforces exhaustive match:
      </text>
      <text x="597" y="178" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        0 illegal states can ever be constructed
      </text>
      <text x="597" y="193" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
        Adding a 4th variant flags every match site!
      </text>
    </svg>
  );
}

export const adtsAndGadtsTopic: Topic = {
  id: 'adts-exhaustiveness-gadts',
  number: '3.1',
  title: 'Algebraic Data Types, Smart Constructors & GADTs',
  summary:
    'Count type inhabitants with sums (+) and products (×), make illegal states unrepresentable using smart constructors, enforce exhaustiveness checking, and encode type-level invariants directly inside GADTs.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp03-adts-primer',
      number: '3.1.1',
      title: 'Sum & Product Types: The Algebra of Data Modeling',
      depth: 'concept',
      summary:
        'Why booleans and nulls multiply bug states — and how tagged unions + exhaustive matching erase whole classes of runtime failures.',
      terms: [
        'Product type',
        'Sum type (tagged union)',
        'Algebraic data type (ADT)',
        'Exhaustiveness checking',
        'Smart constructor',
        'Parse, don\'t validate',
      ],
      slides: [
        {
          id: 'fp03-s1-adt-primer',
          title: 'Why "Algebraic"? Because Types Literally Add and Multiply',
          subtitle: 'Every data model is built from two simple building blocks: AND (product) and OR (sum).',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Product types multiply the number of possible states; sum types add them — letting you carve out only valid states.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Product Type (AND — ×)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    A struct, record, or tuple holding field A <strong>AND</strong> field B. If A has 3 values and B has 2 values,{' '}
                    <code className="mono">(A, B)</code> has <MathFormula tex="3 \times 2 = 6" /> possible values.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Sum Type (OR — +)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    A tagged union / enum holding variant A <strong>OR</strong> variant B (never both). If A has 3 values and B has 2,{' '}
                    <code className="mono">A | B</code> has <MathFormula tex="3 + 2 = 5" /> values.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">Quick Inhabitant Counting Exercise</div>
                  <div className="mono" style={{ fontSize: '0.82rem', lineHeight: 1.6 }}>
                    Unit ()        = 1 value  (algebraic 1)<br />
                    Void / Never   = 0 values (algebraic 0)<br />
                    Bool           = 2 values (1 + 1)<br />
                    Option&lt;Bool&gt;   = 1 + 2 = 3 values  (None | Some(True) | Some(False))<br />
                    Pair&lt;Bool,Bit&gt; = 2 × 2 = 4 values
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Exhaustiveness Checking">
                  When you pattern-match on a sum type, the compiler verifies that <strong>every variant</strong> is handled (using Maranget's
                  decision-tree matrix algorithm). Skip a case, and your build fails at compile time — never as a 3 AM null-pointer crash.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why this idea scales so well across languages: Rust <code className="mono">enum</code>, Haskell{' '}
                <code className="mono">data</code>, OCaml variants, Swift enums, Kotlin <code className="mono">sealed class</code>, and
                TypeScript discriminated unions are all <strong>Algebraic Data Types</strong>.
              </p>
              <p>
                The payoff is not just mathematical neatness — it is <strong>refactoring safety</strong>. Add a new{' '}
                <code className="mono">PendingRetry</code> variant to a payment state machine, recompile, and the compiler hands you an
                exact checklist of every function that must decide how to handle it.
              </p>
            </div>
          ),
        },
        {
          id: 'fp03-s2-illegal-states-svg',
          title: 'Making Illegal States Unrepresentable',
          subtitle: 'Shrink 8 contradictory flag combinations down to the 3 valid domain states.',
          tag: 'Visual Diagram',
          visual: <SumProductAlgebraSvg />,
          notes: (
            <div>
              <p>
                Every frontend and backend codebase has seen the left-hand struct: <code className="mono">isLoading</code>,{' '}
                <code className="mono">data</code>, and <code className="mono">error</code> stored as three independent fields.
                Because product types multiply, you accidentally invented impossible states like "currently loading AND already failed AND
                showing stale user data."
              </p>
              <p>
                Replacing those independent flags with a sum type (<code className="mono">Loading | Ready(T) | Failed(E)</code>)
                physically deletes the 5 broken combinations from memory. You can stop writing defensive{' '}
                <code className="mono">if (loading &amp;&amp; error)</code> checks everywhere because the type makes that state impossible to construct!
              </p>
            </div>
          ),
        },
        {
          id: 'fp03-s3-smart-constructors',
          title: 'Smart Constructors: "Parse, Don\'t Validate"',
          subtitle: 'Hide the raw constructor behind a module boundary so every downstream function trusts the proof.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="NonEmptyList & EmailAddress Smart Constructor (Rust)"
              filename="domain_types.rs"
              language="rust"
              code={`mod domain {
    // Field is PRIVATE: callers outside cannot construct an invalid Email
    pub struct Email(String);

    impl Email {
        // Smart constructor: parses raw String -> Result<Email, ParseErr>
        pub fn parse(raw: &str) -> Result<Self, &'static str> {
            let trimmed = raw.trim();
            if trimmed.contains('@') && trimmed.len() >= 5 {
                Ok(Self(trimmed.to_lowercase()))
            } else {
                Err("invalid email address")
            }
        }
        pub fn as_str(&self) -> &str { &self.0 }
    }
}

// Downstream function needs ZERO re-validation!
fn send_receipt(to: &domain::Email, cents: u64) {
    // Guaranteed by type system: \`to\` was already parsed & normalized.
    println!("Receipt ({}c) -> {}", cents, to.as_str());
}`}
              steps={[
                {
                  title: 'Private representation seals the invariant',
                  lines: [1, 2, 3],
                  tag: 'Newtype',
                  explanation:
                    'Because `Email(String)` has a private inner field, no code outside `mod domain` can write `Email("garbage".into())`.',
                },
                {
                  title: 'Smart constructor returns Result<Self, Err>',
                  lines: [6, 7, 8, 9, 10, 11, 12, 13, 14],
                  tag: 'Parse Once',
                  explanation:
                    'Validation happens once at the system boundary and returns a witness value (Ok(Email)) instead of throwing away the check as a bare boolean.',
                },
                {
                  title: 'Total downstream business logic',
                  lines: [20, 21, 22, 23],
                  tag: 'Zero Checks',
                  explanation:
                    'send_receipt accepts &Email, not &str — impossible to forget to validate at a new call site, and impossible to confuse an email with a username!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Alexis King coined the memorable phrase <strong>"Parse, don't validate."</strong> A validator{' '}
                <code className="mono">isValidEmail(s: string): bool</code> checks a string and then throws away the knowledge — forcing
                every downstream function to guess whether validation already ran. A smart constructor{' '}
                <code className="mono">parseEmail(s: string): Result&lt;Email, Err&gt;</code> captures that proof right inside the return type.
              </p>
            </div>
          ),
        },
        {
          id: 'fp03-s4-gadts',
          title: 'GADTs: Types That Refine Inside Each Pattern-Match Branch',
          subtitle: 'Generalized Algebraic Data Types let each constructor declare its own precise return type.',
          tag: 'Internals & SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Why Ordinary ADTs Fall Short for Typed ASTs
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                  An ordinary enum <code className="mono">Expr&lt;A&gt;</code> must return <code className="mono">Expr&lt;A&gt;</code> from
                  every constructor — so an evaluator can't stop you from building nonsense like <code className="mono">Add(Bool(true), Int(5))</code>!
                </p>
              </div>

              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  GADT Definition: Each Constructor Pins the Type Parameter
                </div>
                <pre className="mono" style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55, overflowX: 'auto' }}>{`data Expr a where
  LitInt  :: Int                        -> Expr Int
  LitBool :: Bool                       -> Expr Bool
  Add     :: Expr Int  -> Expr Int      -> Expr Int
  If      :: Expr Bool -> Expr a -> Expr a -> Expr a

eval :: Expr a -> a
eval (LitInt n)     = n          -- compiler learns: a ~ Int!
eval (LitBool b)    = b          -- compiler learns: a ~ Bool!
eval (Add x y)      = eval x + eval y
eval (If c t e)     = if eval c then eval t else eval e`}</pre>
              </div>

              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Zero Runtime Tag Errors</div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-muted)' }}>
                    <code>eval</code> never returns a wrapper <code>Value</code> enum and never throws "expected Int, got Bool."
                    <code>Add(LitBool True, LitInt 1)</code> fails to compile!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Real-World Uses (2024–2026)</div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-muted)' }}>
                    Typed SQL query builders, OCaml 5 effect/AST compilers, length-indexed tensors, and safe state-machine transition witnesses.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the magic on the right side of the arrows: <code className="mono">LitInt :: Int -&gt; Expr Int</code> returns{' '}
                <code className="mono">Expr Int</code>, NOT generic <code className="mono">Expr a</code>. When you pattern-match on{' '}
                <code className="mono">LitInt n</code> inside <code className="mono">eval :: Expr a -&gt; a</code>, the type checker
                refines the local equation <code className="mono">a = Int</code> for that branch alone — allowing you to return{' '}
                <code className="mono">n</code> directly with zero boxing or casts!
              </p>
            </div>
          ),
        },
        {
          id: 'fp03-s5-check',
          title: 'Retrieval Check: ADT Cardinality & GADTs',
          subtitle: 'Verify inhabitant counting before diving into Lenses and Prisms.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How many distinct values (inhabitants) does the algebraic type (Bool, Option<Bool>) hold?"
              scenario="Given Bool = 2 values, Option<T> = 1 + T"
              options={[
                { id: 'a', label: '5 values — (2 + 3)' },
                { id: 'b', label: '4 values — (2 × 2)' },
                { id: 'c', label: '8 values — (2³)' },
                { id: 'd', label: '6 values — (2 × (1 + 2))' },
              ]}
              correctId="d"
              explanation="Option<Bool> is a sum type with 1 (None) + 2 (Some(True), Some(False)) = 3 inhabitants. Pairing it with Bool forms a product type, multiplying counts: 2 × 3 = 6 distinct values."
            />
          ),
          notes: (
            <div>
              <p>
                Thinking in cardinality (<code className="mono">+</code> and <code className="mono">×</code>) becomes second nature fast:
                every time you check a domain model, ask "how many states can this struct represent vs. how many are actually legal?"
                The smaller the gap between those two numbers, the fewer defensive tests and runtime guards you will ever need.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
