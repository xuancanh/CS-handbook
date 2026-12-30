import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function IncidenceVsInvertedSvg() {
  return (
    <svg
      viewBox="0 0 840 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of O(N*L) linear scan, sparse O(|V|*N) term-document incidence matrix, and sorted dictionary with variable-length postings lists"
    >
      <rect x="10" y="10" width="820" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Unstructured Search Storage: Sparse Incidence Matrix vs. Inverted Dictionary + Postings
      </text>

      {/* Panel A: Linear Scan & Incidence Matrix */}
      <rect x="24" y="48" width="386" height="168" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="40" y="69" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Linear Scan &amp; Term-Doc Incidence Matrix
      </text>
      <text x="40" y="88" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1M docs x 500K terms = 5e11 bits (~62.5 GB mostly 0s!)
      </text>
      <rect x="40" y="100" width="354" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="54" y="118" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        term \ docID | d1  d2  d3  d4  d5  d6 ... d1M
      </text>
      <text x="54" y="136" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;index&quot;      |  1   0   0   1   0   1 ...  0
      </text>
      <text x="54" y="153" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;skip&quot;       |  0   1   0   0   0   0 ...  0
      </text>
      <text x="40" y="198" fontSize="9.5" fill="var(--danger)">
        99.9%+ zeros waste Random-Access Memory (RAM) &amp; Central Processing Unit (CPU) cache
      </text>

      {/* Panel B: Sorted Dictionary + Postings */}
      <rect x="430" y="48" width="386" height="168" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="446" y="69" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Sorted Dictionary + Variable-Length Postings
      </text>
      <text x="446" y="88" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Store ONLY 1-entries as sorted docID arrays: O(tokens)
      </text>
      <rect x="446" y="100" width="354" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="460" y="119" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        &quot;index&quot; (Document Freq df=3) -&gt; [1, 4, 6]
      </text>
      <text x="460" y="138" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        &quot;skip&quot;  (df=1)  -&gt; [2]
      </text>
      <text x="460" y="157" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sorted by ascending docID for linear O(x+y) merge
      </text>
      <text x="446" y="198" fontSize="9.5" fill="var(--ok)">
        1M docs x 300 unique terms -&gt; ~1.2 GB raw (~300 MB compressed)
      </text>
    </svg>
  );
}

function DfOrderAndSkipSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Query optimization ordering Boolean AND terms by ascending document frequency and adding sqrt(L) skip pointers on sorted postings lists"
    >
      <defs>
        <marker id="ir04-arr-skip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>
      <rect x="10" y="10" width="820" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Optimal Boolean AND Execution: Ascending df Ordering + sqrt(L) Skip Pointers
      </text>

      {/* Top row: Rare list */}
      <text x="28" y="76" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        List A (&quot;skip&quot;, df=2):
      </text>
      <rect x="190" y="58" width="52" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="216" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">5</text>
      <rect x="252" y="58" width="52" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="278" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">41</text>

      {/* Bottom row: Dense list with skip pointers */}
      <text x="28" y="142" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        List B (df=9, stride=3):
      </text>
      {[2, 5, 9, 14, 21, 28, 35, 41, 50].map((doc, idx) => {
        const bx = 190 + idx * 66;
        const isHit = doc === 5 || doc === 41;
        const isSkipNode = idx % 3 === 0;
        return (
          <g key={doc}>
            <rect
              x={bx}
              y="124"
              width="52"
              height="26"
              rx="5"
              fill={isHit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isHit ? 'var(--ok)' : isSkipNode ? 'var(--purple)' : 'var(--border-strong)'}
              strokeWidth={isHit || isSkipNode ? 1.6 : 1.1}
            />
            <text
              x={bx + 26}
              y="141"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isHit ? 'var(--ok)' : 'var(--text)'}
            >
              {doc}
            </text>
          </g>
        );
      })}

      {/* Skip arcs above List B (y=124 -> curve up to y=102, clear of List A at y=84!) */}
      <path
        d="M 216 124 Q 315 98 414 124"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.6"
        markerEnd="url(#ir04-arr-skip)"
      />
      <path
        d="M 414 124 Q 513 98 612 124"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.6"
        markerEnd="url(#ir04-arr-skip)"
      />
      <text x="414" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        skip(14) -&gt; 35 &lt;= 41 (JUMP!)
      </text>

      {/* Bottom Rule Banner */}
      <rect x="26" y="168" width="788" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="187" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rule 1: Always intersect smallest df first so candidate ceiling &lt;= min(df_i).
      </text>
      <text x="420" y="203" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Rule 2: Stride = floor(sqrt(L)) balances skip comparisons vs. skipped postings; requires immutable segments.
      </text>
    </svg>
  );
}

function BooleanVsVsmSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Boolean Feast-or-Famine retrieval failing to rank results compared to Bag-of-Words Vector Space Model ranking by cosine angle"
    >
      <rect x="10" y="10" width="820" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Why Boolean Retrieval Breaks Ranked Search -&gt; Vector Space Model (VSM)
      </text>

      {/* Left: Boolean Feast or Famine */}
      <rect x="24" y="48" width="386" height="160" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="40" y="70" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        1. Boolean Feast-or-Famine Trap
      </text>
      <text x="40" y="94" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Strict AND (4 terms): 0 results (1 missing term kills match)
      </text>
      <text x="40" y="114" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Broad OR  (4 terms): 500,000 hits (all tied at score = 1!)
      </text>
      <text x="40" y="142" fontSize="9.6" fill="var(--text-secondary)">
        No partial credit for matching 3 of 4 query words, and no way to
      </text>
      <text x="40" y="158" fontSize="9.6" fill="var(--text-secondary)">
        distinguish a doc mentioning a term 1x vs. an entire tutorial.
      </text>
      <text x="40" y="188" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Boolean returns an UNRANKED SET, not a ranked list!
      </text>

      {/* Right: Vector Space Geometry */}
      <rect x="430" y="48" width="386" height="160" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="446" y="70" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        2. Bag-of-Words VSM Geometry in R^|V|
      </text>

      {/* Axes for 2D vector illustration */}
      <line x1="472" y1="186" x2="660" y2="186" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="472" y1="186" x2="472" y2="88" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="666" y="190" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">t1 (vector)</text>
      <text x="476" y="86" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">t2 (index)</text>

      {/* Query vector */}
      <line x1="472" y1="186" x2="590" y2="104" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="595" y="102" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">q (query)</text>

      {/* Doc A aligned */}
      <line x1="472" y1="186" x2="562" y2="112" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="568" y="122" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">d_A (small angle theta)</text>

      {/* Doc B long/skewed */}
      <line x1="472" y1="186" x2="652" y2="164" stroke="var(--danger)" strokeWidth="2.0" strokeDasharray="4 2" />
      <text x="656" y="162" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">d_B (long, skewed)</text>

      <text x="688" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Score = cos(theta)</text>
      <text x="688" y="130" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">Smaller theta -&gt; #1</text>
    </svg>
  );
}

export const booleanPostingsAndVsmTopic: Topic = {
  id: 'boolean-postings-and-vsm',
  number: '1.1',
  title: 'Boolean Retrieval, Postings Merge & Vector Space Model',
  summary:
    'Progress from linear text scans and sparse incidence matrices to sorted postings lists, O(x+y) two-pointer merges, ascending df ordering with sqrt(L) skip pointers, and Bag-of-Words TF-IDF Cosine Similarity with L2 length normalization.',
  status: 'ready',
  sections: [
    {
      id: 'unstructured-search-and-boolean-postings',
      number: '1.1.1',
      title: 'Unstructured Search, Incidence Matrices & Linear Postings Merge',
      depth: 'concept',
      summary:
        'Understand why linear scans and incidence matrices fail at scale, trace Boolean AND/OR/NOT two-pointer merges in O(x+y) time, and optimize multi-term intersections via ascending document frequency (df) and sqrt(L) skip pointers.',
      prerequisites: [],
      terms: [
        'Information Retrieval (IR)',
        'Term-Document Incidence Matrix',
        'Inverted Index & Postings List',
        'Document Frequency (df)',
        'Skip Pointers (sqrt(L))',
      ],
      slides: [
        {
          id: 'ir04-unstructured-search-incidence',
          title: 'The Unstructured Search Problem: Incidence Matrix vs. Postings Lists',
          subtitle:
            'Information Retrieval (IR) replaces O(N · L) linear byte scans and massive sparse bit matrices with sorted Document Identifier (docID) postings lists',
          tag: 'Concept · IR Foundations',
          fragments: 2,
          takeaway:
            'A Term-Document Incidence Matrix wastes 99.9%+ of RAM on zeros; an Inverted Index stores only non-zero entries as sorted docID postings lists keyed by a sorted dictionary.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <IncidenceVsInvertedSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Linear Scan (grep) Fails</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Scanning <MathFormula tex="N = 10^6" /> documents of average length <MathFormula tex="L = 4" /> KB
                      reads 4 GB per query—taking seconds even at memory bandwidth, and incapable of flexible Boolean
                      proximity or ranked scoring.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Dictionary + Postings Compression
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Indexing maps each vocabulary term <MathFormula tex="t \in V" /> to its{' '}
                      <strong>Document Frequency (df)</strong> and a sorted list of matching{' '}
                      <strong>Document Identifiers (docIDs)</strong>, shrinking 62.5 GB of sparse bits to ~300 MB of
                      gap-encoded integers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every modern search engine begins with the same trade-off: spend offline CPU time once during{' '}
                <em>indexing</em> so online queries execute in milliseconds without scanning documents sequentially.
              </p>
              <ul>
                <li>
                  <strong>Incidence Matrix (<MathFormula tex="|V| \times N" />):</strong> With 500,000 unique terms and
                  1,000,000 documents, a dense bit matrix requires <MathFormula tex="5 \times 10^{11}" /> bits (~62.5 GB),
                  where the average row has fewer than 0.1% ones.
                </li>
                <li>
                  <strong>Inverted Index:</strong> Stores only the non-zero positions! The{' '}
                  <strong>Dictionary</strong> (sorted array, B-tree, or Finite-State Transducer in memory) stores{' '}
                  <code>term -&gt; (df, postings_ptr)</code>, while disk/RAM holds the sorted <code>docID</code> arrays.
                </li>
              </ul>
            </>
          ),
          terms: ['Information Retrieval (IR)', 'Term-Document Incidence Matrix', 'Inverted Index & Postings List'],
          references: [
            {
              label: 'Introduction to Information Retrieval (Ch. 1: Boolean Retrieval)',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'ir04-boolean-two-pointer-merge',
          title: 'Worked Boolean AND / OR / NOT: The O(x + y) Two-Pointer Merge',
          subtitle:
            'Because postings lists are strictly sorted by Document Identifier (docID), intersection, union, and difference run in single-pass linear time',
          tag: 'Mechanism · Pointer Merge',
          fragments: 0,
          takeaway:
            'Two-pointer merging advances only the smaller docID cursor on mismatch, finishing A AND B in at most x + y comparisons—while standalone NOT A requires O(N) universe complement.',
          visual: (
            <StateTrace
              title="Worked Two-Pointer Merge: postings(&quot;search&quot;) = [2, 5, 8, 12, 19] AND postings(&quot;engine&quot;) = [1, 5, 12, 14, 19, 25]"
              columns={['Cursor / Variable', 'State', 'Action']}
              steps={[
                {
                  label: 'Init (p1=0, p2=0)',
                  summary: 'Compare docID 2 vs docID 1. Since 1 < 2, advance p2 without touching p1.',
                  state: {
                    'p1 ("search")': 'idx 0 -> docID 2',
                    'p2 ("engine")': 'idx 0 -> docID 1',
                    'Match?': 'No (2 > 1 -> advance p2)',
                    'Output []': '[]',
                  },
                },
                {
                  label: 'Step 2 (p1=0, p2=1)',
                  summary: 'Compare docID 2 vs docID 5. Now 2 < 5, so advance p1.',
                  state: {
                    'p1 ("search")': 'idx 0 -> docID 2',
                    'p2 ("engine")': 'idx 1 -> docID 5',
                    'Match?': 'No (2 < 5 -> advance p1)',
                    'Output []': '[]',
                  },
                },
                {
                  label: 'Step 3 (p1=1, p2=1)',
                  summary: 'Both cursors hit docID 5! Emit 5 and advance BOTH p1 and p2.',
                  status: 'ok',
                  state: {
                    'p1 ("search")': 'idx 1 -> docID 5',
                    'p2 ("engine")': 'idx 1 -> docID 5',
                    'Match?': 'YES (emit 5, p1++, p2++)',
                    'Output []': '[5]',
                  },
                },
                {
                  label: 'Step 4–6 (8, 12)',
                  summary: 'p1=8 < 12 advances to 12; 12 == 12 matches! Emit 12 and advance both.',
                  status: 'ok',
                  state: {
                    'p1 ("search")': 'idx 3 -> docID 12',
                    'p2 ("engine")': 'idx 2 -> docID 12',
                    'Match?': 'YES (emit 12, p1++, p2++)',
                    'Output []': '[5, 12]',
                  },
                },
                {
                  label: 'Step 7–8 (19)',
                  summary: 'p2 skips 14 (< 19) to 19; 19 == 19 matches! p1 hits end of list -> terminate early (25 unvisited).',
                  status: 'ok',
                  state: {
                    'p1 ("search")': 'END (exhausted after 19)',
                    'p2 ("engine")': 'idx 4 -> docID 19 (halts before 25)',
                    'Match?': 'YES (emit 19, terminate)',
                    'Output []': '[5, 12, 19]',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Contrast the three core Boolean operators on sorted lists of lengths <MathFormula tex="x" /> and{' '}
                <MathFormula tex="y" />:
              </p>
              <ul>
                <li>
                  <code>A AND B</code> (intersection): Advance smaller cursor; emit only on equality. Stops immediately
                  when <em>either</em> list ends. Time: <MathFormula tex="O(x + y)" />.
                </li>
                <li>
                  <code>A OR B</code> (union): Emit smaller cursor (or one copy on equality) until <em>both</em> lists
                  end. Time: <MathFormula tex="O(x + y)" />.
                </li>
                <li>
                  <code>A AND NOT B</code> (difference): Emit <code>A[p1]</code> whenever <code>A[p1] &lt; B[p2]</code>
                  , skip equality, advance <code>p2</code> when <code>B[p2] &lt; A[p1]</code>. Time:{' '}
                  <MathFormula tex="O(x + y)" />. Beware standalone <code>NOT B</code>—that must scan all{' '}
                  <MathFormula tex="N" /> corpus docIDs!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ir04-df-ordering-and-skip-pointers',
          title: 'Query Optimization: Ascending df Ordering & sqrt(L) Skip Pointers',
          subtitle:
            'Why intersecting rarest terms first shrinks candidate sets immediately, and how skip pointers bypass dense posting blocks',
          tag: 'Mechanism · Query Optimizer',
          fragments: 2,
          takeaway:
            'Order multi-term Boolean AND queries by ascending Document Frequency (df) so intermediate arrays shrink fast, and attach stride floor(sqrt(L)) skip pointers on immutable postings lists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DfOrderAndSkipSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Ascending df Query Planning</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <code>A AND B AND C</code> with <MathFormula tex="\text{df}(A)=50{,}000" />,{' '}
                      <MathFormula tex="\text{df}(B)=20{,}000" />, <MathFormula tex="\text{df}(C)=120" />, executing{' '}
                      <code>(C AND B) AND A</code> bounds intermediate output to <MathFormula tex="\le 120" /> docs
                      instead of scanning 70,000 postings first!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Stride = sqrt(L) &amp; Immutability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Too-frequent skips bloat memory and pointer checks; too-rare skips barely jump. Stride{' '}
                      <MathFormula tex="\lfloor\sqrt{L}\rfloor" /> balances both—and works cleanly on{' '}
                      <strong>immutable</strong> segments where insertions never shift offsets.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                What about <code>(A OR B) AND C</code>? Estimate union size conservatively as{' '}
                <MathFormula tex="\text{df}(A) + \text{df}(B)" /> and still schedule the smallest branch first.
              </p>
              <Callout kind="production" title="Skip Pointers in Modern Engines">
                Moffat &amp; Zobel (1996) analyzed optimal skip intervals over compressed postings. Modern engines like
                Apache Lucene embed block-level skip tables (or Roaring Bitmap bitsets for dense filters) inside
                immutable write-once segments so skips never get invalidated by concurrent writes.
              </Callout>
            </>
          ),
          terms: ['Document Frequency (df)', 'Skip Pointers (sqrt(L))'],
          references: [
            {
              label: 'Self-Indexing Inverted Files for Fast Text Retrieval',
              authors: 'Moffat, A., & Zobel, J.',
              venue: 'ACM Transactions on Information Systems (TOIS), 14(4), pp. 349–379',
              year: 1996,
            },
          ],
        },
        {
          id: 'ir04-check-boolean-merge',
          title: 'Diagnostic Check: Postings Merge, df Ordering & Skip Pointers',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Ascending df ordering caps intermediate size at min(df), while stride-sqrt(L) skip pointers accelerate asymmetric intersections (|A| << |B|) on immutable postings.',
          visual: (
            <CheckQuestion
              scenario='A query runs "database AND transaction AND lock_free_ring" across 10M docs, with df("database") = 400,000, df("transaction") = 150,000, and df("lock_free_ring") = 45. A postings list of length L = 400,000 uses skip pointers.'
              prompt="Which execution plan minimizes pointer comparisons, and what is the textbook skip-pointer stride for L = 400,000?"
              options={[
                {
                  id: 'a',
                  label: 'Intersect "database" AND "transaction" first; stride = L / 2 = 200,000',
                  detail: 'Merging the two largest lists first scans up to 550,000 postings unnecessarily.',
                },
                {
                  id: 'b',
                  label: 'Start with "lock_free_ring" (df=45) against "transaction", then "database"; stride = sqrt(400,000) ≈ 632',
                  detail: 'Smallest df caps the intermediate list at <= 45 docIDs, letting skip pointers leap over ~632-entry blocks.',
                },
                {
                  id: 'c',
                  label: 'Run NOT("database") complement first; stride = log2(400,000) ≈ 19',
                  detail: 'Standalone NOT scans O(N) universe docIDs, and log2 stride creates excessive skip overhead.',
                },
                {
                  id: 'd',
                  label: 'Query term order does not affect work because O(x + y + z) is identical in all permutations',
                  detail: 'Intermediate candidate sizes change dramatically when |A| << |B| and skip pointers are present.',
                },
              ]}
              correctId="b"
              explanation='Intersecting the rarest term ("lock_free_ring", df=45) first ensures the intermediate list has at most 45 docIDs. With skip pointers spaced every floor(sqrt(400,000)) = 632 entries on the dense lists, each of those 45 targets jumps directly across blocks instead of stepping through all 550,000 entries.'
            />
          ),
          notes: (
            <p>
              Remember: ascending <code>df</code> ordering is the single highest-leverage optimizer for multi-term
              conjunctive queries, and skip pointers turn <MathFormula tex="O(x + y)" /> into sublinear jumping when{' '}
              <MathFormula tex="x \ll y" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'vector-space-model-and-tfidf',
      number: '1.1.2',
      title: 'Bag-of-Words Vector Space Model, Sublinear TF-IDF & L2 Cosine',
      depth: 'mechanism',
      summary:
        'Move from unranked Boolean sets to the Bag-of-Words Vector Space Model (VSM), derive sublinear 1 + log10(tf) dampening and Inverse Document Frequency (idf), prove Euclidean (L2) Cosine length normalization, and bridge to SIMD intersections, SPLADE, and Staff sizing.',
      prerequisites: ['Section 1.1.1 (Inverted Postings & Document Frequency)'],
      terms: [
        'Vector Space Model (VSM)',
        'Bag-of-Words',
        'Term Frequency (tf)',
        'Inverse Document Frequency (idf)',
        'Cosine Similarity (L2 Norm)',
        'SMART Weighting (ltc.lnc)',
        'SPLADE',
      ],
      slides: [
        {
          id: 'ir04-boolean-limits-to-vsm',
          title: 'From Boolean Feast-or-Famine to the Bag-of-Words Vector Space Model',
          subtitle:
            'Representing queries and documents as weighted sparse vectors in R^|V| turns binary set matching into continuous ranked similarity',
          tag: 'Concept -> Mechanism · VSM',
          fragments: 2,
          takeaway:
            'The Vector Space Model (Salton et al. 1975) embeds documents and queries into a |V|-dimensional term space so partial matches receive ranked continuous scores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BooleanVsVsmSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Bag-of-Words Assumption</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every unique vocabulary term <MathFormula tex="t \in V" /> becomes an orthogonal axis. A document
                      keeps only <em>which</em> words appear and their weights—discarding word order (hence{' '}
                      <code>&quot;dog bites man&quot;</code> = <code>&quot;man bites dog&quot;</code> in pure Bag-of-Words).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Ranked Proximity Over Binary Gates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of throwing away a document missing 1 of 4 query terms, VSM computes the angle{' '}
                      <MathFormula tex="\theta(\vec{q}, \vec{d})" />—so strong matches on rare terms still rank high.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Salton, Wong &amp; Yang (1975) formalized the <strong>Vector Space Model (VSM)</strong> for the{' '}
              <strong>System for the Mechanical Analysis and Retrieval of Text (SMART)</strong>. Even modern dense neural
              encoders inherit this geometric idea—replacing sparse term axes with learned latent dimensions.
            </p>
          ),
          terms: ['Vector Space Model (VSM)', 'Bag-of-Words'],
          references: [
            {
              label: 'A Vector Space Model for Automatic Indexing',
              authors: 'Salton, G., Wong, A., & Yang, C. S.',
              venue: 'Communications of the ACM, 18(11), pp. 613–620',
              year: 1975,
            },
          ],
        },
        {
          id: 'ir04-tf-idf-sublinear-weighting',
          title: 'Term Frequency (tf), Sublinear Dampening & Inverse Document Frequency (idf)',
          subtitle:
            'Two orthogonal signals: local term repetition (with logarithmic diminishing returns) multiplied by global collection rarity',
          tag: 'Mechanism · Term Weighting',
          fragments: 2,
          takeaway:
            'Sublinear tf (1 + log10 tf) stops 100x keyword spam from scoring 100x higher, while idf = log10(N / df) suppresses common words like "the" in favor of discriminative rare terms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Worked Sublinear TF & IDF Weights (Corpus N = 1,000,000 Documents)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'tf=1 ("the", df=990,000)',
                    sublabel: 'weighted tf (wf)=1.0 x idf=0.0044',
                    value: 0.0044,
                    displayValue: '0.004 (stopword noise)',
                    tone: 'danger',
                  },
                  {
                    label: 'tf=1 ("index", df=10,000)',
                    sublabel: 'wf=1.0 x idf=2.00',
                    value: 2.0,
                    displayValue: '2.00 (moderate term)',
                    tone: 'accent',
                  },
                  {
                    label: 'tf=1 ("skip", df=100)',
                    sublabel: 'wf=1.0 x idf=4.00',
                    value: 4.0,
                    displayValue: '4.00 (rare discriminator)',
                    tone: 'ok',
                  },
                  {
                    label: 'tf=100 ("skip", sublinear)',
                    sublabel: 'wf=(1+log10(100))=3.0 x idf=4.00',
                    value: 12.0,
                    displayValue: '12.00 (3x not 100x!)',
                    tone: 'teal',
                  },
                ]}
                footnote="Note: under raw linear tf, tf=100 on 'skip' would jump to 400.0 instead of 12.0."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Sublinear Term Frequency (tf)</div>
                    <MathFormula
                      tex="\text{wf}_{t,d} = \begin{cases} 1 + \log_{10}(\text{tf}_{t,d}) & \text{if } \text{tf}_{t,d} &gt; 0 \\ 0 & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Seeing a word 10 times instead of 1 time does <em>not</em> make a document 10x more relevant:
                      sublinear dampening maps <MathFormula tex="1 \to 1.0,\; 10 \to 2.0,\; 100 \to 3.0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Inverse Document Frequency (idf)
                    </div>
                    <MathFormula
                      tex="\text{idf}_t = \log_{10}\!\left(\frac{N}{\text{df}_t}\right), \quad w_{t,d} = \text{wf}_{t,d} \cdot \text{idf}_t"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unlike Collection Frequency (total occurrences), <code>df_t</code> counts distinct documents
                      containing <MathFormula tex="t" />—so one spam doc repeating a word 5,000 times never distorts{' '}
                      <code>idf_t</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Karen Sparck Jones (1972) introduced Inverse Document Frequency (<code>idf</code>) empirically to weight
              term specificity. Notice the crucial distinction: always use <strong>Document Frequency (df)</strong>{' '}
              rather than total Collection Frequency (cf) in <code>idf</code>, because one repetitive document can spike
              cf without making the term common across the corpus.
            </p>
          ),
          terms: ['Term Frequency (tf)', 'Inverse Document Frequency (idf)'],
          references: [
            {
              label: 'A Statistical Interpretation of Term Specificity and Its Application in Retrieval',
              authors: 'Sparck Jones, K.',
              venue: 'Journal of Documentation, 28(1), pp. 11–21',
              year: 1972,
            },
          ],
        },
        {
          id: 'ir04-cosine-l2-derivation',
          title: 'Cosine Similarity & Euclidean (L2) Length Normalization',
          subtitle:
            'Why raw dot products reward copy-pasted verbosity, and how dividing by L2 vector norms isolates topical direction',
          tag: 'Formal Derivation · Cosine',
          fragments: 0,
          takeaway:
            'Dividing every document vector by its Euclidean (L2) norm ||d||_2 guarantees Cosine Similarity lies in [0, 1] and stays invariant when a document is concatenated with itself.',
          visual: (
            <Derivation
              title="Deriving L2-Normalized TF-IDF Cosine Similarity (SMART ltc.lnc — System for the Mechanical Analysis and Retrieval of Text)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Raw Dot Product Bias Toward Long Documents',
                  tex: '\\text{score}_{\\text{dot}}(\\vec{q}, \\vec{d}) = \\sum_{t \\in q \\cap d} w_{t,q} \\cdot w_{t,d} \\implies \\vec{q} \\cdot (2\\vec{d}) = 2(\\vec{q} \\cdot \\vec{d})',
                  note: 'Duplicating a document doubles every raw weight (or inflates norm via extra words), rewarding length instead of focus.',
                },
                {
                  label: 'Euclidean (L2) Vector Norm',
                  tex: '\\|\\vec{d}\\|_2 = \\sqrt{\\sum_{t \\in d} w_{t,d}^2}, \\qquad \\hat{d} = \\frac{\\vec{d}}{\\|\\vec{d}\\|_2}',
                  note: 'Projecting d onto the unit hypersphere cancels pure length scaling: ||2d / ||2d||_2||_2 = 1.',
                },
                {
                  label: 'Cosine Similarity Formula',
                  tex: '\\cos(\\theta) = \\frac{\\vec{q} \\cdot \\vec{d}}{\\|\\vec{q}\\|_2 \\|\\vec{d}\\|_2} = \\sum_{t \\in q \\cap d} \\hat{q}_t \\cdot \\hat{d}_t \\in [0, 1]',
                  note: 'Since TF-IDF weights are non-negative, cos(theta) = 1 means identical term proportions and 0 means disjoint vocabularies.',
                },
                {
                  label: 'SMART ltc.lnc Optimization (Query-Only IDF)',
                  tex: 'w_{t,d}^{\\text{lnc}} = \\frac{1 + \\log_{10}(\\text{tf}_{t,d})}{\\|\\vec{d}\\|_2}, \\qquad w_{t,q}^{\\text{ltc}} = \\frac{(1 + \\log_{10}\\text{tf}_{t,q})\\cdot \\text{idf}_t}{\\|\\vec{q}\\|_2}',
                  note: 'Applying idf only on the query avoids recomputing millions of stored document L2 norms as N grows!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <code>ltc.lnc</code> (query: <strong>l</strong>ogarithmic tf, <strong>t</strong>f-idf,{' '}
                <strong>c</strong>osine; doc: <strong>l</strong>ogarithmic tf, <strong>n</strong>o idf,{' '}
                <strong>c</strong>osine) is so practical in production:
              </p>
              <ul>
                <li>
                  Document norms <MathFormula tex="\|\vec{d}\|_2" /> depend <em>only</em> on terms inside document{' '}
                  <MathFormula tex="d" /> and can be precomputed once at index time!
                </li>
                <li>
                  Query-time cosine scoring only iterates over terms in <MathFormula tex="q \cap d" />—no need to touch
                  all <MathFormula tex="|V|" /> dimensions.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why L2 Cosine Still Over-Penalizes Multi-Topic Long Docs">
                While L2 normalization eliminates duplication bias, a 10-page manual covering 5 unrelated topics accumulates
                a large <MathFormula tex="\|\vec{d}\|_2" /> from its other sections, slightly hurting its cosine score on
                any single topic. Pivoted length normalization and <strong>Okapi BM25</strong> fix this!
              </Callout>
            </>
          ),
          terms: ['Cosine Similarity (L2 Norm)', 'SMART Weighting (ltc.lnc)'],
        },
        {
          id: 'ir04-vsm-internals-sota-staff',
          title: 'Internals, 2024–2026 SOTA & Staff Sizing: SIMD Intersections, SPLADE & Shard Skew',
          subtitle:
            'How inverted index engines execute sparse dot products via Single Instruction, Multiple Data (SIMD), learn Sparse Lexical and Expansion Model (SPLADE) weights, and size RAM/shard fleets',
          tag: 'Internals · SOTA · Staff Ops',
          fragments: 3,
          takeaway:
            'Production engines pair galloping/SIMD postings intersections and quantized L2 norms with learned sparse neural weights (SPLADE) while guarding against shard-local df skew.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Hardware &amp; Engine Internals</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When <MathFormula tex="|A| \ll |B|" />, engines swap linear merge for{' '}
                    <strong>galloping (exponential) search</strong> (<MathFormula tex="O(|A| \log(|B|/|A|))" />),
                    execute branchless <strong>Single Instruction, Multiple Data (SIMD)</strong> sorted block merges
                    (AVX2/NEON), and pack <MathFormula tex="\|\vec{d}\|_2" /> into 1-byte Lucene norms.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. 2024–2026 SOTA: Learned Sparse (SPLADE)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Sparse Lexical and Expansion Model (SPLADE)</strong> (Formal et al. 2021; widespread in
                    2024–2026 hybrid search) uses a transformer to emit sparse positive weights + synonym expansions
                    directly into standard inverted postings—preserving exact-match precision with semantic recall!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    3. Staff Sizing &amp; Shard df Skew
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Sizing:</strong> <MathFormula tex="10^8" /> docs <MathFormula tex="\times 300" /> unique
                    terms <MathFormula tex="= 3\cdot 10^{10}" /> postings (<MathFormula tex="\sim 60" /> GB compressed at
                    2 B/posting). <strong>Trap:</strong> Sharding unevenly skews local <code>df</code> unless the
                    coordinator merges global term stats first!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Three Staff-level takeaways bridging classic VSM to modern systems:
              </p>
              <ul>
                <li>
                  <strong>Galloping + SIMD:</strong> For skewed intersections (100 vs 10,000,000 postings), exponential
                  probes (<MathFormula tex="2^0, 2^1, 2^2, \dots" />) followed by binary search beat linear scans, and
                  block-aligned SIMD instructions compare 8–16 <code>docID</code>s per cycle.
                </li>
                <li>
                  <strong>SPLADE in Inverted Indexes:</strong> Unlike dense bi-encoders that need Hierarchical Navigable Small
                  World (HNSW) RAM proximity graphs (multi-layer vector indexes covered in Chapter 8), SPLADE vectors are
                  ~99% zero—so they run inside Lucene/Qdrant sparse postings using the exact same dot-product accumulation!
                </li>
                <li>
                  <strong>Shard-Local df Skew:</strong> If Shard 1 has 90% of documents about <code>&quot;kubernetes&quot;</code>{' '}
                  and Shard 2 has 1%, Shard 1 computes tiny local <code>idf</code> while Shard 2 assigns huge local{' '}
                  <code>idf</code>—causing worse hits on Shard 2 to outrank better hits on Shard 1!
                </li>
              </ul>
            </>
          ),
          terms: ['SPLADE'],
          references: [
            {
              label: 'SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking',
              authors: 'Formal, T., Piwowarski, B., & Clinchant, S.',
              venue: 'Proceedings of the 44th ACM SIGIR, pp. 2288–2292',
              year: 2021,
            },
            {
              label: 'Introduction to Information Retrieval (Ch. 6: Scoring, Term Weighting & the Vector Space Model)',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'ir04-check-tfidf-cosine',
          title: 'Diagnostic Check: Sublinear TF-IDF, IDF & L2 Cosine',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'Sublinear 1+log10(tf) caps repetition gain, idf prioritizes rare query terms via N/df, and L2 normalization prevents verbose documents from winning via sheer length.',
          visual: (
            <CheckQuestion
              scenario='In a 10,000-doc corpus, query "raft consensus" has df("raft") = 10 and df("consensus") = 1,000. Doc X is a concise 2-term note ("raft consensus"). Doc Y repeats "consensus" 1,000 times alongside 50 unrelated words and mentions "raft" 0 times.'
              prompt="Under SMART ltc.lnc (sublinear 1+log10(tf) + query idf + L2 cosine), why does Doc X outrank Doc Y—and what breaks if you remove BOTH sublinear tf and L2 normalization?"
              options={[
                {
                  id: 'a',
                  label: 'Doc Y wins ltc.lnc because 1+log10(1000) = 4.0 beats idf("raft") = 3.0; removing L2 changes nothing',
                  detail: 'Look at ||d_Y||_2 (diluted by 50 extra words) and compare idf("raft")=3.0 vs idf("consensus")=1.0.',
                },
                {
                  id: 'b',
                  label: 'idf("consensus") > idf("raft") because higher df produces larger log10(N/df)',
                  detail: 'idf = log10(N/df) is strictly decreasing in df: rarer terms have higher idf.',
                },
                {
                  id: 'c',
                  label: 'Both documents score 0.0 under ltc.lnc because Boolean AND requires every query term',
                  detail: 'VSM Cosine scores partial matches continuously; missing one term only zeros that coordinate.',
                },
                {
                  id: 'd',
                  label: 'Doc X wins ltc.lnc via high idf("raft")=3.0 and compact ||d_X||_2=sqrt(2); raw dot lets Doc Y win 1,000 to 4',
                  detail: 'Without sublinear dampening and L2 division, 1,000x raw repetition overwhelms missing "raft".',
                },
              ]}
              correctId="d"
              explanation='With N=10,000, idf("raft") = log10(10,000/10) = 3.0 while idf("consensus") = log10(10,000/1,000) = 1.0. Under raw dot product, Doc Y scores 1,000 * 1.0 = 1,000 vs Doc X scoring 1*3.0 + 1*1.0 = 4.0! Under SMART ltc.lnc, Doc Y gets dampened to 1+log10(1,000)=4.0 and divided by ||d_Y||_2 = sqrt(16 + 50) ≈ 8.12, giving ~0.156 cosine—far below Doc X (~0.894).'
            />
          ),
          notes: (
            <p>
              This exact calculation is why unnormalized raw TF-IDF dot product is vulnerable to SEO keyword stuffing, and
              why sublinear TF + L2 Cosine (or BM25 saturation in Chapter 3) is mandatory in real retrieval.
            </p>
          ),
        },
      ],
    },
  ],
};
