import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useSlidePlayback } from '@/components/SlideContext';
import { CustomLab } from '@/primitives';

type LabMode = 'divergence' | 'coalescing';
type BranchPattern = 'divergent' | 'aligned';
type CoalescePattern = 'unit' | 'misaligned' | 'stride4' | 'stride32';

interface DivergencePhase {
  label: string;
  code: string;
  mask: number[]; // 8 lanes: 1 = active, 0 = masked off
  laneRole: ('eval' | 'pathA' | 'pathB' | 'masked' | 'sync')[];
  cycles: number;
  explanation: string;
}

const DIVERGENT_PHASES: DivergencePhase[] = [
  {
    label: '1. Evaluate Branch Predicate',
    code: 'p = (tid % 2 == 0);',
    mask: [1, 1, 1, 1, 1, 1, 1, 1],
    laneRole: ['eval', 'eval', 'eval', 'eval', 'eval', 'eval', 'eval', 'eval'],
    cycles: 1,
    explanation:
      'All 8 lanes evaluate the predicate in lockstep. Because lanes disagree (even=true, odd=false), the warp scheduler pushes a reconvergence point and serializes both paths.',
  },
  {
    label: '2. Execute pathA() (Mask 10101010)',
    code: 'if (p) { pathA(); }  // active mask = 10101010',
    mask: [1, 0, 1, 0, 1, 0, 1, 0],
    laneRole: ['pathA', 'masked', 'pathA', 'masked', 'pathA', 'masked', 'pathA', 'masked'],
    cycles: 4,
    explanation:
      'Only even lanes (0, 2, 4, 6) commit results. Odd lanes (1, 3, 5, 7) are masked off — their ALUs burn idle slots for all 4 cycles of pathA().',
  },
  {
    label: '3. Execute pathB() (Mask 01010101)',
    code: 'else { pathB(); }    // active mask = 01010101',
    mask: [0, 1, 0, 1, 0, 1, 0, 1],
    laneRole: ['masked', 'pathB', 'masked', 'pathB', 'masked', 'pathB', 'masked', 'pathB'],
    cycles: 4,
    explanation:
      'The SIMT stack inverts the execution mask. Now odd lanes (1, 3, 5, 7) run pathB() while even lanes sit completely idle for another 4 cycles.',
  },
  {
    label: '4. Reconverge (Mask 11111111)',
    code: '__syncwarp(); // post-dominator reconvergence',
    mask: [1, 1, 1, 1, 1, 1, 1, 1],
    laneRole: ['sync', 'sync', 'sync', 'sync', 'sync', 'sync', 'sync', 'sync'],
    cycles: 1,
    explanation:
      'All 8 lanes reconverge after the branch. Total branch-body cost = 8 cycles (2× inflation vs. non-divergent 4 cycles) with 50% wasted ALU throughput.',
  },
];

const ALIGNED_PHASES: DivergencePhase[] = [
  {
    label: '1. Evaluate Uniform Predicate',
    code: 'p = (warpId % 2 == 0); // tid/32 on 32-lane GPU (tid/8 slice here)',
    mask: [1, 1, 1, 1, 1, 1, 1, 1],
    laneRole: ['eval', 'eval', 'eval', 'eval', 'eval', 'eval', 'eval', 'eval'],
    cycles: 1,
    explanation:
      'Every lane in this warp produces the exact same predicate (true). Hardware detects a uniform branch — zero divergence stack push needed.',
  },
  {
    label: '2. Execute pathA() (Mask 11111111)',
    code: 'if (p) { pathA(); }  // active mask = 11111111',
    mask: [1, 1, 1, 1, 1, 1, 1, 1],
    laneRole: ['pathA', 'pathA', 'pathA', 'pathA', 'pathA', 'pathA', 'pathA', 'pathA'],
    cycles: 4,
    explanation:
      'All 8 ALUs execute pathA() in full lockstep — 100% SIMD/SIMT lane utilization and 0 wasted execution slots.',
  },
  {
    label: '3. Skip pathB() Entirely',
    code: '// else { pathB(); } skipped — 0 active lanes!',
    mask: [1, 1, 1, 1, 1, 1, 1, 1],
    laneRole: ['sync', 'sync', 'sync', 'sync', 'sync', 'sync', 'sync', 'sync'],
    cycles: 0,
    explanation:
      'Because no lane took the else branch, pathB() is skipped completely (0 cycles!). Warp finishes the branch body in 4 cycles instead of 8.',
  },
];

interface CoalesceSpec {
  id: CoalescePattern;
  label: string;
  expr: string;
  desc: string;
  elementIndex: (tid: number) => number;
  displayedSectors: number[]; // 8 sector IDs shown in the bottom row (each sector = 32 B = 8 floats)
  tone: 'ok' | 'warn' | 'danger';
}

const COALESCE_SPECS: Record<CoalescePattern, CoalesceSpec> = {
  unit: {
    id: 'unit',
    label: 'Unit Stride: a[tid]',
    expr: 'float v = a[tid];',
    desc: 'All 8 lanes touch contiguous 4 B floats (32 B useful) inside Sector 0 (bytes 0–31). For a full 32-thread warp, 4 contiguous 32 B sectors fill 100% of one 128 B L1 cache line.',
    elementIndex: (tid) => tid,
    displayedSectors: [0, 1, 2, 3, 4, 5, 6, 7],
    tone: 'ok',
  },
  misaligned: {
    id: 'misaligned',
    label: 'Misaligned: a[tid + 4]',
    expr: 'float v = a[tid + 4];',
    desc: 'Unit stride shifted across a 32 B sector boundary (floats 4–7 in Sector 0, floats 8–11 in Sector 1): fetches 2 × 32 B = 64 B for 32 B useful (50% sector efficiency).',
    elementIndex: (tid) => tid + 4,
    displayedSectors: [0, 1, 2, 3, 4, 5, 6, 7],
    tone: 'warn',
  },
  stride4: {
    id: 'stride4',
    label: 'Stride-4: a[tid * 4]',
    expr: 'float v = a[tid * 4];',
    desc: '16 B jump between adjacent lanes (e.g., reading 1 field from a 16 B AoS struct): only 2 lanes fit per 32 B sector → 4 sectors (128 B fetched) for 32 B useful = 25% efficiency.',
    elementIndex: (tid) => tid * 4,
    displayedSectors: [0, 1, 2, 3, 4, 5, 6, 7],
    tone: 'warn',
  },
  stride32: {
    id: 'stride32',
    label: 'Stride-32: a[tid * 32]',
    expr: 'float v = a[tid * 32];',
    desc: '128 B jump between adjacent lanes (column read on a 32-col row-major array): every lane lands in its own 32 B sector across 8 distinct 128 B cache lines → 8 × 32 B = 256 B fetched for 32 B useful = 12.5% sector efficiency!',
    elementIndex: (tid) => tid * 32,
    displayedSectors: [0, 4, 8, 12, 16, 20, 24, 28],
    tone: 'danger',
  },
};

const LANES = [0, 1, 2, 3, 4, 5, 6, 7];

export function GpuWarpCoalescingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('divergence');
  const [branchPattern, setBranchPattern] = useState<BranchPattern>('divergent');
  const [phaseIdx, setPhaseIdx] = useState(1);
  const [coalescePattern, setCoalescePattern] = useState<CoalescePattern>('unit');

  const phases = branchPattern === 'divergent' ? DIVERGENT_PHASES : ALIGNED_PHASES;
  const safePhaseIdx = Math.min(phaseIdx, phases.length - 1);
  const currentPhase = phases[safePhaseIdx];

  const handleBranchSwitch = (next: BranchPattern) => {
    setBranchPattern(next);
    setPhaseIdx(1);
  };

  const totalBodyCycles = branchPattern === 'divergent' ? 8 : 4;
  const avgEfficiency = branchPattern === 'divergent' ? 50 : 100;
  const activeCount = currentPhase.mask.reduce((a, b) => a + b, 0);
  const maskStr = currentPhase.mask.join('');

  // Coalescing derived state (exact 32-byte L2/HBM sector math for an 8-lane quarter-warp = 32 B requested)
  const cSpec = COALESCE_SPECS[coalescePattern];
  const laneAccesses = LANES.map((tid) => {
    const elemIdx = cSpec.elementIndex(tid);
    const byteAddr = elemIdx * 4;
    const sectorIdx = Math.floor(byteAddr / 32);
    const lineIdx = Math.floor(byteAddr / 128);
    const slotIdx = cSpec.displayedSectors.indexOf(sectorIdx);
    return { tid, elemIdx, byteAddr, sectorIdx, lineIdx, slotIdx };
  });
  const touchedSectors = new Set(laneAccesses.map((a) => a.sectorIdx));
  const touchedLines = new Set(laneAccesses.map((a) => a.lineIdx));
  const usefulBytes = LANES.length * 4; // 8 lanes × 4 B float = 32 B
  const sectorTransactions = touchedSectors.size;
  const fetchedBytes = sectorTransactions * 32;
  const efficiencyPct = (usefulBytes / fetchedBytes) * 100;

  const getLaneStyle = (role: DivergencePhase['laneRole'][number]) => {
    switch (role) {
      case 'pathA':
        return {
          bg: 'var(--accent-soft)',
          border: 'var(--accent)',
          fg: 'var(--accent)',
          label: 'pathA()',
        };
      case 'pathB':
        return {
          bg: 'var(--purple-soft)',
          border: 'var(--purple)',
          fg: 'var(--purple)',
          label: 'pathB()',
        };
      case 'masked':
        return {
          bg: 'var(--danger-soft)',
          border: 'var(--danger-border)',
          fg: 'var(--danger)',
          label: 'MASKED',
        };
      case 'eval':
        return {
          bg: 'var(--warn-soft)',
          border: 'var(--warn-border)',
          fg: 'var(--warn)',
          label: 'PRED',
        };
      default:
        return {
          bg: 'var(--ok-soft)',
          border: 'var(--ok-border)',
          fg: 'var(--ok)',
          label: 'SYNC',
        };
    }
  };

  return (
    <CustomLab
      title="GPU Warp Divergence & Global Memory Coalescing Lab"
      badge="Interactive SIMT Lab"
      actions={
        <div className="step-pills" style={{ margin: 0 }}>
          <button
            type="button"
            className={`step-pill ${mode === 'divergence' ? 'active' : ''}`}
            onClick={() => setMode('divergence')}
          >
            1. Warp Divergence
          </button>
          <button
            type="button"
            className={`step-pill ${mode === 'coalescing' ? 'active' : ''}`}
            onClick={() => setMode('coalescing')}
          >
            2. Memory Coalescing
          </button>
        </div>
      }
    >
      {mode === 'divergence' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="step-pills" style={{ margin: 0 }}>
              <button
                type="button"
                className={`step-pill ${branchPattern === 'divergent' ? 'active' : ''}`}
                onClick={() => handleBranchSwitch('divergent')}
              >
                Divergent: if (tid % 2 == 0)
              </button>
              <button
                type="button"
                className={`step-pill ${branchPattern === 'aligned' ? 'active' : ''}`}
                onClick={() => handleBranchSwitch('aligned')}
              >
                Warp-Aligned: if (warpId % 2 == 0)
              </button>
            </div>

            <div className="prim-controls">
              <button
                type="button"
                className="step-btn"
                disabled={safePhaseIdx === 0}
                onClick={() => setPhaseIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={14} /> Prev
              </button>
              <span className="slide-counter">
                Phase {safePhaseIdx + 1} / {phases.length}
              </span>
              <button
                type="button"
                className="step-btn primary"
                disabled={safePhaseIdx === phases.length - 1}
                onClick={() => setPhaseIdx((i) => Math.min(phases.length - 1, i + 1))}
              >
                Next <ChevronRight size={14} />
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => setPhaseIdx(0)}
                title="Reset to Phase 1"
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ background: 'var(--bg-code)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
                {currentPhase.code}
              </span>
              <span
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  padding: '0.15rem 0.55rem',
                  borderRadius: 'var(--radius-full)',
                  background: activeCount === 8 ? 'var(--ok-soft)' : 'var(--danger-soft)',
                  color: activeCount === 8 ? 'var(--ok)' : 'var(--danger)',
                  border: `1px solid ${activeCount === 8 ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                  fontWeight: 700,
                }}
              >
                EXEC MASK = 0b{maskStr} ({activeCount}/8 active)
              </span>
            </div>

            {/* 8-Lane SIMT Execution Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
                gap: '0.4rem',
              }}
            >
              {LANES.map((tid) => {
                const isActive = currentPhase.mask[tid] === 1;
                const role = currentPhase.laneRole[tid];
                const st = getLaneStyle(role);
                return (
                  <div
                    key={tid}
                    style={{
                      border: `1.5px solid ${st.border}`,
                      background: st.bg,
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.45rem 0.25rem',
                      textAlign: 'center',
                      opacity: isActive ? 1 : 0.62,
                      transition: reducedMotion ? 'none' : 'all 180ms ease',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      Lane {tid}
                    </div>
                    <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 800, color: st.fg, lineHeight: 1.25 }}>
                      {currentPhase.mask[tid]}
                    </div>
                    <div className="mono" style={{ fontSize: '0.66rem', fontWeight: 700, color: st.fg }}>
                      {st.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cycle Timeline */}
            <div style={{ marginTop: '0.75rem' }}>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.3rem', fontWeight: 600 }}>
                Branch-Body Execution Timeline (4 cycles per path)
              </div>
              <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                <div
                  style={{
                    flex: 4,
                    padding: '0.32rem 0.5rem',
                    borderRadius: 'var(--radius-xs)',
                    background: 'var(--accent-soft)',
                    border: `1.5px solid ${safePhaseIdx === 1 ? 'var(--accent)' : 'var(--accent-border)'}`,
                    color: 'var(--accent)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textAlign: 'center',
                  }}
                >
                  pathA() · 4 cyc ({branchPattern === 'divergent' ? 'mask 10101010' : 'mask 11111111'})
                </div>
                {branchPattern === 'divergent' ? (
                  <div
                    style={{
                      flex: 4,
                      padding: '0.32rem 0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      background: 'var(--purple-soft)',
                      border: `1.5px solid ${safePhaseIdx === 2 ? 'var(--purple)' : 'var(--purple-border)'}`,
                      color: 'var(--purple)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textAlign: 'center',
                    }}
                  >
                    pathB() · +4 cyc serialized (mask 01010101)
                  </div>
                ) : (
                  <div
                    style={{
                      flex: 4,
                      padding: '0.32rem 0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      background: 'var(--ok-soft)',
                      border: '1px dashed var(--ok-border)',
                      color: 'var(--ok)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textAlign: 'center',
                    }}
                  >
                    4 cycles saved! (pathB skipped)
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">{currentPhase.label}</div>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {currentPhase.explanation}
              </p>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Warp Throughput Impact</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Branch-body latency</span>
                  <strong className="mono" style={{ color: branchPattern === 'divergent' ? 'var(--danger)' : 'var(--ok)' }}>
                    {totalBodyCycles} cycles ({branchPattern === 'divergent' ? '2.0× inflation' : '1.0× optimal'})
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Effective ALU efficiency</span>
                  <strong className="mono" style={{ color: branchPattern === 'divergent' ? 'var(--danger)' : 'var(--ok)' }}>
                    {avgEfficiency}%
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Wasted lane-cycles</span>
                  <strong className="mono">
                    {branchPattern === 'divergent' ? '32 of 64 (50%)' : '0 of 32 (0%)'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="step-pills" style={{ margin: 0 }}>
            {(Object.keys(COALESCE_SPECS) as CoalescePattern[]).map((key) => {
              const item = COALESCE_SPECS[key];
              return (
                <button
                  key={key}
                  type="button"
                  className={`step-pill ${coalescePattern === key ? 'active' : ''}`}
                  onClick={() => setCoalescePattern(key)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* SVG Coalescer Diagram: 8 Lanes (32 B useful) -> 32 B L2/HBM Sectors */}
          <div className="panel-box" style={{ padding: '0.75rem' }}>
            <svg
              viewBox="0 0 800 228"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="GPU memory coalescing diagram mapping an 8-lane quarter-warp slice (32 B requested) to 32-byte L2 and HBM memory sectors"
            >
              {/* Top Row: 8 Warp Lanes */}
              <text x="12" y="16" fontSize="11" fontWeight="700" fill="var(--text-muted)">
                8-Lane Quarter-Warp Slice (8 × 4 B = 32 B useful requested: {cSpec.expr})
              </text>
              {laneAccesses.map((acc, i) => {
                const x = 16 + i * 97;
                const strokeColor =
                  cSpec.tone === 'ok'
                    ? 'var(--ok)'
                    : cSpec.tone === 'warn'
                    ? 'var(--warn)'
                    : 'var(--danger)';
                const targetX = 16 + Math.max(0, acc.slotIdx) * 97 + 44;
                return (
                  <g key={acc.tid}>
                    <rect
                      x={x}
                      y={26}
                      width={88}
                      height={44}
                      rx={6}
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                      strokeWidth="1.4"
                    />
                    <text
                      x={x + 44}
                      y={44}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      Lane {acc.tid}
                    </text>
                    <text
                      x={x + 44}
                      y={61}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                      fill="var(--accent)"
                    >
                      a[{acc.elemIdx}] ({acc.byteAddr}B)
                    </text>
                    {/* Routing wire */}
                    <path
                      d={`M ${x + 44} 70 C ${x + 44} 104, ${targetX} 102, ${targetX} 138`}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.8"
                      opacity="0.85"
                    />
                  </g>
                );
              })}

              {/* Coalescer Bus Bar */}
              <rect
                x="12"
                y="96"
                width="776"
                height="22"
                rx="4"
                fill="var(--bg-subtle)"
                stroke="var(--border-strong)"
                strokeDasharray="4 3"
              />
              <text
                x="400"
                y="111"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text-secondary)"
              >
                LSU Coalescer → Issues {sectorTransactions} × 32 B L2/HBM Sector
                {sectorTransactions > 1 ? 's' : ''} ({fetchedBytes} B fetched across {touchedLines.size} × 128 B L1 line
                {touchedLines.size > 1 ? 's' : ''})
              </text>

              {/* Bottom Row: 8 x 32 B L2/HBM Sectors */}
              <text x="12" y="135" fontSize="11" fontWeight="700" fill="var(--text-muted)">
                L2 / HBM 32-Byte Memory Sectors (8 floats per sector · 4 sectors = one 128 B L1 cache line)
              </text>
              {cSpec.displayedSectors.map((sectorIdx, slotIdx) => {
                const x = 16 + slotIdx * 97;
                const isTouched = touchedSectors.has(sectorIdx);
                const lanesHere = laneAccesses.filter((a) => a.sectorIdx === sectorIdx);
                const parentLine = Math.floor(sectorIdx / 4);
                const fill = !isTouched
                  ? 'var(--bg-subtle)'
                  : cSpec.tone === 'ok'
                  ? 'var(--ok-soft)'
                  : cSpec.tone === 'warn'
                  ? 'var(--warn-soft)'
                  : 'var(--danger-soft)';
                const stroke = !isTouched
                  ? 'var(--border)'
                  : cSpec.tone === 'ok'
                  ? 'var(--ok)'
                  : cSpec.tone === 'warn'
                  ? 'var(--warn)'
                  : 'var(--danger)';
                const fg = !isTouched
                  ? 'var(--text-faint)'
                  : cSpec.tone === 'ok'
                  ? 'var(--ok)'
                  : cSpec.tone === 'warn'
                  ? 'var(--warn)'
                  : 'var(--danger)';

                return (
                  <g key={sectorIdx}>
                    <rect
                      x={x}
                      y={142}
                      width={88}
                      height={76}
                      rx={6}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isTouched ? 1.8 : 1}
                    />
                    <text
                      x={x + 44}
                      y={159}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={fg}
                    >
                      S{sectorIdx} (CL{parentLine})
                    </text>
                    <text
                      x={x + 44}
                      y={175}
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      {sectorIdx * 32}–{sectorIdx * 32 + 31} B
                    </text>
                    <text
                      x={x + 44}
                      y={193}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={fg}
                    >
                      {isTouched ? `${lanesHere.length} lane${lanesHere.length > 1 ? 's' : ''} (${lanesHere.length * 4}B)` : 'untouched'}
                    </text>
                    <text
                      x={x + 44}
                      y={209}
                      textAnchor="middle"
                      fontSize="8.3"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      {isTouched ? `${Math.round((lanesHere.length * 4 * 100) / 32)}% used` : '0 B'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Coalescing Analysis</div>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {cSpec.desc}
              </p>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">L2 / HBM Sector Bus Efficiency (32 B Requested)</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>32 B Sectors Issued</span>
                  <strong className="mono" style={{ color: `var(--${cSpec.tone})` }}>
                    {sectorTransactions} × 32 B ({fetchedBytes} B fetched)
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Exact Sector Bus Efficiency</span>
                  <strong className="mono" style={{ color: `var(--${cSpec.tone})` }}>
                    {usefulBytes} B / {fetchedBytes} B = {efficiencyPct % 1 === 0 ? efficiencyPct : efficiencyPct.toFixed(1)}%
                  </strong>
                </div>
                <div className="kv-row">
                  <span>HBM Over-Fetch Multiplier</span>
                  <strong className="mono">
                    {sectorTransactions === 1 ? '1.0× (Optimal)' : `${sectorTransactions}.0× traffic (${(100 - efficiencyPct).toFixed(1)}% discarded)`}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
