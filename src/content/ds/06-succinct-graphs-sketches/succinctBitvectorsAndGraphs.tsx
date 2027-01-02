import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

export function SuccinctRankBlocksSvg() {
  return (
    <svg
      viewBox="0 0 840 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Jacobson two-level Rank directory: Level 1 Superblock R1 storing absolute counts, Level 2 Subblock R2 storing relative offsets, and hardware POPCNT over the final 64-bit word"
    >
      <defs>
        <marker
          id="ds6-rank-arr"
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

      {/* Title Banner */}
      <rect
        x="14"
        y="8"
        width="812"
        height="34"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text
        x="420"
        y="29"
        textAnchor="middle"
        fontSize="10.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text)"
      >
        rank_1(i) = R1[i / s1] + R2[i / s2] + POPCNT(word[i / 64] &amp; mask(i mod 64))
      </text>

      {/* Level 1: Superblock Directory R1 */}
      <rect x="14" y="54" width="812" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="72" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Level 1 · Superblock R1 (every s1 = (log2 n)^2 bits, stores absolute count in O(log n) bits)
      </text>
      <rect x="28" y="79" width="248" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="152" y="94" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        R1[0] = 0
      </text>
      <rect x="286" y="79" width="268" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="420" y="94" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        R1[s] = prefix ones up to SB s
      </text>
      <rect x="564" y="79" width="248" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="688" y="94" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        R1[s+1] = ...
      </text>

      {/* Arrow R1 -> R2 (routed cleanly between boxes) */}
      <line x1="420" y1="108" x2="420" y2="124" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds6-rank-arr)" />

      {/* Level 2: Subblock Directory R2 */}
      <rect x="14" y="126" width="812" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="28" y="144" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Level 2 · Subblock R2 (every s2 = 0.5·log2 n bits, stores relative count inside SB in O(log log n) bits)
      </text>
      {[0, 1, 2, 3].map((k) => {
        const bx = 28 + k * 198;
        const isHit = k === 2;
        return (
          <g key={k}>
            <rect
              x={bx}
              y="151"
              width="186"
              height="22"
              rx="4"
              fill={isHit ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
              stroke={isHit ? 'var(--purple)' : 'var(--border)'}
              strokeWidth={isHit ? '1.5' : '1'}
            />
            <text
              x={bx + 93}
              y="166"
              textAnchor="middle"
              fontSize="9.6"
              fontWeight={isHit ? '700' : '400'}
              fontFamily="var(--font-mono)"
              fill={isHit ? 'var(--purple)' : 'var(--text-muted)'}
            >
              {isHit ? 'R2[b] = rel offset (+)' : `R2[b${k === 0 ? '-2' : k === 1 ? '-1' : '+1'}]`}
            </text>
          </g>
        );
      })}

      {/* Arrow R2 -> Raw Bitvector */}
      <line x1="517" y1="180" x2="517" y2="196" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds6-rank-arr)" />

      {/* Level 3: Raw Bitvector B + POPCNT */}
      <rect x="14" y="198" width="812" height="50" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="216" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Raw Bitvector B[0..n-1] · Exact bits (no pointer blowup) + 1-cycle Hardware POPCNT on final word
      </text>
      <rect x="28" y="222" width="390" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="223" y="236" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Preceding 64-bit words already summed in R1 + R2
      </text>
      <rect x="426" y="222" width="236" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="544" y="236" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Target bits [0..i mod 64] -&gt; POPCNT
      </text>
      <rect x="670" y="222" width="142" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="741" y="236" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Masked out (&gt; i)
      </text>
    </svg>
  );
}

export function CsrVsAdjListSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of pointer-heavy Adjacency Lists suffering per-vertex heap allocations and DRAM misses versus contiguous Compressed Sparse Row (CSR) offsets and edges arrays"
    >
      <defs>
        <marker
          id="ds6-csr-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="ds6-csr-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Adjacency List */}
      <rect x="12" y="10" width="396" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Pointer Adjacency List (std::vector&lt;vector&gt;)
      </text>
      <text x="28" y="45" fontSize="9.5" fill="var(--text-muted)">
        V separate heap buffers + 24 B vector headers + allocator metadata
      </text>

      {/* Vertex array */}
      {[0, 1, 2].map((v) => {
        const y = 64 + v * 46;
        return (
          <g key={v}>
            <rect x="28" y={y} width="104" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x="80" y={y + 19} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              adj[{v}] ptr
            </text>
            <line x1="132" y1={y + 15} x2="188" y2={y + 15} stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#ds6-csr-arr)" />
            <rect x="194" y={y} width="198" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="293" y={y + 19} textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {v === 0 ? 'heap[0x7f1a]: [1, 3]' : v === 1 ? 'heap[0x4b08]: [2]' : 'heap[0x9c20]: [0, 3, 4]'}
            </text>
          </g>
        );
      })}
      {/* Label pill positioned above arrows cleanly */}
      <rect x="136" y="52" width="54" height="14" rx="4" fill="var(--bg-elevated)" />
      <text x="163" y="62" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        DRAM miss
      </text>

      <rect x="28" y="202" width="364" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="210" y="218" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        24–40 B/vertex header + non-contiguous cache lines per BFS hop
      </text>

      {/* Right Panel: CSR */}
      <rect x="432" y="10" width="396" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="448" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Compressed Sparse Row (CSR) — 2 Flat Arrays
      </text>
      <text x="448" y="48" fontSize="9.5" fill="var(--text-muted)">
        Zero pointers · 4 B offsets[V+1] + 4 B edges[E] · Prefetcher-friendly
      </text>

      <text x="448" y="72" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        offsets[0..V] (start index per vertex):
      </text>
      <rect x="448" y="78" width="364" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="630" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 0 | 2 | 3 | 6 ]   (v=2 neighbors = edges[3..6))
      </text>

      {/* Vertical connector clear of boxes */}
      <line x1="630" y1="106" x2="630" y2="132" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ds6-csr-ok)" />
      <rect x="640" y="110" width="118" height="16" rx="4" fill="var(--ok-soft)" />
      <text x="699" y="121" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        contiguous slice
      </text>

      <text x="448" y="148" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        edges[0..E-1] (packed neighbor IDs in 64 B lines):
      </text>
      <rect x="448" y="154" width="364" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="630" y="174" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 1, 3 | 2 | 0, 3, 4 ]  (16 neighbors / 64 B line)
      </text>

      <rect x="448" y="202" width="364" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="630" y="218" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--ok)">
        4(V+1) + 4E bytes · Sequential L1/L2 prefetching · ~3–5× faster BFS
      </text>
    </svg>
  );
}

const RANK_CSR_CODE = `#include <stdint.h>
#include <stddef.h>

typedef struct {
  const uint64_t *bits;    // raw n-bit bitvector
  const uint32_t *r1;      // superblock: absolute 1-count per 512 bits
  const uint16_t *r2;      // subblock: relative 1-count before each 64-bit word in SB
} RankIndex;

static inline uint32_t rank1_incl(const RankIndex *idx, size_t i) {
  size_t word_idx = i >> 6;
  size_t sb_idx   = i >> 9;             // 512 bits = 8 x 64-bit words
  uint64_t mask   = (~0ULL) >> (63 - (i & 63));
  uint32_t local  = (uint32_t)__builtin_popcountll(idx->bits[word_idx] & mask);
  return idx->r1[sb_idx] + idx->r2[word_idx] + local;
}

typedef struct {
  const uint32_t *offsets; // length V + 1
  const uint32_t *edges;   // length E (contiguous neighbor IDs)
} CsrGraph;

uint64_t sum_neighbor_weights(const CsrGraph *g, uint32_t u, const uint32_t *w) {
  uint32_t begin = g->offsets[u];
  uint32_t end   = g->offsets[u + 1];
  uint64_t total = 0;
  for (uint32_t e = begin; e < end; ++e) {
    total += w[g->edges[e]];            // unit-stride scan over 64 B lines
  }
  return total;
}`;

export const succinctBitvectorsAndGraphsTopic: Topic = {
  id: 'succinct-bitvectors-and-graphs',
  number: '12.1',
  title: 'Succinct Bitvectors, Wavelet Trees & Compressed Graphs',
  summary:
    'Information-theoretic Z + o(Z) succinctness, Jacobson two-level Rank/Select with hardware POPCNT, Wavelet Trees for range quantiles and FM-Index, and Compressed Sparse Row (CSR) vs. dynamic Aspen C-trees.',
  status: 'ready',
  sections: [
    {
      id: 'succinct-bounds-and-rank-select',
      number: '12.1.1',
      title: 'Information-Theoretic Lower Bounds & Jacobson Rank / Select',
      depth: 'concept',
      summary:
        'Why Z = log2(|U|) bits is the hard entropy floor, how Implicit, Succinct (Z + o(Z)), and Compact structures differ, and how Jacobson answers Rank/Select in O(1) with sublinear o(n) metadata.',
      prerequisites: ['Ch 2 (ds-01-memory-layout): 64 B cache lines, Roaring Bitmaps, POPCNT/TZCNT'],
      terms: [
        'Information-Theoretic Lower Bound (Z)',
        'Succinct Data Structure (Z + o(Z))',
        'Jacobson Rank / Select',
        'Hardware POPCNT & PDEP',
      ],
      slides: [
        {
          id: 'info-theoretic-succinctness',
          title: 'Information-Theoretic Lower Bounds: Z + o(Z) Bits',
          subtitle:
            'Counting combinatorial universes to separate Implicit, Succinct, Compact, and pointer-heavy layouts',
          tag: 'Concept · Space Bounds',
          fragments: 2,
          takeaway:
            'A succinct data structure stores an object from universe U in Z + o(Z) bits (where Z = log2 |U| is the information-theoretic floor) while still answering queries in O(1) or O(log n) time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--warn-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.5rem 0.75rem',
                }}
              >
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Why Pointers Blow Past DRAM
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  Picture a <strong>1-billion-edge web graph</strong> or a <strong>3-billion-base human genome</strong>.
                  Giving every node two 64-bit (8-byte) pointers consumes tens of gigabytes before you store a single
                  payload value. Succinct structures ask: what is the <em>fewest bits mathematically possible</em>—and
                  how do we still navigate in place without decompressing?
                </p>
              </div>
              <Derivation
                title="Deriving the Information-Theoretic Space Floor Z"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Pigeonhole Lower Bound for Any Lossless Encoding',
                    tex: 'L \\ge \\lceil \\log_2 |\\mathcal{C}| \\rceil = Z \\text{ bits}',
                    note: 'For a combinatorial class C (also written U) of |C| valid objects, distinguishing every object without collisions demands at least log2 |C| bits.',
                  },
                  {
                    label: 'Uncompressed Bitvector vs. Sparse m-of-n Subset',
                    tex: 'Z_{\\text{raw}} = \\log_2(2^n) = n,\\qquad Z_{\\text{sparse}} = \\log_2 \\binom{n}{m} \\approx m \\log_2 \\frac{n}{m} + 1.44m',
                    note: 'An arbitrary n-bit vector needs n bits; knowing only m bits are 1 lowers Z to log2 C(n, m).',
                  },
                  {
                    label: 'Why 64-bit Pointers Break Z',
                    tex: '\\text{Binary tree of } n \\text{ nodes: } Z = \\log_2 \\frac{1}{n+1}\\binom{2n}{n} \\approx 2n \\text{ bits vs. } 128n\\text{–}192n \\text{ pointer bits}',
                    note: 'Two 64-bit child pointers per node consume 64x–96x more Dynamic Random-Access Memory (DRAM) than the 2n-bit Level-Ordered Unary Degree Sequence (LOUDS) or Depth-First Unary Degree Sequence (DFUDS) topology floor!',
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--purple-border)',
                  background: 'var(--bg-elevated)',
                  padding: '0.5rem 0.75rem',
                }}
              >
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Two Core Bit Primitives · 8-Bit Worked Example (B = 10110010, 0-indexed)
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Indices <code>0 1 2 3 4 5 6 7</code> hold bits <code>1 0 1 1 0 0 1 0</code>.{' '}
                  <strong><code>rank₁(B, i)</code></strong> counts how many <code>1</code>s appear in prefix{' '}
                  <code>B[0..i]</code> inclusive: <strong><code>rank₁(B, 4) = 3</code></strong> (prefix{' '}
                  <code>10110</code> has three <code>1</code>s at indices <code>0, 2, 3</code>).{' '}
                  <strong><code>select₁(B, k)</code></strong> returns the 0-based index of the <code>k</code>-th{' '}
                  <code>1</code>-bit: <strong><code>select₁(B, 3) = 3</code></strong> (the 1st, 2nd, and 3rd{' '}
                  <code>1</code>s sit at indices <code>0, 2, 3</code>). On set bits they invert each other:{' '}
                  <code>rank₁(B, select₁(B, k)) = k</code>.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Implicit vs. Succinct vs. Compact (What o(Z) Means)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Implicit:</strong> <code>Z + O(1)</code> bits (e.g., binary heap array).{' '}
                      <strong>Succinct:</strong> <code>Z + o(Z)</code> bits—here little-o <code>o(Z)</code>{' '}
                      means extra directory overhead grows strictly slower than <code>Z</code> (ratio{' '}
                      <code>extra / Z → 0</code>, like <code>n / log n</code> on an <code>n</code>-bit vector).{' '}
                      <strong>Compact:</strong> <code>O(Z)</code> bits (constant-factor overhead like <code>2Z</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Succinct Beats Raw Compression on Queries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>gzip</code> and <code>zstd</code> approach entropy <code>Z</code> but force you to
                      decompress sequentially before reading an element. Succinct layouts keep <code>Z + o(Z)</code>{' '}
                      bits <em>directly queryable in RAM</em> using <code>rank₁</code> and <code>select₁</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a dataset grows into billions of edges or DNA bases, 64-bit pointers become
                the bottleneck long before the actual payload data does. Walk through the derivation
                above: by counting every valid object in class <code>C</code> (often denoted{' '}
                <code>U</code>), information theory sets a hard floor of{' '}
                <code>Z = ⌈log₂|C|⌉</code> bits. For an ordered binary tree of <code>n</code> nodes,
                that floor is roughly <code>2n</code> bits—just two bits per node—compared with
                128 to 192 bits for two heap pointers and allocator overhead.
              </p>
              <p>
                To keep structures navigable at <code>Z + o(Z)</code> bits, succinct algorithms
                replace pointers with two tiny bit operations, shown on{' '}
                <code>B = 10110010</code>. Counting ones through index <code>4</code> gives{' '}
                <code>rank₁(B, 4) = 3</code> (indices <code>0, 2, 3</code>), while locating the
                third one gives <code>select₁(B, 3) = 3</code>. Together, implicit{' '}
                (<code>Z + O(1)</code>), succinct (<code>Z + o(Z)</code> where extra bits vanish
                relative to <code>Z</code>), and compact (<code>O(Z)</code>) define the exact space
                ladder separating live in-RAM indexes from offline compressors like{' '}
                <code>gzip</code>.
              </p>
              <Callout kind="invariant" title="Succinctness Means Queryable Entropy">
                Don&apos;t confuse succinctness with offline compression: a succinct layout supports{' '}
                <code>O(1)</code> or <code>O(log n)</code> navigation <em>in place</em> using only{' '}
                <code>o(Z)</code> extra directory bits.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Space-efficient static trees and graphs',
              authors: 'Guy Jacobson',
              venue: 'IEEE FOCS, pp. 549–554',
              year: 1989,
              note: 'Defines succinct trees (2n + o(n) bits) and O(1) Rank/Select directories.',
            },
          ],
        },
        {
          id: 'jacobson-rank-select-popcnt',
          title: 'Jacobson Rank & Select: O(1) Queries in o(n) Auxiliary Bits',
          subtitle:
            'Two-level Superblock / Subblock directories paired with hardware Population Count (POPCNT)',
          tag: 'Concept · Rank & Select',
          fragments: 2,
          takeaway:
            'Splitting n bits into Superblocks R1 and relative Subblocks R2 makes auxiliary Rank directories o(n) bits while answering rank_1(i) in two reads plus one hardware POPCNT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SuccinctRankBlocksSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why R1 + R2 Costs Strictly o(n) Bits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Set superblock size <code>s1 = (log2 n)²</code> and subblock{' '}
                      <code>s2 = 0.5·log2 n</code>. Storing <code>n / s1</code> counts of{' '}
                      <code>log2 n</code> bits costs <code>O(n / log n)</code>; storing{' '}
                      <code>n / s2</code> relative offsets of <code>log2 s1 = 2 log log n</code>{' '}
                      bits costs <code>O(n log log n / log n) = o(n)</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Practical POPCNT &amp; Select (PDEP + TZCNT)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In production (<code>s1 = 512</code>, <code>s2 = 64</code>), <strong>POPCNT</strong>{' '}
                      replaces Jacobson&apos;s level-3 lookup table (~6.25%–25% overhead). For{' '}
                      <code>select_1(k)</code>, sample every <code>k</code>-th 1-bit or binary search{' '}
                      <code>R1</code>/<code>R2</code>, then locate the intra-word bit via x86{' '}
                      <strong>Parallel Bits Deposit (PDEP)</strong> +{' '}
                      <strong>Trailing Zero Count (TZCNT)</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the diagram from top to bottom to see how <code>rank₁(i)</code> turns a
                potentially billion-bit scan into three tiny steps. First, superblock array{' '}
                <code>R1</code> leaps straight past every preceding chunk of{' '}
                <code>s1 = (log₂ n)²</code> bits using an absolute prefix total. Second, subblock
                array <code>R2</code> adds the smaller relative offset within that single superblock
                (<code>O(log log n)</code> bits per entry, which is what keeps the whole directory
                strictly <code>o(n)</code> bits).
              </p>
              <p>
                Third, only the final 64-bit word remains. Instead of Jacobson&apos;s 1989
                Four-Russians lookup table, modern CPUs execute the Ch 2 hardware{' '}
                <code>POPCNT</code> instruction (or AVX-512 <code>VPOPCNTDQ</code>) in a single
                cycle after masking off bits beyond <code>i</code>. For the inverse query{' '}
                <code>select₁(k)</code>, locate the target word through <code>R1</code>/<code>R2</code>{' '}
                (or sampled positions) and extract the exact set bit using x86{' '}
                <code>PDEP</code> paired with Ch 2&apos;s <code>TZCNT</code>.
              </p>
              <Callout kind="production" title="Ranky / Poppy / SDSL Directory Sizing">
                Using 64-bit cumulative L1 counts every 512 bits (<code>64 / 512 = 12.5%</code>) or
                interleaved 256-bit cache-line headers drops Rank latency to 1–2 L1/L2 loads, whereas{' '}
                <code>select_1(k)</code> avoids dense lookup tables via{' '}
                <code>_pdep_u64(1ULL &lt;&lt; rem, word)</code> + <code>_tzcnt_u64</code> on
                Haswell+/Zen3+ silicon.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Practical implementation of rank and select queries',
              authors: 'Rodrigo González, Szymon Grabowski, Veli Mäkinen, and Gonzalo Navarro',
              venue: 'WEA (Workshop on Experimental Algorithms), LNCS 3503',
              year: 2005,
              note: 'Demonstrates 64-bit word popcount + 1-level/2-level directories beating Four-Russians LUTs.',
            },
          ],
        },
        {
          id: 'check-rank-select-overhead',
          title: 'Diagnostic Check: Jacobson Rank / Select & o(n) Space',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 12.1.1',
          fragments: 0,
          takeaway:
            'Two-level R1 superblocks + relative R2 subblocks + hardware POPCNT bound auxiliary storage to o(n) bits while answering rank_1(i) in O(1) time.',
          visual: (
            <CheckQuestion
              scenario="A 1-billion-bit static bitmap (n = 10^9 bits = 125 MB) must answer rank_1(i) in O(1) time while keeping directory space strictly sublinear (o(n)) relative to the raw bitvector."
              prompt="Which layout achieves O(1) rank_1(i) in o(n) extra bits on modern CPUs?"
              options={[
                {
                  id: 'a',
                  label: 'Store one 64-bit cumulative prefix counter per 64-bit word (100% space overhead)',
                  detail: 'Direct prefix sums double memory to 250 MB instead of achieving o(n) overhead.',
                },
                {
                  id: 'b',
                  label: 'Store Superblock R1 totals + relative Subblock R2 offsets + word POPCNT (o(n) bits)',
                  detail: 'Absolute R1 every (log n)^2 bits and relative R2 every 0.5 log n bits stay o(n).',
                },
                {
                  id: 'c',
                  label: 'Build a balanced Red-Black Tree of set bit positions using 24-byte heap nodes',
                  detail: 'Pointer-based nodes inflate space to gigabytes and take O(log n) DRAM hops.',
                },
                {
                  id: 'd',
                  label: 'Scan from bit 0 with Single Instruction, Multiple Data (SIMD) POPCNT for 0 extra bits',
                  detail: 'Scanning from bit 0 costs O(n) memory bandwidth per query instead of O(1).',
                },
              ]}
              correctId="b"
              explanation="Storing an absolute 64-bit prefix count per word adds 100% overhead (O(n) extra bits), whereas scanning from index 0 takes O(n) time. Jacobson's 2-level hierarchy splits counts into sparse Superblocks R1 and small relative Subblocks R2, bounding auxiliary bits to O(n log log n / log n) = o(n) while finishing the final word with hardware POPCNT."
            />
          ),
          notes: (
            <>
              <p>
                Separate <em>query latency</em> from <em>auxiliary space</em>. Option (d) takes{' '}
                <code>O(n)</code> scan time, Option (a) doubles memory with 64-bit prefix sums per
                word, and Option (c) blows up space and latency with pointer nodes.
              </p>
              <p>
                Option (b) hits both goals: sparse <code>R1</code> superblocks plus tiny relative{' '}
                <code>R2</code> subblocks stay strictly <code>o(n)</code> bits, and hardware{' '}
                <code>POPCNT</code> finishes the final word in constant time.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'wavelet-trees-and-csr-graphs',
      number: '12.1.2',
      title: 'Wavelet Trees, FM-Index & CSR vs. Dynamic Graphs',
      depth: 'mechanism',
      summary:
        'Lift binary Rank/Select to arbitrary alphabets Σ with Wavelet Trees and the Burrows–Wheeler Transform (BWT) FM-Index, then pack static and streaming graphs with CSR and Aspen C-trees.',
      prerequisites: ['Section 12.1.1 (Jacobson Rank/Select & o(n) bitvectors)'],
      terms: [
        'Wavelet Tree',
        'Range Quantile Query',
        'FM-Index & BWT',
        'Compressed Sparse Row (CSR)',
        'Aspen C-tree',
      ],
      slides: [
        {
          id: 'wavelet-trees-fm-index',
          title: 'Wavelet Trees & FM-Index: Lifting Rank/Select to Alphabet Σ',
          subtitle:
            'Binary bitvector trees for O(log σ) rank_c, select_c, range quantiles, and the Full-text Minute-space Index (FM-Index)',
          tag: 'Mechanism · Succinct Strings',
          fragments: 2,
          takeaway:
            'A Wavelet Tree encodes a string of length n over alphabet Σ (σ = |Σ|) as log2 σ bitvector levels—supporting rank_c, select_c, and kth-smallest range quantiles in O(log σ) time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.5rem 0.75rem',
                }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Alphabet Σ &amp; Bit-Splitting on a Tiny String: T = &quot;banana&quot;
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  Suppose our text draws from alphabet <strong>Σ = {'{a, b, n}'}</strong> (size{' '}
                  <strong>σ = |Σ| = 3</strong>). A Wavelet Tree recursively splits Σ in half at each
                  level—writing <code>0</code> for the left half and <code>1</code> for the right half.
                  For <code>T = &quot;banana&quot;</code>, Root <code>B₀</code> splits{' '}
                  <code>{'{a}→0'}</code> vs. <code>{'{b,n}→1'}</code> to store{' '}
                  <code>B₀ = 101010</code>; the right child keeps only the <code>1</code>-positions (
                  <code>&quot;bnn&quot;</code>) and splits <code>{'{b}→0'}</code> vs.{' '}
                  <code>{'{n}→1'}</code> as <code>B₁ = 011</code>. To lift binary <code>rank</code> to{' '}
                  <strong><code>rank_n(&quot;banana&quot;, 5)</code></strong>: count{' '}
                  <code>rank₁(B₀, 5) = 3</code> (three symbols went right), then query{' '}
                  <code>rank₁(B₁, 3−1) = 2</code>—confirming two <code>n</code>s in{' '}
                  <code>O(log σ)</code> binary rank calls!
                </p>
              </div>
              <StateTrace
                title="Wavelet Tree Trace: range_quantile(l=1, r=5, k=3) on T = [C, T, A, G, C, A] over Σ={A,C,G,T}"
                steps={[
                  {
                    label: 'Root B_0 ({A,C}->0, {G,T}->1)',
                    summary:
                      'Compute rank_0(l-1) and rank_0(r) in O(1) to count zeros in [1..5] and project the window to the left child.',
                    status: 'normal',
                    state: {
                      level: 'Root B_0 (length 6)',
                      bitvector: '0, 1, 0, 1, 0, 0',
                      window: '[1..5] -> T, A, G, C, A (len 5)',
                      zeros_in_range: '3 (A, C, A)',
                      decision: 'k = 3 <= 3 -> descend LEFT ({A,C})',
                    },
                  },
                  {
                    label: 'Left Child B_1 ({A}->0, {C}->1)',
                    summary:
                      'Only 2 As exist in the projected range [1..3], so the 3rd smallest symbol lies in the right branch ({C}).',
                    status: 'normal',
                    state: {
                      level: 'Left B_1 (subset {C,A,C,A})',
                      bitvector: '1, 0, 1, 0',
                      window: '[1..3] -> A, C, A (len 3)',
                      zeros_in_range: '2 (A, A)',
                      decision: 'k = 3 > 2 -> descend RIGHT ({C}), rem k = 1',
                    },
                  },
                  {
                    label: 'Leaf Reached -> Answer = C',
                    summary:
                      'Total work is O(log σ) bitvector rank_0 calls (4 calls total) regardless of window length (r - l).',
                    status: 'ok',
                    state: {
                      level: 'Leaf {C}',
                      bitvector: '1 (all C)',
                      window: 'Sorted [1..5] = [A, A, C, G, T]',
                      zeros_in_range: '0',
                      decision: '3rd smallest (k=3) = C',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Bitvector Space &amp; Range Quantiles
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each level holds <code>n</code> bits total across its nodes, and the tree has{' '}
                      <code>⌈log2 σ⌉</code> levels—matching the zero-order entropy floor{' '}
                      <code>n log2 σ + o(n log σ)</code> bits while answering arbitrary{' '}
                      <code>rank_c(i)</code> and <code>range_quantile(l, r, k)</code> in{' '}
                      <code>O(log σ)</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      FM-Index (Full-text Minute-space Index)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Pair a Wavelet Tree over the <strong>Burrows–Wheeler Transform (BWT)</strong>{' '}
                      string <code>L</code> with a small <code>C[c]</code> prefix array. Backward
                      search <code>[sp, ep] -&gt; [C[c] + rank_c(sp-1), C[c] + rank_c(ep) - 1]</code>{' '}
                      counts exact pattern occurrences in <code>O(|P| log σ)</code>—powering BWA &amp;
                      Bowtie2 genomics!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Jacobson&apos;s Rank/Select only works on two symbols—<code>0</code> and{' '}
                <code>1</code>. A Wavelet Tree lifts that superpower to any alphabet <code>Σ</code>{' '}
                of size <code>σ</code> without paying <code>O(σ)</code> separate bitvectors. Start
                with the tiny <code>&quot;banana&quot;</code> box above: by splitting{' '}
                <code>Σ = {'{a, b, n}'}</code> in half at every depth, each character is identified
                by a binary path of length <code>⌈log₂ σ⌉</code>, and each step simply feeds the
                previous level&apos;s binary <code>rank</code> count into the child bitvector.
              </p>
              <p>
                Now step through the DNA <code>range_quantile</code> trace below it: the exact same{' '}
                <code>rank₀</code> narrowing counts how many symbols in <code>[1..5]</code> fall in
                the lower half of <code>Σ</code>, discarding half the alphabet per level regardless
                of how wide the query window is. When you build a Huffman-shaped Wavelet Tree over
                the Burrows–Wheeler Transform (BWT), you get the FM-Index—letting tools like{' '}
                <code>Bowtie2</code> and <code>BWA</code> index a 3-billion-base human genome in
                roughly 2–4 GB of RAM instead of 12–40 GB for a raw Suffix Array.
              </p>
              <Callout kind="research" title="Wavelet Matrix Optimization (Claude et al., 2015)">
                In practice, concatenating all Wavelet Tree nodes at depth <code>d</code> into one
                single bitvector per level (a <strong>Wavelet Matrix</strong>) eliminates all node
                pointers and improves Level-1 Data Cache (L1D) locality.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'High-order entropy-compressed text indexes',
              authors: 'Roberto Grossi, Ankur Gupta, and Jeffrey Scott Vitter',
              venue: 'ACM-SIAM SODA, pp. 841–850',
              year: 2003,
              note: 'Introduces the Wavelet Tree for rank/select and high-order entropy compression.',
            },
            {
              label: 'Opportunistic data structures with applications',
              authors: 'Paolo Ferragina and Giovanni Manzini',
              venue: 'IEEE FOCS, pp. 390–398',
              year: 2000,
              note: 'Introduces the FM-Index backward search over BWT.',
            },
          ],
        },
        {
          id: 'csr-vs-adjlist-aspen',
          title: 'CSR vs. Adjacency Lists & Dynamic Graphs (PCSR / Aspen)',
          subtitle:
            'Packing neighbor lists into contiguous 64-byte cache lines with Compressed Sparse Row (CSR) vs. dynamic Aspen C-trees',
          tag: 'Mechanism · Graph Layouts',
          fragments: 2,
          takeaway:
            'CSR collapses V pointer-chasing heap vectors into two flat arrays (offsets[V+1], edges[E]) for sequential L1/L2 prefetching, while Aspen C-trees add lock-free snapshots and parallel batch updates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CsrVsAdjListSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Static CSR Cost &amp; Cache-Line Utilization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every vertex <code>u</code> reads <code>offsets[u]</code> and{' '}
                      <code>offsets[u+1]</code> (one 64 B cache line), then streams{' '}
                      <code>16</code> neighbor IDs per 64 B line in <code>edges[]</code>. Zero
                      allocator headers, zero pointer chasing—ideal for GraphBLAS, cuGraph, and
                      Ligra!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Handling Edge Mutations: PCSR &amp; Aspen C-Trees
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inserting 1 edge into static CSR shifts <code>O(E)</code> items.{' '}
                      <strong>Packed Compressed Sparse Row (PCSR)</strong> leaves spare sentinel gaps
                      (Packed Memory Array); <strong>Aspen</strong> (PLDI 2019) stores edge sets in
                      chunked <strong>compressed purely-functional trees (C-trees)</strong> with
                      gap-compressed blocks for parallel batch updates + zero-copy snapshots.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panel A and Panel B directly through the lens of Ch 2&apos;s 64-byte cache
                lines. In Panel A, a pointer-heavy{' '}
                <code>std::vector&lt;std::vector&lt;uint32_t&gt;&gt;</code> scatters every
                vertex&apos;s neighbor buffer across the heap—burning 24 bytes per vector header
                plus allocator metadata and triggering a fresh DRAM miss on almost every Breadth-First
                Search (BFS) hop. On Twitter-2010 (41.6M vertices, 1.47B edges), those headers alone
                waste over 1 GB before touching an edge.
              </p>
              <p>
                In Panel B, Compressed Sparse Row (CSR) collapses all pointers into just two flat
                arrays: <code>offsets[V+1]</code> and <code>edges[E]</code>, totaling{' '}
                <code>4(V+1) + 4E</code> bytes (~6.0 GB on Twitter-2010, even less with delta-varint
                packing). Reading <code>offsets[u]</code> and <code>offsets[u+1]</code> yields a
                single contiguous slice where 16 neighbor IDs pack into every 64-byte cache line for
                hardware prefetching. Its only blind spot is mutations: shifting <code>edges[]</code>{' '}
                costs <code>O(E)</code>, which is why dynamic engines turn to Packed CSR (PCSR) gaps
                or Aspen&apos;s chunked C-trees.
              </p>
              <Callout kind="production" title="When CSR Needs Dynamic Escape Hatches">
                Real-time fraud and social-graph engines (e.g., Neo4j in-memory projections, Aspen,
                LiveGraph) pair immutable CSR snapshots or gap-buffered PCSRs with delta logs or
                functional C-trees so readers never block behind edge writers.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Low-latency graph streaming using compressed purely-functional trees',
              authors: 'Laxman Dhulipala, Guy E. Blelloch, and Julian Shun',
              venue: 'ACM PLDI, pp. 918–934',
              year: 2019,
              note: 'Introduces Aspen and C-trees combining chunked compression with lock-free snapshots.',
            },
          ],
        },
        {
          id: 'code-rank-and-csr',
          title: 'Code Walkthrough: POPCNT Rank_1 & CSR Neighbor Scan',
          subtitle:
            'Inspecting 2-level bitvector indexing with __builtin_popcountll and unit-stride CSR traversal in C',
          tag: 'Mechanism · C Kernel',
          fragments: 0,
          takeaway:
            'Both Jacobson Rank and CSR turn random-looking queries into two predictable array reads plus hardware POPCNT or sequential cache-line streaming.',
          visual: (
            <CodeWalkthrough
              title="Two-Level POPCNT Rank & CSR Neighbor Scan"
              filename="succinct_graph.c"
              language="c"
              code={RANK_CSR_CODE}
              steps={[
                {
                  title: 'Two-Level Directory Layout',
                  lines: [4, 5, 6, 7, 8],
                  tag: 'o(n) Metadata',
                  explanation:
                    'r1 stores 32-bit absolute counts every 512 bits (6.25% overhead); r2 stores 16-bit relative offsets per 64-bit word inside each 512-bit superblock.',
                },
                {
                  title: 'Masked Intra-Word POPCNT',
                  lines: [10, 11, 12, 13, 14, 15],
                  tag: 'O(1) Rank',
                  explanation:
                    'mask keeps bits 0..(i & 63) inside the target 64-bit word without branching, and __builtin_popcountll lowers to a single hardware POPCNT instruction.',
                },
                {
                  title: 'Contiguous CSR Arrays',
                  lines: [18, 19, 20, 21],
                  tag: 'Zero Pointers',
                  explanation:
                    'offsets[V+1] and edges[E] hold flat uint32_t indices—no per-vertex heap allocations or pointer chasing.',
                },
                {
                  title: 'Unit-Stride Neighbor Loop',
                  lines: [23, 24, 25, 26, 27, 28, 29, 30],
                  tag: '64 B Prefetch',
                  explanation:
                    'Reading offsets[u] and offsets[u+1] (adjacent 8 bytes on one cache line) yields the contiguous [begin, end) slice inside edges[].',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through both C kernels line by line to see how theoretical succinct layouts
                compile down to predictable machine instructions. In <code>RankIndex</code>, shifting{' '}
                <code>i &gt;&gt; 9</code> selects a 512-bit superblock in <code>r1</code> (only 32
                bits per 512 bits = 6.25% overhead), while <code>i &gt;&gt; 6</code> indexes the
                64-bit word&apos;s relative prefix inside that superblock in <code>r2</code> (values
                <code>0..512</code> fit easily inside <code>uint16_t</code>).
              </p>
              <p>
                Look closely at line 13: <code>(~0ULL) &gt;&gt; (63 - (i &amp; 63))</code> builds a
                branchless inclusive mask keeping bits <code>0..(i mod 64)</code> without risking
                undefined 64-bit shift behavior, because the shift count always stays strictly in{' '}
                <code>[0, 63]</code>. Then <code>__builtin_popcountll</code> lowers directly to Ch
                2&apos;s single-cycle hardware <code>POPCNT</code>. Below it,{' '}
                <code>sum_neighbor_weights</code> applies the same cache-friendly mindset to graphs:
                two adjacent reads from <code>offsets[]</code> produce a tight unit-stride loop over{' '}
                <code>edges[]</code> so the hardware prefetcher streams full 64-byte lines ahead of
                the CPU.
              </p>
            </>
          ),
        },
        {
          id: 'check-wavelet-csr-aspen',
          title: 'Diagnostic Check: Wavelet Trees, CSR & Aspen C-Trees',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 12.1.2',
          fragments: 0,
          takeaway:
            'CSR maximizes static scan bandwidth via contiguous offsets/edges arrays, while Aspen C-trees support concurrent streaming updates and lock-free snapshots.',
          visual: (
            <CheckQuestion
              scenario="An analytics engine runs Breadth-First Search (BFS) over a 100M-edge static web graph and must later migrate to a streaming graph absorbing 1M edge inserts/sec alongside concurrent snapshots."
              prompt="Which graph representation pair best fits the static phase and the streaming snapshot phase?"
              options={[
                {
                  id: 'a',
                  label: 'Use CSR for static BFS cache locality; switch to Aspen C-trees for concurrent streaming',
                  detail: 'CSR gives unit-stride cache lines; C-trees support lock-free batch updates.',
                },
                {
                  id: 'b',
                  label: 'Use pointer-linked adjacency lists for static BFS; switch to static CSR for streaming',
                  detail: 'Linked nodes speed static scans while immutable CSR handles rapid writes.',
                },
                {
                  id: 'c',
                  label: 'Use a Wavelet Tree over edge IDs for static BFS; rebuild flat bitmaps per edge insert',
                  detail: 'Level-by-level bitvectors accelerate BFS and re-encode cheaply per edge.',
                },
                {
                  id: 'd',
                  label: 'Use dense N×N adjacency matrices for static BFS; lock the whole matrix per edge insert',
                  detail: 'O(N^2) bit matrices fit sparse web graphs and scale concurrent writers.',
                },
              ]}
              correctId="a"
              explanation="For static BFS, Compressed Sparse Row (CSR) eliminates per-vertex heap pointers and packs 16 32-bit neighbor IDs per 64-byte cache line. Once the workload turns streaming with concurrent snapshot queries, static CSR would require O(E) shifts per insert; Aspen's chunked purely-functional C-trees preserve compression while enabling parallel batch updates and zero-copy snapshots."
            />
          ),
          notes: (
            <>
              <p>
                Option (a) pairs the right layout with each phase: static CSR packs 16 neighbors per
                64-byte cache line for fast BFS, while Aspen C-trees keep data compressed under
                streaming inserts and lock-free snapshots.
              </p>
              <p>
                By contrast, linked adjacency lists waste cache lines, Wavelet Trees target sequence{' '}
                <code>rank_c</code> and FM-Index search rather than BFS, and dense{' '}
                <code>N × N</code> matrices explode on sparse web graphs.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
