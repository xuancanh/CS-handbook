import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Cpu, Layers, Play, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'queues' | 'placement';
type ProtocolMode = 'ahci' | 'nvme-irq' | 'spdk-poll';
type PlacementMode = 'ftl' | 'zns' | 'fdp';
type StreamKind = 'hot' | 'warm' | 'cold';

interface PageCell {
  id: number;
  stream: StreamKind;
  valid: boolean;
}

interface EraseBlock {
  id: number;
  ruh?: StreamKind;
  pages: PageCell[];
}

const PAGES_PER_BLOCK = 8;
const BLOCK_COUNT = 6;

const STREAM_META: Record<StreamKind, { label: string; color: string; bg: string; bd: string; ttl: string }> = {
  hot: {
    label: 'Hot Cache',
    color: 'var(--danger)',
    bg: 'var(--danger-soft)',
    bd: 'var(--danger-border)',
    ttl: 'Short TTL (churns fast)',
  },
  warm: {
    label: 'Warm Meta',
    color: 'var(--warn)',
    bg: 'var(--warn-soft)',
    bd: 'var(--warn-border)',
    ttl: 'Medium TTL',
  },
  cold: {
    label: 'Cold SSTable',
    color: 'var(--accent)',
    bg: 'var(--accent-soft)',
    bd: 'var(--accent-border)',
    ttl: 'Long TTL (stable)',
  },
};

function createInitialBlocks(mode: PlacementMode): EraseBlock[] {
  return Array.from({ length: BLOCK_COUNT }, (_, id) => ({
    id,
    ruh: mode === 'ftl' ? undefined : (['hot', 'warm', 'cold'][id % 3] as StreamKind),
    pages: [],
  }));
}

export function NvmeZnsFdpQueueLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [labMode, setLabMode] = useState<LabMode>('queues');

  // Mode A: AHCI vs NVMe vs SPDK state
  const [proto, setProto] = useState<ProtocolMode>('nvme-irq');
  const [cores, setCores] = useState<number>(16);
  const [qdPerCore, setQdPerCore] = useState<number>(16);

  // Mode B: FTL vs ZNS vs FDP placement state
  const [placement, setPlacement] = useState<PlacementMode>('ftl');
  const [opPct, setOpPct] = useState<7 | 28>(7);
  const [blocks, setBlocks] = useState<EraseBlock[]>(() => createInitialBlocks('ftl'));
  const [hostWrites, setHostWrites] = useState(0);
  const [nandWrites, setNandWrites] = useState(0);
  const [gcCopies, setGcCopies] = useState(0);
  const [nextPageId, setNextPageId] = useState(1);
  const [pulseRevision, setPulseRevision] = useState(0);
  const [lastTrace, setLastTrace] = useState(
    'Click "Burst 12 Mixed Writes" to compare how unhinted FTL mixes hot/cold pages vs. ZNS & FDP lifetime isolation.'
  );

  useEffect(() => {
    if (reducedMotion || !rootRef.current || pulseRevision === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-nvme-pulse="true"]',
        { scale: 0.985, boxShadow: '0 0 0 2px var(--accent)' },
        { scale: 1, boxShadow: '0 0 0 0px transparent', duration: 0.4, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [pulseRevision, reducedMotion]);

  // Mode A analytical performance model
  const queueMetrics = useMemo(() => {
    if (proto === 'ahci') {
      // Single lock + max 32 slots + uncacheable MMIO stalls
      const effectiveQd = Math.min(32, cores * qdPerCore);
      const lockContentionPenalty = 1 + 0.12 * Math.max(0, cores - 1);
      const rawIopsK = Math.min(95, (effectiveQd * 4.2) / Math.pow(lockContentionPenalty, 0.35));
      const p99Us = Math.round(145 + cores * 14 + effectiveQd * 3.5);
      const cpuSyscallPct = Math.min(98, Math.round(28 + cores * 1.1));
      const lockWaitPct = Math.min(82, Math.round((cores - 1) * 1.4));
      return {
        queues: 1,
        maxSlots: 32,
        effectiveQd,
        iopsK: Math.round(rawIopsK),
        p99Us,
        cpuSyscallPct,
        lockWaitPct,
        mmioPerIo: '4-6 uncacheable reads + spinlock',
      };
    }
    if (proto === 'nvme-irq') {
      // 1 SQ/CQ per core, MSI-X pinned, kernel block layer + IRQ overhead
      const activeQueues = cores;
      const totalQd = cores * qdPerCore;
      const perCoreLimitK = 48; // kernel blk-mq + IRQ overhead caps per-core IOPS
      const iopsK = Math.min(1850, Math.round(Math.min(totalQd * 9.5, activeQueues * perCoreLimitK)));
      const p99Us = Math.round(78 + qdPerCore * 1.15);
      const cpuSyscallPct = Math.min(88, Math.round(18 + (iopsK / (cores * 55)) * 45));
      return {
        queues: activeQueues,
        maxSlots: activeQueues * 65535,
        effectiveQd: totalQd,
        iopsK,
        p99Us,
        cpuSyscallPct,
        lockWaitPct: 2,
        mmioPerIo: '1 coalesced SQ tail doorbell write',
      };
    }
    // spdk-poll: zero syscall, zero IRQ, polled-mode CQ check in host cache
    const activeQueues = cores;
    const totalQd = cores * qdPerCore;
    const perCoreLimitK = 195;
    const iopsK = Math.min(4800, Math.round(Math.min(totalQd * 14, activeQueues * perCoreLimitK)));
    const p99Us = Math.round(52 + qdPerCore * 0.75);
    return {
      queues: activeQueues,
      maxSlots: activeQueues * 65535,
      effectiveQd: totalQd,
      iopsK,
      p99Us,
      cpuSyscallPct: 0,
      lockWaitPct: 0,
      mmioPerIo: 'Doorbell shadowed + zero IRQ/syscall',
    };
  }, [proto, cores, qdPerCore]);

  const resetPlacement = (nextMode: PlacementMode) => {
    setPlacement(nextMode);
    setBlocks(createInitialBlocks(nextMode));
    setHostWrites(0);
    setNandWrites(0);
    setGcCopies(0);
    setNextPageId(1);
    setPulseRevision((r) => r + 1);
    setLastTrace(
      nextMode === 'ftl'
        ? 'Standard Block FTL: host sends untagged LBAs. Controller packs Hot, Warm, and Cold pages sequentially into the same erase block.'
        : nextMode === 'zns'
        ? 'ZNS Mode: host explicitly Zone-Appends each stream into its own sequential zone. Zero device-side FTL mixing.'
        : 'FDP Mode: host passes standard Write SQE + Placement ID (PID) targeting dedicated Reclaim Unit Handles (RUH) per stream.'
    );
  };

  const runWriteBurst = (burstCount: number) => {
    let curBlocks = blocks.map((b) => ({ ...b, pages: b.pages.map((p) => ({ ...p })) }));
    let curHost = hostWrites;
    let curNand = nandWrites;
    let curGc = gcCopies;
    let curPageId = nextPageId;

    // Realistic workload mix: 50% hot, 25% warm, 25% cold
    const pattern: StreamKind[] = ['hot', 'hot', 'warm', 'cold'];
    const reserveBlocks = opPct === 28 ? 2 : 1;
    const maxActiveBlocks = BLOCK_COUNT - reserveBlocks;

    const invalidateOlderByStream = (stream: StreamKind) => {
      // Hot overwrites frequently, warm moderately, cold rarely
      const prob = stream === 'hot' ? 0.65 : stream === 'warm' ? 0.25 : 0.05;
      for (const blk of curBlocks) {
        for (const p of blk.pages) {
          if (p.valid && p.stream === stream && ((p.id + curPageId) % 100) / 100 < prob) {
            p.valid = false;
          }
        }
      }
    };

    const runGcIfNeeded = (targetStream?: StreamKind) => {
      const usedBlocks = curBlocks.filter((b) => b.pages.length >= PAGES_PER_BLOCK).length;
      if (usedBlocks < maxActiveBlocks) return;

      // Pick victim with fewest valid pages (greedy GC)
      const fullBlocks = curBlocks.filter((b) => b.pages.length >= PAGES_PER_BLOCK);
      if (fullBlocks.length === 0) return;
      fullBlocks.sort(
        (a, b) =>
          a.pages.filter((p) => p.valid).length - b.pages.filter((p) => p.valid).length
      );
      const victim = fullBlocks[0];
      const survivors = victim.pages.filter((p) => p.valid);

      // Copy valid survivors to another open block (or erase clean if 0 survivors)
      for (const surv of survivors) {
        curNand += 1;
        curGc += 1;
        const dest = curBlocks.find(
          (b) =>
            b.id !== victim.id &&
            b.pages.length < PAGES_PER_BLOCK &&
            (placement === 'ftl' || b.ruh === surv.stream)
        );
        if (dest) {
          dest.pages.push({ ...surv });
        }
      }
      victim.pages = [];
      if (placement !== 'ftl' && targetStream && victim.ruh === undefined) {
        victim.ruh = targetStream;
      }
    };

    for (let i = 0; i < burstCount; i++) {
      const stream = pattern[(curPageId + i) % pattern.length];
      invalidateOlderByStream(stream);
      runGcIfNeeded(stream);

      let targetBlock: EraseBlock | undefined;
      if (placement === 'ftl') {
        targetBlock = curBlocks.find((b) => b.pages.length < PAGES_PER_BLOCK);
      } else {
        targetBlock = curBlocks.find(
          (b) => b.ruh === stream && b.pages.length < PAGES_PER_BLOCK
        );
        if (!targetBlock) {
          targetBlock = curBlocks.find((b) => b.pages.length === 0);
          if (targetBlock) targetBlock.ruh = stream;
        }
      }

      if (!targetBlock) {
        runGcIfNeeded(stream);
        targetBlock = curBlocks.find((b) => b.pages.length < PAGES_PER_BLOCK);
      }

      if (targetBlock) {
        targetBlock.pages.push({ id: curPageId++, stream, valid: true });
        curHost += 1;
        curNand += 1;
      }
    }

    setBlocks(curBlocks);
    setHostWrites(curHost);
    setNandWrites(curNand);
    setGcCopies(curGc);
    setNextPageId(curPageId);
    setPulseRevision((r) => r + 1);

    const wa = curHost > 0 ? (curNand / curHost).toFixed(2) : '1.00';
    setLastTrace(
      placement === 'ftl'
        ? `Committed ${burstCount} mixed writes into shared FTL blocks. Hot churn left stranded Cold pages inside victim blocks, forcing ${curGc} GC copies (WA = ${wa}x).`
        : `${placement.toUpperCase()} isolated streams into dedicated ${
            placement === 'zns' ? 'append zones' : 'Reclaim Units (RUH)'
          }. Victim blocks reclaim with near-zero live-page copying (${curGc} GC copies, WA = ${wa}x).`
    );
  };

  const waValue = hostWrites > 0 ? nandWrites / hostWrites : 1;

  return (
    <CustomLab
      title="NVMe Multi-Queue, SPDK Polling & ZNS/FDP Write-Amplification Lab"
      badge="Hardware + Placement Sim"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${labMode === 'queues' ? 'active' : ''}`}
            onClick={() => setLabMode('queues')}
          >
            <Cpu size={13} /> Part A: AHCI vs NVMe vs SPDK
          </button>
          <button
            type="button"
            className={`step-btn ${labMode === 'placement' ? 'active' : ''}`}
            onClick={() => setLabMode('placement')}
          >
            <Layers size={13} /> Part B: FTL vs ZNS vs FDP WA
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {labMode === 'queues' ? (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="prim-controls">
                {(
                  [
                    { id: 'ahci', label: 'AHCI SATA (1Q × 32)' },
                    { id: 'nvme-irq', label: 'NVMe Kernel IRQ (blk-mq)' },
                    { id: 'spdk-poll', label: 'SPDK Userspace Polled' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`step-btn ${proto === item.id ? 'primary' : ''}`}
                    onClick={() => setProto(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <label className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span>Cores:</span>
                  {[1, 4, 16, 64].map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`step-btn ${cores === c ? 'active' : ''}`}
                      onClick={() => setCores(c)}
                    >
                      {c}
                    </button>
                  ))}
                </label>

                <label className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span>QD/core:</span>
                  {[1, 8, 16, 32].map((q) => (
                    <button
                      key={q}
                      type="button"
                      className={`step-btn ${qdPerCore === q ? 'active' : ''}`}
                      onClick={() => setQdPerCore(q)}
                    >
                      {q}
                    </button>
                  ))}
                </label>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '0.6rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Active Queue Pairs</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {queueMetrics.queues} SQ/CQ
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {proto === 'ahci' ? 'Max 32 commands total' : `Effective QD = ${queueMetrics.effectiveQd}`}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">4K Random Read IOPS</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: proto === 'ahci' ? 'var(--danger)' : 'var(--ok)' }}>
                  {queueMetrics.iopsK >= 1000
                    ? `${(queueMetrics.iopsK / 1000).toFixed(2)}M`
                    : `${queueMetrics.iopsK}K`}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {proto === 'ahci' ? 'SATA 6 Gbps + lock ceiling' : proto === 'nvme-irq' ? 'IRQ + blk-mq path' : 'Zero-syscall PMD'}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>p99 Latency (μs)</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: queueMetrics.p99Us > 200 ? 'var(--danger)' : 'var(--teal)' }}>
                  {queueMetrics.p99Us} μs
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {proto === 'spdk-poll' ? 'No IRQ wake jitter' : proto === 'nvme-irq' ? 'Context/IRQ wake cost' : 'Spinlock queueing'}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Spinlock / Kernel Tax</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: proto === 'ahci' ? 'var(--danger)' : proto === 'nvme-irq' ? 'var(--warn)' : 'var(--ok)' }}>
                  {proto === 'ahci' ? `${queueMetrics.lockWaitPct}% lock` : `${queueMetrics.cpuSyscallPct}% kern`}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {queueMetrics.mmioPerIo}
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Core-to-Queue Contention Topology ({cores} Host Cores)</div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                  alignItems: 'center',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    {proto === 'ahci'
                      ? `All ${cores} cores contend on 1 shared HBA lock & 32-bit Command Issue bitmask (PxCI).`
                      : proto === 'nvme-irq'
                      ? `Each core submits to its private SQ[core] and receives pinned MSI-X completions on CQ[core] via kernel blk-mq.`
                      : `Each SPDK reactor pins 1 private SQ/CQ pair in userspace hugepages and polls CQ Phase Bit with zero kernel crossings.`}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {Array.from({ length: Math.min(cores, 16) }, (_, idx) => (
                      <span
                        key={idx}
                        className="mono"
                        style={{
                          fontSize: '0.7rem',
                          padding: '0.18rem 0.4rem',
                          borderRadius: 4,
                          border: `1px solid ${proto === 'ahci' && cores > 1 ? 'var(--danger-border)' : 'var(--accent-border)'}`,
                          background: proto === 'ahci' && cores > 1 ? 'var(--danger-soft)' : 'var(--accent-soft)',
                          color: proto === 'ahci' && cores > 1 ? 'var(--danger)' : 'var(--accent)',
                        }}
                      >
                        Core {idx} → {proto === 'ahci' ? 'LOCK → SQ0' : `SQ${idx}/CQ${idx}`}
                      </span>
                    ))}
                    {cores > 16 && (
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', padding: '0.18rem 0.3rem' }}>
                        +{cores - 16} more cores
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className={`lab-banner ${
                    proto === 'ahci' && cores > 4 ? 'lab-banner--danger' : proto === 'spdk-poll' ? 'lab-banner--ok' : ''
                  }`}
                  style={{ minWidth: 0, margin: 0 }}
                >
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                    <strong>Hardware Path:</strong>{' '}
                    {proto === 'ahci'
                      ? 'Core writes 32-slot FIS -> uncacheable MMIO poll -> IRQ shares 1 vector -> cache-line ping-pong across cores.'
                      : proto === 'nvme-irq'
                      ? 'Core writes 64B SQE to local DRAM -> 1 PCIe TLP doorbell write -> NVMe DMA reads PRP -> MSI-X interrupt wakes kblockd.'
                      : 'Core writes 64B SQE -> writes shadowed doorbell -> polls local DRAM CQ phase bit (P) at L1/LLC speed (~50 μs p99, 0 interrupts).'}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="prim-controls">
                {(
                  [
                    { id: 'ftl', label: 'Standard Block FTL (Mixed)' },
                    { id: 'zns', label: 'ZNS (Append-Only Zones)' },
                    { id: 'fdp', label: 'FDP (Reclaim Unit Handles)' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`step-btn ${placement === m.id ? 'primary' : ''}`}
                    onClick={() => resetPlacement(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>OP:</span>
                {([7, 28] as const).map((op) => (
                  <button
                    key={op}
                    type="button"
                    className={`step-btn ${opPct === op ? 'active' : ''}`}
                    onClick={() => setOpPct(op)}
                  >
                    {op}%
                  </button>
                ))}
                <button type="button" className="step-btn primary" onClick={() => runWriteBurst(12)}>
                  <Play size={13} /> Burst 12 Mixed Writes
                </button>
                <button type="button" className="step-btn" onClick={() => runWriteBurst(24)}>
                  <Zap size={13} /> +24 Writes
                </button>
                <button type="button" className="step-btn" onClick={() => resetPlacement(placement)}>
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', fontSize: '0.76rem' }}>
              {(['hot', 'warm', 'cold'] as const).map((s) => (
                <span
                  key={s}
                  className="mono"
                  style={{
                    padding: '0.18rem 0.5rem',
                    borderRadius: 4,
                    background: STREAM_META[s].bg,
                    border: `1px solid ${STREAM_META[s].bd}`,
                    color: STREAM_META[s].color,
                  }}
                >
                  ■ {STREAM_META[s].label} ({STREAM_META[s].ttl})
                </span>
              ))}
              <span
                className="mono"
                style={{
                  padding: '0.18rem 0.5rem',
                  borderRadius: 4,
                  background: 'var(--bg-subtle)',
                  border: '1px dashed var(--border-strong)',
                  color: 'var(--text-muted)',
                }}
              >
                □ Stale / Invalidated Page
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.6rem',
              }}
            >
              {blocks.map((blk) => {
                const validCount = blk.pages.filter((p) => p.valid).length;
                const staleCount = blk.pages.length - validCount;
                return (
                  <div
                    key={blk.id}
                    data-nvme-pulse={blk.pages.length > 0 ? 'true' : 'false'}
                    className="panel-box"
                    style={{ minWidth: 0, padding: '0.55rem' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                        {placement === 'zns' ? `Zone #${blk.id}` : placement === 'fdp' ? `RU #${blk.id}` : `Erase Blk #${blk.id}`}
                      </span>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.68rem',
                          color: blk.ruh ? STREAM_META[blk.ruh].color : 'var(--text-muted)',
                        }}
                      >
                        {blk.ruh ? `RUH:${blk.ruh.toUpperCase()}` : `${validCount}V / ${staleCount}S`}
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.25rem' }}>
                      {Array.from({ length: PAGES_PER_BLOCK }, (_, slot) => {
                        const page = blk.pages[slot];
                        if (!page) {
                          return (
                            <div
                              key={slot}
                              className="mono"
                              style={{
                                height: 24,
                                borderRadius: 4,
                                border: '1px dashed var(--border-strong)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.65rem',
                                color: 'var(--text-faint)',
                              }}
                            >
                              free
                            </div>
                          );
                        }
                        const m = STREAM_META[page.stream];
                        return (
                          <div
                            key={slot}
                            className="mono"
                            style={{
                              height: 24,
                              borderRadius: 4,
                              border: `1px solid ${page.valid ? m.bd : 'var(--border-strong)'}`,
                              background: page.valid ? m.bg : 'var(--bg-subtle)',
                              color: page.valid ? m.color : 'var(--text-faint)',
                              opacity: page.valid ? 1 : 0.45,
                              textDecoration: page.valid ? 'none' : 'line-through',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.66rem',
                              fontWeight: 700,
                            }}
                          >
                            {page.stream[0].toUpperCase()}
                            {page.id}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '0.6rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Host Writes</div>
                <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{hostWrites} pages</div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">GC Page Copies</div>
                <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: gcCopies > 0 ? 'var(--danger)' : 'var(--ok)' }}>
                  {gcCopies} pages
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Total NAND Writes</div>
                <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{nandWrites} pages</div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Write Amplification (WA)</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: waValue > 1.25 ? 'var(--danger)' : 'var(--ok)',
                  }}
                >
                  {waValue.toFixed(2)}×
                </div>
              </div>
            </div>

            <div className={`lab-banner ${waValue > 1.25 ? 'lab-banner--warn' : 'lab-banner--ok'}`} style={{ margin: 0 }}>
              <div style={{ fontSize: '0.82rem' }}>
                <strong>Trace:</strong> {lastTrace}
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
