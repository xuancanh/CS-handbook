import { useMemo, useState } from 'react';
import { Layers, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

const BASE_ADDR = 0x10000; // 64 KiB aligned physical base address
const PAGE_SHIFT = 12; // 4 KiB = 1 << 12
const MAX_ORDER = 4; // Order 4 = 64 KiB (16 x 4 KiB frames)
const TOTAL_FRAMES = 1 << MAX_ORDER; // 16 frames

interface BuddyBlock {
  addr: number; // physical byte address
  order: number; // 0..4 => 4K, 8K, 16K, 32K, 64K
  allocated: boolean;
  allocId: string | null;
  hueIndex: number;
}

interface TraceEntry {
  kind: 'split' | 'alloc' | 'free' | 'coalesce' | 'fail' | 'info';
  text: string;
  formula?: string;
}

const ALLOC_TONES = [
  { bg: 'var(--accent-soft)', border: 'var(--accent)', text: 'var(--accent)' },
  { bg: 'var(--purple-soft)', border: 'var(--purple)', text: 'var(--purple)' },
  { bg: 'var(--ok-soft)', border: 'var(--ok)', text: 'var(--ok)' },
  { bg: 'var(--warn-soft)', border: 'var(--warn)', text: 'var(--warn)' },
  { bg: 'rgba(13, 148, 136, 0.14)', border: 'var(--teal)', text: 'var(--teal)' },
];

function fmtHex(addr: number): string {
  return '0x' + addr.toString(16).padStart(5, '0');
}

function sizeKiB(order: number): number {
  return 4 << order;
}

function buddyAddr(addr: number, order: number): number {
  return addr ^ (1 << (order + PAGE_SHIFT));
}

function initialBlocks(): BuddyBlock[] {
  return [
    {
      addr: BASE_ADDR,
      order: MAX_ORDER,
      allocated: false,
      allocId: null,
      hueIndex: 0,
    },
  ];
}

export function BuddyAllocatorLab() {
  const { reducedMotion } = useSlidePlayback();
  const [blocks, setBlocks] = useState<BuddyBlock[]>(initialBlocks);
  const [nextId, setNextId] = useState(1);
  const [highlightAddrs, setHighlightAddrs] = useState<number[]>([BASE_ADDR]);
  const [highlightMode, setHighlightMode] = useState<'alloc' | 'coalesce' | 'fail'>('alloc');
  const [trace, setTrace] = useState<TraceEntry[]>([
    {
      kind: 'info',
      text: 'Initialized 64 KiB physical zone (16 × 4 KiB frames) as one free order-4 block at 0x10000.',
    },
  ]);

  const freeByOrder = useMemo(() => {
    const lists: BuddyBlock[][] = Array.from({ length: MAX_ORDER + 1 }, () => []);
    for (const b of blocks) {
      if (!b.allocated) lists[b.order].push(b);
    }
    return lists;
  }, [blocks]);

  const stats = useMemo(() => {
    let freeFrames = 0;
    let maxFreeOrder = -1;
    for (const b of blocks) {
      if (!b.allocated) {
        freeFrames += 1 << b.order;
        if (b.order > maxFreeOrder) maxFreeOrder = b.order;
      }
    }
    const usedFrames = TOTAL_FRAMES - freeFrames;
    const maxFreeKiB = maxFreeOrder >= 0 ? sizeKiB(maxFreeOrder) : 0;
    const freeKiB = freeFrames * 4;
    const extFragPct = freeKiB > 0 ? Math.round(((freeKiB - maxFreeKiB) / freeKiB) * 100) : 0;
    return { usedKiB: usedFrames * 4, freeKiB, maxFreeKiB, extFragPct };
  }, [blocks]);

  const allocateOrder = (reqOrder: number) => {
    const sorted = [...blocks].sort((a, b) => a.addr - b.addr);
    // Find lowest-order free block >= reqOrder (tie-break: lowest address)
    let chosenOrder = -1;
    let chosenIdx = -1;
    for (let o = reqOrder; o <= MAX_ORDER; o++) {
      const idx = sorted.findIndex((b) => !b.allocated && b.order === o);
      if (idx !== -1) {
        chosenOrder = o;
        chosenIdx = idx;
        break;
      }
    }

    if (chosenIdx === -1) {
      const reqKiB = sizeKiB(reqOrder);
      setHighlightAddrs([]);
      setHighlightMode('fail');
      setTrace([
        {
          kind: 'fail',
          text: `alloc_pages(order=${reqOrder}, ${reqKiB} KiB) FAILED (-ENOMEM): ${stats.freeKiB} KiB total free, but largest contiguous block is only ${stats.maxFreeKiB} KiB!`,
          formula:
            stats.freeKiB >= reqKiB
              ? 'External fragmentation! Kernel wakes kcompactd to migrate MOVABLE pages.'
              : 'Zone exhausted — triggers kswapd / direct reclaim.',
        },
      ]);
      return;
    }

    const newTrace: TraceEntry[] = [];
    const target = sorted[chosenIdx];
    const nextList = [...sorted];
    nextList.splice(chosenIdx, 1);

    let currAddr = target.addr;
    let currOrder = chosenOrder;
    const touched: number[] = [];

    while (currOrder > reqOrder) {
      const nextOrder = currOrder - 1;
      const rightAddr = currAddr + (1 << (nextOrder + PAGE_SHIFT));
      newTrace.push({
        kind: 'split',
        text: `Split order-${currOrder} (${sizeKiB(currOrder)}K @ ${fmtHex(currAddr)}) → two order-${nextOrder} buddies (${fmtHex(currAddr)} & ${fmtHex(rightAddr)})`,
        formula: `right_buddy = ${fmtHex(currAddr)} ^ (1 << (${nextOrder} + 12)) = ${fmtHex(rightAddr)}`,
      });
      nextList.push({
        addr: rightAddr,
        order: nextOrder,
        allocated: false,
        allocId: null,
        hueIndex: 0,
      });
      touched.push(rightAddr);
      currOrder = nextOrder;
    }

    const label = `A${nextId}`;
    nextList.push({
      addr: currAddr,
      order: reqOrder,
      allocated: true,
      allocId: label,
      hueIndex: (nextId - 1) % ALLOC_TONES.length,
    });
    touched.push(currAddr);

    newTrace.push({
      kind: 'alloc',
      text: `Allocated ${label}: ${sizeKiB(reqOrder)} KiB (order ${reqOrder}) at ${fmtHex(currAddr)}`,
    });

    nextList.sort((a, b) => a.addr - b.addr);
    setBlocks(nextList);
    setNextId((n) => n + 1);
    setHighlightAddrs(touched);
    setHighlightMode('alloc');
    setTrace(newTrace);
  };

  const freeBlock = (addr: number) => {
    const nextList = [...blocks];
    const idx = nextList.findIndex((b) => b.addr === addr && b.allocated);
    if (idx === -1) return;

    const target = nextList[idx];
    const newTrace: TraceEntry[] = [
      {
        kind: 'free',
        text: `Freed ${target.allocId} (${sizeKiB(target.order)} KiB, order ${target.order}) at ${fmtHex(target.addr)}`,
      },
    ];

    nextList.splice(idx, 1);
    let currAddr = target.addr;
    let currOrder = target.order;

    while (currOrder < MAX_ORDER) {
      const bAddr = buddyAddr(currAddr, currOrder);
      const bIdx = nextList.findIndex(
        (b) => !b.allocated && b.order === currOrder && b.addr === bAddr
      );

      if (bIdx === -1) {
        newTrace.push({
          kind: 'info',
          text: `Buddy at ${fmtHex(bAddr)} (order ${currOrder}) is busy or split — stop coalescing.`,
          formula: `buddy = ${fmtHex(currAddr)} ^ (1 << (${currOrder} + 12)) = ${fmtHex(bAddr)}`,
        });
        break;
      }

      nextList.splice(bIdx, 1);
      const mergedAddr = Math.min(currAddr, bAddr);
      const nextOrder = currOrder + 1;
      newTrace.push({
        kind: 'coalesce',
        text: `Coalesced ${fmtHex(currAddr)} + buddy ${fmtHex(bAddr)} → order-${nextOrder} (${sizeKiB(nextOrder)} KiB @ ${fmtHex(mergedAddr)})`,
        formula: `${fmtHex(currAddr)} ^ 0x${(1 << (currOrder + PAGE_SHIFT)).toString(16)} = ${fmtHex(bAddr)} (FREE & order=${currOrder})`,
      });
      currAddr = mergedAddr;
      currOrder = nextOrder;
    }

    nextList.push({
      addr: currAddr,
      order: currOrder,
      allocated: false,
      allocId: null,
      hueIndex: 0,
    });
    nextList.sort((a, b) => a.addr - b.addr);

    setBlocks(nextList);
    setHighlightAddrs([currAddr]);
    setHighlightMode('coalesce');
    setTrace(newTrace);
  };

  const loadFragmentationDemo = () => {
    // Allocate 4x 8K + 4x 4K checkerboard pattern leaving 32 KiB free, max contiguous = 8 KiB!
    const demoBlocks: BuddyBlock[] = [
      { addr: BASE_ADDR + 0x0000, order: 0, allocated: true, allocId: 'A1', hueIndex: 0 },
      { addr: BASE_ADDR + 0x1000, order: 0, allocated: false, allocId: null, hueIndex: 0 },
      { addr: BASE_ADDR + 0x2000, order: 1, allocated: false, allocId: null, hueIndex: 0 },
      { addr: BASE_ADDR + 0x4000, order: 0, allocated: true, allocId: 'A2', hueIndex: 1 },
      { addr: BASE_ADDR + 0x5000, order: 0, allocated: false, allocId: null, hueIndex: 0 },
      { addr: BASE_ADDR + 0x6000, order: 1, allocated: false, allocId: null, hueIndex: 0 },
      { addr: BASE_ADDR + 0x8000, order: 0, allocated: true, allocId: 'A3', hueIndex: 2 },
      { addr: BASE_ADDR + 0x9000, order: 0, allocated: false, allocId: null, hueIndex: 0 },
      { addr: BASE_ADDR + 0xa000, order: 1, allocated: false, allocId: null, hueIndex: 0 },
      { addr: BASE_ADDR + 0xc000, order: 0, allocated: true, allocId: 'A4', hueIndex: 3 },
      { addr: BASE_ADDR + 0xd000, order: 0, allocated: false, allocId: null, hueIndex: 0 },
      { addr: BASE_ADDR + 0xe000, order: 1, allocated: false, allocId: null, hueIndex: 0 },
    ];
    setBlocks(demoBlocks);
    setNextId(5);
    setHighlightAddrs([BASE_ADDR, BASE_ADDR + 0x4000, BASE_ADDR + 0x8000, BASE_ADDR + 0xc000]);
    setHighlightMode('fail');
    setTrace([
      {
        kind: 'info',
        text: 'Loaded external-fragmentation scenario: 48 KiB is FREE, yet four pinned 4 KiB blocks (A1–A4) block any 16 KiB allocation!',
        formula: 'Try clicking "Alloc 16K" to see -ENOMEM, then click A1 to watch cascading XOR coalescing restore a 16 KiB block!',
      },
    ]);
  };

  const reset = () => {
    setBlocks(initialBlocks());
    setNextId(1);
    setHighlightAddrs([BASE_ADDR]);
    setHighlightMode('alloc');
    setTrace([
      {
        kind: 'info',
        text: 'Reset zone to a single 64 KiB free block (order 4 @ 0x10000).',
      },
    ]);
  };

  return (
    <CustomLab
      title="Linux Zoned Buddy Allocator Simulator (64 KiB · Orders 0–4)"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={loadFragmentationDemo}>
            <Sparkles size={13} /> Fragment Demo
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {/* Controls Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {[0, 1, 2, 3].map((o) => (
            <button
              key={o}
              type="button"
              className="step-btn primary"
              onClick={() => allocateOrder(o)}
            >
              + Alloc {sizeKiB(o)}K (o={o})
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            gap: '0.85rem',
            fontSize: '0.78rem',
            color: 'var(--text-secondary)',
            flexWrap: 'wrap',
          }}
        >
          <span>
            Used: <strong className="mono">{stats.usedKiB}K</strong> / 64K
          </span>
          <span>
            Max Free: <strong className="mono">{stats.maxFreeKiB}K</strong>
          </span>
          <span>
            Ext. Frag:{' '}
            <strong
              className="mono"
              style={{ color: stats.extFragPct >= 50 ? 'var(--danger)' : 'var(--ok)' }}
            >
              {stats.extFragPct}%
            </strong>
          </span>
        </div>
      </div>

      {/* Physical Memory Strip */}
      <div className="panel-box" style={{ padding: '0.75rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.5rem',
          }}
        >
          <span className="panel-box-title" style={{ margin: 0 }}>
            Physical Memory Strip (click any allocated block to Free &amp; trigger XOR coalescing)
          </span>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            buddy = addr ^ (1 &lt;&lt; (order + 12))
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            width: '100%',
            gap: '3px',
            minHeight: '72px',
            alignItems: 'stretch',
          }}
        >
          {blocks.map((block) => {
            const frames = 1 << block.order;
            const widthPct = (frames / TOTAL_FRAMES) * 100;
            const tone = ALLOC_TONES[block.hueIndex % ALLOC_TONES.length];
            const isHighlighted = highlightAddrs.includes(block.addr);

            return (
              <button
                key={`${block.addr}-${block.order}-${block.allocated ? 'a' : 'f'}`}
                type="button"
                disabled={!block.allocated}
                onClick={() => block.allocated && freeBlock(block.addr)}
                title={
                  block.allocated
                    ? `Click to Free ${block.allocId} (${sizeKiB(block.order)} KiB @ ${fmtHex(block.addr)})`
                    : `Free order-${block.order} block (${sizeKiB(block.order)} KiB @ ${fmtHex(block.addr)})`
                }
                style={{
                  flex: `0 0 calc(${widthPct}% - 3px)`,
                  minWidth: 0,
                  borderRadius: '6px',
                  padding: '0.35rem 0.2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  cursor: block.allocated ? 'pointer' : 'default',
                  transition: reducedMotion ? 'none' : 'all 220ms ease',
                  background: block.allocated ? tone.bg : 'var(--bg-subtle)',
                  border: block.allocated
                    ? `1.5px solid ${tone.border}`
                    : isHighlighted && highlightMode === 'coalesce'
                    ? '2px solid var(--ok)'
                    : '1.5px dashed var(--border-strong)',
                  boxShadow: isHighlighted
                    ? highlightMode === 'coalesce'
                      ? '0 0 0 2px var(--ok-soft)'
                      : '0 0 0 2px var(--accent-soft)'
                    : 'none',
                  color: block.allocated ? tone.text : 'var(--text-muted)',
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: frames === 1 ? '0.68rem' : '0.76rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {block.allocated ? (
                    <>
                      {block.allocId}
                      {frames >= 2 && <Trash2 size={11} />}
                    </>
                  ) : (
                    `FREE`
                  )}
                </span>
                <span className="mono" style={{ fontSize: '0.67rem', opacity: 0.9 }}>
                  {sizeKiB(block.order)}K
                </span>
                {frames >= 2 && (
                  <span className="mono" style={{ fontSize: '0.62rem', opacity: 0.72 }}>
                    {fmtHex(block.addr)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Frame address ruler */}
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.64rem',
            color: 'var(--text-faint)',
            marginTop: '0.35rem',
          }}
        >
          <span>0x10000</span>
          <span>0x14000 (+16K)</span>
          <span>0x18000 (+32K)</span>
          <span>0x1c000 (+48K)</span>
          <span>0x20000</span>
        </div>
      </div>

      {/* Bottom Split: Free-Area Lists & Live Operation Trace */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Layers size={13} />
            <span>zone-&gt;free_area[0..4] Lists</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {[0, 1, 2, 3, 4].map((o) => {
              const items = freeByOrder[o];
              return (
                <div
                  key={o}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.75rem',
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      width: '74px',
                      flexShrink: 0,
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    o={o} ({sizeKiB(o)}K)
                  </span>
                  <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                    {items.length === 0 ? (
                      <span className="mono" style={{ color: 'var(--text-faint)', fontSize: '0.72rem' }}>
                        ∅
                      </span>
                    ) : (
                      items.map((b) => (
                        <span
                          key={b.addr}
                          className="mono"
                          style={{
                            padding: '1px 6px',
                            borderRadius: '4px',
                            fontSize: '0.71rem',
                            background: 'var(--ok-soft)',
                            border: '1px solid var(--ok-border)',
                            color: 'var(--ok)',
                          }}
                        >
                          {fmtHex(b.addr)}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <div className="panel-box-title">Last Operation Trace (Split / XOR Coalesce)</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '132px', overflowY: 'auto' }}>
            {trace.map((entry, idx) => (
              <div
                key={idx}
                style={{
                  fontSize: '0.76rem',
                  padding: '0.3rem 0.45rem',
                  borderRadius: '5px',
                  background:
                    entry.kind === 'fail'
                      ? 'var(--danger-soft)'
                      : entry.kind === 'coalesce'
                      ? 'var(--ok-soft)'
                      : entry.kind === 'split'
                      ? 'var(--warn-soft)'
                      : 'var(--bg-subtle)',
                  borderLeft: `3px solid ${
                    entry.kind === 'fail'
                      ? 'var(--danger)'
                      : entry.kind === 'coalesce'
                      ? 'var(--ok)'
                      : entry.kind === 'split'
                      ? 'var(--warn)'
                      : 'var(--accent)'
                  }`,
                }}
              >
                <div style={{ color: 'var(--text)' }}>{entry.text}</div>
                {entry.formula && (
                  <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {entry.formula}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
