import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type EngineId = 'spanner' | 'cockroach' | 'tidb' | 'calvin';

interface PacketFlow {
  from: 'coord' | 'rangeA' | 'rangeB' | 'aux';
  to: 'coord' | 'rangeA' | 'rangeB' | 'aux';
  label: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal';
}

interface SimStep {
  title: string;
  phaseBadge: string;
  elapsedMs: number;
  deltaLabel: string;
  coordState: string;
  auxState: string;
  rangeALock: string;
  rangeAData: string;
  rangeATone: 'neutral' | 'accent' | 'warn' | 'ok' | 'danger';
  rangeBLock: string;
  rangeBData: string;
  rangeBTone: 'neutral' | 'accent' | 'warn' | 'ok' | 'danger';
  packets: PacketFlow[];
  explanation: string;
  isAnomaly?: boolean;
}

interface EngineConfig {
  id: EngineId;
  shortName: string;
  fullName: string;
  paper: string;
  coordLabel: string;
  coordSub: string;
  auxLabel: string;
  auxSub: string;
  replicationLabel: string;
  clockHardware: string;
  consistency: string;
  commitRtts: string;
  totalCommitMs: number;
  steps: SimStep[];
}

function buildEngineConfig(engine: EngineId, injectClockSkew: boolean): EngineConfig {
  if (engine === 'spanner') {
    return {
      id: 'spanner',
      shortName: 'Spanner',
      fullName: 'Google Spanner (Multi-Paxos + 2PC + TrueTime)',
      paper: 'Corbett et al. OSDI 2012 · Bacon et al. SIGMOD 2017',
      coordLabel: '2PC Coordinator',
      coordSub: 'Range A Paxos Leader (US-East)',
      auxLabel: 'TrueTime API',
      auxSub: 'GPS + Atomic Clocks (2ε = 7 ms)',
      replicationLabel: 'Multi-Paxos Quorum (3 replicas/shard)',
      clockHardware: 'GPS + Rubidium Atomic (ε ≤ 3.5 ms)',
      consistency: 'External Consistency (Strict Serializability)',
      commitRtts: '1 WAN RTT (Prepare) + 2 ms Paxos + 5 ms Commit-Wait',
      totalCommitMs: 69,
      steps: [
        {
          title: 'Initial State — Read Locks Held, Writes Buffered at Client',
          phaseBadge: 'READY',
          elapsedMs: 0,
          deltaLabel: '0 ms',
          coordState: 'T1 buffered: A -= 100, B += 100',
          auxState: 'TT.now() = [100.0, 107.0] ms',
          rangeALock: '2PL Read Locks (Writes Buffered)',
          rangeAData: 'A = $500 (committed)',
          rangeATone: 'accent',
          rangeBLock: '2PL Read Locks (Writes Buffered)',
          rangeBData: 'B = $500 (committed)',
          rangeBTone: 'accent',
          packets: [],
          explanation:
            'Client holds 2PL Read Locks while buffering all mutations until COMMIT. During 2PC Prepare, Range A (US-East, Coordinator) and Range B (US-West) upgrade to 2PL Write Locks on their Paxos leaders.',
        },
        {
          title: '2PC Prepare → Multi-Paxos Log on Range B',
          phaseBadge: 'PREPARE',
          elapsedMs: 62,
          deltaLabel: '+60 ms WAN + 2 ms Paxos',
          coordState: 'Waiting for Range B Prepared vote',
          auxState: 'TT.now() = [162.0, 169.0] ms',
          rangeALock: '2PL Write Lock · Coordinator',
          rangeAData: 'A = $500 (staged $400)',
          rangeATone: 'warn',
          rangeBLock: 'PREPARED (s_B = 166.0 ms)',
          rangeBData: 'Prepare logged via US-West Paxos',
          rangeBTone: 'warn',
          packets: [
            { from: 'coord', to: 'rangeB', label: '2PC Prepare (60 ms RTT)', tone: 'accent' },
            { from: 'rangeB', to: 'coord', label: 'Prepared (s_B=166)', tone: 'warn' },
          ],
          explanation:
            'Coordinator sends Prepare across the WAN to Range B (US-West). Range B acquires 2PL write locks, picks prepare timestamp s_B = 166.0 ms, replicates Prepare across its 3-node Paxos quorum (+2 ms), and replies Prepared.',
        },
        {
          title: 'Pick Commit Timestamp s = 169.0 ms & Overlap Paxos Commit',
          phaseBadge: 'PAXOS COMMIT',
          elapsedMs: 64,
          deltaLabel: '+2 ms Local Paxos',
          coordState: 's = 169.0 ms ≥ max(s_B, TT.latest@t=62)',
          auxState: 'TT.now() = [164.0, 171.0] ms',
          rangeALock: 'COMMITTED @ s=169 (Locks HELD)',
          rangeAData: 'Commit durable in Paxos (2 ms)',
          rangeATone: 'warn',
          rangeBLock: 'PREPARED (waiting for s=169)',
          rangeBData: 'Locks still held (durable in Paxos)',
          rangeBTone: 'warn',
          packets: [
            { from: 'aux', to: 'coord', label: 'TT.latest = 169.0 (@t=62)', tone: 'purple' },
            { from: 'coord', to: 'rangeA', label: 'Paxos Commit (2 ms)', tone: 'ok' },
          ],
          explanation:
            'At t=62 ms (TT=[162, 169]), Coordinator picks s = 169.0 ms ≥ max(s_B, 169.0) and replicates Commit to Range A’s Paxos quorum (+2 ms). At t=64 ms, TT.earliest (164.0) is still ≤ 169.0, so locks stay held — and those 2 ms overlap with Commit-Wait!',
        },
        {
          title: 'Remaining Commit-Wait (+5.1 ms) → External Consistency!',
          phaseBadge: 'COMMIT-WAIT',
          elapsedMs: 69,
          deltaLabel: '+5.1 ms remaining wait (2 ms overlapped)',
          coordState: 'TT.earliest (169.1) > s (169.0) → ACK!',
          auxState: 'TT.now() = [169.1, 176.1] ms',
          rangeALock: 'Locks Released',
          rangeAData: 'A = $400 @ ts=169.0',
          rangeATone: 'ok',
          rangeBLock: 'Async Apply → Locks Released',
          rangeBData: 'B = $600 @ ts=169.0',
          rangeBTone: 'ok',
          packets: [
            { from: 'aux', to: 'coord', label: 'Wait earliest > 169 (+5.1 ms)', tone: 'purple' },
            { from: 'coord', to: 'rangeB', label: 'Async Apply (s=169)', tone: 'ok' },
          ],
          explanation:
            'Coordinator only needs +5.1 ms more until TT.now().earliest (169.1) > s (169.0), completing the 7 ms (2ε) interval! Now ANY subsequent transaction T2 anywhere on Earth picks s2 > 169.0 — guaranteeing External Consistency & lock-free snapshots.',
        },
      ],
    };
  }

  if (engine === 'cockroach') {
    const baseSteps: SimStep[] = [
      {
        title: 'Initial State — Gateway Node Starts HLC Transaction',
        phaseBadge: 'BEGIN',
        elapsedMs: 0,
        deltaLabel: '0 ms',
        coordState: 'Txn T1 @ HLC (100.0 ms, 0) · PENDING',
        auxState: injectClockSkew
          ? 'Range B NTP +8 ms ahead: (108.0 ms, 0)'
          : 'Commodity NTP HLC (max_offset = 150 ms)',
        rangeALock: 'Clean',
        rangeAData: 'A = $500 @ (80.0 ms, 0)',
        rangeATone: 'neutral',
        rangeBLock: 'Clean',
        rangeBData: 'B = $500 @ (80.0 ms, 0)',
        rangeBTone: 'neutral',
        packets: [],
        explanation:
          'CockroachDB runs on commodity VMs with NTP clocks. Gateway starts T1 at HLC (100.0 ms, 0); if Range B’s NTP clock is +8 ms ahead at (108.0 ms, 0), HLC bumps T1’s commit timestamp to (108.0 ms, 0) upon RPC return.',
      },
      {
        title: 'Parallel Commit: Stage Txn Record + Write Intents in 1 RTT!',
        phaseBadge: 'PARALLEL COMMIT',
        elapsedMs: 62,
        deltaLabel: '+60 ms WAN + 2 ms Raft',
        coordState: 'Txn Record = STAGING (lists A & B)',
        auxState: 'Pipelined: 2 RTTs collapsed → 1 RTT!',
        rangeALock: 'Write Intent → Txn T1 (Raft OK)',
        rangeAData: 'A = $400 [provisional]',
        rangeATone: 'accent',
        rangeBLock: 'Write Intent → Txn T1 (Raft OK)',
        rangeBData: 'B = $600 [provisional]',
        rangeBTone: 'accent',
        packets: [
          { from: 'coord', to: 'rangeA', label: 'Intent A + STAGING (2 ms)', tone: 'accent' },
          { from: 'coord', to: 'rangeB', label: 'Intent B via Raft (62 ms)', tone: 'teal' },
        ],
        explanation:
          'Key SIGMOD 2020 optimization (Parallel Commits): instead of waiting for all Write Intents to replicate and THEN committing the Txn Record (2 RTTs), CockroachDB writes the STAGING Txn Record (listing all in-flight intent keys) in parallel with the last intent batch!',
      },
      {
        title: 'Implicitly Committed! Writer T1 ACK After 1 WAN RTT',
        phaseBadge: 'COMMITTED (1 RTT)',
        elapsedMs: 62,
        deltaLabel: '+0 ms (no 2nd RTT!)',
        coordState: 'T1 committed @ HLC (108.0 ms, 0) → ACK!',
        auxState: 'Async: STAGING → COMMITTED + resolve intents',
        rangeALock: 'Async Intent Resolution',
        rangeAData: 'A = $400 @ (108.0 ms, 0)',
        rangeATone: 'ok',
        rangeBLock: 'Async Intent Resolution',
        rangeBData: 'B = $600 @ (108.0 ms, 0)',
        rangeBTone: 'ok',
        packets: [
          { from: 'rangeB', to: 'coord', label: 'Intent B Acked (commit implicit!)', tone: 'ok' },
          { from: 'coord', to: 'rangeB', label: 'Async Resolve Intent', tone: 'teal' },
        ],
        explanation:
          'Once both Range A and Range B acknowledge their Write Intents, T1 is provably committed at HLC (108.0 ms, 0) (Range B’s +8 ms clock propagated back via HLC!). Writer T1 receives COMMIT ACK in 62 ms!',
      },
    ];

    if (injectClockSkew) {
      baseSteps.push({
        title: 'Separate Reader T2 Hits Read Uncertainty Interval!',
        phaseBadge: 'READER T2 RETRY',
        elapsedMs: 62,
        deltaLabel: 'Writer: 62 ms · Reader T2: +62 ms',
        coordState: 'Reader T2 @ (100,0) saw (108,0) ∈ (100,250]!',
        auxState: 'Reader T2 only: bumps ts → (108.0 ms, 1)',
        rangeALock: 'T2 Read Span Verified',
        rangeAData: 'A = $400 @ (108.0 ms, 0)',
        rangeATone: 'warn',
        rangeBLock: 'UNCERTAINTY CONFLICT (T2)!',
        rangeBData: 'B = $600 @ (108.0 ms, 0) > T2',
        rangeBTone: 'danger',
        packets: [
          { from: 'rangeB', to: 'coord', label: 'ReadWithinUncertaintyInterval!', tone: 'danger' },
          { from: 'coord', to: 'rangeB', label: 'Bump T2 → (108.0 ms, 1) (+62 ms)', tone: 'warn' },
        ],
        explanation:
          'Writer T1 finished in 62 ms. Later, a separate concurrent reader T2 on a lagging NTP node starts at HLC (100.0 ms, 0), reads Range B, and sees T1’s write at (108.0 ms, 0) inside its uncertainty window (100, 250]. CockroachDB pushes T2’s read timestamp to (108.0 ms, 1) and retries T2 (+62 ms for T2 only)!',
        isAnomaly: true,
      });
    } else {
      baseSteps.push({
        title: 'Background Intent Resolution & MVCC Clean State',
        phaseBadge: 'RESOLVED',
        elapsedMs: 62,
        deltaLabel: '+0 ms client wait',
        coordState: 'Txn Record = COMMITTED (async)',
        auxState: 'No clock skew anomaly injected',
        rangeALock: 'Resolved (MVCC Clean)',
        rangeAData: 'A = $400 @ (108.0 ms, 0)',
        rangeATone: 'ok',
        rangeBLock: 'Resolved (MVCC Clean)',
        rangeBData: 'B = $600 @ (108.0 ms, 0)',
        rangeBTone: 'ok',
        packets: [
          { from: 'coord', to: 'rangeA', label: 'Txn Record = COMMITTED', tone: 'ok' },
          { from: 'coord', to: 'rangeB', label: 'Intent → Committed MVCC', tone: 'ok' },
        ],
        explanation:
          'In the background, the Gateway updates the Transaction Record to COMMITTED and converts Write Intents on Pebble LSMs into ordinary MVCC values. Try toggling "Inject Clock Skew" above to see how a concurrent reader T2 pays an uncertainty retry!',
      });
    }

    return {
      id: 'cockroach',
      shortName: 'CockroachDB',
      fullName: 'CockroachDB (Multi-Raft + HLC + Parallel Commits)',
      paper: 'Taft et al. SIGMOD 2020',
      coordLabel: 'SQL Gateway',
      coordSub: 'Txn Coordinator (US-East)',
      auxLabel: 'HLC Clock Engine',
      auxSub: injectClockSkew ? 'NTP Skew Active (+8 ms)' : 'Commodity NTP (max_offset 150 ms)',
      replicationLabel: 'Multi-Raft Ranges (64–512 MiB on Pebble)',
      clockHardware: 'Commodity NTP + Hybrid Logical Clocks',
      consistency: 'Serializable (not External Consistency for external causality)',
      commitRtts: injectClockSkew
        ? 'Writer: 1 WAN RTT · Reader T2: +1 RTT Retry'
        : '1 WAN RTT (Parallel Commit pipeline!)',
      totalCommitMs: 62,
      steps: baseSteps,
    };
  }

  if (engine === 'tidb') {
    return {
      id: 'tidb',
      shortName: 'TiDB / TiKV',
      fullName: 'TiDB + TiKV (Central TSO + Google Percolator 2PC)',
      paper: 'Huang et al. PVLDB 2020 · Peng & Dabek OSDI 2010',
      coordLabel: 'TiDB SQL Node',
      coordSub: 'Stateless Percolator Client (US-East)',
      auxLabel: 'PD Central TSO',
      auxSub: 'Placement Driver (Single-DC Oracle)',
      replicationLabel: 'Multi-Raft TiKV Regions (RocksDB) + TiFlash Learners',
      clockHardware: 'Single-Leader PD Timestamp Oracle (TSO)',
      consistency: 'Snapshot Isolation (SI) / Pessimistic Locking',
      commitRtts: '1 WAN RTT (Prewrite) + 2 Local TSO RPCs',
      totalCommitMs: 66,
      steps: [
        {
          title: 'Step 1 — Fetch Monotonic start_ts from Central PD TSO',
          phaseBadge: 'TSO START',
          elapsedMs: 1,
          deltaLabel: '+1 ms Local TSO',
          coordState: 'start_ts = 440100 · Buffered A, B',
          auxState: 'PD TSO issued start_ts = 440100',
          rangeALock: 'None (snapshot read @ 440100)',
          rangeAData: 'A = $500 (write_cf)',
          rangeATone: 'neutral',
          rangeBLock: 'None (snapshot read @ 440100)',
          rangeBData: 'B = $500 (write_cf)',
          rangeBTone: 'neutral',
          packets: [
            { from: 'coord', to: 'aux', label: 'GetTS() → start_ts=440100 (1 ms)', tone: 'purple' },
          ],
          explanation:
            'TiDB’s Placement Driver (PD) allocates strictly monotonic 64-bit timestamps from a single leader in milliseconds (batched for millions of TPS within a single DC) — eliminating physical clock-skew uncertainty completely!',
        },
        {
          title: 'Step 2 — Percolator Prewrite (Primary Lock A + Secondary Lock B)',
          phaseBadge: 'PREWRITE',
          elapsedMs: 63,
          deltaLabel: '+60 ms WAN + 2 ms Raft',
          coordState: 'Primary Key = A · Secondary = B',
          auxState: 'PD TSO idle',
          rangeALock: 'PRIMARY Lock (T1 @ 440100)',
          rangeAData: 'default_cf: A=$400 (locked)',
          rangeATone: 'warn',
          rangeBLock: 'SECONDARY Lock → ptr: Primary A',
          rangeBData: 'default_cf: B=$600 (locked)',
          rangeBTone: 'warn',
          packets: [
            { from: 'coord', to: 'rangeA', label: 'Prewrite Primary A (2 ms)', tone: 'accent' },
            { from: 'coord', to: 'rangeB', label: 'Prewrite Secondary B (62 ms)', tone: 'warn' },
          ],
          explanation:
            'TiDB picks key A as the Primary Key. In parallel, it writes locks into TiKV’s Lock Column Family and values into Default CF across both Raft Regions. Secondary Lock B stores a pointer to Primary Key A (decoupled Percolator 2PC).',
        },
        {
          title: 'Step 3 — Fetch commit_ts & Atomically Commit Primary Key A!',
          phaseBadge: 'COMMIT PRIMARY',
          elapsedMs: 66,
          deltaLabel: '+1 ms TSO + 2 ms Raft',
          coordState: 'Primary A committed @ 440105 → ACK!',
          auxState: 'PD TSO issued commit_ts = 440105',
          rangeALock: 'Primary Lock Cleared → Write CF',
          rangeAData: 'A = $400 (commit_ts=440105)',
          rangeATone: 'ok',
          rangeBLock: 'SECONDARY Lock (still points to A)',
          rangeBData: 'B = $600 (visible once resolved)',
          rangeBTone: 'accent',
          packets: [
            { from: 'coord', to: 'aux', label: 'GetTS() → commit_ts=440105 (1 ms)', tone: 'purple' },
            { from: 'coord', to: 'rangeA', label: 'Commit Primary A (2 ms)', tone: 'ok' },
          ],
          explanation:
            'TiDB fetches commit_ts = 440105 from PD and commits ONLY the Primary Key A on Range A (1 local Raft write = 2 ms). The instant Primary A is committed, T1 is atomically committed and TiDB returns COMMITTED to the client!',
        },
        {
          title: 'Step 4 — Async Secondary Commit & TiFlash Columnar Sync',
          phaseBadge: 'ASYNC SECONDARY',
          elapsedMs: 66,
          deltaLabel: '+0 ms client wait',
          coordState: 'Client already ACKed at 66 ms',
          auxState: 'TiFlash Raft Learner streams log for OLAP',
          rangeALock: 'Clean',
          rangeAData: 'A = $400 @ 440105',
          rangeATone: 'ok',
          rangeBLock: 'Secondary Lock Cleared → Write CF',
          rangeBData: 'B = $600 @ 440105',
          rangeBTone: 'ok',
          packets: [
            { from: 'coord', to: 'rangeB', label: 'Async Commit Secondary B (bg)', tone: 'ok' },
          ],
          explanation:
            'Secondary key B is committed asynchronously in the background. If another reader hits Secondary Lock B first, it follows the pointer to Primary A, sees A committed at 440105, and resolves B on the fly. Note: if PD TSO itself were across a WAN, every TSO call would add 60 ms!',
        },
      ],
    };
  }

  // Calvin
  return {
    id: 'calvin',
    shortName: 'Calvin',
    fullName: 'Calvin (Deterministic Upfront Sequencing — Zero 2PC!)',
    paper: 'Thomson et al. SIGMOD 2012 · Ren et al. PVLDB 2019 (SLOG)',
    coordLabel: 'Sequencer Layer',
    coordSub: 'Deterministic Global Log (Epoch #42)',
    auxLabel: 'Recon / Log Replicator',
    auxSub: 'Paxos/Raft Input Log (Before Execution!)',
    replicationLabel: 'Replicated Input Log → Independent Deterministic Execution',
    clockHardware: 'None! Pure Logical Epoch Ordering',
    consistency: 'Strict Serializability (Deterministic Execution)',
    commitRtts: '1 WAN RTT (Sequence Log) · ZERO 2PC RTTs!',
    totalCommitMs: 63,
    steps: [
      {
        title: 'Step 1 — Input Transaction T1 Enters Sequencer (Known R/W Set)',
        phaseBadge: 'INPUT',
        elapsedMs: 0,
        deltaLabel: '0 ms',
        coordState: 'Batching T1: RW={A, B} into Epoch #42',
        auxState: 'Static keys known (no recon needed)',
        rangeALock: 'Idle (no locks acquired yet)',
        rangeAData: 'A = $500',
        rangeATone: 'neutral',
        rangeBLock: 'Idle (no locks acquired yet)',
        rangeBData: 'B = $500',
        rangeBTone: 'neutral',
        packets: [],
        explanation:
          'Calvin flips traditional distributed databases upside down: instead of running transactions and coordinating commits afterward with 2PC, Calvin agrees on the global transaction ORDER first!',
      },
      {
        title: 'Step 2 — Replicate Deterministic Epoch #42 Log Across Regions',
        phaseBadge: 'SEQUENCE LOG',
        elapsedMs: 62,
        deltaLabel: '+60 ms WAN + 2 ms Log',
        coordState: 'Epoch #42 ordered: [..., T1, ...]',
        auxState: 'Input log durable on US-East & US-West',
        rangeALock: 'Received Epoch #42 Log',
        rangeAData: 'A = $500 (ready to schedule)',
        rangeATone: 'accent',
        rangeBLock: 'Received Epoch #42 Log',
        rangeBData: 'B = $500 (ready to schedule)',
        rangeBTone: 'accent',
        packets: [
          { from: 'coord', to: 'rangeA', label: 'Epoch #42 Log (local)', tone: 'purple' },
          { from: 'coord', to: 'rangeB', label: 'Epoch #42 Log (62 ms WAN)', tone: 'purple' },
        ],
        explanation:
          'The Sequencer batches transactions (e.g., every 10 ms) and replicates ONLY the tiny transaction inputs (not execution outputs!) into a global deterministic log across US-East and US-West. Once logged, T1’s fate is sealed!',
      },
      {
        title: 'Step 3 — Deterministic Lock Manager (Zero Deadlocks Possible!)',
        phaseBadge: 'DETERMINISTIC LOCK',
        elapsedMs: 62,
        deltaLabel: '+0 ms Network (Local!)',
        coordState: 'Sequencer already moved to Epoch #43',
        auxState: 'Every shard locks in identical log order',
        rangeALock: 'Lock(A) granted in Epoch #42 order',
        rangeAData: 'A = $500',
        rangeATone: 'warn',
        rangeBLock: 'Lock(B) granted in Epoch #42 order',
        rangeBData: 'B = $500',
        rangeBTone: 'warn',
        packets: [],
        explanation:
          'Each shard’s Scheduler independently acquires locks in strict Epoch #42 sequence order. Because all shards lock in the exact same total order, distributed deadlocks are mathematically impossible — zero cross-node lock coordination!',
      },
      {
        title: 'Step 4 — Local Execution & Commit — ZERO 2PC Protocol!',
        phaseBadge: 'EXECUTED (0 2PC)',
        elapsedMs: 63,
        deltaLabel: '+1 ms Local Exec',
        coordState: 'Done! Zero 2PC coordinator blocking',
        auxState: 'Trade-off: Dynamic reads need Recon Phase',
        rangeALock: 'Released deterministically',
        rangeAData: 'A = $400 (committed locally)',
        rangeATone: 'ok',
        rangeBLock: 'Released deterministically',
        rangeBData: 'B = $600 (committed locally)',
        rangeBTone: 'ok',
        packets: [
          { from: 'rangeA', to: 'rangeB', label: 'Optional 1-way Read Forward (no 2PC!)', tone: 'ok' },
        ],
        explanation:
          'Range A executes A -= 100 and Range B executes B += 100 deterministically. If B needed A’s value, A simply forwards it one-way. Because deterministic execution cannot nondeterministically abort, 2PC is eliminated completely! Caveat: secondary-index lookups require an extra Reconnaissance Read before sequencing.',
      },
    ],
  };
}

const TONE_VARS: Record<PacketFlow['tone'], { fg: string; bg: string; bd: string }> = {
  accent: { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
  ok: { fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' },
  warn: { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
  danger: { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' },
  purple: { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
  teal: { fg: 'var(--teal)', bg: 'var(--teal-soft)', bd: 'var(--teal-border)' },
};

const NODE_COORDS: Record<PacketFlow['from'], { x: number; y: number }> = {
  coord: { x: 225, y: 40 },
  aux: { x: 575, y: 40 },
  rangeA: { x: 198, y: 177 },
  rangeB: { x: 602, y: 177 },
};

function shardToneStyle(tone: SimStep['rangeATone']) {
  if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
  if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
  if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
  if (tone === 'accent') return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
  return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text)' };
}

export function NewSqlTransactionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [engine, setEngine] = useState<EngineId>('spanner');
  const [injectClockSkew, setInjectClockSkew] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const explainRef = useRef<HTMLDivElement>(null);

  const config = useMemo(
    () => buildEngineConfig(engine, injectClockSkew),
    [engine, injectClockSkew]
  );

  const safeStepIdx = Math.min(stepIdx, config.steps.length - 1);
  const currentStep = config.steps[safeStepIdx];

  const handleEngineChange = (next: EngineId) => {
    setIsPlaying(false);
    setEngine(next);
    setStepIdx(0);
  };

  const handleToggleSkew = () => {
    setIsPlaying(false);
    setInjectClockSkew((prev) => !prev);
    setStepIdx(0);
  };

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIdx >= config.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIdx((s) => Math.min(s + 1, config.steps.length - 1));
    }, 1700);
    return () => window.clearTimeout(id);
  }, [isPlaying, safeStepIdx, config.steps.length]);

  // GSAP packet + state transition animations
  useGSAP(
    () => {
      if (reducedMotion) return;

      if (explainRef.current) {
        gsap.fromTo(
          explainRef.current,
          { opacity: 0.4, y: 5 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
        );
      }

      if (!svgRef.current) return;
      const dots = svgRef.current.querySelectorAll<SVGCircleElement>('.lab-packet-dot');
      dots.forEach((dot) => {
        const x1 = Number(dot.dataset.x1 ?? 0);
        const y1 = Number(dot.dataset.y1 ?? 0);
        const x2 = Number(dot.dataset.x2 ?? 0);
        const y2 = Number(dot.dataset.y2 ?? 0);
        gsap.fromTo(
          dot,
          { attr: { cx: x1, cy: y1 }, opacity: 0.2, scale: 0.8 },
          {
            attr: { cx: x2, cy: y2 },
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: 'power2.inOut',
            repeat: 1,
            yoyo: false,
          }
        );
      });

      if (currentStep.isAnomaly) {
        const rangeBGroup = svgRef.current.querySelector('.shard-b-group');
        if (rangeBGroup) {
          gsap.fromTo(
            rangeBGroup,
            { x: -5 },
            { x: 0, duration: 0.35, ease: 'elastic.out(1.2, 0.35)' }
          );
        }
      }
    },
    { dependencies: [engine, safeStepIdx, injectClockSkew, reducedMotion] }
  );

  const rangeAStyle = shardToneStyle(currentStep.rangeATone);
  const rangeBStyle = shardToneStyle(currentStep.rangeBTone);

  return (
    <CustomLab
      title="Distributed SQL Commit Protocol Simulator (Cross-Region RTT = 60 ms)"
      badge="4 NewSQL Engines"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            disabled={safeStepIdx === 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
          >
            <ChevronLeft size={13} /> Prev
          </button>
          <span className="slide-counter mono">
            {safeStepIdx + 1} / {config.steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={safeStepIdx === config.steps.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.min(config.steps.length - 1, s + 1));
            }}
          >
            Next <ChevronRight size={13} />
          </button>
          <button
            type="button"
            className={`step-btn ${isPlaying ? 'active' : ''}`}
            onClick={() => {
              if (!isPlaying && safeStepIdx === config.steps.length - 1) {
                setStepIdx(0);
              }
              setIsPlaying((p) => !p);
            }}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      {/* Top Controls: Engine Selector + CockroachDB Skew Toggle */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div className="step-pills">
          {(
            [
              { id: 'spanner', label: '1. Spanner (TrueTime)' },
              { id: 'cockroach', label: '2. CockroachDB (HLC)' },
              { id: 'tidb', label: '3. TiDB (TSO + Percolator)' },
              { id: 'calvin', label: '4. Calvin (Deterministic)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`step-pill ${engine === item.id ? 'active' : ''}`}
              onClick={() => handleEngineChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {engine === 'cockroach' && (
          <button
            type="button"
            className={`step-btn ${injectClockSkew ? 'danger-active' : ''}`}
            onClick={handleToggleSkew}
          >
            <AlertTriangle size={13} />
            {injectClockSkew ? 'Clock Skew: ON' : 'Inject Clock Skew'}
          </button>
        )}
      </div>

      {/* Main Animated SVG Topology */}
      <div
        style={{
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-subtle)',
          padding: '0.55rem 0.65rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.4rem',
            marginBottom: '0.35rem',
            fontSize: '0.76rem',
          }}
        >
          <span style={{ fontWeight: 700, color: 'var(--text)' }}>
            {config.fullName}{' '}
            <span style={{ fontWeight: 450, color: 'var(--text-muted)' }}>({config.paper})</span>
          </span>
          <span
            className="mono"
            style={{
              padding: '0.12rem 0.5rem',
              borderRadius: 'var(--radius-full)',
              background: currentStep.isAnomaly ? 'var(--danger-soft)' : 'var(--accent-soft)',
              border: `1px solid ${currentStep.isAnomaly ? 'var(--danger-border)' : 'var(--accent-border)'}`,
              color: currentStep.isAnomaly ? 'var(--danger)' : 'var(--accent)',
              fontWeight: 700,
              fontSize: '0.72rem',
            }}
          >
            {currentStep.phaseBadge} · Elapsed: {currentStep.elapsedMs} ms ({currentStep.deltaLabel})
          </span>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 800 242"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
          role="img"
          aria-label={`Interactive commit protocol diagram for ${config.fullName}`}
        >
          {/* WAN Region Divider (leaves y=74..114 clean corridor for packet labels!) */}
          <rect
            x="12"
            y="114"
            width="372"
            height="120"
            rx="9"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeDasharray="4 3"
          />
          <text x="24" y="128" fontSize="8.4" fontWeight="700" fill="var(--text-muted)" className="mono">
            US-EAST REGION (local quorum = 2 ms)
          </text>

          <rect
            x="416"
            y="114"
            width="372"
            height="120"
            rx="9"
            fill="var(--bg)"
            stroke="var(--border)"
            strokeDasharray="4 3"
          />
          <text x="428" y="128" fontSize="8.4" fontWeight="700" fill="var(--text-muted)" className="mono">
            US-WEST REGION (WAN RTT from US-East = 60 ms)
          </text>

          {/* WAN Link Badge */}
          <line
            x1="384"
            y1="176"
            x2="416"
            y2="176"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <rect
            x="362"
            y="166"
            width="76"
            height="19"
            rx="9"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
          />
          <text
            x="400"
            y="179"
            textAnchor="middle"
            fontSize="8.2"
            fontWeight="700"
            fill="var(--text-muted)"
            className="mono"
          >
            60 ms WAN
          </text>

          {/* Top Left Node: Coordinator / Gateway / Sequencer */}
          <rect
            x="80"
            y="6"
            width="290"
            height="68"
            rx="8"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="1.6"
          />
          <text x="225" y="22" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
            {config.coordLabel}
          </text>
          <text x="225" y="35" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)" className="mono">
            {config.coordSub}
          </text>
          <rect
            x="92"
            y="43"
            width="266"
            height="22"
            rx="4"
            fill="var(--accent-soft)"
            stroke="var(--accent-border)"
          />
          <text x="225" y="57" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)" className="mono">
            {currentStep.coordState}
          </text>

          {/* Top Right Node: Auxiliary (TrueTime / HLC / PD TSO / Recon) */}
          <rect
            x="430"
            y="6"
            width="290"
            height="68"
            rx="8"
            fill="var(--bg-elevated)"
            stroke={currentStep.isAnomaly ? 'var(--danger)' : 'var(--purple)'}
            strokeWidth="1.6"
          />
          <text
            x="575"
            y="22"
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="750"
            fill={currentStep.isAnomaly ? 'var(--danger)' : 'var(--purple)'}
          >
            {config.auxLabel}
          </text>
          <text x="575" y="35" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)" className="mono">
            {config.auxSub}
          </text>
          <rect
            x="442"
            y="43"
            width="266"
            height="22"
            rx="4"
            fill={currentStep.isAnomaly ? 'var(--danger-soft)' : 'var(--purple-soft)'}
            stroke={currentStep.isAnomaly ? 'var(--danger-border)' : 'var(--purple-border)'}
          />
          <text x="575" y="57" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)" className="mono">
            {currentStep.auxState}
          </text>

          {/* Shard A [US-East] */}
          <g className="shard-a-group">
            <rect
              x="24"
              y="136"
              width="334"
              height="82"
              rx="8"
              fill={rangeAStyle.fill}
              stroke={rangeAStyle.stroke}
              strokeWidth="1.7"
            />
            <text x="38" y="154" fontSize="10" fontWeight="750" fill={rangeAStyle.text}>
              Range A [US-East] — Key: accounts['A']
            </text>
            <text x="38" y="170" fontSize="8.4" fontWeight="650" fill="var(--text)" className="mono">
              Lock/Intent: {currentStep.rangeALock}
            </text>
            <text x="38" y="186" fontSize="8.4" fill="var(--text-secondary)" className="mono">
              Storage: {currentStep.rangeAData}
            </text>
            {/* 3-replica quorum dots */}
            <circle cx="308" cy="150" r="5" fill={rangeAStyle.stroke} />
            <circle cx="323" cy="150" r="5" fill={rangeAStyle.stroke} />
            <circle cx="338" cy="150" r="5" fill="var(--bg-elevated)" stroke={rangeAStyle.stroke} strokeWidth="1.3" />
            <text x="323" y="207" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)" className="mono">
              2/3 quorum
            </text>
          </g>

          {/* Shard B [US-West] */}
          <g className="shard-b-group">
            <rect
              x="442"
              y="136"
              width="334"
              height="82"
              rx="8"
              fill={rangeBStyle.fill}
              stroke={rangeBStyle.stroke}
              strokeWidth="1.7"
            />
            <text x="456" y="154" fontSize="10" fontWeight="750" fill={rangeBStyle.text}>
              Range B [US-West] — Key: accounts['B']
            </text>
            <text x="456" y="170" fontSize="8.4" fontWeight="650" fill="var(--text)" className="mono">
              Lock/Intent: {currentStep.rangeBLock}
            </text>
            <text x="456" y="186" fontSize="8.4" fill="var(--text-secondary)" className="mono">
              Storage: {currentStep.rangeBData}
            </text>
            <circle cx="726" cy="150" r="5" fill={rangeBStyle.stroke} />
            <circle cx="741" cy="150" r="5" fill={rangeBStyle.stroke} />
            <circle cx="756" cy="150" r="5" fill="var(--bg-elevated)" stroke={rangeBStyle.stroke} strokeWidth="1.3" />
            <text x="741" y="207" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)" className="mono">
              2/3 quorum
            </text>
          </g>

          {/* Active Packet Arrows & Animated Dots (routed cleanly in y=74..114 corridor!) */}
          {currentStep.packets.map((pkt, idx) => {
            const isTopPair =
              (pkt.from === 'coord' && pkt.to === 'aux') ||
              (pkt.from === 'aux' && pkt.to === 'coord');
            const isBottomPair =
              (pkt.from === 'rangeA' && pkt.to === 'rangeB') ||
              (pkt.from === 'rangeB' && pkt.to === 'rangeA');

            const getEdgePoint = (node: PacketFlow['from'], isSource: boolean) => {
              if (isTopPair) {
                return node === 'coord' ? { x: 340, y: 74 } : { x: 460, y: 74 };
              }
              if (isBottomPair) {
                return node === 'rangeA' ? { x: 300, y: 136 } : { x: 500, y: 136 };
              }
              if (node === 'coord') return { x: isSource ? 225 : 245, y: 74 };
              if (node === 'aux') return { x: 575, y: 74 };
              if (node === 'rangeA') return { x: 190, y: 136 };
              return { x: isSource ? 580 : 600, y: 136 };
            };

            const sPt = getEdgePoint(pkt.from, true);
            const ePt = getEdgePoint(pkt.to, false);
            const hasTwo = currentStep.packets.length > 1;
            const corridorY = isTopPair
              ? 85
              : isBottomPair
              ? 94
              : hasTwo
              ? idx === 0
                ? 85
                : 103
              : 94;

            const pathD = isTopPair
              ? `M ${sPt.x} ${sPt.y} L ${sPt.x} ${corridorY} L ${ePt.x} ${corridorY} L ${ePt.x} ${ePt.y}`
              : isBottomPair
              ? `M ${sPt.x} ${sPt.y} L ${sPt.x} ${corridorY} L ${ePt.x} ${corridorY} L ${ePt.x} ${ePt.y}`
              : `M ${sPt.x} ${sPt.y} L ${ePt.x} ${ePt.y}`;

            const pillX = isTopPair || isBottomPair ? 400 : (sPt.x + ePt.x) / 2;
            const pillY = isTopPair || isBottomPair ? corridorY : hasTwo ? (idx === 0 ? 85 : 103) : 94;
            const tone = TONE_VARS[pkt.tone];

            // Keep NODE_COORDS referenced for clean TS hygiene
            const _ref = NODE_COORDS[pkt.from];
            void _ref;

            return (
              <g key={`${pkt.from}-${pkt.to}-${idx}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={tone.fg}
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                <circle
                  className="lab-packet-dot"
                  data-x1={sPt.x}
                  data-y1={sPt.y}
                  data-x2={ePt.x}
                  data-y2={ePt.y}
                  cx={ePt.x}
                  cy={ePt.y}
                  r="5"
                  fill={tone.fg}
                />
                <rect
                  x={pillX - 106}
                  y={pillY - 8.5}
                  width="212"
                  height="16.5"
                  rx="8"
                  fill="var(--bg-elevated)"
                  stroke={tone.bd}
                  strokeWidth="1.2"
                />
                <text
                  x={pillX}
                  y={pillY + 2.8}
                  textAnchor="middle"
                  fontSize="7.8"
                  fontWeight="700"
                  fill={tone.fg}
                  className="mono"
                >
                  {pkt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Step Explanation Banner */}
      <div
        ref={explainRef}
        className={`lab-banner ${
          currentStep.isAnomaly
            ? 'lab-banner--danger'
            : safeStepIdx === config.steps.length - 1
            ? 'lab-banner--ok'
            : ''
        }`}
        style={{ alignItems: 'flex-start' }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem' }}>
          {currentStep.isAnomaly ? (
            <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
          ) : safeStepIdx === config.steps.length - 1 ? (
            <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <Zap size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
          )}
          <div>
            <strong>{currentStep.title}:</strong> {currentStep.explanation}
          </div>
        </div>
      </div>

      {/* 3-Column Metrics & Guarantee Summary */}
      <div className="lab-grid-3">
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
            <Clock size={12} /> Commit Latency Breakdown
          </div>
          <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
            <div className="kv-row">
              <span>Network Path</span>
              <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{config.commitRtts}</span>
            </div>
            <div className="kv-row">
              <span>Writer T1 Commit</span>
              <span
                style={{
                  fontWeight: 700,
                  color: 'var(--ok)',
                }}
              >
                ~{config.totalCommitMs} ms
              </span>
            </div>
            {engine === 'cockroach' && injectClockSkew && (
              <div className="kv-row">
                <span>Reader T2 Retry</span>
                <span style={{ fontWeight: 700, color: 'var(--danger)' }}>+62 ms (T2 only)</span>
              </div>
            )}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
            <Cpu size={12} /> Clock &amp; Replication Engine
          </div>
          <div className="kv-list" style={{ fontSize: '0.75rem' }}>
            <div className="kv-row">
              <span>Time Source</span>
              <span className="mono" style={{ fontWeight: 600 }}>{config.clockHardware}</span>
            </div>
            <div className="kv-row">
              <span>Storage Rep.</span>
              <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>{config.replicationLabel}</span>
            </div>
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
            <ShieldCheck size={12} /> Consistency Guarantee
          </div>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ok)' }}>
            {config.consistency}
          </div>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}>
            {engine === 'spanner' && 'Lock-free global snapshot reads via TrueTime 2ε wait.'}
            {engine === 'cockroach' &&
              (injectClockSkew
                ? 'Uncertainty window forces reader retry on NTP skew.'
                : 'Parallel Commits halves 2PC latency on commodity NTP.')}
            {engine === 'tidb' && 'Zero clock skew via single-DC PD TSO; async secondary commit.'}
            {engine === 'calvin' && 'Upfront consensus log eliminates 2PC blocking completely.'}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
