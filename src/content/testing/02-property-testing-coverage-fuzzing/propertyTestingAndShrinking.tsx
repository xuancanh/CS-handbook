import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ExampleVsPbtSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between example-based unit tests checking three fixed points versus Property-Based Testing checking universal invariants across generated inputs and shrinking counterexamples"
    >
      <defs>
        <marker id="pbt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pbt-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Example-Based Testing */}
      <rect x="14" y="10" width="370" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--warn)">
        A. Example-Based Unit Tests (Fixed Points)
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Developer hand-picks a few happy paths &amp; known edge cases
      </text>

      <rect x="30" y="66" width="338" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <circle cx="88" cy="95" r="7" fill="var(--ok)" />
      <text x="88" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [3, 1, 2] ✓
      </text>
      <circle cx="176" cy="95" r="7" fill="var(--ok)" />
      <text x="176" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [] ✓
      </text>
      <circle cx="256" cy="95" r="7" fill="var(--ok)" />
      <text x="256" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [42] ✓
      </text>
      <circle cx="332" cy="90" r="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="332" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        !
      </text>
      <text x="332" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        [-0, NaN]
      </text>

      <rect x="30" y="136" width="338" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="199" y="155" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Blind Spot: Unchecked Corner Combinations
      </text>
      <text x="199" y="171" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Tests only scenarios the author already imagined
      </text>

      {/* Right: Property-Based Testing */}
      <rect x="400" y="10" width="406" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="416" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Property-Based Testing (PBT) + Shrinking
      </text>
      <text x="416" y="50" fontSize="10" fill="var(--text-muted)">
        Pseudo-Random Number Generator (PRNG) explores ∀x ∈ Strategy
      </text>

      <rect x="416" y="66" width="106" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="469" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Generator
      </text>
      <text x="469" y="104" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        100–10,000
      </text>
      <text x="469" y="116" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        typed inputs
      </text>

      <line x1="522" y1="95" x2="548" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#pbt-arr)" />

      <rect x="554" y="66" width="114" height="58" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="611" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Invariant P(x)
      </text>
      <text x="611" y="104" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Must hold for
      </text>
      <text x="611" y="116" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        every x
      </text>

      <line x1="668" y1="95" x2="694" y2="95" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pbt-arr-ok)" />

      <rect x="700" y="66" width="90" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="745" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Shrinker
      </text>
      <text x="745" y="104" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Minimizes
      </text>
      <text x="745" y="116" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        failing x*
      </text>

      <rect x="416" y="136" width="374" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="603" y="155" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Finds Hidden Counterexample &amp; Reduces Noise
      </text>
      <text x="603" y="171" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [842, -19, 0, -0.0] → shrunk minimal bug: [0.0, -0.0]
      </text>
    </svg>
  );
}

function AlgebraicPatternsSvg() {
  const patterns = [
    {
      name: '1. Round-Trip (Bijection)',
      formula: 'decode(encode(x)) == x',
      example: 'JSON / binary codecs, compression, AST pretty-printers',
      tone: 'accent' as const,
    },
    {
      name: '2. Idempotence',
      formula: 'f(f(x)) == f(x)',
      example: 'Path/URL normalizers, SQL migrations, HTTP PUT handlers',
      tone: 'teal' as const,
    },
    {
      name: '3. Model-Oracle (Differential)',
      formula: 'fast_impl(ops) == ref_model(ops)',
      example: 'B-Tree vs. sorted dict, optimized SIMD parser vs. spec',
      tone: 'ok' as const,
    },
    {
      name: '4. Metamorphic / Structural',
      formula: 'P(x) ⇒ Q(transform(x))',
      example: 'sort(xs) preserves length & multiset; search(q+" ") ⊆ search(q)',
      tone: 'purple' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four algebraic property patterns: Round-Trip, Idempotence, Model-Oracle differential testing, and Metamorphic structural invariants"
    >
      <rect x="14" y="8" width="792" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        The Four High-Leverage Property Catalog Patterns (Oracle Without Knowing Exact Outputs)
      </text>

      {patterns.map((p, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 28 + col * 388;
        const y = 44 + row * 80;
        const fill =
          p.tone === 'accent'
            ? 'var(--accent-soft)'
            : p.tone === 'teal'
            ? 'var(--teal-soft)'
            : p.tone === 'ok'
            ? 'var(--ok-soft)'
            : 'var(--purple-soft)';
        const stroke =
          p.tone === 'accent'
            ? 'var(--accent)'
            : p.tone === 'teal'
            ? 'var(--teal)'
            : p.tone === 'ok'
            ? 'var(--ok)'
            : 'var(--purple)';
        return (
          <g key={p.name} transform={`translate(${x}, ${y})`}>
            <rect x="0" y="0" width="376" height="68" rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x="14" y="21" fontSize="11.2" fontWeight="700" fill={stroke}>
              {p.name}
            </text>
            <text x="362" y="21" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {p.formula}
            </text>
            <text x="14" y="45" fontSize="9.8" fill="var(--text-secondary)">
              {p.example}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function TypeVsChoiceShrinkingSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of QuickCheck type-based post-hoc shrinking which can break filter invariants versus Hypothesis Conjecture choice-sequence shrinking which preserves generator invariants by construction"
    >
      {/* Left: Type-Based Shrinking */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Type-Based Shrinking (QuickCheck Classic)
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        shrink(val) mutates the final value directly, detached from generator
      </text>

      <rect x="30" y="64" width="150" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="105" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        gen: sorted(xs)
      </text>
      <text x="105" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        produces [1, 5, 9]
      </text>

      <rect x="218" y="64" width="164" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="300" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        shrink([1, 5, 9])
      </text>
      <text x="300" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        tries [1, 5, 0] ✗ UNSORTED!
      </text>

      <rect x="30" y="122" width="352" height="64" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="206" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Invariant Drift / Broken Monads
      </text>
      <text x="206" y="159" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Post-hoc shrinkers ignore .filter() and flatmap() dependencies,
      </text>
      <text x="206" y="174" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        requiring separate hand-written shrinkers or producing bogus bugs.
      </text>

      {/* Right: Hypothesis Choice-Sequence Shrinking */}
      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Choice-Sequence Shrinking (Hypothesis Conjecture)
      </text>
      <text x="436" y="49" fontSize="9.1" fill="var(--text-muted)">
        Shrinks PRNG byte stream; replays generator on each step
      </text>

      <rect x="436" y="64" width="166" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="519" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Choice Stream B
      </text>
      <text x="519" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [0x03, 0x2a, 0x05, 0x09]
      </text>

      <rect x="622" y="64" width="168" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="706" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        shrink(B) → replay
      </text>
      <text x="706" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [0x02, 0x00, 0x01] ⇒ [0, 1] ✓
      </text>

      <rect x="436" y="122" width="354" height="64" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Integrated Shrinking Preserves All Invariants
      </text>
      <text x="613" y="159" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Every .map(), .filter(), .flatmap(), and state-machine precondition
      </text>
      <text x="613" y="174" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        re-runs on the reduced byte stream — zero invalid counterexamples!
      </text>
    </svg>
  );
}

export const propertyTestingAndShrinkingTopic: Topic = {
  id: 'pbt-and-shrinking',
  number: '4.1',
  title: 'Property-Based Testing & Counterexample Shrinking',
  summary:
    'Replace brittle hand-picked unit examples with universal algebraic invariants (round-trip, idempotence, model-oracle, metamorphic), compose stateful generators, shrink failures via Hypothesis choice sequences, and pinpoint the random search wall.',
  status: 'ready',
  sections: [
    {
      id: 'algebraic-invariants-and-oracles',
      number: '4.1.1',
      title: 'Algebraic Properties: Beyond Hand-Picked Examples',
      depth: 'concept',
      summary:
        'Separate test input generation from correctness oracles using universally quantified invariants, and avoid tautological test mirrors.',
      prerequisites: ['Chapter 2 (Hermetic Unit Tests, Test Doubles & Mutation Testing)'],
      terms: [
        'Property-Based Testing (PBT)',
        'Round-Trip Invariant',
        'Idempotence',
        'Model-Oracle Testing',
        'Metamorphic Relation',
      ],
      slides: [
        {
          id: 'pbt-motivation-examples-vs-properties',
          title: 'From Hand-Picked Examples to Property-Based Testing (PBT)',
          subtitle: 'Quantifying over input strategies with a Pseudo-Random Number Generator (PRNG) and automatic shrinking',
          tag: 'Concept · Universal Invariants',
          fragments: 2,
          takeaway:
            'Example-based tests verify only the edge cases a developer anticipates; Property-Based Testing separates data generation from invariant checking to uncover unexpected counterexamples and shrink them to minimal reproducers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ExampleVsPbtSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Decoupling Data From Oracles</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of asserting <code>sort([3, 1, 2]) == [1, 2, 3]</code>, state a general specification:{' '}
                      <MathFormula tex="\forall x \in \mathcal{D},\; P(f(x))" />. The framework samples boundary values
                      (<code>0</code>, <code>-0.0</code>, empty lists, surrogate code points) alongside random cases.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Shrinking Is Half the Feature
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Raw random failures look like a 400-element list of junk. A <strong>shrinker</strong> reduces
                      the failing input toward a minimal counterexample (e.g., <code>[0.0, -0.0]</code>) in milliseconds,
                      making debugging immediate and deterministic via saved failure seeds.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Property-Based Testing (PBT)</strong> shifts your mental model from{' '}
                <em>"what output does input X produce?"</em> to <em>"what algebraic laws must hold for ALL valid inputs?"</em>
              </p>
              <ul>
                <li>
                  <strong>Mutation-testing payoff (from Chapter 2):</strong> Hand-written unit tests often achieve 95%
                  line coverage yet leave subtle arithmetic or boundary mutants alive. Randomized boundary-biased PBT
                  executes thousands of distinct values per test function, killing edge-condition mutants that static
                  examples miss.
                </li>
                <li>
                  <strong>Reproducibility in Continuous Integration (CI):</strong> Every PBT runner (QuickCheck,
                  Hypothesis, <code>proptest</code>) records the failing PRNG seed or minimized example in a local
                  database (<code>.hypothesis/examples</code>) so regressions replay first on every subsequent run.
                </li>
              </ul>
              <Callout kind="invariant" title="Principle vs. Implementation">
                PBT gives high-confidence falsification, not mathematical proof: passing 10,000 random examples raises
                empirical confidence enormously, while a single counterexample proves the implementation violates the spec.
              </Callout>
            </>
          ),
          terms: ['Property-Based Testing (PBT)'],
          references: [
            {
              label: 'QuickCheck: A Lightweight Tool for Random Testing of Haskell Programs',
              authors: 'Koen Claessen & John Hughes',
              venue: 'ACM SIGPLAN ICFP',
              year: 2000,
            },
          ],
        },
        {
          id: 'pbt-algebraic-invariant-catalog',
          title: 'The Four High-Leverage Property Catalog Patterns',
          subtitle: 'Writing strong invariants across JavaScript Object Notation (JSON) codecs, Application Programming Interfaces (APIs), and caches',
          tag: 'Concept · Oracle Design',
          fragments: 2,
          takeaway:
            'Whenever an exact closed-form output is hard to compute, reach for Round-Trip, Idempotence, Model-Oracle (differential), or Metamorphic properties—never mirror the production implementation in the test.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AlgebraicPatternsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Model-Oracle Testing Beats Tautologies</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Testing a fast Least Recently Used (LRU) cache or B-Tree against an inefficient 15-line{' '}
                      <code>OrderedDict</code> / sorted Python list tests the <em>algorithmic complexity optimization</em>{' '}
                      against a obviously-correct reference oracle.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Beware Weak &amp; Tautological Properties
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Checking only <code>len(sort(xs)) == len(xs)</code> misses corrupted elements (must also verify
                      monotonicity + multiset equality). Worse, copying the production formula into the test checks only
                      that two copies agree on the same bug.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Engineers new to PBT often ask: <em>"How do I assert correctness without writing a second copy of the function?"</em>{' '}
                These four patterns cover ~90% of real systems:
              </p>
              <ol>
                <li>
                  <strong>Round-Trip:</strong> Any serializer/deserializer, compressor, or AST printer/parser should
                  satisfy <code>decode(encode(x)) == x</code> (modulo canonicalization). Watch out for lossy encodings
                  such as floating-point formatting or timezone stripping!
                </li>
                <li>
                  <strong>Idempotence:</strong> Canonicalizers, deduplicators, and retry-safe API handlers must satisfy{' '}
                  <code>f(f(x)) == f(x)</code>. Applying a formatter or state reconciliation twice must be a no-op.
                </li>
                <li>
                  <strong>Model-Oracle (Differential Testing):</strong> Pit a high-performance concurrent or indexed
                  implementation against a dead-simple sequential model (or pit two independent implementations against
                  each other, as SQLite and Csmith do).
                </li>
                <li>
                  <strong>Metamorphic Relations:</strong> Relate outputs across transformed inputs without knowing the
                  exact answer—e.g. reversing a list before sorting yields the exact same sorted list, or shuffling a
                  database query predicate preserves result sets.
                </li>
              </ol>
              <Callout kind="pitfall" title="The Tautology Trap">
                If your property computes <code>expected = a + b</code> to test <code>add(a, b)</code>, you gain zero
                oracle strength. Always verify an independent invariant, inverse operation, or simpler model.
              </Callout>
            </>
          ),
          terms: ['Round-Trip Invariant', 'Idempotence', 'Model-Oracle Testing', 'Metamorphic Relation'],
          references: [
            {
              label: 'Experiences with QuickCheck: Testing the Hard Stuff and Staying Fake',
              authors: 'John Hughes',
              venue: 'A List of Successes That Can Change the World (Springer LNCS)',
              year: 2016,
            },
          ],
        },
        {
          id: 'pbt-worked-roundtrip-python',
          title: 'Worked Example: Catching a Codec Bug With Hypothesis Round-Trip & Shrinking',
          subtitle: 'Hand-tracing how a 4-line property test uncovers an edge case missed by manual unit examples',
          tag: 'Concept · Worked Example',
          fragments: 0,
          takeaway:
            'Stating decode(encode(text)) == text over generated strings immediately finds delimiter and multi-digit bugs—and shrinks them to the shortest failing string.',
          visual: (
            <CodeWalkthrough
              title="Run-Length Codec Bug Caught & Shrunk by Python Hypothesis"
              filename="test_rle_pbt.py"
              language="python"
              code={`from hypothesis import given, strategies as st

def rle_encode(s: str) -> str:
    # BUG: digit characters in input collide with run counts (e.g. "1a" -> "111a")!
    ...

def rle_decode(encoded: str) -> str:
    ...

# Manual unit tests PASS:
assert rle_decode(rle_encode("aaabbc")) == "aaabbc"
assert rle_decode(rle_encode("")) == ""

# Property-Based Test FAILS & Hypothesis shrinks to s = "0":
@given(st.text())
def test_rle_round_trip(s: str):
    assert rle_decode(rle_encode(s)) == s`}
              steps={[
                {
                  title: '1. Hand-Picked Examples Test Only Letters',
                  lines: [11, 12],
                  tag: 'Blind Spot',
                  explanation:
                    'A developer testing "aaabbc" and "" assumes run-length encoding works—never noticing what happens when the raw string itself contains digits.',
                },
                {
                  title: '2. Round-Trip Invariant Across All Strings',
                  lines: [15, 16, 17],
                  tag: 'Bijection Oracle',
                  explanation:
                    'Instead of hardcoding expected encoded formats, @given(st.text()) checks decode(encode(s)) == s for hundreds of generated Unicode, digit, and punctuation strings.',
                },
                {
                  title: '3. Automatic Shrinking to Minimal Counterexample "0"',
                  lines: [4, 15, 17],
                  tag: '1-Minimal Witness',
                  explanation:
                    'Hypothesis hits a digit inside a noisy 40-character string (e.g., "x!9ab0"), shrinks away every irrelevant character, and hands you the 1-character minimal failing input s = "0"!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through lines 10–17 carefully. Notice that the property test does <strong>not</strong> specify how{' '}
                <code>rle_encode(&quot;aaabbc&quot;)</code> must format its intermediate string (such as{' '}
                <code>&quot;3a2b1c&quot;</code> vs. <code>&quot;a3b2c1&quot;</code>): it only asserts the algebraic
                contract <code>rle_decode(rle_encode(s)) == s</code>. When Hypothesis feeds a string containing digits,
                the decoder misreads the literal digit as a repeat count—and the shrinker strips away noise until it
                prints <code>Falsifying example: test_rle_round_trip(s=&apos;0&apos;)</code>.
              </p>
            </>
          ),
        },
        {
          id: 'check-pbt-property-selection',
          title: 'Diagnostic Check: Choosing Non-Tautological Properties',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'A strong property checks an independent inverse, idempotence, or simple reference model—catching bugs without duplicating the production algorithm.',
          visual: (
            <CheckQuestion
              scenario="You wrote a custom variable-length integer (varint) encoder/decoder and a B-Tree index in Rust. A teammate proposes testing `varint_encode` by re-implementing the exact bit-shifting loop in the test, and testing the B-Tree only with `assert!(tree.len() >= 0)`."
              prompt="Which pair of Property-Based Testing invariants gives strong, non-tautological oracle coverage for both components?"
              options={[
                {
                  id: 'a',
                  label: 'Assert `encode(n).len() <= 10` for varints, and check `tree.root != null` on the B-Tree',
                  detail: 'Bounding output length and non-null pointers proves full data integrity.',
                },
                {
                  id: 'b',
                  label: 'Assert `decode(encode(n)) == n` (Round-Trip) for varints, and compare B-Tree ops against a reference `BTreeMap` / sorted vector (Model-Oracle)',
                  detail: 'Round-Trip checks lossless encoding/decoding without mirroring bit-shifts; Model-Oracle catches split/merge/delete bugs across arbitrary op sequences.',
                },
                {
                  id: 'c',
                  label: 'Assert `encode(encode(n)) == encode(n)` (Idempotence) on integers, and check B-Tree height is O(log N)',
                  detail: 'Varint encoding maps u64 -> bytes, so encode(encode(n)) is always type-valid.',
                },
                {
                  id: 'd',
                  label: 'Hardcode 50 boundary integers in a loop and remove shrinking so tests run faster',
                  detail: 'Disabling shrinking increases branch coverage on B-Tree splits.',
                },
              ]}
              correctId="b"
              explanation="Round-trip (`decode(encode(n)) == n`, plus verifying trailing-byte rejection) tests both encoder and decoder together without duplicating the bit-shifting implementation. For a B-Tree, stepping through randomized insert/delete/range-scan sequences and asserting equivalence against a simple sorted vector or standard-library `BTreeMap` (Model-Oracle testing) catches subtle node-split, underflow, and rebalance bugs."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option C fails type-wise (<code>encode</code> outputs bytes, not integers, so it cannot be
                composed with itself as an idempotent map) and Option A only checks trivial non-crash properties that let
                silent data corruption pass!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'generators-choice-shrinking-and-wall',
      number: '4.1.2',
      title: 'Generators, Choice-Sequence Shrinking & The Random Search Wall',
      depth: 'mechanism',
      summary:
        'Build stateful Key-Value (KV) model tests in Python Hypothesis, compare QuickCheck type-based shrinking against Hypothesis Conjecture choice-sequence shrinking, and derive why uniform PBT stalls on narrow magic-byte branches.',
      prerequisites: ['Section 4.1.1 (Algebraic Properties & Model-Oracle Testing)'],
      terms: [
        'Stateful Rule-Based Testing',
        'Type-Based Shrinking',
        'Choice-Sequence Shrinking',
        'Delta Debugging Minimization (DDMin)',
      ],
      slides: [
        {
          id: 'pbt-generators-and-state-machines',
          title: 'Stateful Model-Oracle Testing with Hypothesis RuleBasedStateMachine',
          subtitle: 'Generating valid Key-Value (KV) operation sequences and shrinking multi-step state bugs',
          tag: 'Mechanism · Stateful PBT',
          fragments: 0,
          takeaway:
            'Stateful PBT generates sequences of API calls (put, delete, compact) against a simple dictionary oracle and shrinks failing call traces down to the shortest sequence triggering the state corruption.',
          visual: (
            <CodeWalkthrough
              title="Python Hypothesis: Stateful Model-Oracle Test for a Cache / KV Engine"
              filename="test_kv_stateful.py"
              language="python"
              code={`from hypothesis import strategies as st
from hypothesis.stateful import RuleBasedStateMachine, rule, invariant

class KvModelCheck(RuleBasedStateMachine):
    def __init__(self):
        super().__init__()
        self.sut = CompactingKvStore(max_entries=3)
        self.model = {}  # Dead-simple Python dict oracle

    @rule(k=st.text(max_size=4), v=st.integers(-100, 100))
    def put(self, k, v):
        self.sut.put(k, v)
        self.model[k] = v

    @rule(k=st.text(max_size=4))
    def delete(self, k):
        self.sut.delete(k)
        self.model.pop(k, None)

    @invariant()
    def matches_oracle(self):
        for k, v in self.model.items():
            assert self.sut.get(k) == v

TestKv = KvModelCheck.TestCase`}
              steps={[
                {
                  title: '1. Pair System Under Test (SUT) With Simple Model',
                  lines: [7, 8],
                  tag: 'Oracle Setup',
                  explanation:
                    'Each test run initializes a fresh CompactingKvStore alongside an empty Python dict acting as the ground-truth specification.',
                },
                {
                  title: '2. Declare Parameterized Transition Rules',
                  lines: [10, 11, 12, 13, 15, 16, 17, 18],
                  tag: 'Action Strategies',
                  explanation:
                    'Hypothesis picks random sequences of put() and delete() rules, drawing keys and integers from composable strategies.',
                },
                {
                  title: '3. Check Invariants After Every Single Step',
                  lines: [20, 21, 22, 23],
                  tag: 'Step-by-Step Oracle',
                  explanation:
                    'matches_oracle() runs after every transition. If a subtle compaction bug corrupts an overwritten key after 19 operations, Hypothesis shrinks the sequence down to 2–3 minimal steps (e.g., put("", 0) -> delete("") -> put("", 0)).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through <code>test_kv_stateful.py</code> line by line: lines 7–8 initialize the optimized{' '}
                <code>CompactingKvStore</code> alongside a dead-simple Python <code>dict</code> acting as the ground-truth
                specification. Lines 10–18 define two parameterized actions (<code>put</code> and <code>delete</code>)
                that mutate both stores identically, and lines 20–23 assert after <em>every single step</em> that every
                key in the oracle returns the exact same value from the store.
              </p>
              <ul>
                <li>
                  Unlike pure single-call PBT, stateful machines catch <em>multi-step interaction bugs</em> (for example,
                  inserting a tombstone, triggering compaction, and re-inserting the same key).
                </li>
                <li>
                  Hypothesis also supports <code>Bundle</code>s (passing handles returned by earlier rules into later
                  rules) and <code>@precondition</code> guards—all preserved automatically when shrinking failing traces!
                </li>
              </ul>
            </>
          ),
          terms: ['Stateful Rule-Based Testing'],
          references: [
            {
              label: 'Hypothesis: A new approach to property-based testing',
              authors: 'David R. MacIver, Zac Hatfield-Dodds & Many Contributors',
              venue: 'Journal of Open Source Software (JOSS)',
              year: 2019,
            },
          ],
        },
        {
          id: 'pbt-type-vs-choice-shrinking',
          title: 'QuickCheck Type Shrinking vs. Hypothesis Choice-Sequence Shrinking',
          subtitle: 'Why shrinking the PRNG byte stream preserves .filter(), .flatmap(), and stateful invariants',
          tag: 'Mechanism · Integrated Shrinking',
          fragments: 2,
          takeaway:
            'Post-hoc type shrinking operates on final values and can break generator invariants; integrated choice-sequence shrinking reduces the underlying random choice stream and replays the generator.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TypeVsChoiceShrinkingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Classic Type-Based Shrinking Limit</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      QuickCheck’s <code>Arbitrary::shrink</code> inspects only the output value, not how it was built.
                      If a generator filters for sorted lists or prime numbers, naive list/int shrinking emits invalid
                      candidates unless the author writes custom shrink logic.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Conjecture: Reduction via Generation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Hypothesis records every strategy draw as bytes in a linear buffer (<code>Choice Sequence</code>).
                      Shrinking runs passes (interval deletion, zeroing, lexicographical binary search) on that buffer
                      and <em>re-executes</em> the generator—discarding any shrink that fails <code>.filter()</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Integrated shrinking (implemented in Hypothesis’s <strong>Conjecture</strong> engine and adapted in Rust’s{' '}
                <code>proptest</code> via value trees) solves the deepest usability pain point of early PBT:
              </p>
              <ul>
                <li>
                  <strong>Composable monadic strategies:</strong> Suppose you write{' '}
                  <code>n = draw(st.integers(1, 100))</code> and then <code>xs = draw(st.lists(st.integers(), min_size=n, max_size=n))</code>.
                  In type-based shrinking, deleting an element from <code>xs</code> breaks the length invariant{' '}
                  <code>len(xs) == n</code>! In Conjecture, shrinking the first choice from <code>n=5</code> to{' '}
                  <code>n=2</code> automatically draws only 2 list elements during replay.
                </li>
                <li>
                  <strong>Unified representation:</strong> Even multi-step <code>RuleBasedStateMachine</code> traces are
                  just linear choice sequences (rule index, argument draws, repeat). Deleting a slice of bytes deletes
                  an entire API step cleanly!
                </li>
              </ul>
              <Callout kind="research" title="ECOOP 2020 Formalization">
                MacIver &amp; Donaldson (2020) proved that decoupling generation/reduction into a universal byte-stream
                IR allows domain-agnostic shrink passes (adaptive interval deletion, block swap, byte lowering) to achieve
                near-optimal 1-minimality across arbitrary user strategies.
              </Callout>
            </>
          ),
          terms: ['Type-Based Shrinking', 'Choice-Sequence Shrinking'],
          references: [
            {
              label: 'Test-Case Reduction via Test-Case Generation: Insights from the Hypothesis Reducer',
              authors: 'David R. MacIver & Alastair F. Donaldson',
              venue: 'ECOOP (LIPIcs)',
              year: 2020,
            },
          ],
        },
        {
          id: 'pbt-shrinking-state-trace',
          title: 'Step-by-Step Trace: Choice-Sequence Shrinking to a 1-Minimal Bug',
          subtitle: 'Tracing Delta Debugging Minimization (DDMin) and choice lowering from a 5-element failure to [0, 0]',
          tag: 'Mechanism · Shrink Trace',
          fragments: 0,
          takeaway:
            'Shrinking alternates structural deletion (halving/dropping choice intervals) with value minimization (binary-searching integers toward 0) until no single simplification still triggers the bug.',
          visual: (
            <StateTrace
              title="Conjecture Shrinking Trace: Bug Fails When List Contains Two Equal Adjacent Integers (len >= 2)"
              columns={['Shrinker State', 'Current Value', 'Pass Outcome']}
              steps={[
                {
                  label: 'Initial Failure',
                  summary:
                    'Random search hits a failure on a 5-element list. Hypothesis freezes the underlying choice sequence for reduction.',
                  status: 'fault',
                  state: {
                    choice_stream: '[len=5, 42, -17, 99, 99, 13]',
                    generated_xs: '[42, -17, 99, 99, 13]',
                    filter_len_ge_2: 'PASS (len=5 >= 2)',
                    property_oracle: 'FAIL (adjacent 99 == 99)',
                  },
                },
                {
                  label: 'Interval Delete (Prefix)',
                  summary:
                    'DDMin-style pass deletes prefix slice [42, -17] from the choice stream and replays the generator.',
                  status: 'normal',
                  state: {
                    choice_stream: '[len=3, 99, 99, 13]',
                    generated_xs: '[99, 99, 13]',
                    filter_len_ge_2: 'PASS (len=3 >= 2)',
                    property_oracle: 'FAIL (still reproduces bug!)',
                  },
                },
                {
                  label: 'Tail Trim & Guard Reject',
                  summary:
                    'Deleting tail [13] produces [99, 99] (fails!). Attempting to delete one more element yields len=1, rejected by .filter(len >= 2).',
                  status: 'normal',
                  state: {
                    choice_stream: '[len=2, 99, 99]',
                    generated_xs: '[99, 99]',
                    filter_len_ge_2: 'PASS (len=1 was rejected by filter)',
                    property_oracle: 'FAIL (minimal length = 2)',
                  },
                },
                {
                  label: 'Value Lowering → 1-Minimal',
                  summary:
                    'Shrinker lowers choice bytes toward 0 via binary search (99 → 0). Neither element can be removed or lowered further.',
                  status: 'ok',
                  state: {
                    choice_stream: '[len=2, 0, 0]',
                    generated_xs: '[0, 0]',
                    filter_len_ge_2: 'PASS (len=2 >= 2)',
                    property_oracle: 'FAIL (1-minimal counterexample!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                What does <strong>1-minimal</strong> mean? Adopted from Zeller &amp; Hildebrandt’s{' '}
                <strong>Delta Debugging Minimization (DDMin)</strong> algorithm (2002), a failing test case is 1-minimal
                if removing any single token/choice or making any single atomic shrink step causes the test to pass (or
                violate preconditions).
              </p>
              <Callout kind="production" title="Canonicalization Order in Shrinkers">
                Notice why Hypothesis shrinks <em>length/structure first</em> and <em>scalar magnitudes second</em>:
                shrinking <code>100</code> elements down to <code>2</code> elements first avoids wasting thousands of
                binary-search steps minimizing 98 irrelevant elements that are about to be deleted!
              </Callout>
            </>
          ),
          terms: ['Delta Debugging Minimization (DDMin)'],
          references: [
            {
              label: 'Simplifying and Isolating Failure-Inducing Input',
              authors: 'Andreas Zeller & Ralf Hildebrandt',
              venue: 'IEEE Transactions on Software Engineering',
              year: 2002,
            },
          ],
        },
        {
          id: 'pbt-magic-constant-wall',
          title: 'The Random Search Wall: Why Blind PBT Misses Magic Constants',
          subtitle: 'Quantifying why uniform generation stalls on multi-byte header, checksum, and parser branches',
          tag: 'Mechanism · Coverage Limit',
          fragments: 0,
          takeaway:
            'Blind Property-Based Testing receives only pass/fail feedback—no signal when it gets "close" to a branch condition—so matching a 32-bit header or 32-bit Cyclic Redundancy Check (CRC32) takes ~2^32 blind guesses.',
          visual: (
            <Derivation
              title="Why Pure Random PBT Stalls on Deep Parser Branches (Branch Probability Bound)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Single 32-Bit Magic Header Guard',
                  tex: 'P(\\text{bytes}[0..4] = \\texttt{0x89504E47}) = \\left(\\frac{1}{256}\\right)^4 = 2^{-32} \\approx 2.33 \\times 10^{-10}',
                  note: 'Testing 10,000 random inputs gives only a 0.00023% chance of ever entering the PNG body parser.',
                },
                {
                  label: 'Nested Dependent Guards Multiply Exponentially',
                  tex: 'P(\\text{header} \\land \\text{type}=\\texttt{IHDR} \\land \\text{CRC32}) = 2^{-32} \\cdot 2^{-32} \\cdot 2^{-32} = 2^{-96}',
                  note: 'Without structural generators or execution feedback, the probability collapses below 10^-28.',
                },
                {
                  label: 'Pass/Fail Oracle Gives Zero Gradient',
                  tex: '\\text{Oracle}(x) \\in \\{\\text{PASS},\\; \\text{FAIL}\\} \\implies \\text{no partial credit for matching 3 of 4 bytes}',
                  note: 'Matching "PNG" (3/4 bytes right) returns PASS just like "AAAA"—nothing tells PBT to keep "PNG*" and mutate only byte 4.',
                },
                {
                  label: 'The Missing Signal: Edge Coverage Feedback',
                  tex: '\\text{Save } x \\text{ iff } \\text{Edges}(x) \\setminus \\text{SeenEdges} \\neq \\emptyset',
                  note: 'When a binary is split or instrumented at branch edges, matching byte 1 unlocks a new edge and saves the prefix—turning 2^32 into 4 × 256 ≈ 1,024 steps!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step Derivation above to see the exact mathematical cliff where blind random generation
                fails: matching a single 4-byte magic header (<code>0x89504E47</code>) by uniform guessing succeeds with
                probability <MathFormula tex="2^{-32}" />—about 1 in 4.29 billion attempts! Worse, a pass/fail oracle gives
                zero gradient when an input matches 3 out of 4 bytes (<code>&quot;PNG&quot;</code>). Step 4 points to
                the cure: instrumenting branch edges so matching even byte 1 saves that prefix into a corpus queue,
                turning <MathFormula tex="2^{32}" /> guesses into roughly <MathFormula tex="4 \times 256 = 1{,}024" />{' '}
                steps—the foundation of <strong>Coverage-Guided Fuzzing</strong> in Topic 4.2.
              </p>
            </>
          ),
        },
        {
          id: 'check-pbt-shrinking',
          title: 'Diagnostic Check: Type-Based vs. Choice-Sequence Shrinking',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Choice-sequence shrinking reduces the PRNG draw stream and replays the generator, guaranteeing that .filter() and dependent flatmap() invariants hold on every candidate.',
          visual: (
            <CheckQuestion
              scenario="A generator builds a non-empty sorted list of timestamps by drawing `n = st.integers(min_value=2, max_value=20)` and then drawing `n` positive deltas added cumulatively, guarded by `.filter(lambda xs: xs[-1] < 10_000)`. A test fails on a 12-element list."
              prompt="Why can classic post-hoc type shrinking fail on this counterexample, and how does Hypothesis Conjecture avoid that failure?"
              options={[
                {
                  id: 'a',
                  label: 'Type shrinking fails because Python lists are immutable; Conjecture uses AddressSanitizer shadow memory to mutate lists in-place',
                  detail: 'Sanitizers accelerate Python list slicing by 8x.',
                },
                {
                  id: 'b',
                  label: 'Type shrinking always terminates at length 0; Conjecture disables .filter() during shrinking so length 1 is accepted',
                  detail: 'Bypassing filters during reduction yields shorter outputs.',
                },
                {
                  id: 'c',
                  label: 'Type shrinking cannot shrink integers; Conjecture replaces all numbers with 0xFF bytes without re-running the test',
                  detail: 'Constant 0xFF bytes match every timestamp filter.',
                },
                {
                  id: 'd',
                  label: 'Post-hoc type shrinking edits the output list directly (risking unsorted lists or wrong length), whereas Conjecture shrinks the underlying PRNG choice stream and replays the generator with all guards intact',
                  detail: 'Replaying the generator from reduced choice bytes enforces cumulative sorting and `.filter()` automatically.',
                },
              ]}
              correctId="d"
              explanation="Because the timestamps depend cumulatively on `n` and the `.filter()` predicate, mutating the final list post-hoc can break sorting or violate the upper bound—or waste work outside the valid input domain. Hypothesis Conjecture operates on the linear byte choice stream and re-runs the generator on every shrink step, so invalid candidates are rejected automatically and every preserved failure satisfies all generator invariants."
            />
          ),
          notes: (
            <>
              <p>
                Keep in mind: if your <code>.filter()</code> rejects &gt;99% of random draws, both generation and
                shrinking become slow—prefer constructive generation (e.g., generating deltas directly) over heavy{' '}
                <code>.filter()</code> rejection!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
