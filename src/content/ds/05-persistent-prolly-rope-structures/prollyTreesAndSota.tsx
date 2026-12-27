import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { PersistentHamtProllyLab } from './labs/PersistentHamtProllyLab';

export function ProllyRollingSplitSvg() {
  return (
    <svg
      viewBox="0 0 840 324"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Prolly (Probabilistic B-) Tree using Content-Defined Chunking (CDC) via rolling hash so inserting a key at index 0 changes only the first leaf chunk while preserving all downstream chunk boundaries and Merkle hashes"
    >
      <defs>
        <marker id="ds5-pr-diff" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="ds5-pr-same" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="308" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Prolly Tree: Content-Defined Chunking (CDC) Gives History-Independent Merkle Boundaries
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Split rule: (roll_hash(k, v) &amp; mask) == 0
      </text>

      {/* Top Row: Version A */}
      <text x="26" y="54" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Commit v1 (Sorted KV Stream):
      </text>

      {/* Chunk A1 */}
      <rect x="26" y="62" width="248" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="38" y="81" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf A1: [ k01, k02, k03* ]
      </text>
      <text x="38" y="98" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        boundary trigger: k03* (hash &amp; 3 == 0)
      </text>
      <text x="38" y="115" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Merkle Hash = 0x81A4
      </text>

      {/* Chunk A2 */}
      <rect x="296" y="62" width="248" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="308" y="81" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf A2: [ k04, k05* ]
      </text>
      <text x="308" y="98" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        boundary trigger: k05* (hash &amp; 3 == 0)
      </text>
      <text x="308" y="115" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Merkle Hash = 0x5A19
      </text>

      {/* Chunk A3 */}
      <rect x="566" y="62" width="248" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="578" y="81" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf A3: [ k06, k07, k08* ]
      </text>
      <text x="578" y="98" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        boundary trigger: k08* (hash &amp; 3 == 0)
      </text>
      <text x="578" y="115" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Merkle Hash = 0xE2C7
      </text>

      {/* Middle gap connectors & labels cleanly between y=130 and y=168 (above Row 2 label) */}
      <line x1="150" y1="130" x2="150" y2="168" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#ds5-pr-diff)" />
      <rect x="162" y="138" width="104" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="214" y="152" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        +k00 (rehash 1)
      </text>

      <line x1="420" y1="130" x2="420" y2="168" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ds5-pr-same)" />
      <rect x="432" y="138" width="108" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="486" y="152" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        RESYNC! (skip)
      </text>

      <line x1="690" y1="130" x2="690" y2="168" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ds5-pr-same)" />
      <rect x="702" y="138" width="108" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="756" y="152" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        IDENTICAL (skip)
      </text>

      {/* Bottom Row: Version B after inserting k00 at the very front */}
      <text x="26" y="184" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Commit v2 (+k00 at start):
      </text>

      <rect x="26" y="192" width="248" height="66" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="38" y="211" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf B1: [ k00, k01, k02, k03* ]
      </text>
      <text x="38" y="228" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        stops at exact same k03* split!
      </text>
      <text x="38" y="245" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        New Hash = 0x2F7B (only 1 leaf new)
      </text>

      <rect x="296" y="192" width="248" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="308" y="211" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf B2: [ k04, k05* ]
      </text>
      <text x="308" y="228" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        zero shift across chunk boundary
      </text>
      <text x="308" y="245" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Merkle Hash = 0x5A19 (UNCHANGED)
      </text>

      <rect x="566" y="192" width="248" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="578" y="211" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf B3: [ k06, k07, k08* ]
      </text>
      <text x="578" y="228" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        zero shift across chunk boundary
      </text>
      <text x="578" y="245" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Merkle Hash = 0xE2C7 (UNCHANGED)
      </text>

      {/* Bottom synthesis bar */}
      <rect x="26" y="272" width="788" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="292" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Result: Two replicas building the same dataset in different insertion orders converge to the EXACT same Merkle DAG!
      </text>
    </svg>
  );
}

const PROLLY_DIFF_CODE = `#include <stdint.h>
#include <stddef.h>
#include <string.h>

typedef struct {
    uint64_t hash;      /* Content hash of (key, val) or child Merkle root */
    const char *key;
    size_t key_len;
} ProllyItem;

/* Content-Defined Chunking (CDC): split iff low k bits of rolling hash == 0 */
static inline int is_prolly_boundary(uint64_t rolling_hash, uint32_t target_fanout_bits) {
    uint64_t mask = (1ULL << target_fanout_bits) - 1ULL; /* e.g., 6 bits -> avg 64 entries */
    return (rolling_hash & mask) == 0ULL;
}

typedef struct ProllyNode {
    uint64_t merkle_hash;          /* Strong hash of children or leaf KV bytes */
    const char *min_key, *max_key; /* Subtree sorted key bounds [min_key, max_key] */
    uint32_t count;
    int is_leaf;
    struct ProllyNode **children;
    ProllyItem *items;
} ProllyNode;

typedef struct {
    const ProllyNode *stack[8];
    uint32_t idx[8];
    int depth;
} ProllyCursor;

static void emit_subtree(const ProllyNode *n, int op, void (*emit_diff)(const ProllyItem *, int));
static void cursor_step_next(ProllyCursor *c); /* Pops exhausted levels, sets depth=-1 at EOF */

/* O(diff) Merkle sync: prune matching hashes, align boundary shifts by [min_key, max_key] */
void prolly_diff(ProllyCursor *a, ProllyCursor *b,
                 void (*emit_diff)(const ProllyItem *item, int op)) {
    while (a->depth >= 0 && b->depth >= 0) {
        const ProllyNode *na = a->stack[a->depth], *nb = b->stack[b->depth];
        uint32_t ia = a->idx[a->depth], jb = b->idx[b->depth];
        if (!na->is_leaf && !nb->is_leaf) {
            const ProllyNode *ca = na->children[ia], *cb = nb->children[jb];
            if (ca->merkle_hash == cb->merkle_hash) { /* O(1) prune: identical subtree */
                cursor_step_next(a); cursor_step_next(b); continue;
            }
            if (strcmp(ca->max_key, cb->min_key) < 0) { emit_subtree(ca, -1, emit_diff); cursor_step_next(a); continue; }
            if (strcmp(cb->max_key, ca->min_key) < 0) { emit_subtree(cb, +1, emit_diff); cursor_step_next(b); continue; }
            int cmp_max = strcmp(ca->max_key, cb->max_key);
            if (cmp_max >= 0) { a->stack[++a->depth] = ca; a->idx[a->depth] = 0; }
            if (cmp_max <= 0) { b->stack[++b->depth] = cb; b->idx[b->depth] = 0; }
            continue;
        }
        if (!na->is_leaf) { a->stack[++a->depth] = na->children[ia]; a->idx[a->depth] = 0; continue; }
        if (!nb->is_leaf) { b->stack[++b->depth] = nb->children[jb]; b->idx[b->depth] = 0; continue; }
        int c = strcmp(na->items[ia].key, nb->items[jb].key); /* Leaf two-pointer diff */
        if (c < 0)      { emit_diff(&na->items[ia], -1); a->idx[a->depth]++; }
        else if (c > 0) { emit_diff(&nb->items[jb], +1); b->idx[b->depth]++; }
        else {
            if (na->items[ia].hash != nb->items[jb].hash) emit_diff(&nb->items[jb], 0);
            a->idx[a->depth]++; b->idx[b->depth]++;
        }
        if (a->idx[a->depth] == na->count) cursor_step_next(a);
        if (b->idx[b->depth] == nb->count) cursor_step_next(b);
    }
    while (a->depth >= 0) { /* Drain remaining deletions in a */
        const ProllyNode *n = a->stack[a->depth]; uint32_t i = a->idx[a->depth];
        if (n->is_leaf) { while (i < n->count) emit_diff(&n->items[i++], -1); }
        else            { emit_subtree(n->children[i], -1, emit_diff); }
        cursor_step_next(a);
    }
    while (b->depth >= 0) { /* Drain remaining additions in b */
        const ProllyNode *n = b->stack[b->depth]; uint32_t j = b->idx[b->depth];
        if (n->is_leaf) { while (j < n->count) emit_diff(&n->items[j++], +1); }
        else            { emit_subtree(n->children[j], +1, emit_diff); }
        cursor_step_next(b);
    }
}`;

export const prollyTreesAndSotaTopic: Topic = {
  id: 'prolly-trees-and-sota',
  number: '10.2',
  title: 'Prolly Trees, Content-Defined Chunking & SOTA Merkle Sync',
  summary:
    'Why fixed-size B-trees lose structural equality on prefix edits, how Prolly (Probabilistic B-) Trees achieve history-independent O(diff) Merkle sync via rolling hashes, and production engines (Dolt, Noms, Zed, Clojure).',
  status: 'ready',
  sections: [
    {
      id: 'history-dependence-problem',
      number: '10.2.1',
      title: 'Why Fixed-Boundary Persistent B-Trees Fail O(diff) Merkle Sync',
      depth: 'concept',
      prerequisites: ['ds-02-hashing-filters', 'ds-03-trees-art'],
      summary:
        'Position-based page splits make Merkle trees history-dependent: inserting one key at offset 0 shifts every downstream chunk boundary, breaking structural deduplication.',
      terms: [
        'History Independence',
        'Merkle Directed Acyclic Graph (DAG)',
        'O(diff) Synchronization',
        'Boundary Shift Cascade',
      ],
      slides: [
        {
          id: 'history-dependence-trap',
          title: 'The History-Dependence Trap in Persistent B-Trees',
          subtitle:
            'Why a 1-key prepend in a fixed-count Balanced Search Tree (B-Tree) destroys Merkle Directed Acyclic Graph (DAG) sharing',
          tag: 'Concept · Merkle Diffs',
          fragments: 0,
          takeaway:
            'Fixed-count or fixed-byte B-Tree splits depend on insertion offset and split history, so two replicas holding the same sorted map can produce zero shared Merkle hashes.',
          visual: (
            <StateTrace
              title="Fixed-Boundary B-Tree vs. History-Independent Prolly Tree Under Edit"
              columns={['Property', 'Fixed-Size Persistent B-Tree', 'Prolly (Probabilistic B-) Tree']}
              steps={[
                {
                  label: '1. Split Trigger Rule',
                  status: 'normal',
                  summary: 'What decides where one leaf chunk ends and the next begins?',
                  state: {
                    'Fixed B-Tree': 'Node count == B (or page == 4 KiB) — position-dependent!',
                    'Prolly Tree': 'Rolling hash of (key, value) bytes hits pattern (h & mask == 0)',
                    'Expected Fanout': 'Fixed B vs. geometric E[fanout] = 2^k',
                  },
                },
                {
                  label: '2. Prepend 1 Key at Index 0',
                  status: 'fault',
                  summary: 'How far does a single key insertion at the start ripple through sibling chunks?',
                  state: {
                    'Fixed B-Tree': 'Shifts every boundary by +1 -> N/B chunks rehashed (O(N))!',
                    'Prolly Tree': 'Resynchronizes at the very next rolling-hash boundary -> O(1) chunks!',
                    'Network Diff Cost': 'Fixed: full table resync | Prolly: O(d * log N)',
                  },
                },
                {
                  label: '3. Different Insertion Histories, Same Final Keys',
                  status: 'ok',
                  summary: 'Replica 1 inserts sorted A..Z; Replica 2 inserts Z..A then deletes and re-adds.',
                  state: {
                    'Fixed B-Tree': 'Different split/merge histories -> unequal trees & root hashes',
                    'Prolly Tree': 'History-independent: identical sorted KV stream -> identical Merkle root!',
                    'Use Case': 'Git-like branching, three-way SQL merges & P2P replication',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Suppose you combine a persistent B-tree with cryptographic hashes (a{' '}
                <strong>Merkle Directed Acyclic Graph (DAG)</strong>) to version a 100-million-row
                table like Git versions source trees. If a leaf splits whenever it reaches 64 keys,
                inserting a single key at the beginning shifts key #64 into leaf 2, key #128 into
                leaf 3, and so on—changing <em>every</em> leaf hash in the entire database!
              </p>
              <Callout kind="invariant" title="History Independence Is Required for O(diff) Sync">
                For two replicas to compare and synchronize only changed rows in{' '}
                <code>O(d log N)</code> time (where <code>d</code> is the number of differing keys),
                the tree&apos;s chunk boundaries must be a pure function of the sorted{' '}
                <code>(key, value)</code> content—never the order in which rows arrived.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'prolly-rolling-cdc-mechanism',
      number: '10.2.2',
      title: 'Prolly Trees: Rolling Content-Defined Chunking & Merkle Diffing',
      depth: 'mechanism',
      prerequisites: ['ds-02-hashing-filters', 'ds-03-trees-art'],
      summary:
        'Using Content-Defined Chunking (CDC) via rolling polynomial/buzhash fingerprints creates self-healing chunk boundaries and O(d log N) Merkle diffs.',
      terms: [
        'Prolly (Probabilistic B-) Tree',
        'Content-Defined Chunking (CDC)',
        'Rabin / Buzhash Rolling Hash',
        'Geometric Chunk Distribution',
      ],
      slides: [
        {
          id: 'prolly-rolling-cdc-svg',
          title: 'Prolly Trees: Content-Defined Chunking with Rolling Hashes',
          subtitle:
            'Probabilistic B-Trees (Prolly Trees) place chunk splits where rollingHash(k, v) & mask == 0—giving expected fanout 2^k and instant boundary resynchronization',
          tag: 'Mechanism · Prolly Trees',
          fragments: 2,
          takeaway:
            'Because split points depend solely on local entry content, inserting or deleting keys only perturbs the single enclosing chunk before resynchronizing at the next boundary marker.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ProllyRollingSplitSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Rolling-Hash Boundary Mask (p = 2^-k)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      As sorted <code>(key, value)</code> pairs stream through a rolling hash, a chunk
                      ends whenever <code>(roll_hash &amp; ((1ULL &lt;&lt; k) - 1)) == 0</code>—yielding
                      geometric expected fanout <code>B = 2^k</code> (~64 entries at{' '}
                      <code>k = 6</code>) with min/max size clamps.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Multi-Level Self-Similarity (O(log_B N))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The exact same <strong>Content-Defined Chunking (CDC)</strong> rule applies
                      recursively at internal levels over each child&apos;s{' '}
                      <code>(max_key, child_merkle_hash)</code> entry—giving expected height{' '}
                      <code>O(log_B N)</code> and instant resynchronization after edits.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Prolly (Probabilistic B-) Tree</strong> replaces fixed-capacity B-tree
                node splits with <strong>Content-Defined Chunking (CDC)</strong>—the same principle
                used by <code>rsync</code> and deduplicating backup systems (Rabin fingerprinting,
                Rabin 1981; or cyclic <code>buzhash</code>).
              </p>
              <Callout kind="invariant" title="History-Independent Self-Healing Chunks">
                Because split points depend purely on local sorted <code>(key, value)</code> bytes,
                inserting or deleting a key at index 0 only rehashes the enclosing chunk before the
                very next boundary marker realigns all downstream chunks.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Fingerprinting by Random Polynomials',
              authors: 'Michael O. Rabin',
              venue: 'Harvard University Center for Research in Computing Technology, TR-15-81',
              year: 1981,
              note: 'Foundational rolling polynomial fingerprint powering content-defined chunking.',
            },
            {
              label: 'Prolly Trees & Dolt Storage Architecture',
              authors: 'Aaron Son and Tim Sehn',
              venue: 'DoltHub Engineering / Noms Architecture (Attic Labs)',
              year: 2022,
              note: 'Applies rolling-hash Prolly Trees to SQL tables for Git-style O(diff) branching and three-way merge.',
            },
          ],
        },
        {
          id: 'prolly-merkle-diff-code',
          title: 'Prolly Boundary Predicate & O(diff) Merkle Subtree Pruning',
          subtitle:
            'Aligning two Prolly Tree cursors by sorted [min_key, max_key] bounds while pruning identical Merkle subtrees in O(1)',
          tag: 'Mechanism · Code',
          fragments: 0,
          takeaway:
            'Any internal or leaf node whose merkle_hash matches between Root A and Root B is skipped in O(1), bounding diff work to O(d * log N) for d changed keys.',
          visual: (
            <CodeWalkthrough
              title="Prolly CDC Split Predicate & O(diff) Merkle Diff Traversal"
              filename="prolly_diff.c"
              language="c"
              code={PROLLY_DIFF_CODE}
              steps={[
                {
                  title: 'Content-Defined Chunking Boundary Mask',
                  lines: [11, 12, 13, 14, 15],
                  tag: 'CDC SPLIT',
                  explanation:
                    'Checking (rolling_hash & ((1ULL << k) - 1ULL)) == 0 splits the sorted KV stream probabilistically at average fanout 2^k without storing any split-history state.',
                },
                {
                  title: 'O(1) Prune When Subtree Merkle Hashes Match',
                  lines: [42, 43, 44, 45],
                  tag: 'PRUNE O(1)',
                  explanation:
                    'If two commits share the same 256-bit Merkle hash at any subtree root, millions of underlying rows are guaranteed identical and skipped immediately via cursor_step_next.',
                },
                {
                  title: 'Key-Range Alignment Across Split/Merged Chunks',
                  lines: [46, 47, 48, 49, 50, 51],
                  tag: 'RANGE ALIGN',
                  explanation:
                    'When chunk boundaries shift (unequal child counts), comparing [min_key, max_key] emits disjoint subtrees directly and descends whichever cursor extends further—avoiding lockstep misalignment.',
                },
                {
                  title: 'Sorted Leaf Merge & Unmatched Drain (+1 / -1)',
                  lines: [55, 56, 57, 58, 59, 60, 61, 65, 66, 67, 68, 71, 72, 73, 74],
                  tag: 'LEAF & DRAIN',
                  explanation:
                    'Only differing ~4 KiB leaf chunks are scanned via a sorted two-pointer merge emitting deletions (-1), additions (+1), and updates (0), then draining trailing items from both versions.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice an important subtlety in production Prolly Trees: naive pure geometric chunk
                sizes have high variance (occasionally producing a 2-key chunk or a 500-key chunk).
                Dolt uses a bounded rolling distribution (clamping minimum/maximum chunk bytes and
                using a deterministic pseudo-random distribution tailored to target ~4 KiB pages)
                while keeping the boundary predicate strictly content-dependent!
              </p>
              <Callout kind="pitfall" title="Avoid Keyed-Secret Hash Salting on Shared Replicas">
                Unlike in-RAM hash tables (where keyed SipHash prevents HashDoS), a shared
                content-addressed Merkle DAG must use a deterministic unkeyed cryptographic hash
                (e.g., SHA-256 / BLAKE3) for content addressing so independent replicas derive
                identical chunk hashes.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-prolly-history-independence',
          title: 'Diagnostic Check: Prolly Trees & Content-Defined Chunking',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'Content-defined rolling-hash boundaries make Prolly Trees history-independent, localizing edits and enabling O(d log N) Merkle diffs.',
          visual: (
            <CheckQuestion
              scenario="Replica X builds a 50-million-row sorted index by inserting keys in ascending order. Replica Y builds the exact same 50-million-row key-value state by inserting in random order and deleting temporary rows."
              prompt="Why do Replica X and Replica Y produce identical Merkle root hashes and O(diff) sync under a Prolly Tree, unlike a fixed-4 KiB B-Tree?"
              options={[
                {
                  id: 'a',
                  label: 'Rolling-hash chunk splits depend only on sorted entry bytes, not edit history',
                  detail: 'Identical sorted KV streams trigger identical boundaries and Merkle hashes.',
                },
                {
                  id: 'b',
                  label: 'Prolly Trees store all 50M rows in one flat sorted array sorted upon commit',
                  detail: 'Single-array serialization removes internal tree nodes during replication.',
                },
                {
                  id: 'c',
                  label: 'Prolly Trees replay both replicas write logs chronologically on every read',
                  detail: 'Deterministic log replay aligns split points after merging WAL streams.',
                },
                {
                  id: 'd',
                  label: 'Fixed B-Trees hash only keys whereas Prolly Trees skip hashing leaf values',
                  detail: 'Ignoring values prevents cascading leaf hash changes on row updates.',
                },
              ]}
              correctId="a"
              explanation="In a fixed-boundary B-Tree, split positions depend on insertion/deletion history and offset counts, so inserting at index 0 shifts every downstream page. In a Prolly Tree, chunk boundaries occur purely where a deterministic rolling hash over the sorted (key, value) bytes satisfies a bitmask predicate—making the entire Merkle DAG history-independent."
            />
          ),
          notes: (
            <p>
              History independence turns storage trees into content-addressed Git commits:
              branching, diffing, cloning, and three-way merging become algebraic operations on
              Merkle roots.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-persistent-engines-and-lab',
      number: '10.2.3',
      title: 'SOTA Persistent Systems, Interactive Lab & Synthesis',
      depth: 'sota',
      prerequisites: ['ds-01-memory-layout', 'ds-02-hashing-filters', 'ds-03-trees-art'],
      summary:
        'Production persistent architectures (Dolt Prolly SQL, Clojure Transient HAMTs, Zed SumTree Ropes), interactive Step-0 POE simulation, and chapter synthesis.',
      terms: [
        'Dolt (Git-for-SQL)',
        'Noms',
        'Clojure Transient Ownership Token',
        'Zed SumTree',
      ],
      slides: [
        {
          id: 'sota-persistent-production-systems',
          title: 'SOTA Production Architectures: Dolt, Clojure Transients & Zed SumTree',
          subtitle:
            'How modern databases, runtimes, and editors eliminate persistence tax while preserving immutability',
          tag: 'SOTA · Production Systems',
          fragments: 0,
          takeaway:
            'Production systems pair persistent structural sharing with three optimizations: owner-token batching (Transients / Arc::make_mut), B-tree fanout (SumTree), and content-defined Merkle splits (Dolt).',
          visual: (
            <StateTrace
              title="State-of-the-Art Persistent & Content-Addressed Engines"
              columns={['System', 'Core Structure', 'Key SOTA Optimization']}
              steps={[
                {
                  label: 'Dolt (Git-for-SQL Database) & Noms',
                  status: 'ok',
                  summary: 'Content-addressed SQL tables stored as Merkle DAGs of Prolly Trees.',
                  state: {
                    'Structure': 'Prolly Tree (adaptive rolling-hash chunking, ~4 KiB chunks)',
                    'Key Optimization': 'History-independent CDC boundaries -> O(d log N) diff & 3-way SQL merge',
                    'Trade-off': 'Cryptographic chunk hashing + immutable chunk store vs. mutable B+Tree',
                  },
                },
                {
                  label: 'Clojure PersistentHashMap / Rust im & rpds',
                  status: 'normal',
                  summary: '32-way POPCNT HAMTs and Bitmapped Vector Tries with zero-cost batch construction.',
                  state: {
                    'Structure': '32-way HAMT (depth <= 7 for 32-bit hash) + tail-buffered vector trie',
                    'Key Optimization': 'Transient owner-token (Clojure) / Arc::make_mut (Rust) mutates owned nodes in place',
                    'Trade-off': 'Batch build skips intermediate path copies while preserving O(1) freeze()',
                  },
                },
                {
                  label: 'Zed Editor SumTree Rope',
                  status: 'ok',
                  summary: 'Cache-conscious persistent B-tree over small UTF-8 leaf chunks for lock-free editor concurrency.',
                  state: {
                    'Structure': 'Persistent B-tree (fanout ~8–16) with monoid summary nodes',
                    'Key Optimization': 'O(1) snapshot clone for background tree-sitter/LSP + O(log N) byte/line/UTF-16 seek',
                    'Trade-off': 'Higher fanout avoids binary-rope pointer chasing while keeping COW tiny',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the unifying architectural lesson across all three SOTA systems:
              </p>
              <ul>
                <li>
                  <strong>Owner-Token Batching (Transients):</strong> When constructing a HAMT from
                  100,000 items inside a single builder, Clojure attaches a unique thread/edit token
                  to newly allocated nodes so subsequent edits in the same transaction mutate that
                  node in place—then clears mutability in <code>O(1)</code> on{' '}
                  <code>persistent!()</code>.
                </li>
                <li>
                  <strong>Reference-Counted Copy-on-Write (Rust <code>Arc::make_mut</code>):</strong>{' '}
                  If a node&apos;s atomic reference count is <code>1</code> (no older snapshot points
                  to it), update it in place; only when <code>refcount &gt; 1</code> does it clone!
                </li>
                <li>
                  <strong>Dolt Prolly Chunks:</strong> Unifies B-tree range queries (<code>SELECT
                  WHERE id BETWEEN ...</code>) with Git-like Merkle content addressing and{' '}
                  <code>O(diff)</code> branch merges.
                </li>
              </ul>
              <Callout kind="production" title="Choosing the Right Persistent Structure">
                Use <strong>HAMTs</strong> for immutable key-value maps and compiler environments;
                use <strong>Bitmapped Vector Tries / SumTree Ropes</strong> for indexed sequences
                and concurrent text buffers; and use <strong>Prolly Trees</strong> whenever remote
                replicas or version branches need <code>O(diff)</code> ordered synchronization.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Understanding Clojure’s Persistent Vectors & Transients',
              authors: 'Rich Hickey',
              venue: 'Clojure Language Design Documentation',
              year: 2009,
              note: 'Originates 32-way bitmapped vector tries with tail buffers and owner-token transient batching.',
            },
            {
              label: 'Dolt Internals: Prolly Trees',
              authors: 'Tim Sehn and Aaron Son',
              venue: 'DoltHub Architecture Documentation',
              year: 2022,
              note: 'Explains probabilistic rolling-hash chunking, structural sharing, and SQL three-way merge.',
            },
          ],
        },
        {
          id: 'persistent-hamt-prolly-lab',
          title: 'Interactive Lab: HAMT POPCNT Sparse Indexing & Prolly Merkle Diff',
          subtitle:
            'Predict → Observe → Explain (POE) across 5-bit HAMT bitmap compression and Prolly Tree history-independent chunk resynchronization',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through HAMT popcnt index derivation and Prolly rolling-hash boundaries reveals why 5-bit bitmaps bound RAM copies and CDC prevents cascading rehashes.',
          visual: <PersistentHamtProllyLab />,
          notes: (
            <p>
              Start both modes at <strong>Step 0 (1. Predict)</strong> before advancing: in{' '}
              <strong>Mode A</strong>, predict how <code>POPCNT(bitmap &amp; ((1 &lt;&lt; slot) - 1))</code>{' '}
              places or updates entries and handles depth-7 collisions; in <strong>Mode B</strong>,
              contrast fixed-offset B-tree cascading rehashes against Prolly Tree local boundary
              resynchronization and <code>O(1)</code> Merkle subtree pruning.
            </p>
          ),
        },
        {
          id: 'check-sota-persistent-synthesis',
          title: 'Diagnostic Check: SOTA Persistent & Prolly Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.3',
          fragments: 0,
          takeaway:
            'HAMTs bound immutable map depth via 5-bit POPCNT nodes, transients/Arc::make_mut skip redundant clones when unshared, and Prolly Trees enable O(diff) ordered sync.',
          visual: (
            <CheckQuestion
              scenario="You are designing a distributed, Git-versioned SQL table engine that must support fast ordered range scans (BETWEEN k1 AND k2), instant zero-copy read snapshots, and O(diff) synchronization across independent writers."
              prompt="Which architecture satisfies all three requirements simultaneously, and why?"
              options={[
                {
                  id: 'a',
                  label: 'A 32-way HAMT because hash-sliced paths naturally keep keys sorted in key order',
                  detail: '5-bit hash slices preserve lexicographic range order without chunking.',
                },
                {
                  id: 'b',
                  label: 'A mutable Gap Buffer because single-cursor edits execute in O(1) amortized time',
                  detail: 'Moving one contiguous gap supports ordered snapshots across branches.',
                },
                {
                  id: 'c',
                  label: 'A Prolly Tree because sorted B-tree leaves plus CDC Merkle hashes give range + O(diff)',
                  detail: 'Sorted chunks serve range scans while rolling-hash boundaries localize diffs.',
                },
                {
                  id: 'd',
                  label: 'A Fat-Node Red-Black tree because version logs inside each node sync in O(1) time',
                  detail: 'Inline history arrays eliminate tree comparisons during remote branch merges.',
                },
              ]}
              correctId="c"
              explanation="A HAMT hashes keys (destroying lexicographic range order for BETWEEN queries), a Gap Buffer is neither persistent nor Merkle-diffable, and a Fat-Node Red-Black tree is history-dependent and pointer-heavy. A Prolly Tree keeps sorted (key, value) chunks in a B-tree for fast range scans, uses immutable Merkle roots for O(1) snapshots, and uses content-defined rolling-hash splits for history-independent O(d log N) sync."
            />
          ),
          notes: (
            <p>
              You have completed Chapter 10 on Persistent Data Structures, HAMTs, Ropes, and Prolly
              Trees. Next in Chapter 11, we compress sets and graphs down to the{' '}
              <strong>information-theoretic lower bound</strong> with Succinct Rank/Select,
              Compressed Sparse Row (CSR) graphs, and streaming sketches.
            </p>
          ),
        },
      ],
    },
  ],
};
