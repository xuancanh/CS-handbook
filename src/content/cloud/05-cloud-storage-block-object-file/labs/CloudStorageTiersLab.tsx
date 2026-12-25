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
  | 'gp2-burst-cliff'
  | 's3-erasure-consistency'
  | 'glacier-small-files'
  | 'efs-vs-lustre-mds';

type PredictionChoice =
  | 'burst-credit-cliff'
  | 'ec-strong-consistent'
  | 'metadata-amplification'
  | 'posix-mds-bottleneck';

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

interface StoragePreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  workloadLine: string;
  questionStem: string;
  truth: PredictionChoice;
  throughputMetric: string;
  latencyMetric: string;
  durabilityMetric: string;
  costMetric: string;
  nodes: [NodeSpec, NodeSpec, NodeSpec, NodeSpec, NodeSpec];
  edges: [EdgeSpec, EdgeSpec, EdgeSpec, EdgeSpec];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'burst-credit-cliff': 'Burst Credit Exhaustion (10x IOPS Drop)',
  'ec-strong-consistent': '1.4x EC Storage + Immediate Strong GET',
  'metadata-amplification': '40 KiB/Obj Metadata Tax Dominates Bill',
  'posix-mds-bottleneck': 'MDS Lock & Stat RTT Bottleneck',
};

const PRESETS: Record<PresetId, StoragePreset> = {
  'gp2-burst-cliff': {
    id: 'gp2-burst-cliff',
    shortLabel: '1. EBS gp2 Burst Cliff',
    title: 'Elastic Block Store (EBS) gp2 Token Bucket Exhaustion Under Sustained I/O',
    workloadLine: '100 GiB gp2 (300 base IOPS, 5.4M credits) -> 3,000 IOPS PostgreSQL compaction',
    questionStem:
      'A 100 GiB EBS gp2 volume (300 baseline Input/Output Operations Per Second [IOPS], 5.4M burst credits) sustains 3,000 random 16 KiB write IOPS. What happens after ~33 minutes?',
    truth: 'burst-credit-cliff',
    throughputMetric: '48 -> 4.7 MiB/s',
    latencyMetric: '0.6 -> 28 ms P99',
    durabilityMetric: '99.8-99.9% (1 AZ)',
    costMetric: '$10 / mo (gp2)',
    nodes: [
      { id: 'n0', title: 'PostgreSQL', sub: '16 KiB Sync I/O', detail: 'Demands 3,000 IOPS', tone: 'accent' },
      { id: 'n1', title: 'Nitro EBS Card', sub: 'NVMe PCIe Target', detail: 'Enforces token cap', tone: 'purple' },
      { id: 'n2', title: 'Burst Bucket', sub: '5.4M -> 0 Tokens', detail: 'Drains -2,700 tok/s', tone: 'danger' },
      { id: 'n3', title: 'AZ-a Replicas', sub: '2-Way AZ Mirror', detail: 'Throttles host queue', tone: 'warn' },
      { id: 'n4', title: 'I/O Stall', sub: '300 IOPS Floor', detail: 'Queue depth spikes', tone: 'danger' },
    ],
    edges: [
      { pill: '3,000 IOPS (48 MiB/s)', tone: 'accent' },
      { pill: 'Drains 5.4M in 33m', tone: 'danger' },
      { pill: 'Hard cap @ 300 IOPS', tone: 'warn' },
      { pill: '46x P99 tail spike', tone: 'danger', dashed: true },
    ],
    stepSummaries: [
      'Inspect the 100 GiB gp2 configuration: baseline rate is 3 IOPS/GiB = 300 IOPS, with a 5.4M I/O credit bucket allowing bursts up to 3,000 IOPS. Predict the steady-state behavior after 33 minutes.',
      'Each second at 3,000 IOPS earns 300 tokens and spends 3,000 tokens (net drain = 2,700 tokens/s), emptying the 5,400,000-credit bucket in 2,000 seconds (~33.3 minutes).',
      'At credit = 0, the Nitro EBS dataplane clamps volume dispatch to the 300 IOPS baseline; kernel NVMe queues back up, driving P99 write latency from 0.6 ms to 28+ ms.',
      'Burst Cliff Confirmed! Moving to EBS gp3 decouples 3,000 baseline IOPS + 125 MiB/s from capacity (20% cheaper, zero burst cliff), or io2 Block Express adds 99.999% durability.',
    ],
    verdictDetail: '5.4M credits drain in 2,000 s (-2,700/s), dropping throughput 10x to 300 IOPS; gp3 removes burst dependency.',
  },
  's3-erasure-consistency': {
    id: 's3-erasure-consistency',
    shortLabel: '2. S3 Erasure + Strong Read',
    title: 'Amazon Simple Storage Service (S3) Reed-Solomon Erasure Coding & Strong Read-After-Write',
    workloadLine: '64 MiB Parquet PutObject (If-None-Match) -> RS(10, 4) across 3 AZs -> Immediate GET',
    questionStem:
      'A data writer uploads a 64 MiB Parquet object across 3 Availability Zones (AZs) using Reed-Solomon (10, 4) erasure coding and strong metadata commit. What are the storage overhead and immediate GET behavior?',
    truth: 'ec-strong-consistent',
    throughputMetric: '3,500 PUT / 5.5k GET',
    latencyMetric: '~25 ms TTFB',
    durabilityMetric: '99.999999999% (11-9s)',
    costMetric: '1.4x raw ($23/TB)',
    nodes: [
      { id: 'n0', title: 'Writer SDK', sub: 'PUT + CRC64NVME', detail: '64 MiB Parquet block', tone: 'accent' },
      { id: 'n1', title: 'S3 Front-End', sub: 'Prefix Partition', detail: 'Horizontal key shard', tone: 'ok' },
      { id: 'n2', title: 'RS(10, 4) Codec', sub: '10 Data + 4 Parity', detail: '1.4x vs 3.0x mirror', tone: 'purple' },
      { id: 'n3', title: '3-AZ Shard Fleet', sub: 'AZ-a / AZ-b / AZ-c', detail: 'Survives 4 lost shards', tone: 'ok' },
      { id: 'n4', title: 'Strong Index', sub: 'Quorum + If-Match', detail: 'Immediate 200 GET', tone: 'ok' },
    ],
    edges: [
      { pill: 'TLS + conditional', tone: 'accent' },
      { pill: '6.4 MiB x 14 shards', tone: 'purple' },
      { pill: 'Multi-AZ quorum ack', tone: 'ok' },
      { pill: '0 stale reads (200 OK)', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the 64 MiB PUT request: S3 partitions the flat key namespace horizontally and prepares Reed-Solomon erasure coding across 3 AZs. Predict overhead and read consistency.',
      'RS(10, 4) splits the 64 MiB payload into 10 data shards and computes 4 parity shards (14 shards total = 1.4x raw capacity, saving 53% disk vs. 3-way replication).',
      'Shards disperse across independent AZs and power/network racks; 200 OK is returned only AFTER the durable storage shards and distributed metadata index commit synchronously.',
      '1.4x overhead + Strong Consistency! Since Dec 2020 every overwrite, DELETE, and LIST sees the committed version immediately, and 2024 If-Match/If-None-Match headers enable atomic CAS.',
    ],
    verdictDetail: 'RS(10, 4) delivers 11-nines durability at 1.4x raw footprint, and synchronous index commit guarantees strong read-after-write.',
  },
  'glacier-small-files': {
    id: 'glacier-small-files',
    shortLabel: '3. Glacier Small-File Tax',
    title: 'Lifecycle Tiering Trap: 100M x 8 KiB JSON Files Moved to Glacier Deep Archive',
    workloadLine: '100M objects x 8 KiB (800 GiB raw) -> S3 Lifecycle -> Glacier Deep Archive ($0.00099/GB)',
    questionStem:
      'A pipeline writes 100 million 8 KiB JSON events (800 GiB raw) and transitions them to S3 Glacier Deep Archive ($0.00099/GB-mo). What dominates the cost and why?',
    truth: 'metadata-amplification',
    throughputMetric: '100M Transition Ops',
    latencyMetric: '12-48 hr Restore',
    durabilityMetric: '99.999999999% (11-9s)',
    costMetric: '$5k PUT + 5x Meta!',
    nodes: [
      { id: 'n0', title: 'Event Writers', sub: '100M x 8 KiB JSON', detail: '800 GiB raw data', tone: 'accent' },
      { id: 'n1', title: 'Lifecycle Job', sub: 'Transition API', detail: '$0.05/1k = $5,000!', tone: 'danger' },
      { id: 'n2', title: 'Glacier Index', sub: '+40 KiB/Obj Meta', detail: '4 TB billable index!', tone: 'danger' },
      { id: 'n3', title: 'Deep Archive', sub: '180-Day Min Lock', detail: 'Early delete fee', tone: 'warn' },
      { id: 'n4', title: 'Compaction Fix', sub: '128 MiB Parquet', detail: '6,400 objs = $0.80/mo', tone: 'ok' },
    ],
    edges: [
      { pill: '100M tiny objects', tone: 'warn' },
      { pill: '$5,000 transition fee', tone: 'danger' },
      { pill: '5x metadata bloat', tone: 'danger' },
      { pill: 'Compact before tier!', tone: 'ok', dashed: true },
    ],
    stepSummaries: [
      'Inspect the workload: 800 GiB sounds cheap at $0.00099/GB ($0.79/mo), but it is split into 100 million tiny 8 KiB files. Predict what dominates the lifecycle bill.',
      'Lifecycle transition bills per 1,000 objects ($0.05/1k for Deep Archive): 100,000 x $0.05 = $5,000 in one-time transition fees alone—over 500 years of raw Standard storage!',
      'Each Glacier object carries 40 KiB of billable index metadata (8 KiB in Glacier + 32 KiB in S3 Standard): 100M x 40 KiB adds ~4 TB of hidden metadata storage plus a 180-day minimum duration.',
      'Metadata Amplification Trap! Compacting 8 KiB JSON into ~6,400 x 128 MiB Apache Parquet / Iceberg files reduces transition cost to $0.32 and monthly Glacier storage to ~$0.80.',
    ],
    verdictDetail: '100M x 40 KiB metadata (~4 TB) + $5,000 transition API fees dwarf the 800 GiB payload; always compact small files first.',
  },
  'efs-vs-lustre-mds': {
    id: 'efs-vs-lustre-mds',
    shortLabel: '4. EFS MDS vs. Lustre',
    title: 'Distributed POSIX Scaling: Amazon EFS Metadata RTT vs. FSx for Lustre MDT/OST',
    workloadLine: '64 Compute Nodes -> 2M small-file open()/stat() + 40 GiB/s ML checkpoint stream',
    questionStem:
      'A 64-node training cluster unpacks 2 million small files (heavy POSIX open()/stat() metadata ops) on Amazon Elastic File System (EFS) vs. FSx for Lustre. Where does EFS stall?',
    truth: 'posix-mds-bottleneck',
    throughputMetric: 'EFS ~5-10 vs FSx 100+ GiB/s',
    latencyMetric: 'EFS 2.5 vs FSx 0.4 ms',
    durabilityMetric: 'Multi-AZ vs Scratch/AZ',
    costMetric: '$300/TB vs $140/TB',
    nodes: [
      { id: 'n0', title: '64 GPU Nodes', sub: '2M open()/stat()', detail: 'Strict POSIX tree', tone: 'accent' },
      { id: 'n1', title: 'NFSv4 Client', sub: 'Serialized Locks', detail: 'Sync RPC per dentry', tone: 'warn' },
      { id: 'n2', title: 'EFS Multi-AZ MDS', sub: '2.5 ms Meta RTT', detail: 'Metadata lock wall', tone: 'danger' },
      { id: 'n3', title: 'FSx Lustre MDT', sub: 'Decoupled Target', detail: 'Striped NVMe OSTs', tone: 'ok' },
      { id: 'n4', title: 'S3 DRA Backend', sub: 'Lazy Hydrate/Sync', detail: '100s GiB/s ML feed', tone: 'ok' },
    ],
    edges: [
      { pill: 'POSIX coherency', tone: 'accent' },
      { pill: 'Cross-AZ lock RTT', tone: 'danger' },
      { pill: 'MDS vs Lustre MDT', tone: 'warn' },
      { pill: 'Parallel OST stripe', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the 64-node POSIX workload: unpacking 2M small files issues millions of synchronous open(), stat(), and fsync() calls, then streams 40 GiB/s checkpoints. Predict the bottleneck.',
      'POSIX requires linearizable directory/inode visibility and byte-range lock coherence across all 64 clients—forcing every uncached file create/stat through the Metadata Server (MDS).',
      'EFS replicates metadata synchronously across 3 AZs (~2-3 ms RTT per serialized NFSv4 op), capping single-thread untar/pip installs to ~400-800 files/sec even when aggregate bandwidth is idle.',
      'MDS Bottleneck Confirmed! FSx for Lustre places a dedicated NVMe Metadata Target (MDT) in 1 AZ and stripes payloads across parallel Object Storage Targets (OSTs), hitting 100s of GiB/s backed by S3 Data Repository Associations (DRA).',
    ],
    verdictDetail: 'EFS multi-AZ synchronous POSIX metadata (~2.5 ms RTT) throttles metadata-heavy jobs; FSx Lustre decouples MDT from striped OSTs.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism & Path',
  '3. Bottleneck / Physics',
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

export function CloudStorageTiersLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('gp2-burst-cliff');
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
        '.cs-anim-target',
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
    : preset.truth === 'ec-strong-consistent'
    ? 'lab-banner--ok'
    : preset.truth === 'posix-mds-bottleneck'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // Layout geometry for 5 nodes across 840x320 SVG with zero overlap
  const nodeXs = [18, 188, 358, 528, 698];
  const nodeW = 124;
  const nodeY = 112;
  const nodeH = 82;
  const arrowY = 153;

  return (
    <CustomLab
      title="Cloud Storage Tiers Simulator: Block, Object & Distributed POSIX"
      badge="Storage Lab · POE"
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
        {/* Scenario Presets */}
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

        {/* Step Pills */}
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

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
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

        {/* Storage Dataplane SVG */}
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
            aria-label={`Storage tier trace diagram for ${preset.title}`}
          >
            <defs>
              <marker id="lab-cs-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-cs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-cs-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-cs-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="lab-cs-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
              Storage I/O &amp; Durability Trace (Step {step + 1} of {STEP_LABELS.length})
            </text>
            <text x="820" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Block Credits · Erasure Coding · Lifecycle Meta · POSIX MDS
            </text>

            {/* Connectors and Edge-Label Pills (strictly clear of node rects) */}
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
                <g key={`edge-${idx}`} className="cs-anim-target">
                  <line
                    x1={x1}
                    y1={arrowY}
                    x2={x2}
                    y2={arrowY}
                    stroke={tm.stroke}
                    strokeWidth="2.1"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#lab-cs-arr-${edge.tone})`}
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
                        fontSize="9.5"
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

            {/* 5 Storage Stage Nodes */}
            {preset.nodes.map((node, idx) => {
              const x = nodeXs[idx];
              const activeTone = showEdgePills ? TONE_MAP[node.tone] : TONE_MAP.neutral;
              return (
                <g key={node.id} className="cs-anim-target">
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
                    fontSize="10.8"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 43}
                    textAnchor="middle"
                    fontSize="9.5"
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
                    fontSize="8.9"
                    fill="var(--text-secondary)"
                  >
                    {showDetail ? node.detail : 'Inspect stage...'}
                  </text>
                </g>
              );
            })}

            {/* Bottom Telemetry Bar */}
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
            <text x="32" y="281" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              Rate:{' '}
              <tspan fontWeight="700" fill="var(--accent)">
                {showDetail ? preset.throughputMetric : '—'}
              </tspan>
            </text>
            <text x="234" y="281" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              Latency:{' '}
              <tspan fontWeight="700" fill="var(--warn)">
                {showDetail ? preset.latencyMetric : '—'}
              </tspan>
            </text>
            <text x="436" y="281" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              Durability:{' '}
              <tspan fontWeight="700" fill="var(--ok)">
                {showVerdict ? preset.durabilityMetric : '—'}
              </tspan>
            </text>
            <text x="646" y="281" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              Cost:{' '}
              <tspan fontWeight="700" fill="var(--danger)">
                {showVerdict ? preset.costMetric : '—'}
              </tspan>
            </text>
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth === 'ec-strong-consistent' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth !== 'ec-strong-consistent' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'posix-mds-bottleneck' ? 'var(--warn)' : 'var(--danger)',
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
