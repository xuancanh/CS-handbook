import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { ArtAndInRamBtreeLab } from './labs/ArtAndInRamBtreeLab';

export function ArtNodeSizesSvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Adaptive Radix Tree (ART) four inner node layouts: Node4 (52 B), Node16 with SSE2 SIMD comparison (160 B), Node48 with 256-byte childIndex table (656 B), and Node256 direct pointer array (2064 B)"
    >
      {/* 1. Node4 */}
      <rect x="12" y="8" width="400" height="128" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="29" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Node4 (Fanout 2–4) · 52 B (1 Cache Line)
      </text>
      <text x="26" y="45" fontSize="9.5" fill="var(--text-muted)">
        16 B header + sorted keys[4] (4 B) + child*[4] (32 B)
      </text>
      <rect x="26" y="56" width="114" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="83" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        keys[4] (4 B)
      </text>
      <rect x="148" y="56" width="250" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="273" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Node* child[0..3] (4 × 8 B = 32 B)
      </text>
      <text x="26" y="108" fontSize="9.5" fontWeight="600" fill="var(--ok)">
        Lookup: 4-iteration linear scan (zero branch misprediction)
      </text>
      <text x="26" y="123" fontSize="9.1" fill="var(--text-muted)">
        Most leaves &amp; lower trie levels stay compact in Node4
      </text>

      {/* 2. Node16 */}
      <rect x="428" y="8" width="400" height="128" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="442" y="29" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Node16 (Fanout 5–16) · 160 B (3 Cache Lines)
      </text>
      <text x="442" y="45" fontSize="9.5" fill="var(--text-muted)">
        16 B header + sorted keys[16] (16 B) + child*[16] (128 B)
      </text>
      <rect x="442" y="56" width="150" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="517" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        16 B SSE2 XMM keys[16]
      </text>
      <rect x="600" y="56" width="214" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="707" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Node* child[0..15] (128 B)
      </text>
      <text x="442" y="108" fontSize="9.5" fontWeight="600" fill="var(--accent)">
        Lookup: _mm_cmpeq_epi8 + _mm_movemask_epi8 + TZCNT
      </text>
      <text x="442" y="123" fontSize="9.1" fill="var(--text-muted)">
        Compares all 16 key bytes in 1 SIMD vector instruction
      </text>

      {/* 3. Node48 */}
      <rect x="12" y="148" width="400" height="128" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="26" y="169" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Node48 (Fanout 17–48) · 656 B (11 Cache Lines)
      </text>
      <text x="26" y="185" fontSize="9.5" fill="var(--text-muted)">
        16 B header + childIndex[256] (256 B) + child*[48] (384 B)
      </text>
      <rect x="26" y="196" width="184" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="118" y="216" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        uint8_t childIndex[256]
      </text>
      <rect x="218" y="196" width="180" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="308" y="216" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Node* child[0..47] (384 B)
      </text>
      <text x="26" y="248" fontSize="9.5" fontWeight="600" fill="var(--purple)">
        Lookup: idx = childIndex[byte]; (idx &lt; 48) ? child[idx] : NULL
      </text>
      <text x="26" y="263" fontSize="9.1" fill="var(--text-muted)">
        1-byte indirection saves 1,408 B vs. storing 256 pointers!
      </text>

      {/* 4. Node256 */}
      <rect x="428" y="148" width="400" height="128" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="442" y="169" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        4. Node256 (Fanout 49–256) · 2,064 B (33 Cache Lines)
      </text>
      <text x="442" y="185" fontSize="9.5" fill="var(--text-muted)">
        16 B header + direct child*[256] pointer array (2,048 B)
      </text>
      <rect x="442" y="196" width="372" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="628" y="216" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Node* child[0x00 .. 0xFF] (256 × 8 B = 2,048 B)
      </text>
      <text x="442" y="248" fontSize="9.5" fontWeight="600" fill="var(--warn)">
        Lookup: Direct O(1) index child[byte] (zero indirection)
      </text>
      <text x="442" y="263" fontSize="9.1" fill="var(--text-muted)">
        Only dense upper nodes promote to 2 KiB direct tables
      </text>
    </svg>
  );
}

const ART_LOOKUP_CODE = `#include <emmintrin.h> /* SSE2 _mm_set1_epi8, _mm_cmpeq_epi8, _mm_movemask_epi8 */
#include <stdint.h>

static inline Node* find_child_art(Node *n, uint8_t byte) {
    if ((uintptr_t)n & 1ULL) return NULL;      /* Lazy-expanded tagged leaf ptr */
    switch (n->type) {
    case NODE4: {
        Node4 *n4 = (Node4 *)n;
        for (uint8_t i = 0; i < n4->count; ++i)
            if (n4->keys[i] == byte) return n4->child[i];
        return NULL;
    }
    case NODE16: {
        Node16 *n16 = (Node16 *)n;
        __m128i key_vec = _mm_set1_epi8((char)byte);
        __m128i node_vec = _mm_loadu_si128((const __m128i *)n16->keys);
        uint32_t mask = (uint32_t)_mm_movemask_epi8(_mm_cmpeq_epi8(key_vec, node_vec));
        mask &= (1u << n16->count) - 1u;        /* Ignore unused upper slots */
        return mask ? n16->child[__builtin_ctz(mask)] : NULL;
    }
    case NODE48: {
        Node48 *n48 = (Node48 *)n;
        uint8_t idx = n48->child_index[byte];
        return (idx != 0xFF) ? n48->child[idx] : NULL;
    }
    case NODE256:
        return ((Node256 *)n)->child[byte];
    }
}`;

export const adaptiveRadixTreeAndLabTopic: Topic = {
  id: 'adaptive-radix-tree-and-lab',
  number: '7.2',
  title: 'Adaptive Radix Tree (ART), Internals & Interactive Lab',
  status: 'ready',
  summary:
    'How Adaptive Radix Trees (ART) combine O(k) key-length height and ordered range scans with ≤ 52 B/key adaptive nodes (Node4, Node16 SIMD, Node48, Node256), path compression, lazy expansion, and Optimistic Lock Coupling (OLC).',
  sections: [
    {
      id: 'art-node-types-compression-simd',
      number: '7.2.1',
      title: 'ART Node Types (Node4–Node256), Path Compression & Lazy Expansion',
      depth: 'internals',
      summary:
        'Byte-level radix indexing with dynamic node sizing, Streaming SIMD Extensions 2 (SSE2) Node16 parallel matching, path compression, and tagged-pointer lazy expansion.',
      prerequisites: ['Section 7.1.2 (Cache-line node sizing & branchless SIMD)'],
      terms: [
        'Adaptive Radix Tree (ART)',
        'Node4 / Node16 / Node48 / Node256',
        'Path Compression',
        'Lazy Expansion',
        'Streaming SIMD Extensions 2 (SSE2)',
      ],
      slides: [
        {
          id: 'art-radix-vs-comparison',
          title: 'Adaptive Radix Tree (ART): O(k) Depth Without Sparse Trie Waste',
          subtitle:
            'Why radix tries beat Binary Search Trees (BSTs) on depth and beat hash tables on ordered range scans—once Adaptive Radix Tree (ART) nodes shrink to match fanout',
          tag: 'Internals · Radix Architecture',
          fragments: 2,
          takeaway:
            'ART bounds depth by key byte length k (≤ 8 for 64-bit keys regardless of N) while keeping worst-case inner-node memory under 52 bytes per key.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--ok-border)',
                  background: 'var(--ok-soft)',
                  padding: '0.5rem 0.78rem',
                }}
              >
                <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.18rem' }}>
                  Quick Primer: Radix Tries Index Byte-by-Byte (No Full-Key Compares)
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.42, color: 'var(--text)' }}>
                  Instead of comparing whole keys at every level like a BST, a{' '}
                  <strong>radix (prefix) trie</strong> branches on <strong>one byte at a time</strong>.
                  Example: for <code>&quot;cat&quot;</code>, <code>&quot;car&quot;</code>, and{' '}
                  <code>&quot;dog&quot;</code>, the root holds 2 edges (<code>&apos;c&apos;</code>,{' '}
                  <code>&apos;d&apos;</code> → compact <strong>Node4</strong>); under{' '}
                  <code>&apos;c&apos;</code>, the shared <code>&apos;a&apos;</code> is skipped and a
                  second <strong>Node4</strong> branches on <code>&apos;r&apos;</code> vs.{' '}
                  <code>&apos;t&apos;</code>. As a node&apos;s child count grows, ART resizes it in
                  place: <strong>Node4</strong> (2–4) → <strong>Node16</strong> (5–16) →{' '}
                  <strong>Node48</strong> (17–48) → <strong>Node256</strong> (49–256).
                </p>
              </div>
              <MetricChart
                title="Worst-Case Bytes per Child Edge at Minimum Fanout (8-Byte Pointers)"
                defaultScale="log"
                items={[
                  {
                    label: 'Static 256-Way Radix Trie (2 children)',
                    sublabel: '2,048 B pointer array / 2 occupied slots',
                    value: 1024,
                    displayValue: '1,024 B/edge',
                    tone: 'danger',
                  },
                  {
                    label: 'Red-Black Tree (std::map node)',
                    sublabel: '48 B heap node / 1 key + 20–30 serial hops',
                    value: 48,
                    displayValue: '48.0 B/key',
                    tone: 'warn',
                  },
                  {
                    label: 'ART Node256 (min 49 children)',
                    sublabel: '2,064 B / 49 pointers (dense upper levels)',
                    value: 42.1,
                    displayValue: '42.1 B/edge',
                    tone: 'accent',
                  },
                  {
                    label: 'ART Node16 (min 5 children)',
                    sublabel: '160 B / 5 pointers (16 B SIMD keys)',
                    value: 32.0,
                    displayValue: '32.0 B/edge',
                    tone: 'teal',
                  },
                  {
                    label: 'ART Node4 (min 2 children)',
                    sublabel: '52 B / 2 pointers (compact sparse branch)',
                    value: 26.0,
                    displayValue: '26.0 B/edge',
                    tone: 'ok',
                  },
                ]}
                footnote="Because every ART inner node has ≥ 2 children (via path compression) and promotes at 5, 17, and 49 children, worst-case inner-node overhead stays ≤ 52 B/key."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Ordered Prefix &amp; Range Scans (Unlike Hash Tables)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hash tables like SwissTable (Ch 4) excel at O(1) exact lookups by hashing
                      keys into unordered slots, which destroys sort order. Because ART branches
                      byte-by-byte in big-endian order, it natively supports{' '}
                      <code>LIKE &apos;us-east%&apos;</code> prefix queries and <code>[lo, hi]</code>{' '}
                      range scans!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Height O(k) Independent of N Keys
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A comparison tree&apos;s height grows as <code>O(log N)</code>; an 8-bit
                      radix tree on 64-bit integer keys has height at most <strong>8</strong>{' '}
                      even at 10 billion keys—and zero expensive whole-key comparisons at inner nodes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic radix trie is wonderfully simple: instead of comparing two full keys at
                every node like a BST, you inspect one byte at a time and follow the matching child
                pointer. That caps tree depth at the key length <code>k</code>—so 64-bit integers
                are never deeper than 8 hops, whether you store ten thousand keys or ten billion.
              </p>
              <p>
                The catch with textbook 256-way tries is memory waste: as the chart above shows, a
                node with only 2 children still allocates 256 pointers (1,024 B per edge!). In 2013,
                Leis, Kemper, and Neumann introduced the <strong>Adaptive Radix Tree (ART)</strong>{' '}
                to keep the 1-byte-per-level speed while dynamically picking the smallest of four
                node layouts (<code>Node4</code>, <code>Node16</code>, <code>Node48</code>,{' '}
                <code>Node256</code>) for each node&apos;s actual fanout.
              </p>
              <p>
                Two extra properties matter in practice. First, ART&apos;s shape depends purely on
                key bytes, never insertion order—so it never needs rebalancing rotations. Second,
                for numeric range scans on little-endian CPUs, store integers in big-endian byte
                order and flip the sign bit (<code>k ^ (1ULL &lt;&lt; 63)</code>) so byte order
                matches numeric order.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Adaptive Radix Tree: ARTful Indexing for Main-Memory Databases',
              authors: 'Viktor Leis, Alfons Kemper, and Thomas Neumann',
              venue: 'IEEE ICDE, pp. 38–49',
              year: 2013,
              note: 'Defines Node4/16/48/256, SSE2 Node16 matching, path compression, and lazy expansion.',
            },
          ],
        },
        {
          id: 'art-four-node-layouts',
          title: 'Inside ART: Node4, Node16 (SSE2 SIMD), Node48, and Node256',
          subtitle:
            'Exact cache-line footprints and dispatch tricks across all four Adaptive Radix Tree (ART) node classes using Streaming SIMD Extensions 2 (SSE2) and Trailing Zero Count (TZCNT)',
          tag: 'Internals · Node Layouts',
          fragments: 2,
          takeaway:
            'Node16 compares all 16 key bytes in one SSE2 _mm_cmpeq_epi8 + _mm_movemask_epi8 instruction (returning a 16-bit match mask), while Node48 uses a 256-byte childIndex table to avoid 2 KiB pointer arrays until 49 children.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ArtNodeSizesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Node16: 16-Byte Parallel Compare in One Instruction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>_mm_set1_epi8</code> copies your search byte into all 16 lanes of a
                      128-bit XMM register. <code>_mm_cmpeq_epi8</code> compares all 16 lanes
                      against <code>keys[16]</code> simultaneously in one instruction, and{' '}
                      <code>_mm_movemask_epi8</code> packs the 16 yes/no results into a 16-bit
                      bitmask—so <strong>TZCNT</strong> reads the matching child index in 1 cycle
                      (the same SIMD idiom SwissTable uses for 16 hash tags in Ch 4).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Node48 Exists Between Node16 and Node256
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Jumping directly from 16 pointers to 256 pointers would waste{' '}
                      <code>240 × 8 = 1,920 B</code> at 17 children. <code>Node48</code> stores
                      256 <em>1-byte</em> indices (<code>256 B</code>) pointing into only{' '}
                      <code>48</code> child pointers—saving 1,408 B with O(1) lookup!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four cards clockwise to see how ART balances memory density against
                lookup speed. Most nodes near the bottom of a trie have only 2–4 branches, so they
                stay in <strong>Node4</strong> (52 B—fitting inside a single 64-byte cache line) and
                use a tiny linear loop. Once a node hits 5–16 children, it promotes to{' '}
                <strong>Node16</strong> (160 B), where all 16 byte keys fit in one 128-bit SSE2
                register.
              </p>
              <p>
                That SSE2 trick is self-contained and easy to picture: <code>_mm_cmpeq_epi8</code>{' '}
                compares the broadcast search byte against all 16 stored key bytes in parallel in a
                single instruction, and <code>_mm_movemask_epi8</code> collapses those 16 lane results
                into a 16-bit integer mask (bit <code>i</code> is 1 wherever byte <code>i</code>{' '}
                matched). Counting trailing zeros (<code>TZCNT</code> / <code>__builtin_ctz</code>)
                gives the child slot immediately—the exact same hardware primitive behind
                SwissTable&apos;s 16-slot group probe in Ch 4 (and ARM NEON&apos;s{' '}
                <code>vceqq_u8</code>).
              </p>
              <Callout kind="invariant" title="Ordered Iteration Inside Node48">
                Because <code>Node48</code> stores pointers densely in <code>child[0..47]</code>{' '}
                (unordered) and maps bytes through <code>childIndex[0..255]</code>, range scans
                iterate <code>b = 0..255</code> over <code>childIndex[b]</code> to visit children in
                exact sorted byte order!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Adaptive Radix Tree: ARTful Indexing for Main-Memory Databases',
              authors: 'Viktor Leis, Alfons Kemper, and Thomas Neumann',
              venue: 'IEEE ICDE, pp. 38–49',
              year: 2013,
              note: 'Section III.A: Detailed byte layout of Node4, Node16, Node48, and Node256.',
            },
          ],
        },
        {
          id: 'art-path-compression-lazy-expansion',
          title: 'Path Compression, Lazy Expansion & ART Dispatch Code',
          subtitle:
            'Eliminating single-child node chains with inline prefixes, tagged leaf pointers, and optimistic prefix verification',
          tag: 'Internals · Compression & Code',
          fragments: 0,
          takeaway:
            'Lazy expansion encodes leaf pointers via tag bit 0 ((uintptr_t)p & 1) and path compression collapses single-child chains into node headers—making ART fast on long URLs and shared string prefixes.',
          visual: (
            <CodeWalkthrough
              title="ART Child Lookup Dispatch & Tagged Leaf Check (C + SSE2)"
              filename="art_lookup.c"
              language="c"
              code={ART_LOOKUP_CODE}
              steps={[
                {
                  title: 'Tagged Pointer Lazy Expansion Check',
                  lines: [4, 5],
                  tag: 'LAZY EXPANSION',
                  explanation:
                    'Heap-allocated nodes are 8-byte aligned (bottom bits 000). Setting bit 0 ((uintptr_t)n | 1) distinguishes a Leaf directly in the parent slot—avoiding inner nodes until a second key diverges.',
                },
                {
                  title: 'Node4 Compact Linear Scan',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'NODE4',
                  explanation:
                    'For 2–4 children, a 4-iteration loop over contiguous uint8_t keys[4] stays completely inside 1 cache line and compiles to branchless/unrolled compares.',
                },
                {
                  title: 'Node16 Parallel SSE2 Byte Match',
                  lines: [13, 14, 15, 16, 17, 18, 19],
                  tag: 'SIMD NODE16',
                  explanation:
                    '_mm_cmpeq_epi8 compares all 16 byte slots simultaneously; masking with (1u << count) - 1 clears uninitialized slots and __builtin_ctz extracts the exact child offset.',
                },
                {
                  title: 'Node48 Indirection & Node256 Direct Index',
                  lines: [21, 22, 23, 24, 26, 27],
                  tag: 'NODE48 / 256',
                  explanation:
                    'Node48 performs a 1-byte lookup child_index[byte] (0xFF sentinel for empty) into child[48]; Node256 indexes child[byte] directly in one memory load.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Without compression, inserting a single 100-byte URL into a byte-by-byte trie would
                allocate 100 inner nodes in a row. ART avoids that bloat with two simple rules:
                <strong>lazy expansion</strong> (line 5 of the code above) stores a tagged leaf
                pointer (<code>ptr | 1</code>) directly in the parent slot whenever only one key
                lives down that path, delaying inner-node allocation until a second key actually
                diverges there.
              </p>
              <p>
                Second, <strong>path compression</strong> collapses any chain of single-child nodes
                into a short prefix header (<code>prefix_len</code> plus up to 8–10 inline bytes).
                In <em>optimistic</em> mode, when a shared prefix is longer than 8 bytes, the search
                simply skips over the extra bytes mid-traversal and checks the full key once at the
                leaf—saving cold memory reads on every lookup. Step through the <code>switch</code>{' '}
                block above to see how cleanly all four node sizes dispatch from a single pointer.
              </p>
              <Callout kind="pitfall" title="Optimistic Prefix Skip Requires Leaf Verification">
                Because optimistic path compression skips intermediate prefix bytes longer than the
                inline node header (e.g., 8 bytes), a non-existent key can land on a Leaf whose
                prefix differs! You <strong>must</strong> compare the full search key against the
                Leaf&apos;s stored key at the end of every lookup.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Adaptive Radix Tree: ARTful Indexing for Main-Memory Databases',
              authors: 'Viktor Leis, Alfons Kemper, and Thomas Neumann',
              venue: 'IEEE ICDE, pp. 38–49',
              year: 2013,
              note: 'Section III.B–C: Pessimistic vs. optimistic path compression and lazy expansion.',
            },
          ],
        },
        {
          id: 'check-art-nodes-simd',
          title: 'Diagnostic Check: ART Node48, Node16 SIMD & Path Compression',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Node48 uses a 256-byte childIndex array plus 48 pointers to save 1,408 B over Node256, while optimistic path compression skips long shared prefixes and verifies at the leaf.',
          visual: (
            <CheckQuestion
              scenario="An Adaptive Radix Tree (ART) indexes 500,000 long URL strings that share 64-byte prefixes and diverge at fanout ~24 on the hostname character."
              prompt="Which combination of ART mechanisms keeps the node at fanout 24 compact and avoids allocating 64 inner nodes per shared prefix?"
              options={[
                {
                  id: 'a',
                  label: 'Node256 with full 256-pointer array and AVL single-rotation prefix balancing',
                  detail: 'Direct arrays eliminate node sizing while rotations shorten deep paths.',
                },
                {
                  id: 'b',
                  label: 'Node16 paired with a secondary overflow linked list and 64-byte Bloom tags',
                  detail: 'Chaining extra pointers beyond 16 avoids resizing the SIMD key vector.',
                },
                {
                  id: 'c',
                  label: 'Node4 with 6-level binary sub-tries and per-character heap leaf wrappers',
                  detail: 'Small 4-way nodes keep every character aligned to a single cache line.',
                },
                {
                  id: 'd',
                  label: 'Node48 (childIndex[256] + child[48]) with path compression & lazy expansion',
                  detail: '1-byte indirection handles 17..48 children; compression collapses 1-child chains.',
                },
              ]}
              correctId="d"
              explanation="At fanout 24 (between 17 and 48), ART selects Node48 (656 B: a 256-byte childIndex table mapping each byte to one of 48 child pointers, saving 1,408 B over Node256). Simultaneously, path compression collapses the 64-byte shared prefix into the node header (optimistically verified at the leaf) and lazy expansion avoids allocating inner nodes for single-key suffixes."
            />
          ),
          notes: (
            <p>
              Real-world URLs, file paths, and composite SQL keys almost always share long prefixes
              and have uneven branching factors. Notice how both pieces of ART work together here:
              the fanout of 24 lands squarely in <code>Node48</code> (saving 1,408 B over{' '}
              <code>Node256</code> with a single 1-byte indirection), while path compression and
              lazy expansion collapse the 64-byte shared prefix so you never allocate dozens of
              one-child wrapper nodes.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-art-olc-maple-and-lab',
      number: '7.2.2',
      title: 'SOTA Concurrent ART (OLC), HOT, Linux Maple Tree & Interactive Lab',
      depth: 'sota',
      summary:
        'Production synchronization via Optimistic Lock Coupling (OLC), Height Optimized Tries (HOT), Linux 6.1’s cache-conscious Maple Tree, and the Step-0 POE interactive ART & In-RAM B-Tree simulator.',
      prerequisites: ['Section 7.2.1 (ART Node4..256 & path compression)'],
      terms: [
        'Optimistic Lock Coupling (OLC)',
        'Height Optimized Trie (HOT)',
        'Linux Maple Tree',
        'Read-Copy-Update (RCU)',
        'Virtual Memory Area (VMA)',
      ],
      slides: [
        {
          id: 'sota-art-olc-hot-production',
          title: 'SOTA In-RAM Trees: ART-OLC, HOT & Linux 6.1 Maple Tree',
          subtitle:
            'Eliminating lock-line bouncing with Optimistic Lock Coupling (OLC), multi-bit Height Optimized Tries (HOT), and Read-Copy-Update (RCU) Maple Trees for Virtual Memory Areas (VMAs)',
          tag: 'SOTA · Concurrency & Kernel',
          fragments: 1,
          takeaway:
            'ART-OLC replaces reader lock writes with atomic version checks (zero cache-line invalidations on reads), while Linux 6.1’s Maple Tree replaced VMA Red-Black trees with an RCU-safe B-tree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="ART-OLC Optimistic Reader vs. Concurrent Node4 → Node16 Promotion"
                columns={['Node / Thread State', 'Value / Version', 'Coherence Effect']}
                steps={[
                  {
                    label: 'Reader Starts Lookup',
                    status: 'normal',
                    summary: 'Reader loads atomic version v = 4 (even = unlocked, not obsolete) with acquire fence—NO memory write!',
                    state: {
                      'Node4.versionLock': '4 (0b100: unlocked, valid)',
                      'Reader local vStart': '4 (cached in register)',
                      'Parent slot ptr': '-> Node4 (52 B)',
                      'Shared cache state': 'Shared (S) across cores ✓',
                    },
                  },
                  {
                    label: 'Writer Acquires Node Lock',
                    status: 'normal',
                    summary: 'Writer inserts 5th key: CAS increments version 4 → 5 (bit 1 = locked) to serialize other writers.',
                    state: {
                      'Node4.versionLock': '5 (0b101: locked by writer)',
                      'Reader local vStart': '4 (stale!)',
                      'Parent slot ptr': '-> Node4 (52 B)',
                      'Shared cache state': 'Invalidated to Modified (M)',
                    },
                  },
                  {
                    label: 'Writer Promotes & Marks Obsolete',
                    status: 'normal',
                    summary: 'Writer allocates Node16, copies 5 children, swings parent slot to Node16, and marks Node4 obsolete (bit 0 = 1).',
                    state: {
                      'Node4.versionLock': '7 (0b111: locked + obsolete)',
                      'Reader local vStart': '4 (must validate before return)',
                      'Parent slot ptr': '-> Node16 (160 B, v=0)',
                      'Shared cache state': 'Node4 queued for epoch/RCU free',
                    },
                  },
                  {
                    label: 'Reader Validation Fails & Restarts',
                    status: 'fault',
                    summary: 'Before dereferencing child, reader runs readUnlockOrRestart(vStart): sees 7 != 4 (or odd) and restarts cleanly from root!',
                    state: {
                      'Node4.versionLock': '6 (0b110: unlocked + obsolete)',
                      'Reader local vStart': '4 != 6 → RESTART',
                      'Parent slot ptr': '-> Node16 (160 B, v=0)',
                      'Shared cache state': 'Zero reader locks written!',
                    },
                  },
                  {
                    label: 'Reader Succeeds on Node16',
                    status: 'ok',
                    summary: 'Restarted reader traverses parent → Node16 at v = 0 (even), validates 0 == 0, and returns exact child.',
                    state: {
                      'Node4.versionLock': '6 (reclaimed after grace period)',
                      'Reader local vStart': '0 == 0 → VALID ✓',
                      'Parent slot ptr': '-> Node16 (160 B, v=0)',
                      'Shared cache state': 'Linear scaling across read cores',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      HOT (Height Optimized Trie)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Extracts only discriminative bits across multiple byte offsets into compound
                      ≤32-way nodes fitting in 1–2 cache lines—avoiding ART&apos;s deep sparse chains
                      on clustered integer keys.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Linux 6.1 Maple Tree (VMA Range B-Tree)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replaced <code>mm_struct</code> VMA Red-Black trees with an RCU-safe,
                      256-byte range B-tree so concurrent page faults look up virtual memory ranges
                      locklessly without <code>mmap_lock</code> reader contention.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Per-node reader-writer locks sound tempting until you run them on 64 cores. Even a
                read-only lookup must atomically increment and decrement a shared reader counter,
                which bounces the root node&apos;s cache line across every core on every query.
              </p>
              <p>
                Step through the trace above to see how <strong>ART-OLC</strong> (Leis et al., 2016)
                fixes that. Each node carries a 64-bit atomic version counter (bit 0 = obsolete,
                bit 1 = write-locked). Readers never write to memory: they record an even version,
                read the node&apos;s fields, and verify the version is unchanged—retrying cleanly if
                a concurrent writer promoted the node and bumped it. Paired with epoch-based
                reclamation (or RCU), reads scale nearly linearly across cores.
              </p>
              <p>
                Two sibling designs share the same cache-line philosophy. <strong>HOT</strong>{' '}
                (SIGMOD 2018) packs discriminative bits across multiple byte offsets into ≤32-way
                nodes so clustered integers stay shallow. And <strong>Linux 6.1&apos;s Maple Tree</strong>{' '}
                replaced the kernel&apos;s VMA Red-Black tree with an RCU-safe ~256 B range B-Tree so
                page faults can read address ranges locklessly.
              </p>
              <Callout kind="production" title="Where ART & In-RAM B-Trees Live in Production">
                HyPer, Umbra, and DuckDB use ART variants for main-memory primary/unique indexing;
                Rust&apos;s <code>std::collections::BTreeMap</code> and Google&apos;s{' '}
                <code>absl::btree_map</code> are the standard sorted maps; and the Linux 6.1+ kernel
                uses the Maple Tree for process address-space VMA ranges.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The ART of Practical Synchronization',
              authors: 'Viktor Leis, Florian Scheibner, Alfons Kemper, and Thomas Neumann',
              venue: 'ACM DaMoN, Article 3:1–8',
              year: 2016,
              note: 'Introduces Optimistic Lock Coupling (OLC) and ROWEX for concurrent ART.',
            },
            {
              label: 'HOT: A Height Optimized Trie Index for Main-Memory Database Systems',
              authors: 'Robert Binna, Eva Zangerle, Martin Pichl, Günther Specht, and Viktor Leis',
              venue: 'ACM SIGMOD, pp. 521–534',
              year: 2018,
              note: 'Compounds discriminative bit masks into cache-line-sized ≤32-way trie nodes.',
            },
            {
              label: 'Maple Tree Documentation (Linux Kernel v6.1+)',
              authors: 'Liam R. Howlett and Matthew Wilcox',
              venue: 'Linux Kernel Documentation (Documentation/core-api/maple_tree.rst)',
              year: 2022,
              note: 'RCU-safe B-tree replacing VMA Red-Black trees for scalable page-fault lookup.',
            },
          ],
        },
        {
          id: 'art-and-in-ram-btree-lab',
          title: 'Interactive Lab: ART Node Promotion & In-RAM Search Trace',
          subtitle:
            'Predict → Observe → Explain (POE) across ART dynamic promotion (Node4 → Node16 → Node48 → Node256) and RBT vs. B-Tree vs. Eytzinger cache behavior',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through ART fanout transitions and N = 1,048,576 cache-hop pipelines turns abstract cache-line and branch-prediction rules into concrete latency intuition.',
          visual: <ArtAndInRamBtreeLab />,
          notes: (
            <p>
              Work through both modes starting at <strong>Step 0 (1. Predict)</strong> before
              clicking Next—making a guess first turns passive reading into durable intuition. In
              Mode A, watch how each fanout boundary (4 → 5, 16 → 17, and 48 → 49) triggers an
              upgrade to the next ART node class, and notice how much memory <code>Node48</code>{' '}
              saves over <code>Node256</code>. Then switch to Mode B to compare the cache-line and
              branch-prediction story side-by-side across a Red-Black Tree, a cache-conscious
              B-Tree, and a prefetched Eytzinger array at one million keys.
            </p>
          ),
        },
        {
          id: 'check-sota-art-olc-synthesis',
          title: 'Diagnostic Check: ART-OLC, Maple Tree & Cache-Conscious Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Optimistic Lock Coupling (OLC) avoids reader cache-line invalidations via atomic version validation, while cache-conscious B-trees (like Linux Maple Tree) enable RCU lockless range reads.',
          visual: (
            <CheckQuestion
              scenario="A 64-core database server runs 98% concurrent point lookups and range scans on an Adaptive Radix Tree (ART), with 2% inserts promoting Node4s to Node16s."
              prompt="Why does Optimistic Lock Coupling (OLC) outperform per-node reader-writer locks (pthread_rwlock) on 64 cores?"
              options={[
                {
                  id: 'a',
                  label: 'OLC readers read atomic versions without writing shared cache lines, avoiding MESI bounce',
                  detail: 'Validating even version parity before and after reads scales reads locklessly.',
                },
                {
                  id: 'b',
                  label: 'OLC freezes all writers globally during lookups using a single sequential mutex lock',
                  detail: 'Batching writes eliminates version checks and keeps every node in Node256 layout.',
                },
                {
                  id: 'c',
                  label: 'OLC converts every ART inner node into a 4 KiB disk page guarded by spinlocks',
                  detail: 'Spinning on large pages reduces branch mispredictions inside Node16 SIMD scans.',
                },
                {
                  id: 'd',
                  label: 'OLC disables CPU cache coherence protocols so cores read stale DRAM directly',
                  detail: 'Bypassing L1D coherence avoids atomic instructions during Node48 updates.',
                },
              ]}
              correctId="a"
              explanation="Traditional reader-writer locks must atomically increment and decrement a shared reader count on every node visited—causing severe MESI cache-line bouncing across 64 cores on hot upper nodes. OLC readers perform zero memory writes: they check that the node's atomic version is even (unlocked), read fields, and re-verify the version (retrying only if a concurrent writer bumped the version or marked the node obsolete)."
            />
          ),
          notes: (
            <p>
              This closing check pulls both halves of Chapter 7 together. Even when 98% of traffic
              is read-only, a classic <code>pthread_rwlock</code> forces every core to write a
              shared counter—turning the hot root node into a cache-coherence traffic jam. By
              replacing reader writes with atomic version checks (OLC) or RCU, modern engines like
              DuckDB&apos;s ART and Linux&apos;s Maple Tree let read cores stay completely in
              Shared cache state.
            </p>
          ),
        },
      ],
    },
  ],
};
