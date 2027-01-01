import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flame, Play, RotateCcw, Scissors, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type OpTier = 7 | 14 | 28 | 50;
type WorkloadMode = 'random' | 'sequential' | 'hotcold';
type GcPolicy = 'greedy' | 'windowed' | 'fifo';
type PageState = 'free' | 'valid' | 'invalid';

const NUM_BLOCKS = 12;
const PAGES_PER_BLOCK = 8;
const TOTAL_PAGES = NUM_BLOCKS * PAGES_PER_BLOCK; // 96

const LOGICAL_LBAS_BY_OP: Record<OpTier, number> = {
  7: 89,  // (96 - 89)/89 = 7.9% OP
  14: 84, // (96 - 84)/84 = 14.3% OP
  28: 75, // (96 - 75)/75 = 28.0% OP
  50: 64, // (96 - 64)/64 = 50.0% OP
};

interface NandBlock {
  id: number;
  pages: PageState[];
  pageLba: (number | null)[];
  eraseCount: number;
}

interface FtlSimState {
  blocks: NandBlock[];
  l2p: (number | null)[]; // lba -> linear physical page index (block*8 + page)
  writeBlock: number;
  writePage: number;
  seqCursor: number;
  hostWrites: number;
  gcCopies: number;
  blockErases: number;
  lastEvent: string;
  lastVictimBlock: number | null;
  slcCacheUsed: number;
  revision: number;
}

function createInitialFtl(op: OpTier): FtlSimState {
  const numLbas = LOGICAL_LBAS_BY_OP[op];
  const blocks: NandBlock[] = Array.from({ length: NUM_BLOCKS }, (_, b) => ({
    id: b,
    pages: Array.from({ length: PAGES_PER_BLOCK }, () => 'free' as PageState),
    pageLba: Array.from({ length: PAGES_PER_BLOCK }, () => null),
    eraseCount: 0,
  }));
  const l2p: (number | null)[] = Array.from({ length: numLbas }, () => null);

  // Pre-fill 100% of logical LBAs sequentially so user starts right in steady-state SSD operation
  let pIdx = 0;
  for (let lba = 0; lba < numLbas; lba++) {
    const b = Math.floor(pIdx / PAGES_PER_BLOCK);
    const p = pIdx % PAGES_PER_BLOCK;
    blocks[b].pages[p] = 'valid';
    blocks[b].pageLba[p] = lba;
    l2p[lba] = pIdx;
    pIdx++;
  }

  const writeBlock = Math.floor(pIdx / PAGES_PER_BLOCK);
  const writePage = pIdx % PAGES_PER_BLOCK;

  return {
    blocks,
    l2p,
    writeBlock,
    writePage,
    seqCursor: 0,
    hostWrites: 0,
    gcCopies: 0,
    blockErases: 0,
    lastEvent: `Pre-filled all ${numLbas} logical LBAs (${TOTAL_PAGES - numLbas} spare OP pages free). Ready for steady-state writes & GC!`,
    lastVictimBlock: null,
    slcCacheUsed: 0,
    revision: 0,
  };
}

function findNextFreeBlock(blocks: NandBlock[], excludeId: number): number {
  for (let i = 0; i < blocks.length; i++) {
    if (i !== excludeId && blocks[i].pages.every((s) => s === 'free')) {
      return i;
    }
  }
  return -1;
}

function countFreePages(blocks: NandBlock[]): number {
  return blocks.reduce(
    (acc, blk) => acc + blk.pages.filter((s) => s === 'free').length,
    0
  );
}

function pickVictimBlock(blocks: NandBlock[], activeWriteBlk: number, policy: GcPolicy, rngSeed: number): number {
  const candidates = blocks.filter(
    (b) => b.id !== activeWriteBlk && b.pages.every((s) => s !== 'free')
  );
  if (candidates.length === 0) {
    // Fallback: any non-active block with at least 1 invalid page
    const partial = blocks.filter(
      (b) => b.id !== activeWriteBlk && b.pages.some((s) => s === 'invalid')
    );
    if (partial.length === 0) return -1;
    return partial.sort(
      (a, b) =>
        a.pages.filter((s) => s === 'valid').length -
        b.pages.filter((s) => s === 'valid').length
    )[0].id;
  }

  if (policy === 'greedy') {
    return candidates.sort((a, b) => {
      const va = a.pages.filter((s) => s === 'valid').length;
      const vb = b.pages.filter((s) => s === 'valid').length;
      if (va !== vb) return va - vb;
      return a.eraseCount - b.eraseCount;
    })[0].id;
  }

  if (policy === 'windowed') {
    // Sample 3 random closed blocks (d-choices) and pick fewest valid pages
    const sample: NandBlock[] = [];
    for (let i = 0; i < Math.min(3, candidates.length); i++) {
      const idx = (rngSeed + i * 7) % candidates.length;
      sample.push(candidates[idx]);
    }
    return sample.sort(
      (a, b) =>
        a.pages.filter((s) => s === 'valid').length -
        b.pages.filter((s) => s === 'valid').length
    )[0].id;
  }

  // FIFO / lowest erase count rotation
  return candidates[(rngSeed) % candidates.length].id;
}

function stepFtlWrites(
  prev: FtlSimState,
  count: number,
  op: OpTier,
  workload: WorkloadMode,
  policy: GcPolicy
): FtlSimState {
  const numLbas = LOGICAL_LBAS_BY_OP[op];
  const blocks: NandBlock[] = prev.blocks.map((b) => ({
    ...b,
    pages: [...b.pages],
    pageLba: [...b.pageLba],
  }));
  const l2p = [...prev.l2p];
  let writeBlock = prev.writeBlock;
  let writePage = prev.writePage;
  let seqCursor = prev.seqCursor;
  let hostWrites = prev.hostWrites;
  let gcCopies = prev.gcCopies;
  let blockErases = prev.blockErases;
  let lastVictimBlock = prev.lastVictimBlock;
  let slcCacheUsed = prev.slcCacheUsed;

  const allocPage = (): { b: number; p: number } => {
    if (writePage >= PAGES_PER_BLOCK || writeBlock < 0 || blocks[writeBlock].pages[writePage] !== 'free') {
      const nb = findNextFreeBlock(blocks, -1);
      if (nb >= 0) {
        writeBlock = nb;
        writePage = 0;
      } else {
        // Need GC right now
        runGc();
      }
    }
    const res = { b: writeBlock, p: writePage };
    writePage++;
    return res;
  };

  const runGc = () => {
    const victimId = pickVictimBlock(blocks, writeBlock, policy, hostWrites + blockErases);
    if (victimId < 0) return;
    const victim = blocks[victimId];
    const validEntries: { lba: number }[] = [];
    for (let p = 0; p < PAGES_PER_BLOCK; p++) {
      if (victim.pages[p] === 'valid' && victim.pageLba[p] !== null) {
        validEntries.push({ lba: victim.pageLba[p]! });
      }
    }

    // Relocate as many valid pages as fit into free pages of other blocks first
    let entryIdx = 0;
    while (entryIdx < validEntries.length) {
      if (writeBlock < 0 || writePage >= PAGES_PER_BLOCK || blocks[writeBlock].pages[writePage] !== 'free') {
        const freeBlk = findNextFreeBlock(blocks, victimId);
        if (freeBlk < 0) break;
        writeBlock = freeBlk;
        writePage = 0;
      }
      const entry = validEntries[entryIdx++];
      blocks[writeBlock].pages[writePage] = 'valid';
      blocks[writeBlock].pageLba[writePage] = entry.lba;
      l2p[entry.lba] = writeBlock * PAGES_PER_BLOCK + writePage;
      writePage++;
      gcCopies++;
    }

    // Erase victim block -> all pages become 'free'
    victim.pages = Array.from({ length: PAGES_PER_BLOCK }, () => 'free');
    victim.pageLba = Array.from({ length: PAGES_PER_BLOCK }, () => null);
    victim.eraseCount += 1;
    blockErases += 1;
    lastVictimBlock = victimId;

    // If no other free block was available, write remaining valid pages into the freshly erased block
    if (entryIdx < validEntries.length || writeBlock < 0 || writePage >= PAGES_PER_BLOCK) {
      writeBlock = victimId;
      writePage = 0;
      while (entryIdx < validEntries.length && writePage < PAGES_PER_BLOCK) {
        const entry = validEntries[entryIdx++];
        blocks[writeBlock].pages[writePage] = 'valid';
        blocks[writeBlock].pageLba[writePage] = entry.lba;
        l2p[entry.lba] = writeBlock * PAGES_PER_BLOCK + writePage;
        writePage++;
        gcCopies++;
      }
    }
  };

  for (let i = 0; i < count; i++) {
    // Pick LBA based on workload
    let targetLba: number;
    if (workload === 'sequential') {
      targetLba = seqCursor % numLbas;
      seqCursor = (seqCursor + 1) % numLbas;
    } else if (workload === 'hotcold') {
      const hotCount = Math.max(1, Math.floor(numLbas * 0.2));
      if (Math.random() < 0.8) {
        targetLba = Math.floor(Math.random() * hotCount);
      } else {
        targetLba = hotCount + Math.floor(Math.random() * (numLbas - hotCount));
      }
    } else {
      targetLba = Math.floor(Math.random() * numLbas);
    }

    // Ensure enough free pages before writing; keep >= 1 free block buffer if possible
    if (countFreePages(blocks) <= 1 || writePage >= PAGES_PER_BLOCK) {
      if (findNextFreeBlock(blocks, -1) < 0 && writePage >= PAGES_PER_BLOCK) {
        runGc();
      }
    }

    // Invalidate old physical location if LBA was mapped
    const oldPhys = l2p[targetLba];
    if (oldPhys !== null) {
      const ob = Math.floor(oldPhys / PAGES_PER_BLOCK);
      const opIdx = oldPhys % PAGES_PER_BLOCK;
      if (blocks[ob].pages[opIdx] === 'valid') {
        blocks[ob].pages[opIdx] = 'invalid';
        blocks[ob].pageLba[opIdx] = null;
      }
    }

    const { b, p } = allocPage();
    blocks[b].pages[p] = 'valid';
    blocks[b].pageLba[p] = targetLba;
    l2p[targetLba] = b * PAGES_PER_BLOCK + p;
    hostWrites += 1;
    slcCacheUsed = Math.min(100, slcCacheUsed + (count >= 16 ? 2.5 : 1.5));
  }

  const waf = hostWrites > 0 ? (hostWrites + gcCopies) / hostWrites : 1;
  return {
    blocks,
    l2p,
    writeBlock,
    writePage,
    seqCursor,
    hostWrites,
    gcCopies,
    blockErases,
    lastVictimBlock,
    slcCacheUsed,
    lastEvent: `Executed ${count} ${workload} host writes → ${blockErases} block erases, ${gcCopies} valid page copies, cumulative WAF = ${waf.toFixed(2)}×.`,
    revision: prev.revision + 1,
  };
}

export function NandFtlGcLab() {
  const { reducedMotion } = useSlidePlayback();
  const [opTier, setOpTier] = useState<OpTier>(14);
  const [workload, setWorkload] = useState<WorkloadMode>('random');
  const [policy, setPolicy] = useState<GcPolicy>('greedy');
  const [sim, setSim] = useState<FtlSimState>(() => createInitialFtl(14));
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || sim.revision === 0 || sim.lastVictimBlock === null || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        `[data-blk="${sim.lastVictimBlock}"]`,
        { boxShadow: '0 0 0 3px var(--warn)', scale: 1.03 },
        { boxShadow: '0 0 0 0px transparent', scale: 1, duration: 0.45, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [sim.revision, sim.lastVictimBlock, reducedMotion]);

  const stats = useMemo(() => {
    let free = 0;
    let valid = 0;
    let invalid = 0;
    for (const blk of sim.blocks) {
      for (const p of blk.pages) {
        if (p === 'free') free++;
        else if (p === 'valid') valid++;
        else invalid++;
      }
    }
    const waf = sim.hostWrites > 0 ? (sim.hostWrites + sim.gcCopies) / sim.hostWrites : 1;
    const maxErases = Math.max(...sim.blocks.map((b) => b.eraseCount));
    const minErases = Math.min(...sim.blocks.map((b) => b.eraseCount));
    const slcExhausted = sim.slcCacheUsed >= 100;
    return { free, valid, invalid, waf, maxErases, minErases, slcExhausted };
  }, [sim]);

  const handleOpChange = (nextOp: OpTier) => {
    setOpTier(nextOp);
    setSim(createInitialFtl(nextOp));
  };

  const handleTrim = () => {
    setSim((prev) => {
      const blocks = prev.blocks.map((b) => ({
        ...b,
        pages: [...b.pages],
        pageLba: [...b.pageLba],
      }));
      const l2p = [...prev.l2p];
      let trimmed = 0;
      const target = Math.max(4, Math.floor(l2p.length * 0.2));
      for (let i = 0; i < l2p.length && trimmed < target; i++) {
        const phys = l2p[i];
        if (phys !== null) {
          const b = Math.floor(phys / PAGES_PER_BLOCK);
          const p = phys % PAGES_PER_BLOCK;
          if (blocks[b].pages[p] === 'valid') {
            blocks[b].pages[p] = 'invalid';
            blocks[b].pageLba[p] = null;
            l2p[i] = null;
            trimmed++;
          }
        }
      }
      return {
        ...prev,
        blocks,
        l2p,
        slcCacheUsed: Math.max(0, prev.slcCacheUsed - 35),
        lastEvent: `Issued NVMe DEALLOCATE / TRIM on ${trimmed} deleted LBAs → FTL immediately marked them INVALID without moving them during GC!`,
        revision: prev.revision + 1,
      };
    });
  };

  return (
    <CustomLab
      title="NAND Flash FTL, Garbage Collection & Over-Provisioning WAF Simulator"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setSim((s) => stepFtlWrites(s, 1, opTier, workload, policy))}
          >
            <Play size={13} /> Write 1 Page
          </button>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setSim((s) => stepFtlWrites(s, 16, opTier, workload, policy))}
          >
            <Zap size={13} /> Burst +16
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setSim((s) => stepFtlWrites(s, 100, opTier, workload, policy))}
          >
            <Flame size={13} /> Stress +100
          </button>
          <button type="button" className="step-btn" onClick={handleTrim}>
            <Scissors size={13} /> TRIM 20%
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setSim(createInitialFtl(opTier))}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Controls Row */}
        <div className="lab-grid-3">
          <div className="panel-box">
            <div className="panel-box-title">Over-Provisioning (OP)</div>
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {([7, 14, 28, 50] as OpTier[]).map((op) => (
                <button
                  key={op}
                  type="button"
                  className={`step-btn ${opTier === op ? 'active' : ''}`}
                  onClick={() => handleOpChange(op)}
                >
                  {op}% OP
                </button>
              ))}
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
              {LOGICAL_LBAS_BY_OP[opTier]} user LBAs / {TOTAL_PAGES} physical pages
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Host Write Workload</div>
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {(
                [
                  ['random', 'Random 4K'],
                  ['sequential', 'Sequential'],
                  ['hotcold', '80/20 Hot'],
                ] as [WorkloadMode, string][]
              ).map(([w, lbl]) => (
                <button
                  key={w}
                  type="button"
                  className={`step-btn ${workload === w ? 'active' : ''}`}
                  onClick={() => setWorkload(w)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">GC Victim Selection</div>
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {(
                [
                  ['greedy', 'Greedy'],
                  ['windowed', 'Windowed (d=3)'],
                  ['fifo', 'FIFO'],
                ] as [GcPolicy, string][]
              ).map(([p, lbl]) => (
                <button
                  key={p}
                  type="button"
                  className={`step-btn ${policy === p ? 'active' : ''}`}
                  onClick={() => setPolicy(p)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Physical NAND Blocks Grid */}
        <div className="panel-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.55rem' }}>
            <div className="panel-box-title" style={{ margin: 0 }}>
              Physical NAND Erase Blocks (12 Blocks × 8 Pages = 96 Pages)
            </div>
            <div style={{ display: 'flex', gap: '0.7rem', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              <span><strong style={{ color: 'var(--accent)' }}>■</strong> Valid ({stats.valid})</span>
              <span><strong style={{ color: 'var(--warn)' }}>■</strong> Invalid/Garbage ({stats.invalid})</span>
              <span><strong style={{ color: 'var(--text-faint)' }}>□</strong> Free/Erased ({stats.free})</span>
            </div>
          </div>

          <div className="lab-grid-4">
            {sim.blocks.map((blk) => {
              const isWriteHead = blk.id === sim.writeBlock;
              return (
                <div
                  key={blk.id}
                  data-blk={blk.id}
                  style={{
                    border: `1.5px solid ${isWriteHead ? 'var(--ok)' : 'var(--border-strong)'}`,
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.45rem 0.55rem',
                    background: 'var(--bg-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: '0.35rem' }}>
                    <span className="mono" style={{ fontWeight: 700, color: isWriteHead ? 'var(--ok)' : 'var(--text)' }}>
                      Blk #{blk.id} {isWriteHead ? '(W)' : ''}
                    </span>
                    <span className="mono" style={{ color: 'var(--text-muted)' }}>
                      P/E: {blk.eraseCount}
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.2rem' }}>
                    {blk.pages.map((pState, idx) => (
                      <div
                        key={idx}
                        title={
                          pState === 'valid'
                            ? `Page ${idx}: Valid (LBA ${blk.pageLba[idx]})`
                            : pState === 'invalid'
                            ? `Page ${idx}: Invalid (Stale)`
                            : `Page ${idx}: Free (Erased)`
                        }
                        style={{
                          height: 15,
                          borderRadius: 3,
                          border:
                            pState === 'free'
                              ? '1px dashed var(--border-strong)'
                              : pState === 'valid'
                              ? '1px solid var(--accent)'
                              : '1px solid var(--warn)',
                          background:
                            pState === 'free'
                              ? 'var(--bg-elevated)'
                              : pState === 'valid'
                              ? 'var(--accent-soft)'
                              : 'var(--warn-soft)',
                          fontSize: '0.62rem',
                          fontFamily: 'var(--font-mono)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color:
                            pState === 'valid'
                              ? 'var(--accent)'
                              : pState === 'invalid'
                              ? 'var(--warn)'
                              : 'var(--text-faint)',
                        }}
                      >
                        {pState === 'valid' ? blk.pageLba[idx] : pState === 'invalid' ? '×' : '·'}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Telemetry & Banner */}
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">FTL &amp; Write Amplification Metrics</div>
            <div className="kv-list">
              <div className="kv-row">
                <span>Host Writes / GC Copies</span>
                <span className="mono">{sim.hostWrites} / {sim.gcCopies} pages</span>
              </div>
              <div className="kv-row">
                <span>Measured Write Amplification (WAF)</span>
                <strong
                  className="mono"
                  style={{
                    color: stats.waf > 2.5 ? 'var(--danger)' : stats.waf > 1.5 ? 'var(--warn)' : 'var(--ok)',
                  }}
                >
                  {stats.waf.toFixed(2)}×
                </strong>
              </div>
              <div className="kv-row">
                <span>Total Block Erases (Min / Max P/E)</span>
                <span className="mono">{sim.blockErases} ({stats.minErases} / {stats.maxErases})</span>
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Dynamic SLC Write Cache Pressure</div>
            <div className="kv-list">
              <div className="kv-row">
                <span>pSLC Burst Buffer Fill</span>
                <strong className="mono" style={{ color: stats.slcExhausted ? 'var(--danger)' : 'var(--ok)' }}>
                  {sim.slcCacheUsed.toFixed(0)}% {stats.slcExhausted ? '(DIRECT QLC/TLC CLIFF!)' : '(Fast pSLC)'}
                </strong>
              </div>
              <div style={{ height: 10, borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${sim.slcCacheUsed}%`,
                    height: '100%',
                    background: stats.slcExhausted ? 'var(--danger)' : 'var(--accent)',
                    transition: reducedMotion ? 'none' : 'width 0.2s ease',
                  }}
                />
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Sustained heavy bursts exhaust the fast SLC staging pool and drop direct TLC/QLC writes 5×–20×.
              </div>
            </div>
          </div>
        </div>

        <div className={`lab-banner ${stats.waf > 2.5 ? 'lab-banner--danger' : stats.waf > 1.4 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
          <div style={{ fontSize: '0.83rem' }}>{sim.lastEvent}</div>
        </div>
      </div>
    </CustomLab>
  );
}
