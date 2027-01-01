import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function RamOverflowVsBlockFlushSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Contrast between naive in-memory index construction overflowing RAM or causing random disk seeks versus sequential block-flushed external inversion"
    >
      <defs>
        <marker id="ir4-ram-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ir4-ram-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="820" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Left: Naive Static RAM / Random Disk */}
      <rect x="24" y="24" width="388" height="184" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="40" y="46" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. Static In-Memory / Random Disk Writes (Fails)
      </text>
      <rect x="40" y="60" width="144" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="112" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        5B Postings (~80 GB)
      </text>
      <text x="112" y="97" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        &gt; 16 GB Node RAM -&gt; OOM!
      </text>

      <line x1="186" y1="89" x2="220" y2="89" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ir4-ram-warn)" />

      <rect x="226" y="60" width="170" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="311" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Per-Term Disk Seek
      </text>
      <text x="311" y="97" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        5B random seeks (~days!)
      </text>

      <text x="40" y="144" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        10M docs x 500 tokens = 5B (term, docID, tf) tuples.
      </text>
      <text x="40" y="162" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Updating on-disk posting lists in place stalls on
      </text>
      <text x="40" y="180" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        random I/O latency &amp; fragmentation!
      </text>

      {/* Right: Bounded Block Inversion + Sequential Flush */}
      <rect x="428" y="24" width="388" height="184" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="46" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Bounded RAM Blocks + Sequential Flush (Fast)
      </text>

      <rect x="444" y="60" width="108" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="498" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        RAM Buffer
      </text>
      <text x="498" y="97" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Fill 4 GB cap
      </text>

      <line x1="554" y1="89" x2="582" y2="89" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir4-ram-ok)" />

      <rect x="588" y="60" width="98" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="637" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Sort &amp; Flush
      </text>
      <text x="637" y="97" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Seq Disk Write
      </text>

      <line x1="688" y1="89" x2="714" y2="89" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir4-ram-ok)" />

      <rect x="720" y="60" width="80" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="760" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        k-Way
      </text>
      <text x="760" y="97" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Merge
      </text>

      <text x="444" y="144" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sequential NVMe/SSD streaming runs at 3–6 GB/s
      </text>
      <text x="444" y="162" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (1,000x faster than random seeks) and bounds RAM
      </text>
      <text x="444" y="180" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        strictly below node capacity!
      </text>
    </svg>
  );
}

function ImmutableSegmentMergeSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Immutable Lucene segments with live tombstone bitsets being purged into a clean compacted segment during background merge"
    >
      <defs>
        <marker id="ir4-seg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="820" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        LSM-Style Immutable Segments: Tombstone Deletes (.liv Bitset) &amp; Background Merge Purging
      </text>

      {/* Left: 2 old segments with tombstones */}
      <rect x="26" y="52" width="218" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="40" y="72" fontSize="10" fontWeight="700" fill="var(--accent)">
        Segment _0 (Immutable)
      </text>
      <text x="40" y="90" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        .tim / .doc: &quot;cache&quot; -&gt; [d0, d1, d2]
      </text>
      <text x="40" y="108" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        .liv bitset: [1, 0, 1] (d1 DELETED!)
      </text>

      <rect x="26" y="136" width="218" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="40" y="156" fontSize="10" fontWeight="700" fill="var(--purple)">
        Segment _1 (Immutable)
      </text>
      <text x="40" y="174" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        .tim / .doc: &quot;cache&quot; -&gt; [d0, d1]
      </text>
      <text x="40" y="192" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">
        .liv bitset: [1, 0] (d1 DELETED!)
      </text>

      {/* Middle: Multi-way merge + purge */}
      <line x1="248" y1="88" x2="324" y2="124" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir4-seg-arr)" />
      <line x1="248" y1="172" x2="324" y2="136" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir4-seg-arr)" />

      <rect x="330" y="78" width="194" height="104" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="427" y="102" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Background Merge
      </text>
      <text x="427" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Stream sorted FST terms
      </text>
      <text x="427" y="140" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. Drop .liv==0 tombstones
      </text>
      <text x="427" y="158" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Re-encode PFOR + FST
      </text>

      <line x1="528" y1="130" x2="564" y2="130" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ir4-seg-arr)" />

      {/* Right: New clean segment */}
      <rect x="570" y="64" width="244" height="132" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="586" y="88" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Segment _2 (Compacted &amp; Atomic Swap)
      </text>
      <text x="586" y="110" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        docIDs renumbered contiguously:
      </text>
      <text x="586" y="128" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        &quot;cache&quot; -&gt; [d0, d1] (old d1s purged!)
      </text>
      <text x="586" y="150" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Single unified FST + tight gap-deltas
      </text>
      <text x="586" y="170" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Old _0 &amp; _1 unlinked once readers close
      </text>
    </svg>
  );
}

const SPIMI_INVERT_CODE = `def spimi_invert(token_stream, ram_budget_bytes):
    output_blocks = []
    while not token_stream.exhausted():
        dictionary = {}               # Local per-block hash! Freed on flush
        used_bytes = 0
        while not token_stream.exhausted() and used_bytes < ram_budget_bytes:
            term, doc_id = token_stream.next_pair()
            if term not in dictionary:
                dictionary[term] = [] # Dynamic doubling array (O(1) amortized)
                used_bytes += len(term) + 64
            postings = dictionary[term]
            if not postings or postings[-1] != doc_id:
                postings.append(doc_id)
                used_bytes += 4       # 4-byte docID (or gap-delta)

        sorted_terms = sorted(dictionary.keys())   # Sort ONLY V_block strings!
        block_file = write_sorted_block(sorted_terms, dictionary)
        output_blocks.append(block_file)
    return k_way_linear_merge(output_blocks)       # O(T) linear posting scan!`;

export const indexConstructionAndSegmentsTopic: Topic = {
  id: 'index-construction-and-segments',
  number: '5.1',
  title: 'Index Construction (BSBI / SPIMI), Dynamic Merging & NRT Durability',
  summary:
    'Scale inverted index builds past RAM limits with Blocked Sort-Based Indexing (BSBI), Single-Pass In-Memory Indexing (SPIMI), and MapReduce; then sustain live sub-second updates via LSM-style immutable segments, TieredMergePolicy, .liv tombstones, and Near-Real-Time (NRT) refresh vs. translog fsync.',
  status: 'ready',
  sections: [
    {
      id: 'ram-bounds-bsbi-spimi-foundations',
      number: '5.1.1',
      title: 'External Inversion: BSBI, SPIMI & MapReduce Index Builds',
      depth: 'concept',
      summary:
        'Why naive in-memory indexing fails above RAM bounds, formal O(N log N) external sort vs. O(T) SPIMI linear-hash inversion, the global termID memory trap in BSBI, and distributed MapReduce index construction.',
      prerequisites: [
        'ir-01-indexes (Text Analysis, Gap-Delta Postings, FSTs & Immutable Segments)',
      ],
      terms: [
        'Blocked Sort-Based Indexing (BSBI)',
        'Single-Pass In-Memory Indexing (SPIMI)',
        'External Multi-Way Merge',
        'Dynamic Doubling Postings Array',
        'MapReduce Inverted Index',
      ],
      slides: [
        {
          id: 'why-static-in-memory-fails',
          title: 'Why Static In-Memory Dictionaries Fail Above RAM Bounds',
          subtitle:
            'Moving from a 10,000-document toy corpus to 10M+ documents hits both Random-Access Memory (RAM) capacity and random disk Input/Output Operations Per Second (IOPS) walls',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Updating on-disk posting lists per token triggers billions of random seeks, while holding raw postings in RAM blows past heap limits—forcing bounded-memory block inversion and sequential disk flushes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RamOverflowVsBlockFlushSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Worked Example: 10M Docs on a 16 GB Node
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Suppose 10M web pages average 500 tokens each = <strong>5 billion postings</strong>. Storing raw
                      16-byte <code>(termPtr, docID, tf, hashSlot)</code> entries requires <strong>80 GB+ RAM</strong>
                      —5&times; larger than a 16 GB node! Meanwhile, seeking disk per token at 100 &mu;s/seek would take{' '}
                      <strong>500,000 seconds (~5.8 days)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Sequential I/O Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Non-Volatile Memory Express (NVMe) Solid-State Drives (SSDs) stream sequential writes at{' '}
                      <strong>3–6 GB/s</strong> vs. small random updates that fragment blocks and amplify writes. External
                      inversion fills a fixed RAM buffer (say 4 GB), sorts once in memory, and writes contiguous sorted
                      blocks sequentially.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Chapter 2&apos;s compressed <code>PFOR-DELTA</code> posting lists and <code>FST</code>{' '}
                dictionaries cannot be constructed via naive in-place appends: variable-length compressed blocks grow
                dynamically as new documents arrive, and an FST requires keys in strictly sorted lexicographical order!
              </p>
              <Callout kind="invariant" title="Sequential vs. Random Disk Cost">
                Even on modern NVMe SSDs, sequential multi-megabyte block writes sustain full PCIe bandwidth (~3–6 GB/s)
                with minimal Flash Translation Layer (FTL) write amplification, whereas billions of unbuffered 4-byte
                random posting appends trigger catastrophic read-modify-write stalls.
              </Callout>
            </>
          ),
        },
        {
          id: 'external-sort-bsbi-vs-spimi-bounds',
          title: 'Formal Bounds: External O(N log N) Sort (BSBI) vs. Linear-Hash SPIMI',
          subtitle:
            'Blocked Sort-Based Indexing (BSBI) vs. Single-Pass In-Memory Indexing (SPIMI, Heinz & Zobel 2003) and Distributed MapReduce',
          tag: 'Foundations · Formal Theory',
          fragments: 2,
          takeaway:
            'BSBI pays O(N log N) tuple sorting and requires a global term->termID dictionary across blocks; SPIMI hashes locally per block, doubles postings arrays in O(1), sorts only V_block terms, and merges in O(T) linear time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Cost Comparison: BSBI vs. SPIMI for T Total Postings and Vocabulary V"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. BSBI (Sort-Based) Cost',
                    tex: 'T_{\\text{BSBI}} = \\Theta(T \\log B) + \\Theta\\bigl(T \\log_M(T/B)\\bigr), \\quad \\text{RAM}_{\\text{global}} = \\Omega(V)',
                    note: 'Where T = total postings, B = postings per RAM block, M = merge fan-in, and V = global vocabulary size. BSBI sorts (termID, docID) tuples per block AND pins a shared global term->termID table in RAM.',
                  },
                  {
                    label: '2. SPIMI Per-Block Hash',
                    tex: '\\text{Build block hash: } O(B) \\text{ expected}, \\quad \\text{Sort block keys: } O(V_b \\log V_b) \\ll O(B \\log B)',
                    note: 'Where V_b = distinct terms in block b. SPIMI drops termIDs, appends docIDs into dynamic doubling arrays (capacity 1,2,4,8...) in O(1) amortized time, and sorts only V_b strings.',
                  },
                  {
                    label: '3. SPIMI k-Way Linear Merge',
                    tex: 'T_{\\text{merge}} = \\Theta(T \\log k) \\text{ comparisons over } k \\text{ term heads } \\approx O(T)',
                    note: 'Where k = number of flushed blocks. Because blocks are sorted by term and docIDs arrive monotonically per block, merging k blocks streams posting lists in linear time O(T)!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      BSBI&apos;s Hidden Memory Wall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If web documents contain millions of unique hex hashes, Universal Unique Identifiers (UUIDs), or
                      typos, the shared global <code>term -&gt; termID</code> dictionary grows unboundedly and{' '}
                      <strong>OOMs RAM even though postings are blocked</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Distributed MapReduce Index Build
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      For 10B+ web pages, <strong>MapReduce</strong> (Dean &amp; Ghemawat 2004) scales SPIMI horizontally:
                      Mappers emit <code>(term, (docID, tf))</code> partitioned by <code>hash(term) mod R</code>; Shuffle
                      groups by term; Reducers sort <code>docID</code>s and write compressed segment files in parallel.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Under Heaps&apos; Law (<MathFormula tex="V \approx k T^\beta, \beta \in [0.4, 0.6]" />), the distinct
                vocabulary <MathFormula tex="V_b" /> inside a single block is far smaller than the total token stream{' '}
                <MathFormula tex="B" />. Sorting only <MathFormula tex="V_b" /> term strings at the end of a SPIMI block
                is orders of magnitude faster than sorting all <MathFormula tex="B" /> raw <code>(termID, docID)</code>{' '}
                tuples in BSBI.
              </p>
              <p>
                And notice the subtle invariant for the final <MathFormula tex="k" />-way merge: if documents are fed in
                monotonically increasing <code>docID</code> order (Block 1 covers docs <code>1..100k</code>, Block 2
                covers <code>100k+1..200k</code>), merging two posting lists for the same term is pure{' '}
                <strong>byte-stream concatenation</strong> (only updating the boundary gap-delta)!
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Single-Pass Index Construction for Text Databases (SPIMI)',
              authors: 'Heinz, S., & Zobel, J.',
              venue: 'Journal of the American Society for Information Science and Technology (JASIST), 54(8)',
              year: 2003,
            },
            {
              label: 'Introduction to Information Retrieval (Ch. 4: Index Construction)',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'spimi-algorithm-walkthrough',
          title: 'Inside SPIMI: Per-Block Hash, Doubling Buffers & k-Way Merge',
          subtitle: 'Step-by-step execution trace of Single-Pass In-Memory Indexing (SPIMI)',
          tag: 'Mechanisms · Algorithm',
          fragments: 0,
          takeaway:
            'SPIMI allocates postings dynamically inside each block’s isolated hash map, flushes sorted term blocks whenever RAM reaches its budget, and frees the dictionary immediately.',
          visual: (
            <CodeWalkthrough
              title="SPIMI_Invert(token_stream, ram_budget_bytes)"
              language="python"
              code={SPIMI_INVERT_CODE}
              steps={[
                {
                  lines: [4, 5],
                  title: '1. Fresh Block-Local Dictionary',
                  explanation:
                    'Each block starts with a completely empty hash table. No global term->termID dictionary lives across blocks, guaranteeing peak dictionary RAM stays strictly within ram_budget_bytes.',
                },
                {
                  lines: [7, 10],
                  title: '2. Dynamic Doubling Postings Arrays',
                  explanation:
                    'When a term appears for the first time in this block, SPIMI allocates a tiny postings list (e.g., 4 or 8 slots) and doubles capacity on overflow—giving O(1) amortized append without knowing df(t) ahead of time.',
                },
                {
                  lines: [12, 14],
                  title: '3. Append Monotonic docIDs (Deduplicated)',
                  explanation:
                    'Because documents arrive sequentially, doc_id is already >= postings[-1]. Duplicate occurrences within the same doc simply increment tf rather than appending duplicate docIDs.',
                },
                {
                  lines: [16, 19],
                  title: '4. Sort Keys, Flush & Free, Then Linear k-Way Merge',
                  explanation:
                    'Once used_bytes hits budget, sort ONLY the distinct V_block keys, stream compressed blocks to disk, drop dictionary from RAM, and finish with a k-way min-heap merge across sorted term cursors.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 highlighted stages of <code>spimi_invert</code> in the code above to see why
                Single-Pass In-Memory Indexing replaced Blocked Sort-Based Indexing in production engines:
              </p>
              <ul>
                <li>
                  <strong>Stage 1–2 (Block-Local Dictionary + Doubling Arrays):</strong> Each block starts with an empty
                  hash table <code>dictionary</code> (freed completely on flush, so unique UUIDs never leak across
                  blocks). Every new term starts with a tiny array that doubles capacity on overflow, giving{' '}
                  <MathFormula tex="O(1)" /> amortized appends without knowing <code>df(t)</code> in advance.
                </li>
                <li>
                  <strong>Stage 3–4 (Monotonic <code>docID</code>s + Linear Merge):</strong> Because documents arrive
                  sequentially, <code>doc_id</code> is always <MathFormula tex="\ge" /> the previous posting, so sorting
                  never happens on postings—only on the <MathFormula tex="V_{\text{block}}" /> distinct term strings!
                  Apache Lucene&apos;s <code>DocumentsWriterPerThread</code> (DWPT) runs this exact pattern using
                  flat byte/int slices (<code>ByteBlockPool</code> / <code>IntBlockPool</code>) to avoid Java object
                  allocation overhead.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-bsbi-vs-spimi',
          title: 'Diagnostic Check: BSBI Global Dictionary vs. SPIMI Block Isolation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'BSBI’s shared term->termID dictionary leaks memory on unbounded high-cardinality streams; SPIMI isolates dictionaries per block and merges sorted term streams linearly.',
          visual: (
            <CheckQuestion
              scenario="An indexing pipeline ingests 500M log events containing unnormalized UUIDs, stack traces, and random hex trace IDs (over 180M unique strings). On a 16 GB RAM worker using Blocked Sort-Based Indexing (BSBI) with 2 GB blocks, the job crashes with OutOfMemoryError during Block 48 even though each block flushes cleanly."
              prompt="Why did BSBI crash despite flushing 2 GB blocks, and how does SPIMI prevent this failure?"
              options={[
                {
                  id: 'a',
                  label: 'BSBI keeps a global term->termID dictionary across all blocks; SPIMI uses block-local dictionaries freed on flush',
                  detail: '180M unique hex/UUID strings inside BSBI’s shared global map exceed 16 GB RAM.',
                },
                {
                  id: 'b',
                  label: 'BSBI writes unbuffered random disk seeks per token while SPIMI keeps the entire 500M-doc index in RAM',
                  detail: 'Both BSBI and SPIMI buffer blocks in RAM and flush sequentially; SPIMI never holds the full corpus in RAM.',
                },
                {
                  id: 'c',
                  label: 'BSBI compresses docIDs with PFOR-DELTA inside RAM while SPIMI avoids compression until query time',
                  detail: 'Block compression reduces RAM; it is the global termID dictionary that leaks across blocks.',
                },
                {
                  id: 'd',
                  label: 'SPIMI eliminates the final merge pass completely by writing directly into a single mutable B-Tree on disk',
                  detail: 'SPIMI flushes sorted immutable blocks and combines them with a k-way linear merge.',
                },
              ]}
              correctId="a"
              explanation="BSBI maps term strings to dense integer termIDs via a shared global vocabulary table so block termIDs match during the merge—meaning all 180M unique UUIDs remain pinned in RAM until the process OOMs. SPIMI eliminates termIDs during inversion, resets its hash dictionary on every block flush, and merges blocks by comparing lexicographical term strings directly."
            />
          ),
          notes: (
            <p>
              High-cardinality log streams (UUIDs, container IDs, request hashes) are notorious for breaking naive
              vocabulary assumptions in production search clusters—which is also why Chapter 2 emphasized proper
              tokenization and field mapping!
            </p>
          ),
        },
      ],
    },
    {
      id: 'dynamic-segments-merging-and-nrt',
      number: '5.1.2',
      title: 'Dynamic LSM Segments, TieredMergePolicy & NRT Durability',
      depth: 'mechanism',
      summary:
        'Transition from batch SPIMI to live incremental indexing using Log-Structured Merge-tree (LSM) immutable segments, live tombstone delete bitsets (.liv), TieredMergePolicy write-amplification vs. segment-count trade-offs, and Near-Real-Time (NRT) OS page-cache refresh vs. translog fsync durability.',
      prerequisites: ['Section 5.1.1 (BSBI vs. SPIMI External Index Construction)'],
      terms: [
        'Log-Structured Merge-Tree (LSM) Segment',
        'Tombstone Bitset (.liv)',
        'TieredMergePolicy',
        'Write Amplification (WA)',
        'Near-Real-Time (NRT) Refresh',
        'Transaction Log (translog) fsync',
      ],
      slides: [
        {
          id: 'lsm-immutable-segments-tombstones',
          title: 'LSM-Style Immutable Segments & Live Tombstone Bitsets (.liv)',
          subtitle:
            'How live search engines accept continuous inserts, updates, and deletes without mutating compressed posting blocks in place',
          tag: 'Mechanism · Storage Layout',
          fragments: 2,
          takeaway:
            'Deletes flip a bit to 0 in a compact .liv bitset and updates act as delete + insert; background merges physically purge dead tombstones and compact FSTs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ImmutableSegmentMergeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Updates = Delete + Re-Insert
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In a compressed <code>PFOR-DELTA</code> segment, changing one word in a document would shift bit
                      offsets across thousands of posting lists. Instead, Lucene marks the old <code>docID</code> dead in
                      its small mutable <strong><code>.liv</code> (live-docs) bitset</strong> and appends the new version
                      to the active RAM indexing buffer.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      The Tombstone Tax Before Merge
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Until a background merge runs, deleted documents still sit inside <code>.doc</code> postings,
                      consume disk space, inflate <code>df(t)</code> statistics, and slow down Block-Max WAND scorers
                      that must skip or filter dead bits via <code>liveDocs.get(docID)</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the diagram left-to-right to see how live search engines handle updates and deletions without
                rewriting compressed <code>PFOR-DELTA</code> posting blocks in place:
              </p>
              <ul>
                <li>
                  <strong>Left (Old Segments <code>_0</code> and <code>_1</code>):</strong> Both segments are immutable on
                  disk. When <code>d1</code> is deleted (or updated via delete + insert), Lucene simply clears bit{' '}
                  <code>1</code> to <code>0</code> inside each segment&apos;s small mutable <code>.liv</code>{' '}
                  (live-docs) bitmap—zero changes to <code>.tim</code> or <code>.doc</code>!
                </li>
                <li>
                  <strong>Middle → Right (Background Merge &amp; Atomic Swap):</strong> Periodically, a background
                  thread streams the sorted FST terms from <code>_0</code> and <code>_1</code>, drops every posting
                  marked <code>0</code> in <code>.liv</code>, renumbers surviving <code>docID</code>s contiguously, and
                  writes clean compacted <code>Segment _2</code>. Just like Log-Structured Merge-trees (O&apos;Neil et
                  al., 1996), old segments are only unlinked once active search readers close.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Log-Structured Merge-Tree (LSM-Tree)',
              authors: 'O’Neil, P., Cheng, E., Gawlick, D., & O’Neil, E.',
              venue: 'Acta Informatica, 33(4), pp. 351–385',
              year: 1996,
            },
          ],
        },
        {
          id: 'tiered-merge-policy-tradeoff',
          title: 'TieredMergePolicy: Write Amplification vs. Segment Fan-Out',
          subtitle:
            'Balancing query fan-out latency against background disk write bandwidth via logarithmic segment tiering',
          tag: 'Mechanism · Cost Model',
          fragments: 2,
          takeaway:
            'TieredMergePolicy groups equal-size segments (default 10 per tier) to keep open segment counts O(log N) and write amplification O(log N)—while weighting deleted tombstones heavily.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Merge Policy Comparison (100 GB Shard, 100 MB Flushes = 1,000 Flushes)"
                defaultScale="log"
                items={[
                  {
                    label: 'No Merging (Keep All Flushes)',
                    sublabel: 'WA = 1.0x, but 1,000 open FSTs & WAND cursors collapse p99!',
                    value: 1000,
                    displayValue: '1,000 segments · 1x WA',
                    tone: 'danger',
                  },
                  {
                    label: 'Eager Single-Segment (Fold Every Flush)',
                    sublabel: '1 segment, but ~50 TB total bytes rewritten (WA ~500x!)',
                    value: 500,
                    displayValue: '1 segment · ~500x WA',
                    tone: 'warn',
                  },
                  {
                    label: 'TieredMergePolicy (10 segs/tier, 5 GB max)',
                    sublabel: '~32 active segments · bounded ~3x–4x Write Amplification',
                    value: 32,
                    displayValue: '~32 segments · ~3.5x WA',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      How TieredMergePolicy Picks Merges
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Lucene&apos;s <code>TieredMergePolicy</code> places segments into logarithmic size tiers (floor 2 MB,
                      cap 5 GB, <code>segments_per_tier = 10</code>). It merges up to <code>max_merge_at_once</code>{' '}
                      (default 10) roughly equal-sized segments, keeping total segments <MathFormula tex="O(\log_{10} N)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Delete-Weighted Prioritization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Each candidate merge is scored by size balance multiplied by{' '}
                      <code>(1 - pctDeletes)^reclaimDeletesWeight</code> (default <code>2.0</code>)—aggressively
                      scheduling heavily deleted segments so tombstones get purged before wasting query CPU.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why cap single segments at <strong>5 GB</strong> (<code>max_merged_segment</code>) in Elasticsearch and
                OpenSearch? If a shard holds 40 GB, capping merged segments at 5 GB keeps ~8–15 large segments rather than
                forcing a single 40 GB merge that holds 40 GB of temporary duplicate disk space and saturates NVMe I/O for
                20 minutes!
              </p>
              <Callout kind="pitfall" title="Do NOT Run _forcemerge(max_num_segments=1) on Live Write Indexes">
                Calling <code>forceMerge(1)</code> on an actively written index locks a giant merged segment above the 5 GB
                tier cap—preventing normal <code>TieredMergePolicy</code> merges from reclaiming future tombstones until
                deletes exceed 50%+ of the entire shard! Only force-merge read-only/frozen time-series indexes.
              </Callout>
            </>
          ),
        },
        {
          id: 'nrt-refresh-vs-translog-fsync',
          title: 'Near-Real-Time (NRT) Refresh vs. Translog fsync Durability',
          subtitle:
            'Separating 1-second search visibility (OS Page Cache) from expensive disk durability (translog fsync + commit)',
          tag: 'Internals · Write & Commit Path',
          fragments: 0,
          takeaway:
            'refresh() writes segments to the Linux OS Page Cache for ~1s NRT search visibility with zero fsync, while the translog fsync guarantees crash durability until periodic flush() commits.',
          visual: (
            <SequenceDiagram
              title="NRT Write Path: RAM Buffer, Translog fsync, Page-Cache Refresh & Flush"
              actors={[
                { id: 'cli', label: 'Client', sublabel: 'Index Write / Search' },
                { id: 'buf', label: 'RAM Buffer', sublabel: 'DWPT + Page Cache' },
                { id: 'tlog', label: 'Translog', sublabel: 'Write-Ahead Log' },
                { id: 'disk', label: 'Lucene Disk', sublabel: 'fsync + segments_N' },
              ]}
              steps={[
                {
                  from: 'cli',
                  to: 'buf',
                  label: '1. index(doc) -> DWPT RAM buffer',
                  detail:
                    'Document enters the in-memory DocumentsWriterPerThread (DWPT) buffer; not searchable yet.',
                  cost: '~0.1 ms',
                },
                {
                  from: 'buf',
                  to: 'tlog',
                  label: '2. Append translog + fsync()',
                  detail:
                    'Write-Ahead Log (translog) persists the raw document with fsync() under durability=request.',
                  cost: '1–3 ms fsync',
                },
                {
                  from: 'tlog',
                  to: 'cli',
                  label: '3. ACK 200 OK (durable, not yet visible)',
                  detail:
                    'Client receives crash-durability guarantee immediately, though NRT search visibility waits up to 1s.',
                  kind: 'return',
                },
                {
                  from: 'buf',
                  to: 'buf',
                  label: '4. NRT refresh (1s): write segment to OS Page Cache',
                  detail:
                    'Converts RAM buffer into a new immutable segment inside Linux Page Cache (zero fsync) and reopens IndexReader.',
                  cost: '0 fsync · NRT visible',
                },
                {
                  from: 'buf',
                  to: 'disk',
                  label: '5. Lucene flush: fsync segments + commit + truncate translog',
                  detail:
                    'Every 30m or 512 MB translog, fsyncs segments to durable disk, writes segments_N, and truncates translog.',
                  cost: 'Durable checkpoint',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Staff engineers never confuse <strong><code>refresh</code></strong> with{' '}
                <strong><code>flush</code></strong> in Lucene/Elasticsearch/OpenSearch:
              </p>
              <ul>
                <li>
                  <strong><code>refresh</code> (1s default):</strong> Converts the in-memory indexing buffer into a new
                  immutable segment inside the Linux kernel&apos;s <strong>OS Page Cache</strong> (the kernel&apos;s
                  volatile RAM buffer for file I/O) and opens a new <code>DirectoryReader</code>. Because it performs{' '}
                  <em>no</em> <code>fsync()</code> (which forces dirty kernel buffers all the way down to durable SSD
                  flash), it finishes in ~1–5 ms and gives <strong>Near-Real-Time (NRT)</strong> search visibility.
                </li>
                <li>
                  <strong><code>translog</code> (Write-Ahead Log):</strong> Protects acknowledged writes sitting in
                  volatile OS Page Cache between disk flushes. Under default <code>index.translog.durability: request</code>,
                  every primary + replica shard <code>fsync</code>s the translog to durable disk before returning{' '}
                  <code>200 OK</code>.
                </li>
                <li>
                  <strong><code>flush</code> (Lucene commit):</strong> Calls <code>fsync()</code> on all unpersisted page-cache
                  segments, atomically writes the new <code>segments_N</code> commit point, and truncates the translog.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-nrt-merge-durability',
          title: 'Diagnostic Check: NRT Visibility, Translog Durability & Merge Policies',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Setting refresh_interval=30s delays visibility without losing translog durability, whereas switching translog.durability=async risks losing up to 5s of acknowledged writes on power loss.',
          visual: (
            <CheckQuestion
              scenario="To speed up a 100k docs/sec ingestion pipeline, a team sets index.refresh_interval = 30s AND changes index.translog.durability = async (syncing translog every 5s). Ten seconds after an abrupt rack power outage, several documents that already received 200 OK responses are permanently missing from the cluster."
              prompt="Which change caused the permanent data loss of 200 OK writes, and what did refresh_interval = 30s actually affect?"
              options={[
                {
                  id: 'a',
                  label: 'refresh_interval = 30s caused permanent data loss because segments were not written to OS Page Cache every 1s',
                  detail: 'refresh only controls search visibility in OS Page Cache; translog provides crash durability.',
                },
                {
                  id: 'b',
                  label: 'TieredMergePolicy dropped unmerged segments during power loss because segments_per_tier defaulted to 10',
                  detail: 'Background merges never delete committed/translogged documents unless marked in .liv.',
                },
                {
                  id: 'c',
                  label: 'translog.durability = async lost un-fsynced acknowledged writes in the 5s window; refresh_interval = 30s only delayed search visibility',
                  detail: 'NRT refresh is volatile page-cache visibility; translog fsync is what guarantees acknowledged write durability.',
                },
                {
                  id: 'd',
                  label: 'Lucene .liv bitsets reverted acknowledged inserts back to tombstones upon reboot',
                  detail: '.liv bitsets track deleted docIDs, not uncommitted inserts.',
                },
              ]}
              correctId="c"
              explanation="Increasing refresh_interval from 1s to 30s is completely safe for durability—it merely delays when new writes become searchable in the OS Page Cache (cutting small-segment churn and merge CPU). Switching translog.durability from request to async means the engine ACKs 200 OK before fsyncing the WAL, losing up to sync_interval (5s) of acknowledged writes if power fails."
            />
          ),
          notes: (
            <p>
              With Topic 5.1 complete, you understand how a single node builds, compresses, updates, merges, and
              persists inverted indexes beyond RAM bounds. Topic 5.2 scales this engine across clusters of distributed
              shards!
            </p>
          ),
        },
      ],
    },
  ],
};
