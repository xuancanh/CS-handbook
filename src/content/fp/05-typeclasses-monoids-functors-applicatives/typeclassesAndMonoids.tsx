import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment } from '@/primitives';

function TypeclassHierarchySvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Hierarchy of algebraic typeclasses showing Semigroup feeding into Monoid, and Functor feeding into Applicative and Traversable"
    >
      <defs>
        <marker id="fp05Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left chain: Semigroup -> Monoid */}
      <rect x="20" y="20" width="290" height="180" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="165" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">
        Combining Values
      </text>

      <rect x="52" y="60" width="226" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="165" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">Semigroup (&lt;&gt;)</text>
      <text x="165" y="98" textAnchor="middle" fontSize="10" fill="var(--text-muted)">associative combine</text>

      <line x1="165" y1="108" x2="165" y2="132" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#fp05Arr)" />

      <rect x="52" y="136" width="226" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="165" y="157" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Monoid (+ mempty)</text>
      <text x="165" y="174" textAnchor="middle" fontSize="10" fill="var(--text-muted)">adds empty identity element</text>

      {/* Right chain: Functor -> Applicative -> Traversable */}
      <rect x="334" y="20" width="446" height="180" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="557" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Mapping &amp; Combining Contexts (Type Constructors F&lt;A&gt;)
      </text>

      <rect x="358" y="64" width="128" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="422" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Functor</text>
      <text x="422" y="106" textAnchor="middle" fontSize="10" fill="var(--text-muted)">map / fmap</text>

      <line x1="486" y1="93" x2="516" y2="93" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp05Arr)" />

      <rect x="520" y="64" width="128" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="584" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Applicative</text>
      <text x="584" y="106" textAnchor="middle" fontSize="10" fill="var(--text-muted)">pure, &lt;*&gt; (batch!)</text>

      <line x1="648" y1="93" x2="672" y2="93" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp05Arr)" />

      <rect x="676" y="64" width="84" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 2" />
      <text x="718" y="88" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">Monad</text>
      <text x="718" y="106" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Ch. 6 -&gt;</text>

      <rect x="408" y="138" width="298" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="557" y="158" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        Traversable: traverse :: (a -&gt; f b) -&gt; t a -&gt; f (t b)
      </text>
      <text x="557" y="173" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        turns List&lt;Option&lt;A&gt;&gt; inside-out into Option&lt;List&lt;A&gt;&gt;!
      </text>
    </svg>
  );
}

export const typeclassesAndMonoidsTopic: Topic = {
  id: 'typeclasses-semigroups-monoids',
  number: '5.1',
  title: 'Typeclasses (Traits), Semigroups & Monoids',
  summary:
    'Add new behavior to existing types cleanly via ad-hoc polymorphism (typeclasses/traits), and harness associative Monoids to power distributed MapReduce aggregations and conflict-free CRDT merges.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp05-typeclasses-monoids',
      number: '5.1.1',
      title: 'Ad-Hoc Polymorphism & The Power of Associativity',
      depth: 'concept',
      summary:
        'Plain-English primer on typeclasses/traits, Semigroup, Monoid, and how one simple law unlocks MapReduce and CRDTs.',
      terms: ['Typeclass / Trait', 'Ad-hoc polymorphism', 'Semigroup', 'Monoid', 'Identity element', 'CRDT'],
      slides: [
        {
          id: 'fp05-s1-typeclass-primer',
          title: 'What Is a Typeclass? Shared Interfaces Without Inheritance',
          subtitle: 'Give any type — even one defined in another library — new capabilities cleanly.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'A typeclass (Haskell/Scala) or trait (Rust) defines a contract of operations plus algebraic laws — resolved at compile time via dictionary passing or monomorphization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Parametric Polymorphism</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    One identical implementation works for <em>every</em> type blindly — e.g., <code className="mono">length&lt;T&gt;(xs: List&lt;T&gt;)</code>{' '}
                    never inspects a <code className="mono">T</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Ad-Hoc Polymorphism (Typeclass)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Same interface name, <strong>different</strong> implementation per type — e.g., <code className="mono">Eq</code>,{' '}
                    <code className="mono">Ord</code>, <code className="mono">Show</code>, <code className="mono">Monoid</code>, Rust{' '}
                    <code className="mono">trait Display</code>.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <TypeclassHierarchySvg />
              </Fragment>

              <Fragment index={2}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  Under the hood: GHC passes an implicit vtable record (<strong>dictionary passing</strong>); Rust duplicates specialized
                  machine code per concrete type (<strong>monomorphization</strong> — zero runtime indirection!).
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of a typeclass like a <strong>capability badge</strong> you can award retroactively to types you don't own (the
                classic "expression problem"). Unlike OOP class inheritance, you don't have to modify <code className="mono">Int</code> or{' '}
                <code className="mono">String</code> to make them implement your new <code className="mono">Serializable</code> or{' '}
                <code className="mono">Monoid</code> contract!
              </p>
              <p>
                Even better, FP typeclasses always come with <strong>laws</strong> — mathematical promises that make generic helpers
                predictable across every instance.
              </p>
            </div>
          ),
        },
        {
          id: 'fp05-s2-monoid-laws',
          title: 'Semigroup & Monoid: The Two Simplest Distributed-Systems Laws',
          subtitle: 'Just one binary combine operator and one empty value — yet they run Spark, MapReduce, and CRDTs.',
          tag: 'Formal Theory',
          visual: (
            <Derivation
              title="Semigroup & Monoid Algebraic Laws (for a, b, c : M)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Semigroup — Associativity',
                  tex: '(a \\diamond b) \\diamond c = a \\diamond (b \\diamond c)',
                  note: 'Here ⋄ is a binary combine operation M × M → M. Parentheses (grouping order) must never change the result!',
                },
                {
                  label: '2. Monoid — Left & Right Identity',
                  tex: 'e \\diamond a = a = a \\diamond e',
                  note: 'Here e (mempty) is the neutral "empty" value — e.g., 0 for +, 1 for *, "" for string concat, [] for list append.',
                },
                {
                  label: '3. Parallel Tree-Reduction Corollary',
                  tex: '\\text{fold}(xs_1 \\mathbin{\\|} xs_2) = \\text{fold}(xs_1) \\diamond \\text{fold}(xs_2)',
                  note: 'Because grouping does not matter, you can shard data across 1,000 workers, fold each chunk locally, and merge chunk summaries in O(log k) depth!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Check a few concrete Monoids by hand:
              </p>
              <ul>
                <li><strong>(Int, +, 0):</strong> <code className="mono">(1+2)+3 = 1+(2+3) = 6</code>, <code className="mono">0+5 = 5</code>.</li>
                <li><strong>(List, ++, []):</strong> <code className="mono">([1]++[2])++[3] = [1,2,3]</code>, <code className="mono">[]++[1] = [1]</code>.</li>
                <li><strong>(Max, max, -∞):</strong> associative + identity — used in distributed watermark tracking!</li>
                <li><strong>Non-example — Subtraction (-):</strong> <code className="mono">(10-3)-2 = 5 != 10-(3-2) = 9</code>! NOT a Semigroup.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'fp05-s3-monoid-production-code',
          title: 'Worked Code: MapReduce Stats & G-Counter CRDT as Monoids',
          subtitle: 'One tiny combine() trait handles single-node streaming, Spark sharding, and offline-first sync.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Monoid Trait for Distributed Metrics & CRDTs (Rust)"
              filename="monoid_crdt.rs"
              language="rust"
              code={`trait Monoid: Sized {
    fn empty() -> Self;
    fn combine(&self, other: &Self) -> Self;
}

// 1. Streaming / MapReduce Summary (mean = sum / count is NOT associative,
//    but the PAIR (sum, count) IS a Monoid!)
#[derive(Clone, Copy)]
struct SumCount { sum: f64, count: u64 }

impl Monoid for SumCount {
    fn empty() -> Self { Self { sum: 0.0, count: 0 } }
    fn combine(&self, o: &Self) -> Self {
        Self { sum: self.sum + o.sum, count: self.count + o.count }
    }
}

// 2. State-Based G-Counter CRDT (also Commutative + Idempotent!)
//    merge(a, b) = element-wise max per replica ID
fn merge_gcounter(a: &[u64; 3], b: &[u64; 3]) -> [u64; 3] {
    [a[0].max(b[0]), a[1].max(b[1]), a[2].max(b[2])]
}`}
              steps={[
                {
                  title: 'Minimal Monoid contract',
                  lines: [1, 2, 3, 4],
                  tag: 'Typeclass',
                  explanation:
                    'empty() gives the identity element for 0-row partitions; combine() merges any two partial summaries associatively.',
                },
                {
                  title: 'Lift non-associative mean into (sum, count)',
                  lines: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
                  tag: 'MapReduce',
                  explanation:
                    'Averaging shard averages is WRONG when shards differ in size! Lifting into the SumCount Monoid guarantees exact global average in one pass across arbitrarily skewed partitions.',
                },
                {
                  title: 'Bounded join-semilattice = Commutative Idempotent Monoid',
                  lines: [18, 19, 20, 21, 22],
                  tag: 'CRDT',
                  explanation:
                    'Element-wise max is associative, commutative (arrival order irrelevant), AND idempotent (duplicate network packets are harmless!). That is literally a conflict-free replicated counter.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                What a killer real-world connection! Every time you combine <strong>HyperLogLog</strong> sketches,{' '}
                <strong>Bloom filters</strong> (bitwise OR), <strong>t-digests</strong>, <strong>Prometheus histograms</strong>, or{' '}
                <strong>CRDTs</strong> across nodes, you are relying on a <strong>Monoid</strong>. Remember that <code className="mono">mean</code>{' '}
                alone is broken to merge across partitions — lift it to <code className="mono">(sum, count)</code> and it becomes perfectly exact!
              </p>
            </div>
          ),
        },
        {
          id: 'fp05-s4-check',
          title: 'Retrieval Check: Monoid Laws & Distributed Merges',
          subtitle: 'Verify which operation qualifies as a valid Monoid.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which pair (operation, empty identity) fails to satisfy the Monoid laws?"
              options={[
                { id: 'a', label: 'String concatenation with empty string ""' },
                { id: 'b', label: 'Integer averaging (a + b) / 2 with identity 0' },
                { id: 'c', label: 'Set union (A ∪ B) with empty set ∅' },
                { id: 'd', label: 'Boolean AND (&&) with identity True' },
              ]}
              correctId="b"
              explanation="Averaging fails both laws: (10 avg 0) avg 0 = 2.5 ≠ 10 avg (0 avg 0) = 5 (not associative), and 10 avg 0 = 5 ≠ 10 (no identity). To aggregate averages safely, use the (sum, count) Monoid!"
            />
          ),
          notes: (
            <div>
              <p>
                Notice how fast you caught that! And even better, notice the fix pattern: whenever a raw metric (mean, variance,
                unique count) isn't a Monoid, find its <em>sufficient statistic</em> — <code className="mono">(sum, count)</code> for mean,
                Welford's <code className="mono">(n, mean, M2)</code> for variance, HyperLogLog register array for cardinality!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
