import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  HardDrive,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'nvic' | 'spsc' | 'dcache';

/* ──────────────────────────────────────────────────────────────────────────
 * TAB 1: NVIC Preemption, Tail-Chaining & Late Arrival
 * ────────────────────────────────────────────────────────────────────────── */

type NvicScenario = 'idle' | 'low_only' | 'late_arrival' | 'tail_chain';

interface TimelineSegment {
  label: string;
  sublabel: string;
  start: number;
  duration: number;
  tone: 'thread' | 'stack' | 'isrLow' | 'isrHigh' | 'tail' | 'unstack' | 'naive';
}

const NVIC_SCENARIOS: Record<
  NvicScenario,
  {
    title: string;
    bannerTone: 'ok' | 'warn' | 'danger' | 'neutral';
    summary: string;
    actualCycles: number;
    naiveCycles: number;
    activeIrq: string;
    pendingIrq: string;
    stackedFrame: {
      present: boolean;
      owner: string;
      r0: string;
      pc: string;
      lr: string;
      xpsr: string;
    };
    actualSegs: TimelineSegment[];
    naiveSegs: TimelineSegment[];
  }
> = {
  idle: {
    title: 'Thread Mode Running',
    bannerTone: 'neutral',
    summary:
      'CPU is executing main loop code in Thread Mode (PSP/MSP). Trigger an IRQ scenario to compare hardware Tail-Chaining / Late Arrival against naive unstack + restack.',
    actualCycles: 0,
    naiveCycles: 0,
    activeIrq: 'None (Thread)',
    pendingIrq: 'None',
    stackedFrame: {
      present: false,
      owner: 'Unstacked',
      r0: 'live',
      pc: '0x0800_1240',
      lr: '0x0800_11FC',
      xpsr: '0x0100_0000',
    },
    actualSegs: [
      { label: 'Thread', sublabel: 'main()', start: 0, duration: 100, tone: 'thread' },
    ],
    naiveSegs: [
      { label: 'Thread', sublabel: 'main()', start: 0, duration: 100, tone: 'thread' },
    ],
  },
  low_only: {
    title: 'Single Low-Priority IRQ (IRQ1, Prio 3)',
    bannerTone: 'ok',
    summary:
      'On IRQ1 entry, NVIC hardware automatically stacks the 8-word caller-saved frame in 12 cycles (parallel with vector fetch), runs ISR1, then unstacks in 12 cycles to resume main().',
    actualCycles: 24,
    naiveCycles: 24,
    activeIrq: 'IRQ1 (Prio 3)',
    pendingIrq: 'None',
    stackedFrame: {
      present: true,
      owner: 'Saved Thread Context (8 words = 32 B)',
      r0: '0x0000_002A',
      pc: '0x0800_1244',
      lr: '0xFFFF_FFF9',
      xpsr: '0x0100_0001',
    },
    actualSegs: [
      { label: 'Thread', sublabel: 'main()', start: 0, duration: 12, tone: 'thread' },
      { label: 'Stack', sublabel: '12 cyc', start: 12, duration: 14, tone: 'stack' },
      { label: 'ISR1', sublabel: 'Low (P3)', start: 26, duration: 30, tone: 'isrLow' },
      { label: 'Unstack', sublabel: '12 cyc', start: 56, duration: 14, tone: 'unstack' },
      { label: 'Thread', sublabel: 'resume', start: 70, duration: 30, tone: 'thread' },
    ],
    naiveSegs: [
      { label: 'Thread', sublabel: 'main()', start: 0, duration: 12, tone: 'thread' },
      { label: 'Stack', sublabel: '12 cyc', start: 12, duration: 14, tone: 'stack' },
      { label: 'ISR1', sublabel: 'Low (P3)', start: 26, duration: 30, tone: 'isrLow' },
      { label: 'Unstack', sublabel: '12 cyc', start: 56, duration: 14, tone: 'unstack' },
      { label: 'Thread', sublabel: 'resume', start: 70, duration: 30, tone: 'thread' },
    ],
  },
  late_arrival: {
    title: 'Late Arrival Preemption (IRQ2 Prio 1 arrives during IRQ1 Stacking)',
    bannerTone: 'warn',
    summary:
      'While NVIC is midway through stacking for IRQ1 (Prio 3), urgent IRQ2 (Prio 1) asserts. Cortex-M keeps the SAME 12-cycle stacking in flight, redirects the vector fetch to ISR2 first, then tail-chains straight to ISR1 in 6 cycles — saving 18 cycles vs naive!',
    actualCycles: 30,
    naiveCycles: 48,
    activeIrq: 'IRQ2 (Prio 1) → tail IRQ1',
    pendingIrq: 'IRQ1 (Prio 3) queued',
    stackedFrame: {
      present: true,
      owner: 'Shared 1x Stack Frame (reused by ISR2 & ISR1)',
      r0: '0x0000_002A',
      pc: '0x0800_1244',
      lr: '0xFFFF_FFF9',
      xpsr: '0x0100_0002',
    },
    actualSegs: [
      { label: 'Thread', sublabel: 'main', start: 0, duration: 8, tone: 'thread' },
      { label: 'Stack', sublabel: '12 cyc', start: 8, duration: 12, tone: 'stack' },
      { label: 'ISR2', sublabel: 'Late P1', start: 20, duration: 22, tone: 'isrHigh' },
      { label: 'Tail', sublabel: '6 cyc', start: 42, duration: 8, tone: 'tail' },
      { label: 'ISR1', sublabel: 'Prio 3', start: 50, duration: 22, tone: 'isrLow' },
      { label: 'Unstack', sublabel: '12 cyc', start: 72, duration: 12, tone: 'unstack' },
      { label: 'Thread', sublabel: 'resume', start: 84, duration: 16, tone: 'thread' },
    ],
    naiveSegs: [
      { label: 'Thread', sublabel: 'main', start: 0, duration: 8, tone: 'thread' },
      { label: 'Stack', sublabel: '12 cyc', start: 8, duration: 12, tone: 'stack' },
      { label: 'Unstk', sublabel: '12 cyc', start: 20, duration: 12, tone: 'naive' },
      { label: 'Stack', sublabel: '12 cyc', start: 32, duration: 12, tone: 'naive' },
      { label: 'ISR2', sublabel: 'P1', start: 44, duration: 18, tone: 'isrHigh' },
      { label: 'Unstk', sublabel: '12 cyc', start: 62, duration: 10, tone: 'naive' },
      { label: 'ISR1', sublabel: 'P3', start: 72, duration: 18, tone: 'isrLow' },
      { label: 'Unstk', sublabel: '12', start: 90, duration: 10, tone: 'unstack' },
    ],
  },
  tail_chain: {
    title: 'Tail-Chaining (Back-to-Back Equal-Priority IRQs)',
    bannerTone: 'ok',
    summary:
      'IRQ1 (Prio 2) finishes while equal-priority IRQ3 (Prio 2) is pending. Instead of unstacking 8 words (12 cyc) and immediately re-stacking the exact same 8 words (12 cyc) = 24 cycles, NVIC skips both and jumps directly to ISR3 in 6 cycles!',
    actualCycles: 30,
    naiveCycles: 48,
    activeIrq: 'IRQ1 → Tail → IRQ3',
    pendingIrq: 'IRQ3 (Prio 2) promoted',
    stackedFrame: {
      present: true,
      owner: 'Preserved Frame (ZERO pop/push between ISRs)',
      r0: '0x0000_002A',
      pc: '0x0800_1244',
      lr: '0xFFFF_FFF9',
      xpsr: '0x0100_0003',
    },
    actualSegs: [
      { label: 'Thread', sublabel: 'main', start: 0, duration: 8, tone: 'thread' },
      { label: 'Stack', sublabel: '12 cyc', start: 8, duration: 12, tone: 'stack' },
      { label: 'ISR1', sublabel: 'Prio 2', start: 20, duration: 24, tone: 'isrLow' },
      { label: 'Tail', sublabel: '6 cyc', start: 44, duration: 8, tone: 'tail' },
      { label: 'ISR3', sublabel: 'Prio 2', start: 52, duration: 22, tone: 'isrHigh' },
      { label: 'Unstack', sublabel: '12 cyc', start: 74, duration: 12, tone: 'unstack' },
      { label: 'Thread', sublabel: 'resume', start: 86, duration: 14, tone: 'thread' },
    ],
    naiveSegs: [
      { label: 'Thread', sublabel: 'main', start: 0, duration: 8, tone: 'thread' },
      { label: 'Stack', sublabel: '12 cyc', start: 8, duration: 12, tone: 'stack' },
      { label: 'ISR1', sublabel: 'Prio 2', start: 20, duration: 22, tone: 'isrLow' },
      { label: 'Unstk', sublabel: '12 cyc', start: 42, duration: 12, tone: 'naive' },
      { label: 'Stack', sublabel: '12 cyc', start: 54, duration: 12, tone: 'naive' },
      { label: 'ISR3', sublabel: 'Prio 2', start: 66, duration: 20, tone: 'isrHigh' },
      { label: 'Unstk', sublabel: '12 cyc', start: 86, duration: 14, tone: 'unstack' },
    ],
  },
};

const SEG_FILL: Record<TimelineSegment['tone'], { bg: string; stroke: string; fg: string }> = {
  thread: { bg: 'var(--bg-subtle)', stroke: 'var(--border-strong)', fg: 'var(--text-secondary)' },
  stack: { bg: 'var(--warn-soft)', stroke: 'var(--warn-border)', fg: 'var(--warn)' },
  isrLow: { bg: 'var(--accent-soft)', stroke: 'var(--accent-border)', fg: 'var(--accent)' },
  isrHigh: { bg: 'var(--purple-soft)', stroke: 'var(--purple-border)', fg: 'var(--purple)' },
  tail: { bg: 'var(--ok-soft)', stroke: 'var(--ok-border)', fg: 'var(--ok)' },
  unstack: { bg: 'var(--teal-soft)', stroke: 'var(--teal-border)', fg: 'var(--teal)' },
  naive: { bg: 'var(--danger-soft)', stroke: 'var(--danger-border)', fg: 'var(--danger)' },
};

/* ──────────────────────────────────────────────────────────────────────────
 * TAB 2: Lock-Free SPSC Ring Buffer (ISR -> Thread)
 * ────────────────────────────────────────────────────────────────────────── */

const RING_SIZE = 8;
const RING_MASK = RING_SIZE - 1;

interface RingSlot {
  byte: number | null;
  seq: number | null;
  staleBug?: boolean;
}

interface SpscState {
  slots: RingSlot[];
  head: number;
  tail: number;
  drops: number;
  nextByte: number;
  lastPop: string;
  barrierBroken: boolean;
  message: string;
  messageTone: 'ok' | 'warn' | 'danger' | 'neutral';
}

const initialSpscState = (): SpscState => ({
  slots: Array.from({ length: RING_SIZE }, () => ({ byte: null, seq: null })),
  head: 0,
  tail: 0,
  drops: 0,
  nextByte: 0xa1,
  lastPop: '—',
  barrierBroken: false,
  message:
    'Empty ring (head == tail == 0). Push bytes from the ISR producer and pop them from the Thread consumer.',
  messageTone: 'neutral',
});

/* ──────────────────────────────────────────────────────────────────────────
 * TAB 3: DMA + L1 D-Cache Coherency Simulator
 * ────────────────────────────────────────────────────────────────────────── */

interface DCacheState {
  aligned: boolean;
  // TX buffer (CPU -> DMA)
  txCpuVal: number;
  txCacheVal: number | null;
  txCacheDirty: boolean;
  txSramVal: number;
  dmaLastReadTx: number | null;
  // RX buffer (DMA -> CPU)
  rxSramVal: number;
  rxCacheVal: number | null;
  rxCacheDirty: boolean;
  cpuLastReadRx: number | null;
  // Adjacent variable in SAME 32B cache line when unaligned!
  neighborSramVal: number;
  neighborCacheVal: number;
  neighborDirty: boolean;
  // Status flags
  cacheValid: boolean;
  bannerTone: 'ok' | 'warn' | 'danger' | 'neutral';
  bannerText: string;
  stepCount: number;
}

const initialDCacheState = (aligned = false): DCacheState => ({
  aligned,
  txCpuVal: 0x00,
  txCacheVal: 0x00,
  txCacheDirty: false,
  txSramVal: 0x00,
  dmaLastReadTx: null,
  rxSramVal: 0x00,
  rxCacheVal: 0x00,
  rxCacheDirty: false,
  cpuLastReadRx: null,
  neighborSramVal: 0xcafe,
  neighborCacheVal: 0xbeef,
  neighborDirty: true,
  cacheValid: true,
  bannerTone: aligned ? 'ok' : 'warn',
  bannerText: aligned
    ? '32-byte aligned mode: dma_buf[0..31] owns its own cache line. neighbor_var (0xBEEF dirty) sits safely in the next line (0x2000_0120).'
    : 'Unaligned mode (TRAP!): dma_buf[0..15] shares the 32-byte cache line 0x2000_0100 with dirty neighbor_var (0xBEEF in cache, 0xCAFE in SRAM). Watch what InvalidateDCache does!',
  stepCount: 0,
});

const hex8 = (v: number | null) =>
  v === null ? '—' : `0x${v.toString(16).toUpperCase().padStart(2, '0')}`;
const hex16 = (v: number) => `0x${v.toString(16).toUpperCase().padStart(4, '0')}`;

export function NvicDmaRingCoherencyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('nvic');

  // Tab 1 state
  const [nvic, setNvic] = useState<NvicScenario>('idle');

  // Tab 2 state
  const [spsc, setSpsc] = useState<SpscState>(() => initialSpscState());

  // Tab 3 state
  const [dcache, setDcache] = useState<DCacheState>(() => initialDCacheState(false));

  const transitionStyle = reducedMotion ? 'none' : 'all 180ms ease';

  /* ── Tab 2 Handlers ── */
  const pushOne = (prev: SpscState): SpscState => {
    const used = prev.head - prev.tail;
    if (used >= RING_SIZE) {
      return {
        ...prev,
        drops: prev.drops + 1,
        barrierBroken: false,
        message: `Ring FULL (head−tail = ${used} == 8)! Byte ${hex8(
          prev.nextByte
        )} dropped without blocking the ISR. Total drops: ${prev.drops + 1}.`,
        messageTone: 'danger',
      };
    }
    const idx = prev.head & RING_MASK;
    const val = prev.nextByte;
    const slots = prev.slots.map((s, i) =>
      i === idx ? { byte: val, seq: prev.head, staleBug: false } : s
    );
    return {
      ...prev,
      slots,
      head: prev.head + 1,
      nextByte: (prev.nextByte + 1) & 0xff,
      barrierBroken: false,
      message: `ISR wrote ${hex8(val)} → slot[${idx}] then executed store-release(head = ${
        prev.head + 1
      }). Consumer acquire-load will observe the payload.`,
      messageTone: 'ok',
    };
  };

  const handleIsrPush = () => setSpsc((p) => pushOne(p));
  const handleBurst4 = () =>
    setSpsc((p) => {
      let cur = p;
      for (let i = 0; i < 4; i++) cur = pushOne(cur);
      return cur;
    });

  const handleThreadPop = () =>
    setSpsc((prev) => {
      if (prev.head === prev.tail) {
        return {
          ...prev,
          barrierBroken: false,
          message: `Ring EMPTY (head == tail == ${prev.head}). Thread yields without reading garbage.`,
          messageTone: 'neutral',
        };
      }
      const idx = prev.tail & RING_MASK;
      const item = prev.slots[idx];
      const slots = prev.slots.map((s, i) =>
        i === idx ? { byte: null, seq: null, staleBug: false } : s
      );
      return {
        ...prev,
        slots,
        tail: prev.tail + 1,
        lastPop: item.staleBug
          ? `${hex8(item.byte)} (STALE!)`
          : `${hex8(item.byte)} @ slot[${idx}]`,
        barrierBroken: false,
        message: item.staleBug
          ? `BUG OBSERVED: Thread read STALE byte ${hex8(
              item.byte
            )} from slot[${idx}] because producer released head without a memory barrier!`
          : `Thread acquire-loaded head=${prev.head}, popped ${hex8(
              item.byte
            )} from slot[${idx}], then store-released tail=${prev.tail + 1}.`,
        messageTone: item.staleBug ? 'danger' : 'ok',
      };
    });

  const handleMissingBarrier = () =>
    setSpsc((prev) => {
      const used = prev.head - prev.tail;
      if (used >= RING_SIZE) {
        return {
          ...prev,
          message: 'Pop at least 1 byte first so the ISR can push with a simulated missing barrier.',
          messageTone: 'warn',
        };
      }
      const idx = prev.head & RING_MASK;
      const oldVal = prev.slots[idx].byte ?? 0x00;
      const intended = prev.nextByte;
      const slots = prev.slots.map((s, i) =>
        i === idx ? { byte: oldVal, seq: prev.head, staleBug: true } : s
      );
      return {
        ...prev,
        slots,
        head: prev.head + 1,
        nextByte: (prev.nextByte + 1) & 0xff,
        barrierBroken: true,
        message: `MISSING BARRIER! Compiler/CPU reordered head=${
          prev.head + 1
        } BEFORE writing ${hex8(intended)} into slot[${idx}]. Thread now sees stale ${hex8(
          oldVal
        )}! Click "Thread Pop Byte" to observe the torn read.`,
        messageTone: 'danger',
      };
    });

  /* ── Tab 3 Handlers ── */
  const handleCpuWriteTx = () =>
    setDcache((p) => {
      const next = ((p.txCpuVal + 0x11) & 0xff) || 0x5a;
      return {
        ...p,
        txCpuVal: next,
        txCacheVal: next,
        txCacheDirty: true,
        cacheValid: true,
        stepCount: p.stepCount + 1,
        bannerTone: 'warn',
        bannerText: `CPU wrote TX = ${hex8(next)} into L1 D-Cache (DIRTY). Physical SRAM still holds ${hex8(
          p.txSramVal
        )}! Call CleanDCache before starting DMA TX.`,
      };
    });

  const handleDmaReadTx = () =>
    setDcache((p) => {
      const stale = p.txCacheDirty && p.txSramVal !== p.txCpuVal;
      return {
        ...p,
        dmaLastReadTx: p.txSramVal,
        stepCount: p.stepCount + 1,
        bannerTone: stale ? 'danger' : 'ok',
        bannerText: stale
          ? `STALE TX BUG! DMA bypassed L1 D-Cache and read ${hex8(
              p.txSramVal
            )} from SRAM instead of CPU's ${hex8(p.txCpuVal)}!`
          : `DMA read TX = ${hex8(p.txSramVal)} from SRAM — matches CPU's ${hex8(
              p.txCpuVal
            )} cleanly.`,
      };
    });

  const handleDmaWriteRx = () =>
    setDcache((p) => {
      const next = ((p.rxSramVal + 0x23) & 0xff) || 0xd4;
      return {
        ...p,
        rxSramVal: next,
        stepCount: p.stepCount + 1,
        bannerTone: p.cacheValid ? 'warn' : 'ok',
        bannerText: p.cacheValid
          ? `DMA wrote RX = ${hex8(next)} directly to SRAM. L1 D-Cache still caches old RX = ${hex8(
              p.rxCacheVal
            )} (Valid)! Call InvalidateDCache (or CleanInvalidate) before CPU reads.`
          : `DMA wrote RX = ${hex8(next)} directly to SRAM while cache line is invalid.`,
      };
    });

  const handleCpuReadRx = () =>
    setDcache((p) => {
      const observed = p.cacheValid && p.rxCacheVal !== null ? p.rxCacheVal : p.rxSramVal;
      const stale = observed !== p.rxSramVal;
      return {
        ...p,
        cpuLastReadRx: observed,
        rxCacheVal: observed,
        cacheValid: true,
        stepCount: p.stepCount + 1,
        bannerTone: stale ? 'danger' : 'ok',
        bannerText: stale
          ? `STALE RX BUG! Cache hit returned old ${hex8(
              observed
            )} while DMA already wrote fresh ${hex8(p.rxSramVal)} in SRAM!`
          : `CPU read fresh RX = ${hex8(observed)} from SRAM (refilled cache line).`,
      };
    });

  const handleClean = () =>
    setDcache((p) => ({
      ...p,
      txSramVal: p.txCacheDirty && p.txCacheVal !== null ? p.txCacheVal : p.txSramVal,
      txCacheDirty: false,
      neighborSramVal: !p.aligned && p.neighborDirty ? p.neighborCacheVal : p.neighborSramVal,
      neighborDirty: !p.aligned ? false : p.neighborDirty,
      stepCount: p.stepCount + 1,
      bannerTone: 'ok',
      bannerText: p.aligned
        ? `CleanDCache flushed dirty TX (${hex8(
            p.txCacheVal
          )}) to SRAM. Line stays Valid; DMA will read fresh TX bytes.`
        : `CleanDCache flushed the entire 32B line (TX=${hex8(
            p.txCacheVal
          )} AND neighbor_var=${hex16(p.neighborCacheVal)}) back to SRAM.`,
    }));

  const handleInvalidate = () =>
    setDcache((p) => {
      const clobberedNeighbor = !p.aligned && p.neighborDirty;
      const droppedTx = p.txCacheDirty;
      return {
        ...p,
        cacheValid: false,
        txCacheVal: null,
        txCacheDirty: false,
        rxCacheVal: null,
        rxCacheDirty: false,
        neighborCacheVal: clobberedNeighbor ? p.neighborSramVal : p.neighborCacheVal,
        neighborDirty: clobberedNeighbor ? false : p.neighborDirty,
        stepCount: p.stepCount + 1,
        bannerTone: clobberedNeighbor || droppedTx ? 'danger' : 'ok',
        bannerText: clobberedNeighbor
          ? `CLOBBER BUG! Unaligned InvalidateDCache discarded dirty neighbor_var (${hex16(
              p.neighborCacheVal
            )}) in the same 32B line — it silently reverted to SRAM value ${hex16(
              p.neighborSramVal
            )}!`
          : droppedTx
          ? `DROPPED TX! InvalidateDCache discarded unflushed TX write before it reached SRAM.`
          : `InvalidateDCache dropped stale line cleanly. Next CPU read fetches fresh SRAM (${hex8(
              p.rxSramVal
            )}).`,
      };
    });

  const handleCleanInvalidate = () =>
    setDcache((p) => {
      const flushedTx = p.txCacheDirty && p.txCacheVal !== null ? p.txCacheVal : p.txSramVal;
      const flushedNeighbor =
        !p.aligned && p.neighborDirty ? p.neighborCacheVal : p.neighborSramVal;
      return {
        ...p,
        txSramVal: flushedTx,
        txCacheVal: null,
        txCacheDirty: false,
        rxCacheVal: null,
        rxCacheDirty: false,
        neighborSramVal: flushedNeighbor,
        neighborCacheVal: flushedNeighbor,
        neighborDirty: !p.aligned ? false : p.neighborDirty,
        cacheValid: false,
        stepCount: p.stepCount + 1,
        bannerTone: 'ok',
        bannerText: p.aligned
          ? `CleanInvalidate flushed dirty TX (${hex8(
              flushedTx
            )}) then invalidated the aligned 32B DMA line. Zero neighbor risk!`
          : `CleanInvalidate flushed neighbor_var (${hex16(
              flushedNeighbor
            )}) BEFORE invalidating, preventing clobber — though DMA could still overwrite neighbor_var if it wrote to the same line! Align to 32B to eliminate sharing.`,
      };
    });

  const toggleAligned = () => setDcache((p) => initialDCacheState(!p.aligned));

  /* ── Computed SPSC SVG coordinates ── */
  const ringNodes = useMemo(() => {
    const cx = 135;
    const cy = 128;
    const r = 84;
    return Array.from({ length: RING_SIZE }, (_, i) => {
      const angle = (i / RING_SIZE) * Math.PI * 2 - Math.PI / 2;
      return {
        i,
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
      };
    });
  }, []);

  const nvicState = NVIC_SCENARIOS[nvic];
  const spscUsed = spsc.head - spsc.tail;
  const spscHeadIdx = spsc.head & RING_MASK;
  const spscTailIdx = spsc.tail & RING_MASK;

  return (
    <CustomLab
      title="NVIC, Lock-Free SPSC Ring & D-Cache Coherency Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'nvic' ? 'primary' : ''}`}
            onClick={() => setTab('nvic')}
          >
            <Zap size={13} /> 1. NVIC Timing
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'spsc' ? 'primary' : ''}`}
            onClick={() => setTab('spsc')}
          >
            <RefreshCw size={13} /> 2. SPSC Ring
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'dcache' ? 'primary' : ''}`}
            onClick={() => setTab('dcache')}
          >
            <HardDrive size={13} /> 3. DMA + D-Cache
          </button>
        </div>
      }
    >
      {/* ──────────────── TAB 1: NVIC ──────────────── */}
      {tab === 'nvic' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-btn ${nvic === 'low_only' ? 'active' : ''}`}
              onClick={() => setNvic('low_only')}
            >
              Fire Low IRQ
            </button>
            <button
              type="button"
              className={`step-btn ${nvic === 'late_arrival' ? 'active' : ''}`}
              onClick={() => setNvic('late_arrival')}
            >
              Fire High IRQ during Low
            </button>
            <button
              type="button"
              className={`step-btn ${nvic === 'tail_chain' ? 'active' : ''}`}
              onClick={() => setNvic('tail_chain')}
            >
              Fire Pending Equal-Prio IRQ
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => setNvic('idle')}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <div
            className={`lab-banner ${
              nvicState.bannerTone === 'ok'
                ? 'lab-banner--ok'
                : nvicState.bannerTone === 'warn'
                ? 'lab-banner--warn'
                : nvicState.bannerTone === 'danger'
                ? 'lab-banner--danger'
                : ''
            }`}
          >
            <strong>{nvicState.title}:</strong> {nvicState.summary}
          </div>

          {/* SVG Timeline comparing Actual Cortex-M vs Naive */}
          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.75rem',
            }}
          >
            <svg
              viewBox="0 0 760 198"
              width="100%"
              style={{ display: 'block', maxHeight: 220 }}
              role="img"
              aria-label="ARM Cortex-M NVIC timing comparison timeline"
            >
              {/* Row 1: Cortex-M Hardware */}
              <text
                x="10"
                y="26"
                fontSize="11"
                fontWeight="700"
                fill="var(--text)"
                fontFamily="var(--font-sans)"
              >
                ARM Cortex-M Hardware ({nvicState.actualCycles} overhead cyc)
              </text>
              {nvicState.actualSegs.map((seg, i) => {
                const x = 10 + seg.start * 7.4;
                const w = Math.max(seg.duration * 7.4 - 3, 28);
                const c = SEG_FILL[seg.tone];
                return (
                  <g key={`a-${i}`} style={{ transition: transitionStyle }}>
                    <rect
                      x={x}
                      y={38}
                      width={w}
                      height={48}
                      rx={6}
                      fill={c.bg}
                      stroke={c.stroke}
                      strokeWidth={1.5}
                    />
                    <text
                      x={x + w / 2}
                      y={59}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={c.fg}
                      fontFamily="var(--font-mono)"
                    >
                      {seg.label}
                    </text>
                    <text
                      x={x + w / 2}
                      y={75}
                      textAnchor="middle"
                      fontSize="9.5"
                      fill={c.fg}
                      fontFamily="var(--font-mono)"
                    >
                      {seg.sublabel}
                    </text>
                  </g>
                );
              })}

              {/* Divider */}
              <line
                x1="10"
                y1="104"
                x2="750"
                y2="104"
                stroke="var(--border)"
                strokeDasharray="4 4"
              />

              {/* Row 2: Naive Unstack + Restack */}
              <text
                x="10"
                y="124"
                fontSize="11"
                fontWeight="700"
                fill="var(--text-muted)"
                fontFamily="var(--font-sans)"
              >
                Naive Full Unstack + Restack ({nvicState.naiveCycles} overhead cyc
                {nvicState.naiveCycles > nvicState.actualCycles
                  ? ` — ${nvicState.naiveCycles - nvicState.actualCycles} cyc slower!`
                  : ''}
                )
              </text>
              {nvicState.naiveSegs.map((seg, i) => {
                const x = 10 + seg.start * 7.4;
                const w = Math.max(seg.duration * 7.4 - 3, 28);
                const c = SEG_FILL[seg.tone];
                return (
                  <g key={`n-${i}`} style={{ transition: transitionStyle }}>
                    <rect
                      x={x}
                      y={136}
                      width={w}
                      height={48}
                      rx={6}
                      fill={c.bg}
                      stroke={c.stroke}
                      strokeWidth={1.5}
                    />
                    <text
                      x={x + w / 2}
                      y={157}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={c.fg}
                      fontFamily="var(--font-mono)"
                    >
                      {seg.label}
                    </text>
                    <text
                      x={x + w / 2}
                      y={173}
                      textAnchor="middle"
                      fontSize="9.5"
                      fill={c.fg}
                      fontFamily="var(--font-mono)"
                    >
                      {seg.sublabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Live Stacked 8-Word Exception Frame + Cycle Counters */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.75rem',
            }}
          >
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">
                Hardware 8-Word Exception Frame ({nvicState.stackedFrame.owner})
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: '0.35rem',
                  marginTop: '0.45rem',
                }}
              >
                {[
                  ['R0', nvicState.stackedFrame.r0],
                  ['R1', nvicState.stackedFrame.present ? '0x0000_0007' : 'live'],
                  ['R2', nvicState.stackedFrame.present ? '0x2000_0400' : 'live'],
                  ['R3', nvicState.stackedFrame.present ? '0x0000_00FF' : 'live'],
                  ['R12', nvicState.stackedFrame.present ? '0x0800_0310' : 'live'],
                  ['LR', nvicState.stackedFrame.lr],
                  ['PC', nvicState.stackedFrame.pc],
                  ['xPSR', nvicState.stackedFrame.xpsr],
                ].map(([reg, val]) => (
                  <div
                    key={reg}
                    style={{
                      border: `1px solid ${
                        nvicState.stackedFrame.present ? 'var(--accent-border)' : 'var(--border)'
                      }`,
                      background: nvicState.stackedFrame.present
                        ? 'var(--accent-soft)'
                        : 'var(--bg-subtle)',
                      borderRadius: 'var(--radius-xs)',
                      padding: '0.3rem 0.4rem',
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--text)' }}>{reg}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.67rem' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">NVIC Live Status &amp; Overhead Cycles</div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.45rem',
                  marginTop: '0.45rem',
                  fontSize: '0.8rem',
                }}
              >
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Active IRQ:</span>{' '}
                  <strong className="mono">{nvicState.activeIrq}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Pending:</span>{' '}
                  <strong className="mono">{nvicState.pendingIrq}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Cortex-M Overhead:</span>{' '}
                  <strong className="mono" style={{ color: 'var(--ok)' }}>
                    {nvicState.actualCycles} cycles
                  </strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Naive Overhead:</span>{' '}
                  <strong className="mono" style={{ color: 'var(--danger)' }}>
                    {nvicState.naiveCycles} cycles
                  </strong>
                </div>
              </div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                At 168 MHz, saving <strong>18 cycles</strong> trims{' '}
                <strong className="mono">107 ns</strong> off every back-to-back ISR transition with
                zero software code.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────── TAB 2: SPSC RING ──────────────── */}
      {tab === 'spsc' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button type="button" className="step-btn primary" onClick={handleIsrPush}>
              ISR Push Byte
            </button>
            <button type="button" className="step-btn" onClick={handleBurst4}>
              Burst 4x ISR
            </button>
            <button type="button" className="step-btn" onClick={handleThreadPop}>
              Thread Pop Byte
            </button>
            <button
              type="button"
              className="step-btn danger-active"
              onClick={handleMissingBarrier}
            >
              <AlertTriangle size={13} /> Simulate Missing Barrier
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => setSpsc(initialSpscState())}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <div
            className={`lab-banner ${
              spsc.messageTone === 'ok'
                ? 'lab-banner--ok'
                : spsc.messageTone === 'warn'
                ? 'lab-banner--warn'
                : spsc.messageTone === 'danger'
                ? 'lab-banner--danger'
                : ''
            }`}
          >
            {spsc.message}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.85rem',
              alignItems: 'center',
            }}
          >
            {/* Circular Buffer SVG */}
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.5rem',
                minWidth: 0,
              }}
            >
              <svg
                viewBox="0 0 270 256"
                width="100%"
                style={{ display: 'block', maxHeight: 245 }}
                role="img"
                aria-label="8-slot lock-free SPSC ring buffer"
              >
                <circle
                  cx={135}
                  cy={128}
                  r={84}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
                <text
                  x={135}
                  y={121}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="var(--text)"
                  fontFamily="var(--font-mono)"
                >
                  {spscUsed} / {RING_SIZE} used
                </text>
                <text
                  x={135}
                  y={137}
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="var(--text-muted)"
                  fontFamily="var(--font-mono)"
                >
                  drops = {spsc.drops}
                </text>
                <text
                  x={135}
                  y={153}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill={spsc.barrierBroken ? 'var(--danger)' : 'var(--ok)'}
                  fontFamily="var(--font-mono)"
                >
                  {spsc.barrierBroken ? 'NO BARRIER!' : 'REL -> ACQ OK'}
                </text>

                {ringNodes.map((n) => {
                  const slot = spsc.slots[n.i];
                  const occupied = slot.byte !== null;
                  const isHead = spscHeadIdx === n.i;
                  const isTail = spscTailIdx === n.i;
                  const fill = slot.staleBug
                    ? 'var(--danger-soft)'
                    : occupied
                    ? 'var(--accent-soft)'
                    : 'var(--bg-subtle)';
                  const stroke = slot.staleBug
                    ? 'var(--danger)'
                    : isHead
                    ? 'var(--ok)'
                    : isTail
                    ? 'var(--purple)'
                    : occupied
                    ? 'var(--accent-border)'
                    : 'var(--border-strong)';
                  return (
                    <g key={n.i} style={{ transition: transitionStyle }}>
                      <rect
                        x={n.x - 27}
                        y={n.y - 21}
                        width={54}
                        height={42}
                        rx={8}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isHead || isTail || slot.staleBug ? 2.5 : 1.5}
                      />
                      <text
                        x={n.x}
                        y={n.y - 5}
                        textAnchor="middle"
                        fontSize="9"
                        fill="var(--text-muted)"
                        fontFamily="var(--font-mono)"
                      >
                        [{n.i}]
                      </text>
                      <text
                        x={n.x}
                        y={n.y + 10}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill={
                          slot.staleBug
                            ? 'var(--danger)'
                            : occupied
                            ? 'var(--accent)'
                            : 'var(--text-faint)'
                        }
                        fontFamily="var(--font-mono)"
                      >
                        {occupied ? hex8(slot.byte) : 'empty'}
                      </text>
                      {isHead && (
                        <text
                          x={n.x}
                          y={n.y - 26}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="700"
                          fill="var(--ok)"
                          fontFamily="var(--font-mono)"
                        >
                          HEAD
                        </text>
                      )}
                      {isTail && (
                        <text
                          x={n.x}
                          y={n.y + 32}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="700"
                          fill="var(--purple)"
                          fontFamily="var(--font-mono)"
                        >
                          TAIL
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Barrier & Index Inspector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
              <div className="panel-box">
                <div className="panel-box-title">Atomic Indices &amp; Ordering Contract</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.45rem',
                    marginTop: '0.4rem',
                    fontSize: '0.8rem',
                  }}
                >
                  <div>
                    <span style={{ color: 'var(--ok)', fontWeight: 700 }}>head (ISR):</span>{' '}
                    <span className="mono">
                      {spsc.head} (slot {spscHeadIdx})
                    </span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--purple)', fontWeight: 700 }}>tail (Thread):</span>{' '}
                    <span className="mono">
                      {spsc.tail} (slot {spscTailIdx})
                    </span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Last pop:</span>{' '}
                    <span className="mono">{spsc.lastPop}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Drops:</span>{' '}
                    <span className="mono" style={{ color: spsc.drops > 0 ? 'var(--danger)' : 'var(--text)' }}>
                      {spsc.drops}
                    </span>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Memory Ordering Badges</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.35rem', fontSize: '0.78rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    {spsc.barrierBroken ? (
                      <AlertTriangle size={14} style={{ color: 'var(--danger)' }} />
                    ) : (
                      <ShieldCheck size={14} style={{ color: 'var(--ok)' }} />
                    )}
                    <span className="mono">
                      Producer: write buf[h&amp;7] →{' '}
                      <strong>
                        {spsc.barrierBroken ? 'relaxed (REORDERED!)' : 'store_release(head)'}
                      </strong>
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--purple)' }} />
                    <span className="mono">
                      Consumer: <strong>load_acquire(head)</strong> → read buf[t&amp;7] → store_release(tail)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────── TAB 3: DMA + L1 D-CACHE ──────────────── */}
      {tab === 'dcache' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.38rem', flexWrap: 'wrap' }}>
            <button type="button" className="step-btn" onClick={handleCpuWriteTx}>
              <Cpu size={13} /> CPU Write TX
            </button>
            <button type="button" className="step-btn" onClick={handleDmaReadTx}>
              <Activity size={13} /> DMA Read TX
            </button>
            <button type="button" className="step-btn" onClick={handleDmaWriteRx}>
              <Activity size={13} /> DMA Write RX
            </button>
            <button type="button" className="step-btn" onClick={handleCpuReadRx}>
              <Cpu size={13} /> CPU Read RX
            </button>
            <button type="button" className="step-btn primary" onClick={handleClean}>
              CleanDCache
            </button>
            <button type="button" className="step-btn primary" onClick={handleInvalidate}>
              InvalidateDCache
            </button>
            <button type="button" className="step-btn primary" onClick={handleCleanInvalidate}>
              CleanInvalidate
            </button>
            <button
              type="button"
              className={`step-btn ${dcache.aligned ? 'active' : 'danger-active'}`}
              onClick={toggleAligned}
            >
              Toggle 32B Aligned: {dcache.aligned ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => setDcache(initialDCacheState(dcache.aligned))}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <div
            className={`lab-banner ${
              dcache.bannerTone === 'ok'
                ? 'lab-banner--ok'
                : dcache.bannerTone === 'warn'
                ? 'lab-banner--warn'
                : dcache.bannerTone === 'danger'
                ? 'lab-banner--danger'
                : ''
            }`}
          >
            {dcache.bannerText}
          </div>

          {/* Visual 32-byte cache line comparison across CPU / L1 D-Cache / SRAM */}
          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.75rem',
            }}
          >
            <svg
              viewBox="0 0 760 226"
              width="100%"
              style={{ display: 'block', maxHeight: 245 }}
              role="img"
              aria-label="32-byte L1 D-Cache line coherency diagram"
            >
              {/* Layer labels */}
              <text x="12" y="42" fontSize="11" fontWeight="700" fill="var(--text)" fontFamily="var(--font-sans)">
                CPU View
              </text>
              <text x="12" y="57" fontSize="9.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                via D-Cache
              </text>

              <text x="12" y="114" fontSize="11" fontWeight="700" fill="var(--text)" fontFamily="var(--font-sans)">
                L1 D-Cache
              </text>
              <text x="12" y="129" fontSize="9.5" fill={dcache.cacheValid ? 'var(--ok)' : 'var(--text-faint)'} fontFamily="var(--font-mono)">
                {dcache.cacheValid ? 'VALID' : 'INVALID'} · {dcache.txCacheDirty || (!dcache.aligned && dcache.neighborDirty) ? 'DIRTY' : 'CLEAN'}
              </text>

              <text x="12" y="186" fontSize="11" fontWeight="700" fill="var(--text)" fontFamily="var(--font-sans)">
                Physical SRAM
              </text>
              <text x="12" y="201" fontSize="9.5" fill="var(--accent)" fontFamily="var(--font-mono)">
                DMA sees this
              </text>

              {/* Cache Line 0 border: 0x2000_0100..011F */}
              <rect
                x={124}
                y={14}
                width={dcache.aligned ? 440 : 620}
                height={198}
                rx={8}
                fill="none"
                stroke={dcache.aligned ? 'var(--ok-border)' : 'var(--danger-border)'}
                strokeWidth={1.5}
                strokeDasharray="5 4"
              />
              <text
                x={136}
                y={10}
                fontSize="9.5"
                fontWeight="700"
                fill={dcache.aligned ? 'var(--ok)' : 'var(--danger)'}
                fontFamily="var(--font-mono)"
              >
                {dcache.aligned
                  ? 'Cache Line 0: 0x2000_0100..011F (DMA ONLY — 32B aligned)'
                  : 'Cache Line 0: 0x2000_0100..011F (SHARED! DMA + neighbor_var)'}
              </text>

              {/* Separate line 1 border when aligned */}
              {dcache.aligned && (
                <>
                  <rect
                    x={576}
                    y={14}
                    width={172}
                    height={198}
                    rx={8}
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth={1.5}
                    strokeDasharray="5 4"
                  />
                  <text
                    x={584}
                    y={10}
                    fontSize="9.5"
                    fontWeight="700"
                    fill="var(--text-muted)"
                    fontFamily="var(--font-mono)"
                  >
                    Line 1: 0x2000_0120
                  </text>
                </>
              )}

              {/* CPU ROW */}
              <rect x={136} y={24} width={202} height={44} rx={6} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.4} />
              <text x={237} y={42} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                tx_buf[0] written by CPU
              </text>
              <text x={237} y={59} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-mono)">
                {hex8(dcache.txCpuVal)}
              </text>

              <rect x={348} y={24} width={202} height={44} rx={6} fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth={1.4} />
              <text x={449} y={42} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                CPU last read rx_buf[0]
              </text>
              <text x={449} y={59} textAnchor="middle" fontSize="13" fontWeight="700" fill={dcache.cpuLastReadRx !== null && dcache.cpuLastReadRx !== dcache.rxSramVal ? 'var(--danger)' : 'var(--purple)'} fontFamily="var(--font-mono)">
                {hex8(dcache.cpuLastReadRx)}
              </text>

              <rect x={dcache.aligned ? 586 : 562} y={24} width={dcache.aligned ? 152 : 170} height={44} rx={6} fill={dcache.neighborDirty ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={dcache.neighborDirty ? 'var(--warn-border)' : 'var(--border-strong)'} strokeWidth={1.4} />
              <text x={dcache.aligned ? 662 : 647} y={42} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                neighbor_var
              </text>
              <text x={dcache.aligned ? 662 : 647} y={59} textAnchor="middle" fontSize="13" fontWeight="700" fill={dcache.neighborDirty ? 'var(--warn)' : 'var(--text)'} fontFamily="var(--font-mono)">
                {hex16(dcache.neighborCacheVal)}
              </text>

              {/* L1 D-CACHE ROW */}
              <rect
                x={136}
                y={96}
                width={202}
                height={44}
                rx={6}
                fill={!dcache.cacheValid ? 'var(--bg-subtle)' : dcache.txCacheDirty ? 'var(--warn-soft)' : 'var(--ok-soft)'}
                stroke={!dcache.cacheValid ? 'var(--border)' : dcache.txCacheDirty ? 'var(--warn)' : 'var(--ok-border)'}
                strokeWidth={1.6}
              />
              <text x={237} y={114} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                {dcache.cacheValid ? (dcache.txCacheDirty ? 'tx cached (DIRTY)' : 'tx cached (clean)') : 'tx invalidated'}
              </text>
              <text x={237} y={131} textAnchor="middle" fontSize="13" fontWeight="700" fill={dcache.txCacheDirty ? 'var(--warn)' : 'var(--text)'} fontFamily="var(--font-mono)">
                {dcache.cacheValid ? hex8(dcache.txCacheVal) : '—'}
              </text>

              <rect
                x={348}
                y={96}
                width={202}
                height={44}
                rx={6}
                fill={!dcache.cacheValid ? 'var(--bg-subtle)' : dcache.rxCacheVal !== dcache.rxSramVal ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={!dcache.cacheValid ? 'var(--border)' : dcache.rxCacheVal !== dcache.rxSramVal ? 'var(--danger)' : 'var(--ok-border)'}
                strokeWidth={1.6}
              />
              <text x={449} y={114} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                {dcache.cacheValid ? (dcache.rxCacheVal !== dcache.rxSramVal ? 'rx cached (STALE!)' : 'rx cached (fresh)') : 'rx invalidated'}
              </text>
              <text x={449} y={131} textAnchor="middle" fontSize="13" fontWeight="700" fill={dcache.cacheValid && dcache.rxCacheVal !== dcache.rxSramVal ? 'var(--danger)' : 'var(--text)'} fontFamily="var(--font-mono)">
                {dcache.cacheValid ? hex8(dcache.rxCacheVal) : '—'}
              </text>

              <rect
                x={dcache.aligned ? 586 : 562}
                y={96}
                width={dcache.aligned ? 152 : 170}
                height={44}
                rx={6}
                fill={dcache.neighborDirty ? 'var(--warn-soft)' : 'var(--ok-soft)'}
                stroke={dcache.neighborDirty ? 'var(--warn)' : 'var(--ok-border)'}
                strokeWidth={1.6}
              />
              <text x={dcache.aligned ? 662 : 647} y={114} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                {dcache.neighborDirty ? 'cached (DIRTY!)' : 'cached (clean)'}
              </text>
              <text x={dcache.aligned ? 662 : 647} y={131} textAnchor="middle" fontSize="13" fontWeight="700" fill={dcache.neighborDirty ? 'var(--warn)' : 'var(--text)'} fontFamily="var(--font-mono)">
                {hex16(dcache.neighborCacheVal)}
              </text>

              {/* PHYSICAL SRAM ROW */}
              <rect x={136} y={164} width={202} height={44} rx={6} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.4} />
              <text x={237} y={182} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                tx SRAM (DMA read: {hex8(dcache.dmaLastReadTx)})
              </text>
              <text x={237} y={199} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)" fontFamily="var(--font-mono)">
                {hex8(dcache.txSramVal)}
              </text>

              <rect x={348} y={164} width={202} height={44} rx={6} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.4} />
              <text x={449} y={182} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                rx SRAM (written by DMA)
              </text>
              <text x={449} y={199} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-mono)">
                {hex8(dcache.rxSramVal)}
              </text>

              <rect x={dcache.aligned ? 586 : 562} y={164} width={dcache.aligned ? 152 : 170} height={44} rx={6} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.4} />
              <text x={dcache.aligned ? 662 : 647} y={182} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                neighbor_var SRAM
              </text>
              <text x={dcache.aligned ? 662 : 647} y={199} textAnchor="middle" fontSize="13" fontWeight="700" fill={dcache.neighborSramVal !== dcache.neighborCacheVal ? 'var(--danger)' : 'var(--text)'} fontFamily="var(--font-mono)">
                {hex16(dcache.neighborSramVal)}
              </text>
            </svg>
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Try all 3 classic bugs: (1) <strong>CPU Write TX → DMA Read TX</strong> (stale TX); (2){' '}
            <strong>DMA Write RX → CPU Read RX</strong> (stale RX); (3) with 32B Aligned{' '}
            <strong>OFF</strong>, click <strong>InvalidateDCache</strong> and watch dirty{' '}
            <code className="mono">neighbor_var</code> silently revert from{' '}
            <code className="mono">0xBEEF</code> to <code className="mono">0xCAFE</code>!
          </div>
        </div>
      )}
    </CustomLab>
  );
}
