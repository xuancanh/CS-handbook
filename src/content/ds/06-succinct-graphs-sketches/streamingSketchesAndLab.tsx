import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';
import { SuccinctRankSelectLab } from './labs/SuccinctRankSelectLab';

export function QuantileComparisonSvg() {
  return (
    <svg
      viewBox="0 0 840 234"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of KLL Sketch compactor hierarchy guaranteeing additive rank error epsilon times N versus DDSketch logarithmic buckets guaranteeing relative value error alpha"
    >
      <defs>
        <marker
          id="ds6-qtl-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: KLL Sketch */}
      <rect x="12" y="10" width="398" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. KLL Sketch (Karnin–Lang–Liberty) — Rank Error ±εN
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        Compactor levels halve weight 2^h when full (evens/odds random coin)
      </text>

      {/* Level 2 */}
      <rect x="28" y="62" width="150" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="103" y="78" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        L2 (wt=4): [12, 840]
      </text>
      {/* Level 1 */}
      <rect x="28" y="100" width="246" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="151" y="116" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        L1 (wt=2): [45, 190, 620, 1400]
      </text>
      {/* Level 0 */}
      <rect x="28" y="138" width="366" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="211" y="154" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        L0 (wt=1): incoming raw samples -&gt; sort &amp; promote 1/2
      </text>

      {/* Promotion arrows placed clear in right margin */}
      <line x1="295" y1="138" x2="295" y2="112" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#ds6-qtl-arr)" />
      <rect x="303" y="115" width="90" height="16" rx="4" fill="var(--accent-soft)" />
      <text x="348" y="126" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        compact 1/2
      </text>
      <line x1="205" y1="100" x2="205" y2="74" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#ds6-qtl-arr)" />
      <rect x="213" y="77" width="90" height="16" rx="4" fill="var(--accent-soft)" />
      <text x="258" y="88" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        compact 1/2
      </text>

      <rect x="28" y="178" width="366" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="211" y="198" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Optimal O((1/ε)·√log(1/δ)) space · Best for arbitrary distributions
      </text>

      {/* Right: DDSketch */}
      <rect x="430" y="10" width="398" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="446" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. DDSketch — Relative Value Error |q̂ − q| ≤ α·q
      </text>
      <text x="446" y="48" fontSize="9.4" fill="var(--text-muted)">
        Log-exponential buckets B_i = [γ^i, γ^(i+1)) with γ = (1+α)/(1-α)
      </text>

      {/* Log buckets */}
      {[
        { lbl: 'B₀ [1.00, 1.02)', cnt: '412' },
        { lbl: 'B₁ [1.02, 1.04)', cnt: '895' },
        { lbl: 'B_k [40.0, 40.8) ms', cnt: '19' },
        { lbl: 'B_m [58.8, 60.0) s', cnt: '2' },
      ].map((b, idx) => {
        const y = 62 + idx * 27;
        return (
          <g key={b.lbl}>
            <rect x="446" y={y} width="234" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="456" y={y + 14} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {b.lbl}
            </text>
            <rect x="688" y={y} width="124" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="750" y={y + 14} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              count = {b.cnt}
            </text>
          </g>
        );
      })}

      <rect x="446" y="178" width="366" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="629" y="198" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Monoid bin sum across pods · Exact ±α value error on p99.9 tails
      </text>
    </svg>
  );
}

export const streamingSketchesAndLabTopic: Topic = {
  id: 'streaming-sketches-and-lab',
  number: '10.2',
  title: 'Streaming Sketches, Tail Quantiles & Interactive Lab',
  summary:
    'Sublinear streaming summaries: Count-Min Sketch (ε, δ) frequency bounds, HyperLogLog++ harmonic mean and sparse bias correction, KLL vs. DDSketch tail quantiles, and the interactive Rank/Select + HLL++ POE lab.',
  status: 'ready',
  sections: [
    {
      id: 'frequency-and-cardinality-sketches',
      number: '10.2.1',
      title: 'Frequency & Cardinality: Count-Min Sketch & HyperLogLog++',
      depth: 'internals',
      summary:
        'Derive the Count-Min Sketch (ε, δ) overestimate guarantee via Markov inequality, and engineer billion-key cardinality estimation in ~12 KiB using HyperLogLog++ harmonic mean, 64-bit hashes, and sparse encoding.',
      prerequisites: ['Ch 4 (ds-02-hashing-filters): Universal hashing, Bloom filters', 'Section 10.1.1 (CLZ / bit operations)'],
      terms: [
        'Count-Min Sketch (CMS)',
        'Conservative Update',
        'HyperLogLog++ (HLL++)',
        'Harmonic Mean & Sparse Mode',
      ],
      slides: [
        {
          id: 'count-min-sketch-bounds',
          title: 'Count-Min Sketch (CMS): Sublinear Frequency with (ε, δ) Bounds',
          subtitle:
            'd pairwise-independent hash rows of width w guaranteeing non-negative overestimates bounded by εN',
          tag: 'Internals · Frequency Sketch',
          fragments: 2,
          takeaway:
            'Count-Min Sketch uses w = ⌈e/ε⌉ columns and d = ⌈ln(1/δ)⌉ rows to guarantee f_x <= f_hat_x <= f_x + εN with probability >= 1 - δ in O(d) updates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Deriving the Count-Min Sketch (ε, δ) Overestimate Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Expected Collision Noise in One Row (Pairwise-Independent Hash)',
                    tex: '\\mathbb{E}[Z_{j,x}] = \\mathbb{E}\\!\\left[C[j, h_j(x)] - f_x\\right] = \\sum_{y \\ne x} f_y \\Pr[h_j(y)=h_j(x)] \\le \\frac{N}{w}',
                    note: 'With total stream mass N = sum(f_y) and width w = ceil(e / epsilon), expected collision noise per cell is at most epsilon * N / e.',
                  },
                  {
                    label: 'Markov Inequality on Row j (Non-Negativity Z >= 0)',
                    tex: '\\Pr\\!\\left[Z_{j,x} \\ge \\varepsilon N\\right] \\le \\frac{\\mathbb{E}[Z_{j,x}]}{\\varepsilon N} \\le \\frac{N/w}{\\varepsilon N} \\le \\frac{1}{e}',
                    note: 'Because all increments are non-negative (f_y >= 0), Z_{j,x} >= 0 holds strictly—allowing Markov’s bound!',
                  },
                  {
                    label: 'Take Minimum Across d = ceil(ln(1/delta)) Independent Rows',
                    tex: '\\Pr\\!\\left[\\min_{1 \\le j \\le d} C[j, h_j(x)] \\ge f_x + \\varepsilon N\\right] = \\prod_{j=1}^{d} \\Pr[Z_{j,x} \\ge \\varepsilon N] \\le e^{-d} \\le \\delta',
                    note: 'All d rows must simultaneously suffer >= epsilon * N collision noise for the minimum estimate to exceed f_x + epsilon * N.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Conservative Update (Estan &amp; Varghese)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For insert-only streams, only raise cells up to{' '}
                      <code>new_min = min_j C[j, h_j(x)] + delta</code>: set{' '}
                      <code>C[j, h_j(x)] = max(C[j, h_j(x)], new_min)</code>. This preserves the
                      exact overestimate invariant while cutting collision noise ~2–3×!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Heavy Hitters vs. Long-Tail Noise
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because error scales with total stream mass <code>εN</code>, CMS is razor-sharp
                      for <strong>heavy hitters</strong> (<code>f_x &gt;&gt; εN</code>), whereas rare
                      keys (<code>f_x = 1</code>) can drown in <code>εN</code> background collisions.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>min</code> works without signed <code>±1</code> hash flips (unlike
                Count Sketch): since all counter updates are non-negative, every cell{' '}
                <code>C[j, h_j(x)]</code> is a valid upper bound on <code>f_x</code>, so taking the
                minimum strictly tightens the upper bound! If deletions are allowed (turnstile model),
                use the median of signed Count Sketch rows instead.
              </p>
              <Callout kind="production" title="Sizing CMS in Real Systems">
                For <code>ε = 0.001</code> (0.1% of total traffic) and <code>δ = 0.01</code> (99%
                confidence), <code>w = ⌈e / 0.001⌉ = 2,719</code> and{' '}
                <code>d = ⌈ln 100⌉ = 5</code>: just <code>5 × 2,719 × 4 B ≈ 54 KiB</code> (fitting
                inside L1/L2 cache)!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An improved data stream summary: the count-min sketch and its applications',
              authors: 'Graham Cormode and S. Muthukrishnan',
              venue: 'Journal of Algorithms, 55(1):58–75',
              year: 2005,
              note: 'Establishes the (epsilon, delta) bound using w = ceil(e/epsilon) and d = ceil(ln(1/delta)).',
            },
          ],
        },
        {
          id: 'hyperloglog-plusplus',
          title: 'HyperLogLog (HLL) & HyperLogLog++: Harmonic Mean & Bias Correction',
          subtitle:
            'Counting 10^9+ distinct items in ~12 KiB via Count Leading Zeros (CLZ), harmonic mean, and sparse encoding',
          tag: 'Internals · Cardinality Sketch',
          fragments: 2,
          takeaway:
            'HyperLogLog++ tracks max leading-zero runs across m = 2^p registers using harmonic mean (1.04/sqrt(m) Relative Standard Error), 64-bit hashing, sparse list mode, and empirical bias correction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Memory for 1 Billion Unique 64-Bit IDs (Exact vs. HLL++, Relative Standard Error RSE)"
                defaultScale="log"
                items={[
                  {
                    label: 'Exact Open-Addressed HashSet (64-bit keys)',
                    sublabel: '10^9 × 8 B / 0.5 load factor ≈ 16 GB–32 GB DRAM',
                    value: 16777216,
                    displayValue: '16.0 GiB',
                    tone: 'danger',
                  },
                  {
                    label: 'LinearCounting Bitset (10^9 bits)',
                    sublabel: '1 bit per expected element to avoid saturation',
                    value: 122070,
                    displayValue: '119 MiB',
                    tone: 'warn',
                  },
                  {
                    label: 'HyperLogLog++ (p = 16, ±0.41% RSE)',
                    sublabel: '65,536 × 6-bit registers',
                    value: 48,
                    displayValue: '48.0 KiB',
                    tone: 'accent',
                  },
                  {
                    label: 'HyperLogLog++ (p = 14, ±0.81% RSE)',
                    sublabel: '16,384 × 6-bit registers (Redis PFADD standard)',
                    value: 12,
                    displayValue: '12.0 KiB',
                    tone: 'ok',
                  },
                ]}
                footnote="At p = 14 (12 KiB), HyperLogLog++ achieves ~0.81% Relative Standard Error (RSE) — 1.3 million times smaller than an exact HashSet."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Leading Zeros (CLZ) &amp; Harmonic Mean
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Split a 64-bit hash: top <code>p</code> bits pick register{' '}
                      <code>j ∈ [0, m)</code>; remaining <code>64 − p</code> bits yield{' '}
                      <code>ρ(w) = clz(w) + 1</code> (<strong>Count Leading Zeros, CLZ</strong>).
                      Store <code>M[j] = max(M[j], ρ(w))</code>, and estimate{' '}
                      <code>E = α_m m² / Σ 2^(-M[j])</code>—harmonic mean prevents one lucky outlier
                      from blowing up the estimate!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      HyperLogLog++ (Google EDBT 2013) Upgrades
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>1. 64-bit hash:</strong> eliminates Flajolet&apos;s <code>2^32</code>{' '}
                      large-range hash collision wall. <strong>2. Sparse representation:</strong>{' '}
                      stores varint-encoded <code>(j, ρ)</code> pairs while <code>n &lt;&lt; m</code>.{' '}
                      <strong>3. Empirical bias correction:</strong> subtracts precomputed bias
                      curve when <code>E ≤ 5m</code> before switching to LinearCounting!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two properties make HLL++ ubiquitous in distributed analytics (Redis{' '}
                <code>PFADD</code>/<code>PFMERGE</code>, Google BigQuery{' '}
                <code>APPROX_COUNT_DISTINCT</code>, ClickHouse <code>uniqHLL12</code>):
              </p>
              <ul>
                <li>
                  <strong>Trivially Mergeable (Join Semilattice):</strong> Merging two HLL++
                  sketches is an element-wise <code>M[j] = max(M_A[j], M_B[j])</code> across{' '}
                  <code>m</code> registers—commutative, associative, and idempotent!
                </li>
                <li>
                  <strong>6-Bit Register Width:</strong> With a 64-bit hash and <code>p = 14</code>,{' '}
                  <code>ρ(w) ≤ 51</code> fits comfortably in <code>6 bits</code>, yielding{' '}
                  <code>16,384 × 6 / 8 = 12,288 bytes = 12 KiB</code>.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'HyperLogLog: the analysis of a near-optimal cardinality estimation algorithm',
              authors: 'Philippe Flajolet, Éric Fusy, Olivier Gandouet, and Frédéric Meunier',
              venue: 'DMTCS Proceedings (AofA), pp. 127–146',
              year: 2007,
              note: 'Proves the harmonic-mean estimator and 1.04 / sqrt(m) standard error.',
            },
            {
              label: 'HyperLogLog in practice: algorithmic engineering of a state of the art cardinality estimation algorithm',
              authors: 'Stefan Heule, Marc Nunkesser, and Alexander Hall',
              venue: 'ACM EDBT, pp. 683–692',
              year: 2013,
              note: 'Introduces HyperLogLog++ (64-bit hashes, empirical bias table, sparse encoding).',
            },
          ],
        },
        {
          id: 'check-cms-and-hll',
          title: 'Diagnostic Check: Count-Min Sketch & HyperLogLog++',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 10.2.1',
          fragments: 0,
          takeaway:
            'Count-Min Sketch guarantees non-negative overestimates bounded via Markov + min across rows, while HLL++ uses harmonic mean + sparse encoding to stay tiny and outlier-safe.',
          visual: (
            <CheckQuestion
              scenario="A telemetry pipeline replaces an exact HashSet with HyperLogLog++ (p = 14, m = 16,384 registers) and a Count-Min Sketch (w = 2,719, d = 5) for top-k frequency tracking."
              prompt="Which invariant holds for Count-Min Sketch and HyperLogLog++ in this pipeline?"
              options={[
                {
                  id: 'a',
                  label: 'CMS underestimates true counts on collisions; HLL++ uses arithmetic mean to damp spikes',
                  detail: 'Row averages push estimates downward while linear register means smooth outliers.',
                },
                {
                  id: 'b',
                  label: 'CMS returns exact counts once w > 1,000; HLL++ switches to 32-bit hashes for 10^9 keys',
                  detail: 'Wide tables eliminate hash collisions and 32-bit hashes halve register bit widths.',
                },
                {
                  id: 'c',
                  label: 'CMS uses max across d rows to tighten error; HLL++ needs 1 GB per billion distinct IDs',
                  detail: 'Taking row maxima bounds collision error while register space scales linearly in N.',
                },
                {
                  id: 'd',
                  label: 'CMS never underestimates (non-negative counters); HLL++ harmonic mean resists outliers',
                  detail: 'Taking min across positive rows overestimates by <= eps*N; harmonic mean shrinks 2^-M spikes.',
                },
              ]}
              correctId="d"
              explanation="In insert-only Count-Min Sketch, colliding keys only add non-negative mass, so every row is >= f_x and min_j C[j, h_j(x)] never underestimates. In HyperLogLog++, summing 2^(-M[j]) in the harmonic denominator ensures a single huge leading-zero outlier adds negligible weight instead of blowing up the cardinality estimate."
            />
          ),
          notes: (
            <p>
              Both sketches are linear/monoidal across partitions: summing CMS matrices or taking
              element-wise <code>max</code> on HLL++ registers merges distributed shard telemetry
              with zero loss of accuracy guarantees.
            </p>
          ),
        },
      ],
    },
    {
      id: 'tail-quantiles-and-lab',
      number: '10.2.2',
      title: 'Streaming Tail Quantiles (KLL / DDSketch) & Interactive Lab',
      depth: 'sota',
      summary:
        'Contrast additive rank-error compaction (KLL) with relative value-error log buckets (DDSketch) for p99.9 observability tails, then test Rank/Select and HLL++ interactively in the Step-0 POE simulator.',
      prerequisites: ['Section 10.1.1 (Jacobson Rank/Select)', 'Section 10.2.1 (Count-Min Sketch & HyperLogLog++)'],
      terms: [
        'KLL Sketch (Karnin–Lang–Liberty)',
        'DDSketch (Relative Value Error)',
        'Compactor Hierarchy',
        'Log-Exponential Bucketing',
      ],
      slides: [
        {
          id: 'kll-and-ddsketch-quantiles',
          title: 'Streaming Tail Quantiles: KLL Sketch vs. DDSketch',
          subtitle:
            'Additive rank-error compaction (Karnin–Lang–Liberty, KLL) vs. relative value-error buckets (Distributed Distribution Sketch, DDSketch)',
          tag: 'SOTA · Tail Quantiles',
          fragments: 2,
          takeaway:
            'KLL bounds rank error (±εN) optimally across arbitrary values, while DDSketch uses log-exponential buckets [γ^i, γ^(i+1)) to bound relative value error (|q̂ − q| <= α·q) across heavy-tailed p99.9 latencies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <QuantileComparisonSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      KLL Sketch (Apache DataSketches / Druid)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Compactors of exponentially shrinking capacity promote half their sorted items
                      (even vs. odd indices via random coin) to weight <code>2^h</code>, achieving
                      optimal <code>O((1/ε) √log(1/δ))</code> space. Subtle catch: <code>±0.1%</code>{' '}
                      rank error at <code>p99.9</code> can return anything from <code>p99.8</code>{' '}
                      to <code>p100</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      DDSketch (Distributed Distribution Sketch, VLDB 2019)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Maps positive values <code>x</code> to bucket{' '}
                      <code>i = ⌈log_γ(x)⌉</code> where <code>γ = (1 + α)/(1 − α)</code>. Every bin
                      spans relative width <code>±α</code>—so whether a request takes{' '}
                      <code>100 µs</code> or <code>40 s</code>, any reported quantile obeys{' '}
                      <code>|q̂ − q| ≤ α·q</code>, and merging shards just adds bin counts!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Choosing between KLL and DDSketch comes down to the error metric your SLA cares
                about:
              </p>
              <ul>
                <li>
                  <strong>Use KLL</strong> when data ranges are unbounded or non-positive and you
                  need strict <em>rank</em> guarantees (<code>±εN</code> items) in minimal fixed
                  memory (e.g., Apache Druid, Spark, DataSketches).
                </li>
                <li>
                  <strong>Use DDSketch</strong> for positive latency/size metrics spanning orders of
                  magnitude (50 µs to 60 s) where <code>p99.9</code> must stay within{' '}
                  <code>±1%</code> of true millisecond value across merged microservices (e.g.,
                  Datadog Agent, OpenTelemetry Exponential Histograms).
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Rank Error Breaks at p99.99 on Heavy Tails">
                If <code>ε = 0.01</code> (1% rank error), querying <code>p99</code> allows returning
                any rank in <code>[98.0%, 100%]</code>—which on a bimodal latency distribution with
                a 1% timeout spike at 30 s could misreport a 10 ms p99 as 30 s! DDSketch&apos;s
                relative value guarantee avoids that distortion.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Optimal quantile approximation in streams',
              authors: 'Zohar Karnin, Kevin Lang, and Edo Liberty',
              venue: 'IEEE FOCS, pp. 71–78',
              year: 2016,
              note: 'Proves optimal O((1/eps) * sqrt(log(1/delta))) space for streaming rank-error quantiles.',
            },
            {
              label: 'DDSketch: A fast and fully-mergeable quantile sketch with relative-error guarantees',
              authors: 'Charles Masson, Jee E. Rim, and Hyoungmin Lee',
              venue: 'Proceedings of the VLDB Endowment (PVLDB), 12(12):2195–2205',
              year: 2019,
              note: 'Introduces log-exponential buckets guaranteeing |q_hat - q| <= alpha * q across merged streams.',
            },
          ],
        },
        {
          id: 'succinct-rank-select-lab',
          title: 'Interactive Lab: Jacobson Rank / Select & HyperLogLog++',
          subtitle:
            'Predict → Observe → Explain (POE) across 2-level o(n) Rank/Select directories and HLL++ 16-register estimators',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Tracing Superblock R1 + relative Subblock R2 + POPCNT alongside HLL++ harmonic-mean registers turns abstract sublinear space and outlier-robustness bounds into concrete intuition.',
          visual: <SuccinctRankSelectLab />,
          notes: (
            <p>
              Commit to a prediction at <strong>Step 0 (1. Predict)</strong> before stepping: in
              Mode A, verify how <code>R1[sb] + R2[sb][sub] + POPCNT</code> answers{' '}
              <code>rank_1</code> and <code>select_1</code> in <code>O(1)</code>; in Mode B, watch
              why raw harmonic mean overestimates sparse streams (requiring HLL++ Sparse /
              LinearCounting) while neutralizing single-register <code>M[4]=12</code> spikes that
              destroy arithmetic means.
            </p>
          ),
        },
        {
          id: 'check-quantiles-synthesis',
          title: 'Diagnostic Check: Tail Quantile Sketches & Synthesis',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'DDSketch log-exponential buckets merge trivially across pods while guaranteeing ±α relative value error even on heavy-tailed p99.9 latencies.',
          visual: (
            <CheckQuestion
              scenario="An observability backend aggregates p99.9 Remote Procedure Call (RPC) latency across 500 microservices where latencies span 50 µs to 60 s (6 orders of magnitude) and requires mergeable per-pod sketches with bounded relative value error."
              prompt="Which sketch satisfies mergeable per-pod aggregation with bounded relative value error at p99.9?"
              options={[
                {
                  id: 'a',
                  label: 'HyperLogLog++ with sparse mode; harmonic mean bounds p99.9 latency within ±1.04/sqrt(m)',
                  detail: 'Leading-zero registers estimate distinct item counts rather than quantile values.',
                },
                {
                  id: 'b',
                  label: 'Count-Min Sketch with d = 5 rows; taking min across rows preserves exact tail quantiles',
                  detail: 'Hashing raw microsecond latencies loses total order required for quantile queries.',
                },
                {
                  id: 'c',
                  label: 'DDSketch with γ = (1+α)/(1-α) buckets; bin counts merge cleanly with ±α relative error',
                  detail: 'Log-exponential bins preserve ±α relative value width and sum monotonically across pods.',
                },
                {
                  id: 'd',
                  label: 'Fixed-width linear histogram of 1,000 µs bins; uniform bins bound 50 µs tail accuracy',
                  detail: '1,000 µs bins suffer 2,000% relative error at 50 µs and explode to 60,000 bins.',
                },
              ]}
              correctId="c"
              explanation="Linear histograms either blow up bin counts over a 6-order-of-magnitude range or introduce huge relative error at small latencies, while HLL++ and CMS do not track ordered quantiles. DDSketch maps values to logarithmic buckets [γ^i, γ^(i+1)) with γ = (1+α)/(1-α), bounding relative value error within ±α across all scales and merging across 500 pods by simply adding matching bin counts."
            />
          ),
          notes: (
            <p>
              With Succinct Rank/Select, Wavelet Trees, CSR/Aspen, Count-Min Sketch, HyperLogLog++,
              KLL, and DDSketch, you now hold the complete toolkit for fitting massive graphs, text
              indexes, and telemetry streams inside sublinear RAM budgets.
            </p>
          ),
        },
      ],
    },
  ],
};
