import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, StateTrace } from '@/primitives';
import { SkewBackfillFinopsLab } from './labs/SkewBackfillFinopsLab';

export const productionPostmortemsTopic: Topic = {
  id: 'production-postmortems',
  number: '9.3',
  title: 'Real 3 AM Pipeline Postmortems & Interactive Petabyte Ops Lab',
  summary:
    'Dissect three classic real-world production incidents—DST timezone double-counting, silent nullable schema drops inflating revenue, and uncompacted MoR delete-file driver OOMs—and practice skew, compaction, and FinOps tuning in the Chapter 9 lab.',
  status: 'ready',
  sections: [
    {
      id: 'postmortem-dst-and-schema-drop',
      number: '9.3.1',
      title: '3 AM Postmortems #1 & #2: DST Partition Double-Counting & Silent Nullable Column Drops',
      depth: 'internals',
      summary:
        'Trace exact timelines of two silent data corruption failures that exited with status 0 and passed basic row-count checks.',
      terms: ['DST double-counting', 'IANA timezone', 'UTC canonical', 'schema evolution', 'nullable column drop', 'data contract'],
      slides: [
        {
          id: 'three-am-triage-primer',
          title: 'Basics: Why "Exit Code 0" Silent Corruptions Are the Scariest Failures',
          subtitle: 'Define IANA timezones, DST transitions, and mergeSchema traps before stepping through three real 3 AM postmortems.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Loud crashes page immediately; silent semantic corruptions (DST local-hour collisions, dropped nullable columns) pass every exit-code check and poison reports for days.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Timezone &amp; DST Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>IANA Timezone (e.g., <code>America/New_York</code>):</strong> Local wall-clock rules including Daylight Saving Time (DST).</li>
                  <li><strong>Fall-Back Repeat &amp; Spring-Forward Gap:</strong> Twice a year, local clocks either repeat <code>01:00–02:00</code> (November collision!) or skip <code>02:00–03:00</code> completely (March).</li>
                  <li><strong>Canonical UTC:</strong> Storing and partitioning all timestamps in Coordinated Universal Time (<code>UTC</code>) so hours never repeat or vanish.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Schema Drift &amp; Metadata Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong><code>mergeSchema=true</code>:</strong> Lakehouse option that quietly fills missing columns in new Parquet files with <code>NULL</code> instead of failing.</li>
                  <li><strong>COALESCE Null Trap:</strong> Writing <code>gross - COALESCE(discount, 0)</code> turns a missing column into <code>$0</code> discount—quietly inflating revenue!</li>
                  <li><strong>Triage Rule:</strong> Always check <em>timezones</em>, <em>null-rate shifts</em>, and <em>uncompacted delete counts</em> when metrics drift with green jobs.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['IANA timezone', 'UTC canonical', 'mergeSchema', 'data contract'],
          notes: (
            <>
              <p>
                Read both cards before walking through the three postmortems ahead. Any job that throws a Python or Java
                exception pages on-call immediately and stops corrupting tables. Far more dangerous are{' '}
                <strong>exit-code-0 silent corruptions</strong> where every task succeeds cleanly while revenue shifts by
                20% or an entire hour vanishes.
              </p>
              <p>
                Keep these three mechanisms in mind as we trace Postmortems #1, #2, and #3: local wall-clock DST
                transitions, permissive <code>mergeSchema</code> null propagation, and uncompacted delete-file growth.
              </p>
            </>
          ),
        },
        {
          id: 'postmortem-1-dst',
          title: 'Postmortem #1: The Daylight Saving Time (DST) Double-Count & Missing Hour',
          subtitle: 'Why partitioning or windowing by local wall-clock time (America/New_York) breaks twice every year.',
          tag: '3 AM Postmortem',
          visual: (
            <StateTrace
              title="DST Fall-Back Transition (Nov 2, 01:00–02:00 Local) Corrupting Hourly Partitions"
              columns={['Pipeline Stage', 'State / Output', 'Impact']}
              steps={[
                {
                  label: '01:30 EDT (First Pass)',
                  summary: 'Events arrive at 05:30 UTC; pipeline converts to local string "2025-11-02 01:30" (dropping -04:00 offset) and writes partition hour=01.',
                  status: 'normal',
                  state: {
                    UTC_Timestamp: '2025-11-02T05:30:00Z',
                    Local_Naive_Str: '2025-11-02 01:30:00',
                    Partition_Hour: 'dt=2025-11-02/hr=01',
                    Revenue_Count: '$120,000 (Batch 1)',
                  },
                },
                {
                  label: '01:30 EST (Fall-Back Repeat!)',
                  summary: 'One hour later (06:30 UTC), local clocks fall back to 01:30 again. Naive local timestamp maps to the EXACT SAME partition hr=01!',
                  status: 'fault',
                  state: {
                    UTC_Timestamp: '2025-11-02T06:30:00Z',
                    Local_Naive_Str: '2025-11-02 01:30:00 (COLLISION!)',
                    Partition_Hour: 'dt=2025-11-02/hr=01 (OVERWRITE or 2x SUM)',
                    Revenue_Count: 'INSERT OVERWRITE loses $120k OR APPEND doubles 01:00 metrics!',
                  },
                },
                {
                  label: 'Canonical UTC + Display TZ Fix',
                  summary: 'Store & partition ALL timestamps strictly in UTC TIMESTAMP_NTZ/UTC; convert to America/New_York only at the final BI presentation layer.',
                  status: 'ok',
                  state: {
                    UTC_Timestamp: '05:00Z (hr=05) & 06:00Z (hr=06)',
                    Local_Naive_Str: 'Eliminated from storage & keys',
                    Partition_Hour: 'Monotonic UTC partitions (never repeats/skips)',
                    Revenue_Count: '$120k + $118k = exact $238k',
                  },
                },
              ]}
            />
          ),
          terms: ['DST fall-back', 'spring-forward gap', 'TIMESTAMP_LTZ', 'UTC partitioning'],
          notes: (
            <>
              <p>
                Two failures hit teams twice every year on DST Sundays:
              </p>
              <ul>
                <li>
                  <strong>Fall-back (November):</strong> Local hour <code>01:00–02:00</code> happens <em>twice</em>. If an
                  hourly backfill writes <code>INSERT OVERWRITE PARTITION (hr='01')</code>, the second pass silently
                  erases the first hour’s revenue—or if an interval query uses local strings, it double-counts or
                  scrambles event ordering!
                </li>
                <li>
                  <strong>Spring-forward (March):</strong> Local hour <code>02:00–03:00</code> <em>never exists</em>.
                  Jobs scheduled at <code>02:15</code> local time get skipped completely by naive cron/schedulers, or
                  converting naive timestamps raises <code>NonExistentTimeError</code> in Python <code>pytz</code>/<code>zoneinfo</code>.
                </li>
              </ul>
              <Callout kind="invariant" title="Canonical Storage Law">
                Every ingestion, partitioning, watermark, and join timestamp MUST be canonical <strong>UTC</strong>{' '}
                (with explicit timezone offset in wire contracts). Convert to user/store local timezones <em>only</em> in
                final reporting projections!
              </Callout>
            </>
          ),
        },
        {
          id: 'postmortem-2-silent-drop',
          title: 'Postmortem #2: Upstream Silently Dropping a Nullable Column',
          subtitle: 'How a "backward-compatible" Protobuf/Parquet refactor inflated net revenue by +22% without throwing a single error.',
          tag: '3 AM Postmortem',
          fragments: 1,
          takeaway: 'Schema evolution with mergeSchema=true turns a dropped upstream column into all-NULLs—never compute COALESCE(discount_pct, 0) without a drift/null-rate circuit breaker.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    The Silent Corruption Chain
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      Checkout team deprecates <code>discount_cents</code> in Protobuf/JSON (renaming to{' '}
                      <code>promo_discount_cents</code>). Because the field was optional/nullable, Schema Registry
                      allows it!
                    </li>
                    <li>
                      Lakehouse ingestion has <code>mergeSchema=true</code>: new Parquet files lack{' '}
                      <code>discount_cents</code>, so Spark/Trino reads it as <code>NULL</code>.
                    </li>
                    <li>
                      Downstream SQL computes{' '}
                      <code>net_rev = gross_cents - COALESCE(discount_cents, 0)</code>.
                    </li>
                    <li>
                      Row counts, freshness, and exit codes are 100% green—yet reported net revenue jumps{' '}
                      <strong>+22%</strong> for 4 days!
                    </li>
                  </ol>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3-Layer Prevention Guardrails
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Strict Schema Contracts + OpenLineage:</strong> Block PRs dropping/renaming fields that
                      have active <code>ColumnLineageFacet</code> downstream readers unless dual-written during migration.
                    </li>
                    <li>
                      <strong>Null-Rate Circuit Breaker on WAP Branch:</strong> Assert{' '}
                      <code>AVG(CASE WHEN discount_cents IS NULL THEN 1 ELSE 0 END) &lt; 0.65</code> (historically ~45%).
                      Jumping to 100% NULL immediately quarantines the batch!
                    </li>
                    <li>
                      <strong>Avoid Blind COALESCE on Financial Deductions:</strong> Fail loudly or flag missing source
                      columns explicitly via schema version metadata.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['mergeSchema', 'COALESCE trap', 'null-rate circuit breaker', 'Schema Registry'],
          notes: (
            <p>
              Notice why <code>BACKWARD</code> compatibility in a Schema Registry (Chapter 2) does <em>not</em> protect
              against this: deleting an optional field is technically backward-compatible for deserializers, yet
              semantically breaking for SQL transforms that depend on it! Only explicit <strong>column-level lineage
              consumer contracts</strong> plus <strong>WAP null-rate monitors</strong> catch semantic column drops at
              the boundary.
            </p>
          ),
        },
      ],
    },
    {
      id: 'postmortem-mor-oom-and-lab',
      number: '9.3.2',
      title: '3 AM Postmortem #3: Uncompacted MoR Delete-File OOM & Interactive Lab',
      depth: 'sota',
      summary:
        'Diagnose why millions of accumulated Iceberg Merge-on-Read delete files exhaust driver/executor heap during query planning, run the Chapter 9 interactive ops bench, and complete the final triage check.',
      terms: ['MoR delete-file OOM', 'manifest planning', 'equality deletes', 'position deletes', 'Deletion Vectors'],
      slides: [
        {
          id: 'postmortem-3-mor-oom',
          title: 'Postmortem #3: Uncompacted MoR Delete-File Heap Explosion',
          subtitle: 'How a 5-minute Flink CDC upsert stream brought down a 128 GB Trino/Spark cluster 3 weeks later.',
          tag: '3 AM Postmortem',
          fragments: 2,
          takeaway: 'Every MoR streaming micro-batch commits small data + delete files; without automated compaction (rewrite_data_files + rewrite_position_delete_files), planning & scan merge memory grows super-linearly until OOM.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Week 1–2: Silent Accumulation
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Flink commits every 2 minutes in Iceberg V2 Merge-on-Read mode: 720 snapshots/day × 20 days ={' '}
                    <strong>14,400 snapshots</strong> and <strong>420,000 tiny equality/position delete files</strong>{' '}
                    because compaction was disabled during a cluster migration.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Week 3 at 03:00: Driver &amp; Worker OOM
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Spark driver / Trino coordinator runs out of 64 GB heap just loading 420,000 delete-file metadata
                    entries during split planning—and executors OOM building hash sets of equality-delete keys across
                    every surviving Parquet split!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Emergency Recovery &amp; Prevention
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    (1) Compact partition-by-partition via <code>rewrite_data_files</code> +{' '}
                    <code>rewrite_position_delete_files</code>; (2) run <code>rewrite_manifests</code> +{' '}
                    <code>expire_snapshots</code>; (3) adopt Iceberg V3/Delta <strong>Deletion Vectors</strong> and
                    alert whenever <code>delete_file_count / data_file_count &gt; 2</code>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['equality deletes', 'rewrite_position_delete_files', 'rewrite_manifests', 'Deletion Vectors'],
          notes: (
            <p>
              Equality deletes (<code>DELETE</code> by key columns without knowing exact file+row offsets) are especially
              lethal in uncompacted MoR tables: every reader must evaluate all equality-delete files with a higher
              sequence number against every older data file, building large in-memory hash tables per split. In
              2024–2026 pipelines, convert equality deletes to <strong>positional Deletion Vectors</strong> during Flink
              ingestion or frequent asynchronous compaction, and monitor manifest/delete-file ratios as a Tier-1 SRE
              metric!
            </p>
          ),
        },
        {
          id: 'lab-ch9-petabyte-ops',
          title: 'Interactive Lab: Skew, Compaction Pruning & Backfill FinOps Bench',
          subtitle: 'Simulate 8-executor hot-key stragglers, non-sargable partition pruning cliffs, and multi-AZ backfill cost explosions.',
          tag: 'Interactive Lab',
          visual: <SkewBackfillFinopsLab />,
          terms: ['skew simulation', 'compaction pruning', 'FinOps egress', 'backfill concurrency'],
          notes: (
            <p>
              Experiment across all three tabs: (1) raise hot-key skew to 70% and compare <code>Hash Shuffle</code> vs{' '}
              <code>Deterministic Salt</code> vs <code>AQE Skew Split</code>; (2) toggle the{' '}
              <code>DATE(event_ts)</code> cliff under Liquid Clustering to watch scanned bytes jump from 3% to 100%; and
              (3) tune backfill chunk size and concurrency to see downstream saturation and cross-AZ egress billing.
            </p>
          ),
        },
        {
          id: 'check-postmortem-triage',
          title: 'Retrieval Check: 3 AM Multi-Symptom Incident Triage',
          subtitle: 'Synthesize Chapter 9 operational diagnostics on an urgent production page.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="At 03:15 AM on the November DST transition night, three alerts fire simultaneously: (1) Iceberg table `orders_mor` queries fail with `OutOfMemoryError` inside Spark Driver split planning after 3 weeks of Flink CDC upserts; (2) an hourly revenue report partitioned by `America/New_York` local hour shows 50% lower revenue for `01:00`; and (3) a backfill launched to fix last month's data tripped `CommitFailedException` and slowed live dashboards."
              prompt="Which triage plan accurately identifies all three root causes?"
              options={[
                {
                  id: 'a',
                  label: 'All three symptoms stem from cross-AZ Karpenter scheduling; pinning Spark to us-east-1a fixes driver planning, DST overwrites, and backfill concurrency',
                  detail: 'Single-AZ pinning eliminates network egress, not MoR metadata bloat or DST key collisions',
                },
                {
                  id: 'b',
                  label: 'Switch the Iceberg table from Parquet to Arrow IPC on S3 so Spark Driver loads delete files via zero-copy FFI',
                  detail: 'Arrow IPC is an uncompressed wire/RAM format; it does not compact Iceberg delete manifests',
                },
                {
                  id: 'c',
                  label: '(1) Uncompacted MoR delete files/manifests bloated driver planning heap (fix: partition-wise rewrite_data_files + rewrite_manifests + expire_snapshots); (2) DST fall-back repeated local 01:00 hour causing INSERT OVERWRITE collision (fix: partition & store canonically in UTC); (3) Unbounded parallel backfill caused catalog commit contention & downstream saturation (fix: chunked sequential/capped pool + dry-run)',
                  detail: 'Addresses MoR metadata explosion, UTC vs local DST invariants, and bounded backfill concurrency separately',
                },
                {
                  id: 'd',
                  label: 'Enabling spark.sql.adaptive.skewJoin.enabled=true automatically merges uncompacted MoR delete files and converts local timestamps to UTC',
                  detail: 'AQE skewJoin only splits skewed shuffle join partitions at runtime',
                },
              ]}
              correctId="c"
              explanation="Three orthogonal petabyte-ops failure modes hit at once: (1) weeks of streaming MoR upserts without compaction/manifest rewriting cause driver heap OOM during split planning; (2) partitioning by local America/New_York hour makes fall-back 01:00 collide, overwriting the first hour's data—canonical UTC partitioning prevents DST gaps and repeats forever; and (3) an unthrottled backfill floods catalog optimistic commits and starves live SLAs—chunked, pool-capped replays keep production safe."
            />
          ),
          terms: ['MoR compaction', 'UTC partitioning', 'DST fall-back', 'bounded backfill'],
          notes: (
            <p>
              Mastering these operational failure modes—skew bounds, sargable pruning, safe chunked backfills, FinOps
              topology awareness, and 3 AM postmortem root-cause triage—completes your transition from pipeline author to
              Staff/Principal Data Infrastructure Engineer.
            </p>
          ),
        },
      ],
    },
  ],
};
