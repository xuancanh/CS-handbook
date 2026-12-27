import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type IndexMode = 'coarse-rwlock' | 'split-order' | 'lf-skiplist' | 'olc-tree';
type WorkloadId = '95_5' | '50_50_skew' | 'resize_storm';

interface ModeInfo {
  id: IndexMode;
  short: string;
  title: string;
  readRfo: string;
  orderedRange: string;
  scaleFactor: (cores: number, wl: WorkloadId) => number;
  hitmRate: (cores: number, wl: WorkloadId) => string;
}

const MODES: Record<IndexMode, ModeInfo> = {
  'coarse-rwlock': {
    id: 'coarse-rwlock',
    short: 'Coarse RWLock Map',
    title: 'Global pthread_rwlock + Linked Buckets',
    readRfo: '2 atomic RMWs/read (rdlock+unlock)',
    orderedRange: 'Blocks all writers',
    scaleFactor: (c, wl) => {
      const penalty = wl === 'resize_storm' ? 0.045 : wl === '50_50_skew' ? 0.032 : 0.022;
      return Math.max(0.25, c / (1 + 0.08 * (c - 1) + penalty * c * (c - 1)));
    },
    hitmRate: (c, wl) =>
      c <= 2 ? 'Low (~120/s)' : wl === '95_5' ? `${c * 1450}/s (__readers line!)` : `${c * 2400}/s (lock line!)`,
  },
  'split-order': {
    id: 'split-order',
    short: 'Split-Ordered Map',
    title: 'Shalev–Shavit (2006) Bit-Reversed List',
    readRfo: '0 read RFOs (EBR pin)',
    orderedRange: 'Unordered (hash order)',
    scaleFactor: (c, wl) => {
      const beta = wl === '50_50_skew' ? 0.0022 : wl === 'resize_storm' ? 0.0005 : 0.00025;
      return c / (1 + 0.008 * (c - 1) + beta * c * (c - 1));
    },
    hitmRate: (c, wl) =>
      wl === '50_50_skew' ? `${c * 410}/s (hot bucket CAS)` : `${Math.round(c * 18)}/s (sentinel init only)`,
  },
  'lf-skiplist': {
    id: 'lf-skiplist',
    short: 'Lock-Free SkipList',
    title: 'Fraser / Crossbeam Bottom-Up SkipList',
    readRfo: '0 read RFOs (EBR pin)',
    orderedRange: 'Ordered (scan needs snapshot)',
    scaleFactor: (c, wl) => {
      const beta = wl === '50_50_skew' ? 0.0034 : wl === 'resize_storm' ? 0.0012 : 0.00035;
      return c / (1 + 0.012 * (c - 1) + beta * c * (c - 1));
    },
    hitmRate: (c, wl) =>
      wl === '50_50_skew' ? `${c * 580}/s (hot tower CAS)` : `${Math.round(c * 32)}/s (level-0 CAS)`,
  },
  'olc-tree': {
    id: 'olc-tree',
    short: 'ART / B+Tree OLC',
    title: 'Optimistic Lock Coupling (versionLock)',
    readRfo: '0 read RFOs (plain loads)',
    orderedRange: 'Ordered (fast leaf scan)',
    scaleFactor: (c, wl) => {
      const beta = wl === '50_50_skew' ? 0.0018 : wl === 'resize_storm' ? 0.0009 : 0.00012;
      return c / (1 + 0.005 * (c - 1) + beta * c * (c - 1));
    },
    hitmRate: (c, wl) =>
      wl === '50_50_skew' ? `${c * 360}/s (leaf versionLock)` : `${Math.round(c * 11)}/s (split/merge only)`,
  },
};

const WORKLOAD_LABELS: Record<WorkloadId, string> = {
  '95_5': '95% Read / 5% Write',
  '50_50_skew': '50/50 Hot-Key Zipf',
  resize_storm: 'Resize / Node Split',
};

const STEPS = [
  '0. Predict',
  '1. Reader Lookup',
  '2. Concurrent Mutation',
  '3. Resize / Split / Skew',
  '4. perf c2c Telemetry',
] as const;

interface NodeVisual {
  title: string;
  body: string;
  footer: string;
  tone: 'normal' | 'ok' | 'warn' | 'danger' | 'accent';
}

function getNodesAndNote(
  mode: IndexMode,
  wl: WorkloadId,
  cores: number,
  step: number
): { nodes: NodeVisual[]; bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger'; text: string } {
  if (step === 0) {
    return {
      nodes: [
        {
          title: 'Architecture',
          body: MODES[mode].short,
          footer: MODES[mode].title,
          tone: 'accent',
        },
        {
          title: 'Workload Profile',
          body: WORKLOAD_LABELS[wl],
          footer: `${cores} active cores`,
          tone: 'normal',
        },
        {
          title: 'Read-Side Coherence',
          body: MODES[mode].readRfo,
          footer: MODES[mode].orderedRange,
          tone: mode === 'coarse-rwlock' ? 'warn' : 'ok',
        },
        {
          title: 'Shared size() Counter',
          body: mode === 'coarse-rwlock' ? 'Global atomic' : 'Striped CounterCell',
          footer: mode === 'coarse-rwlock' ? 'RFO hotspot' : 'LongAdder padded',
          tone: mode === 'coarse-rwlock' ? 'danger' : 'ok',
        },
      ],
      bannerTone: '',
      text: `Predict (Step 0): With ${cores} cores running ${WORKLOAD_LABELS[wl]} on ${MODES[mode].short}, predict how read latency, HITM cache bouncing, and resize/split pauses behave. Click Next to observe.`,
    };
  }

  if (mode === 'coarse-rwlock') {
    if (step === 1) {
      return {
        nodes: [
          { title: 'pthread_rwlock_t', body: `__readers = ${cores}`, footer: '+0x00 RFO on every read!', tone: 'danger' },
          { title: 'Bucket[h % N]', body: 'k=9 -> k=13 -> NULL', footer: 'Protected by global lock', tone: 'normal' },
          { title: 'size Counter', body: 'global_size = 1024', footer: 'Same 64 B line as lock!', tone: 'danger' },
          { title: 'Core Mesh Bus', body: 'M <-> I Ping-Pong', footer: `${cores} cores invalidating`, tone: 'danger' },
        ],
        bannerTone: 'lab-banner--danger',
        text: `Even at 95/5 read-heavy, every pthread_rwlock_rdlock() and unlock() performs an atomic RMW on __readers—forcing ${cores} cores to bounce ONE 64-byte cache line across sockets!`,
      };
    }
    if (step === 2) {
      return {
        nodes: [
          { title: 'Writer Thread', body: 'wrlock() waiting...', footer: 'Blocks new readers', tone: 'warn' },
          { title: 'Bucket[h % N]', body: 'Insert k=5', footer: 'Serialized behind readers', tone: 'warn' },
          { title: 'Active Readers', body: 'Draining -> 0', footer: 'Convoy stall', tone: 'danger' },
          { title: 'Tail Latency', body: 'P99 spikes 8-20x', footer: 'Writer starvation/convoy', tone: 'danger' },
        ],
        bannerTone: 'lab-banner--warn',
        text: 'A single writer blocks all incoming readers (or starves behind continuous readers depending on policy), collapsing throughput at high core counts.',
      };
    }
    if (step === 3) {
      return {
        nodes: [
          { title: 'Resize N -> 2N', body: 'STOP-THE-WORLD', footer: 'Rehashes all 1M keys', tone: 'danger' },
          { title: 'All Worker Cores', body: 'SLEEP on futex', footer: '100% stall for ~40 ms', tone: 'danger' },
          { title: 'Old Bucket Array', body: 'freed synchronously', footer: 'No SMR needed', tone: 'normal' },
          { title: 'P99.9 Latency', body: '40+ ms spike!', footer: 'Single-thread rehash', tone: 'danger' },
        ],
        bannerTone: 'lab-banner--danger',
        text: 'Resizing the coarse table locks out all threads while one thread allocates 2N buckets and re-links every node—creating catastrophic tail-latency stalls.',
      };
    }
    return {
      nodes: [
        { title: 'perf c2c RmtHitm', body: MODES[mode].hitmRate(cores, wl), footer: 'Offset +0x00 (__readers)', tone: 'danger' },
        { title: 'Effective Speedup', body: `${MODES[mode].scaleFactor(cores, wl).toFixed(1)}x / ${cores}`, footer: 'Retrograde scaling!', tone: 'danger' },
        { title: 'Root Cause', body: 'Shared RMW on reads', footer: 'No sharding / no OLC', tone: 'warn' },
        { title: 'Required Fix', body: 'Shard + Striped Size', footer: 'Or Split-Order / OLC', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--danger',
      text: `Retrograde scaling confirmed: at ${cores} cores, speedup drops to ${MODES[mode].scaleFactor(cores, wl).toFixed(1)}x and perf c2c flags massive Remote HITM on the __readers cache line.`,
    };
  }

  if (mode === 'split-order') {
    if (step === 1) {
      return {
        nodes: [
          { title: 'Sentinel b=1 (0b001)', body: 'rev=0b100 (LSB=0)', footer: 'Dummy anchor node', tone: 'accent' },
          { title: 'Key 9 (0b1001)', body: 'rev=0b1001 | 1', footer: 'LSB=1 (regular node)', tone: 'ok' },
          { title: 'Sentinel b=3 (0b011)', body: 'rev=0b110 (LSB=0)', footer: 'Lazy-initialized!', tone: 'accent' },
          { title: 'Key 13 (0b1101)', body: 'rev=0b1011 | 1', footer: '0 read RFOs (EBR pin)', tone: 'ok' },
        ],
        bannerTone: 'lab-banner--ok',
        text: 'Readers pin an EBR epoch (zero per-node fences), index buckets[hash & (N-1)], and traverse the bit-reversed Harris list with pure atomic acquire loads.',
      };
    }
    if (step === 2) {
      return {
        nodes: [
          { title: 'Harris Mark Delete', body: 'CAS(next, p, p|1)', footer: 'LSB mark bit before unlink', tone: 'warn' },
          { title: 'Insert CAS', body: 'CAS(prev->next, c, n)', footer: 'Ordered by rev_key!', tone: 'ok' },
          { title: 'Disjoint Buckets', body: 'Parallel CAS!', footer: 'Zero lock convoys', tone: 'ok' },
          { title: 'CounterCell[tid]', body: 'Padded 64 B cell', footer: 'No global size RFO!', tone: 'ok' },
        ],
        bannerTone: 'lab-banner--ok',
        text: 'Insertions and deletions mutate disjoint segments of the split-ordered list concurrently via single-word CAS, while size() increments go to cache-padded CounterCells.',
      };
    }
    if (step === 3) {
      return {
        nodes: [
          { title: 'Double Table N->2N', body: 'Atomic size *= 2', footer: '0 existing nodes moved!', tone: 'ok' },
          { title: 'New Bucket b=3', body: 'buckets[3] = NULL', footer: 'Lazy init on next access', tone: 'accent' },
          { title: 'Monotonic Order', body: 'rev(9) < rev(3) < rev(13)', footer: 'Invariant preserved!', tone: 'ok' },
          { title: 'Tail Latency', body: 'Lock-Free smooth!', footer: 'No stop-the-world pause', tone: 'ok' },
        ],
        bannerTone: 'lab-banner--ok',
        text: 'LOCK-FREE RESIZING: Doubling N to 2N NEVER moves a single existing data node! Because bit-reversal preserves relative sort order across power-of-two splits, new buckets lazily insert a sentinel into the single sorted list.',
      };
    }
    return {
      nodes: [
        { title: 'perf c2c RmtHitm', body: MODES[mode].hitmRate(cores, wl), footer: wl === '50_50_skew' ? 'Hot bucket CAS line' : 'Near zero!', tone: wl === '50_50_skew' ? 'warn' : 'ok' },
        { title: 'Effective Speedup', body: `${MODES[mode].scaleFactor(cores, wl).toFixed(1)}x / ${cores}`, footer: 'Linear scaling (95/5)', tone: 'ok' },
        { title: 'SMR Hazard', body: 'EBR Guard scoped', footer: 'Drop before I/O!', tone: 'accent' },
        { title: 'Caveat', body: 'Pointer chasing', footer: 'Open-addr (papaya) faster L1', tone: 'normal' },
      ],
      bannerTone: wl === '50_50_skew' ? 'lab-banner--warn' : 'lab-banner--ok',
      text: `Shalev–Shavit Split-Ordered Lists scale cleanly to ${MODES[mode].scaleFactor(cores, wl).toFixed(1)}x at ${cores} cores with zero resize pauses; under extreme 50/50 skew, only the single hot key's predecessor CAS bounces.`,
    };
  }

  if (mode === 'lf-skiplist') {
    if (step === 1) {
      return {
        nodes: [
          { title: 'Head Tower [L3..L0]', body: 'Skip 64 nodes/hop', footer: 'O(log N) search', tone: 'accent' },
          { title: 'Level 2 Shortcut', body: 'key=40 -> key=90', footer: '0 read RFOs (EBR)', tone: 'ok' },
          { title: 'Level 0 Base List', body: '10 -> 40 -> 55 -> 90', footer: 'Source of truth!', tone: 'ok' },
          { title: 'Range Scan Trap', body: 'k=40..90 naive scan', footer: 'Non-linearizable w/o MVCC!', tone: 'warn' },
        ],
        bannerTone: 'lab-banner--warn',
        text: 'Readers descend from top level to Level 0 using EBR-guarded loads. WARNING: a plain Level-0 range scan can observe a phantom combination (e.g., old key 40 + newly inserted key 55) unless versioned snapshots are used!',
      };
    }
    if (step === 2) {
      return {
        nodes: [
          { title: 'Insert: Bottom-Up', body: '1. CAS Level 0 FIRST', footer: 'Linearization Point!', tone: 'ok' },
          { title: 'Upper Tower Link', body: '2. CAS Levels 1..h', footer: 'Safe if delayed/preempted', tone: 'accent' },
          { title: 'Delete: Top-Down', body: '1. Mark L_h .. L_1', footer: '2. Mark L_0 = Linearize!', tone: 'warn' },
          { title: 'Physical Unlink', body: 'Snip marked nodes', footer: 'Retire to EBR epoch', tone: 'normal' },
        ],
        bannerTone: 'lab-banner--ok',
        text: 'Fraser / Herlihy–Shavit invariant: Insert links Level 0 FIRST (linearization point), then builds upper levels bottom-up; Delete marks upper levels top-down BEFORE marking Level 0!',
      };
    }
    if (step === 3) {
      return {
        nodes: [
          { title: 'No Global Rebalance', body: 'Probabilistic height', footer: 'No tree rotations!', tone: 'ok' },
          { title: 'Skewed Hot Tower', body: 'Multiple CAS on pred', footer: wl === '50_50_skew' ? 'CAS retries on hot key' : 'Low contention', tone: wl === '50_50_skew' ? 'warn' : 'ok' },
          { title: 'Memory Footprint', body: '~2 pointers / node', footer: '1/(1-p) expected height', tone: 'normal' },
          { title: 'Rust SOTA Engine', body: 'crossbeam-skiplist', footer: 'Guarded by EBR Guard', tone: 'accent' },
        ],
        bannerTone: wl === '50_50_skew' ? 'lab-banner--warn' : 'lab-banner--ok',
        text: 'Because SkipLists rely on randomized coin-flip heights instead of global AVL/RB rotations, concurrent inserts never lock ancestor subtrees—only adjacent predecessor pointers at each level.',
      };
    }
    return {
      nodes: [
        { title: 'perf c2c RmtHitm', body: MODES[mode].hitmRate(cores, wl), footer: 'Hot predecessor CAS', tone: wl === '50_50_skew' ? 'warn' : 'ok' },
        { title: 'Effective Speedup', body: `${MODES[mode].scaleFactor(cores, wl).toFixed(1)}x / ${cores}`, footer: 'Ordered + Lock-Free', tone: 'ok' },
        { title: 'Cache Behavior', body: 'Pointer chasing L3', footer: 'Cache-miss heavy vs. B+Tree', tone: 'warn' },
        { title: 'Alternative', body: 'B+Tree-OLC / ART-OLC', footer: 'Contiguous 4 KiB nodes', tone: 'accent' },
      ],
      bannerTone: 'lab-banner--ok',
      text: `Lock-Free SkipLists deliver ${MODES[mode].scaleFactor(cores, wl).toFixed(1)}x ordered scaling without locks, though vertical pointer chasing incurs more LLC misses than cache-friendly B+Tree-OLC nodes.`,
    };
  }

  // OLC Tree (ART-OLC / B+Tree-OLC)
  if (step === 1) {
    return {
      nodes: [
        { title: 'Root Node (OLC)', body: 'ver = 0x104 (even)', footer: 'v = readLockOrRestart()', tone: 'ok' },
        { title: 'Inner Node (OLC)', body: 'ver = 0x220 (even)', footer: 'Hand-over-hand validate!', tone: 'ok' },
        { title: 'Leaf Page (4 KiB)', body: 'ver = 0x088 (even)', footer: 'Sorted keys in L1/L2!', tone: 'ok' },
        { title: 'Reader Atomic Writes', body: '0 RFOs · 0 CAS!', footer: 'Only acquire fences/loads', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--ok',
      text: 'OLC Reader Path: Readers NEVER acquire locks or write shared memory! They read parent version v_p, read child pointer, validate parent version == v_p (readUnlockOrRestart), and descend with zero RFOs.',
    };
  }
  if (step === 2) {
    return {
      nodes: [
        { title: 'Writer Locks Leaf', body: 'ver: 0x088 -> 0x089', footer: 'Bit 1 = LOCKED (odd)', tone: 'warn' },
        { title: 'In-Place Leaf Write', body: 'Insert key=55 sorted', footer: 'No delta-chain chasing!', tone: 'ok' },
        { title: 'Concurrent Reader', body: 'Sees 0x089 != 0x088', footer: 'Restarts from root!', tone: 'accent' },
        { title: 'Writer Unlocks', body: 'ver: 0x089 -> 0x08A', footer: 'ver += 2 (release store)', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--ok',
      text: 'Writer Path: Writers lock ONLY the target leaf (setting the lock bit), mutate keys directly inside the contiguous array, and release by advancing version += 2. Concurrent readers detecting a changed version restart cleanly.',
    };
  }
  if (step === 3) {
    return {
      nodes: [
        { title: 'Leaf Split (OLC)', body: 'Lock Parent + Child', footer: 'Hand-over-hand upgrade', tone: 'warn' },
        { title: 'Obsolete Bit (bit 0)', body: 'Old Leaf: OBSOLETE=1', footer: 'Readers abort & restart', tone: 'danger' },
        { title: 'Retire Old Leaf', body: 'EBR / QSBR defer free', footer: 'Prevents UAF during read!', tone: 'accent' },
        { title: 'Bw-Tree Contrast', body: '0 delta-chain misses', footer: 'Beats Bw-Tree 2-5x!', tone: 'ok' },
      ],
      bannerTone: 'lab-banner--ok',
      text: 'Node Split / Merge: Writer upgrades parent & child locks, splits keys into two contiguous nodes, marks any retired node OBSOLETE (bit 0), and defers reclamation via EBR so optimistic readers never hit Use-After-Free!',
    };
  }
  return {
    nodes: [
      { title: 'perf c2c RmtHitm', body: MODES[mode].hitmRate(cores, wl), footer: 'Lowest HITM on reads!', tone: 'ok' },
      { title: 'Effective Speedup', body: `${MODES[mode].scaleFactor(cores, wl).toFixed(1)}x / ${cores}`, footer: 'Best ordered scaling!', tone: 'ok' },
      { title: 'L1/LLC Locality', body: 'Flat sorted arrays', footer: 'Prefetcher friendly', tone: 'ok' },
      { title: '2024-2026 SOTA', body: 'LeanStore / ART-OLC', footer: 'Used in HyPer & Umbra', tone: 'accent' },
    ],
    bannerTone: 'lab-banner--ok',
    text: `At ${cores} cores, Optimistic Lock Coupling (OLC) achieves ${MODES[mode].scaleFactor(cores, wl).toFixed(1)}x scaling by combining zero-RFO optimistic reads with contiguous cache-friendly B+Tree / ART nodes—avoiding Bw-Tree delta-chain misses.`,
  };
}

function toneBox(tone: NodeVisual['tone']) {
  switch (tone) {
    case 'ok':
      return { fill: 'var(--ok-soft)', border: 'var(--ok)', title: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', border: 'var(--warn)', title: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', border: 'var(--danger)', title: 'var(--danger)' };
    case 'accent':
      return { fill: 'var(--accent-soft)', border: 'var(--accent)', title: 'var(--accent)' };
    default:
      return { fill: 'var(--bg-elevated)', border: 'var(--border-strong)', title: 'var(--text-muted)' };
  }
}

export function ConcurrentIndexLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<IndexMode>('olc-tree');
  const [workload, setWorkload] = useState<WorkloadId>('95_5');
  const [cores, setCores] = useState<number>(32);
  const [step, setStep] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const meta = MODES[mode];
  const { nodes, bannerTone, text } = useMemo(
    () => getNodesAndNote(mode, workload, cores, step),
    [mode, workload, cores, step]
  );

  const speedup = useMemo(() => meta.scaleFactor(cores, workload), [meta, cores, workload]);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ci-lab-node',
        { y: 5, opacity: 0.72 },
        { y: 0, opacity: 1, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, workload, step, reducedMotion] }
  );

  return (
    <CustomLab
      title="Interactive Concurrent Index Lab: RWLock vs. Split-Order vs. SkipList vs. OLC"
      badge="95/5 · Skew · Resize"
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
            {step + 1} / {STEPS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEPS.length - 1}
            onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStep(0)}
            title="Reset simulation"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Index selector + workload + cores */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="group" aria-label="Concurrent Index Structure">
            {(Object.keys(MODES) as IndexMode[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${mode === id ? 'active' : ''}`}
                onClick={() => {
                  setMode(id);
                  setStep(0);
                }}
              >
                {MODES[id].short}
              </button>
            ))}
          </div>

          <div className="step-pills" role="group" aria-label="Workload Mix">
            {(Object.keys(WORKLOAD_LABELS) as WorkloadId[]).map((wl) => (
              <button
                key={wl}
                type="button"
                className={`step-pill ${workload === wl ? 'active' : ''}`}
                onClick={() => setWorkload(wl)}
              >
                {WORKLOAD_LABELS[wl]}
              </button>
            ))}
          </div>
        </div>

        {/* Core count slider + Step pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.6rem',
          }}
        >
          <div className="step-pills" role="tablist" aria-label="Simulation Steps">
            {STEPS.map((label, idx) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={step === idx}
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {label}
              </button>
            ))}
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem' }}>
            <Cpu size={14} style={{ color: 'var(--accent)' }} />
            <span className="mono" style={{ fontWeight: 700 }}>
              Cores: {cores}
            </span>
            <input
              type="range"
              min={1}
              max={64}
              step={1}
              value={cores}
              onChange={(e) => setCores(Number(e.target.value))}
              aria-label="CPU core count"
            />
          </label>
        </div>

        {/* SVG Index State & Cache Traffic */}
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem', background: 'var(--bg-subtle)' }}>
          <svg
            viewBox="0 0 880 184"
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 184 }}
            role="img"
            aria-label="Concurrent index internal state, cache-line behavior, and scaling telemetry"
          >
            {/* Header bar */}
            <rect x="10" y="10" width="860" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x="24" y="29" fontSize="11.2" fontWeight="700" fill="var(--accent)">
              {meta.title}
            </text>
            <text x="24" y="45" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Workload: {WORKLOAD_LABELS[workload]} · {cores} Cores · Read Path: {meta.readRfo}
            </text>
            <rect x="650" y="17" width="206" height="28" rx="6" fill={speedup < cores * 0.35 ? 'var(--danger-soft)' : 'var(--ok-soft)'} stroke={speedup < cores * 0.35 ? 'var(--danger)' : 'var(--ok)'} />
            <text x="753" y="35" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={speedup < cores * 0.35 ? 'var(--danger)' : 'var(--ok)'}>
              Throughput: {speedup.toFixed(1)}× (of {cores}×)
            </text>

            {/* 4 Architectural Cards */}
            {nodes.map((n, idx) => {
              const s = toneBox(n.tone);
              const x = 10 + idx * 218;
              return (
                <g key={n.title} className="ci-lab-node" transform={`translate(${x}, 66)`}>
                  <rect x="0" y="0" width="206" height="106" rx="8" fill={s.fill} stroke={s.border} strokeWidth="1.5" />
                  <text x="12" y="22" fontSize="10.2" fontWeight="700" fill={s.title}>
                    {n.title}
                  </text>
                  <text x="12" y="54" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {n.body}
                  </text>
                  <text x="12" y="88" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {n.footer}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Explanation Banner */}
        <div className={`lab-banner ${bannerTone}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {bannerTone === 'lab-banner--danger' ? (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : bannerTone === 'lab-banner--warn' ? (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : bannerTone === 'lab-banner--ok' ? (
              <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{text}</span>
          </div>
        </div>

        {/* Telemetry Strip */}
        <div className="lab-grid-3">
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>perf c2c HITM Attribution</div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 650, color: 'var(--text)' }}>
              {meta.hitmRate(cores, workload)}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Ordered Range Scans</div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 650, color: 'var(--text)' }}>
              {meta.orderedRange}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Scaling Health ({cores}c)</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 650 }}>
              {speedup >= cores * 0.45 ? (
                <>
                  <CheckCircle2 size={14} style={{ color: 'var(--ok)' }} />
                  <span style={{ color: 'var(--ok)' }}>Scalable ({((speedup / cores) * 100).toFixed(0)}% eff.)</span>
                </>
              ) : (
                <span style={{ color: 'var(--danger)' }}>Contention Collapse ({((speedup / cores) * 100).toFixed(0)}% eff.)</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
