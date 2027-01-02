import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { InvariantValueEntityLab } from './labs/InvariantValueEntityLab';

function ValueVsEntitySvg() {
  return (
    <svg
      viewBox="0 0 780 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between structural equality of immutable Value Objects and identity equality of Entities"
    >
      {/* Left: Value Object */}
      <rect x="20" y="18" width="350" height="208" rx="12" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="195" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--teal)">
        Value Object (No Identity)
      </text>

      <rect x="40" y="64" width="138" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="109" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Money #1
      </text>
      <text x="109" y="108" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        100, &quot;USD&quot;
      </text>

      <rect x="212" y="64" width="138" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="281" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Money #2
      </text>
      <text x="281" y="108" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        100, &quot;USD&quot;
      </text>

      <text x="195" y="100" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ok)">
        ==
      </text>

      <text x="195" y="156" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Equal if ALL fields match
      </text>
      <text x="195" y="176" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Immutable · Interchangeable · No lifecycle
      </text>
      <text x="195" y="198" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">
        Examples: Money, Color, LatLon, DateRange
      </text>

      {/* Right: Entity */}
      <rect x="410" y="18" width="350" height="208" rx="12" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="585" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
        Entity (Identity-Bearing)
      </text>

      <rect x="430" y="64" width="138" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="499" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        id: acct-42
      </text>
      <text x="499" y="106" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        bal=$500, v=1
      </text>

      <rect x="602" y="64" width="138" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="671" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        id: acct-42
      </text>
      <text x="671" y="106" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        bal=$725, v=2
      </text>

      <text x="585" y="100" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ok)">
        ==
      </text>

      <text x="585" y="156" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Equal if immutable ID matches
      </text>
      <text x="585" y="176" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Mutable over time · Tracked continuity
      </text>
      <text x="585" y="198" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">
        Examples: User, Order, BankAccount, Flight
      </text>
    </svg>
  );
}

export const valuesEntitiesAndContractsTopic: Topic = {
  id: 'values-entities-and-contracts',
  number: '1.2',
  title: 'Equality, Hash Contracts & Value Objects vs. Entities',
  summary:
    'Separating interchangeable immutable Value Objects from identity-bearing Entities, plus the mathematical equality and hashing contracts that keep hash maps correct.',
  status: 'ready',
  sections: [
    {
      id: 'ood-s1-4-values-vs-entities',
      number: '1.2.1',
      title: 'Value Objects vs. Identity-Bearing Entities',
      depth: 'concept',
      summary:
        'A crisp decision test for whether two objects with identical data are interchangeable measurements or distinct tracked things.',
      terms: ['Value Object', 'Entity', 'Structural Equality', 'Identity Equality'],
      slides: [
        {
          id: 'ood-1-4-1-vocab',
          title: 'Two $20 Bills vs. Two Different Bank Accounts',
          subtitle: 'Why mixing up value equality and identity equality causes silent billing bugs',
          tag: 'Motivation & Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">The Real-World Question</div>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    If you hand a friend a $20 bill and get a different $20 bill back, do you care
                    which serial number it has? <strong>No — only its value matters.</strong>
                    <br />
                    Now suppose Alice and Bob both have $500 in their bank accounts. Are their
                    accounts interchangeable? <strong>Never — identity matters.</strong>
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                  <div className="kv-list">
                    <div>
                      <strong>Value Object:</strong> defined strictly by its attribute values; has
                      no ID and must be immutable.
                    </div>
                    <div>
                      <strong>Entity:</strong> defined by a unique, immutable identifier that tracks
                      it as its attributes change over time.
                    </div>
                    <div>
                      <strong>Structural Equality:</strong> comparing field-by-field values instead
                      of memory addresses.
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Default Choice Heuristic">
                  Model everything you can as an immutable <strong>Value Object</strong> first.
                  Promote a type to an <strong>Entity</strong> only when the business needs to track
                  its history or distinguish two instances with identical attributes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Defaulting to Value Objects shrinks complexity dramatically. An e-commerce system
              might have dozens of small Value Objects (<code>Money</code>, <code>Email</code>,{' '}
              <code>ShippingAddress</code>, <code>Sku</code>, <code>Weight</code>) and only a
              handful of Entities (<code>Order</code>, <code>Customer</code>, <code>Shipment</code>).
              Value Objects eliminate aliasing bugs and make concurrency effortless.
            </p>
          ),
        },
        {
          id: 'ood-1-4-2-diagram',
          title: 'Comparing Lifecycles & Equality Rules',
          subtitle: 'What a == b means for a Value Object versus an Entity',
          tag: 'Visual Model',
          visual: <ValueVsEntitySvg />,
          notes: (
            <>
              <p>
                On the left, two <code>Money(100, &quot;USD&quot;)</code> instances sitting at
                different memory addresses are completely equal. You never ask &ldquo;which $100 do
                you mean?&rdquo; — and if you add $50, you produce a brand-new{' '}
                <code>Money(150, &quot;USD&quot;)</code> instead of mutating the old one.
              </p>
              <p>
                On the right, <code>acct-42</code> starts with $500 at version 1 and evolves to $725
                at version 2. Because its immutable identity (<code>acct-42</code>) did not change,
                both snapshots refer to the same Entity.
              </p>
            </>
          ),
        },
        {
          id: 'ood-1-4-3-worked',
          title: 'Hand-Worked Example: Deduplicating a Shopping Cart',
          subtitle: 'Comparing reference equality (default in many OOP languages) vs. structural equality',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Test Case: Two Separately Parsed Shipping Prices</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Comparison</th>
                    <th>Reference (is / ===)</th>
                    <th>Value Equality (==)</th>
                    <th>Entity Equality (by ID)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">Money(10, &quot;USD&quot;) vs Money(10, &quot;USD&quot;)</td>
                    <td style={{ color: 'var(--danger)' }}>false (diff heap addr)</td>
                    <td style={{ color: 'var(--ok)', fontWeight: 600 }}>true (same fields)</td>
                    <td>N/A (no ID)</td>
                  </tr>
                  <tr>
                    <td className="mono">Order(#99, PENDING) vs Order(#99, PAID)</td>
                    <td style={{ color: 'var(--danger)' }}>false (reloaded row)</td>
                    <td style={{ color: 'var(--danger)' }}>false (status changed)</td>
                    <td style={{ color: 'var(--ok)', fontWeight: 600 }}>true (both id=#99)</td>
                  </tr>
                  <tr>
                    <td className="mono">Order(#99, PAID) vs Order(#100, PAID)</td>
                    <td>false</td>
                    <td style={{ color: 'var(--warn)' }}>true if careless!</td>
                    <td style={{ color: 'var(--ok)', fontWeight: 600 }}>false (diff IDs)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Look at the third row: if you accidentally implement structural equality on an{' '}
              <code>Order</code> Entity without checking its ID, two completely different customers&apos;
              paid orders could collide inside a <code>Set&lt;Order&gt;</code> and one order would
              silently vanish!
            </p>
          ),
        },
        {
          id: 'ood-1-4-4-check',
          title: 'Retrieval Check: Choosing Value Object vs. Entity',
          subtitle: 'Classify a GPS coordinate versus a delivery truck',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="In a logistics platform, you have a GeoPoint (latitude, longitude) and a DeliveryTruck (vin, currentLocation). Which modeling choice is right?"
              options={[
                {
                  id: 'a',
                  label: 'Both must be Entities with UUIDs so they can be stored in PostgreSQL.',
                  detail: 'Storing Value Objects inside database columns does not require giving them IDs.',
                },
                {
                  id: 'b',
                  label: 'Both must be immutable Value Objects so threads can never mutate a truck location.',
                  detail: 'A truck has a continuous identity as it drives between cities.',
                },
                {
                  id: 'c',
                  label: 'GeoPoint is an immutable Value Object; DeliveryTruck is an Entity identified by its VIN.',
                  detail: 'Trucks change location over time while retaining identity; two identical coordinates are interchangeable.',
                },
                {
                  id: 'd',
                  label: 'GeoPoint is an Entity because coordinates are numbers; DeliveryTruck is a Value Object.',
                  detail: 'This reverses identity and value semantics.',
                },
              ]}
              correctId="c"
              explanation="Two GeoPoint(37.77, -122.41) instances are completely interchangeable (Value Object). A DeliveryTruck moves over time and keeps its maintenance history under a single immutable VIN (Entity)."
            />
          ),
          notes: (
            <p>
              Notice how cleanly the two types compose: the <code>DeliveryTruck</code> Entity holds
              a replaceable reference to an immutable <code>GeoPoint</code> Value Object. When the
              truck moves, you swap the reference to a new <code>GeoPoint</code> instead of mutating
              latitude and longitude in place (which could tear reads across threads!).
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s1-5-equality-hash-contracts',
      number: '1.2.2',
      title: 'Formal Equality & Hash Contracts',
      depth: 'mechanism',
      summary:
        'The equivalence-relation axioms for equals(), the mandatory hashCode() implication, and an interactive HashSet simulator showing orphaned mutable keys.',
      terms: ['Equivalence Relation', 'Hash Contract', 'Orphaned Key', 'Hash Collision'],
      slides: [
        {
          id: 'ood-1-5-1-axioms',
          title: 'The Four Mathematical Rules of Equality & Hashing',
          subtitle: 'Every HashMap, Dict, and Set assumes these axioms hold unconditionally',
          tag: 'Formal Contract',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">1. Reflexive &amp; Symmetric</div>
                <MathFormula tex="x = x \quad\land\quad (x = y \iff y = x)" display />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Variables: <strong>x, y</strong> are non-null instances of the type. Breaking
                  symmetry commonly happens when a subclass overrides <code>equals</code> and
                  matches its superclass in only one direction.
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">2. Transitive &amp; Consistent</div>
                <MathFormula tex="(x = y \land y = z) \implies x = z" display />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Variables: <strong>x, y, z</strong> are instances. Adding an extra field like{' '}
                  <code>color</code> in a subclass <code>ColorPoint</code> famously breaks
                  transitivity across mixed comparisons.
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                <div className="panel-box-title">3. The Hash Contract (One-Way Implication)</div>
                <MathFormula tex="x = y \implies h(x) = h(y) \qquad (\text{converse NOT required})" display />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  Variable: <strong>h(x)</strong> is the integer hash function. Two equal objects{' '}
                  <em>must</em> produce the exact same hash. Two unequal objects <em>may</em> collide
                  (same hash) — that only slows lookup, whereas breaking the forward arrow breaks
                  correctness completely!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Memorize the direction of the arrow: <strong>equal implies same hash</strong>. A
              common interview trick asks whether two unequal objects must have different hashes.
              By the Pigeonhole Principle that is impossible whenever the value space is larger than
              a 64-bit integer. Collisions only affect speed; violating <code>x = y =&gt; h(x) = h(y)</code>{' '}
              causes <code>dict.get(x)</code> to return <code>None</code> for a key that is literally
              sitting in the map.
            </p>
          ),
        },
        {
          id: 'ood-1-5-2-python-code',
          title: 'Code Walkthrough: Broken Mutable Key vs. Frozen Value',
          subtitle: 'Why Python automatically sets __hash__ = None on mutable dataclasses',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Safe Frozen Value Object vs. Hash Contract Bug"
              filename="money.py"
              language="python"
              code={`from dataclasses import dataclass

@dataclass(frozen=True)  # immutable + auto __eq__ & __hash__
class Money:
    cents: int
    currency: str

    def __post_init__(self) -> None:
        if self.cents < 0:
            raise ValueError("amount cannot be negative")
        if len(self.currency) != 3:
            raise ValueError("currency must be ISO-4217 code")

    def add(self, other: "Money") -> "Money":
        if self.currency != other.currency:
            raise ValueError("currency mismatch")
        return Money(self.cents + other.cents, self.currency)`}
              steps={[
                {
                  title: 'frozen=True locks fields and derives hash safely',
                  lines: [3, 4, 5, 6],
                  explanation:
                    'Python forbids attribute reassignment after __init__, making it safe to generate matching __eq__ and __hash__ over (cents, currency).',
                  tag: 'Immutability',
                },
                {
                  title: '__post_init__ enforces class invariants atomically',
                  lines: [8, 9, 10, 11, 12],
                  explanation:
                    'Negative amounts and bad currency codes raise immediately before any caller ever receives a Money instance.',
                  tag: 'Invariant',
                },
                {
                  title: 'Operations return a brand-new Value Object',
                  lines: [14, 15, 16, 17],
                  explanation:
                    'add() rejects mixed currencies and returns a new Money object, keeping existing keys in dicts and sets completely stable.',
                  tag: 'Safety',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In Python, if you write <code>@dataclass</code> without <code>frozen=True</code>, the
              language deliberately marks the class <em>unhashable</em> so you cannot accidentally
              drop a mutable object into a <code>set</code> or <code>dict</code>. Never override{' '}
              <code>__hash__</code> on a mutable type unless the hash depends only on an immutable
              Entity ID.
            </p>
          ),
        },
        {
          id: 'ood-1-5-3-hash-cost',
          title: 'Performance Impact of a Poor Hash Function',
          subtitle: 'Why returning constant hash (return 42) is legal but turns O(1) lookups into O(n) scans',
          tag: 'Cost Model',
          visual: (
            <MetricChart
              title="Average Comparisons per Lookup (n = 10,000 Keys in HashMap)"
              defaultScale="log"
              items={[
                {
                  label: 'Well-distributed hash (SipHash / FNV)',
                  sublabel: 'Expected O(1) bucket length',
                  value: 1.5,
                  displayValue: '~1.5 cmp',
                  tone: 'ok',
                },
                {
                  label: 'Hashing only currency ("USD", "EUR")',
                  sublabel: 'Moderate clustering (~50 buckets)',
                  value: 200,
                  displayValue: '~200 cmp',
                  tone: 'warn',
                },
                {
                  label: 'Constant hash (return 42)',
                  sublabel: 'Degenerates into single linked list',
                  value: 5000,
                  displayValue: '~5,000 cmp',
                  tone: 'danger',
                },
              ]}
              footnote="Returning a constant technically obeys (x == y => h(x) == h(y)) but collapses a 10,000-key hash table into an O(n) linear scan (or O(log n) treeify fallback in Java 8+)."
            />
          ),
          notes: (
            <p>
              Hash quality sits on a spectrum between correctness and performance. Using a weak
              hash (like hashing only the 3-letter currency code) won&apos;t return wrong answers,
              but in production it can trigger CPU spikes — even HashDoS outages when attackers craft
              colliding keys! Modern languages like Rust and Python therefore use keyed randomized
              SipHash by default for hash maps.
            </p>
          ),
        },
        {
          id: 'ood-1-5-4-lab',
          title: 'Interactive Lab: Invariant Guards, Value Objects & Orphaned Keys',
          subtitle: 'Break a HashSet by mutating a key in place, then switch to immutable values and entities',
          tag: 'Interactive Lab',
          visual: <InvariantValueEntityLab />,
          notes: (
            <p>
              Try this three-step experiment: (1) uncheck the smart constructor and insert{' '}
              <code>-50 USD</code> to see an illegal state sneak into memory; (2) switch to{' '}
              <strong>Mutable Value (Buggy Hash)</strong>, mutate Item #1 by +50, and click{' '}
              <strong>Run set.contains(Item #1)</strong> to watch it fail even though the object is
              literally sitting inside the bucket grid; (3) switch to <strong>Entity</strong> mode
              and add $100 to Snapshot B — notice its hash bucket never moves because it hashes only
              the immutable <code>entityId</code>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s1-6-modern-values-sota',
      number: '1.2.3',
      title: 'Modern Value Types & Staff Production Triage',
      depth: 'sota',
      summary:
        'How 2024–2026 runtimes (Java Records & Valhalla, Rust Newtypes, TS Branded Types) support zero-overhead value objects, plus diagnosing orphaned cache keys.',
      terms: ['Java Record', 'Project Valhalla', 'Branded Type', 'Cache Corruption'],
      slides: [
        {
          id: 'ood-1-6-1-sota',
          title: '2024–2026 SOTA: Value Objects Across Modern Languages',
          subtitle: 'How compilers eliminate boilerplate AND heap indirection for immutable values',
          tag: 'Modern SOTA',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Java 21+ Records &amp; Project Valhalla</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Java <code>record Money(long cents, String currency)</code> auto-generates final
                  fields, canonical constructor validation, <code>equals</code>, and{' '}
                  <code>hashCode</code>. Project Valhalla (JEP 401 value classes) removes object
                  identity headers altogether so arrays of values sit flat in CPU cache lines!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">TypeScript Branded Types</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Because TypeScript is structurally typed, two plain <code>number</code> aliases are
                  interchangeable. Production teams tag values with phantom symbols:{' '}
                  <code>type Cents = number &amp; {'{ readonly __brand: "Cents" }'}</code>, stopping
                  unit-mismatch bugs (cents vs. dollars, ms vs. sec) at compile time.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Historically, creating lots of tiny Value Objects carried a memory tax in managed OOP
              languages because every wrapper object lived on the heap with a 12–16 byte header and
              pointer indirection. Modern flat value types (Rust structs, C# <code>readonly record
              struct</code>, Swift value types, Java Valhalla) let you get <em>both</em> strict
              domain modeling and cache-friendly performance.
            </p>
          ),
        },
        {
          id: 'ood-1-6-2-triage',
          title: 'Staff Production Triage: The Phantom Memory Leak',
          subtitle: 'Diagnosing why a deduplication cache kept growing without ever registering a hit',
          tag: 'Production Triage',
          visual: (
            <Callout kind="production" title="Postmortem: Mutable Hash Key in Cache">
              <strong>Symptom:</strong> A high-throughput pricing service stored{' '}
              <code>QuoteKey</code> objects inside a <code>ConcurrentHashMap</code>. Over 6 hours,
              cache hit rate dropped to 0%, heap usage climbed monotonically, and duplicate database
              queries spiked 10x.
              <br />
              <strong>Root Cause:</strong> An optimization mutated <code>key.timestamp = now()</code>{' '}
              before re-querying the map. Because <code>hashCode()</code> included{' '}
              <code>timestamp</code>, old keys remained stranded inside unreachable buckets forever.
              <br />
              <strong>Fix:</strong> Make <code>QuoteKey</code> a strictly immutable record/newtype,
              add an ArchUnit/lint rule enforcing <code>final</code> fields on map keys, and monitor
              hash-lookup miss ratio alongside GC pause times.
            </Callout>
          ),
          notes: (
            <p>
              That bug is notoriously hard to spot in tests because a unit test that inserts a key
              and immediately looks it up passes 100% of the time. Only when another layer mutates
              the key between insert and lookup does the object vanish from its own bucket.
            </p>
          ),
        },
        {
          id: 'ood-1-6-3-check',
          title: 'Retrieval Check: Equality & Hash Contract',
          subtitle: 'Catch the subtle contract violation before it ships',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Which statement about equals() and hashCode() is mathematically REQUIRED for every HashMap/Dict key type?"
              options={[
                {
                  id: 'a',
                  label: 'If x.hashCode() == y.hashCode(), then x.equals(y) must be true.',
                  detail: 'That is the converse — hash collisions between unequal keys are unavoidable.',
                },
                {
                  id: 'b',
                  label: 'hashCode() must use a cryptographic algorithm like SHA-256.',
                  detail: 'SHA-256 is far too slow for general hash tables; correctness only needs determinism.',
                },
                {
                  id: 'c',
                  label: 'If x.equals(y) is true, then x.hashCode() == y.hashCode() must also be true and remain stable while stored.',
                  detail: 'Otherwise lookup probes the wrong bucket and reports the key missing.',
                },
                {
                  id: 'd',
                  label: 'Entities must include all mutable fields (like balance and updatedAt) inside hashCode().',
                  detail: 'Including mutable fields causes Entities to orphan themselves inside maps whenever updated.',
                },
              ]}
              correctId="c"
              explanation="The hash contract is the one-way implication x == y => hash(x) == hash(y). Keeping that hash invariant for as long as the key resides in a map or set prevents orphaned entries."
            />
          ),
          notes: (
            <p>
              Chapter 1 complete! You now have the core foundation of reliable objects: private
              state guarding an explicit invariant, atomic smart constructors, defensive aliasing
              safety, and clean separation between immutable Value Objects and identity-bearing
              Entities.
            </p>
          ),
        },
      ],
    },
  ],
};
