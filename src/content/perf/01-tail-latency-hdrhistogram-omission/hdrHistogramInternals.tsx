import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { CoordinatedOmissionLab } from './labs/CoordinatedOmissionLab';

function HistogramDesignTrilemmaSvg() {
  const designs = [
    {
      title: '1. Exact Unsorted/Sorted Array',
      mem: 'O(N) RAM (Unbounded)',
      err: '0% Error (Exact)',
      verdict: 'Crashes or stalls on GC/sort at 1M RPS',
      tone: 'warn' as const,
    },
    {
      title: '2. Linear 1 µs Buckets (1 hr)',
      mem: '28.8 GB (3.6 × 10⁹ slots)',
      err: '≤ 1 µs Absolute',
      verdict: 'Blows out L3 cache & main memory (DRAM)',
      tone: 'danger' as const,
    },
    {
      title: '3. Pure Power-of-2 Log',
      mem: '256 Bytes (32 slots)',
      err: 'Up to 50% Relative Error!',
      verdict: 'Cannot distinguish 101 ms from 199 ms',
      tone: 'danger' as const,
    },
    {
      title: '4. HdrHistogram (3 Sig Figs)',
      mem: '184 KiB (23,552 × 8 B)',
      err: '≤ 0.1% Relative Error',
      verdict: 'O(1) branchless index, exact-mergeable!',
      tone: 'ok' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of four latency histogram designs across memory footprint and worst-case error for a 1 microsecond to 1 hour dynamic range"
    >
      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Range: 1 Microsecond (µs) to 1 Hour (3.6 × 10⁹ µs) — Comparing Four Histogram Architectures
      </text>

      {designs.map((d, idx) => {
        const x = 28 + idx * 194;
        const fill =
          d.tone === 'ok'
            ? 'var(--ok-soft)'
            : d.tone === 'warn'
            ? 'var(--warn-soft)'
            : 'var(--danger-soft)';
        const stroke =
          d.tone === 'ok'
            ? 'var(--ok)'
            : d.tone === 'warn'
            ? 'var(--warn)'
            : 'var(--danger)';

        return (
          <g key={d.title} transform={`translate(${x}, 50)`}>
            <rect x="0" y="0" width="182" height="122" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x="91" y="21" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={stroke}>
              {d.title}
            </text>
            <rect x="10" y="33" width="162" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="91" y="49" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {d.mem}
            </text>
            <rect x="10" y="63" width="162" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="91" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {d.err}
            </text>
            <text x="91" y="106" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
              {d.verdict}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function HdrLogLinearScaleSvg() {
  const buckets = [
    { b: 'b=0', range: '0..2,047 µs', step: 'step = 1 µs', slots: '2,048 slots', tone: 'accent' as const },
    { b: 'b=1', range: '2,048..4,095 µs', step: 'step = 2 µs', slots: '+1,024 upper', tone: 'teal' as const },
    { b: 'b=2', range: '4,096..8,191 µs', step: 'step = 4 µs', slots: '+1,024 upper', tone: 'purple' as const },
    { b: 'b=3', range: '8,192..16,383 µs', step: 'step = 8 µs', slots: '+1,024 upper', tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 154"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="HdrHistogram log-linear bucket layout showing linear 1 microsecond steps in bucket 0 and powers-of-two doubling steps across 1,024 sub-buckets per subsequent bucket"
    >
      <rect x="14" y="10" width="792" height="134" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Log-Linear Hybrid (3 Significant Digits, m = 10, subBucketHalfCount = 1,024): Step Doubles Only Every Power of 2
      </text>

      {buckets.map((bk, idx) => {
        const x = 28 + idx * 194;
        const fill =
          bk.tone === 'ok'
            ? 'var(--ok-soft)'
            : bk.tone === 'purple'
            ? 'var(--purple-soft)'
            : bk.tone === 'teal'
            ? 'var(--teal-soft)'
            : 'var(--accent-soft)';
        const stroke =
          bk.tone === 'ok'
            ? 'var(--ok)'
            : bk.tone === 'purple'
            ? 'var(--purple)'
            : bk.tone === 'teal'
            ? 'var(--teal)'
            : 'var(--accent)';
        return (
          <g key={bk.b} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="182" height="82" rx="7" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x="12" y="21" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              Bucket {bk.b}
            </text>
            <text x="170" y="21" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {bk.slots}
            </text>
            <text x="12" y="44" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {bk.range}
            </text>
            <text x="12" y="65" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {bk.step} (≤ 0.098% err)
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const hdrHistogramInternalsTopic: Topic = {
  id: 'hdrhistogram-internals-and-lab',
  number: '2.2',
  title: 'HdrHistogram Bit-Packed Buckets & Production Tail Measurement',
  summary:
    'Analyze why linear and naive logarithmic histograms fail, derive HdrHistogram’s log-linear sub-bucket precision bounds, inspect branchless CLZ indexing in C, and run the interactive Coordinated Omission Lab.',
  status: 'ready',
  sections: [
    {
      id: 'hdrhistogram-precision-vs-memory',
      number: '2.2.1',
      title: 'Why Linear & Naive Log Histograms Fail: Precision vs. Memory',
      depth: 'mechanism',
      summary:
        'Break the dynamic-range vs. memory trilemma using HdrHistogram’s log-linear sub-bucket structure and prove its bounded worst-case relative error.',
      prerequisites: ['Section 2.1.2 (Coordinated Omission)'],
      terms: ['High Dynamic Range Histogram (HdrHistogram)', 'Log-Linear Sub-Buckets', 'Significant Digits'],
      slides: [
        {
          id: 'histogram-design-trilemma',
          title: 'The Histogram Design Trilemma: Dynamic Range, Precision & Memory',
          subtitle:
            'Why High Dynamic Range Histogram (HdrHistogram) fits 1 Microsecond (µs) to 1 Hour (3.6 × 10⁹ µs) in 184 Kilobytes (KiB) instead of 28.8 Gigabytes (GB)',
          tag: 'Mechanism · Memory Architecture',
          fragments: 3,
          takeaway:
            'HdrHistogram combines exponential outer buckets (powers of 2) with linear inner sub-buckets (2^m steps), achieving bounded relative error in constant Kilobyte-scale memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HistogramDesignTrilemmaSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Dynamic Range Span</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A fast cache hit takes <code>200 nanoseconds (ns)</code> (<code>0.2 µs</code>) while a stalled RPC timeout hits{' '}
                      <code>30 s</code>—a dynamic range spanning <code>8</code> orders of magnitude!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why Fixed-Bound Buckets Fail</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Hand-picked Prometheus buckets like <code>[5, 10, 25, 50, 100 ms]</code> guess thresholds in
                      advance—linear interpolation across a wide gap destroys <MathFormula tex="P_{99}" /> accuracy.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Log-Linear Sweet Spot
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      At 2 significant digits (<code>1%</code> error), 1 µs–1 hr needs only <code>3,328</code> counters
                      (<code>26 KiB</code>); at 3 significant digits (<code>0.1%</code>), just <code>184 KiB</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before <code>HdrHistogram</code> (Gil Tene, 2012), teams either used coarse static bucket boundaries
                (losing resolution whenever latency shifted out of the expected band) or stored raw arrays of samples in
                memory (triggering GC pressure and distorting the very latency they were measuring).
              </p>
              <Callout kind="invariant" title="Relative Precision Matches Physical Measurement">
                We care about <code>1 µs</code> resolution when measuring a <code>10 µs</code> L2 cache or loopback RPC,
                but we never need <code>1 µs</code> resolution on a <code>30,000,000 µs</code> (30-second) timeout—
                <code>0.1%</code> (<code>30 ms</code>) resolution at 30 seconds is vastly more than enough!
              </Callout>
            </>
          ),
          terms: ['High Dynamic Range Histogram (HdrHistogram)'],
          references: [
            {
              label: 'HdrHistogram: A High Dynamic Range Histogram',
              authors: 'Tene, G.',
              venue: 'HdrHistogram Open-Source Specification & Architecture Notes',
              year: 2012,
            },
          ],
        },
        {
          id: 'hdrhistogram-bucket-math',
          title: 'Deriving HdrHistogram Bucket Sizing & Worst-Case Relative Error',
          subtitle:
            'How significant digits d determine sub-bucket count, step width 2^b, and exact total array size',
          tag: 'Mechanism · Precision Bound',
          fragments: 0,
          takeaway:
            'With half-bucket magnitude m = ceil(log₂(10^d)), every bucket b ≥ 1 covers [2^(m+b), 2^(m+b+1)) in steps of 2^b, bounding relative error to ≤ 2^(-m) ≤ 10^(-d).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HdrLogLinearScaleSvg />
              <Derivation
                title="Proof: Log-Linear Sub-Bucket Error Bound & Memory Size"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Choose Half-Bucket Power-of-2 Magnitude m',
                    tex: 'm = \\lceil \\log_2(10^d) \\rceil, \\quad H = 2^m \\;(\\text{e.g. } d=3 \\implies 10^3 = 1000 \\le 1024 = 2^{10})',
                    note: 'Each bucket splits its upper half [H·2^b, 2H·2^b) into H = 2^m equal linear sub-buckets (total subBucketCount = 2H = 2^(m+1)).',
                  },
                  {
                    label: 'Bucket b Step Width & Interval',
                    tex: '\\text{Bucket } b \\ge 1 \\text{ spans } [2^{m+b},\\; 2^{m+b+1} - 1] \\text{ with step } \\Delta_b = 2^b',
                    note: 'Bucket 0 covers [0, 2^(m+1)-1] at exact unit step Δ₀ = 1. Every bucket b ≥ 1 overlaps lower buckets in its lower half [0..H-1] and adds H new slots in [H..2H-1].',
                  },
                  {
                    label: 'Worst-Case Relative Quantization Error',
                    tex: '\\varepsilon_{\\max}(v) \\le \\frac{\\Delta_b}{v_{\\min,b}} = \\frac{2^b}{2^{m+b}} = 2^{-m} \\le 10^{-d}',
                    note: 'For d = 3 (m = 10), relative error is bounded by 1/1024 ≈ 0.0977% < 0.1% across EVERY single power of two!',
                  },
                  {
                    label: 'Total Counter Slots for Range [1, M]',
                    tex: 'B = \\max\\bigl(0,\\; \\lceil \\log_2(M) \\rceil - (m + 1)\\bigr), \\quad \\text{Slots} = (B + 2) \\cdot 2^m',
                    note: 'For 1 µs to 1 hr (M = 3.6×10⁹ ≤ 2³²) at d = 3 (m = 10): B = 32 − 11 = 21 → 23 × 1,024 = 23,552 uint64 counters = 184 KiB!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>subBucketCount = 2 * H = 2^(m+1)</code> instead of just <code>H</code>: bucket{' '}
                <code>0</code> needs <code>[0 .. 2H - 1]</code> so that bucket <code>1</code> can start cleanly at{' '}
                <code>2H</code> with step <code>2</code>! Meanwhile, the lower <code>H</code> sub-buckets of buckets{' '}
                <code>b &gt;= 1</code> are never stored redundantly in <code>counts[]</code>—only their upper{' '}
                <code>H</code> slots are allocated, which is why each additional doubling of dynamic range adds just{' '}
                <code>H = 2^m</code> counters (<code>8 KiB</code> at <code>d = 3</code>)!
              </p>
            </>
          ),
          terms: ['Log-Linear Sub-Buckets', 'Significant Digits'],
        },
        {
          id: 'check-hdr-precision-memory',
          title: 'Diagnostic Check: HdrHistogram Precision & Counter Sizing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'Increasing precision by 1 significant digit multiplies HdrHistogram memory by ~8×–10×, while doubling max dynamic range adds only one half-bucket of H = 2^m slots.',
          visual: (
            <CheckQuestion
              scenario="An HdrHistogram is configured for 2 significant digits (d = 2, so H = 2^7 = 128) covering 1 µs up to 1,048,575 µs (~1 second, 2²⁰ − 1). You want to extend the maximum trackable range 8× higher to ~8.4 seconds (2²³ − 1) while keeping d = 2."
              prompt="How many additional 64-bit counters does extending the max trackable range 8× (from 2²⁰ to 2²³) require?"
              options={[
                {
                  id: 'a',
                  label: '3 × 128 = 384 counters (3 KiB total)',
                  detail: '8× = 2³, so 3 extra power-of-2 buckets each add H = 128 upper-half slots.',
                },
                {
                  id: 'b',
                  label: '8× total counters (~14 MiB extra)',
                  detail: 'Histogram array size scales linearly with the maximum trackable value.',
                },
                {
                  id: 'c',
                  label: '3 × 256 = 768 counters (doubling both halves)',
                  detail: 'Each new bucket allocates all 2H = 256 sub-buckets independently.',
                },
                {
                  id: 'd',
                  label: '0 extra counters (power-of-2 buckets auto-stretch)',
                  detail: 'Extending max range widens existing buckets without adding slots.',
                },
              ]}
              correctId="a"
              explanation="Extending the maximum value by 8× = 2³ adds exactly 3 power-of-2 buckets. Because each bucket b ≥ 1 only allocates its upper half of H = 2^m = 128 counters in counts[], the array grows by just 3 × 128 = 384 uint64_t counters (3,072 bytes = 3 KiB), keeping ≤ 1/128 (0.78%) relative error!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the bucket sizing math:</strong> For <MathFormula tex="d = 2" /> significant digits,{' '}
                <MathFormula tex="m = \lceil \log_2(10^2) \rceil = 7" />, so each upper half-bucket holds{' '}
                <MathFormula tex="H = 2^7 = 128" /> 64-bit counters (<code>8 B</code> each). Doubling the max range adds
                exactly <code>1</code> new power-of-2 bucket of <code>128</code> slots.
              </p>
              <p>
                Extending max range by <MathFormula tex="8\times = 2^3" /> (from <MathFormula tex="2^{20}" /> to{' '}
                <MathFormula tex="2^{23}" />) adds just <MathFormula tex="3 \times 128 = 384" /> counters (
                <code>3 KiB</code>)! That logarithmic scaling is why <code>HdrHistogram</code> leaps from{' '}
                <code>1 second</code> to <code>1 hour</code> (<code>3,600× ≈ 2¹²</code>) by adding only 12 buckets.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'hdrhistogram-bitpacking-clz-internals',
      number: '2.2.2',
      title: 'HdrHistogram Bit-Packing, CLZ Indexing & Lock-Free Recording',
      depth: 'internals',
      summary:
        'Trace O(1) value-to-bucket mapping using hardware Count Leading Zeros (CLZ / LZCNT), walk through branchless C indexing & percentile bounds, and analyze lock-free recording.',
      prerequisites: ['Section 2.2.1 (Log-Linear Sub-Buckets)'],
      terms: ['Count Leading Zeros (CLZ)', 'Lowest/Highest Equivalent Value', 'WriterReaderPhaser'],
      slides: [
        {
          id: 'hdr-clz-bitfield-indexing',
          title: 'O(1) Value-to-Bucket Mapping via Leading-Zero Count (CLZ / LZCNT)',
          subtitle:
            'Mapping a 64-bit integer (uint64_t) latency sample to (bucketIndex, subBucketIndex) in 3 CPU instructions with zero floating-point math',
          tag: 'Internals · Bitwise Layout',
          fragments: 0,
          takeaway:
            'Hardware Count Leading Zeros (CLZ on ARM / LZCNT or BSR on x86) finds the Most Significant Bit (MSB) in 1 cycle, turning log₂(value) into a shift and subtract.',
          visual: (
            <BitField
              title="Bit Anatomy of Sample v = 13,500 µs (m = 10, H = 1,024, unitMagnitude = 0)"
              wordWidthLabel="64-bit unsigned sample · 0b...0011_0100_1011_1100"
              defaultSelectedId="msb-exp"
              segments={[
                {
                  id: 'lz',
                  bits: '63:14',
                  name: 'Leading Zeros (CLZ)',
                  value: '50 zeros',
                  widthWeight: 2.2,
                  tone: 'default',
                  description:
                    'Hardware __builtin_clzll(v | subBucketMask) counts 50 zero bits above bit 13. Because v | 1024 forces bit 10 high, CLZ is always ≤ 53, clamping bucket_index ≥ 0 branchlessly!',
                  hardwareEffect: 'x86 LZCNT / BSR or ARM64 CLZ executes in 1–3 cycles with zero branch mispredicts.',
                },
                {
                  id: 'msb-exp',
                  bits: '13:3',
                  name: 'Sub-Bucket Mantissa',
                  value: '1,687 (11 bits)',
                  widthWeight: 2.6,
                  tone: 'accent',
                  description:
                    'With MSB = 63 − 50 = 13, bucketIndex = 13 − m = 13 − 10 = 3. Right-shifting v >> 3 extracts bits [13:3] = 1,687, which is directly the subBucketIndex inside [1,024..2,047]!',
                  hardwareEffect: 'Single SHR instruction computes exact floating-point-like mantissa in integer Arithmetic Logic Unit (ALU).',
                },
                {
                  id: 'lsb-round',
                  bits: '2:0',
                  name: 'Quantized LSBs',
                  value: '4 (3 bits)',
                  widthWeight: 1.3,
                  tone: 'warn',
                  description:
                    'The Least Significant Bits (LSBs) [2:0] are discarded when binning into bucket b = 3 (step 2³ = 8 µs). Thus 13,500 maps to the equivalence interval [13,496 .. 13,503].',
                  hardwareEffect: 'Max dropped error = 2^3 − 1 = 7 µs out of 13,500 µs (0.052% relative error).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the clever trick <code>v | sub_bucket_half_count</code> (or{' '}
                <code>v | (sub_bucket_count - 1)</code> in <code>HdrHistogram_c</code>, specifically{' '}
                <code>value | h-&gt;sub_bucket_mask</code> where <code>sub_bucket_mask = (2 &lt;&lt; m) - 1</code> or{' '}
                <code>(1 &lt;&lt; (m + unit_mag)) - 1</code>)! By OR-ing the bottom bits before calling{' '}
                <code>__builtin_clzll</code>:
              </p>
              <ul>
                <li>
                  Any small value <code>v &lt; 2^(m+1)</code> (e.g., <code>v = 0</code> or <code>v = 500</code>) sees the
                  same leading-zero count as <code>2^(m+1) - 1</code>, producing <code>bucket_index = 0</code>{' '}
                  <strong>without a single <code>if</code> branch</strong>!
                </li>
                <li>
                  Calling <code>__builtin_clzll(0)</code> is Undefined Behavior in C/C++; OR-ing the mask guarantees the
                  argument is always nonzero!
                </li>
              </ul>
            </>
          ),
          terms: ['Count Leading Zeros (CLZ)'],
        },
        {
          id: 'hdr-branchless-c-walkthrough',
          title: 'Branchless countsIndexFor() & Exact Upper/Lower Percentile Bounds',
          subtitle:
            'Tracing C implementation of HdrHistogram indexing, equivalence ranges, and percentile lookup',
          tag: 'Internals · C Hot Path',
          fragments: 0,
          takeaway:
            'Every HdrHistogram counter maps to an exact interval [lowest_equivalent, highest_equivalent]; percentile queries return the interval boundary so error direction is strictly known.',
          visual: (
            <CodeWalkthrough
              title="Branchless HdrHistogram Indexing & Percentile Retrieval (C)"
              filename="hdr_histogram.c"
              language="c"
              code={`static inline int32_t hdr_counts_index_for(
    const struct hdr_histogram* h, int64_t value) {
    // sub_bucket_mask = ((int64_t)h->sub_bucket_count - 1) << h->unit_magnitude
    // Note: in HdrHistogram_c, bucket 0 uses [0 .. sub_bucket_count - 1]
    uint64_t masked = (uint64_t)value | h->sub_bucket_mask;
    int32_t pow2_ceil = 64 - __builtin_clzll(masked);
    int32_t bucket_idx = pow2_ceil - h->sub_bucket_half_count_mag - 1 - h->unit_magnitude;
    int32_t sub_idx = (int32_t)(value >> (bucket_idx + h->unit_magnitude));

    int32_t bucket_base = (bucket_idx + 1) << h->sub_bucket_half_count_mag;
    return bucket_base + (sub_idx - h->sub_bucket_half_count);
}

int64_t hdr_highest_equivalent(const struct hdr_histogram* h, int64_t v) {
    int32_t b = hdr_bucket_index(h, v);
    int32_t sb = hdr_sub_bucket_index(v, b, h->unit_magnitude);
    int64_t next_low = ((int64_t)(sb + 1)) << (b + h->unit_magnitude);
    return next_low - 1;
}`}
              steps={[
                {
                  title: 'Prevent clzll(0) UB & Clamp Bucket ≥ 0',
                  tag: 'Branchless Guard',
                  lines: [3, 4, 5, 6],
                  explanation:
                    'OR-ing value with sub_bucket_mask guarantees pow2_ceil >= sub_bucket_half_count_mag + 1 + unit_magnitude, so bucket_idx is always >= 0 with zero conditional branches and safe nonzero input to __builtin_clzll().',
                },
                {
                  title: 'Extract Exponent & Mantissa',
                  tag: 'Log-Linear Map',
                  lines: [7, 8],
                  explanation:
                    'bucket_idx selects the power-of-2 tier; shifting value right by (bucket_idx + unit_magnitude) extracts sub_idx directly from the integer bits.',
                },
                {
                  title: 'Unified Counts Array Offset',
                  tag: 'Overlap Elimination',
                  lines: [10, 11],
                  explanation:
                    'For bucket 0 (sub_idx in [0..2H-1]), (1 << m) + (sub_idx - H) simplifies to sub_idx! For bucket b >= 1 (sub_idx in [H..2H-1]), it lands cleanly right after bucket b - 1.',
                },
                {
                  title: 'Highest Equivalent Value',
                  tag: 'Exact Bound',
                  lines: [14, 15, 16, 17, 18],
                  explanation:
                    'A counter at (b, sb) represents [sb << (b + unit), ((sb + 1) << (b + unit)) - 1]. Percentile queries return highest_equivalent (or midpoint) so the true quantile never exceeds the reported bound.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Verify the formula with our earlier example (<code>m = 10</code>, <code>H = 1024</code>,{' '}
                <code>sub_bucket_count = 2048</code>, <code>unit_magnitude = 0</code>,{' '}
                <code>sub_bucket_mask = 2047</code>):
              </p>
              <ul>
                <li>
                  For <code>value = 13,500</code>: <code>13500 | 2047 = 14335</code> (MSB is bit 13, so{' '}
                  <code>pow2_ceil = 64 - 50 = 14</code>). Then <code>bucket_idx = 14 - 10 - 1 = 3</code>,{' '}
                  <code>sub_idx = 13500 &gt;&gt; 3 = 1687</code>, and{' '}
                  <code>counts_index = (4 &lt;&lt; 10) + (1687 - 1024) = 4759</code>.
                </li>
                <li>
                  For <code>value = 500</code>: <code>500 | 2047 = 2047</code> (<code>pow2_ceil = 11</code>). Then{' '}
                  <code>bucket_idx = 11 - 10 - 1 = 0</code>, <code>sub_idx = 500</code>, and{' '}
                  <code>counts_index = (1 &lt;&lt; 10) + (500 - 1024) = 500</code>!
                </li>
              </ul>
            </>
          ),
          terms: ['Lowest/Highest Equivalent Value'],
        },
        {
          id: 'hdr-lock-free-recording-merging',
          title: 'Lock-Free Hot Path, Atomic Counters & Exact Mergeability',
          subtitle:
            'Scaling Thread-Local Storage (TLS) and Fetch-And-Add (FAA) counters without Compare-And-Swap (CAS) cache-line ping-ponging across Non-Uniform Memory Access (NUMA) cores',
          tag: 'Internals · Concurrency & Merging',
          fragments: 3,
          takeaway:
            'Pre-allocated HdrHistogram arrays never allocate on the hot path; double-buffered WriterReaderPhaser swaps give wait-free thread-local recording and exact cross-fleet merging.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Zero-Allocation Steady State</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    The <code>counts[]</code> array is allocated once at startup. Recording a sample executes ~5 integer
                    ops + 1 memory increment—no <code>malloc</code>, no locks, no GC objects created on the hot path!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Shared FAA vs. Double-Buffering</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Sharing one histogram across 64 cores causes cache-line bouncing on hot buckets (<code>P₅₀</code>).
                    Production <code>Recorder</code>s use Thread-Local Storage (TLS) or{' '}
                    <code>WriterReaderPhaser</code> epoch flips so readers snapshot an inactive buffer while writers
                    stay wait-free!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Exact Associative Merging
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Two <code>HdrHistogram</code>s with matching unit/precision merge via simple elementwise addition{' '}
                    <code>H_fleet[i] += H_node[i]</code>—zero accuracy loss across 10,000 servers!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Java’s <code>HdrHistogram</code>, <code>SingleWriterRecorder</code> / <code>Recorder</code> uses Gil
                Tene’s <code>WriterReaderPhaser</code>: writers enter a tiny wait-free critical section (incrementing an
                epoch counter without blocking), record into the active histogram, and exit. A background scraper thread
                periodically flips the active/inactive pointer and waits only for writers currently in the old epoch to
                finish before reading and resetting the inactive copy.
              </p>
              <Callout kind="production" title="Compact Compressed Serialization (HLOG)">
                When emitting interval logs (<code>.hlog</code>) every second, most of the <code>23,552</code> counters
                are zero! <code>HdrHistogram</code> encodes only non-zero runs using ZigZag + LEB128 varints + zlib
                deflate—typically shrinking a full-precision <code>184 KiB</code> interval snapshot down to{' '}
                <code>1–3 KiB</code> on disk or over the wire.
              </Callout>
            </>
          ),
          terms: ['WriterReaderPhaser'],
        },
      ],
    },
    {
      id: 'production-latency-lab-and-sota',
      number: '2.2.3',
      title: 'Production Latency Engineering, Lab & SOTA Frontier',
      depth: 'sota',
      summary:
        'Connect HdrHistogram & Coordinated Omission to wrk2, Extended Berkeley Packet Filter (eBPF) kernel probes, Prometheus/OTel Exponential Histograms, and explore the interactive simulator.',
      prerequisites: [
        'Section 2.1.2 (Coordinated Omission)',
        'Section 2.2.2 (HdrHistogram Bit-Packing)',
      ],
      terms: [
        'Extended Berkeley Packet Filter (eBPF)',
        'Service Level Indicator (SLI)',
        'OpenTelemetry ExponentialHistogram',
        'DDSketch',
      ],
      slides: [
        {
          id: 'sota-latency-telemetry-pipeline',
          title: 'Production Load Testing & Telemetry (wrk2, eBPF, OTel Exponential)',
          subtitle:
            'Choosing open-loop load generators, kernel Extended Berkeley Packet Filter (eBPF) Service Level Indicators (SLIs), and modern OpenTelemetry (OTel) histograms',
          tag: 'SOTA · Telemetry & Tooling',
          fragments: 2,
          takeaway:
            'Modern observability combines open-loop load tools (wrk2, k6 constant-arrival-rate), kernel eBPF latency maps, and dynamic exponential histograms (Prometheus Native / OTel / DDSketch).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Open-Loop Load &amp; Kernel eBPF Commands</div>
                  <pre
                    style={{
                      margin: '0 0 0.5rem',
                      padding: '0.55rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.74rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`# Open-loop wrk2 at fixed 10,000 RPS (-R10000) with HdrHistogram output:
wrk2 -t8 -c256 -d60s -R10000 --latency http://127.0.0.1:8080/api

# k6 open-loop constant-arrival-rate executor (avoids closed-loop Virtual Users):
# executor: 'constant-arrival-rate', rate: 10000, timeUnit: '1s'

# eBPF kernel log₂ run-queue delay & block I/O histograms (Ch 3):
sudo runqlat-bpfcc 1 5        # CPU scheduler queue wait W!
sudo biolatency-bpfcc 1 5     # NVMe/block device service time S!`}</code>
                  </pre>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <code>wrk2</code> enforces a strict target throughput <code>-R</code> (unlike <code>wrk</code>, which
                    pushes as fast as connections return) and prints CO-free percentiles straight from{' '}
                    <code>HdrHistogram</code>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. SOTA Fleet Histograms (2024–2026)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>HdrHistogram:</strong> Fixed pre-allocated log-linear integer array; ideal for low-level
                      JVM/C/Rust profiling and load generators where zero allocation is mandatory.
                    </div>
                    <div>
                      <strong>Prometheus Native / OTel ExponentialHistogram:</strong> Sparse dynamic power-of-
                      <MathFormula tex="2^{2^{-s}}" /> buckets with configurable scale <MathFormula tex="s" />; eliminates
                      manual bucket tuning and merges cleanly across metrics backends.
                    </div>
                    <div>
                      <strong>Datadog Quantile Sketch (DDSketch):</strong> Relative-error <MathFormula tex="\alpha" />-accurate sketch
                      using <MathFormula tex="\gamma^k" /> buckets with bounded bucket collapse for arbitrary floating-point
                      SLIs.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Prometheus Native Histograms</strong> and{' '}
                <strong>OpenTelemetry ExponentialHistograms</strong> generalize the core insight of{' '}
                <code>HdrHistogram</code>: instead of static hand-coded bucket boundaries, buckets grow exponentially so
                relative error stays constant from microseconds to minutes—while storing only populated buckets sparsely
                for time-series databases.
              </p>
              <Callout kind="research" title="Observing W vs. S Directly in Kernel Space">
                In Chapter 3, we pair <code>HdrHistogram</code> percentile discipline with Brendan Gregg’s{' '}
                <code>eBPF</code> probes: <code>runqlat</code> measures OS scheduler queue wait time <MathFormula tex="W" />{' '}
                even before your process runs a single instruction, separating CPU starvation from application work{' '}
                <MathFormula tex="S" />.
              </Callout>
            </>
          ),
          terms: ['Extended Berkeley Packet Filter (eBPF)', 'Service Level Indicator (SLI)', 'OpenTelemetry ExponentialHistogram', 'DDSketch'],
          references: [
            {
              label: 'DDSketch: A Fast and Fully-Mergeable Quantile Sketch with Relative-Error Guarantees',
              authors: 'Masson, C., Rim, J. E., & Lee, H. K.',
              venue: 'Proceedings of the VLDB Endowment (PVLDB), 12(12), pp. 2195–2205',
              year: 2019,
            },
          ],
        },
        {
          id: 'coordinated-omission-lab-slide',
          title: 'Interactive Lab: Coordinated Omission & HdrHistogram Simulator',
          subtitle:
            'Predict → Observe → Explain (POE): compare closed-loop wrk, open-loop wrk2, multi-connection traps, and HdrHistogram CO back-fill',
          tag: 'Interactive Lab · CO & HdrHistogram',
          fragments: 0,
          takeaway:
            'Closed-loop concurrency scales healthy samples and omitted samples together; only open-loop scheduling or CO back-fill exposes multi-hundred-millisecond pauses at P₉₉.',
          visual: <CoordinatedOmissionLab />,
          notes: (
            <>
              <p>
                Step through all four scenarios starting at Step 0 (Predict first, then inspect Arrival Schedule,
                HdrHistogram Buckets, and Verdict):
              </p>
              <ol>
                <li>
                  <strong>Closed-Loop wrk (1 Conn):</strong> Only 1 stalled request out of 151 total (<code>0.66%</code>),
                  leaving <code>P₉₉ = 10 ms</code> despite a <code>500 ms</code> outage!
                </li>
                <li>
                  <strong>Open-Loop wrk2 (100 RPS):</strong> All 50 scheduled requests during the pause queue and record{' '}
                  <code>20..510 ms</code>, pushing <code>P₉₀ = 310 ms</code> and <code>P₉₉ = 490 ms</code>.
                </li>
                <li>
                  <strong>Closed-Loop wrk (4 Conns):</strong> Notice the tail ratio is STILL <code>4 / 604 = 0.66%</code>!
                  More closed-loop threads cannot cure Coordinated Omission.
                </li>
                <li>
                  <strong>HdrHistogram CO Back-Fill:</strong> <code>recordValueWithExpectedInterval(500 ms, 10 ms)</code>{' '}
                  reconstructs the 49 omitted waits from the closed-loop log.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-hdr-and-omission-sota',
          title: 'Diagnostic Check: Coordinated Omission & HdrHistogram Architecture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          takeaway:
            'Never average per-host percentiles; merge compatible HdrHistograms or exponential sketches after eliminating Coordinated Omission.',
          visual: (
            <CheckQuestion
              scenario="A 20-node microservice cluster records request latencies using HdrHistogram (d = 3 significant digits). An engineer computes fleet P₉₉ by averaging the 20 per-node P₉₉ values reported every minute, while load-testing the staging cluster with closed-loop wrk -t4 -c64."
              prompt="Which pair of bugs makes BOTH the production fleet P₉₉ and staging P₉₉ dangerously misleading?"
              options={[
                {
                  id: 'a',
                  label: 'HdrHistogram uses 50% log buckets, and wrk’s 64 connections saturate NICs',
                  detail: 'Logarithmic buckets lose precision at P₉₉, and 64 sockets overload Linux TCP.',
                },
                {
                  id: 'b',
                  label: 'Averaging P₉₉ requires d = 5 digits, and wrk needs server-side timestamps',
                  detail: 'Higher significant digits make quantile averages valid across uneven traffic.',
                },
                {
                  id: 'c',
                  label: 'Quantiles cannot be averaged across shards, and closed-loop wrk suffers CO',
                  detail: 'Merge raw HdrHistogram counts[] across pods, and switch wrk to open-loop wrk2.',
                },
                {
                  id: 'd',
                  label: 'HdrHistogram allocates per sample on GC, and wrk2 skips paused requests',
                  detail: 'Dynamic allocation triggers STW pauses that open-loop generators ignore.',
                },
              ]}
              correctId="c"
              explanation="First, percentiles are non-linear order statistics—you cannot average per-node P₉₉ values (especially under unequal Requests Per Second (RPS) or skewed outliers); instead, merge the 20 HdrHistogram counts[] arrays elementwise and extract P₉₉ from the combined histogram. Second, closed-loop wrk (even with -c64) suffers from Coordinated Omission during stalls; switching to open-loop wrk2 -R <rate> fixes the load-generator bias."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Review each distractor carefully:</strong> Option A is false because <code>HdrHistogram</code>{' '}
                with <code>d = 3</code> has <code>&le; 0.1%</code> relative error (not 50%, which only happens in naive
                power-of-two buckets without sub-buckets!). Option B is false because quantiles are mathematically
                non-additive regardless of precision digits. Option D flips <code>wrk</code> and <code>wrk2</code> while
                falsely claiming <code>HdrHistogram</code> allocates on the recording hot path.
              </p>
              <p>
                Always combine both disciplines: collect distribution-faithful samples with an open-loop clock (
                <code>wrk2 -R</code>) and aggregate across pods by summing raw bucket counts before computing{' '}
                <code>P₉₉</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
