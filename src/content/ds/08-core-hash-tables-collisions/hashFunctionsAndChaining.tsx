import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function DirectAddressVsHashMapSvg() {
  return (
    <svg
      viewBox="0 0 840 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a Direct-Address Table allocating one slot per possible universe key versus a Hash Table compressing sparse keys into m buckets via h(k) with collisions"
    >
      <defs>
        <marker id="ds8-da-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ds8-da-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left Panel: Direct-Address Table */}
      <rect x="12" y="10" width="396" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        A. Direct-Address Table: T[k] (Space = Θ(|U|))
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        Fast O(1) worst-case, but wastes RAM when n ≪ |U|
      </text>

      {[
        { k: '0', val: 'NULL', used: false },
        { k: '1', val: 'NULL', used: false },
        { k: '2', val: 'val(2)', used: true },
        { k: '...', val: '... 2⁶⁴ − 4 empty slots ...', used: false },
        { k: '87', val: 'val(87)', used: true },
        { k: '2⁶⁴−1', val: 'NULL', used: false },
      ].map((row, i) => {
        const y = 62 + i * 26;
        return (
          <g key={`da-${row.k}`}>
            <rect
              x="28"
              y={y}
              width="72"
              height="21"
              rx="4"
              fill={row.used ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={row.used ? 'var(--ok)' : 'var(--border)'}
            />
            <text x="64" y={y + 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              k={row.k}
            </text>
            <line x1="100" y1={y + 10.5} x2="146" y2={y + 10.5} stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#ds8-da-arr)" />
            <rect
              x="152"
              y={y}
              width="238"
              height="21"
              rx="4"
              fill={row.used ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={row.used ? 'var(--ok)' : 'var(--border)'}
            />
            <text
              x="271"
              y={y + 14}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight={row.used ? '700' : '500'}
              fontFamily="var(--font-mono)"
              fill={row.used ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {row.val}
            </text>
          </g>
        );
      })}

      {/* Right Panel: Hash Table */}
      <rect x="432" y="10" width="396" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="448" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Hash Table: T[h(k)] (Space = Θ(m + n))
      </text>
      <text x="448" y="48" fontSize="9.6" fill="var(--text-muted)">
        Compresses U → &#123;0..m−1&#125;; Pigeonhole Principle forces collisions
      </text>

      {/* Sparse keys on left */}
      {[
        { lbl: 'k=2', targetSlot: 2, collision: false },
        { lbl: 'k=87', targetSlot: 3, collision: true },
        { lbl: 'k=412', targetSlot: 3, collision: true },
        { lbl: 'k=991', targetSlot: 0, collision: false },
      ].map((item, i) => {
        const ky = 68 + i * 38;
        const slotY = 74 + item.targetSlot * 34;
        return (
          <g key={`ht-${item.lbl}`}>
            <rect
              x="448"
              y={ky}
              width="74"
              height="24"
              rx="5"
              fill={item.collision ? 'var(--warn-soft)' : 'var(--accent-soft)'}
              stroke={item.collision ? 'var(--warn)' : 'var(--accent)'}
            />
            <text x="485" y={ky + 16} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {item.lbl}
            </text>
            <path
              d={`M 522 ${ky + 12} C 562 ${ky + 12}, 575 ${slotY + 13}, 612 ${slotY + 13}`}
              fill="none"
              stroke={item.collision ? 'var(--warn)' : 'var(--accent)'}
              strokeWidth="1.5"
              markerEnd={item.collision ? 'url(#ds8-da-warn)' : 'url(#ds8-da-arr)'}
            />
          </g>
        );
      })}

      {/* h(k) badge */}
      <rect x="540" y="64" width="54" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="567" y="79" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        h(k)
      </text>

      {/* m = 4 buckets */}
      {[
        { idx: 0, txt: 'B[0]: 991', warn: false },
        { idx: 1, txt: 'B[1]: —', warn: false },
        { idx: 2, txt: 'B[2]: 2', warn: false },
        { idx: 3, txt: 'B[3]: 87, 412 (collision!)', warn: true },
      ].map((b) => {
        const y = 74 + b.idx * 34;
        return (
          <g key={`b-${b.idx}`}>
            <rect
              x="618"
              y={y}
              width="194"
              height="26"
              rx="5"
              fill={b.warn ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
              stroke={b.warn ? 'var(--warn)' : 'var(--border-strong)'}
              strokeWidth={b.warn ? '1.6' : '1.1'}
            />
            <text
              x="628"
              y={y + 17}
              fontSize="9.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={b.warn ? 'var(--warn)' : 'var(--text)'}
            >
              {b.txt}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SeparateChainingSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Separate Chaining hash table with m = 7 buckets storing keys 15, 22, 8, 19, 33, 5 in heap-allocated linked list nodes"
    >
      <defs>
        <marker id="ds8-chain-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Separate Chaining (m = 7, h(k) = k mod 7): Insert [15, 22, 8, 19, 33, 5] → α = 6 / 7 ≈ 0.86
      </text>
      <text x="28" y="48" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bucket 1 holds 15 → 22 → 8 (all ≡ 1 mod 7); Bucket 5 holds 19 → 33 → 5 (all ≡ 5 mod 7)
      </text>

      {[
        { idx: 0, chain: [] as string[] },
        { idx: 1, chain: ['8 (1 mod 7)', '22 (1 mod 7)', '15 (1 mod 7)'] },
        { idx: 2, chain: [] as string[] },
        { idx: 3, chain: [] as string[] },
        { idx: 4, chain: [] as string[] },
        { idx: 5, chain: ['5 (5 mod 7)', '33 (5 mod 7)', '19 (5 mod 7)'] },
        { idx: 6, chain: [] as string[] },
      ].map((row) => {
        const y = 62 + row.idx * 22;
        return (
          <g key={`sc-${row.idx}`}>
            <rect
              x="28"
              y={y}
              width="86"
              height="18"
              rx="4"
              fill={row.chain.length > 0 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={row.chain.length > 0 ? 'var(--accent)' : 'var(--border)'}
            />
            <text x="71" y={y + 12.5} textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              T[{row.idx}]
            </text>

            {row.chain.length === 0 ? (
              <text x="128" y={y + 12.5} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                NULL
              </text>
            ) : (
              row.chain.map((node, ni) => {
                const nx = 148 + ni * 195;
                return (
                  <g key={`node-${row.idx}-${ni}`}>
                    <line
                      x1={ni === 0 ? 114 : nx - 32}
                      y1={y + 9}
                      x2={nx - 4}
                      y2={y + 9}
                      stroke="var(--accent)"
                      strokeWidth="1.5"
                      markerEnd="url(#ds8-chain-arr)"
                    />
                    <rect
                      x={nx}
                      y={y}
                      width="162"
                      height="18"
                      rx="4"
                      fill="var(--ok-soft)"
                      stroke="var(--ok)"
                      strokeWidth="1.2"
                    />
                    <text x={nx + 81} y={y + 12.5} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {node}
                    </text>
                  </g>
                );
              })
            )}

            {row.chain.length > 0 && (
              <text x={148 + row.chain.length * 195 - 24} y={y + 12.5} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                → NULL
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const HASH_FUNCTIONS_CODE = `#include <stdint.h>
#include <stddef.h>

/* 1. Knuth Multiplicative Fibonacci Hash (power-of-two table m = 2^p) */
static inline size_t knuth_fib_hash(uint64_t key, unsigned p) {
    /* 11400714819323198485ULL ≈ floor(2^64 / phi), phi = (1 + sqrt(5)) / 2 */
    const uint64_t FIB64 = 11400714819323198485ULL;
    return (size_t)((key * FIB64) >> (64u - p));
}

/* 2. Fowler-Noll-Vo 1a (FNV-1a) 64-bit byte hash: XOR BEFORE multiply */
uint64_t fnv1a_64(const uint8_t *data, size_t len) {
    uint64_t h = 14695981039346656037ULL;       /* 0xcbf29ce484222325 */
    for (size_t i = 0; i < len; ++i) {
        h ^= (uint64_t)data[i];                 /* Inject byte entropy first */
        h *= 1099511628211ULL;                  /* 0x100000001b3 FNV prime */
    }
    return h;
}

/* 3. Polynomial Rolling Hash (base B = 131, prime P = 2^61 - 1) */
uint64_t rolling_hash_init(const uint8_t *s, size_t L) {
    const uint64_t P = (1ULL << 61) - 1;
    uint64_t h = 0;
    for (size_t i = 0; i < L; ++i) {
        h = (uint64_t)((((__uint128_t)h * 131ULL) + s[i]) % P);
    }
    return h;
}`;

export const hashFunctionsAndChainingTopic: Topic = {
  id: 'hash-functions-and-chaining',
  number: '3.1',
  title: 'Direct-Address Tables, Hash Functions & Separate Chaining',
  summary:
    'From direct-address array indexing to hash compression, Pigeonhole and Birthday bounds, Division vs. Knuth Multiplicative vs. FNV-1a vs. Rolling Polynomial hashes, and Separate Chaining cost and cache trade-offs.',
  status: 'ready',
  sections: [
    {
      id: 'direct-address-pigeonhole-load-factor',
      number: '3.1.1',
      title: 'Direct-Address Tables, Pigeonhole Bounds & Load Factor',
      depth: 'concept',
      summary:
        'Why direct indexing T[k] fails for sparse 64-bit or string universes, how a hash function h(k) trades collision handling for Θ(n + m) space, and why Birthday collisions appear at √m.',
      prerequisites: ['ds-07-linear-basics: Contiguous arrays and linked lists'],
      terms: [
        'Direct-Address Table',
        'Pigeonhole Principle',
        'Load Factor (α)',
        'Birthday Paradox',
        'Simple Uniform Hashing Assumption (SUHA)',
      ],
      slides: [
        {
          id: 'direct-address-vs-hash-map',
          title: 'From Direct-Address Tables to Hash Tables',
          subtitle:
            'When universe size |U| dwarfs active key count n, hashing trades exact 1-to-1 indexing for Θ(n + m) space',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Direct-address tables achieve worst-case O(1) operations in Θ(|U|) Random Access Memory (RAM); hash tables compress U into m = Θ(n) buckets via h(k) at the cost of resolving collisions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <DirectAddressVsHashMapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Direct-Address Table T[k]</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If keys belong to a tiny integer universe <MathFormula tex="U = \{0, \dots, |U|-1\}" />—such as
                      256 <strong>American Standard Code for Information Interchange (ASCII)</strong> bytes or 16-bit{' '}
                      <strong>Process Identifiers (PIDs)</strong>—slot <code>T[k]</code> gives zero-collision{' '}
                      <code>O(1)</code> worst-case access. For <MathFormula tex="|U| = 2^{64}" />, allocating{' '}
                      <code>T</code> requires exabytes of <strong>Random Access Memory (RAM)</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Hash Map &amp; Pigeonhole Principle
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A hash function <MathFormula tex="h : U \to \{0, 1, \dots, m-1\}" /> shrinks table capacity{' '}
                      <code>m</code> down to <MathFormula tex="\Theta(n)" />. By the{' '}
                      <strong>Pigeonhole Principle</strong>, because <MathFormula tex="|U| &gt; m" />, at least{' '}
                      <MathFormula tex="\lceil |U|/m \rceil" /> distinct keys share every bucket on average—collisions
                      are mathematically unavoidable.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every hash table starts with the same tension: we want array-speed <MathFormula tex="O(1)" /> lookup by
                arbitrary key <MathFormula tex="k \in U" />, without paying <MathFormula tex="\Theta(|U|)" /> memory.
              </p>
              <ul>
                <li>
                  <strong>When Direct-Address Wins:</strong> Byte histograms (<code>uint32_t freq[256]</code>), small
                  protocol state tables (HTTP status codes), and kernel file-descriptor tables (<code>fd &lt; 1024</code>)
                  are direct-address tables in disguise—zero hash computation and zero collisions!
                </li>
                <li>
                  <strong>Dictionary ADT Operations:</strong> A hash map supports <code>insert(k, v)</code>,{' '}
                  <code>get(k)</code>, and <code>delete(k)</code> in expected <MathFormula tex="O(1)" /> time while
                  keeping total memory <MathFormula tex="\Theta(n + m)" />.
                </li>
                <li>
                  <strong>Why Worst-Case Isn’t O(1):</strong> Because <MathFormula tex="|U| \gg m" />, a worst-case
                  input set can land all <MathFormula tex="n" /> keys in one bucket, degrading a hash table to{' '}
                  <MathFormula tex="\Theta(n)" /> per lookup (a <strong>Hash Denial-of-Service (HashDoS)</strong>{' '}
                  vulnerability unless the hash is keyed/randomized, covered in Ch 4).
                </li>
              </ul>
            </>
          ),
          terms: ['Direct-Address Table', 'Pigeonhole Principle'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Chapter 11: Hash Tables',
              authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein',
              venue: 'MIT Press',
              year: 2022,
              note: 'Sections 11.1–11.2 introduce direct-address tables, Pigeonhole Principle collisions, and SUHA.',
            },
          ],
        },
        {
          id: 'load-factor-and-birthday-paradox',
          title: 'Load Factor α = n / m & Birthday Paradox Collision Floor',
          subtitle:
            'Why collisions appear long before a table is full, and how Simple Uniform Hashing Assumption (SUHA) models bucket occupancy',
          tag: 'Theory · Collision Math',
          fragments: 0,
          takeaway:
            'Under Simple Uniform Hashing Assumption (SUHA), expected collisions exceed 50% once n ≈ 1.177√m (Birthday Paradox), while Load Factor α = n / m governs average probe cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Load Factor α = n / m & Expected Pairwise Collisions Under SUHA"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define Load Factor α',
                    tex: '\\alpha = \\frac{n}{m}',
                    note: 'Ratio of stored keys n to table slots m. Measures average keys per bucket.',
                  },
                  {
                    label: 'Simple Uniform Hashing Assumption (SUHA)',
                    tex: '\\Pr[h(k_i) = j] = \\frac{1}{m} \\quad \\text{independently for all } k_i \\neq k_j',
                    note: 'Idealized model assuming each key hashes uniformly and independently into {0, ..., m−1}.',
                  },
                  {
                    label: 'Expected Colliding Pairs',
                    tex: '\\mathbb{E}[\\text{collisions}] = \\binom{n}{2} \\cdot \\frac{1}{m} = \\frac{n(n-1)}{2m}',
                    note: 'By linearity of expectation over all n(n−1)/2 unordered key pairs.',
                  },
                  {
                    label: 'Birthday Paradox Threshold (50% Collision)',
                    tex: '\\Pr[\\text{no collision}] \\approx e^{-n(n-1)/(2m)} = \\frac{1}{2} \\implies n \\approx \\sqrt{2m \\ln 2} \\approx 1.177\\sqrt{m}',
                    note: 'For m = 365 slots, just n = 23 keys give >50% collision odds; for m = 10⁶, collisions start around n ≈ 1,177!',
                  },
                ]}
              />
              <Callout kind="invariant" title="Collision Avoidance Is Impossible — Resolution Is Mandatory">
                Even in a table with 1,000,000 buckets, inserting just 1,200 random keys already yields &gt; 50% chance
                of a collision! Designing a hash table is never about avoiding collisions; it is about resolving them
                with minimal <strong>Central Processing Unit (CPU)</strong> cache misses.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Students often assume collisions only become significant when <MathFormula tex="\alpha \to 1" />. The
                Birthday Paradox shows two distinct regimes:
              </p>
              <ul>
                <li>
                  <strong>First collision (<MathFormula tex="\approx 1.18\sqrt{m}" />):</strong> Happens almost
                  immediately—meaning every real hash table MUST have a fast collision resolution mechanism even at{' '}
                  <MathFormula tex="\alpha = 0.01" />.
                </li>
                <li>
                  <strong>Expected bucket length (<MathFormula tex="\alpha = n/m" />):</strong> Even though collisions
                  start at <MathFormula tex="\sqrt{m}" />, the <em>maximum</em> chain length in a random table of size{' '}
                  <MathFormula tex="n = m" /> (<MathFormula tex="\alpha = 1" />) stays{' '}
                  <MathFormula tex="\Theta(\log n / \log \log n)" /> (about 7–10 keys for <MathFormula tex="n = 10^6" />),
                  while the average chain length is only 1!
                </li>
              </ul>
            </>
          ),
          terms: ['Load Factor (α)', 'Birthday Paradox', 'Simple Uniform Hashing Assumption (SUHA)'],
        },
        {
          id: 'check-direct-address-vs-birthday',
          title: 'Diagnostic Check: Direct Addressing vs. Birthday Collisions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Hash tables achieve Θ(n + m) space via Pigeonhole compression, and Birthday Paradox collisions become likely at n = Θ(√m) rather than n = Θ(m).',
          visual: (
            <CheckQuestion
              scenario="A telemetry collector stores active 64-bit session IDs (n = 10,000 active sessions at any moment out of 2⁶⁴ possible IDs) in an empty hash table with m = 65,536 buckets under Simple Uniform Hashing."
              prompt="Why is a Direct-Address Table infeasible here, and roughly how many session insertions suffice before the first hash collision has >50% probability?"
              options={[
                {
                  id: 'a',
                  label: 'Direct-Address needs O(n²) RAM; first collision likely around n ≈ 32,768 (α = 0.5)',
                  detail: 'Collisions stay negligible until half the buckets are occupied.',
                },
                {
                  id: 'b',
                  label: 'Direct-Address needs Θ(2⁶⁴) RAM; first collision likely around n ≈ 301 (≈ 1.18√m)',
                  detail: 'Universe size dominates direct indexing; Birthday Paradox scales with √m.',
                },
                {
                  id: 'c',
                  label: 'Direct-Address cannot store integers; first collision requires n = 65,537 (Pigeonhole)',
                  detail: 'No collision can occur until keys exceed total bucket count m.',
                },
                {
                  id: 'd',
                  label: 'Direct-Address requires sorting keys; first collision occurs at n ≈ log₂(m) = 16',
                  detail: 'Exponential decay puts collisions at logarithmic key counts.',
                },
              ]}
              correctId="b"
              explanation="A Direct-Address Table allocates one slot per element of the key universe |U| = 2⁶⁴, which is physically impossible in RAM. Compressing into m = 65,536 buckets keeps space Θ(n + m), and by the Birthday Paradox the probability of a collision crosses 50% at n ≈ 1.177√65,536 ≈ 301 keys—long before the Pigeonhole guarantee at n = 65,537."
            />
          ),
          notes: (
            <p>
              Distinguish the two collision landmarks: <MathFormula tex="n \approx 1.18\sqrt{m}" /> is when the{' '}
              <em>first</em> random collision becomes probable (&gt; 50%), whereas <MathFormula tex="n = m + 1" /> is the
              deterministic Pigeonhole guarantee that a collision <em>must</em> exist.
            </p>
          ),
        },
      ],
    },
    {
      id: 'core-hash-functions',
      number: '3.1.2',
      title: 'Core Hash Functions: Division, Multiplicative, FNV-1a & Rolling String',
      depth: 'mechanism',
      summary:
        'Design rules and failure modes for Division mod prime, Knuth Fibonacci multiply-shift, FNV-1a byte hashing, and Polynomial Rolling String hashes.',
      prerequisites: ['Section 3.1.1 (Load Factor & SUHA)'],
      terms: [
        'Division Method',
        'Knuth Multiplicative Hashing',
        'Fowler–Noll–Vo 1a (FNV-1a)',
        'Polynomial Rolling Hash',
        'Avalanche Effect',
      ],
      slides: [
        {
          id: 'division-vs-knuth-multiplicative',
          title: 'Integer Hashing: Division mod Prime vs. Knuth Fibonacci Multiply-Shift',
          subtitle:
            'Why mod 2^p breaks on aligned keys, and how multiplying by 2⁶⁴ / φ spreads all bits into the upper index bits',
          tag: 'Mechanism · Integer Hashes',
          fragments: 2,
          takeaway:
            'Division mod 2^p discards upper key bits and fails on stride/aligned inputs; Knuth Fibonacci hashing multiplies by ⌊2⁶⁴ / φ⌋ and right-shifts, turning 1 multiply + 1 shift into uniform power-of-2 indexing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <BitField
                title="Knuth Fibonacci Multiply-Shift: (key × 11400714819323198485) >> (64 − p)"
                wordWidthLabel="64-bit product word (for m = 2ᵖ = 16 buckets, p = 4)"
                segments={[
                  {
                    id: 'msb-index',
                    bits: '63:60',
                    name: 'Top p Bits → Bucket Index',
                    value: '(prod >> 60)',
                    widthWeight: 2,
                    tone: 'ok',
                    description:
                      'Carries carry-propagated mixing from EVERY lower bit of key! Shifting right by (64 − p) extracts the bucket index in 1 CPU cycle without integer division.',
                    hardwareEffect: 'x86-64 IMUL + SHR (~3–4 cycles) vs. IDIV (~15–40 cycles).',
                  },
                  {
                    id: 'mid-mix',
                    bits: '59:8',
                    name: 'Golden-Ratio Carry Cascade',
                    value: 'mixed bits',
                    widthWeight: 5,
                    tone: 'accent',
                    description:
                      'Because 2⁶⁴ / φ is an irrational fraction approximation with maximal continued-fraction spread, consecutive keys k, k+1, k+2 jump by ~0.618·m across the table.',
                  },
                  {
                    id: 'lsb-discard',
                    bits: '7:0',
                    name: 'Low Bits (Discarded)',
                    value: 'shifted out',
                    widthWeight: 2,
                    tone: 'warn',
                    description:
                      'Least-significant bits of the product have the weakest mixing (bit 0 only depends on key[0]). Keeping the TOP bits instead of mod 2ᵖ solves alignment bias!',
                    hardwareEffect: 'Unlike (key & (m − 1)), top bits depend on every input bit.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Division Method: h(k) = k mod m
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Never choose <MathFormula tex="m = 2^p" /> directly: <code>k mod 16</code> reads only the lowest 4
                      bits! If keys are 8-byte aligned heap pointers (ending in <code>0b000</code>),{' '}
                      <strong>7/8 of all buckets stay empty</strong>. Choose <code>m</code> prime not near{' '}
                      <MathFormula tex="2^p" /> (e.g., 701), or pre-mix with SplitMix64 first.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Worked Fibonacci Example (m = 16, p = 4)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Take aligned pointers <code>k = 8, 16, 24, 32</code>. Under <code>k mod 16</code> they hit only{' '}
                      <code>[8, 0, 8, 0]</code> (50% collision!). Under Fibonacci <code>(k · 11) &gt;&gt; 0</code>{' '}
                      (4-bit demo <MathFormula tex="\lfloor 16/\varphi \rfloor = 10" /> or odd <code>11</code>; full
                      64-bit <code>FIB64</code>), sequential strides scatter evenly across all 16 buckets!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Knuth’s Multiplicative Hashing is a favorite in kernel and embedded hash tables (including
                Linux kernel <code>hash_long()</code> using <code>GOLDEN_RATIO_64 = 0x61C8864680B583EB</code>):
              </p>
              <ul>
                <li>
                  <strong>Power-of-2 capacity without slow division:</strong> Hash tables strongly prefer{' '}
                  <MathFormula tex="m = 2^p" /> so bucket indexing doesn’t need a 15–40 cycle hardware{' '}
                  <code>DIV</code> instruction. Multiply-shift lets you keep <MathFormula tex="m = 2^p" /> while still
                  involving the entire 64-bit key.
                </li>
                <li>
                  <strong>Watch out for high-bit patterns too:</strong> Plain Fibonacci hashing alone does not provide
                  full cryptographic avalanche if keys only differ in their very highest bits (since shifts only move
                  entropy <em>left</em>, never <em>right</em>!). Production integer hashers add one{' '}
                  <code>k ^= k &gt;&gt; 30</code> xor-shift step (as in SplitMix64) before multiplying.
                </li>
              </ul>
            </>
          ),
          terms: ['Division Method', 'Knuth Multiplicative Hashing', 'Avalanche Effect'],
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 3: Sorting and Searching (2nd ed.)',
              authors: 'Donald E. Knuth',
              venue: 'Addison-Wesley, Section 6.4 (Hashing)',
              year: 1998,
              note: 'Derives golden-ratio multiplicative hashing and open-addressing probe bounds.',
            },
          ],
        },
        {
          id: 'fnv1a-and-polynomial-rolling-hash',
          title: 'Byte & String Hashing: FNV-1a vs. Polynomial Rolling Hash',
          subtitle:
            'Mixing variable-length strings byte-by-byte, Rabin–Karp O(1) sliding windows, and avoiding single-modulus collision traps',
          tag: 'Mechanism · String Hashes',
          fragments: 2,
          takeaway:
            'FNV-1a XORs each byte before multiplying by the FNV prime for fast short-key mixing, while Polynomial Rolling Hashes enable O(1) sliding-window updates over substrings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                <div className="panel-box-title">
                  Worked Example: Polynomial Rolling Hash on <code>"cat"</code> (ASCII 99, 97, 116; base b = 131, prime p = 10⁹ + 7)
                </div>
                <div className="mono" style={{ fontSize: '0.79rem', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.5rem' }}>
                  <div style={{ padding: '0.45rem', background: 'var(--bg-subtle)', borderRadius: 6, border: '1px solid var(--border)' }}>
                    <strong>Step 1 (‘c’ = 99):</strong>
                    <br />
                    h₁ = (0 · 131 + 99) mod p
                    <br />
                    = <span style={{ color: 'var(--accent)', fontWeight: 700 }}>99</span>
                  </div>
                  <div style={{ padding: '0.45rem', background: 'var(--bg-subtle)', borderRadius: 6, border: '1px solid var(--border)' }}>
                    <strong>Step 2 (‘a’ = 97):</strong>
                    <br />
                    h₂ = (99 · 131 + 97) mod p
                    <br />
                    = <span style={{ color: 'var(--accent)', fontWeight: 700 }}>13,066</span>
                  </div>
                  <div style={{ padding: '0.45rem', background: 'var(--bg-subtle)', borderRadius: 6, border: '1px solid var(--border)' }}>
                    <strong>Step 3 (‘t’ = 116):</strong>
                    <br />
                    h₃ = (13,066 · 131 + 116) mod p
                    <br />
                    = <span style={{ color: 'var(--ok)', fontWeight: 700 }}>1,711,762</span>
                  </div>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Fowler–Noll–Vo 1a (FNV-1a)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Starts at <code>offset_basis = 0xcbf29ce484222325</code>, then for each byte does{' '}
                      <code>h ^= byte; h *= 0x100000001b3</code>. XORing <em>before</em> multiplying (1a vs. 1) ensures
                      the final byte’s bits avalanche across the product immediately instead of sitting unmixed in low
                      bits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Rolling Window &amp; Mersenne Prime p = 2⁶¹ − 1
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      To slide a length-<MathFormula tex="L" /> window by 1 byte in Rabin–Karp or{' '}
                      <strong>Content-Defined Chunking (CDC)</strong>: subtract <MathFormula tex="s[0] \cdot b^{L-1}" />,
                      multiply by <MathFormula tex="b" />, add <MathFormula tex="s[L]" /> all mod <MathFormula tex="p" />{' '}
                      in <MathFormula tex="O(1)" />. Pick <MathFormula tex="p = 2^{61} - 1" /> (no <code>DIV</code>{' '}
                      needed via bit-masking) over <MathFormula tex="2^{32}" /> to dodge Birthday/Thue–Morse attacks.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare where each string hash shines—and where it breaks in production:
              </p>
              <ul>
                <li>
                  <strong>Why FNV-1a hits a throughput wall:</strong> Processing 1 byte per loop iteration has a serial
                  multiply dependency chain (~3 CPU cycles/byte ≈ 1 GB/s). Modern production table hashers like{' '}
                  <code>wyhash</code>, <code>rapidhash</code>, and <code>XXH3</code> consume 8–64 bytes per cycle (&gt; 20
                  GB/s) using 128-bit multiplies and SIMD lanes.
                </li>
                <li>
                  <strong>Why Polynomial Hashing uses prime <MathFormula tex="p" /> instead of <MathFormula tex="\bmod 2^{64}" />:</strong>{' '}
                  In modulo <MathFormula tex="2^{64}" />, the Thue–Morse sequence constructs pairs of distinct strings of
                  length 2048 that collide for <em>every</em> odd base <MathFormula tex="b" />! Using a randomized base{' '}
                  <MathFormula tex="b" /> modulo a large prime like <MathFormula tex="2^{61} - 1" /> prevents
                  deterministic collision crafting.
                </li>
              </ul>
            </>
          ),
          terms: ['Fowler–Noll–Vo 1a (FNV-1a)', 'Polynomial Rolling Hash'],
          references: [
            {
              label: 'Efficient randomized pattern-matching algorithms (Rabin–Karp)',
              authors: 'Richard M. Karp & Michael O. Rabin',
              venue: 'IBM Journal of Research and Development, 31(2):249–260',
              year: 1987,
              note: 'Originates polynomial rolling hashing over primes for O(n + m) expected string search.',
            },
          ],
        },
        {
          id: 'hash-functions-code-walkthrough',
          title: 'Reference Implementation: Fibonacci, FNV-1a & Rolling Hash in C',
          subtitle: 'Inspecting bit-shifts, byte XOR ordering, and 128-bit overflow-safe prime reduction',
          tag: 'Mechanism · Reference Code',
          fragments: 0,
          takeaway:
            'Knuth multiply-shift avoids integer division, FNV-1a orders XOR before multiply, and 64-bit polynomial hashes widen to 128-bit intermediate products before modulo p.',
          visual: (
            <CodeWalkthrough
              title="Core Hash Primitives in C"
              filename="core_hashes.c"
              language="c"
              code={HASH_FUNCTIONS_CODE}
              steps={[
                {
                  title: 'Knuth Fibonacci Multiply-Shift',
                  lines: [4, 5, 6, 7, 8, 9],
                  tag: 'Power-of-2 Index',
                  explanation:
                    'Multiplies 64-bit key by floor(2⁶⁴ / φ) modulo 2⁶⁴ (unsigned wraparound) and shifts right by (64 - p) so carries from every low bit influence the p-bit bucket index.',
                },
                {
                  title: 'FNV-1a Byte Loop (XOR Before Multiply)',
                  lines: [11, 12, 13, 14, 15, 16, 17, 18],
                  tag: 'Byte Stream',
                  explanation:
                    'Seeds h with the 64-bit FNV offset basis, then XORs the next byte BEFORE multiplying by 0x100000001b3 so even the last byte undergoes full prime multiplication.',
                },
                {
                  title: '128-Bit Safe Rolling Polynomial Step',
                  lines: [20, 21, 22, 23, 24, 25, 26, 27],
                  tag: 'String / Window',
                  explanation:
                    'Uses __uint128_t for (h * 131 + s[i]) before reducing modulo Mersenne prime P = 2^61 - 1, preventing silent 64-bit wraparound that breaks sliding-window subtraction.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice line 25: if you compute <code>(h * 131 + s[i]) % P</code> in plain <code>uint64_t</code> when{' '}
              <code>P = 2⁶¹ − 1</code>, the product overflows 64 bits and wraps modulo <MathFormula tex="2^{64}" /> before{' '}
              <code>% P</code> executes—corrupting rolling subtraction! Widening to <code>__uint128_t</code> (or using
              two 31-bit split halves) preserves exact arithmetic.
            </p>
          ),
        },
        {
          id: 'check-hash-functions',
          title: 'Diagnostic Check: Selecting & Debugging Hash Functions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'h(k) = k mod 2^p discards upper bits on aligned keys, whereas Knuth Fibonacci hashing mixes low-bit strides into the upper p bits via 64-bit multiplication.',
          visual: (
            <CheckQuestion
              scenario="An in-memory allocator indexes 64-byte-aligned struct pointers (0x1000, 0x1040, 0x1080, 0x10c0, ...) into an m = 256 bucket hash table using h(ptr) = (uintptr_t)ptr & 255."
              prompt="How many of the 256 buckets can ever receive a key under this hash function, and which fix preserves fast power-of-two table indexing?"
              options={[
                {
                  id: 'a',
                  label: 'All 256 buckets receive keys; switch to FNV-1a with prime table size m = 256',
                  detail: '256 is not prime, and pointer bitmasks do not span all 256 slots.',
                },
                {
                  id: 'b',
                  label: 'Only 64 buckets receive keys; compute ptr % 256 instead of bitwise AND',
                  detail: 'ptr % 256 is identical to ptr & 255 for unsigned integers.',
                },
                {
                  id: 'c',
                  label: 'Only 16 buckets receive keys; compute h(ptr) = ptr >> 2',
                  detail: '64-byte alignment zeroes the lowest 6 bits (2⁶ = 64), leaving 4 buckets.',
                },
                {
                  id: 'd',
                  label: 'Only 4 buckets receive keys; use Knuth Fibonacci multiply-shift ((ptr * FIB64) >> 56)',
                  detail: 'Low 6 bits are always 0b000000, leaving only bits [7:6] (4 values: 0, 64, 128, 192).',
                },
              ]}
              correctId="d"
              explanation="Because every pointer is 64-byte aligned, bits [5:0] are always 0. Masking with & 255 (bits [7:0]) leaves only 2² = 4 possible bucket indices: 0, 64, 128, and 192—wasting 98.4% of the table! Knuth Fibonacci multiply-shift ((ptr * 11400714819323198485ULL) >> 56) propagates bits [63:6] into the top 8 bits so all 256 buckets are utilized in 2 instructions."
            />
          ),
          notes: (
            <p>
              This exact alignment-bucket bug appears constantly when C/C++ developers hash raw pointers or 4 KiB page
              addresses with <code>addr &amp; (m - 1)</code>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'separate-chaining',
      number: '3.1.3',
      title: 'Separate Chaining: Linked Buckets, Costs & Allocator Overhead',
      depth: 'mechanism',
      summary:
        'Resolving collisions with per-bucket linked lists, deriving Θ(1 + α) expected search times, and diagnosing pointer-chasing cache misses and Java HashMap treeification.',
      prerequisites: ['Section 3.1.1 (Load Factor)', 'ds-07-linear-basics (Linked Lists)'],
      terms: ['Separate Chaining', 'Pointer Chasing', 'Bucket Treeification'],
      slides: [
        {
          id: 'separate-chaining-mechanics',
          title: 'Separate Chaining: Mechanics, Trade-offs & α > 1 Capacity',
          subtitle:
            'Each bucket T[i] heads a linked list (or small dynamic chain) of all keys hashing to i',
          tag: 'Mechanism · Chained Buckets',
          fragments: 2,
          takeaway:
            'Separate Chaining decouples capacity from n (allowing α > 1) and supports trivial O(1) node deletion, but suffers per-node heap allocation and CPU cache misses from pointer chasing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SeparateChainingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Strengths: Simplicity &amp; Reference Stability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Deletion simply unlinks one node in <MathFormula tex="O(1)" /> after lookup—no tombstones needed!
                      Tables never panic at <MathFormula tex="\alpha &gt; 1" />, and C++ <code>std::unordered_map</code>{' '}
                      uses chaining specifically to guarantee <strong>pointer/iterator stability</strong> across inserts.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Hardware Cost: Pointer Chasing &amp; Malloc Overhead
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every node is a separate heap allocation (+8 B next pointer + 8–16 B{' '}
                      <strong>GNU C Library (glibc)</strong> allocator header). Traversing a 3-node chain triggers up to
                      3 disjoint <strong>Level 1 / Level 2 (L1/L2) CPU Cache</strong> misses (~60–100 ns each in{' '}
                      <strong>RAM</strong>)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why C++11 standardized <code>std::unordered_map</code> onto Separate Chaining: the standard
                required that inserting a new key must NEVER invalidate pointers or references to existing elements
                (even during a rehash, nodes are relinked rather than moved!).
              </p>
              <p>
                That single specification guarantee forced <code>std::unordered_map</code> to pay 1 heap allocation per
                entry and pointer-chasing cache misses—which is why Google Abseil’s <code>absl::flat_hash_map</code>{' '}
                and Rust’s <code>HashMap</code> (Open Addressing, Section 3.2 &amp; Ch 4) routinely run 3–5× faster in
                real services.
              </p>
            </>
          ),
          terms: ['Separate Chaining', 'Pointer Chasing'],
        },
        {
          id: 'chaining-cost-and-treeification',
          title: 'Expected Cost Θ(1 + α) & Production Bucket Treeification',
          subtitle:
            'Deriving exact hit vs. miss probe counts and bounding pathological chains to O(log n)',
          tag: 'Theory + Production · Chaining Bounds',
          fragments: 0,
          takeaway:
            'Under SUHA, Separate Chaining averages 1 + α node inspections on a miss and 1 + α/2 on a hit; Java HashMap converts chains of length ≥ 8 into Red-Black Trees to cap worst-case lookups at O(log n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Expected Search Time in Separate Chaining Under SUHA"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Expected Chain Length',
                    tex: '\\mathbb{E}[n_{h(k)}] = \\frac{n}{m} = \\alpha',
                    note: 'Each of the n keys lands in bucket h(k) independently with probability 1/m.',
                  },
                  {
                    label: 'Unsuccessful Search (Miss)',
                    tex: 'T_{\\text{miss}} = \\Theta(1) + \\mathbb{E}[n_{h(k)}] = \\Theta(1 + \\alpha)',
                    note: 'Compute h(k) in O(1), then walk every node in bucket h(k) until NULL.',
                  },
                  {
                    label: 'Successful Search (Hit on Uniformly Chosen Stored Key)',
                    tex: 'T_{\\text{hit}} = 1 + \\frac{1}{n}\\sum_{i=1}^{n} \\frac{n - i}{m} = 1 + \\frac{\\alpha}{2} - \\frac{\\alpha}{2n} = \\Theta(1 + \\alpha)',
                    note: 'If bucket inserts prepend at head, key i inspects only the n − i keys inserted after it that hit the same bucket.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <MetricChart
                  title="Memory Overhead per 16-Byte (Key, Value) Entry at α = 0.75"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Separate Chaining (malloc node)',
                      sublabel: '16 B KV + 8 B next + 8 B header + bucket ptr',
                      value: 43,
                      displayValue: '~43 B/entry (2.7× payload)',
                      tone: 'danger',
                    },
                    {
                      label: 'Open Addressing (flat array)',
                      sublabel: '16 B KV inline / 0.75 load factor',
                      value: 21,
                      displayValue: '~21 B/entry (1.3× payload)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Approximate 64-bit layout excluding allocator fragmentation."
                />
                <Callout kind="production" title="Java HashMap Treeification (Java Development Kit 8+ / JDK 8+)">
                  To defend against accidental or adversarial <strong>Hash Denial-of-Service (HashDoS)</strong> chains
                  without breaking API semantics, Java <code>HashMap</code> converts any bucket chain reaching length{' '}
                  <code>TREEIFY_THRESHOLD = 8</code> (once table capacity <MathFormula tex="m \ge 64" />) into a
                  balanced <strong>Red-Black Tree</strong>, turning worst-case <MathFormula tex="O(n)" /> chains into{' '}
                  <MathFormula tex="O(\log n)" /> (and untreeifies back at length <MathFormula tex="\le 6" />).
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Under a truly random hash function at <MathFormula tex="\alpha = 0.75" />, the Poisson probability of a
                bucket reaching 8 elements is less than <MathFormula tex="10^{-8}" /> (about 1 in 100 million buckets!).
                So JDK 8’s <code>TREEIFY_THRESHOLD = 8</code> almost never triggers on healthy hashes, yet caps worst-case
                pathological collision floods cleanly.
              </p>
              <p>
                Notice also the memory factor: at 43 B vs. 21 B per small entry, Separate Chaining more than doubles RAM
                consumption—and for 1 billion entries, that is the difference between 21 GB and 43 GB of DRAM!
              </p>
            </>
          ),
          terms: ['Bucket Treeification', 'Separate Chaining'],
          references: [
            {
              label: 'OpenJDK HashMap.java (JDK 8+ TreeBin Implementation)',
              authors: 'Doug Lea & OpenJDK Contributors',
              venue: 'OpenJDK java.util.HashMap',
              year: 2014,
              note: 'Introduces TREEIFY_THRESHOLD = 8 and UNTREEIFY_THRESHOLD = 6 Red-Black Tree fallback.',
            },
          ],
        },
        {
          id: 'check-separate-chaining',
          title: 'Diagnostic Check: Separate Chaining Costs & Treeification',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.3',
          fragments: 0,
          takeaway:
            'Keeping m = Θ(n) bounds α = O(1) for Θ(1) expected lookups, while memory locality and malloc overhead push high-performance engines toward flat Open Addressing.',
          visual: (
            <CheckQuestion
              scenario="A latency-critical C++ service stores 50 million 8-byte key → 8-byte value pairs in std::unordered_map (Separate Chaining, α_max = 1.0) and sees 40% of CPU time stalled on Last-Level Cache (LLC) misses and jemalloc overhead."
              prompt="Which diagnosis accurately explains the bottleneck in Separate Chaining here?"
              options={[
                {
                  id: 'a',
                  label: 'Each entry pays a heap node allocation + next pointer, causing disjoint pointer-chasing cache misses per lookup',
                  detail: 'Heap-allocated list nodes scatter entries across RAM rather than packing them contiguously.',
                },
                {
                  id: 'b',
                  label: 'Separate Chaining requires tombstone slots after every erase(), degrading miss speed to O(m)',
                  detail: 'Only Open Addressing uses tombstones; Separate Chaining unlinks list nodes directly.',
                },
                {
                  id: 'c',
                  label: 'Separate Chaining forbids load factors above α = 0.5, forcing premature 4× table allocations',
                  detail: 'Chaining remains valid even at α > 1.0; open addressing must keep α ≤ 1.0.',
                },
                {
                  id: 'd',
                  label: 'Treeifying buckets of size 8 increases average lookup complexity from O(1) to O(n log n)',
                  detail: 'Treeification improves worst-case chains from O(n) to O(log n) and rarely triggers at α ≤ 1.',
                },
              ]}
              correctId="a"
              explanation="In Separate Chaining (like C++ std::unordered_map), every key-value pair lives in its own dynamically allocated list node with a next pointer. Dereferencing the bucket pointer and walking even a 1–2 node chain hits arbitrary heap addresses, triggering Last-Level Cache misses and heavy allocator/metadata overhead compared to contiguous Open Addressing arrays."
            />
          ),
          notes: (
            <p>
              This exact cache-miss and allocator bottleneck motivates Section 3.2: packing keys and values directly
              inside one flat contiguous array via <strong>Open Addressing</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
