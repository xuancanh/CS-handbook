import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { PetsDsarCascadeLab } from './labs/PetsDsarCascadeLab';

function DsarPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="GDPR DSAR erasure cascade across OLTP Postgres, Kafka log compaction, Apache Iceberg snapshots, and 30-day immutable WORM backups"
    >
      <defs>
        <marker id="dsarArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="16" width="176" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="102" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">1. Primary OLTP</text>
      <text x="102" y="58" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Postgres / Spanner</text>
      <rect x="26" y="72" width="152" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="102" y="92" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--ok)">DELETE + Tombstone</text>
      <text x="102" y="108" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Write DSAR_REQ log</text>
      <rect x="26" y="128" width="152" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="102" y="147" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--warn)">Risk: WAL &amp; Replicas</text>
      <text x="102" y="163" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Must drain replication lag</text>

      <line x1="192" y1="102" x2="216" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dsarArr)" />

      <rect x="218" y="16" width="186" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="311" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">2. Kafka Event Bus</text>
      <text x="311" y="58" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Append-only log segments</text>
      <rect x="230" y="72" width="162" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="311" y="92" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--purple)">key=uid, value=null</text>
      <text x="311" y="108" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Compaction is async!</text>
      <rect x="230" y="128" width="162" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="311" y="147" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--danger)">Old segments stay 7-30d</text>
      <text x="311" y="163" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Fix: short TTL or DEK shred</text>

      <line x1="406" y1="102" x2="430" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dsarArr)" />

      <rect x="432" y="16" width="186" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="525" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">3. Apache Iceberg</text>
      <text x="525" y="58" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Time-travel Snapshots</text>
      <rect x="444" y="72" width="162" height="46" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="525" y="92" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--teal)">MoR Delete File != Erase</text>
      <text x="525" y="108" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Parquet rows still on S3!</text>
      <rect x="444" y="128" width="162" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="525" y="147" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--ok)">Compact + expire_snapshots</text>
      <text x="525" y="163" textAnchor="middle" fontSize="8" fill="var(--text-muted)">+ remove_orphan_files()</text>

      <line x1="620" y1="102" x2="644" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dsarArr)" />

      <rect x="646" y="16" width="160" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="726" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">4. WORM Backups</text>
      <text x="726" y="58" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">30-90d Immutable S3</text>
      <rect x="658" y="72" width="136" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="726" y="91" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--danger)">Restore = Resurrection!</text>
      <text x="726" y="107" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Re-introduces deleted PII</text>
      <rect x="658" y="128" width="136" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="726" y="147" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--ok)">DEK Shred + DSAR Replay</text>
      <text x="726" y="163" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Prevents zombie data</text>
    </svg>
  );
}

function LinddunVsStrideSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="LINDDUN privacy threat modeling seven categories mapped across Linkability, Identifiability, Non-repudiation, Detectability, Disclosure, Unawareness, and Non-compliance"
    >
      <rect x="14" y="12" width="792" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        LINDDUN Privacy Threat Modeling (Complements STRIDE Security Threat Modeling)
      </text>

      {[
        { letter: 'L', name: 'Linkability', desc: 'Tie two records to same person', col: 'var(--accent)', bg: 'var(--accent-soft)' },
        { letter: 'I', name: 'Identifiability', desc: 'Learn real-world identity', col: 'var(--danger)', bg: 'var(--danger-soft)' },
        { letter: 'N', name: 'Non-repudiation', desc: 'Cannot plausibly deny action', col: 'var(--warn)', bg: 'var(--warn-soft)' },
        { letter: 'D', name: 'Detectability', desc: 'Spot that record/event exists', col: 'var(--purple)', bg: 'var(--purple-soft)' },
        { letter: 'D', name: 'Disclosure', desc: 'Unauthorized payload leak', col: 'var(--danger)', bg: 'var(--danger-soft)' },
        { letter: 'U', name: 'Unawareness', desc: 'User unaware of collection', col: 'var(--teal)', bg: 'var(--teal-soft)' },
        { letter: 'N', name: 'Non-compliance', desc: 'Violates GDPR/CCPA/policy', col: 'var(--warn)', bg: 'var(--warn-soft)' },
      ].map((item, idx) => {
        const x = 24 + idx * 111;
        return (
          <g key={item.name}>
            <rect x={x} y="52" width="103" height="126" rx="8" fill={item.bg} stroke={item.col} strokeWidth="1.4" />
            <text x={x + 51.5} y="80" textAnchor="middle" fontSize="18" fontWeight="800" fill={item.col}>
              {item.letter}
            </text>
            <text x={x + 51.5} y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
              {item.name}
            </text>
            <text x={x + 51.5} y="124" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
              {item.desc.split(' ').slice(0, 3).join(' ')}
            </text>
            <text x={x + 51.5} y="138" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
              {item.desc.split(' ').slice(3).join(' ')}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const ICEBERG_DSAR_SQL = `-- 1. Iceberg Merge-on-Read (MoR) DELETE writes a positional delete file ONLY.
--    The original Parquet file STILL contains user_id = 42 on S3/GCS!
DELETE FROM prod_lake.events WHERE user_id = 42;

-- 2. Compact data + delete files into clean Parquet files without user 42
CALL prod_lake.system.rewrite_data_files(
  table => 'prod_lake.events',
  options => map('delete-file-threshold', '1')
);

-- 3. Drop old time-travel snapshots (within GDPR 30-day SLA!)
CALL prod_lake.system.expire_snapshots(
  table => 'prod_lake.events',
  older_than => TIMESTAMP '2027-01-01 00:00:00'
);

-- 4. Physically unlink unreferenced Parquet files from object storage
CALL prod_lake.system.remove_orphan_files(table => 'prod_lake.events');`;

export const dsarCascadesAdtechLinddunTopic: Topic = {
  id: 'dsar-cascades-adtech-linddun',
  number: '6.2',
  title: 'DSAR Cascades, OHTTP/IPA Ad-Tech & LINDDUN CI Gates',
  summary:
    'Orchestrating GDPR/CCPA deletion cascades across Kafka, Apache Iceberg, and backups; privacy-preserving ad-tech and telemetry (IPA, OHTTP); LINDDUN threat modeling; PII lineage CI gates; and an interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'gdpr-dsar-cascades',
      number: '6.2.1',
      title: 'GDPR/CCPA DSAR Deletion Cascades Across Kafka, Iceberg & Backups',
      depth: 'internals',
      summary:
        'Why SQL DELETE is never enough: handling Kafka log compaction lag, Iceberg Merge-on-Read delete files and snapshot expiration, and WORM backup resurrection.',
      terms: ['DSAR (Art. 17)', 'Kafka Tombstone', 'Iceberg MoR vs CoW', 'Snapshot Expiration', 'Zombie PII Resurrection'],
      slides: [
        {
          id: 'ethics-6-2-1-overview',
          title: 'Why "DELETE FROM users" Fails Across Modern Data Infrastructure',
          subtitle: 'Tracing a GDPR Art. 17 deletion request through OLTP, Kafka, Iceberg, and WORM backups',
          tag: 'Systems Architecture',
          visual: <DsarPipelineSvg />,
          notes: (
            <>
              <p>
                Under GDPR Article 17 (Right to Erasure) and CCPA/CPRA, organizations typically have <strong>30–45 days</strong> to purge a user&apos;s personal data across all production and analytical systems. Yet in modern lakehouse architectures, running <code>DELETE</code> on Postgres leaves three silent copies intact:
              </p>
              <ol>
                <li><strong>Kafka:</strong> Producing a tombstone (<code>key=uid, value=null</code>) does <em>not</em> erase old segment files immediately—<code>log.cleaner</code> only compacts closed segments asynchronously, and non-compacted topics retain raw events until <code>retention.ms</code> expires.</li>
                <li><strong>Apache Iceberg / Delta Lake:</strong> Merge-on-Read (MoR) deletes merely append a small <em>delete file</em> saying &quot;hide row 88 in Parquet file X&quot;—leaving the user&apos;s PII physically sitting on S3 inside old Parquet files and time-travel snapshots!</li>
                <li><strong>WORM Backups:</strong> Immutable backups cannot be edited, so a disaster-recovery restore on Day 15 resurrects deleted users back into OLTP unless you apply crypto-shredding or a <strong>DSAR post-restore replay log</strong>.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'ethics-6-2-1-trace',
          title: 'State Trace: Zombie PII Resurrection vs. Complete DSAR Orchestration',
          subtitle: 'Inspecting storage state across every tier during deletion and disaster recovery',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="DSAR Erasure State Across OLTP, Lakehouse & Disaster Recovery"
              columns={['Storage Layer', 'System State', 'Compliance Delta']}
              steps={[
                {
                  label: '1. Initial Active User',
                  summary: 'User 42 PII exists in Postgres, Kafka segments, Iceberg Parquet, and daily snapshots.',
                  status: 'normal',
                  state: {
                    OLTP_Postgres: 'Row 42 active',
                    Kafka_Topic: 'Segment #19 holds event',
                    Iceberg_S3: 'Parquet_A + Snapshot_101',
                    Backup_Restore: 'No incident',
                  },
                },
                {
                  label: '2. Incomplete Naive Delete',
                  summary: 'App deletes OLTP row and emits Iceberg MoR delete file, skipping compaction, snapshot expiry, and backup replay.',
                  status: 'fault',
                  state: {
                    OLTP_Postgres: 'Row 42 deleted',
                    Kafka_Topic: 'Tombstone sent; Segment #19 still readable',
                    Iceberg_S3: 'Parquet_A STILL on S3 (Snapshot_101 readable!)',
                    Backup_Restore: 'Day 12 restore RESURRECTS Row 42!',
                  },
                },
                {
                  label: '3. Full Orchestrated + Shredded',
                  summary: 'Per-user DEK destroyed, Iceberg rewritten + snapshots expired within SLA, and DSAR tombstones replayed post-restore.',
                  status: 'ok',
                  state: {
                    OLTP_Postgres: 'Row deleted + DEK_42 destroyed',
                    Kafka_Topic: 'Encrypted payload unreadable + tombstone',
                    Iceberg_S3: 'Rewritten Parquet_B; Snapshot_101 expired',
                    Backup_Restore: 'Restore + DSAR replay = zero zombie PII',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the operational trap in Step 2: engineering teams routinely brag that Iceberg supports <code>DELETE FROM</code>, unaware that <strong>Merge-on-Read</strong> prioritizes write speed by leaving the underlying Parquet files untouched until compaction and snapshot expiration run!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-2-1-code',
          title: 'Apache Iceberg Physical Erasure Walkthrough & Check',
          subtitle: 'The mandatory 4-step Iceberg SQL sequence to physically purge Parquet bytes from S3',
          tag: 'Code & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Apache Iceberg Physical GDPR Erasure Sequence"
                filename="iceberg_dsar_purge.sql"
                language="sql"
                code={ICEBERG_DSAR_SQL}
                steps={[
                  {
                    title: 'Logical MoR Delete (Not Physical)',
                    lines: [1, 2, 3],
                    tag: 'Logical Delete',
                    explanation: 'Creates a positional/equality delete marker so queries stop returning user 42, but Parquet files on object storage still hold the bytes.',
                  },
                  {
                    title: 'Rewrite Data Files (Compaction)',
                    lines: [5, 6, 7, 8, 9],
                    tag: 'Physical Rewrite',
                    explanation: 'Produces brand-new Parquet files with user 42 physically omitted, creating a new table snapshot.',
                  },
                  {
                    title: 'Expire Time-Travel Snapshots',
                    lines: [11, 12, 13, 14, 15],
                    tag: 'History Purge',
                    explanation: 'Drops older snapshots that still point to the pre-deletion Parquet files—keep snapshot retention shorter than your GDPR 30-day SLA!',
                  },
                  {
                    title: 'Remove Orphan Files from Object Storage',
                    lines: [17, 18],
                    tag: 'S3 Unlink',
                    explanation: 'Deletes unreferenced Parquet objects from S3/GCS so neither time-travel queries nor raw bucket scans can read the deleted PII.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="Your data lake uses Apache Iceberg with Merge-on-Read deletes and 90-day snapshot retention for time-travel debugging. A user files a GDPR Art. 17 deletion request (30-day statutory SLA). You run DELETE FROM events WHERE user_id = 42 and rewrite_data_files() on Day 2, but do NOT expire snapshots. On Day 35, are you compliant?"
                options={[
                  { id: 'a', label: 'Yes, because rewrite_data_files() overwrites S3 objects in place' },
                  { id: 'b', label: 'Yes, because GDPR exempts analytical Parquet files from erasure requests' },
                  { id: 'c', label: 'No: old Iceberg snapshots remain queryable via AS OF TIME for 90 days and still point to original Parquet files holding user 42' },
                  { id: 'd', label: 'Only if you also emit a Kafka tombstone to the Iceberg table' },
                ]}
                correctId="c"
                explanation="Iceberg snapshots are immutable pointers. Even after rewriting data files, any snapshot from before Day 2 remains valid for 90 days and keeps the original Parquet files alive on S3. You must tighten snapshot expiration below the 30-day SLA (and run remove_orphan_files) or crypto-shred per-user DEKs."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In practice, running <code>rewrite_data_files</code> for every single DSAR request is prohibitively expensive if a lakehouse handles 10,000 deletions/day across petabytes. Production teams batch DSAR user IDs into a nightly/weekly Iceberg compaction sweep (within a 14-day SLA) <em>or</em> combine Iceberg with per-user crypto-shredding so erasure is instantaneous.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'adtech-telemetry-ipa-ohttp',
      number: '6.2.2',
      title: 'Privacy-Preserving Ad-Tech & Telemetry: IPA & OHTTP',
      depth: 'sota',
      summary:
        'Stripping network metadata with Oblivious HTTP (RFC 9458) and replacing cross-site tracking cookies with Interoperable Private Attribution (IPA) and Prio/DAP.',
      terms: ['OHTTP (RFC 9458)', 'HPKE', 'Oblivious Relay', 'IPA (Interoperable Private Attribution)', 'Match Key'],
      slides: [
        {
          id: 'ethics-6-2-2-ohttp',
          title: 'Oblivious HTTP (OHTTP, RFC 9458): Decoupling Who From What',
          subtitle: 'Two-hop Relay + Gateway architecture that strips client IP metadata without breaking TLS',
          tag: 'Protocol Flow',
          visual: (
            <SequenceDiagram
              title="Oblivious HTTP (RFC 9458) Metadata-Stripping Flow"
              actors={[
                { id: 'cli', label: 'Client Device', sublabel: 'Knows IP & Payload' },
                { id: 'rel', label: 'Oblivious Relay', sublabel: 'Independent Org (e.g. Fastly)' },
                { id: 'gw', label: 'Oblivious Gateway', sublabel: 'Target App / Telemetry' },
              ]}
              steps={[
                {
                  from: 'cli',
                  to: 'cli',
                  label: '1. Encapsulate Binary HTTP Request via HPKE',
                  detail: 'Client encrypts inner HTTP telemetry/inference request using the Gateway’s public HPKE key (Hybrid Public Key Encryption).',
                  cost: 'HPKE Seal',
                },
                {
                  from: 'cli',
                  to: 'rel',
                  label: '2. POST Encapsulated Request to Oblivious Relay',
                  detail: 'Relay sees client IP address and TCP timing, but CANNOT decrypt the HPKE ciphertext (knows WHO, not WHAT).',
                  cost: 'Sees IP only',
                },
                {
                  from: 'rel',
                  to: 'gw',
                  label: '3. Relay Strips Client IP & Forwards Ciphertext to Gateway',
                  detail: 'Relay opens a fresh connection from Relay IP to Gateway. Gateway decrypts HPKE payload but NEVER sees client IP (knows WHAT, not WHO)!',
                  cost: 'Sees Payload only',
                },
                {
                  from: 'gw',
                  to: 'cli',
                  label: '4. Gateway Encrypts Response back through Relay',
                  detail: 'Assuming non-collusion between Relay and Gateway operators, neither party can link user IP identity to sensitive telemetry or AI queries.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Standard HTTPS encrypts your payload, <em>not</em> your IP address, TLS fingerprint, or exact request timestamps. When a browser sends telemetry—or when a mobile app queries an AI safety filter—seeing the client IP lets the server link requests across sessions into a behavioral dossier.
              </p>
              <p>
                <strong>OHTTP (RFC 9458)</strong> achieves lightweight anonymity in a single round-trip (far faster than 3-hop Tor): an independent <strong>Oblivious Relay</strong> terminates the user&apos;s TCP/TLS connection and strips the IP address, forwarding an <strong>HPKE-encrypted</strong> Binary HTTP blob to the <strong>Oblivious Gateway</strong>. Provided the Relay and Gateway do not collude, nobody learns both <em>who</em> sent the request and <em>what</em> was inside it!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-2-2-ipa',
          title: 'Ad-Tech Attribution Without Cookies: IPA vs. Prio/DAP Telemetry',
          subtitle: 'Replacing third-party tracking graphs with secret-shared MPC match keys and DP outputs',
          tag: 'Ad-Tech & Check',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">IPA (Interoperable Private Attribution)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Proposed by Mozilla/Meta/W3C PATCG to measure ad conversions without cross-site tracking IDs. The browser holds an encrypted <strong>Match Key</strong>, secret-shares impressions &amp; conversions across <strong>3 non-colluding MPC helper servers</strong>, runs an oblivious join/attribution circuit, and releases <strong>DP-noised campaign totals</strong>.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Prio / DAP (IETF Telemetry Standard)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Used in Firefox/Apple/ISRG telemetry (and paired with OHTTP): each client splits a histogram vector into secret shares for 2 aggregators plus a zero-knowledge <strong>SNIP proof</strong> that values are valid (preventing poisoning), then adds central DP before publishing!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <CheckQuestion
                  prompt="In an OHTTP deployment, an engineering team accidentally hosts both the Oblivious Relay and the Oblivious Gateway on their own AWS account using the same ALB access-log stream. What happens to the OHTTP privacy guarantee?"
                  options={[
                    { id: 'a', label: 'HPKE encryption automatically hides the IP address inside the ALB access log' },
                    { id: 'b', label: 'OHTTP switches to 3-party MPC automatically when hosted on one cloud' },
                    { id: 'c', label: 'The Relay drops packets because OHTTP requires Tor exit nodes' },
                    { id: 'd', label: 'Non-collusion collapses: correlating timestamps/request sizes across the two logs re-links client IP to decrypted payloads' },
                  ]}
                  correctId="d"
                  explanation="OHTTP’s security relies strictly on organizational non-collusion between Relay and Gateway. Running both hops inside the same operator’s infrastructure (especially sharing logs) lets the operator correlate Relay ingress IPs with Gateway decrypted payloads."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how OHTTP and IPA complement each other: browsers can submit encrypted IPA/DAP reports <em>through</em> an OHTTP Relay so even the helper aggregators never learn the reporting user&apos;s IP address!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'linddun-ci-lineage-lab',
      number: '6.2.3',
      title: 'LINDDUN Threat Modeling, PII Lineage CI Gates & Lab',
      depth: 'mechanism',
      summary:
        'Systematic privacy threat modeling with LINDDUN, enforcing schema-level PII annotations and column-level OpenLineage CI gates, and practicing in the interactive lab.',
      terms: ['LINDDUN', 'STRIDE vs LINDDUN', 'Protobuf PII Annotations', 'OpenLineage CI Gate', 'Column-Level Lineage'],
      slides: [
        {
          id: 'ethics-6-2-3-linddun',
          title: 'LINDDUN: Systematic Privacy Threat Modeling',
          subtitle: 'Seven threat lenses covering hard privacy (crypto/unlinkability) and soft privacy (consent/compliance)',
          tag: 'Threat Modeling',
          visual: <LinddunVsStrideSvg />,
          notes: (
            <>
              <p>
                Security engineers use <strong>STRIDE</strong> (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege). Privacy engineers complement STRIDE with <strong>LINDDUN</strong> (Deng et al., 2011; Wuyts et al.):
              </p>
              <ul>
                <li><strong>Hard privacy threats (L-I-N-D-D):</strong> Linkability (correlating two sessions), Identifiability (naming the user), Non-repudiation (user can&apos;t deny sending a message—note: good for banking security, bad for whistleblowing!), Detectability (attacker spots a record exists, e.g., cache-timing whether someone is in a table), Disclosure.</li>
                <li><strong>Soft privacy threats (U-N):</strong> Unawareness (missing transparency/notice) and Non-compliance (breaking GDPR/CCPA/purpose rules).</li>
              </ul>
            </>
          ),
        },
        {
          id: 'ethics-6-2-3-lineage',
          title: 'PII Lineage CI Gates: Catching Privacy Leaks Before Merge',
          subtitle: 'Enforcing schema privacy tiers and blocking unauthorized joins in CI/CD',
          tag: 'CI/CD Engineering',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Schema-as-Contract Annotations</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Every Protobuf/Avro/SQL field requires compile-time tags: <code>tier = SPII | PII | QUASI | PUBLIC</code>, <code>ttl_days</code>, and <code>allowed_purposes</code>. Unannotated new fields fail linting immediately in PR checks.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2. Column-Level Lineage Graph Gate</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Static SQL/dbt/Spark AST parsers (e.g., <strong>OpenLineage / SQLGlot</strong>) trace column flows from upstream Tier-0/1 sources to downstream sinks. Joining 3+ quasi-identifiers into an unrestricted sink or routing Auth PII into Ads fails CI automatically!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <CheckQuestion
                  prompt="A whistleblower tip-box app enforces strong TLS and database encryption so outsiders cannot read messages, yet attaches a mandatory cryptographic ECDSA signature from each employee’s hardware token to every tip. Which LINDDUN threat does this violate?"
                  options={[
                    { id: 'a', label: 'Unawareness, because employees do not know TLS 1.3 is enabled' },
                    { id: 'b', label: 'Non-repudiation (and Identifiability): cryptographic signatures prove authorship and prevent plausible deniability' },
                    { id: 'c', label: 'Detectability only, because packets have fixed length' },
                    { id: 'd', label: 'None — STRIDE encourages non-repudiation so it is always privacy-preserving' },
                  ]}
                  correctId="b"
                  explanation="This is the classic tension between STRIDE security (which wants Non-repudiation for audit trails) and LINDDUN privacy (where Non-repudiation is a THREAT against whistleblowers, voters, and anonymous speakers who need deniability or ring/ZK credentials)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>PII Lineage CI Gates</strong> scale Privacy-by-Design across 500 engineers: instead of relying on quarterly manual spreadsheets, privacy invariants become deterministic unit tests in CI!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-6-2-3-lab',
          title: 'Interactive Lab: DSAR Deletion Cascades, PETs/OHTTP & LINDDUN Gates',
          subtitle: 'Simulate backup zombie resurrection, match PETs to workloads, and triage PR CI gates',
          tag: 'Interactive Lab',
          visual: <PetsDsarCascadeLab />,
          notes: (
            <>
              <p>
                Explore all three tabs in the lab above:
              </p>
              <ul>
                <li><strong>Tab 1 (GDPR DSAR Cascade):</strong> Run Naive SQL DELETE, trigger a Day-12 backup restore, and watch deleted PII resurrect in OLTP—then switch to Crypto-Shredding to see DEK destruction neutralize Kafka, Iceberg snapshots, and WORM backups simultaneously.</li>
                <li><strong>Tab 2 (PETs &amp; OHTTP):</strong> Compare IPA, PSI, OHTTP+Prio, and Confidential GPU TEEs across trust models and overhead.</li>
                <li><strong>Tab 3 (LINDDUN CI Gate):</strong> Inspect PR diffs and match each violation to its primary LINDDUN threat category.</li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
