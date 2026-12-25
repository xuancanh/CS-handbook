import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  GitBranch,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'lost-rmw' | 'relaxed-mp' | 'pre-cas-aba';
type EngineId = 'stress' | 'sc-full' | 'dpor-c11';
type MpOrder = 'relaxed' | 'acq_rel';

interface PresetMeta {
  id: PresetId;
  label: string;
  title: string;
  t0Code: [string, string];
  t1Code: [string, string];
}

const PRESETS: Record<PresetId, PresetMeta> = {
  'lost-rmw': {
    id: 'lost-rmw',
    label: 'Lost RMW (load + store)',
    title: 'Non-atomic increment split across two threads',
    t0Code: ['r0 = count.load()', 'count.store(r0 + 1)'],
    t1Code: ['r1 = count.load()', 'count.store(r1 + 1)'],
  },
  'relaxed-mp': {
    id: 'relaxed-mp',
    label: 'Message Passing (C11/ARM64)',
    title: 'Producer writes payload then flag; Consumer checks flag',
    t0Code: ['data.store(42, Relx)', 'flag.store(1, ORD)'],
    t1Code: ['f = flag.load(ORD)', 'if f==1 { assert(data==42) }'],
  },
  'pre-cas-aba': {
    id: 'pre-cas-aba',
    label: 'Pre-CAS ABA / UAF',
    title: 'Treiber pop() preempted right before CAS(head, A, B)',
    t0Code: ['a = head; b = a.next', 'CAS(&head, a, b)'],
    t1Code: ['pop(A); pop(B); free(B)', 'push(A) // reuses addr'],
  },
};

const ENGINES: { id: EngineId; label: string }[] = [
  { id: 'stress', label: 'Random Stress (CI)' },
  { id: 'sc-full', label: 'SC Full Interleaving' },
  { id: 'dpor-c11', label: 'DPOR + C11 (loom)' },
];

const STEP_LABELS = [
  '1. Predict (Init)',
  '2. T0 Step 1',
  '3. Branch / Conflict',
  '4. T1 Races',
  '5. Verdict & Tree',
] as const;

interface TraceFrame {
  t0ActiveLine: number;
  t1ActiveLine: number;
  sharedMem: { label: string; val: string; tone?: 'ok' | 'warn' | 'danger' | 'accent' }[];
  t0Local: string;
  t1Local: string;
  hbOrRfNote: string;
  exploredCount: number;
  prunedCount: number;
  totalSpace: string;
  outcome: 'pending' | 'caught' | 'missed' | 'verified';
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
  explanation: string;
}

function buildFrame(
  preset: PresetId,
  engine: EngineId,
  mpOrder: MpOrder,
  step: number
): TraceFrame {
  const isStress = engine === 'stress';
  const isSc = engine === 'sc-full';
  const isDpor = engine === 'dpor-c11';

  // --- PRESET 1: LOST RMW ---
  if (preset === 'lost-rmw') {
    const explored = isStress ? 1 : isSc ? 6 : 2;
    const pruned = isStress ? 0 : isSc ? 0 : 4;
    const totalSpace = '6 schedules (4! / 2!2!)';

    if (step === 0) {
      return {
        t0ActiveLine: -1,
        t1ActiveLine: -1,
        sharedMem: [{ label: 'count', val: '0', tone: 'accent' }],
        t0Local: 'r0 = ?',
        t1Local: 'r1 = ?',
        hbOrRfNote: 'Predict: Does the chosen engine catch count == 1?',
        exploredCount: 0,
        prunedCount: 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: '',
        explanation:
          'Initial state: count = 0. Both threads execute load() then store(val + 1). Predict whether the selected checker explores the conflicting interleaving before stepping forward.',
      };
    }
    if (step === 1) {
      return {
        t0ActiveLine: 0,
        t1ActiveLine: -1,
        sharedMem: [{ label: 'count', val: '0', tone: 'accent' }],
        t0Local: 'r0 = 0',
        t1Local: 'r1 = ?',
        hbOrRfNote: 'T0 reads count = 0; conflict point armed before T0 store',
        exploredCount: 1,
        prunedCount: 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: '',
        explanation:
          'T0 executes count.load() and observes 0. In a systematic checker, the upcoming store creates a read-write conflict edge against T1.',
      };
    }
    if (step === 2) {
      if (isStress) {
        return {
          t0ActiveLine: 1,
          t1ActiveLine: -1,
          sharedMem: [{ label: 'count', val: '1', tone: 'ok' }],
          t0Local: 'r0 = 0 → store 1',
          t1Local: 'not scheduled yet',
          hbOrRfNote: 'OS thread T0 finishes quantum before T1 wakes',
          exploredCount: 1,
          prunedCount: 0,
          totalSpace,
          outcome: 'pending',
          bannerTone: 'lab-banner--warn',
          explanation:
            'Under uncontended Random Stress, OS thread T0 completes both load and store inside its 10 ms time slice before T1 even enters the critical window.',
        };
      }
      return {
        t0ActiveLine: 0,
        t1ActiveLine: 0,
        sharedMem: [{ label: 'count', val: '0', tone: 'warn' }],
        t0Local: 'r0 = 0 (preempted!)',
        t1Local: 'preempted onto T1',
        hbOrRfNote: isDpor
          ? 'DPOR backtracks at shared count conflict (skips commuting local ops)'
          : 'SC explorer branches at every single instruction boundary',
        exploredCount: isDpor ? 2 : 4,
        prunedCount: isDpor ? 4 : 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: 'lab-banner--warn',
        explanation: isDpor
          ? 'DPOR detects that T1 accesses the same atomic variable count, inserts a backtrack point right after T0’s load, and switches control to T1 while pruning 4 redundant traces.'
          : 'SC Full Interleaving forces a context switch between T0’s load and store, exploring all 6 raw interleavings explicitly.',
      };
    }
    if (step === 3) {
      if (isStress) {
        return {
          t0ActiveLine: 1,
          t1ActiveLine: 1,
          sharedMem: [{ label: 'count', val: '2', tone: 'ok' }],
          t0Local: 'done (1)',
          t1Local: 'r1 = 1 → store 2',
          hbOrRfNote: 'T1 happens to read count=1 after T0 committed',
          exploredCount: 1,
          prunedCount: 0,
          totalSpace,
          outcome: 'pending',
          bannerTone: '',
          explanation:
            'T1 runs serially after T0: loads count = 1 and stores 2. No lost update occurs on this lucky timing.',
        };
      }
      return {
        t0ActiveLine: 0,
        t1ActiveLine: 1,
        sharedMem: [{ label: 'count', val: '1', tone: 'danger' }],
        t0Local: 'r0 = 0 (stale!)',
        t1Local: 'r1 = 0 → store 1',
        hbOrRfNote: 'T1 reads count = 0 and overwrites with 1 while T0 still holds r0 = 0',
        exploredCount: explored,
        prunedCount: pruned,
        totalSpace,
        outcome: 'pending',
        bannerTone: 'lab-banner--danger',
        explanation:
          'T1 loads count = 0 and commits count.store(1). T0 resumes with its stale register r0 = 0.',
      };
    }
    // step === 4
    if (isStress) {
      return {
        t0ActiveLine: 1,
        t1ActiveLine: 1,
        sharedMem: [{ label: 'count', val: '2', tone: 'ok' }],
        t0Local: 'done',
        t1Local: 'done',
        hbOrRfNote: 'assert!(count == 2) PASSED on lucky schedule',
        exploredCount: 1,
        prunedCount: 0,
        totalSpace,
        outcome: 'missed',
        bannerTone: 'lab-banner--warn',
        explanation:
          'FALSE NEGATIVE (Heisenbug): CI reports GREEN (count == 2), because the OS never preempted T0 in the 2-instruction window between load and store.',
      };
    }
    return {
      t0ActiveLine: 1,
      t1ActiveLine: 1,
      sharedMem: [{ label: 'count', val: '1 (!= 2)', tone: 'danger' }],
      t0Local: 'store(0 + 1)',
      t1Local: 'store(0 + 1)',
      hbOrRfNote: 'assert!(count == 2) FAILED — Lost Update reproduced deterministically!',
      exploredCount: explored,
      prunedCount: pruned,
      totalSpace,
      outcome: 'caught',
      bannerTone: 'lab-banner--danger',
      explanation: isDpor
        ? 'BUG CAUGHT in 2 Mazurkiewicz trace classes (4 redundant schedules pruned by DPOR). T0 overwrites T1’s increment: count == 1 != 2.'
        : 'BUG CAUGHT after brute-forcing all 6 interleavings. SC Full Tree finds count == 1, but explodes exponentially as threads/ops grow.',
    };
  }

  // --- PRESET 2: RELAXED MESSAGE PASSING ---
  if (preset === 'relaxed-mp') {
    const ordLabel = mpOrder === 'relaxed' ? 'Relaxed' : 'Rel/Acq';
    const isFixed = mpOrder === 'acq_rel';
    const totalSpace = '6 SC schedules · C11 rf-graph';

    if (step === 0) {
      return {
        t0ActiveLine: -1,
        t1ActiveLine: -1,
        sharedMem: [
          { label: 'data', val: '0', tone: 'accent' },
          { label: 'flag', val: `0 (${ordLabel})`, tone: 'accent' },
        ],
        t0Local: 'ready',
        t1Local: 'f = ?',
        hbOrRfNote: `Memory order = ${ordLabel}. Predict: Does ${ENGINES.find((e) => e.id === engine)?.label} find stale data = 0?`,
        exploredCount: 0,
        prunedCount: 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: '',
        explanation: `Initial state: data = 0, flag = 0. T0 stores data = 42 then flag = 1 (${ordLabel}). Predict whether the checker catches stale reads on ARM64/C11.`,
      };
    }
    if (step === 1) {
      return {
        t0ActiveLine: 0,
        t1ActiveLine: -1,
        sharedMem: [
          { label: 'data', val: '42 (in T0 SB)', tone: 'warn' },
          { label: 'flag', val: '0', tone: 'accent' },
        ],
        t0Local: 'data.store(42, Relaxed)',
        t1Local: 'f = ?',
        hbOrRfNote: 'mo(data): [0 → 42]. Store may still sit in store buffer or reorder!',
        exploredCount: 1,
        prunedCount: 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: '',
        explanation:
          'T0 executes data.store(42, Relaxed). On weakly ordered hardware (ARM64/RISC-V) or compiler optimization, this store has no release fence unless paired later.',
      };
    }
    if (step === 2) {
      return {
        t0ActiveLine: 1,
        t1ActiveLine: -1,
        sharedMem: [
          { label: 'data', val: isFixed ? '42 (flushed)' : '42 (mo: 0 → 42)', tone: isFixed ? 'ok' : 'warn' },
          { label: 'flag', val: `1 (${ordLabel})`, tone: 'accent' },
        ],
        t0Local: `flag.store(1, ${mpOrder === 'relaxed' ? 'Relx' : 'Rel'})`,
        t1Local: 'ready',
        hbOrRfNote: isFixed
          ? 'Release store prevents data=42 from sinking past flag=1'
          : 'Relaxed store permits flag=1 to become visible BEFORE data=42!',
        exploredCount: isStress ? 1 : isSc ? 3 : 2,
        prunedCount: isDpor ? 3 : 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: isFixed ? 'lab-banner--ok' : 'lab-banner--warn',
        explanation: isFixed
          ? 'T0 executes flag.store(1, Release). All prior writes (data = 42) are ordered before flag = 1 in any Synchronizes-With chain.'
          : 'T0 executes flag.store(1, Relaxed). Without a Release fence, C11 allows another thread to observe flag = 1 while still reading older mo(data) = 0.',
      };
    }
    if (step === 3) {
      const canSeeStale = isDpor && !isFixed;
      return {
        t0ActiveLine: 1,
        t1ActiveLine: 0,
        sharedMem: [
          { label: 'data', val: canSeeStale ? '0 or 42 (stale!)' : '42', tone: canSeeStale ? 'danger' : 'ok' },
          { label: 'flag', val: '1', tone: 'accent' },
        ],
        t0Local: 'done',
        t1Local: `f = 1 (${mpOrder === 'relaxed' ? 'Relx' : 'Acq'})`,
        hbOrRfNote: canSeeStale
          ? 'C11 rf(flag)=1, NO sw edge → rf(data) explores stale mo entry 0!'
          : isFixed
          ? 'Release → Acquire creates sw edge: data=42 happens-before T1 read!'
          : 'SC interleaving assumes every store is immediately globally visible!',
        exploredCount: isStress ? 1 : isSc ? 6 : 3,
        prunedCount: isDpor ? 3 : 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: canSeeStale ? 'lab-banner--danger' : '',
        explanation: canSeeStale
          ? 'T1 loads flag == 1 (Relaxed). Because no Synchronizes-With edge exists, loom’s C11 engine explores rf(data) = 0 from data’s modification order!'
          : isFixed
          ? 'T1 loads flag == 1 (Acquire), synchronizing with T0’s Release store. C11 forbids reading stale data = 0.'
          : 'T1 loads flag == 1. Under Sequential Consistency (no weak-memory model), SC sees data == 42 already written in global order!',
      };
    }
    // step === 4
    if (isFixed) {
      return {
        t0ActiveLine: 1,
        t1ActiveLine: 1,
        sharedMem: [
          { label: 'data', val: '42', tone: 'ok' },
          { label: 'flag', val: '1 (Rel/Acq)', tone: 'ok' },
        ],
        t0Local: 'done',
        t1Local: 'assert(42 == 42) OK',
        hbOrRfNote: 'Verified: Release/Acquire Synchronizes-With forbids stale data = 0',
        exploredCount: isStress ? 1 : isSc ? 6 : 3,
        prunedCount: isDpor ? 3 : 0,
        totalSpace,
        outcome: 'verified',
        bannerTone: 'lab-banner--ok',
        explanation:
          'VERIFIED SAFE: With Release/Acquire, every valid execution establishes data=42 →hb flag.store(1) →sw flag.load()==1 →hb data.load(). Zero assertion failures.',
      };
    }
    if (isDpor) {
      return {
        t0ActiveLine: 1,
        t1ActiveLine: 1,
        sharedMem: [
          { label: 'data', val: '0 (STALE READ!)', tone: 'danger' },
          { label: 'flag', val: '1 (Relaxed)', tone: 'danger' },
        ],
        t0Local: 'done',
        t1Local: 'assert(0 == 42) PANIC!',
        hbOrRfNote: 'C11 Weak-Memory Bug Caught: rf(data)=0 valid under Relaxed!',
        exploredCount: 3,
        prunedCount: 3,
        totalSpace,
        outcome: 'caught',
        bannerTone: 'lab-banner--danger',
        explanation:
          'BUG CAUGHT BY LOOM (DPOR + C11): Unlike x86-TSO or SC interleaving, C11 weak-memory checking exposes f == 1 && data == 0 under Relaxed ordering. Switch Ordering to Release/Acquire to fix!',
      };
    }
    return {
      t0ActiveLine: 1,
      t1ActiveLine: 1,
      sharedMem: [
        { label: 'data', val: '42', tone: 'ok' },
        { label: 'flag', val: '1 (Relaxed)', tone: 'warn' },
      ],
      t0Local: 'done',
      t1Local: 'assert(42 == 42) OK?',
      hbOrRfNote: 'FALSE NEGATIVE! SC interleaving CANNOT catch Relaxed reordering bugs!',
      exploredCount: isStress ? 1 : 6,
      prunedCount: 0,
      totalSpace,
      outcome: 'missed',
      bannerTone: 'lab-banner--warn',
      explanation:
        'FALSE NEGATIVE (SC Blind Spot): Even exhaustive SC interleaving (6/6 paths) passes 100% of the time because SC forbids Store/Load reordering—yet this code corrupts data on ARM64 in production!',
    };
  }

  // --- PRESET 3: PRE-CAS ABA / UAF ---
  const totalSpace = '20 schedules · conflict at head';
  if (step === 0) {
    return {
      t0ActiveLine: -1,
      t1ActiveLine: -1,
      sharedMem: [
        { label: 'head', val: 'A (0x1000)', tone: 'accent' },
        { label: 'A.next', val: 'B (0x2000)', tone: 'accent' },
      ],
      t0Local: 'idle',
      t1Local: 'idle',
      hbOrRfNote: 'Stack: A → B → C. Predict: Will the checker preempt right before T0’s CAS?',
      exploredCount: 0,
      prunedCount: 0,
      totalSpace,
      outcome: 'pending',
      bannerTone: '',
      explanation:
        'Initial Treiber stack: head = A → B → C. T0 will read a = A and b = B, then attempt CAS(&head, A, B). Predict whether the checker triggers ABA.',
    };
  }
  if (step === 1) {
    return {
      t0ActiveLine: 0,
      t1ActiveLine: -1,
      sharedMem: [
        { label: 'head', val: 'A (0x1000)', tone: 'accent' },
        { label: 'A.next', val: 'B (0x2000)', tone: 'accent' },
      ],
      t0Local: 'a = A (0x1000), b = B',
      t1Local: 'idle',
      hbOrRfNote: 'T0 snapshots a = 0x1000, b = 0x2000; armed before CAS(&head, A, B)',
      exploredCount: 1,
      prunedCount: 0,
      totalSpace,
      outcome: 'pending',
      bannerTone: '',
      explanation:
        'T0 reads head = A (0x1000) and follows a.next = B (0x2000). A single-instruction window now opens before T0 executes CAS(&head, A, B).',
    };
  }
  if (step === 2) {
    if (isStress) {
      return {
        t0ActiveLine: 1,
        t1ActiveLine: -1,
        sharedMem: [
          { label: 'head', val: 'B (0x2000)', tone: 'ok' },
          { label: 'A.next', val: 'B (0x2000)', tone: 'ok' },
        ],
        t0Local: 'CAS OK → popped A',
        t1Local: 'not scheduled yet',
        hbOrRfNote: 'T0 completes CAS unpreempted',
        exploredCount: 1,
        prunedCount: 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: 'lab-banner--warn',
        explanation:
          'Under Random Stress, T0 finishes CAS(&head, A, B) immediately within its CPU slice before T1 ever touches the stack.',
      };
    }
    return {
      t0ActiveLine: 0,
      t1ActiveLine: 0,
      sharedMem: [
        { label: 'head', val: 'C (0x3000)', tone: 'warn' },
        { label: 'B (0x2000)', val: 'FREED!', tone: 'danger' },
      ],
      t0Local: 'a = A, b = B (paused!)',
      t1Local: 'pop(A), pop(B), free(B)',
      hbOrRfNote: 'Checker preempts T0 right before CAS; T1 pops A & B and frees B',
      exploredCount: isDpor ? 2 : 12,
      prunedCount: isDpor ? 16 : 0,
      totalSpace,
      outcome: 'pending',
      bannerTone: 'lab-banner--warn',
      explanation:
        'Checker injects preemption right before T0’s CAS(&head, A, B). T1 pops A, pops B, and calls free(B) (0x2000) while T0 still holds b = 0x2000!',
    };
  }
  if (step === 3) {
    if (isStress) {
      return {
        t0ActiveLine: 1,
        t1ActiveLine: 1,
        sharedMem: [
          { label: 'head', val: 'A (0x1000)', tone: 'ok' },
          { label: 'A.next', val: 'C (0x3000)', tone: 'ok' },
        ],
        t0Local: 'done',
        t1Local: 'pop(B); push(A)',
        hbOrRfNote: 'Serial execution leaves valid stack A → C',
        exploredCount: 1,
        prunedCount: 0,
        totalSpace,
        outcome: 'pending',
        bannerTone: '',
        explanation:
          'T1 runs cleanly after T0 finished: pops B and pushes recycled A → C. Stack invariant stays intact.',
      };
    }
    return {
      t0ActiveLine: 0,
      t1ActiveLine: 1,
      sharedMem: [
        { label: 'head', val: 'A (0x1000 RECYCLED)', tone: 'warn' },
        { label: 'A.next', val: 'C (0x3000)', tone: 'warn' },
      ],
      t0Local: 'a = 0x1000, b = 0x2000',
      t1Local: 'push(0x1000) done',
      hbOrRfNote: 'T1 recycles address 0x1000 (ABA!): head == 0x1000 again!',
      exploredCount: isDpor ? 3 : 18,
      prunedCount: isDpor ? 17 : 0,
      totalSpace,
      outcome: 'pending',
      bannerTone: 'lab-banner--danger',
      explanation:
        'Allocator (jemalloc tcache) hands 0x1000 back to T1 for a new node, and T1 pushes 0x1000 onto head. T0 wakes up and checks head == 0x1000 — bit-for-bit identical!',
    };
  }
  // step === 4
  if (isStress) {
    return {
      t0ActiveLine: 1,
      t1ActiveLine: 1,
      sharedMem: [
        { label: 'head', val: 'A (0x1000)', tone: 'ok' },
        { label: 'A.next', val: 'C (0x3000)', tone: 'ok' },
      ],
      t0Local: 'done',
      t1Local: 'done',
      hbOrRfNote: 'Stress test passed — ABA window never hit!',
      exploredCount: 1,
      prunedCount: 0,
      totalSpace,
      outcome: 'missed',
      bannerTone: 'lab-banner--warn',
      explanation:
        'FALSE NEGATIVE: Random Stress misses the 1-instruction pre-CAS window and ships an ABA/Use-After-Free memory corruption bug to production.',
    };
  }
  return {
    t0ActiveLine: 1,
    t1ActiveLine: 1,
    sharedMem: [
      { label: 'head', val: 'B (0x2000 FREED!)', tone: 'danger' },
      { label: 'C (0x3000)', val: 'LOST + UAF!', tone: 'danger' },
    ],
    t0Local: 'CAS(0x1000 → 0x2000) SUCCEEDED!',
    t1Local: 'done',
    hbOrRfNote: 'ABA + Use-After-Free CAUGHT! head now points to freed 0x2000!',
    exploredCount: isDpor ? 3 : 20,
    prunedCount: isDpor ? 17 : 0,
    totalSpace,
    outcome: 'caught',
    bannerTone: 'lab-banner--danger',
    explanation: isDpor
      ? 'BUG CAUGHT in 3 DPOR equivalence classes (17 redundant interleavings pruned): T0’s CAS succeeds on recycled 0x1000 and re-links freed B (0x2000) as head!'
      : 'BUG CAUGHT after exploring 20 full interleavings: T0’s CAS corrupts head to freed memory 0x2000.',
  };
}

export function ConcurrencyModelCheckLab() {
  const { reducedMotion } = useSlidePlayback();
  const [preset, setPreset] = useState<PresetId>('relaxed-mp');
  const [engine, setEngine] = useState<EngineId>('dpor-c11');
  const [mpOrder, setMpOrder] = useState<MpOrder>('relaxed');
  const [step, setStep] = useState<number>(0); // Initialize at Step 0 for POE!

  const containerRef = useRef<HTMLDivElement>(null);
  const frame = buildFrame(preset, engine, mpOrder, step);
  const meta = PRESETS[preset];

  const selectPreset = (next: PresetId) => {
    setPreset(next);
    setStep(0);
  };

  const selectEngine = (next: EngineId) => {
    setEngine(next);
    setStep(0);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.mc-animate-pulse',
        { scale: 0.96, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, preset, engine, mpOrder, reducedMotion] }
  );

  const toneColor = (t?: 'ok' | 'warn' | 'danger' | 'accent') =>
    t === 'danger'
      ? 'var(--danger)'
      : t === 'warn'
      ? 'var(--warn)'
      : t === 'ok'
      ? 'var(--ok)'
      : 'var(--accent)';

  const toneBg = (t?: 'ok' | 'warn' | 'danger' | 'accent') =>
    t === 'danger'
      ? 'var(--danger-soft)'
      : t === 'warn'
      ? 'var(--warn-soft)'
      : t === 'ok'
      ? 'var(--ok-soft)'
      : 'var(--accent-soft)';

  return (
    <CustomLab
      title="Interactive Concurrency Model Checker (Stress vs. SC vs. DPOR/loom)"
      badge="Step-by-Step Verification Explorer"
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
            onClick={() => setStep(0)}
            title="Reset to Step 0 (Predict)"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        {/* Controls Row: Scenario + Engine + Optional Memory Order */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="group" aria-label="Concurrency Bug Scenario">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${preset === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {PRESETS[id].label}
              </button>
            ))}
          </div>

          <div className="prim-controls" role="group" aria-label="Verification Engine">
            {ENGINES.map((eng) => (
              <button
                key={eng.id}
                type="button"
                className={`step-btn ${engine === eng.id ? 'active' : ''}`}
                onClick={() => selectEngine(eng.id)}
              >
                {eng.id === 'dpor-c11' ? <GitBranch size={13} /> : <Cpu size={13} />}
                {eng.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step Pills + MP Ordering Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.45rem',
          }}
        >
          <div className="step-pills" role="tablist" aria-label="Trace Steps">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                role="tab"
                aria-selected={step === idx}
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>

          {preset === 'relaxed-mp' && (
            <div className="prim-controls" role="group" aria-label="Flag Memory Ordering">
              <button
                type="button"
                className={`step-btn ${mpOrder === 'relaxed' ? 'danger-active' : ''}`}
                onClick={() => {
                  setMpOrder('relaxed');
                  setStep(0);
                }}
              >
                ORD = Relaxed (Buggy)
              </button>
              <button
                type="button"
                className={`step-btn ${mpOrder === 'acq_rel' ? 'active' : ''}`}
                onClick={() => {
                  setMpOrder('acq_rel');
                  setStep(0);
                }}
              >
                ORD = Release/Acquire (Fixed)
              </button>
            </div>
          )}
        </div>

        {/* Main 3-Column Execution Stage */}
        <div className="lab-grid-3" style={{ gap: '0.65rem' }}>
          {/* Thread 0 */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
            <div className="kv-row" style={{ marginBottom: '0.35rem', alignItems: 'center' }}>
              <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                Thread 0 (T0)
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {frame.t0Local}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              {meta.t0Code.map((line, i) => {
                const active = frame.t0ActiveLine === i;
                const display =
                  preset === 'relaxed-mp'
                    ? line.replace('ORD', mpOrder === 'relaxed' ? 'Relaxed' : 'Release')
                    : line;
                return (
                  <div
                    key={line}
                    className={`mono ${active ? 'mc-animate-pulse' : ''}`}
                    style={{
                      fontSize: '0.76rem',
                      padding: '0.32rem 0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                      background: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      color: active ? 'var(--text)' : 'var(--text-muted)',
                      fontWeight: active ? 700 : 500,
                    }}
                  >
                    {i + 1}. {display}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shared Memory & C11 Graph */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
              Shared Memory &amp; C11 State
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {frame.sharedMem.map((cell) => (
                <div
                  key={cell.label}
                  className="kv-row mc-animate-pulse"
                  style={{
                    padding: '0.3rem 0.5rem',
                    borderRadius: 'var(--radius-xs)',
                    background: toneBg(cell.tone),
                    border: `1px solid ${toneColor(cell.tone)}`,
                    alignItems: 'center',
                  }}
                >
                  <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                    {cell.label}
                  </span>
                  <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: toneColor(cell.tone) }}>
                    {cell.val}
                  </span>
                </div>
              ))}
              <div
                style={{
                  fontSize: '0.74rem',
                  color: 'var(--text-secondary)',
                  padding: '0.25rem 0.35rem',
                  background: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-xs)',
                }}
              >
                {frame.hbOrRfNote}
              </div>
            </div>
          </div>

          {/* Thread 1 */}
          <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
            <div className="kv-row" style={{ marginBottom: '0.35rem', alignItems: 'center' }}>
              <span className="panel-box-title" style={{ margin: 0, color: 'var(--purple)' }}>
                Thread 1 (T1)
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {frame.t1Local}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              {meta.t1Code.map((line, i) => {
                const active = frame.t1ActiveLine === i;
                const display =
                  preset === 'relaxed-mp'
                    ? line.replace('ORD', mpOrder === 'relaxed' ? 'Relaxed' : 'Acquire')
                    : line;
                return (
                  <div
                    key={line}
                    className={`mono ${active ? 'mc-animate-pulse' : ''}`}
                    style={{
                      fontSize: '0.76rem',
                      padding: '0.32rem 0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${active ? 'var(--purple)' : 'var(--border)'}`,
                      background: active ? 'var(--purple-soft)' : 'var(--bg-subtle)',
                      color: active ? 'var(--text)' : 'var(--text-muted)',
                      fontWeight: active ? 700 : 500,
                    }}
                  >
                    {i + 1}. {display}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Status Banner */}
        <div className={`lab-banner ${frame.bannerTone}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.83rem' }}>
            {frame.outcome === 'caught' ? (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : frame.outcome === 'missed' ? (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : frame.outcome === 'verified' ? (
              <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : frame.bannerTone === 'lab-banner--ok' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{frame.explanation}</span>
          </div>
        </div>

        {/* Search-Tree Accounting Strip */}
        <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
          <div className="lab-grid-4" style={{ gap: '0.5rem', fontSize: '0.79rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>State space:</span>
              <strong className="mono">{frame.totalSpace}</strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Explored:</span>
              <strong className="mono" style={{ color: 'var(--accent)' }}>
                {frame.exploredCount} paths
              </strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>DPOR pruned:</span>
              <strong className="mono" style={{ color: 'var(--ok)' }}>
                {frame.prunedCount} equiv.
              </strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Result:</span>
              <strong
                className="mono"
                style={{
                  color:
                    frame.outcome === 'caught'
                      ? 'var(--danger)'
                      : frame.outcome === 'missed'
                      ? 'var(--warn)'
                      : frame.outcome === 'verified'
                      ? 'var(--ok)'
                      : 'var(--text)',
                }}
              >
                {frame.outcome === 'caught'
                  ? 'BUG CAUGHT'
                  : frame.outcome === 'missed'
                  ? 'FALSE NEGATIVE'
                  : frame.outcome === 'verified'
                  ? 'VERIFIED SAFE'
                  : 'TRACING…'}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
