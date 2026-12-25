import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SwissTableAndFilterLab } from './labs/SwissTableAndFilterLab';

export function FilterSpaceFprSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Bloom Filter (1.44x information floor), XOR Filter (1.23x via 3-probe hypergraph peeling), and Ribbon Filter (1.03x via width-w banded Gaussian elimination)"
    >
      <defs>
        <marker
          id="ds2-flt-arr"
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

      {/* Top Info Floor Banner */}
      <rect
        x="14"
        y="8"
        width="812"
        height="38"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="420" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Information-Theoretic Floor for False Positive Rate ε: H_min = log₂(1 / ε) bits/key (e.g. 10.0 bits @ ε = 2⁻¹⁰ ≈ 0.1%)
      </text>

      {/* Card 1: Bloom Filter */}
      <rect x="14" y="56" width="260" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="144" y="78" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        1. Bloom Filter (Dynamic Insert)
      </text>
      <text x="144" y="95" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1.4427 × log₂(1 / ε) bits/key
      </text>
      <rect x="28" y="106" width="232" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="144" y="124" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        m-bit array, k = (m/n)·ln 2 bits set
      </text>
      <text x="144" y="140" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        50% 1-bits at optimum (44% space tax)
      </text>
      <text x="144" y="172" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        k random probes (or 1 cache-line block)
      </text>
      <text x="144" y="191" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Supports incremental insert; NO delete
      </text>
      <text x="144" y="218" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        14.4 bits/key @ 0.1% FPR
      </text>

      {/* Card 2: XOR Filter */}
      <rect x="290" y="56" width="260" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="420" y="78" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        2. XOR Filter (Graf &amp; Lemire)
      </text>
      <text x="420" y="95" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1.23 × log₂(1 / ε) bits/key
      </text>
      <rect x="304" y="106" width="232" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="420" y="124" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B[h₀(x)] ⊕ B[h₁(x)] ⊕ B[h₂(x)] = fp(x)
      </text>
      <text x="420" y="140" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        1.23n slots via 3-hypergraph peeling
      </text>
      <text x="420" y="172" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Exactly 3 branchless XOR reads per query
      </text>
      <text x="420" y="191" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Static immutable build (15% &lt; Bloom)
      </text>
      <text x="420" y="218" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        12.3 bits/key @ 0.1% FPR
      </text>

      {/* Card 3: Ribbon Filter */}
      <rect x="566" y="56" width="260" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="696" y="78" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. Ribbon Filter (RocksDB SST)
      </text>
      <text x="696" y="95" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ~1.03 × log₂(1 / ε) bits/key
      </text>
      <rect x="580" y="106" width="232" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="696" y="124" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Banded rows of width w = 64 or 128
      </text>
      <text x="696" y="140" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Row(x) · Z = fp(x) (GF(2) band solver)
      </text>
      <text x="696" y="172" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Contiguous w-bit span (1–2 cache lines)
      </text>
      <text x="696" y="191" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Static immutable SST (~28% &lt; Bloom)
      </text>
      <text x="696" y="218" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        10.3 bits/key @ 0.1% FPR
      </text>
    </svg>
  );
}

const CUCKOO_CODE = `#include <stdbool.h>
#include <stdint.h>

#define MAX_KICKS 500

/* Partial-key cuckoo hashing: alternate bucket computed ONLY from fingerprint! */
static inline size_t alt_bucket(size_t i, uint16_t fp, size_t bucket_mask) {
    return (i ^ (hash_fp(fp) | 1ULL)) & bucket_mask; /* Involution: alt(alt(i)) == i */
}

bool cuckoo_insert(uint16_t buckets[][4], size_t bucket_mask, uint64_t key) {
    uint16_t fp = fingerprint16(key);               /* Non-zero f-bit tag */
    size_t i1 = hash_key(key) & bucket_mask;
    size_t i2 = alt_bucket(i1, fp, bucket_mask);

    if (try_insert_slot(buckets[i1], fp) || try_insert_slot(buckets[i2], fp)) {
        return true;                                /* Fast path: free slot in 4-way bucket */
    }
    size_t cur = (rand() & 1) ? i1 : i2;
    for (int kick = 0; kick < MAX_KICKS; ++kick) {
        size_t slot = (size_t)(rand() & 3);         /* Evict 1 of 4 fingerprints */
        uint16_t evicted = buckets[cur][slot];
        buckets[cur][slot] = fp;
        fp = evicted;
        cur = alt_bucket(cur, fp, bucket_mask);     /* Move evicted fp to its alternate */
        if (try_insert_slot(buckets[cur], fp)) return true;
    }
    return false;                                   /* Table full -> resize or fallback */
}`;

export const probabilisticFiltersTopic: Topic = {
  id: 'probabilistic-filters',
  number: '2.2',
  title: 'Probabilistic Membership Filters: Bloom, Cuckoo, XOR & Ribbon',
  summary:
    'Bloom Filters (optimal k & m/n derivation and cache-line blocking), Cuckoo Filters (partial-key XOR kicks and O(1) deletion), and static XOR / Ribbon Filters approaching log₂(1/ε) bits/key in RocksDB SSTables.',
  status: 'ready',
  sections: [
    {
      id: 'bloom-filters-and-cuckoo-filters',
      number: '2.2.1',
      title: 'Bloom Filters (Optimal k & m/n) & Cuckoo Filters',
      depth: 'internals',
      summary:
        'Zero-false-negative bitsets, cache-line blocked Bloom probing, the exact k_opt = (m/n) ln 2 derivation, and Cuckoo Filter fingerprint deletion.',
      terms: [
        'Bloom Filter',
        'False Positive Rate (FPR)',
        'False Negative Rate (FNR)',
        'Cache-Line Blocked Bloom Filter',
        'Cuckoo Filter',
      ],
      slides: [
        {
          id: 'bloom-filter-mechanics-and-cache',
          title: 'Bloom Filters & Cache-Line Blocking',
          subtitle:
            'Trading a tunable False Positive Rate (FPR) for 0% False Negatives, and why production engines confine all k probes inside one 64-byte cache line',
          tag: 'Internals · Membership Bitsets',
          fragments: 2,
          takeaway:
            'A Bloom filter guarantees zero false negatives in O(k) bit tests, while Cache-Line Blocked Bloom filters pack all k probes into one 64-byte line to pay at most 1 L1D/LLC cache miss.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="8-Bit Bloom Filter Toy Trace (k = 2 hash probes: h₁, h₂ mod 8)"
                columns={['Bit / Outcome', 'State', 'Transition']}
                steps={[
                  {
                    label: 'Empty Init',
                    summary: 'All m = 8 bits start at 0; zero keys inserted yet.',
                    status: 'normal',
                    state: {
                      'bits[0..7]': '0 0 0 0 0 0 0 0',
                      'Operation': 'init(m = 8, k = 2)',
                      'Cache Misses': '0',
                    },
                  },
                  {
                    label: 'Insert "u:42"',
                    summary: 'h₁("u:42") = 1, h₂("u:42") = 5 → set bits 1 and 5 to 1.',
                    status: 'ok',
                    state: {
                      'bits[0..7]': '0 1 0 0 0 1 0 0',
                      'Operation': 'insert("u:42") -> bits {1, 5}',
                      'Cache Misses': 'Up to k = 2 (1 if blocked)',
                    },
                  },
                  {
                    label: 'Insert "a:99"',
                    summary: 'h₁("a:99") = 3, h₂("a:99") = 6 → set bits 3 and 6 to 1.',
                    status: 'ok',
                    state: {
                      'bits[0..7]': '0 1 0 1 0 1 1 0',
                      'Operation': 'insert("a:99") -> bits {3, 6}',
                      'Cache Misses': 'Up to k = 2 (1 if blocked)',
                    },
                  },
                  {
                    label: 'Query "miss:7" (FPR)',
                    summary: 'h₁("miss:7") = 1, h₂("miss:7") = 6 → both already 1! False Positive.',
                    status: 'fault',
                    state: {
                      'bits[0..7]': '0 1 0 1 0 1 1 0',
                      'Operation': 'may_contain("miss:7") -> TRUE (FP!)',
                      'Cache Misses': 'False positive; 0% FNR preserved',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Standard Bloom Pitfall: k Cache Misses &amp; No Delete
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When a 100 MB Bloom filter exceeds Last-Level Cache (LLC), testing{' '}
                      <code>k = 10</code> random bit positions triggers up to 10 serial DRAM misses
                      (~700 ns). Clearing a bit on delete risks corrupting overlapping keys (false
                      negatives!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Cache-Line Blocked Bloom (Putze et al. 2007)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Use <code>h₀(x)</code> to select ONE 64-byte (512-bit) cache-line block, then
                      probe all <code>k</code> bits inside that single 512-bit block! Cuts cache
                      misses from <code>k</code> to <strong>1</strong> with only ~1–2 extra bits/key
                      for the same <strong>False Positive Rate (FPR)</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A Bloom filter never produces a <strong>False Negative Rate (FNR &gt; 0)</strong>{' '}
                for inserted keys (as long as bits are only set, never cleared): if any of the{' '}
                <code>k</code> bits is <code>0</code>, the key was <em>definitely never inserted</em>.
                If all <code>k</code> bits are <code>1</code>, the key is <em>probably present</em>{' '}
                (up to the target FPR <code>ε</code>).
              </p>
              <ul>
                <li>
                  <strong>Counting Bloom Filters:</strong> Replacing each 1-bit slot with a 4-bit
                  saturating counter permits deletion, at the steep cost of <strong>4× RAM</strong>{' '}
                  (57.7 bits/key at 0.1% FPR). That is why Cuckoo Filters largely replaced Counting
                  Bloom Filters in modern systems.
                </li>
                <li>
                  <strong>SIMD Register-Blocked Bloom:</strong> Systems like DuckDB, Apache Impala,
                  and RocksDB’s <code>FastLocalBloom</code> check 8 lanes inside one 256-bit AVX2
                  or 512-bit cache-line block in a handful of register instructions.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Space/Time Trade-offs in Hash Coding with Allowable Errors',
              authors: 'Burton H. Bloom',
              venue: 'Communications of the ACM, 13(7):422–426',
              year: 1970,
              note: 'Original paper introducing Bloom filters and space/FPR analysis.',
            },
            {
              label: 'Cache-, Hash- and Space-Efficient Bloom Filters',
              authors: 'Felix Putze, Peter Sanders & Johannes Singler',
              venue: 'ACM Journal of Experimental Algorithmics, 14 (WEA 2007)',
              year: 2009,
              note: 'Introduces Cache-Line Blocked Bloom filters (1 cache miss per query).',
            },
          ],
        },
        {
          id: 'bloom-optimal-k-derivation',
          title: 'Deriving Optimal Hash Count k & Space Bound m/n',
          subtitle:
            'Proving why optimal Bloom filters keep 50% of bits set (k_opt = (m/n) ln 2) and pay a 1 / ln 2 ≈ 1.44× overhead over log₂(1/ε)',
          tag: 'Internals · Exact Math',
          fragments: 0,
          takeaway:
            'Minimizing Bloom false positive rate gives k_opt = (m/n) ln 2 (50% bit density) and m/n = 1.4427 · log₂(1/ε) bits per key.',
          visual: (
            <Derivation
              title="Bloom Filter Optimal Hash Count k_opt and Bits-per-Key Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Zero-Bit Probability After n Insertions',
                  tex: 'p_0 = \\left(1 - \\frac{1}{m}\\right)^{kn} \\approx e^{-kn/m}',
                  note: 'Each of the kn bit writes misses a given bit with probability 1 − 1/m, yielding exponential decay e^(−kn/m).',
                },
                {
                  label: 'False Positive Probability ε',
                  tex: '\\varepsilon \\approx (1 - p_0)^k = \\left(1 - e^{-kn/m}\\right)^k',
                  note: 'A missing key triggers a false positive when all k independently probed bits happen to be 1.',
                },
                {
                  label: 'Minimize ε with Respect to k',
                  tex: '\\frac{\\partial}{\\partial k}\\ln\\varepsilon = 0 \\implies e^{-kn/m} = \\frac{1}{2} \\implies k_{\\text{opt}} = \\frac{m}{n}\\ln 2 \\approx 0.693\\,\\frac{m}{n}',
                  note: 'By symmetry, FPR is minimized exactly when half the bits are 0 and half are 1 (maximum Shannon entropy = 1 bit/bit!).',
                },
                {
                  label: 'Bits-per-Key Space Requirement at k_opt',
                  tex: '\\varepsilon = \\left(\\frac{1}{2}\\right)^{k_{\\text{opt}}} \\implies \\frac{m}{n} = -\\frac{\\ln \\varepsilon}{(\\ln 2)^2} = \\frac{1}{\\ln 2}\\log_2\\!\\left(\\frac{1}{\\varepsilon}\\right) \\approx 1.4427\\,\\log_2\\!\\left(\\frac{1}{\\varepsilon}\\right)',
                  note: 'Information theory requires at least log₂(1/ε) bits/key; Bloom pays an unavoidable 44.3% overhead factor (1 / ln 2).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two engineering rules of thumb follow directly from this derivation:
              </p>
              <ul>
                <li>
                  <strong>10 Bits per Key (Classic RocksDB Bloom):</strong> Plugging{' '}
                  <code>m/n = 10</code> and <code>k = round(10 · 0.693) = 7</code> gives{' '}
                  <code>ε ≈ (1 − e^(−0.7))^7 ≈ 0.0082</code> (~0.82% FPR, or ~1% FPR at 9.6
                  bits/key).
                </li>
                <li>
                  <strong>Why the 44% Tax Exists:</strong> Every bit in a Bloom filter is set by
                  independent hashes that collide with existing <code>1</code>-bits as the array
                  fills to 50%. Static linear-algebraic filters (XOR and Ribbon) avoid those wasted
                  random bit collisions!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'cuckoo-filters-fingerprints-kicks',
          title: 'Cuckoo Filters: Fingerprints, Alternate XOR Buckets & Deletion',
          subtitle:
            'Replacing 1-bit flags with compact f-bit fingerprints in 4-slot buckets so i₂ = i₁ ⊕ hash(fp) supports O(1) deletion',
          tag: 'Internals · Deletable Filter',
          fragments: 0,
          takeaway:
            'Partial-key cuckoo hashing derives the alternate bucket purely from the stored fingerprint via i₂ = i₁ ⊕ hash(fp), supporting deletion and beating Bloom space below ~0.36% FPR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Cuckoo Filter: Partial-Key Involution & Relocating Kicks"
                filename="cuckoo_filter.c"
                language="c"
                code={CUCKOO_CODE}
                steps={[
                  {
                    title: 'Symmetric Partial-Key Bucket Involution',
                    lines: [6, 7, 8, 9],
                    tag: 'No Original Key!',
                    explanation:
                      'Because XOR is its own inverse, alt_bucket(i1, fp) == i2 and alt_bucket(i2, fp) == i1! Evicting an old fingerprint never needs the original key.',
                  },
                  {
                    title: '4-Way Bucket Fast Path',
                    lines: [11, 12, 13, 14, 15, 16, 17, 18],
                    tag: '2 Cache Lines',
                    explanation:
                      'A query checks at most 2 buckets × 4 slots = 8 fingerprints (~2 cache lines total, independent of target FPR!).',
                  },
                  {
                    title: 'Relocation Loop (Bounded Kicks)',
                    lines: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
                    tag: '~95% Load',
                    explanation:
                      'If both buckets are full, evict one fingerprint and kick it to its alternate bucket up to MAX_KICKS = 500 times, packing 4-slot buckets up to ~95% occupancy.',
                  },
                ]}
              />
              <Callout kind="pitfall" title="Cuckoo Deletion & Multi-Insert Invariant">
                Never call <code>delete(x)</code> unless you know <code>x</code> was previously
                inserted! Deleting an absent key that happens to collide on both bucket and
                fingerprint silently removes a <em>different</em> key (creating a false negative).
                Likewise, inserting identical duplicate keys more than <code>2b = 8</code> times
                saturates both buckets and fails insertion.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does a Cuckoo Filter beat a Bloom Filter in space when target FPR{' '}
                <code>ε</code> is small (e.g., <code>ε ≤ 0.1%</code>)?
              </p>
              <ul>
                <li>
                  <strong>Space Math:</strong> Checking <code>2b = 8</code> slots per lookup incurs
                  an FPR of roughly <code>ε ≤ 1 − (1 − 2^(−f))^8 ≈ 8 / 2^f</code>, so fingerprint
                  width is <code>f = ⌈log₂(2b / ε)⌉ ≈ log₂(1/ε) + 3</code> bits. Divided by 95%
                  occupancy, space is <code>(log₂(1/ε) + 3) / 0.95</code> bits/key—smaller than
                  Bloom’s <code>1.4427 · log₂(1/ε)</code> whenever <code>ε &lt; 0.36%</code>!
                </li>
                <li>
                  <strong>Zero Hash-Count Scaling:</strong> Even at <code>ε = 0.001%</code>,
                  Cuckoo still inspects only 2 buckets (2 cache lines), whereas Bloom would jump to{' '}
                  <code>k ≈ 17</code> probes.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Cuckoo Filter: Practically Better Than Bloom',
              authors: 'Bin Fan, David G. Andersen, Michael Kaminsky & Michael Mitzenmacher',
              venue: 'ACM CoNEXT 2014, pp. 75–88',
              year: 2014,
              note: 'Introduces partial-key XOR cuckoo hashing (i2 = i1 ^ hash(fp)) and O(1) delete.',
            },
          ],
        },
        {
          id: 'check-bloom-cuckoo-bounds',
          title: 'Diagnostic Check: Bloom Optimality & Cuckoo XOR Buckets',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Optimal Bloom sets k = (m/n) ln 2 to reach 50% bit saturation (1.44 log₂(1/ε) bits/key), while Cuckoo derives i₂ = i₁ ⊕ hash(fp) from the fingerprint alone to support O(1) deletion.',
          visual: (
            <CheckQuestion
              scenario="A distributed cache allocates m = 10^8 bits for n = 10^7 keys (10 bits/key) in a Bloom filter, while a sibling deletable admission filter uses a 4-way Cuckoo filter."
              prompt="Approximately how many hash functions k minimize the Bloom filter’s false positive rate, and how does the Cuckoo filter relocate an evicted fingerprint without storing its original key?"
              options={[
                {
                  id: 'a',
                  label: 'k ≈ 14 hashes (90% bit density); Cuckoo re-reads keys from a backing SwissTable',
                  detail: 'Higher bit saturation cuts FPR; evicted slots look up raw keys to rehash.',
                },
                {
                  id: 'b',
                  label: 'k ≈ 3 hashes (25% bit density); Cuckoo uses Robin Hood backward-shift across slots',
                  detail: 'Fewer probes eliminate collisions; evictions slide entries by one position.',
                },
                {
                  id: 'c',
                  label: 'k ≈ 10 hashes (63% bit density); Cuckoo stores 64-bit full keys inside each bucket',
                  detail: 'Matching k to m/n optimizes entropy; full keys guarantee zero delete errors.',
                },
                {
                  id: 'd',
                  label: 'k ≈ 7 hashes (50% bit density); Cuckoo computes i₂ = i₁ ⊕ hash(fp) from the tag',
                  detail: 'k_opt = 10 · ln 2 ≈ 6.93; partial-key XOR involution gives the alternate bucket.',
                },
              ]}
              correctId="d"
              explanation="From k_opt = (m/n) ln 2, at m/n = 10 bits/key we get k_opt = 10 × 0.693 ≈ 7 hash functions, keeping 50% of bits set. In a Cuckoo filter, partial-key cuckoo hashing computes the alternate bucket directly from the stored fingerprint via i2 = i1 XOR hash(fp) without ever touching the original key, enabling both eviction kicks and O(1) deletion."
            />
          ),
          notes: (
            <p>
              Notice how <code>i₁ = i₂ ⊕ hash(fp)</code> is self-inverting regardless of whether a
              fingerprint currently sits in its primary bucket <code>i₁</code> or alternate bucket{' '}
              <code>i₂</code>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'xor-ribbon-filters-and-lab',
      number: '2.2.2',
      title: 'XOR Filters, Ribbon Filters (RocksDB SST) & Interactive Lab',
      depth: 'sota',
      summary:
        'Static immutable filters for RocksDB SSTables: Graf & Lemire XOR Filters (1.23× floor) and Ribbon Filters (1.03× floor), plus the interactive Step-0 POE Lab.',
      terms: [
        'XOR Filter',
        'Ribbon Filter',
        'Sorted String Table (SST)',
        'Log-Structured Merge-tree (LSM)',
      ],
      slides: [
        {
          id: 'xor-and-ribbon-filters-sota',
          title: 'XOR Filters & Ribbon Filters (RocksDB Static SSTables)',
          subtitle:
            'Exploiting Sorted String Table (SST) immutability in Log-Structured Merge-tree (LSM) engines to approach the log₂(1/ε) space floor',
          tag: 'SOTA · Static Linear Filters',
          fragments: 2,
          takeaway:
            'When keys are static (as in flushed RocksDB SSTables), XOR Filters (1.23×) and Ribbon Filters (1.03×) replace random Bloom bit collisions with exact linear-system fingerprint equations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <FilterSpaceFprSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      XOR Filters (Graf &amp; Lemire, 2020)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Build a <code>1.23n</code>-entry array <code>B</code> of <code>L</code>-bit
                      fingerprints by peeling a 3-regular random hypergraph and assigning slots in
                      reverse order so <code>B[h₀(x)] ⊕ B[h₁(x)] ⊕ B[h₂(x)] = fp(x)</code>.
                      Queries take <strong>3 fixed branchless XOR loads</strong> (and Binary Fuse
                      Filters tighten overhead further to <code>~1.13×</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Ribbon Filters (Dillinger &amp; Walzer, 2021 · RocksDB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Rapid Incremental Boolean Banding On-the-fly (Ribbon)</strong> solves{' '}
                      <code>Row(x) · Z = fp(x)</code> over <code>GF(2)</code> where each key’s
                      nonzero coefficients lie inside a narrow width-<code>w</code> window (
                      <code>w = 64</code> or <code>128</code> bits). Banded Gaussian elimination
                      yields <strong>~1.03×</strong> overhead—saving ~27–30% RAM across RocksDB SST
                      block caches!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In a <strong>Log-Structured Merge-tree (LSM)</strong> storage engine like RocksDB,
                flushed <strong>Sorted String Tables (SSTs)</strong> are 100% immutable: keys are
                never inserted into or deleted from an existing SST file. Standard Bloom filters
                throw away ~30% of SST filter RAM because they support incremental insertion!
              </p>
              <ul>
                <li>
                  <strong>Why XOR / Ribbon Have 0% False Negatives Too:</strong> Every key{' '}
                  <code>x</code> in the SST satisfies its exact fingerprint equation by
                  construction. A non-member key <code>y ∉ S</code> evaluates a pseudorandom
                  linear combination of fingerprint words, matching <code>fp(y)</code> only with
                  probability <code>2^(−L)</code>!
                </li>
                <li>
                  <strong>Ribbon’s Build-Time Trade-off:</strong> Ribbon pays extra CPU and
                  temporary construction memory during SST compaction (banded elimination) to
                  shrink persistent filter bytes in RAM/block cache by ~27%–30%—an ideal trade in
                  memory-bound storage clusters (RocksDB uses Ribbon in bottommost/large SST
                  levels).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Xor Filters: Faster and Smaller Than Bloom and Cuckoo Filters',
              authors: 'Thomas Mueller Graf & Daniel Lemire',
              venue: 'ACM Journal of Experimental Algorithmics, 25(1):1.5',
              year: 2020,
              note: 'Introduces 3-wise XOR filters (1.23x space) and 3-XOR branchless lookup.',
            },
            {
              label: 'Ribbon filter: practically smaller than Bloom and Xor',
              authors: 'Peter C. Dillinger & Stefan Walzer',
              venue: 'Symposium on Experimental Algorithms (SEA 2021) / RocksDB v6.15+',
              year: 2021,
              note: 'Banded GF(2) solver achieving ~1.03x space overhead for RocksDB SSTables.',
            },
          ],
        },
        {
          id: 'filter-space-fpr-comparison',
          title: 'Space, Cache Misses & Mutability Trade-offs Across Filter Families',
          subtitle:
            'Comparing bits/key at 0.1% False Positive Rate (10-bit information floor) alongside dynamic updates and query cache behavior',
          tag: 'SOTA · Production Selection',
          fragments: 2,
          takeaway:
            'Ribbon minimizes memory for static SSTables (10.3 bits/key at 0.1% FPR), XOR maximizes static lookup simplicity (3 XORs), Cuckoo uniquely adds compact O(1) deletion, and Blocked Bloom handles streaming inserts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="Bits per Key at Target FPR ε = 2⁻¹⁰ (≈ 0.098% · Information-Theoretic Floor = 10.0 bits/key)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Information-Theoretic Floor',
                    sublabel: 'log₂(1 / 2⁻¹⁰) = 10.0 bits/key (impossible to beat for general sets)',
                    value: 10.0,
                    displayValue: '10.0 bits/key',
                    tone: 'teal',
                  },
                  {
                    label: 'Ribbon Filter (w = 128, Static)',
                    sublabel: '~3% overhead; RocksDB SSTable default (~28.5% smaller than Bloom)',
                    value: 10.3,
                    displayValue: '10.3 bits/key',
                    tone: 'ok',
                  },
                  {
                    label: 'XOR Filter (3-wise, Static)',
                    sublabel: '~23% overhead; 3 branchless reads, fast O(n) peeling build',
                    value: 12.3,
                    displayValue: '12.3 bits/key',
                    tone: 'accent',
                  },
                  {
                    label: 'Cuckoo Filter (b = 4, α = 0.95)',
                    sublabel: '13-bit fp / 0.95; supports O(1) delete & dynamic insert',
                    value: 13.7,
                    displayValue: '13.7 bits/key',
                    tone: 'purple',
                  },
                  {
                    label: 'Standard Bloom Filter (k = 10)',
                    sublabel: '1.4427 × 10 = 14.43 bits/key; streaming insert, no delete',
                    value: 14.4,
                    displayValue: '14.4 bits/key',
                    tone: 'warn',
                  },
                ]}
                footnote="At 1% FPR (ε = 0.01, floor = 6.64 bits/key), Ribbon uses ~7.0 bits/key vs. Bloom’s ~9.6 bits/key, whereas Cuckoo needs ~9.5–10.5 bits/key (paying the +3 tag-bit floor)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      When Dynamic Updates Are Required
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Need streaming inserts with zero rebuild? Use <strong>Blocked Bloom</strong>.
                      Need deletions too (e.g., cache eviction)? Use <strong>Cuckoo Filter</strong>{' '}
                      (just ensure you never delete uninserted keys).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      When Data Is Immutable (SST / Parquet / Index)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Use <strong>Ribbon</strong> when RAM / block-cache cost dominates (RocksDB SST
                      bottom levels) and <strong>XOR / Binary Fuse</strong> when build CPU must stay
                      lightweight with 3-probe branchless lookups.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In production RocksDB deployments, switching large SST levels from Blocked Bloom to
                Ribbon saves ~27–30% of filter memory with virtually identical read throughput—often
                allowing an entire extra tier of SST index/filter blocks to stay pinned in RAM
                instead of hitting NVMe SSDs!
              </p>
              <Callout kind="production" title="Hybrid LSM Compaction Policy">
                RocksDB often keeps fast <strong>Bloom</strong> filters on small L0/L1 SSTs (where
                files churn every few seconds and build CPU matters most) and switches to{' '}
                <strong>Ribbon</strong> filters on massive L2–Lmax SSTs that hold 90%+ of total
                database keys.
              </Callout>
            </>
          ),
        },
        {
          id: 'swisstable-and-filter-lab',
          title: 'Interactive Lab: SwissTable SIMD Probe & Filter Space Trade-offs',
          subtitle:
            'Predict → Observe → Explain (POE) across 16-byte SSE2 H2 bitmasks, tombstone-free erase, and Bloom / Cuckoo / XOR / Ribbon space budgets',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through 16-byte H2 masks and workload-constrained filter budgets turns SIMD open addressing and information-theoretic space bounds into concrete engineering intuition.',
          visual: <SwissTableAndFilterLab />,
          notes: (
            <p>
              Start both modes at <strong>Step 0 (Predict)</strong> before advancing. In Mode A,
              watch how <code>_mm_movemask_epi8</code> compresses 16 byte comparisons into a single
              16-bit integer and why <code>erase()</code> avoids tombstones whenever an{' '}
              <code>EMPTY (0x80)</code> slot already exists in the group. In Mode B, test how
              immutability vs. delete support flips the optimal filter choice.
            </p>
          ),
        },
        {
          id: 'check-xor-ribbon-rocksdb',
          title: 'Diagnostic Check: Static XOR & Ribbon Filters in RocksDB SSTables',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Ribbon and XOR filters sacrifice dynamic insert/delete to solve exact GF(2) fingerprint equations over immutable SST keys, beating Bloom’s 1.44× factor down to ~1.03×–1.23×.',
          visual: (
            <CheckQuestion
              scenario="A RocksDB cluster stores 200 billion keys across immutable bottom-level SSTable files at 0.1% target FPR (10-bit theoretical floor). Memory profiling shows filter blocks consume 360 GB of DRAM."
              prompt="Why can switching those immutable SSTables from standard Bloom filters to Ribbon filters save ~28% of filter DRAM, and what capability must the workload give up?"
              options={[
                {
                  id: 'a',
                  label: 'Ribbon cuts FPR via 4-bit counters; the workload gives up O(1) point queries',
                  detail: 'Counting buckets compress repeats, requiring sequential scans per SST lookup.',
                },
                {
                  id: 'b',
                  label: 'Ribbon packs keys into 7-bit H2 tags; the workload gives up HashDoS resistance',
                  detail: 'SIMD group probing shrinks tags, exposing SST filters to collision floods.',
                },
                {
                  id: 'c',
                  label: 'Ribbon solves banded equations near 1.03× floor; the workload loses dynamic mutability',
                  detail: 'Banded GF(2) construction saves ~28% vs. Bloom 1.44×, but SST keys must be static.',
                },
                {
                  id: 'd',
                  label: 'Ribbon eliminates false positives completely; the workload gives up L1D cache locality',
                  detail: 'Exact banded hashing drops FPR to 0% by spilling wide vectors across DRAM pages.',
                },
              ]}
              correctId="c"
              explanation="Standard Bloom filters pay an unavoidable 1 / ln 2 ≈ 1.4427× space factor above log₂(1/ε) due to random bit collisions during incremental inserts (14.4 bits/key at 0.1% FPR). Ribbon filters solve banded GF(2) fingerprint equations over a static key set, achieving ~1.03× overhead (10.3 bits/key, ~28.5% RAM savings) in exchange for requiring immutable key batches (ideal for flushed RocksDB SSTables)."
            />
          ),
          notes: (
            <p>
              Because bottom-level RocksDB SSTables are never mutated after compaction creates them,
              giving up incremental <code>insert()</code> and <code>delete()</code> costs nothing at
              query time while reclaiming massive DRAM capacity!
            </p>
          ),
        },
      ],
    },
  ],
};
