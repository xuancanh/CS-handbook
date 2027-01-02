import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { LspFragileBaseClassLab } from './labs/LspFragileBaseClassLab';

function LspContractSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Visualizing Liskov Substitution Principle precondition weakening and postcondition strengthening"
    >
      {/* Precondition row */}
      <rect x="20" y="20" width="740" height="90" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="40" y="46" fontSize="12" fontWeight="700" fill="var(--text)">
        1. Preconditions (What callers MUST supply) -&gt; Subtype may WEAKEN (accept MORE)
      </text>
      <rect x="40" y="60" width="210" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="145" y="81" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)">
        Base accepts: x &gt; 0
      </text>
      <text x="278" y="82" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        =&gt;
      </text>
      <rect x="306" y="60" width="250" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="431" y="81" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sub accepts: x &gt;= 0 (OK!)
      </text>
      <rect x="576" y="60" width="164" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="658" y="81" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        x &gt; 10 (BREAK!)
      </text>

      {/* Postcondition row */}
      <rect x="20" y="126" width="740" height="90" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="40" y="152" fontSize="12" fontWeight="700" fill="var(--text)">
        2. Postconditions (What method PROMISES back) -&gt; Subtype may STRENGTHEN (guarantee MORE)
      </text>
      <rect x="40" y="166" width="210" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="145" y="187" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)">
        Base returns: y &gt;= 0
      </text>
      <text x="278" y="188" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        &lt;=
      </text>
      <rect x="306" y="166" width="250" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="431" y="187" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sub returns: y &gt; 0 (OK!)
      </text>
      <rect x="576" y="166" width="164" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="658" y="187" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        y or null (BREAK!)
      </text>
    </svg>
  );
}

export const liskovAndBehavioralSubtypingTopic: Topic = {
  id: 'liskov-and-behavioral-subtyping',
  number: '2.2',
  title: 'Formal Liskov Substitution Principle (LSP) & Variance',
  summary:
    'Why mathematical "IS-A" fails for mutable objects, the formal Liskov-Wing behavioral subtyping rules, variance of generics, and modern sealed hierarchies.',
  status: 'ready',
  sections: [
    {
      id: 'ood-s2-4-rect-square',
      number: '2.2.1',
      title: 'Why "IS-A" Lies: Behavioral Subtyping & Rectangle/Square',
      depth: 'concept',
      summary:
        'A subtype is not just a type whose English name sounds like a subset — it must satisfy every behavioral promise callers make against the supertype.',
      terms: ['LSP', 'Behavioral Subtyping', 'Precondition', 'Postcondition'],
      slides: [
        {
          id: 'ood-2-4-1-primer',
          title: 'In Geometry a Square IS a Rectangle — In Mutable Code It Is Not',
          subtitle: 'Why real-world taxonomies mislead software hierarchies',
          tag: 'Motivation & Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">The Broken Test</div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-code)',
                      fontSize: '0.79rem',
                    }}
                  >
{`function resize(r: Rectangle) {
  r.setWidth(5);
  r.setHeight(4);
  assert(r.area() === 20); // FAILS on Square!
}`}
                  </pre>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Square keeps <code>width == height</code>, so <code>setHeight(4)</code> quietly
                    resets width to 4 and returns area <strong>16</strong> instead of <strong>20</strong>!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                  <div className="kv-list">
                    <div>
                      <strong>LSP (Liskov Substitution Principle):</strong> if S is a subtype of T,
                      you can replace any T with an S without breaking caller expectations.
                    </div>
                    <div>
                      <strong>Precondition:</strong> what a caller must ensure before calling a
                      method.
                    </div>
                    <div>
                      <strong>Postcondition:</strong> what a method promises is true when it returns.
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Key Insight: Mutability Changes Subtyping">
                  An <strong>immutable</strong> Square IS a valid subtype of an immutable
                  Rectangle if both only expose <code>width()</code>, <code>height()</code>, and{' '}
                  <code>area()</code>. The violation only appears the instant you add independent{' '}
                  <code>setWidth</code> / <code>setHeight</code> mutators!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think about behavioral subtyping in terms of <strong>surprises</strong>. A caller
              written strictly against the supertype contract should never need an{' '}
              <code>if (obj instanceof Square)</code> check to avoid crashing or getting the wrong
              math. The moment callers have to check the concrete subtype, LSP is already broken.
            </p>
          ),
        },
        {
          id: 'ood-2-4-2-svg',
          title: 'Visualizing Precondition & Postcondition Rules',
          subtitle: 'Require no more; promise no less',
          tag: 'Visual Model',
          visual: <LspContractSvg />,
          notes: (
            <>
              <p>
                Remember the five-word slogan: <strong>require no more, promise no less</strong>.
              </p>
              <p>
                Top row (preconditions): callers built for <code>Base</code> expect to pass any{' '}
                <code>x &gt; 0</code>. If <code>Sub</code> widens acceptance to{' '}
                <code>x &gt;= 0</code>, old callers still work. If <code>Sub</code> tightens the
                requirement to <code>x &gt; 10</code>, a caller passing <code>5</code> suddenly
                throws an unexpected exception!
              </p>
              <p>
                Bottom row (postconditions): callers expect a non-negative number{' '}
                <code>y &gt;= 0</code>. If <code>Sub</code> promises strictly positive{' '}
                <code>y &gt; 0</code>, callers are delighted. If <code>Sub</code> suddenly starts
                returning <code>null</code>, callers crash with NullPointerException.
              </p>
            </>
          ),
        },
        {
          id: 'ood-2-4-3-worked',
          title: 'Hand-Worked Example: PaymentProcessor Contract Check',
          subtitle: 'Checking three candidate subtypes against a base charge(amount) specification',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Base Contract: charge(cents &gt;= 100) -&gt; Receipt (throws TransientError)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Subtype</th>
                    <th>Change vs. Base</th>
                    <th>LSP Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">CryptoProcessor</td>
                    <td>Requires <code>cents &gt;= 5000</code> (minimum $50)</td>
                    <td style={{ color: 'var(--danger)', fontWeight: 600 }}>FAIL (strengthened precondition)</td>
                  </tr>
                  <tr>
                    <td className="mono">InstantCardProcessor</td>
                    <td>Accepts <code>cents &gt;= 1</code>, always returns confirmed <code>Receipt</code></td>
                    <td style={{ color: 'var(--ok)', fontWeight: 600 }}>PASS (weakened pre, stronger post)</td>
                  </tr>
                  <tr>
                    <td className="mono">SandboxProcessor</td>
                    <td>Returns <code>null</code> in dry-run mode instead of <code>Receipt</code></td>
                    <td style={{ color: 'var(--danger)', fontWeight: 600 }}>FAIL (weakened postcondition)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Notice how practical this table is during code review. Every single real-world LSP
              violation looks just like row 1 (an unexpected minimum/restriction) or row 3 (a
              surprise <code>null</code> or unexpected exception type, like throwing{' '}
              <code>UnsupportedOperationException</code> from a subclass method).
            </p>
          ),
        },
        {
          id: 'ood-2-4-4-check',
          title: 'Retrieval Check: Preconditions & Exceptions',
          subtitle: 'Spot which subtype change preserves Liskov substitution',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A base interface Repository.findById(id: string) promises to accept any non-empty string and return User or NotFoundError. Which implementation obeys LSP?"
              options={[
                {
                  id: 'a',
                  label: 'Rejects any ID shorter than 16 characters with IllegalArgumentException.',
                  detail: 'Strengthens the precondition beyond what callers guarantee.',
                },
                {
                  id: 'b',
                  label: 'Accepts any string (even empty, returning NotFoundError) and returns User or NotFoundError.',
                  detail: 'Weakens precondition and matches the exact postcondition.',
                },
                {
                  id: 'c',
                  label: 'Returns null silently when a user is missing instead of NotFoundError.',
                  detail: 'Weakens postcondition — callers are not expecting null.',
                },
                {
                  id: 'd',
                  label: 'Throws a brand-new checked exception DatabaseOfflineError on every call.',
                  detail: 'Violates the expected exception contract for callers.',
                },
              ]}
              correctId="b"
              explanation="Accepting a wider set of inputs (empty string included) weakens the precondition safely, while preserving the promised return/error contract keeps all callers working."
            />
          ),
          notes: (
            <p>
              When designing subtypes, always check all four channels: input preconditions, return
              postconditions, thrown error types, and object invariants.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s2-5-formal-lsp-variance',
      number: '2.2.2',
      title: 'Formal LSP Rules, History Constraint & Variance',
      depth: 'mechanism',
      summary:
        'The Liskov-Wing (1994) formal definition including the History Constraint, plus why mutable generics like List<Dog> cannot be subtypes of List<Animal>.',
      terms: ['History Constraint', 'Contravariance', 'Covariance', 'Invariance'],
      slides: [
        {
          id: 'ood-2-5-1-derivation',
          title: 'Formal Liskov-Wing Behavioral Subtyping Rules',
          subtitle: 'The complete four-part rule set for subtype S <: T',
          tag: 'Formal Theory',
          visual: (
            <Derivation
              title="Liskov & Wing (1994) Substitution Obligations for S <: T"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Contravariant Method Arguments (Preconditions)',
                  tex: '\\forall\\, x:\\; P_T(x) \\implies P_S(x)',
                  note: 'Where P_T and P_S are preconditions on base type T and subtype S. Anything legal for T must be legal for S (S accepts a superset).',
                },
                {
                  label: 'Covariant Method Results (Postconditions)',
                  tex: '\\forall\\, x, y:\\; \\big(P_T(x) \\land Q_S(x, y)\\big) \\implies Q_T(x, y)',
                  note: 'Where Q_S and Q_T are postconditions on S and T. Any output y produced by S must satisfy base contract Q_T (S promises a subset).',
                },
                {
                  label: 'Invariant Preservation',
                  tex: '\\forall\\, s \\in S:\\; I_S(s) \\implies I_T(s)',
                  note: 'Where I_S and I_T are class invariants. Every valid state of subtype S must also be a valid state of supertype T.',
                },
                {
                  label: 'History Constraint (Evolution Rule)',
                  tex: '\\forall\\, s_1 \\to s_2 \\text{ via } S:\\; H_T(s_1, s_2) = \\text{true}',
                  note: 'Where H_T restricts allowed state transitions across time. E.g., if T says a counter only grows monotonically, S may never add a reset() method!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step 4 — the <strong>History Constraint</strong> — is the rule most textbooks skip!
              Even if every single method matches preconditions and postconditions individually,
              adding a new mutator on a subtype (like <code>MutablePoint</code> extending{' '}
              <code>ImmutablePoint</code>) breaks callers that rely on the base object never
              changing over time.
            </p>
          ),
        },
        {
          id: 'ood-2-5-2-variance',
          title: 'Variance Rule: Why Mutable List<Dog> Is NOT a List<Animal>',
          subtitle: 'Connecting LSP directly to generic container type safety',
          tag: 'Type Theory',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Quick Variance Reference (Assuming Dog &lt;: Animal)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Position</th>
                    <th>Variance</th>
                    <th>Example</th>
                    <th>Why Safe?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Function Input / Consumer</td>
                    <td className="mono" style={{ color: 'var(--purple)' }}>Contravariant (flips)</td>
                    <td className="mono">(Animal) -&gt; void &lt;: (Dog) -&gt; void</td>
                    <td>Can handle any Dog because it handles all Animals.</td>
                  </tr>
                  <tr>
                    <td>Return / Read-Only Producer</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>Covariant (same dir)</td>
                    <td className="mono">() -&gt; Dog &lt;: () -&gt; Animal</td>
                    <td>Callers expecting an Animal happily receive a Dog.</td>
                  </tr>
                  <tr>
                    <td>Mutable Container (Read + Write)</td>
                    <td className="mono" style={{ color: 'var(--danger)' }}>Invariant (neither!)</td>
                    <td className="mono">List&lt;Dog&gt; != List&lt;Animal&gt;</td>
                    <td>Allowing aliasing lets someone insert a Cat into a List&lt;Dog&gt;!</td>
                  </tr>
                </tbody>
              </table>
              <MathFormula
                tex="\\text{ReadOnly}\\langle\\text{Dog}\\rangle <: \\text{ReadOnly}\\langle\\text{Animal}\\rangle \\quad\\text{but}\\quad \\text{Mut}\\langle\\text{Dog}\\rangle \\not<: \\text{Mut}\\langle\\text{Animal}\\rangle"
                display
              />
            </div>
          ),
          notes: (
            <p>
              Remember the mnemonic <strong>PECS</strong> (Producer Extends / Covariant, Consumer
              Super / Contravariant). Java arrays were historically covariant (<code>Dog[] &lt;:
              Animal[]</code>) as a workaround before generics — forcing an expensive runtime{' '}
              <code>ArrayStoreException</code> check on every array write!
            </p>
          ),
        },
        {
          id: 'ood-2-5-3-lab',
          title: 'Interactive Lab: Fragile Base Class & LSP Checker',
          subtitle: 'Run both the double-counting addAll trap and the Square/Rectangle violation interactively',
          tag: 'Interactive Lab',
          visual: <LspFragileBaseClassLab />,
          notes: (
            <p>
              Test both tabs! On Tab 1, compare <strong>Subclass Inheritance</strong> (watch{' '}
              <code>getAddCount()</code> jump to 6 for 3 items) against{' '}
              <strong>Composition Wrapper</strong> (exact count of 3). On Tab 2, drag{' '}
              <code>width</code> and <code>height</code> to unequal values and see how the mutable{' '}
              <code>Square</code> silently breaks the caller&apos;s postcondition, whereas immutable
              <code>Shape</code> value types preserve LSP.
            </p>
          ),
        },
        {
          id: 'ood-2-5-4-check',
          title: 'Retrieval Check: Variance & History Constraint',
          subtitle: 'Spot the hidden bug in a covariant mutable list',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Why do modern type systems (Java generics, Rust &mut Vec<T>, Kotlin MutableList<T>) reject passing a List<Dog> where a mutable List<Animal> is expected?"
              options={[
                {
                  id: 'a',
                  label: 'Because Dog objects use more bytes than Animal objects in memory.',
                  detail: 'Reference lists store pointers of identical size.',
                },
                {
                  id: 'b',
                  label: 'Because a function accepting mutable List<Animal> could legally call list.add(new Cat()), corrupting the caller’s List<Dog>.',
                  detail: 'Mutable containers are both producers and consumers, so they must be invariant.',
                },
                {
                  id: 'c',
                  label: 'Because generics cannot support polymorphism on any read-only interface either.',
                  detail: 'Read-only producers like IEnumerable<out T> are safely covariant.',
                },
                {
                  id: 'd',
                  label: 'Because Dog is not allowed to implement Animal methods in generics.',
                  detail: 'Subtyping holds between Dog and Animal, just not across mutable List<T>.',
                },
              ]}
              correctId="b"
              explanation="Mutable containers are invariant: treating List<Dog> as List<Animal> breaks type safety the instant someone writes a Cat into the aliased list."
            />
          ),
          notes: (
            <p>
              Notice how cleanly this connects back to Chapter 1: <em>read-only</em> interfaces
              remove the write side-door, making covariance safe again (just like Kotlin{' '}
              <code>List&lt;out T&gt;</code> and C# <code>IEnumerable&lt;out T&gt;</code>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s2-6-modern-lsp-sota',
      number: '2.2.3',
      title: 'Sealed Hierarchies, ADTs & Staff Production Triage',
      depth: 'sota',
      summary:
        'Using closed algebraic data types (sealed classes, Rust enums) when you have a fixed set of variants, plus fixing classic UnsupportedOperationException bugs.',
      terms: ['Sealed Class', 'Algebraic Data Type', 'Exhaustive Match', 'ISP/LSP Fix'],
      slides: [
        {
          id: 'ood-2-6-1-sota',
          title: '2024–2026 SOTA: Open Interfaces vs. Sealed Hierarchies (ADTs)',
          subtitle: 'Knowing when to use open polymorphism vs. closed sum types',
          tag: 'Modern SOTA',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Open Interface / Trait</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Use when <strong>new subtypes</strong> arrive frequently (e.g., payment gateways,
                  storage drivers, plugins). Third-party code can add implementations without
                  touching existing callers.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Sealed Hierarchy / Rust Enum (ADT)</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Use when the <strong>set of variants is closed</strong> (e.g.,{' '}
                  <code>Pending | Authorized | Captured | Refunded</code>). Compilers enforce
                  exhaustive pattern matching so adding a new state flags every unhandled site!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              That trade-off is the famous <strong>Expression Problem</strong>: interfaces make
              adding new <em>data variants</em> easy, while sealed types / enums make adding new{' '}
              <em>operations</em> easy and compiler-verified. Modern languages (Java 21 sealed
              interfaces + switch patterns, Kotlin sealed classes, Rust enums, TS discriminated
              unions) finally give OOP engineers both tools natively.
            </p>
          ),
        },
        {
          id: 'ood-2-6-2-triage',
          title: 'Staff Production Triage: ReadOnlyList Throwing on add()',
          subtitle: 'The infamous Java/C# refused-bequest outage',
          tag: 'Production Triage',
          visual: (
            <Callout kind="production" title="Postmortem: UnsupportedOperationException in Prod">
              <strong>Symptom:</strong> A background job crashed mid-batch with{' '}
              <code>UnsupportedOperationException</code> inside <code>list.add(item)</code>.
              <br />
              <strong>Root Cause:</strong> An upstream refactor returned{' '}
              <code>Collections.unmodifiableList(items)</code> typed as mutable{' '}
              <code>List&lt;Item&gt;</code>. Because Java&apos;s <code>List</code> mixes read and
              write methods, the read-only wrapper had to sabotage <code>add()</code> at runtime —
              a textbook LSP violation!
              <br />
              <strong>Fix:</strong> Split read-only and mutable contracts (as Kotlin&apos;s{' '}
              <code>List</code> vs. <code>MutableList</code> and Rust&apos;s <code>&amp;[T]</code>{' '}
              vs. <code>&amp;mut Vec&lt;T&gt;</code> do) so read-only views never expose mutating
              methods.
            </Callout>
          ),
          notes: (
            <p>
              Whenever you see a subclass override a method just to throw{' '}
              <code>NotImplementedError</code> or <code>UnsupportedOperationException</code>, stop
              and treat it as a bright red LSP alarm. The hierarchy is promising capabilities that
              the subtype does not actually possess.
            </p>
          ),
        },
        {
          id: 'ood-2-6-3-check',
          title: 'Retrieval Check: Recognizing a Refused-Bequest LSP Violation',
          subtitle: 'Choose the cleanest redesign when one subtype cannot support a base method',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You have a Bird base class with fly(), and now you must add Penguin which throws UnsupportedOperationException in fly(). What is the best fix?"
              options={[
                {
                  id: 'a',
                  label: 'Split the contract into Bird (eat, move) and a separate Flyable interface implemented only by flying birds.',
                  detail: 'Eliminates the lie from the type contract and restores LSP.',
                },
                {
                  id: 'b',
                  label: 'Make Penguin.fly() return silently as a no-op so it stops throwing.',
                  detail: 'Still breaks callers expecting the bird to actually move through the air.',
                },
                {
                  id: 'c',
                  label: 'Have callers check if (!(bird instanceof Penguin)) before calling fly().',
                  detail: 'Spreads subtype knowledge into every caller — textbook LSP failure.',
                },
                {
                  id: 'd',
                  label: 'Document in a comment on fly() that penguins throw an exception.',
                  detail: 'Comments do not prevent callers relying on the base contract from crashing.',
                },
              ]}
              correctId="a"
              explanation="Splitting out Flyable ensures only types that truly support flying implement it. No refused bequest, no instanceof checks, and full compile-time safety."
            />
          ),
          notes: (
            <p>
              Chapter 2 complete! You can now separate subtyping (small behavior contracts) from
              reuse (black-box composition), recognize the Fragile Base Class self-dispatch trap,
              and verify every subtype formally with LSP and variance rules.
            </p>
          ),
        },
      ],
    },
  ],
};
