import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlignLeft,
  ArrowDownUp,
  Box,
  Cpu,
  Layers,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'struct' | 'arena';

interface StructFieldDef {
  id: string;
  name: string;
  cType: string;
  rustType: string;
  size: number;
  align: number;
  tone: 'accent' | 'purple' | 'teal' | 'warn' | 'ok';
}

interface PlacedField {
  field: StructFieldDef;
  offset: number;
  padBefore: number;
}

interface StructLayoutResult {
  placed: PlacedField[];
  structAlign: number;
  rawEnd: number;
  tailPadding: number;
  totalSize: number;
  payloadBytes: number;
  paddingBytes: number;
  cacheLines: number;
}

const TONE_STYLE: Record<
  StructFieldDef['tone'],
  { fg: string; bg: string; bd: string }
> = {
  accent: { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
  purple: { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
  teal: { fg: 'var(--teal)', bg: 'var(--teal-soft)', bd: 'var(--teal-border)' },
  warn: { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
  ok: { fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' },
};

const PRESET_FIELDS: Record<string, { label: string; packed: boolean; note: string; fields: StructFieldDef[] }> = {
  naive_packet: {
    label: 'Naive PacketHdr (C order)',
    packed: false,
    note: 'Interleaving 1B, 8B, 2B, 4B, 1B fields inserts 7B internal padding + 7B tail padding (32B total for 16B of data!).',
    fields: [
      { id: 'f1', name: 'version', cType: 'uint8_t', rustType: 'u8', size: 1, align: 1, tone: 'teal' },
      { id: 'f2', name: 'seq_id', cType: 'uint64_t', rustType: 'u64', size: 8, align: 8, tone: 'accent' },
      { id: 'f3', name: 'flags', cType: 'uint16_t', rustType: 'u16', size: 2, align: 2, tone: 'purple' },
      { id: 'f4', name: 'crc32', cType: 'uint32_t', rustType: 'u32', size: 4, align: 4, tone: 'ok' },
      { id: 'f5', name: 'tag', cType: 'uint8_t', rustType: 'u8', size: 1, align: 1, tone: 'warn' },
    ],
  },
  reordered_packet: {
    label: 'Sorted PacketHdr (Align ↓)',
    packed: false,
    note: 'Sorting fields by descending alignment (what Rust #[repr(Rust)] does automatically) eliminates ALL 16 bytes of padding!',
    fields: [
      { id: 'f2', name: 'seq_id', cType: 'uint64_t', rustType: 'u64', size: 8, align: 8, tone: 'accent' },
      { id: 'f4', name: 'crc32', cType: 'uint32_t', rustType: 'u32', size: 4, align: 4, tone: 'ok' },
      { id: 'f3', name: 'flags', cType: 'uint16_t', rustType: 'u16', size: 2, align: 2, tone: 'purple' },
      { id: 'f1', name: 'version', cType: 'uint8_t', rustType: 'u8', size: 1, align: 1, tone: 'teal' },
      { id: 'f5', name: 'tag', cType: 'uint8_t', rustType: 'u8', size: 1, align: 1, tone: 'warn' },
    ],
  },
  packed_trap: {
    label: '__attribute__((packed)) Trap',
    packed: true,
    note: 'Zero padding (16B), but seq_id starts at offset 1! Taking &hdr.seq_id creates an unaligned pointer (UB in C/Rust; SIGBUS on strict-align targets).',
    fields: [
      { id: 'f1', name: 'version', cType: 'uint8_t', rustType: 'u8', size: 1, align: 1, tone: 'teal' },
      { id: 'f2', name: 'seq_id', cType: 'uint64_t', rustType: 'u64', size: 8, align: 8, tone: 'accent' },
      { id: 'f3', name: 'flags', cType: 'uint16_t', rustType: 'u16', size: 2, align: 2, tone: 'purple' },
      { id: 'f4', name: 'crc32', cType: 'uint32_t', rustType: 'u32', size: 4, align: 4, tone: 'ok' },
      { id: 'f5', name: 'tag', cType: 'uint8_t', rustType: 'u8', size: 1, align: 1, tone: 'warn' },
    ],
  },
  false_sharing: {
    label: 'Cache-Line Padded Counters',
    packed: false,
    note: 'Two hot atomic counters padded to alignas(64) occupy separate 64B MESI cache lines, avoiding cross-core RFO invalidation storms.',
    fields: [
      { id: 'c1', name: 'worker0_ops', cType: 'alignas(64) atomic_u64', rustType: 'CachePadded<AtomicU64>', size: 8, align: 64, tone: 'accent' },
      { id: 'c2', name: 'worker1_ops', cType: 'alignas(64) atomic_u64', rustType: 'CachePadded<AtomicU64>', size: 8, align: 64, tone: 'ok' },
    ],
  },
};

function alignUp(val: number, align: number): number {
  return (val + align - 1) & ~(align - 1);
}

function computeStructLayout(fields: StructFieldDef[], packed: boolean): StructLayoutResult {
  let cursor = 0;
  let maxAlign = 1;
  let payloadBytes = 0;
  const placed: PlacedField[] = [];

  for (const field of fields) {
    const effAlign = packed ? 1 : field.align;
    if (effAlign > maxAlign) maxAlign = effAlign;
    const offset = alignUp(cursor, effAlign);
    const padBefore = offset - cursor;
    placed.push({ field, offset, padBefore });
    cursor = offset + field.size;
    payloadBytes += field.size;
  }

  const structAlign = packed ? 1 : maxAlign;
  const totalSize = alignUp(cursor, structAlign);
  const tailPadding = totalSize - cursor;
  const paddingBytes = totalSize - payloadBytes;
  const cacheLines = Math.max(1, Math.ceil(totalSize / 64));

  return {
    placed,
    structAlign,
    rawEnd: cursor,
    tailPadding,
    totalSize,
    payloadBytes,
    paddingBytes,
    cacheLines,
  };
}

interface ArenaAlloc {
  id: number;
  label: string;
  size: number;
  align: number;
  slabIdx: number;
  offset: number;
  alignWaste: number;
  gen: number;
  tone: StructFieldDef['tone'];
}

interface ArenaSlab {
  idx: number;
  capacity: number;
  cursor: number;
  wasteBytes: number;
  payloadBytes: number;
}

interface ArenaState {
  slabCap: number;
  generation: number;
  nextAllocId: number;
  slabs: ArenaSlab[];
  allocs: ArenaAlloc[];
  staleHandles: { id: number; gen: number; label: string }[];
  lastMsg: string;
  msgTone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

function createInitialArena(slabCap = 64): ArenaState {
  return {
    slabCap,
    generation: 1,
    nextAllocId: 1,
    slabs: [{ idx: 0, capacity: slabCap, cursor: 0, wasteBytes: 0, payloadBytes: 0 }],
    allocs: [],
    staleHandles: [],
    lastMsg: `Arena initialized: Slab #0 (${slabCap} B) ready. cursor = 0, generation = 1.`,
    msgTone: 'default',
    revision: 0,
  };
}

export function MemoryArenaAlignmentLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('struct');

  // Struct Layout state
  const [presetKey, setPresetKey] = useState<string>('naive_packet');
  const [fields, setFields] = useState<StructFieldDef[]>(PRESET_FIELDS.naive_packet.fields);
  const [isPacked, setIsPacked] = useState<boolean>(false);
  const [selectedFieldId, setSelectedFieldId] = useState<string>('f2');
  const [structRevision, setStructRevision] = useState<number>(0);

  // Arena Allocator state
  const [arena, setArena] = useState<ArenaState>(() => createInitialArena(64));

  const rootRef = useRef<HTMLDivElement>(null);

  const layout = useMemo(() => computeStructLayout(fields, isPacked), [fields, isPacked]);
  const selectedPlaced =
    layout.placed.find((p) => p.field.id === selectedFieldId) ?? layout.placed[0];

  // Build flat byte map for Struct Layout (capped at 128B for crisp 8B/row display)
  const byteCells = useMemo(() => {
    const cells: Array<{
      byteIdx: number;
      kind: 'field' | 'pad' | 'tail';
      field?: StructFieldDef;
      isStart?: boolean;
      unaligned?: boolean;
    }> = [];

    for (let i = 0; i < layout.totalSize; i++) {
      cells.push({ byteIdx: i, kind: 'tail' });
    }

    for (const p of layout.placed) {
      for (let b = p.offset - p.padBefore; b < p.offset; b++) {
        cells[b] = { byteIdx: b, kind: 'pad' };
      }
      const unaligned = p.offset % p.field.align !== 0;
      for (let b = p.offset; b < p.offset + p.field.size; b++) {
        cells[b] = {
          byteIdx: b,
          kind: 'field',
          field: p.field,
          isStart: b === p.offset,
          unaligned,
        };
      }
    }
    return cells;
  }, [layout]);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    if (tab === 'struct' && structRevision > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '[data-struct-cell]',
          { opacity: 0.45, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.25, stagger: 0.004, ease: 'power2.out' }
        );
      }, rootRef);
      return () => ctx.revert();
    }
    if (tab === 'arena' && arena.revision > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '[data-arena-latest="true"]',
          { scale: 0.92, boxShadow: '0 0 0 3px var(--accent)' },
          { scale: 1, boxShadow: '0 0 0 0px transparent', duration: 0.4, ease: 'power2.out' }
        );
      }, rootRef);
      return () => ctx.revert();
    }
  }, [tab, structRevision, arena.revision, reducedMotion]);

  const applyPreset = (key: string) => {
    const p = PRESET_FIELDS[key];
    setPresetKey(key);
    setFields(p.fields);
    setIsPacked(p.packed);
    setSelectedFieldId(p.fields[0]?.id ?? '');
    setStructRevision((r) => r + 1);
  };

  const sortFieldsDesc = () => {
    const sorted = [...fields].sort((a, b) => b.align - a.align || b.size - a.size);
    setFields(sorted);
    setIsPacked(false);
    setPresetKey('custom');
    setStructRevision((r) => r + 1);
  };

  const addCustomField = (cType: string, rustType: string, size: number, align: number, tone: StructFieldDef['tone']) => {
    if (fields.length >= 8) return;
    const id = `u${Date.now()}_${fields.length}`;
    const next: StructFieldDef = {
      id,
      name: `fld_${fields.length}`,
      cType,
      rustType,
      size,
      align,
      tone,
    };
    setFields((prev) => [...prev, next]);
    setSelectedFieldId(id);
    setPresetKey('custom');
    setStructRevision((r) => r + 1);
  };

  const removeField = (id: string) => {
    if (fields.length <= 1) return;
    setFields((prev) => prev.filter((f) => f.id !== id));
    setPresetKey('custom');
    setStructRevision((r) => r + 1);
  };

  const allocInArena = (label: string, size: number, align: number, tone: StructFieldDef['tone']) => {
    setArena((prev) => {
      if (size > prev.slabCap) {
        return {
          ...prev,
          lastMsg: `Request ${label} (${size}B) exceeds slab size (${prev.slabCap}B) — routed to dedicated large-object mmap.`,
          msgTone: 'warn',
          revision: prev.revision + 1,
        };
      }

      const slabs = prev.slabs.map((s) => ({ ...s }));
      let target = slabs[slabs.length - 1];
      let alignedOffset = alignUp(target.cursor, align);
      let newSlabCreated = false;

      if (alignedOffset + size > target.capacity) {
        target = {
          idx: slabs.length,
          capacity: prev.slabCap,
          cursor: 0,
          wasteBytes: 0,
          payloadBytes: 0,
        };
        slabs.push(target);
        alignedOffset = 0;
        newSlabCreated = true;
      }

      const alignWaste = alignedOffset - target.cursor;
      target.wasteBytes += alignWaste;
      target.payloadBytes += size;
      target.cursor = alignedOffset + size;

      const alloc: ArenaAlloc = {
        id: prev.nextAllocId,
        label,
        size,
        align,
        slabIdx: target.idx,
        offset: alignedOffset,
        alignWaste,
        gen: prev.generation,
        tone,
      };

      return {
        ...prev,
        slabs,
        allocs: [...prev.allocs, alloc],
        nextAllocId: prev.nextAllocId + 1,
        lastMsg: newSlabCreated
          ? `Slab #${target.idx - 1} full → chained new Slab #${target.idx} (${prev.slabCap}B) without realloc! Existing pointers stay valid. Allocated ${label} @ [slab=${target.idx}, off=${alignedOffset}, gen=${prev.generation}].`
          : `Bumped cursor in Slab #${target.idx}: aligned to ${align}B (+${alignWaste}B pad) → off=${alignedOffset}..${alignedOffset + size}. Handle(id=${alloc.id}, gen=${prev.generation}).`,
        msgTone: newSlabCreated ? 'warn' : 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const resetArena = () => {
    setArena((prev) => {
      const nextGen = prev.generation + 1;
      const stale = prev.allocs.slice(-3).map((a) => ({ id: a.id, gen: a.gen, label: a.label }));
      return {
        slabCap: prev.slabCap,
        generation: nextGen,
        nextAllocId: prev.nextAllocId,
        slabs: [{ idx: 0, capacity: prev.slabCap, cursor: 0, wasteBytes: 0, payloadBytes: 0 }],
        allocs: [],
        staleHandles: stale,
        lastMsg: `O(1) Arena Reset! Slab #0 cursor rewound to 0; generation bumped ${prev.generation} → ${nextGen}. Any deref of old gen=${prev.generation} handles now fails generation check instead of silent UAF.`,
        msgTone: 'danger',
        revision: prev.revision + 1,
      };
    });
  };

  const efficiencyPct =
    layout.totalSize > 0 ? Math.round((layout.payloadBytes / layout.totalSize) * 100) : 100;

  return (
    <CustomLab
      title="Interactive Lab: Struct Alignment, Cache Lines & Arena Slab Tracer"
      badge="Live Simulator"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'struct' ? 'primary' : ''}`}
            onClick={() => setTab('struct')}
          >
            <AlignLeft size={13} /> Struct Padding &amp; Cache Lines
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'arena' ? 'primary' : ''}`}
            onClick={() => setTab('arena')}
          >
            <Layers size={13} /> Bump Arena &amp; Generation Handles
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tab === 'struct' ? (
          <>
            {/* Preset & Mutation Controls */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              {Object.entries(PRESET_FIELDS).map(([key, p]) => (
                <button
                  key={key}
                  type="button"
                  className={`step-btn ${presetKey === key ? 'active' : ''}`}
                  onClick={() => applyPreset(key)}
                >
                  {p.label}
                </button>
              ))}
              <button type="button" className="step-btn" onClick={sortFieldsDesc}>
                <ArrowDownUp size={13} /> Sort Align ↓
              </button>
              <button
                type="button"
                className={`step-btn ${isPacked ? 'danger-active' : ''}`}
                onClick={() => {
                  setIsPacked((v) => !v);
                  setPresetKey('custom');
                  setStructRevision((r) => r + 1);
                }}
              >
                <ShieldAlert size={13} /> {isPacked ? 'Packed: ON (UB risk)' : 'Packed: OFF'}
              </button>
            </div>

            {/* Banner */}
            <div
              className={`lab-banner ${
                isPacked
                  ? 'lab-banner--danger'
                  : layout.paddingBytes === 0
                  ? 'lab-banner--ok'
                  : 'lab-banner--warn'
              }`}
              style={{ fontSize: '0.82rem' }}
            >
              {PRESET_FIELDS[presetKey]?.note ??
                (isPacked
                  ? 'Packed ABI active: struct alignment forced to 1. Direct pointer casts to multi-byte fields invoke UB!'
                  : `Custom struct: ${layout.payloadBytes}B payload + ${layout.paddingBytes}B padding = ${layout.totalSize}B (${efficiencyPct}% dense).`)}
            </div>

            {/* Metrics + Byte Grid */}
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              {/* Left: Byte Layout Grid (8 bytes per row) */}
              <div className="panel-box">
                <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Memory Byte Map (8B / row · 64B = 1 cache line)</span>
                  <span className="mono" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    sizeof={layout.totalSize}, alignof={layout.structAlign}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                  {Array.from({ length: Math.ceil(byteCells.length / 8) }).map((_, rowIdx) => {
                    const rowOffset = rowIdx * 8;
                    const isNewCacheLine = rowOffset > 0 && rowOffset % 64 === 0;
                    const rowCells = byteCells.slice(rowOffset, rowOffset + 8);
                    return (
                      <div key={rowIdx}>
                        {isNewCacheLine && (
                          <div
                            className="mono"
                            style={{
                              fontSize: '0.68rem',
                              color: 'var(--purple)',
                              borderTop: '1.5px dashed var(--purple)',
                              paddingTop: '0.18rem',
                              margin: '0.22rem 0 0.18rem',
                            }}
                          >
                            ── Cache Line Boundary (offset {rowOffset} B) ──
                          </div>
                        )}
                        <div style={{ display: 'grid', gridTemplateColumns: '44px repeat(8, minmax(0, 1fr))', gap: '0.22rem', alignItems: 'center' }}>
                          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
                            +{String(rowOffset).padStart(2, '0')}
                          </span>
                          {rowCells.map((cell) => {
                            if (cell.kind === 'field' && cell.field) {
                              const st = TONE_STYLE[cell.field.tone];
                              const isSel = selectedPlaced?.field.id === cell.field.id;
                              return (
                                <button
                                  key={cell.byteIdx}
                                  data-struct-cell="1"
                                  type="button"
                                  onClick={() => setSelectedFieldId(cell.field!.id)}
                                  title={`${cell.field.name} (${cell.field.cType}) @ byte ${cell.byteIdx}`}
                                  style={{
                                    height: 26,
                                    borderRadius: 4,
                                    border: `1.5px solid ${isSel ? st.fg : st.bd}`,
                                    background: st.bg,
                                    color: st.fg,
                                    fontSize: '0.66rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    padding: 0,
                                    outline: cell.unaligned ? '1.5px dashed var(--danger)' : undefined,
                                  }}
                                  className="mono"
                                >
                                  {cell.isStart ? cell.field.name.slice(0, 3) : '·'}
                                </button>
                              );
                            }
                            return (
                              <div
                                key={cell.byteIdx}
                                data-struct-cell="1"
                                title={
                                  cell.kind === 'tail'
                                    ? `Tail padding @ byte ${cell.byteIdx}`
                                    : `Internal padding @ byte ${cell.byteIdx}`
                                }
                                className="mono"
                                style={{
                                  height: 26,
                                  borderRadius: 4,
                                  border: '1px dashed var(--border-strong)',
                                  background:
                                    cell.kind === 'tail' ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                                  color: cell.kind === 'tail' ? 'var(--danger)' : 'var(--text-faint)',
                                  fontSize: '0.64rem',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                {cell.kind === 'tail' ? 'tp' : 'pad'}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Inspector + Add Fields */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div className="panel-box">
                  <div className="panel-box-title">ABI &amp; Efficiency Summary</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span>sizeof(Struct) / alignof</span>
                      <strong className="mono">
                        {layout.totalSize} B / {layout.structAlign} B
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>Payload vs. Padding</span>
                      <strong className="mono" style={{ color: layout.paddingBytes > 0 ? 'var(--warn)' : 'var(--ok)' }}>
                        {layout.payloadBytes} B data · {layout.paddingBytes} B pad ({efficiencyPct}%)
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>Tail Padding (array stride)</span>
                      <span className="mono">{layout.tailPadding} B</span>
                    </div>
                    <div className="kv-row">
                      <span>64B Cache Lines Spanned</span>
                      <span className="mono">{layout.cacheLines} line(s)</span>
                    </div>
                  </div>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title">Field Offsets (click to inspect)</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                    {layout.placed.map((p) => {
                      const st = TONE_STYLE[p.field.tone];
                      const unaligned = p.offset % p.field.align !== 0;
                      const isSel = selectedPlaced?.field.id === p.field.id;
                      return (
                        <div
                          key={p.field.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.4rem',
                            padding: '0.28rem 0.45rem',
                            borderRadius: 5,
                            border: `1px solid ${isSel ? st.fg : 'var(--border)'}`,
                            background: isSel ? st.bg : 'var(--bg-subtle)',
                            cursor: 'pointer',
                            fontSize: '0.76rem',
                          }}
                          onClick={() => setSelectedFieldId(p.field.id)}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <span className="mono" style={{ fontWeight: 700, color: st.fg }}>
                              +{p.offset}
                            </span>
                            <span className="mono" style={{ fontWeight: 600 }}>
                              {p.field.name}
                            </span>
                            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                              {p.field.cType} ({p.field.size}B)
                            </span>
                            {unaligned && (
                              <span className="status-pill status-pill--danger" style={{ fontSize: '0.65rem' }}>
                                UNALIGNED!
                              </span>
                            )}
                          </div>
                          {fields.length > 1 && (
                            <button
                              type="button"
                              className="step-btn"
                              style={{ padding: '0.1rem 0.3rem' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                removeField(p.field.id);
                              }}
                              title="Remove field"
                            >
                              <Trash2 size={11} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.5rem' }}>
                    <button type="button" className="step-btn" onClick={() => addCustomField('uint8_t', 'u8', 1, 1, 'teal')}>
                      <Plus size={12} /> u8 (1B)
                    </button>
                    <button type="button" className="step-btn" onClick={() => addCustomField('uint16_t', 'u16', 2, 2, 'purple')}>
                      <Plus size={12} /> u16 (2B)
                    </button>
                    <button type="button" className="step-btn" onClick={() => addCustomField('uint32_t', 'u32', 4, 4, 'ok')}>
                      <Plus size={12} /> u32 (4B)
                    </button>
                    <button type="button" className="step-btn" onClick={() => addCustomField('uint64_t', 'u64', 8, 8, 'accent')}>
                      <Plus size={12} /> u64 (8B)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Arena Allocator Controls */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <button
                type="button"
                className="step-btn primary"
                onClick={() => allocInArena('u64', 8, 8, 'accent')}
              >
                <Box size={13} /> alloc(8B, align=8)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => allocInArena('str[13]', 13, 1, 'teal')}
              >
                <Sparkles size={13} /> alloc(13B, align=1)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => allocInArena('Vec4f', 16, 16, 'purple')}
              >
                <Cpu size={13} /> alloc(16B, align=16)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => allocInArena('Node', 24, 8, 'ok')}
              >
                <Plus size={13} /> alloc(24B, align=8)
              </button>
              <button type="button" className="step-btn danger-active" onClick={resetArena}>
                <RotateCcw size={13} /> Reset Arena (O(1))
              </button>
            </div>

            <div
              className={`lab-banner ${
                arena.msgTone === 'danger'
                  ? 'lab-banner--danger'
                  : arena.msgTone === 'warn'
                  ? 'lab-banner--warn'
                  : arena.msgTone === 'ok'
                  ? 'lab-banner--ok'
                  : ''
              }`}
              style={{ fontSize: '0.82rem' }}
            >
              {arena.lastMsg}
            </div>

            {/* Slabs + Handle Stability Table */}
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Chained Fixed Slabs (No realloc invalidation)</span>
                  <span className="mono" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    gen = {arena.generation}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {arena.slabs.map((slab) => {
                    const slabAllocs = arena.allocs.filter((a) => a.slabIdx === slab.idx);
                    return (
                      <div
                        key={slab.idx}
                        style={{
                          border: '1px solid var(--border-strong)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.45rem',
                          background: 'var(--bg-subtle)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '0.3rem' }}>
                          <strong className="mono">Slab #{slab.idx} ({slab.capacity} B)</strong>
                          <span className="mono" style={{ color: 'var(--text-muted)' }}>
                            cursor = {slab.cursor} / {slab.capacity} B (align pad: {slab.wasteBytes} B)
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            height: 26,
                            borderRadius: 4,
                            overflow: 'hidden',
                            border: '1px solid var(--border)',
                            background: 'var(--bg-elevated)',
                          }}
                        >
                          {slabAllocs.map((a, idx) => {
                            const st = TONE_STYLE[a.tone];
                            const isLatest = a.id === arena.allocs[arena.allocs.length - 1]?.id;
                            const padPct = (a.alignWaste / slab.capacity) * 100;
                            const sizePct = (a.size / slab.capacity) * 100;
                            return (
                              <div key={a.id} style={{ display: 'flex', width: `${padPct + sizePct}%` }}>
                                {a.alignWaste > 0 && (
                                  <div
                                    title={`Alignment padding: ${a.alignWaste}B`}
                                    style={{
                                      width: `${(a.alignWaste / (a.alignWaste + a.size)) * 100}%`,
                                      background: 'repeating-linear-gradient(45deg, var(--bg-muted), var(--bg-muted) 3px, transparent 3px, transparent 6px)',
                                      borderRight: '1px dashed var(--border-strong)',
                                    }}
                                  />
                                )}
                                <div
                                  data-arena-latest={isLatest ? 'true' : undefined}
                                  title={`#${a.id} ${a.label} (${a.size}B, align ${a.align}) @ +${a.offset}`}
                                  className="mono"
                                  style={{
                                    flex: 1,
                                    background: st.bg,
                                    color: st.fg,
                                    borderRight: idx < slabAllocs.length - 1 ? `1px solid ${st.bd}` : undefined,
                                    fontSize: '0.67rem',
                                    fontWeight: 700,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                  }}
                                >
                                  {a.label}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Generational Handle Table (Anti-UAF)</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', fontSize: '0.76rem' }}>
                  {arena.allocs.length === 0 ? (
                    <div style={{ color: 'var(--text-muted)' }}>
                      Click an <code>alloc(...)</code> button to bump-allocate inside Slab #0.
                    </div>
                  ) : (
                    arena.allocs.slice(-6).map((a) => {
                      const st = TONE_STYLE[a.tone];
                      return (
                        <div
                          key={a.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '0.25rem 0.45rem',
                            borderRadius: 4,
                            background: st.bg,
                            border: `1px solid ${st.bd}`,
                          }}
                        >
                          <span className="mono" style={{ fontWeight: 700, color: st.fg }}>
                            Handle(id={a.id}, gen={a.gen})
                          </span>
                          <span className="mono">
                            Slab #{a.slabIdx} + {a.offset} ({a.size}B)
                          </span>
                        </div>
                      );
                    })
                  )}
                  {arena.staleHandles.length > 0 && (
                    <div style={{ marginTop: '0.35rem', borderTop: '1px solid var(--border)', paddingTop: '0.35rem' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '0.2rem' }}>
                        Invalidated Handles from Previous Generation (trapped on deref):
                      </div>
                      {arena.staleHandles.map((sh) => (
                        <div
                          key={`${sh.id}-${sh.gen}`}
                          className="mono"
                          style={{ fontSize: '0.72rem', color: 'var(--danger)', opacity: 0.85 }}
                        >
                          Handle(id={sh.id}, gen={sh.gen}) [{sh.label}] ≠ arena.gen ({arena.generation}) → Err(StaleHandle)
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
