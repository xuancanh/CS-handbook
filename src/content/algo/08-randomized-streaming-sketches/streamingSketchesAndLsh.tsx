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
import { RandomizedSketchLab } from './labs/RandomizedSketchLab';

function AlgorithmRvsLSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Vitter Algorithm R requiring O(N) Random Number Generator calls versus Li Algorithm L using geometric skip jumps in O(k(1 + log(N/k))) time"
    >
      <defs>
        <marker id="algo08-jump-arc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Random Number Generator (RNG) Cost: Algorithm R (Per-Item) vs. Algorithm L (Geometric Jumps)
      </text>

      {/* Top row: Algorithm R */}
      <rect x="24" y="46" width="792" height="68" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.3" />
      <text x="38" y="65" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Algorithm R: O(N) RNG calls — draws j in [0..i] on EVERY stream item
      </text>
      {Array.from({ length: 12 }).map((_, idx) => {
        const bx = 38 + idx * 63;
        return (
          <g key={`r-box-${idx}`}>
            <rect x={bx} y="76" width="54" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.2" />
            <text x={bx + 27} y="94" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              rng({idx + 3})
            </text>
          </g>
        );
      })}

      {/* Bottom row: Algorithm L */}
      <rect x="24" y="124" width="792" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="38" y="143" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Algorithm L: O(k (1 + log(N/k))) jumps — skips rejected gaps directly
      </text>
      {Array.from({ length: 12 }).map((_, idx) => {
        const bx = 38 + idx * 63;
        const hit = idx === 0 || idx === 3 || idx === 9;
        return (
          <g key={`l-box-${idx}`}>
            <rect
              x={bx}
              y="158"
              width="54"
              height="28"
              rx="5"
              fill={hit ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
              stroke={hit ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={hit ? '1.6' : '1'}
              strokeDasharray={hit ? undefined : '3 3'}
            />
            <text x={bx + 27} y="176" textAnchor="middle" fontSize="9.5" fontWeight={hit ? '700' : '400'} fontFamily="var(--font-mono)" fill={hit ? 'var(--ok)' : 'var(--text-muted)'}>
              {hit ? 'SWAP' : 'skip'}
            </text>
          </g>
        );
      })}
      <path d="M 65 158 Q 160 134, 248 156" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo08-jump-arc)" />
      <path d="M 254 158 Q 440 132, 626 156" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo08-jump-arc)" />
    </svg>
  );
}

function MinHashSignatureSvg() {
  const rows = [
    { fn: 'h_1(x)', a: '14', b: '14', match: true },
    { fn: 'h_2(x)', a: '03', b: '29', match: false },
    { fn: 'h_3(x)', a: '41', b: '41', match: true },
    { fn: 'h_4(x)', a: '08', b: '17', match: false },
    { fn: 'h_5(x)', a: '22', b: '22', match: true },
  ];

  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="MinHash compressing massive shingle sets A and B into k-element minimum hash signatures whose fraction of matching rows estimates Jaccard similarity"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        MinHash Unbiased Jaccard Estimator: Pr[min h(A) == min h(B)] = |A intersect B| / |A union B|
      </text>

      {/* Left: Set overlap */}
      <rect x="24" y="46" width="278" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <circle cx="132" cy="116" r="46" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="192" cy="116" r="46" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="108" y="119" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A \ B
      </text>
      <text x="162" y="119" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A n B
      </text>
      <text x="216" y="119" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        B \ A
      </text>
      <text x="163" y="182" textAnchor="middle" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Minimum element in A U B hits A n B w.p. J(A,B)
      </text>

      {/* Right: k=5 Signature Table */}
      <rect x="318" y="46" width="498" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="334" y="66" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        k = 5 Independent Hash Rows -&gt; J_hat(A, B) = 3 / 5 = 0.60
      </text>
      {rows.map((r, idx) => {
        const rx = 334 + idx * 94;
        return (
          <g key={r.fn}>
            <rect
              x={rx}
              y="78"
              width="84"
              height="104"
              rx="6"
              fill={r.match ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={r.match ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth="1.4"
            />
            <text x={rx + 42} y="97" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {r.fn}
            </text>
            <text x={rx + 42} y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              A: {r.a}
            </text>
            <text x={rx + 42} y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              B: {r.b}
            </text>
            <text x={rx + 42} y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={r.match ? 'var(--ok)' : 'var(--danger)'}>
              {r.match ? 'EQUAL' : 'DIFF'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const ALG_R_CODE = `import random

def reservoir_sample_r(stream, k):
    reservoir = []
    for i, item in enumerate(stream):
        if i < k:
            reservoir.append(item)
        else:
            j = random.randint(0, i)
            if j < k:
                reservoir[j] = item
    return reservoir`;

const ALG_L_CODE = `import math, random

def reservoir_sample_l(stream, k):
    it = iter(stream)
    reservoir = [next(it) for _ in range(k)]
    w = math.exp(math.log(random.random()) / k)
    idx = k - 1
    while True:
        skip = math.floor(math.log(random.random()) / math.log(1.0 - w))
        idx += skip + 1
        item = advance_stream_by(it, skip + 1)
        if item is None:
            return reservoir
        reservoir[random.randrange(k)] = item
        w *= math.exp(math.log(random.random()) / k)`;

const MISRA_GRIES_CODE = `def misra_gries(stream, k):
    counters = {}
    for x in stream:
        if x in counters:
            counters[x] += 1
        elif len(counters) < k - 1:
            counters[x] = 1
        else:
            for key in list(counters.keys()):
                counters[key] -= 1
                if counters[key] == 0:
                    del counters[key]
    return counters`;

export const streamingSketchesAndLshTopic: Topic = {
  id: 'streaming-sketches-and-lsh',
  number: '8.2',
  title: 'Reservoir Sampling, MinHash LSH & Streaming Heavy Hitters',
  summary:
    'Sample uniformly over unbounded streams via Algorithm R and jump Algorithm L, compress sets via MinHash and Locality-Sensitive Hashing (LSH), and track deterministic heavy hitters via Misra–Gries.',
  status: 'ready',
  sections: [
    {
      id: 'reservoir-sampling-r-and-l',
      number: '8.2.1',
      title: 'Reservoir Sampling: Algorithm R & Jump Algorithm L',
      depth: 'mechanism',
      summary:
        'Draw exact uniform k-element samples from unknown-length data streams in O(k) memory, then eliminate O(N) per-item RNG draws via geometric gap jumping.',
      prerequisites: ['Section 8.1.1 (Randomized Expectations)'],
      terms: ['Reservoir Sampling', 'Algorithm R', 'Algorithm L', 'Random Number Generator (RNG)'],
      slides: [
        {
          id: 'reservoir-algorithm-r',
          title: 'Vitter’s Algorithm R: Uniform Sampling on Unbounded Streams',
          subtitle: 'Maintain exact k / (i + 1) inclusion probability at every index i without knowing total stream length N upfront',
          tag: 'Mechanism · Streaming Sampling',
          fragments: 1,
          takeaway:
            'Keeping the first k items and swapping item i into a random slot j in [0..i] when j < k preserves exact k/(i+1) uniformity at every prefix.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Vitter's Algorithm R (Single-Pass O(k) Space)"
                filename="reservoir_r.py"
                language="python"
                code={ALG_R_CODE}
                steps={[
                  {
                    title: 'Fill Initial Reservoir of Size k',
                    lines: [6, 7],
                    tag: 'Base Case',
                    explanation:
                      'After seeing the first k items (indices 0..k-1), every item is inside the reservoir with probability k/k = 1.',
                  },
                  {
                    title: 'Accept Item i With Probability k / (i + 1)',
                    lines: [9, 10, 11],
                    tag: 'Inductive Step',
                    explanation:
                      'Draw j uniformly from {0..i}. If j < k (probability k/(i+1)), item i replaces reservoir[j]; otherwise item i is discarded.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Inductive Proof of Exact Uniformity"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Inductive Hypothesis After Step i - 1',
                      tex: '\\forall t &lt; i,\\quad \\Pr[x_t \\in R_{i-1}] = \\frac{k}{i}',
                      note: 'True at base case i = k since all first k items sit in R_{k-1} with probability 1.',
                    },
                    {
                      label: 'Survival of Prior Resident x_t at Step i',
                      tex: '\\Pr[x_t \\in R_i] = \\frac{k}{i} \\cdot \\left(1 - \\frac{1}{i + 1}\\right) = \\frac{k}{i} \\cdot \\frac{i}{i + 1} = \\frac{k}{i + 1}',
                      note: 'x_t is evicted if and only if j lands on x_t’s exact slot among i + 1 choices (probability 1/(i+1)).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that Algorithm R produces an unweighted uniform sample without replacement in strict{' '}
                <MathFormula tex="O(k)" /> space. When streams carry positive item weights <MathFormula tex="w_i" />,
                A-Res (Efraimidis–Spirakis) assigns each item key <MathFormula tex="u_i^{1/w_i}" /> and maintains a
                size-<MathFormula tex="k" /> min-heap.
              </p>
            </>
          ),
          terms: ['Reservoir Sampling', 'Algorithm R'],
          references: [
            {
              label: 'Random Sampling with a Reservoir',
              authors: 'Vitter, J. S.',
              venue: 'ACM Transactions on Mathematical Software (TOMS), 11(1), 37–57',
              year: 1985,
            },
          ],
        },
        {
          id: 'reservoir-algorithm-l',
          title: 'Li’s Algorithm L: O(k(1 + log(N/k))) Geometric Skip Jumps',
          subtitle: 'Why call a Random Number Generator (RNG) N times when 99.99% of late stream items are rejected?',
          tag: 'Mechanism · Skip-Scan Optimization',
          fragments: 1,
          takeaway:
            'Sampling the exact geometric number of skipped items directly cuts RNG calls and branch work from O(N) down to O(k(1 + log(N/k))).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AlgorithmRvsLSvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Algorithm L (Kim-Hung Li, 1994)"
                  filename="reservoir_l.py"
                  language="python"
                  code={ALG_L_CODE}
                  steps={[
                    {
                      title: 'Maintain Upper-Bound Acceptance Parameter W',
                      lines: [6, 14],
                      tag: 'Order Statistic',
                      explanation:
                        'W tracks exp(ln(U)/k), the distribution of the largest of k uniforms; each accepted item shrinks W geometrically.',
                    },
                    {
                      title: 'Compute Geometric Skip Gap in O(1)',
                      lines: [9, 10, 11],
                      tag: 'O(k log(N/k))',
                      explanation:
                        'floor(ln(rand()) / ln(1 - W)) gives the exact number of rejected items to jump over—vital when seeking on columnar files or parquet blocks.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                For <MathFormula tex="N = 10^9" /> events and sample size <MathFormula tex="k = 1000" />, Algorithm R
                executes <MathFormula tex="10^9" /> Random Number Generator (RNG) draws, whereas Algorithm L makes
                roughly <MathFormula tex="k \ln(N/k) \approx 13{,}800" /> draws—over{' '}
                <strong>70,000x fewer</strong> RNG invocations.
              </p>
            </>
          ),
          terms: ['Algorithm L', 'Random Number Generator (RNG)'],
          references: [
            {
              label: 'Reservoir-Sampling Algorithms of Time Complexity O(n(1 + log(N/n)))',
              authors: 'Li, K.-H.',
              venue: 'ACM Transactions on Mathematical Software (TOMS), 20(4), 481–493',
              year: 1994,
            },
          ],
        },
        {
          id: 'check-reservoir-sampling',
          title: 'Diagnostic Check: Algorithm R vs. Algorithm L',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Algorithm L generates the exact same distribution as Algorithm R while jumping rejected items in O(k(1 + log(N/k))) RNG calls.',
          visual: (
            <CheckQuestion
              scenario="A telemetry pipeline samples k = 500 traces uniformly from a stream of N = 10^8 events stored in an indexed log where seeking forward skips uninspected blocks without Random Number Generator (RNG) calls."
              prompt="Why does switching from Vitter's Algorithm R to Li's Algorithm L dramatically cut CPU overhead?"
              options={[
                {
                  id: 'a',
                  label: 'Algorithm R skips elements using geometric gaps of O(log N)',
                  detail: 'Geometric skips avoid inspecting rejected items in Algorithm R.',
                },
                {
                  id: 'b',
                  label: 'Uniform reservoir sampling requires two passes to find N',
                  detail: 'The denominator N must be known before choosing probabilities.',
                },
                {
                  id: 'c',
                  label: 'Algorithm L draws O(k(1 + log(N/k))) random skip lengths',
                  detail: 'Rejected items are jumped directly without per-item RNG calls.',
                },
                {
                  id: 'd',
                  label: 'Algorithm L swaps only when the incoming key beats max hash',
                  detail: 'A min-heap of k hash tags keeps memory bounded to O(k log N).',
                },
              ]}
              correctId="c"
              explanation="Algorithm R calls the RNG on all N = 10^8 items even when acceptance probability k/(i+1) approaches 0.0005%. Algorithm L draws exact geometric skip distances between accepted items, needing only O(k(1 + log(N/k))) RNG calls (~6,100 total) and producing the exact same uniform sample."
            />
          ),
          notes: (
            <>
              <p>
                Option D describes weighted priority-heap sampling (A-Res), which costs <MathFormula tex="O(N)" /> hash
                evaluations unless combined with jump skips.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'minhash-and-lsh',
      number: '8.2.2',
      title: 'MinHash Jaccard Estimator & Locality-Sensitive Hashing (LSH)',
      depth: 'internals',
      summary:
        'Compress high-dimensional sets into O(k) MinHash signatures with unbiased Jaccard collisions, then use LSH banding to turn O(M^2) similarity search into sublinear bucket lookups.',
      prerequisites: ['Section 8.1.1 (Tail Bounds)'],
      terms: ['MinHash', 'Jaccard Similarity', 'Locality-Sensitive Hashing (LSH)', 'S-Curve Banding'],
      slides: [
        {
          id: 'minhash-jaccard-estimator',
          title: 'MinHash: Unbiased Jaccard Similarity in O(k) Fixed Space',
          subtitle: 'Compress million-shingle documents into k integer minimums whose collision fraction estimates |A n B| / |A U B|',
          tag: 'Internals · Set Sketching',
          fragments: 2,
          takeaway:
            'For a random permutation (or min-wise independent hash h), min h(A) == min h(B) occurs iff the global minimum of A U B lies in A n B, which happens with probability J(A, B).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MinHashSignatureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Permutation Minimums Equal Jaccard</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="x^* = \arg\min_{x \in A \cup B} \pi(x)" /> under a uniform permutation{' '}
                      <MathFormula tex="\pi" />. Every element in <MathFormula tex="A \cup B" /> is equally likely to
                      be <MathFormula tex="x^*" />, and <MathFormula tex="\min \pi(A) = \min \pi(B)" /> holds if and
                      only if <MathFormula tex="x^* \in A \cap B" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Standard Error &amp; One-Permutation Optimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Averaging <MathFormula tex="k" /> independent hashes yields standard error{' '}
                      <MathFormula tex="\sigma = \sqrt{J(1-J)/k} \le \frac{1}{2\sqrt{k}}" /> (<MathFormula tex="k=400" />{' '}
                      gives <MathFormula tex="\sigma \le 0.025" />). <em>Bottom-k</em> MinHash computes{' '}
                      <MathFormula tex="k" /> smallest values from a single hash pass!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Broder (1997) introduced MinHash for near-duplicate web-page detection at AltaVista. Instead of storing{' '}
                <MathFormula tex="O(|A|)" /> shingle hashes per document, storing just <MathFormula tex="k \approx 128" />{' '}
                64-bit integers uses 1 KB per document regardless of document size.
              </p>
            </>
          ),
          terms: ['MinHash', 'Jaccard Similarity'],
          references: [
            {
              label: 'On the Resemblance and Containment of Documents',
              authors: 'Broder, A. Z.',
              venue: 'Compression and Complexity of Sequences (SEQUENCES), IEEE',
              year: 1997,
            },
          ],
        },
        {
          id: 'lsh-banding-s-curve',
          title: 'Locality-Sensitive Hashing (LSH): Banding & S-Curve Amplification',
          subtitle: 'Avoid O(M^2) pairwise signature scans by hashing b bands of r rows into candidate buckets',
          tag: 'Internals · Sublinear Retrieval',
          fragments: 1,
          takeaway:
            'Partitioning k = b*r MinHash rows into b bands of r rows turns collision probability into 1 - (1 - s^r)^b, sharpening into a steep step filter around s* ~ (1/b)^(1/r).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Deriving the LSH Banding S-Curve Probability"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'All r Rows in One Band Must Match (AND Amplification)',
                    tex: '\\Pr[\\text{band}_j(A) = \\text{band}_j(B)] = s^r \\quad (\\text{where } s = J(A, B))',
                    note: 'A single band acts like an r-way AND gate, suppressing low similarity s (e.g., 0.2^5 = 0.00032).',
                  },
                  {
                    label: 'At Least One of b Bands Matches (OR Amplification)',
                    tex: '\\Pr[\\text{candidate}(A, B)] = 1 - \\left(1 - s^r\\right)^b',
                    note: 'Hash each b-th band vector of length r into a hash table; any collision emits (A, B) as a candidate pair.',
                  },
                  {
                    label: 'Steep Inflection Threshold s*',
                    tex: 's^* \\approx \\left(\\frac{1}{b}\\right)^{1/r}',
                    note: 'Example: k = 100 rows as b = 20 bands of r = 5 rows gives threshold s* = (1/20)^(1/5) = 0.549: s=0.2 collides 0.6%, while s=0.8 collides 99.96%!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Tuning False Positives vs. False Negatives">
                  Increasing <strong>rows per band</strong> <MathFormula tex="r" /> (for fixed <MathFormula tex="k" />)
                  shifts <MathFormula tex="s^*" /> upward, eliminating false positives at the risk of missing borderline
                  pairs. Increasing <strong>bands</strong> <MathFormula tex="b" /> shifts <MathFormula tex="s^*" />{' '}
                  downward, maximizing recall before exact verification on candidates.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Indyk and Motwani (1998) formalized Locality-Sensitive Hashing (LSH) for general metrics: any hash family
                where <MathFormula tex="\Pr[h(x)=h(y)] \ge p_1" /> for near items and <MathFormula tex="\le p_2" />{' '}
                for far items supports <MathFormula tex="O(n^\rho)" /> query time with{' '}
                <MathFormula tex="\rho = \frac{\ln(1/p_1)}{\ln(1/p_2)} < 1" />.
              </p>
            </>
          ),
          terms: ['Locality-Sensitive Hashing (LSH)', 'S-Curve Banding'],
          references: [
            {
              label: 'Approximate Nearest Neighbors: Towards Removing the Curse of Dimensionality',
              authors: 'Indyk, P., & Motwani, R.',
              venue: 'ACM Symposium on Theory of Computing (STOC)',
              year: 1998,
            },
          ],
        },
        {
          id: 'check-minhash-lsh',
          title: 'Diagnostic Check: Tuning Locality-Sensitive Hashing (LSH) Bands (b, r)',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Higher r raises the S-curve cutoff s* ~ (1/b)^(1/r), aggressively filtering out low-Jaccard false positives.',
          visual: (
            <CheckQuestion
              scenario="Your deduplication service uses k = 100 MinHash rows split into b = 25 bands of r = 4 rows (threshold s* ~ 0.45). Too many false-positive document pairs with Jaccard s = 0.25 are colliding and overloading the exact verifier."
              prompt="How should you re-partition the same k = 100 MinHash rows to suppress s = 0.25 collisions while keeping s >= 0.85 pairs?"
              options={[
                {
                  id: 'a',
                  label: 'Decrease r to 2 and increase b to 50 for steeper cutoff',
                  detail: 'Smaller row bands narrow the transition around threshold s*.',
                },
                {
                  id: 'b',
                  label: 'Compute exact pairwise Jaccard across all M^2 pairs first',
                  detail: 'Exact scoring prevents band collisions on dissimilar pairs.',
                },
                {
                  id: 'c',
                  label: 'Keep b*r constant while reducing r to suppress noise pairs',
                  detail: 'Fewer rows per band reject low-similarity pairs exponentially.',
                },
                {
                  id: 'd',
                  label: 'Increase rows per band r to shift s* ~ (1/b)^(1/r) higher',
                  detail: 'More matching rows per band filter out low-Jaccard pairs.',
                },
              ]}
              correctId="d"
              explanation="At b=25, r=4, pairs with s=0.25 collide with prob 1 - (1 - 0.25^4)^25 = 9.3%. Switching to b=20 bands of r=5 rows shifts the threshold s* ~ (1/20)^(1/5) = 0.55 and drops s=0.25 collisions to 1 - (1 - 0.25^5)^20 = 1.9% while keeping s=0.85 recall above 99.98%."
            />
          ),
          notes: (
            <>
              <p>
                Notice Option A moves in the wrong direction: at <MathFormula tex="b=50, r=2" />,{' '}
                <MathFormula tex="1 - (1 - 0.25^2)^{50} \approx 96\%" /> of dissimilar <MathFormula tex="s=0.25" /> pairs
                would collide!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'misra-gries-sota-and-lab',
      number: '8.2.3',
      title: 'Misra–Gries Heavy Hitters, Production Sketches & Interactive Lab',
      depth: 'sota',
      summary:
        'Prove deterministic O(k)-space heavy-hitter tracking via Misra–Gries, contrast deterministic vs. probabilistic production sketches (Count–Min Sketch, HyperLogLog), and run the Step-0 POE Lab.',
      prerequisites: [
        'Section 8.1.2 (Quickselect & Karger Min-Cut)',
        'Section 8.2.1 (Reservoir Sampling)',
        'Section 8.2.2 (MinHash & LSH)',
      ],
      terms: ['Misra–Gries Summary', 'Heavy Hitters', 'Count–Min Sketch (CMS)', 'HyperLogLog (HLL)'],
      slides: [
        {
          id: 'misra-gries-heavy-hitters',
          title: 'Deterministic Heavy Hitters: Misra–Gries k-Counter Summary',
          subtitle: 'Generalize Boyer–Moore majority vote to find every item with frequency f_x > N / k in strict O(k) memory',
          tag: 'SOTA · Deterministic Streaming',
          fragments: 1,
          takeaway:
            'Every full-map decrement deletes k distinct items from the stream, happening <= N/k times and guaranteeing f_x - N/k <= c_x <= f_x with zero false negatives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Misra–Gries Heavy Hitters (k - 1 Counters)"
                filename="misra_gries.py"
                language="python"
                code={MISRA_GRIES_CODE}
                steps={[
                  {
                    title: 'Increment Existing Key or Allocate Free Slot',
                    lines: [4, 5, 6, 7],
                    tag: 'O(1) Update',
                    explanation:
                      'If x is tracked, increment its count; otherwise if fewer than k - 1 keys are stored, insert x with count 1.',
                  },
                  {
                    title: 'Decrement All k - 1 Counters Together',
                    lines: [8, 9, 10, 11, 12],
                    tag: 'Key Invariant',
                    explanation:
                      'When a k-th distinct key arrives on a full map, decrementing all k - 1 keys plus discarding the incoming item removes k distinct items simultaneously.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Misra–Gries Trace on Stream [A, B, C, A, D, A, E, A] (N = 8, k = 3, Max 2 Slots)"
                  columns={['State Field', 'Snapshot', 'Transition']}
                  steps={[
                    {
                      label: 'Read A, B',
                      summary: 'Both A and B fit in the k - 1 = 2 counter slots.',
                      state: {
                        StreamSeen: '[A, B]',
                        Counters: '{A: 1, B: 1}',
                        DecrementRounds: '0',
                      },
                    },
                    {
                      label: 'Arrive C (Full)',
                      summary: '3rd distinct key triggers decrement of {A, B, C}; both counters drop to 0 and evict.',
                      status: 'fault',
                      state: {
                        StreamSeen: '[A, B, C]',
                        Counters: '{} (evicted A, B)',
                        DecrementRounds: '1 (3 items removed)',
                      },
                    },
                    {
                      label: 'Read A, D, A, E',
                      summary: 'A reaches 2, D is 1, then E triggers 2nd decrement leaving A=1 and evicting D.',
                      state: {
                        StreamSeen: '[..., A, D, A, E]',
                        Counters: '{A: 1}',
                        DecrementRounds: '2 (6 items removed)',
                      },
                    },
                    {
                      label: 'Final A (N=8)',
                      summary: 'A ends at c_A = 2 >= f_A - N/3 = 4 - 2.67 = 1.33. Never misses a heavy hitter!',
                      status: 'ok',
                      state: {
                        StreamSeen: '[A, B, C, A, D, A, E, A]',
                        Counters: '{A: 2}',
                        DecrementRounds: '2 (<= floor(8/3))',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Set <MathFormula tex="k = \lceil 1/\varepsilon \rceil" /> to capture every key exceeding{' '}
                <MathFormula tex="\varepsilon N" /> occurrences in <MathFormula tex="O(1/\varepsilon)" /> words—with zero
                randomness! Note that Misra–Gries can leave low-frequency keys that arrived near the end of the stream,
                so a second exact pass (or threshold filter <MathFormula tex="c_x > N/k" />? Wait: a heavy hitter can have{' '}
                <MathFormula tex="c_x" /> down to <MathFormula tex="f_x - N/k" />, so if you need exact frequencies, run a
                second pass counting only the <MathFormula tex="k-1" /> surviving candidates).
              </p>
            </>
          ),
          terms: ['Misra–Gries Summary', 'Heavy Hitters'],
          references: [
            {
              label: 'Finding Repeated Elements',
              authors: 'Misra, J., & Gries, D.',
              venue: 'Science of Computer Programming, 2(2), 143–152',
              year: 1982,
            },
          ],
        },
        {
          id: 'production-sketches-sota',
          title: 'Production Streaming Sketches: Misra–Gries, Count–Min Sketch & HyperLogLog',
          subtitle: 'Memory scaling at 1% relative error (eps = 0.01) over a 100M-event telemetry stream',
          tag: 'SOTA · Sketch Trade-Offs',
          fragments: 1,
          takeaway:
            'Misra–Gries gives deterministic heavy-hitter guarantees, Count–Min Sketch (CMS) supports mergeable point-frequency queries, and HyperLogLog (HLL) tracks distinct cardinality in ~1.5 KB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Sketch Memory Footprint at eps = 0.01 (1% Error) Over 100M Unique-Candidate Events"
                defaultScale="log"
                items={[
                  {
                    label: 'Exact HashMap',
                    sublabel: 'O(N) keys x 32 bytes',
                    value: 3200000,
                    displayValue: '~3.2 GB',
                    tone: 'danger',
                  },
                  {
                    label: 'Count–Min Sketch (CMS)',
                    sublabel: 'w = ceil(e/eps) x d = ln(1/delta) counters (delta=0.001)',
                    value: 7.6,
                    displayValue: '~7.6 KB',
                    tone: 'accent',
                  },
                  {
                    label: 'Misra–Gries Summary',
                    sublabel: 'k = 1/eps = 100 counters (deterministic)',
                    value: 3.2,
                    displayValue: '~3.2 KB',
                    tone: 'ok',
                  },
                  {
                    label: 'HyperLogLog (HLL)',
                    sublabel: '2048 6-bit registers (1.04 / sqrt(m) ~ 2.3% std err)',
                    value: 1.5,
                    displayValue: '~1.5 KB',
                    tone: 'purple',
                  },
                ]}
                footnote="Log10 scale in KB: sublinear sketches compress gigabyte telemetry tables into L1-cache-resident arrays."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Mergeability & Distributed Telemetry (ClickHouse, Redis, DataSketches)">
                  <strong>Count–Min Sketch (CMS)</strong> is linear—summing two shard sketches element-wise yields the
                  exact global sketch, answering point queries <MathFormula tex="\hat{f}_x \le f_x + \varepsilon N" />{' '}
                  via row-minimums. <strong>HyperLogLog (HLL)</strong> merges via element-wise <code>max</code> of
                  leading-zero registers (used in Redis <code>PFADD</code>/<code>PFCOUNT</code>), while{' '}
                  <strong>Misra–Gries</strong> requires merge-and-prune passes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the polarity of one-sided error across sketches: Misra–Gries{' '}
                <em>underestimates</em> (<MathFormula tex="f_x - N/k \le \hat{f}_x \le f_x" />), whereas Count–Min Sketch
                always <em>overestimates</em> (<MathFormula tex="f_x \le \hat{f}_x \le f_x + \varepsilon N" />) because
                hash collisions only add positive counts.
              </p>
            </>
          ),
          terms: ['Count–Min Sketch (CMS)', 'HyperLogLog (HLL)'],
          references: [
            {
              label: 'An Improved Data Stream Summary: The Count-Min Sketch and its Applications',
              authors: 'Cormode, G., & Muthukrishnan, S.',
              venue: 'Journal of Algorithms, 55(1), 58–75',
              year: 2005,
            },
            {
              label: 'HyperLogLog: the analysis of a near-optimal cardinality estimation algorithm',
              authors: 'Flajolet, P., Fusy, É., Gandouet, O., & Meunier, F.',
              venue: 'Discrete Mathematics & Theoretical Computer Science (AofA)',
              year: 2007,
            },
          ],
        },
        {
          id: 'randomized-sketch-lab-slide',
          title: 'Interactive Lab: Randomized Algorithms & Streaming Sketches',
          subtitle: 'Predict at Step 0, then trace Karger Min-Cut, Reservoir Sampling, MinHash LSH, and Misra–Gries',
          tag: 'Interactive Lab · Ch 8',
          fragments: 0,
          takeaway:
            'Every randomized and streaming algorithm trades exact deterministic memory or worst-case guarantees for mathematically bounded error invariants.',
          visual: <RandomizedSketchLab />,
          notes: (
            <>
              <p>
                Work through all four presets from Step 0 (Predict before advancing):
              </p>
              <ol>
                <li>
                  <strong>Karger Min-Cut:</strong> Watch internal contractions preserve the 2-edge cut and verify the{' '}
                  <MathFormula tex="1/\binom{n}{2}" /> survival bound.
                </li>
                <li>
                  <strong>Reservoir Alg R:</strong> Trace slot swaps and skips maintaining exact{' '}
                  <MathFormula tex="k/(i+1)" /> uniformity.
                </li>
                <li>
                  <strong>MinHash + LSH:</strong> Observe how 1 matching 3-row band emits a candidate pair via the
                  S-curve <MathFormula tex="1 - (1 - s^r)^b" />.
                </li>
                <li>
                  <strong>Misra–Gries k=3:</strong> Watch two simultaneous decrement rounds leave{' '}
                  <MathFormula tex="c_A = 2 \ge f_A - N/3" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-streaming-sketches',
          title: 'Diagnostic Check: Misra–Gries vs. Probabilistic Sketches',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Misra–Gries deterministically guarantees zero false negatives for f_x > N/k in O(k) space, underestimating counts by at most N/k.',
          visual: (
            <CheckQuestion
              scenario="A network router must emit every flow exceeding 5% of total packet volume (f_x > N/20) using bounded O(k) memory and zero probability of missing a true heavy hitter—even under adversarial packet streams."
              prompt="Which streaming summary satisfies this zero-false-negative deterministic guarantee, and what caveat applies?"
              options={[
                {
                  id: 'a',
                  label: 'Count-Min Sketch guarantees zero false positives on point queries',
                  detail: 'Hash collisions cancel out when taking the minimum across rows.',
                },
                {
                  id: 'b',
                  label: 'Misra-Gries catches all f_x > N/k keys with c_x >= f_x - N/k',
                  detail: 'Surviving keys may include false positives, needing a 2nd pass.',
                },
                {
                  id: 'c',
                  label: 'HyperLogLog outputs exact top-k heavy hitters in 1.5 KB of RAM',
                  detail: 'Leading-zero registers track item frequencies without hash maps.',
                },
                {
                  id: 'd',
                  label: 'Misra-Gries requires i.i.d. random hashes to avoid overcounting',
                  detail: 'Universal hashing prevents adversarial frequency underestimation.',
                },
              ]}
              correctId="b"
              explanation="Misra–Gries with k = 20 (19 counters) is completely deterministic—immune to hash-collision adversaries—and guarantees every item with f_x > N/20 remains in the map with c_x >= f_x - N/20 > 0 (zero false negatives). However, non-heavy items arriving late can survive in the map (false positives), so exact filtering requires a second pass."
            />
          ),
          notes: (
            <>
              <p>
                With Chapter 8 complete, you now control the probabilistic and streaming toolkit: Las Vegas vs. Monte
                Carlo amplification, Quickselect and Karger Min-Cut, Algorithm R/L reservoir sampling, MinHash + LSH
                sublinear search, and deterministic Misra–Gries vs. CMS/HLL sketches.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
