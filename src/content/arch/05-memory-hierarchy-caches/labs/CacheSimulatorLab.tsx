import { useEffect, useMemo, useState } from 'react';
import {
  FastForward,
  Pause,
  Play,
  Plus,
  RotateCcw,
  StepBack,
  StepForward,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Associativity = 1 | 2 | 4;
type MissOutcome = 'hit' | 'compulsory' | 'capacity' | 'conflict';

interface CacheLineState {
  valid: boolean;
  tag: number;
  lineAddr: number;
  lruRank: number; // 0 = MRU, ways - 1 = LRU
}

interface TracePreset {
  id: 'sequential' | 'stride-conflict' | 'capacity-overflow';
  label: string;
  shortDesc: string;
  addresses: number[];
}

interface StepSnapshot {
  stepIndex: number;
  addr: number;
  lineAddr: number;
  tag: number;
  setIndex: number;
  offset: number;
  tagBits: number;
  indexBits: number;
  tagBin: string;
  indexBin: string;
  offsetBin: string;
  outcome: MissOutcome;
  wayUsed: number;
  evictedLineAddr: number | null;
  evictedTag: number | null;
  sets: CacheLineState[][];
  stats: {
    total: number;
    hits: number;
    misses: number;
    compulsory: number;
    capacity: number;
    conflict: number;
    steadyTotal: number;
    steadyHits: number;
  };
}

const TOTAL_LINES = 8;
const LINE_SIZE = 64;
const OFFSET_BITS = 6;
const DISPLAY_ADDR_BITS = 16;

const PRESETS: TracePreset[] = [
  {
    id: 'sequential',
    label: 'Sequential Scan (Spatial Locality)',
    shortDesc:
      '16-byte stride across 3 contiguous 64 B cache lines: 1 compulsory miss loads 4 sequential accesses (75% hit rate).',
    addresses: [
      0x0000, 0x0010, 0x0020, 0x0030,
      0x0040, 0x0050, 0x0060, 0x0070,
      0x0080, 0x0090, 0x00a0, 0x00b0,
    ],
  },
  {
    id: 'stride-conflict',
    label: 'Power-of-2 Stride Conflict Thrash',
    shortDesc:
      'Alternating 0x1000 & 0x1200 (stride 512 B = full cache size): 0% steady-state hit rate in 1-way → 100% in 2-way!',
    addresses: [
      0x1000, 0x1200,
      0x1000, 0x1200,
      0x1000, 0x1200,
      0x1000, 0x1200,
      0x1000, 0x1200,
    ],
  },
  {
    id: 'capacity-overflow',
    label: 'Working Set Overflow (Capacity Miss)',
    shortDesc:
      'Streams 12 distinct 64 B lines (768 B > 512 B cache) then revisits the first 4: 0% steady-state hit rate even in 4-way!',
    addresses: [
      0x0000, 0x0040, 0x0080, 0x00c0,
      0x0100, 0x0140, 0x0180, 0x01c0,
      0x0200, 0x0240, 0x0280, 0x02c0,
      0x0000, 0x0040, 0x0080, 0x00c0,
    ],
  },
];

function toHex(value: number, digits = 4): string {
  return `0x${(value >>> 0).toString(16).toUpperCase().padStart(digits, '0')}`;
}

function toBin(value: number, bits: number): string {
  return (value >>> 0).toString(2).padStart(bits, '0');
}

function cloneSets(sets: CacheLineState[][]): CacheLineState[][] {
  return sets.map((set) => set.map((line) => ({ ...line })));
}

/**
 * Simulates an 8-line (512 B) set-associative LRU cache alongside an exact
 * 8-line fully-associative LRU shadow cache to classify every miss under
 * Hennessy & Patterson's exact 3Cs definition (Compulsory, Capacity, Conflict).
 */
function simulateTrace(addresses: number[], ways: Associativity): StepSnapshot[] {
  const numSets = TOTAL_LINES / ways;
  const indexBits = Math.log2(numSets);
  const tagBits = DISPLAY_ADDR_BITS - OFFSET_BITS - indexBits;
  const indexMask = (1 << indexBits) - 1;
  const offsetMask = LINE_SIZE - 1;

  const sets: CacheLineState[][] = Array.from({ length: numSets }, () =>
    Array.from({ length: ways }, (_, w) => ({
      valid: false,
      tag: 0,
      lineAddr: 0,
      lruRank: w,
    }))
  );

  // Shadow fully-associative 8-line LRU queue (index 0 = MRU, end = LRU)
  const faLru: number[] = [];
  const seenLines = new Set<number>();

  let hits = 0;
  let misses = 0;
  let compulsory = 0;
  let capacity = 0;
  let conflict = 0;
  let steadyTotal = 0;
  let steadyHits = 0;

  const snapshots: StepSnapshot[] = [];

  for (let i = 0; i < addresses.length; i++) {
    const addr = addresses[i] & 0xffff;
    const offset = addr & offsetMask;
    const lineAddr = addr >>> OFFSET_BITS;
    const setIndex = lineAddr & indexMask;
    const tag = lineAddr >>> indexBits;

    const wasSeen = seenLines.has(lineAddr);
    const faIdx = faLru.indexOf(lineAddr);
    const faHit = faIdx !== -1;

    // Update shadow FA-LRU state
    if (faHit) {
      faLru.splice(faIdx, 1);
      faLru.unshift(lineAddr);
    } else {
      faLru.unshift(lineAddr);
      if (faLru.length > TOTAL_LINES) {
        faLru.pop();
      }
    }
    seenLines.add(lineAddr);

    // Lookup in simulated k-way set-associative cache
    const targetSet = sets[setIndex];
    const hitWay = targetSet.findIndex((line) => line.valid && line.tag === tag);

    let outcome: MissOutcome;
    let wayUsed: number;
    let evictedLineAddr: number | null = null;
    let evictedTag: number | null = null;

    if (hitWay !== -1) {
      outcome = 'hit';
      wayUsed = hitWay;
      const oldRank = targetSet[hitWay].lruRank;
      for (const line of targetSet) {
        if (line.lruRank < oldRank) line.lruRank += 1;
      }
      targetSet[hitWay].lruRank = 0;

      hits += 1;
      if (wasSeen) {
        steadyTotal += 1;
        steadyHits += 1;
      }
    } else {
      misses += 1;
      if (!wasSeen) {
        outcome = 'compulsory';
        compulsory += 1;
      } else {
        steadyTotal += 1;
        if (!faHit) {
          outcome = 'capacity';
          capacity += 1;
        } else {
          outcome = 'conflict';
          conflict += 1;
        }
      }

      // Pick first invalid way, or LRU way (highest lruRank)
      const emptyWay = targetSet.findIndex((line) => !line.valid);
      if (emptyWay !== -1) {
        wayUsed = emptyWay;
      } else {
        let lruWay = 0;
        for (let w = 1; w < ways; w++) {
          if (targetSet[w].lruRank > targetSet[lruWay].lruRank) {
            lruWay = w;
          }
        }
        wayUsed = lruWay;
        evictedLineAddr = targetSet[lruWay].lineAddr;
        evictedTag = targetSet[lruWay].tag;
      }

      const victimOldRank = targetSet[wayUsed].lruRank;
      for (const line of targetSet) {
        if (line.lruRank < victimOldRank) line.lruRank += 1;
      }
      targetSet[wayUsed] = {
        valid: true,
        tag,
        lineAddr,
        lruRank: 0,
      };
    }

    snapshots.push({
      stepIndex: i,
      addr,
      lineAddr,
      tag,
      setIndex,
      offset,
      tagBits,
      indexBits,
      tagBin: toBin(tag, tagBits),
      indexBin: toBin(setIndex, indexBits),
      offsetBin: toBin(offset, OFFSET_BITS),
      outcome,
      wayUsed,
      evictedLineAddr,
      evictedTag,
      sets: cloneSets(sets),
      stats: {
        total: i + 1,
        hits,
        misses,
        compulsory,
        capacity,
        conflict,
        steadyTotal,
        steadyHits,
      },
    });
  }

  return snapshots;
}

const OUTCOME_META: Record<
  MissOutcome,
  { label: string; shortLabel: string; color: string; bg: string; border: string }
> = {
  hit: {
    label: 'CACHE HIT',
    shortLabel: 'HIT',
    color: 'var(--ok)',
    bg: 'var(--ok-soft)',
    border: 'var(--ok-border)',
  },
  compulsory: {
    label: 'COMPULSORY MISS (Cold)',
    shortLabel: 'COLD',
    color: 'var(--accent)',
    bg: 'var(--accent-soft)',
    border: 'var(--accent-border)',
  },
  capacity: {
    label: 'CAPACITY MISS (Working Set > 512 B)',
    shortLabel: 'CAP',
    color: 'var(--purple)',
    bg: 'var(--purple-soft)',
    border: 'var(--purple-border)',
  },
  conflict: {
    label: 'CONFLICT MISS (Set Thrash)',
    shortLabel: 'CONF',
    color: 'var(--danger)',
    bg: 'var(--danger-soft)',
    border: 'var(--danger-border)',
  },
};

export function CacheSimulatorLab() {
  const { reducedMotion } = useSlidePlayback();
  const [ways, setWays] = useState<Associativity>(1);
  const [presetId, setPresetId] = useState<TracePreset['id']>('stride-conflict');
  const [trace, setTrace] = useState<number[]>(
    () => PRESETS.find((p) => p.id === 'stride-conflict')!.addresses
  );
  const [stepIdx, setStepIdx] = useState<number>(0); // start at Step 0 so live Tag|Index|Offset is immediately visible
  const [isPlaying, setIsPlaying] = useState(false);
  const [customAddrInput, setCustomAddrInput] = useState('0x1400');

  const numSets = TOTAL_LINES / ways;
  const indexBits = Math.log2(numSets);
  const tagBits = DISPLAY_ADDR_BITS - OFFSET_BITS - indexBits;

  const snapshots = useMemo(() => simulateTrace(trace, ways), [trace, ways]);
  const activeSnap = stepIdx >= 0 ? snapshots[Math.min(stepIdx, snapshots.length - 1)] : null;
  const finalSnap = snapshots[snapshots.length - 1];

  useEffect(() => {
    if (!isPlaying || reducedMotion) {
      if (reducedMotion && isPlaying) setIsPlaying(false);
      return;
    }
    if (stepIdx >= trace.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(trace.length - 1, prev + 1));
    }, 620);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, trace.length, reducedMotion]);

  const selectPreset = (preset: TracePreset) => {
    setIsPlaying(false);
    setPresetId(preset.id);
    setTrace(preset.addresses);
    setStepIdx(preset.addresses.length - 1);
  };

  const handleWaysChange = (nextWays: Associativity) => {
    setIsPlaying(false);
    setWays(nextWays);
    // Keep current progress so the user immediately sees 1-way vs 2-way vs 4-way difference!
    if (stepIdx < 0 && trace.length > 0) {
      setStepIdx(trace.length - 1);
    }
  };

  const handleAddAddress = () => {
    const cleaned = customAddrInput.trim().replace(/^0x/i, '');
    const parsed = Number.parseInt(cleaned, 16);
    if (Number.isNaN(parsed)) return;
    const masked = parsed & 0xffff;
    setIsPlaying(false);
    setTrace((prev) => {
      const next = [...prev, masked];
      setStepIdx(next.length - 1);
      return next;
    });
  };

  const activePreset = PRESETS.find((p) => p.id === presetId);
  const emptySets: CacheLineState[][] = useMemo(
    () =>
      Array.from({ length: numSets }, () =>
        Array.from({ length: ways }, (_, w) => ({
          valid: false,
          tag: 0,
          lineAddr: 0,
          lruRank: w,
        }))
      ),
    [numSets, ways]
  );

  const displayedSets = activeSnap ? activeSnap.sets : emptySets;
  const stats = activeSnap
    ? activeSnap.stats
    : {
        total: 0,
        hits: 0,
        misses: 0,
        compulsory: 0,
        capacity: 0,
        conflict: 0,
        steadyTotal: 0,
        steadyHits: 0,
      };

  const overallHitPct = stats.total > 0 ? (stats.hits / stats.total) * 100 : 0;
  const steadyHitPct = stats.steadyTotal > 0 ? (stats.steadyHits / stats.steadyTotal) * 100 : 0;

  return (
    <CustomLab
      title="Set-Associative Cache Simulator (512 B · 8 Lines × 64 B · Exact 3Cs)"
      badge={`${ways}-Way · ${numSets} Sets`}
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(-1);
            }}
            title="Reset to empty cold cache"
          >
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx < 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.max(-1, prev - 1));
            }}
          >
            <StepBack size={13} /> Back
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx >= trace.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.min(trace.length - 1, prev + 1));
            }}
          >
            Step <StepForward size={13} />
          </button>
          <button
            type="button"
            className={`step-btn ${isPlaying ? 'active' : ''}`}
            onClick={() => {
              if (reducedMotion) {
                setIsPlaying(false);
                setStepIdx((prev) => (prev >= trace.length - 1 ? -1 : prev + 1));
                return;
              }
              if (stepIdx >= trace.length - 1) {
                setStepIdx(-1);
                setIsPlaying(true);
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            title={reducedMotion ? 'Auto-play disabled in reduced motion; steps forward one access' : undefined}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            {reducedMotion ? 'Step +1' : isPlaying ? 'Pause' : 'Auto'}
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx >= trace.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(trace.length - 1);
            }}
          >
            <FastForward size={13} /> Run All
          </button>
        </>
      }
    >
      {/* Geometry + Trace Preset Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.6rem',
        }}
      >
        <div className="step-pills" role="group" aria-label="Cache associativity">
          {(
            [
              [1, '1-Way Direct-Mapped (8 sets)'],
              [2, '2-Way LRU (4 sets)'],
              [4, '4-Way LRU (2 sets)'],
            ] as const
          ).map(([w, label]) => (
            <button
              key={w}
              type="button"
              className={`step-pill ${ways === w ? 'active' : ''}`}
              onClick={() => handleWaysChange(w)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="step-pills" role="group" aria-label="Address trace presets">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`step-btn ${presetId === preset.id ? 'active' : ''}`}
              onClick={() => selectPreset(preset)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {activePreset && (
        <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
          <strong>Active trace:</strong> {activePreset.shortDesc}
        </div>
      )}

      {/* Bit-Slicing Breakdown & Outcome Banner */}
      <div
        className={`lab-banner ${
          activeSnap
            ? activeSnap.outcome === 'hit'
              ? 'lab-banner--ok'
              : activeSnap.outcome === 'conflict'
                ? 'lab-banner--danger'
                : 'lab-banner--warn'
            : ''
        }`}
      >
        {activeSnap ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', width: '100%' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  Access #{activeSnap.stepIndex + 1}/{trace.length}: {toHex(activeSnap.addr)}
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '0.12rem 0.48rem',
                    borderRadius: '999px',
                    color: OUTCOME_META[activeSnap.outcome].color,
                    background: 'var(--bg-elevated)',
                    border: `1px solid ${OUTCOME_META[activeSnap.outcome].border}`,
                  }}
                >
                  {OUTCOME_META[activeSnap.outcome].label}
                </span>
              </div>
              <span className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                → Set {activeSnap.setIndex}, Way {activeSnap.wayUsed}
                {activeSnap.evictedLineAddr !== null
                  ? ` (evicted line ${toHex(activeSnap.evictedLineAddr << OFFSET_BITS)}, tag ${toHex(activeSnap.evictedTag ?? 0, 2)})`
                  : ''}
              </span>
            </div>

            {/* Live Tag | Index | Offset Bit Slice Bar */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `${tagBits}fr ${indexBits}fr ${OFFSET_BITS}fr`,
                gap: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
              }}
            >
              <div
                style={{
                  padding: '0.32rem 0.5rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                  TAG [{DISPLAY_ADDR_BITS - 1}:{OFFSET_BITS + indexBits}] ({tagBits}b)
                </div>
                <div style={{ fontWeight: 700, color: 'var(--accent)' }}>
                  {activeSnap.tagBin} ({toHex(activeSnap.tag, 2)})
                </div>
              </div>
              <div
                style={{
                  padding: '0.32rem 0.5rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--warn-soft)',
                  border: '1px solid var(--warn-border)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                  INDEX [{OFFSET_BITS + indexBits - 1}:{OFFSET_BITS}] ({indexBits}b)
                </div>
                <div style={{ fontWeight: 700, color: 'var(--warn)' }}>
                  {activeSnap.indexBin} (Set {activeSnap.setIndex})
                </div>
              </div>
              <div
                style={{
                  padding: '0.32rem 0.5rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--ok-soft)',
                  border: '1px solid var(--ok-border)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                  OFFSET [5:0] (6b)
                </div>
                <div style={{ fontWeight: 700, color: 'var(--ok)' }}>
                  {activeSnap.offsetBin} (+{activeSnap.offset} B)
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Cache is cold (all {TOTAL_LINES} lines invalid). Click <strong>Step</strong>,{' '}
            <strong>Auto</strong>, or <strong>Run All</strong> to trace {trace.length} accesses
            with {tagBits}-bit Tag | {indexBits}-bit Index | 6-bit Offset.
          </div>
        )}
      </div>

      {/* Main Grid: Set × Way Hardware Array + Stats/Trace Sidebar */}
      <div className="lab-grid-2" style={{ alignItems: 'start' }}>
        {/* Left: Live Set/Way SRAM Grid */}
        <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
          <div
            className="panel-box-title"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <span>
              Cache Array ({numSets} Sets × {ways} {ways === 1 ? 'Way' : 'Ways'})
            </span>
            <span className="mono" style={{ fontWeight: 500, fontSize: '0.7rem' }}>
              64 B/line = 512 B
            </span>
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.66rem',
              color: 'var(--text-muted)',
              marginBottom: '0.45rem',
              padding: '0.24rem 0.45rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.55rem',
            }}
          >
            <span>
              <strong>V=1</strong> Valid line
            </span>
            <span>
              <strong>T</strong> Tag bits
            </span>
            {ways > 1 && (
              <span>
                <strong>MRU → A1/A2 → LRU</strong> Recency rank (LRU evicted next)
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {displayedSets.map((setLines, sIdx) => {
              const isSetActive = activeSnap?.setIndex === sIdx;
              return (
                <div
                  key={sIdx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '52px minmax(0, 1fr)',
                    gap: '0.45rem',
                    alignItems: 'center',
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.73rem',
                      fontWeight: isSetActive ? 700 : 500,
                      color: isSetActive ? 'var(--warn)' : 'var(--text-muted)',
                      padding: '0.2rem 0.35rem',
                      borderRadius: 'var(--radius-xs)',
                      background: isSetActive ? 'var(--warn-soft)' : 'var(--bg-subtle)',
                      border: `1px solid ${isSetActive ? 'var(--warn-border)' : 'var(--border)'}`,
                      textAlign: 'center',
                    }}
                  >
                    Set {sIdx}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: `repeat(${ways}, minmax(0, 1fr))`,
                      gap: '0.35rem',
                    }}
                  >
                    {setLines.map((line, wIdx) => {
                      const isWayActive = isSetActive && activeSnap?.wayUsed === wIdx;
                      const activeOutcome = activeSnap?.outcome;
                      const borderColor = isWayActive
                        ? activeOutcome === 'hit'
                          ? 'var(--ok)'
                          : activeOutcome === 'conflict'
                            ? 'var(--danger)'
                            : 'var(--accent)'
                        : line.valid
                          ? 'var(--border-strong)'
                          : 'var(--border)';
                      const bgColor = isWayActive
                        ? activeOutcome === 'hit'
                          ? 'var(--ok-soft)'
                          : activeOutcome === 'conflict'
                            ? 'var(--danger-soft)'
                            : 'var(--accent-soft)'
                        : line.valid
                          ? 'var(--bg-subtle)'
                          : 'var(--bg)';

                      return (
                        <div
                          key={wIdx}
                          style={{
                            padding: '0.32rem 0.42rem',
                            borderRadius: 'var(--radius-xs)',
                            border: `1.5px solid ${borderColor}`,
                            background: bgColor,
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            transition: reducedMotion ? 'none' : 'all 0.14s',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '0.2rem',
                              marginBottom: '0.12rem',
                            }}
                          >
                            <span style={{ color: 'var(--text-faint)', fontSize: '0.64rem' }}>
                              W{wIdx} · V={line.valid ? 1 : 0}
                            </span>
                            {line.valid && ways > 1 && (
                              <span
                                style={{
                                  fontSize: '0.6rem',
                                  fontWeight: 700,
                                  padding: '0 0.25rem',
                                  borderRadius: '3px',
                                  background:
                                    line.lruRank === 0
                                      ? 'var(--ok-soft)'
                                      : line.lruRank === ways - 1
                                        ? 'var(--warn-soft)'
                                        : 'var(--bg-elevated)',
                                  color:
                                    line.lruRank === 0
                                      ? 'var(--ok)'
                                      : line.lruRank === ways - 1
                                        ? 'var(--warn)'
                                        : 'var(--text-muted)',
                                }}
                              >
                                {line.lruRank === 0
                                  ? 'MRU'
                                  : line.lruRank === ways - 1
                                    ? 'LRU'
                                    : `A${line.lruRank}`}
                              </span>
                            )}
                          </div>
                          {line.valid ? (
                            <div style={{ fontWeight: 650, color: 'var(--text)' }}>
                              {toHex(line.lineAddr << OFFSET_BITS)}
                              <span
                                style={{
                                  fontWeight: 400,
                                  color: 'var(--text-muted)',
                                  fontSize: '0.64rem',
                                  marginLeft: '0.25rem',
                                }}
                              >
                                T={toHex(line.tag, 2)}
                              </span>
                            </div>
                          ) : (
                            <div style={{ color: 'var(--text-faint)' }}>— empty —</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Hit/Miss Telemetry + Trace Ribbon + Custom Append */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
            <div className="panel-box-title">3Cs Miss &amp; Hit Telemetry</div>
            <div className="lab-grid-2" style={{ gap: '0.5rem', marginBottom: '0.6rem' }}>
              <div
                style={{
                  padding: '0.45rem 0.6rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  Steady-State Hit Rate
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color:
                      stats.steadyTotal === 0
                        ? 'var(--text-muted)'
                        : steadyHitPct >= 75
                          ? 'var(--ok)'
                          : steadyHitPct === 0
                            ? 'var(--danger)'
                            : 'var(--warn)',
                  }}
                >
                  {stats.steadyTotal > 0 ? `${steadyHitPct.toFixed(0)}%` : '—'}
                </div>
                <div style={{ fontSize: '0.67rem', color: 'var(--text-faint)' }}>
                  {stats.steadyHits}/{stats.steadyTotal} post-cold reuses
                </div>
              </div>
              <div
                style={{
                  padding: '0.45rem 0.6rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  Overall Hit Rate
                </div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text)' }}>
                  {stats.total > 0 ? `${overallHitPct.toFixed(0)}%` : '—'}
                </div>
                <div style={{ fontSize: '0.67rem', color: 'var(--text-faint)' }}>
                  {stats.hits} hits / {stats.misses} misses
                </div>
              </div>
            </div>

            <div className="kv-list" style={{ fontSize: '0.78rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Compulsory (Cold) misses</span>
                <strong className="mono">{stats.compulsory}</strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--purple)', fontWeight: 600 }}>Capacity misses (&gt; 512 B)</span>
                <strong className="mono">{stats.capacity}</strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--danger)', fontWeight: 600 }}>Conflict misses (set collision)</span>
                <strong className="mono">{stats.conflict}</strong>
              </div>
            </div>
          </div>

          {/* Clickable Trace Ribbon */}
          <div className="panel-box" style={{ padding: '0.75rem 0.85rem' }}>
            <div
              className="panel-box-title"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span>Address Trace ({trace.length} loads)</span>
              <span style={{ fontSize: '0.68rem', fontWeight: 500 }}>click any step</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.65rem' }}>
              {trace.map((addr, idx) => {
                const snap = snapshots[idx];
                const reached = idx <= stepIdx;
                const isCurrent = idx === stepIdx;
                const meta = OUTCOME_META[snap.outcome];
                return (
                  <button
                    key={`${idx}-${addr}`}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIdx(idx);
                    }}
                    className="mono"
                    style={{
                      padding: '0.18rem 0.38rem',
                      borderRadius: 'var(--radius-xs)',
                      fontSize: '0.7rem',
                      border: `1.5px solid ${
                        isCurrent
                          ? meta.color
                          : reached
                            ? meta.border
                            : 'var(--border)'
                      }`,
                      background: reached ? meta.bg : 'var(--bg-subtle)',
                      color: reached ? meta.color : 'var(--text-muted)',
                      fontWeight: isCurrent ? 700 : 500,
                      opacity: reached ? 1 : 0.65,
                    }}
                    title={`#${idx + 1} ${toHex(addr)} → ${meta.label}`}
                  >
                    {toHex(addr)}
                    {reached ? ` · ${meta.shortLabel}` : ''}
                  </button>
                );
              })}
            </div>

            {/* Append custom hex address */}
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
              <input
                type="text"
                value={customAddrInput}
                onChange={(e) => setCustomAddrInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddAddress();
                }}
                aria-label="Custom hex address"
                placeholder="0x1400"
                className="mono"
                style={{
                  flex: '1 1 110px',
                  padding: '0.28rem 0.5rem',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                  fontSize: '0.78rem',
                }}
              />
              <button type="button" className="step-btn" onClick={handleAddAddress}>
                <Plus size={13} /> Append Load
              </button>
            </div>
            {finalSnap && stepIdx < trace.length - 1 && (
              <div style={{ marginTop: '0.4rem', fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                End-of-trace preview ({ways}-way): {finalSnap.stats.hits}/{finalSnap.stats.total} hits,{' '}
                {finalSnap.stats.conflict} conflict, {finalSnap.stats.capacity} capacity misses.
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
