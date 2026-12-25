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
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ModeId = 'raw-cas' | 'tagged-cas' | 'hazard-ptr' | 'ebr';

interface ModeMeta {
  id: ModeId;
  short: string;
  title: string;
  readCost: string;
  reclaimBound: string;
}

const MODES: Record<ModeId, ModeMeta> = {
  'raw-cas': {
    id: 'raw-cas',
    short: 'Untagged CAS (Buggy)',
    title: 'Raw 64-bit CAS + free()',
    readCost: '1 CAS (no fences)',
    reclaimBound: 'UNSAFE (ABA + UAF)',
  },
  'tagged-cas': {
    id: 'tagged-cas',
    short: 'Tagged DWCAS (Partial)',
    title: '128-bit {ptr, tag} + free()',
    readCost: '128-bit CAS',
    reclaimBound: 'Stops ABA, UAF remains',
  },
  'hazard-ptr': {
    id: 'hazard-ptr',
    short: 'Hazard Pointers (Safe)',
    title: 'Hazard Pointers (C++26)',
    readCost: 'store + seq_cst fence',
    reclaimBound: 'Bounded O(T·K) garbage',
  },
  ebr: {
    id: 'ebr',
    short: 'Epoch SMR (EBR)',
    title: '3-Epoch EBR (crossbeam)',
    readCost: 'pin() at entry, 0/node',
    reclaimBound: 'Unbounded if thread stalls',
  },
};

const STEP_LABELS = [
  '1. Initial Stack',
  '2. T1 Reads & Pauses',
  '3. T2 Pops A & B',
  '4. T2 Pushes D',
  '5. T1 Resumes CAS',
  '6. Final Heap State',
] as const;

type SlotState = 'live' | 'pinned' | 'deferred' | 'freed' | 'reused' | 'corrupt';

interface HeapSlot {
  addr: string;
  label: string;
  next: string;
  state: SlotState;
}

interface SimSnapshot {
  topAddr: string;
  topTag: number;
  t1Observed: string;
  t1Next: string;
  t1Status: string;
  hpSlot: string;
  ebrGlobal: number;
  ebrT1Epoch: string;
  retiredQueue: string;
  slots: HeapSlot[];
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
  explanation: string;
  outcomeBadge: string;
}

function computeSnapshot(mode: ModeId, step: number, allowReuse: boolean): SimSnapshot {
  const isTagged = mode === 'tagged-cas';
  const isHp = mode === 'hazard-ptr';
  const isEbr = mode === 'ebr';
  const tagSuffix = (t: number) => (isTagged ? ` [tag=${t}]` : '');

  if (step === 0) {
    return {
      topAddr: '0x1000',
      topTag: 0,
      t1Observed: 'idle',
      t1Next: '—',
      t1Status: 'Ready to call pop()',
      hpSlot: isHp ? 'NULL' : 'N/A',
      ebrGlobal: 1,
      ebrT1Epoch: isEbr ? 'unpinned' : 'N/A',
      retiredQueue: '[]',
      slots: [
        { addr: '0x1000', label: 'Node A', next: '0x2000', state: 'live' },
        { addr: '0x2000', label: 'Node B', next: '0x3000', state: 'live' },
        { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
        { addr: '0x4000', label: '(unallocated)', next: '—', state: 'deferred' },
      ],
      bannerTone: '',
      explanation: `Predict (Step 0): Initial stack is A (0x1000) → B (0x2000) → C (0x3000). Before advancing, predict what happens when T1 pauses mid-pop() holding 0x1000 while T2 pops A & B and pushes D under ${MODES[mode].short}${mode === 'raw-cas' || mode === 'tagged-cas' ? ` (LIFO reuse ${allowReuse ? 'ON' : 'OFF'})` : ''}: will T1's CAS succeed, fail, or dereference freed memory? Click Next to observe.`,
      outcomeBadge: 'Predict → Observe',
    };
  }

  if (step === 1) {
    return {
      topAddr: '0x1000',
      topTag: 0,
      t1Observed: `0x1000${tagSuffix(0)}`,
      t1Next: '0x2000',
      t1Status: isHp
        ? 'HP[T1]=0x1000 + seq_cst fence; PREEMPTED before CAS'
        : isEbr
        ? 'pin(epoch=1), read next=0x2000; PREEMPTED before CAS'
        : 'Read old_head=0x1000, next=0x2000; PREEMPTED before CAS',
      hpSlot: isHp ? '0x1000 (pins A)' : 'N/A',
      ebrGlobal: 1,
      ebrT1Epoch: isEbr ? 'pinned @ e=1' : 'N/A',
      retiredQueue: '[]',
      slots: [
        { addr: '0x1000', label: 'Node A', next: '0x2000', state: isHp || isEbr ? 'pinned' : 'live' },
        { addr: '0x2000', label: 'Node B', next: '0x3000', state: 'live' },
        { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
        { addr: '0x4000', label: '(unallocated)', next: '—', state: 'deferred' },
      ],
      bannerTone: 'lab-banner--warn',
      explanation: isHp
        ? 'T1 publishes HP[T1] = 0x1000, executes a seq_cst store-load fence, re-validates Top == 0x1000, reads A.next = 0x2000, and is then preempted right before CAS(&Top, 0x1000, 0x2000).'
        : isEbr
        ? 'T1 calls pin(), snapping local_epoch = 1, reads Top = 0x1000 and A.next = 0x2000 with zero per-node fences, then gets preempted before CAS.'
        : 'T1 reads Top = 0x1000 and dereferences A.next = 0x2000, then gets preempted by the scheduler right before executing CAS(&Top, 0x1000, 0x2000).',
      outcomeBadge: 'T1 preempted',
    };
  }

  if (step === 2) {
    return {
      topAddr: '0x3000',
      topTag: 2,
      t1Observed: `0x1000${tagSuffix(0)}`,
      t1Next: '0x2000',
      t1Status: 'Paused (still holding old_head=0x1000, next=0x2000)',
      hpSlot: isHp ? '0x1000 (pins A)' : 'N/A',
      ebrGlobal: 1,
      ebrT1Epoch: isEbr ? 'pinned @ e=1 (blocks advance)' : 'N/A',
      retiredQueue: isHp ? '[A (pinned!)]' : isEbr ? '[A@e1, B@e1]' : '[] (freed immediately)',
      slots: [
        {
          addr: '0x1000',
          label: isHp ? 'Node A (retired)' : isEbr ? 'Node A (e=1)' : 'FREED (tcache)',
          next: '0x2000',
          state: isHp ? 'pinned' : isEbr ? 'deferred' : 'freed',
        },
        {
          addr: '0x2000',
          label: isEbr ? 'Node B (e=1)' : 'FREED (heap)',
          next: '0x3000',
          state: isEbr ? 'deferred' : 'freed',
        },
        { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
        { addr: '0x4000', label: '(unallocated)', next: '—', state: 'deferred' },
      ],
      bannerTone: isHp || isEbr ? '' : 'lab-banner--warn',
      explanation: isHp
        ? 'T2 pops A and B (Top → 0x3000). T2 scans all HP[] slots: B (0x2000) is unpinned and freed, but HP[T1] == 0x1000 blocks freeing A—so 0x1000 CANNOT be reallocated!'
        : isEbr
        ? 'T2 pops A and B and appends both to garbage[epoch=1]. Because T1 is still pinned in epoch 1, EBR cannot advance past epoch 2 to free them yet.'
        : 'T2 pops A (0x1000) and B (0x2000) and immediately calls free(A) and free(B). Top is now C (0x3000, tag=2). Notice 0x1000 sits at the top of T2’s allocator thread-local free list!',
      outcomeBadge: isHp || isEbr ? 'A protected from reuse' : 'A & B freed',
    };
  }

  if (step === 3) {
    const reused0x1000 = (mode === 'raw-cas' || mode === 'tagged-cas') && allowReuse;
    return {
      topAddr: reused0x1000 ? '0x1000' : '0x4000',
      topTag: 3,
      t1Observed: `0x1000${tagSuffix(0)}`,
      t1Next: '0x2000',
      t1Status: 'Paused (waiting to run CAS)',
      hpSlot: isHp ? '0x1000 (pins A)' : 'N/A',
      ebrGlobal: 1,
      ebrT1Epoch: isEbr ? 'pinned @ e=1' : 'N/A',
      retiredQueue: isHp ? '[A (pinned!)]' : isEbr ? '[A@e1, B@e1]' : '[]',
      slots: [
        reused0x1000
          ? { addr: '0x1000', label: 'Node D (NEW!)', next: '0x3000', state: 'reused' }
          : {
              addr: '0x1000',
              label: isHp ? 'Node A (pinned)' : isEbr ? 'Node A (e=1)' : 'FREED',
              next: '0x2000',
              state: isHp ? 'pinned' : isEbr ? 'deferred' : 'freed',
            },
        {
          addr: '0x2000',
          label: isEbr ? 'Node B (e=1)' : 'FREED',
          next: '0x3000',
          state: isEbr ? 'deferred' : 'freed',
        },
        { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
        reused0x1000
          ? { addr: '0x4000', label: '(unallocated)', next: '—', state: 'deferred' }
          : { addr: '0x4000', label: 'Node D (NEW!)', next: '0x3000', state: 'live' },
      ],
      bannerTone: reused0x1000 && mode === 'raw-cas' ? 'lab-banner--danger' : '',
      explanation: reused0x1000
        ? `T2 allocates Node D, and the thread-local allocator reuses 0x1000! T2 pushes D → C (0x3000). Top holds 0x1000${tagSuffix(3)} again—the exact address T1 cached!`
        : isHp || isEbr
        ? 'T2 allocates Node D. Because 0x1000 is still quarantined by SMR, the allocator must return a fresh block 0x4000. Top becomes 0x4000 → C (0x3000).'
        : 'Reuse is toggled OFF: the allocator hands Node D a fresh address 0x4000 instead of 0x1000. Top becomes 0x4000 → C (0x3000).',
      outcomeBadge: reused0x1000 ? '0x1000 REUSED!' : 'Fresh 0x4000 allocated',
    };
  }

  if (step === 4) {
    const reused0x1000 = (mode === 'raw-cas' || mode === 'tagged-cas') && allowReuse;
    if (mode === 'raw-cas' && reused0x1000) {
      return {
        topAddr: '0x2000',
        topTag: 4,
        t1Observed: '0x1000',
        t1Next: '0x2000',
        t1Status: 'CAS(&Top, 0x1000, 0x2000) SUCCEEDED! (False Match!)',
        hpSlot: 'N/A',
        ebrGlobal: 1,
        ebrT1Epoch: 'N/A',
        retiredQueue: '[]',
        slots: [
          { addr: '0x1000', label: 'Node D (ORPHANED)', next: '0x3000', state: 'corrupt' },
          { addr: '0x2000', label: 'FREED B (TOP!)', next: '0x3000', state: 'corrupt' },
          { addr: '0x3000', label: 'Node C (lost)', next: 'NULL', state: 'live' },
          { addr: '0x4000', label: '(unallocated)', next: '—', state: 'deferred' },
        ],
        bannerTone: 'lab-banner--danger',
        explanation:
          'ABA CORRUPTION! T1 resumes and runs CAS(&Top, 0x1000, 0x2000). Because Top equals 0x1000 again, CAS succeeds and swings Top to FREED 0x2000—corrupting the stack and leaking D & C!',
        outcomeBadge: 'STACK CORRUPTED!',
      };
    }

    if (mode === 'tagged-cas' && reused0x1000) {
      return {
        topAddr: '0x1000',
        topTag: 3,
        t1Observed: '0x1000 [tag=0]',
        t1Next: '0x2000',
        t1Status: 'DWCAS expected {0x1000, 0} vs {0x1000, 3} → FAILED (retried)',
        hpSlot: 'N/A',
        ebrGlobal: 1,
        ebrT1Epoch: 'N/A',
        retiredQueue: '[]',
        slots: [
          { addr: '0x1000', label: 'Node D', next: '0x3000', state: 'reused' },
          { addr: '0x2000', label: 'FREED', next: '0x3000', state: 'freed' },
          { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
          { addr: '0x4000', label: '(unallocated)', next: '—', state: 'deferred' },
        ],
        bannerTone: 'lab-banner--warn',
        explanation:
          'DWCAS catches ABA because tag 3 ≠ 0, so T1 retries and pops D cleanly. WARNING: Tagged CAS does NOT stop Use-After-Free if T1 had paused BEFORE reading A->next while T2 freed A!',
        outcomeBadge: 'ABA caught; UAF hazard open',
      };
    }

    return {
      topAddr: '0x4000',
      topTag: 3,
      t1Observed: `0x1000${tagSuffix(0)}`,
      t1Next: '0x2000',
      t1Status: 'CAS(&Top, 0x1000, 0x2000) FAILED (Top=0x4000) → Safe retry!',
      hpSlot: isHp ? '0x1000 → cleared on retry' : 'N/A',
      ebrGlobal: 1,
      ebrT1Epoch: isEbr ? 'pinned @ e=1 (retrying)' : 'N/A',
      retiredQueue: isHp ? '[A (pinned)]' : isEbr ? '[A@e1, B@e1]' : '[]',
      slots: [
        {
          addr: '0x1000',
          label: isHp ? 'Node A (pinned)' : isEbr ? 'Node A (e=1)' : 'FREED',
          next: '0x2000',
          state: isHp ? 'pinned' : isEbr ? 'deferred' : 'freed',
        },
        {
          addr: '0x2000',
          label: isEbr ? 'Node B (e=1)' : 'FREED',
          next: '0x3000',
          state: isEbr ? 'deferred' : 'freed',
        },
        { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
        { addr: '0x4000', label: 'Node D', next: '0x3000', state: 'live' },
      ],
      bannerTone: mode === 'raw-cas' ? 'lab-banner--warn' : 'lab-banner--ok',
      explanation:
        mode === 'raw-cas'
          ? 'CAS failed because Top=0x4000 ≠ 0x1000, so ABA was dodged here—yet without SMR, any free() between T1’s load of Top and A->next still causes Use-After-Free!'
          : isHp
          ? 'CAS fails cleanly (0x4000 ≠ 0x1000). Because HP[T1] blocked freeing 0x1000, Hazard Pointers eliminate BOTH Use-After-Free AND pointer-reuse ABA simultaneously!'
          : 'CAS fails cleanly (0x4000 ≠ 0x1000). EBR keeps 0x1000 quarantined while T1 is pinned, preventing both UAF and ABA without per-node fences!',
      outcomeBadge: mode === 'raw-cas' ? 'CAS retry (UAF still open)' : 'Safe CAS failure + retry',
    };
  }

  // Step 5: Final Heap State
  const reused0x1000 = (mode === 'raw-cas' || mode === 'tagged-cas') && allowReuse;
  if (mode === 'raw-cas' && reused0x1000) {
    return {
      topAddr: '0x2000',
      topTag: 4,
      t1Observed: 'returned A (bogus)',
      t1Next: '—',
      t1Status: 'Next pop() dereferences freed 0x2000 → UAF / SIGSEGV!',
      hpSlot: 'N/A',
      ebrGlobal: 1,
      ebrT1Epoch: 'N/A',
      retiredQueue: '[]',
      slots: [
        { addr: '0x1000', label: 'Node D (LEAKED)', next: '0x3000', state: 'corrupt' },
        { addr: '0x2000', label: 'FREED B (DANGLING)', next: '0x3000', state: 'corrupt' },
        { addr: '0x3000', label: 'Node C (LEAKED)', next: 'NULL', state: 'live' },
        { addr: '0x4000', label: '(unallocated)', next: '—', state: 'deferred' },
      ],
      bannerTone: 'lab-banner--danger',
      explanation:
        'Final state: Top points to freed 0x2000. Nodes D and C are permanently leaked, and the next caller reading Top->next dereferences unowned heap memory.',
      outcomeBadge: 'Silent data loss + UAF',
    };
  }

  if (mode === 'tagged-cas') {
    return {
      topAddr: '0x3000',
      topTag: 4,
      t1Observed: 'retried → popped D',
      t1Next: '—',
      t1Status: 'Stack intact, but read-side dereference had no UAF guard',
      hpSlot: 'N/A',
      ebrGlobal: 1,
      ebrT1Epoch: 'N/A',
      retiredQueue: '[]',
      slots: [
        { addr: '0x1000', label: 'FREED', next: '—', state: 'freed' },
        { addr: '0x2000', label: 'FREED', next: '—', state: 'freed' },
        { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
        { addr: '0x4000', label: allowReuse ? '(unallocated)' : 'FREED', next: '—', state: allowReuse ? 'deferred' : 'freed' },
      ],
      bannerTone: 'lab-banner--warn',
      explanation:
        'T1 retried and popped D, leaving Top → C (0x3000). DWCAS protects against ABA version aliasing, but still requires SMR (HP/EBR) or type-stable pools so free() never unmaps a node under a concurrent reader.',
      outcomeBadge: 'Stack intact · Needs SMR',
    };
  }

  if (mode === 'raw-cas') {
    return {
      topAddr: '0x3000',
      topTag: 4,
      t1Observed: 'retried → popped D',
      t1Next: '—',
      t1Status: 'Got lucky on 0x4000, but vulnerable to reuse + UAF',
      hpSlot: 'N/A',
      ebrGlobal: 1,
      ebrT1Epoch: 'N/A',
      retiredQueue: '[]',
      slots: [
        { addr: '0x1000', label: 'FREED', next: '—', state: 'freed' },
        { addr: '0x2000', label: 'FREED', next: '—', state: 'freed' },
        { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
        { addr: '0x4000', label: 'FREED', next: '—', state: 'freed' },
      ],
      bannerTone: 'lab-banner--warn',
      explanation:
        'Without allocator reuse T1 survived this single run, but any LIFO allocator (jemalloc/tcache) will eventually hand back 0x1000 and trigger ABA corruption.',
      outcomeBadge: 'Fragile (no reuse)',
    };
  }

  return {
    topAddr: '0x3000',
    topTag: 4,
    t1Observed: 'retried → popped D (0x4000)',
    t1Next: '—',
    t1Status: isHp
      ? 'T1 cleared HP[T1]; A (0x1000) & D (0x4000) safely freed!'
      : 'T1 called unpin(); global_epoch 1 → 3 reclaims A & B safely!',
    hpSlot: isHp ? 'NULL (released)' : 'N/A',
    ebrGlobal: 3,
    ebrT1Epoch: isEbr ? 'unpinned (epoch advanced)' : 'N/A',
    retiredQueue: '[] (reclaimed safely!)',
    slots: [
      { addr: '0x1000', label: 'Safely Freed', next: '—', state: 'freed' },
      { addr: '0x2000', label: 'Safely Freed', next: '—', state: 'freed' },
      { addr: '0x3000', label: 'Node C', next: 'NULL', state: 'live' },
      { addr: '0x4000', label: 'Safely Freed', next: '—', state: 'freed' },
    ],
    bannerTone: 'lab-banner--ok',
    explanation: isHp
      ? 'T1 retried, popped D (0x4000), and cleared HP[T1]. Subsequent retire scans see zero hazard pins on A and D and reclaim them—with O(T·K) bounded garbage!'
      : 'T1 retried, popped D (0x4000), and unpinned. Now all threads are past epoch 1, so EBR advances global_epoch across 2 epochs and bulk-frees garbage[1]!',
    outcomeBadge: 'Linearizable & memory-safe',
  };
}

function slotColors(state: SlotState) {
  switch (state) {
    case 'live':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    case 'pinned':
      return { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' };
    case 'deferred':
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-muted)' };
    case 'freed':
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border)', text: 'var(--text-faint)' };
    case 'reused':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'corrupt':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
  }
}

export function AbaAndReclamationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<ModeId>('raw-cas');
  const [step, setStep] = useState<number>(0);
  const [allowReuse, setAllowReuse] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const snap = computeSnapshot(mode, step, allowReuse);
  const meta = MODES[mode];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.aba-slot-card',
        { scale: 0.96, opacity: 0.72 },
        { scale: 1, opacity: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, step, allowReuse, reducedMotion] }
  );

  const selectMode = (nextMode: ModeId) => {
    setMode(nextMode);
    setStep(0);
  };

  return (
    <CustomLab
      title="Interactive ABA & Safe Memory Reclamation (SMR) Simulator"
      badge="Treiber Stack · DWCAS · HP · EBR"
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
            title="Reset simulation to Step 1"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Mode pills + allocator reuse toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="group" aria-label="Reclamation Strategy">
            {(Object.keys(MODES) as ModeId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${mode === id ? 'active' : ''}`}
                onClick={() => selectMode(id)}
              >
                {MODES[id].short}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`step-btn ${allowReuse ? 'active' : ''}`}
            disabled={mode === 'hazard-ptr' || mode === 'ebr'}
            onClick={() => {
              setAllowReuse((v) => !v);
              setStep(0);
            }}
            title="Toggle whether jemalloc/tcache LIFO reuse returns freed address 0x1000"
          >
            <Cpu size={13} />
            {mode === 'hazard-ptr' || mode === 'ebr'
              ? 'Reuse 0x1000: Blocked by SMR'
              : `Allocator LIFO Reuse 0x1000: ${allowReuse ? 'ON' : 'OFF'}`}
          </button>
        </div>

        {/* Step selector pills */}
        <div className="step-pills" role="tablist" aria-label="Interleaving Steps">
          {STEP_LABELS.map((label, idx) => (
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

        {/* Visual Memory + Thread State SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem', background: 'var(--bg-subtle)' }}>
          <svg
            viewBox="0 0 880 218"
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 218 }}
            role="img"
            aria-label="Treiber stack top pointer, Thread 1 local registers, SMR state, and 4 heap slots across interleaving steps"
          >
            {/* Top-left: Stack Head + T1 Registers */}
            <rect x="10" y="10" width="295" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
            <text x="22" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
              Shared Stack Head (Top)
            </text>
            <text x="22" y="51" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill={snap.bannerTone === 'lab-banner--danger' ? 'var(--danger)' : 'var(--text)'}>
              Top = {snap.topAddr}
              {mode === 'tagged-cas' ? ` [tag=${snap.topTag}]` : ''}
            </text>
            <text x="22" y="72" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Mode: {meta.title}
            </text>
            <rect x="22" y="80" width="160" height="16" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="102" y="91.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {snap.outcomeBadge}
            </text>

            {/* Top-middle: T1 Local State */}
            <rect x="318" y="10" width="292" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
            <text x="330" y="29" fontSize="11" fontWeight="700" fill="var(--purple)">
              Thread T1 (Preempted Reader)
            </text>
            <text x="330" y="48" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
              old_head = {snap.t1Observed} · next = {snap.t1Next}
            </text>
            <text x="330" y="66" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {snap.t1Status.slice(0, 48)}
            </text>
            <text x="330" y="82" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {snap.t1Status.length > 48 ? snap.t1Status.slice(48) : 'Linearization point: CAS(&Top, old_head, next)'}
            </text>

            {/* Top-right: SMR Metadata */}
            <rect x="622" y="10" width="248" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
            <text x="634" y="29" fontSize="11" fontWeight="700" fill="var(--teal)">
              Reclamation / SMR Metadata
            </text>
            <text x="634" y="48" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
              HP[T1]: {snap.hpSlot}
            </text>
            <text x="634" y="66" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
              EBR: global={snap.ebrGlobal} · T1={snap.ebrT1Epoch}
            </text>
            <text x="634" y="84" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Retired: {snap.retiredQueue}
            </text>

            {/* Bottom: 4 Heap Address Slots */}
            <text x="12" y="122" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              HEAP SLOTS (Allocator Address Space)
            </text>
            {snap.slots.map((slot, i) => {
              const c = slotColors(slot.state);
              const x = 10 + i * 218;
              const isTop = snap.topAddr === slot.addr;
              return (
                <g key={slot.addr} className="aba-slot-card" transform={`translate(${x}, 130)`}>
                  <rect
                    x="0"
                    y="0"
                    width="206"
                    height="78"
                    rx="8"
                    fill={c.fill}
                    stroke={c.stroke}
                    strokeWidth={isTop ? '2.4' : '1.4'}
                    strokeDasharray={slot.state === 'freed' ? '4 3' : undefined}
                  />
                  <text x="12" y="20" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.text}>
                    {slot.addr}
                  </text>
                  {isTop && (
                    <g>
                      <rect x="130" y="7" width="64" height="16" rx="8" fill="var(--bg-elevated)" stroke={c.stroke} />
                      <text x="162" y="18" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={c.text}>
                        ← TOP
                      </text>
                    </g>
                  )}
                  <text x="12" y="42" fontSize="11" fontWeight="650" fill="var(--text)">
                    {slot.label}
                  </text>
                  <text x="12" y="61" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    next = {slot.next}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Status Banner */}
        <div className={`lab-banner ${snap.bannerTone}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {snap.bannerTone === 'lab-banner--danger' ? (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : snap.bannerTone === 'lab-banner--warn' ? (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : snap.bannerTone === 'lab-banner--ok' ? (
              <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{snap.explanation}</span>
          </div>
        </div>

        {/* Compact Telemetry Strip */}
        <div className="lab-grid-3">
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Read-Side Cost</div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 650, color: 'var(--text)' }}>
              {meta.readCost}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Garbage Bound</div>
            <div
              className="mono"
              style={{
                fontSize: '0.82rem',
                fontWeight: 650,
                color: mode === 'hazard-ptr' ? 'var(--ok)' : mode === 'ebr' ? 'var(--warn)' : 'var(--danger)',
              }}
            >
              {meta.reclaimBound}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Safety Guarantee</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 650 }}>
              {mode === 'hazard-ptr' || mode === 'ebr' ? (
                <>
                  <CheckCircle2 size={14} style={{ color: 'var(--ok)' }} />
                  <span style={{ color: 'var(--ok)' }}>Prevents UAF + ABA</span>
                </>
              ) : mode === 'tagged-cas' ? (
                <span style={{ color: 'var(--warn)' }}>Prevents ABA only (UAF unsafe)</span>
              ) : (
                <span style={{ color: 'var(--danger)' }}>Corrupts on reuse + UAF</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
