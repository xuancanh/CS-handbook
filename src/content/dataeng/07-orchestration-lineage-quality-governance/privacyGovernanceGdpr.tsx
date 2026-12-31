import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';
import { LineageQualityGovernanceLab } from './labs/LineageQualityGovernanceLab';

function GdprDeletePathsSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Copy-on-Write partition rewrite vs Merge-on-Read Deletion Vectors and required Iceberg compaction plus snapshot expiration vacuum for GDPR compliance"
    >
      <defs>
        <marker id="gdprBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="gdprOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: CoW */}
      <rect x="14" y="14" width="384" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="206" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        1. Copy-on-Write (CoW) Rewrite
      </text>
      <rect x="28" y="46" width="150" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="103" y="65" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        file_01.parquet (256 MB)
      </text>
      <text x="103" y="81" textAnchor="middle" fontSize="7.8" fill="var(--danger)">
        3 GDPR rows matched
      </text>
      <line x1="178" y1="68" x2="218" y2="68" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#gdprBlue)" />
      <rect x="222" y="46" width="162" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="303" y="65" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        file_01_v2.parquet
      </text>
      <text x="303" y="81" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Rewrites entire 256 MB!
      </text>
      <text x="28" y="114" fontSize="8.2" fill="var(--text-secondary)">
        • Write Amp: High (256 MB written to delete 300 bytes).
      </text>
      <text x="28" y="132" fontSize="8.2" fill="var(--text-secondary)">
        • Read Amp: Zero (readers scan clean Parquet directly).
      </text>
      <text x="28" y="150" fontSize="8.2" fill="var(--danger)">
        • Trap: file_01.parquet STILL on S3 until vacuumed!
      </text>

      {/* Right: MoR Deletion Vectors */}
      <rect x="414" y="14" width="392" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="610" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        2. Merge-on-Read (MoR) + Deletion Vectors (V3)
      </text>
      <rect x="428" y="46" width="162" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="509" y="65" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        file_01.parquet (untouched)
      </text>
      <text x="509" y="81" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Kept in Snapshot N+1
      </text>
      <rect x="616" y="46" width="176" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="704" y="65" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        dv_01.puffin (Roaring64)
      </text>
      <text x="704" y="81" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        O(1) bitmap: row_pos &#123;412, 8991&#125;
      </text>
      <text x="428" y="114" fontSize="8.2" fill="var(--text-secondary)">
        • Write Amp: Tiny (KB Puffin bitmap vs GB Parquet rewrite).
      </text>
      <text x="428" y="132" fontSize="8.2" fill="var(--text-secondary)">
        • Read Amp: Low (one bitmap lookup per file vs N equality scans).
      </text>
      <text x="428" y="150" fontSize="8.2" fill="var(--danger)">
        • Trap: Deleted PII still inside file_01.parquet until compacted!
      </text>

      {/* Bottom Legal Erasure Pipeline */}
      <rect x="14" y="176" width="792" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="196" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Mandatory 3-Step GDPR / CCPA Physical Erasure Pipeline (&le; 30-day SLA)
      </text>
      <text x="410" y="216" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Step 1: DELETE FROM (DV/CoW) → Step 2: rewrite_data_files() (materialize clean Parquet) → Step 3: expire_snapshots() + remove_orphan_files()
      </text>
      <text x="410" y="231" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Only after Step 3 completes (and S3/GCS bucket versioning rules purge old object versions) are PII bytes physically gone.
      </text>
    </svg>
  );
}

export const privacyGovernanceGdprTopic: Topic = {
  id: 'privacy-governance-gdpr',
  number: '7.3',
  title: 'GDPR Right-to-be-Forgotten, Tokenization & Interactive Governance Lab',
  summary:
    'Master physical PII erasure in immutable Parquet/Iceberg lakes (Deletion Vectors vs. CoW rewrites + compaction + snapshot expiration), cryptographic PII tokenization & column masking, and test everything in the interactive Chapter 7 lab.',
  status: 'ready',
  sections: [
    {
      id: 'gdpr-deletes-immutable-lakes',
      number: '7.3.1',
      title: 'GDPR/CCPA Right-to-be-Forgotten in Immutable Parquet & Iceberg Lakes',
      depth: 'internals',
      summary:
        'Why Parquet immutability turns a single DELETE statement into a multi-stage physical erasure workflow involving Deletion Vectors, compaction, snapshot expiration, and bucket versioning.',
      terms: ['GDPR Art. 17', 'CCPA', 'Deletion Vectors', 'Roaring Bitmap', 'Puffin', 'rewrite_data_files', 'expire_snapshots', 'VACUUM'],
      slides: [
        {
          id: 'gdpr-immutable-paradox',
          title: 'The Immutability Paradox: Logical Delete vs. Physical Erasure',
          subtitle: 'Executing DELETE FROM users WHERE user_id = 42 does NOT delete a single byte from S3 or GCS.',
          tag: 'Storage Internals',
          takeaway: 'In an immutable lakehouse, DELETE only advances table metadata; true GDPR physical erasure requires (1) delete commit, (2) data-file compaction, (3) expire_snapshots()/VACUUM, and (4) object-store version purge.',
          visual: <GdprDeletePathsSvg />,
          terms: ['Copy-on-Write', 'Merge-on-Read', 'Deletion Vectors', 'expire_snapshots'],
          notes: (
            <>
              <p>
                Object stores (S3, GCS, ADLS) and Parquet files are <strong>immutable</strong>: you cannot seek to byte
                offset <code>4,192,000</code> inside a compressed, dictionary-encoded Parquet row group and overwrite one
                customer’s email with zeros. Instead, Iceberg and Delta Lake implement deletes in one of two ways:
              </p>
              <ul>
                <li>
                  <strong>Copy-on-Write (CoW):</strong> Rewrites every Parquet file containing even 1 matched user ID
                  into a brand-new Parquet file without that row. Fast for readers, but catastrophic write
                  amplification if daily GDPR erasure touches 1,000 scattered 256 MB files (rewriting 256 GB/day for 1,000
                  rows!).
                </li>
                <li>
                  <strong>Merge-on-Read (MoR) with Deletion Vectors:</strong> Legacy Iceberg V2 wrote positional or
                  equality delete Parquet files that readers had to merge-sort at scan time. Modern{' '}
                  <strong>Delta Lake Deletion Vectors</strong> and <strong>Apache Iceberg V3 Deletion Vectors</strong>{' '}
                  (stored in Puffin files as compressed 64-bit <strong>Roaring Bitmaps</strong>) record exact deleted row
                  positions per data file in kilobytes, bounding write amplification to <code>O(1)</code> bitmap update
                  per touched file.
                </li>
              </ul>
              <Callout kind="pitfall" title="The Time-Travel & S3 Versioning Compliance Trap">
                Even after running <code>DELETE FROM</code> and compacting files via <code>rewrite_data_files()</code>,
                the old Parquet files containing the user’s PII remain reachable via Iceberg Time Travel snapshots! You
                must run <code>expire_snapshots(older_than = T - retention)</code> and{' '}
                <code>remove_orphan_files()</code>—<strong>and</strong> ensure cloud bucket object versioning lifecycle
                policies permanently purge noncurrent S3/GCS versions within the 30-day statutory GDPR Art. 17 window.
              </Callout>
            </>
          ),
        },
        {
          id: 'gdpr-amplification-metrics',
          title: 'Write vs. Read Amplification Across Lakehouse Delete Strategies',
          subtitle: 'Comparing 1,000 scattered user deletions across a 10 TB partitioned user-events table (40,000 × 256 MB files).',
          tag: 'Cost Trade-Offs',
          visual: (
            <MetricChart
              title="Cost of 1,000 Scattered GDPR User Deletions (10 TB Table, 1,000 Touched Files)"
              defaultScale="log"
              items={[
                {
                  label: 'CoW Partition/File Rewrite',
                  sublabel: '1,000 files × 256 MB rewritten immediately',
                  value: 256000,
                  displayValue: '256 GB written',
                  tone: 'danger',
                },
                {
                  label: 'Iceberg V2 Position Delete Files',
                  sublabel: '1,000 tiny Parquet delete files + scan sort overhead',
                  value: 45,
                  displayValue: '45 MB written',
                  tone: 'warn',
                },
                {
                  label: 'Iceberg V3 / Delta Deletion Vectors',
                  sublabel: 'Compressed Roaring64 bitmap (1 DV per file)',
                  value: 4,
                  displayValue: '4 MB written',
                  tone: 'ok',
                },
                {
                  label: 'Crypto-Shredding (Per-User KMS DEK)',
                  sublabel: 'Revoke user DEK in key vault; 0 Parquet rewrites',
                  value: 0.1,
                  displayValue: '0 bytes table I/O',
                  tone: 'accent',
                },
              ]}
              footnote="Note: MoR / Deletion Vectors defer the rewrite cost to scheduled weekly compaction (rewrite_data_files), amortizing 30 days of GDPR requests into a single sweep."
            />
          ),
          terms: ['write amplification', 'read amplification', 'crypto-shredding', 'amortized compaction'],
          notes: (
            <p>
              Notice the fourth bar: <strong>Cryptographic Erasure (Crypto-Shredding)</strong>. If you encrypt PII
              columns per user (or per tenant) with a dedicated Data Encryption Key (DEK) stored in a key-lookup table
              outside the immutable Parquet files, deleting the user’s DEK renders all historical backups and snapshots
              mathematically unreadable in O(1) time without touching petabytes of cold Parquet! In practice, however,
              per-user KMS keys are expensive at 100M+ consumer scale, so teams combine <strong>user-key crypto-shredding</strong>{' '}
              for multi-year cold archives or B2B tenants with <strong>batched Deletion Vectors + periodic compaction</strong>{' '}
              for hot consumer tables.
            </p>
          ),
        },
      ],
    },
    {
      id: 'pii-tokenization-and-lab',
      number: '7.3.2',
      title: 'Fine-Grained PII Tokenization, Column Masking & Interactive Lab',
      depth: 'sota',
      summary:
        'Design deterministic HMAC-SHA256 join tokens vs. vaultless FPE, enforce dynamic catalog row/column masking policies, and practice all Chapter 7 mechanisms in the interactive lab.',
      terms: ['tokenization', 'HMAC-SHA256', 'FPE', 'dynamic masking', 'Unity Catalog', 'Lake Formation', 'ABAC'],
      slides: [
        {
          id: 'pii-tokenization-masking',
          title: 'Tokenization, Peppering & Attribute-Based Column Masking',
          subtitle: 'Keeping joinability across analytical marts while stripping raw PII from 99% of downstream tables.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway: 'Tokenize PII at ingestion (silver boundary) via keyed HMAC-SHA256 so joins work without plaintext PII, and enforce catalog ABAC dynamic masking on raw/vault tables.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    PII Tokenization Patterns
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Never plain SHA-256(email):</strong> Unsalted hashes of emails/phones are trivially
                      reversed via rainbow tables in seconds.
                    </li>
                    <li>
                      <strong>Keyed HMAC-SHA256(K_secret, email):</strong> Deterministic across tables for analytics
                      joins, non-reversible without KMS secret <code>K_secret</code>.
                    </li>
                    <li>
                      <strong>Format-Preserving Encryption (FF1/FPE):</strong> Keeps schema types/lengths valid (e.g.
                      valid-looking SSN/CC format) for legacy BI tools.
                    </li>
                    <li>
                      <strong>Separated Identity Vault:</strong> Only one restricted lookup table holds{' '}
                      <code>(user_token ↔ plaintext_pii)</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Catalog ABAC Dynamic Masking (2024–2026)
                  </div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.55rem',
                      borderRadius: 6,
                      background: 'var(--bg-code)',
                      fontSize: '0.76rem',
                      overflowX: 'auto',
                    }}
                  >
{`-- Unity Catalog / Snowflake / Trino Policy
CREATE FUNCTION mask_email(val STRING)
RETURN CASE
  WHEN is_account_group_member('trust_safety')
    THEN val
  ELSE concat('***@', split(val, '@')[1])
END;

ALTER TABLE raw.users
  ALTER COLUMN email SET MASK mask_email;`}
                  </pre>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Tag-based ABAC (<code>pii=email</code>) propagates masking policies automatically across catalog
                    views and SQL engines (Unity Catalog, Polaris, Lake Formation).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['HMAC-SHA256', 'rainbow table', 'FF1 FPE', 'ABAC', 'dynamic masking'],
          notes: (
            <p>
              A classic Staff-level catch: if your team computes <code>SHA256(email)</code> without a secret KMS key,
              any attacker or curious analyst who downloads the table can brute-force corporate or common emails in
              minutes. Always use a keyed MAC (<code>HMAC-SHA256</code>) with the key stored in KMS/Vault and isolated to
              the ingestion/tokenization service, and classify columns in your catalog using tags (<code>classification=PII</code>)
              integrated with OpenLineage so accidental PII propagation into public datasets triggers an automated CI
              block.
            </p>
          ),
        },
        {
          id: 'lab-ch7-governance',
          title: 'Interactive Lab: Orchestration, Lineage, WAP & GDPR Operations',
          subtitle: 'Experiment with Airflow/Dagster/Temporal semantics, trace column blast radius, trip a WAP circuit breaker, and simulate GDPR Deletion Vectors vs. CoW rewrites.',
          tag: 'Interactive Lab',
          visual: <LineageQualityGovernanceLab />,
          terms: ['OpenLineage', 'WAP', 'Deletion Vectors', 'expire_snapshots'],
          notes: (
            <p>
              Try all three tabs in the lab: (1) trace how <code>amount_cents</code> vs <code>user_email</code>{' '}
              propagates through column-level lineage, (2) inject a <code>-62%</code> volume drop or{' '}
              <code>PSI = 0.41</code> drift to verify that the WAP branch quarantines without touching{' '}
              <code>main</code>, and (3) adjust daily GDPR delete batches to watch CoW rewrite amplification explode
              while MoR Deletion Vectors stay tiny until scheduled compaction + <code>expire_snapshots()</code>.
            </p>
          ),
        },
        {
          id: 'check-gdpr-compliance',
          title: 'Retrieval Check: Physical GDPR Erasure Audit',
          subtitle: 'A privacy auditor flags that deleted EU user emails are still recoverable 45 days after erasure.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your lakehouse runs a nightly Iceberg V2 Merge-on-Read job: DELETE FROM prod.users WHERE user_id IN (...erased_ids...). SELECT * FROM prod.users WHERE user_id = 9912 returns 0 rows. Yet 45 days later, an internal security audit proves user 9912's plaintext email is still physically readable inside S3 Parquet objects."
              prompt="Which complete explanation & remediation closes ALL remaining exposure paths?"
              options={[
                {
                  id: 'a',
                  label: 'SQL DELETE on Iceberg V2 uses Copy-on-Write by default, so S3 objects were already overwritten unless Spark caching was enabled',
                  detail: 'MoR writes delete files, not overwritten Parquet files',
                },
                {
                  id: 'b',
                  label: 'Replacing user_id with SHA256(email) without a secret key in the S3 bucket fixes GDPR exposure without touching historical snapshots',
                  detail: 'Unsalted hashes of emails remain re-identifiable personal data under GDPR',
                },
                {
                  id: 'c',
                  label: 'Enabling OpenLineage ColumnLineageFacet automatically purges upstream S3 Parquet row groups after 30 days',
                  detail: 'OpenLineage is metadata telemetry, not storage GC',
                },
                {
                  id: 'd',
                  label: 'MoR DELETE only added position/equality delete files while leaving the original Parquet row groups intact (plus reachable via Iceberg Time Travel and S3 Versioning). You must: (1) compact via rewrite_data_files() to materialize clean Parquet, (2) run expire_snapshots() + remove_orphan_files() within the 30-day SLA, and (3) configure S3 bucket lifecycle rules to purge noncurrent object versions',
                  detail: 'Physical erasure requires materializing deletes AND pruning both catalog snapshots and object-store versions',
                },
              ]}
              correctId="d"
              explanation="In an immutable Iceberg/Delta lakehouse, Merge-on-Read DELETE only writes a delete marker (position/equality delete file or Deletion Vector) and advances the snapshot pointer. The original Parquet file still holds the deleted PII bytes, remains accessible via FOR SYSTEM_VERSION AS OF time travel until expire_snapshots() + remove_orphan_files() run, and if S3 Bucket Versioning is enabled, deleted objects persist as noncurrent versions until bucket lifecycle expiration cleans them up."
            />
          ),
          terms: ['MoR delete files', 'rewrite_data_files', 'expire_snapshots', 'remove_orphan_files', 'S3 versioning'],
          notes: (
            <p>
              Always verify physical GDPR erasure end-to-end by inspecting an actual S3 prefix and running a time-travel
              query against the oldest retained snapshot ID—if that snapshot still exists past day 30, your legal SLA is
              at risk.
            </p>
          ),
        },
      ],
    },
  ],
};
