import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function ResponsibilitySplitSvg() {
  const cols = [
    {
      x: 18,
      title: '1. Self-Managed on VMs',
      sub: 'EC2 + EBS + Patroni / etcd',
      lines: [
        'OS kernel & security patching: YOU',
        'Replication / Patroni fencing: YOU',
        'WAL archive & PITR scripts: YOU',
        'Schema, queries & pool sizing: YOU',
      ],
      tone: 'warn' as const,
    },
    {
      x: 292,
      title: '2. Managed Relational DBaaS',
      sub: 'RDS / Cloud SQL / Aurora',
      lines: [
        'OS patching & Multi-AZ failover: CLOUD',
        'WAL shipping to S3 & PITR: CLOUD',
        'Engine upgrades (Blue-Green): CLOUD',
        'Schema, indexes, vacuum & pools: YOU',
      ],
      tone: 'accent' as const,
    },
    {
      x: 566,
      title: '3. Distributed Serverless DB',
      sub: 'DynamoDB / Cloud Spanner',
      lines: [
        'Sharding, Raft/Paxos & splits: CLOUD',
        'Zero-downtime rolling upgrades: CLOUD',
        'Multi-AZ / Global quorum: CLOUD',
        'Partition keys & hot-shard skew: YOU',
      ],
      tone: 'ok' as const,
    },
  ];

  const toneMap = {
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Operational responsibility split across self-managed databases on VMs, managed relational DBaaS (RDS/Aurora/Cloud SQL), and distributed serverless databases (DynamoDB/Spanner)"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="206"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Stateful Responsibility Split: What the DBaaS Control Plane Automates vs. What Remains Yours
      </text>

      {cols.map((col) => {
        const tm = toneMap[col.tone];
        const mid = col.x + 128;
        return (
          <g key={col.title}>
            <rect
              x={col.x}
              y="44"
              width="256"
              height="156"
              rx="8"
              fill={tm.fill}
              stroke={tm.stroke}
              strokeWidth="1.6"
            />
            <text x={mid} y="66" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
              {col.title}
            </text>
            <text
              x={mid}
              y="84"
              textAnchor="middle"
              fontSize="8.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={tm.text}
            >
              {col.sub}
            </text>
            {col.lines.map((ln, idx) => (
              <text
                key={ln}
                x={mid}
                y={109 + idx * 21}
                textAnchor="middle"
                fontSize="8.4"
                fill="var(--text-secondary)"
              >
                • {ln}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function WalPitrAndBlueGreenSvg() {
  return (
    <svg
      viewBox="0 0 840 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Continuous WAL shipping to object storage for Point-in-Time Recovery hydration contrasted with Blue-Green logical replication zero-downtime major engine upgrade"
    >
      <defs>
        <marker id="db-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="db-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="db-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Continuous WAL Shipping & PITR */}
      <rect x="12" y="10" width="400" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Continuous WAL Archival &amp; PITR Hydration
      </text>
      <text x="26" y="47" fontSize="8.6" fill="var(--text-muted)">
        5-minute RPO via daily base snapshot + continuous WAL segments in S3
      </text>

      <rect x="26" y="60" width="114" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="83" y="82" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Primary DB
      </text>
      <text x="83" y="99" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        16 MiB WAL seg
      </text>

      <line x1="140" y1="89" x2="174" y2="89" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#db-arr-accent)" />

      <rect x="178" y="60" width="218" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="287" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        S3 / GCS Backup Vault
      </text>
      <text x="287" y="97" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Snapshot T0 + WAL(T0..T_target)
      </text>
      <text x="287" y="111" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shipped every &lt;= 5 min
      </text>

      <rect x="26" y="132" width="370" height="82" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="211" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Restore to 14:02:11 UTC (Before Accidental DROP TABLE)
      </text>
      <text x="211" y="170" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Clone EBS snapshot at T0 (lazy S3 block hydration)
      </text>
      <text x="211" y="187" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Replay WAL segments until recovery_target_time
      </text>
      <text x="211" y="204" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        Caveat: Lazy EBS read faults warm on first scan!
      </text>

      {/* Right: Blue-Green Engine Upgrade */}
      <rect x="426" y="10" width="402" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="440" y="31" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        B. Blue-Green Zero-Downtime Engine Upgrade
      </text>
      <text x="440" y="47" fontSize="8.6" fill="var(--text-muted)">
        Avoid 20-min in-place pg_upgrade outage by switching over pre-warmed clone
      </text>

      <rect x="440" y="62" width="150" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="515" y="82" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Blue (Prod v14)
      </text>
      <text x="515" y="99" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Live Read/Write
      </text>
      <text x="515" y="114" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Logical slot active
      </text>

      <line x1="590" y1="93" x2="628" y2="93" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#db-arr-purple)" />

      <rect x="632" y="62" width="182" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="723" y="82" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Green (Staging v16)
      </text>
      <text x="723" y="99" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        pg_upgrade + CDC catchup
      </text>
      <text x="723" y="114" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Replication lag &lt; 100 ms
      </text>

      <rect x="440" y="138" width="374" height="76" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="627" y="157" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Switchover Guardrails (&lt; 60s Cutover)
      </text>
      <text x="627" y="175" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Block writes on Blue (read_only) &amp; drain lag=0
      </text>
      <text x="627" y="192" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Swap CNAME endpoints + run ANALYZE stats
      </text>
      <text x="627" y="207" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Trap: DDL on Blue breaks logical replication!
      </text>
    </svg>
  );
}

export const managedRdsAuroraOwnershipAndQuorumTopic: Topic = {
  id: 'managed-dbaas-ownership-and-quorum',
  number: '4.1',
  title: 'Managed DBaaS Ownership, Quorum Durability & Failover Control Planes',
  summary:
    'Understand what managed DBaaS control planes own vs. what stays with engineering teams, derive RPO/RTO quorum and Little’s Law connection-pool bounds, and trace Multi-AZ failover, PITR, and Blue-Green upgrades.',
  status: 'ready',
  sections: [
    {
      id: 'dbaas-responsibility-split',
      number: '4.1.1',
      title: 'Self-Managed DBs on VMs vs. Managed DBaaS Control Planes',
      depth: 'concept',
      summary:
        'Contrast running PostgreSQL/Patroni on raw VMs against managed RDS, Aurora, Cloud SQL, DynamoDB, and Cloud Spanner, and pinpoint the operational boundary that never leaves your team.',
      prerequisites: [
        'cloud-04-foundations (Ch 1: Shared Responsibility Model & Regions/AZs)',
        'cloud-05-storage (Ch 3: Block Storage EBS & Object Storage S3)',
      ],
      terms: [
        'Database-as-a-Service (DBaaS)',
        'Operational Responsibility Split',
        'Control Plane vs. Data Plane',
        'Multi-AZ Replication',
      ],
      slides: [
        {
          id: 'dbaas-vm-vs-managed-split',
          title: 'Self-Managed DBs on VMs vs. RDS, Aurora, Cloud SQL, DynamoDB & Spanner',
          subtitle:
            'Why managed Database-as-a-Service (DBaaS) eliminates undifferentiated toil without removing schema, query, or connection-pool ownership',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Managed DBaaS platforms offload OS patching, WAL archival, Multi-AZ failover, and quorum storage, while engineering retains full ownership of schemas, indexes, vacuuming, and connection-pool concurrency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ResponsibilitySplitSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Comparison: 3-Node Postgres</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Running self-managed PostgreSQL across 3 VMs requires configuring <strong>Patroni + etcd</strong>{' '}
                      leader leases, <code>pgBackRest</code> Write-Ahead Log (WAL) shipping, kernel hugepages, and
                      automated block-device fencing. Switching to <strong>Amazon RDS / Cloud SQL Multi-AZ</strong>{' '}
                      hands those control loops to the provider’s fleet automation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. What Managed DBaaS Never Fixes for You
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A managed control plane cannot prevent missing B-tree indexes, unbounded{' '}
                      <code>max_connections</code> thundering herds, PostgreSQL transaction-ID wraparound from
                      long-running idle transactions, or hot partition keys on <strong>DynamoDB / Cloud Spanner</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the spectrum from left to right: <strong>EC2 + EBS</strong> gives total kernel control (custom
                extensions, local NVMe RAID) at high SRE cost; <strong>RDS / Cloud SQL</strong> automates single-primary
                relational operations; <strong>Amazon Aurora</strong> replaces EBS replication with a cloud-native
                distributed storage quorum; and <strong>DynamoDB / Cloud Spanner</strong> manage horizontal sharding and
                automatic partition splitting natively.
              </p>
              <Callout kind="invariant" title="Managed Storage ≠ Managed Concurrency">
                Even on fully managed RDS or Aurora, the database engine still runs inside a bounded Linux VM with
                fixed RAM, CPU cores, and lock tables—bad client pooling or unindexed sequential scans will still take
                down the primary.
              </Callout>
            </>
          ),
          terms: ['Database-as-a-Service (DBaaS)', 'Operational Responsibility Split'],
          references: [
            {
              label: 'Amazon RDS Multi-AZ Deployments & Shared Responsibility',
              authors: 'Amazon Web Services',
              venue: 'AWS Database Documentation',
            },
          ],
        },
        {
          id: 'dbaas-control-plane-inspection',
          title: 'Inspecting Managed DBaaS Control Plane & Engine State',
          subtitle:
            'Real AWS Command Line Interface (CLI) and PostgreSQL queries separating control-plane topology from engine internals',
          tag: 'Concept · Worked Example',
          fragments: 0,
          takeaway:
            'Operators query the cloud control plane for Multi-AZ placement, pending maintenance, and restore windows, and query the SQL engine directly for replication lag, locks, and active sessions.',
          visual: (
            <CodeWalkthrough
              title="Inspecting DBaaS Control Plane Topology & PostgreSQL Runtime"
              filename="inspect-dbaas.sh"
              language="bash"
              code={`# 1. Inspect RDS Multi-AZ placement, storage type, and latest PITR restore timestamp
aws rds describe-db-instances \\
  --db-instance-identifier prod-orders-pg \\
  --query 'DBInstances[0].{AZ:AvailabilityZone,SecondaryAZ:SecondaryAvailabilityZone,MultiAZ:MultiAZ,LatestRestorable:LatestRestorableTime}'

# 2. Check parameter group & pending maintenance windows (control-plane drift)
aws rds describe-pending-maintenance-actions \\
  --filters Name=db-instance-id,Values=prod-orders-pg

# 3. Query engine state directly: verify writer vs. read-replica role & active connections
psql "$DB_URL" -c "SELECT pg_is_in_recovery() AS is_replica, count(*) AS conns, state FROM pg_stat_activity GROUP BY 1, 3;"

# 4. Inspect WAL shipping & replication slot lag (blocks WAL cleanup if stale!)
psql "$DB_URL" -c "SELECT slot_name, active, pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn)) AS retained_wal FROM pg_replication_slots;"`}
              steps={[
                {
                  title: 'Verify Multi-AZ physical placement & PITR horizon',
                  lines: [1, 2, 3, 4],
                  tag: 'CONTROL PLANE',
                  explanation:
                    'describe-db-instances surfaces which Availability Zone currently hosts the primary versus standby and confirms LatestRestorableTime (typically within 5 minutes of wall clock via continuous S3 WAL shipping).',
                },
                {
                  title: 'Audit pending OS/engine maintenance actions',
                  lines: [6, 7, 8],
                  tag: 'LIFECYCLE',
                  explanation:
                    'Managed DBaaS schedules OS and minor engine patches during maintenance windows. Unmonitored mandatory updates can trigger surprise failovers if Blue-Green or staged rollouts are not planned.',
                },
                {
                  title: 'Confirm writer role & active backend state',
                  lines: [10, 11],
                  tag: 'DATA PLANE',
                  explanation:
                    'pg_is_in_recovery() returns false on the writable primary and true on standbys. Grouping pg_stat_activity by state immediately reveals idle-in-transaction leaks or active lock pileups.',
                },
                {
                  title: 'Detect orphaned replication slots retaining WAL',
                  lines: [13, 14],
                  tag: 'STORAGE HAZARD',
                  explanation:
                    'Even in managed DBaaS, a forgotten logical replication slot (e.g., an abandoned Debezium connector) pins WAL segments on local storage until the volume hits 100% full and the primary halts.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice step 4: a classic managed-DB outage is <code>storage-full</code> caused not by table data, but by
                an inactive CDC replication slot preventing PostgreSQL from recycling old WAL files.
              </p>
            </>
          ),
          terms: ['Control Plane vs. Data Plane', 'Multi-AZ Replication'],
        },
        {
          id: 'check-dbaas-ownership-split',
          title: 'Diagnostic Check: Managed DBaaS Responsibility Boundaries',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'DBaaS automates physical infrastructure, replication orchestration, and WAL backups, whereas schema, query efficiency, replication-slot hygiene, and connection pooling remain customer-owned.',
          visual: (
            <CheckQuestion
              scenario="A startup migrates its self-managed PostgreSQL cluster from EC2+EBS (with custom Patroni scripts) to Amazon RDS Multi-AZ, expecting zero database outages going forward. Two weeks later, an abandoned CDC connector leaves an inactive logical replication slot, and a new microservice opens 1,200 idle connections."
              prompt="Which operational responsibilities shifted to AWS RDS, and why did the outages still occur?"
              options={[
                {
                  id: 'a',
                  label: 'AWS took over query plan optimization and schema indexing, so the outage must be a nitro hypervisor bug',
                  detail: 'Managed DBaaS rewrites inefficient queries and automatically drops unused application replication slots.',
                },
                {
                  id: 'b',
                  label: 'AWS took over OS patching, Multi-AZ failover, and S3 WAL archival, while replication-slot hygiene and connection pooling remained customer responsibilities',
                  detail: 'An inactive slot still pins WAL to disk exhaustion, and unpooled client bursts still hit max_connections.',
                },
                {
                  id: 'c',
                  label: 'RDS Multi-AZ automatically shards tables horizontally across 100 nodes, removing connection limits entirely',
                  detail: 'Multi-AZ turns single-node PostgreSQL into a shared-nothing distributed engine like Spanner.',
                },
                {
                  id: 'd',
                  label: 'Customer still owns Linux kernel patching and EBS block replication, while AWS only provides DNS CNAMEs',
                  detail: 'RDS gives SSH root access so teams must still manage Patroni and pgBackRest manually.',
                },
              ]}
              correctId="b"
              explanation="RDS Multi-AZ automates hardware provisioning, OS/engine patching, synchronous block/standby replication, automated failover, and S3 WAL archival for PITR—eliminating Patroni/pgBackRest toil. However, the customer still owns database-level hygiene: inactive logical replication slots still retain WAL until storage fills, and unpooled application connections still exhaust max_connections and backend RAM."
            />
          ),
          notes: (
            <p>
              With the operational boundary clear, Section 4.1.2 formalizes the mathematical bounds governing DBaaS
              durability (<code>RPO</code>/<code>RTO</code> quorums) and connection-pool saturation (Little’s Law).
            </p>
          ),
        },
      ],
    },
    {
      id: 'rpo-rto-quorum-and-littles-law',
      number: '4.1.2',
      title: 'RPO/RTO Quorum Durability & Connection-Pool Little’s Law Bounds',
      depth: 'mechanism',
      summary:
        'Derive strict quorum intersection for Multi-AZ RPO=0 durability, decompose failover RTO latency terms, and prove via Little’s Law why unpooled MaxClients bursts collapse database throughput.',
      prerequisites: ['Section 4.1.1 (DBaaS Ownership Split)'],
      terms: [
        'Recovery Point Objective (RPO)',
        'Recovery Time Objective (RTO)',
        'Storage Quorum Intersection',
        'Little’s Law Queueing Bound',
      ],
      slides: [
        {
          id: 'rpo-rto-quorum-bounds',
          title: 'Formal Bounds: RPO/RTO & Multi-AZ Quorum Durability',
          subtitle:
            'Proving zero data loss (RPO = 0) via synchronous quorum intersection vs. asynchronous replication lag',
          tag: 'Mechanism · Formal Foundations',
          fragments: 0,
          takeaway:
            'A database guarantees RPO = 0 across k failures only when every commit synchronously intersects future read quorums (Vw + Vr > V), whereas RTO is lower-bounded by failure detection, fencing, WAL recovery, and endpoint cutover.',
          visual: (
            <Derivation
              title="Multi-AZ Quorum Intersection (RPO) & Failover Latency (RTO)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Strict Quorum Intersection Invariant',
                  tex: 'V_w + V_r > V \\quad \\text{and} \\quad V_w > \\frac{V}{2}',
                  note: 'With V storage replicas, requiring V_w write ACKs and V_r read responses guarantees at least V_w + V_r - V >= 1 up-to-date node survives in every read/recovery quorum.',
                },
                {
                  label: 'Amazon Aurora 6-Copy, 3-AZ Quorum',
                  tex: 'V = 6,\\; V_w = 4,\\; V_r = 3 \\implies V_w + V_r = 7 > 6',
                  note: 'Each AZ holds 2 copies. Losing an entire AZ (2 copies) leaves 4 copies >= V_w (writes continue!), and losing AZ + 1 more node (3 lost) leaves 3 copies >= V_r for full RPO = 0 recovery.',
                },
                {
                  label: 'Asynchronous Cross-Region RPO Bound',
                  tex: '\\text{RPO}_{\\text{async}} \\le \\Delta t_{\\text{WAL\\_lag}} + \\Delta t_{\\text{shipping}}',
                  note: 'Async read replicas or cross-region DR replicas avoid WAN commit RTTs, bounding data loss by the unshipped WAL tail delta t_WAL_lag at the instant of primary crash.',
                },
                {
                  label: 'End-to-End Failover RTO Decomposition',
                  tex: '\\text{RTO} = T_{\\text{detect}} + T_{\\text{fence}} + T_{\\text{WAL\\_redo}} + T_{\\text{DNS/proxy}}',
                  note: 'Detection (10-30s) + epoch/STONITH fencing (1-5s) + standby WAL redo/crash recovery (2-30s) + DNS TTL / connection drain (1-60s) yields typical Multi-AZ RTO ~ 30-120 seconds.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Contrast synchronous Multi-AZ quorum (<code>RPO = 0</code>, paying ~0.5–1.5 ms cross-AZ network RTT on
                commit) with asynchronous cross-region replication (0 cross-region commit latency,{' '}
                <code>RPO &gt; 0</code>). In <strong>Cloud Spanner</strong>, Paxos quorums span 3+ zones or regions and
                use TrueTime uncertainty intervals to serialize global transactions without stale reads.
              </p>
            </>
          ),
          terms: ['Recovery Point Objective (RPO)', 'Recovery Time Objective (RTO)', 'Storage Quorum Intersection'],
          references: [
            {
              label: 'Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases',
              authors: 'Verbitski, A., Gupta, A., Saha, D., Brahmadesam, M., Gupta, K., Mittal, R., Krishnamurthy, S., Maurice, S., Kharatishvili, T., & Bao, X.',
              venue: 'ACM SIGMOD',
              year: 2017,
            },
            {
              label: 'Spanner: Google’s Globally-Distributed Database',
              authors: 'Corbett, J. C. et al.',
              venue: 'USENIX OSDI',
              year: 2012,
            },
          ],
        },
        {
          id: 'connection-pool-littles-law',
          title: 'Little’s Law Connection Bounds & MaxClients Thundering Herds',
          subtitle:
            'Why opening 5,000 direct DB connections destroys throughput while a bounded 100-backend proxy saturates CPU cleanly',
          tag: 'Mechanism · Queueing Physics',
          fragments: 0,
          takeaway:
            'By Little’s Law (L = λW), when microservices hold idle-in-pool sockets or stall on locks, direct backend processes blow past RAM and ProcArrayLock ceilings—whereas queueing inside a multiplexer keeps active DB backends near 2 × CPU cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div style={{ minWidth: 0 }}>
                  <Derivation
                    title="Little’s Law & Backend Memory / Lock Bounds"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Little’s Law for Active DB Backends',
                        tex: 'L_{\\text{active}} = \\lambda_{\\text{qps}} \\cdot W_{\\text{query}}',
                        note: 'At lambda = 20,000 QPS with average query service time W = 2 ms, only L = 20,000 * 0.002 = 40 backends are actively executing SQL at any instant!',
                      },
                      {
                        label: 'Process-Per-Connection RAM Ceiling',
                        tex: 'M_{\\text{conn}} \\approx N_{\\text{conn}} \\times 10\\text{ MiB} + \\text{work\\_mem}',
                        note: 'PostgreSQL forks a backend process per TCP connection (~9-12 MiB RSS each). 5,000 direct app connections burn ~50 GiB RAM before running a single query.',
                      },
                      {
                        label: 'Optimal Pool Concurrency Heuristic',
                        tex: 'N_{\\text{opt}} \\approx 2 \\cdot N_{\\text{vCPU}} + N_{\\text{effective\\_spindles}}',
                        note: 'Beyond ~100-200 active backends on a 32-vCPU instance, OS context switches and PostgreSQL ProcArrayLock / LWLock contention cause throughput to collapse while P99 spikes.',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <MetricChart
                    title="Throughput vs. Active Connection Count on a 32-vCPU PostgreSQL Primary (k QPS)"
                    defaultScale="linear"
                    items={[
                      {
                        label: '32 Backends (Pooled)',
                        sublabel: '1x vCPU · Zero lock thrash',
                        value: 38,
                        displayValue: '38k QPS · 1.1 ms P99',
                        tone: 'ok',
                      },
                      {
                        label: '80 Backends (Optimal Proxy)',
                        sublabel: '~2.5x vCPU · Peak NVMe overlap',
                        value: 46,
                        displayValue: '46k QPS · 1.9 ms P99',
                        tone: 'ok',
                      },
                      {
                        label: '500 Backends (Unpooled)',
                        sublabel: '5 GiB backend RAM · LWLock spin',
                        value: 24,
                        displayValue: '24k QPS · 18 ms P99',
                        tone: 'warn',
                      },
                      {
                        label: '3,000 Backends (Thundering Herd)',
                        sublabel: '30 GiB RAM · ProcArrayLock collapse',
                        value: 4,
                        displayValue: '4k QPS · 420 ms P99',
                        tone: 'danger',
                      },
                    ]}
                    footnote="Illustrative 32-vCPU OLTP point-read/write curve: beyond ~2-4x vCPU active backends, scheduler thrashing and internal lock contention drop effective goodput sharply."
                  />
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the deadly <strong>slow-query feedback loop</strong>: suppose a lock stall increases{' '}
                <code>W_query</code> from <code>2 ms</code> to <code>200 ms</code>. By Little’s Law, <code>L</code> wants
                to jump 100×. App pools panic and open up to <code>MaxClients</code> (e.g., 400 pods × 20 conns = 8,000),
                crashing PostgreSQL into OOM or 100% spinlock CPU. A bounded connection proxy queues excess transactions
                in lightweight user-space memory while keeping PostgreSQL at <code>80–120</code> active backends so it
                can clear the backlog quickly.
              </p>
            </>
          ),
          terms: ['Little’s Law Queueing Bound'],
        },
        {
          id: 'check-quorum-littles-law',
          title: 'Diagnostic Check: Quorum Math & Connection-Pool Sizing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Strict quorum requires Vw + Vr > V, while Little’s Law shows why thousands of client sockets should queue at a proxy rather than inside database backend processes.',
          visual: (
            <CheckQuestion
              scenario="An architecture runs 250 Kubernetes pods, each configured with a local pool of 20 connections (5,000 total sockets) directly against a 16-vCPU PostgreSQL RDS instance (64 GiB RAM, max_connections=5000). Average query time is 4 ms at 10,000 QPS."
              prompt="By Little’s Law and PostgreSQL backend physics, how many active DB backends are needed in steady state, and what fails during a 100 ms lock spike?"
              options={[
                {
                  id: 'a',
                  label: 'Steady state needs 5,000 active backends; a 100 ms lock spike is harmless because PostgreSQL backends use zero RAM when idle',
                  detail: 'Raising max_connections to 5,000 ensures zero queueing latency under any load.',
                },
                {
                  id: 'b',
                  label: 'Steady state needs 400 active backends; the lock spike only affects read replicas via async WAL lag',
                  detail: '250 pods require at least 1.6 active backends per pod regardless of QPS.',
                },
                {
                  id: 'c',
                  label: 'Steady state needs only L = 10,000 × 0.004 = 40 active backends; during a 100 ms spike, 5,000 direct backends burn ~50 GiB RAM and collapse under ProcArrayLock/context-switch thrashing',
                  detail: 'Placing PgBouncer / RDS Proxy in front caps DB backends around ~40–80 while holding 5,000 app sockets safely.',
                },
                {
                  id: 'd',
                  label: 'Steady state needs L = 4 active backends; the lock spike triggers an Aurora 4-of-6 write quorum split-brain',
                  detail: 'Quorum intersection Vw + Vr > V prevents lock spikes on single-writer primaries.',
                },
              ]}
              correctId="c"
              explanation="By Little’s Law (L = λ · W), 10,000 QPS × 0.004 s requires only ~40 concurrently active SQL backends. Allowing 250 pods × 20 = 5,000 direct PostgreSQL backend processes consumes ~50 GiB of the 64 GiB host RAM at ~10 MiB/process and causes severe LWLock/ProcArrayLock and OS context-switch collapse whenever a 100 ms lock spike activates hundreds of threads simultaneously."
            />
          ),
          notes: (
            <p>
              Next, Section 4.1.3 opens the black box of the DBaaS control plane itself: automated Multi-AZ failover
              sequencing, continuous WAL shipping to object storage for PITR, and zero-downtime Blue-Green upgrades.
            </p>
          ),
        },
      ],
    },
    {
      id: 'failover-pitr-and-blue-green',
      number: '4.1.3',
      title: 'Automated Multi-AZ Failover, Continuous WAL PITR & Blue-Green Upgrades',
      depth: 'internals',
      summary:
        'Trace the Multi-AZ failover state machine with fencing and VIP/DNS cutover, understand base-snapshot + WAL hydration for PITR, and master zero-downtime Blue-Green major engine upgrades.',
      prerequisites: ['Section 4.1.2 (RPO/RTO Quorum Bounds)'],
      terms: [
        'STONITH / Lease Fencing',
        'DNS CNAME Cutover',
        'Point-in-Time Recovery (PITR)',
        'Blue-Green Engine Upgrade',
      ],
      slides: [
        {
          id: 'multi-az-failover-sequence',
          title: 'Automated Multi-AZ Failover: Quorum Detection, Fencing & VIP/DNS Cutover',
          subtitle:
            'Step-by-step control-plane orchestration when an Availability Zone primary drops heartbeats',
          tag: 'Internals · Failover Protocol',
          fragments: 0,
          takeaway:
            'Safe automated failover strictly fences the old primary (hypervisor power-off or storage epoch bump) BEFORE promoting the standby and flipping DNS/proxy routing.',
          visual: (
            <SequenceDiagram
              title="Multi-AZ Failover State Machine (Primary AZ-a → Standby AZ-b)"
              actors={[
                { id: 'app', label: 'App / Proxy', sublabel: 'DB Clients' },
                { id: 'pri', label: 'Primary (AZ-a)', sublabel: 'Old Writer' },
                { id: 'cp', label: 'DBaaS Control Plane', sublabel: 'Observer Quorum' },
                { id: 'stby', label: 'Standby (AZ-b)', sublabel: 'Sync Replica' },
                { id: 'dns', label: 'DNS / VIP', sublabel: '5–60s TTL' },
              ]}
              steps={[
                {
                  from: 'pri',
                  to: 'stby',
                  label: 'Sync WAL / Block Mirror',
                  detail: 'In healthy state, every COMMIT replicates synchronously across AZ-a and AZ-b before ACK to client.',
                  cost: '~0.8 ms RTT',
                  kind: 'normal',
                },
                {
                  from: 'pri',
                  to: 'cp',
                  label: 'Heartbeat Loss (AZ-a Fault)',
                  detail: 'Observer quorum in AZ-b and AZ-c misses N consecutive health probes from Primary AZ-a.',
                  cost: '10–30 s detect',
                  kind: 'fault',
                },
                {
                  from: 'cp',
                  to: 'pri',
                  label: 'Fence Old Primary (STONITH / Epoch)',
                  detail: 'Control plane revokes storage lease / bumps epoch E+1 or stops Nitro VM so Primary AZ-a cannot write stale commits.',
                  cost: '1–5 s fence',
                  kind: 'fault',
                },
                {
                  from: 'cp',
                  to: 'stby',
                  label: 'Promote Standby + WAL Redo',
                  detail: 'Standby AZ-b replays any remaining WAL tail, opens read-write mode (pg_is_in_recovery() = false), and takes new epoch E+1.',
                  cost: '5–25 s redo',
                  kind: 'normal',
                },
                {
                  from: 'cp',
                  to: 'dns',
                  label: 'Update CNAME / Proxy Route',
                  detail: 'Control plane points prod-db.rds.amazonaws.com CNAME to Standby AZ-b IP (or notifies RDS Proxy topology cache).',
                  cost: '5–60 s TTL',
                  kind: 'return',
                },
                {
                  from: 'app',
                  to: 'stby',
                  label: 'Reconnect & Resume Writes',
                  detail: 'Clients honoring DNS TTL (or routed via RDS Proxy) land on AZ-b. Note: AZ-b buffer pool starts cold unless pre-warmed!',
                  cost: 'RPO = 0',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two subtle production details here: (1) on <strong>RDS Multi-AZ (2-node EBS)</strong>, the standby
                actually recovers from a cold crash-recovery checkpoint unless using <strong>RDS Multi-AZ DB Cluster</strong>{' '}
                (3 nodes with readable standbys) or <strong>Aurora</strong> (continuous warm read replicas with shared
                storage); (2) during failover, every open TCP connection is reset—apps must implement bounded
                exponential-backoff retries with jitter.
              </p>
            </>
          ),
          terms: ['STONITH / Lease Fencing', 'DNS CNAME Cutover'],
        },
        {
          id: 'wal-pitr-and-blue-green',
          title: 'Continuous WAL Shipping, PITR Hydration & Blue-Green Upgrades',
          subtitle:
            'How S3 WAL replay restores arbitrary timestamps and how logical replication eliminates major-version upgrade downtime',
          tag: 'Internals · Recovery & Upgrades',
          fragments: 2,
          takeaway:
            'PITR marries periodic base snapshots with continuous object-store WAL archival (paying lazy-hydration read warmth penalties), while Blue-Green upgrades replicate changes logically to a pre-upgraded Green clone for sub-minute switchover.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <WalPitrAndBlueGreenSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. PITR Hydration &amp; Lazy Warmup Trap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Restoring a <code>4 TiB</code> database via PITR creates a new instance in ~15 minutes by cloning
                      the latest S3 EBS snapshot and replaying WAL up to <code>recovery_target_time</code>. However, EBS
                      blocks hydrate <em>lazily</em> from S3 on first read—so initial table scans suffer 5–15× higher
                      read latency unless pre-warmed.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Blue-Green Major Engine Upgrades
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Running in-place <code>pg_upgrade</code> on a 10 TiB database with millions of tables/files can
                      lock out traffic for 20+ minutes. A <strong>Blue-Green Deployment</strong> clones storage, runs{' '}
                      <code>pg_upgrade</code> offline on Green, catches up via logical/CDC replication, verifies lag =
                      0, and flips endpoints in &lt; 60 seconds.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Watch out for two operational caveats on Blue-Green upgrades: (1) PostgreSQL logical replication does{' '}
                <strong>not</strong> replicate DDL statements (<code>ALTER TABLE</code>) automatically—schemas must be
                frozen during the Green catch-up window; (2) after switchover, PostgreSQL optimizer statistics (
                <code>pg_statistic</code>) are not copied across major versions, so running <code>ANALYZE</code>{' '}
                before cutover is mandatory to avoid catastrophic sequential-scan query plans!
              </p>
              <Callout kind="pitfall" title="Missing ANALYZE After Blue-Green Switchover">
                Always run <code>ANALYZE</code> (or <code>vacuumdb --analyze-only</code>) on the Green cluster prior to
                cutover. Without planner statistics, PostgreSQL falls back to default row estimates and picks nested-loop
                or full-table scans on billion-row tables immediately after switchover.
              </Callout>
            </>
          ),
          terms: ['Point-in-Time Recovery (PITR)', 'Blue-Green Engine Upgrade'],
          references: [
            {
              label: 'PostgreSQL Continuous Archiving and Point-in-Time Recovery (PITR)',
              authors: 'PostgreSQL Global Development Group',
              venue: 'postgresql.org/docs/current/continuous-archiving.html',
            },
          ],
        },
        {
          id: 'check-pitr-and-blue-green',
          title: 'Diagnostic Check: PITR Hydration & Blue-Green Upgrades',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.3',
          fragments: 0,
          takeaway:
            'PITR restores a new instance from snapshot + S3 WAL without overwriting prod, and Blue-Green upgrades eliminate in-place upgrade downtime when DDL is frozen and Green stats are analyzed pre-cutover.',
          visual: (
            <CheckQuestion
              scenario="An engineer must upgrade a 6 TiB PostgreSQL 14 primary (SLA: < 90s downtime) to PostgreSQL 16 and simultaneously recover a separate reporting table accidentally dropped 2 hours ago on production."
              prompt="Which operational plan satisfies BOTH requirements safely?"
              options={[
                {
                  id: 'a',
                  label: 'Create a Blue-Green deployment (logical CDC + pre-cutover ANALYZE with DDL frozen) for the v14→v16 upgrade, and run PITR to a NEW isolated DB instance at T_drop - 1m to extract the dropped table',
                  detail: 'Blue-Green achieves < 60s switchover, and PITR never rolls back live prod in-place—it spins up a parallel clone.',
                },
                {
                  id: 'b',
                  label: 'Run in-place pg_upgrade on prod first, then overwrite prod in-place with PITR back to 2 hours ago',
                  detail: 'PITR rolls back the existing primary volume in-place without losing any writes from the last 2 hours.',
                },
                {
                  id: 'c',
                  label: 'Use S3 Cross-Region Replication to upgrade v14 files directly to v16 format without logical replication',
                  detail: 'Copying raw data directory pages across S3 automatically converts PostgreSQL 14 catalogs to v16.',
                },
                {
                  id: 'd',
                  label: 'Run heavy schema DDL migrations on Blue during Green catch-up so pg_upgrade skips ANALYZE',
                  detail: 'PostgreSQL logical replication streams ALTER TABLE DDL cleanly and preserves v14 planner stats across versions.',
                },
              ]}
              correctId="a"
              explanation="PITR in managed DBaaS always provisions a NEW database instance from base snapshot + archived S3 WAL up to target time—you then pg_dump / copy the recovered table back into prod without losing the intervening 2 hours of unrelated commits (ruling out b). For the v14→v16 upgrade, Blue-Green clones storage, upgrades Green offline, syncs via logical CDC (requiring DDL freeze + pre-cutover ANALYZE), and switches endpoints in under a minute."
            />
          ),
          notes: (
            <p>
              Topic 4.2 next examines the data-plane components around the primary: connection-proxy fleets, Aurora/Neon
              compute-storage disaggregation, split-brain failure modes, 2024–2026 SOTA, and live SQL triage.
            </p>
          ),
        },
      ],
    },
  ],
};
