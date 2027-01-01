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
  StateTrace,
} from '@/primitives';
import { SpimiMergeAndShardLab } from './labs/SpimiMergeAndShardLab';

function DocVsTermPartitionSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Term-Partitioned Global Index versus Document-Partitioned Local Index sharding architectures"
    >
      <rect x="10" y="10" width="820" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Left: Term-Partitioned */}
      <rect x="24" y="24" width="388" height="188" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="40" y="46" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        1. Term-Partitioned (Global Index)
      </text>
      <rect x="40" y="60" width="110" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="95" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Node 1
      </text>
      <text x="95" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;a–g&quot; postings
      </text>

      <rect x="163" y="60" width="110" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="218" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Node 2
      </text>
      <text x="218" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;h–p&quot; postings
      </text>

      <rect x="286" y="60" width="110" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="341" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Node 3
      </text>
      <text x="341" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;q–z&quot; postings
      </text>

      <text x="40" y="142" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + Touches only |Q| nodes per query
      </text>
      <text x="40" y="160" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        - Ships MB-scale postings over NIC for AND!
      </text>
      <text x="40" y="178" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        - Hot terms skew load; 1 node down = 0 hits
      </text>
      <text x="40" y="196" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        - Global doc updates touch ALL nodes
      </text>

      {/* Right: Document-Partitioned */}
      <rect x="428" y="24" width="388" height="188" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="46" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Document-Partitioned (Local Index · Standard)
      </text>
      <rect x="444" y="60" width="110" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="499" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Shard 0
      </text>
      <text x="499" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Docs 0..9M (full)
      </text>

      <rect x="567" y="60" width="110" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="622" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Shard 1
      </text>
      <text x="622" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Docs 10..19M
      </text>

      <rect x="690" y="60" width="110" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="745" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Shard 2
      </text>
      <text x="745" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Docs 20..29M
      </text>

      <text x="444" y="142" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        + Intersections &amp; WAND stay 100% local in RAM
      </text>
      <text x="444" y="160" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + Only top-K (docID, score) cross the NIC
      </text>
      <text x="444" y="178" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + Single-shard write; graceful partial recall
      </text>
      <text x="444" y="196" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        - Fan-out to all S shards amplifies tail latency!
      </text>
    </svg>
  );
}

function ColumnarDocValuesSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Inverted index term to docID lookup versus columnar doc_values forward index docID to field value for sorting and aggregations"
    >
      <rect x="10" y="10" width="820" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Inverted Index (.tim/.doc) vs. Columnar doc_values Forward Index (.dvd/.dvm)
      </text>

      {/* Left: Inverted Index */}
      <rect x="26" y="48" width="386" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="40" y="68" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Inverted Index: term -&gt; [docIDs] (Filter &amp; Match)
      </text>
      <text x="40" y="90" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;error&quot;    -&gt; [d2, d5, d9, d14, ...]
      </text>
      <text x="40" y="108" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        price=49   -&gt; [d2, d14]
      </text>
      <text x="40" y="132" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fast for: &quot;Which docs contain term T?&quot;
      </text>
      <text x="40" y="150" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        Terrible for: &quot;Sort 10,000 matches by price!&quot;
      </text>
      <text x="40" y="168" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (Would scan every unique price term dictionary entry!)
      </text>

      {/* Right: Columnar doc_values */}
      <rect x="428" y="48" width="386" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="442" y="68" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Columnar doc_values: docID -&gt; val (Sort &amp; Aggs)
      </text>
      <text x="442" y="90" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        docID: [ 0 |  1 |  2 |  3 |  4 |  5 ]
      </text>
      <text x="442" y="108" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        price: [19 | 89 | 49 | 12 | 99 | 25 ] (OS mmap)
      </text>
      <text x="442" y="132" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        O(1) array/GCD-packed lookup per hit docID!
      </text>
      <text x="442" y="150" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Lives in OS mmap Page Cache (0 JVM Heap GC!)
      </text>
      <text x="442" y="168" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Legacy fielddata on text fields OOMs JVM Heap!
      </text>
    </svg>
  );
}

const PROD_TRIAGE_CLI = `# 1. Verify Linux OS virtual memory map limit (>= 262144 required for Lucene MMapDirectory)
sysctl vm.max_map_count
# Fix on Linux host if [65530]: sysctl -w vm.max_map_count=262144

# 2. Audit shard explosion & uneven sizes across data nodes (aim: 10-50 GB/shard, <20 shards/GB heap)
curl -s "localhost:9200/_cat/shards?v&s=store:desc"

# 3. Inspect JVM heap, circuit breakers (parent 95%, fielddata 40%), and segment memory
curl -s "localhost:9200/_nodes/stats/jvm,breaker,indices?pretty" | jq '.nodes[] | {
  heap_pct: .jvm.mem.heap_used_percent,
  tripped: .breakers.parent.tripped,
  fielddata_mb: (.indices.fielddata.memory_size_in_bytes / 1048576),
  segments_count: .indices.segments.count
}'

# 4. Watch kernel OS Page Cache major page faults during search load (si/so, majflt)
vmstat 1 5`;

export const distributedShardingAndOpsTopic: Topic = {
  id: 'distributed-sharding-and-ops',
  number: '5.2',
  title: 'Distributed Sharding, Scatter–Gather & Staff Production Operations',
  summary:
    'Partition billion-doc indexes via Document-Partitioned Local Indexes, execute two-phase Scatter–Gather (QUERY_THEN_FETCH) with columnar doc_values, eliminate shard IDF skew and tail-latency spikes, explore 2024–2026 serverless object-storage search, and size JVM Heap vs. OS mmap Page Cache safely.',
  status: 'ready',
  sections: [
    {
      id: 'sharding-scatter-gather-doc-values',
      number: '5.2.1',
      title: 'Document vs. Term Sharding, Scatter–Gather & doc_values',
      depth: 'mechanism',
      summary:
        'Why production search engines standardize on Document-Partitioned (Local Index) sharding over Term-Partitioned indexes, cross-node tail latency math, two-phase QUERY_THEN_FETCH priority queues, and columnar doc_values forward indexes.',
      prerequisites: [
        'Section 5.1.2 (Immutable Segments & NRT Refresh)',
        'ir-02-bm25-wand (Okapi BM25 & Block-Max WAND Pruning)',
      ],
      terms: [
        'Document-Partitioned (Local) Index',
        'Term-Partitioned (Global) Index',
        'Scatter–Gather (QUERY_THEN_FETCH)',
        'Cross-Node Tail Latency',
        'Columnar doc_values',
        'Fielddata',
      ],
      slides: [
        {
          id: 'doc-vs-term-partitioned-sharding',
          title: 'Document-Partitioned vs. Term-Partitioned Sharding Invariants',
          subtitle:
            'Why virtually every modern search engine (Lucene/Elasticsearch/OpenSearch/Solr/Quickwit) chooses Document-Partitioned Local Indexes',
          tag: 'Foundations · Sharding Invariants',
          fragments: 2,
          takeaway:
            'Term partitioning minimizes node fan-out for single-word queries but collapses under multi-term network intersections and hot-term skew; Document partitioning keeps WAND intersections local at the cost of scatter–gather tail amplification.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DocVsTermPartitionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Local Intersections &amp; Fault Isolation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In a Document-Partitioned shard, <code>Block-Max WAND</code> intersects all query terms inside local
                      RAM/NVMe without sending compressed posting lists across the Network Interface Card (NIC). Losing a
                      shard degrades recall cleanly (or fails over to a replica) instead of blinding an entire slice of
                      the dictionary.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Cross-Node Tail Latency Law
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Because a coordinator waits for the <strong>slowest</strong> of <MathFormula tex="S" /> shards: if
                      each shard has <MathFormula tex="p_{99} = 40\text{ ms}" /> independently, across{' '}
                      <MathFormula tex="S = 50" /> shards the probability that at least one shard exceeds 40 ms is{' '}
                      <MathFormula tex="1 - 0.99^{50} \approx 39.5\%" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels in the diagram above to see why virtually every modern search engine standardizes
                on <strong>Document-Partitioned (Local) Sharding</strong>:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Term-Partitioned):</strong> Each node owns a slice of the alphabet (<code>a–g</code>,{' '}
                  <code>h–p</code>, <code>q–z</code>). A 1-word query hits only 1 node, yet a 3-word query like{' '}
                  <code>&quot;rust async runtime&quot;</code> must ship megabyte posting lists across the network to
                  intersect them—and one node outage blinds an entire third of the vocabulary!
                </li>
                <li>
                  <strong>Right Panel (Document-Partitioned):</strong> Each of the <MathFormula tex="S" /> shards holds
                  a complete mini-index for <MathFormula tex="1/S" /> of the documents, so Block-Max WAND intersections
                  stay 100% local in RAM and only top-<MathFormula tex="K" /> <code>(docID, score)</code> tuples cross
                  the network. The trade-off is <strong>tail-latency amplification</strong>: if each shard has independent{' '}
                  <MathFormula tex="p_{99} = 40\text{ ms}" />, fanning out across <MathFormula tex="S = 50" /> shards
                  means <MathFormula tex="1 - 0.99^{50} \approx 39.5\%" /> of requests hit a slow shard!
                </li>
              </ul>
              <Callout kind="invariant" title="Routing Key Trade-Off">
                Default hash routing (<code>hash(doc_id) % S</code>) spreads documents and hot terms evenly across{' '}
                <MathFormula tex="S" /> shards. Custom routing (e.g., <code>routing=tenant_id</code>) cuts fan-out to 1
                shard for single-tenant queries, but risks hot-tenant shard skew and local IDF distortion!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Web Search for a Planet: The Google Cluster Architecture',
              authors: 'Barroso, L. A., Dean, J., & Hölzle, U.',
              venue: 'IEEE Micro, 23(2), pp. 22–28',
              year: 2003,
            },
          ],
        },
        {
          id: 'scatter-gather-query-then-fetch',
          title: 'Two-Phase Scatter–Gather: QUERY_THEN_FETCH & Top-K Queues',
          subtitle:
            'Why coordinators separate lightweight (docID, score) priority-queue merging from heavy JSON _source document fetching',
          tag: 'Mechanisms · Query Execution',
          fragments: 0,
          takeaway:
            'QUERY_THEN_FETCH cuts cross-cluster network payload by ~S× by merging only S×K lightweight (shardID, docID, score) tuples in Phase 1 and fetching full documents exclusively for the global top K winners in Phase 2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Two-Phase Scatter–Gather: QUERY_THEN_FETCH (S = 3 Shards, K = 10)"
                actors={[
                  { id: 'coord', label: 'Coordinator', sublabel: 'Size-K Min-Heap' },
                  { id: 's0', label: 'Shard 0', sublabel: 'Local BMW' },
                  { id: 's1', label: 'Shard 1', sublabel: 'Local BMW' },
                  { id: 's2', label: 'Shard 2', sublabel: 'Local BMW' },
                ]}
                steps={[
                  {
                    from: 'coord',
                    to: 's0',
                    label: 'Phase 1 QUERY (K=10): broadcast to Shards 0, 1, 2',
                    detail:
                      'Coordinator scatters the query in parallel to all S shards; each runs Block-Max WAND locally.',
                    cost: 'Broadcast',
                  },
                  {
                    from: 's1',
                    to: 'coord',
                    label: 'Return ONLY top-10 (docID, score) tuples',
                    detail:
                      'Shards return ~240 B of lightweight (docID, score) pairs without sending heavy JSON _source payloads.',
                    kind: 'return',
                    cost: '30 tuples total',
                  },
                  {
                    from: 'coord',
                    to: 'coord',
                    label: 'Merge 30 tuples in O(SK log K) priority queue',
                    detail:
                      'Coordinator merges per-shard top-K lists in a min-heap to select the exact global top-10 winners.',
                    cost: '<0.1 ms CPU',
                  },
                  {
                    from: 'coord',
                    to: 's2',
                    label: 'Phase 2 FETCH: read _source ONLY for global top-10',
                    detail:
                      'Coordinator fetches full stored documents exclusively for the 10 winning (shardID, docID) pairs.',
                    cost: '10 docs total',
                  },
                ]}
              />
              <StateTrace
                title="Deep Pagination Cost Trap: from=10,000, size=10 across S=20 Shards"
                steps={[
                  {
                    label: 'Page 1 (from=0, size=10)',
                    state: { 'Per-Shard Top-K': '10', 'Coordinator Heap': '200 tuples', 'Fetched Docs': '10' },
                    summary: 'Lightweight: each shard returns 10 IDs; coordinator sorts 200 tuples and fetches 10 docs.',
                  },
                  {
                    label: 'Deep Page (from=10,000, size=10)',
                    state: { 'Per-Shard Top-K': '10,010', 'Coordinator Heap': '200,200 tuples!', 'Fetched Docs': '10' },
                    summary: 'Explosion! Every shard must rank 10,010 docs (collapsing WAND θ) and ship 200,200 scores—use search_after cursors instead!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step sequence diagram and the deep-pagination state trace below it:
              </p>
              <ul>
                <li>
                  <strong>Phase 1 (<code>QUERY</code>):</strong> The Coordinator broadcasts the query to all{' '}
                  <MathFormula tex="S=3" /> shards. Each shard runs Block-Max WAND locally and returns only its top-10{' '}
                  <code>(docID, score)</code> tuples (30 lightweight pairs total, ~240 bytes) into an{' '}
                  <MathFormula tex="O(SK \log K)" /> priority queue.
                </li>
                <li>
                  <strong>Phase 2 (<code>FETCH</code>):</strong> Only after picking the 10 global winners does the
                  Coordinator fetch heavy JSON <code>_source</code> payloads—saving <MathFormula tex="S\times" />{' '}
                  network bandwidth!
                </li>
                <li>
                  <strong>Why Deep Pagination Explodes (Bottom Trace):</strong> Requesting <code>from=10000, size=10</code>{' '}
                  across 20 shards forces <em>every</em> shard to score and ship <code>10,010</code> hits (200,200 tuples
                  total!) because the coordinator cannot predict how many winners sit on Shard 0 vs. Shard 19. Always
                  use cursor pagination (<code>search_after</code> + point-in-time snapshot) for deep scrolling!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'columnar-doc-values-vs-fielddata',
          title: 'Columnar doc_values Forward Index vs. Legacy Fielddata',
          subtitle:
            'Enabling O(1) sorting, script scoring, and faceted aggregations over millions of docs without blowing JVM heap',
          tag: 'Internals · Forward Indexes',
          fragments: 2,
          takeaway:
            'Inverted indexes map term -> docID for filtering, whereas on-disk columnar doc_values (.dvd/.dvm) map docID -> value in the OS mmap Page Cache for O(1) sorting and aggregations without JVM heap Fielddata OOMs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ColumnarDocValuesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      On-Disk Columnar Compression (GCD + Bit-Packing)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Built at index time alongside <code>.doc</code> segments, Lucene&apos;s <code>doc_values</code>{' '}
                      compresses per-doc numbers via Greatest Common Divisor (GCD) + delta/bit-packing and deduplicates
                      categorical strings into sorted ordinals—reading directly via Linux <code>mmap</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Fielddata Is Disabled by Default on Text
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Analyzed <code>text</code> fields lack <code>doc_values</code>. Enabling <code>fielddata: true</code>{' '}
                      forces the node to un-invert the entire segment&apos;s inverted index into a massive{' '}
                      <strong>JVM Heap</strong> array at query time—triggering Stop-the-World GC pauses and OOMs! Always
                      aggregate on <code>keyword</code> subfields backed by <code>doc_values</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two complementary indexes in the SVG above—they run side-by-side inside every Lucene/OpenSearch
                segment:
              </p>
              <ul>
                <li>
                  <strong>Left (Inverted Index):</strong> Maps <code>term → [docIDs]</code>. Blazing fast for{' '}
                  <em>filtering and scoring</em> (&quot;find docs containing <code>error</code>&quot;), yet terrible for
                  sorting 10,000 matching hits by <code>price</code> because price values are scattered across dictionary
                  keys!
                </li>
                <li>
                  <strong>Right (Columnar <code>doc_values</code>):</strong> Maps <code>docID → value</code> as a dense
                  column array (compressed with GCD + bit-packing). Given any matching <code>docID</code>, sorting or
                  bucketed aggregations read its price in <MathFormula tex="O(1)" /> directly from the Linux kernel&apos;s
                  OS <code>mmap</code> Page Cache (which maps disk files into free RAM with zero JVM heap GC!). Never
                  enable legacy <code>fielddata: true</code> on analyzed text fields—that un-inverts the entire segment
                  into JVM heap and causes multi-second GC freezes!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-sharding-and-doc-values',
          title: 'Diagnostic Check: Sharding, QUERY_THEN_FETCH & doc_values',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Document-partitioned shards avoid cross-node posting transfers, QUERY_THEN_FETCH saves bandwidth by fetching _source only for final top-K hits, and keyword doc_values prevent JVM Fielddata heap explosions.',
          visual: (
            <CheckQuestion
              scenario="An e-commerce search cluster stores 100M products across 20 Document-Partitioned shards. Product managers ask to (1) add a price sort + category facet aggregation on every search, and (2) support infinite scroll down to page 2,000 (from=20,000, size=10)."
              prompt="Which combination of engine choices keeps heap usage flat and avoids quadratic work?"
              options={[
                {
                  id: 'a',
                  label: 'Enable fielddata=true on analyzed text categories and use from=20000, size=10 under QUERY_THEN_FETCH',
                  detail: 'Fielddata un-inverts into JVM heap (OOM risk), and from=20000 forces every shard to score 20,010 hits.',
                },
                {
                  id: 'b',
                  label: 'Re-partition the cluster into Term-Partitioned global shards so only 1 node handles price sorting',
                  detail: 'Term-partitioned shards cannot sort or intersect multi-term queries locally without shipping postings.',
                },
                {
                  id: 'c',
                  label: 'Disable QUERY_THEN_FETCH and stream full JSON _source documents during Phase 1 from all 20 shards',
                  detail: 'Streaming full _source before top-K merging multiplies network I/O by 20x.',
                },
                {
                  id: 'd',
                  label: 'Use OS mmap doc_values on numeric price + keyword category fields, and replace deep from/size with search_after keyset cursors',
                  detail: 'doc_values serves O(1) sort/aggs in OS Page Cache, and search_after keeps per-shard heaps at size K.',
                },
              ]}
              correctId="d"
              explanation="Numeric and keyword fields build columnar doc_values at index time in OS mmap Page Cache (zero JVM heap GC overhead, unlike fielddata). For deep pagination, search_after passes the last seen (score, tie_breaker_id) cursor so each shard only ever ranks top-K=10 items instead of 20,010."
            />
          ),
          notes: (
            <p>
              With Document-Partitioned Scatter–Gather and columnar <code>doc_values</code> in place, Section 5.2.2
              tackles distributed ranking skew, tail latency hedging, and 2024–2026 serverless disaggregated search!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-distributed-serverless-search',
      number: '5.2.2',
      title: 'IDF Skew, Hedged Replicas & 2024–2026 Serverless Search',
      depth: 'sota',
      summary:
        'Fix tenant-skewed local IDF/avgdl bias via dfs_query_then_fetch, tame cross-shard tail latency with Adaptive Replica Selection and Hedged Requests, examine 2024–2026 disaggregated object-storage search (Quickwit, OpenSearch remote-backed segments, Turbopuffer), and run the interactive POE lab.',
      prerequisites: ['Section 5.2.1 (Scatter–Gather QUERY_THEN_FETCH & Cross-Node Tail Latency)'],
      terms: [
        'dfs_query_then_fetch',
        'Local vs. Global IDF Skew',
        'Adaptive Replica Selection (ARS)',
        'Hedged Search Requests',
        'Disaggregated Object-Storage Search',
        'Segment Replication',
      ],
      slides: [
        {
          id: 'local-vs-global-idf-dfs',
          title: 'Local vs. Global IDF / avgdl Skew (dfs_query_then_fetch)',
          subtitle:
            'Why custom shard routing or tiny shard counts invert BM25 rankings—and when to pay the extra pre-scatter Round-Trip Time (RTT)',
          tag: 'Advanced · Ranking Skew',
          fragments: 2,
          takeaway:
            'Default query_then_fetch computes BM25 IDF and avgdl locally per shard; when shard distributions are skewed (small shards or tenant routing), dfs_query_then_fetch pays +1 RTT to aggregate exact global DF before scoring.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Why Local Shard IDF Breaks Global Top-K Ordering"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Skewed Corpus Split (Tenant-Routed)',
                    tex: '\\text{Shard A}: df_A(\\text{k8s}) = 900/1000, \\quad \\text{Shard B}: df_B(\\text{k8s}) = 2/1000',
                    note: 'Where df_s = docs containing "k8s" on shard s out of N_s docs. Shard A hosts K8s docs; Shard B hosts general app logs.',
                  },
                  {
                    label: '2. Local QUERY_THEN_FETCH Scores',
                    tex: '\\text{IDF}_A = 0.106 \\; (\\text{tf}=5 \\Rightarrow 0.19) \\;\\;\\ll\\;\\; \\text{IDF}_B = 5.993 \\; (\\text{tf}=1 \\Rightarrow 5.99!)',
                    note: 'Because Shard B computes IDF locally from df_B=2, a weak single-mention log on Shard B outscores a 5-hit K8s runbook on Shard A by 32x!',
                  },
                  {
                    label: '3. DFS_QUERY_THEN_FETCH (+1 Pre-Scatter RTT)',
                    tex: 'DF_{\\text{global}} = \\sum_{s=1}^S df_s, \\quad \\text{avgdl}_{\\text{global}} = \\frac{\\sum L_s}{\\sum N_s} \\implies \\text{IDF}_{\\text{global}} = 0.796',
                    note: 'Here S = shard count and L_s = total tokens on shard s. Phase 0 gathers df_s and N_s; Phase 1 scores every shard with identical global IDF so tf=5 (1.41) beats tf=1 (0.80).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      When Default query_then_fetch Is Safe
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      With uniform hash routing (<code>hash(doc_id) % S</code>) and <MathFormula tex=">100\text{k}" />{' '}
                      docs per shard, the Law of Large Numbers keeps local <code>df_s / N_s</code> within ~1% of global
                      rates—saving an entire network RTT on every query!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      When dfs_query_then_fetch Is Mandatory
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Enable <code>dfs_query_then_fetch</code> on small test datasets, multi-tenant custom-routed indexes,
                      or time-partitioned logs where term frequencies shift abruptly across daily shards.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 derivation steps to see how shard-local statistics invert global rankings: under
                default <code>query_then_fetch</code>, Shard A thinks <code>&quot;k8s&quot;</code> is a common stopword
                (<MathFormula tex="\text{IDF}_A = 0.106" />), whereas Shard B treats <code>&quot;k8s&quot;</code> as
                ultra-rare (<MathFormula tex="\text{IDF}_B = 5.993" />). Adding one fast pre-scatter round trip (
                <code>dfs_query_then_fetch</code>) sums <MathFormula tex="\text{df}_s" /> and <MathFormula tex="N_s" />{' '}
                across all <MathFormula tex="S" /> shards so every shard scores with identical{' '}
                <MathFormula tex="\text{IDF}_{\text{global}}" /> and <MathFormula tex="\text{avgdl}_{\text{global}}" />.
                Remember that single-shard routed queries still see only 1 shard unless global stats are maintained out
                of band.
              </p>
            </>
          ),
        },
        {
          id: 'tail-latency-ars-and-hedging',
          title: 'Taming Tail Latency: Adaptive Replica Selection & Hedged Requests',
          subtitle:
            'Applying Dean & Barroso (2013) "The Tail at Scale" to multi-shard search scatter–gather',
          tag: 'Advanced · Tail-Latency Control',
          fragments: 2,
          takeaway:
            'Adaptive Replica Selection routes queries away from slow/GC-paused nodes via EWMA latency + queue depth, while hedged requests fire a backup replica read after t_95 delay to slash p99.9 with <= 5% extra load.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="50-Shard Scatter–Gather p99.9 Latency Impact (Single-Shard p99 = 35 ms, GC Stall = 400 ms)"
                defaultScale="log"
                items={[
                  {
                    label: 'Round-Robin Replicas (Unprotected)',
                    sublabel: 'Any 1 GC pause or noisy neighbor stalls the entire 50-shard scatter!',
                    value: 420,
                    displayValue: '420 ms p99.9',
                    tone: 'danger',
                  },
                  {
                    label: 'Adaptive Replica Selection (ARS)',
                    sublabel: 'EWMA response time + in-flight queue depth steers traffic off degraded nodes',
                    value: 95,
                    displayValue: '95 ms p99.9 (-77%)',
                    tone: 'accent',
                  },
                  {
                    label: 'ARS + Hedged Requests (t_hedge = p95)',
                    sublabel: 'Backup read fired at p95 delay (+5% QPS) cuts tail spikes cleanly',
                    value: 42,
                    displayValue: '42 ms p99.9 (-90%)',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Adaptive Replica Selection (ARS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of blind round-robin, coordinators track each shard replica&apos;s Exponentially Weighted
                      Moving Average (EWMA) service time and outstanding queue depth{' '}
                      <MathFormula tex="q_r" />—routing incoming shard fan-outs away from nodes undergoing JVM GC or
                      heavy background segment merges.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Hedged Requests &amp; Canary Circuit Guard
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Wait <MathFormula tex="t_{\text{hedge}} \approx p_{95}" /> (e.g., 15 ms); if Replica 1 hasn&apos;t
                      replied, fire the identical read to Replica 2 and take whichever finishes first. Cap hedging at a
                      token-bucket budget (e.g., 5% of QPS) so cluster-wide brownouts don&apos;t trigger retry storms!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the dramatic tail-latency drop across the three bars above (a <strong>10×</strong> cut from{' '}
                <code>420 ms</code> to <code>42 ms p99.9</code>):
              </p>
              <ul>
                <li>
                  <strong>Adaptive Replica Selection (ARS):</strong> Every shard typically has 1 primary + 1–2 replica
                  copies on different hosts. Instead of blind round-robin, ARS scores each replica using its recent
                  Exponentially Weighted Moving Average (<code>EWMA</code>) latency and current in-flight queue depth{' '}
                  <MathFormula tex="q_r" />—steering queries away from nodes busy with JVM GC or segment merges.
                </li>
                <li>
                  <strong>Hedged Requests at <MathFormula tex="t_{\text{hedge}} = p_{95}" />:</strong> Waiting{' '}
                  <MathFormula tex="p_{95}" /> (~15 ms) before sending a duplicate backup read means 95% of normal
                  queries finish before hedging ever triggers (at most +5% extra QPS), while eliminating 99% of single-node
                  brownout stalls. Always gate hedging behind a token-bucket cap so cluster-wide overloads never cause
                  retry storms!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J., & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
          ],
        },
        {
          id: 'sota-2024-2026-disaggregated-search',
          title: '2024–2026 SOTA: Serverless & Disaggregated Object-Storage Search',
          subtitle:
            'Decoupling stateless compute from durable S3/GCS immutable segments: Quickwit, OpenSearch Remote-Backed Storage & Turbopuffer',
          tag: 'SOTA · 2024–2026 Frontier',
          fragments: 3,
          takeaway:
            'Modern 2024–2026 search engines replace expensive local-SSD document replication with immutable segments persisted directly on S3/GCS object storage, paired with stateless query nodes and local NVMe/RAM hot-block caches.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Quickwit (Rust / Tantivy)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Stateless indexers write immutable Tantivy <code>split</code> files directly to Amazon S3 / GCS.
                    Stateless searchers cache split footers (FSTs + skip metadata) and fetch only required posting byte
                    ranges via HTTP range requests—scaling search nodes independently in seconds with zero local disk
                    replication.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. OpenSearch Remote-Backed Segments
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Replaces legacy <em>document replication</em> (where every replica burns CPU re-tokenizing &amp;
                    merging!) with <strong>Segment Replication</strong> + S3 remote store: only the primary indexes and
                    uploads immutable segment files; replicas stream pre-built segments and translog checkpoints, cutting
                    cluster indexing CPU by 50%+.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Turbopuffer (Object-Store Hybrid)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Serverless multi-tenant vector + BM25 engine storing cold indexes and Write-Ahead Logs directly on
                    object storage (S3), while NVMe SSD + RAM cache hot inverted blocks and cluster centroids on demand
                    —delivering ~10&times;–20&times; storage cost savings for millions of spiky tenant namespaces.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did disaggregated search explode in 2024–2026? Classic shared-nothing Elasticsearch clusters couple
                compute, RAM, and local NVMe SSDs—meaning storing 100 TB of cold logs with 2 replicas requires 200 TB of
                expensive attached SSDs and days of shard-rebalancing network copy when scaling nodes!
              </p>
              <Callout kind="research" title="Why Immutable Lucene/Tantivy Segments Fit S3 Naturally">
                Because Chapter 2 &amp; Topic 5.1 already proved that inverted segments are <strong>write-once and
                immutable</strong>, uploading finished segments to S3/GCS requires zero distributed POSIX locking! S3
                handles 11-nines durability, while searchers prefetch only the byte ranges needed by Block-Max WAND.
              </Callout>
            </>
          ),
        },
        {
          id: 'interactive-lab-spimi-merge-shard',
          title: 'Interactive Lab: SPIMI, TieredMergePolicy, Shard IDF Skew & Heap/mmap',
          subtitle:
            'Predict–Observe–Explain (POE) across SPIMI vs. BSBI memory bounds, tombstone merging, dfs_query_then_fetch, and 64 GB node sizing',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Verify all four Chapter 5 invariants interactively: SPIMI isolates block RAM for O(T) linear merges, TieredMergePolicy bounds WA while purging .liv tombstones, dfs_query_then_fetch fixes skewed IDF, and <=31 GB heap protects OS mmap.',
          visual: <SpimiMergeAndShardLab />,
          notes: (
            <>
              <p>Step through all 4 presets starting at Step 0:</p>
              <ol>
                <li>
                  <strong>SPIMI vs. BSBI:</strong> See why dropping the global <code>termID</code> map avoids OOMs on
                  high-cardinality UUID streams and allows an <MathFormula tex="O(T)" /> linear merge.
                </li>
                <li>
                  <strong>TieredMerge &amp; Tombstones:</strong> Compare 5.5&times; naive eager write amplification
                  against <code>TieredMergePolicy</code> purging 25% <code>.liv</code> deletes.
                </li>
                <li>
                  <strong>Local vs. Global IDF:</strong> Watch a 1-hit doc on a skewed shard outscore a 5-hit doc by
                  32&times; until <code>dfs_query_then_fetch</code> computes global DF.
                </li>
                <li>
                  <strong>Heap vs. OS mmap:</strong> See <code>-Xmx48g</code> disable 4-byte Compressed OOPs AND starve a
                  28 GB hot index out of the Linux Page Cache.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-production-sizing-and-oom-forensics',
      number: '5.2.3',
      title: 'Staff Production Sizing, OS mmap & OOM Forensics',
      depth: 'internals',
      summary:
        'Size JVM Heap (50% RAM cap <= 31 GB Compressed OOPs) vs. OS mmap Page Cache for .tim/.doc/doc_values, prevent oversharding heap explosions, configure vm.max_map_count, and triage Fielddata / Parent Circuit Breaker OOMs.',
      prerequisites: ['Section 5.2.2 (Distributed IDF Skew, Tail Latency & Disaggregated Storage)'],
      terms: [
        'Compressed OOPs (31 GB Cap)',
        'OS mmap Page Cache',
        'Oversharding',
        'vm.max_map_count',
        'Parent Circuit Breaker',
      ],
      slides: [
        {
          id: 'jvm-heap-31gb-vs-os-mmap',
          title: 'Sizing JVM Heap (≤ 31 GB Compressed OOPs) vs. OS mmap Page Cache',
          subtitle:
            'Why giving Lucene / Elasticsearch / OpenSearch MORE than 50% of host RAM—or crossing ~31 GB—actively destroys search performance',
          tag: 'Internals · Memory Sizing',
          fragments: 2,
          takeaway:
            'Cap JVM heap at min(50% RAM, ~31 GB) to preserve 4-byte Compressed OOPs and dedicate the remaining RAM to the Linux OS mmap Page Cache for .tim, .doc, and doc_values.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="64 GB RAM Production Search Node Capacity Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Compressed OOPs Ceiling',
                    tex: '2^{32} \\text{ object slots} \\times 8\\text{-byte alignment} = 32\\text{ GB max addressable heap}',
                    note: 'Compressed Ordinary Object Pointers (OOPs) encode 64-bit JVM object references into 32-bit offsets (8B-aligned). Above ~31 GB (-Xmx31g), JVM falls back to 8-byte pointers—wasting heap!',
                  },
                  {
                    label: '2. 50% RAM Split Rule',
                    tex: '\\text{Heap} = \\min(0.5 \\times \\text{RAM},\\; 30\\text{–}31\\text{ GB}) = 30\\text{ GB}, \\quad \\text{OS Page Cache} = 34\\text{ GB}',
                    note: 'OS Page Cache = free host RAM used by the Linux kernel to cache disk pages in memory. Never use -Xmx48g on 64 GB: it breaks Compressed OOPs AND starves page cache.',
                  },
                  {
                    label: '3. What Lives Where',
                    tex: '\\text{JVM Heap} \\leftarrow \\text{WAND heaps, segment metadata, filters}; \\quad \\text{OS mmap} \\leftarrow .\\text{tim}, .\\text{doc}, .\\text{dvd}',
                    note: 'Lucene MMapDirectory maps disk files directly into virtual memory so the kernel serves compressed postings (.doc), term blocks (.tim), and doc_values (.dvd) with zero JVM GC!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Always Lock Heap &amp; Disable Swap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Set <code>-Xms30g -Xmx30g</code> identically so heap never resizes, and disable Linux swap (moving
                      RAM pages to disk, via <code>swapoff -a</code> / <code>bootstrap.memory_lock: true</code>)—swapping
                      JVM pages during Garbage Collection causes 30-second heartbeat stalls and cluster split-brains!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Verify Zero-Heap Compressed OOPs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Check startup logs for <code>heap_size_in_bytes</code> and <code>using_compressed_oops: true</code>.
                      On 256 GB RAM machines, keep JVM at <strong>30 GB</strong> and let <strong>226 GB</strong> serve
                      as kernel OS <code>mmap</code> cache!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 capacity steps above—this counterintuitive rule (&quot;do NOT give the search process
                more than ~30–31 GB of JVM heap&quot;) is one of the highest-impact Staff lessons in search operations:
              </p>
              <ul>
                <li>
                  <strong>Compressed OOPs Cliff (~31 GB):</strong> Below ~31 GB (exact threshold ~31.5 GB depending on
                  JVM flags), Java encodes object pointers in 4 bytes instead of 8 bytes. Crossing 32 GB bloats every
                  pointer in memory and drops usable capacity until heap exceeds ~48 GB!
                </li>
                <li>
                  <strong>OS <code>mmap</code> Page Cache:</strong> Lucene&apos;s <code>MMapDirectory</code> leaves
                  postings (<code>.doc</code>), term tables (<code>.tim</code>), and columnar{' '}
                  <code>doc_values</code> (<code>.dvd</code>) off-heap in the Linux kernel&apos;s page cache. Rust/C++
                  engines (Tantivy, Quickwit, Vespa) have no JVM GC cliff, yet rely on the exact same OS{' '}
                  <code>mmap</code> Page Cache sizing!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'oversharding-max-map-count-breakers',
          title: 'Oversharding Heap Explosion, vm.max_map_count & Circuit Breakers',
          subtitle:
            'Why 5,000 tiny shards kill a 30 GB heap node—and how Lucene virtual memory maps and parent circuit breakers protect availability',
          tag: 'Internals · Production Cliffs',
          fragments: 2,
          takeaway:
            'Target 10–50 GB per shard (<20 shards per GB of JVM heap), raise Linux vm.max_map_count >= 262144 for MMapDirectory VMAs, and keep Parent/Fielddata circuit breakers armed to reject toxic queries before JVM OOM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Oversharding &amp; vm.max_map_count [65530]
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Every shard opens 15–35 segments, each holding FST tips, norms, live-doc bitsets, and translog
                      buffers in JVM heap (~2–10 MB per shard) plus multiple <code>mmap</code>{' '}
                      <strong>Virtual Memory Areas (VMAs)</strong>—kernel tracking entries for each mapped address
                      region. Creating 3,000 tiny 50 MB daily shards wastes gigabytes of heap AND exhausts Linux&apos;s
                      default <code>vm.max_map_count = 65530</code> VMA cap, crashing merges with{' '}
                      <code>OutOfMemoryError: Map failed</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Fielddata &amp; Parent Circuit Breaker Triage
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A toxic query (unbounded regex, deep <code>terms</code> agg on high-cardinality IDs, or legacy{' '}
                      <code>fielddata</code>) allocates huge transient arrays. The <strong>Parent Circuit Breaker</strong>{' '}
                      (<code>indices.breaker.total.limit = 95%</code> real memory) and <strong>Fielddata Breaker</strong>{' '}
                      (40%) fail the query fast with <code>429 / CircuitBreakingException</code> instead of killing the
                      JVM!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Staff Shard-Sizing Golden Rules">
                Keep shards between <strong>10–50 GB</strong> each (20–40M docs), keep{' '}
                <code>shards_per_node &lt;= 20 * heap_GB</code> (so &lt;600 shards on a 30 GB heap), use Data Streams /
                Rollover by size rather than fixed daily index creation for low-volume logs, and verify{' '}
                <code>vm.max_map_count &gt;= 262144</code> in container/Kubernetes DaemonSets.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two failure mechanisms on this slide—both stem from ignoring kernel virtual-memory
                limits or query-time memory bounds:
              </p>
              <ul>
                <li>
                  <strong>1. <code>vm.max_map_count</code> &amp; Oversharding:</strong> Each memory-mapped segment file
                  creates a Virtual Memory Area (VMA) entry inside the Linux kernel. Thousands of tiny daily shards
                  multiply open segments beyond Linux&apos;s default <code>65,530</code> VMA ceiling, throwing{' '}
                  <code>Map failed</code> even when plenty of physical RAM is free! In Kubernetes, containers inherit the
                  host kernel&apos;s <code>vm.max_map_count</code>, so configure <code>sysctl -w vm.max_map_count=262144</code>{' '}
                  via a privileged initContainer or node DaemonSet.
                </li>
                <li>
                  <strong>2. Circuit Breakers:</strong> Always keep Parent (95%) and Fielddata (40%) circuit breakers
                  armed so a single runaway aggregation receives a fast HTTP <code>429</code> rejection instead of
                  triggering a cluster-wide JVM Out-of-Memory crash.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'production-triage-cli-runbook',
          title: 'Staff Production Runbook: Live Cluster Sizing & OOM Diagnostics',
          subtitle: 'Real Linux kernel and Elasticsearch/OpenSearch diagnostic commands for incident response',
          tag: 'Production · CLI Forensics',
          fragments: 0,
          takeaway:
            'Correlate _cat/shards store sizes, _nodes/stats circuit breaker trips, vm.max_map_count limits, and vmstat major page faults to isolate heap vs. mmap vs. oversharding incidents in under two minutes.',
          visual: (
            <CodeWalkthrough
              title="Search Node OOM & Tail-Latency Triage Commands"
              language="bash"
              code={PROD_TRIAGE_CLI}
              steps={[
                {
                  lines: [1, 3],
                  title: '1. Verify Kernel mmap VMA Limit',
                  explanation:
                    'Lucene MMapDirectory maps .doc/.tim/.dvd files into virtual address space. Default 65530 fails silently on segment merges once a node crosses ~1,500+ segments; production requires >= 262144.',
                },
                {
                  lines: [5, 6],
                  title: '2. Catch Oversharding & Tiny-Shard Churn',
                  explanation:
                    'Sort shards by store size. Hundreds of sub-100 MB shards waste JVM heap on per-shard FST tips/translogs and multiply scatter-gather fan-out.',
                },
                {
                  lines: [8, 14],
                  title: '3. Inspect Heap %, Circuit Breakers & Fielddata',
                  explanation:
                    'Check whether parent.tripped > 0 or fielddata_mb is climbing—if fielddata grows, an aggregation is running on an analyzed text field instead of keyword doc_values.',
                },
                {
                  lines: [16, 17],
                  title: '4. Measure OS Page Cache Thrashing',
                  explanation:
                    'Monitor vmstat major faults / disk reads (bi) during steady query traffic: high disk reads with 0 writes means OS mmap cache is smaller than the hot working set.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Keep these four CLI diagnostics handy during any 3 AM search latency or OOM incident:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–2 (<code>sysctl vm.max_map_count</code> &amp; <code>_cat/shards</code>):</strong>{' '}
                  Confirm the Linux kernel allows at least <code>262,144</code> memory-mapped regions and verify no
                  hundreds of tiny sub-100 MB shards are bloating heap and scatter-gather fan-out.
                </li>
                <li>
                  <strong>Steps 3–4 (<code>_nodes/stats</code> &amp; <code>vmstat 1 5</code>):</strong> Correlate
                  circuit-breaker trips and climbing <code>fielddata_mb</code> (indicating an aggregation on analyzed
                  text instead of <code>keyword doc_values</code>) with kernel <code>vmstat</code> major page faults
                  and disk block reads (<code>bi</code>)—proving immediately whether OS <code>mmap</code> Page Cache is
                  too small for the hot working set.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-staff-oom-sizing-incident',
          title: 'Diagnostic Check: 64 GB Search Node Outage Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Crossing 31 GB disables Compressed OOPs and starves OS mmap; tiny daily shards exhaust vm.max_map_count and heap; fix with -Xmx30g, 20–40 GB shard rollover, and sysctl vm.max_map_count=262144.',
          visual: (
            <CheckQuestion
              scenario="A 64 GB RAM search node runs -Xms48g -Xmx48g with default Linux vm.max_map_count=65530 and hosts 1,800 tiny 80 MB daily shards (144 GB total). Queries stall on 800 ms disk reads, JVM old-gen GC freezes for 6 seconds, and background merges crash with Map failed."
              prompt="Which complete remediation resolves all three failures (disk stalls, 6s GC + OOM, and Map failed)?"
              options={[
                {
                  id: 'a',
                  label: 'Increase heap to -Xmx60g, enable swap, and run _forcemerge(max_num_segments=1) on all 1,800 live shards',
                  detail: '60 GB heap starves OS mmap completely to 4 GB, swap causes 30s GC freezes, and forceMerge stalls writes.',
                },
                {
                  id: 'b',
                  label: 'Cap heap at -Xms30g -Xmx30g (Compressed OOPs + 34 GB OS mmap), consolidate to ~5x 30 GB rollover shards, and set vm.max_map_count=262144',
                  detail: 'Restores 4-byte OOPs + 34 GB Page Cache, eliminates oversharding heap bloat, and raises VMA limit.',
                },
                {
                  id: 'c',
                  label: 'Switch all keyword fields from doc_values to JVM heap fielddata=true and lower parent circuit breaker to 50%',
                  detail: 'Moving doc_values into JVM heap fielddata worsens GC freezes and triggers constant 429 rejections.',
                },
                {
                  id: 'd',
                  label: 'Lower refresh_interval to 50ms and set translog.durability=async to bypass segment mapping',
                  detail: '50ms refresh creates 20x more segments per second, accelerating vm.max_map_count exhaustion.',
                },
              ]}
              correctId="b"
              explanation="Setting -Xmx30g keeps 4-byte Compressed OOPs enabled (fixing pointer bloat and long GC pauses) while returning 34 GB to the Linux OS mmap Page Cache to serve hot .tim/.doc/.dvd files from RAM. Rolling over tiny daily indices into ~30 GB shards slashes open segment count by >100x, and setting vm.max_map_count=262144 prevents MMapDirectory from running out of virtual memory areas during merges."
            />
          ),
          notes: (
            <p>
              With Chapter 5 complete, you master the complete systems engine behind modern search: SPIMI external index
              builds, LSM immutable segments &amp; TieredMergePolicy, NRT refresh vs. translog durability, Document-Partitioned
              Scatter–Gather &amp; columnar <code>doc_values</code>, IDF skew &amp; hedged replicas, 2024–2026
              disaggregated object-store search, and Staff JVM/<code>mmap</code> production sizing—ready for Chapter
              6&apos;s Web-Scale Crawling, SimHash Deduplication &amp; Link Authority!
            </p>
          ),
        },
      ],
    },
  ],
};
