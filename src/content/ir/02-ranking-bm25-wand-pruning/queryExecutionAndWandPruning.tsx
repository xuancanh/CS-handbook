import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { Bm25WandPruningLab } from './labs/Bm25WandPruningLab';

function TaatVsDaatSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Architectural comparison of Term-at-a-Time (TAAT) dense accumulator array versus Document-at-a-Time (DAAT) synchronized cursors and top-K min-heap"
    >
      <defs>
        <marker id="ir-td-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="ir-td-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: TAAT */}
      <rect x="12" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        A. Term-at-a-Time (TAAT): Sequential List Scan
      </text>
      <text x="28" y="52" fontSize="10" fill="var(--text-muted)">
        Scans one posting list fully before starting the next term
      </text>

      <rect x="28" y="66" width="160" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="108" y="84" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        List &quot;rust&quot; [1, 4, 9...]
      </text>
      <rect x="28" y="102" width="160" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="108" y="120" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        List &quot;async&quot; [2, 4, 7...]
      </text>

      <line x1="190" y1="80" x2="226" y2="96" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#ir-td-warn)" />
      <line x1="190" y1="116" x2="226" y2="104" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#ir-td-warn)" />

      <rect x="232" y="66" width="162" height="72" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="313" y="86" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Accumulator[N]
      </text>
      <text x="313" y="104" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        acc[docID] += score(t)
      </text>
      <text x="313" y="122" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Size O(N) per query!
      </text>

      <rect x="28" y="154" width="366" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="211" y="174" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Memory Cliff: 100M docs x 4B = 400 MB per query
      </text>
      <text x="211" y="192" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Random writes blow Level-3 (L3) CPU cache &amp; limit concurrency
      </text>

      {/* Right: DAAT */}
      <rect x="430" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="446" y="34" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Document-at-a-Time (DAAT): Synchronized Cursors
      </text>
      <text x="446" y="52" fontSize="10" fill="var(--text-muted)">
        Finishes scoring docID d across ALL terms before moving to d&apos;
      </text>

      <rect x="446" y="66" width="166" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="529" y="84" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        c₀(&quot;rust&quot;) @ doc 4
      </text>
      <rect x="446" y="102" width="166" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="529" y="120" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        c₁(&quot;async&quot;) @ doc 4
      </text>

      <line x1="614" y1="80" x2="646" y2="96" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir-td-ok)" />
      <line x1="614" y1="116" x2="646" y2="104" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir-td-ok)" />

      <rect x="652" y="66" width="160" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="732" y="86" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Top-K Min-Heap
      </text>
      <text x="732" y="104" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        θ = heap.min_score
      </text>
      <text x="732" y="122" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Size O(K + |Q|) ≈ 4 KB!
      </text>

      <rect x="446" y="154" width="366" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="174" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Live Threshold θ Unlocks Dynamic Pruning!
      </text>
      <text x="629" y="192" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Because total score of d is known immediately, θ grows early
      </text>
    </svg>
  );
}

function BmwBlockSkippingSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Block-Max WAND architecture showing how per-block upper bounds in skip metadata avoid decompressing Frame-of-Reference blocks poisoned by a distant outlier"
    >
      <defs>
        <marker id="ir-bmw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Block-Max WAND (BMW): Two-Level Bounds Aligned With 128-Doc Compression Blocks
      </text>

      {/* Term A */}
      <rect x="26" y="54" width="124" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="88" y="74" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Term &quot;bm25&quot;
      </text>
      <text x="88" y="91" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Global U = 3.2
      </text>

      <rect x="170" y="54" width="194" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 3" />
      <text x="267" y="73" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Block 0 [0..127] · bMax=1.8
      </text>
      <text x="267" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SKIPPED (0 FOR ints decoded)
      </text>

      <rect x="386" y="54" width="194" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 3" />
      <text x="483" y="73" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Block 1 [128..255] · bMax=1.8
      </text>
      <text x="483" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        bMax sum 4.2 ≤ θ=5.0 → SKIP!
      </text>

      <rect x="602" y="54" width="208" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="706" y="73" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Block 2 [256..383] · bMax=3.2!
      </text>
      <text x="706" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Outlier doc here → decode only B2
      </text>

      {/* Edge-label pill placed cleanly BELOW Term A blocks, clear of Term B */}
      <path d="M 483 102 Q 594 126 698 102" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ir-bmw-arr)" />
      <rect x="394" y="114" width="268" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="528" y="128" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Shallow skip check: 1.8 + 2.4 = 4.2 ≤ θ=5.0
      </text>

      {/* Term B */}
      <rect x="26" y="148" width="124" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="88" y="168" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Term &quot;pruning&quot;
      </text>
      <text x="88" y="185" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Global U = 4.6
      </text>

      <rect x="170" y="148" width="194" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 3" />
      <text x="267" y="167" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Block 0 [0..127] · bMax=2.1
      </text>
      <text x="267" y="184" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SKIPPED
      </text>

      <rect x="386" y="148" width="194" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 3" />
      <text x="483" y="167" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Block 1 [128..255] · bMax=2.4
      </text>
      <text x="483" y="184" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SKIPPED (zero TF decode!)
      </text>

      <rect x="602" y="148" width="208" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="706" y="167" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Block 2 [256..383] · bMax=4.6!
      </text>
      <text x="706" y="184" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        bMax sum 7.8 &gt; θ → DECODE!
      </text>

      <text x="420" y="222" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        WAND sees global U = 3.2 + 4.6 = 7.8 everywhere; BMW reads local blockMax in skip metadata and skips B1 cleanly!
      </text>
    </svg>
  );
}

function SotaPruningRegimesSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Production dynamic pruning regimes comparing MaxScore, Block-Max WAND, and Variable-Size Block-Max WAND across query length and top-K depth"
    >
      <rect x="12" y="10" width="816" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Production Dynamic Pruning Regimes: Choosing the Right Scorer
      </text>

      {/* Card 1 */}
      <rect x="28" y="52" width="250" height="140" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="44" y="74" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2–5 Terms, Small K (10–100)
      </text>
      <text x="44" y="94" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Winner: BMW / VBMW
      </text>
      <text x="44" y="114" fontSize="9.8" fill="var(--text-secondary)">
        Few cursors -&gt; cheap sorting
      </text>
      <text x="44" y="132" fontSize="9.8" fill="var(--text-secondary)">
        Tight blockMax skips 80–95%
      </text>
      <text x="44" y="150" fontSize="9.8" fill="var(--text-secondary)">
        VBMW isolates outliers in
      </text>
      <text x="44" y="166" fontSize="9.8" fill="var(--text-secondary)">
        variable-sized blocks (2017)
      </text>

      {/* Card 2 */}
      <rect x="295" y="52" width="250" height="140" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="311" y="74" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        6–20+ Terms (Long Queries)
      </text>
      <text x="311" y="94" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Winner: Block-Max MaxScore
      </text>
      <text x="311" y="114" fontSize="9.8" fill="var(--text-secondary)">
        WAND re-sorts all |Q| cursors
      </text>
      <text x="311" y="132" fontSize="9.8" fill="var(--text-secondary)">
        every doc step! MaxScore
      </text>
      <text x="311" y="150" fontSize="9.8" fill="var(--text-secondary)">
        splits essential vs non-essential
      </text>
      <text x="311" y="166" fontSize="9.8" fill="var(--text-secondary)">
        terms once per θ jump (Lucene!)
      </text>

      {/* Card 3 */}
      <rect x="562" y="52" width="250" height="140" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="578" y="74" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Deep Pagination (K ≥ 10,000)
      </text>
      <text x="578" y="94" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cliff: Pruning Collapses!
      </text>
      <text x="578" y="114" fontSize="9.8" fill="var(--text-secondary)">
        Heap stays tiny (θ ≈ 0) until
      </text>
      <text x="578" y="132" fontSize="9.8" fill="var(--text-secondary)">
        10,000 docs collected; p99
      </text>
      <text x="578" y="150" fontSize="9.8" fill="var(--text-secondary)">
        spikes 10x back to full DAAT
      </text>
      <text x="578" y="166" fontSize="9.8" fill="var(--text-secondary)">
        Fix: search_after / cap K
      </text>
    </svg>
  );
}

const WAND_PYTHON_CODE = `def wand_top_k(cursors, k: int):
    heap = []  # min-heap of (score, doc_id), threshold theta = heap[0][0]
    theta = 0.0

    while True:
        # 1. Remove exhausted cursors and sort remaining by current docID
        cursors = [c for c in cursors if not c.done()]
        if not cursors:
            break
        cursors.sort(key=lambda c: c.doc_id)

        # 2. Find smallest pivot index p where prefix sum of global U_t > theta
        ub_sum, pivot_idx = 0.0, -1
        for i, c in enumerate(cursors):
            ub_sum += c.upper_bound
            if ub_sum > theta:
                pivot_idx = i
                break
        if pivot_idx == -1:
            break  # Remaining docs cannot beat theta -> safe early termination!

        d_pivot = cursors[pivot_idx].doc_id

        # 3. Check if cursor[0] is already aligned at d_pivot
        if cursors[0].doc_id == d_pivot:
            score = 0.0
            for c in cursors:
                if c.doc_id == d_pivot:
                    score += c.bm25_score()
                    c.next_doc()
            if len(heap) < k or score > theta:
                push_top_k(heap, k, (score, d_pivot))
                theta = heap[0][0] if len(heap) == k else 0.0
        else:
            # 4. Safe skip! Advance an earlier cursor i < pivot_idx straight to d_pivot
            victim = max(cursors[:pivot_idx], key=lambda c: c.upper_bound)
            victim.advance(d_pivot)  # nextGEQ(d_pivot) via Roaring/skip list`;

export const queryExecutionAndWandPruningTopic: Topic = {
  id: 'query-execution-and-dynamic-pruning',
  number: '3.2',
  title: 'Top-K Query Execution: TAAT, DAAT & Block-Max WAND',
  summary:
    'Compare Term-at-a-Time (TAAT) accumulator memory cliffs against Document-at-a-Time (DAAT) heap traversal, prove WAND (Weak AND) and Block-Max WAND (BMW) rank-safe pruning, explore Variable-Size BMW (VBMW) & Lucene Impacts, and test predictions in Bm25WandPruningLab.',
  status: 'ready',
  sections: [
    {
      id: 'taat-vs-daat-execution-models',
      number: '3.2.1',
      title: 'Term-at-a-Time (TAAT) vs. Document-at-a-Time (DAAT)',
      depth: 'mechanism',
      summary:
        'Contrast sequential TAAT accumulator scanning with synchronized DAAT min-heap traversal, quantify per-query RAM cliffs at 100M documents, and trace multi-term DAAT cursor stepping.',
      prerequisites: [
        'Topic 3.1 (Okapi BM25 non-negative per-term scoring)',
        'Chapter 2 (FOR/PFOR-DELTA posting blocks and skip pointers)',
      ],
      terms: [
        'Term-at-a-Time (TAAT)',
        'Document-at-a-Time (DAAT)',
        'Accumulator Table',
        'Top-K Min-Heap',
      ],
      slides: [
        {
          id: 'taat-vs-daat-architecture',
          title: 'Top-K Disjunctive Scoring: TAAT vs. DAAT Execution',
          subtitle: 'Two opposite traversal orders over the exact same compressed posting lists',
          tag: 'Mechanism · Execution Models',
          fragments: 2,
          takeaway:
            'Term-at-a-Time (TAAT) optimizes sequential list streaming at the cost of O(N) accumulator Random-Access Memory (RAM); Document-at-a-Time (DAAT) keeps O(K + |Q|) RAM and unlocks live score thresholds θ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TaatVsDaatSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. TAAT: Sequential Reads, Random Accumulator Writes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Term-at-a-Time (TAAT)</strong> reads posting list 0 start-to-finish, writing partial BM25
                      scores into an <MathFormula tex="N" />-element accumulator array <code>acc[docID]</code>, then list
                      1, etc. You do not know any document&apos;s final score until the <em>very last</em> term
                      finishes—so top-<MathFormula tex="K" /> pruning cannot start early!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. DAAT: Synchronized Cursors &amp; Tiny Top-K Heap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Document-at-a-Time (DAAT)</strong> opens one cursor per query term (<MathFormula tex="|Q|" />{' '}
                      cursors), always scoring the lowest <code>docID</code> first. Once <MathFormula tex="K" /> candidates
                      fill the min-heap, its lowest score <MathFormula tex="\theta" /> becomes a live pruning
                      threshold!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two traversal flows side by side in the diagram above—both touch the exact same posting
                lists, yet their memory and pruning behavior are opposites:
              </p>
              <ul>
                <li>
                  <strong>Panel A (TAAT — Horizontal Scan):</strong> Reads <code>List &quot;rust&quot;</code> completely
                  first, scattering partial scores into <code>Accumulator[N]</code> (size <MathFormula tex="O(N)" /> for{' '}
                  <MathFormula tex="N" /> corpus docs), then reads <code>List &quot;async&quot;</code>. TAAT helped
                  1990s spinning Hard Disk Drives (HDDs) avoid disk seeks, yet on modern SSDs/RAM it cannot maintain a
                  live top-<MathFormula tex="K" /> threshold <MathFormula tex="\theta" />.
                </li>
                <li>
                  <strong>Panel B (DAAT — Vertical Sweep):</strong> Advances one cursor per query term in lockstep by{' '}
                  <code>docID</code>. Whenever all matching cursors hit <code>doc 4</code>, we finish{' '}
                  <code>doc 4</code>&apos;s complete score immediately and push it into an <MathFormula tex="O(K)" />{' '}
                  min-heap—raising <MathFormula tex="\theta" /> right away!
                </li>
              </ul>
            </>
          ),
          terms: ['Term-at-a-Time (TAAT)', 'Document-at-a-Time (DAAT)', 'Top-K Min-Heap'],
          references: [
            {
              label: 'Query Evaluation: Strategies and Optimizations',
              authors: 'Turtle, H. & Flood, J.',
              venue: 'Information Processing & Management, 31(6), pp. 831–850',
              year: 1995,
            },
          ],
        },
        {
          id: 'taat-accumulator-memory-cliffs',
          title: 'The TAAT Accumulator Memory Cliff at Web & Shard Scale',
          subtitle: 'Why per-query O(N) accumulators thrash Level-3 (L3) CPU caches and cap concurrency',
          tag: 'Mechanism · Memory Cost Model',
          fragments: 2,
          takeaway:
            'On a 100M-document shard, a dense float32 TAAT accumulator needs 400 MB per concurrent query thread—blowing L3 cache and risking Out of Memory (OOM) under 500 Queries Per Second (QPS).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Per-Query Scoring State RAM Footprint (100M-Doc Shard, K = 20, |Q| = 4)"
                defaultScale="log"
                items={[
                  {
                    label: 'TAAT Dense float32[100M]',
                    sublabel: 'Random writes across 400 MB array',
                    value: 409_600,
                    displayValue: '400 MB / query',
                    tone: 'danger',
                  },
                  {
                    label: 'TAAT Sparse Hash Map (1M hits)',
                    sublabel: 'Hash probe overhead + resize spikes',
                    value: 24_576,
                    displayValue: '~24 MB / query',
                    tone: 'warn',
                  },
                  {
                    label: 'DAAT Cursors + Top-20 Heap',
                    sublabel: 'Fits entirely inside L1 CPU cache (32 KB)!',
                    value: 4,
                    displayValue: '~4 KB / query',
                    tone: 'ok',
                  },
                ]}
                footnote="Logarithmic scale: DAAT reduces per-query mutable state by ~100,000x compared to dense TAAT."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. L3 Cache Thrashing &amp; Zero-Fill Cost
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Server Level-3 (L3) Central Processing Unit (CPU) caches hold 32–256 MB shared across all cores.
                      Clearing or scattering writes into a 400 MB array per query causes constant main-memory misses and
                      stalls sibling threads at high <strong>Queries Per Second (QPS)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why DAAT Scales With Concurrency
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>DAAT</strong> allocates only 4 KB per query (block decompression buffers + a{' '}
                      <code>K</code>-element min-heap). Even 256 concurrent worker threads consume ~1 MB total mutable
                      scratch space, staying completely inside L1/L2 cache!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the logarithmic bar chart above—the gap between dense TAAT (<code>400 MB/query</code>) and DAAT
                (<code>~4 KB/query</code>) is a staggering <strong>100,000×</strong> reduction in mutable per-query RAM:
              </p>
              <ul>
                <li>
                  <strong>Why TAAT Hurts Multi-Core Throughput:</strong> Even if a 100M-doc shard has spare RAM, zeroing
                  and randomly updating a 400 MB array per query blows through the CPU&apos;s shared Level-3 (L3) cache
                  (32–256 MB), forcing sibling query threads to wait on main-memory stalls.
                </li>
                <li>
                  <strong>Why DAAT Fits L1 Cache:</strong> A 20-item min-heap plus 4 small 128-int block buffers occupy
                  roughly 4 KB—staying completely inside each CPU core&apos;s private 32 KB L1 data cache even at 500+
                  Queries Per Second (QPS)! (Sparse hash maps or dirty-page clearing shrink TAAT to ~24 MB, yet still
                  lack DAAT&apos;s live threshold <MathFormula tex="\theta" />.)
                </li>
              </ul>
            </>
          ),
          terms: ['Accumulator Table'],
        },
        {
          id: 'daat-cursor-state-trace',
          title: 'Tracing DAAT Multi-Cursor Evaluation & Top-K Heap Updates',
          subtitle: 'Step through how synchronized docID cursors merge posting lists in O(K + |Q|) memory',
          tag: 'Mechanism · State Trace',
          fragments: 0,
          takeaway:
            'Exhaustive DAAT always pulls the minimum docID across term cursors, sums every matching term’s BM25 score on the spot, and keeps only top-K candidates in a min-heap.',
          visual: (
            <StateTrace
              title='DAAT Trace: Query ["vector", "index"], K = 2'
              columns={['Runtime Component', 'State Value', 'Transition']}
              steps={[
                {
                  label: 'Init Cursors',
                  summary: 'Open posting cursors at first docID of each list; top-2 min-heap is empty (theta = 0.0).',
                  state: {
                    'Cursor["vector"]': 'docID=10 (score 2.1)',
                    'Cursor["index"]': 'docID=10 (score 1.4)',
                    'Next min docID': '10 (both match!)',
                    'Top-2 Min-Heap': '[] (theta = 0.0)',
                  },
                },
                {
                  label: 'Score docID=10',
                  summary: 'Both cursors sit at docID 10 -> score = 2.1 + 1.4 = 3.5; advance both cursors.',
                  status: 'ok',
                  state: {
                    'Cursor["vector"]': 'docID=14 (score 1.9)',
                    'Cursor["index"]': 'docID=22 (score 1.8)',
                    'Next min docID': '14 ("vector" only)',
                    'Top-2 Min-Heap': '[(10, 3.5)] (theta = 0.0)',
                  },
                },
                {
                  label: 'Score docID=14',
                  summary: 'Only "vector" matches docID 14 -> score = 1.9. Heap reaches K=2, raising theta to 1.9!',
                  state: {
                    'Cursor["vector"]': 'docID=35 (score 2.8)',
                    'Cursor["index"]': 'docID=22 (score 1.8)',
                    'Next min docID': '22 ("index" only)',
                    'Top-2 Min-Heap': '[(14, 1.9), (10, 3.5)] (theta = 1.9)',
                  },
                },
                {
                  label: 'Exhaustive Waste @ 22',
                  summary: 'Plain DAAT still decodes docID 22 (score 1.8 < theta=1.9) because it lacks upper bounds!',
                  status: 'fault',
                  state: {
                    'Cursor["vector"]': 'docID=35 (score 2.8)',
                    'Cursor["index"]': 'docID=35 (score 2.0)',
                    'Next min docID': '35 (both match!)',
                    'Top-2 Min-Heap': '[(14, 1.9), (10, 3.5)] (theta = 1.9)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk step-by-step through the 4 states of this exhaustive DAAT trace (<MathFormula tex="K = 2" />) to spot
                the exact moment dynamic pruning becomes possible:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–2 (<code>Init → docID=10</code>):</strong> Both cursors start on <code>docID = 10</code>,
                  so we sum both terms (<code>2.1 + 1.4 = 3.5</code>) and insert <code>(10, 3.5)</code> into the heap.
                  Because the heap only holds 1 of <MathFormula tex="K=2" /> entries, threshold{' '}
                  <MathFormula tex="\theta" /> stays <code>0.0</code>.
                </li>
                <li>
                  <strong>Step 3 (<code>docID=14</code>):</strong> Next lowest cursor is <code>&quot;vector&quot;</code>{' '}
                  at <code>14</code> (score <code>1.9</code>). Pushing <code>(14, 1.9)</code> fills the size-2 heap,
                  raising our live bar <MathFormula tex="\theta" /> from <code>0.0</code> to <code>1.9</code>!
                </li>
                <li>
                  <strong>Step 4 (Wasted Decode at <code>docID=22</code>):</strong> Plain exhaustive DAAT still decodes
                  and scores <code>docID = 22</code> (<code>1.8 &lt; 1.9</code>) because it has no upper bound telling it{' '}
                  <code>&quot;index&quot;</code> alone cannot beat <MathFormula tex="\theta = 1.9" />. Next, Section
                  3.2.2 adds WAND and Block-Max WAND to skip those wasted evaluations while keeping 100% identical top-K
                  results!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-taat-vs-daat',
          title: 'Diagnostic Check: TAAT Accumulators vs. DAAT Cursors',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'DAAT shrinks per-query memory from O(N) to O(K + |Q|) and establishes a live top-K threshold θ early, enabling safe upper-bound skipping.',
          visual: (
            <CheckQuestion
              scenario="A search cluster serves 200 concurrent disjunctive queries per shard across 80M documents per shard, returning top K = 20 hits."
              prompt="Why do modern engines like Apache Lucene use Document-at-a-Time (DAAT) instead of Term-at-a-Time (TAAT) dense accumulators?"
              options={[
                {
                  id: 'a',
                  label: 'DAAT bounds RAM at O(K + |Q|) per query and raises live threshold θ early for pruning',
                  detail: 'Tiny heap + cursors stay inside L1/L2 cache instead of allocating 320 MB per query.',
                },
                {
                  id: 'b',
                  label: 'DAAT skips building an inverted index completely and scans raw document text sequentially',
                  detail: 'DAAT operates directly on inverted posting list cursors sorted by docID.',
                },
                {
                  id: 'c',
                  label: 'TAAT cannot compute Okapi BM25 scores because IDF requires sorting documents first',
                  detail: 'TAAT computes exact BM25 sums in acc[docID], just with high RAM and no early pruning.',
                },
                {
                  id: 'd',
                  label: 'DAAT eliminates the need for Roaring Bitmaps or skip lists inside posting list blocks',
                  detail: 'DAAT relies heavily on skip pointers and nextGEQ(d) jumps to advance cursors fast.',
                },
              ]}
              correctId="a"
              explanation="Dense TAAT accumulators on 80M docs cost ~320 MB per active query thread (64 GB across 200 concurrent threads!), thrashing CPU caches and delaying final scores until the last term list ends. DAAT uses O(K + |Q|) scratch memory (~4 KB) and maintains a live top-K threshold θ that powers WAND and BMW pruning."
            />
          ),
          notes: (
            <p>
              With DAAT&apos;s synchronized cursor model and live threshold <MathFormula tex="\theta" /> established, we
              are ready to examine the Weak AND (WAND) and Block-Max WAND (BMW) skipping invariants.
            </p>
          ),
        },
      ],
    },
    {
      id: 'wand-and-block-max-wand-internals',
      number: '3.2.2',
      title: 'WAND (Weak AND) & Block-Max WAND (BMW) Internals',
      depth: 'internals',
      summary:
        'Prove the WAND pivot safety invariant, walk through the exact WAND cursor-sorting and nextGEQ skipping loop, expose the global upper-bound outlier trap, and derive Block-Max WAND (BMW) skip-metadata pruning.',
      prerequisites: [
        'Section 3.2.1 (DAAT synchronized cursors and top-K min-heap threshold θ)',
      ],
      terms: [
        'WAND (Weak AND)',
        'Pivot Document (d_pivot)',
        'Block-Max WAND (BMW)',
        'BlockMax Upper Bound',
      ],
      slides: [
        {
          id: 'wand-pivot-invariant-derivation',
          title: 'WAND (Weak AND): Exact Top-K Pruning via Global Upper Bounds',
          subtitle: 'Proving why skipping every docID below the pivot d_pivot never loses a true top-K hit',
          tag: 'Internals · Pruning Proof',
          fragments: 0,
          takeaway:
            'If sorted cursors satisfy Σ_{i=0..p-1} U_i ≤ θ while Σ_{i=0..p} U_i > θ, NO document with docID < c_p.docID can exceed θ—making nextGEQ(d_pivot) 100% rank-preserving.',
          visual: (
            <Derivation
              title="WAND (Weak AND, Broder et al. 2003) Exact Pruning Proof"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Precompute Per-Term Global Upper Bound U_t',
                  tex: 'U_t = \\max_{d \\in L_t} \\text{BM25}(t, d) \\le \\text{IDF}(t) \\cdot (k_1 + 1)',
                  note: 'Here L_t is term t posting list and U_t is the highest BM25 score term t can ever add to any doc, stored once in the dictionary.',
                },
                {
                  label: 'Step 2 — Sort Active Cursors by Current docID',
                  tex: 'c_0.\\text{docID} \\le c_1.\\text{docID} \\le \\dots \\le c_{m-1}.\\text{docID}',
                  note: 'm = active query term cursors; since each posting list is ascending, any doc d < c_i.docID cannot appear in list c_i.',
                },
                {
                  label: 'Step 3 — Locate Minimal Pivot Index p Against Heap Threshold θ',
                  tex: 'p = \\min \\left\\{ j : \\sum_{i=0}^{j} U_{c_i} > \\theta \\right\\}, \\quad d_{\\text{pivot}} = c_p.\\text{docID}',
                  note: 'θ = current K-th best score in top-K min-heap. By minimality of p, all cursors before p sum to at most θ.',
                },
                {
                  label: 'Step 4 — Soundness Guarantee for Jumping to d_pivot',
                  tex: '\\forall\\, d < d_{\\text{pivot}}: \\; \\text{Score}(d) \\le \\sum_{i:\\, c_i.\\text{docID} \\le d} U_{c_i} \\le \\sum_{i=0}^{p-1} U_{c_i} \\le \\theta',
                  note: 'No skipped doc d < d_pivot can beat θ! Jumping any c_i (i < p) via advance(d_pivot) preserves 100% exact top-K.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step proof above carefully—this is one of the cleanest correctness invariants in systems
                engineering:
              </p>
              <ul>
                <li>
                  <strong>Why the Prefix Sum Bound Holds (Steps 2–4):</strong> Because active cursors are sorted by
                  current <code>docID</code>, any document <MathFormula tex="d &lt; d_{\text{pivot}} = c_p.\text{docID}" />{' '}
                  can <em>only</em> match cursors <MathFormula tex="c_0 \dots c_{p-1}" /> (cursors{' '}
                  <MathFormula tex="p \dots m-1" /> are already past <MathFormula tex="d" />). Even if <MathFormula tex="d" />{' '}
                  matched every single earlier cursor at its maximum possible score <MathFormula tex="U_{c_i}" />, their
                  sum is <MathFormula tex="\le \theta" /> by definition of the minimal pivot <MathFormula tex="p" />!
                </li>
                <li>
                  <strong>Why It&apos;s Called Weak AND (WAND):</strong> Boolean <code>AND</code> demands all{' '}
                  <MathFormula tex="m" /> terms; <code>OR</code> demands 1 term. WAND dynamically demands just enough
                  terms to exceed <MathFormula tex="\theta" />!
                </li>
              </ul>
              <Callout kind="invariant" title="Tie-Breaking Subtlety: Strict &gt; vs. &gt;=">
                If you use <MathFormula tex="\sum_{i=0}^p U_i &gt; \theta" />, documents tied with{' '}
                <MathFormula tex="\theta" /> are skipped (safe if ties aren&apos;t needed, or if tie-breaking by lower{' '}
                <code>docID</code> matters, use <MathFormula tex="\ge \theta" /> when{' '}
                <MathFormula tex="d_{\text{pivot}} &lt; d_{\text{heapMin}}" />).
              </Callout>
            </>
          ),
          terms: ['WAND (Weak AND)', 'Pivot Document (d_pivot)'],
          references: [
            {
              label: 'Efficient Query Evaluation Using a Two-Level Retrieval Process',
              authors: 'Broder, A. Z., Carmel, D., Herscovici, M., Soffer, A., & Zien, J.',
              venue: 'Proceedings of the 12th ACM CIKM, pp. 426–434',
              year: 2003,
            },
          ],
        },
        {
          id: 'wand-code-walkthrough',
          title: 'Inside the WAND Pivot & Advance Loop',
          subtitle: 'Tracing cursor sorting, pivot selection, exact scoring, and nextGEQ skip jumps',
          tag: 'Internals · Algorithm',
          fragments: 0,
          takeaway:
            'When cursor[0].docID < d_pivot, WAND picks an earlier cursor (preferring highest U_t / shortest list) and executes advance(d_pivot) using skip pointers—bypassing intermediate postings.',
          visual: (
            <CodeWalkthrough
              title="Exact WAND Top-K Loop (Python Reference)"
              filename="wand_scorer.py"
              language="python"
              code={WAND_PYTHON_CODE}
              steps={[
                {
                  title: 'Sort Cursors by Current docID',
                  lines: [6, 10],
                  tag: 'Ordering',
                  explanation:
                    'Maintaining cursors sorted by docID lets us bound which terms can appear before any candidate docID. For 2–5 query terms, an insertion sort on a small array takes only nanoseconds.',
                },
                {
                  title: 'Pivot Scan & Early Termination',
                  lines: [12, 20],
                  tag: 'Pivot Check',
                  explanation:
                    'Accumulate global upper bounds U_t left-to-right until sum > theta. If even the sum of ALL remaining cursors is <= theta, no future document can enter the top-K heap—break immediately!',
                },
                {
                  title: 'Aligned Pivot Evaluation',
                  lines: [24, 32],
                  tag: 'Exact Score',
                  explanation:
                    'If cursors[0].doc_id == d_pivot, then cursors[0..pivot_idx] are ALL aligned on d_pivot! Decode their TF values, compute exact BM25, advance them, and push onto the min-heap to raise theta.',
                },
                {
                  title: 'Unaligned Skip Jump (advance / nextGEQ)',
                  lines: [33, 36],
                  tag: 'Skipping',
                  explanation:
                    'If cursors[0].doc_id < d_pivot, pick a cursor before pivot_idx (heuristically the rarest / highest-U_t term with big skip strides) and jump directly to >= d_pivot without decoding intermediate integers!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the 4 phases of <code>wand_top_k</code> in the <code>CodeWalkthrough</code> above to see how
                the loop translates the WAND proof into code:
              </p>
              <ul>
                <li>
                  <strong>Phases 1–2 (Sort &amp; Pivot Scan, lines 6–20):</strong> Sort active cursors by{' '}
                  <code>doc_id</code> and accumulate global upper bounds <code>U_t</code> until the sum beats{' '}
                  <code>theta</code>. If even all remaining cursors sum to <MathFormula tex="\le \theta" />,{' '}
                  <code>break</code> immediately—early termination!
                </li>
                <li>
                  <strong>Phase 3 (Aligned Pivot, lines 24–32):</strong> If <code>cursors[0].doc_id == d_pivot</code>,
                  then every cursor from <code>0</code> through <code>pivot_idx</code> sits on <code>d_pivot</code>.
                  Decode their <code>tf</code> values, compute exact BM25, push onto the min-heap, and raise{' '}
                  <code>theta</code>.
                </li>
                <li>
                  <strong>Phase 4 (Unaligned Skip, lines 33–36):</strong> When <code>cursors[0].doc_id &lt; d_pivot</code>,
                  pick a victim cursor before <code>pivot_idx</code>—heuristically the rarest term (highest{' '}
                  <code>upper_bound</code> / shortest list)—and call <code>victim.advance(d_pivot)</code> using skip
                  pointers to leap directly over intermediate postings!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'bmw-block-max-wand',
          title: 'The Outlier Trap & Block-Max WAND (BMW)',
          subtitle: 'Why one spammy short document poisons WAND’s global U_t—and how per-block bounds fix it',
          tag: 'Internals · Block-Max Index',
          fragments: 2,
          takeaway:
            'Block-Max WAND (BMW) stores a tight blockMax score alongside each 128-doc FOR / PFOR-DELTA skip block, checking Σ blockMax ≤ θ BEFORE decompressing posting integers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BmwBlockSkippingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. WAND&apos;s Global Outlier Vulnerability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A single 5-word page matching <code>&quot;pruning&quot;</code> 4 times yields a huge local score{' '}
                      <code>4.6</code>—setting global <MathFormula tex="U_{\text{pruning}} = 4.6" /> for the{' '}
                      <em>entire</em> 10M-doc posting list even if 99.9% of blocks score below <code>2.4</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. BMW: Shallow Skip Metadata Guards Decompression
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Recall Chapter 2&apos;s 128-doc <strong>Frame-of-Reference (FOR) / Patched FOR-Delta (PFOR-DELTA)</strong>{' '}
                      blocks. <strong>Block-Max WAND (BMW)</strong> stores each block&apos;s local{' '}
                      <code>blockMax</code> in the skip table. If <MathFormula tex="\sum \text{blockMax} \le \theta" />,
                      BMW skips past the block end without decoding a single compressed integer!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the diagram above left-to-right across Blocks 0, 1, and 2 to see why Block-Max WAND (<code>BMW</code>)
                crushes plain WAND in speed while returning 100% identical top-K results:
              </p>
              <ul>
                <li>
                  <strong>Why Plain WAND Stalls on Block 1:</strong> Look at the global upper bounds on the left:{' '}
                  <MathFormula tex="U_{\text{bm25}} = 3.2" /> and <MathFormula tex="U_{\text{pruning}} = 4.6" />. Their
                  global sum is <MathFormula tex="3.2 + 4.6 = 7.8 &gt; \theta = 5.0" />, so plain WAND thinks Block 1
                  could beat <MathFormula tex="\theta" /> and decompresses all 128 postings in Block 1—even though those
                  high scores live way over in Block 2!
                </li>
                <li>
                  <strong>How BMW Skips Block 1 With Zero Integer Decoding:</strong> Because Chapter 2 already groups
                  postings into 128-doc <code>FOR</code> / <code>PFOR-DELTA</code> blocks, BMW stores each block&apos;s
                  local peak score <code>blockMax</code> in the tiny skip header (&lt; 1–2% space). Peeking at Block
                  1&apos;s metadata shows <MathFormula tex="1.8 + 2.4 = 4.2 \le \theta = 5.0" />—proving no document in
                  Block 1 can enter the top-K, so BMW leaps straight into Block 2!
                </li>
              </ul>
              <Callout kind="research" title="Ding &amp; Suel (SIGIR 2011) Speedup">
                In their original SIGIR 2011 benchmark on ClueWeb09, Block-Max WAND cut disjunctive top-10 query latency
                by 3x–4x over standard WAND (and &gt;10x over exhaustive DAAT) purely by avoiding wasted decompression
                inside blocks dominated by distant outliers.
              </Callout>
            </>
          ),
          terms: ['Block-Max WAND (BMW)', 'BlockMax Upper Bound'],
          references: [
            {
              label: 'Faster Top-k Document Retrieval Using Block-Max Indexes',
              authors: 'Ding, S. & Suel, T.',
              venue: 'Proceedings of the 34th ACM SIGIR, pp. 993–1002',
              year: 2011,
            },
          ],
        },
        {
          id: 'check-wand-and-bmw',
          title: 'Diagnostic Check: WAND Pivot & Block-Max Skipping',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'WAND requires global U sums > θ to trigger pivot alignment; BMW performs a second shallow check using per-block blockMax bounds before paying FOR/PFOR-DELTA decompression cost.',
          visual: (
            <CheckQuestion
              scenario='A 3-term query has top-10 threshold θ = 6.0. Sorted cursors are c0 @ doc 100 (U₀ = 2.0, bMax = 1.1), c1 @ doc 150 (U₁ = 2.5, bMax = 1.4), and c2 @ doc 150 (U₂ = 4.2, bMax = 2.0). At doc 150, c0.blockMax covering 150 is also 1.1.'
              prompt="How does WAND treat doc 100—and what does Block-Max WAND (BMW) do when global bounds align at doc 150?"
              options={[
                {
                  id: 'a',
                  label: 'WAND scores doc 100 directly; BMW decompresses all three blocks at doc 150 to verify exact TFs',
                  detail: 'Doc 100 has U₀ = 2.0 <= 6.0, so WAND does not score it.',
                },
                {
                  id: 'b',
                  label: 'WAND terminates early at doc 100; BMW discards c2 because its global U₂ exceeds its blockMax',
                  detail: 'Global sum 2.0 + 2.5 + 4.2 = 8.7 > 6.0, so early termination cannot happen yet.',
                },
                {
                  id: 'c',
                  label: 'WAND jumps c0 to doc 150; BMW sees blockMax sum 1.1 + 1.4 + 2.0 = 4.5 <= 6.0 and skips decoding',
                  detail: 'BMW checks shallow skip metadata first and jumps past the earliest block boundary without decoding.',
                },
                {
                  id: 'd',
                  label: 'WAND skips c2 to doc 100; BMW triggers approximate pruning that may drop true top-10 hits',
                  detail: 'Posting lists advance forward only, and both WAND and BMW preserve exact top-K.',
                },
              ]}
              correctId="c"
              explanation="Since U₀ = 2.0 <= 6.0 and U₀ + U₁ = 4.5 <= 6.0 while U₀ + U₁ + U₂ = 8.7 > 6.0, the WAND pivot is doc 150 (c2). WAND advances c0 to >= 150, skipping doc 100. When global bounds align at 150, BMW peeks at the local blockMax values covering doc 150: 1.1 + 1.4 + 2.0 = 4.5 <= 6.0, proving no doc in that block intersection can beat θ=6.0—so BMW skips decompressing all three blocks!"
            />
          ),
          notes: (
            <p>
              Notice how cleanly two-level pruning composes: global <MathFormula tex="U_t" /> selects the candidate pivot,
              and local <code>blockMax</code> vetoes block decompression whenever outliers reside in distant blocks.
            </p>
          ),
        },
      ],
    },
    {
      id: 'vbmw-production-engines-and-lab',
      number: '3.2.3',
      title: 'SOTA Pruning: VBMW, Lucene Impacts, Tuning Cliffs & Lab',
      depth: 'sota',
      summary:
        'Explore Variable-Size Block-Max WAND (VBMW) and Apache Lucene 8+/9+ Block-Max MaxScore / Impacts, diagnose deep-K and custom-boost pruning cliffs, test your intuition in Bm25WandPruningLab, and verify mastery.',
      prerequisites: ['Section 3.2.2 (WAND pivot invariant and Block-Max WAND internals)'],
      terms: [
        'Variable-Size Block-Max WAND (VBMW)',
        'Lucene Impacts / Block-Max MaxScore',
        'Deep-K Threshold Collapse',
      ],
      slides: [
        {
          id: 'vbmw-and-lucene-impacts',
          title: 'State of the Art: Variable-Size BMW (VBMW) & Apache Lucene Impacts',
          subtitle: 'Isolating outlier spikes in variable blocks and replacing WAND sorting with Block-Max MaxScore',
          tag: 'SOTA · Production Engines',
          fragments: 2,
          takeaway:
            'VBMW (2017) uses dynamic programming to isolate high-score outliers into tiny blocks, while Apache Lucene 8+ stores quantized (tf, norm) Impacts per 128-doc block and switches to Block-Max MaxScore for long queries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SotaPruningRegimesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Variable-Size Block-Max WAND (VBMW)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Fixed 128-doc blocks let 1 outlier poison 127 normal neighbors. <strong>Variable-Size Block-Max WAND (VBMW)</strong>{' '}
                      (Mallia et al., 2017, deployed in PISA) runs a linear-time dynamic program at index time to split
                      short high-scoring outlier regions from large quiet blocks—cutting 99th-percentile (<code>p99</code>)
                      latency another ~2x!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Apache Lucene 8+/9+ Impacts &amp; MaxScore
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of storing one fixed BM25 float per block, Lucene stores the Pareto frontier of{' '}
                      <code>(tf, quantized_norm)</code> pairs called <strong>Impacts</strong> per 128-doc block—so
                      query-time <code>k₁, b</code> tuning works without re-indexing! For 6+ term queries, Lucene uses{' '}
                      <strong>Block-Max MaxScore</strong> to avoid per-step cursor re-sorting.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why are Lucene <code>Impacts</code> so clever? If you pre-computed fixed BM25 floats into{' '}
                <code>blockMax</code> during indexing, changing <code>k1</code> or <code>b</code> at query time would
                invalidate every block upper bound! Storing the non-dominated <code>(freq, norm)</code> frontier lets
                the scorer compute exact block upper bounds dynamically for <em>any</em> monotonic similarity!
              </p>
              <Callout kind="production" title="SIMD Decompression + BMW Synergy">
                Modern engines like <strong>PISA</strong> (C++), <strong>Tantivy</strong> (Rust), and{' '}
                <strong>Apache Lucene</strong> pair <strong>Single Instruction, Multiple Data (SIMD)</strong>{' '}
                <code>SIMD-BP128</code> decoding with BMW/MaxScore: BMW skips 80–95% of blocks completely, and SIMD
                decodes the remaining 5–20% of blocks at memory bandwidth!
              </Callout>
            </>
          ),
          terms: ['Variable-Size Block-Max WAND (VBMW)', 'Lucene Impacts / Block-Max MaxScore'],
          references: [
            {
              label: 'Faster BlockMax WAND with Variable-Sized Blocks',
              authors: 'Mallia, A., Ottaviano, G., Porciani, E., Tonellotto, N., & Venturini, R.',
              venue: 'Proceedings of the 40th ACM SIGIR, pp. 625–634',
              year: 2017,
            },
            {
              label: 'From MaxScore to Block-Max WAND: The Story of How Lucene Significantly Improved Query Evaluation Performance',
              authors: 'Grand, A., Muir, R., Ferenczi, G., & Lin, J.',
              venue: 'Advances in Information Retrieval (ECIR 2020), pp. 20–27',
              year: 2020,
            },
          ],
        },
        {
          id: 'production-pruning-cliffs',
          title: 'Production Tuning Cliffs: When Dynamic Pruning Breaks Down',
          subtitle: 'Diagnosing why deep pagination, custom feature boosts, and exact total hit counts kill BMW speedups',
          tag: 'SOTA · Production Cliffs',
          fragments: 2,
          takeaway:
            'Dynamic pruning collapses when θ stays near 0—caused by requesting exact total hit counts, deep pagination (K ≥ 10,000), or unbounded custom score multipliers.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Three Ways Engineers Accidentally Disable BMW
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Exact <code>total_hits</code> counting:</strong> Asking &quot;exactly 1,428,912 matches&quot;
                      forces exhaustive traversal of every posting list even when you only display top-10! (Lucene 8+
                      defaults <code>track_total_hits</code> to <code>10,000</code> for this exact reason.)
                    </div>
                    <div>
                      <strong>Deep <code>from/size</code> pagination:</strong> Fetching page 500 (<code>K=10,000</code>)
                      keeps heap threshold <MathFormula tex="\theta \approx 0" /> until 10,000 docs accumulate—collapsing
                      BMW to 0% skipping! Use cursor <code>search_after</code> instead.
                    </div>
                    <div>
                      <strong>Non-monotonic / custom script boosts:</strong> Multiplying BM25 by an unindexed
                      per-doc PageRank/recency weight breaks static <code>blockMax</code> upper bounds unless indexed as
                      a feature field (e.g., Lucene <code>FeatureField</code>).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Why BM25 k₁ Saturation &amp; BMW Need Each Other
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Notice the deep synergy across this entire chapter:
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Tight <code>blockMax</code>:</strong> Because BM25 saturates below{' '}
                      <MathFormula tex="\text{IDF}(t)\cdot(k_1+1)" />, a noisy block cannot inflate{' '}
                      <code>blockMax</code> 50x the way unbounded TF-IDF does!
                    </div>
                    <div>
                      <strong>Exact Rank Preservation:</strong> Unlike approximate neural Approximate Nearest Neighbor (ANN)
                      search (Chapter 8), BMW/MaxScore returns the <strong>100% mathematically identical</strong> top-K
                      ranking as exhaustive DAAT, simply skipping blocks proved impossible to beat{' '}
                      <MathFormula tex="\theta" />.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a production Elasticsearch or OpenSearch cluster suffers a sudden 5×–10× <code>p99</code>{' '}
                latency spike after a client deploy, check the three pruning-killer traps on the left card above:
              </p>
              <ul>
                <li>
                  <strong>1. <code>track_total_hits: true</code>:</strong> Asking for an exact count of all 1.4M matching
                  documents forbids skipping any matching posting block—forcing exhaustive DAAT! Keep{' '}
                  <code>track_total_hits: 10000</code> (or false) for top-K pages.
                </li>
                <li>
                  <strong>2. Deep <code>from / size</code> Pagination:</strong> Fetching page 500 (<code>K = 10,000</code>)
                  keeps the min-heap threshold <MathFormula tex="\theta \approx 0" /> until 10,000 hits arrive, turning
                  BMW off completely. Always use cursor pagination (<code>search_after</code>).
                </li>
                <li>
                  <strong>3. Custom Script Multipliers:</strong> Arbitrary <code>function_score</code> scripts break
                  precomputed <code>blockMax</code> upper bounds unless the static signal (PageRank, popularity) is
                  indexed in a monotonic <code>FeatureField</code> / <code>rank_feature</code>!
                </li>
              </ul>
            </>
          ),
          terms: ['Deep-K Threshold Collapse'],
        },
        {
          id: 'interactive-lab-bm25-wand',
          title: 'Interactive Lab: Okapi BM25 Saturation, WAND Pivots & Block-Max WAND',
          subtitle:
            'Predict–Observe–Explain (POE) across TF-IDF stuffing traps, exhaustive DAAT scans, WAND outlier inflation, and BMW block skipping',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Test your intuition before stepping: BM25 saturation defeats keyword stuffing, DAAT cuts RAM to O(K+|Q|) without skipping blocks, WAND skips via global U_t until outliers inflate it, and BMW bypasses decompression via local blockMax.',
          visual: <Bm25WandPruningLab />,
          notes: (
            <>
              <p>Walk through all 4 scenarios in the lab:</p>
              <ol>
                <li>
                  <strong>TF-IDF vs. BM25:</strong> Predict how a 45x keyword-stuffed document swaps ranks between raw
                  TF-IDF and Okapi BM25 (<code>k1=1.2, b=0.75</code>).
                </li>
                <li>
                  <strong>DAAT Exhaustive:</strong> Observe why synchronized cursors solve TAAT memory cliffs yet still
                  decode 100% of postings without upper bounds.
                </li>
                <li>
                  <strong>WAND &amp; Outlier:</strong> See WAND skip Block 0 via <code>nextGEQ(45)</code>, then suffer
                  wasted Block 1 decompression because of a distant outlier in Block 2.
                </li>
                <li>
                  <strong>Block-Max WAND (BMW):</strong> Watch BMW read shallow <code>blockMax</code> metadata
                  (<code>1.8 + 2.4 = 4.2 &lt;= 5.0</code>) and jump past Block 1 with zero integer decoding!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-pruning-regimes',
          title: 'Diagnostic Check: SOTA Pruning & Production Latency Cliffs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          fragments: 0,
          takeaway:
            'Block-Max MaxScore outperforms WAND on long queries by avoiding per-step cursor sorting, and enabling exact total_hits or deep K collapses dynamic pruning back to exhaustive DAAT.',
          visual: (
            <CheckQuestion
              scenario="A production search endpoint upgrades to Lucene Block-Max WAND and cuts 99th-percentile (p99) latency on 3-term top-10 queries by 4x. Two weeks later, p99 latency regresses 6x after a frontend team enables exact total_hits=true on all user searches and increases page size to K=10,000 for bulk exports."
              prompt="Why did both frontend changes destroy Block-Max WAND's speedup, and which scorer family handles 12-term queries faster than vanilla BMW?"
              options={[
                {
                  id: 'a',
                  label: 'Exact hit counting drops θ to 0 and skips BlockMax; TAAT accumulators handle 12-term queries faster',
                  detail: 'TAAT blows L3 cache on large shards and cannot prune early via θ.',
                },
                {
                  id: 'b',
                  label: 'Exact hit counting + K=10,000 force full scans with θ≈0; Block-Max MaxScore avoids cursor re-sorting',
                  detail: 'Both prevent θ from pruning blocks, while MaxScore partitions terms without per-doc sorting.',
                },
                {
                  id: 'c',
                  label: 'BM25F fields disable blockMax metadata; VBMW requires fixed 128-doc blocks to sort term cursors',
                  detail: 'VBMW specifically uses variable-sized blocks rather than fixed 128-doc blocks.',
                },
                {
                  id: 'd',
                  label: 'Lucene Impacts only support K=10; increasing K causes negative RSJ IDF weights on common words',
                  detail: 'Lucene’s log(1 + ...) IDF floor stays positive regardless of K.',
                },
              ]}
              correctId="b"
              explanation="Requesting exact total_hits forces the engine to count every matching document (zero skipping allowed!), and K=10,000 keeps the heap threshold θ near zero until 10,000 results accumulate—both collapsing dynamic pruning back into exhaustive traversal. On long 12-term queries, Block-Max MaxScore beats vanilla BMW by partitioning terms into essential vs. non-essential lists instead of re-sorting all 12 cursors on every step."
            />
          ),
          notes: (
            <p>
              With Okapi BM25 scoring and Block-Max WAND exact top-K pruning complete, you are ready for Corpus
              Statistics, Query Likelihood &amp; Relevance Feedback (Chapter 4), Index Construction (SPIMI/BSBI), Segment
              Merging &amp; Distributed Search (Chapter 5), Web-Scale Crawling &amp; PageRank (Chapter 6), Query
              Understanding &amp; LambdaMART (Chapter 7), Hybrid BM25 + HNSW Reciprocal Rank Fusion (RRF), ColBERT late
              interaction, and NDCG@K evaluation (Chapter 8), and RAG, Chunking, ColPali &amp; Agentic Search (Chapter 9)!
            </p>
          ),
        },
      ],
    },
  ],
};
