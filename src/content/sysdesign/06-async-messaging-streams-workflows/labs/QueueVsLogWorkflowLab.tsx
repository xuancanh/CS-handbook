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
  | 'sqs-visibility-race'
  | 'kafka-partitions-rebalance'
  | 'poison-pill-dlq'
  | 'temporal-saga-replay';

type PredictionChoice =
  | 'duplicate-redelivery'
  | 'idle-and-rebalance'
  | 'dlq-unblocked'
  | 'replay-skips-completed';

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  predictPrompt: string;
  truth: PredictionChoice;
  toggleLabel: string;
  toggleAltLabel: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'sqs-visibility-race': {
    id: 'sqs-visibility-race',
    shortLabel: '1. SQS Lease Expiry',
    title: 'Point-to-Point Queue: Visibility Timeout vs. GC Pause Redelivery',
    subtitle: 'Amazon Simple Queue Service (SQS) VisibilityTimeout = 30s; Consumer 1 pauses for 32s',
    predictPrompt:
      'Consumer 1 pulls msg-42 (VisibilityTimeout = 30s) and stalls in a 32-second Garbage Collection (GC) pause. What happens at t = 31s without lease heartbeats?',
    truth: 'duplicate-redelivery',
    toggleLabel: 'Mode: Fixed 30s Timeout (No Heartbeat)',
    toggleAltLabel: 'Mode: Heartbeat Extends Lease (+30s)',
    stepSummaries: [
      'Consumer 1 receives msg-42 and starts a 30s invisibility lease. Lock in your prediction above before advancing.',
      'At t = 15s, Consumer 1 hits a Stop-the-World GC pause while processing msg-42. The handler has not called DeleteMessage yet.',
      'At t = 31s, the 30s VisibilityTimeout expires (unless extended via ChangeMessageVisibility heartbeat), so the broker makes msg-42 visible again and delivers it to Consumer 2.',
      'Consumer 1 wakes up at t = 47s and finishes too! Both workers executed msg-42 concurrently—proving leases only give At-Least-Once delivery unless consumers extend leases and enforce idempotency.',
    ],
    verdictDetail:
      'Queue visibility leases prevent lost work on crash, NOT duplicate execution during slow pauses; pair lease heartbeats with idempotent consumers.',
  },
  'kafka-partitions-rebalance': {
    id: 'kafka-partitions-rebalance',
    shortLabel: '2. Kafka Partitions & Rebalance',
    title: 'Partitioned Log: Partition Parallelism Bound & Consumer Group Rebalance',
    subtitle: 'Apache Kafka topic with P = 4 partitions, 5 consumers in Group A, and Consumer 2 crashes',
    predictPrompt:
      'Group A starts 5 consumers for a 4-partition topic, then Consumer 2 crashes. What happens to Consumer 5 and the partitions during rebalance?',
    truth: 'idle-and-rebalance',
    toggleLabel: 'Protocol: Eager Stop-the-World',
    toggleAltLabel: 'Protocol: Cooperative Sticky (Kafka Improvement Proposal, KIP-848)',
    stepSummaries: [
      'Topic orders has P = 4 partitions (P0..P3), while Group A deploys 5 consumers (C1..C5). Commit your prediction above before stepping.',
      'Parallelism Invariant: Each partition can be owned by at most 1 consumer inside Group A. C1..C4 own P0..P3, leaving C5 completely idle!',
      'C2 misses session.timeout.ms and triggers a rebalance. Under Eager rebalance, ALL 4 partitions pause; under Cooperative Sticky / Kafka Improvement Proposal 848 (KIP-848), only P1 migrates to C5 while P0, P2, P3 keep streaming.',
      'Rebalance completes: C5 picks up P1 from its last committed offset in __consumer_offsets. Max parallelism within one group never exceeds P.',
    ],
    verdictDetail:
      'Partition count P caps single-group parallelism (C5 stays idle until failure); Cooperative Sticky / KIP-848 (Kafka Improvement Proposal 848) avoids global stop-the-world stalls.',
  },
  'poison-pill-dlq': {
    id: 'poison-pill-dlq',
    shortLabel: '3. Poison Pill & DLQ',
    title: 'Poison Pill Isolation: Head-of-Line Blocking vs. Dead Letter Queue (DLQ)',
    subtitle: 'Malformed payload msg-1 crashes worker deserialization; healthy msg-2 & msg-3 sit behind it',
    predictPrompt:
      'Message msg-1 has a corrupt JSON schema that crashes every consumer attempt while msg-2 and msg-3 wait behind it. How does a Dead Letter Queue (DLQ) resolve the stall?',
    truth: 'dlq-unblocked',
    toggleLabel: 'Policy: maxReceiveCount = 3 → DLQ',
    toggleAltLabel: 'Policy: Infinite Retry (No DLQ)',
    stepSummaries: [
      'msg-1 (corrupt JSON) sits at the head of FIFO group acct-7 ahead of valid messages msg-2 and msg-3. Lock in your prediction above.',
      'Consumer pulls msg-1, throws DeserializationError, and crashes before ack. ReceiveCount increments to 1, then 2, then 3 across redeliveries.',
      'Without a DLQ, FIFO ordering blocks msg-2 and msg-3 forever (Head-of-Line Blocking). With maxReceiveCount = 3, the broker quarantines msg-1 into orders-dlq.',
      'Healthy flow restored! msg-2 and msg-3 process immediately with zero lag growth while operators inspect msg-1 in the DLQ and fix the parser before redrive.',
    ],
    verdictDetail:
      'Bounded retry counts + Dead Letter Queues convert catastrophic head-of-line stalls into isolated, inspectable quarantine queues.',
  },
  'temporal-saga-replay': {
    id: 'temporal-saga-replay',
    shortLabel: '4. Saga & Temporal Replay',
    title: 'Durable Execution (Temporal): Crash-Safe History Replay & Saga Compensation',
    subtitle: 'Order workflow runs ReserveInventory → ChargePayment → Worker crashes → BookFlight',
    predictPrompt:
      'Worker A crashes right after ChargePayment completes and is recorded in the Event History. When Worker B resumes the workflow, how does Temporal avoid double-charging?',
    truth: 'replay-skips-completed',
    toggleLabel: 'Outcome: BookFlight Fails → Compensate',
    toggleAltLabel: 'Outcome: BookFlight Succeeds → Commit',
    stepSummaries: [
      'Temporal starts OrderWorkflow and appends WorkflowExecutionStarted to the durable Event History. Predict Worker B recovery behavior above.',
      'Activities 1 & 2 (ReserveInventory, ChargePayment) finish and persist ActivityTaskCompleted events with results in the history log.',
      'Worker A is killed (Signal Kill, SIGKILL / Out-of-Memory) before invoking BookFlight! Worker B loads the Event History, deterministically replays Steps 1–2 from recorded results (zero re-execution), and schedules Activity 3.',
      'If BookFlight fails, the workflow deterministically executes backward compensations (RefundPayment → ReleaseInventory). If it succeeds, the saga completes cleanly!',
    ],
    verdictDetail:
      'Deterministic history replay skips already-recorded ActivityTaskCompleted events and guarantees crash-safe forward progress or backward compensation.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Trigger Event',
  '3. Failure / Transition',
  '4. System Outcome',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'duplicate-redelivery', label: 'Lease Expires → Duplicate Delivery' },
  { id: 'idle-and-rebalance', label: 'Idle Consumer + Rebalance Pause' },
  { id: 'dlq-unblocked', label: 'DLQ Quarantine Unblocks Stream' },
  { id: 'replay-skips-completed', label: 'History Replay Skips Completed Step' },
];

export function QueueVsLogWorkflowLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('sqs-visibility-race');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [altMode, setAltMode] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setAltMode(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.qlw-anim',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, altMode, reducedMotion] }
  );

  const isVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const bannerClass = !isVerdict
    ? ''
    : presetId === 'sqs-visibility-race' && !altMode
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  const renderQueueSvg = () => {
    const heartbeatOn = altMode;
    const w1Stalled = step >= 1 && step < 3;
    const w2Duplicate = !heartbeatOn && step >= 2;
    const leaseText =
      step === 0
        ? 'Lease: 30s (C1 owns msg-42)'
        : step === 1
        ? heartbeatOn
          ? 'C1 GC Pause · Heartbeat +30s → 60s'
          : 'C1 GC Pause (t=15s, no heartbeat)'
        : step === 2
        ? heartbeatOn
          ? 't=31s: msg-42 STILL INVISIBLE'
          : 't=31s: Lease EXPIRED → Redelivered!'
        : heartbeatOn
        ? 't=47s: C1 Deletes msg-42 (1× exec)'
        : 'DUPLICATE: Both C1 & C2 ran msg-42!';

    return (
      <svg
        viewBox="0 0 840 294"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="SQS Visibility Timeout lease expiration versus heartbeat extension across competing consumers"
      >
        <defs>
          <marker id="qlw-q-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker id="qlw-q-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
          <marker id="qlw-q-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        {/* Broker Queue Box */}
        <g className="qlw-anim">
          <rect x="24" y="64" width="250" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="149" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
            SQS Queue: payments-jobs
          </text>
          <rect
            x="44"
            y="104"
            width="210"
            height="42"
            rx="6"
            fill={w2Duplicate ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={w2Duplicate ? 'var(--danger)' : 'var(--accent-border)'}
          />
          <text x="149" y="123" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            msg-42 ($100 invoice)
          </text>
          <text x="149" y="139" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={w2Duplicate ? 'var(--danger)' : 'var(--text-secondary)'}>
            {step === 0
              ? 'State: In-Flight (Invisible)'
              : step === 1
              ? heartbeatOn
                ? 'State: Extended (t=60s)'
                : 'State: In-Flight (t=15/30s)'
              : w2Duplicate
              ? 'State: Visible → Re-leased to C2'
              : heartbeatOn && step === 3
              ? 'State: Deleted (Acked by C1)'
              : 'State: In-Flight (Safe)'}
          </text>

          <rect x="44" y="158" width="210" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="149" y="180" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            msg-43 (Waiting in queue)
          </text>
        </g>

        {/* Lease Timer Pill in Top Band */}
        <g className="qlw-anim">
          <rect
            x="298"
            y="18"
            width="270"
            height="28"
            rx="6"
            fill={w2Duplicate ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={w2Duplicate ? 'var(--danger-border)' : 'var(--border-strong)'}
          />
          <text
            x="433"
            y="36"
            textAnchor="middle"
            fontSize="9.6"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={w2Duplicate ? 'var(--danger)' : 'var(--text)'}
          >
            {leaseText}
          </text>
        </g>

        {/* Connectors */}
        <line
          x1="274"
          y1="114"
          x2="380"
          y2="92"
          stroke={w1Stalled ? 'var(--warn)' : 'var(--accent)'}
          strokeWidth="2"
          markerEnd="url(#qlw-q-acc)"
        />
        <line
          x1="274"
          y1="158"
          x2="380"
          y2="188"
          stroke={w2Duplicate ? 'var(--danger)' : 'var(--border-strong)'}
          strokeWidth="2"
          strokeDasharray={w2Duplicate ? undefined : '5 4'}
          markerEnd={w2Duplicate ? 'url(#qlw-q-bad)' : undefined}
        />

        {/* Consumer 1 */}
        <g className="qlw-anim">
          <rect
            x="388"
            y="56"
            width="220"
            height="82"
            rx="9"
            fill={w1Stalled ? 'var(--warn-soft)' : step === 3 && !heartbeatOn ? 'var(--danger-soft)' : 'var(--ok-soft)'}
            stroke={w1Stalled ? 'var(--warn)' : step === 3 && !heartbeatOn ? 'var(--danger)' : 'var(--ok)'}
            strokeWidth="1.8"
          />
          <text x="498" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Consumer 1 (Worker Pod A)
          </text>
          <text x="498" y="98" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={w1Stalled ? 'var(--warn)' : 'var(--text-secondary)'}>
            {step === 0
              ? 'Processing msg-42 (t=2s)'
              : step === 1
              ? 'GC STALL (32s pause begins)'
              : step === 2
              ? heartbeatOn
                ? 'Paused, bg thread renewed lease'
                : 'Still paused at t=31s!'
              : heartbeatOn
              ? 'Wakes t=47s → Commits 1× ✓'
              : 'Wakes t=47s → Writes DB again!'}
          </text>
          <text x="498" y="120" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
            {heartbeatOn ? 'Heartbeat: ChangeMessageVisibility(30s)' : 'No lease heartbeat'}
          </text>
        </g>

        {/* Consumer 2 */}
        <g className="qlw-anim">
          <rect
            x="388"
            y="156"
            width="220"
            height="82"
            rx="9"
            fill={w2Duplicate ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={w2Duplicate ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth="1.8"
          />
          <text x="498" y="179" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Consumer 2 (Worker Pod B)
          </text>
          <text x="498" y="198" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={w2Duplicate ? 'var(--danger)' : 'var(--text-muted)'}>
            {w2Duplicate ? 'Pulled msg-42 at t=31s!' : 'Polls queue (msg-42 invisible)'}
          </text>
          <text x="498" y="220" textAnchor="middle" fontSize="9" fontWeight="700" fill={w2Duplicate ? 'var(--danger)' : 'var(--text-muted)'}>
            {w2Duplicate ? 'Executes $100 charge (2nd time!)' : 'Idle / waiting on msg-43'}
          </text>
        </g>

        {/* Downstream State Box */}
        <line
          x1="608"
          y1="97"
          x2="650"
          y2="128"
          stroke={step === 3 ? (heartbeatOn ? 'var(--ok)' : 'var(--danger)') : 'var(--border-strong)'}
          strokeWidth="2"
          markerEnd={step === 3 ? (heartbeatOn ? 'url(#qlw-q-ok)' : 'url(#qlw-q-bad)') : undefined}
        />
        <line
          x1="608"
          y1="197"
          x2="650"
          y2="164"
          stroke={w2Duplicate ? 'var(--danger)' : 'var(--border-strong)'}
          strokeWidth="2"
          strokeDasharray={w2Duplicate ? undefined : '4 3'}
          markerEnd={w2Duplicate ? 'url(#qlw-q-bad)' : undefined}
        />

        <g className="qlw-anim">
          <rect
            x="656"
            y="84"
            width="162"
            height="124"
            rx="10"
            fill={step === 3 && !heartbeatOn ? 'var(--danger-soft)' : step === 3 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={step === 3 && !heartbeatOn ? 'var(--danger)' : step === 3 ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="1.8"
          />
          <text x="737" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            Billing Database State
          </text>
          <text x="737" y="138" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={step === 3 && !heartbeatOn ? 'var(--danger)' : 'var(--ok)'}>
            {step < 2
              ? 'Charges: 0 (pending)'
              : step === 2
              ? heartbeatOn
                ? 'Charges: 0 (safe)'
                : 'Charges: 1 (from C2)'
              : heartbeatOn
              ? 'Charges: 1 ($100) ✓'
              : 'Charges: 2 ($200!) ✗'}
          </text>
          <text x="737" y="166" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
            {step === 3 && !heartbeatOn ? 'Needs Idempotency Key' : 'At-Least-Once Lease'}
          </text>
        </g>

        {/* Footer invariant */}
        <rect x="24" y="252" width="794" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="421" y="270" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          SQS Guarantees At-Least-Once Delivery: Always pair VisibilityTimeout Heartbeats + Idempotent Side Effects
        </text>
      </svg>
    );
  };

  const renderKafkaSvg = () => {
    const coopMode = altMode;
    const partitions = [0, 1, 2, 3];
    const ownerFor = (p: number) => {
      if (step === 0) return `C${p + 1}`;
      if (step === 1) return `C${p + 1}`;
      if (step === 2) {
        if (!coopMode) return 'PAUSED (Rebalance)';
        return p === 1 ? 'MIGRATING → C5' : `C${p + 1} (LIVE)`;
      }
      return p === 1 ? 'C5' : `C${p + 1}`;
    };

    const consumers = [
      { id: 'C1', owns: step === 2 && !coopMode ? 'Revoked' : 'P0', status: step === 2 && !coopMode ? 'paused' : 'ok' },
      { id: 'C2', owns: step >= 2 ? 'CRASHED' : 'P1', status: step >= 2 ? 'dead' : 'ok' },
      { id: 'C3', owns: step === 2 && !coopMode ? 'Revoked' : 'P2', status: step === 2 && !coopMode ? 'paused' : 'ok' },
      { id: 'C4', owns: step === 2 && !coopMode ? 'Revoked' : 'P3', status: step === 2 && !coopMode ? 'paused' : 'ok' },
      { id: 'C5', owns: step < 2 ? 'IDLE' : step === 2 ? 'Joining' : 'P1', status: step < 2 ? 'idle' : step === 2 ? 'warn' : 'ok' },
    ];

    return (
      <svg
        viewBox="0 0 840 302"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Apache Kafka 4-partition topic assigned to 5 consumers showing idle standby and Eager versus Cooperative Sticky rebalance"
      >
        {/* Left: Partitions */}
        <rect x="20" y="18" width="350" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
        <text x="195" y="40" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
          Topic: orders (P = 4 Partitions · Max Parallelism = 4)
        </text>
        {partitions.map((p) => {
          const y = 56 + p * 46;
          const own = ownerFor(p);
          const paused = step === 2 && (!coopMode || p === 1);
          return (
            <g key={p} className="qlw-anim">
              <rect
                x="36"
                y={y}
                width="318"
                height="36"
                rx="6"
                fill={paused ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                stroke={paused ? 'var(--warn)' : 'var(--border-strong)'}
              />
              <text x="52" y={y + 22} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                P{p} [0..402]
              </text>
              <text
                x="340"
                y={y + 22}
                textAnchor="end"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={paused ? 'var(--warn)' : 'var(--ok)'}
              >
                Owner: {own}
              </text>
            </g>
          );
        })}

        {/* Middle Rebalance Badge */}
        <g className="qlw-anim">
          <rect
            x="388"
            y="102"
            width="136"
            height="64"
            rx="8"
            fill={step === 2 ? (coopMode ? 'var(--teal-soft)' : 'var(--danger-soft)') : 'var(--bg-subtle)'}
            stroke={step === 2 ? (coopMode ? 'var(--teal)' : 'var(--danger)') : 'var(--border-strong)'}
          />
          <text x="456" y="124" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            Group Coordinator
          </text>
          <text x="456" y="142" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {step < 2 ? 'Stable Epoch 7' : step === 2 ? (coopMode ? 'Coop Rebalance' : 'STOP-THE-WORLD') : 'Stable Epoch 8'}
          </text>
          <text x="456" y="156" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
            {coopMode ? 'Only P1 stops' : step === 2 ? 'All 4 partitions stop!' : 'P <= Consumers'}
          </text>
        </g>

        {/* Right: 5 Consumers */}
        <rect x="542" y="18" width="278" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
        <text x="681" y="40" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--teal)">
          Consumer Group A (N = 5 Workers)
        </text>
        {consumers.map((c, idx) => {
          const y = 52 + idx * 38;
          const fill =
            c.status === 'dead'
              ? 'var(--danger-soft)'
              : c.status === 'paused' || c.status === 'warn'
              ? 'var(--warn-soft)'
              : c.status === 'idle'
              ? 'var(--bg-subtle)'
              : 'var(--ok-soft)';
          const stroke =
            c.status === 'dead'
              ? 'var(--danger)'
              : c.status === 'paused' || c.status === 'warn'
              ? 'var(--warn)'
              : c.status === 'idle'
              ? 'var(--border-strong)'
              : 'var(--ok)';
          return (
            <g key={c.id} className="qlw-anim">
              <rect x="556" y={y} width="250" height="30" rx="6" fill={fill} stroke={stroke} />
              <text x="572" y={y + 19} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {c.id}
              </text>
              <text x="792" y={y + 19} textAnchor="end" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {c.owns}
              </text>
            </g>
          );
        })}

        {/* Footer invariant */}
        <rect x="20" y="262" width="800" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="280" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Active Consumers ≤ Partitions (P=4 → C5 is hot standby) · Cooperative Sticky / KIP-848 isolates rebalances
        </text>
      </svg>
    );
  };

  const renderPoisonPillSvg = () => {
    const infiniteRetry = altMode;
    const dlqRouted = !infiniteRetry && step >= 2;
    const healthyDone = !infiniteRetry && step >= 3;

    return (
      <svg
        viewBox="0 0 840 294"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Poison pill message blocking a FIFO group versus quarantine to a Dead Letter Queue"
      >
        <defs>
          <marker id="qlw-p-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker id="qlw-p-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
          <marker id="qlw-p-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        {/* Left: FIFO Group Stream */}
        <rect x="20" y="24" width="278" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
        <text x="159" y="48" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
          FIFO Group: acct-7 (Ordered)
        </text>

        <g className="qlw-anim">
          <rect
            x="38"
            y="64"
            width="242"
            height="42"
            rx="6"
            fill={dlqRouted ? 'var(--bg-subtle)' : 'var(--danger-soft)'}
            stroke={dlqRouted ? 'var(--border)' : 'var(--danger)'}
            strokeDasharray={dlqRouted ? '4 3' : undefined}
          />
          <text x="159" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={dlqRouted ? 'var(--text-muted)' : 'var(--danger)'}>
            {dlqRouted ? 'msg-1 (Moved to DLQ ✓)' : 'msg-1: {bad_utf8_json} ☠'}
          </text>
          <text x="159" y="98" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {step === 0 ? 'ReceiveCount: 0' : dlqRouted ? 'ReceiveCount: 3 (Quarantined)' : `ReceiveCount: ${step === 1 ? 2 : '∞ (STALLED)'}`}
          </text>
        </g>

        <g className="qlw-anim">
          <rect
            x="38"
            y="118"
            width="242"
            height="40"
            rx="6"
            fill={healthyDone ? 'var(--ok-soft)' : 'var(--warn-soft)'}
            stroke={healthyDone ? 'var(--ok)' : 'var(--warn-border)'}
          />
          <text x="159" y="142" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={healthyDone ? 'var(--ok)' : 'var(--text)'}>
            msg-2 (valid) {healthyDone ? '→ Processed ✓' : '→ BLOCKED behind msg-1'}
          </text>
        </g>

        <g className="qlw-anim">
          <rect
            x="38"
            y="170"
            width="242"
            height="40"
            rx="6"
            fill={healthyDone ? 'var(--ok-soft)' : 'var(--warn-soft)'}
            stroke={healthyDone ? 'var(--ok)' : 'var(--warn-border)'}
          />
          <text x="159" y="194" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={healthyDone ? 'var(--ok)' : 'var(--text)'}>
            msg-3 (valid) {healthyDone ? '→ Processed ✓' : '→ BLOCKED behind msg-1'}
          </text>
        </g>

        {/* Middle: Consumer */}
        <line x1="298" y1="104" x2="352" y2="104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#qlw-p-acc)" />
        <g className="qlw-anim">
          <rect
            x="358"
            y="56"
            width="206"
            height="96"
            rx="10"
            fill={step >= 1 && !healthyDone ? 'var(--danger-soft)' : 'var(--ok-soft)'}
            stroke={step >= 1 && !healthyDone ? 'var(--danger)' : 'var(--ok)'}
            strokeWidth="1.8"
          />
          <text x="461" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Worker Consumer
          </text>
          <text x="461" y="102" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill={step >= 1 && !healthyDone ? 'var(--danger)' : 'var(--ok)'}>
            {step === 0
              ? 'Polls head msg-1'
              : step === 1
              ? 'CRASH: JSONDecodeError!'
              : infiniteRetry
              ? 'Crash loop on msg-1!'
              : 'Now processing msg-2, msg-3 ✓'}
          </text>
          <text x="461" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
            {infiniteRetry ? 'Head-of-line lag → ∞' : 'maxReceiveCount = 3'}
          </text>
        </g>

        {/* Right: DLQ */}
        <line
          x1="564"
          y1="104"
          x2="616"
          y2="104"
          stroke={dlqRouted ? 'var(--danger)' : 'var(--border-strong)'}
          strokeWidth="2"
          strokeDasharray={dlqRouted ? undefined : '5 4'}
          markerEnd={dlqRouted ? 'url(#qlw-p-bad)' : undefined}
        />
        <g className="qlw-anim">
          <rect
            x="622"
            y="42"
            width="198"
            height="124"
            rx="10"
            fill={dlqRouted ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={dlqRouted ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth="1.8"
          />
          <text x="721" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill={dlqRouted ? 'var(--danger)' : 'var(--text)'}>
            Dead Letter Queue (DLQ)
          </text>
          <text x="721" y="94" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {dlqRouted ? '1 item: msg-1 (Quarantined)' : '0 items (Empty)'}
          </text>
          <text x="721" y="118" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
            {dlqRouted ? 'Alert: page on-call + inspect' : 'Awaiting threshold breach'}
          </text>
          <text x="721" y="142" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Rate-limited redrive after fix
          </text>
        </g>

        {/* Healthy Downstream Sink */}
        <line
          x1="461"
          y1="152"
          x2="461"
          y2="188"
          stroke={healthyDone ? 'var(--ok)' : 'var(--border-strong)'}
          strokeWidth="2"
          markerEnd={healthyDone ? 'url(#qlw-p-ok)' : undefined}
        />
        <rect
          x="358"
          y="194"
          width="462"
          height="36"
          rx="8"
          fill={healthyDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
          stroke={healthyDone ? 'var(--ok)' : 'var(--border)'}
        />
        <text x="589" y="216" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={healthyDone ? 'var(--ok)' : 'var(--text-muted)'}>
          {healthyDone ? 'Downstream Ledger: msg-2 & msg-3 committed cleanly!' : 'Downstream Ledger: Starved while msg-1 blocks queue head'}
        </text>

        <rect x="20" y="252" width="800" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="270" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Never retry 4xx/Schema Poison Pills infinitely in-line: Bound Retries + Exponential Jitter + DLQ Quarantine
        </text>
      </svg>
    );
  };

  const renderTemporalSvg = () => {
    const succeeds = altMode;
    const historyEvents = [
      { id: 1, name: 'WorkflowStarted', active: step >= 0, tone: 'accent' },
      { id: 2, name: 'ActivityCompleted(Reserve)', active: step >= 1, tone: 'ok' },
      { id: 3, name: 'ActivityCompleted(Charge)', active: step >= 1, tone: 'ok' },
      { id: 4, name: step === 2 ? 'WorkerA CRASH → Replay #1–3' : succeeds ? 'ActivityCompleted(Flight)' : 'ActivityFailed(Flight)', active: step >= 2, tone: step === 2 ? 'warn' : succeeds ? 'ok' : 'danger' },
      { id: 5, name: succeeds ? 'WorkflowCompleted ✓' : 'Compensate: Refund + Release', active: step >= 3, tone: succeeds ? 'ok' : 'purple' },
    ];

    return (
      <svg
        viewBox="0 0 840 302"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Temporal Durable Execution append-only Event History replay across worker crash and Saga compensation"
      >
        {/* Left: Temporal Event History Log */}
        <rect x="20" y="18" width="380" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
        <text x="210" y="40" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
          Temporal Server: Append-Only Event History
        </text>
        {historyEvents.map((ev, idx) => {
          const y = 52 + idx * 38;
          const toneVar =
            ev.tone === 'ok'
              ? 'var(--ok)'
              : ev.tone === 'warn'
              ? 'var(--warn)'
              : ev.tone === 'danger'
              ? 'var(--danger)'
              : ev.tone === 'purple'
              ? 'var(--purple)'
              : 'var(--accent)';
          const softVar =
            ev.tone === 'ok'
              ? 'var(--ok-soft)'
              : ev.tone === 'warn'
              ? 'var(--warn-soft)'
              : ev.tone === 'danger'
              ? 'var(--danger-soft)'
              : ev.tone === 'purple'
              ? 'var(--purple-soft)'
              : 'var(--accent-soft)';
          return (
            <g key={ev.id} className="qlw-anim">
              <rect
                x="36"
                y={y}
                width="348"
                height="30"
                rx="6"
                fill={ev.active ? softVar : 'var(--bg-subtle)'}
                stroke={ev.active ? toneVar : 'var(--border)'}
              />
              <text x="50" y={y + 19} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={ev.active ? 'var(--text)' : 'var(--text-faint)'}>
                #{ev.id} {ev.name}
              </text>
            </g>
          );
        })}

        {/* Right Top: Worker A */}
        <g className="qlw-anim">
          <rect
            x="430"
            y="24"
            width="390"
            height="92"
            rx="10"
            fill={step >= 2 ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={step >= 2 ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth="1.7"
          />
          <text x="625" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Worker A (Original Executor)
          </text>
          <text x="625" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--danger)' : 'var(--text-secondary)'}>
            {step === 0
              ? 'Starts OrderWorkflow()'
              : step === 1
              ? 'Completes ReserveInventory & ChargePayment'
              : 'Killed (Signal Kill / SIGKILL, OOM) before BookFlight!'}
          </text>
          <text x="625" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
            In-memory stack lost; Event History #1–#3 persisted
          </text>
        </g>

        {/* Right Bottom: Worker B */}
        <g className="qlw-anim">
          <rect
            x="430"
            y="138"
            width="390"
            height="112"
            rx="10"
            fill={step >= 2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={step >= 2 ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="1.7"
          />
          <text x="625" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Worker B (Recovery + Deterministic Replay)
          </text>
          <text x="625" y="184" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {step < 2
              ? 'Standby worker polling Task Queue'
              : step === 2
              ? 'Replays #1–#3 from cache (0 duplicate charges!)'
              : succeeds
              ? 'Executes BookFlight → Success ✓'
              : 'BookFlight failed → Runs Refund + Release'}
          </text>
          <text x="625" y="210" textAnchor="middle" fontSize="9" fontWeight="700" fill={step >= 2 ? 'var(--ok)' : 'var(--text-muted)'}>
            {step >= 2 ? 'Determinism Rule: Workflow code never calls raw clock/UUID' : 'Awaiting task pickup'}
          </text>
          <text x="625" y="232" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {step >= 3 && !succeeds ? 'Backward Compensation Stack: [RefundPayment, ReleaseInventory]' : 'Crash-safe execution without hand-rolled cron tables'}
          </text>
        </g>

        <rect x="20" y="262" width="800" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="280" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Durable Execution = Append-Only History + Deterministic Replay (No Double-Run) + Idempotent Compensations
        </text>
      </svg>
    );
  };

  return (
    <CustomLab
      title="Interactive Async Messaging, Log & Workflow Simulator"
      badge="Queue / Log / Saga · POE"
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
              setAltMode(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Mode Toggle */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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

          <button
            type="button"
            className={`step-btn ${altMode ? 'active' : ''}`}
            onClick={() => setAltMode((v) => !v)}
          >
            {altMode ? preset.toggleAltLabel : preset.toggleLabel}
          </button>
        </div>

        {/* Step Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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

        {/* Step-0 POE Prediction Question Directly Above Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.75rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <HelpCircle size={14} /> Predict Before Stepping:
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {preset.predictPrompt}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginRight: '0.15rem' }}>
              Predict:
            </span>
            {PREDICTION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Stage SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.79rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {altMode ? preset.toggleAltLabel : preset.toggleLabel}
            </span>
          </div>

          {presetId === 'sqs-visibility-race' && renderQueueSvg()}
          {presetId === 'kafka-partitions-rebalance' && renderKafkaSvg()}
          {presetId === 'poison-pill-dlq' && renderPoisonPillSvg()}
          {presetId === 'temporal-saga-replay' && renderTemporalSvg()}
        </div>

        {/* Plain-English Lab Term Key */}
        <div className="panel-box" style={{ padding: '0.5rem 0.75rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          <strong>Plain-English Term Key:</strong>{' '}
          <strong>VisibilityTimeout</strong> = SQS temporary lock hiding an in-flight job;{' '}
          <strong>GC</strong> = Garbage Collection pause;{' '}
          <strong>KIP-848 (Kafka Improvement Proposal 848)</strong> = Kafka’s server-side incremental rebalance protocol avoiding global stops;{' '}
          <strong>DLQ (Dead Letter Queue)</strong> = quarantine queue for failing poison-pill messages;{' '}
          <strong>SIGKILL (Signal Kill)</strong> = immediate uncatchable OS process termination (e.g., Out-of-Memory kill).
        </div>

        {/* POE Step Explanation & Verdict */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {isVerdict && presetId === 'sqs-visibility-race' && !altMode && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              {isVerdict && (presetId !== 'sqs-visibility-race' || altMode) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {isVerdict && (
              <div className="mono" style={{ fontSize: '0.77rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Your prediction differed — inspect Steps 2–3'}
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
