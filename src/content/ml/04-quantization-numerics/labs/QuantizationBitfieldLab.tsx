import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AlertTriangle, CheckCircle2, Cpu, Gauge, Layers, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type VectorMode = 'normal' | 'outlier';
type FormatId =
  | 'bf16'
  | 'fp8-e4m3'
  | 'int8-tensor'
  | 'int8-group4'
  | 'int4-group4'
  | 'nvfp4';

interface VectorPreset {
  id: VectorMode;
  label: string;
  desc: string;
  values: number[];
}

const VECTORS: Record<VectorMode, VectorPreset> = {
  normal: {
    id: 'normal',
    label: 'Normal Gaussian Channel',
    desc: 'Typical smooth LLM weight/activation slice (~N(0, 0.4²))',
    values: [0.32, -0.48, 0.21, 0.64, -0.19, 0.55, -0.37, 0.14],
  },
  outlier: {
    id: 'outlier',
    label: 'LLM Activation Outlier (68.4×)',
    desc: 'Emergent outlier channel (idx 3 = 68.40) seen in LLMs > 6.7B params',
    values: [0.3, -0.5, 0.2, 68.4, -0.4, 0.55, -0.25, 0.15],
  },
};

interface FormatSpec {
  id: FormatId;
  shortLabel: string;
  bitsLabel: string;
  vram70B: string;
  vramSub: string;
  speedup: string;
  speedupSub: string;
  groupSize: number | null; // null = full tensor / elementwise float
}

const FORMATS: FormatSpec[] = [
  {
    id: 'bf16',
    shortLabel: 'BF16 (16-bit)',
    bitsLabel: '16.0 b/el',
    vram70B: '140.0 GB',
    vramSub: 'Needs 2× 80 GB H100',
    speedup: '1.0×',
    speedupSub: 'H100 BF16 baseline',
    groupSize: null,
  },
  {
    id: 'fp8-e4m3',
    shortLabel: 'FP8 E4M3',
    bitsLabel: '8.0 b/el',
    vram70B: '70.0 GB',
    vramSub: 'Fits 1× H100 (tight)',
    speedup: '~1.9×',
    speedupSub: 'H100 native FP8',
    groupSize: null,
  },
  {
    id: 'int8-tensor',
    shortLabel: 'INT8 Per-Tensor',
    bitsLabel: '8.0 b/el',
    vram70B: '70.0 GB',
    vramSub: '1 scale / tensor',
    speedup: '~1.8×',
    speedupSub: 'H100 INT8 GEMM',
    groupSize: 8,
  },
  {
    id: 'int8-group4',
    shortLabel: 'INT8 Group-4',
    bitsLabel: '8.13 b/el*',
    vram70B: '71.1 GB',
    vramSub: 'At prod g=128',
    speedup: '~1.7×',
    speedupSub: 'Per-group scale',
    groupSize: 4,
  },
  {
    id: 'int4-group4',
    shortLabel: 'INT4 Group-4',
    bitsLabel: '4.13 b/el*',
    vram70B: '36.1 GB',
    vramSub: 'AWQ/GPTQ g=128 · 1 GPU!',
    speedup: '~3.2×',
    speedupSub: 'W4A16 Marlin H100',
    groupSize: 4,
  },
  {
    id: 'nvfp4',
    shortLabel: 'NVFP4 / MXFP4',
    bitsLabel: '4.50 b/el*',
    vram70B: '39.4 GB',
    vramSub: 'k=16 E4M3 blk scale',
    speedup: '~3.8×',
    speedupSub: 'Blackwell native FP4',
    groupSize: 4,
  },
];

// Exact IEEE 754 BF16 round-to-nearest-even via DataView
function quantizeBF16(x: number): { code: string; deq: number } {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setFloat32(0, x, false);
  const u32 = view.getUint32(0, false);
  const roundingBias = 0x7fff + ((u32 >>> 16) & 1);
  const rounded = (u32 + roundingBias) >>> 16;
  view.setUint32(0, (rounded << 16) >>> 0, false);
  const deq = view.getFloat32(0, false);
  return {
    code: `0x${rounded.toString(16).toUpperCase().padStart(4, '0')}`,
    deq,
  };
}

// Exact OCP FP8 E4M3FN lookup table (127 non-negative finite codes; 0x7F is NaN)
const FP8_E4M3_POS: { code7: number; val: number }[] = (() => {
  const out: { code7: number; val: number }[] = [];
  for (let c = 0; c <= 126; c++) {
    const exp = (c >> 3) & 0xf;
    const mant = c & 0x7;
    const val =
      exp === 0 ? (mant / 8) * Math.pow(2, -6) : (1 + mant / 8) * Math.pow(2, exp - 7);
    out.push({ code7: c, val });
  }
  return out;
})();

function quantizeFP8E4M3(x: number): { code: string; deq: number } {
  const sign = x < 0 ? 1 : 0;
  const ax = Math.abs(x);
  let best = FP8_E4M3_POS[0];
  let bestDist = Math.abs(ax - best.val);
  for (let i = 1; i < FP8_E4M3_POS.length; i++) {
    const d = Math.abs(ax - FP8_E4M3_POS[i].val);
    if (d < bestDist) {
      bestDist = d;
      best = FP8_E4M3_POS[i];
    }
  }
  const expBits = ((best.code7 >> 3) & 0xf).toString(2).padStart(4, '0');
  const mantBits = (best.code7 & 0x7).toString(2).padStart(3, '0');
  const deq = (sign ? -1 : 1) * best.val;
  return {
    code: `${sign}·${expBits}·${mantBits}`,
    deq,
  };
}

// Exact OCP/NVIDIA FP4 E2M1 positive magnitudes (codes 000..111)
const FP4_E2M1_MAGS = [0, 0.5, 1.0, 1.5, 2.0, 3.0, 4.0, 6.0];

function quantizeE2M1(scaled: number): { code: string; val: number } {
  const sign = scaled < 0 ? 1 : 0;
  const a = Math.abs(scaled);
  let bestIdx = 0;
  let bestDist = Math.abs(a - FP4_E2M1_MAGS[0]);
  for (let i = 1; i < FP4_E2M1_MAGS.length; i++) {
    const d = Math.abs(a - FP4_E2M1_MAGS[i]);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }
  const nibble = (sign << 3) | bestIdx;
  return {
    code: `${sign}·${bestIdx.toString(2).padStart(3, '0')} (${nibble.toString(16).toUpperCase()})`,
    val: (sign ? -1 : 1) * FP4_E2M1_MAGS[bestIdx],
  };
}

interface ElementResult {
  idx: number;
  orig: number;
  code: string;
  deq: number;
  absErr: number;
  relErrPct: number;
  crushedToZero: boolean;
  isOutlier: boolean;
  groupIdx: number;
}

interface SimulationResult {
  elements: ElementResult[];
  scales: string[];
  mse: number;
  maxErr: number;
  normalMeanRelErrPct: number;
  crushedZeroCount: number;
  normalCount: number;
  verdictTone: 'ok' | 'warn' | 'danger';
  verdictTitle: string;
  verdictBody: string;
}

function fmtNum(n: number): string {
  if (Math.abs(n) >= 10) return n.toFixed(2);
  if (Math.abs(n) === 0) return '0.000';
  return n.toFixed(3);
}

function fmtSci(n: number): string {
  if (n === 0) return '0.00';
  if (n >= 0.01) return n.toFixed(4);
  return n.toExponential(2);
}

export function QuantizationBitfieldLab() {
  const { reducedMotion } = useSlidePlayback();
  const [vectorMode, setVectorMode] = useState<VectorMode>('outlier');
  const [formatId, setFormatId] = useState<FormatId>('int8-tensor');

  const gridRef = useRef<HTMLDivElement>(null);
  const kpiRef = useRef<HTMLDivElement>(null);

  const spec = FORMATS.find((f) => f.id === formatId) ?? FORMATS[0];
  const preset = VECTORS[vectorMode];

  const sim: SimulationResult = useMemo(() => {
    const vals = preset.values;
    const elements: ElementResult[] = [];
    const scales: string[] = [];

    if (formatId === 'bf16') {
      scales.push('Per-element 8-bit exponent (no shared scale)');
      vals.forEach((orig, idx) => {
        const { code, deq } = quantizeBF16(orig);
        const absErr = Math.abs(orig - deq);
        elements.push({
          idx,
          orig,
          code,
          deq,
          absErr,
          relErrPct: orig !== 0 ? (absErr / Math.abs(orig)) * 100 : 0,
          crushedToZero: orig !== 0 && deq === 0,
          isOutlier: Math.abs(orig) > 10,
          groupIdx: 0,
        });
      });
    } else if (formatId === 'fp8-e4m3') {
      scales.push('Per-element 4-bit exponent (range ±448)');
      vals.forEach((orig, idx) => {
        const { code, deq } = quantizeFP8E4M3(orig);
        const absErr = Math.abs(orig - deq);
        elements.push({
          idx,
          orig,
          code,
          deq,
          absErr,
          relErrPct: orig !== 0 ? (absErr / Math.abs(orig)) * 100 : 0,
          crushedToZero: orig !== 0 && deq === 0,
          isOutlier: Math.abs(orig) > 10,
          groupIdx: 0,
        });
      });
    } else if (formatId === 'int8-tensor') {
      const amax = Math.max(...vals.map(Math.abs));
      const s = amax / 127 || 1;
      scales.push(`s_tensor = ${s.toFixed(4)} (amax = ${amax.toFixed(2)} / 127)`);
      vals.forEach((orig, idx) => {
        const q = Math.max(-127, Math.min(127, Math.round(orig / s)));
        const deq = q * s;
        const absErr = Math.abs(orig - deq);
        elements.push({
          idx,
          orig,
          code: `q = ${q >= 0 ? '+' : ''}${q}`,
          deq,
          absErr,
          relErrPct: orig !== 0 ? (absErr / Math.abs(orig)) * 100 : 0,
          crushedToZero: orig !== 0 && q === 0,
          isOutlier: Math.abs(orig) > 10,
          groupIdx: 0,
        });
      });
    } else if (formatId === 'int8-group4') {
      for (let g = 0; g < 2; g++) {
        const slice = vals.slice(g * 4, g * 4 + 4);
        const amax = Math.max(...slice.map(Math.abs));
        const s = amax / 127 || 1;
        scales.push(`G${g}: s = ${s.toFixed(4)}`);
        slice.forEach((orig, offset) => {
          const idx = g * 4 + offset;
          const q = Math.max(-127, Math.min(127, Math.round(orig / s)));
          const deq = q * s;
          const absErr = Math.abs(orig - deq);
          elements.push({
            idx,
            orig,
            code: `q = ${q >= 0 ? '+' : ''}${q}`,
            deq,
            absErr,
            relErrPct: orig !== 0 ? (absErr / Math.abs(orig)) * 100 : 0,
            crushedToZero: orig !== 0 && q === 0,
            isOutlier: Math.abs(orig) > 10,
            groupIdx: g,
          });
        });
      }
    } else if (formatId === 'int4-group4') {
      for (let g = 0; g < 2; g++) {
        const slice = vals.slice(g * 4, g * 4 + 4);
        const minV = Math.min(...slice);
        const maxV = Math.max(...slice);
        const s = (maxV - minV) / 15 || 1;
        scales.push(`G${g}: s=${s.toFixed(3)}, min=${minV.toFixed(2)}`);
        slice.forEach((orig, offset) => {
          const idx = g * 4 + offset;
          const q = Math.max(0, Math.min(15, Math.round((orig - minV) / s)));
          const deq = minV + q * s;
          const absErr = Math.abs(orig - deq);
          elements.push({
            idx,
            orig,
            code: `u4 = ${q} (0x${q.toString(16).toUpperCase()})`,
            deq,
            absErr,
            relErrPct: orig !== 0 ? (absErr / Math.abs(orig)) * 100 : 0,
            crushedToZero: orig !== 0 && Math.abs(deq) < 1e-9,
            isOutlier: Math.abs(orig) > 10,
            groupIdx: g,
          });
        });
      }
    } else {
      // NVFP4 / MXFP4 microscaling block-FP4 (E2M1 + shared E4M3 block scale per 4 elements)
      for (let g = 0; g < 2; g++) {
        const slice = vals.slice(g * 4, g * 4 + 4);
        const amax = Math.max(...slice.map(Math.abs));
        const rawScale = amax / 6.0;
        const blkScale = Math.max(quantizeFP8E4M3(rawScale).deq, 1 / 64);
        scales.push(`G${g} E4M3 blk = ${blkScale.toFixed(4)}`);
        slice.forEach((orig, offset) => {
          const idx = g * 4 + offset;
          const { code, val } = quantizeE2M1(orig / blkScale);
          const deq = val * blkScale;
          const absErr = Math.abs(orig - deq);
          elements.push({
            idx,
            orig,
            code,
            deq,
            absErr,
            relErrPct: orig !== 0 ? (absErr / Math.abs(orig)) * 100 : 0,
            crushedToZero: orig !== 0 && deq === 0,
            isOutlier: Math.abs(orig) > 10,
            groupIdx: g,
          });
        });
      }
    }

    const mse =
      elements.reduce((acc, e) => acc + e.absErr * e.absErr, 0) / elements.length;
    const maxErr = Math.max(...elements.map((e) => e.absErr));
    const normalEls = elements.filter((e) => !e.isOutlier);
    const crushedZeroCount = normalEls.filter((e) => e.crushedToZero).length;
    const normalMeanRelErrPct =
      normalEls.reduce((acc, e) => acc + e.relErrPct, 0) / Math.max(normalEls.length, 1);

    // Build honest, specific diagnostic banner
    let verdictTone: 'ok' | 'warn' | 'danger' = 'ok';
    let verdictTitle = '';
    let verdictBody = '';

    if (formatId === 'bf16') {
      verdictTone = 'ok';
      verdictTitle = 'BF16 Baseline — Negligible Error, Maximum HBM Cost';
      verdictBody =
        '8 exponent bits handle both 0.15 and 68.40 effortlessly (rel. err < 0.3%), but 70B weights consume 140 GB — forcing 2× 80 GB GPUs (TP=2 ~48 tok/s aggregate HBM ceiling minus NVLink AllReduce, vs. ~24 tok/s single-GPU-bandwidth equivalent).';
    } else if (formatId === 'fp8-e4m3') {
      verdictTone = 'ok';
      verdictTitle = 'FP8 E4M3 — Logarithmic Spacing Absorbs the 68.4 Outlier!';
      verdictBody =
        vectorMode === 'outlier'
          ? 'Because FP8 gives EVERY element its own 4-bit exponent, 68.40 does NOT inflate the step size of 0.20 or 0.15! Both survive with ~2–5% relative error while cutting 70B VRAM to 70 GB.'
          : 'Smooth Gaussian values map cleanly across E4M3 sub-bins with tiny MSE while halving HBM traffic and doubling H100 Tensor Core peak TFLOPS.';
    } else if (formatId === 'int8-tensor') {
      if (vectorMode === 'outlier') {
        verdictTone = 'danger';
        verdictTitle = `CATASTROPHIC COLLAPSE — ${crushedZeroCount} of ${normalEls.length} Normal Values Crushed to 0!`;
        verdictBody =
          'A single 68.40 outlier forces s = 0.5386 across the entire tensor. Values 0.20, −0.25, and 0.15 round straight to q = 0 (100% signal loss!), explaining why naive INT8 wrecks >6.7B LLMs.';
      } else {
        verdictTone = 'ok';
        verdictTitle = 'INT8 Per-Tensor — Clean When No Outliers Exist';
        verdictBody =
          'Without outliers, 255 linear integer steps easily resolve [−0.48, +0.64] (s = 0.0050, max error 0.0025). Toggle "LLM Activation Outlier" above to watch this collapse immediately.';
      }
    } else if (formatId === 'int8-group4') {
      verdictTone = vectorMode === 'outlier' ? 'warn' : 'ok';
      verdictTitle =
        vectorMode === 'outlier'
          ? 'Group-Wise Isolation — Group 1 Rescued Completely (s₁ = 0.0043)!'
          : 'INT8 Group-4 — Ultra-Fine Precision Across Both Groups';
      verdictBody =
        vectorMode === 'outlier'
          ? 'Splitting into groups isolates the 68.40 outlier inside Group 0! Group 1 [−0.40, 0.55, −0.25, 0.15] recovers full 8-bit precision (err < 0.002). Only Group 0 still needs SmoothQuant or FP8.'
          : 'Tight per-group scaling shrinks quantization step size even further, keeping MSE near 10⁻⁶ with only ~0.125 bits/weight metadata overhead at production group size g = 128.';
    } else if (formatId === 'int4-group4') {
      if (vectorMode === 'outlier') {
        verdictTone = 'danger';
        verdictTitle = 'INT4 Group-4 on Raw Outlier — Why AWQ/GPTQ Quantize Weights (W4A16), Not Raw Activations!';
        verdictBody =
          'Group 1 achieves crisp 4-bit accuracy (36.1 GB for 70B → ~3.2× H100 decode!), but inside Group 0 the 68.40 outlier forces s₀ = 4.59, flattening 0.30, −0.50, and 0.20 to the exact same code (u4 = 0)!';
      } else {
        verdictTone = 'ok';
        verdictTitle = 'INT4 Group-Wise (AWQ/GPTQ) — 4× Smaller VRAM, ~3.2× Faster Decode!';
        verdictBody =
          'On smooth weight channels, 16 asymmetric per-group levels recover every weight within ~0.02 while slashing a 70B LLM from 140 GB down to 36.1 GB (fits on a SINGLE 80 GB GPU!).';
      }
    } else {
      if (vectorMode === 'outlier') {
        verdictTone = 'warn';
        verdictTitle = 'NVFP4 Microscaling — Block-16 E4M3 Scale Isolates Outlier & Protects Group 1!';
        verdictBody =
          'Group 1 uses tiny E4M3 block scale 0.0938 + non-uniform E2M1 levels {0, 0.5, 1, 1.5, 2, 3, 4, 6} to resolve small values accurately; Group 0 still suffers from the 68.40 spike unless paired with Hadamard rotation or channel smoothing.';
      } else {
        verdictTone = 'ok';
        verdictTitle = 'NVFP4 / MXFP4 — Hardware Microscaling Unlocks ~3.8× Blackwell Throughput!';
        verdictBody =
          'Non-uniform E2M1 steps pack extra precision near zero (where Gaussian weights concentrate) while shared 8-bit block scales restore full dynamic range at 4.5 bits/element.';
      }
    }

    return {
      elements,
      scales,
      mse,
      maxErr,
      normalMeanRelErrPct,
      crushedZeroCount,
      normalCount: normalEls.length,
      verdictTone,
      verdictTitle,
      verdictBody,
    };
  }, [preset.values, formatId, vectorMode]);

  useGSAP(
    () => {
      if (reducedMotion || !gridRef.current) return;
      const cards = gridRef.current.querySelectorAll('.q-cell');
      gsap.fromTo(
        cards,
        { y: 6, opacity: 0.72 },
        { y: 0, opacity: 1, duration: 0.24, stagger: 0.025, ease: 'power2.out', overwrite: 'auto' }
      );
      if (kpiRef.current) {
        gsap.fromTo(
          kpiRef.current,
          { opacity: 0.8 },
          { opacity: 1, duration: 0.2, ease: 'power1.out' }
        );
      }
    },
    { dependencies: [formatId, vectorMode, reducedMotion] }
  );

  const isGrouped = spec.groupSize === 4;

  return (
    <CustomLab
      title="LLM Quantization & Emergent Outlier Simulator"
      badge="Live Numerics"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${vectorMode === 'normal' ? 'active' : ''}`}
            onClick={() => setVectorMode('normal')}
          >
            Normal Gaussian
          </button>
          <button
            type="button"
            className={`step-btn ${vectorMode === 'outlier' ? 'danger-active' : ''}`}
            onClick={() => setVectorMode('outlier')}
          >
            <AlertTriangle size={13} /> LLM Outlier (68.4)
          </button>
        </div>
      }
    >
      {/* Format Selector Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
        <div className="step-pills" role="tablist" aria-label="Quantization format">
          {FORMATS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={f.id === formatId}
              className={`step-pill ${f.id === formatId ? 'active' : ''}`}
              onClick={() => setFormatId(f.id)}
            >
              {f.shortLabel}
            </button>
          ))}
        </div>
        <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
          {sim.scales.join(' · ')}
        </span>
      </div>

      {/* 8-Element Vector Grid (Split into Group 0 / Group 1 visually when grouped) */}
      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: isGrouped ? '1fr 1fr' : '1fr',
          gap: '0.55rem',
        }}
      >
        {(isGrouped ? [0, 1] : [0]).map((grp) => {
          const slice = isGrouped
            ? sim.elements.filter((e) => e.groupIdx === grp)
            : sim.elements;
          return (
            <div
              key={grp}
              style={{
                border: `1px solid ${
                  isGrouped
                    ? grp === 0 && vectorMode === 'outlier'
                      ? 'var(--danger-border)'
                      : 'var(--ok-border)'
                    : 'var(--border)'
                }`,
                borderRadius: 'var(--radius-sm)',
                padding: '0.45rem 0.5rem',
                background: 'var(--bg-subtle)',
              }}
            >
              {isGrouped && (
                <div
                  className="mono"
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color:
                      grp === 0 && vectorMode === 'outlier'
                        ? 'var(--danger)'
                        : 'var(--ok)',
                    marginBottom: '0.35rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>
                    Group {grp} (idx {grp * 4}..{grp * 4 + 3})
                  </span>
                  <span>{sim.scales[grp]}</span>
                </div>
              )}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: isGrouped ? 'repeat(4, minmax(0, 1fr))' : 'repeat(8, minmax(0, 1fr))',
                  gap: '0.35rem',
                }}
              >
                {slice.map((el) => {
                  const severe = el.crushedToZero || (!el.isOutlier && el.relErrPct > 35);
                  const moderate = !severe && !el.isOutlier && el.relErrPct > 12;
                  const borderColor = el.isOutlier
                    ? 'var(--purple)'
                    : severe
                    ? 'var(--danger)'
                    : moderate
                    ? 'var(--warn)'
                    : 'var(--border-strong)';
                  const bgColor = el.isOutlier
                    ? 'var(--purple-soft)'
                    : severe
                    ? 'var(--danger-soft)'
                    : 'var(--bg-elevated)';

                  return (
                    <div
                      key={el.idx}
                      className="q-cell"
                      style={{
                        border: `1.5px solid ${borderColor}`,
                        borderRadius: 'var(--radius-xs)',
                        background: bgColor,
                        padding: '0.38rem 0.35rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.16rem',
                        fontSize: '0.72rem',
                      }}
                    >
                      <div
                        className="mono"
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.66rem',
                          color: 'var(--text-faint)',
                        }}
                      >
                        <span>x[{el.idx}]</span>
                        {el.isOutlier && (
                          <span style={{ color: 'var(--purple)', fontWeight: 700 }}>OUTLIER</span>
                        )}
                        {el.crushedToZero && (
                          <span style={{ color: 'var(--danger)', fontWeight: 700 }}>ZEROED</span>
                        )}
                      </div>
                      <div className="mono" style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.78rem' }}>
                        {fmtNum(el.orig)}
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: '0.65rem',
                          color: 'var(--accent)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={el.code}
                      >
                        {el.code}
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: '0.72rem',
                          color: severe ? 'var(--danger)' : 'var(--text-secondary)',
                          fontWeight: severe ? 700 : 500,
                        }}
                      >
                        x̂={fmtNum(el.deq)}
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: '0.64rem',
                          color: severe ? 'var(--danger)' : moderate ? 'var(--warn)' : 'var(--ok)',
                        }}
                      >
                        err {fmtSci(el.absErr)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* 4 Live KPI Cards */}
      <div ref={kpiRef} className="lab-grid-4">
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.25rem' }}>
            <Gauge size={13} /> Exact MSE / Max Err
          </div>
          <div
            className="mono"
            style={{
              fontSize: '1.05rem',
              fontWeight: 700,
              color: sim.mse > 0.05 ? 'var(--danger)' : sim.mse > 0.005 ? 'var(--warn)' : 'var(--ok)',
            }}
          >
            {fmtSci(sim.mse)}
          </div>
          <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
            max |x−x̂| = {fmtSci(sim.maxErr)}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.25rem' }}>
            <AlertTriangle size={13} /> Normal Channel Damage
          </div>
          <div
            className="mono"
            style={{
              fontSize: '1.05rem',
              fontWeight: 700,
              color:
                sim.crushedZeroCount > 0 || sim.normalMeanRelErrPct > 40
                  ? 'var(--danger)'
                  : sim.normalMeanRelErrPct > 12
                  ? 'var(--warn)'
                  : 'var(--ok)',
            }}
          >
            {sim.normalMeanRelErrPct.toFixed(1)}% rel err
          </div>
          <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
            {sim.crushedZeroCount}/{sim.normalCount} normal vals → 0
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.25rem' }}>
            <Layers size={13} /> 70B Model VRAM
          </div>
          <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>
            {spec.vram70B}
          </div>
          <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
            {spec.vramSub} ({spec.bitsLabel})
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.25rem' }}>
            <Zap size={13} /> Decode Speedup
          </div>
          <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--teal)' }}>
            {spec.speedup}
          </div>
          <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
            <Cpu size={11} style={{ display: 'inline', verticalAlign: '-1px' }} /> {spec.speedupSub}
          </div>
        </div>
      </div>

      {/* Diagnostic Banner */}
      <div
        className={`lab-banner ${
          sim.verdictTone === 'danger'
            ? 'lab-banner--danger'
            : sim.verdictTone === 'warn'
            ? 'lab-banner--warn'
            : 'lab-banner--ok'
        }`}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem' }}>
          {sim.verdictTone === 'ok' ? (
            <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <AlertTriangle
              size={16}
              style={{
                color: sim.verdictTone === 'danger' ? 'var(--danger)' : 'var(--warn)',
                flexShrink: 0,
                marginTop: 2,
              }}
            />
          )}
          <div>
            <strong>{sim.verdictTitle}: </strong>
            <span style={{ color: 'var(--text-secondary)' }}>{sim.verdictBody}</span>
          </div>
        </div>
      </div>

      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: 1.35 }}>
        * Production metadata sizing (toy vector above uses g = 4 groups for clarity): FP16 scale at g = 128 adds +0.125 b/el (4.13 b/el symmetric, ~4.16 b/el with 4-bit zero-point); NVFP4 (k = 16, E4M3 scale) is 4.50 b/el vs. MXFP4 (k = 32, E8M0 scale) at 4.25 b/el.
      </div>
    </CustomLab>
  );
}
