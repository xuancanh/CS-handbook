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

function SoftmaxWorkedSvg() {
  const rows = [
    { cls: 'cat (true)', z: '+2.0', exp: '7.389', prob: '65.9%', pct: 65.9, grad: '−0.341', tone: 'ok' as const },
    { cls: 'dog', z: '+1.0', exp: '2.718', prob: '24.2%', pct: 24.2, grad: '+0.242', tone: 'accent' as const },
    { cls: 'car', z: '+0.1', exp: '1.105', prob: '9.9%', pct: 9.9, grad: '+0.099', tone: 'muted' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked 3-class Softmax and Cross-Entropy numerical example turning logits 2.0, 1.0, 0.1 into probabilities 65.9%, 24.2%, 9.9% and loss 0.417 nats with perplexity 1.52"
    >
      {/* Left table panel */}
      <rect x="14" y="8" width="548" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="30" fontSize="10" fontWeight="700" fill="var(--text-muted)">CLASS</text>
      <text x="114" y="30" fontSize="10" fontWeight="700" fill="var(--text-muted)">LOGIT zᵢ</text>
      <text x="180" y="30" fontSize="10" fontWeight="700" fill="var(--text-muted)">exp(zᵢ)</text>
      <text x="248" y="30" fontSize="10" fontWeight="700" fill="var(--text-muted)">SOFTMAX pᵢ (÷ 11.212)</text>
      <text x="488" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">∂L/∂zᵢ = pᵢ − yᵢ</text>
      <line x1="24" y1="39" x2="552" y2="39" stroke="var(--border)" />

      {rows.map((r, i) => {
        const y = 50 + i * 44;
        const barColor =
          r.tone === 'ok' ? 'var(--ok)' : r.tone === 'accent' ? 'var(--accent)' : 'var(--text-faint)';
        return (
          <g key={r.cls} transform={`translate(0, ${y})`}>
            <rect
              x="22"
              y="0"
              width="532"
              height="36"
              rx="6"
              fill={r.tone === 'ok' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={r.tone === 'ok' ? 'var(--ok-border)' : 'var(--border)'}
            />
            <text x="30" y="22" fontSize="11.2" fontWeight="700" fill={r.tone === 'ok' ? 'var(--ok)' : 'var(--text)'}>
              {r.cls}
            </text>
            <text x="114" y="22" fontSize="11.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.z}
            </text>
            <text x="180" y="22" fontSize="11.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.exp}
            </text>
            {/* Probability bar */}
            <rect x="248" y="10" width="112" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <rect x="248" y="10" width={(r.pct / 100) * 112} height="16" rx="4" fill={barColor} />
            <text x="368" y="22" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.prob}
            </text>
            <text x="488" y="22" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              {r.grad}
            </text>
          </g>
        );
      })}
      <text x="288" y="194" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Σ exp(zᵢ) = 11.212 · one-hot target y = [1, 0, 0] (cat = 1, others = 0)
      </text>

      {/* Right Summary Box: Cross-Entropy & Perplexity */}
      <rect x="578" y="8" width="228" height="198" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="692" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Cross-Entropy &amp; Perplexity
      </text>
      <rect x="594" y="48" width="196" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="692" y="68" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L = −ln(p_true) = −ln(0.659)
      </text>
      <text x="692" y="95" textAnchor="middle" fontSize="17" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        L = 0.417 nats
      </text>

      <rect x="594" y="124" width="196" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="692" y="144" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Perplexity = eᴸ = 1 / 0.659
      </text>
      <text x="692" y="171" textAnchor="middle" fontSize="17" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        PPL = 1.52 choices
      </text>
    </svg>
  );
}

function ResidualHighwaySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a plain deep network where chained gradient products vanish or explode versus a Residual block y = x + F(x) providing an unimpeded +1 gradient highway"
    >
      <defs>
        <marker id="res-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="res-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="res-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Plain Deep Stack */}
      <rect x="14" y="10" width="384" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Plain 100-Layer Stack — Multiplicative Collapse
      </text>

      <rect x="34" y="64" width="60" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="64" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x</text>

      <line x1="94" y1="82" x2="122" y2="82" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr-blue)" />
      <rect x="126" y="60" width="76" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="164" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">F₁(x)</text>

      <line x1="202" y1="82" x2="230" y2="82" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr-blue)" />
      <rect x="234" y="60" width="76" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="272" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">… F₁₀₀</text>

      <line x1="310" y1="82" x2="334" y2="82" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr-blue)" />
      <text x="358" y="86" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">y</text>

      {/* Backward vanishing arrow */}
      <line x1="336" y1="122" x2="96" y2="122" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#res-arr-danger)" />
      <text x="216" y="138" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ∂y/∂x = (∂F₁₀₀)·(∂F₉₉)···(∂F₁)
      </text>

      <rect x="30" y="150" width="352" height="46" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="169" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        0.8¹⁰⁰ ≈ 2.0 × 10⁻¹⁰ (Vanishing → early layers dead)
      </text>
      <text x="206" y="186" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        1.2¹⁰⁰ ≈ 8.3 × 10⁷ (Exploding → NaN weights!)
      </text>

      {/* Right: Residual Block */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="434" y="32" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Residual Block: y = x + F(x) — Gradient Highway!
      </text>

      {/* Input x */}
      <rect x="436" y="88" width="54" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="463" y="110" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x</text>

      {/* Main path through F(x) */}
      <line x1="490" y1="106" x2="546" y2="106" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr-blue)" />
      <rect x="550" y="84" width="110" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="605" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Layer F(x)
      </text>
      <text x="605" y="119" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        learns delta
      </text>
      <line x1="660" y1="106" x2="696" y2="106" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr-blue)" />

      {/* Identity Skip Highway */}
      <path d="M 512 106 L 512 56 L 716 56 L 716 88" fill="none" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#res-arr-ok)" />
      <rect x="546" y="44" width="138" height="20" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="615" y="57.5" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Identity Skip (+1)
      </text>

      {/* Plus circle */}
      <circle cx="716" cy="106" r="16" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="716" y="111" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ok)">+</text>
      <line x1="732" y1="106" x2="762" y2="106" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#res-arr-ok)" />
      <text x="782" y="110" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">y</text>

      {/* Residual derivative box */}
      <rect x="434" y="150" width="356" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="169" textAnchor="middle" fontSize="11.2" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        ∂L/∂x = (∂L/∂y) · (1 + ∂F(x)/∂x)
      </text>
      <text x="612" y="186" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">
        Even when ∂F/∂x ≈ 0, the +1 term carries ∂L/∂y straight to Layer 1!
      </text>
    </svg>
  );
}

function OptimizerRavineSvg() {
  return (
    <svg
      viewBox="0 0 820 182"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Loss contour ravine showing Plain SGD zig-zagging across steep walls while Momentum and AdamW damp oscillations and travel straight to the minimum"
    >
      {/* Left: Plain SGD */}
      <rect x="14" y="8" width="386" height="166" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="30" y="29" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Plain SGD: Zig-Zags on Steep Ravine Walls
      </text>
      {/* Elliptical loss contours */}
      <ellipse cx="206" cy="102" rx="160" ry="52" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="206" cy="102" rx="115" ry="34" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="206" cy="102" rx="68" ry="18" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="322" cy="102" r="5" fill="var(--ok)" />
      <text x="322" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">min</text>
      {/* Zig-zag trajectory */}
      <polyline
        points="68,78 106,136 142,68 178,132 214,74 246,126 276,84"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.4"
      />
      <circle cx="68" cy="78" r="4" fill="var(--danger)" />
      <text x="206" y="162" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        One global η: too big vertically (bounces), too tiny horizontally (crawls)
      </text>

      {/* Right: Momentum + AdamW */}
      <rect x="420" y="8" width="386" height="166" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="29" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Momentum + AdamW: Damped &amp; Per-Weight Scaled
      </text>
      <ellipse cx="612" cy="102" rx="160" ry="52" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="612" cy="102" rx="115" ry="34" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="612" cy="102" rx="68" ry="18" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="728" cy="102" r="5" fill="var(--ok)" />
      <text x="728" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">min</text>
      {/* Smooth curved trajectory */}
      <path
        d="M 474 78 Q 520 112, 578 104 T 724 102"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
      />
      <circle cx="474" cy="78" r="4" fill="var(--ok)" />
      <text x="612" y="162" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        mₜ cancels vertical zig-zags; 1/√vₜ boosts flat axes &amp; brakes steep axes
      </text>
    </svg>
  );
}

const FLOAT_FORMATS: Record<
  'fp32' | 'fp16' | 'bf16',
  {
    label: string;
    wordWidthLabel: string;
    maxVal: string;
    minNormal: string;
    precision: string;
    verdict: string;
    verdictTone: 'accent' | 'danger' | 'ok';
    segments: BitSegment[];
  }
> = {
  fp32: {
    label: 'FP32 (32-bit)',
    wordWidthLabel: '32-bit IEEE 754 binary32 (4 bytes)',
    maxVal: '3.40 × 10³⁸',
    minNormal: '1.18 × 10⁻³⁸',
    precision: '~7.2 decimal digits',
    verdict: 'Gold standard for master weights & AdamW moments (m, v), but 2× the RAM & bandwidth of 16-bit.',
    verdictTone: 'accent',
    segments: [
      {
        id: 'fp32-s',
        bits: '31',
        name: 'Sign',
        value: '1 bit',
        widthWeight: 1,
        tone: 'purple',
        description: 'Sign bit: 0 for positive, 1 for negative.',
        hardwareEffect: 'Exact same sign bit position as BF16 and FP16.',
      },
      {
        id: 'fp32-e',
        bits: '30:23',
        name: 'Exponent (8 bits)',
        value: 'bias 127',
        widthWeight: 4,
        tone: 'ok',
        description: '8-bit exponent covers powers of 2 from 2⁻¹²⁶ to 2⁺¹²⁷ (~10⁻³⁸ to ~3.4 × 10³⁸).',
        hardwareEffect: 'Massive dynamic range prevents both activation overflow and small-gradient underflow.',
      },
      {
        id: 'fp32-m',
        bits: '22:0',
        name: 'Mantissa / Fraction (23 bits)',
        value: '~7 digits',
        widthWeight: 9,
        tone: 'accent',
        description: '23 fraction bits (+1 implicit leading bit = 24 bits) resolve tiny weight updates like 1.0 + 10⁻⁶.',
        hardwareEffect: 'Required for FP32 master weight accumulation so tiny AdamW steps are not rounded away.',
      },
    ],
  },
  fp16: {
    label: 'FP16 (16-bit)',
    wordWidthLabel: '16-bit IEEE 754 binary16 (2 bytes)',
    maxVal: '65,504 (!)',
    minNormal: '6.10 × 10⁻⁵ (!)',
    precision: '~3.3 decimal digits',
    verdict: 'Trap: only 5 exponent bits → overflows past 65,504 and underflows tiny gradients (< 6×10⁻⁵) unless Loss Scaling is used!',
    verdictTone: 'danger',
    segments: [
      {
        id: 'fp16-s',
        bits: '15',
        name: 'Sign',
        value: '1 bit',
        widthWeight: 1,
        tone: 'purple',
        description: 'Sign bit: 0 for positive, 1 for negative.',
      },
      {
        id: 'fp16-e',
        bits: '14:10',
        name: 'Exponent (5 bits!)',
        value: 'bias 15',
        widthWeight: 2.8,
        tone: 'danger',
        description: 'Only 5 exponent bits cover 2⁻¹⁴ to 2⁺¹⁵. Maximum finite number is just 65,504; smallest normal number is 6.1 × 10⁻⁵.',
        hardwareEffect: 'Gradients smaller than 5.96×10⁻⁸ (min subnormal) flush straight to 0.0; activations > 65,504 become Inf/NaN.',
      },
      {
        id: 'fp16-m',
        bits: '9:0',
        name: 'Mantissa (10 bits)',
        value: '~3.3 digits',
        widthWeight: 5.5,
        tone: 'warn',
        description: '10 fraction bits spend half the 16-bit budget on extra decimal precision that deep networks rarely need at the expense of range.',
        hardwareEffect: 'Training in FP16 requires dynamic Loss Scaling (GradScaler) to shift gradients into the narrow representable window.',
      },
    ],
  },
  bf16: {
    label: 'BF16 (16-bit Hero)',
    wordWidthLabel: '16-bit Brain Floating Point (2 bytes)',
    maxVal: '3.39 × 10³⁸ ✓',
    minNormal: '1.18 × 10⁻³⁸ ✓',
    precision: '~2.4 decimal digits',
    verdict: 'Dynamic Range Hero: keeps FP32’s exact 8-bit exponent by trimming mantissa to 7 bits — zero Loss Scaling required!',
    verdictTone: 'ok',
    segments: [
      {
        id: 'bf16-s',
        bits: '15',
        name: 'Sign',
        value: '1 bit',
        widthWeight: 1,
        tone: 'purple',
        description: 'Sign bit: 0 for positive, 1 for negative.',
      },
      {
        id: 'bf16-e',
        bits: '14:7',
        name: 'Exponent (8 bits — same as FP32!)',
        value: 'bias 127',
        widthWeight: 4.5,
        tone: 'ok',
        description: 'Identical 8-bit exponent and bias (127) to FP32: spans 1.18 × 10⁻³⁸ up to 3.39 × 10³⁸.',
        hardwareEffect: 'Eliminates FP16 overflow and gradient underflow — drop-in replacement for FP32 compute with 2× bandwidth.',
      },
      {
        id: 'bf16-m',
        bits: '6:0',
        name: 'Mantissa (7 bits)',
        value: '~2.4 digits',
        widthWeight: 3.5,
        tone: 'teal',
        description: 'Dropping/rounding FP32’s bottom 16 mantissa bits (round-to-nearest-even) yields BF16 directly in hardware.',
        hardwareEffect: 'Coarse spacing (~0.8% relative step) means we STILL keep an FP32 master weight copy so tiny optimizer updates do not vanish!',
      },
    ],
  },
};

function FloatFormatBitfieldExplorer() {
  const [fmt, setFmt] = useState<'fp32' | 'fp16' | 'bf16'>('bf16');
  const active = FLOAT_FORMATS[fmt];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
      {/* Format switcher + compact 3-row summary comparison */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div className="step-pills" role="tablist" aria-label="Floating Point Formats">
          {(['fp32', 'fp16', 'bf16'] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={fmt === k}
              className={`step-pill ${fmt === k ? 'active' : ''}`}
              onClick={() => setFmt(k)}
            >
              {FLOAT_FORMATS[k].label}
            </button>
          ))}
        </div>
        <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
          Max: <strong>{active.maxVal}</strong> · Min normal: <strong>{active.minNormal}</strong> · Precision:{' '}
          <strong>{active.precision}</strong>
        </div>
      </div>

      {/* Interactive BitField primitive */}
      <BitField
        key={fmt}
        title={`${active.label} Bit Layout`}
        wordWidthLabel={active.wordWidthLabel}
        segments={active.segments}
        defaultSelectedId={active.segments[1].id}
      />

      {/* IEEE 754 Value Formula + Bias/Subnormal Definitions on Canvas */}
      <div className="panel-box" style={{ padding: '0.48rem 0.8rem', background: 'var(--bg-subtle)', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <span>
            <strong>Value formula:</strong>{' '}
            <MathFormula tex="(-1)^s \times (1.\text{mantissa})_2 \times 2^{\text{exp} - \text{bias}}" />
          </span>
          <span>
            <strong>Bias</strong> offsets unsigned exponent bits to represent negative powers;{' '}
            <strong>subnormals</strong> drop leading <code>1.</code> to <code>0.</code> near zero (FP16 min subnormal ={' '}
            <code>5.96×10⁻⁸</code>).
          </span>
        </div>
      </div>

      {/* Compact side-by-side comparison bar of all formats + TF32/FP8 bridge */}
      <div className="lab-grid-4">
        {(['fp32', 'fp16', 'bf16'] as const).map((k) => {
          const item = FLOAT_FORMATS[k];
          const isSel = k === fmt;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setFmt(k)}
              className="panel-box"
              style={{
                textAlign: 'left',
                padding: '0.5rem 0.65rem',
                cursor: 'pointer',
                borderColor: isSel ? 'var(--accent)' : 'var(--border)',
                background: isSel ? 'var(--accent-soft)' : 'var(--bg-elevated)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                <strong className="mono" style={{ fontSize: '0.77rem' }}>{item.label}</strong>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: item.verdictTone === 'danger' ? 'var(--danger)' : item.verdictTone === 'ok' ? 'var(--ok)' : 'var(--accent)',
                  }}
                >
                  {k === 'fp32' ? '1/8/23' : k === 'fp16' ? '1/5/10' : '1/8/7'}
                </span>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                Max <span className="mono">{item.maxVal}</span> · {item.precision}
              </div>
            </button>
          );
        })}
        <div className="panel-box" style={{ textAlign: 'left', padding: '0.5rem 0.65rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
            <strong className="mono" style={{ fontSize: '0.77rem', color: 'var(--purple)' }}>TF32 / FP8 / FP4</strong>
            <span className="mono" style={{ fontSize: '0.67rem', fontWeight: 700, color: 'var(--purple)' }}>preview</span>
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
            TF32: <span className="mono">1+8+10</span> · FP8: <span className="mono">1+4+3 / 1+5+2</span> · FP4:{' '}
            <span className="mono">1+2+1</span> (full Ch. 6).
          </div>
        </div>
      </div>

      <div
        className={`lab-banner ${
          active.verdictTone === 'danger'
            ? 'lab-banner--danger'
            : active.verdictTone === 'ok'
            ? 'lab-banner--ok'
            : ''
        }`}
        style={{ fontSize: '0.83rem' }}
      >
        <span>
          <strong>{active.label}:</strong> {active.verdict}
        </span>
      </div>
    </div>
  );
}

function TrainingStabilitySvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Aligned plots of Linear Warmup plus Cosine or WSD Decay learning rate schedule on left, and stacked Loss and Gradient Norm subplots with clipping ceiling 1.0 on the gradient norm axis on right"
    >
      {/* Left Plot: Learning Rate Schedule */}
      <rect x="14" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="30" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. LR Schedule (Warmup → Cosine or WSD Decay)
      </text>
      {/* Axes */}
      <line x1="56" y1="164" x2="384" y2="164" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="56" y1="46" x2="56" y2="164" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="34" y="60" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">ηₘₐₓ</text>
      <text x="20" y="154" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.1ηₘₐₓ</text>
      <text x="348" y="182" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">steps</text>

      {/* Warmup shaded region */}
      <rect x="57" y="48" width="48" height="115" fill="var(--warn-soft)" opacity="0.7" />
      <text x="81" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">Warmup</text>
      <text x="235" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Cosine (solid) / WSD (dashed)</text>

      {/* Cosine Curve */}
      <path
        d="M 56 164 L 105 56 C 185 56, 250 148, 376 150"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.6"
      />
      {/* WSD Curve (Warmup-Stable-Decay) */}
      <path
        d="M 105 56 L 302 56 L 376 150"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <circle cx="105" cy="56" r="4" fill="var(--warn)" />
      <text x="150" y="74" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1–2% steps: Adam vₜ stabilizes
      </text>

      {/* Right Plot: Stacked Aligned Subplots (Loss on top, ||g||_2 on bottom) */}
      <rect x="418" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="434" y="29" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Aligned Loss (top) &amp; Gradient Norm ‖g‖₂ (bottom)
      </text>

      {/* Top Subplot: Loss L */}
      <line x1="464" y1="100" x2="788" y2="100" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="464" y1="38" x2="464" y2="100" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="430" y="54" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Loss</text>
      <text x="436" y="67" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">L</text>
      {/* Unclipped loss divergence */}
      <path d="M 604 82 L 622 42 L 664 40" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 3" />
      <text x="674" y="48" fontSize="9.2" fontWeight="700" fill="var(--danger)">Unclipped → NaN!</text>
      {/* Clipped loss recovers */}
      <path
        d="M 468 48 Q 525 78, 604 82 L 618 70 L 634 86 Q 705 94, 782 96"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.5"
      />
      <circle cx="618" cy="70" r="3.8" fill="var(--warn)" />
      <text x="782" y="88" textAnchor="end" fontSize="9" fontWeight="600" fill="var(--text-secondary)">
        Loss recovers cleanly
      </text>

      {/* Bottom Subplot: Gradient Norm ||g||_2 */}
      <line x1="464" y1="176" x2="788" y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="464" y1="114" x2="464" y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="427" y="138" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">‖g‖₂</text>
      {/* Clip ceiling strictly on ||g||_2 axis */}
      <line x1="464" y1="138" x2="788" y2="138" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="784" y="132" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Clip ceiling ‖g‖₂ ≤ 1.0
      </text>
      {/* Raw unclipped spike reaching above ceiling */}
      <path d="M 604 158 L 618 116 L 632 158" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="2 2" />
      {/* Clipped gradient norm */}
      <path
        d="M 468 156 Q 535 158, 604 158 L 614 138 L 624 138 L 634 160 Q 705 163, 782 164"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2.4"
      />
      <circle cx="619" cy="138" r="3.8" fill="var(--ok)" />
      <text x="619" y="190" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Outlier batch gradient norm clipped at 1.0 (same step!)
      </text>
    </svg>
  );
}

export const optimizersAndMixedPrecisionTopic: Topic = {
  id: 'optimizers-and-mixed-precision',
  number: '3.2',
  title: 'Loss Landscapes, Optimizers & Mixed-Precision Training',
  summary:
    'From classification loss and deep gradient stability to AdamW, the exact 16-byte-per-parameter memory formula, FP16 vs. BF16 bitfields, loss scaling, and production training stability.',
  status: 'ready',
  sections: [
    {
      id: 'loss-residuals-optimizers',
      number: '3.2.1',
      title: 'Cross-Entropy, Residual Highways & Modern Optimizers',
      depth: 'mechanism',
      summary:
        'How models score predictions (Softmax, Cross-Entropy, Perplexity), keep gradients alive across 100+ layers (Residuals, LayerNorm/RMSNorm), and navigate steep loss landscapes (SGD → Momentum → AdamW).',
      prerequisites: ['Section 3.1.1 (GEMM, DAGs, Chain Rule backpropagation)'],
      terms: [
        'Logits',
        'Softmax',
        'Cross-Entropy Loss',
        'Perplexity',
        'Vanishing / Exploding Gradients',
        'Residual Connection (x + F(x))',
        'LayerNorm & RMSNorm',
        'SGD with Momentum',
        'Adam & AdamW',
        'Decoupled Weight Decay',
        'Condition Number (κ = L/μ)',
        'Critical Batch Size',
        'Double Descent & μP Transfer',
      ],
      slides: [
        {
          id: 'softmax-cross-entropy',
          title: 'Softmax, Cross-Entropy Loss & Perplexity',
          subtitle: 'Worked 3-class calculation: turning raw scores into probabilities, loss, and branching factor',
          tag: 'Mechanism · Objective Function',
          fragments: 3,
          takeaway:
            'Softmax + Cross-Entropy produces an ultra-clean (p − y) logit gradient, and Perplexity eᴸ measures the model’s effective number of equally likely guesses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SoftmaxWorkedSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Logits → Softmax</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The final linear layer emits unbounded scores called <strong>logits</strong> (<code>z</code>).{' '}
                      <strong>Softmax</strong> exponentiates and normalizes them into probabilities summing to{' '}
                      <code>1.0</code>. Always subtract <code>max(z)</code> first so <code>exp(z)</code> never overflows!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Cross-Entropy &amp; Clean Gradient</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Cross-entropy <MathFormula tex="\mathcal{L} = -\ln(p_{\text{true}})" /> punishes confident
                      mistakes toward <MathFormula tex="+\infty" />. Its exact derivative with respect to logits
                      collapses to <MathFormula tex="\partial \mathcal{L}/\partial z = p - y" />, where{' '}
                      <code>y</code> is the <strong>one-hot target vector</strong> (<code>1</code> for true class,{' '}
                      <code>0</code> otherwise).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Perplexity Intuition (eᴸ)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Perplexity</strong> <MathFormula tex="\text{PPL} = e^{\mathcal{L}}" /> is the effective
                      number of equally likely choices. Guessing randomly over 50,000 words gives{' '}
                      <code>PPL = 50,000</code>; our <code>65.9%</code> prediction has <code>PPL = 1.52</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Squared error <code>(a − y)²</code> works for predicting continuous numbers, but classification and
                next-word prediction choose one item out of <code>V</code> discrete classes (e.g., 3 image labels or
                100,000 vocabulary tokens). We want the model to output a valid probability distribution{' '}
                <MathFormula tex="p_i = \frac{e^{z_i}}{\sum_j e^{z_j}}" />.
              </p>
              <p>
                Differentiating <MathFormula tex="\mathcal{L} = -\ln(p_t) = -z_t + \ln(\sum_j e^{z_j})" /> gives{' '}
                <MathFormula tex="\partial \mathcal{L}/\partial z_i = p_i - \mathbf{1}[i = t]" />: push the true class
                logit upward by <code>1 − p_true</code>, and push every wrong class logit downward by its predicted
                probability <code>p_i</code>.
              </p>
              <Callout kind="pitfall" title="Safe Softmax Subtract-Max Invariant">
                If a single logit reaches <code>z = 90</code> in 32-bit float (or just <code>z = 12</code> in 16-bit
                half-precision float, FP16—covered in §3.2.2!), computing <code>exp(z)</code> directly overflows to{' '}
                <code>+Inf</code> and produces <code>Inf / Inf = NaN</code>. Because{' '}
                <MathFormula tex="\frac{e^{z_i - m}}{\sum_j e^{z_j - m}} = \frac{e^{z_i}}{\sum_j e^{z_j}}" /> for any
                constant <code>m</code>, every production Softmax subtracts <code>m = max(z)</code> first so the largest
                exponent is always <code>e⁰ = 1</code>.
              </Callout>
            </>
          ),
          terms: ['Logits', 'Softmax', 'Cross-Entropy Loss', 'Perplexity'],
        },
        {
          id: 'vanishing-exploding-residuals',
          title: 'Vanishing/Exploding Gradients → Residual Connections',
          subtitle: 'Why deep plain stacks fail to train—and how y = x + F(x) builds an unimpeded gradient highway',
          tag: 'Mechanism · Deep Gradient Flow',
          fragments: 2,
          takeaway:
            'Chaining derivatives through L plain layers decays or explodes exponentially; adding a residual shortcut y = x + F(x) creates a +1 gradient highway straight to layer 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ResidualHighwaySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Depth Breaks Plain Networks</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Backprop multiplies one local <strong>Jacobian</strong> (a layer's matrix of partial derivatives{' '}
                      <MathFormula tex="\partial y_i / \partial x_j" />) per layer. Even with variance-preserving{' '}
                      <code>1/√d_in</code> weight init, chaining 100 factors turns <code>0.8</code> into{' '}
                      <code>2×10⁻¹⁰</code> (<strong>vanishing</strong>) or <code>1.2</code> into{' '}
                      <code>8×10⁷</code> (<strong>exploding</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Residual Highway &amp; Pre-Norm</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Writing each block as <code>y = x + F(x)</code> (He et al., CVPR 2016) lets the additive{' '}
                      <code>+1</code> path carry gradients straight to layer 1. Modern LLMs use{' '}
                      <strong>Pre-Norm</strong> (<code>x + F(Norm(x))</code>) so normalization never blocks the{' '}
                      <code>+1</code> highway!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before 2015, stacking more than ~20–30 layers actually caused <em>training</em> error to get worse—not
                due to overfitting, but because optimization stalled as gradients vanished across dozens of chained
                multiplications.
              </p>
              <p>
                He, Zhang, Ren, and Sun (CVPR 2016, <em>Deep Residual Learning for Image Recognition</em>) solved this
                with an astonishingly simple architectural change: add the block's input directly to its output,{' '}
                <MathFormula tex="y = x + F(x)" />. Unrolling across <code>L</code> residual blocks gives{' '}
                <MathFormula tex="x_L = x_0 + \sum_{l=0}^{L-1} F_l(x_l)" />, whose gradient with respect to{' '}
                <MathFormula tex="x_0" /> always contains an additive <code>1</code> term that bypasses every weight
                matrix in between.
              </p>
              <Callout kind="invariant" title="Universal Building Block of Modern AI">
                Every modern deep neural network—whether 100-layer vision models or 100-layer language models—wraps its
                sub-layers inside residual connections. Without the additive residual stream, training ultra-deep models
                is practically impossible.
              </Callout>
            </>
          ),
          terms: ['Vanishing / Exploding Gradients', 'Residual Connection (x + F(x))'],
          references: [
            {
              label: 'Deep Residual Learning for Image Recognition',
              authors: 'He, K., Zhang, X., Ren, S., & Sun, J.',
              venue: 'IEEE CVPR 2016',
              year: 2016,
            },
          ],
        },
        {
          id: 'layernorm-rmsnorm',
          title: 'Keeping Activations Well-Scaled: LayerNorm & RMSNorm',
          subtitle: 'Worked 4-element vector comparison: why modern architectures drop mean-centering',
          tag: 'Mechanism · Normalization',
          fragments: 2,
          takeaway:
            'Normalization re-centers and unit-scales each example’s feature vector every layer; RMSNorm skips mean-centering to cut memory passes with identical stability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.65rem 0.95rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 650 }}>
                    Worked Input Vector (4 features · <span className="mono">⊙</span> = element-wise multiply):
                  </span>
                  <span className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent)' }}>
                    x = [2.0, 4.0, 4.0, 6.0] · (γ = 1, β = 0, ε ≈ 0)
                  </span>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. LayerNorm (Ba, Kiros &amp; Hinton 2016)
                    </div>
                    <MathFormula
                      tex="\text{LayerNorm}(x) = \frac{x - \mu}{\sqrt{\sigma^2 + \varepsilon}} \odot \gamma + \beta"
                      display
                    />
                    <div className="kv-list" style={{ marginTop: '0.5rem' }}>
                      <div className="kv-row">
                        <span>Mean μ = (2+4+4+6)/4</span>
                        <strong className="mono">4.00</strong>
                      </div>
                      <div className="kv-row">
                        <span>Std σ = √((4+0+0+4)/4)</span>
                        <strong className="mono">√2 ≈ 1.414</strong>
                      </div>
                      <div className="kv-row">
                        <span>Normalized output</span>
                        <strong className="mono" style={{ color: 'var(--accent)' }}>
                          [−1.41, 0.00, 0.00, +1.41]
                        </strong>
                      </div>
                    </div>
                    <p style={{ margin: '0.55rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Requires <strong>two</strong> statistics (<code>μ</code> and <code>σ²</code>) plus two learned
                      vectors (<code>γ</code>, <code>β</code>).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. RMSNorm (Zhang &amp; Sennrich, NeurIPS 2019)
                    </div>
                    <MathFormula
                      tex="\text{RMSNorm}(x) = \frac{x}{\sqrt{\frac{1}{d}\sum_{i=1}^{d} x_i^2 + \varepsilon}} \odot \gamma"
                      display
                    />
                    <div className="kv-list" style={{ marginTop: '0.5rem' }}>
                      <div className="kv-row">
                        <span>Mean of squares (4+16+16+36)/4</span>
                        <strong className="mono">18.00</strong>
                      </div>
                      <div className="kv-row">
                        <span>RMS(x) = √18</span>
                        <strong className="mono">≈ 4.243</strong>
                      </div>
                      <div className="kv-row">
                        <span>Normalized output</span>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>
                          [0.47, 0.94, 0.94, 1.41]
                        </strong>
                      </div>
                    </div>
                    <p style={{ margin: '0.55rem 0 0', fontSize: '0.8rem', color: 'var(--ok)' }}>
                      Drops mean-centering &amp; <code>β</code> → <strong>~10–15% faster</strong>; placed inside
                      Pre-Norm residual branches: <code>x + F(RMSNorm(x))</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Even with residual connections, repeated additions <code>x + F₁(x) + F₂(x) + …</code> cause activation
                magnitudes to grow steadily across layers. Normalization resets each example's feature vector back to a
                predictable scale before entering the next matrix multiply, preventing numerical overflow and keeping
                gradients well-conditioned.
              </p>
              <p>
                Notice <em>which axis</em> LayerNorm and RMSNorm normalize across: they normalize across the{' '}
                <strong>feature dimension of each individual example</strong>, independently of every other item in the
                batch. That makes them work identically for batch size <code>1</code> (inference) and variable-length
                sequences, unlike older Batch Normalization. The tiny constant <code>ε</code> (typically{' '}
                <code>10⁻⁵</code> or <code>10⁻⁶</code>) guards against dividing by zero when all features are zero.
              </p>
              <Callout kind="production" title="Why Modern Large Models Standardize on RMSNorm">
                Zhang &amp; Sennrich (NeurIPS 2019) showed that LayerNorm's re-scaling invariance—not its mean
                re-centering—drives almost all of its stability benefit. Removing the mean pass and the <code>β</code>{' '}
                offset vector makes RMSNorm simpler and faster on modern GPUs, so most frontier open models adopt
                RMSNorm by default.
              </Callout>
            </>
          ),
          terms: ['LayerNorm & RMSNorm'],
          references: [
            {
              label: 'Layer Normalization',
              authors: 'Ba, J. L., Kiros, J. R., & Hinton, G. E.',
              venue: 'arXiv:1607.06450',
              year: 2016,
            },
            {
              label: 'Root Mean Square Layer Normalization',
              authors: 'Zhang, B., & Sennrich, R.',
              venue: 'NeurIPS 2019',
              year: 2019,
            },
          ],
        },
        {
          id: 'sgd-momentum-adamw',
          title: 'From SGD to Momentum, Adam & AdamW',
          subtitle: 'First moment (mₜ), second moment (vₜ), and why AdamW decouples weight decay',
          tag: 'Mechanism · Optimization',
          fragments: 3,
          takeaway:
            'AdamW gives every weight its own adaptive step size via gradient mean (mₜ) and variance (vₜ) while applying weight decay cleanly outside the adaptive denominator.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OptimizerRavineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.78rem' }}>
                    <div className="panel-box-title">1. SGD + Momentum (gₜ = ∂L/∂w)</div>
                    <MathFormula tex="m_t = \beta_1 m_{t-1} + (1 - \beta_1) g_t" display />
                    <MathFormula tex="\hat{m}_t = \frac{m_t}{1 - \beta_1^t}" display />
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      EMA of past gradients (<code>β₁ = 0.9</code>); <code>1/(1 − β₁ᵗ)</code> fixes{' '}
                      <code>m₀ = 0</code> bias at early steps.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.78rem' }}>
                    <div className="panel-box-title">2. Adam Adaptive Scaling (vₜ)</div>
                    <MathFormula tex="v_t = \beta_2 v_{t-1} + (1 - \beta_2) g_t^2" display />
                    <MathFormula tex="\hat{v}_t = \frac{v_t}{1 - \beta_2^t}" display />
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Tracks squared magnitude (<code>β₂ = 0.95–0.999</code>); dividing by{' '}
                      <MathFormula tex="\sqrt{\hat{v}_t} + \varepsilon" /> scales each weight.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.78rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. AdamW Decoupled Decay
                    </div>
                    <MathFormula
                      tex="w_t = w_{t-1}(1 - \eta\lambda) - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \varepsilon}"
                      display
                    />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Applies decay <code>(1 − ηλ)</code> directly to <code>w</code> instead of adding{' '}
                      <code>λw</code> into <code>gₜ</code> where <code>1/√v̂ₜ</code> cancels it.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Plain <strong>Stochastic Gradient Descent (SGD)</strong> updates every parameter with one shared
                learning rate <code>η</code>: <code>w ← w − η · g</code>. In deep networks, different layers and
                parameters have wildly different gradient scales (some steep, some nearly flat), so a single{' '}
                <code>η</code> either diverges on steep axes or stalls on flat ones.
              </p>
              <p>
                <strong>Adam</strong> (Kingma &amp; Ba, ICLR 2015) combines two running per-parameter states initialized
                at <code>0</code>: the first moment <code>mₜ</code> (mean gradient) and second moment <code>vₜ</code>{' '}
                (mean squared gradient), with bias corrections{' '}
                <MathFormula tex="\hat{m}_t = m_t / (1 - \beta_1^t)" /> and{' '}
                <MathFormula tex="\hat{v}_t = v_t / (1 - \beta_2^t)" /> so step 1 is not biased toward zero.
              </p>
              <p>
                <strong>AdamW</strong> (Loshchilov &amp; Hutter, ICLR 2019) uncovered a subtle bug in classic Adam:
                adding an L2 penalty <code>λw</code> to the loss puts <code>λw</code> inside <code>gₜ</code>, which then
                gets divided by <MathFormula tex="\sqrt{\hat{v}_t}" />—weakening regularization on weights with large
                gradients! Decoupling weight decay directly onto the weight update fixed generalization across vision
                and language models.
              </p>
              <Callout kind="invariant" title="The Hidden Memory Bill of AdamW">
                Notice the systems consequence of AdamW: for <em>every single weight</em> in the model, the optimizer
                must store two extra persistent FP32 tensors—<code>mₜ</code> and <code>vₜ</code>. In Section 3.2.2 we
                derive the exact 16-byte-per-parameter memory cost this creates!
              </Callout>
            </>
          ),
          terms: ['SGD with Momentum', 'Adam & AdamW', 'Decoupled Weight Decay'],
          references: [
            {
              label: 'Adam: A Method for Stochastic Optimization',
              authors: 'Kingma, D. P., & Ba, J.',
              venue: 'ICLR 2015',
              year: 2015,
            },
            {
              label: 'Decoupled Weight Decay Regularization',
              authors: 'Loshchilov, I., & Hutter, F.',
              venue: 'ICLR 2019',
              year: 2019,
            },
          ],
        },
        {
          id: 'adamw-worked-trace',
          title: 'Worked 2-Step Numerical Trace: Adam (L2) vs. AdamW',
          subtitle: 'Hand-computed trace showing bias correction and why coupled L2 fails inside Adam',
          tag: 'Mechanism · Worked Optimizer Trace',
          fragments: 2,
          takeaway:
            'In Adam + L2, dividing by √v̂ₜ absorbs the L2 penalty λw into the adaptive denominator; AdamW decouples weight decay so every weight shrinks uniformly by ηλ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.9rem' }}>
                <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>
                  Setup: w₀ = 2.0000, m₀ = 0, v₀ = 0, η = 0.1, λ = 0.1, β₁ = 0.9, β₂ = 0.999, ε ≈ 0 · Gradients: g₁ = 1.0, g₂ = 1.0
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      A. Coupled Adam + L2 (gᵗᵒᵗ = gₜ + <span style={{ textTransform: 'none' }}>λ</span>wₜ₋₁)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row">
                        <span>t=1: gᵗᵒᵗ = 1.0 + 0.1(2.0) = 1.20</span>
                        <strong className="mono">m̂₁ = 1.20, √v̂₁ = 1.20</strong>
                      </div>
                      <div className="kv-row">
                        <span>Step ratio m̂₁/√v̂₁ = 1.20/1.20 = 1.00</span>
                        <strong className="mono" style={{ color: 'var(--danger)' }}>w₁ = 2.0 − 0.1(1.0) = 1.9000</strong>
                      </div>
                      <div className="kv-row">
                        <span>t=2: gᵗᵒᵗ = 1.0 + 0.1(1.9) = 1.19</span>
                        <strong className="mono">m̂₂ = 1.195, √v̂₂ = 1.195</strong>
                      </div>
                      <div className="kv-row">
                        <span>Decay penalty neutralized again!</span>
                        <strong className="mono" style={{ color: 'var(--danger)' }}>w₂ ≈ 1.8000 (0 decay!)</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      B. Decoupled AdamW (Decay Outside √v̂ₜ)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row">
                        <span>t=1: m₁=0.1, v₁=0.001 → bias-correct</span>
                        <strong className="mono">m̂₁ = 1.00, √v̂₁ = 1.00</strong>
                      </div>
                      <div className="kv-row">
                        <span>w₁ = 2.0(1 − 0.01) − 0.1(1.0/1.0)</span>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>w₁ = 1.980 − 0.100 = 1.8800</strong>
                      </div>
                      <div className="kv-row">
                        <span>t=2: m₂=0.19, v₂=0.001999</span>
                        <strong className="mono">m̂₂ = 1.00, √v̂₂ = 1.00</strong>
                      </div>
                      <div className="kv-row">
                        <span>w₂ = 1.880(0.99) − 0.1(1.0/1.0)</span>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>w₂ = 1.7612 (clean 1% decay)</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.82rem' }}>
                <span>
                  <strong>Key Takeaway:</strong> Without bias correction at <code>t=1</code>,{' '}
                  <code>m₁ = 0.1</code> would shrink step 1 by 10×! With AdamW, every weight reliably decays by{' '}
                  <code>ηλ = 1%</code> per step regardless of gradient scale.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the exact arithmetic at <code>t = 1</code> and <code>t = 2</code>:
              </p>
              <ul>
                <li>
                  <strong>Why bias correction matters at t = 1:</strong> Because <code>m₀ = 0</code>,{' '}
                  <code>m₁ = 0.9(0) + 0.1(1.0) = 0.1</code> is 10× smaller than the true gradient <code>1.0</code>.
                  Dividing by <code>1 − 0.9¹ = 0.1</code> restores <code>m̂₁ = 1.0</code>. Similarly,{' '}
                  <code>v₁ = 0.001</code> divided by <code>1 − 0.999¹ = 0.001</code> restores <code>v̂₁ = 1.0</code>.
                </li>
                <li>
                  <strong>Why Adam + L2 fails:</strong> Adding L2 regularization <code>½λw²</code> to the loss turns the
                  gradient into <code>gₜ + λw</code>. In step 1, both <code>m̂₁</code> and <code>√v̂₁</code> scale by{' '}
                  <code>1.20</code>, so the ratio <code>m̂₁/√v̂₁ = 1.0</code> completely cancels the weight decay term! In
                  step 2, <code>m̂₂ = 0.2270 / 0.19 = 1.1947</code> and <code>√v̂₂ = √(0.002855 / 0.001999) = 1.1950</code>,
                  again cancelling decay.
                </li>
              </ul>
            </>
          ),
          terms: ['Adam & AdamW', 'Decoupled Weight Decay'],
        },
        {
          id: 'opt-convergence-condition-number',
          title: 'Graduate Theory: Condition Number κ = L/μ, Convergence & Critical Batch Size',
          subtitle: 'Why Momentum accelerates strongly convex convergence from O(κ log 1/ε) to O(√κ log 1/ε) — and where batch scaling hits diminishing returns',
          tag: 'Graduate Theory · Optimization Rates',
          fragments: 3,
          takeaway:
            'Condition number κ = L/μ governs ill-conditioned ravines (Momentum cuts steps from O(κ) to O(√κ)); non-convex SGD finds ε-stationary points at O(1/√T), while McCandlish Critical Batch Size B_crit caps linear batch scaling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Condition Number &amp; Acceleration
                    </div>
                    <MathFormula tex="\kappa = \frac{L}{\mu} = \frac{\lambda_{\max}(H)}{\lambda_{\min}(H)} \ge 1" display />
                    <div className="kv-list" style={{ fontSize: '0.76rem', marginTop: '0.35rem' }}>
                      <div className="kv-row">
                        <span>Gradient Descent</span>
                        <strong className="mono" style={{ color: 'var(--warn)' }}>O(κ log(1/ε))</strong>
                      </div>
                      <div className="kv-row">
                        <span>Nesterov / Momentum</span>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>O(√κ log(1/ε))</strong>
                      </div>
                    </div>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      On an ill-conditioned ravine (<MathFormula tex="\kappa = 10^4" />), Momentum cuts iterations by{' '}
                      <strong>100×</strong>, hitting Nesterov&apos;s first-order lower bound!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Non-Convex Stationary Rates
                    </div>
                    <MathFormula tex="\min_{t \le T} \mathbb{E}\!\left[\|\nabla f(w_t)\|_2^2\right] \le \mathcal{O}\!\left(\frac{1}{\sqrt{T}}\right)" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      Deterministic <MathFormula tex="L" />-smooth GD reaches <MathFormula tex="\|\nabla f\| \le \varepsilon" />{' '}
                      in <MathFormula tex="O(1/\varepsilon^2)" /> steps; stochastic SGD with variance <MathFormula tex="\sigma^2" />{' '}
                      needs <MathFormula tex="O(1/\varepsilon^4)" /> samples (<MathFormula tex="O(1/\sqrt{T})" /> in squared norm).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Critical Batch Size (McCandlish et al.)
                    </div>
                    <MathFormula tex="B_{\text{crit}} \approx B_{\text{noise}} = \frac{\operatorname{tr}(\Sigma)}{g^\top H g}, \quad \frac{S}{S_{\min}} = 1 + \frac{B}{B_{\text{noise}}}" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      For <MathFormula tex="B \ll B_{\text{crit}}" />, doubling batch size halves steps at ~0% extra tokens;
                      for <MathFormula tex="B \gg B_{\text{crit}}" />, gradient noise is already averaged away and extra GPUs burn FLOPs!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem', padding: '0.48rem 0.8rem' }}>
                <span>
                  <strong>LLM Intuition:</strong> Pre-training LLMs have enormous gradient noise (<MathFormula tex="B_{\text{crit}}" />{' '}
                  grows as loss decreases, reaching 1M–16M tokens), whereas fine-tuning / RLVR with tiny batch diversity hits{' '}
                  <MathFormula tex="B_{\text{crit}}" /> much earlier.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A differentiable function <MathFormula tex="f" /> is <strong><MathFormula tex="L" />-smooth</strong> if its
                gradient is <MathFormula tex="L" />-Lipschitz (<MathFormula tex="\|\nabla f(x) - \nabla f(y)\| \le L\|x-y\|" />,
                capping safe step size at <MathFormula tex="\eta \le 1/L" />) and <strong><MathFormula tex="\mu" />-strongly convex</strong>{' '}
                if curvature is bounded below by <MathFormula tex="\mu I \preceq \nabla^2 f" />. The ratio{' '}
                <MathFormula tex="\kappa = L / \mu" /> is the <strong>condition number</strong> of the Hessian—visually,
                the eccentricity squared of the loss ravine shown earlier.
              </p>
              <p>
                In <em>An Empirical Model of Large-Batch Training</em> (McCandlish et al., 2018), the{' '}
                <strong>Gradient Noise Scale</strong> <MathFormula tex="B_{\text{noise}} = \operatorname{tr}(H\Sigma) / (g^\top H g)" />{' '}
                (approximated cleanly as <MathFormula tex="\operatorname{tr}(\Sigma)/\|g\|^2" /> under isotropic curvature)
                defines the Pareto frontier between wall-clock optimizer steps <MathFormula tex="S" /> and total tokens processed{' '}
                <MathFormula tex="E = B \cdot S" />: <MathFormula tex="(S/S_{\min} - 1)(E/E_{\min} - 1) = 1" />.
              </p>
              <Callout kind="research" title="Why Pre-Training Batch Sizes Ramp Up Over Time">
                Early in pre-training, the true gradient <MathFormula tex="g" /> is huge relative to batch variance, so{' '}
                <MathFormula tex="B_{\text{crit}}" /> is small; as loss falls and <MathFormula tex="\|g\|" /> shrinks,{' '}
                <MathFormula tex="B_{\text{noise}}" /> grows by 10×+—motivating batch-size warmup schedules in frontier training.
              </Callout>
            </>
          ),
          terms: ['Condition Number (κ = L/μ)', 'Critical Batch Size'],
          references: [
            {
              label: 'An Empirical Model of Large-Batch Training',
              authors: 'McCandlish, S., Kaplan, J., Amodei, D., & OpenAI Dota Team',
              venue: 'arXiv:1812.06162',
              year: 2018,
            },
          ],
        },
        {
          id: 'double-descent-mup-transfer',
          title: 'Graduate Theory: Double Descent & μP Hyperparameter Transfer',
          subtitle: 'Why over-parameterized networks generalize beyond classical U-curves — and how μP transfers η* from 40M to 70B',
          tag: 'Graduate Theory · Scaling & Generalization',
          fragments: 2,
          takeaway:
            'Test error spikes at the P ≈ N interpolation threshold then drops again in the over-parameterized regime (Double Descent); Maximal Update Parameterization (μP) keeps Δh = Θ(1) across widths so η* transfers zero-shot from tiny proxy models.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Double Descent &amp; Implicit Bias
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Classical statistics predicts U-shaped overfitting as parameter count <MathFormula tex="P" /> approaches sample
                      count <MathFormula tex="N" />. Belkin et al. (2019) &amp; Nakkiran et al. (2020) showed test error{' '}
                      <strong>peaks at the interpolation threshold (<MathFormula tex="P \approx N" />)</strong>—where only one
                      brittle solution fits noisy labels—then <strong>descends again</strong> for <MathFormula tex="P \gg N" /> as
                      SGD finds smooth, minimum-norm interpolators!
                    </p>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--purple)', padding: '0.32rem 0.5rem', background: 'var(--bg-subtle)', borderRadius: 5 }}>
                      Under-param (U-curve) → Peak (P ≈ N) → Modern Over-param (P ≫ N ↓) · see Ch. 2{' '}
                      <code>double-descent-curve</code>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Maximal Update Parameterization (<span style={{ textTransform: 'none' }}>μ</span>P, Yang et al. 2022)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Under Standard Parameterization (SP), tuning <MathFormula tex="\eta^*" /> on a 40M proxy model breaks at
                      70B width (<MathFormula tex="n" />): activations blow up or features stop updating. <strong>μP</strong>{' '}
                      scales init, hidden AdamW LR <MathFormula tex="\eta_{\text{hidden}} \propto 1/n" />, and output multiplier{' '}
                      <MathFormula tex="\propto 1/n" /> so feature updates stay <MathFormula tex="\Delta h = \Theta(1)" /> at every width!
                    </p>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ok)', padding: '0.32rem 0.5rem', background: 'var(--bg-subtle)', borderRadius: 5 }}>
                      Tune η*, λ* on 40M proxy (1 GPU-hr) → Zero-Shot Transfer to 70B!
                    </div>
                  </div>
                </Fragment>
              </div>
              <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                <thead>
                  <tr>
                    <th>Parameter Group (Width <MathFormula tex="n" />)</th>
                    <th>Standard Param (SP + AdamW)</th>
                    <th>μP (AdamW Width Scaling)</th>
                    <th>Effect as Width <MathFormula tex="n \to \infty" /></th>
                  </tr>
                </thead>
                <tbody className="mono">
                  <tr>
                    <td><strong>Input Emb / Bias</strong></td>
                    <td>Init <MathFormula tex="\Theta(1)" />, LR <MathFormula tex="\Theta(1)" /></td>
                    <td>Init <MathFormula tex="\Theta(1)" />, LR <MathFormula tex="\Theta(1)" /></td>
                    <td>O(1) per-token feature drive</td>
                  </tr>
                  <tr className="state-trace-row changed">
                    <td><strong>Hidden Matrices (Attn/FFN)</strong></td>
                    <td>Init <MathFormula tex="1/\sqrt{n}" />, LR <MathFormula tex="\Theta(1)" /></td>
                    <td>Init <MathFormula tex="1/\sqrt{n}" />, <strong>LR <MathFormula tex="\propto 1/n" /></strong></td>
                    <td>Keeps <MathFormula tex="\Delta h_l = \Theta(1)" /> (rich feature learning!)</td>
                  </tr>
                  <tr>
                    <td><strong>Output Head (lm_head)</strong></td>
                    <td>Init <MathFormula tex="1/\sqrt{n}" />, LR <MathFormula tex="\Theta(1)" /></td>
                    <td>Init <MathFormula tex="1/n" />, <strong>LR <MathFormula tex="\propto 1/n" /></strong> (or <MathFormula tex="\div n" />)</td>
                    <td>Prevents logit explosion at large width</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why Double Descent Matters for Deep Learning:</strong> This connects directly to{' '}
                <strong>Chapter 2&apos;s classical double-descent curve</strong> (slide{' '}
                <code>double-descent-curve</code> in <em>Statistical Learning Theory, Generalization &amp; Production
                MLOps</em>), extending bias–variance intuition to neural-network width scaling and{' '}
                <MathFormula tex="\mu\text{P}" />. Classic intuition assumed fitting training data with zero error
                always meant memorizing noise. In high-dimensional over-parameterized models, there exists an entire
                manifold of zero-training-error solutions, and gradient descent implicitly prefers minimum-norm /
                max-margin solutions whose generalization keeps improving with scale.
              </p>
              <p>
                <strong>Why μP Saves Millions in Pre-Training Compute:</strong> You cannot afford a 10-run grid search for
                learning rate <MathFormula tex="\eta^*" /> on a 70B–671B model. By scaling hidden-layer learning rates as{' '}
                <MathFormula tex="1/\text{width\_mult}" /> and keeping input/output multipliers calibrated via Tensor Programs V
                (Yang et al., ICML 2022), optimal <MathFormula tex="\eta^*" /> stays invariant across 100× increases in model
                width—verified in Cerebras-GPT, MiniCPM, and modern frontier pre-training recipes.
              </p>
              <Callout kind="invariant" title="Width Transfer vs. Depth &amp; Data Horizon">
                Vanilla μP guarantees exact transfer across <strong>width</strong> at fixed depth/horizon; in production,
                teams pair μP width scaling with depth-aware residual scaling (<MathFormula tex="1/\sqrt{L}" />) and WSD
                schedules to sweep horizons cleanly.
              </Callout>
            </>
          ),
          terms: ['Double Descent & μP Transfer'],
          references: [
            {
              label: 'Reconciling modern machine-learning practice and the classical bias–variance trade-off',
              authors: 'Belkin, M., Hsu, D., Ma, S., & Mandal, S.',
              venue: 'PNAS 116(32)',
              year: 2019,
            },
            {
              label: 'Tensor Programs V: Tuning Large Neural Networks via Zero-Shot Hyperparameter Transfer (μP)',
              authors: 'Yang, G., Hu, E. J., Babuschkin, I., Sidor, S., Liu, X., Farhi, D., Ryder, N., Pachocki, J., Chen, W., & Gao, J.',
              venue: 'ICML 2022',
              year: 2022,
            },
          ],
        },
        {
          id: 'optimizers-check-question',
          title: 'Diagnostic Check: Residual Flow & Optimizer Dynamics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          takeaway:
            'Residual shortcuts prevent multiplicative gradient vanishing, while AdamW prevents adaptive 1/√vₜ scaling from distorting weight decay.',
          visual: (
            <CheckQuestion
              scenario="You deepen a working 12-layer network to 80 plain layers (no shortcuts). Even on the training set, loss stops decreasing after a few steps, and inspection shows layer-1 gradients are ~10⁻¹¹ while layer-80 gradients are ~10⁻¹."
              prompt="What is the root cause, and which single architectural change directly creates an unattenuated path for loss gradients to reach layer 1?"
              options={[
                {
                  id: 'a',
                  label: 'RMSNorm dropped mean-centering — switch to LayerNorm to boost gradients 10¹⁰×',
                  detail: 'Subtracting the mean scales backward gradients by a fixed factor at every layer.',
                },
                {
                  id: 'b',
                  label: 'Vanishing gradients across 80 chained Jacobians — add Residual Skips y = x + F(x)',
                  detail: 'The derivative becomes (1 + ∂F/∂x), opening an unattenuated +1 path to layer 1.',
                },
                {
                  id: 'c',
                  label: 'Perplexity overflow — replace Cross-Entropy loss with Squared Error (a − y)²',
                  detail: 'Squared error maintains a steeper slope across 80-layer classification networks.',
                },
                {
                  id: 'd',
                  label: 'AdamW decoupled decay — switch back to plain SGD with a 10× higher learning rate',
                  detail: 'Plain SGD avoids dividing by √vₜ and fixes deep gradient attenuation automatically.',
                },
              ]}
              correctId="b"
              explanation="When 80 plain layers are chained multiplicatively, local Jacobians (layer partial-derivative matrices) with gain slightly below 1 compound exponentially (e.g., 0.75⁸⁰ ≈ 10⁻¹⁰), starving early layers of learning signal. Wrapping blocks in Residual Connections y = x + F(x) changes the backward derivative to (1 + ∂F/∂x), allowing gradients to flow directly through the +1 identity shortcut from layer 80 back to layer 1."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the diagnostic symptoms point to vanishing gradients: layer 80 (right next to the
                loss) has healthy gradients (<code>~10⁻¹</code>), while layer 1 (80 multiplications away) receives{' '}
                <code>~10⁻¹¹</code>. Each distractor misses the structural cause: <strong>(a)</strong> RMSNorm vs.
                LayerNorm only alters mean-centering of feature vectors within a block and cannot restore a{' '}
                <code>10¹⁰×</code> exponential decay across 80 chained layers; <strong>(c)</strong> switching
                Cross-Entropy to Squared Error breaks classification calibration and actually creates{' '}
                <em>flatter</em> saturated gradients with Softmax; and <strong>(d)</strong> removing AdamW&apos;s adaptive
                scaling with a 10× higher SGD learning rate explodes layer 80 before ever fixing layer 1.
              </p>
              <p>
                Whenever early-layer gradient norms collapse orders of magnitude below late-layer norms, check for a
                broken residual <code>+1</code> highway (or missing skip connection) first.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mixed-precision-memory-stability',
      number: '3.2.2',
      title: 'Mixed-Precision Formats, Optimizer Memory & Training Stability',
      depth: 'internals',
      summary:
        'Derive the exact 16-byte-per-parameter AdamW VRAM formula, inspect IEEE 754 FP32/FP16/BF16 bitfields, trace the FP16 loss-scaling underflow trap, and master production training stability.',
      prerequisites: ['Section 3.2.1 (AdamW first/second moments, Softmax, Residual/Norm blocks)'],
      terms: [
        '16 Bytes/Param Rule',
        'FP32 Master Weights',
        'Update Swamping',
        'IEEE 754 FP32 / FP16',
        'BF16 (Brain Float 16)',
        'Dynamic Loss Scaling',
        'Warmup & Cosine Decay',
        'Global Gradient Clipping',
        'Muon Optimizer (Newton–Schulz)',
      ],
      slides: [
        {
          id: 'adamw-16-byte-derivation',
          title: 'The 16 Bytes-Per-Parameter AdamW Memory Derivation',
          subtitle: 'Proving why a 70-billion-parameter model needs 1,120 GB of GPU memory before a single activation',
          tag: 'Internals · Memory Derivation',
          takeaway:
            'Mixed-precision AdamW requires 16 bytes/parameter in static GPU memory — a 70B model needs 1,120 GB (~14× one 80 GB GPU) before storing any activations.',
          visual: (
            <Derivation
              title="Static GPU Memory per Parameter — Mixed-Precision BF16 + AdamW"
              revealAllByDefault={false}
              steps={[
                {
                  label: '16-bit Model Weights (BF16 / FP16)',
                  tex: 'M_{\\text{weights,16}} = 2\\,\\text{bytes/param}',
                  note: 'Active 16-bit weights used during fast forward and backward matrix multiplications.',
                },
                {
                  label: '16-bit Gradients (BF16 / FP16)',
                  tex: 'M_{\\text{grads,16}} = 2\\,\\text{bytes/param}',
                  note: 'One gradient slot per weight accumulated during the backward pass.',
                },
                {
                  label: 'FP32 Master Weight Copy (Prevents Update Swamping)',
                  tex: 'M_{\\text{master,32}} = 4\\,\\text{bytes/param}',
                  note: 'Why needed? In 16-bit BF16 (7 mantissa bits), 1.0 + 0.001 rounds back to 1.0! Tiny steps must accumulate in 32-bit.',
                },
                {
                  label: 'AdamW Optimizer States (FP32 Momentum m + FP32 Variance v)',
                  tex: 'M_{\\text{opt,32}} = 4\\,(m_t) + 4\\,(v_t) = 8\\,\\text{bytes/param}',
                  note: 'Both exponential moving averages stay in FP32 to avoid precision loss in vₜ = gₜ².',
                },
                {
                  label: 'Total Static Training Memory (70B Model Sanity Check)',
                  tex: 'M_{\\text{total}} = (2 + 2 + 4 + 4 + 4)\\,\\text{B} = \\mathbf{16\\,\\text{bytes/param}} \\;\\Longrightarrow\\; 70\\times 10^9 \\times 16\\,\\text{B} = \\mathbf{1{,}120\\,\\text{GB}}',
                  note: '1,120 GB is 14× larger than a single 80 GB GPU — and we have not even allocated activations yet!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This 5-line derivation explains why large-scale AI is fundamentally a <strong>memory-capacity</strong>{' '}
                systems problem. Notice the stark contrast between <em>inference</em> and <em>training</em> for the
                exact same 70-billion-parameter model:
              </p>
              <ul>
                <li>
                  <strong>Inference (16-bit weights only):</strong>{' '}
                  <code>70 × 10⁹ × 2 B = 140 GB</code> (plus temporary runtime buffers).
                </li>
                <li>
                  <strong>Training static state (BF16 + AdamW):</strong>{' '}
                  <code>70 × 10⁹ × 16 B = 1,120 GB</code> (8× larger than the weights alone—and strictly{' '}
                  <em>before</em> adding batch activations!).
                </li>
              </ul>
              <p>
                Notice the common production variant: accumulating gradients directly in FP32 makes gradients{' '}
                <code>4 B/param</code> instead of <code>2 B/param</code>, raising static state from{' '}
                <strong>16 B/param</strong> to <strong>18 B/param</strong> (<code>70B × 18 B = 1,260 GB</code>). Both
                baselines separate <em>inference weight size</em> (<code>2 B/param</code>) from <em>AdamW training</em>.
              </p>
              <Callout kind="production" title="CUDA Allocator Debugging &amp; Safe Checkpoint Loading">
                On NVIDIA GPUs, <strong>CUDA</strong> (NVIDIA&apos;s GPU programming platform and runtime) manages VRAM
                through PyTorch&apos;s caching allocator. When debugging OOMs caused by fragmented VRAM blocks, set{' '}
                <code>PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True</code> and capture exact allocation timelines via{' '}
                <code>torch.cuda.memory._record_memory_history()</code> and <code>_dump_snapshot()</code>. For saving
                or loading weights, prefer <code>safetensors</code> or <code>torch.load(..., weights_only=True)</code>{' '}
                over raw Python <code>pickle</code> checkpoints, which execute arbitrary untrusted code on load (RCE).
              </Callout>
            </>
          ),
          terms: ['16 Bytes/Param Rule', 'FP32 Master Weights', 'Update Swamping'],
        },
        {
          id: 'fp32-fp16-bf16-bitfields',
          title: 'FP32 vs. FP16 vs. BF16: Exponent Range vs. Mantissa Precision',
          subtitle: 'Interactive bitfield comparison explaining why BF16 beats FP16 for neural network training',
          tag: 'Internals · Floating-Point Silicon',
          takeaway:
            'BF16 preserves FP32’s full 8-bit exponent (±3.4 × 10³⁸) by keeping 7 mantissa bits—eliminating FP16’s narrow 65,504 ceiling and tiny-gradient underflow cliff.',
          visual: <FloatFormatBitfieldExplorer />,
          notes: (
            <>
              <p>
                <strong>How to explore this bitfield lab:</strong> Toggle between the <strong>FP32</strong>,{' '}
                <strong>FP16</strong>, and <strong>BF16</strong> tabs above, then click the colored{' '}
                <strong>Exponent</strong> and <strong>Mantissa</strong> segments to inspect exact dynamic range vs.
                decimal precision. The fourth preview card summarizes <strong>TF32</strong> (<code>1+8+10</code>),{' '}
                <strong>FP8</strong> (<code>1+4+3</code> / <code>1+5+2</code>), and <strong>FP4</strong> (
                <code>1+2+1</code>), covered in full in Chapter 6.
              </p>
              <p>
                Every IEEE-style floating-point number encodes{' '}
                <MathFormula tex="(-1)^{\text{sign}} \times (1.\text{mantissa})_2 \times 2^{\text{exponent} - \text{bias}}" />.
                Moving from 32-bit <strong>FP32</strong> to a 16-bit format cuts tensor memory footprint in half and
                doubles memory bandwidth—but forces a brutal trade-off across the remaining 15 non-sign bits:
              </p>
              <ul>
                <li>
                  <strong>FP16 (1 sign / 5 exp / 10 mantissa):</strong> Prioritizes decimal precision (~3.3 digits),
                  leaving only 5 exponent bits. Any value above <code>65,504</code> overflows to <code>Inf</code>, and
                  any normal gradient below <code>6.1 × 10⁻⁵</code> loses precision or flushes to <code>0.0</code>.
                </li>
                <li>
                  <strong>BF16 (1 sign / 8 exp / 7 mantissa):</strong> Designed by Google Brain specifically for deep
                  learning. It keeps FP32's exact 8-bit exponent (range <code>10⁻³⁸</code> to <code>3.4 × 10³⁸</code>)
                  and simply trims the mantissa to 7 bits.
                </li>
              </ul>
              <Callout kind="research" title="Dynamic Range Beats Precision in Deep Learning">
                Empirical studies (Micikevicius et al., ICLR 2018; Kalamkar et al., 2019) established that neural
                network activations and gradients are remarkably tolerant of ~1% mantissa rounding noise, but break
                immediately when values underflow to zero or overflow to infinity. That is why modern AI GPUs prioritize
                BF16 for training.
              </Callout>
            </>
          ),
          terms: ['IEEE 754 FP32 / FP16', 'BF16 (Brain Float 16)'],
          references: [
            {
              label: 'Mixed Precision Training',
              authors:
                'Micikevicius, P., Narang, S., Alben, J., Diamos, G., Elsen, E., Garcia, D., Ginsburg, B., Houston, M., Kuchaiev, O., Venkatesh, G., & Wu, H.',
              venue: 'ICLR 2018',
              year: 2018,
            },
          ],
        },
        {
          id: 'fp16-loss-scaling-vs-bf16',
          title: 'The FP16 Loss-Scaling Underflow Trap vs. BF16 Simplicity',
          subtitle: 'Step-by-step state trace of a tiny gradient g = 2.0 × 10⁻⁸ during mixed-precision training',
          tag: 'Internals · Mixed-Precision Loop',
          takeaway:
            'FP16 requires Dynamic Loss Scaling (multiply L by S before backward, divide by S before update) to rescue small gradients from zeroing out; BF16 avoids loss scaling entirely.',
          visual: (
            <StateTrace
              title="Tracing Gradient g = 2.0 × 10⁻⁸ (η = 1.0) Through Mixed-Precision Training"
              columns={['Training State', 'Value', 'Change']}
              steps={[
                {
                  label: '1. Forward (16-bit)',
                  status: 'normal',
                  summary:
                    'Cast FP32 master weight (w = 0.031250 = 2⁻⁵) to 16-bit and run fast 16-bit GEMMs. Loss L = 0.4170 is computed in FP32 for Softmax stability.',
                  state: {
                    'FP32 Master Weight w': '0.03125000',
                    '16-bit Active Weight': '0.03125',
                    'Loss Scale Factor S': '1 (unscaled)',
                    'Gradient ∂L/∂w': 'pending backward',
                    'Optimizer Step (η = 1.0)': 'waiting',
                  },
                },
                {
                  label: '2. Unscaled FP16 Trap!',
                  status: 'fault',
                  summary:
                    'True gradient is g = 2.0 × 10⁻⁸. Because FP16 min normal is 6.10 × 10⁻⁵ and min subnormal is 5.96 × 10⁻⁸, g < 5.96 × 10⁻⁸ flushes straight to 0.000000 in IEEE 754 FP16!',
                  state: {
                    'FP32 Master Weight w': '0.03125000',
                    '16-bit Active Weight': '0.03125',
                    'Loss Scale Factor S': '1 (unscaled FP16)',
                    'Gradient ∂L/∂w': '0.000000 (UNDERFLOW!)',
                    'Optimizer Step (η = 1.0)': 'BROKEN — silent zero update',
                  },
                },
                {
                  label: '3. FP16 Dynamic Loss Scale (×65,536)',
                  status: 'normal',
                  summary:
                    'Micikevicius et al. (ICLR 2018): multiply scalar loss by S = 65,536 BEFORE backward(). By the Chain Rule, g shifts up 65,536× into FP16’s safe normal range (> 6.10 × 10⁻⁵)!',
                  state: {
                    'FP32 Master Weight w': '0.03125000',
                    '16-bit Active Weight': '0.03125',
                    'Loss Scale Factor S': '65,536 (L_scaled = S · L)',
                    'Gradient ∂L/∂w': '1.311 × 10⁻³ (SAFE normal FP16!)',
                    'Optimizer Step (η = 1.0)': 'ready to unscale',
                  },
                },
                {
                  label: '4. Unscale & FP32 Master Update',
                  status: 'ok',
                  summary:
                    'Cast gradients to FP32, divide by S = 65,536 (recovering 2.0 × 10⁻⁸), verify no Inf/NaN, then apply w ← w − η·g with learning rate η = 1.0 in FP32.',
                  state: {
                    'FP32 Master Weight w': '0.03124998 (updated cleanly!)',
                    '16-bit Active Weight': '0.03125 (refreshed next step)',
                    'Loss Scale Factor S': '65,536 (no Inf → keep/grow)',
                    'Gradient ∂L/∂w': '2.000 × 10⁻⁸ (FP32 unscaled)',
                    'Optimizer Step (η = 1.0)': 'APPLIED in FP32 ✓',
                  },
                },
                {
                  label: '5. BF16 Alternative (No Scaler!)',
                  status: 'ok',
                  summary:
                    'With BF16’s 8-bit exponent (min normal 1.18 × 10⁻³⁸), g = 2.0 × 10⁻⁸ is represented cleanly with S = 1. No GradScaler needed — only FP32 master weights remain (avoiding BF16 swamping).',
                  state: {
                    'FP32 Master Weight w': '0.03124998 (still needed!)',
                    '16-bit Active Weight': '0.03125 (BF16)',
                    'Loss Scale Factor S': 'NOT NEEDED (S = 1 always)',
                    'Gradient ∂L/∂w': '2.00 × 10⁻⁸ (SAFE in BF16!)',
                    'Optimizer Step (η = 1.0)': 'APPLIED in FP32 ✓',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Dynamic Loss Scaling</strong> (implemented as <code>torch.amp.GradScaler</code> in PyTorch)
                automatically searches for the largest power-of-two scale factor <code>S</code> (often starting at{' '}
                <code>65,536</code>) that avoids <code>Inf/NaN</code> overflow:
              </p>
              <ol>
                <li>Multiply loss by <code>S</code> before <code>loss.backward()</code>.</li>
                <li>Cast gradients to FP32 and divide by <code>S</code>.</li>
                <li>
                  If <em>any</em> gradient became <code>Inf</code> or <code>NaN</code>, <strong>skip</strong> the
                  optimizer step for this batch and halve <code>S ← S / 2</code>.
                </li>
                <li>
                  If <code>2,000</code> consecutive steps finish cleanly with zero overflows, double{' '}
                  <code>S ← S × 2</code>.
                </li>
              </ol>
              <Callout kind="pitfall" title="Do NOT Drop FP32 Master Weights With BF16!">
                A common mistake when switching from FP16 to BF16 is assuming "no loss scaling means pure 16-bit
                everywhere." Because BF16 has only 7 mantissa bits, the smallest step away from <code>1.0</code> is{' '}
                <code>2⁻⁷ = 0.0078125</code>. Any typical weight update <code>η · g ≈ 10⁻⁴</code> rounds straight back
                to <code>1.0</code> (<strong>update swamping</strong>), causing training to stall unless you keep the
                FP32 master weights (or specialized stochastic rounding).
              </Callout>
            </>
          ),
          terms: ['Dynamic Loss Scaling', 'FP32 Master Weights', 'Update Swamping'],
          references: [
            {
              label: 'Mixed Precision Training',
              authors: 'Micikevicius, P. et al.',
              venue: 'ICLR 2018',
              year: 2018,
            },
          ],
        },
        {
          id: 'production-training-stability',
          title: 'Production Stability: Warmup, Cosine/WSD Decay, Clipping & Fused AdamW',
          subtitle: 'The guardrails and optimizer kernels that keep week-long training runs fast and NaN-free',
          tag: 'Internals · Training Guardrails',
          fragments: 3,
          takeaway:
            'Production runs pair warmup + Cosine or WSD decay with global gradient-norm clipping (‖g‖₂ ≤ 1.0) and fused CUDA AdamW kernels so outlier batches and launch overhead do not stall scale.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TrainingStabilitySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Linear Warmup</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Ramp <code>η</code> linearly from <code>0 → ηₘₐₓ</code> over the first ~1–2% of steps. At step 1,
                      weights are random and AdamW's variance estimate <code>vₜ</code> is noisy—jumping straight to{' '}
                      <code>ηₘₐₓ</code> causes early divergence.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Global Gradient Clipping</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compute total L2 norm <MathFormula tex="\|g\|_2 = \sqrt{\sum_i g_i^2}" /> across all parameters.
                      If <MathFormula tex="\|g\|_2 &gt; 1.0" />, rescale <strong>every</strong> gradient by{' '}
                      <code>1.0 / ‖g‖₂</code>—capping step length while preserving exact direction!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Cosine / WSD &amp; Fused AdamW</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Decay <code>η</code> to <code>0.1·ηₘₐₓ</code> via Cosine or <strong>WSD</strong>{' '}
                      (Warmup-Stable-Decay, enabling open-ended training before final cooldown). Use{' '}
                      <code>AdamW(..., fused=True)</code> to batch hundreds of tensor updates into one GPU launch.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the critical difference between <strong>element-wise clipping</strong> (clamping each individual{' '}
                <code>gᵢ</code> to <code>[-1, 1]</code>) and <strong>global norm clipping</strong> (Pascanu et al., ICML
                2013): element-wise clipping bends the direction of the gradient vector, whereas global L2-norm clipping
                multiplies the entire vector by one positive scalar <code>c / ‖g‖₂</code>, keeping the descent direction
                mathematically intact.
              </p>
              <p>
                Large-scale training teams also tune AdamW's second-moment decay from the textbook{' '}
                <code>β₂ = 0.999</code> down to <code>β₂ = 0.95</code>. A smaller <code>β₂</code> forgets stale squared
                gradients 20× faster, allowing the optimizer to adapt immediately when a loss spike hits rather than
                carrying an outdated variance estimate for thousands of steps. And because naive optimizer loops launch
                hundreds of tiny per-tensor CUDA kernels, production PyTorch uses multi-tensor / fused AdamW (
                <code>fused=True</code>) to update all parameters in minimal GPU kernel launches.
              </p>
              <Callout kind="production" title="Production Incident Playbook: Loss Spikes &amp; WSD Checkpoints">
                When a multi-day training run spikes in loss, engineers check three telemetry signals first: (1){' '}
                <strong>global gradient norm</strong> before clipping (did an outlier/corrupted batch hit?), (2){' '}
                <strong>maximum logit magnitude</strong> (did Softmax inputs explode?), and (3){' '}
                <strong>weight/activation norms per layer</strong>. With <strong>WSD</strong> (Warmup-Stable-Decay), you
                can train indefinitely on the stable plateau and branch off fast decay cooldowns at any checkpoint
                without committing to a fixed total step horizon upfront.
              </Callout>
            </>
          ),
          terms: ['Warmup & Cosine Decay', 'Global Gradient Clipping'],
          references: [
            {
              label: 'On the difficulty of training Recurrent Neural Networks',
              authors: 'Pascanu, R., Mikolov, T., & Bengio, Y.',
              venue: 'ICML 2013',
              year: 2013,
            },
              {
              label: 'SGDR: Stochastic Gradient Descent with Warm Restarts',
              authors: 'Loshchilov, I., & Hutter, F.',
              venue: 'ICLR 2017',
              year: 2017,
            },
          ],
        },
        {
          id: 'muon-matrix-orthogonal-optimizers',
          title: 'Frontier Optimizers: Muon (Matrix-Orthogonalized) vs. AdamW',
          subtitle: 'Replacing AdamW’s 4-byte per-element variance vₜ with 5 BF16 Newton–Schulz matrix steps on Tensor Cores',
          tag: 'SOTA · Matrix Optimizer',
          fragments: 2,
          takeaway:
            'Muon orthogonalizes 2D momentum matrices via 5 fast BF16 Newton–Schulz Tensor Core steps—dropping AdamW’s per-element vₜ tensor to cut optimizer memory while boosting training efficiency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Spectral Orthogonalization via Newton–Schulz
                    </div>
                    <MathFormula
                      tex="M_t = \mu M_{t-1} + G_t, \qquad O_t = \operatorname{NewtonSchulz}_5(M_t) \approx U V^\top"
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Where <MathFormula tex="M_t = U \Sigma V^\top" />, AdamW normalizes <em>scalar coordinates</em> via{' '}
                      <MathFormula tex="1/\sqrt{v_t}" />. <strong>Muon</strong> (Jordan et al., 2024; Moonlight, 2025)
                      runs 5 polynomial BF16 matmuls (<MathFormula tex="X_{k+1} = a X_k + b (X_k X_k^\top) X_k + c (X_k X_k^\top)^2 X_k" />)
                      on Tensor Cores (&lt;1% FLOPs!) to equalize all singular directions of 2D layers!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Static Memory Math: Muon vs. AdamW (70B Scale)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.77rem' }}>
                      <div className="kv-row">
                        <span><strong>AdamW Baseline (FP32 m, v, W₃₂)</strong></span>
                        <strong className="mono">16 B/param (1,120 GB)</strong>
                      </div>
                      <div className="kv-row">
                        <span><strong>Muon Hybrid (FP32 m, W₃₂, no vₜ)</strong></span>
                        <strong className="mono" style={{ color: 'var(--accent)' }}>~12 B/param (−25%)</strong>
                      </div>
                      <div className="kv-row">
                        <span><strong>Muon (BF16 m + decoupled W₃₂/SR)</strong></span>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>~6–10 B/param (up to −50%!)</strong>
                      </div>
                    </div>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      Applied to 2D hidden matrices (~95%+ of LLM params), keeping AdamW for 1D RMSNorms, embeddings, and{' '}
                      <code>lm_head</code> (plus <MathFormula tex="\sqrt{\max(1, m/n)}" /> RMS match at scale).
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem', padding: '0.48rem 0.8rem' }}>
                <span>
                  <strong>Systems Payoff:</strong> Because Newton–Schulz operates on <code>[m × n]</code> matrices, ZeRO/FSDP
                  implementations gather/compute on sharded or reconstructed 2D tiles without maintaining the 4-byte{' '}
                  <code>vₜ</code> tensor—halving optimizer state traffic alongside 1.3–2× faster loss convergence in LLM pre-training!
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why Orthogonalize Momentum?</strong> In a 2D linear layer <MathFormula tex="Y = X W" />, gradient
                matrices are often heavily low-rank: a few dominant singular values hog the update norm while rare feature
                directions crawl. Taking the nearest orthogonal matrix (the <strong>polar factor</strong>{' '}
                <MathFormula tex="U V^\top" />, which resets every singular value to <code>1</code>—equivalent to
                Steepest Descent under the <strong>spectral norm</strong>, i.e., a matrix&apos;s largest singular value /
                worst-case stretch!) boosts learning across all orthogonal subspaces simultaneously.
              </p>
              <p>
                Exact <strong>SVD</strong> (Singular Value Decomposition, factoring{' '}
                <MathFormula tex="M_t = U \Sigma V^\top" /> into orthogonal directions and scales) on every step would be
                far too slow, so Muon uses a 5-step odd polynomial Newton–Schulz iteration normalized by{' '}
                <MathFormula tex="M_t / \|M_t\|_F" />—which runs entirely as fast BF16 Tensor Core matmuls in &lt;1% of
                step time!
              </p>
              <Callout kind="production" title="Moonlight Scaling Rules (Liu et al., 2025)">
                Scaling Muon from small NanoGPT runs to 16B+ MoEs requires two engineering rules: (1) add decoupled weight
                decay <MathFormula tex="\lambda W" /> just like AdamW, and (2) scale the update RMS by{' '}
                <MathFormula tex="\approx 0.2 \sqrt{\max(m, n)}" /> so Muon&apos;s update magnitude matches AdamW&apos;s
                per-layer RMS and transfers cleanly across matrix aspect ratios (allowing 1D norms/embeddings to share the
                same learning rate with AdamW).
              </Callout>
            </>
          ),
          terms: ['Muon Optimizer (Newton–Schulz)'],
          references: [
            {
              label: 'Muon: An optimizer for hidden layers in neural networks',
              authors: 'Jordan, K., Jin, Y., Boza, V., You, J., Cesista, F., Newhouse, L., & Bernstein, J.',
              venue: 'Technical Report',
              year: 2024,
            },
            {
              label: 'Muon is Scalable for LLM Training (Moonlight)',
              authors: 'Liu, J., Su, J., Yao, X., Jiang, Z., Lai, G., Du, Y., Qin, Y., Xu, W., Lu, E., Yan, J., Chen, Y., Zheng, H., Liu, Y., Liu, S., Yin, B., He, W., Zhu, H., Wang, Y., Wang, J., Dong, M., Zhang, Z., Kang, Y., Zhang, H., Xu, X., Zhang, Y., Wu, Y., Zhou, X., & Yang, Z.',
              venue: 'arXiv:2502.16982',
              year: 2025,
            },
          ],
        },
        {
          id: 'ch1-quick-reference',
          title: 'Chapter 3 Quick-Reference Decision & Formula Matrix',
          subtitle: 'Scannable summary of numeric formats, memory sizing laws, and production LLM training defaults',
          tag: 'Reference · Chapter 3 Cheat Sheet',
          fragments: 3,
          takeaway:
            'Keep this 3-part cheat sheet handy: BF16 compute + FP32 master/moments = 16–18 B/param, SAC beats full checkpointing, and Pre-Norm RMSNorm + AdamW (β₂=0.95) + Clip 1.0 is the modern baseline.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Numeric Formats</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span><strong>FP32</strong> (1/8/23, 4 B)</span>
                      <strong className="mono">Master w, m, v</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>TF32</strong> (1/8/10, 19-bit)</span>
                      <strong className="mono">Fast FP32 TensorCore</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>BF16</strong> (1/8/7, 2 B)</span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>Default train (no scaler)</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>FP16</strong> (1/5/10, 2 B)</span>
                      <strong className="mono" style={{ color: 'var(--warn)' }}>Needs GradScaler</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>FP8 / FP4</strong> (1/4/3·1/5/2·1/2/1)</span>
                      <strong className="mono" style={{ color: 'var(--purple)' }}>Block-scaled (Ch. 6)</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Memory Sizing Formulas</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span><strong>GEMM FLOPs</strong></span>
                      <strong className="mono">2·M·N·K (Bwd = 2×)</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>16-bit Inference</strong></span>
                      <strong className="mono">2 B / param</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>BF16 + AdamW</strong></span>
                      <strong className="mono" style={{ color: 'var(--accent)' }}>16 B (18 B FP32 grad)</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>Muon (2D Matrices)</strong></span>
                      <strong className="mono" style={{ color: 'var(--teal)' }}>~8–12 B (drops vₜ)</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>Full Checkpointing</strong></span>
                      <strong className="mono">O(√L) RAM, +33% FLOP</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>Selective (SAC)</strong></span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>+5–10% FLOP (keep GEMM)</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. LLM Stability Defaults
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span><strong>Architecture</strong></span>
                      <strong className="mono">Pre-Norm RMSNorm + Skip</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>Optimizer</strong></span>
                      <strong className="mono">Fused AdamW / Muon (2D)</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>Moments</strong></span>
                      <strong className="mono">β₁ = 0.9, β₂ = 0.95</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>Clipping &amp; LR</strong></span>
                      <strong className="mono">‖g‖₂ ≤ 1.0 · Warmup+Cos/WSD</strong>
                    </div>
                    <div className="kv-row">
                      <span><strong>Weight I/O Safety</strong></span>
                      <strong className="mono">safetensors / weights_only</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to use this Chapter 3 cheat sheet:</strong> Work left-to-right whenever you plan or debug a
                training run. First pick your <strong>numeric format</strong> (Column 1 — default to BF16 compute with
                FP32 master weights so you skip FP16 GradScaler headaches). Next run the{' '}
                <strong>back-of-the-envelope sizing math</strong> (Column 2 — multiply parameter count by{' '}
                <code>16–18 B</code> for AdamW or <code>~8–12 B</code> for Muon before blaming batch size for an OOM,
                then flip on Selective Activation Checkpointing at <code>+5–10%</code> FLOPs if activations still spill
                VRAM). Finally apply the <strong>LLM stability defaults</strong> (Column 3 — Pre-Norm RMSNorm, residual
                skips, <code>β₂ = 0.95</code>, global norm clipping at <code>1.0</code>, warmup + Cosine/WSD, and safe{' '}
                <code>safetensors</code> checkpoints).
              </p>
              <p>
                Every entry derives straight from Chapter 3&apos;s first principles: strided GEMM math (
                <code>2MNK</code>), reverse-mode VJP (<code>2×</code> backward FLOPs), AdamW state accounting (
                <code>2 + 2 + 4 + 4 + 4 = 16 B/param</code>), and BF16&apos;s 8-bit exponent range—giving you a complete
                toolkit for Transformers (Ch. 4), GPU memory hierarchy (Ch. 5), and FP8/FP4 quantization (Ch. 6).
              </p>
            </>
          ),
          terms: ['16 Bytes/Param Rule', 'BF16 (Brain Float 16)', 'Global Gradient Clipping'],
        },
        {
          id: 'mixed-precision-check-question',
          title: 'Diagnostic Check: 16 B/Param Sizing & Mixed-Precision Failures',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          takeaway:
            'Always compute 16 × P bytes first before blaming batch size: static AdamW state alone sets a hard lower bound on training GPU memory.',
          visual: (
            <CheckQuestion
              scenario="An engineer tries to train a 13-billion-parameter model with BF16 mixed precision and AdamW on a single 80 GB GPU. They set batch size = 1 and enable full Activation Checkpointing, yet the job STILL crashes with Out-Of-Memory (OOM) on step 1."
              prompt="Using first-principles memory accounting, why is this OOM unavoidable on a single 80 GB GPU—and what is the exact static memory footprint of the 13B model?"
              options={[
                {
                  id: 'a',
                  label: 'BF16 uses 4 bytes per weight (52 GB) plus 40 GB for Dynamic Loss Scaling tables',
                  detail: 'Switching from BF16 to FP16 cuts static state to 26 GB so the run fits cleanly.',
                },
                {
                  id: 'b',
                  label: 'Activation Checkpointing doubles weight memory from 26 GB to 52 GB plus 32 GB cache',
                  detail: 'Disabling checkpointing drops total static memory back below the 80 GB limit.',
                },
                {
                  id: 'c',
                  label: 'The 13B weights need only 26 GB in BF16, so Softmax is leaking activation buffers',
                  detail: 'AdamW updates weights strictly in-place and needs 0 bytes of persistent state.',
                },
                {
                  id: 'd',
                  label: '13B × 16 B/param = 208 GB static state (weights + grads + FP32 master + AdamW m,v)',
                  detail: '208 GB exceeds 80 GB by 2.6× before activations—requiring multi-GPU sharding.',
                },
              ]}
              correctId="d"
              explanation="Even with batch size 1 and activation checkpointing driving activation RAM near zero, mixed-precision AdamW requires 16 bytes per parameter: 2 B BF16 weights + 2 B BF16 gradients + 4 B FP32 master weights + 4 B FP32 momentum (m) + 4 B FP32 variance (v). For 13B parameters, 13 × 10⁹ × 16 B = 208 GB—physically impossible on a single 80 GB GPU without sharding state across multiple GPUs."
            />
          ),
          notes: (
            <>
              <p>
                This exact calculation is one of the highest-signal Staff ML systems sanity checks. Whenever someone
                says "a 13B model is only 26 GB in 16-bit, why won't it train on an 80 GB GPU?", you immediately multiply{' '}
                <code>13B × 16 B = 208 GB</code> to separate <em>inference weight size</em> (2 B/param) from{' '}
                <em>full AdamW training state</em> (16 B/param).
              </p>
              <p>
                With Chapter 3 complete—tensors, GEMMs, reverse-mode autodiff, activation checkpointing, Softmax,
                residuals, RMSNorm, AdamW, and BF16 numerics—you now have every single foundational primitive needed to
                build modern Transformer architectures from scratch in Chapter 4.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
