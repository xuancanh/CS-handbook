import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeftRight,
  Cpu,
  Database,
  HardDrive,
  Layers,
  Play,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type TablePages = 20 | 50 | 200 | 500 | 2000 | 5000;
type BufferFrames = 10 | 50 | 250;
type ExecutionEngine = 'volcano' | 'vectorized';

const M_OPTIONS: TablePages[] = [20, 200, 2000];
const N_OPTIONS: TablePages[] = [50, 500, 5000];
const B_OPTIONS: BufferFrames[] = [10, 50, 250];

const TUPLES_PER_PAGE = 100;
const VECTOR_BATCH_SIZE = 1024;
const PIPELINE_OPERATORS = 4; // Scan M, Scan N, Join, Project

interface PhaseSegment {
  label: string;
  pages: number;
  color: string;
}

interface JoinMetrics {
  id: 'bnlj' | 'ghj' | 'smj';
  name: string;
  shortFormula: string;
  totalIos: number;
  statusText: string;
  statusTone: 'ok' | 'warn' | 'danger' | 'accent' | 'purple';
  spillsToDisk: boolean;
  warningNote?: string;
  phases: PhaseSegment[];
}

function formatNum(n: number): string {
  return n.toLocaleString('en-US');
}

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export function JoinExecutionLab() {
  const { reducedMotion } = useSlidePlayback();

  const [mPages, setMPages] = useState<TablePages>(200);
  const [nPages, setNPages] = useState<TablePages>(500);
  const [bFrames, setBFrames] = useState<BufferFrames>(50);
  const [engine, setEngine] = useState<ExecutionEngine>('vectorized');
  const [animTick, setAnimTick] = useState(0);

  const mPillOptions = useMemo(
    () => (M_OPTIONS.includes(mPages) ? M_OPTIONS : [...M_OPTIONS, mPages].sort((a, b) => a - b)),
    [mPages]
  );
  const nPillOptions = useMemo(
    () => (N_OPTIONS.includes(nPages) ? N_OPTIONS : [...N_OPTIONS, nPages].sort((a, b) => a - b)),
    [nPages]
  );

  const containerRef = useRef<HTMLDivElement>(null);

  const metrics = useMemo<JoinMetrics[]>(() => {
    const usableOuterChunk = Math.max(1, bFrames - 2);

    // 1. Block Nested Loop Join: M + ceil(M / (B - 2)) * N
    const bnljOuterChunks = Math.ceil(mPages / usableOuterChunk);
    const bnljInnerScanIos = bnljOuterChunks * nPages;
    const bnljTotal = mPages + bnljInnerScanIos;
    const bnljFits = mPages <= usableOuterChunk;

    const bnlj: JoinMetrics = {
      id: 'bnlj',
      name: 'Block Nested Loop Join',
      shortFormula: `M + ⌈M/(B-2)⌉·N`,
      totalIos: bnljTotal,
      statusText: bnljFits
        ? 'Outer fits in RAM (1 inner scan)'
        : `${formatNum(bnljOuterChunks)}× inner table scans`,
      statusTone: bnljFits ? 'ok' : bnljOuterChunks > 10 ? 'danger' : 'warn',
      spillsToDisk: false,
      warningNote:
        mPages > nPages
          ? `Outer M (${formatNum(mPages)}) > Inner N (${formatNum(nPages)}): smaller table should be outer!`
          : undefined,
      phases: [
        { label: `Read Outer M`, pages: mPages, color: 'var(--accent)' },
        {
          label: `Scan Inner N (${bnljOuterChunks}×)`,
          pages: bnljInnerScanIos,
          color: bnljFits ? 'var(--teal)' : 'var(--danger)',
        },
      ],
    };

    // 2. Grace Hash Join: M + N when build fits in RAM (M <= B - 2),
    // else (2 * hashPasses + 1) * (M + N) across recursive (B - 1)-way partitioning passes
    const ghjFitsRam = mPages <= usableOuterChunk;
    const hashFanOut = Math.max(2, bFrames - 1);
    let hashPasses = 0;
    let avgPartSize = mPages;
    if (!ghjFitsRam) {
      while (avgPartSize > usableOuterChunk && hashPasses < 20) {
        avgPartSize = avgPartSize / hashFanOut;
        hashPasses += 1;
      }
    }
    const ghjNeedsRecursive = hashPasses > 1;
    const ghjTotal = ghjFitsRam
      ? mPages + nPages
      : (2 * hashPasses + 1) * (mPages + nPages);

    const ghjWarnings: string[] = [];
    if (mPages > nPages) {
      ghjWarnings.push(
        `Build M (${formatNum(mPages)}) > Probe N (${formatNum(nPages)}): engines build on min(M, N).`
      );
    }
    if (ghjNeedsRecursive) {
      ghjWarnings.push(
        `M > (B-1)(B-2): needs ${hashPasses} recursive h₁/h₃ partitioning passes.`
      );
    }

    const ghj: JoinMetrics = {
      id: 'ghj',
      name: 'Grace Hash Join',
      shortFormula: ghjFitsRam
        ? 'M + N (in-memory)'
        : hashPasses === 1
        ? '3·(M + N) (2-pass)'
        : `${2 * hashPasses + 1}·(M + N) (${hashPasses} recursive passes)`,
      totalIos: ghjTotal,
      statusText: ghjFitsRam
        ? 'Build fits in RAM (0 disk spill)'
        : hashPasses === 1
        ? 'Spills to 1-pass partitions'
        : `Spills + ${hashPasses} recursive hash passes`,
      statusTone: ghjFitsRam ? 'ok' : ghjNeedsRecursive ? 'warn' : 'accent',
      spillsToDisk: !ghjFitsRam,
      warningNote: ghjWarnings.length > 0 ? ghjWarnings.join(' ') : undefined,
      phases: ghjFitsRam
        ? [
            { label: 'Build Hash Table (M)', pages: mPages, color: 'var(--ok)' },
            { label: 'Stream & Probe (N)', pages: nPages, color: 'var(--accent)' },
          ]
        : hashPasses === 1
        ? [
            { label: 'Partition Read (M+N)', pages: mPages + nPages, color: 'var(--accent)' },
            { label: 'Spill Partitions (M+N)', pages: mPages + nPages, color: 'var(--warn)' },
            { label: 'Build & Probe (M+N)', pages: mPages + nPages, color: 'var(--ok)' },
          ]
        : [
            {
              label: `Partition Reads (${hashPasses}×)`,
              pages: hashPasses * (mPages + nPages),
              color: 'var(--accent)',
            },
            {
              label: `Partition Spills (${hashPasses}×)`,
              pages: hashPasses * (mPages + nPages),
              color: 'var(--warn)',
            },
            { label: 'Final Build & Probe', pages: mPages + nPages, color: 'var(--ok)' },
          ],
    };

    // 3. Sort-Merge Join: M + N when both fit in RAM (M + N <= B),
    // 3(M + N) when Pass 0 runs fit in B - 1 merge buffers (runsM + runsN <= B - 1),
    // otherwise exact (B - 1)-way multi-pass external sort until combined merge-join fits.
    const smjFitsRam = mPages + nPages <= bFrames;
    const runsM = Math.ceil(mPages / bFrames);
    const runsN = Math.ceil(nPages / bFrames);
    const fanIn = Math.max(2, bFrames - 1);
    const smjExceedsTwoPass = !smjFitsRam && runsM + runsN > fanIn;

    let intermMergeIos = 0;
    let extraPassesCount = 0;
    if (!smjFitsRam && smjExceedsTwoPass) {
      let curM = runsM;
      let curN = runsN;
      while (curM + curN > fanIn && extraPassesCount < 20) {
        const nextM = curM > 1 ? Math.ceil(curM / fanIn) : 1;
        const nextN = curN > 1 ? Math.ceil(curN / fanIn) : 1;
        if (curM > 1 && nextM + curN <= fanIn) {
          curM = nextM;
          intermMergeIos += 2 * mPages;
          extraPassesCount += 1;
        } else if (curN > 1 && curM + nextN <= fanIn) {
          curN = nextN;
          intermMergeIos += 2 * nPages;
          extraPassesCount += 1;
        } else {
          if (curM > 1) {
            curM = nextM;
            intermMergeIos += 2 * mPages;
          }
          if (curN > 1) {
            curN = nextN;
            intermMergeIos += 2 * nPages;
          }
          extraPassesCount += 1;
        }
      }
    }

    const smjTotal = smjFitsRam
      ? mPages + nPages
      : 3 * (mPages + nPages) + intermMergeIos;

    const smj: JoinMetrics = {
      id: 'smj',
      name: 'Sort-Merge Join',
      shortFormula: smjFitsRam
        ? 'M + N (in-memory)'
        : !smjExceedsTwoPass
        ? '3·(M + N) (2-pass)'
        : `${(smjTotal / Math.max(1, mPages + nPages)).toFixed(1)}·(M + N) (multi-pass)`,
      totalIos: smjTotal,
      statusText: smjFitsRam
        ? 'Both tables sort in RAM'
        : !smjExceedsTwoPass
        ? '2-pass external sort + merge'
        : `Multi-pass sort (${runsM}+${runsN} runs)`,
      statusTone: smjFitsRam ? 'ok' : smjExceedsTwoPass ? 'warn' : 'purple',
      spillsToDisk: !smjFitsRam,
      warningNote: smjExceedsTwoPass
        ? `${formatNum(runsM + runsN)} runs > B-1 (${fanIn}): requires ${extraPassesCount} extra (B-1)-way merge round(s) before final merge-join.`
        : undefined,
      phases: smjFitsRam
        ? [
            { label: 'Load & Sort (M+N)', pages: mPages + nPages, color: 'var(--purple)' },
          ]
        : !smjExceedsTwoPass
        ? [
            { label: 'Pass 0 Read (M+N)', pages: mPages + nPages, color: 'var(--purple)' },
            { label: 'Write Sorted Runs (M+N)', pages: mPages + nPages, color: 'var(--warn)' },
            { label: 'Pass 1 Merge-Join (M+N)', pages: mPages + nPages, color: 'var(--teal)' },
          ]
        : [
            { label: 'Pass 0 Runs (2·(M+N))', pages: 2 * (mPages + nPages), color: 'var(--purple)' },
            { label: 'Extra Merge Passes', pages: intermMergeIos, color: 'var(--warn)' },
            { label: 'Final Merge-Join (M+N)', pages: mPages + nPages, color: 'var(--teal)' },
          ],
    };

    return [bnlj, ghj, smj];
  }, [mPages, nPages, bFrames]);

  const minIos = Math.min(...metrics.map((m) => m.totalIos));
  const maxIos = Math.max(...metrics.map((m) => m.totalIos), 1);

  // Execution engine virtual call math
  const engineStats = useMemo(() => {
    const inputTuples = (mPages + nPages) * TUPLES_PER_PAGE;
    const estJoinedTuples = Math.round(Math.min(mPages, nPages) * TUPLES_PER_PAGE * 0.8);
    const totalTuplesProcessed = inputTuples + estJoinedTuples;

    const volcanoCalls = totalTuplesProcessed * PIPELINE_OPERATORS;
    const vectorizedCalls =
      Math.ceil(totalTuplesProcessed / VECTOR_BATCH_SIZE) * PIPELINE_OPERATORS;
    const reductionRatio = Math.max(1, Math.round(volcanoCalls / Math.max(1, vectorizedCalls)));

    // Illustrative CPU dispatch cycles: ~18 cycles per virtual next() call
    const volcanoDispatchMs = ((volcanoCalls * 18) / 3_000_000_000) * 1000;
    const vectorizedDispatchMs = ((vectorizedCalls * 18) / 3_000_000_000) * 1000;

    return {
      totalTuplesProcessed,
      volcanoCalls,
      vectorizedCalls,
      reductionRatio,
      volcanoDispatchMs,
      vectorizedDispatchMs,
    };
  }, [mPages, nPages]);

  // Animate phase bars and engine indicator on parameter changes
  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;
      const fills = containerRef.current.querySelectorAll('.join-phase-bar');
      gsap.fromTo(
        fills,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.36,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );

      const engineCards = containerRef.current.querySelectorAll('.engine-pulse-target');
      gsap.fromTo(
        engineCards,
        { opacity: 0.72, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mPages, nPages, bFrames, engine, animTick, reducedMotion] }
  );

  const handleSwapMn = () => {
    setMPages(nPages);
    setNPages(mPages);
    setAnimTick((t) => t + 1);
  };

  const handleReset = () => {
    setMPages(200);
    setNPages(500);
    setBFrames(50);
    setEngine('vectorized');
    setAnimTick((t) => t + 1);
  };

  const applyPreset = (preset: 'ram-fit' | 'spill' | 'bnlj-cliff') => {
    if (preset === 'ram-fit') {
      setMPages(200);
      setNPages(5000);
      setBFrames(250);
    } else if (preset === 'spill') {
      setMPages(200);
      setNPages(500);
      setBFrames(50);
    } else {
      setMPages(2000);
      setNPages(5000);
      setBFrames(10);
    }
    setAnimTick((t) => t + 1);
  };

  const getToneColors = (tone: JoinMetrics['statusTone']) => {
    switch (tone) {
      case 'ok':
        return { fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' };
      case 'warn':
        return { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' };
      case 'danger':
        return { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' };
      case 'purple':
        return { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' };
      default:
        return { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' };
    }
  };

  return (
    <CustomLab
      title="Join Algorithm I/O & Execution Engine Simulator"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            onClick={() => applyPreset('ram-fit')}
            title="Build side M=200 fits inside B=250 frames"
          >
            Preset: RAM Fit
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => applyPreset('bnlj-cliff')}
            title="Large tables with tiny buffer B=10"
          >
            Preset: BNLJ Cliff
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={handleSwapMn}
            title="Swap Outer/Build M and Inner/Probe N to test inverted build order"
          >
            <ArrowLeftRight size={13} /> Swap M ↔ N
          </button>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setAnimTick((t) => t + 1)}
          >
            <Play size={13} /> Animate
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Controls Row */}
        <div
          className="panel-box lab-grid-4"
          style={{
            padding: '0.6rem 0.8rem',
            gap: '0.75rem',
            alignItems: 'center',
          }}
        >
          {/* Outer Table M */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: 0 }}>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Database size={12} style={{ color: 'var(--accent)' }} />
              Outer / Build M (pages)
            </div>
            <div className="step-pills">
              {mPillOptions.map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`step-pill mono ${mPages === v ? 'active' : ''}`}
                  onClick={() => setMPages(v)}
                >
                  {formatNum(v)}
                </button>
              ))}
            </div>
          </div>

          {/* Inner Table N */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: 0 }}>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <HardDrive size={12} style={{ color: 'var(--teal)' }} />
              Inner / Probe N (pages)
            </div>
            <div className="step-pills">
              {nPillOptions.map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`step-pill mono ${nPages === v ? 'active' : ''}`}
                  onClick={() => setNPages(v)}
                >
                  {formatNum(v)}
                </button>
              ))}
            </div>
          </div>

          {/* Buffer Pool Budget B */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: 0 }}>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Layers size={12} style={{ color: 'var(--purple)' }} />
              Buffer Pool B (frames)
            </div>
            <div className="step-pills">
              {B_OPTIONS.map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`step-pill mono ${bFrames === v ? 'active' : ''}`}
                  onClick={() => setBFrames(v)}
                >
                  {formatNum(v)}
                </button>
              ))}
            </div>
          </div>

          {/* Execution Engine Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: 0 }}>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Cpu size={12} style={{ color: 'var(--ok)' }} />
              Execution Engine
            </div>
            <div className="step-pills">
              <button
                type="button"
                className={`step-pill ${engine === 'volcano' ? 'active' : ''}`}
                onClick={() => setEngine('volcano')}
              >
                Volcano (1 row)
              </button>
              <button
                type="button"
                className={`step-pill ${engine === 'vectorized' ? 'active' : ''}`}
                onClick={() => setEngine('vectorized')}
              >
                Vector (1,024)
              </button>
            </div>
          </div>
        </div>

        {/* Side-by-Side Join Algorithm Comparison Cards */}
        <div className="lab-grid-3">
          {metrics.map((algo) => {
            const isWinner = algo.totalIos === minIos;
            const tone = getToneColors(algo.statusTone);
            // Log-compressed visual bar width relative to maxIos so huge BNLJ spikes don't crush Hash/Sort to 0px
            const totalBarPct = Math.max(
              14,
              Math.min(
                100,
                (Math.log10(algo.totalIos + 10) / Math.log10(maxIos + 10)) * 100
              )
            );

            return (
              <div
                key={algo.id}
                className="panel-box"
                style={{
                  padding: '0.7rem 0.8rem',
                  minWidth: 0,
                  borderColor: isWinner ? 'var(--ok)' : 'var(--border)',
                  boxShadow: isWinner ? '0 0 0 1px var(--ok-border)' : undefined,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.4rem' }}>
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                      {algo.name}
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {algo.shortFormula}
                    </div>
                  </div>
                  {isWinner && (
                    <span
                      style={{
                        fontSize: '0.67rem',
                        fontWeight: 700,
                        padding: '0.14rem 0.42rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--ok-soft)',
                        color: 'var(--ok)',
                        border: '1px solid var(--ok-border)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Lowest I/O
                    </span>
                  )}
                </div>

                {/* Big I/O Metric */}
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <span
                    className="mono"
                    style={{
                      fontSize: '1.22rem',
                      fontWeight: 750,
                      color: isWinner ? 'var(--ok)' : 'var(--text)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {formatNum(algo.totalIos)}
                    <span style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.25rem' }}>
                      page I/Os
                    </span>
                  </span>
                  <span
                    className="mono"
                    style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}
                  >
                    {algo.totalIos === minIos
                      ? '1.0×'
                      : `${(algo.totalIos / Math.max(1, minIos)).toFixed(1)}× slower`}
                  </span>
                </div>

                {/* Animated Multi-Phase Bar */}
                <div
                  style={{
                    height: 18,
                    width: '100%',
                    borderRadius: 'var(--radius-xs)',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                    display: 'flex',
                    padding: 2,
                  }}
                  title={`Log-scaled I/O comparison: ${formatNum(algo.totalIos)} pages`}
                >
                  <div
                    className="join-phase-bar"
                    style={{
                      width: `${totalBarPct}%`,
                      height: '100%',
                      display: 'flex',
                      gap: 1.5,
                      borderRadius: 2,
                      overflow: 'hidden',
                    }}
                  >
                    {algo.phases.map((seg) => (
                      <div
                        key={seg.label}
                        style={{
                          flex: `${Math.max(1, seg.pages)} 1 0%`,
                          minWidth: 4,
                          height: '100%',
                          background: seg.color,
                        }}
                        title={`${seg.label}: ${formatNum(seg.pages)} pages`}
                      />
                    ))}
                  </div>
                </div>

                {/* Phase Legend */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 0.55rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  {algo.phases.map((seg) => (
                    <span key={seg.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.24rem' }}>
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: 2,
                          background: seg.color,
                          display: 'inline-block',
                        }}
                      />
                      <span>{seg.label}</span>
                    </span>
                  ))}
                </div>

                {/* Spill / RAM Status Pill */}
                <div
                  style={{
                    marginTop: 'auto',
                    padding: '0.32rem 0.52rem',
                    borderRadius: 'var(--radius-xs)',
                    background: tone.bg,
                    border: `1px solid ${tone.bd}`,
                    color: tone.fg,
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{algo.statusText}</span>
                  <span className="mono" style={{ fontSize: '0.68rem' }}>
                    {algo.spillsToDisk ? 'DISK SPILL' : 'NO SPILL'}
                  </span>
                </div>

                {algo.warningNote && (
                  <div style={{ fontSize: '0.7rem', color: 'var(--warn)', lineHeight: 1.3 }}>
                    ⚠ {algo.warningNote}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Engine Panel: Volcano vs Vectorized Execution Telemetry */}
        <div
          className={`lab-banner engine-pulse-target ${
            engine === 'vectorized' ? 'lab-banner--ok' : 'lab-banner--warn'
          }`}
          style={{ padding: '0.58rem 0.85rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Zap
              size={16}
              style={{
                color: engine === 'vectorized' ? 'var(--ok)' : 'var(--warn)',
                flexShrink: 0,
              }}
            />
            <div style={{ fontSize: '0.8rem', color: 'var(--text)' }}>
              <strong>
                {engine === 'vectorized'
                  ? 'Vectorized Engine (1,024-Tuple Batches):'
                  : 'Volcano Iterator (Tuple-at-a-Time):'}
              </strong>{' '}
              <span className="mono" style={{ fontWeight: 700 }}>
                {formatNum(
                  engine === 'vectorized'
                    ? engineStats.vectorizedCalls
                    : engineStats.volcanoCalls
                )}
              </span>{' '}
              virtual <code>next()</code> calls across {PIPELINE_OPERATORS} operators (
              {formatCompact(engineStats.totalTuplesProcessed)} tuples @ {TUPLES_PER_PAGE} rows/page)
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.76rem',
            }}
          >
            <div className="mono" style={{ color: 'var(--text-secondary)' }}>
              Dispatch CPU:{' '}
              <strong style={{ color: engine === 'vectorized' ? 'var(--ok)' : 'var(--danger)' }}>
                {engine === 'vectorized'
                  ? `${engineStats.vectorizedDispatchMs.toFixed(3)} ms`
                  : `${engineStats.volcanoDispatchMs.toFixed(1)} ms`}
              </strong>
            </div>
            <div
              style={{
                padding: '0.2rem 0.5rem',
                borderRadius: 'var(--radius-full)',
                background: engine === 'vectorized' ? 'var(--ok)' : 'var(--warn)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.72rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.28rem',
              }}
            >
              <ArrowLeftRight size={12} />
              {engine === 'vectorized'
                ? `${formatNum(engineStats.reductionRatio)}× fewer virtual calls + SIMD`
                : `Switch to Vectorized to save ${formatNum(engineStats.reductionRatio)}× calls`}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
