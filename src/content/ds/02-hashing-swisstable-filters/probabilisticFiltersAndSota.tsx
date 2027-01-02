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
  number: '4.2',
  title: 'Probabilistic Membership Filters: Bloom, Cuckoo, XOR & Ribbon',
  summary:
    'Bloom Filters (optimal k & m/n derivation and cache-line blocking), Cuckoo Filters (partial-key XOR kicks and O(1) deletion), and static XOR / Ribbon Filters approaching log₂(1/ε) bits/key in RocksDB SSTables.',
  status: 'ready',
  sections: [
    {
      id: 'bloom-filters-and-cuckoo-filters',
      number: '4.2.1',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.78rem' }}>
                    Zero False Negatives (ANY bit = 0)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.38 }}>
                    Inserting a key sets all <code>k</code> of its bits to <code>1</code> and never
                    clears them. So if <strong>even one</strong> probed bit is <code>0</code>, the
                    key is <strong>100% definitely absent</strong>—no disk read needed!
                  </p>
                </div>
                <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', fontSize: '0.78rem' }}>
                    Possible False Positive (ALL bits = 1)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.38 }}>
                    If <strong>all</strong> <code>k</code> probed bits are <code>1</code>, earlier
                    keys might have flipped those same positions by coincidence. Answer is{' '}
                    <strong>&quot;maybe present&quot;</strong>—verify against the real table.
                  </p>
                </div>
              </div>
              <StateTrace
                title="12-Bit Bloom Filter Concrete Trace (k = 2 hash probes: h₁, h₂ mod 12)"
                columns={['Bit / Outcome', 'State', 'Transition']}
                steps={[
                  {
                    label: 'Empty Init',
                    summary: 'All m = 12 bits start at 0; zero keys inserted yet.',
                    status: 'normal',
                    state: {
                      'bits[0..11]': '0 0 0 0 0 0 0 0 0 0 0 0',
                      'Operation': 'init(m = 12, k = 2)',
                      'Cache Misses': '0',
                    },
                  },
                  {
                    label: 'Insert "u:42"',
                    summary: 'h₁("u:42") = 2, h₂("u:42") = 9 → set bits 2 and 9 to 1.',
                    status: 'ok',
                    state: {
                      'bits[0..11]': '0 0 1 0 0 0 0 0 0 1 0 0',
                      'Operation': 'insert("u:42") -> bits {2, 9}',
                      'Cache Misses': 'Up to k = 2 (1 if blocked)',
                    },
                  },
                  {
                    label: 'Insert "a:99"',
                    summary: 'h₁("a:99") = 5, h₂("a:99") = 10 → set bits 5 and 10 to 1.',
                    status: 'ok',
                    state: {
                      'bits[0..11]': '0 0 1 0 0 1 0 0 0 1 1 0',
                      'Operation': 'insert("a:99") -> bits {5, 10}',
                      'Cache Misses': 'Up to k = 2 (1 if blocked)',
                    },
                  },
                  {
                    label: 'Query "miss:7" (FP)',
                    summary: 'h₁("miss:7") = 2, h₂("miss:7") = 10 → both already 1! False Positive.',
                    status: 'fault',
                    state: {
                      'bits[0..11]': '0 0 1 0 0 1 0 0 0 1 1 0',
                      'Operation': 'may_contain("miss:7") -> TRUE (FP!)',
                      'Cache Misses': 'Overlapping 1s from "u:42" & "a:99"',
                    },
                  },
                  {
                    label: 'Query "miss:3" (0% FNR)',
                    summary: 'h₁("miss:3") = 4, h₂("miss:3") = 9 → bit 4 is 0! Definitely absent.',
                    status: 'ok',
                    state: {
                      'bits[0..11]': '0 0 1 0 0 1 0 0 0 1 1 0',
                      'Operation': 'may_contain("miss:3") -> FALSE',
                      'Cache Misses': 'Stops at bit 4 == 0 (safe skip!)',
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
                Step through the 12-bit trace above. Inserting <code>&quot;u:42&quot;</code> (bits 2,
                9) and <code>&quot;a:99&quot;</code> (bits 5, 10) sets four bits. Querying{' '}
                <code>&quot;miss:7&quot;</code> checks bits 2 and 10—both flipped on by earlier
                keys—causing a <strong>false positive</strong> (&quot;maybe present&quot;).
              </p>
              <p>
                Now check Step 5 for <code>&quot;miss:3&quot;</code> (bits 4, 9): bit 4 is still{' '}
                <code>0</code>. Because inserts never clear bits, one <code>0</code> guarantees{' '}
                <code>&quot;miss:3&quot;</code> was never inserted (<strong>0% false negatives</strong>
                ), letting databases safely skip SSD reads.
              </p>
              <p>
                Two limits drive modern designs: clearing bits breaks overlapping keys (Counting
                Bloom&apos;s 4-bit counters burn 4× RAM), and probing <code>k = 10</code> random
                positions causes 10 DRAM misses—so RocksDB and DuckDB use{' '}
                <strong>Cache-Line Blocked Bloom</strong> filters confined to one 64-byte line.
              </p>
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
                Step 1 models <code>kn</code> random bit writes: a given bit stays <code>0</code>{' '}
                with probability <code>e^(-kn/m)</code>. Step 2 gives the false positive rate when
                all <code>k</code> random probes land on <code>1</code>-bits:{' '}
                <code>(1 - p₀)^k</code>.
              </p>
              <p>
                Step 3 minimizes <code>ε</code> at <code>e^(-kn/m) = 1/2</code>—exact{' '}
                <strong>50% bit density</strong>. Too few hashes leave unused zeros; too many
                saturate the bit array with ones.
              </p>
              <p>
                From Step 4, classic RocksDB picks <code>m/n = 10</code> bits/key and{' '}
                <code>k = round(10 × 0.693) = 7</code> for <code>ε ≈ 0.82%</code> (~1% FPR at 9.6
                bits/key). The unavoidable <code>1/ln 2 ≈ 1.4427×</code> tax above{' '}
                <code>log₂(1/ε)</code> comes from random writes colliding with existing{' '}
                <code>1</code>-bits—exactly what static XOR and Ribbon filters eliminate.
              </p>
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
                Lines 6–9 of <code>cuckoo_filter.c</code> compute the alternate bucket solely from
                the stored fingerprint: <code>i2 = i1 ^ (hash_fp(fp) | 1)</code>. XOR is its own
                inverse (and <code>| 1</code> prevents <code>i2 == i1</code>), so evicted items move
                to their twin bucket without storing original keys.
              </p>
              <p>
                Unlike Bloom filters—whose probe count <code>k</code> grows as target FPR drops—a
                4-way Cuckoo filter always checks the same two buckets (8 slots, ~2 cache lines) and
                reaches ~95% load via bounded relocation kicks.
              </p>
              <p>
                With <code>2b = 8</code> slots, fingerprints need{' '}
                <code>f = ⌈log₂(1/ε) + 3⌉</code> bits. Divided by 0.95 load, Cuckoo beats
                Bloom&apos;s <code>1.4427 · log₂(1/ε)</code> space whenever{' '}
                <code>ε &lt; 0.36%</code>—while adding native <code>O(1)</code> deletion.
              </p>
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
          tag: 'Retrieval Check · Section 4.2.1',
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
            <>
              <p>
                In a Bloom filter, <code>k_opt = (m/n) ln 2</code> scales linearly: at{' '}
                <code>10 bits/key</code>, <code>10 × 0.693 ≈ 7</code> hashes keep half the bits set.
              </p>
              <p>
                In a Cuckoo filter, <code>i₁ = i₂ ⊕ hash(fp)</code> is self-inverting—recovering the
                other bucket from the fingerprint alone whether it sits in <code>i₁</code> or{' '}
                <code>i₂</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'xor-ribbon-filters-and-lab',
      number: '4.2.2',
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
                No general filter can beat the information floor of <code>log₂(1/ε)</code> bits/key
                (<code>10.0 bits</code> at <code>0.1%</code> FPR). In an LSM-tree engine like
                RocksDB, flushed SSTables are completely immutable, so Bloom filters waste ~30% of
                RAM supporting incremental inserts you never perform.
              </p>
              <p>
                <strong>XOR filters</strong> peel a 3-regular hypergraph over a{' '}
                <code>1.23n</code>-slot table <code>B</code>: repeatedly remove a slot touched by
                just one remaining key, then assign values in reverse so{' '}
                <code>B[h₀] ⊕ B[h₁] ⊕ B[h₂] = fp(x)</code> holds exactly. Queries take three
                branchless XOR reads with zero false negatives.
              </p>
              <p>
                <strong>Ribbon filters</strong> confine each key&apos;s linear equation to a narrow
                width-<code>w</code> band (64 or 128 bits) and solve over <code>GF(2)</code>. Extra
                build CPU during compaction buys <code>~1.03×</code> space—saving 27–30% of SST
                filter RAM!
              </p>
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
              venue: 'arXiv:2103.02515 / RocksDB v6.15+',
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
                Scan down the five bars in the chart at target FPR <code>ε = 2⁻¹⁰</code> (~0.1%) to
                see why no single filter wins every workload. The teal bar marks the hard
                information-theoretic floor of <code>10.0 bits/key</code>. Ribbon sits right next to
                it at <code>10.3 bits/key</code>, shaving roughly 28.5% off a standard Bloom
                filter&apos;s <code>14.4 bits/key</code>. Across terabyte-scale fleets, that savings
                often lets an extra tier of SST filter and index blocks stay pinned in DRAM instead
                of spilling to NVMe SSDs.
              </p>
              <p>
                Notice also how the target FPR shifts the ranking: as the footnote explains, at a
                looser 1% FPR (<code>6.64-bit</code> floor), Ribbon still leads (~7.0 bits/key vs.
                Bloom&apos;s ~9.6), while Cuckoo jumps to ~9.5–10.5 bits/key because its fixed{' '}
                <code>+3</code> fingerprint-bit overhead hurts proportionally more when tags are
                short. Use the right filter for the mutability constraint: dynamic inserts use
                Blocked Bloom, deletes use Cuckoo, fast static builds use XOR or Binary Fuse, and
                memory-bound immutable SSTs use Ribbon.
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
            <>
              <p>
                Begin every preset in both modes at <strong>Step 0 (Predict)</strong> and lock in a
                guess before pressing Next. In Mode A, step through all four SwissTable cases:
                compare how Preset 2 resolves a rare 7-bit <code>H2</code> collision using the
                bitmask and how Preset 4 avoids creating a tombstone because an{' '}
                <code>EMPTY (0x80)</code> slot already exists in the group.
              </p>
              <p>
                Then switch to Mode B and notice how the winning filter flips completely depending
                on whether the workload needs immutable space efficiency (Ribbon), fast static
                peeling builds (XOR), or native <code>O(1)</code> deletion (Cuckoo).
              </p>
            </>
          ),
        },
        {
          id: 'check-xor-ribbon-rocksdb',
          title: 'Diagnostic Check: Static XOR & Ribbon Filters in RocksDB SSTables',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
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
            <>
              <p>
                The trade-off between Bloom and Ribbon comes down to one constraint: mutability.
                Because bottom-level RocksDB SSTables are strictly read-only after compaction,
                dropping <code>insert()</code> and <code>delete()</code> costs nothing at query
                time.
              </p>
              <p>
                Ribbon&apos;s banded <code>GF(2)</code> solver shrinks filter RAM from{' '}
                <code>14.4</code> to <code>10.3 bits/key</code>—reclaiming over 100 GB of DRAM
                across 200 billion keys!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
