import { useState } from 'react';
import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
  type BitSegment,
} from '@/primitives';
import { QuantizationBitfieldLab } from './labs/QuantizationBitfieldLab';

function DualHardwareWinSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Quantization delivers two simultaneous hardware multipliers: 4x smaller HBM traffic for bandwidth-bound decode and 2x to 4x higher Tensor Core TFLOPS for compute-bound prefill and training"
    >
      {/* Left Panel: Memory Wall (Decode) */}
      <rect x="12" y="8" width="390" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        WIN 1 · HBM Capacity &amp; Bandwidth-Bound Decode
      </text>
      <text x="28" y="46" fontSize="9.5" fill="var(--text-muted)">
        70B LLM weights streamed once per generated token (H100: 3.35 TB/s)
      </text>

      {[
        { label: 'BF16 (16-bit)', gb: '140 GB', speed: '~48* (TP=2)', w: 230, color: 'var(--danger)', note: '2× GPUs (1-GPU eq ~24)' },
        { label: 'FP8 / INT8 (8-bit)', gb: '70 GB', speed: '~48 tok/s', w: 115, color: 'var(--warn)', note: '1× 80 GB GPU' },
        { label: 'INT4 / FP4 (4-bit)', gb: '35 GB', speed: '~95 tok/s', w: 58, color: 'var(--ok)', note: '1 GPU + 45 GB KV!' },
      ].map((row, idx) => {
        const y = 64 + idx * 44;
        return (
          <g key={row.label} transform={`translate(0, ${y})`}>
            <text x="28" y="13" fontSize="10.2" fontWeight="700" fill="var(--text)">
              {row.label}
            </text>
            <text x="386" y="13" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {row.note}
            </text>
            <rect x="28" y="19" width="240" height="16" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="28" y="19" width={row.w} height="16" rx="4" fill={row.color} />
            <text x="276" y="31" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
              {row.gb} · {row.speed}
            </text>
          </g>
        );
      })}

      {/* Right Panel: Compute Wall (Prefill & Training) */}
      <rect x="418" y="8" width="390" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="434" y="30" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        WIN 2 · Tensor Core Silicon Throughput (Prefill / Train)
      </text>
      <text x="434" y="46" fontSize="9.5" fill="var(--text-muted)">
        Multiplier silicon area scales O(m²) with mantissa bits (Dense Peak)
      </text>

      {[
        { label: 'H100 TF32 (19b Tensor Core)', val: '495 TFLOPS', w: 19, color: 'var(--text-faint)' },
        { label: 'H100 BF16 (16b)', val: '989 TFLOPS', w: 37, color: 'var(--accent)' },
        { label: 'H100 FP8 (2×)', val: '1,979 TFLOPS', w: 75, color: 'var(--teal)' },
        { label: 'B200 FP8 (4.5×)', val: '4,500 TFLOPS', w: 170, color: 'var(--ok)' },
        { label: 'B200 NVFP4 (9.1×)', val: '9,000 TFLOPS', w: 340, color: 'var(--purple)' },
      ].map((row, idx) => {
        const y = 62 + idx * 28;
        return (
          <g key={row.label} transform={`translate(0, ${y})`}>
            <text x="434" y="10" fontSize="9.4" fontWeight="650" fill="var(--text)">
              {row.label}
            </text>
            <text x="792" y="10" textAnchor="end" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
              {row.val}
            </text>
            <rect x="434" y="14" width="358" height="10" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="434" y="14" width={row.w} height="10" rx="3" fill={row.color} />
          </g>
        );
      })}
    </svg>
  );
}

type FloatTab = 'bf16' | 'fp8-e4m3' | 'fp8-e5m2' | 'fp4-mx';

const FLOAT_BITFIELDS: Record<
  FloatTab,
  {
    title: string;
    wordWidthLabel: string;
    summary: string;
    segments: BitSegment[];
  }
> = {
  bf16: {
    title: 'BF16 (Brain Float 16 — Training Baseline from Ch 3)',
    wordWidthLabel: '16-bit word · bias 127 · max ±3.4×10³⁸',
    summary: 'Full FP32 exponent range with 7 mantissa bits. Zero loss scaling needed, but 2 bytes/param hits the HBM wall.',
    segments: [
      {
        id: 'bf16-s',
        bits: '15',
        name: 'Sign',
        value: '1 bit',
        widthWeight: 1,
        tone: 'purple',
        description: 'Sign bit (−1)ˢ representing positive (0) or negative (1) numbers.',
        hardwareEffect: 'Identical layout to the top 16 bits of IEEE 754 FP32.',
      },
      {
        id: 'bf16-e',
        bits: '14:7',
        name: 'Exponent (E8)',
        value: '8 bits · bias 127',
        widthWeight: 5,
        tone: 'accent',
        description: 'Same 8-bit exponent as FP32 (range ~10⁻³⁸ to 3.4×10³⁸), preventing gradient underflow and activation overflow.',
        hardwareEffect: 'Conversion from FP32 is simply rounding/truncating the low 16 mantissa bits.',
      },
      {
        id: 'bf16-m',
        bits: '6:0',
        name: 'Mantissa (M7)',
        value: '7 bits',
        widthWeight: 4,
        tone: 'ok',
        description: '128 linear steps between consecutive powers of 2 (~0.8% relative precision, ~2.4 decimal digits).',
        hardwareEffect: '7×7 multiplier uses ~2× less silicon area than FP16’s 10×10 multiplier.',
      },
    ],
  },
  'fp8-e4m3': {
    title: 'FP8 E4M3 (Open Compute Project / Hopper Forward Weights & Activations)',
    wordWidthLabel: '8-bit word · bias 7 · max ±448 · NO Inf!',
    summary: 'Prioritizes 3 mantissa bits for sharper weight/activation resolution; sacrifices Inf so max rises from 240 to 448.',
    segments: [
      {
        id: 'e4m3-s',
        bits: '7',
        name: 'Sign',
        value: '1 bit',
        widthWeight: 1,
        tone: 'purple',
        description: 'Sign bit separating positive and negative values.',
      },
      {
        id: 'e4m3-e',
        bits: '6:3',
        name: 'Exponent (E4)',
        value: '4 bits · bias 7',
        widthWeight: 4,
        tone: 'accent',
        description: 'Normal exponents 2⁻⁶ to 2⁸ (subnormals down to 2⁻⁹ = 0.00195). Only code 1111·111 is reserved for NaN — no Infinity!',
        hardwareEffect: 'Reclaiming the Inf exponent bin boosts maximum finite magnitude from 240 up to ±448.',
      },
      {
        id: 'e4m3-m',
        bits: '2:0',
        name: 'Mantissa (M3)',
        value: '3 bits (8 steps)',
        widthWeight: 3,
        tone: 'ok',
        description: '8 evenly spaced steps per power of 2 (~6% max rounding step). Ideal for smooth forward weights & activations.',
        hardwareEffect: 'H100 / B200 Tensor Cores run E4M3 × E4M3 at 2× BF16 peak TFLOPS.',
      },
    ],
  },
  'fp8-e5m2': {
    title: 'FP8 E5M2 (Open Compute Project / Hopper Backward Gradients)',
    wordWidthLabel: '8-bit word · bias 15 · max ±57,344 · IEEE Inf/NaN',
    summary: 'Matches IEEE FP16’s exact 5-bit exponent dynamic range so tiny & huge backprop gradients never vanish or saturate.',
    segments: [
      {
        id: 'e5m2-s',
        bits: '7',
        name: 'Sign',
        value: '1 bit',
        widthWeight: 1,
        tone: 'purple',
        description: 'Sign bit.',
      },
      {
        id: 'e5m2-e',
        bits: '6:2',
        name: 'Exponent (E5)',
        value: '5 bits · bias 15',
        widthWeight: 5,
        tone: 'warn',
        description: 'Exact same exponent width as IEEE FP16: normal range 6.1×10⁻⁵ to 57,344 (subnormals to 1.5×10⁻⁵). Preserves standard Inf/NaN.',
        hardwareEffect: 'Handles huge multi-order-of-magnitude gradient swings during backpropagation without overflow.',
      },
      {
        id: 'e5m2-m',
        bits: '1:0',
        name: 'Mantissa (M2)',
        value: '2 bits (4 steps)',
        widthWeight: 2,
        tone: 'teal',
        description: 'Only 4 steps per power of 2 (coarse ~12.5% precision) — tolerable for noisy stochastic gradients, too coarse for forward weights.',
        hardwareEffect: 'Supports mixed E4M3 × E5M2 Tensor Core GEMMs directly on Hopper/Blackwell.',
      },
    ],
  },
  'fp4-mx': {
    title: 'Microscaling FP4: E2M1 Element + Shared 8-Bit Block Scale (MXFP4 / NVFP4)',
    wordWidthLabel: '4-bit payload + shared 8-bit scale per 16/32 elements',
    summary: 'Raw E2M1 has only 16 total values (±{0, 0.5, 1, 1.5, 2, 3, 4, 6}); a hardware shared block exponent restores full dynamic range!',
    segments: [
      {
        id: 'fp4-blk',
        bits: 'Shared ×1 per 16/32',
        name: 'Shared Block Scale',
        value: 'E8M0 (MX) / E4M3 (NV)',
        widthWeight: 4,
        tone: 'warn',
        description: 'Open Compute Project (OCP) MXFP4 shares one 8-bit E8M0 power-of-2 exponent across k=32 elements (4.25 b/el). NVIDIA Blackwell NVFP4 shares one 8-bit FP8 E4M3 scale across k=16 elements (4.50 b/el) for sharper scaling!',
        hardwareEffect: 'Hardware Tensor Cores multiply the block scales directly inside the dot-product pipeline with zero software dequantization.',
      },
      {
        id: 'fp4-s',
        bits: '3',
        name: 'Sign',
        value: '1 bit',
        widthWeight: 1,
        tone: 'purple',
        description: 'Sign bit for each 4-bit E2M1 element.',
      },
      {
        id: 'fp4-e',
        bits: '2:1',
        name: 'Exp (E2)',
        value: '2 bits · bias 1',
        widthWeight: 2,
        tone: 'accent',
        description: 'Encodes non-uniform logarithmic magnitudes {0, 0.5, 1.0, 1.5, 2.0, 3.0, 4.0, 6.0} — dense near zero, wider at the tail.',
        hardwareEffect: 'No Inf or NaN codes in E2M1 — all 16 bit patterns encode finite values.',
      },
      {
        id: 'fp4-m',
        bits: '0',
        name: 'Mant (M1)',
        value: '1 bit',
        widthWeight: 1.5,
        tone: 'ok',
        description: 'Single mantissa bit splitting each power-of-2 bin into halves (1.0/1.5, 2.0/3.0, 4.0/6.0).',
      },
    ],
  },
};

function FloatFormatsExplorer() {
  const [tab, setTab] = useState<FloatTab>('fp8-e4m3');
  const current = FLOAT_BITFIELDS[tab];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div className="step-pills" role="tablist" aria-label="Floating-point format selector">
          {(
            [
              ['bf16', 'BF16 (16b)'],
              ['fp8-e4m3', 'FP8 E4M3 (Fwd)'],
              ['fp8-e5m2', 'FP8 E5M2 (Grad)'],
              ['fp4-mx', 'MXFP4 / NVFP4 (4b+)'],
            ] as [FloatTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`step-pill ${tab === id ? 'active' : ''}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{current.summary}</span>
      </div>

      <BitField
        key={tab}
        title={current.title}
        wordWidthLabel={current.wordWidthLabel}
        segments={current.segments}
      />

      {/* Compact comparison strip across all 4 formats */}
      <div className="lab-grid-4">
        {[
          { name: 'BF16', bits: '16.0 b/el', range: '±3.4×10³⁸', role: 'Master training / fallback', active: tab === 'bf16' },
          { name: 'FP8 E4M3', bits: '8.0 b/el', range: '±448 (no Inf)', role: 'Forward W & Activations', active: tab === 'fp8-e4m3' },
          { name: 'FP8 E5M2', bits: '8.0 b/el', range: '±57,344', role: 'Backward Gradients ∂L/∂x', active: tab === 'fp8-e5m2' },
          { name: 'MXFP4 / NVFP4', bits: '4.25 / 4.50 b/el', range: 'Shared 8b scale', role: 'Blackwell W4A4 serving', active: tab === 'fp4-mx' },
        ].map((item) => (
          <div
            key={item.name}
            className="panel-box"
            style={{
              padding: '0.5rem 0.65rem',
              borderColor: item.active ? 'var(--accent)' : undefined,
              background: item.active ? 'var(--accent-soft)' : undefined,
              cursor: 'pointer',
            }}
            onClick={() =>
              setTab(
                item.name === 'BF16'
                  ? 'bf16'
                  : item.name === 'FP8 E4M3'
                  ? 'fp8-e4m3'
                  : item.name === 'FP8 E5M2'
                  ? 'fp8-e5m2'
                  : 'fp4-mx'
              )
            }
          >
            <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text)' }}>
              {item.name}{' '}
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>({item.bits})</span>
            </div>
            <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
              {item.range}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
              {item.role}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GranularityTilingSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of quantization scaling granularities across a 4x8 weight matrix: Per-Tensor with 1 shared scale, Per-Channel with 1 scale per row, and Per-Group with 1 scale per block of 128 weights"
    >
      {/* 1. Per-Tensor */}
      <g transform="translate(14, 10)">
        <rect x="0" y="0" width="246" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
        <text x="14" y="22" fontSize="11.2" fontWeight="700" fill="var(--danger)">
          1. Per-Tensor (1 Scale Total)
        </text>
        <rect x="16" y="34" width="214" height="84" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={22 + c * 25.5}
              y={40 + r * 18.5}
              width="21"
              height="14"
              rx="2"
              fill={r === 1 && c === 5 ? 'var(--danger)' : 'var(--bg-elevated)'}
              stroke="var(--border-strong)"
              strokeWidth="0.7"
            />
          ))
        )}
        <text x="123" y="136" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
          1 FP16 scale for 16M weights
        </text>
        <text x="123" y="153" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
          Overhead: ~0.000 bits/weight
        </text>
        <text x="123" y="172" textAnchor="middle" fontSize="9.2" fill="var(--danger)">
          1 outlier cell ruins ALL rows!
        </text>
      </g>

      {/* 2. Per-Channel */}
      <g transform="translate(287, 10)">
        <rect x="0" y="0" width="246" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
        <text x="14" y="22" fontSize="11.2" fontWeight="700" fill="var(--warn)">
          2. Per-Channel (1 Scale / Row)
        </text>
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect
              x="16"
              y={35 + r * 21}
              width="174"
              height="17"
              rx="3"
              fill={r === 1 ? 'var(--warn-soft)' : 'var(--accent-soft)'}
              stroke={r === 1 ? 'var(--warn)' : 'var(--accent-border)'}
            />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={20 + c * 21}
                y={38 + r * 21}
                width="17"
                height="11"
                rx="2"
                fill={r === 1 && c === 5 ? 'var(--danger)' : 'var(--bg-elevated)'}
                stroke="var(--border)"
                strokeWidth="0.6"
              />
            ))}
            <rect x="196" y={35 + r * 21} width="34" height="17" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
            <text x="213" y={47 + r * 21} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
              s_{r}
            </text>
          </g>
        ))}
        <text x="123" y="136" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
          1 FP16 scale / 4,096 weights
        </text>
        <text x="123" y="153" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
          Overhead: +0.004 bits/weight
        </text>
        <text x="123" y="172" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
          Standard for INT8/FP8 weights
        </text>
      </g>

      {/* 3. Per-Group (g=128) */}
      <g transform="translate(560, 10)">
        <rect x="0" y="0" width="246" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
        <text x="14" y="22" fontSize="11.2" fontWeight="700" fill="var(--ok)">
          3. Per-Group (g = 128 Weights)
        </text>
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            {[0, 1].map((blk) => (
              <g key={blk}>
                <rect
                  x={16 + blk * 110}
                  y={35 + r * 21}
                  width="104"
                  height="17"
                  rx="3"
                  fill={r === 1 && blk === 1 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                  stroke={r === 1 && blk === 1 ? 'var(--danger)' : 'var(--ok-border)'}
                />
                {[0, 1, 2, 3].map((c) => (
                  <rect
                    key={c}
                    x={20 + blk * 110 + c * 17}
                    y={38 + r * 21}
                    width="13"
                    height="11"
                    rx="1.5"
                    fill={r === 1 && blk === 1 && c === 1 ? 'var(--danger)' : 'var(--bg-elevated)'}
                    stroke="var(--border)"
                    strokeWidth="0.6"
                  />
                ))}
                <text
                  x={104 + blk * 110}
                  y={47 + r * 21}
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                  fill={r === 1 && blk === 1 ? 'var(--danger)' : 'var(--ok)'}
                >
                  s{r}{blk}
                </text>
              </g>
            ))}
          </g>
        ))}
        <text x="123" y="136" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
          1 FP16 scale / 128 weights
        </text>
        <text x="123" y="153" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
          Overhead: 16/128 = +0.125 b/w
        </text>
        <text x="123" y="172" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
          4.125 b/w (sym) · 4.156 w/ zp!
        </text>
      </g>
    </svg>
  );
}

function SteGradientSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Straight-Through Estimator diagram comparing the discrete staircase rounding function with zero derivative almost everywhere in the forward pass against the smooth unit-slope gradient pass-through in the backward pass"
    >
      {/* Left: Forward Pass (Staircase round) */}
      <rect x="14" y="8" width="386" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="30" y="29" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Forward Pass: q = clamp(round(x / s)) — Flat Staircase!
      </text>
      {/* Axes */}
      <line x1="56" y1="154" x2="366" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="211" y1="42" x2="211" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Clamped staircase */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.6"
        points="66,144 126,144 126,126 168,126 168,108 211,108 211,90 254,90 254,72 296,72 296,54 356,54"
      />
      <text x="108" y="80" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        ∂round(x)/∂x = 0
      </text>
      <text x="108" y="95" fontSize="8.8" fill="var(--text-muted)">
        (almost everywhere!)
      </text>
      <text x="228" y="138" fontSize="9.2" fill="var(--danger)">
        Backprop kills all gradients →
      </text>
      <text x="228" y="150" fontSize="9.2" fill="var(--danger)" fontWeight="700">
        weights never update!
      </text>
      <text x="358" y="170" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x (FP32 master weight)
      </text>

      {/* Right: Backward Pass (STE) */}
      <rect x="420" y="8" width="386" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="29" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Backward Pass: Straight-Through Estimator (STE)
      </text>
      {/* Axes */}
      <line x1="462" y1="154" x2="772" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="617" y1="42" x2="617" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Active region shading [alpha, beta] */}
      <rect x="532" y="46" width="170" height="108" fill="var(--ok-soft)" opacity="0.7" />
      {/* STE surrogate line */}
      <polyline
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
        points="472,144 532,144 702,54 762,54"
      />
      <line x1="532" y1="46" x2="532" y2="158" stroke="var(--ok)" strokeDasharray="3 3" strokeWidth="1.1" />
      <line x1="702" y1="46" x2="702" y2="158" stroke="var(--ok)" strokeDasharray="3 3" strokeWidth="1.1" />
      <text x="532" y="169" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">α</text>
      <text x="702" y="169" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">β</text>
      <text x="617" y="70" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        ∂q/∂x ≈ 1  (for x ∈ [α, β])
      </text>
      <text x="498" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        grad = 0
      </text>
      <text x="736" y="72" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        grad = 0
      </text>
      <text x="613" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        FP32 master weights receive clean gradients
      </text>
      <text x="613" y="194" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        while forward sees exact low-bit noise!
      </text>
    </svg>
  );
}

function CalibrationTradeoffSvg() {
  return (
    <svg
      viewBox="0 0 820 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian distribution curve illustrating the quantization calibration trade-off between MinMax scaling with wide step sizes versus MSE-optimal clipped range balancing clipping error against rounding error"
    >
      <rect x="14" y="8" width="792" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Choosing Clipping Bounds [α, β]: The Fundamental Clipping Error vs. Rounding Error Trade-Off
      </text>

      {/* Baseline */}
      <line x1="60" y1="146" x2="760" y2="146" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Clipped tail zones (red shaded) */}
      <path d="M 80 146 Q 170 145 240 132 L 240 146 Z" fill="var(--danger-soft)" />
      <path d="M 580 132 Q 650 145 740 146 L 580 146 Z" fill="var(--danger-soft)" />

      {/* Bell curve centered at x=410 */}
      <path
        d="M 80 146 C 180 145, 250 134, 300 98 C 345 64, 378 44, 410 44 C 442 44, 475 64, 520 98 C 570 134, 640 145, 740 146"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2.4"
      />

      {/* Rare outlier spike on the far right */}
      <line x1="726" y1="146" x2="726" y2="112" stroke="var(--danger)" strokeWidth="3" />
      <circle cx="726" cy="110" r="4.5" fill="var(--danger)" />
      <text x="726" y="100" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        rare tail spike
      </text>

      {/* Optimal clipped bounds [alpha*, beta*] */}
      <line x1="240" y1="42" x2="240" y2="152" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" />
      <line x1="580" y1="42" x2="580" y2="152" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" />
      <text x="240" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        α* (MSE-opt)
      </text>
      <text x="580" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        β* (MSE-opt)
      </text>

      {/* MinMax bounds */}
      <line x1="94" y1="58" x2="94" y2="152" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="2 3" />
      <line x1="726" y1="58" x2="726" y2="152" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="2 3" />
      <text x="94" y="166" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        MinMax α
      </text>
      <text x="726" y="166" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        MinMax β
      </text>

      {/* Annotations */}
      <text x="410" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        99.9% of tensor values live here
      </text>
      <text x="410" y="112" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Tighter [α*, β*] → smaller step s → far lower rounding error!
      </text>
      <text x="164" y="122" textAnchor="middle" fontSize="8.8" fill="var(--danger)" fontWeight="600">
        Small clipping error
      </text>
      <text x="652" y="122" textAnchor="middle" fontSize="8.8" fill="var(--danger)" fontWeight="600">
        Clipped tail (0.1%)
      </text>
    </svg>
  );
}

export const lowPrecisionFormatsAndAffineQuantTopic: Topic = {
  id: 'low-precision-formats-affine-quant',
  number: '6.1',
  title: 'Floating-Point Formats (FP8/FP4) & Affine Quantization',
  summary:
    'Why cutting numerical bit-width beats Moore’s Law twice, IEEE/OCP FP8 (E4M3 vs. E5M2) and Microscaling FP4 (MXFP4/NVFP4) bitfields, worked affine integer quantization math, scaling granularity, QAT vs. PTQ (STE), and the LLM emergent outlier crisis.',
  status: 'ready',
  sections: [
    {
      id: 'formats-and-affine-math',
      number: '6.1.1',
      title: 'Low-Precision Formats & Affine Quantization Math',
      depth: 'concept',
      summary:
        'Master the dual hardware payoff of quantization, inspect BF16 → FP8 → MXFP4/NVFP4 silicon bitfields, work through symmetric vs. asymmetric integer quantization by hand, and size per-group scaling metadata.',
      prerequisites: [
        'ML Chapter 3 (FP32, FP16, BF16 bitfields, 70B = 140 GB weights)',
        'ML Chapter 4 (Prefill compute-bound vs. Decode HBM bandwidth-bound Roofline)',
      ],
      terms: [
        'Quantization',
        'FP8 (E4M3 / E5M2)',
        'Microscaling (MXFP4 / NVFP4)',
        'Affine Quantization',
        'Scale Factor (s) & Zero-Point (z)',
        'Symmetric vs. Asymmetric Quantization',
        'Per-Tensor / Per-Channel / Per-Group Scaling',
        'Rate-Distortion & Bennett SQNR',
        'Lloyd–Max Optimal Quantization',
      ],
      slides: [
        {
          id: 'why-quantization-beats-moores-law',
          title: 'Why Low-Precision Beats Moore’s Law Twice',
          subtitle: 'Shrinking bit-width attacks BOTH the HBM memory wall and the Tensor Core compute wall simultaneously',
          tag: 'Concept · Hardware Motivation',
          fragments: 2,
          takeaway:
            'Quantization is the only systems optimization that cuts HBM memory traffic 2–4× for bandwidth-bound decode AND multiplies Tensor Core TFLOPS 2–4× for compute-bound prefill.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DualHardwareWinSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Decode Win: Slashing HBM Traffic &amp; GPU Count</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      From Ch 4’s Roofline, single-user LLM decode reads all weights once per token. Shrinking a 70B
                      model from <code>16-bit → 4-bit</code> drops VRAM from <strong>140 GB → 35 GB</strong> (fitting on
                      a single 80 GB GPU!) and cuts HBM bytes moved per token by <strong>~4×</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Prefill &amp; Training Win: Quadratic Silicon Area</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Hardware multiplier die area scales as <MathFormula tex="O(m^2)" /> with <strong>mantissa</strong>{' '}
                      (fractional precision bits) width <code>m</code>. Halving bits from <code>BF16 → FP8 → FP4</code> packs{' '}
                      <strong>2×–4×</strong> more multiply-accumulate units into the exact same power budget!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Quantization</strong> is the process of mapping continuous high-precision tensors (typically
                32-bit <code>FP32</code> or 16-bit <code>BF16</code>) onto a smaller discrete set of low-precision
                numbers—such as 8-bit floats (<code>FP8</code>), 8-bit integers (<code>INT8</code>), 4-bit integers (
                <code>INT4</code>), or 4-bit microscaled floats (<code>FP4</code>).
              </p>
              <p>
                Why has quantization become the single highest-leverage optimization in modern AI infrastructure? Because
                physical transistor scaling (Moore’s Law) slows every generation, yet LLM parameter counts and context
                lengths keep growing. Lowering numerical precision pays off on <em>both</em> sides of the GPU Roofline
                we derived in Chapter 4:
              </p>
              <ul>
                <li>
                  <strong>Memory-Capacity &amp; Bandwidth Wall (Decode):</strong> At batch size <code>B = 1</code>, an
                  NVIDIA H100 SXM5 has <code>3.35 TB/s</code> HBM3 bandwidth. Streaming <code>140 GB</code> of BF16
                  weights at single-GPU bandwidth takes <code>140 GB / 3,350 GB/s = 41.8 ms</code> (<code>~24 tok/s</code>);
                  sharded across <code>2× 80 GB H100 GPUs (TP=2)</code>, each GPU holds <code>70 GB</code> and streams at{' '}
                  <code>3.35 TB/s</code> in parallel (<code>6.70 TB/s</code> aggregate), lowering the HBM floor to{' '}
                  <code>~20.9 ms/token</code> (<code>~48 tok/s</code> theoretical ceiling minus NVLink AllReduce
                  latency)—still forcing 2 GPUs and interconnect overhead. Compressing weights to 4-bit (
                  <code>~36 GB</code>) drops that floor to <code>~10.7 ms/token</code> (<code>~93 tok/s</code>{' '}
                  theoretical ceiling) on a <strong>single</strong> 80 GB GPU with zero NVLink communication!
                </li>
                <li>
                  <strong>Compute &amp; Energy Wall (Prefill &amp; Training):</strong> An IEEE floating-point multiplier
                  must multiply two <code>(m+1)</code>-bit significands, whose silicon gate count and energy scale
                  quadratically as <code>O(m²)</code>. On H100, <strong>TF32 (TensorFloat-32)</strong>—NVIDIA’s 19-bit
                  Tensor Core format (<code>1s / 8e / 10m</code>, distinct from true IEEE 32-bit FP32 vector cores at{' '}
                  <code>67 TFLOPS</code> from Ch 5)—hits <code>495 TFLOPS</code>, <code>BF16</code> hits{' '}
                  <code>989 TFLOPS</code>, and <code>FP8</code> hits <code>1,979 TFLOPS</code> dense. On Blackwell{' '}
                  <code>B200</code>, dense <code>FP8</code> reaches <code>4,500 TFLOPS (4.5 PFLOPS)</code> and native{' '}
                  <strong>NVFP4</strong> reaches <strong><code>9,000 TFLOPS (9.0 PFLOPS)</code></strong> dense (
                  <code>2×</code> B200 FP8 and <code>~9.1×</code> H100 BF16)!
                </li>
              </ul>
              <Callout kind="invariant" title="Precision Is a Budget, Not a Free Lunch">
                Every bit you remove halves the number of representable states. The entire engineering discipline of
                quantization is about spending scarce bits where neural network outputs are mathematically sensitive, and
                reclaiming wasted bits where weights and activations are redundant.
              </Callout>
            </>
          ),
          terms: ['Quantization', 'Low-Precision Numerics', 'Memory-Wall vs. Compute-Wall Payoff'],
        },
        {
          id: 'fp8-and-microscaling-bitfields',
          title: 'Floating-Point Formats: BF16 → FP8 (E4M3 / E5M2) → MXFP4 & NVFP4',
          subtitle: 'Interactive bitfield comparison of modern 8-bit and 4-bit microscaled AI formats',
          tag: 'Concept · Silicon Bitfields',
          takeaway:
            'FP8 splits into E4M3 (precision for forward weights/activations) and E5M2 (range for gradients); 4-bit FP4 survives by sharing an 8-bit hardware block scale across every 16 or 32 elements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <FloatFormatsExplorer />
              <div
                className="panel-box"
                style={{
                  padding: '0.52rem 0.8rem',
                  background: 'var(--bg-elevated)',
                  borderColor: 'var(--accent-border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.45rem 0.9rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.4,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <strong style={{ color: 'var(--accent)' }}>Normal Float Decode:</strong>
                  <MathFormula tex="(-1)^s \cdot \left(1 + \frac{m}{2^M}\right) \cdot 2^{\,e - \text{bias}}" />
                </div>
                <span>
                  <code className="mono">s</code> = sign (<code className="mono">0</code> +, <code className="mono">1</code> −) ·{' '}
                  <code className="mono">e</code> = exponent (dynamic range) ·{' '}
                  <code className="mono">m</code> = mantissa (precision bits, count <code className="mono">M</code>)
                </span>
              </div>
              <div className="panel-box" style={{ padding: '0.52rem 0.8rem', background: 'var(--bg-subtle)', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                <strong style={{ color: 'var(--purple)' }}>Worked FP8 E4M3 vs. NVFP4 Decode:</strong>{' '}
                FP8 E4M3 (<span className="mono">0·1001·010</span>, bias 7):{' '}
                <span className="mono">(-1)⁰ · (1 + 2/8) · 2^(9−7) = 1.25 × 4 = <strong>5.0</strong></span> (and{' '}
                <span className="mono">0·0010·000 = 2⁻⁵ = <strong>0.03125</strong></span> — constant ~12.5% relative step across{' '}
                <span className="mono">10⁴×</span> range vs. INT’s fixed <span className="mono">±s/2</span> absolute error!).{' '}
                NVFP4 (<span className="mono">k=16</span>, E4M3 block scale <span className="mono">s_blk = 2.5</span>, E2M1 code{' '}
                <span className="mono">0·10·1</span> = <span className="mono">1.5 × 2¹ = 3.0</span>):{' '}
                <span className="mono">x̂ = 2.5 × 3.0 = <strong>7.5</strong></span>.
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 3, we saw why 16-bit <strong>BF16</strong> (<code>1s / 8e / 7m</code>) replaced{' '}
                <strong>FP16</strong> (<code>1s / 5e / 10m</code>) for training: neural networks tolerate modest
                mantissa rounding noise, but collapse if exponents overflow or underflow. Once we shrink further to{' '}
                <strong>8 bits (FP8)</strong>, only 7 non-sign bits remain—forcing the industry (Micikevicius et al.,
                2022; <strong>Open Compute Project (OCP)</strong> FP8 Spec) to standardize{' '}
                <strong>two specialized formats</strong>. For both formats, when exponent bits are zero (<code>e = 0</code>),
                values decode as <em>subnormals</em> via <code>(-1)^s · (m / 2^M) · 2^(1 − bias)</code> so numbers
                approach zero smoothly without an underflow cliff:
              </p>
              <ul>
                <li>
                  <strong>FP8 E4M3 (1 sign / 4 exp / 3 mantissa, bias 7):</strong> Used for{' '}
                  <strong>forward weights and activations</strong>, which have tighter dynamic range and care more about
                  relative precision (8 steps per power of 2). Crucially, E4M3 drops IEEE Infinity completely—reserving
                  only <code>S.1111.111</code> for <code>NaN</code>—so exponent <code>1111</code> can represent normal
                  values up to <code>1.75 × 2⁸ = ±448</code> (nearly doubling the <code>±240</code> max it would have had
                  with IEEE Inf!).
                </li>
                <li>
                  <strong>FP8 E5M2 (1 sign / 5 exp / 2 mantissa, bias 15):</strong> Used for{' '}
                  <strong>backward gradients</strong>, which vary by 5+ orders of magnitude across layers. E5M2 matches
                  FP16’s exact 5-bit exponent range (<code>±57,344</code>, subnormals down to <code>1.5×10⁻⁵</code>) and
                  retains standard IEEE <code>Inf/NaN</code>, accepting coarser 2-bit mantissa precision.
                </li>
              </ul>
              <p>
                <strong>Microscaling (Block Floating-Point) for 4-Bit FP4:</strong> A standalone 4-bit float (
                <code>E2M1</code>: 1 sign, 2 exp, 1 mantissa) can encode only 16 distinct numbers:{' '}
                <code>±&#123;0, 0.5, 1.0, 1.5, 2.0, 3.0, 4.0, 6.0&#125;</code>. That tiny <code>12×</code> dynamic range
                cannot represent a real Transformer layer alone. The <strong>OCP Microscaling (MX) v1.0</strong> standard
                (2023) solves this by grouping <code>k</code> consecutive 4-bit elements to share{' '}
                <strong>one 8-bit block scale factor</strong> right inside hardware Tensor Core instructions:
              </p>
              <ul>
                <li>
                  <strong>OCP MXFP4:</strong> <code>k = 32</code> E2M1 elements share one 8-bit <code>E8M0</code>{' '}
                  scale (pure power of 2, <code>2^(e-127)</code>, zero mantissa bits) →{' '}
                  <code>(32×4 + 8) / 32 = 4.25 bits/element</code>.
                </li>
                <li>
                  <strong>NVIDIA NVFP4 (Blackwell):</strong> Tighter block size <code>k = 16</code> sharing an 8-bit{' '}
                  <code>FP8 E4M3</code> scale (adds 3 mantissa bits to the block scale so the block’s maximum value lands
                  right near <code>6.0</code> instead of wasting up to 2× range on power-of-2 rounding!) plus a per-tensor
                  FP32 scale → <code>(16×4 + 8) / 16 = 4.50 bits/element</code>.
                </li>
              </ul>
              <Callout kind="production" title="Why NVFP4’s E4M3 Block Scale Matters">
                With MXFP4’s power-of-2 <code>E8M0</code> scale, if a block’s max value is <code>6.1</code>, the scale
                must jump up by a full factor of <code>2×</code>, wasting the top bin <code>[3.0..6.0]</code> for every
                element in that 32-element block. NVFP4’s <code>E4M3</code> block scale tracks the block maximum within
                ~6% and halves block size from 32 to 16, cutting quantization error dramatically.
              </Callout>
            </>
          ),
          terms: ['FP8 E4M3', 'FP8 E5M2', 'FP4 E2M1', 'Microscaling (MXFP4)', 'NVFP4'],
          references: [
            {
              label: 'FP8 Formats for Deep Learning',
              authors: 'Micikevicius, P., Stosic, D., Burgess, N., Cornea, M., et al.',
              venue: 'NVIDIA / Arm / Intel Joint Spec (arXiv:2209.05433)',
              year: 2022,
            },
            {
              label: 'OCP Microscaling Formats (MX) Specification v1.0',
              authors: 'Rouhani, B. D., Zhao, R., More, A., Hall, M., Khodamoradi, A., et al. (Open Compute Project)',
              venue: 'OCP Specification',
              year: 2023,
            },
          ],
        },
        {
          id: 'affine-quantization-worked',
          title: 'Integer Quantization: Symmetric vs. Asymmetric Affine Mapping',
          subtitle: 'Worked numerical example mapping continuous real range [−1.2, +2.4] onto signed INT8 [−128, +127]',
          tag: 'Concept · Worked Math',
          takeaway:
            'Affine quantization maps real values via q = round(x/s) + z; asymmetric preserves skewed ranges with a zero-point z, while symmetric forces z = 0 for faster integer GEMMs.',
          visual: (
            <Derivation
              title="Worked Example: Quantizing x = +1.00 inside [α, β] = [−1.2, +2.4] to INT8 [−128, +127]"
              steps={[
                {
                  label: 'Asymmetric Scale Factor s (Step Size Between Adjacent Integers)',
                  tex: 's = \\frac{\\beta - \\alpha}{q_{\\max} - q_{\\min}} = \\frac{2.4 - (-1.2)}{127 - (-128)} = \\frac{3.6}{255} \\approx \\mathbf{0.014118}',
                  note: 'Every +1 increment in the integer grid represents +0.014118 in real floating-point space.',
                },
                {
                  label: 'Asymmetric Zero-Point z (Integer Code Representing Exact 0.0)',
                  tex: 'z = \\operatorname{round}\\!\\left(q_{\\min} - \\frac{\\alpha}{s}\\right) = \\operatorname{round}\\!\\left(-128 - \\frac{-1.2}{0.014118}\\right) = \\operatorname{round}(-43.0) = \\mathbf{-43}',
                  note: 'Check: when q = −43, dequantized value x̂ = s·(q − z) = 0.014118·(−43 − (−43)) = 0.000 exact (zero bias on padding/ReLU zeros!).',
                },
                {
                  label: 'Quantize & Dequantize Sample Value x = +1.00',
                  tex: 'q = \\operatorname{clamp}\\!\\left(\\operatorname{round}\\!\\left(\\frac{1.00}{0.014118}\\right) + (-43),\\,-128,\\,127\\right) = 71 - 43 = \\mathbf{+28} \\;\\Longrightarrow\\; \\hat{x} = 0.014118\\cdot(28 - (-43)) = \\mathbf{1.0024}',
                  note: 'Rounding error |x − x̂| = 0.0024, strictly bounded by half a step (s/2 = 0.0071).',
                },
                {
                  label: 'Compare Symmetric Quantization (Force z = 0 using amax = max(|α|, |β|) = 2.4)',
                  tex: 's_{\\text{sym}} = \\frac{2.4}{127} \\approx \\mathbf{0.018898} \\quad (+34\\%\\text{ coarser step!}) \\qquad q_{\\text{sym}} = \\operatorname{round}\\!\\left(\\frac{1.00}{0.018898}\\right) = +53 \\;\\Longrightarrow\\; \\hat{x}_{\\text{sym}} = \\mathbf{1.0016}',
                  note: 'Symmetric drops z = 0 (saving extra zero-point cross-terms in hardware INT8 GEMMs!), but wastes integer codes [−127..−64] on unused negative range.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Unlike floating-point formats (which space values logarithmically via an exponent),{' '}
                <strong>Integer (Uniform Affine) Quantization</strong> divides a real interval <code>[α, β]</code> into
                equally spaced steps using two constants:
              </p>
              <ul>
                <li>
                  <strong>Scale Factor (<code>s</code>, FP16/FP32):</strong> The real-valued spacing between consecutive
                  integers. Smaller <code>s</code> means finer resolution.
                </li>
                <li>
                  <strong>Zero-Point (<code>z</code>, integer):</strong> The quantized integer that maps back to exact
                  real <code>0.0</code>. Keeping <code>0.0</code> exact is vital so zero-padding, sparse activations, and
                  ReLU/SiLU zeros never inject constant DC drift into downstream layers.
                </li>
              </ul>
              <p>
                <strong>Why hardware GEMMs love Symmetric Quantization (<code>z = 0</code>):</strong> Expand the dot
                product of two asymmetrically quantized matrices <code>X̂ · Ŵ</code>:
              </p>
              <MathFormula
                tex="\hat{X}\hat{W} = s_X s_W (Q_X - z_X)(Q_W - z_W) = s_X s_W \bigl(\underbrace{Q_X Q_W}_{\text{fast INT GEMM}} - z_W \sum Q_X - z_X \sum Q_W + K z_X z_W\bigr)"
                display
              />
              <p>
                Those three extra cross-terms add register pressure and extra row/column reductions on every matmul. When
                a tensor is roughly zero-centered (like LLM weights!), forcing <strong>symmetric</strong> scaling (
                <code>z = 0</code>) collapses the entire formula to <code>s_X · s_W · (Q_X Q_W)</code>. Conversely, for
                4-bit weight-only (<code>W4A16</code>) where we dequantize weights to FP16 before Tensor Core math
                anyway, <strong>asymmetric UINT4</strong> (<code>0..15</code> with scale + zero-point) gives an extra
                representable level and tighter fit on skewed groups at almost zero extra compute cost.
              </p>
              <Callout kind="invariant" title="Uniform Rounding Error Bound & Bennett’s Assumptions">
                For any unclipped value inside <code>[α, β]</code>, uniform quantization error is strictly bounded by{' '}
                <code>|x − x̂| ≤ s / 2</code>. Under <strong>Bennett’s high-resolution assumptions</strong>—(1) zero
                overload/clipping error and (2) step size <code>s</code> small enough (typically ≥ 6–8 bits) that the
                input density <code>p(x)</code> is nearly constant across each bin—rounding noise <code>e = x − x̂</code>{' '}
                behaves as uniform <code>U(−s/2, +s/2)</code> with variance <code>MSE ≈ s² / 12</code> (so adding 1 bit
                cuts MSE by 4×). At <strong>2–4 bits</strong>, Bennett’s assumptions break down: <code>p(x)</code> varies
                steeply across wide bins and tail clipping rises, which directly motivates non-uniform Gaussian quantile
                grids like QLoRA’s <strong>NF4</strong> (Topic 6.2)!
              </Callout>
            </>
          ),
          terms: ['Affine Quantization', 'Scale Factor (s)', 'Zero-Point (z)', 'Symmetric vs. Asymmetric Quantization'],
        },
        {
          id: 'quantization-granularity-tradeoffs',
          title: 'Scaling Granularity: Per-Tensor vs. Per-Channel vs. Per-Group (g = 128)',
          subtitle: 'Trading tiny scale-factor metadata bytes for dramatically tighter local step sizes',
          tag: 'Concept · Memory vs. Accuracy',
          fragments: 3,
          takeaway:
            'Per-group scaling (g = 128) costs just +0.125 bits/weight (4.125 b/w total) while isolating extreme rows and local spikes that would otherwise destroy a 4-bit tensor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GranularityTilingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Per-Tensor (Coarsest)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      One single scale <code>s</code> for an entire <code>4096×4096</code> matrix. Fastest kernel
                      epilogue, but one large channel inflates <code>s</code> for all 16.7 million weights!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Per-Channel / Per-Token</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      One scale per output row of <code>W</code> (and per input token row of <code>X</code>). Still
                      factors cleanly <em>outside</em> the inner dot-product sum—zero extra math inside the inner loop!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Per-Group (g = 128 / 64 / 32)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      One FP16 scale (16 bits) per <code>g = 128</code> consecutive weights adds just{' '}
                      <code>16 / 128 = 0.125 b/w</code> (<strong>4.125 b/w</strong> total, +3% VRAM) while slashing
                      INT4 perplexity error!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A single Transformer linear projection matrix <code>W</code> of shape <code>4096 × 14336</code> contains
                nearly 60 million weights whose magnitudes vary by <code>5×–20×</code> from one row (output feature) to
                another. Sharing a single scale factor across the whole matrix forces quiet channels to suffer the huge
                step size dictated by the loudest channel.
              </p>
              <p>
                <strong>Why Per-Channel &amp; Per-Token Factor Out of GEMM for Free:</strong> Consider computing output
                element <code>Y[t, o] = ∑_k X[t, k] · W[o, k]</code> (where <code>t</code> is the token index and{' '}
                <code>o</code> is the output channel):
              </p>
              <MathFormula
                tex="Y[t, o] \approx \sum_k \bigl(s_{X,t}\,Q_X[t, k]\bigr)\bigl(s_{W,o}\,Q_W[o, k]\bigr) = \bigl(s_{X,t}\,s_{W,o}\bigr) \underbrace{\sum_k Q_X[t, k]\,Q_W[o, k]}_{\text{pure INT8/FP8 Tensor Core loop!}}"
                display
              />
              <p>
                Notice the algebraic beauty: because <code>s_(X,t)</code> depends only on row <code>t</code> and{' '}
                <code>s_(W,o)</code> depends only on column <code>o</code>, <em>both</em> pull completely outside the
                inner reduction over <code>k</code>! By contrast, <strong>Per-Group</strong> scaling (along the inner
                dimension <code>k</code>, every <code>g = 128</code> elements) requires multiplying by group scales{' '}
                <em>inside</em> the reduction loop—which is why software INT4 kernels fuse dequantization inside
                registers and why DeepSeek-V3 / Blackwell FP4 build block-scale multiplication directly into the
                accumulation schedule.
              </p>
              <Callout kind="production" title="Exact Effective Bits-Per-Weight Sizing Formula">
                For <code>b</code>-bit weights with group size <code>g</code> storing an FP16 scale (16 bits) and
                optional 4-bit zero-point per group:
                <br />
                <code>b_eff = b + (16 + 4) / g</code>. At <code>b = 4, g = 128</code> (standard AWQ/GPTQ),{' '}
                <code>b_eff = 4 + 20/128 = 4.156 bits/weight</code> (<code>~36.4 GB</code> for a 70B model). At{' '}
                <code>g = 32</code>, <code>b_eff = 4.625 bits/weight</code> (<code>~40.5 GB</code>).
              </Callout>
            </>
          ),
          terms: ['Per-Tensor Scaling', 'Per-Channel Scaling', 'Per-Group Scaling (g=128)', 'Effective Bits per Weight'],
        },
        {
          id: 'rate-distortion-bennett-lloyd-max',
          title: 'Graduate Theory: Rate-Distortion, Bennett SQNR & Lloyd–Max (→ NF4)',
          subtitle: 'Why every bit adds +6.02 dB SQNR, why one 68× outlier destroys 6.1 bits, and why Gaussian weights demand non-uniform quantiles',
          tag: 'Graduate Theory · Information Theory',
          fragments: 2,
          takeaway:
            'Rate-Distortion bounds MSE ≥ σ²·2^(−2R); Bennett SQNR ≈ 6.02b + 4.77 − 20log₁₀(γ) dB proves why a 68× outlier costs ~6.1 bits, while Lloyd–Max Gaussian centroids bridge directly to NF4.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Derivation
                title="Rate-Distortion Bound, Bennett High-Resolution SQNR & Lloyd–Max Equations"
                steps={[
                  {
                    label: '1. Shannon Gaussian Rate-Distortion Lower Bound (Rate R bits/sample)',
                    tex: 'D(R) \\ge \\sigma^2 \\, 2^{-2R} \\quad\\Longleftrightarrow\\quad \\text{SQNR}_{\\text{max}} = 10\\log_{10}\\!\\left(\\frac{\\sigma^2}{D(R)}\\right) \\le 6.02\\, R \\text{ dB}',
                    note: 'No scalar or vector quantizer at R bits/weight can beat σ²·2^(−2R) MSE on an i.i.d. N(0, σ²) source.',
                  },
                  {
                    label: '2. Bennett High-Resolution SQNR & Crest-Factor Outlier Penalty (γ = X_max / σ)',
                    tex: '\\text{MSE} \\approx \\frac{s^2}{12} = \\frac{X_{\\max}^2}{3\\cdot 2^{2b}} \\;\\Longrightarrow\\; \\text{SQNR}_{\\text{dB}} \\approx \\mathbf{6.02\\,b + 4.77 - 20\\log_{10}(\\gamma)}',
                    note: 'Each bit adds +6.02 dB! On Gaussian weights (γ≈3.5), INT8 hits ~42 dB. One 68× emergent outlier inflates γ by 68× ⇒ −20log₁₀(68) = −36.6 dB (~6.1 bits wiped out, leaving ~1.9 effective bits!).',
                  },
                  {
                    label: '3. Lloyd–Max Optimal Non-Uniform Scalar Quantizer (Bridging to QLoRA NF4)',
                    tex: 't_k^* = \\frac{q_k^* + q_{k+1}^*}{2} \\;\\;(\\text{nearest midpoint}), \\qquad q_k^* = \\mathbb{E}\\!\\left[X \\mid X \\in [t_{k-1}^*, t_k^*]\\right] \\;\\;(\\text{conditional centroid})',
                    note: 'At b = 4 bits on N(0, σ²), uniform grids waste outer bins on empty tails. Lloyd–Max packs levels densely near 0; NF4 approximates this cleanly using equal-probability Gaussian quantiles!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Rigorous Proof of Outlier Catastrophe
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Because <MathFormula tex="-20\log_{10}(\gamma)" /> subtracts directly from <MathFormula tex="6.02\,b" />,
                      raising peak-to-RMS <MathFormula tex="\gamma" /> by <MathFormula tex="68\times" /> loses{' '}
                      <MathFormula tex="36.6 / 6.02 = 6.08\text{ bits}" /> of precision across <em>every</em> normal channel in the
                      tensor!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      From Lloyd–Max → QLoRA NF4 (Sec 6.2.2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Pretrained weights follow <MathFormula tex="\mathcal{N}(0, \sigma^2)" />. <strong>NF4</strong> places its
                      16 levels at normal quantiles so every code carries equal probability mass (maximum entropy), achieving
                      near-Lloyd–Max MSE with one universal lookup table!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Deriving Bennett&apos;s 6.02 dB/bit Law:</strong> Suppose <MathFormula tex="b" />-bit uniform quantization
                spans <MathFormula tex="[-X_{\max}, +X_{\max}]" /> with <MathFormula tex="2^b" /> levels, so step size is{' '}
                <MathFormula tex="s = 2 X_{\max} / 2^b" />. Assuming high-resolution uniform rounding error{' '}
                <MathFormula tex="e \sim \mathcal{U}(-s/2, s/2)" />, variance is{' '}
                <MathFormula tex="\mathbb{E}[e^2] = \int_{-s/2}^{s/2} \frac{e^2}{s}\,de = \frac{s^2}{12} = \frac{X_{\max}^2}{3 \cdot 2^{2b}}" />.
                Dividing signal power <MathFormula tex="\sigma^2" /> by MSE and taking <MathFormula tex="10\log_{10}" /> yields{' '}
                <MathFormula tex="10\log_{10}(3) + 20b\log_{10}(2) - 20\log_{10}(X_{\max}/\sigma) \approx 4.77 + 6.02b - 20\log_{10}(\gamma)" />.
              </p>
              <p>
                <strong>Why Scalar Quantizers Trail Rate-Distortion by ~1.5–2 dB:</strong> Even the optimal scalar Lloyd–Max
                quantizer has a ~1.53 dB shaping/space-filling gap below Shannon&apos;s asymptotic vector bound{' '}
                <MathFormula tex="\sigma^2 2^{-2R}" /> on a Gaussian source—motivating vector quantization methods (e.g.,
                QuIP# E8 lattice / AQLM) at 2 bits/weight!
              </p>
            </>
          ),
          terms: ['Rate-Distortion & Bennett SQNR', 'Lloyd–Max Optimal Quantization'],
          references: [
            {
              label: 'Spectra of Quantized Signals',
              authors: 'Bennett, W. R.',
              venue: 'Bell System Technical Journal 27(3)',
              year: 1948,
            },
            {
              label: 'Least Squares Quantization in PCM',
              authors: 'Lloyd, S. P.',
              venue: 'IEEE Transactions on Information Theory 28(2)',
              year: 1982,
            },
          ],
        },
        {
          id: 'check-4-1-1',
          title: 'Retrieval Check: FP8 Format Roles & Per-Group Overhead',
          subtitle: 'Predict → Observe → Explain diagnostic on bitfields and metadata sizing',
          tag: 'Concept · Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An ML systems engineer switches a 70B training run’s backward gradients from BF16 to FP8 E4M3 (thinking 'more mantissa bits = higher accuracy') and observes training loss diverging with frequent zero-gradients. Meanwhile, the serving team debates INT4 g=128 vs. per-tensor INT4."
              prompt="Why did using FP8 E4M3 for backward gradients cause instability, and what is the true VRAM cost of switching 70B INT4 weights from per-tensor to per-group (g = 128, FP16 scales)?"
              options={[
                {
                  id: 'a',
                  label: 'E4M3 is an integer format incompatible with floating-point gradients; g=128 doubles 70B VRAM from 35 GB to ~70 GB.',
                  detail: 'E4M3 is floating-point, and storing 1 FP16 scale per 128 weights adds only 0.125 b/w.',
                },
                {
                  id: 'b',
                  label: 'E4M3 overflows because it reserves half its exponent codes for Inf; g=128 adds ~14 GB of per-group metadata.',
                  detail: 'E4M3 actually drops Inf completely (only 1111·111 is NaN), and g=128 adds ~1.1 GB.',
                },
                {
                  id: 'c',
                  label: 'E4M3 has only 4 exponent bits (narrow ±448 range, min normal 0.0156), underflowing gradients; g=128 adds ~1.1 GB (+0.125 b/w).',
                  detail: 'Backward gradients span 5+ orders of magnitude and require E5M2’s 5-bit exponent range.',
                },
                {
                  id: 'd',
                  label: 'E4M3 lacks a sign bit so negative gradients clip to zero; g=128 incurs zero extra bytes because hardware infers scales.',
                  detail: 'E4M3 has a 1-bit sign, and group scales must be stored explicitly in weight tensors.',
                },
              ]}
              correctId="c"
              explanation="FP8 E4M3 trades exponent width (4 bits, bias 7, normal range 0.0156..448, no Inf) for 3 mantissa bits—ideal for bounded forward weights and activations, but far too narrow for backward gradients that span 10⁻⁵ to 10⁴ (which is why backward gradients use E5M2!). For g=128 with 16-bit FP16 scales, overhead is 16/128 = 0.125 bits/weight: on 70B params, 70×10⁹ × 0.125 / 8 ≈ 1.09 GB (35 GB → ~36.1 GB)—a tiny ~3% cost for massive accuracy gains!"
            />
          ),
          notes: (
            <>
              <p>
                Always verify metadata overhead with back-of-the-envelope arithmetic before dismissing fine-grained
                scaling: dividing 16 bits by <code>g = 128</code> adds merely <code>0.125 bits/param</code> (just{' '}
                <code>~1.1 GB</code> on a 70B model!). Even aggressive microscaling like Blackwell <code>NVFP4</code> (
                <code>8 bits / 16 elements = +0.5 bits/param</code>) adds only <code>~4.4 GB</code> to a 70B model while
                unlocking native 4-bit Tensor Core throughput.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'qat-ptq-and-outliers',
      number: '6.1.2',
      title: 'PTQ vs. QAT (STE), Calibration & The LLM Emergent Outlier Crisis',
      depth: 'mechanism',
      summary:
        'Understand how quantization scales are calibrated after training (PTQ) or learned during training (QAT + Straight-Through Estimator), why LLMs above 6.7B develop 100× activation outliers, and prove it interactively.',
      prerequisites: [
        'Section 6.1.1 (Affine quantization scale s, FP8/FP4, per-tensor vs. per-group)',
        'ML Chapter 3 (Backpropagation chain rule, cross-entropy / perplexity)',
      ],
      terms: [
        'Post-Training Quantization (PTQ)',
        'Quantization-Aware Training (QAT)',
        'Fake Quantization',
        'Straight-Through Estimator (STE)',
        'Static vs. Dynamic Quantization',
        'Calibration Set',
        'Clipping Error vs. Rounding Error',
        'Emergent Activation Outliers (LLM.int8())',
      ],
      slides: [
        {
          id: 'ptq-vs-qat-ste',
          title: 'PTQ vs. QAT & The Straight-Through Estimator (STE)',
          subtitle: 'How neural networks learn through non-differentiable rounding steps',
          tag: 'Mechanism · Optimization',
          fragments: 2,
          takeaway:
            'PTQ quantizes a finished model in minutes using ~128–512 calibration samples; QAT trains with fake-quantization noise using the Straight-Through Estimator (∂round/∂x ≈ 1) to survive extreme low-bit regimes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SteGradientSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Post-Training Quantization (PTQ)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Take an already-trained BF16 checkpoint, pass <strong>128–512 calibration samples</strong> (no
                      labels or backprop!), compute optimal scales <code>s</code>, and pack weights. Takes{' '}
                      <strong>minutes on 1 GPU</strong> — default for FP8, INT8, and W4A16 (AWQ/GPTQ).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Quantization-Aware Training (QAT) + STE</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Insert <strong>fake quantization</strong> (<code>dequant(quant(w))</code>) during training so the
                      loss sees exact rounding noise. Because <code>round()</code> has zero derivative,{' '}
                      <strong>STE</strong> passes gradients straight through (<code>1</code> inside{' '}
                      <code>[α, β]</code>). Required for extreme low-bit models (e.g., 1.58-bit ternary{' '}
                      <code>&#123;−1, 0, +1&#125;</code> BitNet, <MathFormula tex="\log_2 3 \approx 1.585" /> b/w, and W4A4)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                There are two fundamentally different times to apply quantization in an LLM’s lifecycle:
              </p>
              <ul>
                <li>
                  <strong>Post-Training Quantization (PTQ):</strong> Fast, cheap, and requires zero training pipeline
                  access. You feed a tiny unlabeled <strong>calibration set</strong> (e.g., 128–512 sequences of 2,048
                  tokens from WikiText/C4/production prompts) through the trained BF16 model to observe activation
                  distributions and compute optimal scale factors. Works remarkably well for <code>FP8</code>,{' '}
                  <code>W8A8</code>, and <code>W4A16</code>.
                </li>
                <li>
                  <strong>Quantization-Aware Training (QAT):</strong> Continues training (or pre-trains) with{' '}
                  <strong>fake quantization nodes</strong> inserted into the compute graph: weights remain stored in
                  FP32/BF16 master copies, are rounded to 4-bit and immediately dequantized back to float in the forward
                  pass, and updated via backpropagation. Because <code>round(x)</code> is a piecewise-constant staircase
                  whose true derivative is <code>0</code> everywhere except jump discontinuities, Bengio et al. (2013)
                  introduced the <strong>Straight-Through Estimator (STE)</strong>: override the backward pass of{' '}
                  <code>round()</code> with the identity gradient <code>1</code> inside the clipping interval{' '}
                  <code>[α, β]</code> and <code>0</code> outside!
                </li>
              </ul>
              <Callout kind="production" title="Modern Hybrid Recipe: PTQ + Short QAT Annealing">
                Training a 70B+ model from scratch with QAT is expensive, while pure PTQ struggles at sub-4-bit (e.g.,
                W4A4 INT4 or 2-bit). Frontier labs (e.g., Llama-3 / Qwen / NVIDIA TensorRT Model Optimizer) increasingly
                run full pre-training in BF16/FP8 and spend only the final <strong>1–5% of training tokens</strong> in
                QAT annealing—recovering nearly 100% of BF16 accuracy at a fraction of pre-training cost.
              </Callout>
            </>
          ),
          terms: ['Post-Training Quantization (PTQ)', 'Quantization-Aware Training (QAT)', 'Fake Quantization', 'Straight-Through Estimator (STE)'],
          references: [
            {
              label: 'Estimating or Propagating Gradients Through Stochastic Neurons for Conditional Computation',
              authors: 'Bengio, Y., Léonard, N., & Courville, A.',
              venue: 'arXiv:1308.3432',
              year: 2013,
            },
          ],
        },
        {
          id: 'calibration-clipping-vs-rounding',
          title: 'Range Calibration: Clipping Error vs. Rounding Error (Static vs. Dynamic)',
          subtitle: 'Why blindly taking MinMax(x) destroys precision—and when scales are computed offline vs. on-the-fly',
          tag: 'Mechanism · Calibration',
          fragments: 3,
          takeaway:
            'Widening [α, β] eliminates tail clipping but inflates rounding step s for 99.9% of values; optimal PTQ clips extreme tails (Percentile/MSE) or computes tight dynamic per-token scales at runtime.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CalibrationTradeoffSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. MinMax vs. Percentile / MSE</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>MinMax</strong> sets <code>[α, β] = [min(x), max(x)]</code> — zero clipping, huge rounding
                      step if one tail spike exists. <strong>Percentile (99.99%)</strong> or{' '}
                      <strong>MSE-optimal</strong> clipping shrinks <code>[α*, β*]</code> to minimize total{' '}
                      <MathFormula tex="\|x - \hat{x}\|_2^2" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Static Activation Scaling</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Pre-compute a fixed activation scale <code>s_X</code> offline on a calibration dataset.{' '}
                      <strong>Zero runtime overhead</strong> (no <code>amax</code> scan), but brittle if live user
                      prompts (e.g., code/math) shift magnitude!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Dynamic Per-Token Scaling</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Compute <code>s_(X,t) = max(|X_t|) / q_max</code> on-the-fly in SRAM (fused into RMSNorm/SiLU
                      epilogue!). Adapts instantly to every token with near-zero latency cost — standard for modern{' '}
                      <code>FP8</code> &amp; <code>W8A8</code> serving!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Quantization error always splits into two opposing components:
              </p>
              <ol>
                <li>
                  <strong>Clipping Error:</strong> Any value outside <code>[α, β]</code> gets clamped to the boundary,
                  losing everything beyond <code>β</code>.
                </li>
                <li>
                  <strong>Rounding Error:</strong> Every value inside <code>[α, β]</code> gets snapped to the nearest
                  grid line, incurring error up to <code>s / 2 = (β − α) / (2 · (2ᵇ − 1))</code>.
                </li>
              </ol>
              <p>
                For a Gaussian weight tensor, setting <code>β = 3.5σ</code> instead of the raw sample maximum{' '}
                <code>6.0σ</code> clips fewer than 0.05% of weights while shrinking the step size <code>s</code> by{' '}
                <strong>42%</strong>—cutting overall Mean Squared Error by nearly <strong>3×</strong>!
              </p>
              <Callout kind="pitfall" title="The Calibration Dataset Bias Trap">
                If you run static PTQ using only English Wikipedia prose (WikiText-2) and deploy the quantized model to
                a coding assistant or multilingual agent, unseen code tokens trigger activation spikes that clip hard
                against stale static scales—causing silent hallucinations. Always use <strong>dynamic per-token</strong>{' '}
                activation scaling where hardware supports it, and calibrate weights on a diverse domain-matched mix!
              </Callout>
            </>
          ),
          terms: ['Clipping Error vs. Rounding Error', 'MinMax vs. MSE Calibration', 'Static Quantization', 'Dynamic Per-Token Quantization'],
        },
        {
          id: 'llm-emergent-outliers',
          title: 'The LLM Emergent Outlier Phenomenon (LLM.int8())',
          subtitle: 'Why naive per-tensor INT8 works fine on a 1.3B model—then catastrophically collapses above ~6.7B parameters',
          tag: 'Mechanism · Failure Mode Trace',
          takeaway:
            'Above ~6.7B parameters, LLMs develop systematic 20–100× activation outliers in ~0.1% of fixed feature channels—blowing up per-tensor scale s and zeroing out 99.9% of normal signals.',
          visual: (
            <StateTrace
              title="Tracing Per-Tensor INT8 Activation Collapse on Vector [0.30, −0.50, 0.20, 68.40, −0.40, 0.55, −0.25, 0.15]"
              columns={['Quantization Step', 'Computed State', 'Effect']}
              steps={[
                {
                  label: 'Small Model (1.3B · No Outliers)',
                  status: 'ok',
                  summary:
                    'Before ~6.7B parameters, activation magnitudes stay smooth (~[−0.6, +0.6]). Per-tensor INT8 step size is tiny and perplexity stays virtually unchanged.',
                  state: {
                    'Activation Vector X': '[0.30, −0.50, 0.20, 0.64, −0.40, 0.55, −0.25, 0.15]',
                    'Per-Tensor amax & Scale s': 'amax = 0.64 → s = 0.64 / 127 = 0.00504',
                    'Quantized INT8 Codes q': '[+60, −99, +40, +127, −79, +109, −50, +30]',
                    'Crushed Zeros / Perplexity': '0 zeros crushed · ΔPPL < 0.02 (HEALTHY ✓)',
                  },
                },
                {
                  label: 'Scale > 6.7B: Emergent Outlier!',
                  status: 'fault',
                  summary:
                    'Dettmers et al. (NeurIPS 2022): above ~6.7B params, a few fixed feature channels (here idx 3 = 68.40) spike 20–100× larger across EVERY layer and EVERY token!',
                  state: {
                    'Activation Vector X': '[0.30, −0.50, 0.20, 68.40 (!), −0.40, 0.55, −0.25, 0.15]',
                    'Per-Tensor amax & Scale s': 'amax = 68.40 → s = 68.40 / 127 = 0.5386 (107× WIDER!)',
                    'Quantized INT8 Codes q': 'pending quantization with ruined scale...',
                    'Crushed Zeros / Perplexity': 'WARNING: step size 0.539 exceeds normal values!',
                  },
                },
                {
                  label: 'Catastrophic Signal Wipeout',
                  status: 'fault',
                  summary:
                    'Dividing normal values (0.20, −0.25, 0.15) by s = 0.5386 yields values under 0.5, which round straight to q = 0! The remaining 4 normal values collapse to ±1 (effective 1.5-bit precision!).',
                  state: {
                    'Activation Vector X': '[0.30, −0.50, 0.20, 68.40, −0.40, 0.55, −0.25, 0.15]',
                    'Per-Tensor amax & Scale s': 's = 0.5386 (locked by 1 outlier)',
                    'Quantized INT8 Codes q': '[+1, −1, 0 (!), +127, −1, +1, 0 (!), 0 (!)]',
                    'Crushed Zeros / Perplexity': '3/7 values WIPED TO 0 · PPL explodes 5.8 → 200+!',
                  },
                },
                {
                  label: 'Why Simply Clipping Fails Too',
                  status: 'fault',
                  summary:
                    'Wait—why not just clip 68.40 down to 1.0? Dettmers et al. proved those 0.1% outlier channels carry critical attention-sink anchors (tokens absorbing excess softmax mass) & predictive signal: clipping them ALSO wrecks perplexity by +600%!',
                  state: {
                    'Activation Vector X': '[0.30, −0.50, 0.20, CLIPPED→1.0, −0.40, 0.55, −0.25, 0.15]',
                    'Per-Tensor amax & Scale s': 's = 0.0079 (normal channels saved)',
                    'Quantized INT8 Codes q': 'Outlier channel loses 98.5% of its magnitude!',
                    'Crushed Zeros / Perplexity': 'BROKEN — outlier channels are load-bearing!',
                  },
                },
                {
                  label: 'LLM.int8() Mixed-Precision Rescue',
                  status: 'ok',
                  summary:
                    'LLM.int8() splits out columns with |x| > 6.0 (~0.1% of dims) into a tiny FP16 matmul and runs the remaining 99.9% in clean INT8, summing results. Exact accuracy, setting up faster SmoothQuant & FP8!',
                  state: {
                    'Activation Vector X': 'INT8 path (7 normal cols) + FP16 path (col 3 = 68.40)',
                    'Per-Tensor amax & Scale s': 's_INT8 = 0.55 / 127 = 0.00433 (124× sharper!)',
                    'Quantized INT8 Codes q': '[+69, −115, +46, FP16(68.4), −92, +127, −58, +35]',
                    'Crushed Zeros / Perplexity': '0 zeros crushed · Exact BF16 PPL restored ✓',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Before 2022, engineers could quantize CNNs (ResNet) and small Transformers (BERT, GPT-2) to{' '}
                <code>INT8</code> with straightforward per-tensor scaling. When Dettmers et al. (NeurIPS 2022,{' '}
                <em>LLM.int8()</em>) tried the exact same method on OPT and BLOOM models from 125M up to 175B parameters,
                they discovered a sharp <strong>emergent phase transition around 6.7B parameters</strong>:
              </p>
              <ul>
                <li>
                  Once model capacity crosses ~6.7B parameters, a tiny, <strong>fixed set of feature dimensions</strong>{' '}
                  (~0.1% of hidden channels—for example, 6 out of 4,096 columns) suddenly develop huge activation
                  magnitudes (<code>20–100+</code>, over 20×–100× larger than surrounding values).
                </li>
                <li>
                  These outliers are <strong>systematic, not random noise</strong>: they appear in the <em>exact same</em>{' '}
                  channel indices across 75%+ of all layers and nearly every token in every prompt, acting as global
                  normalization and <strong>attention-sink</strong> anchors (high-norm features on initial/anchor tokens
                  that absorb excess softmax probability mass to keep attention distributions stable).
                </li>
                <li>
                  Crucially, because activation matrices have shape <code>[Tokens × Channels]</code>, per-token scaling
                  (one scale per <em>row</em>) does <strong>NOT</strong> fix the problem—because the giant outlier column
                  appears in <em>every single token row</em>!
                </li>
              </ul>
              <Callout kind="research" title="Why LLM.int8() Was Only Step 1">
                <code>LLM.int8()</code> solved the <em>accuracy</em> crisis via mixed-precision decomposition (routing
                columns with <code>|x| &gt; 6.0</code> to FP16 and 99.9% to INT8), proving 8-bit inference was possible
                at 175B scale. However, dynamically scanning, gathering, and scattering outlier columns at runtime added
                memory overhead that often made <code>LLM.int8()</code> <em>slower</em> than FP16! That exact bottleneck
                sparked <strong>SmoothQuant</strong>, <strong>AWQ</strong>, <strong>FP8</strong>, and{' '}
                <strong>Microscaling FP4</strong> in Topic 6.2.
              </Callout>
            </>
          ),
          terms: ['Emergent Activation Outliers', 'LLM.int8()', 'Mixed-Precision Decomposition', 'Per-Token vs. Per-Channel Outlier Asymmetry'],
          references: [
            {
              label: 'LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale',
              authors: 'Dettmers, T., Lewis, M., Belkada, Y., & Zettlemoyer, L.',
              venue: 'NeurIPS 2022',
              year: 2022,
            },
          ],
        },
        {
          id: 'lab-quantization-bitfield',
          title: 'Interactive Lab: LLM Quantization & Emergent Outlier Simulator',
          subtitle: 'Toggle Normal Gaussian vs. 68.4× Outlier across BF16, FP8, INT8, INT4 & NVFP4 to observe MSE, crushed zeros, VRAM, and decode speedup',
          tag: 'Mechanism · Interactive Lab',
          takeaway:
            'Watch one 68.4 outlier crush per-tensor INT8 while logarithmic FP8 E4M3, fine-grained group scaling, and microscaling FP4 rescue normal channels and slash 70B VRAM up to 4×.',
          visual: <QuantizationBitfieldLab />,
          notes: (
            <>
              <p>
                <strong>Suggested Experiments inside the Simulator:</strong>
              </p>
              <ol>
                <li>
                  Start on <strong>LLM Outlier (68.4)</strong> + <strong>INT8 Per-Tensor</strong>: observe how{' '}
                  <code>x[3] = 68.40</code> forces <code>s = 0.5386</code>, crushing <code>x[2] = 0.20</code>,{' '}
                  <code>x[6] = −0.25</code>, and <code>x[7] = 0.15</code> straight to <code>q = 0</code> (100% loss!).
                </li>
                <li>
                  Click <strong>INT8 Group-4</strong>: watch <code>Group 1</code> (indices 4..7) instantly drop its scale
                  from <code>0.5386 → 0.0043</code>, rescuing every element in Group 1 to &lt;0.5% error!
                </li>
                <li>
                  Click <strong>FP8 E4M3</strong> (still in Outlier mode!): notice that <em>both</em>{' '}
                  <code>0.15</code> and <code>68.40</code> survive cleanly with <strong>0 crushed zeros</strong>—because
                  each floating-point element carries its own 4-bit exponent!
                </li>
                <li>
                  Switch to <strong>Normal Gaussian</strong> + <strong>INT4 Group-4</strong> and{' '}
                  <strong>NVFP4 / MXFP4</strong>: see how smooth LLM <em>weight</em> tensors compress cleanly to 4 bits,
                  slashing a 70B model from <code>140 GB → 36.1–39.4 GB</code> (1 GPU!) for <code>3.2×–3.8×</code> faster
                  decode!
                </li>
              </ol>
            </>
          ),
          terms: ['Interactive Quantization Simulator', 'Crushed Zeros', 'Group-Wise Isolation', 'FP8 Logarithmic Precision'],
        },
        {
          id: 'check-4-1-2',
          title: 'Retrieval Check: Emergent Outliers & Per-Token Scaling Trap',
          subtitle: 'Predict → Observe → Explain diagnostic on LLM quantization failures',
          tag: 'Mechanism · Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your team quantizes an activation matrix X of shape [2048 tokens × 4096 channels] in a 70B model using symmetric INT8 with dynamic PER-TOKEN scaling (one scale per row). Perplexity still explodes from 5.6 to 89.4!"
              prompt="Why did dynamic PER-TOKEN INT8 scaling fail to prevent the emergent outlier collapse, whereas FP8 E4M3 succeeded?"
              options={[
                {
                  id: 'a',
                  label: 'Per-token scaling fails because INT8 lacks a sign bit so negative values clip to zero; FP8 E4M3 adds a sign bit and wider range.',
                  detail: 'Signed INT8 spans [−128, +127] symmetrically around zero.',
                },
                {
                  id: 'b',
                  label: 'Dynamic per-token scaling requires Straight-Through Estimator (STE) backprop at runtime, whereas FP8 runs purely forward.',
                  detail: 'STE is only used during QAT training, never during inference.',
                },
                {
                  id: 'c',
                  label: 'Per-token scaling fails because emergent outliers appear solely in weights W, while activations X stay smooth Gaussian.',
                  detail: 'Emergent 100× outliers occur primarily in activations X across fixed channels.',
                },
                {
                  id: 'd',
                  label: 'Outliers live in fixed feature CHANNELS (columns), inflating every row’s INT8 scale; FP8 gives each element its own 4-bit exponent.',
                  detail: 'Row-wise linear scaling still shares one step size across normal and 68× outlier columns.',
                },
              ]}
              correctId="d"
              explanation="Because emergent LLM outliers are concentrated in a tiny fixed set of feature CHANNELS (columns of X), nearly every token ROW contains a 20–100× spike! Therefore, even dynamic per-token (row-wise) INT8 scaling still sets a massive linear step size s_t for every row, crushing the other 99.9% of normal channels in that token. By contrast, FP8 E4M3 assigns a per-element 4-bit exponent so 0.20 and 68.40 coexist cleanly inside the same row—and in Topic 6.2, SmoothQuant shows how to migrate those outlier columns out of X and into W!"
            />
          ),
          notes: (
            <>
              <p>
                This geometric asymmetry—<strong>outliers live in columns of <code>X</code>, while GEMM-friendly
                activation scaling operates on rows of <code>X</code></strong>—is the single most important insight in
                modern LLM quantization. You cannot simply scale activations per-column inside a standard INT8 GEMM
                without breaking the inner dot-product reduction—<em>unless</em> you absorb that column scale into the
                matching row of the weight matrix <code>W</code>. That exact algebra is <strong>SmoothQuant</strong>,
                which we derive next in Topic 6.2!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
