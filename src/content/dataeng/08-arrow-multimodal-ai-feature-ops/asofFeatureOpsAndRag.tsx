import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, StateTrace } from '@/primitives';
import { ArrowZeroCopyAsofLab } from './labs/ArrowZeroCopyAsofLab';

function AsofLeakageTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Point-in-time ASOF join timeline showing feature event timestamp, ingestion availability lag delta, and prediction timestamp"
    >
      <defs>
        <marker id="asofArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Time axis */}
      <line x1="40" y1="120" x2="780" y2="120" stroke="var(--border-strong)" strokeWidth="2.5" markerEnd="url(#asofArrow)" />
      <text x="772" y="140" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        time t →
      </text>

      {/* Feature f1 */}
      <circle cx="130" cy="120" r="6" fill="var(--ok)" />
      <rect x="65" y="42" width="130" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="130" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f1: val=5 (12:28)
      </text>
      <text x="130" y="77" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        avail_ts = 12:33
      </text>
      <text x="130" y="91" textAnchor="middle" fontSize="7.3" fill="var(--ok)">
        Safe for online &amp; offline
      </text>

      {/* Feature f2 (in-flight lag!) */}
      <circle cx="370" cy="120" r="6" fill="var(--warn)" />
      <rect x="275" y="42" width="190" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="370" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        f2: val=14 (event 12:42)
      </text>
      <text x="370" y="77" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        CDC lag Δ=5m → avail 12:47!
      </text>
      <text x="370" y="91" textAnchor="middle" fontSize="7.3" fill="var(--warn)">
        NOT in Redis yet at 12:44!
      </text>

      {/* Prediction Event */}
      <line x1="495" y1="30" x2="495" y2="178" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="495" cy="120" r="7" fill="var(--accent)" />
      <rect x="420" y="152" width="150" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="495" y="172" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Prediction t_p = 12:44
      </text>
      <text x="495" y="188" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Model queries online Redis
      </text>

      {/* Feature f3 (future leak!) */}
      <circle cx="660" cy="120" r="6" fill="var(--danger)" />
      <rect x="575" y="42" width="170" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="660" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        f3: val=19 (12:55)
      </text>
      <text x="660" y="77" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Occurs AFTER t_p!
      </text>
      <text x="660" y="91" textAnchor="middle" fontSize="7.3" fill="var(--danger)">
        Equi-join leaks the future!
      </text>
    </svg>
  );
}

export const asofFeatureOpsAndRagTopic: Topic = {
  id: 'asof-feature-ops-and-rag',
  number: '8.3',
  title: 'Point-in-Time ASOF Feature Joins, Incremental RAG & Interactive Lab',
  summary:
    'Prevent offline/online feature leakage and training-serving skew via strict ASOF temporal invariants, build incremental content-hashed RAG embedding DAGs with ACL tombstones, and experiment in the Chapter 8 lab.',
  status: 'ready',
  sections: [
    {
      id: 'point-in-time-asof-joins',
      number: '8.3.1',
      title: 'Point-in-Time (ASOF) Feature Joins & Training-Serving Skew',
      depth: 'mechanism',
      summary:
        'Why naive table joins leak future labels into training sets, how CDC ingestion lag creates subtle availability skew, and how DuckDB/Spark/Feature Stores execute ASOF joins cleanly.',
      terms: ['ASOF JOIN', 'feature leakage', 'training-serving skew', 'availability timestamp', 'Feast', 'Tecton'],
      slides: [
        {
          id: 'feature-leakage-primer',
          title: 'Basics: What Are Feature Leakage, Training-Serving Skew & ASOF Joins?',
          subtitle: 'Why an ML model with 0.98 offline test accuracy can fail catastrophically on live checkout traffic.',
          tag: 'Basics & Vocabulary',
          takeaway: 'An ASOF JOIN matches each prediction event with the most recent feature value that was actually available BEFORE or AT the prediction timestamp.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Two Silent ML Data Bugs</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Future Feature Leakage:</strong> Joining historical orders to a mutable user table lets a checkout at <code>12:44</code> accidentally read a chargeback flag or lifetime spend updated at <code>12:55</code>!</li>
                  <li><strong>Training-Serving Skew:</strong> Offline training sees a feature at <code>12:42</code>, but because the streaming pipeline took 5 minutes to update Redis, the live model at <code>12:44</code> saw an older value!</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Point-in-Time ASOF Join (Plain English)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>ASOF JOIN:</strong> A temporal join meaning “for each label row at time <code>t_p</code>, attach the latest feature snapshot for that user with timestamp <code>&le; t_p</code>.”</li>
                  <li><strong>Availability Timestamp (<code>t_avail</code>):</strong> The exact moment the feature landed in the online store (<code>t_event + pipeline_lag</code>)—ensuring 100% parity between training and serving.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['ASOF JOIN', 'feature leakage', 'training-serving skew', 'availability timestamp'],
          notes: (
            <>
              <p>
                Read the left card first: when building fraud or recommendation training tables, a plain SQL{' '}
                <code>JOIN ON user_id</code> is almost always wrong because user features change over time. Worse, even
                joining on <code>feature_event_ts &le; pred_ts</code> still hides subtle{' '}
                <strong>ingestion-lag skew</strong> if your streaming pipeline takes several minutes to reach Redis.
              </p>
              <p>
                On the right card, an <strong>ASOF JOIN</strong> using <strong>availability time</strong> reconstructs
                the exact feature vector the live model actually saw at the millisecond it made its prediction.
              </p>
            </>
          ),
        },
        {
          id: 'asof-formal-invariant',
          title: 'The Temporal Causality Invariant: Event Time vs. Availability Time',
          subtitle: 'Training on what happened before t_p vs. what the online store could actually observe at t_p.',
          tag: 'Formal Theory',
          takeaway: 'Prevent future leakage with feature_ts ≤ t_pred, and eliminate ingestion-lag training-serving skew by joining on feature_avail_ts ≤ t_pred.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AsofLeakageTimelineSvg />
              <Derivation
                title="Point-in-Time ASOF Join Predicate & Tie-Breaking"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Naive Equi-Join (Catastrophic Future Leakage)',
                    tex: '\\text{Join}(L, F): \\; L.\\text{entity\\_id} = F.\\text{entity\\_id} \\land F.\\text{is\\_latest} = \\text{true}',
                    note: 'Pulls f3 (12:55) for a checkout that occurred at 12:44—including post-checkout fraud flags or refunds!',
                  },
                  {
                    label: '2. Classic Event-Time ASOF Join (Prevents Future Leakage)',
                    tex: 'f^*(L_i) = \\arg\\max_{f \\in F} \\{ f.t_{\\text{event}} \\mid f.\\text{id} = L_i.\\text{id} \\land f.t_{\\text{event}} \\le L_i.t_{\\text{pred}} \\}',
                    note: 'Selects f2 (12:42). Safe against future causality, EXCEPT if CDC lag Δ > 2m means Redis did not yet have f2 at 12:44!',
                  },
                  {
                    label: '3. Strict Availability-Time ASOF Join (Zero Training-Serving Skew)',
                    tex: 'f^*(L_i) = \\arg\\max_{f \\in F} \\{ f.t_{\\text{avail}} \\mid f.\\text{id} = L_i.\\text{id} \\land f.t_{\\text{avail}} \\le L_i.t_{\\text{pred}} \\}, \\quad t_{\\text{avail}} = t_{\\text{ingest}}',
                    note: 'Selects f1 (avail 12:33 <= 12:44), matching 100% what the online Redis/DynamoDB feature server returned in production at 12:44.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['ASOF JOIN', 'feature_avail_ts', 'causality leakage', 'online-offline parity'],
          notes: (
            <>
              <p>
                Notice the subtle distinction between <strong>feature leakage</strong> and{' '}
                <strong>training-serving skew</strong>:
              </p>
              <ul>
                <li>
                  <strong>Future Leakage</strong> happens when training sees data from <code>t &gt; t_pred</code>{' '}
                  (e.g., using a customer’s <code>total_lifetime_spend</code> column from a slowly changing dimension
                  snapshot overwritten after the prediction). Offline validation AUC shoots to 0.99; live deployment
                  tanks.
                </li>
                <li>
                  <strong>Ingestion-Lag Skew</strong> happens when <code>f.t_event &le; t_pred</code>, yet your
                  streaming Flink/CDC pipeline takes 5 minutes (<code>Δ = 5m</code>) to land that feature into online
                  Redis. If offline training joins on <code>f.t_event &le; t_pred</code> while online inference only sees
                  features with <code>f.t_avail &le; t_pred</code>, the feature distribution shifts between training and
                  serving! Logging <strong>feature store write timestamp</strong> (<code>t_avail</code>) or logging
                  the exact inference-time feature vector directly (<strong>feature logging</strong>) closes this gap
                  completely.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'asof-sql-execution',
          title: 'Executing ASOF Joins in DuckDB / Lakehouses Without O(N × M) Blowup',
          subtitle: 'Why naive inequality joins explode into Cartesian products—and how sorted merge-ASOF runs in O(N log N).',
          tag: 'Execution Internals',
          fragments: 1,
          takeaway: 'Never write an unbounded inequality join + ROW_NUMBER() across petabytes; use native ASOF JOIN (sort-merge O(N+M)) or bounded TTL lookback windows.',
          visual: (
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Naive Inequality Join (O(N × M) Explosion)
                  </div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.55rem',
                      borderRadius: 6,
                      background: 'var(--bg-code)',
                      fontSize: '0.75rem',
                      overflowX: 'auto',
                    }}
                  >
{`-- Warning: explodes intermediate shuffle by 1,000x!
SELECT * FROM (
  SELECT l.*, f.tx_count_1h,
    ROW_NUMBER() OVER (
      PARTITION BY l.event_id
      ORDER BY f.avail_ts DESC
    ) AS rn
  FROM labels l
  JOIN features f
    ON l.user_id = f.user_id
   AND f.avail_ts <= l.pred_ts
) WHERE rn = 1;`}
                  </pre>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Native ASOF JOIN + TTL Bound (O(N + M) Merge)
                  </div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.55rem',
                      borderRadius: 6,
                      background: 'var(--bg-code)',
                      fontSize: '0.75rem',
                      overflowX: 'auto',
                    }}
                  >
{`-- DuckDB / Snowflake / ClickHouse native ASOF JOIN
SELECT l.event_id, l.pred_ts, f.tx_count_1h
FROM labels l
ASOF LEFT JOIN features f
  ON l.user_id = f.user_id
 AND l.pred_ts >= f.avail_ts
-- Always enforce max lookback TTL (e.g. 30 days)
WHERE f.avail_ts >= l.pred_ts - INTERVAL '30 days'
   OR f.avail_ts IS NULL;`}
                  </pre>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['ASOF LEFT JOIN', 'sort-merge ASOF', 'TTL lookback', 'Cartesian explosion'],
          notes: (
            <p>
              If a user has 5,000 historical feature snapshots and 200 prediction events, a plain{' '}
              <code>f.avail_ts &le; l.pred_ts</code> SQL join generates up to <code>5,000 × 200 = 1,000,000</code>{' '}
              intermediate rows per user before <code>ROW_NUMBER()</code> discards 99.9% of them! Native{' '}
              <code>ASOF JOIN</code> (supported in DuckDB, Polars, Snowflake, ClickHouse, and Spark time-series
              patterns) sorts both sides by <code>(entity_id, ts)</code> and sweeps two pointers in a single{' '}
              <code>O(N + M)</code> linear pass—and adding a bounded <code>TTL</code> window guarantees partition
              pruning.
            </p>
          ),
        },
      ],
    },
    {
      id: 'incremental-rag-dags-and-lab',
      number: '8.3.2',
      title: 'Automated Incremental RAG/Embedding Refresh DAGs & Interactive Lab',
      depth: 'sota',
      summary:
        'Design idempotent, content-hashed RAG ingestion pipelines that avoid redundant GPU re-embedding, propagate ACL/document tombstones cleanly, and explore the Chapter 8 interactive lab.',
      terms: ['incremental RAG', 'content hash', 'Merkle chunking', 'ACL tombstone', 'hybrid vector search'],
      slides: [
        {
          id: 'incremental-rag-state-trace',
          title: 'Incremental RAG Refresh: Content Hashing & Tombstone Propagation',
          subtitle: 'Re-embedding 10M corporate docs every night wastes $10k/run—track chunk-level SHA-256 hashes and ACL deletes.',
          tag: '2024–2026 SOTA',
          visual: (
            <StateTrace
              title="Incremental RAG Pipeline State Transitions (Doc v1 → Edit → Delete)"
              columns={['Pipeline Artifact', 'State', 'Transition']}
              steps={[
                {
                  label: 'Initial Doc Ingest',
                  summary: 'Doc #42 arrives with 3 semantic chunks [C1, C2, C3]; none exist in chunk state table, so all 3 are embedded and upserted.',
                  status: 'normal',
                  state: {
                    DocVersion: 'v1 (3 chunks)',
                    ChunkHashes: 'H(C1)=a1, H(C2)=b2, H(C3)=c3',
                    GpuEmbedCalls: '3 calls',
                    VectorIndex: 'ids [42#0, 42#1, 42#2] LIVE',
                  },
                },
                {
                  label: 'Minor Paragraph Edit',
                  summary: 'Author edits only paragraph 2 (C2 → C2*). Content-hash diff skips embedding C1 and C3 completely, saving 67% GPU cost.',
                  status: 'ok',
                  state: {
                    DocVersion: 'v2 (3 chunks, C2* modified)',
                    ChunkHashes: 'H(C1)=a1 (HIT), H(C2*)=f9 (MISS), H(C3)=c3 (HIT)',
                    GpuEmbedCalls: '1 call (C2* only!)',
                    VectorIndex: '42#1 overwritten; 42#0 & 42#2 untouched',
                  },
                },
                {
                  label: 'Doc Deleted / ACL Revoked',
                  summary: 'Source document deleted in Notion/Confluence (or permission changed). CDC emits Tombstone so stale vectors are purged from search index.',
                  status: 'fault',
                  state: {
                    DocVersion: 'DELETED (Tombstone)',
                    ChunkHashes: 'purged from state table',
                    GpuEmbedCalls: '0 calls',
                    VectorIndex: 'DELETE WHERE doc_id=42 (prevents unauthorized leak!)',
                  },
                },
              ]}
            />
          ),
          terms: ['chunk hash diffing', 'tombstone deletion', 'ACL propagation', 'CDC'],
          notes: (
            <>
              <p>
                A notorious production RAG failure mode is <strong>orphan &amp; stale-ACL vector leakage</strong>: an
                engineer builds a nightly script that embeds newly added documents and calls <code>upsert()</code> on a
                vector DB (LanceDB, pgvector, Qdrant, Milvus), but forgets to propagate <strong>deletes and permission
                revocations</strong>. Months later, a fired employee’s confidential HR doc or an outdated pricing PDF
                still surfaces in LLM RAG answers!
              </p>
              <Callout kind="invariant" title="Three Rules for Production RAG Pipelines">
                (1) Key vector records deterministically by <code>(doc_id, chunk_idx, chunk_sha256)</code> so retries
                are idempotent; (2) diff incoming chunk hashes against the lakehouse state table so unchanged chunks
                never pay GPU embedding cost; and (3) treat CDC <code>DELETE</code> and ACL-change events as
                first-class tombstones that delete stale chunk IDs atomically.
              </Callout>
            </>
          ),
        },
        {
          id: 'lab-ch8-arrow-asof',
          title: 'Interactive Lab: Arrow Zero-Copy Buffers & ASOF Leakage Detector',
          subtitle: 'Inspect 64B-aligned Arrow buffers, quantify copy amplification across transports, and scrub prediction timestamps to trigger/fix ASOF leakage.',
          tag: 'Interactive Lab',
          visual: <ArrowZeroCopyAsofLab />,
          terms: ['Arrow IPC', 'ADBC', 'ASOF JOIN', 'training-serving skew'],
          notes: (
            <p>
              Use both tabs in the lab: first inspect how Arrow’s 3-buffer layout (Validity Bitmap, Offsets, Data)
              eliminates pointer-chasing and compare <code>0x</code> copy FFI against <code>5x</code> copy JDBC. Then
              switch to the <strong>ASOF Leakage Simulator</strong>, set <code>Δ = 5 min</code> CDC lag, and compare{' '}
              <code>asof-event-ts</code> vs <code>asof-avail-ts</code> at <code>t_pred = 12:44</code> to observe exact
              training-serving skew!
            </p>
          ),
        },
        {
          id: 'check-asof-rag',
          title: 'Retrieval Check: Diagnosing Offline-Online Feature Skew',
          subtitle: 'Why a fraud model with 0.96 offline AUC degraded to 0.71 live AUC with zero code bugs in inference.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A fraud-detection team trains an XGBoost model using an offline Spark SQL join: features.feature_event_ts <= labels.checkout_ts (taking the most recent feature per user). In production, the streaming Flink job takes 4 minutes under peak load to aggregate and write features into Redis. During training-vs-serving replay, 18% of checkouts receive a strictly older tx_count_1h value in Redis than what Spark joined offline."
              prompt="What caused the 18% discrepancy, and what fixes training-serving parity?"
              options={[
                {
                  id: 'a',
                  label: 'Spark used Arrow C Data Interface instead of JDBC, which changed floating-point precision in Redis',
                  detail: 'Arrow preserves exact IEEE-754 float bits',
                },
                {
                  id: 'b',
                  label: 'XGBoost requires an incremental RAG tombstone DAG to synchronize Redis keys',
                  detail: 'RAG tombstones manage document embeddings, not tabular velocity features',
                },
                {
                  id: 'c',
                  label: 'Using native ASOF JOIN without a TTL lookback window causes Spark to randomly drop recent rows',
                  detail: 'TTL bounds scan size; it does not explain the 4-minute lag discrepancy',
                },
                {
                  id: 'd',
                  label: 'Ingestion-lag skew: offline joined on feature_event_ts <= checkout_ts, assuming instant 0ms feature availability, whereas online Redis only reflects features once written at avail_ts = event_ts + 4m. Fix: join offline training on feature_avail_ts <= checkout_ts (or log live inference feature vectors directly)',
                  detail: 'Offline training must observe the exact visibility timeline of the online feature store',
                },
              ]}
              correctId="d"
              explanation="Joining on feature_event_ts <= checkout_ts prevents future causality leakage, but it ignores the 4-minute streaming pipeline latency (Δ) before the feature actually arrives in online Redis! Any transaction occurring inside that 4-minute lag window saw the stale feature in production while offline training saw the newer feature. Joining on the feature's availability/write timestamp (avail_ts <= checkout_ts) or training on logged online inference payloads guarantees exact training-serving parity."
            />
          ),
          terms: ['training-serving skew', 'avail_ts', 'feature logging', 'ASOF JOIN'],
          notes: (
            <p>
              In high-stakes ML systems (fraud, ads CTR, dynamic pricing), the gold standard is{' '}
              <strong>inference-time feature logging</strong>: log the exact feature vector served to the model along
              with a <code>prediction_id</code>, and join only the delayed ground-truth label later. That eliminates
              training-serving skew by construction!
            </p>
          ),
        },
      ],
    },
  ],
};
