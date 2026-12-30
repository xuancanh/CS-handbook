import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { ManagedDbaasControlPlaneLab } from './labs/ManagedDbaasControlPlaneLab';

function ProxyMultiplexingSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Connection proxy architecture comparing RDS Proxy and PgBouncer multiplexing 5,000 client sockets onto 100 server backends while warning about session pinning traps"
    >
      <defs>
        <marker id="prx-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="prx-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Transaction-Mode Connection Proxy Fleet (RDS Proxy / PgBouncer): 50:1 Multiplexing &amp; Fast Failover
      </text>

      {/* Left: Serverless / Pod Fleet */}
      <rect x="24" y="48" width="196" height="104" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="122" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        App / Lambda Fleet
      </text>
      <text x="122" y="89" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        5,000 TLS Client Conns
      </text>
      <text x="122" y="108" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Mostly idle between HTTP
      </text>
      <text x="122" y="123" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        calls or burst-opening
      </text>
      <text x="122" y="140" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Keep TCP open across failover
      </text>

      <line x1="220" y1="100" x2="262" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#prx-arr-accent)" />

      {/* Center: Connection Proxy */}
      <rect x="266" y="48" width="270" height="104" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="401" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        RDS Proxy / PgBouncer Tier
      </text>
      <text x="401" y="89" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        BEGIN ... SQL ... COMMIT -&gt; Assign
      </text>
      <text x="401" y="107" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Returns server conn to pool on COMMIT
      </text>
      <text x="401" y="124" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--warn)">
        Pinning Trap: PREPARE / SET / TempTbl!
      </text>
      <text x="401" y="141" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bypasses stale client DNS on failover
      </text>

      <line x1="536" y1="100" x2="578" y2="100" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#prx-arr-ok)" />

      {/* Right: Bounded DB Server Pool */}
      <rect x="582" y="48" width="234" height="104" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="699" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Bounded DB Backends (100)
      </text>
      <text x="699" y="89" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        ~1 GiB Backend Process RAM
      </text>
      <text x="699" y="107" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Pre-authenticated warm sockets
      </text>
      <text x="699" y="124" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Zero ProcArrayLock contention
      </text>
      <text x="699" y="141" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        50:1 Multiplexing Ratio
      </text>

      {/* Bottom Rule */}
      <rect x="24" y="166" width="792" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="185" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Pinning Hazard: If app runs SET TIME ZONE, CREATE TEMP TABLE, or session PREPARE, proxy PINS 1:1 until disconnect!
      </text>
      <text x="420" y="201" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        PgBouncer 1.21+ adds protocol-level named prepared statement support; RDS Proxy still pins on session state changes.
      </text>
    </svg>
  );
}

function DisaggregatedStorageSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Compute-storage disaggregation comparing Aurora Serverless v2 shared log-structured storage against Neon Safekeeper Paxos WAL quorum and Page Server S3 tier"
    >
      <defs>
        <marker id="dis-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dis-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="dis-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Aurora Serverless v2 */}
      <rect x="12" y="10" width="400" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Amazon Aurora &amp; Aurora Serverless v2
      </text>
      <text x="26" y="47" fontSize="8.4" fill="var(--text-muted)">
        Log-is-the-database: compute ships WAL redo records only (zero 8 KiB checkpoints)
      </text>

      <rect x="26" y="60" width="176" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="114" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Writer Head (ACUs)
      </text>
      <text x="114" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Scales 0.5-128+ ACU live
      </text>
      <text x="114" y="110" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Resizes buffer pool in-place
      </text>

      <rect x="218" y="60" width="178" height="58" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="307" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Up to 15 Read Replicas
      </text>
      <text x="307" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Storage (0 copy)
      </text>
      <text x="307" y="110" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Applies WAL in RAM (~10 ms)
      </text>

      <line x1="114" y1="118" x2="170" y2="144" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dis-arr-accent)" />
      <line x1="307" y1="118" x2="255" y2="144" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="3 2" />

      <rect x="26" y="146" width="370" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="211" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        6-Copy Distributed Storage Fleet (3 AZs, 10 GiB Segments)
      </text>
      <text x="211" y="183" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Write ACK at 4/6 quorum; storage nodes apply WAL -&gt; pages async
      </text>
      <text x="211" y="199" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fast Crash Recovery: no checkpoint redo stall on primary boot!
      </text>

      {/* Right: Neon Serverless Postgres */}
      <rect x="426" y="10" width="402" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="440" y="31" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        B. Neon Disaggregated Postgres (Safekeepers + Page Server)
      </text>
      <text x="440" y="47" fontSize="8.4" fill="var(--text-muted)">
        Separates ephemeral Compute + Local File Cache from Paxos WAL &amp; S3 Pages
      </text>

      <rect x="440" y="60" width="166" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="523" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Stateless Compute
      </text>
      <text x="523" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Scale-to-zero in &lt; 1s
      </text>
      <text x="523" y="110" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        NVMe LFC caches hot pages
      </text>

      <line x1="606" y1="89" x2="640" y2="89" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#dis-arr-purple)" />

      <rect x="644" y="60" width="170" height="58" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="729" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Safekeeper Quorum
      </text>
      <text x="729" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3-Node Paxos WAL Log
      </text>
      <text x="729" y="110" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Durable commit before ACK
      </text>

      <line x1="729" y1="118" x2="729" y2="142" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#dis-arr-purple)" />

      <rect x="440" y="146" width="374" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="627" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Page Servers + Immutable S3 Layer Segments
      </text>
      <text x="627" y="183" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Serves GetPage@LSN requests; flushes L0/image deltas to S3
      </text>
      <text x="627" y="199" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Instant CoW Branching: fork any LSN metadata pointer in seconds!
      </text>
    </svg>
  );
}

function SplitBrainFencingSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Asymmetric AZ brownout split-brain hazard where an isolated primary still accepts client sockets unless storage epoch fencing and STONITH block stale writes"
    >
      <defs>
        <marker id="sb-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="sb-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Split-Brain AZ Brownout &amp; Storage Epoch Fencing (Never Rely on Self-Demotion Alone)
      </text>

      {/* Left: Asymmetric Zombie Primary */}
      <rect x="24" y="48" width="234" height="100" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="141" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Zombie Primary (AZ-a, Epoch 41)
      </text>
      <text x="141" y="88" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        Lost CP heartbeat, NOT dead!
      </text>
      <text x="141" y="106" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        AZ-a apps keep sending COMMITs
      </text>
      <text x="141" y="124" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Tries write(epoch=41) -&gt; REJECTED!
      </text>

      {/* Center: Storage Quorum Gate */}
      <rect x="304" y="48" width="232" height="100" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="420" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Shared Storage / Fence Gate
      </text>
      <text x="420" y="89" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Active Epoch = 42
      </text>
      <text x="420" y="107" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        EBS volume detached / STONITH OR
      </text>
      <text x="420" y="124" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--purple)">
        if (req.epoch &lt; 42) return FENCED
      </text>

      {/* Right: Promoted Primary */}
      <rect x="582" y="48" width="234" height="100" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="699" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        New Primary (AZ-b, Epoch 42)
      </text>
      <text x="699" y="89" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Promoted by AZ-b+AZ-c Quorum
      </text>
      <text x="699" y="107" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        Commits monotonically on Epoch 42
      </text>
      <text x="699" y="124" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero Divergent WAL Timeline
      </text>

      <line x1="258" y1="98" x2="300" y2="98" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#sb-arr-danger)" />
      <line x1="582" y1="98" x2="540" y2="98" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sb-arr-ok)" />

      <rect x="24" y="160" width="792" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="183" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Invariant: Even if AZ-a is totally unreachable from the control plane, storage-side epoch rejection guarantees safety.
      </text>
    </svg>
  );
}

export const failoverProxiesDisaggregationAndTriageTopic: Topic = {
  id: 'failover-proxies-disaggregation-and-triage',
  number: '4.2',
  title: 'Proxies, Compute-Storage Disaggregation, Failure Modes & Incident Triage',
  summary:
    'Master connection proxy multiplexing (RDS Proxy / PgBouncer), Aurora Serverless v2 & Neon disaggregation, noisy-neighbor / DNS-pinning / split-brain failure modes, 2024–2026 SOTA (S3 WAL, CoW branching, Zero-ETL), and live SQL triage.',
  status: 'ready',
  sections: [
    {
      id: 'connection-proxies-and-disaggregation',
      number: '4.2.1',
      title: 'Connection Proxies & Serverless Compute-Storage Disaggregation',
      depth: 'internals',
      summary:
        'Trace transaction-mode multiplexing and pinning hazards in RDS Proxy / PgBouncer, and unpack how Aurora Serverless v2 and Neon disaggregate stateless compute from distributed WAL and page storage.',
      prerequisites: ['Section 4.1.2 (Little’s Law Bounds)', 'Section 4.1.3 (Multi-AZ Failover)'],
      terms: [
        'Transaction Pooling & Pinning',
        'RDS Proxy / PgBouncer',
        'Compute-Storage Disaggregation',
        'Aurora Serverless v2 / Neon Safekeepers',
      ],
      slides: [
        {
          id: 'rds-proxy-pgbouncer-multiplexing',
          title: 'Connection Proxies: RDS Proxy & PgBouncer Transaction Multiplexing',
          subtitle:
            'Absorbing 6,000 microservice/Lambda sockets onto 100 warm DB backends while avoiding session-pinning regressions',
          tag: 'Internals · Connection Pooling',
          fragments: 2,
          takeaway:
            'Transaction pooling decouples client TLS/socket lifetime from DB backend process lifetime—cutting failover cutover times and RAM bloat—but session-level SQL state (SET, temp tables, advisory locks) silently pins backends 1:1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ProxyMultiplexingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. The Session-Pinning Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <strong>transaction mode</strong>, the proxy lends a server connection only from{' '}
                      <code>BEGIN</code> to <code>COMMIT</code>. If an ORM sends session-scoped commands like{' '}
                      <code>SET search_path</code>, <code>CREATE TEMP TABLE</code>, <code>LISTEN</code>, or legacy
                      named prepared statements, the proxy cannot safely reuse that backend for other clients—pinning
                      ratio collapses from <code>50:1</code> back to <code>1:1</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Failover Socket Cushioning
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>RDS Proxy</strong> watches cluster topology continuously, holds client TCP sockets open
                      across a primary promotion, queues incoming requests briefly, and routes immediately to the new
                      writer IP—bypassing stale client DNS caches and cutting Multi-AZ app disruption by up to ~66%.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an important 2023+ improvement: <strong>PgBouncer 1.21+</strong> added protocol-level tracking for
                named prepared statements in transaction pooling (<code>max_prepared_statements</code>), eliminating one of
                the biggest causes of JDBC/Go/Prisma pooling failures. Always check whether your ORM uses{' '}
                <code>SET LOCAL</code> (safe: transaction-scoped) versus <code>SET</code> (unsafe: pins session).
              </p>
            </>
          ),
          terms: ['Transaction Pooling & Pinning', 'RDS Proxy / PgBouncer'],
        },
        {
          id: 'aurora-and-neon-disaggregation',
          title: 'Serverless Compute-Storage Disaggregation: Aurora Serverless v2 & Neon',
          subtitle:
            'Why shipping WAL records instead of 8 KiB dirty pages unlocks elastic ACU scaling, 15 zero-copy replicas, and scale-to-zero',
          tag: 'Internals · Disaggregated Engines',
          fragments: 2,
          takeaway:
            'By moving page materialization off the compute host onto distributed storage nodes (Aurora) or Paxos Safekeepers + Page Servers (Neon), compute becomes replaceable and scales memory/CPU independently of terabytes of data.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DisaggregatedStorageSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Aurora Serverless v2: In-Place ACU Scaling</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Traditional autoscaling migrates VMs, dropping connections. <strong>Aurora Serverless v2</strong>{' '}
                      scales compute in <code>0.5 ACU</code> (~1 GiB RAM) steps in-place by inflating/shrinking the
                      hypervisor memory balloon and InnoDB/PostgreSQL buffer pool dynamically while storage stays
                      disaggregated across 6-way 10 GiB Protection Groups.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Neon: Paxos Safekeepers + Page Server + S3
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Open-source <strong>Neon</strong> splits PostgreSQL storage into two specialized services: a 3-node
                      Paxos <strong>Safekeeper</strong> quorum for low-latency durable WAL commits, and stateless{' '}
                      <strong>Page Servers</strong> backed by immutable S3 segments + an NVMe{' '}
                      <strong>Local File Cache (LFC)</strong> on compute so cold instances wake in &lt; 1 second.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the physics gain of Aurora/Neon: in traditional PostgreSQL, full-page writes (<code>full_page_writes = on</code>)
                after checkpoints plus dirty 8 KiB background buffer flushes saturate EBS network bandwidth. In
                log-structured disaggregated engines, only compact redo log records traverse the network from compute to
                storage, cutting write amplification dramatically.
              </p>
            </>
          ),
          terms: ['Compute-Storage Disaggregation', 'Aurora Serverless v2 / Neon Safekeepers'],
          references: [
            {
              label: 'Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases',
              authors: 'Verbitski, A. et al.',
              venue: 'ACM SIGMOD',
              year: 2017,
            },
            {
              label: 'Neon Architecture: Separating Storage and Compute for Serverless Postgres',
              authors: 'Neon Engineering',
              venue: 'neon.tech/docs/introduction/architecture-overview',
            },
          ],
        },
        {
          id: 'check-proxy-and-disaggregation',
          title: 'Diagnostic Check: Proxy Pinning & Disaggregated Storage',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Disaggregated databases ship WAL rather than dirty pages, and transaction proxies achieve high multiplex ratios only when client sessions avoid un-reset session state.',
          visual: (
            <CheckQuestion
              scenario="A team migrates a high-churn Python API onto RDS Proxy (transaction pooling mode) in front of PostgreSQL, expecting 5,000 app sockets to multiplex onto 100 DB connections. During load testing, RDS Proxy reports 99% pinned connections and still exhausts DB backends."
              prompt="What is the most likely root cause, and how do disaggregated engines like Neon/Aurora complement this tier?"
              options={[
                {
                  id: 'a',
                  label: 'Transaction pooling only supports MySQL; PostgreSQL requires session mode to multiplex sockets',
                  detail: 'PostgreSQL backends cannot switch clients between transactions.',
                },
                {
                  id: 'b',
                  label: 'Aurora storage nodes force 1:1 pinning whenever 6-node write quorum drops to 4/6',
                  detail: 'Storage quorum mode dictates connection proxy multiplexing behavior.',
                },
                {
                  id: 'c',
                  label: 'RDS Proxy buffers every 8 KiB dirty buffer-pool page in proxy RAM before forwarding to S3',
                  detail: 'Connection proxies replace the database shared_buffers pool.',
                },
                {
                  id: 'd',
                  label: 'The app or ORM executes session-scoped state (e.g., SET timezone, session PREPARE, or temp tables), forcing RDS Proxy to pin 1:1; meanwhile, Neon/Aurora decouple compute scaling by shipping WAL to distributed quorum/Page Servers',
                  detail: 'Removing session-scoped SQL (using SET LOCAL / disabling pinning triggers) restores 50:1 multiplexing.',
                },
              ]}
              correctId="d"
              explanation="When clients issue session-mutating statements (non-LOCAL SET, LISTEN, temporary tables, or unsupported prepared statements), RDS Proxy cannot safely lend the server backend to another client and marks the connection pinned for its entire lifetime. Auditing pinning metrics and switching to transaction-scoped SET LOCAL restores multiplexing, while disaggregated compute-storage (Aurora/Neon) lets compute scale independently by shipping WAL to storage quorums."
            />
          ),
          notes: (
            <p>
              Section 4.2.2 next dissects the three classic DBaaS failure modes in production: noisy-neighbor IOPS &amp;
              cold buffer pools, stale DNS writer pinning, and split-brain AZ brownouts.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dbaas-failure-modes-and-split-brain',
      number: '4.2.2',
      title: 'Failure Modes: Noisy-Neighbor IOPS, Stale DNS Pinning & Split-Brain Brownouts',
      depth: 'internals',
      summary:
        'Trace how stale runtime DNS caches pin writers to demoted read-only standbys after failover, why cold buffer pools trigger noisy-neighbor IOPS cliffs, and how storage epoch fencing prevents dual-writer corruption.',
      prerequisites: ['Section 4.1.3 (Multi-AZ Failover)', 'Section 4.2.1 (Connection Proxies)'],
      terms: [
        'DNS TTL Cache Pinning',
        'Buffer-Pool Cold Start',
        'Noisy-Neighbor IOPS Starvation',
        'Storage Epoch Fencing',
      ],
      slides: [
        {
          id: 'dns-pinning-and-cold-buffer-trace',
          title: 'Failover Freeze Trace: Stale DNS Pinning + Cold Buffer-Pool IOPS Storm',
          subtitle:
            'Tracing why applications fail writes with read_only=ON and 20× read latency minutes after a healthy Multi-AZ failover',
          tag: 'Internals · Failure Mode Trace',
          fragments: 0,
          takeaway:
            'Failover does not end at standby promotion: stale JVM/OS DNS caches keep routing writes to the demoted node (read_only=ON), and the newly promoted standby suffers cold-cache EBS I/O stalls until its buffer pool warms.',
          visual: (
            <StateTrace
              title="Multi-AZ Failover Incident State Trace (Without Proxy / Short DNS TTL)"
              columns={['Subsystem / Metric', 'Observed State', 'Delta']}
              steps={[
                {
                  label: 'Steady State (T=0s)',
                  status: 'ok',
                  summary: 'Primary in AZ-a serves 12k QPS with 99% shared_buffers hit rate; JVM pool caches AZ-a IP.',
                  state: {
                    'Primary Host': 'db-az-a (10.0.1.14, rw)',
                    'JVM DNS Cache': '10.0.1.14 (TTL=-1 forever!)',
                    'Buffer Hit Ratio': '99.2% (warm RAM)',
                    'Write Error Rate': '0.00%',
                  },
                },
                {
                  label: 'AZ-a Primary Crash (T=25s)',
                  status: 'fault',
                  summary: 'Control plane promotes AZ-b (10.0.2.88) and flips CNAME (5s TTL), then restarts AZ-a as read replica.',
                  state: {
                    'Primary Host': 'db-az-b (10.0.2.88, rw)',
                    'JVM DNS Cache': '10.0.1.14 (stale!)',
                    'Buffer Hit Ratio': '18.0% (AZ-b cold cache!)',
                    'Write Error Rate': '100% during cutover',
                  },
                },
                {
                  label: 'Post-Failover Freeze (T=180s)',
                  status: 'fault',
                  summary: 'AZ-a boots as read_only=ON. Unrestarted JVM pods reconnect to cached 10.0.1.14 and fail writes; AZ-b hits EBS IOPS wall.',
                  state: {
                    'Primary Host': 'db-az-b (10.0.2.88, rw)',
                    'JVM DNS Cache': '10.0.1.14 (pinned to replica!)',
                    'Buffer Hit Ratio': '41.0% (EBS read storm)',
                    'Write Error Rate': '40% (ERROR: read_only=ON)',
                  },
                },
                {
                  label: 'Remediated Architecture',
                  status: 'ok',
                  summary: 'Enable networkaddress.cache.ttl=5 + maxLifetime=60s + RDS Proxy + Aurora Cluster Cache Management (warm standby cache).',
                  state: {
                    'Primary Host': 'db-az-b via RDS Proxy',
                    'JVM DNS Cache': '5s TTL + Proxy bypass',
                    'Buffer Hit Ratio': '97.5% (pre-warmed standby)',
                    'Write Error Rate': '0.00% (cutover < 2s)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the dual punch on failover: (1) <strong>Stale DNS / socket pinning</strong> keeps writes hitting
                the recovered old node (which now refuses writes with <code>cannot execute INSERT in a read-only transaction</code>{' '}
                in Postgres or <code>--read-only</code> error 1290 in MySQL); (2) <strong>Cold buffer pool + lazy EBS hydration</strong>{' '}
                causes a sudden 50× surge in random read IOPS on the promoted standby, triggering noisy-neighbor EBS or
                shared-host IOPS throttling right when app queues are retrying!
              </p>
              <Callout kind="production" title="Preventing Failover Freeze in JVM / Go / Node">
                Set JVM <code>networkaddress.cache.ttl=5</code> (with SecurityManager off, Java defaults to 30s, and older
                JDKs or custom pools cached forever), bound pool <code>maxLifetime</code>, and on Aurora enable{' '}
                <strong>Cluster Cache Management (CCM)</strong> so a designated reader mirrors the primary’s hot buffer
                pool pages before failover.
              </Callout>
            </>
          ),
          terms: ['DNS TTL Cache Pinning', 'Buffer-Pool Cold Start', 'Noisy-Neighbor IOPS Starvation'],
        },
        {
          id: 'split-brain-and-epoch-fencing',
          title: 'Split-Brain AZ Brownouts & Storage-Level Epoch Fencing',
          subtitle:
            'Why asymmetric network partitions defeat heartbeat-only self-demotion and require storage epoch enforcement',
          tag: 'Internals · Distributed Safety',
          fragments: 2,
          takeaway:
            'During an asymmetric AZ brownout, a partitioned primary may still accept client writes; only storage-enforced monotonic epochs (or hypervisor STONITH) guarantee single-writer safety.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SplitBrainFencingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Asymmetric Brownout Hazard
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a partial AZ network fault, Primary A loses connectivity to the control-plane observer quorum in
                      AZ-b/c, yet local AZ-a app pods still hold open TCP sockets to Primary A. If Primary A relied on
                      an RPC &ldquo;please step down&rdquo; message that never arrives, both A and newly promoted B
                      would commit conflicting transactions!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Monotonic Storage Epoch Fencing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Before promoting Standby B, the observer quorum increments a monotonic{' '}
                      <strong>epoch / generation number</strong> (<code>41 → 42</code>) across the storage quorum (or
                      detaches the EBS reservation / invokes Nitro STONITH power-off). Every disk write or WAL append
                      from Primary A tagged with stale epoch <code>41</code> is synchronously rejected.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This is the exact same principle as <strong>fencing tokens</strong> in distributed lock managers (Ch 2 /
                Distributed Systems): never trust the client or old leader’s timer to stop writing—enforce the monotonic
                generation check inside the stateful resource (storage servers / Safekeepers / EBS reservation) itself!
              </p>
            </>
          ),
          terms: ['Storage Epoch Fencing'],
        },
        {
          id: 'check-failure-modes-and-fencing',
          title: 'Diagnostic Check: Failover Freeze & Split-Brain Prevention',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Stale runtime DNS caches cause read_only errors post-failover, cold standby caches cause post-failover IOPS spikes, and storage epoch fencing prevents dual-writer split-brain.',
          visual: (
            <CheckQuestion
              scenario="After a Multi-AZ failover triggered by an asymmetric AZ-a brownout, an SRE observes: (1) zero split-brain data divergence, (2) 35% of Java microservices continue throwing 'cannot execute INSERT in a read-only transaction' for 10 minutes, and (3) read latency on the healthy AZ-b primary jumps 12× for the first 8 minutes."
              prompt="Which combination of mechanisms explains all three observations?"
              options={[
                {
                  id: 'a',
                  label: 'Aurora 4/6 write quorum caused a split-brain, and PostgreSQL vacuum froze Java DNS lookups',
                  detail: 'Vacuum locks block DNS resolution on client application pods.',
                },
                {
                  id: 'b',
                  label: 'Storage epoch fencing / STONITH blocked stale AZ-a writes (1), Java DNS caching / long-lived pools pinned 35% of pods to the demoted AZ-a replica (2), and AZ-b started with a cold buffer pool driving EBS read I/O (3)',
                  detail: 'Fix with RDS Proxy + JVM DNS TTL=5s + Aurora Cluster Cache Management / pg_prewarm.',
                },
                {
                  id: 'c',
                  label: 'Blue-Green deployment failed to run ANALYZE, causing Java to cache old SQL plans in DNS',
                  detail: 'Planner statistics are stored in Route 53 CNAME records.',
                },
                {
                  id: 'd',
                  label: 'PgBouncer transaction pooling disabled TCP keepalives, forcing AZ-b to replay 30 days of S3 PITR WAL',
                  detail: 'Standbys replay base snapshots from S3 during every routine Multi-AZ failover.',
                },
              ]}
              correctId="b"
              explanation="Every symptom maps cleanly to DBaaS internals: (1) storage epoch fencing / STONITH prevented AZ-a from writing after AZ-b took epoch E+1; (2) Java’s DNS cache / un-recycled pools kept connecting to AZ-a’s IP once it restarted as a read-only replica; and (3) AZ-b’s RAM buffer pool began cold, forcing disk/EBS reads until hot working-set pages warmed back into RAM."
            />
          ),
          notes: (
            <p>
              Section 4.2.3 brings everything together with 2024–2026 SOTA DBaaS breakthroughs, real SQL connection-storm
              &amp; failover-freeze triage commands, and our interactive DBaaS Control Plane Simulator.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-dbaas-triage-and-lab',
      number: '4.2.3',
      title: '2024–2026 SOTA, Connection-Storm Incident Triage & Interactive DBaaS Lab',
      depth: 'sota',
      summary:
        'Survey 2024–2026 SOTA (S3-backed WAL durability, instant Copy-on-Write DB branching, Zero-ETL replication), run real SQL triage on connection storms and failover freezes, and explore ManagedDbaasControlPlaneLab.',
      prerequisites: ['Sections 4.1.1–4.2.2 (Quorums, Proxies, Disaggregation & Failure Modes)'],
      terms: [
        'S3-Backed WAL Durability',
        'Copy-on-Write (CoW) DB Branching',
        'Zero-ETL Replication',
        'pg_stat_activity / SHOW PROCESSLIST',
      ],
      slides: [
        {
          id: 'dbaas-sota-2024-2026',
          title: '2024–2026 SOTA: S3-Backed WAL, Instant CoW Branching & Zero-ETL',
          subtitle:
            'How object-backed logs, copy-on-write page trees, and storage-level CDC reshape stateful cloud platforms',
          tag: 'SOTA · 2024–2026 DBaaS',
          fragments: 3,
          takeaway:
            '2024–2026 DBaaS architectures unify 11-nines object storage durability with instant Copy-on-Write database branching for CI/CD and Zero-ETL storage-level CDC to analytical warehouses.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. S3-Backed WAL &amp; Tiered Page Stores</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Neon</strong>, <strong>Aurora</strong>, and <strong>S3-backed WAL</strong> engines treat object
                    storage as the canonical cold tier (11-nines durability at <code>$0.023/GB-mo</code>), keeping only
                    hot working sets in local NVMe caches and quorum WAL nodes—cutting multi-TB standby replica costs
                    dramatically.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Instant CoW DB Branching</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Because pages are keyed by LSN in immutable object layers (<strong>Neon</strong>) or shared
                    copy-on-write page tables (<strong>Aurora Fast Clone / Limitless</strong>), spawning an isolated
                    4 TiB database branch per GitHub PR takes <code>1–3 seconds</code> and bills only newly mutated
                    delta pages.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Zero-ETL OLTP → OLAP Streaming
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Aurora / RDS Zero-ETL</strong> (to Redshift/SageMaker) and cloud-native CDC pipelines stream
                    committed storage/WAL changes directly into columnar Iceberg/warehouse tables in seconds—eliminating
                    fragile Debezium + Spark/Glue ETL clusters and primary read-replica load.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how instant <strong>Copy-on-Write DB branching</strong> solves a decades-old DevOps bottleneck:
                previously, schema migration testing ran against empty toy databases or slow 4-hour nightly `pg_restore`
                snapshots. With Neon branching or Aurora cloning, CI tests every migration against production-scale
                data statistics in seconds and deletes the branch on PR merge.
              </p>
            </>
          ),
          terms: ['S3-Backed WAL Durability', 'Copy-on-Write (CoW) DB Branching', 'Zero-ETL Replication'],
          references: [
            {
              label: 'AWS Aurora Zero-ETL & Serverless v2 Architecture',
              authors: 'Amazon Web Services',
              venue: 'AWS Database Documentation',
              year: 2024,
            },
            {
              label: 'Neon Database Branching & Storage Engine',
              authors: 'Neon Engineering',
              venue: 'neon.tech/docs/introduction/branching',
              year: 2024,
            },
          ],
        },
        {
          id: 'connection-storm-failover-triage',
          title: 'Incident Triage: Connection Storms & Failover Freezes',
          subtitle:
            'Real PostgreSQL & MySQL diagnostic SQL to isolate lock pileups, proxy saturation, and stale read-only routing in 60 seconds',
          tag: 'SOTA · Production Forensics',
          fragments: 0,
          takeaway:
            'During a DBaaS incident, immediately check writer vs. replica status (pg_is_in_recovery / @@read_only), group active vs. idle-in-transaction wait events, identify blocker PIDs, and inspect proxy pool saturation before restarting app pods.',
          visual: (
            <CodeWalkthrough
              title="60-Second Connection-Storm & Failover-Freeze SQL Playbook"
              filename="triage-dbaas-incident.sql"
              language="sql"
              code={`-- 1. Failover-freeze check: confirm whether this socket landed on WRITER or DEMOTED REPLICA
SELECT pg_is_in_recovery() AS is_read_only_replica, inet_server_addr() AS node_ip;
-- MySQL equivalent: SHOW VARIABLES LIKE 'read_only';  SHOW PROCESSLIST;

-- 2. Connection-storm triage: group sessions by state and wait_event (spot Lock vs ClientRead!)
SELECT state, wait_event_type, wait_event, count(*) AS sessions
FROM pg_stat_activity
WHERE backend_type = 'client backend'
GROUP BY 1, 2, 3 ORDER BY sessions DESC;

-- 3. Find the root blocker PID holding locks behind 400 stalled app queries
SELECT a.pid AS blocked_pid, pg_blocking_pids(a.pid) AS blocker_pids,
       now() - a.query_start AS wait_age, left(a.query, 80) AS sql_prefix
FROM pg_stat_activity a WHERE cardinality(pg_blocking_pids(a.pid)) > 0;

-- 4. Emergency pressure relief: terminate idle-in-transaction blockers & inspect PgBouncer pools
SELECT pg_terminate_backend(pid) FROM pg_stat_activity
WHERE state = 'idle in transaction' AND now() - state_change > interval '2 minutes';
-- On PgBouncer admin console (port 6432): SHOW POOLS; SHOW STATS;`}
              steps={[
                {
                  title: 'Verify writer vs. stale read-only replica socket',
                  lines: [1, 2, 3],
                  tag: 'FAILOVER TRIAGE',
                  explanation:
                    'If an app pod throws read-only errors after failover, running SELECT pg_is_in_recovery(), inet_server_addr() (or SHOW VARIABLES LIKE \'read_only\' in MySQL) immediately proves whether stale DNS pinned the client to a demoted standby.',
                },
                {
                  title: 'Classify connection storm: lock wait vs. idle leak',
                  lines: [5, 6, 7, 8, 9],
                  tag: 'SATURATION',
                  explanation:
                    'Grouping pg_stat_activity by wait_event_type separates a Lock pileup (hundreds waiting on relation/tuple locks), IO stall (DataFileRead after cold failover), and idle-in-transaction connection leaks.',
                },
                {
                  title: 'Pinpoint exact blocking PIDs with pg_blocking_pids',
                  lines: [11, 12, 13, 14],
                  tag: 'ROOT BLOCKER',
                  explanation:
                    'In a connection storm, 400 waiting queries are almost always symptoms of 1–3 blocking sessions (e.g., an unindexed DDL lock or abandoned transaction). pg_blocking_pids() points straight to the culprit.',
                },
                {
                  title: 'Shed zombie blockers & verify proxy queue depth',
                  lines: [16, 17, 18, 19],
                  tag: 'MITIGATION',
                  explanation:
                    'Terminating multi-minute idle-in-transaction blockers clears the lock queue immediately; on PgBouncer (SHOW POOLS), cl_waiting > 0 with sv_active = max_pool_size confirms the proxy is protecting DB backends from thundering-herd overload.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In MySQL / Aurora MySQL, pair <code>SHOW PROCESSLIST</code> with{' '}
                <code>SELECT * FROM performance_schema.data_lock_waits</code> and{' '}
                <code>SHOW GLOBAL STATUS LIKE &apos;Threads_running&apos;</code>. Whenever{' '}
                <code>Threads_connected</code> is 3,000 while <code>Threads_running</code> is 250+, you have a classic
                unpooled connection + lock-contention storm.
              </p>
            </>
          ),
          terms: ['pg_stat_activity / SHOW PROCESSLIST'],
        },
        {
          id: 'managed-dbaas-interactive-lab',
          title: 'Interactive Lab: Managed DBaaS Control Plane, Failover & Proxy Simulator',
          subtitle:
            'Predict → Observe → Explain across MaxClients connection storms, stale DNS failover pinning, split-brain epoch fencing, and Aurora/Neon disaggregated WAL branching',
          tag: 'Interactive Lab · DBaaS',
          fragments: 0,
          takeaway:
            'Connection proxies bound active DB backends per Little’s Law, short DNS TTLs + proxies prevent read_only failover freezes, storage epochs block split-brain, and WAL disaggregation enables instant CoW branching.',
          visual: <ManagedDbaasControlPlaneLab />,
          notes: (
            <>
              <p>
                Step through all four scenarios starting from <strong>Step 0 (Inspect &amp; Predict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>MaxClients Storm:</strong> Contrast 6,000 direct sockets collapsing PostgreSQL against{' '}
                  <code>RDS Proxy / PgBouncer</code> 50:1 transaction multiplexing.
                </li>
                <li>
                  <strong>Failover DNS Cache:</strong> Observe how stale JVM/pool IP caches pin 40% of writers onto a
                  demoted <code>read_only=ON</code> standby.
                </li>
                <li>
                  <strong>Split-Brain Fence:</strong> Trace how storage epoch increment (<code>E → E+1</code>) and
                  STONITH reject writes from a partitioned primary.
                </li>
                <li>
                  <strong>Disaggregated WAL:</strong> See Aurora 4/6 quorum &amp; Neon Safekeepers + S3 Page Servers
                  power instant Copy-on-Write PR branches.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-dbaas-staff-synthesis',
          title: 'Diagnostic Check: End-to-End DBaaS Resilience & Triage Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.3',
          fragments: 0,
          takeaway:
            'Resilient managed stateful architectures combine transaction-mode connection proxies, short DNS TTLs + storage epoch fencing, pre-warmed failover caches, and disaggregated WAL/CoW workflows.',
          visual: (
            <CheckQuestion
              scenario="A Principal Engineer audits an Aurora PostgreSQL platform after an outage: (1) 500 Lambda workers burst 4,000 direct connections on cold start, hitting max_connections errors; (2) during an AZ failover, Java services threw read_only errors for 8 minutes; and (3) CI runs take 3 hours nightly restoring a 2 TiB snapshot for staging schema tests."
              prompt="Which cohesive architecture resolves ALL THREE problems cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Set max_connections=10,000 on Aurora, raise DNS TTL to 3,600s, and copy 2 TiB to EFS nightly',
                  detail: 'Higher max_connections eliminates pooling overhead and 3,600s TTL reduces Route 53 queries.',
                },
                {
                  id: 'b',
                  label: 'Move PostgreSQL onto local ephemeral NVMe EC2 instances with Patroni and disable Multi-AZ standby writes',
                  detail: 'Local NVMe avoids network storage quorums and eliminates read_only errors permanently.',
                },
                {
                  id: 'c',
                  label: 'Place RDS Proxy / PgBouncer in transaction mode (bounded ~100 backends), enforce <=5s DNS TTL + proxy routing + Aurora CCM cache warming, and use instant Copy-on-Write cloning/branching (Aurora Fast Clone or Neon) for CI',
                  detail: 'Multiplexes 4,000 Lambda sockets, prevents stale writer pinning & cold-buffer stalls, and replaces 3-hr restores with sub-minute CoW branches.',
                },
                {
                  id: 'd',
                  label: 'Replace RDS with S3 Glacier Deep Archive PITR hydration before every CI PR and disable storage epoch fencing',
                  detail: 'Glacier hydration scales CI snapshots cheaply while disabling epoch fencing speeds up failovers.',
                },
              ]}
              correctId="c"
              explanation="Every failure maps directly to DBaaS control-plane primitives: (1) RDS Proxy / PgBouncer in transaction mode absorbs 4,000 Lambda sockets onto ~100 backends without blowing RAM or ProcArrayLock; (2) proxy topology awareness + short DNS TTL (<=5s) stops Java from pinning to demoted read-only nodes while CCM keeps the standby buffer pool warm; and (3) Copy-on-Write cloning/branching (Aurora Fast Clone or Neon LSN branching) creates isolated 2 TiB-scale CI environments in seconds without copying terabytes."
            />
          ),
          notes: (
            <p>
              With Chapter 4 complete, you understand both raw cloud storage tiers (Chapter 3) and the managed stateful
              control planes built on top of them. Chapter 5 next ascends to{' '}
              <strong>Cloud Networking: L4/L7 Load Balancers, CDNs &amp; Service Mesh</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
