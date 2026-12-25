import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'payments-ledger' | 'iot-telemetry' | 'catalog-search' | 'ugc-media';
type EngineId =
  | 'postgres'
  | 'kv-dynamo'
  | 'wide-cassandra'
  | 'doc-mongo'
  | 'search-es'
  | 'tsdb'
  | 'object-s3';

interface EngineSpec {
  id: EngineId;
  shortName: string;
  fullName: string;
  dataStructure: string;
  accessPattern: string;
  acidSupport: string;
  writeAmp: string;
  readLatency: string;
  costProfile: string;
}

const ENGINES: Record<EngineId, EngineSpec> = {
  postgres: {
    id: 'postgres',
    shortName: 'PostgreSQL (OLTP)',
    fullName: 'PostgreSQL — Relational Online Transaction Processing (OLTP)',
    dataStructure: 'B+Tree + Heap + Write-Ahead Log (WAL) + Multi-Version Concurrency Control (MVCC)',
    accessPattern: 'Complex joins, secondary indexes, unique constraints, ad-hoc SQL',
    acidSupport: 'Full ACID (Atomicity, Consistency, Isolation, Durability) — Serializable / Snapshot',
    writeAmp: 'Moderate–High (WAL + 8 KB page rewrite + index updates)',
    readLatency: '1–10 ms (indexed point/range)',
    costProfile: '~$0.10–$0.25 / GB-mo (NVMe Solid-State Drive, 2–3× High-Availability replicas)',
  },
  'kv-dynamo': {
    id: 'kv-dynamo',
    shortName: 'DynamoDB / Redis (KV)',
    fullName: 'DynamoDB / Redis — Key-Value (KV) Store',
    dataStructure: 'Consistent-hash partitioned B-Tree/LSM (DynamoDB) or Hash Table in RAM (Redis)',
    accessPattern: 'O(1) point Get / Put / Delete by exact primary key',
    acidSupport: 'Single-key atomic; limited cross-item transactions (Two-Phase Commit cost)',
    writeAmp: 'Low–Moderate (hash/partition append or RAM mutation)',
    readLatency: '< 1 ms (Redis RAM) · 2–8 ms (DynamoDB SSD)',
    costProfile: 'RAM ~$5–$15 / GB-mo (Redis) · ~$0.25 / GB-mo (DynamoDB)',
  },
  'wide-cassandra': {
    id: 'wide-cassandra',
    shortName: 'Cassandra (Wide-Col)',
    fullName: 'Apache Cassandra / ScyllaDB — Wide-Column LSM-Tree',
    dataStructure: 'MemTable + Commit Log + Sorted String Tables (SSTables) + Bloom Filters',
    accessPattern: 'Partition key lookup + ordered Clustering-key range scans',
    acidSupport: 'Tunable Quorum (R + W > N); no multi-partition ACID joins',
    writeAmp: 'Sequential append fast; background Compaction Write Amp (10–30×)',
    readLatency: '2–15 ms (point/slice; degrades if tombstones accumulate)',
    costProfile: '~$0.08–$0.18 / GB-mo (local NVMe, RF=3)',
  },
  'doc-mongo': {
    id: 'doc-mongo',
    shortName: 'MongoDB (Document)',
    fullName: 'MongoDB — Document Store (WiredTiger B-Tree)',
    dataStructure: 'Binary JSON (BSON) documents on WiredTiger B-Tree + secondary indexes',
    accessPattern: 'Fetch/update self-contained nested aggregate trees + flexible attributes',
    acidSupport: 'Single-document atomic; multi-doc snapshot txns add coordination cost',
    writeAmp: 'Moderate (document rewrite on growth + secondary index maintenance)',
    readLatency: '2–12 ms (indexed document lookup)',
    costProfile: '~$0.15–$0.30 / GB-mo (SSD replica set)',
  },
  'search-es': {
    id: 'search-es',
    shortName: 'Elasticsearch (Search)',
    fullName: 'Elasticsearch / OpenSearch — Inverted Index & Vector Search',
    dataStructure: 'Inverted Index (Lucene segments) + BM25 + HNSW Vector Graph + DocValues',
    accessPattern: 'Full-text matching, fuzzy typos, multi-facet aggregations, k-NN vectors',
    acidSupport: 'Eventual Near-Real-Time (NRT, ~1 s refresh); NOT a transactional system of record',
    writeAmp: 'High (segment immutable rewrite + tokenization + merge)',
    readLatency: '5–40 ms (multi-shard scatter-gather)',
    costProfile: '~$0.20–$0.45 / GB-mo (heavy RAM/heap + SSD)',
  },
  tsdb: {
    id: 'tsdb',
    shortName: 'Time-Series (TSDB)',
    fullName: 'TimescaleDB / InfluxDB / Prometheus — Time-Series Database (TSDB)',
    dataStructure: 'Time-partitioned chunks + Delta-of-Delta timestamps + Gorilla XOR float compression',
    accessPattern: 'High-rate append (entity, timestamp) + time-window rollups + TTL chunk drop',
    acidSupport: 'Append-focused durability; minimal multi-row update support',
    writeAmp: 'Very Low (sequential time-chunk append + 10× compression)',
    readLatency: '5–50 ms (vectorized time-range scan)',
    costProfile: '~$0.02–$0.08 / GB-mo (compressed chunks)',
  },
  'object-s3': {
    id: 'object-s3',
    shortName: 'Amazon S3 (Object)',
    fullName: 'Amazon Simple Storage Service (S3) — Object / Binary Large Object (Blob) Store',
    dataStructure: 'Immutable byte streams + Metadata index + Reed–Solomon Erasure Coding (EC)',
    accessPattern: 'Write-once / Read-many large objects (KB to TB) by bucket + key prefix',
    acidSupport: 'Read-after-write consistency + conditional Put (If-None-Match); no row updates',
    writeAmp: 'Zero in-place update amp (immutable); ~1.4× Erasure Coding storage overhead',
    readLatency: '40–150 ms Time-To-First-Byte (TTFB), multi-GB/s throughput',
    costProfile: '~$0.023 / GB-mo (11 nines durability via EC)',
  },
};

const ENGINE_ORDER: EngineId[] = [
  'postgres',
  'kv-dynamo',
  'wide-cassandra',
  'doc-mongo',
  'search-es',
  'tsdb',
  'object-s3',
];

interface WorkloadPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  workloadSpec: string;
  question: string;
  candidateOptions: EngineId[];
  correctEngine: EngineId;
  constraints: {
    queryShape: string;
    consistency: string;
    writeProfile: string;
    scaleAndCost: string;
  };
  scores: Record<EngineId, { fit: number; tag: string; note: string }>;
  stepSummaries: [string, string, string, string];
  failureModeIfWrong: string;
}

const PRESETS: Record<PresetId, WorkloadPreset> = {
  'payments-ledger': {
    id: 'payments-ledger',
    shortLabel: '1. Double-Entry Ledger',
    title: 'Global Double-Entry Payments Ledger',
    workloadSpec: '5,000 write Requests/sec (RPS) · Atomic debit + credit · Recovery Point Objective (RPO) = 0',
    question:
      'Which storage engine satisfies multi-row atomic debit/credit invariants with strict serializable ACID guarantees?',
    candidateOptions: ['postgres', 'wide-cassandra', 'search-es', 'object-s3'],
    correctEngine: 'postgres',
    constraints: {
      queryShape: 'Point balance check + multi-row atomic transfer + date-range audit SQL',
      consistency: 'Strict ACID (Atomicity, Consistency, Isolation, Durability) — zero double-spend',
      writeProfile: '5,000 balanced txn/s (low enough for WAL + B+Tree NVMe or sharded SQL)',
      scaleAndCost: '~12 TB hot ledger; correctness dominates $/GB cost',
    },
    scores: {
      postgres: { fit: 98, tag: 'Optimal Fit', note: 'WAL + MVCC + Serializable/Read-Committed transactions enforce balance ≥ 0.' },
      'kv-dynamo': { fit: 54, tag: 'Limited', note: 'TransactWriteItems caps batch size (100 items) and lacks rich ad-hoc audit SQL.' },
      'wide-cassandra': { fit: 22, tag: 'Dangerous', note: 'No multi-row ACID transactions; eventual consistency risks double-spend.' },
      'doc-mongo': { fit: 68, tag: 'Secondary', note: 'Multi-doc txns work, but relational foreign keys & strict SQL ledger checks lag Postgres.' },
      'search-es': { fit: 10, tag: 'Anti-Pattern', note: 'Near-Real-Time (NRT) index has no transactions and drops updates on split-brain.' },
      tsdb: { fit: 18, tag: 'Mismatch', note: 'Append-only sensor engine; no balance constraints or multi-account atomic swaps.' },
      'object-s3': { fit: 8, tag: 'Anti-Pattern', note: 'Immutable blobs cannot do 5,000 sub-10ms balance updates per second.' },
    },
    stepSummaries: [
      'Inspect the Payments Ledger requirements above and select your prediction before advancing.',
      'Key constraint analysis: multi-row debit/credit must commit or roll back atomically (zero lost cents), with ~5K writes/s fitting comfortably on Relational OLTP.',
      'Compare internal engines below: B+Tree + Write-Ahead Log (WAL) + MVCC gives deterministic ACID isolation; Wide-Column and Search lack cross-row transactions.',
      'Verdict: PostgreSQL (Relational OLTP) is the canonical ledger store. Using Cassandra or Elasticsearch here causes silent balance drift or double-spends.',
    ],
    failureModeIfWrong:
      'Picking an eventually consistent Wide-Column or Search engine allows concurrent withdrawals to read stale balances before writes propagate—causing unrecoverable overdrafts.',
  },
  'iot-telemetry': {
    id: 'iot-telemetry',
    shortLabel: '2. IoT Fleet Telemetry',
    title: 'Connected Fleet IoT Sensor Metrics Pipeline',
    workloadSpec: '500,000 samples/sec append · (device_id, ts, cpu, temp) · 30-day TTL drop · 10:1 compression',
    question:
      'Which storage engine ingests 500K timestamped floats/sec with minimal write amplification and instant TTL chunk expiration?',
    candidateOptions: ['postgres', 'tsdb', 'doc-mongo', 'object-s3'],
    correctEngine: 'tsdb',
    constraints: {
      queryShape: 'Time-windowed downsampling (AVG/P95 over last 6h per device_id)',
      consistency: 'Append-only durability; no cross-device multi-row transactions needed',
      writeProfile: '500,000 immutable points/sec sustained — random B+Tree updates would thrash SSDs',
      scaleAndCost: '~40 TB/month raw; requires Gorilla XOR / Delta-of-Delta compression + O(1) TTL drop',
    },
    scores: {
      postgres: { fit: 42, tag: 'Bottlenecks', note: 'Unpartitioned heap + B+Tree indexes hit Vacuum & random I/O walls at 500K/s; DELETE bloats.' },
      'kv-dynamo': { fit: 48, tag: 'Costly', note: 'Stores every point as a separate item without Gorilla float compression (~10× higher cost).' },
      'wide-cassandra': { fit: 78, tag: 'Viable Alt', note: 'Partitioned by (device_id, day) works well, though lacks native Gorilla compression.' },
      'doc-mongo': { fit: 35, tag: 'Bloated', note: 'Repeating JSON field names per sample inflates storage 5–10×.' },
      'search-es': { fit: 52, tag: 'Heavy', note: 'Tokenizing/indexing every metric wastes CPU & RAM vs columnar TSDB.' },
      tsdb: { fit: 98, tag: 'Optimal Fit', note: 'Time-chunk partitioning + Gorilla XOR compression (~1.37 B/sample) + instant DROP CHUNK TTL.' },
      'object-s3': { fit: 40, tag: 'Too Slow', note: 'Great for cold Parquet archive, but 50–150 ms TTFB fails real-time ingestion/alerting.' },
    },
    stepSummaries: [
      'Examine the 500K samples/sec IoT ingestion specs above and lock in your engine prediction.',
      'Key constraint analysis: writes are pure time-ordered appends, queries scan time ranges, and old data expires every 30 days—making B+Tree row DELETEs fatal.',
      'Observe the internals: Time-Series Databases pack timestamps via Delta-of-Delta + Gorilla XOR float encoding (10× smaller) and drop expired time-chunks in O(1) metadata ops.',
      'Verdict: Time-Series Database (TSDB) wins on ingestion throughput, compression ratio, and zero-vacuum TTL expiration (with Wide-Column as a runner-up).',
    ],
    failureModeIfWrong:
      'Running 500K/s inserts + 30-day row DELETEs on a standard Relational B+Tree triggers Autovacuum storms, index bloat, and SSD Write Amplification collapse.',
  },
  'catalog-search': {
    id: 'catalog-search',
    shortLabel: '3. Faceted Search + Vector',
    title: 'E-Commerce Catalog Discovery & Typo-Tolerant Search',
    workloadSpec: '20,000 query RPS · Fuzzy text + BM25 rank + brand/price facets + vector similarity',
    question:
      'Which engine executes sub-40ms typo-tolerant full-text ranking, multi-facet counts, and vector k-NN over 50M SKUs?',
    candidateOptions: ['kv-dynamo', 'wide-cassandra', 'search-es', 'tsdb'],
    correctEngine: 'search-es',
    constraints: {
      queryShape: 'Tokenized keywords ("wireles headphnes"), BM25 scoring, facet buckets, HNSW vectors',
      consistency: '1-second Near-Real-Time (NRT) lag is acceptable; PostgreSQL stays source of truth',
      writeProfile: 'Low catalog update rate (~300/s) synced via Change Data Capture (CDC)',
      scaleAndCost: '50M products (~200 GB index) kept hot in OS page cache + NVMe',
    },
    scores: {
      postgres: { fit: 60, tag: 'Small Scale', note: 'GIN full-text + pgvector work up to millions, but deep multi-facet counts stall at 20K RPS.' },
      'kv-dynamo': { fit: 12, tag: 'Mismatch', note: 'Exact primary-key lookups cannot tokenize typos or compute price facet histograms.' },
      'wide-cassandra': { fit: 15, tag: 'Mismatch', note: 'Requires exact partition key; arbitrary multi-attribute filters scan the whole cluster.' },
      'doc-mongo': { fit: 50, tag: 'Basic Only', note: 'Secondary B-Tree indexes fail on fuzzy linguistic stemming and BM25 scoring.' },
      'search-es': { fit: 97, tag: 'Optimal Fit', note: 'Inverted Index + BM25 + Columnar DocValues facets + HNSW vector graph in one query.' },
      tsdb: { fit: 8, tag: 'Mismatch', note: 'Built for numeric time series, not natural-language tokenization.' },
      'object-s3': { fit: 5, tag: 'Anti-Pattern', note: 'Zero inverted index; scanning 200 GB of objects per search takes minutes.' },
    },
    stepSummaries: [
      'Read the 20K RPS faceted + fuzzy search requirements above and predict the matching engine.',
      'Key constraint analysis: queries match arbitrary combinations of tokens, typos, price facets, and semantic vectors—impossible with hash or partition-key-only engines.',
      'Observe the internals: Inverted Indexes map every stem to compressed posting lists, DocValues compute facets in columnar RAM, and HNSW navigates semantic vectors.',
      'Verdict: Search Engine (Elasticsearch/OpenSearch) fed via CDC from an OLTP system of record delivers sub-40 ms discovery while keeping source data safe.',
    ],
    failureModeIfWrong:
      'Attempting fuzzy multi-facet search on Key-Value or Wide-Column forces full-table scatter scans, blowing CPU to 100% and P99 latency into seconds.',
  },
  'ugc-media': {
    id: 'ugc-media',
    shortLabel: '4. 50 PB Media Blobs',
    title: 'User-Generated 4K Video Chunks & Photo Store',
    workloadSpec: '50 Petabytes (PB) immutable blobs · 10 MB–2 GB files · 11-nines durability · CDN origin',
    question:
      'Which storage system stores 50 PB of immutable media blobs at ~$0.023/GB-month with 99.999999999% durability?',
    candidateOptions: ['postgres', 'kv-dynamo', 'doc-mongo', 'object-s3'],
    correctEngine: 'object-s3',
    constraints: {
      queryShape: 'Fetch immutable blob by URI key; metadata/permissions stay in Relational OLTP',
      consistency: 'Strong read-after-write on new PUTs; zero in-place byte mutations',
      writeProfile: 'Write-once, read-many (WORM) behind a Content Delivery Network (CDN)',
      scaleAndCost: '50 PB = 50,000,000 GB; 3× SSD replication would bankrupt unit economics!',
    },
    scores: {
      postgres: { fit: 5, tag: 'Anti-Pattern', note: 'Storing 50 PB in BYTEA/TOAST chokes WAL, backups, and costs >10× more.' },
      'kv-dynamo': { fit: 8, tag: 'Item Limit', note: '400 KB max item size in DynamoDB makes 10 MB–2 GB video chunks impossible.' },
      'wide-cassandra': { fit: 14, tag: 'Anti-Pattern', note: 'Large blobs stall LSM compaction and heap GC across the ring.' },
      'doc-mongo': { fit: 20, tag: 'GridFS Costly', note: '16 MB BSON limit forces GridFS chunking on expensive SSDs (~$10M+/mo at 50 PB).' },
      'search-es': { fit: 4, tag: 'Anti-Pattern', note: 'Inverted index stores text tokens, not multi-gigabyte video binaries.' },
      tsdb: { fit: 4, tag: 'Anti-Pattern', note: 'Compressed float/time chunks cannot serve arbitrary video segments.' },
      'object-s3': { fit: 99, tag: 'Optimal Fit', note: 'Reed–Solomon Erasure Coding (1.4× overhead) + HDD/tiered durability at ~$0.023/GB-mo.' },
    },
    stepSummaries: [
      'Review the 50 PB immutable video/photo blob requirements above and select your prediction.',
      'Key constraint analysis: blobs are 10 MB–2 GB, immutable, and 50 PB total—so 3× SSD replication and 400 KB/16 MB item limits immediately disqualify OLTP, KV, and Document DBs.',
      'Observe the internals: Object Storage stripes immutable byte streams across failure domains using Erasure Coding (~1.4× overhead instead of 3×) and pairs with a CDN edge cache.',
      'Verdict: Object/Blob Storage (Amazon S3 / GCS) holds the bytes cheaply while PostgreSQL/KV holds only the lightweight metadata URI and ACLs.',
    ],
    failureModeIfWrong:
      'Putting multi-MB media blobs inside PostgreSQL BYTEA or MongoDB GridFS blows up RAM buffer pools, saturates replication WAL, and multiplies storage spend by 10×.',
  },
};

const STEP_LABELS = [
  '0. Predict (POE)',
  '1. Access Constraints',
  '2. Observe 7-Engine Matrix',
  '3. Explain & Anti-Pattern',
] as const;

export function StorageSelectionMatrixLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('payments-ledger');
  const [step, setStep] = useState<number>(0); // Step-0 POE default
  const [prediction, setPrediction] = useState<EngineId | null>(null);
  const [inspectedEngine, setInspectedEngine] = useState<EngineId>('postgres');

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setInspectedEngine(PRESETS[id].correctEngine);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ssm-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, inspectedEngine, reducedMotion] }
  );

  const showConstraints = step >= 1;
  const showMatrix = step >= 2;
  const showVerdict = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.correctEngine;
  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  const activeEngineSpec = ENGINES[inspectedEngine];
  const activeScore = preset.scores[inspectedEngine];

  return (
    <CustomLab
      title="Storage Engine Selection Matrix & Workload Simulator"
      badge="Interactive Lab · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setInspectedEngine(preset.correctEngine);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Preset Pills & Step Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {PRESETS[id].shortLabel}
              </button>
            ))}
          </div>

          <div className="step-pills">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Step-0 POE Prediction Card (Question stem directly ABOVE Predict: buttons) */}
        <div
          className="panel-box"
          style={{
            padding: '0.65rem 0.85rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.35rem',
            }}
          >
            <strong style={{ fontSize: '0.86rem', color: 'var(--text)' }}>{preset.title}</strong>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {preset.workloadSpec}
            </span>
          </div>

          {/* Prediction Question Stem directly ABOVE Predict: buttons */}
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {preset.question}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.28rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.candidateOptions.map((engId) => {
              const isChosen = prediction === engId;
              const isRight = showVerdict && engId === preset.correctEngine;
              const isWrong = showVerdict && isChosen && engId !== preset.correctEngine;
              return (
                <button
                  key={engId}
                  type="button"
                  className={`step-btn ${isChosen && !showVerdict ? 'active' : ''}`}
                  style={{
                    borderColor: isRight
                      ? 'var(--ok)'
                      : isWrong
                      ? 'var(--danger)'
                      : isChosen
                      ? 'var(--accent)'
                      : undefined,
                    background: isRight
                      ? 'var(--ok-soft)'
                      : isWrong
                      ? 'var(--danger-soft)'
                      : undefined,
                    color: isRight ? 'var(--ok)' : isWrong ? 'var(--danger)' : undefined,
                  }}
                  onClick={() => {
                    setPrediction(engId);
                    setInspectedEngine(engId);
                  }}
                >
                  {ENGINES[engId].shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 1: Decisive Access Constraints */}
        {showConstraints && (
          <div className="lab-grid-2 ssm-anim">
            <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
              <div className="panel-box-title">Query Shape &amp; Consistency Invariant</div>
              <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                <div>
                  <strong>Query Pattern:</strong> {preset.constraints.queryShape}
                </div>
                <div>
                  <strong>Consistency / ACID:</strong> {preset.constraints.consistency}
                </div>
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
              <div className="panel-box-title">Write Profile &amp; Cost Envelope</div>
              <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                <div>
                  <strong>Write Load:</strong> {preset.constraints.writeProfile}
                </div>
                <div>
                  <strong>Scale &amp; Cost:</strong> {preset.constraints.scaleAndCost}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2+: 7-Engine Fit Bar Scorecard + Interactive Engine Internals Inspector */}
        <div className="lab-grid-2">
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.45rem',
              }}
            >
              <div className="panel-box-title" style={{ margin: 0 }}>
                7-Family Storage Fit Matrix (Click Any Engine)
              </div>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {showMatrix ? 'Scored 0–100' : 'Advance to Step 2 to reveal fit'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {ENGINE_ORDER.map((id) => {
                const eng = ENGINES[id];
                const sc = preset.scores[id];
                const isSelected = inspectedEngine === id;
                const barColor =
                  !showMatrix
                    ? 'var(--border-strong)'
                    : sc.fit >= 90
                    ? 'var(--ok)'
                    : sc.fit >= 60
                    ? 'var(--accent)'
                    : sc.fit >= 35
                    ? 'var(--warn)'
                    : 'var(--danger)';

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setInspectedEngine(id)}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '142px 1fr 78px',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.32rem 0.45rem',
                      borderRadius: '6px',
                      border: `1px solid ${isSelected ? 'var(--accent)' : 'var(--border)'}`,
                      background: isSelected ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: isSelected ? 700 : 600,
                        color: 'var(--text)',
                      }}
                    >
                      {eng.shortName}
                    </span>

                    <div
                      style={{
                        height: '12px',
                        borderRadius: '4px',
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: showMatrix ? `${sc.fit}%` : '12%',
                          height: '100%',
                          background: barColor,
                          transition: reducedMotion ? 'none' : 'width 0.28s ease',
                        }}
                      />
                    </div>

                    <span
                      className="mono"
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        textAlign: 'right',
                        color: showMatrix ? barColor : 'var(--text-faint)',
                      }}
                    >
                      {showMatrix ? `${sc.fit}% · ${sc.tag.split(' ')[0]}` : 'Locked'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Engine Internals & Trade-off Inspector */}
          <div className="panel-box ssm-anim" style={{ padding: '0.65rem 0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
              <Database size={14} style={{ color: 'var(--accent)' }} />
              <strong style={{ fontSize: '0.82rem', color: 'var(--text)' }}>{activeEngineSpec.fullName}</strong>
            </div>

            <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.32rem' }}>
              <div>
                <strong>Internal Structure:</strong> {activeEngineSpec.dataStructure}
              </div>
              <div>
                <strong>Sweet-Spot Access:</strong> {activeEngineSpec.accessPattern}
              </div>
              <div>
                <strong>Consistency / ACID:</strong> {activeEngineSpec.acidSupport}
              </div>
              <div>
                <strong>Write Amplification:</strong> {activeEngineSpec.writeAmp}
              </div>
              <div>
                <strong>Latency &amp; Cost:</strong> {activeEngineSpec.readLatency} · {activeEngineSpec.costProfile}
              </div>
              {showMatrix && (
                <div
                  style={{
                    marginTop: '0.25rem',
                    padding: '0.45rem 0.6rem',
                    borderRadius: '6px',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <strong>Why {activeScore.fit}% on this workload:</strong> {activeScore.note}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Step Summary / POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass} ssm-anim`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.83rem' }}>
            {showVerdict ? (
              prediction === null || predictionMatched ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              {showVerdict && (
                <div style={{ marginTop: '0.3rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Failure Mode Guardrail:</strong> {preset.failureModeIfWrong}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
