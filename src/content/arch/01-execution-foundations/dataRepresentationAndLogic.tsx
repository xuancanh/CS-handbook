import { useState } from 'react';
import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Derivation, Fragment, MathFormula, type BitSegment } from '@/primitives';

/* -------------------------------------------------------------------------- */
/*  Slide 1.0.1.1 Visual: Binary, Hex & 4-Bit Two's Complement                */
/* -------------------------------------------------------------------------- */

function TwosComplementSvg() {
  const weights = [
    { bit: 'b₃ (MSB)', weight: '−8', val: '1', contrib: '−8', tone: 'danger' as const },
    { bit: 'b₂', weight: '+4', val: '0', contrib: '0', tone: 'accent' as const },
    { bit: 'b₁', weight: '+2', val: '1', contrib: '+2', tone: 'accent' as const },
    { bit: 'b₀ (LSB)', weight: '+1', val: '1', contrib: '+1', tone: 'accent' as const },
  ];

  const colorOf = (t: 'danger' | 'accent') =>
    t === 'danger'
      ? { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' }
      : { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' };

  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Two's complement 4-bit positional weight diagram showing -5 encoded as 1011, flip-plus-one negation, and single-adder wraparound 5 + (-5) = 0"
    >
      <defs>
        <marker
          id="tc-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left panel: Bit Weights & Hex Nibble */}
      <rect
        x="10"
        y="8"
        width="374"
        height="216"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="197" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        4-Bit Two’s Complement Weights (MSB = −2³)
      </text>
      <text x="197" y="45" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        1 nibble (4b) = 1 hex digit: 1011₂ = 0xB · 8-bit 1111 1011₂ = 0xFB
      </text>

      {weights.map((w, idx) => {
        const c = colorOf(w.tone);
        const x = 24 + idx * 88;
        return (
          <g key={w.bit} transform={`translate(${x}, 58)`}>
            <rect x="0" y="0" width="80" height="72" rx="7" fill={c.bg} stroke={c.bd} strokeWidth="1.5" />
            <text x="40" y="16" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={c.fg}>
              {w.bit}
            </text>
            <text
              x="40"
              y="39"
              textAnchor="middle"
              fontSize="16"
              fontWeight="800"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {w.val}
            </text>
            <text x="40" y="56" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={c.fg}>
              wt {w.weight}
            </text>
            <text x="40" y="68" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
              ({w.contrib})
            </text>
          </g>
        );
      })}

      {/* Sum banner */}
      <rect x="24" y="142" width="346" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="197" y="162" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1011₂ = (−8) + 0 + 2 + 1 ={' '}
        <tspan fill="var(--danger)">−5</tspan>
        {'  '}|{'  '}
        <tspan fill="var(--text-muted)">Unsigned: +11 (0xB)</tspan>
      </text>

      {/* Range asymmetry callout */}
      <rect x="24" y="182" width="346" height="32" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="197" y="202" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Asymmetric [−2ᴺ⁻¹, +2ᴺ⁻¹−1]: 4-bit [−8, +7] → −(−8) overflows!
      </text>

      {/* Right panel: Flip + 1 & Identical Adder Hardware */}
      <rect
        x="398"
        y="8"
        width="372"
        height="216"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="584" y="29" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Negate = Flip Bits + 1 → One Adder (Signed &amp; Unsigned)
      </text>

      {/* Step A: Negation */}
      <rect x="414" y="42" width="340" height="70" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="426" y="59" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        Encoding −5 from +5 (0101₂):
      </text>
      <text x="426" y="79" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        +5 = 0101  →  flip (~x) = 1010  →  +1 ={' '}
        <tspan fontWeight="700" fill="var(--danger)">
          1011 (−5)
        </tspan>
      </text>
      <text x="426" y="99" fontSize="9.2" fill="var(--text-muted)">
        Try −0: flip(0000) = 1111, +1 = (1)0000 → ONLY ONE ZERO!
      </text>

      {/* Arrow */}
      <line x1="584" y1="112" x2="584" y2="128" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tc-arrow)" />

      {/* Step B: Identical Adder */}
      <rect x="414" y="130" width="340" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="426" y="148" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Plain Unsigned Binary Adder computes 5 + (−5):
      </text>
      <text x="434" y="169" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  0101  (+5)'}
      </text>
      <text x="434" y="185" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {'+ 1011  (−5)'}
      </text>
      <line x1="432" y1="191" x2="544" y2="191" stroke="var(--text-muted)" strokeWidth="1.2" />
      <text x="426" y="206" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        {' (1)0000  = 0  '}
        <tspan fontSize="9.2" fontWeight="500" fill="var(--text-secondary)">
          (carry-out dropped; zero extra sign logic!)
        </tspan>
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Slide 1.0.1.2 Visual: Interactive FP32 / FP64 BitField Explorer           */
/* -------------------------------------------------------------------------- */

const FP32_SEGMENTS: BitSegment[] = [
  {
    id: 'fp32-sign',
    bits: '31',
    name: 'Sign (S)',
    value: '1 (−)',
    widthWeight: 1.2,
    tone: 'danger',
    description: '1 bit: 0 means positive (+), 1 means negative (−). For −6.25, S = 1.',
    hardwareEffect: 'Flips the sign of the value via (−1)^S; note that +0.0 and −0.0 both exist in IEEE 754.',
  },
  {
    id: 'fp32-exp',
    bits: '30:23',
    name: 'Exponent (E, bias 127)',
    value: '10000001₂ (129)',
    widthWeight: 3.1,
    tone: 'accent',
    description:
      '8-bit biased unsigned exponent (bias = 127). True exponent e = E − 127. For −6.25 = −1.1001₂ × 2², E = 2 + 127 = 129.',
    hardwareEffect:
      'E = 0 encodes ±0 or Subnormals; E = 255 (all 1s) encodes ±Inf or NaN. Bias lets integer comparators sort positive floats!',
  },
  {
    id: 'fp32-frac',
    bits: '22:0',
    name: 'Mantissa / Fraction (M)',
    value: '1001000...0₂ (0x480000)',
    widthWeight: 5.7,
    tone: 'ok',
    description:
      '23 stored fraction bits after an implicit leading "1." for normal numbers: 1.1001₂ = 1 + 1/2 + 1/16 = 1.5625. Value = −1.5625 × 2² = −6.25.',
    hardwareEffect:
      'Gives 24 bits of effective precision (~7.2 decimal digits). Above 2²⁴ = 16,777,216, adjacent floats are 2.0 apart — +1.0f rounds away!',
  },
];

const FP64_SEGMENTS: BitSegment[] = [
  {
    id: 'fp64-sign',
    bits: '63',
    name: 'Sign (S)',
    value: '1 (−)',
    widthWeight: 1.0,
    tone: 'danger',
    description: '1 bit: 0 = positive, 1 = negative. For −6.25, S = 1.',
    hardwareEffect: 'Identical sign semantics to FP32; total hex encoding of −6.25 in FP64 is 0xC019000000000000.',
  },
  {
    id: 'fp64-exp',
    bits: '62:52',
    name: 'Exponent (E, bias 1023)',
    value: '10000000001₂ (1025)',
    widthWeight: 3.2,
    tone: 'accent',
    description:
      '11-bit biased exponent (bias = 1023). True exponent e = E − 1023. For −6.25 = −1.1001₂ × 2², E = 2 + 1023 = 1025 (0x401).',
    hardwareEffect:
      'Spans ~10⁻³⁰⁸ to ~10⁺³⁰⁸; E = 0 marks ±0 / Subnormals, E = 2047 (all 1s) marks ±Inf / NaN.',
  },
  {
    id: 'fp64-frac',
    bits: '51:0',
    name: 'Mantissa / Fraction (M)',
    value: '1001000...0₂ (52 bits)',
    widthWeight: 5.8,
    tone: 'ok',
    description:
      '52 stored fraction bits + 1 implicit leading bit = 53 bits of significand (~15.95 decimal digits). Exact integers up to 2⁵³ = 9,007,199,254,740,992.',
    hardwareEffect:
      'Still cannot represent 0.1 or 0.2 exactly in binary! That is why JavaScript Number (FP64) has 0.1 + 0.2 === 0.30000000000000004.',
  },
];

function Ieee754Explorer() {
  const [fmt, setFmt] = useState<'fp32' | 'fp64'>('fp32');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <button
            type="button"
            className={`step-btn ${fmt === 'fp32' ? 'primary' : ''}`}
            onClick={() => setFmt('fp32')}
          >
            FP32 (Single · 32-bit)
          </button>
          <button
            type="button"
            className={`step-btn ${fmt === 'fp64' ? 'primary' : ''}`}
            onClick={() => setFmt('fp64')}
          >
            FP64 (Double · 64-bit)
          </button>
        </div>
        <div
          className="mono"
          style={{
            fontSize: '0.78rem',
            padding: '0.25rem 0.6rem',
            borderRadius: 6,
            background: 'var(--accent-soft)',
            border: '1px solid var(--accent-border)',
            color: 'var(--accent)',
          }}
        >
          Worked example: −6.25 = −1.1001₂ × 2² →{' '}
          <strong>{fmt === 'fp32' ? '0xC0C80000' : '0xC019000000000000'}</strong>
        </div>
      </div>

      <BitField
        key={fmt}
        title={
          fmt === 'fp32'
            ? 'IEEE 754 Single Precision (FP32): 1 Sign | 8 Exponent | 23 Mantissa'
            : 'IEEE 754 Double Precision (FP64): 1 Sign | 11 Exponent | 52 Mantissa'
        }
        wordWidthLabel={fmt === 'fp32' ? '32-bit float' : '64-bit double'}
        segments={fmt === 'fp32' ? FP32_SEGMENTS : FP64_SEGMENTS}
        defaultSelectedId={fmt === 'fp32' ? 'fp32-exp' : 'fp64-exp'}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Slide 1.0.1.3 Visual: CMOS Transistors & Universal NAND Gate              */
/* -------------------------------------------------------------------------- */

function CmosAndGatesSvg() {
  return (
    <svg
      viewBox="0 0 780 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="CMOS Inverter and 2-input NAND transistor switch circuits alongside Boolean truth table and NAND universality constructions"
    >
      {/* Left panel: CMOS Switch Physics (Inverter & 2-input NAND) */}
      <rect
        x="10"
        y="8"
        width="368"
        height="220"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="194" y="29" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Voltage Switches: CMOS NOT &amp; 2-Input NAND
      </text>

      {/* Sub-box 1: CMOS Inverter (2 transistors) */}
      <rect x="24" y="40" width="154" height="176" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="101" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        NOT (2 Transistors)
      </text>
      {/* VDD rail */}
      <line x1="62" y1="68" x2="140" y2="68" stroke="var(--danger)" strokeWidth="2.5" />
      <text x="101" y="65" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        V_DD (1 = HIGH)
      </text>
      {/* pMOS switch */}
      <line x1="101" y1="68" x2="101" y2="82" stroke="var(--text-muted)" strokeWidth="1.6" />
      <rect x="75" y="82" width="52" height="26" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="101" y="94" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">
        pMOS
      </text>
      <text x="101" y="104" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        ON if A=0
      </text>
      {/* Output node */}
      <line x1="101" y1="108" x2="101" y2="142" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="101" y1="125" x2="152" y2="125" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="101" cy="125" r="3" fill="var(--ok)" />
      <text x="155" y="128" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Y=¬A
      </text>
      {/* Input wire */}
      <line x1="36" y1="125" x2="64" y2="125" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="64" y1="95" x2="64" y2="155" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="64" y1="95" x2="75" y2="95" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="64" y1="155" x2="75" y2="155" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="31" y="128" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A
      </text>
      {/* nMOS switch */}
      <rect x="75" y="142" width="52" height="26" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="101" y="154" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--teal)">
        nMOS
      </text>
      <text x="101" y="164" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        ON if A=1
      </text>
      {/* GND */}
      <line x1="101" y1="168" x2="101" y2="188" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="82" y1="188" x2="120" y2="188" stroke="var(--text-secondary)" strokeWidth="2.2" />
      <text x="101" y="204" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">
        GND (0 = LOW)
      </text>

      {/* Sub-box 2: CMOS 2-Input NAND (4 transistors) */}
      <rect x="190" y="40" width="174" height="176" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="277" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        NAND (4 Transistors)
      </text>
      {/* VDD rail */}
      <line x1="216" y1="68" x2="338" y2="68" stroke="var(--danger)" strokeWidth="2.5" />
      <text x="277" y="65" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        V_DD (Parallel pMOS)
      </text>
      {/* Parallel pMOS A and B */}
      <line x1="242" y1="68" x2="242" y2="78" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="312" y1="68" x2="312" y2="78" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="216" y="78" width="52" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="242" y="93" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        pMOS(A)
      </text>
      <rect x="286" y="78" width="52" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="312" y="93" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        pMOS(B)
      </text>
      {/* Merge to Y */}
      <line x1="242" y1="102" x2="242" y2="112" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="312" y1="102" x2="312" y2="112" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="242" y1="112" x2="312" y2="112" stroke="var(--text-muted)" strokeWidth="1.5" />
      <circle cx="277" cy="112" r="3" fill="var(--ok)" />
      <line x1="277" y1="112" x2="354" y2="112" stroke="var(--ok)" strokeWidth="2" />
      <text x="356" y="109" textAnchor="end" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Y
      </text>
      {/* Series nMOS A then B */}
      <line x1="277" y1="112" x2="277" y2="122" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="247" y="122" width="60" height="22" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="277" y="136" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--teal)">
        nMOS(A)
      </text>
      <line x1="277" y1="144" x2="277" y2="152" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="247" y="152" width="60" height="22" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="277" y="166" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--teal)">
        nMOS(B)
      </text>
      <line x1="277" y1="174" x2="277" y2="188" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="256" y1="188" x2="298" y2="188" stroke="var(--text-secondary)" strokeWidth="2.2" />
      <text x="277" y="204" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        GND only if A=1 AND B=1
      </text>

      {/* Right panel: Truth Table & NAND Universality */}
      <rect
        x="392"
        y="8"
        width="378"
        height="220"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="581" y="29" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Truth Table &amp; NAND Universality (Complete)
      </text>

      {/* Truth Table */}
      <rect x="408" y="40" width="346" height="102" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      {/* Header row */}
      <rect x="408" y="40" width="346" height="22" rx="8" fill="var(--bg-subtle)" />
      <text x="434" y="55" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A
      </text>
      <text x="468" y="55" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B
      </text>
      <text x="520" y="55" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        AND
      </text>
      <text x="576" y="55" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        OR
      </text>
      <text x="634" y="55" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        XOR
      </text>
      <text x="706" y="55" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        NAND (¬(A·B))
      </text>

      {[
        { a: '0', b: '0', and: '0', or: '0', xor: '0', nand: '1' },
        { a: '0', b: '1', and: '0', or: '1', xor: '1', nand: '1' },
        { a: '1', b: '0', and: '0', or: '1', xor: '1', nand: '1' },
        { a: '1', b: '1', and: '1', or: '1', xor: '0', nand: '0' },
      ].map((r, i) => {
        const y = 76 + i * 19;
        return (
          <g key={`${r.a}${r.b}`}>
            <line x1="414" y1={y - 13} x2="748" y2={y - 13} stroke="var(--border)" strokeWidth="0.7" />
            <text x="434" y={y} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.a}
            </text>
            <text x="468" y={y} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.b}
            </text>
            <text x="520" y={y} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.and}
            </text>
            <text x="576" y={y} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.or}
            </text>
            <text x="634" y={y} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.xor}
            </text>
            <text
              x="706"
              y={y}
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={r.nand === '0' ? 'var(--danger)' : 'var(--ok)'}
            >
              {r.nand}
            </text>
          </g>
        );
      })}

      {/* Universality recipe box */}
      <rect x="408" y="150" width="346" height="66" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="168" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Any CPU circuit can be built from ONLY NAND (or ONLY NOR):
      </text>
      <text x="420" y="187" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        NOT(A)   = NAND(A, A)
      </text>
      <text x="420" y="203" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        AND(A,B) = NOT(NAND(A,B))   |   OR(A,B) = NAND(¬A, ¬B)
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Slide 1.0.1.4 Visual: 1-Bit Full Adder + 4-Bit Combinational ALU          */
/* -------------------------------------------------------------------------- */

function FullAdderAndAluSvg() {
  return (
    <svg
      viewBox="0 0 780 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Combinational 1-bit Full Adder schematic wired beside a 4-bit ALU combining bitwise AND, OR, and ADD/SUB into a Multiplexer selected by ALUOp"
    >
      <defs>
        <marker
          id="comb-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: 1-Bit Full Adder */}
      <rect
        x="10"
        y="8"
        width="368"
        height="220"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="194" y="29" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        1-Bit Full Adder (Pure Combinational Logic)
      </text>

      {/* Inputs A, B, Cin */}
      <text x="24" y="68" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A
      </text>
      <text x="24" y="96" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B
      </text>
      <text x="18" y="138" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        C_in
      </text>

      {/* Wires into XOR1 and AND1 */}
      <line x1="40" y1="64" x2="106" y2="64" stroke="var(--text-secondary)" strokeWidth="1.6" />
      <line x1="40" y1="92" x2="106" y2="92" stroke="var(--text-secondary)" strokeWidth="1.6" />
      <circle cx="64" cy="64" r="2.6" fill="var(--text-secondary)" />
      <circle cx="78" cy="92" r="2.6" fill="var(--text-secondary)" />
      <line x1="64" y1="64" x2="64" y2="178" stroke="var(--text-secondary)" strokeWidth="1.3" />
      <line x1="64" y1="178" x2="174" y2="178" stroke="var(--text-secondary)" strokeWidth="1.3" />
      <line x1="78" y1="92" x2="78" y2="196" stroke="var(--text-secondary)" strokeWidth="1.3" />
      <line x1="78" y1="196" x2="174" y2="196" stroke="var(--text-secondary)" strokeWidth="1.3" />

      {/* XOR1 */}
      <rect x="106" y="54" width="54" height="46" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="133" y="75" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        XOR
      </text>
      <text x="133" y="89" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P = A⊕B
      </text>

      {/* Wire from XOR1 to XOR2 & AND2 */}
      <line x1="160" y1="77" x2="214" y2="77" stroke="var(--purple)" strokeWidth="1.6" />
      <circle cx="182" cy="77" r="2.6" fill="var(--purple)" />
      <line x1="182" y1="77" x2="182" y2="128" stroke="var(--purple)" strokeWidth="1.4" />
      <line x1="182" y1="128" x2="198" y2="128" stroke="var(--purple)" strokeWidth="1.4" />

      {/* Cin wire to XOR2 & AND2 */}
      <line x1="48" y1="134" x2="146" y2="134" stroke="var(--warn)" strokeWidth="1.6" />
      <line x1="146" y1="134" x2="146" y2="146" stroke="var(--warn)" strokeWidth="1.6" />
      <line x1="146" y1="146" x2="198" y2="146" stroke="var(--warn)" strokeWidth="1.6" />
      <circle cx="146" cy="134" r="2.6" fill="var(--warn)" />
      <line x1="146" y1="134" x2="196" y2="134" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="196" y1="134" x2="196" y2="96" stroke="var(--warn)" strokeWidth="1.4" />
      <line x1="196" y1="96" x2="214" y2="96" stroke="var(--warn)" strokeWidth="1.4" />

      {/* XOR2 -> Sum */}
      <rect x="214" y="64" width="54" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="241" y="90" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        XOR
      </text>
      <line x1="268" y1="86" x2="320" y2="86" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#comb-arrow)" />
      <text x="326" y="83" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sum
      </text>
      <text x="326" y="96" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        A⊕B⊕C
      </text>

      {/* AND2 (P · Cin) */}
      <rect x="198" y="120" width="52" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="224" y="141" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        AND
      </text>

      {/* AND1 (G = A · B) */}
      <rect x="174" y="170" width="56" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="202" y="185" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        AND
      </text>
      <text x="202" y="197" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        G = A·B
      </text>

      {/* OR -> Cout */}
      <line x1="250" y1="137" x2="274" y2="154" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="230" y1="187" x2="274" y2="170" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="274" y="146" width="44" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="296" y="167" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        OR
      </text>
      <line x1="318" y1="163" x2="340" y2="163" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#comb-arrow)" />
      <text x="342" y="159" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        C_out
      </text>

      <text x="194" y="219" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Stateless: output = f(A, B, C_in) after gate propagation delay t_pd
      </text>

      {/* Right: 4-Bit ALU + MUX */}
      <rect
        x="392"
        y="8"
        width="378"
        height="220"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="581" y="29" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        4-Bit ALU: Parallel Functional Units + MUX Selector
      </text>

      {/* Inputs A[3:0] and B[3:0] */}
      <rect x="406" y="54" width="58" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="435" y="72" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A[3:0]
      </text>
      <rect x="406" y="138" width="58" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="435" y="156" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B[3:0]
      </text>

      {/* Fanout lines */}
      <line x1="464" y1="68" x2="494" y2="68" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="478" y1="68" x2="478" y2="178" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="478" y1="116" x2="494" y2="116" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="478" y1="178" x2="494" y2="178" stroke="var(--accent)" strokeWidth="1.4" />

      <line x1="464" y1="152" x2="486" y2="152" stroke="var(--teal)" strokeWidth="1.6" />
      <line x1="486" y1="78" x2="486" y2="192" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="486" y1="78" x2="494" y2="78" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="486" y1="126" x2="494" y2="126" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="486" y1="192" x2="494" y2="192" stroke="var(--teal)" strokeWidth="1.4" />

      {/* Parallel Units */}
      <rect x="494" y="54" width="118" height="34" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="553" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Bitwise AND
      </text>
      <text x="553" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        00: A &amp; B
      </text>

      <rect x="494" y="96" width="118" height="34" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="553" y="111" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Bitwise OR
      </text>
      <text x="553" y="123" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        01: A | B
      </text>

      {/* B XOR Sub bank + 4-Bit Adder/Sub */}
      <rect x="494" y="140" width="118" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="553" y="155" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        4-Bit Adder (C_in=Sub)
      </text>
      <rect x="502" y="161" width="102" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="553" y="173" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        B_eff = B ⊕ Sub
      </text>
      <text x="553" y="193" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10: A+B | 11: A+(~B)+1
      </text>

      {/* Sub = ALUOp[0] control wire into Adder/Sub */}
      <line x1="670" y1="54" x2="670" y2="85" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#comb-arrow)" />
      <line x1="670" y1="62" x2="626" y2="62" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="626" y1="62" x2="626" y2="196" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="626" y1="196" x2="612" y2="196" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="619" y="192" textAnchor="end" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Sub=ALUOp[0]
      </text>

      {/* 4 Wires into 4-to-1 MUX */}
      <line x1="612" y1="71" x2="646" y2="95" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="612" y1="113" x2="646" y2="112" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="612" y1="160" x2="646" y2="132" stroke="var(--warn)" strokeWidth="1.6" />
      <line x1="612" y1="176" x2="646" y2="148" stroke="var(--danger)" strokeWidth="1.5" />

      {/* MUX Trapezoid */}
      <polygon
        points="646,80 694,94 694,152 646,166"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.8"
      />
      <text x="670" y="121" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        MUX
      </text>
      <text x="670" y="134" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        4-to-1
      </text>

      {/* ALUOp select line label */}
      <text x="670" y="48" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ALUOp[1:0]
      </text>

      {/* Output Result */}
      <line x1="694" y1="123" x2="722" y2="123" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#comb-arrow)" />
      <text x="724" y="116" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Y[3:0]
      </text>
      <text x="724" y="130" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Flags: Z,N,V
      </text>
      <text x="724" y="141" fontSize="6.9" fill="var(--text-muted)">
        (Zero/Neg/Ovfl)
      </text>

      <text x="581" y="219" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        All units compute in parallel; ALUOp tells the MUX which result wins!
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Slide 1.0.2.1 Visual: Feedback Latch -> Rising-Edge D-Flip-Flop           */
/* -------------------------------------------------------------------------- */

function LatchToDffSvg() {
  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Evolution from a cross-coupled bistable feedback latch to a master-slave rising-edge triggered D-Flip-Flop with clock edge waveform"
    >
      <defs>
        <marker
          id="seq-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Bistable Feedback Loop (1-Bit Memory) */}
      <rect
        x="10"
        y="8"
        width="318"
        height="216"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--purple-border)"
        strokeWidth="1.5"
      />
      <text x="169" y="29" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        How Gates Remember: Bistable Feedback
      </text>

      {/* Cross-coupled inverter pair */}
      <rect x="66" y="54" width="76" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="104" y="74" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        NOT (1)
      </text>

      <rect x="190" y="54" width="76" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="228" y="74" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        NOT (2)
      </text>

      {/* Loop wires */}
      <line x1="142" y1="70" x2="188" y2="70" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#seq-arrow)" />
      <text x="165" y="63" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        ¬Q
      </text>
      <path
        d="M 266 70 L 290 70 L 290 112 L 42 112 L 42 70 L 64 70"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="1.8"
        markerEnd="url(#seq-arrow)"
      />
      <text x="166" y="106" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Q=1 → ¬Q=0 → Q=1 (holds bit while powered)
      </text>

      {/* Warning on Level-Sensitive D-Latch */}
      <rect x="26" y="128" width="286" height="82" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="38" y="146" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Why a Level-Sensitive D-Latch Is Dangerous:
      </text>
      <text x="38" y="164" fontSize="8.1" fill="var(--text-secondary)">
        While CLK = 1, a D-Latch is transparent (D flows
      </text>
      <text x="38" y="179" fontSize="8.1" fill="var(--text-secondary)">
        straight to Q). If Q feeds an adder back to D, one
      </text>
      <text x="38" y="194" fontSize="8.1" fill="var(--text-secondary)">
        clock pulse lets signals race around the loop!
      </text>

      {/* Right: Rising-Edge D-Flip-Flop + Timing Waveform */}
      <rect
        x="342"
        y="8"
        width="428"
        height="216"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="556" y="29" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Solution: Rising-Edge D-Flip-Flop (Master–Slave Airlock)
      </text>

      {/* Master-Slave block diagram */}
      <text x="364" y="72" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        D
      </text>
      <line x1="376" y1="68" x2="404" y2="68" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#seq-arrow)" />

      <rect x="406" y="48" width="112" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="462" y="65" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Master Latch
      </text>
      <text x="462" y="79" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        open when CLK = 0
      </text>

      <line x1="518" y1="68" x2="560" y2="68" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#seq-arrow)" />
      <text x="539" y="61" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        N1
      </text>

      <rect x="562" y="48" width="112" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="618" y="65" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Slave Latch
      </text>
      <text x="618" y="79" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        open when CLK = 1
      </text>

      <line x1="674" y1="68" x2="718" y2="68" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#seq-arrow)" />
      <text x="726" y="72" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Q
      </text>

      {/* Timing waveform box */}
      <rect x="358" y="102" width="396" height="108" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      {/* CLK wave */}
      <text x="368" y="128" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CLK
      </text>
      <polyline
        points="406,132 456,132 456,112 526,112 526,132 596,132 596,112 666,112 666,132 736,132"
        fill="none"
        stroke="var(--text-secondary)"
        strokeWidth="1.8"
      />
      {/* Rising edge vertical dashed guides */}
      <line x1="456" y1="108" x2="456" y2="202" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="596" y1="108" x2="596" y2="202" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="456" y="109" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        ↑ edge 1
      </text>
      <text x="596" y="109" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        ↑ edge 2
      </text>

      {/* D wave (changes mid-cycle — ignored until next edge!) */}
      <text x="368" y="160" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        D
      </text>
      <polyline
        points="406,164 432,164 432,146 500,146 500,164 552,164 552,146 572,146 572,164 736,164"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.8"
      />
      <text x="562" y="143" textAnchor="middle" fontSize="7.6" fill="var(--warn)" fontWeight="700">
        glitch ignored!
      </text>

      {/* Q wave (only changes on rising edges!) */}
      <text x="368" y="192" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Q
      </text>
      <polyline
        points="406,196 462,196 462,178 602,178 602,196 736,196"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.2"
      />
      <text x="530" y="191" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        captured 1 at ↑1
      </text>
      <text x="670" y="191" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">
        captured 0 at ↑2
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Slide 1.0.2.2 Visual: Scaling State (Register File & 6T SRAM)             */
/* -------------------------------------------------------------------------- */

function RegisterFileSramSvg() {
  return (
    <svg
      viewBox="0 0 780 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Multi-ported 32-entry Register File with two read ports and one write port compared beside a compact 6-transistor SRAM cell"
    >
      <defs>
        <marker
          id="rf-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Multi-Ported Register File */}
      <rect
        x="10"
        y="8"
        width="454"
        height="210"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="237" y="29" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        Multi-Ported Register File (32 × 64-Bit D-Flip-Flop Banks)
      </text>

      {/* Left Inputs */}
      {[
        { y: 58, label: 'RA1 [5b]', sub: 'e.g. R1', tone: 'var(--accent)' },
        { y: 94, label: 'RA2 [5b]', sub: 'e.g. R2', tone: 'var(--accent)' },
        { y: 132, label: 'WA  [5b]', sub: 'dest R3', tone: 'var(--purple)' },
        { y: 168, label: 'WD [64b]', sub: 'ALU out', tone: 'var(--warn)' },
      ].map((inp) => (
        <g key={inp.label}>
          <rect x="22" y={inp.y - 13} width="84" height="26" rx="5" fill="var(--bg-elevated)" stroke={inp.tone} />
          <text x="64" y={inp.y + 3} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={inp.tone}>
            {inp.label}
          </text>
          <line x1="106" y1={inp.y} x2="148" y2={inp.y} stroke={inp.tone} strokeWidth="1.6" markerEnd="url(#rf-arrow)" />
        </g>
      ))}

      {/* Core Register Array Box */}
      <rect x="152" y="42" width="186" height="156" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="245" y="60" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Decoder + 32 Registers
      </text>
      {['R0  (0x0000...)', 'R1  (64 D-FFs)', 'R2  (64 D-FFs)', '...', 'R31 (64 D-FFs)'].map((row, idx) => (
        <g key={row} transform={`translate(164, ${69 + idx * 21})`}>
          <rect
            x="0"
            y="0"
            width="162"
            height="17"
            rx="3"
            fill={idx === 1 || idx === 2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={idx === 1 || idx === 2 ? 'var(--ok-border)' : 'var(--border)'}
          />
          <text x="81" y="12" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
            {row}
          </text>
        </g>
      ))}
      <text x="245" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        CLK ↑ + WriteEnable (WE)
      </text>

      {/* Right Outputs RD1, RD2 */}
      <line x1="338" y1="84" x2="372" y2="84" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#rf-arrow)" />
      <rect x="376" y="68" width="76" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="414" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        RD1 [64b]
      </text>
      <text x="414" y="95" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        → ALU Port A
      </text>

      <line x1="338" y1="142" x2="372" y2="142" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#rf-arrow)" />
      <rect x="376" y="126" width="76" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="414" y="141" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        RD2 [64b]
      </text>
      <text x="414" y="153" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        → ALU Port B
      </text>

      <text x="237" y="211" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        2 parallel MUX read ports + 1 clocked write port → feeds ALU operands in 1 tick (~0.3 ns)
      </text>

      {/* Right: 6T SRAM Density vs D-FF */}
      <rect
        x="478"
        y="8"
        width="292"
        height="210"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--teal-border)"
        strokeWidth="1.5"
      />
      <text x="624" y="29" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        Why On-Chip Caches Use 6T SRAM
      </text>

      {/* 6T Cell Mini-Diagram */}
      <rect x="494" y="42" width="260" height="86" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="624" y="59" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        6-Transistor SRAM Bit Cell
      </text>
      {/* Wordline */}
      <line x1="510" y1="74" x2="738" y2="74" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="624" y="71" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        Wordline (WL = row select)
      </text>
      {/* Access Left, Latch Middle, Access Right */}
      <rect x="514" y="84" width="46" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="537" y="101" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        1T Gate
      </text>
      <rect x="576" y="84" width="96" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="624" y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--teal)">
        2× Inverters (4T)
      </text>
      <text x="624" y="107" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Q ↔ ¬Q loop
      </text>
      <rect x="688" y="84" width="46" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="711" y="101" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        1T Gate
      </text>
      <line x1="560" y1="98" x2="576" y2="98" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="672" y1="98" x2="688" y2="98" stroke="var(--text-muted)" strokeWidth="1.5" />

      {/* Density comparison table */}
      <rect x="494" y="136" width="260" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="506" y="154" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        D-FF Reg  ~24+ T/bit · multi-port · ~0.3 ns
      </text>
      <text x="506" y="174" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        6T SRAM      6 T/bit · on-chip L1 · ~1 ns
      </text>
      <text x="506" y="194" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1T1C DRAM  1T+1C/bit · off-chip   · ~100 ns
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Slide 1.0.2.3 Visual: Critical Path, Setup & Hold Timing Diagram          */
/* -------------------------------------------------------------------------- */

function CriticalPathTimingSvg() {
  return (
    <svg
      viewBox="0 0 780 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Register-to-register synchronous datapath and timing diagram illustrating t_clk-to-Q, t_comb_max, t_setup, t_hold, and how the critical path sets minimum clock period T_clock"
    >
      <defs>
        <marker
          id="tm-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Strip: Structural Path FF1 -> Comb Cloud -> FF2 */}
      <rect x="12" y="6" width="756" height="76" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* FF1 */}
      <rect x="30" y="20" width="110" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="85" y="40" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Reg 1 (Launch)
      </text>
      <text x="85" y="56" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        t_clk-to-Q
      </text>

      {/* Wire FF1 -> Comb */}
      <line x1="140" y1="44" x2="210" y2="44" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tm-arrow)" />
      <text x="175" y="37" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Q1
      </text>

      {/* Combinational Logic Cloud */}
      <rect x="214" y="16" width="352" height="56" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="390" y="36" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        Combinational Logic Cloud (ALU, MUXes, Wires)
      </text>
      <text x="390" y="54" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Slowest wire+gate chain = Critical Path (t_comb,max)
      </text>

      {/* Wire Comb -> FF2 */}
      <line x1="566" y1="44" x2="636" y2="44" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#tm-arrow)" />
      <text x="601" y="37" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        D2
      </text>

      {/* FF2 */}
      <rect x="640" y="20" width="110" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="695" y="40" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Reg 2 (Capture)
      </text>
      <text x="695" y="56" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        t_setup / t_hold
      </text>

      {/* Bottom Panel: Synchronous Timing Budget Waveform */}
      <rect x="12" y="92" width="756" height="138" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />

      {/* Clock rising edges at x=120 (t=0) and x=620 (t=T_clock) */}
      <text x="26" y="122" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CLK
      </text>
      <polyline
        points="74,126 120,126 120,104 370,104 370,126 620,126 620,104 752,104"
        fill="none"
        stroke="var(--text-secondary)"
        strokeWidth="2"
      />
      <line x1="120" y1="100" x2="120" y2="220" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="620" y1="100" x2="620" y2="220" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="120" y="218" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Launch ↑ (t = 0)
      </text>
      <text x="620" y="218" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Capture ↑ (t = T_clock)
      </text>

      {/* T_clock span arrow at top of waveform */}
      <line x1="124" y1="115" x2="616" y2="115" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="300" y="106" width="140" height="18" rx="4" fill="var(--bg-elevated)" />
      <text x="370" y="119" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        T_clock = 1 / f_clk
      </text>

      {/* Stacked Budget Bars (y=142..172) */}
      {/* 1. t_clk-to-Q: 120 -> 196 */}
      <rect x="120" y="142" width="76" height="28" rx="4" fill="var(--accent)" opacity="0.88" />
      <text x="158" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">
        t_clk-to-Q
      </text>

      {/* 2. t_comb,max: 196 -> 500 */}
      <rect x="198" y="142" width="302" height="28" rx="4" fill="var(--warn)" opacity="0.9" />
      <text x="349" y="160" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#fff">
        t_comb,max (Longest Gate + Wire Critical Path)
      </text>

      {/* 3. Slack: 500 -> 558 */}
      <rect x="502" y="142" width="56" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="3 2" />
      <text x="530" y="160" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Slack ≥ 0
      </text>

      {/* 4. t_setup: 558 -> 620 */}
      <rect x="560" y="142" width="60" height="28" rx="4" fill="var(--danger)" opacity="0.88" />
      <text x="590" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">
        t_setup
      </text>

      {/* 5. t_hold after capture edge: 620 -> 668 */}
      <rect x="622" y="142" width="52" height="28" rx="4" fill="var(--purple)" opacity="0.88" />
      <text x="648" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">
        t_hold
      </text>

      {/* Stability window caption */}
      <text x="614" y="191" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        D2 MUST stay rock-steady across [t_setup before ↑, t_hold after ↑]
      </text>
      <text x="275" y="191" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Signal transitions &amp; glitches settle safely inside this combinational window
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Slide 1.0.2.4 Visual: End-to-End Datapath Bridge -> Chapter 1.1 FDE       */
/* -------------------------------------------------------------------------- */

function DatapathBridgeSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Single-cycle CPU datapath assembled from Program Counter flip-flops, Instruction Memory, Register File, Combinational ALU, Data Memory, and Write-Back MUX"
    >
      <defs>
        <marker
          id="dp-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="dp-ok-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Outer Frame */}
      <rect x="8" y="6" width="764" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="25" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Assembling Topic 1.0 Blocks Into a Complete CPU Datapath (Bridging to Topic 1.1)
      </text>

      {/* 1. PC Register (Sequential) */}
      <rect x="24" y="66" width="72" height="74" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="60" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">
        PC
      </text>
      <text x="60" y="109" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        64-bit D-FF
      </text>
      <text x="60" y="123" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">
        CLK ↑
      </text>

      {/* PC+4 Feedback loop */}
      <rect x="114" y="34" width="66" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="147" y="50" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        PC + 4
      </text>
      <path d="M 96 86 L 106 86 L 106 46 L 112 46" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dp-arrow)" />
      <path d="M 180 46 L 194 46 L 194 202 L 14 202 L 14 103 L 22 103" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="3 2" markerEnd="url(#dp-arrow)" />

      {/* 2. Instruction Memory (SRAM/RAM) */}
      <line x1="96" y1="103" x2="128" y2="103" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dp-arrow)" />
      <rect x="132" y="66" width="114" height="74" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="189" y="88" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        Instr Memory
      </text>
      <text x="189" y="104" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        SRAM / RAM
      </text>
      <text x="189" y="120" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1. FETCH
      </text>

      {/* 3. Register File + Control Decode */}
      <line x1="246" y1="103" x2="280" y2="103" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dp-arrow)" />
      <rect x="284" y="66" width="120" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="344" y="88" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Register File
      </text>
      <text x="344" y="104" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        32× D-FF + Decode
      </text>
      <text x="344" y="120" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2. DECODE / READ
      </text>

      {/* Control Unit badge above Reg File + ALU */}
      <rect x="284" y="34" width="248" height="22" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="408" y="49" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--purple)">
        Control Unit (Decoder → ALUOp, WE, MUX)
      </text>

      {/* 4. ALU (Combinational) */}
      <line x1="404" y1="88" x2="438" y2="88" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dp-ok-arrow)" />
      <line x1="404" y1="118" x2="438" y2="118" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dp-ok-arrow)" />
      <rect x="442" y="66" width="106" height="74" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="495" y="88" textAnchor="middle" fontSize="10.4" fontWeight="800" fill="var(--warn)">
        ALU
      </text>
      <text x="495" y="104" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Adder + Logic MUX
      </text>
      <text x="495" y="120" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        3. EXECUTE
      </text>

      {/* 5. Data Memory (SRAM/RAM) */}
      <line x1="548" y1="103" x2="580" y2="103" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dp-arrow)" />
      <rect x="584" y="66" width="100" height="74" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="634" y="88" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--teal)">
        Data Memory
      </text>
      <text x="634" y="104" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        LOAD / STORE
      </text>
      <text x="634" y="120" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MEM ACCESS
      </text>

      {/* 6. Write-Back MUX */}
      <line x1="684" y1="103" x2="710" y2="103" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dp-arrow)" />
      {/* Bypass path from ALU result around Data Memory */}
      <path d="M 564 103 L 564 156 L 696 156 L 696 118 L 710 118" fill="none" stroke="var(--warn)" strokeWidth="1.5" markerEnd="url(#dp-arrow)" />
      <polygon points="712,84 752,94 752,128 712,138" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="732" y="114" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        MUX
      </text>

      {/* Write-back path to Register File WD */}
      <path
        d="M 752 111 L 762 111 L 762 182 L 344 182 L 344 142"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#dp-ok-arrow)"
      />
      <text x="556" y="176" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Write-Back Result → Latched into Register File on next CLK ↑
      </text>

      {/* Bottom Legend */}
      <text x="390" y="213" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        One giant combinational wave from PC → Mem → RegFile → ALU → DataMem → WB caps single-cycle clock speed — motivating Ch. 3 Pipelining!
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Topic 1.0 Export                                                          */
/* -------------------------------------------------------------------------- */

export const dataRepresentationAndLogicTopic: Topic = {
  id: 'data-representation-and-logic',
  number: '1.0',
  title: 'Data Representation & Digital Logic Primitives',
  summary:
    'Start from zero hardware jargon: see how bits encode signed integers (Two’s Complement) and real numbers (IEEE 754), how CMOS voltage switches form universal NAND gates and combinational ALUs, and how clocked D-Flip-Flops and the Critical Path cap CPU GHz speed.',
  status: 'ready',
  sections: [
    {
      id: 'number-systems-and-combinational-logic',
      number: '1.0.1',
      title: 'Bits, Two’s Complement, IEEE 754 & Combinational Logic',
      depth: 'concept',
      summary:
        'Master binary/hex encoding, why computers choose Two’s Complement over Sign-Magnitude, interactive IEEE 754 FP32/FP64 bitfields and precision traps, CMOS transistors to universal NAND gates, and stateless combinational ALUs.',
      prerequisites: [
        'Basic programming (integers, floats, booleans, variables)',
        'Zero hardware or electrical engineering jargon assumed',
      ],
      terms: [
        'bit',
        'nibble',
        'hexadecimal',
        'Two’s Complement',
        'Sign-Magnitude',
        'INT_MIN',
        'IEEE 754',
        'FP32',
        'FP64',
        'biased exponent',
        'mantissa',
        'subnormal',
        'NaN',
        'ULP',
        'catastrophic cancellation',
        'fixed-point arithmetic',
        'CMOS',
        'transistor',
        'NAND gate',
        'functional completeness',
        'combinational logic',
        'propagation delay',
        'multiplexer (MUX)',
        'Full Adder',
        'Ripple-Carry Adder',
        'Carry-Lookahead Adder',
        'ALU',
      ],
      slides: [
        {
          id: 'binary-hex-twos-complement',
          title: 'Binary, Hex & Signed Two’s Complement Arithmetic',
          subtitle:
            'Every number in memory is a string of 0s and 1s — how hardware represents negative integers decides whether addition needs one circuit or two.',
          tag: 'Number Systems',
          fragments: 2,
          takeaway:
            'Two’s Complement gives the top bit weight −2^(N−1): negating via (flip bits + 1) eliminates −0, lets one unsigned adder handle signed math, and creates an asymmetric [−2^(N−1), 2^(N−1)−1] range.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TwosComplementSvg />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Sign-Magnitude Fails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Using the top bit purely as a ± sign wastes an encoding on <strong>+0 vs. −0</strong>{' '}
                      (<code>0000</code> vs. <code>1000</code>) and forces hardware to compare signs and run
                      separate add/subtract circuits.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Flip + 1 → One Unified Adder
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <strong>Two’s Complement</strong>, <code>−x = (~x) + 1</code>. Zero is unique, and
                      adding signed or unsigned numbers uses the <strong>exact same binary adder</strong> —
                      subtraction is simply <code>A + (~B) + 1</code>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. The <code>INT_MIN</code> Asymmetric Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <code>0</code> takes a non-negative slot, 32-bit signed ints span{' '}
                      <code>[−2,147,483,648, +2,147,483,647]</code>. Both <code>abs(INT_MIN)</code> and{' '}
                      <code>INT_MIN / −1</code> overflow — crashing x86-64 with <code>SIGFPE</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['bit', 'hexadecimal', 'Two’s Complement', 'Sign-Magnitude', 'INT_MIN'],
          notes: (
            <>
              <p>
                A <strong>bit</strong> is a single binary digit (<code>0</code> or <code>1</code>). In unsigned binary,
                each bit position <MathFormula tex="i" /> carries place value <MathFormula tex="2^i" />: in a 4-bit
                group (<code>8-4-2-1</code>), <code>1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11</code>. Because raw 32- or
                64-bit binary strings are unreadable to humans, engineers group bits into <strong>4-bit nibbles</strong>{' '}
                and write each nibble as one <strong>hexadecimal</strong> digit (<code>0–9, A–F</code>, where{' '}
                <code>A=10, B=11, ..., F=15</code>): for example, <code>1011₂ = 0xB</code>, and the 8-bit byte{' '}
                <code>1111 1011₂ = 0xFB</code> (<code>15×16 + 11 = 251</code> unsigned, or <code>−5</code> signed). In
                any bitfield, <strong>MSB</strong> denotes the <em>Most Significant Bit</em> (leftmost, highest weight)
                and <strong>LSB</strong> denotes the <em>Least Significant Bit</em> (rightmost units bit, weight{' '}
                <MathFormula tex="2^0 = 1" />).
              </p>
              <p>
                <strong>Worked 4-bit &amp; 8-bit hand calculations:</strong> Let’s trace <code>5 + (−5)</code> by hand
                in 4-bit Two’s Complement: start with <code>+5 = 0101₂</code>, flip all bits (<code>1010₂</code>), and
                add <code>1</code> to get <code>1011₂</code> (<code>−8 + 0 + 2 + 1 = −5</code>). Adding{' '}
                <code>0101 + 1011</code> column by column from right to left yields <code>10000₂</code>; dropping the
                5th carry-out bit leaves <code>0000₂ = 0</code>! In 8-bit signed arithmetic (weights{' '}
                <code>−128, +64, +32, +16, +8, +4, +2, +1</code>), <code>−5</code> is{' '}
                <code>1111 1011₂ = 0xFB</code> (<code>−128 + 64 + 32 + 16 + 8 + 2 + 1 = −5</code>).
              </p>
              <p>
                <strong>How Two’s Complement works mathematically:</strong> For an <MathFormula tex="N" />-bit
                signed integer <MathFormula tex="b_{N-1} b_{N-2} \dots b_0" />, every bit carries its normal
                power-of-two weight <em>except</em> the Most Significant Bit (MSB), which carries a{' '}
                <strong>negative weight</strong>:
              </p>
              <MathFormula
                display
                tex="\text{value} = -b_{N-1} \cdot 2^{N-1} + \sum_{i=0}^{N-2} b_i \cdot 2^i"
              />
              <p>
                Notice why <strong>flip bits + 1</strong> negates any number <MathFormula tex="x" />: flipping
                every bit computes <MathFormula tex="(2^N - 1) - x" />, so adding 1 yields{' '}
                <MathFormula tex="2^N - x \equiv -x \pmod{2^N}" />! Because fixed-width registers naturally
                compute modulo <MathFormula tex="2^N" /> (dropping the carry-out of bit <MathFormula tex="N-1" />
                ), the exact same unsigned binary adder produces the right bit pattern for both signed and
                unsigned addition and subtraction.
              </p>
              <Callout kind="pitfall" title="Production Bugs Born Directly From Asymmetric Two’s Complement">
                <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                  <li>
                    <strong><code>INT_MIN / -1</code> crashes with <code>SIGFPE</code>:</strong> Dividing{' '}
                    <code>-2,147,483,648</code> by <code>-1</code> mathematically produces{' '}
                    <code>+2,147,483,648</code>, which does not fit in a signed 32-bit integer (max{' '}
                    <code>+2,147,483,647</code>). On x86-64, the hardware <code>IDIV</code> instruction raises a{' '}
                    <code>#DE</code> (Divide Error) exception, which Linux turns into <code>SIGFPE</code> (Signal
                    Floating-Point Exception — reused historically for integer arithmetic faults) and kills the process!
                  </li>
                  <li>
                    <strong><code>abs(INT_MIN)</code> stays negative (or triggers C UB):</strong> In Java,{' '}
                    <code>Math.abs(Integer.MIN_VALUE) == Integer.MIN_VALUE</code> (a negative number!), which
                    breaks hash-bucket indexing like <code>Math.abs(key.hashCode()) % numPartitions</code>! In
                    C/C++, signed overflow is <strong>Undefined Behavior (UB)</strong>, allowing compilers to optimize
                    away overflow checks like <code>if (x + 1 &lt; x)</code>.
                  </li>
                  <li>
                    <strong>Ariane 5 Flight 501 (1996):</strong> Converting a 64-bit floating-point horizontal
                    velocity into a 16-bit signed Two’s Complement integer (<code>[-32768, +32767]</code>)
                    overflowed the guidance computer 37 seconds after launch, triggering self-destruction.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Digital Design and Computer Architecture',
              authors: 'Sarah L. Harris & David Money Harris',
              venue: 'Morgan Kaufmann',
              year: 2012,
              note: 'Chapter 1: Binary/hexadecimal representations and Two’s Complement arithmetic.',
            },
            {
              label: 'Computer Organization and Design: The Hardware/Software Interface',
              authors: 'David A. Patterson & John L. Hennessy',
              venue: 'Morgan Kaufmann',
              note: 'Chapter 3: Signed integer arithmetic, overflow detection, and ALU design.',
            },
          ],
        },
        {
          id: 'ieee-754-floating-point',
          title: 'IEEE 754 Floating-Point: Bitfields, Special Values & Precision Traps',
          subtitle:
            'Real numbers trade uniform spacing for huge dynamic range — click any bitfield below to decode −6.25 in FP32 and FP64.',
          tag: 'Floating-Point',
          fragments: 2,
          takeaway:
            'IEEE 754 stores (−1)^S × (1.M) × 2^(E−bias): binary fractions cannot represent 0.1 exactly and ULP gaps grow with magnitude, so financial/payment ledgers use fixed-point integers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Ieee754Explorer />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Special Bit Encodings
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <code>E = 0, M = 0</code> → <strong>±0</strong>;{' '}
                      <code>E = 0, M ≠ 0</code> → <strong>Subnormals</strong> (gradual underflow);{' '}
                      <code>E = all 1s, M = 0</code> → <strong>±Inf</strong>;{' '}
                      <code>E = all 1s, M ≠ 0</code> → <strong>NaN</strong> (<code>NaN !== NaN</code>).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why <code>0.1 + 0.2 !== 0.3</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Just as <code>1/3 = 0.333…</code> repeats in base 10, <code>1/10 = 0.000110011…₂</code>{' '}
                      repeats forever in base 2. Truncating to 53 bits leaves tiny rounding error:{' '}
                      <code>0.1 + 0.2 = 0.30000000000000004</code>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Cancellation &amp; Fixed-Point Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Subtracting two huge nearly equal floats wipes out leading digits (
                      <strong>Catastrophic Cancellation</strong>). Payment &amp; HFT engines never store prices
                      in floats — they use <strong>fixed-point <code>int64</code></strong> (cents or ticks)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'IEEE 754',
            'FP32',
            'FP64',
            'biased exponent',
            'mantissa',
            'subnormal',
            'NaN',
            'ULP',
            'catastrophic cancellation',
            'fixed-point arithmetic',
          ],
          notes: (
            <>
              <p>
                Computers approximate real numbers using binary scientific notation defined by{' '}
                <strong>IEEE Std 754</strong>. For a <strong>normal</strong> FP32 number (where{' '}
                <MathFormula tex="1 \le E \le 254" />), the decoded value is:
              </p>
              <MathFormula display tex="v = (-1)^S \times \left(1 + \frac{M}{2^{23}}\right) \times 2^{E - 127}" />
              <p>
                <strong>Step-by-step encoding of <code>-6.25</code> in FP32:</strong>
              </p>
              <ol>
                <li>
                  <strong>Sign:</strong> Negative ⇒ <code>S = 1</code>.
                </li>
                <li>
                  <strong>Binary magnitude:</strong>{' '}
                  <code>6.25 = 4 + 2 + 1/4 = 110.01₂</code>. Normalize so one non-zero bit sits left of the
                  binary point: <code>1.1001₂ × 2²</code>.
                </li>
                <li>
                  <strong>Biased Exponent:</strong> Add bias <code>127</code> to exponent <code>2</code>:{' '}
                  <code>E = 129 = 10000001₂</code>.
                </li>
                <li>
                  <strong>Mantissa (drop the implicit leading <code>1.</code>):</strong>{' '}
                  <code>M = 1001 0000 0000 0000 0000 000₂</code>. Concatenating <code>S | E | M</code> produces{' '}
                  <code>1100 0000 1100 1000 0000 0000 0000 0000₂ = 0xC0C80000</code>.
                </li>
              </ol>
              <Callout kind="invariant" title="Floating-Point Spacing (ULP) Scales With Magnitude">
                Between <MathFormula tex="2^e" /> and <MathFormula tex="2^{e+1}" />, FP32 packs exactly{' '}
                <MathFormula tex="2^{23}" /> evenly spaced numbers, so the gap between neighbors — 1{' '}
                <strong>ULP</strong> (Unit in the Last Place) — is <MathFormula tex="2^{e-23}" />. For{' '}
                <strong>FP64</strong> (52 fraction bits + 1 implicit bit = 53 bits), 1 ULP reaches <code>1.0</code>{' '}
                at <MathFormula tex="2^{52}" /> and <code>2.0</code> at <MathFormula tex="2^{53}" /> — which is
                why JavaScript’s <code>Number.MAX_SAFE_INTEGER</code> is <MathFormula tex="2^{53} - 1" />!
              </Callout>
              <Callout kind="production" title="HFT, Payments & Scientific Computing Pitfalls">
                <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                  <li>
                    <strong>Financial &amp; HFT fixed-point rule:</strong> Stripe, exchange matching engines
                    (<strong>HFT</strong> = High-Frequency Trading), and accounting ledgers store money as integer
                    minor units (e.g., USD cents or scaled <code>int64</code> nanodollars / ticks) or IEEE 754
                    decimal types — never binary <code>float</code>/<code>double</code> — so addition is exact and
                    associative.
                  </li>
                  <li>
                    <strong>Catastrophic Cancellation &amp; Non-Associativity:</strong> In floating-point math,{' '}
                    <code>(a + b) + c !== a + (b + c)</code>! Summing millions of small values into a large
                    running total loses precision (fixed by <strong>Kahan summation</strong> or pairwise
                    summation), and subtracting nearly equal values like{' '}
                    <MathFormula tex="b - \sqrt{b^2 - 4ac}" /> destroys significant digits unless algebraically
                    rearranged.
                  </li>
                  <li>
                    <strong>Subnormal performance cliff:</strong> When magnitudes drop below{' '}
                    <MathFormula tex="2^{-126}" /> (FP32), IEEE 754 switches to <em>subnormal</em> encoding (
                    <code>E = 0</code>, leading bit becomes <code>0.</code> instead of <code>1.</code>). On many
                    x86 CPUs, subnormal operations trigger microcode assists costing 100+ cycles unless audio/ML
                    kernels enable <code>FTZ/DAZ</code> (Flush-to-Zero / Denormals-Are-Zero).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'IEEE Standard for Floating-Point Arithmetic (IEEE Std 754-2019)',
              authors: 'IEEE Computer Society',
              year: 2019,
              note: 'Canonical specification of FP32, FP64, rounding modes, subnormals, ±Inf, and NaN.',
            },
            {
              label: 'What Every Computer Scientist Should Know About Floating-Point Arithmetic',
              authors: 'David Goldberg',
              venue: 'ACM Computing Surveys, Vol. 23, No. 1',
              year: 1991,
              note: 'Landmark reference on ULP error analysis, catastrophic cancellation, and guard digits.',
            },
          ],
        },
        {
          id: 'twos-complement-fp32-derivation',
          title: 'Worked Derivation & Reference Matrix: Two’s Complement, Overflow & FP64→FP8',
          subtitle:
            'Step through small-number binary conversions, sign-extension, and FP32 encoding, then keep the full precision spectrum (FP64 to FP8) on one Reference Mode sheet.',
          tag: 'Derivation & Reference Matrix',
          takeaway:
            'Sign-extension copies the MSB to preserve Two’s Complement value; signed overflow occurs iff carry-in ≠ carry-out at the MSB; modern AI trades mantissa bits (BF16/FP8) while keeping exponent range.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Step-by-Step Binary, Two’s Complement, Sign Extension & IEEE 754 FP32"
                steps={[
                  {
                    label: 'Encode −5 in 4-bit Two’s Complement and sign-extend to 8-bit',
                    tex: '+5 = 0101_2 \\xrightarrow{\\text{flip}} 1010_2 \\xrightarrow{+1} 1011_2 = -5 \\quad\\xrightarrow{\\text{sext}_{4\\to 8}}\\; \\mathbf{1111}\\,1011_2 = \\text{0xFB}',
                    note: 'Sign-extension replicates the MSB (1) into all new upper bits: −128 + 64 + 32 + 16 + 8 + 0 + 2 + 1 = −5! Zero-extension (0000_1011₂ = +11) is ONLY for unsigned integers.',
                  },
                  {
                    label: 'Detect Signed Overflow (V flag) on 4-bit addition 5 + 4',
                    tex: '0101_2 (+5) + 0100_2 (+4) = 1001_2 (-7), \\quad C_{N-1}=1, \\; C_N=0 \\implies V = C_{N-1}\\oplus C_N = 1',
                    note: 'Carry into the sign bit (1) differs from carry out of the sign bit (0): two positives produced a negative bit pattern (−7), raising Signed Overflow V=1! By contrast, 5 + (−5) has C_{N-1}=1 and C_N=1 → V=0 (valid zero).',
                  },
                  {
                    label: 'Normalize −6.25 into binary scientific notation and bias the FP32 exponent',
                    tex: '-6.25 = -(4 + 2 + \\tfrac{1}{4}) = -110.01_2 = -1.1001_2 \\times 2^2 \\implies S=1,\\; E = 2 + 127 = 129 = 10000001_2',
                    note: 'Dropping the implicit leading "1." leaves fraction M = 1001000...0₂ (23 bits). Packing S|E|M yields 1100_0000_1100_1000_0000_0000_0000_0000₂ = 0xC0C80000.',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem', overflowX: 'auto' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Reference Mode Matrix: Precision Formats Across Systems &amp; AI Silicon (Ch. 9 &amp; Ch. 12 Preview)
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.74rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Format</th>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Layout (S | E | M)</th>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Bias</th>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Max Finite / Precision</th>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Primary Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem', fontWeight: 700, color: 'var(--accent)' }}>FP64</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>64b: 1 | 11 | 52</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>1023</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>~1.8×10³⁰⁸ · ~16 dec</td>
                      <td style={{ padding: '0.26rem 0.4rem' }}>HPC physics, PDE solvers, JS Number</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem', fontWeight: 700, color: 'var(--ok)' }}>FP32</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>32b: 1 | 8 | 23</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>127</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>~3.4×10³⁸ · ~7.2 dec</td>
                      <td style={{ padding: '0.26rem 0.4rem' }}>Graphics, audio, ML optimizer state</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem', fontWeight: 700, color: 'var(--teal)' }}>FP16</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>16b: 1 | 5 | 10</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>15</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>65,504 · ~3.3 dec</td>
                      <td style={{ padding: '0.26rem 0.4rem' }}>Inference; training needs loss-scaling</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem', fontWeight: 700, color: 'var(--purple)' }}>BF16</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>16b: 1 | 8 | 7</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>127</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>~3.4×10³⁸ · ~2.4 dec</td>
                      <td style={{ padding: '0.26rem 0.4rem' }}>LLM training (FP32 range, cheap drop-in)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem', fontWeight: 700, color: 'var(--warn)' }}>FP8 (E4M3 / E5M2)</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>8b: 1|4|3 or 1|5|2</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>7 / 15</td>
                      <td className="mono" style={{ padding: '0.26rem 0.4rem' }}>448 / 57,344 · ~1 dec</td>
                      <td style={{ padding: '0.26rem 0.4rem' }}>Hopper/Blackwell Tensor Cores + scaling</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          terms: ['sign-extension', 'signed overflow', 'FP16', 'BF16', 'FP8', 'IEEE 754'],
          notes: (
            <>
              <p>
                Notice two essential integer rules that trip up systems engineers even in high-level languages:
              </p>
              <ul>
                <li>
                  <strong>Sign-Extension vs. Zero-Extension:</strong> Widening a signed <code>int8_t (-5 = 0xFB)</code>{' '}
                  to <code>int32_t</code> copies the sign bit (<code>MSB = 1</code>) across the upper 24 bits (
                  <code>0xFFFFFFFB</code>), preserving <code>-5</code>. Widening an unsigned <code>uint8_t (251)</code>{' '}
                  fills upper bits with <code>0</code> (<code>0x000000FB</code>). Mixing signed and unsigned types in C
                  promotion rules silently flips negative numbers into huge positive integers!
                </li>
                <li>
                  <strong>Why Hardware Tests <MathFormula tex="V = C_{N-1} \oplus C_N" /> for Signed Overflow:</strong>{' '}
                  Unsigned overflow simply checks carry-out <MathFormula tex="C_N = 1" /> (e.g., <code>255 + 1</code>{' '}
                  wraps to <code>0</code>). Signed overflow occurs if and only if adding two same-sign numbers produces
                  the opposite sign — which equals <code>carry-into-MSB XOR carry-out-of-MSB</code>.
                </li>
              </ul>
              <Callout kind="production" title="Why Brain Float (BF16) and FP8 Transformed AI Hardware (Ch. 9 & 12)">
                IEEE <code>FP16</code> has only 5 exponent bits (max <code>65,504</code>), so gradients underflow or
                overflow during neural-network training. Google Brain’s <strong>BF16</strong> keeps FP32’s full{' '}
                <strong>8-bit exponent</strong> while trimming mantissa bits to 7 — making{' '}
                <code>FP32 → BF16</code> conversion a trivial truncation (plus rounding) and shrinking multiplier area by
                ~4×! Modern GPUs (NVIDIA Hopper/Blackwell) push further to <strong>FP8</strong> (<code>E4M3</code> for
                weights/activations, <code>E5M2</code> for wider-range gradients) and 4-bit microscaled formats (Ch. 2 &amp; 12).
              </Callout>
            </>
          ),
        },
        {
          id: 'transistors-and-boolean-gates',
          title: 'Transistors → Boolean Logic Gates (NAND / NOR Universality)',
          subtitle:
            'Every CPU operation reduces to billions of microscopic voltage-controlled switches wired into simple truth-table gates.',
          tag: 'Switch Physics',
          fragments: 1,
          takeaway:
            'CMOS pairs complementary pMOS (pull-up) and nMOS (pull-down) switches so steady gates draw near-zero static current — and NAND (or NOR) alone is functionally complete to build any CPU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CmosAndGatesSvg />

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. CMOS Complementary Switches (0 V vs. V_DD)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Digital circuits represent <code>0</code> as ground (<code>0 V</code>) and <code>1</code> as
                      supply voltage (<code>V_DD ≈ 0.8–1.0 V</code>). In <strong>CMOS</strong>, whenever the top
                      pMOS pull-up path closes, the bottom nMOS pull-down path opens — so power is burned mainly
                      while <em>switching</em>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Silicon Loves <code>NAND</code> &amp; <code>NOR</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because CMOS networks naturally invert voltage, a <code>NAND</code> gate needs just{' '}
                      <strong>4 transistors</strong> whereas an <code>AND</code> gate needs <strong>6</strong>{' '}
                      (<code>NAND + NOT</code>). Better yet, <code>NAND</code> (or <code>NOR</code>) alone is{' '}
                      <strong>universal</strong>: it synthesizes <code>NOT</code>, <code>AND</code>,{' '}
                      <code>OR</code>, <code>XOR</code>, and every ALU!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['CMOS', 'transistor', 'NAND gate', 'functional completeness'],
          notes: (
            <>
              <p>
                A modern server processor packs <strong>tens of billions of MOSFET transistors</strong> (
                <em>Metal-Oxide-Semiconductor Field-Effect Transistors</em>) onto a fingernail-sized silicon die,
                wired into <strong>CMOS</strong> (<em>Complementary Metal-Oxide-Semiconductor</em>) logic gates. You
                do not need semiconductor physics to master computer architecture — treat each transistor as an
                electronically controlled switch between supply voltage (<code>V_DD</code>, logic <code>1</code>) and
                ground (<code>GND</code>, logic <code>0</code>):
              </p>
              <ul>
                <li>
                  <strong>nMOS (n-type MOS) transistor:</strong> Acts like a closed wire to <code>GND</code> (logic{' '}
                  <code>0</code>) when its gate input is <code>1</code> (HIGH), and open when <code>0</code>.
                </li>
                <li>
                  <strong>pMOS (p-type MOS) transistor:</strong> Opposite polarity — acts like a closed wire to{' '}
                  <code>V_DD</code> (logic <code>1</code>) when its gate input is <code>0</code> (LOW), and open
                  when <code>1</code>.
                </li>
              </ul>
              <p>
                <strong>Proof of <code>NAND</code> universality via De Morgan’s Laws:</strong>
              </p>
              <MathFormula
                display
                tex="\neg A = \text{NAND}(A, A), \quad A \cdot B = \neg(\text{NAND}(A, B)), \quad A + B = \neg(\neg A \cdot \neg B) = \text{NAND}(\neg A, \neg B)"
              />
              <Callout kind="invariant" title="Bridge to the Power Wall (Topic 1.2)">
                Because a steady CMOS gate never connects <code>V_DD</code> directly to <code>GND</code>, static
                current is tiny (leakage only). Energy is spent charging and discharging tiny wire capacitances{' '}
                <MathFormula tex="C" /> every time a gate flips <MathFormula tex="0 \leftrightarrow 1" />, giving
                rise to the dynamic power equation <MathFormula tex="P_{\text{dyn}} = \alpha C V^2 f" /> that
                defines the modern CPU Power Wall in Topic 1.2!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Digital Design and Computer Architecture',
              authors: 'Sarah L. Harris & David Money Harris',
              venue: 'Morgan Kaufmann',
              year: 2012,
              note: 'Chapter 1.7–2.2: CMOS transistor physics, Boolean algebra, and NAND/NOR universality.',
            },
          ],
        },
        {
          id: 'combinational-circuits-alu',
          title: 'Combinational Circuits: MUX, Adders (Ripple vs. CLA) & the ALU',
          subtitle:
            'Wire logic gates together without feedback loops and you get stateless circuits that compute math and selection in one propagation wave.',
          tag: 'Combinational Logic',
          fragments: 2,
          takeaway:
            'Combinational circuits have no memory (output = f(current inputs) after propagation delay t_pd): MUXes select operations while Carry-Lookahead cuts 64-bit addition from O(N) to O(log N) gate delays.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FullAdderAndAluSvg />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Multiplexer (<code>MUX</code>) = Hardware <code>switch</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <code>2ᵏ-to-1</code> <strong>MUX</strong> routes one of <code>2ᵏ</code> data inputs to
                      its output using <code>k</code> select bits. Inside the ALU, <code>ALUOp</code> selects
                      whether <code>AND</code>, <code>OR</code>, <code>ADD</code>, or <code>SUB</code> drives
                      the output bus.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Ripple-Carry Adder: Slow <code>O(N)</code> Wave
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Chaining 64 Full Adders end-to-end forces bit 63 to wait for the carry bit to{' '}
                      <strong>ripple</strong> through all 63 earlier stages — <code>64 × t_carry</code> is far
                      too slow for a 4 GHz clock!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Carry-Lookahead (CLA): Fast <code>O(log N)</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every bit immediately tells us if it <strong>Generates</strong> a carry (
                      <code>Gᵢ = Aᵢ·Bᵢ</code>) or <strong>Propagates</strong> one (<code>Pᵢ = Aᵢ⊕Bᵢ</code>).
                      Prefix trees compute all 64 carries in <strong><code>O(log N)</code></strong> gate levels!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'combinational logic',
            'propagation delay',
            'multiplexer (MUX)',
            'Full Adder',
            'Ripple-Carry Adder',
            'Carry-Lookahead Adder',
            'ALU',
          ],
          notes: (
            <>
              <p>
                A circuit is <strong>combinational</strong> if it contains zero feedback loops and zero storage
                elements: wait one worst-case <strong>propagation delay</strong>{' '}
                <MathFormula tex="t_{\text{pd}}" /> after changing the inputs, and the output is guaranteed to
                equal a pure mathematical function <MathFormula tex="Y = f(\text{inputs})" />. Combining a{' '}
                <strong>Full Adder</strong> (which adds two operand bits plus carry-in) with bitwise{' '}
                <code>AND</code>/<code>OR</code> units and an output <code>MUX</code> (multiplexer) yields the core{' '}
                <strong>ALU</strong> (<em>Arithmetic Logic Unit</em>).
              </p>
              <p>
                <strong>How a Carry-Lookahead Adder (CLA) breaks the <code>O(N)</code> carry chain:</strong>{' '}
                Define two signals at every bit position <MathFormula tex="i" /> (which depend ONLY on inputs{' '}
                <MathFormula tex="A_i, B_i" /> and compute in 1 gate delay in parallel across all 64 bits):
              </p>
              <MathFormula
                display
                tex="G_i = A_i \cdot B_i \quad (\text{Generate}), \qquad P_i = A_i \oplus B_i \quad (\text{Propagate}), \qquad C_{i+1} = G_i + P_i \cdot C_i"
              />
              <p>
                Unrolling the recurrence lets hardware compute carries ahead of time without waiting for earlier
                adders to finish:
              </p>
              <MathFormula display tex="C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0" />
              <Callout kind="production" title="Real 64-Bit Silicon: Parallel-Prefix Adders (Kogge–Stone & Brent–Kung)">
                Unrolling CLA flat across 64 bits would require gates with 64 inputs (physically impractical due
                to capacitance). Modern x86-64 and ARM64 ALUs instead combine <MathFormula tex="(G, P)" /> pairs
                in a <strong>logarithmic parallel-prefix tree</strong> (such as Kogge–Stone or Han–Carlson
                adders), completing a 64-bit integer addition in roughly <strong>6–8 gate levels</strong> — fast
                enough to finish inside a single <code>~0.25 ns</code> clock tick at 4 GHz!
              </Callout>
              <Callout kind="invariant" title="Free Subtraction & Status Flags (Z, N, V) Inside the Adder">
                Notice in the ALU diagram that <code>A − B</code> does not need a subtractor unit! Setting a
                1-bit <code>Sub</code> control signal (<code>ALUOp[0]</code>) XORs every bit of <code>B</code>{' '}
                with <code>1</code> (flipping all bits to <code>~B</code>) and feeds <code>C_in = 1</code>{' '}
                into bit 0 — computing <code>A + (~B) + 1</code> in the exact same adder! Along with{' '}
                <code>Y</code>, the ALU emits status flags: <code>Z</code> (Zero, all result bits are 0),{' '}
                <code>N</code> (Negative, sign MSB = 1), and <code>V</code> (Signed Overflow,{' '}
                <MathFormula tex="C_{N-1} \oplus C_N" />).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Digital Design and Computer Architecture',
              authors: 'Sarah L. Harris & David Money Harris',
              venue: 'Morgan Kaufmann',
              year: 2012,
              note: 'Chapter 2 & 5.2: Combinational building blocks, MUXes, Ripple-Carry, Carry-Lookahead, and ALU construction.',
            },
          ],
        },
        {
          id: 'data-rep-concept-check',
          title: 'Quick Check: The IEEE 754 Precision Cliff',
          subtitle:
            'Apply IEEE 754 mantissa precision rules to diagnose a classic production telemetry freeze.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-traffic microservice counts total HTTP requests in a 32-bit IEEE 754 float (count += 1.0f) instead of a 64-bit integer. Traffic continues arriving at 10,000 req/s, yet once the counter reaches 16,777,216.0f (2²⁴), the metric freezes permanently at 16,777,216."
              prompt="Why did incrementing count by +1.0f stop advancing at exactly 2²⁴ = 16,777,216?"
              options={[
                {
                  id: 'a',
                  label: '16,777,216 is the maximum finite value of FP32, so +1.0f saturates cleanly at the exponent ceiling',
                  detail: 'FP32 max finite value is actually ~3.4 × 10³⁸ (exponent E = 254), not 2²⁴',
                },
                {
                  id: 'b',
                  label: 'Adding 1.0f flips the sign bit via Two’s Complement overflow and cancels out on every request',
                  detail: 'IEEE 754 uses an explicit sign bit, not Two’s Complement wraparound',
                },
                {
                  id: 'c',
                  label: 'At 2²⁴, FP32’s 24-bit significand makes 1 ULP = 2.0, so round-to-nearest-even snaps +1.0f back down',
                  detail: 'Gap between representable FP32 numbers is 2^(e−23) = 2^(24−23) = 2.0; odd integers above 2²⁴ cannot be represented',
                },
                {
                  id: 'd',
                  label: 'The counter crossed into the Subnormal exponent range and was flushed to zero by the CPU FPU',
                  detail: 'Subnormals occur near 0 (~10⁻³⁸), not at large positive integers',
                },
              ]}
              correctId="c"
              explanation="FP32 stores 23 explicit mantissa bits plus 1 implicit leading bit = 24 bits of precision. Between 2²⁴ and 2²⁵, adjacent representable FP32 values are spaced by 2^(24−23) = 2.0 (16,777,216 → 16,777,218 → ...). Adding 1.0f produces 16,777,217, which is an exact tie between two representable floats; IEEE 754 round-to-nearest-even picks the even LSB (16,777,216) every single time! Always use 64-bit integers for counters and fixed-point integers for money."
            />
          ),
          terms: ['IEEE 754', 'FP32', 'mantissa', 'ULP'],
          notes: (
            <p>
              This exact bug has bitten real-world game engines (frame-time accumulators in <code>float</code>{' '}
              losing sub-millisecond jitter after hours of uptime), Prometheus/OpenTelemetry metrics stored in
              32-bit floats, and JavaScript apps storing 64-bit database snowflake IDs in IEEE 754 FP64{' '}
              <code>Number</code> (which silently rounds IDs past <MathFormula tex="2^{53} = 9,007,199,254,740,992" />
              !).
            </p>
          ),
        },
      ],
    },
    {
      id: 'sequential-logic-and-clocking',
      number: '1.0.2',
      title: 'Sequential Logic, Clocking Discipline & The Critical Path',
      depth: 'mechanism',
      summary:
        'See how feedback latches evolve into rising-edge D-Flip-Flops and multi-ported Register Files, prove how setup/hold times and the longest combinational path cap GHz clock frequency, and assemble the full datapath bridging directly into Chapter 1.1.',
      prerequisites: [
        'Section 1.0.1 (Gates, MUX, Adder/ALU, Propagation Delay)',
      ],
      terms: [
        'sequential logic',
        'bistable feedback',
        'D-Latch',
        'D-Flip-Flop',
        'rising clock edge',
        'Register File',
        '6T SRAM',
        'clock period',
        't_clk-to-Q',
        'setup time',
        'hold time',
        'critical path',
        'timing slack',
        'clock skew',
        'datapath',
      ],
      slides: [
        {
          id: 'sequential-latches-and-flip-flops',
          title: 'Sequential Logic: Latches, D-Flip-Flops & Registers',
          subtitle:
            'Combinational gates forget the instant inputs change — adding a controlled feedback airlock lets hardware remember bits cleanly across clock cycles.',
          tag: 'State Elements',
          fragments: 2,
          takeaway:
            'A rising-edge D-Flip-Flop pairs two opposite-clocked latches like an airlock so Q captures D strictly at the rising clock edge (↑), ignoring all mid-cycle combinational glitches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LatchToDffSvg />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Feedback Creates Memory
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Wire two inverters head-to-tail (<code>Q → ¬Q → Q</code>) and the loop holds{' '}
                      <code>0</code> or <code>1</code> indefinitely while powered. Adding write switches forms a{' '}
                      <strong>Latch</strong>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Rising-Edge D-Flip-Flop (D-FF)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Placing a <strong>Master</strong> latch (open on <code>CLK=0</code>) before a{' '}
                      <strong>Slave</strong> latch (open on <code>CLK=1</code>) seals the loop: <code>D</code>{' '}
                      is sampled <em>only</em> at the instant <code>CLK</code> rises <code>0 → 1</code>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. N-Bit CPU Register
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A 64-bit register (<code>PC</code>, <code>R1</code>, <code>IR</code>) is simply{' '}
                      <strong>64 D-Flip-Flops in parallel</strong> sharing one clock wire and one{' '}
                      <code>WriteEnable</code> control line — updating all 64 bits atomically on <code>↑</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['sequential logic', 'bistable feedback', 'D-Latch', 'D-Flip-Flop', 'rising clock edge'],
          notes: (
            <>
              <p>
                <strong>Combinational logic</strong> computes functions of <em>current</em> inputs;{' '}
                <strong>sequential logic</strong> computes functions of <em>current inputs plus stored past
                state</em>. Without sequential elements, a CPU could never remember the Program Counter (
                <code>PC</code>) or loop counter <code>i</code> from one step to the next.
              </p>
              <p>
                <strong>The Airlock Analogy for a Master–Slave D-Flip-Flop:</strong> Think of a spacecraft
                airlock with an outer door (Master latch) and an inner door (Slave latch) that are{' '}
                <em>never open at the same time</em>:
              </p>
              <ul>
                <li>
                  While <code>CLK = 0</code>: Master is open (tracking incoming <code>D</code>), while Slave is
                  shut (holding the previous cycle’s <code>Q</code> steady).
                </li>
                <li>
                  At the instant <code>CLK</code> rises (<code>0 → 1</code>): Master slams shut (freezing the
                  exact value of <code>D</code> at that edge) and Slave opens, publishing that frozen snapshot to{' '}
                  <code>Q</code> for the entire upcoming cycle!
                </li>
              </ul>
              <Callout kind="pitfall" title="Metastability at Asynchronous Boundaries">
                What if an external signal (a keyboard press, PCIe packet, or another clock domain) flips right
                on top of the rising clock edge? The bistable feedback loop can stall halfway between{' '}
                <code>0 V</code> and <code>V_DD</code> — a quantum/thermal razor’s edge called{' '}
                <strong>metastability</strong> — before randomly collapsing to <code>0</code> or <code>1</code>{' '}
                too late for downstream logic. Hardware designers pass every asynchronous input through a{' '}
                <strong>2-stage flip-flop synchronizer</strong> to drive metastability probability below once in
                the age of the universe!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Digital Design and Computer Architecture',
              authors: 'Sarah L. Harris & David Money Harris',
              venue: 'Morgan Kaufmann',
              year: 2012,
              note: 'Chapter 3.2–3.5: SR latches, D latches, edge-triggered D flip-flops, registers, and metastability.',
            },
          ],
        },
        {
          id: 'register-file-and-sram-arrays',
          title: 'Scaling State: Multi-Ported Register Files & 6T SRAM',
          subtitle:
            'How 1-bit flip-flops scale into a 32-register CPU scratchpad — and why transistor count per bit forces the Register → SRAM → DRAM hierarchy.',
          tag: 'Memory Building Blocks',
          fragments: 1,
          takeaway:
            'Register files trade huge transistor cost (~24+ T/bit) for multi-ported 1-cycle ALU access, whereas on-chip caches use dense 6T SRAM and off-chip main RAM uses 1T1C DRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RegisterFileSramSvg />

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Why Register Files Stay Small (16–32 Slots)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      To execute <code>ADD R3, R1, R2</code> in one cycle, the Register File needs{' '}
                      <strong>two parallel read ports</strong> (huge MUX trees) plus a{' '}
                      <strong>write decoder</strong>. Wire area grows quadratically with port count, keeping
                      architectural register files tiny and blazing fast (~0.3 ns).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. From 24T Flip-Flops → 6T SRAM → 1T1C DRAM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On-chip <strong>L1/L2/L3 caches</strong> (Chapter 6) strip away multi-port flip-flops for
                      compact <strong>6-transistor SRAM</strong> cells (~4× denser). Main RAM drops to{' '}
                      <strong>1 transistor + 1 capacitor (DRAM)</strong> — gigabytes of capacity, at ~100 ns
                      off-chip latency!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Register File', '6T SRAM', 'D-Flip-Flop'],
          notes: (
            <>
              <p>
                Notice how cleanly this explains the mystery every programmer wonders about: <em>why do CPUs have
                only 16–32 general-purpose registers, megabytes of SRAM cache, and gigabytes of DRAM?</em> It is
                purely transistor budget, port complexity, and wire length:
              </p>
              <ul>
                <li>
                  <strong>Multi-ported Register File (~24+ transistors/bit + giant MUXes):</strong> Built to read
                  2+ operands and write 1+ result simultaneously every clock tick. In superscalar out-of-order
                  cores (Chapter 5), physical register files have 8+ read ports and 4+ write ports — making them
                  one of the hottest, highest-power structures on the silicon die!
                </li>
                <li>
                  <strong>6T SRAM (6 transistors/bit):</strong> Uses a single bistable 4-transistor inverter pair
                  plus 2 access transistors gated by a shared row <em>Wordline</em> (<strong>SRAM</strong> = Static
                  Random-Access Memory). Because reads sense tiny differential voltage swings across shared bitlines,
                  SRAM packs megabytes on-chip with ~1–15 ns access latency and needs no refresh while powered.
                </li>
                <li>
                  <strong>1T1C DRAM (1 transistor + 1 microscopic capacitor; Dynamic RAM):</strong> Achieves ~10–20×
                  higher density than SRAM, but the capacitor leaks charge in milliseconds (requiring periodic refresh)
                  and sits off-chip over centimeter-long traces (~100 ns latency).
                </li>
              </ul>
              <Callout kind="production" title="Instruction Encoding Also Caps Register Count">
                Naming 1 of 32 registers takes <MathFormula tex="\log_2(32) = 5" /> bits. In a fixed 32-bit
                RISC instruction (<code>ADD rd, rs1, rs2</code>), three register specifiers already consume{' '}
                <code>15 of 32 bits</code> — leaving 17 bits for the opcode and modifiers! Doubling to 64
                architectural registers costs 3 extra bits per 3-operand instruction.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Digital Design and Computer Architecture',
              authors: 'Sarah L. Harris & David Money Harris',
              venue: 'Morgan Kaufmann',
              year: 2012,
              note: 'Chapter 5.5: Memory arrays, register files, SRAM, and DRAM cell structure.',
            },
          ],
        },
        {
          id: 'clocking-setup-hold-critical-path',
          title: 'Clocking Discipline, Setup/Hold Time & The Critical Path',
          subtitle:
            'Every rising clock edge launches a race through combinational gates — the single slowest wire path on the chip dictates maximum GHz.',
          tag: 'Timing & Frequency',
          fragments: 1,
          takeaway:
            'Max CPU frequency is capped by the longest combinational path: t_clk-to-Q + t_comb,max + t_setup ≤ T_clock = 1/f_max — breaking that path with registers is why CPUs pipeline!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CriticalPathTimingSvg />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Setup Constraint → Caps Maximum Clock (GHz)
                    </div>
                    <MathFormula display tex="t_{\text{clk-to-Q}} + t_{\text{comb,max}} + t_{\text{setup}} \le T_{\text{clock}} = \frac{1}{f_{\max}}" />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      The slowest path (<strong>Critical Path</strong>) must settle at Reg 2 at least{' '}
                      <code>t_setup</code> <em>before</em> the next rising edge. Violate it? Slow the clock or
                      split the path with a <strong>pipeline register</strong> (Chapter 3)!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Hold Constraint → Prevents Fast-Path Corruption
                    </div>
                    <MathFormula display tex="t_{\text{clk-to-Q,min}} + t_{\text{comb,min}} \ge t_{\text{hold}}" />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      The <em>fastest</em> path must NOT arrive so quickly that it overwrites Reg 2’s previous
                      input during <code>t_hold</code>. Notice <code>T_clock</code> is absent — a hold violation
                      breaks silicon at <strong>every</strong> frequency!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['clock period', 't_clk-to-Q', 'setup time', 'hold time', 'critical path', 'timing slack'],
          notes: (
            <>
              <p>
                <strong>Synchronous digital design</strong> turns messy analog voltage waves into discrete,
                predictable steps by enforcing two strict timing contracts between every pair of flip-flops:
              </p>
              <ol>
                <li>
                  <strong>Max-Delay (Setup) Constraint:</strong> After Launch edge <MathFormula tex="t = 0" />,
                  Reg 1’s output takes <MathFormula tex="t_{\text{clk-to-Q}}" /> to appear, then ripples through
                  the slowest combinational chain (<MathFormula tex="t_{\text{comb,max}}" />), and must arrive
                  at Reg 2’s <code>D</code> pin at least <MathFormula tex="t_{\text{setup}}" /> before the Capture
                  edge at <MathFormula tex="T_{\text{clock}}" />. The leftover margin{' '}
                  <MathFormula tex="\text{slack} = T_{\text{clock}} - (t_{\text{clk-to-Q}} + t_{\text{comb,max}} + t_{\text{setup}})" />{' '}
                  must be <MathFormula tex="\ge 0" />.
                </li>
                <li>
                  <strong>Min-Delay (Hold) Constraint:</strong> Right after a rising clock edge, Reg 2 needs its
                  old input to stay steady for <MathFormula tex="t_{\text{hold}}" /> while its internal latches
                  close. If Reg 1’s <em>fastest</em> (shortest) wire path propagates in less than{' '}
                  <MathFormula tex="t_{\text{hold}}" />, new data corrupts the old capture — regardless of how
                  slowly you run the clock!
                </li>
              </ol>
              <Callout kind="production" title="Clock Skew, Overclocking & Why CPUs Pipeline">
                <p style={{ margin: '0 0 0.45rem' }}>
                  <strong>Clock skew (<MathFormula tex="t_{\text{skew}}" />):</strong> Because clock wires have
                  physical length, the rising edge does not reach every flip-flop on a 400 mm² chip at the exact
                  same picosecond. Worst-case skew steals directly from your setup budget (reducing{' '}
                  <MathFormula tex="f_{\max}" />) and makes hold violations harder to avoid!
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Why overclockers raise voltage (DVFS):</strong> Raising supply voltage{' '}
                  <MathFormula tex="V_{DD}" /> under <strong>DVFS</strong> (<em>Dynamic Voltage and Frequency
                  Scaling</em>) drives transistors harder, shrinking{' '}
                  <MathFormula tex="t_{\text{comb,max}}" /> so the chip meets setup timing at higher GHz — at the
                  cost of quadratic heat (<MathFormula tex="P \propto V^2 f" />). Architecturally, the only clean
                  way to climb from MHz to 4–5 GHz is to chop one giant critical path into short stages separated
                  by flip-flops: <strong>Pipelining (Chapter 3)</strong>!
                </p>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Digital Design and Computer Architecture',
              authors: 'Sarah L. Harris & David Money Harris',
              venue: 'Morgan Kaufmann',
              year: 2012,
              note: 'Chapter 3.5: Timing of sequential logic — setup time, hold time, critical path, and clock skew.',
            },
          ],
        },
        {
          id: 'end-to-end-datapath-bridge',
          title: 'End-to-End Datapath Bridge: Gates → Stored-Program Execution',
          subtitle:
            'Snap every primitive from Topic 1.0 together and you have built a real processor datapath — ready for Topic 1.1’s Fetch–Decode–Execute loop.',
          tag: 'Architecture Bridge',
          fragments: 2,
          takeaway:
            'Every CPU instruction is a timed wave from sequential state (PC, Registers) through combinational decoders, MUXes, and the ALU — captured back into flip-flops on the next rising clock edge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DatapathBridgeSvg />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Launch (<code>CLK ↑</code>) &amp; Fetch
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On the rising edge, the <strong>PC</strong> flip-flops emit the current instruction address
                      into Instruction Memory (SRAM/RAM), while a dedicated adder computes <code>PC + 4</code> in
                      parallel.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Combinational Wave (Decode → ALU)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instruction bits wire directly into the <strong>Control Decoder</strong> and{' '}
                      <strong>Register File</strong> read ports; operands flow into the{' '}
                      <strong>Combinational ALU</strong> (e.g., <code>R1 + 5</code>) and optional Data Memory.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Capture (Next <code>CLK ↑</code>) → Topic 1.1
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Once the Write-Back <strong>MUX</strong> settles before <code>t_setup</code>, the next
                      rising clock edge atomically latches both the destination register (<code>R2</code>) and
                      new <code>PC</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['datapath', 'Register File', 'ALU', 'multiplexer (MUX)', 'critical path'],
          notes: (
            <>
              <p>
                Pause and appreciate the full abstraction ladder you just climbed from raw electricity to a
                working processor — with zero black boxes left behind:
              </p>
              <ol>
                <li>
                  <strong>Data Encoding (1.0.1):</strong> Program numbers live as Two’s Complement integers and
                  IEEE 754 floats; instructions live as fixed-width bitfields.
                </li>
                <li>
                  <strong>Transistors → Gates → Combinational Units (1.0.1):</strong> CMOS switches form{' '}
                  <code>NAND</code> gates, which build <code>MUX</code> selectors, decoders, and parallel-prefix
                  ALUs.
                </li>
                <li>
                  <strong>Feedback → D-Flip-Flops → Synchronous Datapath (1.0.2):</strong> Edge-triggered
                  flip-flops build <code>PC</code> and the multi-ported Register File, locking the entire
                  combinational wave to a deterministic clock period <MathFormula tex="T_{\text{clock}}" />.
                </li>
              </ol>
              <Callout kind="invariant" title="Why Single-Cycle Datapaths Set Up Topic 1.1, Chapter 2 & Chapter 3">
                In the simple single-cycle datapath above, a <code>LOAD</code> instruction must travel through{' '}
                <em>all five blocks</em> (<code>PC → InstrMem → RegFile → ALU → DataMem → WB MUX</code>) inside a
                single clock period <MathFormula tex="T_{\text{clock}}" />! Even a fast <code>ADD</code> has to
                wait for that worst-case <code>LOAD</code> critical path. In <strong>Topic 1.1</strong>, we
                elevate this hardware into the stored-program Fetch–Decode–Execute model; in{' '}
                <strong>Chapter 2</strong>, we unpack arithmetic hardware and microcoded control; and in{' '}
                <strong>Chapter 3</strong>, we insert pipeline flip-flops between every stage to multiply clock
                speed by 5×–15×!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Digital Design and Computer Architecture',
              authors: 'Sarah L. Harris & David Money Harris',
              venue: 'Morgan Kaufmann',
              year: 2012,
              note: 'Chapter 7.3: Single-cycle processor datapath uniting PC, memory, register file, ALU, and control.',
            },
            {
              label: 'Computer Organization and Design: The Hardware/Software Interface',
              authors: 'David A. Patterson & John L. Hennessy',
              venue: 'Morgan Kaufmann',
              note: 'Chapter 4.1–4.4: Building a single-cycle datapath and analyzing its critical path.',
            },
          ],
        },
        {
          id: 'critical-path-mechanism-check',
          title: 'Quick Check: Critical Path & Maximum Clock Frequency',
          subtitle:
            'Calculate the maximum safe clock frequency of a register-to-register stage — and predict what happens when you pipeline it.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A synchronous datapath connects Reg 1 to Reg 2 through two parallel combinational paths: Path A (bitwise AND + MUX) takes 130 ps, and Path B (64-bit ADD + MUX) takes 330 ps. Each flip-flop has t_clk-to-Q = 40 ps, t_setup = 30 ps, and t_hold = 20 ps (ignore clock skew)."
              prompt="What is the maximum safe clock frequency f_max, and what happens to f_max if we split Path B exactly in half (165 ps + 165 ps) with a pipeline flip-flop?"
              options={[
                {
                  id: 'a',
                  label: 'f_max = 5.00 GHz (T_clock = 200 ps via Path A); pipelining Path B leaves f_max unchanged',
                  detail: 'Uses the faster 130 ps path instead of the worst-case critical path',
                },
                {
                  id: 'b',
                  label: 'f_max = 2.38 GHz (T_clock = 420 ps), because t_hold = 20 ps also adds directly to T_clock',
                  detail: 'Confuses the min-delay hold check with the max-delay clock period budget',
                },
                {
                  id: 'c',
                  label: 'f_max = 2.50 GHz (T_clock = 400 ps); splitting Path B doubles f_max cleanly to 5.00 GHz',
                  detail: 'Forgets that the new pipeline flip-flop adds another t_clk-to-Q + t_setup = 70 ps tax per stage',
                },
                {
                  id: 'd',
                  label: 'f_max = 2.50 GHz (T_clock = 400 ps); splitting Path B lifts f_max to ~4.26 GHz (235 ps)',
                  detail: 'T_clock = 40 + 330 + 30 = 400 ps (2.5 GHz); after splitting: 40 + 165 + 30 = 235 ps (~4.26 GHz)',
                },
              ]}
              correctId="d"
              explanation="The clock period must accommodate the SLOWEST path (Path B = 330 ps): T_clock ≥ t_clk-to-Q + t_comb,max + t_setup = 40 + 330 + 30 = 400 ps → f_max = 1 / 0.40 ns = 2.50 GHz. (Notice t_hold is checked separately against the fastest path: 40 + 130 = 170 ps ≥ 20 ps, which passes easily.) Splitting Path B into two 165 ps stages gives T_clock ≥ 40 + 165 + 30 = 235 ps → f_max ≈ 4.26 GHz — less than 2× because the 70 ps flip-flop overhead does not shrink! That per-stage latch tax is why real CPUs cannot pipeline infinitely deep."
            />
          ),
          terms: ['critical path', 'clock period', 't_clk-to-Q', 'setup time', 'hold time'],
          notes: (
            <>
              <p>
                <strong>Double-check both timing inequalities:</strong>
              </p>
              <ul>
                <li>
                  <strong>Setup (Max-Delay):</strong>{' '}
                  <MathFormula tex="T_{\text{clock}} \ge 40 + 330 + 30 = 400\text{ ps} \implies f_{\max} = \frac{1}{400 \times 10^{-12}\text{ s}} = 2.50\text{ GHz}" />
                  .
                </li>
                <li>
                  <strong>Hold (Min-Delay):</strong>{' '}
                  <MathFormula tex="t_{\text{clk-to-Q}} + t_{\text{comb,min}} = 40 + 130 = 170\text{ ps} \ge 20\text{ ps}" />{' '}
                  (passes with 150 ps margin — never add <code>t_hold</code> into <code>T_clock</code>!).
                </li>
                <li>
                  <strong>After pipelining Path B (165 ps halves):</strong> 165 ps is still slower than Path A
                  (130 ps), so 165 ps is the new critical path:{' '}
                  <MathFormula tex="T_{\text{clock}} \ge 40 + 165 + 30 = 235\text{ ps} \implies f_{\max} \approx 4.26\text{ GHz}" />
                  .
                </li>
              </ul>
              <p>
                You now have every hardware primitive needed to trace the stored-program Fetch–Decode–Execute
                machine in <strong>Topic 1.1</strong>, model clock/power trade-offs in <strong>Topic 1.2</strong>
                , and understand pipelining limits in <strong>Chapter 3</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
