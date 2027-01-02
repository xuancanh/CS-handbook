import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'eea-inverse' | 'non-invertible-gcd' | 'euler-mod-exp' | 'crt-garner-rsa';

interface LabOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  problemSpec: string;
  questionStem: string;
  options: LabOption[];
  correctOptionId: string;
  isAnomalyPreset?: boolean;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'eea-inverse': {
    id: 'eea-inverse',
    shortLabel: '1. EEA Modular Inverse',
    title: 'Extended Euclidean Algorithm (EEA) & Modular Inverse',
    problemSpec: 'Solve 11·y ≡ 1 (mod 35) via Bézout coefficients 35·x + 11·y = gcd(35, 11)',
    questionStem:
      'What is the multiplicative inverse 11⁻¹ mod 35 normalized into {0, 1, …, 34}?',
    options: [
      { id: 'inv_none', label: 'No inverse (gcd ≠ 1)' },
      { id: 'inv_16', label: '16  (11 × 16 ≡ 1 mod 35)' },
      { id: 'inv_19', label: '19  (35 − 16)' },
      { id: 'inv_3', label: '3  (35 ÷ 11 remainder)' },
    ],
    correctOptionId: 'inv_16',
    stepSummaries: [
      'Inspect the congruence 11·y ≡ 1 (mod 35). Predict whether 11 is invertible mod 35 and which residue in {0, …, 34} is 11⁻¹.',
      'Forward Euclidean division: 35 = 3·11 + 2, then 11 = 5·2 + 1, then 2 = 2·1 + 0. The last nonzero remainder is gcd(35, 11) = 1, confirming invertibility.',
      'Bézout back-substitution: 1 = 11 − 5·2 = 11 − 5·(35 − 3·11) = (−5)·35 + 16·11. Notice the coefficient on 11 is y = +16.',
      'Verified! 16 × 11 = 176 = 5 × 35 + 1 ≡ 1 (mod 35). Extended Euclidean Algorithm finds 11⁻¹ ≡ 16 (mod 35) in O(log 35) divisions.',
    ],
    verdictDetail: '35·(−5) + 11·16 = 1  ⇒  11⁻¹ ≡ 16 (mod 35).',
  },
  'non-invertible-gcd': {
    id: 'non-invertible-gcd',
    shortLabel: '2. Zero-Divisor Trap',
    title: 'Greatest Common Divisor (GCD) Obstruction & Zero Divisors in ℤ/15ℤ',
    problemSpec: 'Test invertibility of a = 6 modulo m = 15 (solving 6·x ≡ 1 mod 15)',
    questionStem:
      'Does 6 have a multiplicative inverse modulo 15, and what values can 6·x mod 15 actually produce?',
    options: [
      { id: 'ni_none', label: 'No inverse: gcd(6, 15) = 3 ∤ 1 (only multiples of 3)' },
      { id: 'ni_3', label: '6⁻¹ ≡ 3 (mod 15)' },
      { id: 'ni_13', label: '6⁻¹ ≡ 13 (mod 15)' },
      { id: 'ni_1', label: '6⁻¹ ≡ 1 (mod 15)' },
    ],
    correctOptionId: 'ni_none',
    isAnomalyPreset: true,
    stepSummaries: [
      'Inspect a = 6 inside the modular ring ℤ/15ℤ. Predict whether 6·x ≡ 1 (mod 15) has a solution or fails invertibility.',
      'Run Euclidean division: 15 = 2·6 + 3, then 6 = 2·3 + 0. Here gcd(6, 15) = 3 > 1, so 6 and 15 are NOT coprime.',
      'Trace the orbit {6x mod 15}: x=0→0, 1→6, 2→12, 3→3, 4→9, 5→0. Because 6·5 = 30 ≡ 0 (mod 15), 6 is a zero divisor and every multiple is divisible by 3.',
      'No inverse exists! By Bézout’s identity, 6x + 15y is always a multiple of gcd(6, 15) = 3, so 6x ≡ 1 (mod 15) has zero solutions.',
    ],
    verdictDetail: 'gcd(6, 15) = 3 ∤ 1  ⇒  6 is a zero divisor (6·5 ≡ 0 mod 15), not a unit.',
  },
  'euler-mod-exp': {
    id: 'euler-mod-exp',
    shortLabel: '3. Euler Totient φ(n)',
    title: "Euler's Totient φ(10) & Exponent-Reduction Invariant",
    problemSpec: 'Evaluate 3¹⁰⁰ mod 10 (composite modulus n = 10 = 2 × 5, gcd(3, 10) = 1)',
    questionStem:
      "Using Euler's Totient φ(10) = 4, what is the exact value of 3¹⁰⁰ mod 10?",
    options: [
      { id: 'eul_1', label: '1  (100 ≡ 0 mod φ(10) = 4)' },
      { id: 'eul_3', label: '3  (3¹ mod 10)' },
      { id: 'eul_7', label: '7  (3³ mod 10)' },
      { id: 'eul_9', label: '9  (3² mod 10)' },
    ],
    correctOptionId: 'eul_1',
    stepSummaries: [
      'Modulus n = 10 is composite (not prime), so Fermat’s n − 1 = 9 does NOT apply! Predict 3¹⁰⁰ mod 10 using Euler’s Totient φ(10).',
      'Count units in (ℤ/10ℤ)×: only {1, 3, 7, 9} are coprime to 10, giving φ(10) = φ(2)·φ(5) = 1·4 = 4. Check gcd(3, 10) = 1 ✓.',
      'Euler’s Theorem guarantees 3^φ(10) = 3⁴ = 81 ≡ 1 (mod 10). Reduce the exponent modulo φ(10) = 4 (NEVER modulo 10!): 100 = 25·4 + 0.',
      'Exact result = 1! 3¹⁰⁰ = (3⁴)²⁵ · 3⁰ ≡ 1²⁵ · 1 ≡ 1 (mod 10). Warning: for 3¹³, reducing mod 10 gives 3³ ≡ 7 (WRONG), while mod φ(10)=4 gives 3¹ ≡ 3 (RIGHT)!',
    ],
    verdictDetail: 'φ(10) = 4 and gcd(3, 10) = 1  ⇒  3¹⁰⁰ ≡ 3^(100 mod 4) = 3⁰ ≡ 1 (mod 10).',
  },
  'crt-garner-rsa': {
    id: 'crt-garner-rsa',
    shortLabel: '4. CRT Reconstruction',
    title: 'Chinese Remainder Theorem (CRT) Constructive Solver',
    problemSpec: 'x ≡ 2 (mod 3),  x ≡ 3 (mod 5),  x ≡ 2 (mod 7)   with M = 3·5·7 = 105',
    questionStem:
      'What is the unique residue x ∈ {0, 1, …, 104} solving all three congruences simultaneously?',
    options: [
      { id: 'crt_17', label: 'x = 17' },
      { id: 'crt_23', label: 'x = 23' },
      { id: 'crt_53', label: 'x = 53' },
      { id: 'crt_77', label: 'x = 77' },
    ],
    correctOptionId: 'crt_23',
    stepSummaries: [
      'The moduli 3, 5, 7 are pairwise coprime, so CRT guarantees a unique solution modulo M = 105. Predict x ∈ {0, …, 104}.',
      'Compute partial products Mᵢ = M/mᵢ and inverses yᵢ = Mᵢ⁻¹ mod mᵢ: M₁=35 (y₁=2 mod 3), M₂=21 (y₂=1 mod 5), M₃=15 (y₃=1 mod 7).',
      'Form orthogonal basis terms aᵢ·Mᵢ·yᵢ: 2·(35·2) + 3·(21·1) + 2·(15·1) = 140 + 63 + 30 = 233.',
      'Unique solution x = 233 mod 105 = 23! Check: 23 mod 3 = 2 ✓, 23 mod 5 = 3 ✓, 23 mod 7 = 2 ✓.',
    ],
    verdictDetail: 'x ≡ 140 + 63 + 30 = 233 ≡ 23 (mod 105) satisfies (2, 3, 2).',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Division / Structure',
  '3. Algebraic Trace',
  '4. Verify & Verdict',
] as const;

function EeaInverseSvg({ step }: { step: number }) {
  const showDiv = step >= 1;
  const showBack = step >= 2;
  const showDone = step >= 3;

  const rows = [
    { eq: '35 = 3 · 11 + 2', rem: 'r₁ = 2', back: '2 = 35 − 3·11' },
    { eq: '11 = 5 · 2 + 1', rem: 'r₂ = 1 = gcd', back: '1 = 11 − 5·(35 − 3·11) = (−5)·35 + 16·11' },
    { eq: '2 = 2 · 1 + 0', rem: 'r₃ = 0 (halt)', back: 'Normalize mod 35: 16 ∈ {0, …, 34}' },
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Extended Euclidean Algorithm forward division and Bézout back-substitution for gcd(35, 11)"
    >
      <rect x="8" y="8" width="804" height="210" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

      <text x="26" y="32" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Forward Division (Step 2)
      </text>
      <text x="410" y="32" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Bézout Back-Substitution (Step 3)
      </text>

      {rows.map((r, idx) => {
        const y = 46 + idx * 42;
        const isGcdRow = idx === 1;
        return (
          <g key={r.eq} className="mcrt-anim-target">
            <rect
              x="26"
              y={y}
              width="358"
              height="34"
              rx="6"
              fill={showDiv && isGcdRow ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={showDiv ? (isGcdRow ? 'var(--ok)' : 'var(--accent)') : 'var(--border-strong)'}
              strokeWidth="1.4"
            />
            <text x="40" y={y + 21} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {showDiv ? r.eq : `Division step ${idx + 1}: ?`}
            </text>
            <text
              x="372"
              y={y + 21}
              textAnchor="end"
              fontSize="10"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              fill={showDiv && isGcdRow ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {showDiv ? r.rem : 'pending'}
            </text>

            <rect
              x="410"
              y={y}
              width="384"
              height="34"
              rx="6"
              fill={showBack && isGcdRow ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
              stroke={showBack ? (isGcdRow ? 'var(--teal)' : 'var(--border-strong)') : 'var(--border)'}
              strokeWidth="1.4"
            />
            <text
              x="424"
              y={y + 21}
              fontSize="10.4"
              fontWeight={isGcdRow ? '700' : '500'}
              fontFamily="var(--font-mono)"
              fill={showBack ? 'var(--text)' : 'var(--text-faint)'}
            >
              {showBack ? r.back : 'Unwinds after gcd = 1 is reached'}
            </text>
          </g>
        );
      })}

      <rect
        x="26"
        y="174"
        width="768"
        height="34"
        rx="7"
        fill={showDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text
        x="410"
        y="195"
        textAnchor="middle"
        fontSize="11.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}
      >
        {showDone
          ? 'Check: (11 × 16) mod 35 = 176 mod 35 = 1 ✓   ⇒   11⁻¹ ≡ 16 (mod 35)'
          : 'Predict 11⁻¹ mod 35 above, then step through division and back-substitution.'}
      </text>
    </svg>
  );
}

function NonInvertibleGcdSvg({ step }: { step: number }) {
  const showGcd = step >= 1;
  const showOrbit = step >= 2;
  const showDone = step >= 3;
  const orbitSet = new Set([0, 3, 6, 9, 12]);

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Residue ring Z/15Z showing that multiples of 6 only hit {0, 3, 6, 9, 12} and never reach 1"
    >
      <rect x="8" y="8" width="804" height="210" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

      <text x="26" y="32" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Multiples of 6 in ℤ/15ℤ (every 6·x mod 15)
      </text>

      {/* 15 residue cells */}
      {Array.from({ length: 15 }, (_, r) => {
        const x = 26 + r * 51.5;
        const inOrbit = orbitSet.has(r);
        const isOne = r === 1;
        const fill = !showOrbit
          ? 'var(--bg-elevated)'
          : inOrbit
          ? 'var(--warn-soft)'
          : isOne
          ? 'var(--danger-soft)'
          : 'var(--bg-subtle)';
        const stroke = !showOrbit
          ? 'var(--border-strong)'
          : inOrbit
          ? 'var(--warn)'
          : isOne
          ? 'var(--danger)'
          : 'var(--border)';

        return (
          <g key={r} className="mcrt-anim-target">
            <rect x={x} y="48" width="44" height="54" rx="6" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text
              x={x + 22}
              y="73"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showOrbit && isOne ? 'var(--danger)' : 'var(--text)'}
            >
              {r}
            </text>
            <text
              x={x + 22}
              y="92"
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={
                !showOrbit
                  ? 'var(--text-faint)'
                  : inOrbit
                  ? 'var(--warn)'
                  : isOne
                  ? 'var(--danger)'
                  : 'var(--text-faint)'
              }
            >
              {!showOrbit ? '?' : inOrbit ? '6x✓' : isOne ? '1 ✗' : '—'}
            </text>
          </g>
        );
      })}

      {/* Middle boxes: GCD + Zero divisor */}
      <rect
        x="26"
        y="116"
        width="374"
        height="48"
        rx="7"
        fill={showGcd ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
        stroke={showGcd ? 'var(--warn)' : 'var(--border-strong)'}
        strokeWidth="1.4"
      />
      <text x="40" y="137" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {showGcd ? 'gcd(15, 6): 15 = 2·6 + 3,  6 = 2·3 + 0  ⇒  gcd = 3' : 'Step 2 checks gcd(6, 15)'}
      </text>
      <text x="40" y="154" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showGcd ? 'Every 6x + 15y is divisible by 3  ⇒  3 ∤ 1!' : 'Divisibility invariant restricts reachable residues'}
      </text>

      <rect
        x="416"
        y="116"
        width="378"
        height="48"
        rx="7"
        fill={showOrbit ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
        stroke={showOrbit ? 'var(--danger)' : 'var(--border-strong)'}
        strokeWidth="1.4"
      />
      <text x="430" y="137" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {showOrbit ? 'Zero Divisor Witness: 6 × 5 = 30 ≡ 0 (mod 15)' : 'Step 3 traces 6·x mod 15'}
      </text>
      <text x="430" y="154" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showOrbit ? 'If 6⁻¹ existed, 6⁻¹·6·5 = 5 ≡ 0 (impossible!)' : 'Two nonzero numbers multiply to 0'}
      </text>

      <rect
        x="26"
        y="174"
        width="768"
        height="34"
        rx="7"
        fill={showDone ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--danger)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text
        x="410"
        y="195"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showDone ? 'var(--danger)' : 'var(--text-muted)'}
      >
        {showDone
          ? 'Verdict: 6⁻¹ mod 15 DOES NOT EXIST  (a⁻¹ mod m exists ⇔ gcd(a, m) = 1)'
          : 'Predict whether 6 has a multiplicative inverse modulo 15.'}
      </text>
    </svg>
  );
}

function EulerModExpSvg({ step }: { step: number }) {
  const showTotient = step >= 1;
  const showCycle = step >= 2;
  const showDone = step >= 3;

  const cycleNodes = [
    { label: '3⁰ ≡ 1', sub: 'k mod 4 = 0', x: 88, y: 84 },
    { label: '3¹ ≡ 3', sub: 'k mod 4 = 1', x: 256, y: 84 },
    { label: '3² ≡ 9', sub: 'k mod 4 = 2', x: 424, y: 84 },
    { label: '3³ ≡ 7', sub: 'k mod 4 = 3', x: 592, y: 84 },
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cyclic powers of 3 modulo 10 with period phi(10) = 4"
    >
      <defs>
        <marker id="mcrt-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="210" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

      <text x="26" y="32" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Invertible units mod 10: &#123;1, 3, 7, 9&#125;  ⇒  φ(10) = φ(2)·φ(5) = 1 · 4 = 4
      </text>

      {/* Cycle boxes */}
      {cycleNodes.map((n, idx) => {
        const isTarget = showDone && idx === 0;
        return (
          <g key={n.label} className="mcrt-anim-target">
            <rect
              x={n.x - 56}
              y={n.y - 26}
              width="124"
              height="52"
              rx="8"
              fill={isTarget ? 'var(--ok-soft)' : showCycle ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
              stroke={isTarget ? 'var(--ok)' : showCycle ? 'var(--teal)' : 'var(--border-strong)'}
              strokeWidth={isTarget ? 2.1 : 1.5}
            />
            <text x={n.x + 6} y={n.y - 4} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {showTotient ? n.label : `3^${idx} mod 10`}
            </text>
            <text x={n.x + 6} y={n.y + 15} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {n.sub}
            </text>
            {idx < 3 && (
              <line
                x1={n.x + 70}
                y1={n.y}
                x2={n.x + 110}
                y2={n.y}
                stroke="var(--teal)"
                strokeWidth="1.8"
                markerEnd="url(#mcrt-arr-teal)"
              />
            )}
          </g>
        );
      })}

      {/* Wrap-around indicator box on right */}
      <rect
        x="680"
        y="58"
        width="114"
        height="52"
        rx="8"
        fill={showCycle ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
        stroke={showCycle ? 'var(--accent)' : 'var(--border)'}
        strokeWidth="1.4"
      />
      <text x="737" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        3⁴ = 81 ≡ 1
      </text>
      <text x="737" y="98" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        wraps to 3⁰!
      </text>

      {/* Bottom exponent reduction */}
      <rect
        x="26"
        y="126"
        width="768"
        height="40"
        rx="7"
        fill="var(--bg-elevated)"
        stroke={showCycle ? 'var(--accent)' : 'var(--border-strong)'}
        strokeWidth="1.4"
      />
      <text x="410" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {showCycle
          ? 'Exponent Reduction: 100 = 25 × φ(10) + 0  ⇒  3¹⁰⁰ = (3⁴)²⁵ · 3⁰ ≡ 1²⁵ · 1 (mod 10)'
          : showTotient
          ? 'gcd(3, 10) = 1 and φ(10) = 4  ⇒  3⁴ ≡ 1 (mod 10) by Euler’s Theorem'
          : 'Step 2 computes φ(10); Step 3 reduces exponent 100 modulo φ(10)'}
      </text>

      <rect
        x="26"
        y="174"
        width="768"
        height="34"
        rx="7"
        fill={showDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text
        x="410"
        y="195"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}
      >
        {showDone
          ? 'Verdict: 3¹⁰⁰ ≡ 1 (mod 10) ✓  (Always reduce exponents mod φ(n), never mod n!)'
          : 'Predict 3¹⁰⁰ mod 10 above before advancing.'}
      </text>
    </svg>
  );
}

function CrtGarnerSvg({ step }: { step: number }) {
  const showBasis = step >= 1;
  const showSum = step >= 2;
  const showDone = step >= 3;

  const channels = [
    { mod: 'm₁ = 3', rem: 'a₁ = 2', mi: 'M₁ = 35', inv: 'y₁ = 35⁻¹ ≡ 2 (mod 3)', term: '2·35·2 = 140' },
    { mod: 'm₂ = 5', rem: 'a₂ = 3', mi: 'M₂ = 21', inv: 'y₂ = 21⁻¹ ≡ 1 (mod 5)', term: '3·21·1 = 63' },
    { mod: 'm₃ = 7', rem: 'a₃ = 2', mi: 'M₃ = 15', inv: 'y₃ = 15⁻¹ ≡ 1 (mod 7)', term: '2·15·1 = 30' },
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chinese Remainder Theorem orthogonal basis reconstruction for residues (2, 3, 2) modulo (3, 5, 7)"
    >
      <rect x="8" y="8" width="804" height="210" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

      <text x="26" y="32" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CRT Orthogonal Basis Reconstruction  (M = 3 × 5 × 7 = 105)
      </text>

      {channels.map((ch, idx) => {
        const y = 44 + idx * 42;
        return (
          <g key={ch.mod} className="mcrt-anim-target">
            <rect x="26" y={y} width="160" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x="106" y={y + 21} textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {ch.rem} ({ch.mod})
            </text>

            <rect
              x="198"
              y={y}
              width="370"
              height="34"
              rx="6"
              fill={showBasis ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
              stroke={showBasis ? 'var(--teal)' : 'var(--border)'}
              strokeWidth="1.4"
            />
            <text x="383" y={y + 21} textAnchor="middle" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill={showBasis ? 'var(--text)' : 'var(--text-faint)'}>
              {showBasis ? `${ch.mi},  ${ch.inv}` : 'Mᵢ = M/mᵢ and yᵢ = Mᵢ⁻¹ mod mᵢ'}
            </text>

            <rect
              x="580"
              y={y}
              width="214"
              height="34"
              rx="6"
              fill={showSum ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
              stroke={showSum ? 'var(--purple)' : 'var(--border)'}
              strokeWidth="1.4"
            />
            <text x="687" y={y + 21} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showSum ? 'var(--purple)' : 'var(--text-faint)'}>
              {showSum ? ch.term : 'aᵢ · Mᵢ · yᵢ = ?'}
            </text>
          </g>
        );
      })}

      <rect
        x="26"
        y="174"
        width="768"
        height="34"
        rx="7"
        fill={showDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text
        x="410"
        y="195"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}
      >
        {showDone
          ? 'Sum = 140 + 63 + 30 = 233 ≡ 23 (mod 105) ✓   (Check: 23 mod 3 = 2, 23 mod 5 = 3, 23 mod 7 = 2)'
          : showSum
          ? 'Combine orthogonal terms: 140 + 63 + 30 = 233, then reduce modulo M = 105'
          : 'Predict the unique solution x ∈ {0, …, 104} above.'}
      </text>
    </svg>
  );
}

export function ModularCrtNumberLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('eea-inverse');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (!containerRef.current) return;
      if (reducedMotion) {
        gsap.set('.mcrt-anim-target', { clearProps: 'opacity,transform' });
        return;
      }
      gsap.fromTo(
        '.mcrt-anim-target',
        { opacity: 0.6, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;
  const chosenLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';

  const bannerClass = !showVerdict
    ? ''
    : preset.isAnomalyPreset
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="Interactive Number Theory Lab: EEA, Euler φ(n) & Chinese Remainder Theorem (CRT)"
      badge="Predict–Observe–Explain (POE)"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Pills */}
        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Prediction Question Stem directly ABOVE Predict: buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            <span className="mono" style={{ color: 'var(--accent)', marginRight: '0.35rem' }}>
              Predict–Observe–Explain (POE) Target:
            </span>
            <span className="mono" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
              {preset.problemSpec}
            </span>
            <div style={{ marginTop: '0.25rem', color: 'var(--text)' }}>{preset.questionStem}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Plain-English Symbol Key */}
        <div
          className="mono"
          style={{
            fontSize: '0.73rem',
            color: 'var(--text-muted)',
            padding: '0.35rem 0.65rem',
            borderRadius: '6px',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.35rem 0.9rem',
          }}
        >
          <span><strong>EEA</strong> = Extended Euclidean Algorithm</span>
          <span><strong>a⁻¹ mod m</strong> = inverse (a·x ≡ 1 mod m)</span>
          <span><strong>φ(n)</strong> = count of numbers coprime to n</span>
          <span><strong>Mᵢ = M/mᵢ</strong> = product of other moduli</span>
          <span><strong>yᵢ = Mᵢ⁻¹ mod mᵢ</strong></span>
        </div>

        {/* Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          {presetId === 'eea-inverse' && <EeaInverseSvg step={step} />}
          {presetId === 'non-invertible-gcd' && <NonInvertibleGcdSvg step={step} />}
          {presetId === 'euler-mod-exp' && <EulerModExpSvg step={step} />}
          {presetId === 'crt-garner-rsa' && <CrtGarnerSvg step={step} />}
        </div>

        {/* Step Explanation & Verdict */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !preset.isAnomalyPreset && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.isAnomalyPreset && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${chosenLabel}) differed`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
