import { useMemo, useState } from 'react';
import { Cpu, RotateCcw, ShieldAlert, Sliders, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'multiplier' | 'fma' | 'control';

interface BoothPartial {
  groupIdx: number;
  shift: number;
  bits: string;
  factor: -2 | -1 | 0 | 1 | 2;
  label: string;
  shiftedVal: number;
}

function toSigned8Bin(n: number): string {
  const u = (n + 256) & 0xff;
  return u.toString(2).padStart(8, '0');
}

function toSigned16Bin(n: number): string {
  const u = (n + 65536) & 0xffff;
  return `${u.toString(2).padStart(16, '0').replace(/(.{4})/g, '$1 ').trim()}`;
}

function decodeRadix4Booth(a: number, b: number): BoothPartial[] {
  const u = (b + 256) & 0xff;
  const padded = (u << 1) | 0; // append b_{-1} = 0
  const partials: BoothPartial[] = [];
  for (let i = 0; i < 4; i++) {
    const tri = (padded >> (2 * i)) & 0x7;
    const b2 = (tri >> 2) & 1;
    const b1 = (tri >> 1) & 1;
    const b0 = tri & 1;
    let factor: -2 | -1 | 0 | 1 | 2 = 0;
    if (tri === 1 || tri === 2) factor = 1;
    else if (tri === 3) factor = 2;
    else if (tri === 4) factor = -2;
    else if (tri === 5 || tri === 6) factor = -1;
    const shift = 2 * i;
    const shiftedVal = factor * a * (1 << shift);
    const label =
      factor === 0
        ? '0'
        : factor === 1
        ? '+A'
        : factor === -1
        ? '−A'
        : factor === 2
        ? '+2A'
        : '−2A';
    partials.push({
      groupIdx: i,
      shift,
      bits: `${b2}${b1}${b0}`,
      factor,
      label,
      shiftedVal,
    });
  }
  return partials;
}

interface FmaScenario {
  id: string;
  label: string;
  a: number;
  b: number;
  c: number;
  unfusedNote: string;
  fmaNote: string;
  grsBits: { g: number; r: number; s: number; lsb: number; roundUp: boolean };
  lzaShift: number;
  cancellation: boolean;
}

const FMA_SCENARIOS: FmaScenario[] = [
  {
    id: 'cancel',
    label: 'Catastrophic Cancellation (a×b − c)',
    a: 1.0000001192092896,
    b: 1.0000001192092896,
    c: -1.000000238418579,
    unfusedNote:
      'Unfused (a*b) rounds 1 + 2⁻²² + 2⁻⁴⁶ down to 1 + 2⁻²² (loses the 2⁻⁴⁶ tail!), then subtracting c yields 0.0 (100% relative error!).',
    fmaNote:
      'Hardware FMA keeps full 48-bit exact product (24×24), cancels the leading 23 bits via LZA left-shift = 46, and preserves exact 2⁻⁴⁶ before single rounding!',
    grsBits: { g: 0, r: 0, s: 0, lsb: 1, roundUp: false },
    lzaShift: 46,
    cancellation: true,
  },
  {
    id: 'double-round',
    label: 'Double-Rounding Tie-Break',
    a: 1.5,
    b: 1.000000238418579,
    c: 0.000000059604644775390625,
    unfusedNote:
      'Unfused rounds a*b first (G=1, R=0, S=0 tie), then rounds again on +c — drifting by 1 ULP from exact IEEE-754 RNE.',
    fmaNote:
      'FMA sums all partial terms in a wide 3:2 CSA, computes exact Guard=1, Round=0, Sticky=1, and rounds once cleanly.',
    grsBits: { g: 1, r: 0, s: 1, lsb: 0, roundUp: true },
    lzaShift: 0,
    cancellation: false,
  },
  {
    id: 'tie-even',
    label: 'Exact Tie-to-Even (G=1, R=0, S=0)',
    a: 1.25,
    b: 1.0000001192092896,
    c: 0.0000000298023223876953125,
    unfusedNote:
      'Intermediate rounding shifts tie boundary before +c merges, flipping tie-to-even parity.',
    fmaNote:
      'Exact midpoint (G=1, R=0, S=0): IEEE-754 RNE inspects mantissa LSB: LSB=1 rounds up to even; LSB=0 truncates.',
    grsBits: { g: 1, r: 0, s: 0, lsb: 1, roundUp: true },
    lzaShift: 0,
    cancellation: false,
  },
];

interface ControlPreset {
  id: string;
  label: string;
  isa: string;
  path: 'Hardwired FSM / Combinational' | 'MSROM Microcode Sequencer' | 'MSROM Runtime Assist Trap';
  cycles: string;
  uops: number;
  signals: {
    RegWrite: string;
    ALUSrc: string;
    MemRead: string;
    MemWrite: string;
    Branch: string;
    MicroSeqEn: string;
    MSROM_PC: string;
  };
  pmu: string;
  patchable: string;
}

const CONTROL_PRESETS: ControlPreset[] = [
  {
    id: 'add',
    label: 'RISC ADD / FMA',
    isa: 'add x3, x1, x2  /  vfmadd213ps',
    path: 'Hardwired FSM / Combinational',
    cycles: '1 cyc (ALU) / 4 cyc (pipelined FMA)',
    uops: 1,
    signals: {
      RegWrite: '1',
      ALUSrc: '0 (Reg)',
      MemRead: '0',
      MemWrite: '0',
      Branch: '0',
      MicroSeqEn: '0 (Bypass MSROM)',
      MSROM_PC: '—',
    },
    pmu: 'Retiring: 1 µop · 0 assists · 0 MSROM cycles',
    patchable: 'Direct hardwired PLA decode (fast path, 4–6 wide).',
  },
  {
    id: 'fdiv',
    label: 'SRT Radix-4 FDIV',
    isa: 'divsd xmm0, xmm1',
    path: 'Hardwired FSM / Combinational',
    cycles: '14–16 cyc (2 quotient bits/cyc iterative)',
    uops: 1,
    signals: {
      RegWrite: '1 (at completion)',
      ALUSrc: '0 (FP Reg)',
      MemRead: '0',
      MemWrite: '0',
      Branch: '0',
      MicroSeqEn: '0 (Dedicated SRT FSM)',
      MSROM_PC: '—',
    },
    pmu: 'Unpipelined divider port busy · 0 MSROM assists',
    patchable: 'Hardware P-D lookup PLA (Pentium FDIV 1994 had 5 missing entries).',
  },
  {
    id: 'repmovsb',
    label: 'x86 REP MOVSB / CPUID',
    isa: 'rep movsb (64 KiB) / cpuid',
    path: 'MSROM Microcode Sequencer',
    cycles: '20–400+ cyc (4 µops/cyc stream)',
    uops: 32,
    signals: {
      RegWrite: '1 (ECX/RSI/RDI loop)',
      ALUSrc: '1 (AGU/Imm)',
      MemRead: '1',
      MemWrite: '1',
      Branch: 'µBranch (Loop)',
      MicroSeqEn: '1 (Active)',
      MSROM_PC: '0x1A40 → 0x1A47',
    },
    pmu: 'TMA: Heavy Operations / Microcode Sequencer (MS) active',
    patchable: 'Patchable via Microcode Patch RAM Match Register (intel-microcode/amd-ucode)!',
  },
  {
    id: 'subnormal',
    label: 'Subnormal FP Assist',
    isa: 'mulss xmm0, xmm1 (denormal input/underflow)',
    path: 'MSROM Runtime Assist Trap',
    cycles: '110–170+ cyc (Pipeline flush + MSROM)',
    uops: 64,
    signals: {
      RegWrite: '1 (via MSROM)',
      ALUSrc: '0',
      MemRead: '0',
      MemWrite: '0',
      Branch: 'Flush/Replay',
      MicroSeqEn: '1 (Assist Trap!)',
      MSROM_PC: '0x3F10 (FP Assist Handler)',
    },
    pmu: 'perf: assists.fp / fp_assist.any spikes! Fix with MXCSR FTZ/DAZ.',
    patchable: 'Avoided entirely in hardware if MXCSR.FTZ=1 & DAZ=1 (when exact subnormals unneeded).',
  },
];

export function ArithmeticMicrocodeLab({ initialTab = 'multiplier' }: { initialTab?: LabTab } = {}) {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>(initialTab);

  // Tab 1: Multiplier state
  const [aVal, setAVal] = useState<number>(-13);
  const [bVal, setBVal] = useState<number>(11);

  // Tab 2: FMA + Subnormal state
  const [scenarioId, setScenarioId] = useState<string>('cancel');
  const [ftzDaz, setFtzDaz] = useState<boolean>(false);
  const [subnormalRatePct, setSubnormalRatePct] = useState<number>(5);

  // Tab 3: Control / MSROM state
  const [controlId, setControlId] = useState<string>('subnormal');
  const [ucodePatched, setUcodePatched] = useState<boolean>(true);

  const partials = useMemo(() => decodeRadix4Booth(aVal, bVal), [aVal, bVal]);
  const product = aVal * bVal;

  const scenario = FMA_SCENARIOS.find((s) => s.id === scenarioId) ?? FMA_SCENARIOS[0];
  const f32Mul = Math.fround(scenario.a) * Math.fround(scenario.b);
  const unfusedRes = Math.fround(Math.fround(f32Mul) + Math.fround(scenario.c));
  const fmaExact = scenario.a * scenario.b + scenario.c;

  // Subnormal throughput impact calculation (assume 4-cyc normal FMA vs 140-cyc assist)
  const normalFrac = 1 - subnormalRatePct / 100;
  const subFrac = subnormalRatePct / 100;
  const avgLatExact = normalFrac * 4 + subFrac * 140;
  const avgLatFtz = 4;
  const speedupFtz = avgLatExact / avgLatFtz;

  const ctrl = CONTROL_PRESETS.find((p) => p.id === controlId) ?? CONTROL_PRESETS[0];

  const resetAll = () => {
    setAVal(-13);
    setBVal(11);
    setScenarioId('cancel');
    setFtzDaz(false);
    setSubnormalRatePct(5);
    setControlId('subnormal');
    setUcodePatched(true);
  };

  return (
    <CustomLab
      title="Computer Arithmetic, Rounding & MSROM Sequencer Lab"
      badge="Interactive Hardware Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="step-pills">
        <button
          type="button"
          className={`step-pill ${tab === 'multiplier' ? 'active' : ''}`}
          onClick={() => setTab('multiplier')}
        >
          1. Radix-4 Booth &amp; 3:2 CSA Tree
        </button>
        <button
          type="button"
          className={`step-pill ${tab === 'fma' ? 'active' : ''}`}
          onClick={() => setTab('fma')}
        >
          2. FMA (GRS + LZA) &amp; Subnormal FTZ/DAZ
        </button>
        <button
          type="button"
          className={`step-pill ${tab === 'control' ? 'active' : ''}`}
          onClick={() => setTab('control')}
        >
          3. Datapath Control &amp; MSROM Sequencer
        </button>
      </div>

      {tab === 'multiplier' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                8-Bit Signed Operands (Two’s Complement)
              </div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>Multiplicand A</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {aVal} (0b{toSigned8Bin(aVal)})
                  </span>
                </div>
                <input
                  type="range"
                  min={-64}
                  max={63}
                  value={aVal}
                  onChange={(e) => setAVal(parseInt(e.target.value, 10))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Multiplier B (Recoded in 3-bit overlapping groups)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>
                    {bVal} (0b{toSigned8Bin(bVal)})
                  </span>
                </div>
                <input
                  type="range"
                  min={-64}
                  max={63}
                  value={bVal}
                  onChange={(e) => setBVal(parseInt(e.target.value, 10))}
                />
              </label>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                {[
                  { label: '-13 × 11', a: -13, b: 11 },
                  { label: '42 × -5', a: 42, b: -5 },
                  { label: '-1 × -1', a: -1, b: -1 },
                  { label: '63 × 42', a: 63, b: 42 },
                ].map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    className={`step-pill ${aVal === p.a && bVal === p.b ? 'active' : ''}`}
                    onClick={() => {
                      setAVal(p.a);
                      setBVal(p.b);
                    }}
                    style={{ fontSize: '0.72rem', padding: '0.15rem 0.45rem' }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                3:2 Carry-Save Adder (CSA) Tree &amp; Final 16-Bit Product
              </div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Naive Partial Products</span>
                  <span className="mono" style={{ color: 'var(--warn)' }}>8 rows (7 ripple stages)</span>
                </div>
                <div className="kv-row">
                  <span>Radix-4 Booth Partial Products</span>
                  <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>4 rows (50% cut!)</span>
                </div>
                <div className="kv-row">
                  <span>Wallace/Dadda 3:2 CSA Depth</span>
                  <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                    2 CSA levels (4 → 3 → 2) + 1 final CPA (Carry-Propagate Adder)
                  </span>
                </div>
                <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.35rem' }}>
                  <span>Exact 16-bit Sum (P₀+P₁+P₂+P₃)</span>
                  <span className="mono" style={{ fontWeight: 800, color: 'var(--ok)' }}>
                    {product} (0b{toSigned16Bin(product)})
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">
              Radix-4 Modified Booth Partial Products (4 Rows Fed into 3:2 Carry-Save Reduction)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.5rem' }}>
              {partials.map((p) => (
                <div
                  key={p.groupIdx}
                  style={{
                    minWidth: 0,
                    padding: '0.5rem 0.6rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--border)',
                    background: p.factor === 0 ? 'var(--bg-subtle)' : 'var(--accent-soft)',
                    transition: reducedMotion ? 'none' : 'all 0.15s ease',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    Group {p.groupIdx} (≪{p.shift}) · bits [{p.bits}]
                  </div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--accent)', marginTop: '0.15rem' }}>
                    {p.label} × 2^{p.shift}
                  </div>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)', marginTop: '0.15rem' }}>
                    = {p.shiftedVal >= 0 ? `+${p.shiftedVal}` : p.shiftedVal}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'fma' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="step-pills">
            {FMA_SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`step-pill ${scenarioId === s.id ? 'active' : ''}`}
                onClick={() => setScenarioId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--warn)' }}>
              <div className="panel-box-title">Unfused (a × b) + c — Double Rounding</div>
              <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 700 }}>
                Result = {unfusedRes.toExponential(7)}
              </div>
              <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0' }}>
                {scenario.unfusedNote}
              </p>
            </div>

            <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--ok)' }}>
              <div className="panel-box-title">Hardware FMA fma(a, b, c) — Single Rounding</div>
              <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--ok)', fontWeight: 700 }}>
                Result = {fmaExact.toExponential(7)}
              </div>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)', marginTop: '0.25rem' }}>
                G={scenario.grsBits.g} R={scenario.grsBits.r} S={scenario.grsBits.s} · Mantissa LSB={scenario.grsBits.lsb} →{' '}
                {scenario.grsBits.roundUp ? 'Round +1 ULP' : 'Truncate'} · LZA Shift={scenario.lzaShift} bits
              </div>
              <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0' }}>
                {scenario.fmaNote}
              </p>
            </div>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div className="panel-box-title" style={{ margin: 0 }}>
                Subnormal Assist Trap vs. MXCSR FTZ/DAZ Performance Cliff
              </div>
              <button
                type="button"
                className={`step-btn ${ftzDaz ? 'primary' : ''}`}
                onClick={() => setFtzDaz((v) => !v)}
              >
                <Zap size={13} /> {ftzDaz ? 'MXCSR FTZ=1, DAZ=1 (Fast Hardware)' : 'IEEE-754 Exact (MSROM Assist Traps)'}
              </button>
            </div>

            <label className="slider-control">
              <div className="kv-row">
                <span>Subnormal / Underflow Rate in Audio/ML Kernel</span>
                <span className="mono" style={{ fontWeight: 700, color: subnormalRatePct > 1 && !ftzDaz ? 'var(--danger)' : 'var(--ok)' }}>
                  {subnormalRatePct}% of FMA ops
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                step={1}
                value={subnormalRatePct}
                onChange={(e) => setSubnormalRatePct(parseInt(e.target.value, 10))}
              />
            </label>

            <div
              className={`lab-banner ${!ftzDaz && subnormalRatePct > 0 ? 'lab-banner--danger' : 'lab-banner--ok'}`}
              style={{ transition: reducedMotion ? 'none' : undefined }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {!ftzDaz && subnormalRatePct > 0 ? (
                  <ShieldAlert size={16} style={{ color: 'var(--danger)' }} />
                ) : (
                  <Sliders size={16} style={{ color: 'var(--ok)' }} />
                )}
                <span style={{ fontSize: '0.82rem' }}>
                  {ftzDaz ? (
                    <>
                      <strong>FTZ/DAZ Enabled:</strong> Subnormals flushed cleanly to signed <code>±0.0</code> in hardware —{' '}
                      <strong>4.0 cycles/op</strong> ({speedupFtz.toFixed(1)}× faster than MSROM assist!).
                    </>
                  ) : subnormalRatePct === 0 ? (
                    <>
                      <strong>0% Subnormals:</strong> Normal hardware FMA path runs at <strong>4.0 cycles</strong> latency.
                    </>
                  ) : (
                    <>
                      <strong>MSROM Assist Cliff:</strong> {subnormalRatePct}% × 140-cyc microcode assist pushes effective latency to{' '}
                      <strong>{avgLatExact.toFixed(1)} cycles/op</strong> ({speedupFtz.toFixed(1)}× slowdown;{' '}
                      <code>perf stat -e assists.fp</code> skyrockets!).
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'control' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="step-pills">
            {CONTROL_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-pill ${controlId === p.id ? 'active' : ''}`}
                onClick={() => setControlId(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Control Signal &amp; Sequencer State</div>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 700, marginBottom: '0.45rem' }}>
                {ctrl.isa}
              </div>
              <div className="kv-list">
                {Object.entries(ctrl.signals).map(([k, v]) => (
                  <div key={k} className="kv-row">
                    <span className="mono" style={{ color: 'var(--text-muted)' }}>{k}</span>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 700,
                        color: v.includes('Active') || v.includes('Trap') ? 'var(--danger)' : 'var(--text)',
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Silicon Execution Path &amp; Field Patchability
              </div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Control Path</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>{ctrl.path}</span>
                </div>
                <div className="kv-row">
                  <span>Cycle Cost</span>
                  <span className="mono" style={{ fontWeight: 700 }}>{ctrl.cycles}</span>
                </div>
                <div className="kv-row">
                  <span>Emitted µops</span>
                  <span className="mono">{ctrl.uops} µop(s)</span>
                </div>
              </div>
              <div className="lab-banner" style={{ marginTop: '0.2rem', padding: '0.45rem 0.65rem' }}>
                <span style={{ fontSize: '0.78rem' }}>
                  <strong>PMU Telemetry:</strong> {ctrl.pmu}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.15rem' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <Cpu size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                  {ctrl.patchable}
                </span>
                {ctrl.id === 'repmovsb' && (
                  <button
                    type="button"
                    className={`step-btn ${ucodePatched ? 'active' : ''}`}
                    onClick={() => setUcodePatched((v) => !v)}
                  >
                    {ucodePatched ? 'Patch RAM Active' : 'Base MSROM'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
