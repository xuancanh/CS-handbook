import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'async-lease-race' | 'split-brain-dilation' | 'torn-fsync-crash' | 'determinism-leak';

interface PredictOption {
  id: string;
  label: string;
}

interface SimNode {
  id: string;
  label: string;
  role: string;
  x: number;
  y: number;
  w: number;
  toneAtStep: [
    'neutral' | 'accent' | 'ok' | 'warn' | 'danger',
    'neutral' | 'accent' | 'ok' | 'warn' | 'danger',
    'neutral' | 'accent' | 'ok' | 'warn' | 'danger',
    'neutral' | 'accent' | 'ok' | 'warn' | 'danger',
  ];
  stateAtStep: [string, string, string, string];
}

interface SimLink {
  from: string;
  to: string;
  labelAtStep: [string, string, string, string];
  faultAtStep: [boolean, boolean, boolean, boolean];
}

interface EventQueueRow {
  tVirt: string;
  actor: string;
  event: string;
  rngDraw: string;
  status: 'pending' | 'active' | 'fault' | 'done';
}

interface SimPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modeTag: string;
  seedHex: string;
  questionStem: string;
  options: PredictOption[];
  truth: string;
  metricsAtStep: [
    { vClock: string; wallTime: string; faultRate: string; replayStatus: string },
    { vClock: string; wallTime: string; faultRate: string; replayStatus: string },
    { vClock: string; wallTime: string; faultRate: string; replayStatus: string },
    { vClock: string; wallTime: string; faultRate: string; replayStatus: string },
  ];
  nodes: SimNode[];
  links: SimLink[];
  eventRowsAtStep: [EventQueueRow[], EventQueueRow[], EventQueueRow[], EventQueueRow[]];
  stepSummaries: [string, string, string, string];
  verdictTitle: string;
  verdictDetail: string;
}

const PRESETS: Record<PresetId, SimPreset> = {
  'async-lease-race': {
    id: 'async-lease-race',
    shortLabel: '1. Async Lease Race',
    title: 'Containerized CI Wall-Clock Sleep vs. Virtual-Clock DST Replay',
    modeTag: 'Virtual Time · Single-Threaded Loop',
    seedHex: '0x7F3A_9102',
    questionStem:
      'A test acquires a 50 ms lease, calls real sleep(30 ms), and asserts the lease is still valid. Locally it passes 1,000x; in CI it fails 4% of runs. Predict why:',
    options: [
      { id: 'cpu-stall', label: 'Host CPU preemption / GC pause stretches 30 ms sleep past 50 ms' },
      { id: 'prng-drift', label: 'Seeded PRNG changes arithmetic results across Linux kernels' },
      { id: 'tcp-drop', label: 'Loopback TCP drops packets on single-core CI runners' },
      { id: 'snapshot-hash', label: 'Golden snapshot diffing rejects millisecond timestamps' },
    ],
    truth: 'cpu-stall',
    metricsAtStep: [
      { vClock: 't_virt = 0 ms', wallTime: '0.0 ms', faultRate: 'PRNG pause: 0..80 ms', replayStatus: 'Armed (Step 0)' },
      { vClock: 't_virt = 62 ms', wallTime: '0.2 ms', faultRate: 'Injected 62 ms stall', replayStatus: 'Lease Expired!' },
      { vClock: 't_virt = 65 ms', wallTime: '0.3 ms', faultRate: 'Assert caught race', replayStatus: 'BUG: Stale Write' },
      { vClock: 't_virt = 65 ms', wallTime: '0.3 ms', faultRate: 'Seed 0x7F3A_9102', replayStatus: '100% Bit-Exact Replay' },
    ],
    nodes: [
      {
        id: 'N0',
        label: 'Test Driver',
        role: 'Virtual Clock Owner',
        x: 22,
        y: 34,
        w: 122,
        toneAtStep: ['accent', 'warn', 'danger', 'ok'],
        stateAtStep: ['acquire(ttl=50ms)', 'stalled +62ms!', 'writes w/ expired!', 'replayed @ 0.3ms'],
      },
      {
        id: 'N1',
        label: 'SimScheduler',
        role: 'Priority Queue (PQ)',
        x: 184,
        y: 34,
        w: 126,
        toneAtStep: ['neutral', 'accent', 'warn', 'ok'],
        stateAtStep: ['pop min(t_virt)', 'PRNG stall = 62ms', 'pop write @ 65ms', 'deterministic pop'],
      },
      {
        id: 'N2',
        label: 'Lease Store',
        role: 'State Machine',
        x: 103,
        y: 132,
        w: 126,
        toneAtStep: ['ok', 'danger', 'danger', 'ok'],
        stateAtStep: ['lease_exp = 50ms', 'expired @ t=50ms', 'RACE: 2 owners!', 'barrier fixed bug'],
      },
    ],
    links: [
      {
        from: 'N0',
        to: 'N1',
        labelAtStep: ['schedule(+30ms)', 'jitter +32ms', 'wake @ t=62ms', 'seed replay'],
        faultAtStep: [false, true, true, false],
      },
      {
        from: 'N1',
        to: 'N2',
        labelAtStep: ['timer @ 50ms', 'expire @ 50ms', 'stale write!', 'epoch check'],
        faultAtStep: [false, true, true, false],
      },
    ],
    eventRowsAtStep: [
      [
        { tVirt: '0 ms', actor: 'Driver', event: 'acquire_lease(ttl=50)', rngDraw: '—', status: 'done' },
        { tVirt: '30 ms', actor: 'Driver', event: 'sleep_until(+30 ms)', rngDraw: '0x1C -> +32 ms stall', status: 'pending' },
        { tVirt: '50 ms', actor: 'Store', event: 'lease_expire()', rngDraw: '—', status: 'pending' },
      ],
      [
        { tVirt: '0 ms', actor: 'Driver', event: 'acquire_lease(ttl=50)', rngDraw: '—', status: 'done' },
        { tVirt: '50 ms', actor: 'Store', event: 'lease_expire() fired!', rngDraw: 'before Driver woke', status: 'fault' },
        { tVirt: '62 ms', actor: 'Driver', event: 'wakes after stall', rngDraw: '30 + 32 = 62 ms', status: 'active' },
      ],
      [
        { tVirt: '50 ms', actor: 'Store', event: 'grants lease to Worker B', rngDraw: '—', status: 'done' },
        { tVirt: '62 ms', actor: 'Driver', event: 'assumes lease valid!', rngDraw: 'assert skipped check', status: 'fault' },
        { tVirt: '65 ms', actor: 'Oracle', event: 'INVARIANT VIOLATED', rngDraw: 'two active writers', status: 'fault' },
      ],
      [
        { tVirt: '0..65 ms', actor: 'DST', event: 'replay(0x7F3A_9102)', rngDraw: 'identical trace', status: 'done' },
        { tVirt: '0.3 ms', actor: 'Wall', event: 'zero real sleep()', rngDraw: '200x faster than CI', status: 'done' },
        { tVirt: 'Fix', actor: 'System', event: 'add fencing token', rngDraw: 'verified 10,000 seeds', status: 'done' },
      ],
    ],
    stepSummaries: [
      'Inspect the initial state: Driver acquires a 50 ms lease and requests a 30 ms sleep. Under real wall-clock Continuous Integration (CI), container Central Processing Unit (CPU) contention or Garbage Collection (GC) pauses silently stretch that sleep.',
      'In Deterministic Simulation Testing (DST), the seeded Pseudorandom Number Generator (PRNG) injects a +32 ms scheduler stall. Virtual time jumps directly to 50 ms (lease expires) before Driver wakes at 62 ms—taking 0.2 ms of real CPU time!',
      'At t_virt = 65 ms, Driver writes with its expired lease while Worker B holds the new lease. The invariant oracle flags a dual-writer race that occurred only 4% of the time in real CI.',
      'Re-running with seed 0x7F3A_9102 reproduces the exact interleaving in 0.3 ms locally. After adding a monotonic fencing token to the lease store, 10,000 seeds pass deterministically.',
    ],
    verdictTitle: 'Wall-Clock Sleeps Couple Correctness to OS Jitter',
    verdictDetail:
      'Real sleep() makes test outcomes depend on noisy CI hypervisor scheduling. Virtualizing the clock lets a seeded PRNG inject arbitrary stalls instantly and replay any rare failure 100% of the time.',
  },
  'split-brain-dilation': {
    id: 'split-brain-dilation',
    shortLabel: '2. Partition & Time Dilation',
    title: 'Asymmetric Network Partition + Clock Drift (Time Dilation)',
    modeTag: 'Network + Clock Faults',
    seedHex: '0xC0DE_4418',
    questionStem:
      'PRNG drops packets from Node N1 to N3 (while N2↔N3 stays healthy) and stretches N1’s local clock tick (time dilation). Predict what happens when N1 tries to commit entry #8:',
    options: [
      { id: 'quorum-blocks', label: 'N1 fails to reach quorum; N2+N3 elect higher view & fence N1' },
      { id: 'n1-commits', label: 'N1 commits entry #8 alone because its clock runs slower' },
      { id: 'both-commit', label: 'Both N1 and N3 commit conflicting entries at index #8' },
      { id: 'dst-hangs', label: 'The single-threaded DST scheduler deadlocks forever' },
    ],
    truth: 'quorum-blocks',
    metricsAtStep: [
      { vClock: 't_virt = 100 ms', wallTime: '0.0 ms', faultRate: 'Partition: 0%', replayStatus: 'Quorum Healthy' },
      { vClock: 't_virt = 450 ms', wallTime: '0.4 ms', faultRate: 'N1↛N3 drop + 2.5x drift', replayStatus: 'Asymmetric Cut' },
      { vClock: 't_virt = 1,920 ms', wallTime: '0.9 ms', faultRate: 'View v2 -> v3', replayStatus: 'Linearizable ✓' },
      { vClock: 't_virt = 2,100 ms', wallTime: '1.1 ms', faultRate: 'Seed 0xC0DE_4418', replayStatus: '0 Split-Brain Bugs' },
    ],
    nodes: [
      {
        id: 'N0',
        label: 'Node N1 (Old)',
        role: 'Stale Leader (v2)',
        x: 22,
        y: 34,
        w: 122,
        toneAtStep: ['ok', 'warn', 'danger', 'accent'],
        stateAtStep: ['Leader v2 (ok)', 'clock slow 0.4x', 'no quorum (1/3)', 'stepped down v3'],
      },
      {
        id: 'N1',
        label: 'Node N2',
        role: 'Follower -> Leader',
        x: 184,
        y: 34,
        w: 126,
        toneAtStep: ['ok', 'accent', 'ok', 'ok'],
        stateAtStep: ['Follower v2', 'election timeout', 'Leader v3 (2/3)', 'commit #8 safe'],
      },
      {
        id: 'N2',
        label: 'Node N3',
        role: 'Follower',
        x: 103,
        y: 132,
        w: 126,
        toneAtStep: ['ok', 'warn', 'ok', 'ok'],
        stateAtStep: ['Follower v2', 'N1 pkts dropped!', 'votes N2 (v3)', 'replicated #8'],
      },
    ],
    links: [
      {
        from: 'N0',
        to: 'N2',
        labelAtStep: ['heartbeat ok', 'DROP 100%', 'isolated', 'healed (v3)'],
        faultAtStep: [false, true, true, false],
      },
      {
        from: 'N1',
        to: 'N2',
        labelAtStep: ['idle', 'RequestVote(v3)', 'Append(v3, #8)', 'synced'],
        faultAtStep: [false, false, false, false],
      },
    ],
    eventRowsAtStep: [
      [
        { tVirt: '100 ms', actor: 'N1', event: 'propose(#8, view=2)', rngDraw: '—', status: 'done' },
        { tVirt: '120 ms', actor: 'Net', event: 'deliver N1->N2,N3', rngDraw: 'healthy', status: 'pending' },
        { tVirt: '250 ms', actor: 'Clock', event: 'check_lease()', rngDraw: 'uniform', status: 'pending' },
      ],
      [
        { tVirt: '150 ms', actor: 'Net', event: 'drop(N1 -> N3) & (N1 -> N2)', rngDraw: '0x9E -> asymmetric cut', status: 'fault' },
        { tVirt: '450 ms', actor: 'Clock', event: 'N1 tick dilated 2.5x slow', rngDraw: '0x4B -> drift=2.5x', status: 'fault' },
        { tVirt: '600 ms', actor: 'N2', event: 'heartbeat timeout -> v3', rngDraw: 'election starts', status: 'active' },
      ],
      [
        { tVirt: '900 ms', actor: 'N2+N3', event: 'quorum 2/3 elects N2 (v3)', rngDraw: 'view=3 > view=2', status: 'done' },
        { tVirt: '1,400 ms', actor: 'N1', event: 'thinks lease alive (drift!)', rngDraw: 'stale read blocked', status: 'fault' },
        { tVirt: '1,920 ms', actor: 'Oracle', event: 'Linearizability CHECK OK', rngDraw: '0 divergent commits', status: 'done' },
      ],
      [
        { tVirt: '2,100 ms', actor: 'Net', event: 'partition healed', rngDraw: 'N1 sees v3 -> steps down', status: 'done' },
        { tVirt: '1.1 ms', actor: 'Wall', event: '2.1s sim in 1.1ms real', rngDraw: '1,900x speedup', status: 'done' },
        { tVirt: 'Seed', actor: 'VOPR', event: '0xC0DE_4418 passed', rngDraw: 'invariant preserved', status: 'done' },
      ],
    ],
    stepSummaries: [
      'A 3-node Viewstamped Replication (VSR) / Raft cluster runs in virtual time. N1 is currently Leader in view v2 and attempts to replicate entry #8.',
      'The PRNG cuts N1’s outbound packets and applies 2.5x time dilation to N1’s local clock, so N1 believes its leader lease is still fresh while N2’s election timer fires.',
      'N2 and N3 form a 2-of-3 quorum in view v3 and fence stale view v2. Because N1 cannot gather 2 acknowledgments, #8 never commits in v2—preventing split-brain!',
      'Notice the speedup: 2.1 seconds of simulated partition, election, and healing executed in 1.1 ms of wall-clock time under seed 0xC0DE_4418.',
    ],
    verdictTitle: 'Quorum + View Numbers Defeat Asymmetric Time Dilation',
    verdictDetail:
      'Even when N1’s local clock drifts 2.5x slower, safety depends on majority quorum (2/3) and monotonic view numbers rather than physical clock agreement. Time dilation bugs only trigger if nodes trust local wall-clock leases without quorum confirmation.',
  },
  'torn-fsync-crash': {
    id: 'torn-fsync-crash',
    shortLabel: '3. Torn Disk Write',
    title: 'Simulated Storage: Torn 8 KB Page Write + Missing fsync() Barrier',
    modeTag: 'Disk Fault Injection',
    seedHex: '0xBAD5_EC70',
    questionStem:
      'The simulated storage layer crashes mid-write on an 8 KB Write-Ahead Log (WAL) record (writing 4 KB new bytes + 4 KB old bytes) without fsync(). Predict the outcome on recovery:',
    options: [
      { id: 'crc-catches', label: 'Record CRC mismatch detects the torn write and truncates safely' },
      { id: 'os-heals', label: 'Simulated POSIX write() automatically rolls back atomic 8 KB blocks' },
      { id: 'silent-commit', label: 'Recovery replays half-written garbage and corrupts state silently' },
      { id: 'prng-skips', label: 'Seeded PRNG suppresses disk faults during crash recovery' },
    ],
    truth: 'crc-catches',
    metricsAtStep: [
      { vClock: 't_virt = 12 ms', wallTime: '0.0 ms', faultRate: 'Disk: Dirty 8 KB', replayStatus: 'Pre-Crash' },
      { vClock: 't_virt = 18 ms', wallTime: '0.2 ms', faultRate: 'Torn 4KB/4KB + Crash', replayStatus: 'Power Loss Sim' },
      { vClock: 't_virt = 25 ms', wallTime: '0.4 ms', faultRate: 'CRC32C mismatch', replayStatus: 'Tail Truncated ✓' },
      { vClock: 't_virt = 40 ms', wallTime: '0.5 ms', faultRate: 'Seed 0xBAD5_EC70', replayStatus: 'Storage Invariant OK' },
    ],
    nodes: [
      {
        id: 'N0',
        label: 'Engine WAL',
        role: 'Append + CRC32C',
        x: 22,
        y: 34,
        w: 122,
        toneAtStep: ['accent', 'danger', 'warn', 'ok'],
        stateAtStep: ['write(8KB, rec#4)', 'CRASH mid-write!', 'CRC mismatch #4', 'tail truncated @ #3'],
      },
      {
        id: 'N1',
        label: 'SimDisk VFS',
        role: 'Sector Buffer',
        x: 184,
        y: 34,
        w: 126,
        toneAtStep: ['neutral', 'danger', 'warn', 'ok'],
        stateAtStep: ['unflushed buffer', '4KB new + 4KB old', 'reads torn sector', 'clean prefix #1..#3'],
      },
      {
        id: 'N2',
        label: 'State Oracle',
        role: 'Model Equivalence',
        x: 103,
        y: 132,
        w: 126,
        toneAtStep: ['ok', 'warn', 'ok', 'ok'],
        stateAtStep: ['acked up to #3', 'rec #4 never acked', 'state == model(#3)', 'zero silent drift'],
      },
    ],
    links: [
      {
        from: 'N0',
        to: 'N1',
        labelAtStep: ['write(8KB) no sync', 'POWER OFF @ 4KB', 'read_log() rec#4', 'truncate_to(#3)'],
        faultAtStep: [false, true, true, false],
      },
      {
        from: 'N1',
        to: 'N2',
        labelAtStep: ['pending', 'torn sector', 'CRC != payload', 'verified == model'],
        faultAtStep: [false, true, false, false],
      },
    ],
    eventRowsAtStep: [
      [
        { tVirt: '12 ms', actor: 'WAL', event: 'write(rec#4, 8KB)', rngDraw: 'not fsynced yet', status: 'done' },
        { tVirt: '18 ms', actor: 'SimDisk', event: 'crash_and_tear(4KB)', rngDraw: '0x33 -> split 4KB/4KB', status: 'pending' },
        { tVirt: '25 ms', actor: 'Engine', event: 'reboot_recover()', rngDraw: '—', status: 'pending' },
      ],
      [
        { tVirt: '18 ms', actor: 'SimDisk', event: 'POWER LOSS injected', rngDraw: 'first 4KB persisted', status: 'fault' },
        { tVirt: '18 ms', actor: 'SimDisk', event: 'tail 4KB keeps old bytes', rngDraw: 'torn page artifact', status: 'fault' },
        { tVirt: '19 ms', actor: 'Engine', event: 'restarts from SimDisk', rngDraw: 'client never got ACK', status: 'active' },
      ],
      [
        { tVirt: '22 ms', actor: 'WAL', event: 'scan rec#1..#3: CRC OK', rngDraw: 'valid prefix', status: 'done' },
        { tVirt: '25 ms', actor: 'WAL', event: 'scan rec#4: CRC FAIL', rngDraw: '0xA91F != 0x004C', status: 'fault' },
        { tVirt: '26 ms', actor: 'WAL', event: 'truncate unacked tail #4', rngDraw: 'no silent corruption', status: 'done' },
      ],
      [
        { tVirt: '40 ms', actor: 'Oracle', event: 'disk_state == model(#3)', rngDraw: 'all acked ops intact', status: 'done' },
        { tVirt: '0.5 ms', actor: 'Wall', event: 'crash+recovery in 0.5ms', rngDraw: 'real disk ~15s', status: 'done' },
        { tVirt: 'Seed', actor: 'DST', event: '0xBAD5_EC70 verified', rngDraw: '100% deterministic', status: 'done' },
      ],
    ],
    stepSummaries: [
      'The storage engine writes an 8 KB record (#4) to the simulated Virtual File System (VFS) before calling fsync(). Because physical disks write in 512 B / 4 KB sectors, an 8 KB write is NOT atomic.',
      'The PRNG triggers a simulated power loss mid-write: the first 4 KB contains new bytes while the second 4 KB still holds stale bytes from disk. Real CI tests rarely catch this!',
      'On reboot, the recovery scanner checks each WAL record’s Cyclic Redundancy Check (CRC32C). Record #4 fails its checksum, proving it was torn; since #4 was never fsync-acked, truncating it preserves durability.',
      'The state oracle confirms the recovered database matches the model state after record #3—catching torn-write bugs in 0.5 ms instead of losing customer data in production.',
    ],
    verdictTitle: 'Simulated Disk Tears Catch Un-fsynced Assumptions Fast',
    verdictDetail:
      'Production storage bugs often hide behind OS page caches that coalesce writes during happy-path tests. TigerBeetle VOPR and FoundationDB simulate un-fsynced reorderings, torn writes, and sector misdirection deterministically.',
  },
  'determinism-leak': {
    id: 'determinism-leak',
    shortLabel: '4. Hidden Determinism Leak',
    title: 'Why Did Seed 0x5EED_CAFE Diverge on Replay? (Leaked Non-Determinism)',
    modeTag: 'Replay Integrity Audit',
    seedHex: '0x5EED_CAFE',
    questionStem:
      'Your DST run fails at t_virt = 840 ms. You re-run with the exact same seed 0x5EED_CAFE, and this time the simulation passes! Predict what leaked non-determinism into the simulator:',
    options: [
      { id: 'hashmap-sip', label: 'Iterating an unsalted/randomized HashMap or reading SystemTime::now()' },
      { id: 'virtual-pq', label: 'Using a deterministic min-heap ordered by (t_virt, seq_id)' },
      { id: 'splitmix', label: 'Using SplitMix64 seeded with a fixed 64-bit integer' },
      { id: 'single-thread', label: 'Running all simulated actors inside one OS thread' },
    ],
    truth: 'hashmap-sip',
    metricsAtStep: [
      { vClock: 'Run #1: 840 ms', wallTime: '0.4 ms', faultRate: 'Seed 0x5EED_CAFE', replayStatus: 'FAIL (Bug Hit)' },
      { vClock: 'Run #2: 840 ms', wallTime: '0.4 ms', faultRate: 'Same Seed!', replayStatus: 'DIVERGED (Pass!)' },
      { vClock: 'Audit: HashMap', wallTime: '0.5 ms', faultRate: 'Random SipHash key', replayStatus: 'LEAK FOUND!' },
      { vClock: 'Fixed: BTreeMap', wallTime: '0.4 ms', faultRate: 'Trace Hash Match', replayStatus: '100% Bit-Exact ✓' },
    ],
    nodes: [
      {
        id: 'N0',
        label: 'Run #1 Trace',
        role: 'Hash: 0x881A...',
        x: 22,
        y: 34,
        w: 122,
        toneAtStep: ['danger', 'danger', 'warn', 'ok'],
        stateAtStep: ['peers: [N2, N1]', 'bug @ t=840ms', 'iter order leaked', 'peers: [N1, N2]'],
      },
      {
        id: 'N1',
        label: 'Run #2 Trace',
        role: 'Same Seed!',
        x: 184,
        y: 34,
        w: 126,
        toneAtStep: ['accent', 'danger', 'warn', 'ok'],
        stateAtStep: ['pending replay...', 'peers: [N1, N2] (!)', 'OS random SipHash', 'Hash: 0x881A... ✓'],
      },
      {
        id: 'N2',
        label: 'Determinism Guard',
        role: 'Double-Run Check',
        x: 103,
        y: 132,
        w: 126,
        toneAtStep: ['neutral', 'danger', 'danger', 'ok'],
        stateAtStep: ['compare hashes', 'MISMATCH @ step 14', 'culprit: HashMap', 'BTreeMap -> MATCH'],
      },
    ],
    links: [
      {
        from: 'N0',
        to: 'N2',
        labelAtStep: ['trace #1 ok', 'hash = 0x881A', 'N2 sent first', 'canonical order'],
        faultAtStep: [false, false, true, false],
      },
      {
        from: 'N1',
        to: 'N2',
        labelAtStep: ['trace #2...', 'hash = 0x3F09 !=', 'N1 sent first!', '0x881A == 0x881A'],
        faultAtStep: [false, true, true, false],
      },
    ],
    eventRowsAtStep: [
      [
        { tVirt: 'Run #1', actor: 'Broadcast', event: 'for peer in peers_hashmap', rngDraw: 'order = [N2, N1]', status: 'fault' },
        { tVirt: '840 ms', actor: 'Run #1', event: 'hits bug on [N2, N1]', rngDraw: 'trace_hash = 0x881A', status: 'fault' },
        { tVirt: 'Replay', actor: 'CI', event: 're-run seed 0x5EED_CAFE', rngDraw: 'expected 0x881A', status: 'pending' },
      ],
      [
        { tVirt: 'Run #2', actor: 'OS/Runtime', event: 'new process SipHash key', rngDraw: 'PYTHONHASHSEED / RandomState', status: 'fault' },
        { tVirt: 'Run #2', actor: 'Broadcast', event: 'for peer in peers_hashmap', rngDraw: 'order = [N1, N2]!', status: 'fault' },
        { tVirt: '840 ms', actor: 'Guard', event: 'trace_hash 0x3F09 != 0x881A', rngDraw: 'REPLAY BROKEN!', status: 'fault' },
      ],
      [
        { tVirt: 'Audit', actor: 'Guard', event: 'binary-search divergence', rngDraw: 'diverges at step #14', status: 'active' },
        { tVirt: 'Audit', actor: 'Code', event: 'peers: HashMap<NodeId, _>', rngDraw: 'non-deterministic iter', status: 'fault' },
        { tVirt: 'Audit', actor: 'Also Check', event: 'SystemTime::now(), threads', rngDraw: 'all hidden entropy', status: 'active' },
      ],
      [
        { tVirt: 'Fix', actor: 'Code', event: 'use BTreeMap / sorted Vec', rngDraw: 'deterministic order', status: 'done' },
        { tVirt: 'Verify', actor: 'Guard', event: 'run twice w/ same seed', rngDraw: '0x881A == 0x881A ✓', status: 'done' },
        { tVirt: 'Result', actor: 'DST', event: 'bug reproduces 100%', rngDraw: 'forever replayable', status: 'done' },
      ],
    ],
    stepSummaries: [
      'Run #1 with seed 0x5EED_CAFE crashed at t_virt = 840 ms. You copy the seed from CI to debug locally—but Run #2 passes cleanly!',
      'A Determinism Guard compares execution trace hashes across two runs of the same seed and catches divergence at Step #14: the process runtime seeded HashMap with random OS entropy.',
      'Iterating a randomized HashMap changed broadcast order from [N2, N1] to [N1, N2], shifting subsequent PRNG draws out of sync. Wall-clock reads and unsimulated threads cause the same leak.',
      'Replacing HashMap iteration with BTreeMap (or sorted keys) and asserting trace_hash(run1) == trace_hash(run2) guarantees bit-exact replayability across machines.',
    ],
    verdictTitle: 'Always Guard DST With a Two-Run Trace-Hash Equivalence Check',
    verdictDetail:
      'If a single process-level HashMap, SystemTime::now(), UUIDv4, or background thread leaks entropy, your seed stops reproducing bugs. Production DST harnesses periodically run the same seed twice and assert identical state-trace hashes.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Inject Faults & Tick',
  '3. Observe Trace & Oracle',
  '4. Replay & Verdict',
] as const;

export function DeterministicSimTestLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('async-lease-race');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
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
        '.dst-anim-target',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const metrics = preset.metricsAtStep[step];
  const rows = preset.eventRowsAtStep[step];
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptionLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';
  const truthOptionLabel = preset.options.find((o) => o.id === preset.truth)?.label ?? '';

  const nodeColors = (tone: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger') => {
    switch (tone) {
      case 'ok':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
      case 'warn':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
      case 'danger':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
      case 'accent':
        return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
      default:
        return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' };
    }
  };

  const nodeById = new Map(preset.nodes.map((n) => [n.id, n]));

  return (
    <CustomLab
      title="Interactive Lab: Deterministic Simulation Testing (DST) & Fault Replay"
      badge="Virtual Clock + PRNG · POE"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector */}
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

        {/* Step Navigation Pills */}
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

        {/* Telemetry Strip */}
        <div
          className="panel-box"
          style={{
            padding: '0.48rem 0.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.45rem',
            fontSize: '0.75rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Virtual Clock: </span>
            <strong className="mono" style={{ color: 'var(--accent)' }}>
              {metrics.vClock}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Wall CPU Time: </span>
            <strong className="mono">{metrics.wallTime}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Fault / Seed: </span>
            <strong className="mono" style={{ color: 'var(--warn)' }}>
              {metrics.faultRate}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Oracle: </span>
            <strong className="mono">{metrics.replayStatus}</strong>
          </div>
        </div>

        {/* Prediction Question Stem Directly Above Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: prediction === null ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 600, marginBottom: '0.4rem' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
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
            {preset.options.map((opt) => (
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

        {/* Main Panel: Left Sim Topology SVG + Right Discrete-Event Priority Queue */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.45rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="status-pill status-pill--pilot">
              {preset.modeTag} · Seed {preset.seedHex}
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '0.75rem',
              alignItems: 'start',
            }}
          >
            {/* Left: Simulated Cluster / Harness Topology SVG */}
            <div className="panel-box" style={{ padding: '0.45rem', background: 'var(--bg-elevated)' }}>
              <div
                className="mono"
                style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <Clock size={12} /> Simulated Topology &amp; State
              </div>
              <svg
                viewBox="0 0 332 214"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 340, margin: '0 auto' }}
                role="img"
                aria-label={`Simulated topology for ${preset.title}`}
              >
                <defs>
                  <marker id="dst-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker id="dst-arr-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                  </marker>
                </defs>

                {/* Links */}
                {preset.links.map((lk, idx) => {
                  const src = nodeById.get(lk.from);
                  const dst = nodeById.get(lk.to);
                  if (!src || !dst) return null;
                  const isFault = lk.faultAtStep[step];
                  const horizontal = Math.abs(src.y - dst.y) < 10;
                  const sx = horizontal ? src.x + src.w : src.x + src.w / 2;
                  const sy = horizontal ? src.y + 27 : src.y + 54;
                  const dx = horizontal
                    ? dst.x
                    : dst.id === 'N2' && src.id === 'N0'
                    ? dst.x + 36
                    : dst.id === 'N2' && src.id === 'N1'
                    ? dst.x + dst.w - 36
                    : dst.x + dst.w / 2;
                  const dy = horizontal ? dst.y + 27 : dst.y + 8;
                  const mx = (sx + dx) / 2;
                  const my = horizontal ? 15 : 115;
                  const pillW = 94;
                  return (
                    <g key={`lk-${idx}`} className="dst-anim-target">
                      <line
                        x1={sx}
                        y1={sy}
                        x2={dx}
                        y2={dy}
                        stroke={isFault ? 'var(--danger)' : 'var(--accent)'}
                        strokeWidth={isFault ? 2 : 1.6}
                        strokeDasharray={isFault ? '4 2' : undefined}
                        markerEnd={isFault ? 'url(#dst-arr-err)' : 'url(#dst-arr)'}
                      />
                      <rect
                        x={mx - pillW / 2}
                        y={my - 8}
                        width={pillW}
                        height={16}
                        rx="4"
                        fill="var(--bg-elevated)"
                        stroke={isFault ? 'var(--danger)' : 'var(--border-strong)'}
                        strokeWidth="0.9"
                      />
                      <text
                        x={mx}
                        y={my + 2.5}
                        textAnchor="middle"
                        fontSize="7.4"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={isFault ? 'var(--danger)' : 'var(--text-secondary)'}
                      >
                        {lk.labelAtStep[step]}
                      </text>
                    </g>
                  );
                })}

                {/* Nodes */}
                {preset.nodes.map((nd) => {
                  const tone = nd.toneAtStep[step];
                  const c = nodeColors(tone);
                  const ny = nd.y > 100 ? nd.y + 10 : nd.y;
                  return (
                    <g key={nd.id} className="dst-anim-target">
                      <rect
                        x={nd.x}
                        y={ny}
                        width={nd.w}
                        height={54}
                        rx="7"
                        fill={c.fill}
                        stroke={c.stroke}
                        strokeWidth="1.6"
                      />
                      <text
                        x={nd.x + nd.w / 2}
                        y={ny + 16}
                        textAnchor="middle"
                        fontSize="9.8"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {nd.label}
                      </text>
                      <text
                        x={nd.x + nd.w / 2}
                        y={ny + 30}
                        textAnchor="middle"
                        fontSize="7.8"
                        fill="var(--text-muted)"
                      >
                        {nd.role}
                      </text>
                      <text
                        x={nd.x + nd.w / 2}
                        y={ny + 45}
                        textAnchor="middle"
                        fontSize="8.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={tone === 'danger' ? 'var(--danger)' : tone === 'ok' ? 'var(--ok)' : 'var(--text-secondary)'}
                      >
                        {nd.stateAtStep[step]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right: Discrete-Event Priority Queue & PRNG Trace */}
            <div className="panel-box" style={{ padding: '0.5rem 0.6rem', background: 'var(--bg-elevated)' }}>
              <div
                className="mono"
                style={{
                  fontSize: '0.71rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.35rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                }}
              >
                <Terminal size={12} /> Discrete-Event Queue &amp; Deterministic Trace
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {rows.map((row, idx) => {
                  const border =
                    row.status === 'fault'
                      ? 'var(--danger)'
                      : row.status === 'active'
                      ? 'var(--accent)'
                      : row.status === 'done'
                      ? 'var(--ok-border)'
                      : 'var(--border)';
                  const bg =
                    row.status === 'fault'
                      ? 'var(--danger-soft)'
                      : row.status === 'active'
                      ? 'var(--accent-soft)'
                      : row.status === 'done'
                      ? 'var(--ok-soft)'
                      : 'var(--bg-subtle)';
                  return (
                    <div
                      key={`${row.tVirt}-${idx}`}
                      className="dst-anim-target"
                      style={{
                        border: `1px solid ${border}`,
                        background: bg,
                        borderRadius: '6px',
                        padding: '0.34rem 0.5rem',
                        fontSize: '0.73rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                          [{row.tVirt}] {row.actor}: {row.event}
                        </span>
                      </div>
                      <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
                        PRNG / Effect: {row.rngDraw}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div
          className={`lab-banner ${
            !showVerdict
              ? ''
              : presetId === 'determinism-leak' || presetId === 'async-lease-race'
              ? 'lab-banner--warn'
              : 'lab-banner--ok'
          }`}
          style={{ fontSize: '0.83rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict &&
                (presetId === 'determinism-leak' || presetId === 'async-lease-race' ? (
                  <ShieldAlert size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ))}
              {!showVerdict && step > 0 && (
                <AlertTriangle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.3rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.2rem',
                }}
              >
                <div>
                  <strong>{preset.verdictTitle}:</strong> {preset.verdictDetail}
                </div>
                {prediction !== null && (
                  <div
                    className="mono"
                    style={{
                      color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      fontWeight: 700,
                    }}
                  >
                    {predictionMatched
                      ? `Prediction matched ✓ (${truthOptionLabel})`
                      : `Your prediction ("${chosenOptionLabel}") differed — Truth: ${truthOptionLabel}`}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
