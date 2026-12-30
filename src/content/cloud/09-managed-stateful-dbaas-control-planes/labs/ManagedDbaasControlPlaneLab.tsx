import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'max-clients-storm'
  | 'failover-dns-pinning'
  | 'split-brain-brownout'
  | 'aurora-neon-wal';

type PredictionChoice =
  | 'proxy-multiplex-saves'
  | 'stale-dns-read-only'
  | 'epoch-fence-blocks-split'
  | 'cow-wal-instant-branch';

interface NodeSpec {
  id: string;
  title: string;
  sub: string;
  detail: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'neutral';
}

interface EdgeSpec {
  pill: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
  dashed?: boolean;
}

interface DbaasPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  workloadLine: string;
  questionStem: string;
  truth: PredictionChoice;
  connectionsMetric: string;
  rpoRtoMetric: string;
  writePathMetric: string;
  statusMetric: string;
  nodes: [NodeSpec, NodeSpec, NodeSpec, NodeSpec, NodeSpec];
  edges: [EdgeSpec, EdgeSpec, EdgeSpec, EdgeSpec];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'proxy-multiplex-saves': 'Direct Hits max_connections; Proxy Multiplexes 50:1',
  'stale-dns-read-only': 'Cached DNS Pins App to Demoted Read-Only Node',
  'epoch-fence-blocks-split': 'Storage Epoch Fencing Rejects Stale Writer',
  'cow-wal-instant-branch': 'Log Quorum + CoW LSN Pointers Branch in Seconds',
};

const PRESETS: Record<PresetId, DbaasPreset> = {
  'max-clients-storm': {
    id: 'max-clients-storm',
    shortLabel: '1. MaxClients Storm',
    title: 'Serverless Connection Thundering Herd vs. RDS Proxy / PgBouncer Multiplexing',
    workloadLine: '400 FaaS/Pod Workers x 15 Conns = 6,000 Sockets -> PG max_connections=500',
    questionStem:
      '400 autoscaled microservices open 15 idle-in-pool PostgreSQL connections each (6,000 total sockets) toward an instance with max_connections = 500 (~10 MiB/backend). What happens directly vs. behind RDS Proxy / PgBouncer?',
    truth: 'proxy-multiplex-saves',
    connectionsMetric: '6,000 -> 120 Server',
    rpoRtoMetric: 'CPU 98% -> 34%',
    writePathMetric: '0.9 ms Tx Multiplex',
    statusMetric: '50:1 Multiplex Gain',
    nodes: [
      { id: 'n0', title: '400 App Workers', sub: '6,000 TCP Sockets', detail: 'Burst open on scale', tone: 'accent' },
      { id: 'n1', title: 'Direct DB Trap', sub: 'max_connections=500', detail: 'FATAL: too many clients', tone: 'danger' },
      { id: 'n2', title: 'RDS Proxy / PgB', sub: 'Tx-Mode Multiplex', detail: 'Holds 6k client TLS', tone: 'ok' },
      { id: 'n3', title: '120 DB Backends', sub: '2*Cores + Spindles', detail: 'Bounded 1.2 GiB RAM', tone: 'ok' },
      { id: 'n4', title: 'Primary Engine', sub: 'AZ-a NVMe + WAL', detail: 'Zero ProcArray thrash', tone: 'purple' },
    ],
    edges: [
      { pill: '6,000 TLS handshakes', tone: 'warn' },
      { pill: 'Direct = OOM / 53300', tone: 'danger' },
      { pill: 'Tx pool = 120 conns', tone: 'ok' },
      { pill: 'No lock contention', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the workload: 400 workers each demand 15 sockets (6,000 client connections), while PostgreSQL backend processes cost ~10 MiB each and saturate ProcArrayLock past ~500 active backends. Predict the outcome.',
      'Without a proxy, connections 501..6,000 fail immediately with SQLSTATE 53300 (FATAL: sorry, too many clients already), or raising max_connections=6000 consumes 60 GiB RAM and thrashes context switches.',
      'Insert RDS Proxy or PgBouncer in transaction pooling mode: 6,000 client TLS sockets terminate at the proxy, which multiplexes active transactions across a bounded pool of 120 server backends (50:1 ratio).',
      'Multiplexing Confirmed! Little’s Law L = lambda * W keeps active SQL execution bounded to ~120 backends while absorbing 6,000 idle/bursty app sockets—provided apps avoid session pinning (SET/PREPARE).',
    ],
    verdictDetail: 'Direct bursts hit FATAL 53300 or thrash backend RAM; transaction-mode proxy multiplexes 6,000 sockets onto 120 DB backends.',
  },
  'failover-dns-pinning': {
    id: 'failover-dns-pinning',
    shortLabel: '2. Failover DNS Cache',
    title: 'Multi-AZ Failover Freeze: CNAME Cutover vs. Stale JVM/App DNS TTL Pinning',
    workloadLine: 'AZ-a Primary Crash -> Standby AZ-b Promoted (25 s) -> JVM Caches Old IP',
    questionStem:
      'During a Multi-AZ failover, the control plane promotes AZ-b in 25 seconds and updates the DB CNAME (5s TTL). Yet 40% of app pods fail writes with read_only=ON for 5+ minutes. Why?',
    truth: 'stale-dns-read-only',
    connectionsMetric: '40% Stale Sockets',
    rpoRtoMetric: 'RPO 0 / Freeze 300s',
    writePathMetric: 'ERROR: read_only=ON',
    statusMetric: 'Pinned Old IP',
    nodes: [
      { id: 'n0', title: 'JVM App Fleet', sub: 'DNS TTL = Infinite', detail: 'Reuses pooled TCP', tone: 'danger' },
      { id: 'n1', title: 'CNAME Record', sub: 'AZ-a -> AZ-b (5s)', detail: 'Updated by CP', tone: 'ok' },
      { id: 'n2', title: 'Old Node (AZ-a)', sub: 'Restarted Standby', detail: 'Now read_only=ON', tone: 'warn' },
      { id: 'n3', title: 'New Writer AZ-b', sub: 'Promoted Primary', detail: 'Idle for 40% pods', tone: 'accent' },
      { id: 'n4', title: 'Proxy / 5s TTL', sub: 'Drops Old Pins', detail: 'Cutover < 2 sec', tone: 'ok' },
    ],
    edges: [
      { pill: 'Ignores 5s CNAME TTL', tone: 'danger' },
      { pill: 'Writes hit read_only', tone: 'danger' },
      { pill: 'CP flips writer role', tone: 'accent' },
      { pill: 'Proxy drains & routes', tone: 'ok', dashed: true },
    ],
    stepSummaries: [
      'Inspect the failover timeline: AZ-b is healthy and promoted in 25s, and the managed DBaaS updates the DNS CNAME. Yet write errors persist for minutes across 40% of app pods. Predict why.',
      'Many runtimes (older JVM security policies, Go/Node custom HTTP agents, glibc nscd) cache resolved IPs indefinitely or ignore short 5s TTLs—AND persistent connection pools keep open TCP sockets to the old host.',
      'When AZ-a recovers as a demoted read-replica, those pinned sockets reconnect to AZ-a’s IP and receive read_only=ON / cannot execute INSERT in a read-only transaction errors until pods restart.',
      'Stale DNS Pinning Confirmed! Fixing requires bounded runtime DNS TTL (<= 5s), connection maxLifetime, or routing through RDS Proxy / PgBouncer which drains old backend sockets on topology change.',
    ],
    verdictDetail: 'Runtimes/pools pinning old IPs keep hitting the demoted AZ-a node (read_only=ON); use <=5s DNS TTL + connection proxy draining.',
  },
  'split-brain-brownout': {
    id: 'split-brain-brownout',
    shortLabel: '3. Split-Brain Fence',
    title: 'Asymmetric AZ Brownout: Dual-Writer Split-Brain vs. Storage Epoch Fencing',
    workloadLine: 'AZ-a Loses Observer Heartbeat While Client Sockets Stay Up -> AZ-b Promoted',
    questionStem:
      'An asymmetric network brownout drops AZ-a control-plane heartbeats for 18s while some app clients in AZ-a can still reach Primary A. Observer promotes Standby B. What prevents silent dual-writer corruption?',
    truth: 'epoch-fence-blocks-split',
    connectionsMetric: '2 Candidate Writers',
    rpoRtoMetric: 'RPO 0 (Fenced)',
    writePathMetric: 'Epoch E+1 > E',
    statusMetric: 'Zero Divergence',
    nodes: [
      { id: 'n0', title: 'Stale Primary A', sub: 'Epoch E (AZ-a)', detail: 'Still gets app SQL', tone: 'warn' },
      { id: 'n1', title: 'Observer Quorum', sub: 'AZ-b + AZ-c Vote', detail: 'Advances Epoch E+1', tone: 'purple' },
      { id: 'n2', title: 'New Writer B', sub: 'Epoch E+1 (AZ-b)', detail: 'Promoted safely', tone: 'ok' },
      { id: 'n3', title: 'Storage / STONITH', sub: 'Checks Epoch >= E+1', detail: 'Rejects Epoch E I/O', tone: 'danger' },
      { id: 'n4', title: 'Clean Timeline', sub: 'Single WAL Head', detail: '0 split-brain tx', tone: 'ok' },
    ],
    edges: [
      { pill: 'Heartbeat timeout', tone: 'warn' },
      { pill: 'Quorum bumps Epoch', tone: 'purple' },
      { pill: 'Primary A write: E < E+1', tone: 'danger' },
      { pill: 'STONITH / I/O FENCED', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the asymmetric brownout: Primary A cannot reach the Observer quorum, but local AZ-a clients still send COMMITs to Primary A while Standby B is being promoted. Predict the safety mechanism.',
      'Relying on Primary A to politely step down fails if Primary A is partitioned from the control plane or paused in a kernel stall; two live writers would fork the WAL and corrupt data.',
      'The control plane issues a monotonic storage epoch/generation token (E -> E+1) to replicated block storage / Safekeepers (and/or executes hypervisor STONITH power fence on Node A).',
      'Epoch Fencing Confirmed! Any in-flight disk write or WAL append carrying stale epoch E is synchronously rejected by the storage quorum, forcing Primary A to crash/abort before committing.',
    ],
    verdictDetail: 'Storage epoch fencing (E -> E+1) and STONITH guarantee at most one writer can commit blocks/WAL during asymmetric AZ brownouts.',
  },
  'aurora-neon-wal': {
    id: 'aurora-neon-wal',
    shortLabel: '4. Disaggregated WAL',
    title: 'Aurora / Neon Compute-Storage Disaggregation & Instant Copy-on-Write Branching',
    workloadLine: '4 TiB DB -> 6-Node Quorum / Safekeepers + S3 Cold Pages + PR CoW Branch',
    questionStem:
      'A 4 TiB Aurora / Neon database needs to survive 1 AZ loss + 1 node failure at RPO=0 and spin up 20 isolated staging branches for CI PRs in < 5 seconds without copying 4 TiB. How does it work?',
    truth: 'cow-wal-instant-branch',
    connectionsMetric: '20 Instant Branches',
    rpoRtoMetric: 'RPO 0 / < 3s Clone',
    writePathMetric: 'WAL-Only (4/6 / Paxos)',
    statusMetric: '4 TiB Shared Base',
    nodes: [
      { id: 'n0', title: 'Compute Head', sub: 'Stateless + Buffer', detail: 'Sends WAL records only', tone: 'accent' },
      { id: 'n1', title: 'WAL Quorum', sub: 'Aurora 4/6 | Neon 2/3', detail: 'Survives AZ + node', tone: 'ok' },
      { id: 'n2', title: 'Page Server / Log', sub: 'Materializes 8K Pages', detail: 'NVMe LFC + S3 tier', tone: 'purple' },
      { id: 'n3', title: 'CoW Branch Root', sub: 'Pin Base LSN_0', detail: '0 byte copy on fork', tone: 'ok' },
      { id: 'n4', title: '20 PR Compute', sub: 'Delta Pages Only', detail: 'Scale-to-zero CI', tone: 'ok' },
    ],
    edges: [
      { pill: 'No dirty 8 KiB pages!', tone: 'accent' },
      { pill: '4-of-6 / Paxos ack', tone: 'ok' },
      { pill: 'Async S3 + LFC cache', tone: 'purple' },
      { pill: 'CoW delta on write', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the disaggregated engine: compute nodes no longer flush 8 KiB dirty pages or full checkpoints over the network—only compact WAL redo records leave the compute instance. Predict the capabilities unlocked.',
      'Aurora writes WAL to 6 storage nodes across 3 AZs (4/6 write quorum, tolerating AZ+1 loss); Neon appends WAL to Paxos Safekeepers then streams to S3-backed Page Servers with NVMe Local File Cache (LFC).',
      'Because pages are indexed by (Relation, BlockNum, LSN), creating a staging branch simply records a metadata pointer at LSN_0 and spawns an ephemeral compute head—taking ~1–2 seconds with 0 GiB copied.',
      'Instant CoW Branching Confirmed! Only mutated pages allocate new Copy-on-Write deltas per branch, while historical reads fall back to shared immutable S3 segments.',
    ],
    verdictDetail: 'Shipping WAL to quorum storage/Safekeepers + S3 Page Servers yields RPO=0 across AZ+1 loss and < 3s zero-copy CoW DB branching.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism & Path',
  '3. Fault / Physics',
  '4. Sizing & Verdict',
] as const;

const TONE_MAP: Record<NodeSpec['tone'], { fill: string; stroke: string; text: string }> = {
  accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
  ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  neutral: { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' },
};

export function ManagedDbaasControlPlaneLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('max-clients-storm');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.dbaas-anim-target',
        { opacity: 0.55, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showEdgePills = step >= 1;
  const showDetail = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'cow-wal-instant-branch' || preset.truth === 'proxy-multiplex-saves'
    ? 'lab-banner--ok'
    : preset.truth === 'epoch-fence-blocks-split'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  const nodeXs = [18, 188, 358, 528, 698];
  const nodeW = 124;
  const nodeY = 112;
  const nodeH = 82;
  const arrowY = 153;

  return (
    <CustomLab
      title="Managed DBaaS Control Plane Simulator: Failover, Proxies & Disaggregation"
      badge="DBaaS Lab · POE"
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
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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

        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 600 }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(Object.keys(PREDICTION_LABELS) as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {PREDICTION_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.workloadLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 320"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Managed DBaaS control plane trace for ${preset.title}`}
          >
            <defs>
              <marker id="lab-db-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-db-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-db-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-db-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="lab-db-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="8"
              width="828"
              height="304"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            <text x="20" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
              DBaaS Control &amp; Data Path Trace (Step {step + 1} of {STEP_LABELS.length})
            </text>
            <text x="820" y="30" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Proxies · Failover DNS · Epoch Fencing · WAL Quorum
            </text>

            {preset.edges.map((edge, idx) => {
              const x1 = nodeXs[idx] + nodeW + 2;
              const x2 = nodeXs[idx + 1] - 4;
              const midX = (x1 + x2) / 2;
              const tm = TONE_MAP[edge.tone];
              const isAbove = idx % 2 === 0;
              const pillY = isAbove ? 64 : 214;
              const pillW = 148;
              const pillH = 24;
              const leaderY1 = isAbove ? pillY + pillH : pillY;
              const leaderY2 = arrowY;

              return (
                <g key={`edge-${idx}`} className="dbaas-anim-target">
                  <line
                    x1={x1}
                    y1={arrowY}
                    x2={x2}
                    y2={arrowY}
                    stroke={tm.stroke}
                    strokeWidth="2.1"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#lab-db-arr-${edge.tone})`}
                  />

                  {showEdgePills && (
                    <g>
                      <line
                        x1={midX}
                        y1={leaderY1}
                        x2={midX}
                        y2={leaderY2}
                        stroke={tm.stroke}
                        strokeWidth="1.1"
                        strokeDasharray="2 2"
                        opacity="0.7"
                      />
                      <rect
                        x={midX - pillW / 2}
                        y={pillY}
                        width={pillW}
                        height={pillH}
                        rx={12}
                        fill={tm.fill}
                        stroke={tm.stroke}
                        strokeWidth="1.3"
                      />
                      <text
                        x={midX}
                        y={pillY + 15.5}
                        textAnchor="middle"
                        fontSize="8.1"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={tm.text}
                      >
                        {edge.pill}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {preset.nodes.map((node, idx) => {
              const x = nodeXs[idx];
              const activeTone = showEdgePills ? TONE_MAP[node.tone] : TONE_MAP.neutral;
              return (
                <g key={node.id} className="dbaas-anim-target">
                  <rect
                    x={x}
                    y={nodeY}
                    width={nodeW}
                    height={nodeH}
                    rx={8}
                    fill={activeTone.fill}
                    stroke={activeTone.stroke}
                    strokeWidth="1.7"
                  />
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 24}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 43}
                    textAnchor="middle"
                    fontSize="8.0"
                    fontWeight="650"
                    fontFamily="var(--font-mono)"
                    fill={activeTone.text}
                  >
                    {node.sub}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 64}
                    textAnchor="middle"
                    fontSize="8.0"
                    fill="var(--text-secondary)"
                  >
                    {showDetail ? node.detail : 'Inspect stage...'}
                  </text>
                </g>
              );
            })}

            <rect
              x="20"
              y="256"
              width="800"
              height="42"
              rx="7"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <text x="32" y="281" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
              Pool:{' '}
              <tspan fontWeight="700" fill="var(--accent)">
                {showDetail ? preset.connectionsMetric : '—'}
              </tspan>
            </text>
            <text x="234" y="281" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
              RPO/RTO:{' '}
              <tspan fontWeight="700" fill="var(--warn)">
                {showDetail ? preset.rpoRtoMetric : '—'}
              </tspan>
            </text>
            <text x="444" y="281" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
              Write:{' '}
              <tspan fontWeight="700" fill="var(--ok)">
                {showVerdict ? preset.writePathMetric : '—'}
              </tspan>
            </text>
            <text x="646" y="281" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
              Outcome:{' '}
              <tspan fontWeight="700" fill="var(--purple)">
                {showVerdict ? preset.statusMetric : '—'}
              </tspan>
            </text>
          </svg>
        </div>

        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict &&
                (preset.truth === 'cow-wal-instant-branch' || preset.truth === 'proxy-multiplex-saves') && (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                )}
              {showVerdict &&
                preset.truth !== 'cow-wal-instant-branch' &&
                preset.truth !== 'proxy-multiplex-saves' && (
                  <AlertTriangle
                    size={17}
                    style={{
                      color: preset.truth === 'epoch-fence-blocks-split' ? 'var(--warn)' : 'var(--danger)',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${PREDICTION_LABELS[prediction]}) differed`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
