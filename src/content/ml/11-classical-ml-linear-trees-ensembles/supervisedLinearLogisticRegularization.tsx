import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function SupervisedVsUnsupervisedSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Supervised Regression, Supervised Classification, and Unsupervised Clustering with their inductive biases"
    >
      {/* Panel A: Supervised Regression */}
      <rect x="12" y="12" width="254" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Supervised Regression
      </text>
      <text x="26" y="50" fontSize="9.8" fill="var(--text-muted)">
        f(x) → y ∈ ℝ (continuous target)
      </text>
      <line x1="36" y1="158" x2="240" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="36" y1="68" x2="36" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="46" y1="146" x2="232" y2="78" stroke="var(--accent)" strokeWidth="2.3" />
      <circle cx="64" cy="136" r="4" fill="var(--text)" />
      <circle cx="96" cy="132" r="4" fill="var(--text)" />
      <circle cx="132" cy="112" r="4" fill="var(--text)" />
      <circle cx="170" cy="105" r="4" fill="var(--text)" />
      <circle cx="212" cy="84" r="4" fill="var(--text)" />
      <text x="139" y="182" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Bias: smooth trend line
      </text>
      <text x="139" y="196" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        e.g., latency ms, house price
      </text>

      {/* Panel B: Supervised Classification */}
      <rect x="283" y="12" width="254" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="297" y="34" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Supervised Classification
      </text>
      <text x="297" y="50" fontSize="9.8" fill="var(--text-muted)">
        f(x) → y ∈ &#123;0, 1, …, C−1&#125;
      </text>
      <line x1="307" y1="158" x2="511" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="307" y1="68" x2="307" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="330" y1="150" x2="492" y2="74" stroke="var(--ok)" strokeWidth="2.3" strokeDasharray="5 3" />
      <circle cx="338" cy="96" r="4.5" fill="var(--accent)" />
      <circle cx="362" cy="82" r="4.5" fill="var(--accent)" />
      <circle cx="382" cy="102" r="4.5" fill="var(--accent)" />
      <rect x="442" y="124" width="8" height="8" rx="1.5" fill="var(--warn)" />
      <rect x="468" y="108" width="8" height="8" rx="1.5" fill="var(--warn)" />
      <rect x="484" y="136" width="8" height="8" rx="1.5" fill="var(--warn)" />
      <text x="410" y="182" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Bias: separating boundary
      </text>
      <text x="410" y="196" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        e.g., fraud yes/no, spam class
      </text>

      {/* Panel C: Unsupervised Learning */}
      <rect x="554" y="12" width="254" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="568" y="34" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        C. Unsupervised Structure
      </text>
      <text x="568" y="50" fontSize="9.8" fill="var(--text-muted)">
        No labels y; learn P(x) or clusters
      </text>
      <circle cx="622" cy="104" r="30" fill="var(--purple-soft)" stroke="var(--purple)" strokeDasharray="3 2" />
      <circle cx="614" cy="98" r="3.8" fill="var(--purple)" />
      <circle cx="632" cy="106" r="3.8" fill="var(--purple)" />
      <circle cx="618" cy="116" r="3.8" fill="var(--purple)" />

      <circle cx="742" cy="128" r="32" fill="var(--teal-soft)" stroke="var(--teal)" strokeDasharray="3 2" />
      <circle cx="732" cy="122" r="3.8" fill="var(--teal)" />
      <circle cx="752" cy="124" r="3.8" fill="var(--teal)" />
      <circle cx="740" cy="138" r="3.8" fill="var(--teal)" />

      <text x="681" y="182" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Bias: density / low-rank axes
      </text>
      <text x="681" y="196" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        e.g., clustering &amp; dimensionality
      </text>
    </svg>
  );
}

function TrainValTestSplitSvg() {
  const rows = Array.from({ length: 10 }, (_, idx) => idx + 1);
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Ten historical rows split chronologically into 6 Train, 2 Validation, and 2 Test rows, plus memorizer versus generalizable model error comparison"
    >
      {/* Top Band: 10 Chronological Rows */}
      <rect x="12" y="10" width="796" height="108" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        10 Historical Rows (Sorted Oldest → Newest)
      </text>
      <text x="792" y="30" textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
        Never peek at Test while tuning!
      </text>

      {rows.map((row, idx) => {
        const x = 34 + idx * 76;
        const isTrain = idx < 6;
        const isVal = idx >= 6 && idx < 8;
        const fill = isTrain ? 'var(--accent-soft)' : isVal ? 'var(--warn-soft)' : 'var(--ok-soft)';
        const stroke = isTrain ? 'var(--accent)' : isVal ? 'var(--warn)' : 'var(--ok)';
        const role = isTrain ? 'TRAIN' : isVal ? 'VAL' : 'TEST';
        return (
          <g key={`tvt-row-${row}`}>
            <rect x={x} y="42" width="68" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x={x + 34} y="60" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Row {row}
            </text>
            <text x={x + 34} y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {role}
            </text>
          </g>
        );
      })}

      {/* Group Labels under Brackets */}
      <line x1="34" y1="94" x2="482" y2="94" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="258" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Train (60%): fit model weights θ
      </text>

      <line x1="490" y1="94" x2="634" y2="94" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="562" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Val (20%): pick settings
      </text>

      <line x1="642" y1="94" x2="786" y2="94" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="714" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Test (20%): final exam
      </text>

      {/* Bottom Comparison: Memorizer vs Generalizable */}
      <rect x="12" y="130" width="388" height="84" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="150" fontSize="11" fontWeight="700" fill="var(--danger)">
        Model A: Lookup Memorizer (Overfit)
      </text>
      <text x="28" y="170" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Train Err: 0%
      </text>
      <rect x="132" y="160" width="6" height="12" rx="2" fill="var(--ok)" />
      <text x="28" y="190" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Test Err: 40%
      </text>
      <rect x="132" y="180" width="180" height="12" rx="2" fill="var(--danger)" />
      <text x="28" y="206" fontSize="9.1" fill="var(--text-muted)">
        Memorized exact rows &amp; noise → fails on unseen inputs
      </text>

      <rect x="420" y="130" width="388" height="84" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="150" fontSize="11" fontWeight="700" fill="var(--ok)">
        Model B: Simple Trend Line (Generalizable)
      </text>
      <text x="436" y="170" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Train Err: 8%
      </text>
      <rect x="540" y="160" width="36" height="12" rx="2" fill="var(--accent)" />
      <text x="436" y="190" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Test Err: 10%
      </text>
      <rect x="540" y="180" width="45" height="12" rx="2" fill="var(--ok)" />
      <text x="436" y="206" fontSize="9.1" fill="var(--text-muted)">
        Tiny 2-point train/test gap → reliably predicts new rows
      </text>
    </svg>
  );
}

function LossSurfaceAndGdStepSvg() {
  const parabolaPts = Array.from({ length: 17 }, (_, i) => {
    const w = i * 0.25;
    const j = 7.5 * (w - 2) * (w - 2) + 0.25;
    const px = 76 + w * 70;
    const py = 182 - j * 3.625;
    return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="One Gradient Descent step on MSE loss parabola J(w) for the 4-point dataset, paired with the line fit shifting from w0=0 to w1=1.5"
    >
      <defs>
        <marker id="gd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: MSE Parabola J(w) */}
      <rect x="12" y="10" width="390" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Loss Slice J(w) with b = 1.0 Fixed
      </text>
      <text x="28" y="46" fontSize="9.3" fill="var(--text-muted)">
        J(w) = 7.5(w − 2)² + 0.25 · Slope tells us which way is downhill
      </text>

      {/* Axes */}
      <line x1="60" y1="182" x2="378" y2="182" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="76" y1="58" x2="76" y2="188" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="380" y="185" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">w</text>
      <text x="68" y="64" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">30</text>
      <text x="68" y="128" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">15</text>
      <text x="68" y="185" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="76" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="181" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.5</text>
      <text x="216" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">2.0</text>
      <text x="356" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">4.0</text>

      {/* Exact Parabola */}
      <path d={parabolaPts} fill="none" stroke="var(--accent)" strokeWidth="2.4" />

      {/* Tangent slope at w0 = 0 */}
      <line x1="76" y1="72.4" x2="112" y2="137" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="118" y="102" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        slope = −30.0
      </text>

      {/* Step arrow w0 -> w1 */}
      <path d="M 80 78 Q 118 158 174 172" fill="none" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#gd-arrow)" />

      {/* Points: w0=0, w1=1.5, w*=2.0 */}
      <circle cx="76" cy="72.4" r="5" fill="var(--danger)" />
      <text x="86" y="75" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        w₀=0.0 (J=30.25)
      </text>

      <circle cx="181" cy="174.3" r="5" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.1" />
      <line x1="181" y1="158" x2="181" y2="169" stroke="var(--accent)" strokeWidth="1" />
      <text x="176" y="153" textAnchor="end" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        w₁=1.5 (2.125)
      </text>

      <circle cx="216" cy="181.1" r="4.8" fill="var(--ok)" />
      <line x1="216" y1="132" x2="216" y2="175" stroke="var(--ok)" strokeWidth="1" strokeDasharray="2 2" />
      <text x="216" y="126" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w*=2.0 (0.25)
      </text>

      <text x="207" y="216" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        One step (η = 0.05) cuts MSE 14× (30.25 → 2.125)
      </text>

      {/* Right Panel: 4-Point Scatter with w0, w1, w* Lines */}
      <rect x="418" y="10" width="390" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. Lines on Data: w₀ = 0 → w₁ = 1.5 → w* = 2.0
      </text>
      <text x="434" y="46" fontSize="9.3" fill="var(--text-muted)">
        Data: (1, 2.5), (2, 5.5), (3, 7.5), (4, 8.5) · Intercept b = 1.0
      </text>

      {/* Axes */}
      <line x1="468" y1="182" x2="782" y2="182" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="468" y1="62" x2="468" y2="182" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="786" y="185" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">x</text>
      <text x="538" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>
      <text x="608" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">2</text>
      <text x="678" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">3</text>
      <text x="748" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">4</text>
      <text x="460" y="185" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="460" y="127" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">5</text>
      <text x="460" y="69" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">10</text>

      {/* w0 = 0 line: y = 1.0 */}
      <line x1="468" y1="170.4" x2="776" y2="170.4" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="774" y="164" textAnchor="end" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        w₀=0.0 (ŷ=1.0)
      </text>

      {/* w* = 2.0 line: y = 1 + 2x */}
      <line x1="468" y1="170.4" x2="776" y2="68.3" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="2 3" />
      <text x="710" y="68" textAnchor="end" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w*=2.0 (optimum)
      </text>

      {/* w1 = 1.5 line: y = 1 + 1.5x */}
      <line x1="468" y1="170.4" x2="776" y2="93.8" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="774" y="114" textAnchor="end" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        w₁=1.5 (after 1 step)
      </text>

      {/* Residual lines to w1=1.5 line */}
      <line x1="608" y1="118.2" x2="608" y2="135.6" stroke="var(--warn)" strokeWidth="1.5" />
      <line x1="678" y1="95.0" x2="678" y2="118.2" stroke="var(--warn)" strokeWidth="1.5" />
      <line x1="748" y1="83.4" x2="748" y2="100.8" stroke="var(--warn)" strokeWidth="1.5" />

      {/* 4 Data Points */}
      <circle cx="538" cy="153.0" r="4.8" fill="var(--text)" />
      <circle cx="608" cy="118.2" r="4.8" fill="var(--text)" />
      <circle cx="678" cy="95.0" r="4.8" fill="var(--text)" />
      <circle cx="748" cy="83.4" r="4.8" fill="var(--text)" />

      <text x="613" y="216" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Gold bars = remaining residuals after step 1
      </text>
    </svg>
  );
}

function BiasVarianceIntuitionSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-panel visual intuition comparing Underfit High Bias straight line, Balanced cubic curve, and Overfit High Variance wiggly curve with dartboard analogies"
    >
      {/* Panel A: Underfit (High Bias) */}
      <rect x="12" y="12" width="254" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Degree-1: High Bias
      </text>
      <text x="26" y="49" fontSize="9.2" fill="var(--text-muted)">
        Underfit (too rigid)
      </text>

      {/* Dartboard A: tight cluster off-center */}
      <circle cx="226" cy="44" r="20" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
      <circle cx="226" cy="44" r="11" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
      <circle cx="226" cy="44" r="2.5" fill="var(--text-muted)" />
      <circle cx="215" cy="34" r="2.7" fill="var(--warn)" />
      <circle cx="219" cy="36" r="2.7" fill="var(--warn)" />
      <circle cx="214" cy="39" r="2.7" fill="var(--warn)" />

      <line x1="34" y1="162" x2="242" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="34" y1="74" x2="34" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Straight underfit line */}
      <line x1="42" y1="138" x2="232" y2="108" stroke="var(--warn)" strokeWidth="2.4" />
      {/* True curved points */}
      <circle cx="52" cy="148" r="3.8" fill="var(--text)" />
      <circle cx="88" cy="106" r="3.8" fill="var(--text)" />
      <circle cx="122" cy="86" r="3.8" fill="var(--text)" />
      <circle cx="158" cy="102" r="3.8" fill="var(--text)" />
      <circle cx="192" cy="142" r="3.8" fill="var(--text)" />
      <circle cx="224" cy="128" r="3.8" fill="var(--text)" />

      <text x="139" y="182" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Misses curve every run
      </text>
      <text x="139" y="197" textAnchor="middle" fontSize="9.1" fill="var(--warn)">
        Train: High · Val: High
      </text>

      {/* Panel B: Balanced Sweet Spot */}
      <rect x="283" y="12" width="254" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="297" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Degree-3: Balanced
      </text>
      <text x="297" y="49" fontSize="9.2" fill="var(--text-muted)">
        Right capacity ✓
      </text>

      {/* Dartboard B: tight cluster on bullseye */}
      <circle cx="497" cy="44" r="20" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
      <circle cx="497" cy="44" r="11" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
      <circle cx="497" cy="44" r="2.5" fill="var(--text-muted)" />
      <circle cx="495" cy="43" r="2.7" fill="var(--ok)" />
      <circle cx="499" cy="45" r="2.7" fill="var(--ok)" />
      <circle cx="497" cy="41" r="2.7" fill="var(--ok)" />

      <line x1="305" y1="162" x2="513" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="305" y1="74" x2="305" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Smooth cubic curve */}
      <path d="M 314 150 C 350 78, 398 76, 434 114 C 460 142, 480 146, 504 122" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <circle cx="323" cy="148" r="3.8" fill="var(--text)" />
      <circle cx="359" cy="106" r="3.8" fill="var(--text)" />
      <circle cx="393" cy="86" r="3.8" fill="var(--text)" />
      <circle cx="429" cy="102" r="3.8" fill="var(--text)" />
      <circle cx="463" cy="142" r="3.8" fill="var(--text)" />
      <circle cx="495" cy="128" r="3.8" fill="var(--text)" />

      <text x="410" y="182" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Tracks signal, ignores noise
      </text>
      <text x="410" y="197" textAnchor="middle" fontSize="9.1" fill="var(--ok)">
        Train: Low · Val: Low ✓
      </text>

      {/* Panel C: Overfit (High Variance) */}
      <rect x="554" y="12" width="254" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="568" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        C. Degree-9: High Variance
      </text>
      <text x="568" y="49" fontSize="9.2" fill="var(--text-muted)">
        Overfit (too flexible)
      </text>

      {/* Dartboard C: scattered darts */}
      <circle cx="768" cy="44" r="20" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
      <circle cx="768" cy="44" r="11" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
      <circle cx="768" cy="44" r="2.5" fill="var(--text-muted)" />
      <circle cx="754" cy="36" r="2.7" fill="var(--danger)" />
      <circle cx="781" cy="39" r="2.7" fill="var(--danger)" />
      <circle cx="764" cy="59" r="2.7" fill="var(--danger)" />

      <line x1="576" y1="162" x2="784" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="576" y1="74" x2="576" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Wildly wiggly interpolating curve hitting all 6 points */}
      <path
        d="M 584 160 C 590 156, 591 151, 594 148 C 606 136, 616 74, 630 106 C 642 134, 648 68, 664 86 C 678 102, 686 136, 700 102 C 714 68, 722 158, 734 142 C 746 126, 756 90, 766 128 C 772 148, 776 150, 780 120"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
      />
      <circle cx="594" cy="148" r="3.8" fill="var(--text)" />
      <circle cx="630" cy="106" r="3.8" fill="var(--text)" />
      <circle cx="664" cy="86" r="3.8" fill="var(--text)" />
      <circle cx="700" cy="102" r="3.8" fill="var(--text)" />
      <circle cx="734" cy="142" r="3.8" fill="var(--text)" />
      <circle cx="766" cy="128" r="3.8" fill="var(--text)" />

      <text x="681" y="182" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Wild swings on new data
      </text>
      <text x="681" y="197" textAnchor="middle" fontSize="9.1" fill="var(--danger)">
        Train: ~0 · Val: High!
      </text>
    </svg>
  );
}

function OlsGeometryAndResidualsSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linear Regression residuals on a 4-point example and orthogonal projection onto column space of X"
    >
      {/* Left: 4-Point Worked Example & Residuals */}
      <rect x="12" y="10" width="420" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Worked 4-Point Fit: ŷ = 1.0 + 2.0x
      </text>
      <text x="28" y="48" fontSize="9.8" fill="var(--text-muted)">
        Data: (1, 2.5), (2, 5.5), (3, 7.5), (4, 8.5) · Residuals rᵢ = yᵢ − ŷᵢ
      </text>
      <line x1="50" y1="176" x2="396" y2="176" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="50" y1="62" x2="50" y2="176" stroke="var(--border-strong)" strokeWidth="1.3" />

      {/* Regression line y_hat = 1 + 2x: x=1->3, x=2->5, x=3->7, x=4->9 */}
      <line x1="90" y1="152" x2="360" y2="74" stroke="var(--accent)" strokeWidth="2.4" />

      {/* Residual segments & points */}
      {/* x=1: y=2.5 (lower), y_hat=3 */}
      <line x1="112" y1="145.6" x2="112" y2="155" stroke="var(--danger)" strokeWidth="2" />
      <circle cx="112" cy="155" r="4.5" fill="var(--text)" />
      <text x="112" y="170" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        r₁=−0.5
      </text>

      {/* x=2: y=5.5 (higher), y_hat=5 */}
      <line x1="186" y1="124.2" x2="186" y2="114" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="186" cy="114" r="4.5" fill="var(--text)" />
      <text x="186" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        r₂=+0.5
      </text>

      {/* x=3: y=7.5 (higher), y_hat=7 */}
      <line x1="260" y1="102.9" x2="260" y2="92" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="260" cy="92" r="4.5" fill="var(--text)" />
      <text x="260" y="84" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        r₃=+0.5
      </text>

      {/* x=4: y=8.5 (lower), y_hat=9 */}
      <line x1="334" y1="81.5" x2="334" y2="92" stroke="var(--danger)" strokeWidth="2" />
      <circle cx="334" cy="92" r="4.5" fill="var(--text)" />
      <text x="334" y="107" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        r₄=−0.5
      </text>

      <text x="222" y="198" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Σ rᵢ = 0, Σ xᵢrᵢ = 0 · MSE = (0.25×4)/4 = 0.25
      </text>

      {/* Right: Orthogonal Projection Geometry */}
      <rect x="448" y="10" width="360" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="464" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        2. Projection Geometry: Xᵀ(y − Xŵ) = 0
      </text>
      <text x="464" y="48" fontSize="9.8" fill="var(--text-muted)">
        Normal equation drops orthogonal residual onto col(X)
      </text>

      {/* Column space parallelogram */}
      <polygon points="484,166 746,166 776,128 514,128" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="738" y="158" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        col(X)
      </text>

      {/* Origin to y and Xw */}
      <line x1="534" y1="152" x2="664" y2="72" stroke="var(--text)" strokeWidth="2.2" />
      <text x="582" y="102" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        y ∈ ℝⁿ
      </text>

      <line x1="534" y1="152" x2="664" y2="152" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="599" y="144" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ŷ = Xŵ
      </text>

      <line x1="664" y1="72" x2="664" y2="152" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="4 2" />
      <text x="674" y="114" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        r = y − Xŵ ⊥ col(X)
      </text>

      {/* Right-angle box */}
      <polyline points="654,152 654,142 664,142" fill="none" stroke="var(--danger)" strokeWidth="1.4" />

      <text x="628" y="198" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ŵ = (XᵀX)⁻¹Xᵀy · O(nd² + d³) vs. GD O(Tnd)
      </text>
    </svg>
  );
}

function RidgeVsLassoGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometric comparison of L2 Ridge circular constraint versus L1 Lasso diamond constraint intersecting elliptical MSE contours"
    >
      {/* Left: L2 Ridge Circle */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. L2 Ridge: w₁² + w₂² ≤ t (Dense Shrinkage)
      </text>
      <line x1="56" y1="128" x2="366" y2="128" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="176" y1="48" x2="176" y2="194" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="354" y="122" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">w₁</text>
      <text x="184" y="58" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">w₂</text>

      {/* L2 Circle */}
      <circle cx="176" cy="128" r="44" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />

      {/* MSE Ellipses centered around OLS optimum */}
      <ellipse cx="272" cy="76" rx="76" ry="34" transform="rotate(-18 272 76)" fill="none" stroke="var(--warn)" strokeWidth="1.5" />
      <ellipse cx="272" cy="76" rx="52" ry="22" transform="rotate(-18 272 76)" fill="none" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="272" cy="76" r="4" fill="var(--warn)" />
      <text x="282" y="72" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">ŵ_OLS</text>

      {/* Tangent intersection (off-axis) */}
      <circle cx="212" cy="102" r="5" fill="var(--ok)" />
      <text x="218" y="114" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (w₁≠0, w₂≠0)
      </text>
      <text x="206" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Smooth circle touches ellipse off-axis → shrinks weights, rarely 0
      </text>

      {/* Right: L1 Lasso Diamond */}
      <rect x="420" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. L1 Lasso: |w₁| + |w₂| ≤ t (Exact Sparsity)
      </text>
      <line x1="464" y1="128" x2="774" y2="128" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="584" y1="48" x2="584" y2="194" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="762" y="122" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">w₁</text>
      <text x="592" y="58" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">w₂</text>

      {/* L1 Diamond */}
      <polygon points="584,78 634,128 584,178 534,128" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />

      {/* MSE Ellipses hitting top corner */}
      <ellipse cx="674" cy="78" rx="90" ry="32" transform="rotate(-10 674 78)" fill="none" stroke="var(--warn)" strokeWidth="1.5" />
      <ellipse cx="674" cy="78" rx="58" ry="20" transform="rotate(-10 674 78)" fill="none" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="674" cy="78" r="4" fill="var(--warn)" />
      <text x="684" y="74" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">ŵ_OLS</text>

      {/* Corner hit at w1=0 */}
      <circle cx="584" cy="78" r="5.5" fill="var(--ok)" />
      <text x="572" y="69" textAnchor="end" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w₁ = 0 exactly!
      </text>
      <text x="614" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Sharp corners lie on axes → ellipse hits corner first, selecting features
      </text>
    </svg>
  );
}

function CrossValidationVariantsSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Standard k-Fold Cross-Validation, Group k-Fold, and Chronological Time-Series Cross-Validation"
    >
      {/* Row 1: Standard Stratified k-Fold */}
      <rect x="12" y="10" width="796" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="26" y="33" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Stratified k-Fold (i.i.d. tabular)
      </text>
      <text x="26" y="50" fontSize="9.4" fill="var(--text-muted)">
        Preserves class ratio per fold; invalid if rows share users or timestamps
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={`kf-${i}`}
          x={420 + i * 74}
          y="20"
          width="66"
          height="32"
          rx="5"
          fill={i === 2 ? 'var(--warn-soft)' : 'var(--accent-soft)'}
          stroke={i === 2 ? 'var(--warn)' : 'var(--accent)'}
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <text
          key={`kft-${i}`}
          x={453 + i * 74}
          y="40"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text)"
        >
          {i === 2 ? 'VAL' : 'TRAIN'}
        </text>
      ))}

      {/* Row 2: Group k-Fold */}
      <rect x="12" y="72" width="796" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="26" y="95" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Group k-Fold (shared entity IDs)
      </text>
      <text x="26" y="112" fontSize="9.4" fill="var(--text-muted)">
        All rows for user_id / patient_id stay in either Train or Val (zero entity leakage)
      </text>
      {['Grp A', 'Grp B', 'Grp C (Val)', 'Grp D', 'Grp E'].map((lbl, i) => (
        <g key={`gk-${i}`}>
          <rect
            x={420 + i * 74}
            y="82"
            width="66"
            height="32"
            rx="5"
            fill={i === 2 ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
            stroke={i === 2 ? 'var(--teal)' : 'var(--border-strong)'}
          />
          <text
            x={453 + i * 74}
            y="102"
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {lbl.slice(0, 5)}
          </text>
        </g>
      ))}

      {/* Row 3: Walk-Forward Time-Series CV */}
      <rect x="12" y="134" width="796" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="26" y="157" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Walk-Forward Time-Series CV
      </text>
      <text x="26" y="174" fontSize="9.4" fill="var(--text-muted)">
        Train strictly precedes Val (+ embargo gap for lagged labels); never peek ahead
      </text>
      {['t₁..t₂ Tr', 't₃ Tr', 'Gap', 't₄ Val', 'Future'].map((lbl, i) => (
        <g key={`ts-${i}`}>
          <rect
            x={420 + i * 74}
            y="144"
            width="66"
            height="32"
            rx="5"
            fill={
              i <= 1
                ? 'var(--accent-soft)'
                : i === 2
                ? 'var(--bg-muted)'
                : i === 3
                ? 'var(--ok-soft)'
                : 'var(--bg-subtle)'
            }
            stroke={i === 3 ? 'var(--ok)' : 'var(--border-strong)'}
          />
          <text
            x={453 + i * 74}
            y="164"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {lbl}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const supervisedLinearLogisticRegularizationTopic: Topic = {
  id: 'supervised-linear-logistic-regularization',
  number: '1.1',
  title: 'Supervised Learning, Linear/Logistic Regression & Regularization',
  summary:
    'Supervised vs. unsupervised learning, inductive bias, train/val/test data leakage traps, Ordinary Least Squares vs. Gradient Descent, Logistic Binary Cross-Entropy convexity, exact Bias–Variance decomposition, L1/L2 regularization geometry, and Cross-Validation.',
  status: 'ready',
  sections: [
    {
      id: 'supervised-paradigms-and-leakage',
      number: '1.1.1',
      title: 'Supervised Learning, Inductive Bias & Data Leakage Traps',
      depth: 'concept',
      summary:
        'What Machine Learning optimizes, why every model relies on an inductive bias, and how scaler-before-split, temporal, and target leakage destroy production accuracy.',
      prerequisites: [],
      terms: [
        'Supervised Learning',
        'Inductive Bias',
        'Data Leakage',
        'Independent and Identically Distributed (i.i.d.)',
      ],
      slides: [
        {
          id: 'ml-paradigms-inductive-bias',
          title: 'What Machine Learning (ML) Solves: Supervised vs. Unsupervised & Inductive Bias',
          subtitle:
            'Mapping labeled feature-target pairs (xᵢ, yᵢ) under independent and identically distributed (i.i.d.) assumptions vs. discovering unlabeled structure',
          tag: 'Basics · Concept',
          fragments: 3,
          takeaway:
            'Supervised Machine Learning (ML) learns f_θ(x) → y from labeled pairs, Unsupervised ML models P(x) without labels, and every model generalizes only because of its inductive bias.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.4rem 0.9rem',
                  padding: '0.45rem 0.75rem',
                  borderRadius: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span><strong>Feature</strong>: input column (e.g., sq ft)</span>
                <span><strong>Label/Target</strong>: answer to predict</span>
                <span><strong>Model</strong>: rule mapping inputs → guess</span>
                <span><strong>Loss</strong>: error score (lower is better)</span>
                <span><strong>Inductive bias</strong>: shape assumption (line, tree)</span>
                <span><strong>i.i.d.</strong>: rows independent &amp; from same pattern</span>
              </div>
              <SupervisedVsUnsupervisedSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Features, Targets &amp; Loss</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inputs <MathFormula tex="x \in \mathbb{R}^d" /> are <strong>features</strong>;{' '}
                      <MathFormula tex="y" /> is the <strong>target label</strong>. Training picks weights{' '}
                      <MathFormula tex="\theta" /> minimizing empirical loss{' '}
                      <MathFormula tex="\frac{1}{n}\sum_i \ell(f_\theta(x_i), y_i)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Inductive Bias Is Mandatory</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By the No Free Lunch principle, finite samples admit infinitely many interpolating curves. Linear
                      models assume additive hyperplanes; trees assume axis-aligned rectangles.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. The i.i.d. Contract</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Classical ML assumes rows are <strong>independent and identically distributed (i.i.d.)</strong>{' '}
                      from one stationary distribution <MathFormula tex="P(X,Y)" />. Production drift and correlated
                      user logs violate this!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three panels of the diagram from left to right before looking at any equations:
              </p>
              <ul>
                <li>
                  <strong>Panel A — Supervised Regression:</strong> Every dot is a labeled example{' '}
                  <MathFormula tex="(x_i, y_i)" /> where <MathFormula tex="y_i" /> is a continuous number (house price,
                  API latency in ms). The blue line represents our <em>inductive bias</em>: assuming the relationship
                  follows a smooth trend instead of jagged zig-zags.
                </li>
                <li>
                  <strong>Panel B — Supervised Classification:</strong> Here the label <MathFormula tex="y_i" /> is a
                  discrete category (blue circle = legitimate, orange square = fraud). Instead of fitting height, the
                  model learns a dashed <em>decision boundary</em> separating the classes.
                </li>
                <li>
                  <strong>Panel C — Unsupervised Structure:</strong> There is no answer column <MathFormula tex="y" />{' '}
                  at all—only input coordinates <MathFormula tex="x_i" />. Algorithms like{' '}
                  <MathFormula tex="k" />-Means, Gaussian Mixture Models (GMM), and Principal Component Analysis (PCA)
                  group nearby points into clusters or find compact axes that summarize the cloud.
                </li>
              </ul>
              <p>
                <strong>Why inductive bias matters:</strong> With finitely many points, infinitely many curves can pass
                through every training dot. Choosing a hypothesis family <MathFormula tex="\mathcal{H}" /> (lines,
                smooth curves, axis-aligned trees) lets the model generalize to unseen inputs instead of memorizing.
              </p>
              <Callout kind="invariant" title="Generalization Is the Only Goal">
                Achieving zero error on training rows is trivial (a hash table achieves 0.00 training error). The sole
                metric that matters is <strong>out-of-sample generalization error</strong> on unseen future inputs drawn
                under production constraints.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Elements of Statistical Learning (2nd ed., Ch. 1–2)',
              authors: 'Hastie, T., Tibshirani, R., & Friedman, J.',
              venue: 'Springer Series in Statistics',
              year: 2009,
            },
          ],
        },
        {
          id: 'train-val-test-split-intuition',
          title: 'Train, Validation & Test Splits: Why Memorizers Fail Unseen Data',
          subtitle:
            'Splitting historical rows into practice, tuning, and final-exam buckets to measure true generalization',
          tag: 'Basics · First Principles',
          fragments: 3,
          takeaway:
            'Training error only measures memory; true generalization is measured on a held-out Test set touched once after choosing hyperparameters on Validation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TrainValTestSplitSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Overfitting</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When a model memorizes random quirks or noise in its <strong>Train</strong> rows—like Model A
                      scoring <strong>0% train error</strong> yet <strong>40% test error</strong> on new rows it never
                      saw.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Generalization</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      The ability to score nearly as well on brand-new unseen inputs as on training data—like Model B
                      scoring <strong>8% train error</strong> and <strong>10% test error</strong> (just a 2-point gap).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Hyperparameter</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A knob <em>you</em> choose before training (such as tree depth or penalty strength{' '}
                      <MathFormula tex="\lambda" />). Pick knobs using <strong>Validation</strong> so the{' '}
                      <strong>Test</strong> set stays an honest final grade.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of preparing for a math exam with 10 past problems:
              </p>
              <ul>
                <li>
                  <strong>Train (Rows 1–6):</strong> Your homework set. The model studies these directly to adjust its
                  internal parameters <MathFormula tex="\theta" />.
                </li>
                <li>
                  <strong>Validation (Rows 7–8):</strong> Your practice quiz. You compare different model settings
                  (<em>hyperparameters</em>, like a straight line vs. a curved polynomial) and keep whichever scores best
                  here.
                </li>
                <li>
                  <strong>Test (Rows 9–10):</strong> The sealed final exam. You run your winning model here{' '}
                  <strong>once</strong> to report honest real-world accuracy. If you tweak the model to chase a higher
                  Test score, you have leaked the exam answers into your choices!
                </li>
              </ul>
              <Callout kind="invariant" title="Small Gap Beats Perfect Training Score">
                A model with 8% train error and 10% test error beats a memorizer with 0% train error and 40% test error
                every single time in production. Always judge models on held-out rows—never on the data they trained on.
              </Callout>
            </>
          ),
        },
        {
          id: 'splits-and-data-leakage-traps',
          title: 'Train / Validation / Test Splits & Three Production Data Leakage Traps',
          subtitle:
            'Isolating hyperparameter tuning from final evaluation, and preventing silent Root Mean Squared Error (RMSE) mirage in production',
          tag: 'Basics · Production Pitfalls',
          fragments: 3,
          takeaway:
            'Never fit scalers, imputers, or target encoders before splitting, never random-shuffle temporal sequences, and audit every feature timestamp for post-outcome target leakage.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Leaky vs. Leak-Free Scikit-Learn Pipeline"
                filename="leakage_audit.py"
                language="python"
                code={`# BUG 1 (Scaler Leakage): fits global mean/std on ALL rows!
X_scaled = StandardScaler().fit_transform(X_all)
X_tr, X_te, y_tr, y_te = train_test_split(X_scaled, y, test_size=0.2)

# BUG 2 (Temporal Leakage): random split leaks future t+1 into t
# BUG 3 (Target Leakage): feature 'chargeback_fee' only exists AFTER fraud!

# FIX: Chronological split + sklearn Pipeline (fits scaler ONLY on X_tr)
split_idx = int(len(df) * 0.8)  # sorted by event_ts
train_df, val_df = df.iloc[:split_idx], df.iloc[split_idx:]
pipe = Pipeline([("scaler", StandardScaler()), ("clf", LogisticRegression())])
pipe.fit(train_df[safe_features], train_df["y"])
val_probs = pipe.predict_proba(val_df[safe_features])[:, 1]`}
                steps={[
                  {
                    title: 'Scaler-Before-Split Trap',
                    lines: [1, 2, 3],
                    tag: 'BUG',
                    explanation:
                      'Calling fit_transform(X_all) leaks test-set mean, variance, or outlier bounds into training normalization—artificially inflating validation scores.',
                  },
                  {
                    title: 'Temporal & Target Leakage',
                    lines: [5, 6],
                    tag: 'CRITICAL',
                    explanation:
                      'Random shuffling lets future transactions predict past fraud; post-outcome columns like chargeback_fee are null at inference time.',
                  },
                  {
                    title: 'Chronological Split + Pipeline Isolation',
                    lines: [8, 9, 10, 11, 12, 13],
                    tag: 'FIX',
                    explanation:
                      'Sort by event timestamp first, wrap preprocessing in Pipeline so fit() touches train_df only, and hold test_df untouched until final sign-off.',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Train / Val / Test &amp; StandardScaler</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>StandardScaler</code> rescales each column to mean 0 and std 1. Wrap it inside a{' '}
                      <code>Pipeline</code> so it fits on <strong>Train</strong> only—never on <strong>Val</strong> or{' '}
                      <strong>Test</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. GroupKFold, SMOTE &amp; ASOF
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>GroupKFold</code> keeps all rows for one user together in either Train or Val. Only apply{' '}
                      <strong>SMOTE</strong> (synthetic minority oversampling) inside Train, and join historical tables
                      with point-in-time <strong>ASOF</strong> lookups (no future values).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Target Leakage &amp; ROC-AUC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>ROC-AUC</strong> scores ranking quality from 0.5 (random) to 1.0 (perfect). If offline
                      ROC-AUC hits &gt;0.99 yet collapses live, suspect a feature recorded <em>after</em> the outcome
                      occurred.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Data leakage is the #1 reason classical ML models pass offline review and fail in production:
              </p>
              <ul>
                <li>
                  <strong>Preprocessing Leakage:</strong> Scaling, PCA, median imputation, oversampling (SMOTE), or
                  target encoding computed before splitting injects test statistics into training.
                </li>
                <li>
                  <strong>Target (Time-Travel) Leakage:</strong> Joining a mutable warehouse table (e.g.{' '}
                  <code>users.account_status</code>) instead of an immutable point-in-time snapshot leaks future bans
                  or refunds into historical training rows (covered deeply with <code>ASOF</code> joins in Ch 2).
                </li>
                <li>
                  <strong>Validation Set Overfitting:</strong> Running 500 Optuna trials against one validation split
                  turns the validation set into a training set; always keep a sealed holdout test split.
                </li>
              </ul>
              <Callout kind="pitfall" title="Real Production Incident Pattern">
                A classic healthcare ML bug: a pneumonia mortality classifier learned that patients imaged on portable
                X-ray machines had much higher risk—not from lung pixels, but because portable scanners were only
                wheeled into intensive care units. Auditing feature causality prevents deployment embarrassment.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Leakage in Data Mining: Formulation, Detection, and Avoidance',
              authors: 'Kaufman, S., Rosset, S., Perlich, C., & Stitelman, O.',
              venue: 'ACM Transactions on Knowledge Discovery from Data (TKDD), 6(4)',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-splits-leakage',
          title: 'Diagnostic Check: Splits & Production Data Leakage',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.1',
          takeaway:
            'Always split chronologically (or by entity group) before fitting any scaler, imputer, or encoder, and reject features populated after prediction time.',
          visual: (
            <CheckQuestion
              scenario="An engineer builds a credit-default model using 100k historical loans. Offline validation Receiver Operating Characteristic Area Under Curve (ROC-AUC) reaches 0.992, but live Application Programming Interface (API) deployment drops to 0.61. Inspection shows: (1) StandardScaler().fit_transform(X) ran before train_test_split, and (2) feature 'days_past_due_at_close' was included."
              prompt="Which issue primarily explains the catastrophic 0.992 → 0.61 live collapse?"
              options={[
                {
                  id: 'a',
                  label: 'Scaler-before-split alone caused a 0.38 AUC drop',
                  detail: 'Global mean/std shift normally degrades AUC by 35+ points.',
                },
                {
                  id: 'b',
                  label: 'Target leakage in days_past_due_at_close (unknown at loan application time)',
                  detail: 'Post-outcome features correlate nearly 1:1 offline but are zero/null at live inference.',
                },
                {
                  id: 'c',
                  label: 'Train_test_split lacked stratification across features',
                  detail: 'Stratifying on continuous inputs is required for linear models.',
                },
                {
                  id: 'd',
                  label: 'Missing L1 regularization prevented feature normalization',
                  detail: 'Lasso automatically strips post-outcome features without auditing timestamps.',
                },
              ]}
              correctId="b"
              explanation="While fitting StandardScaler on the full dataset is indeed preprocessing leakage (usually causing mild optimism), a 0.992 → 0.61 cliff is the classic signature of post-outcome target leakage: 'days_past_due_at_close' is recorded months after loan origination and does not exist at application inference time."
            />
          ),
          notes: (
            <>
              <p>
                Whenever offline performance looks "too good to be true," inspect top feature importances immediately.
                Here is why each distractor fails:
              </p>
              <ul>
                <li>
                  <strong>Why A fails:</strong> Fitting <code>StandardScaler</code> before splitting is real leakage,
                  but shifting mean/std slightly across 100k rows rarely causes a catastrophic 0.38 AUC cliff—it usually
                  inflates scores by 0.005–0.02.
                </li>
                <li>
                  <strong>Why B is right:</strong> <code>days_past_due_at_close</code> only exists months{' '}
                  <em>after</em> a loan closes. Offline it practically gives away the label (0.992), while at live
                  application time it is missing or zero, collapsing accuracy to 0.61.
                </li>
                <li>
                  <strong>Why C fails:</strong> Stratification preserves discrete class ratios (e.g., default rate),
                  not continuous input features, and would never explain a 0.38 collapse.
                </li>
                <li>
                  <strong>Why D fails:</strong> Regularization shrinks noisy weights, but it will actually{' '}
                  <em>reward</em> a target-leakage column because that column genuinely reduces training loss!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'linear-and-logistic-regression',
      number: '1.1.2',
      title: 'Linear Regression (OLS & Gradient Descent) & Logistic Classification',
      depth: 'mechanism',
      summary:
        'Ordinary Least Squares closed-form Normal Equation vs. iterative Gradient Descent, Gauss–Markov optimality, and Logistic Regression Binary Cross-Entropy convex derivation.',
      prerequisites: ['Section 1.1.1 (Features, targets, empirical loss, clean train/val/test splits)'],
      terms: [
        'Ordinary Least Squares (OLS)',
        'Normal Equation',
        'Gauss–Markov Theorem',
        'Logistic Regression',
        'Binary Cross-Entropy (BCE)',
        'Softmax',
      ],
      slides: [
        {
          id: 'linear-regression-loss-surface-gd-by-hand',
          title: 'Loss Surface & Gradient Descent by Hand: One Step on 4 Points',
          subtitle:
            'Exact hand-traced MSE, derivative, and weight update on (1, 2.5), (2, 5.5), (3, 7.5), (4, 8.5) with b = 1.0 fixed',
          tag: 'First Principles · Worked Arithmetic',
          fragments: 3,
          takeaway:
            'The gradient ∂J/∂w points uphill; stepping opposite it by η = 0.05 moves w from 0.0 to 1.5 and slashes Mean Squared Error (MSE) 14× from 30.25 down to 2.125 in a single update.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LossSurfaceAndGdStepSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. MSE at <span style={{ textTransform: 'none' }}>w₀ = 0.0</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Predictions <MathFormula tex="\hat{y}_i = 1.0" /> give errors{' '}
                      <MathFormula tex="\hat{y}_i - y_i = [-1.5, -4.5, -6.5, -7.5]" />. Squaring &amp; averaging:
                      <MathFormula tex="(2.25 + 20.25 + 42.25 + 56.25)/4 = 121/4 = \mathbf{30.25}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Gradient &amp; Update</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\frac{\partial J}{\partial w} = \frac{2}{4}\sum x_i(\hat{y}_i - y_i) = \frac{1}{2}(-1.5 - 9.0 - 19.5 - 30.0) = \mathbf{-30.0}" />
                      . With <MathFormula tex="\eta = 0.05" />:{' '}
                      <MathFormula tex="w_1 = 0.0 - 0.05(-30.0) = \mathbf{1.5}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. New MSE at <span style={{ textTransform: 'none' }}>w₁ = 1.5</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      New <MathFormula tex="\hat{y} = [2.5, 4.0, 5.5, 7.0]" /> → residuals{' '}
                      <MathFormula tex="[0, -1.5, -2.0, -1.5]" />.{' '}
                      <MathFormula tex="\text{MSE} = (0 + 2.25 + 4.0 + 2.25)/4 = 8.5/4 = \mathbf{2.125}" /> (14× drop!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before seeing matrix equations, trace one complete Gradient Descent step by hand using the exact same
                4 points that appear on the next slide: <code>(1, 2.5), (2, 5.5), (3, 7.5), (4, 8.5)</code>, fixing the
                intercept at <MathFormula tex="b = 1.0" /> so the line is <MathFormula tex="\hat{y} = 1.0 + w x" />:
              </p>
              <ol>
                <li>
                  <strong>Start with a flat guess</strong> <MathFormula tex="w_0 = 0.0" />: every prediction is{' '}
                  <MathFormula tex="1.0" />. The residuals <MathFormula tex="\hat{y}_i - y_i" /> are{' '}
                  <MathFormula tex="-1.5, -4.5, -6.5, -7.5" />. Mean Squared Error (MSE) is{' '}
                  <MathFormula tex="(1.5^2 + 4.5^2 + 6.5^2 + 7.5^2)/4 = (2.25 + 20.25 + 42.25 + 56.25)/4 = 121/4 = 30.25" />.
                </li>
                <li>
                  <strong>Compute the downhill slope (gradient):</strong> By the chain rule,{' '}
                  <MathFormula tex="\frac{\partial}{\partial w}(\hat{y}_i - y_i)^2 = 2x_i(\hat{y}_i - y_i)" />. Average
                  over 4 rows: <MathFormula tex="\frac{1}{2}[1(-1.5) + 2(-4.5) + 3(-6.5) + 4(-7.5)] = \frac{1}{2}(-60.0) = -30.0" />.
                  Negative means increasing <MathFormula tex="w" /> makes the loss go <em>down</em>!
                </li>
                <li>
                  <strong>Take one step with learning rate</strong> <MathFormula tex="\eta = 0.05" />:{' '}
                  <MathFormula tex="w_1 = w_0 - \eta \cdot (-30.0) = 0.0 + 1.5 = 1.5" />.
                </li>
                <li>
                  <strong>Re-check MSE at</strong> <MathFormula tex="w_1 = 1.5" />: Predictions jump to{' '}
                  <MathFormula tex="[2.5, 4.0, 5.5, 7.0]" />, leaving residuals{' '}
                  <MathFormula tex="[0.0, -1.5, -2.0, -1.5]" />. New MSE is{' '}
                  <MathFormula tex="(0 + 2.25 + 4.00 + 2.25)/4 = 8.5/4 = 2.125" />—over a 14× drop in one step, right
                  next to the exact optimum <MathFormula tex="w^* = 2.0" /> (<MathFormula tex="\text{MSE} = 0.25" />)!
                </li>
              </ol>
              <Callout kind="pitfall" title="What If η Is Too Large?">
                On this parabola <MathFormula tex="J(w) = 7.5(w-2)^2 + 0.25" />, curvature is{' '}
                <MathFormula tex="J''(w) = 15" />. If you picked <MathFormula tex="\eta = 0.2" />, step 1 would jump to{' '}
                <MathFormula tex="w_1 = 0 - 0.2(-30) = 6.0" />, overshooting past <MathFormula tex="w^* = 2" /> and
                blowing MSE up to 120.25!
              </Callout>
            </>
          ),
        },
        {
          id: 'linear-regression-ols-vs-gd',
          title: 'Linear Regression: OLS Normal Equation vs. Iterative Gradient Descent',
          subtitle:
            'Minimizing Mean Squared Error (MSE) via closed-form Ordinary Least Squares (OLS) vs. O(nd) Gradient Descent (GD), plus Gauss–Markov BLUE guarantees',
          tag: 'Theory & Mechanism · Regression',
          fragments: 3,
          takeaway:
            'OLS projects y orthogonally onto col(X) via ŵ = (XᵀX)⁻¹Xᵀy in O(nd² + d³) time, achieves Gauss–Markov Best Linear Unbiased Estimator (BLUE) minimum variance, and gives way to O(Tnd) Gradient Descent when d is large.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OlsGeometryAndResidualsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Normal Equation</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Setting <MathFormula tex="\nabla_w \|Xw - y\|_2^2 = 2X^T(Xw - y) = 0" /> gives{' '}
                      <MathFormula tex="\hat{w} = (X^T X)^{-1} X^T y" />. Exact in 1 step—solved via{' '}
                      <strong>SVD</strong> (factoring <MathFormula tex="X" /> into clean orthogonal pieces) when{' '}
                      <strong>condition number <MathFormula tex="\kappa(X)" /></strong> (stretch ratio: large = unstable
                      inversion) is high.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. When GD Beats Closed-Form</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Inverting <MathFormula tex="d \times d" /> costs <MathFormula tex="O(d^3)" />. At{' '}
                      <MathFormula tex="d = 10^5" /> sparse features, <MathFormula tex="d^3 = 10^{15}" /> ops stalls;
                      iterative <strong>Gradient Descent (GD)</strong> updates{' '}
                      <MathFormula tex="w \leftarrow w - \eta \frac{2}{n}X^T(Xw - y)" /> in <MathFormula tex="O(nd)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Gauss–Markov BLUE</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If errors satisfy <MathFormula tex="\mathbb{E}[\varepsilon]=0" /> and constant variance{' '}
                      <MathFormula tex="\text{Var}(\varepsilon)=\sigma^2 I" />, OLS is the{' '}
                      <strong>Best Linear Unbiased Estimator (BLUE)</strong>—lowest variance without assuming Gaussianity!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of the diagram together:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 — Worked 4-Point Fit:</strong> On{' '}
                  <MathFormula tex="(1, 2.5), (2, 5.5), (3, 7.5), (4, 8.5)" />, the closed-form solution gives{' '}
                  <MathFormula tex="\hat{y} = 1.0 + 2.0x" /> with predictions <MathFormula tex="[3, 5, 7, 9]" /> and
                  residuals <MathFormula tex="r = [-0.5, +0.5, +0.5, -0.5]" />. Notice{' '}
                  <MathFormula tex="\sum r_i = 0" /> and{' '}
                  <MathFormula tex="\sum x_i r_i = 1(-0.5) + 2(0.5) + 3(0.5) + 4(-0.5) = 0" />, confirming{' '}
                  <MathFormula tex="X^T r = 0" /> directly! The MSE is <MathFormula tex="(4 \times 0.25)/4 = 0.25" />.
                </li>
                <li>
                  <strong>Panel 2 — Orthogonal Projection Geometry:</strong> Every linear combination{' '}
                  <MathFormula tex="Xw" /> lives inside the flat sheet <MathFormula tex="\text{col}(X)" />. The target
                  vector <MathFormula tex="y" /> floats outside that sheet, so the shortest distance from{' '}
                  <MathFormula tex="y" /> to <MathFormula tex="\text{col}(X)" /> drops straight down at a 90° right
                  angle: residual <MathFormula tex="r = y - X\hat{w} \perp \text{col}(X)" />.
                </li>
                <li>
                  <strong>Numerical Stability in Libraries:</strong> <code>np.linalg.lstsq</code> and{' '}
                  <code>sklearn.LinearRegression</code> never form <MathFormula tex="(X^TX)^{-1}" /> explicitly because
                  squaring <MathFormula tex="X" /> squares the condition number <MathFormula tex="\kappa(X)^2" />; they
                  use QR or Singular Value Decomposition (SVD) factorization instead.
                </li>
              </ul>
              <Callout kind="production" title="OLS Scaling Thresholds">
                Closed-form QR/SVD shines for <MathFormula tex="d \le 10^4" /> dense features. Beyond{' '}
                <MathFormula tex="d \ge 50{,}000" /> (e.g., bag-of-words or hashed ad-click features), use{' '}
                <code>SGDRegressor</code> or L-BFGS so memory stays <MathFormula tex="O(d)" /> instead of{' '}
                <MathFormula tex="O(d^2)" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Elements of Statistical Learning (Ch. 3: Linear Methods for Regression)',
              authors: 'Hastie, T., Tibshirani, R., & Friedman, J.',
              venue: 'Springer',
              year: 2009,
            },
          ],
        },
        {
          id: 'logistic-regression-bce-derivation',
          title: 'Logistic Regression: Sigmoid Calibration, Log-Loss Convexity & Softmax',
          subtitle:
            'Deriving Binary Cross-Entropy (BCE) from Bernoulli Maximum Likelihood Estimation (MLE) and proving global convexity',
          tag: 'Theory & Mechanism · Classification',
          fragments: 2,
          takeaway:
            'Logistic Regression composes linear log-odds z = wᵀx + b with σ(z) = 1/(1+e⁻ᶻ) under convex Binary Cross-Entropy, giving clean gradient (1/n)Xᵀ(σ(Xw) − y) and calibrated probabilities.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Binary Cross-Entropy (Log-Loss) & Convexity Derivation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Log-Odds & Sigmoid Probability',
                    tex: 'z = w^T x + b, \\qquad p = \\sigma(z) = \\frac{1}{1 + e^{-z}} \\in (0, 1), \\qquad \\log\\frac{p}{1-p} = z',
                    note: 'The sigmoid maps unbounded linear log-odds z to a calibrated Bernoulli probability p = P(y=1 | x).',
                  },
                  {
                    label: 'Bernoulli Maximum Likelihood (MLE) → Negative Log-Likelihood',
                    tex: '\\mathcal{L}_{\\text{BCE}}(w) = -\\frac{1}{n}\\sum_{i=1}^n \\Big[ y_i \\log p_i + (1 - y_i)\\log(1 - p_i) \\Big]',
                    note: 'Minimizing Binary Cross-Entropy (Log-Loss) equals maximizing the Bernoulli log-likelihood of observed labels yᵢ ∈ {0,1}.',
                  },
                  {
                    label: 'Clean Gradient Using σ′(z) = p(1 − p)',
                    tex: '\\frac{\\partial \\ell_i}{\\partial z_i} = p_i - y_i \\quad\\implies\\quad \\nabla_w \\mathcal{L}_{\\text{BCE}}(w) = \\frac{1}{n} X^T (\\sigma(Xw) - y)',
                    note: 'Unlike MSE + sigmoid (which plateaus when wrong), the pᵢ − yᵢ gradient grows linearly with error magnitude.',
                  },
                  {
                    label: 'Global Convexity Proof (Positive Semi-Definite Hessian)',
                    tex: '\\mathbf{H} = \\nabla_w^2 \\mathcal{L}_{\\text{BCE}}(w) = \\frac{1}{n} X^T \\operatorname{diag}\\big(p_i(1-p_i)\\big) X \\succeq 0',
                    note: 'Since pᵢ(1−pᵢ) > 0 everywhere, the Hessian is positive semi-definite—every local minimum is a global minimum!',
                  },
                ]}
              />
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.45rem 1.25rem',
                  padding: '0.45rem 0.75rem',
                  borderRadius: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>
                  <strong>1-Row Feel (true label y = 1):</strong>
                </span>
                <span>
                  Confident &amp; right: <MathFormula tex="p = 0.8 \implies -\ln(0.8) = \mathbf{0.22}" />
                </span>
                <span>
                  Confident &amp; wrong: <MathFormula tex="p = 0.1 \implies -\ln(0.1) = \mathbf{2.30}" /> (10× penalty!)
                </span>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Linear Decision Boundary &amp; Calibration</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Predicting <MathFormula tex="\hat{y}=1" /> at <MathFormula tex="p \ge 0.5" /> corresponds to the
                      hyperplane <MathFormula tex="w^T x + b = 0" />. Because Log-Loss is a{' '}
                      <strong>strictly proper scoring rule</strong>, predicted probabilities <MathFormula tex="p" />{' '}
                      reflect true empirical frequencies (e.g., 80% of 0.8 predictions are positive).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Multiclass Softmax Extension</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="C" /> classes, compute logits <MathFormula tex="z_k = w_k^T x + b_k" /> and
                      normalize via <MathFormula tex="P(y=k \mid x) = \frac{e^{z_k}}{\sum_{j=1}^C e^{z_j}}" /> under
                      categorical cross-entropy <MathFormula tex="-\sum_k \mathbb{I}[y=k]\log P(y=k \mid x)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the striking parallel between OLS and Logistic Regression gradients:
              </p>
              <ul>
                <li>
                  OLS gradient: <MathFormula tex="\frac{2}{n} X^T (Xw - y)" />.
                </li>
                <li>
                  Logistic gradient: <MathFormula tex="\frac{1}{n} X^T (\sigma(Xw) - y)" />.
                </li>
              </ul>
              <p>
                Both belong to the Generalized Linear Model (GLM) exponential family where the gradient is{' '}
                <MathFormula tex="X^T (\hat{y} - y)" />!
              </p>
              <Callout kind="pitfall" title="Separable Data Weight Explosion">
                If training classes are 100% linearly separable and regularization <MathFormula tex="\lambda = 0" />,
                logistic MLE pushes <MathFormula tex="\|w\|_2 \to \infty" /> so <MathFormula tex="\sigma(w^Tx) \to 0/1" />.
                Always pair Logistic Regression with L2 (<MathFormula tex="C = 1/\lambda" />) or L1 regularization!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Pattern Recognition and Machine Learning (Ch. 4.3: Probabilistic Discriminative Models)',
              authors: 'Bishop, C. M.',
              venue: 'Springer',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-ols-logistic',
          title: 'Diagnostic Check: OLS Complexity & Logistic Regression',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.2',
          takeaway:
            'Normal equations bottleneck at O(d³) for high-dimensional features (pushing production systems to iterative solvers), while Logistic Regression requires regularization on linearly separable classes.',
          visual: (
            <CheckQuestion
              scenario="A tabular Click-Through Rate (CTR) pipeline has n = 2,000,000 rows and d = 120,000 sparse one-hot features. An engineer considers solving Ordinary Least Squares (OLS) via (XᵀX)⁻¹Xᵀy directly, and also trains an unregularized (λ = 0) Logistic Regression on a subset of 500 linearly separable rows."
              prompt="What happens to the two approaches respectively?"
              options={[
                {
                  id: 'a',
                  label: 'OLS runs in O(nd) quickly; unregularized Logistic converges to w = 0',
                  detail: 'Inverting a 120k × 120k matrix takes milliseconds on modern CPUs.',
                },
                {
                  id: 'b',
                  label: 'OLS fails Gauss–Markov bias; Logistic hits non-convex saddle points',
                  detail: 'Binary Cross-Entropy has multiple disconnected local minima.',
                },
                {
                  id: 'c',
                  label: 'Gradient Descent takes O(d³) per step; Logistic MSE outperforms Log-Loss',
                  detail: 'Iterative gradient steps require inverting XᵀX at every iteration.',
                },
                {
                  id: 'd',
                  label: 'OLS hits O(d³) / O(d²) memory wall on 120k×120k; unregularized Logistic weights diverge ‖w‖ → ∞',
                  detail: 'Direct matrix inversion explodes in time/RAM, and separable MLE drives logits to ±∞.',
                },
              ]}
              correctId="d"
              explanation="Forming and inverting a 120,000 × 120,000 XᵀX matrix takes ~115 GB in 64-bit Floating-Point (FP64) Random Access Memory (RAM) and O(d³) ≈ 1.7×10¹⁵ ops, whereas Stochastic Gradient Descent (SGD) or Limited-memory BFGS (L-BFGS) takes O(nnz) per pass. Meanwhile, on linearly separable data without L2 penalty, Log-Loss keeps decreasing as ‖w‖ → ∞ to push σ(z) closer to 0 and 1."
            />
          ),
          notes: (
            <>
              <p>
                Here is why each distractor fails on both parts of the question:
              </p>
              <ul>
                <li>
                  <strong>Why A fails:</strong> Forming and inverting a 120k × 120k matrix takes ~115 GB RAM and{' '}
                  <MathFormula tex="O(d^3) \approx 1.7 \times 10^{15}" /> ops—not milliseconds. And unregularized
                  Logistic pushes weights <em>outward</em> toward <MathFormula tex="\pm\infty" />, not zero.
                </li>
                <li>
                  <strong>Why B fails:</strong> OLS remains unbiased under Gauss–Markov (its problem here is compute and
                  memory, not bias), and Logistic Cross-Entropy has a positive semi-definite Hessian—meaning it is
                  globally convex with zero bad saddle points!
                </li>
                <li>
                  <strong>Why C fails:</strong> Iterative Gradient Descent avoids matrix inversion altogether (each step
                  costs only <MathFormula tex="O(\text{nnz})" /> on sparse rows), and MSE + sigmoid is non-convex with
                  vanishing gradients when confident and wrong.
                </li>
                <li>
                  <strong>Why D is right:</strong> <code>sklearn.linear_model.LogisticRegression</code> enables L2
                  regularization (<code>C=1.0</code>) by default precisely to prevent weight divergence on separable
                  splits, while iterative solvers bypass the <MathFormula tex="O(d^3)" /> wall.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'bias-variance-regularization-cv',
      number: '1.1.3',
      title: 'Bias–Variance Decomposition, L1/L2 Regularization & Cross-Validation',
      depth: 'mechanism',
      summary:
        'Formal Bias² + Variance + σ² theorem, geometric L2 Ridge shrinkage vs. L1 Lasso feature-selection sparsity, feature scaling invariants, and Cross-Validation.',
      prerequisites: ['Section 1.1.2 (Linear/Logistic loss functions, gradients, regularization motivation)'],
      terms: [
        'Bias–Variance Trade-Off',
        'Ridge Regression (L2)',
        'Lasso (L1)',
        'Cross-Validation (CV)',
        'Feature Scaling',
      ],
      slides: [
        {
          id: 'bias-variance-intuition-visual',
          title: 'Bias–Variance Intuition: Underfit vs. Right Fit vs. Overfit',
          subtitle:
            'Visualizing systematic miss (Bias) vs. sample-to-sample wiggle (Variance) before the formal expectation proof',
          tag: 'Basics · Visual Intuition',
          fragments: 2,
          takeaway:
            'Bias measures how far your average prediction misses the true curve; Variance measures how wildly your curve jumps when trained on a fresh random sample of data.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BiasVarianceIntuitionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Dartboard Analogy</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Imagine throwing one dart per training set. <strong>High Bias</strong> = darts land tightly
                      together, far from the bullseye (consistently wrong). <strong>High Variance</strong> = darts
                      scatter everywhere across the board (sensitive to which rows you drew).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">4-Run Prediction Table at One Test Point (True y = 10)</div>
                    <table
                      style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                          <th style={{ textAlign: 'left', padding: '0.15rem 0' }}>Model</th>
                          <th style={{ textAlign: 'center', padding: '0.15rem 0' }}>4 Runs</th>
                          <th style={{ textAlign: 'center', padding: '0.15rem 0' }}>Avg</th>
                          <th style={{ textAlign: 'right', padding: '0.15rem 0' }}>Issue</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: '0.15rem 0', color: 'var(--warn)' }}>Deg-1</td>
                          <td style={{ textAlign: 'center' }}>6, 6, 7, 5</td>
                          <td style={{ textAlign: 'center' }}>6.0</td>
                          <td style={{ textAlign: 'right', color: 'var(--warn)' }}>Bias (off 4)</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.15rem 0', color: 'var(--ok)' }}>Deg-3</td>
                          <td style={{ textAlign: 'center' }}>9.8, 10.2, 9.9, 10.1</td>
                          <td style={{ textAlign: 'center' }}>10.0</td>
                          <td style={{ textAlign: 'right', color: 'var(--ok)' }}>Balanced ✓</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.15rem 0', color: 'var(--danger)' }}>Deg-9</td>
                          <td style={{ textAlign: 'center' }}>3, 17, 5, 15</td>
                          <td style={{ textAlign: 'center' }}>10.0</td>
                          <td style={{ textAlign: 'right', color: 'var(--danger)' }}>Variance!</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle trap in the 4-run table above: the overly flexible Degree-9 model actually has an{' '}
                <em>average</em> prediction of 10.0 (zero bias!), yet on any single real dataset it spits out 3 or 17—making
                it wildly unreliable in production!
              </p>
              <ul>
                <li>
                  <strong>Panel A (Degree-1, High Bias):</strong> Too simple to bend with the curve. Retraining on 10×
                  more data still gives a flat line missing the arch.
                </li>
                <li>
                  <strong>Panel B (Degree-3, Balanced):</strong> Matches the underlying curve without chasing tiny
                  random offsets—both train and validation errors stay low.
                </li>
                <li>
                  <strong>Panel C (Degree-9, High Variance):</strong> Passes through every single training dot (train
                  error ≈ 0) while swooping wildly between points—validation error spikes!
                </li>
              </ul>
              <Callout kind="invariant" title="Diagnostic Rule Before Tuning">
                Always check <strong>train error vs. validation error</strong> before buying more data or bigger
                models. More rows only fix high Variance (Panel C)—they cannot bend a rigid model out of high Bias
                (Panel A).
              </Callout>
            </>
          ),
        },
        {
          id: 'bias-variance-decomposition',
          title: 'The Exact Bias–Variance Decomposition Theorem',
          subtitle:
            'Decomposing Expected Mean Squared Error (MSE) across random training datasets D into Bias², Variance, and Irreducible Noise σ²',
          tag: 'Formal Theory · Generalization',
          fragments: 3,
          takeaway:
            'Expected prediction MSE equals Bias² (systematic underfitting) + Variance (sensitivity to training samples) + σ² (irreducible label noise ceiling).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Exact Bias² + Variance + σ² Decomposition (y = f(x) + ε, E[ε]=0, Var(ε)=σ²)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Expand Expected Prediction Error around Mean Model f̄(x) = E_D[f̂_D(x)]',
                    tex: '\\mathbb{E}_{\\mathcal{D},\\varepsilon}[(y - \\hat{f})^2] = \\mathbb{E}_{\\mathcal{D},\\varepsilon}\\big[(f + \\varepsilon - \\bar{f} + \\bar{f} - \\hat{f})^2\\big]',
                    note: 'Add and subtract the average predictor f̄(x) across all hypothetical training datasets D of size n.',
                  },
                  {
                    label: 'Cancel Noise Cross-Terms (ε Independent of D)',
                    tex: '= \\mathbb{E}_{\\mathcal{D}}\\big[(f - \\bar{f} + \\bar{f} - \\hat{f})^2\\big] + \\mathbb{E}_\\varepsilon[\\varepsilon^2] + 2\\underbrace{\\mathbb{E}[\\varepsilon]}_{=0}\\mathbb{E}_{\\mathcal{D}}[f - \\hat{f}]',
                    note: 'Because label noise ε on the test point is independent of the training set D and has E[ε]=0, the noise cross-term vanishes.',
                  },
                  {
                    label: 'Cancel Model Cross-Term (E_D[f̄ − f̂] = 0)',
                    tex: '= (f - \\bar{f})^2 + \\mathbb{E}_{\\mathcal{D}}[(\\hat{f} - \\bar{f})^2] + 2(f - \\bar{f})\\underbrace{\\mathbb{E}_{\\mathcal{D}}[\\bar{f} - \\hat{f}]}_{=0} + \\sigma^2',
                    note: 'Since (f − f̄) is deterministic with respect to D, factoring it out leaves E_D[f̄ − f̂] = f̄ − f̄ = 0.',
                  },
                  {
                    label: 'Final Three-Term Identity',
                    tex: '\\text{MSE}(x) = \\underbrace{\\big(\\mathbb{E}_{\\mathcal{D}}[\\hat{f}(x)] - f(x)\\big)^2}_{\\text{Bias}^2} + \\underbrace{\\text{Var}_{\\mathcal{D}}(\\hat{f}(x))}_{\\text{Variance}} + \\underbrace{\\sigma^2}_{\\text{Irreducible Noise}}',
                    note: 'Simple/over-regularized models suffer high Bias²; overly flexible models on finite n suffer high Variance.',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. High Bias (Underfitting)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Both Train MSE and Validation MSE remain high and close together. Adding more rows will{' '}
                      <strong>not</strong> fix underfitting—you need richer features, lower <MathFormula tex="\lambda" />,
                      or non-linear models.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. High Variance (Overfitting)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Large gap between low Train MSE and high Validation MSE. Fix with more data <MathFormula tex="n" />,
                      stronger regularization <MathFormula tex="\lambda" />, feature selection, or bagging ensembles.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      3. Irreducible Floor <span style={{ textTransform: 'none' }}>σ²</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Unobserved confounders and sensor noise create a hard ceiling <MathFormula tex="\sigma^2" />.
                      Chasing Train MSE below <MathFormula tex="\sigma^2" /> guarantees overfitting!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk patiently through each of the 4 steps in the derivation above—only elementary algebra and linearity
                of expectation are used:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Add &amp; subtract the mean predictor):</strong> Suppose we could collect many fresh
                  training sets <MathFormula tex="\mathcal{D}" /> of size <MathFormula tex="n" />, fit a model{' '}
                  <MathFormula tex="\hat{f}_{\mathcal{D}}(x)" /> on each, and average them into{' '}
                  <MathFormula tex="\bar{f}(x)" />. Insert <MathFormula tex="-\bar{f} + \bar{f}" /> inside{' '}
                  <MathFormula tex="(y - \hat{f})^2" /> (which adds zero) so we can separate systematic miss from
                  dataset-to-dataset wobble.
                </li>
                <li>
                  <strong>Step 2 (Drop the label-noise cross-term):</strong> Test noise{' '}
                  <MathFormula tex="\varepsilon" /> is zero-mean and independent of which training set{' '}
                  <MathFormula tex="\mathcal{D}" /> we sampled. Factoring out{' '}
                  <MathFormula tex="\mathbb{E}[\varepsilon] = 0" /> wipes out the cross-term, leaving only{' '}
                  <MathFormula tex="\mathbb{E}[\varepsilon^2] = \sigma^2" />.
                </li>
                <li>
                  <strong>Step 3 (Drop the model cross-term):</strong> Because the true function{' '}
                  <MathFormula tex="f(x)" /> and average model <MathFormula tex="\bar{f}(x)" /> do not depend on a single
                  draw of <MathFormula tex="\mathcal{D}" />, pull <MathFormula tex="2(f - \bar{f})" /> outside the
                  expectation. What remains is <MathFormula tex="\mathbb{E}[\bar{f} - \hat{f}] = \bar{f} - \bar{f} = 0" />.
                </li>
                <li>
                  <strong>Step 4 (Read the diagnostic compass):</strong> Expected MSE splits cleanly into{' '}
                  <MathFormula tex="\text{Bias}^2 + \text{Variance} + \sigma^2" />. High train &amp; val error means
                  Bias (add capacity); low train &amp; high val error means Variance (regularize or collect more rows).
                </li>
              </ol>
              <Callout kind="research" title="Preview to Chapter 2: Double Descent">
                Classical U-shaped Bias–Variance curves govern underparameterized models (<MathFormula tex="d < n" />).
                In Chapter 2 we examine what happens right at the interpolation threshold <MathFormula tex="d \approx n" />{' '}
                and why overparameterized deep networks (<MathFormula tex="d \gg n" />) exhibit Double Descent!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Neural Networks and the Bias/Variance Dilemma',
              authors: 'Geman, S., Bienenstock, E., & Doursat, R.',
              venue: 'Neural Computation, 4(1), pp. 1–58',
              year: 1992,
            },
          ],
        },
        {
          id: 'ridge-l2-vs-lasso-l1-scaling',
          title: 'L2 Ridge Shrinkage vs. L1 Lasso Sparsity & Feature Normalization',
          subtitle:
            'Penalized risk for Least Absolute Shrinkage and Selection Operator (Lasso) vs. Ridge, collinearity invertibility, and mandatory Z-score scaling',
          tag: 'Mechanism · Regularization',
          fragments: 3,
          takeaway:
            'L2 Ridge guarantees an invertible (XᵀX + λI)⁻¹ solution under collinearity, L1 Lasso diamond corners induce exact 0 feature selection, and both fail unless features share a standardized scale.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <RidgeVsLassoGeometrySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. L2 Ridge Closed-Form</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\min_w \|Xw - y\|_2^2 + \lambda\|w\|_2^2 \implies \hat{w} = (X^TX + \lambda I)^{-1}X^Ty" />
                      . Adding <MathFormula tex="\lambda &gt; 0" /> to eigenvalues makes{' '}
                      <MathFormula tex="X^TX + \lambda I" /> strictly positive definite even when{' '}
                      <MathFormula tex="d &gt; n" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. L1 Lasso Sparsity &amp; ElasticNet</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\lambda \|w\|_1" /> has constant subgradient <MathFormula tex="\pm \lambda" />{' '}
                      near zero, driving irrelevant coefficients to exact <MathFormula tex="0" />.{' '}
                      <strong>ElasticNet</strong> mixes <MathFormula tex="\lambda_1 \|w\|_1 + \lambda_2 \|w\|_2^2" />{' '}
                      to group correlated predictors.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Mandatory Feature Scaling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="x_1" /> is in meters (<MathFormula tex="10^0" />) and <MathFormula tex="x_2" />{' '}
                      is in mm (<MathFormula tex="10^3" />), <MathFormula tex="w_1" /> is <MathFormula tex="1000\times" />{' '}
                      larger, so <MathFormula tex="\lambda w_1^2" /> penalizes <MathFormula tex="x_1" />{' '}
                      <MathFormula tex="10^6\times" /> harder! Standardize{' '}
                      <MathFormula tex="x'_j = \frac{x_j - \mu_j}{\sigma_j}" /> first (never penalize intercept{' '}
                      <MathFormula tex="b" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>Gradient Descent speed</strong> depends directly on feature scaling: unscaled
                features (<MathFormula tex="10^0" /> vs. <MathFormula tex="10^6" />) stretch the MSE loss bowl into a
                razor-thin canyon (huge condition number <MathFormula tex="\kappa = \lambda_{\max}/\lambda_{\min}" />),
                forcing tiny learning rates to avoid oscillation. Z-score standardization turns the canyon into a rounder
                bowl so GD converges orders of magnitude faster.
              </p>
              <Callout kind="invariant" title="Never Regularize the Intercept Bias b">
                Penalizing the constant offset <MathFormula tex="b" /> makes predictions depend on arbitrary target
                shifts (adding +100 to all <MathFormula tex="y_i" /> would pull predictions downward). Standard
                implementations penalize only feature slopes <MathFormula tex="w_1,\dots,w_d" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Ridge Regression: Biased Estimation for Nonorthogonal Problems',
              authors: 'Hoerl, A. E., & Kennard, R. W.',
              venue: 'Technometrics, 12(1), pp. 55–67',
              year: 1970,
            },
            {
              label: 'Regression Shrinkage and Selection via the Lasso',
              authors: 'Tibshirani, R.',
              venue: 'Journal of the Royal Statistical Society Series B, 58(1), pp. 267–288',
              year: 1996,
            },
          ],
        },
        {
          id: 'cross-validation-mechanics',
          title: 'Cross-Validation (CV): Stratified, Group & Time-Series Protocols',
          subtitle:
            'Using k-fold Cross-Validation (CV) to reduce validation variance while respecting entity and temporal dependencies',
          tag: 'Mechanism · Evaluation',
          fragments: 2,
          takeaway:
            'k-Fold CV averages k held-out evaluations to cut validation variance, using Stratified folds for imbalanced classes, Group folds for shared users, and Walk-Forward + Embargo gaps for time series.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CrossValidationVariantsSvg />
              <StateTrace
                title="5-Fold Cross-Validation Tuning Trace (λ Grid Search)"
                columns={['CV Fold / State', 'Scaler Fit On', 'Val MSE (λ=0.01 vs λ=1.0)']}
                steps={[
                  {
                    label: 'Fold 1 Held Out',
                    summary: 'Fit StandardScaler + Ridge exclusively on Folds 2..5; evaluate on Fold 1.',
                    state: {
                      'Active Train Folds': 'Folds 2, 3, 4, 5 (80%)',
                      'StandardScaler Fit': 'Folds 2..5 μ, σ ONLY',
                      'Val MSE (λ=0.01 / λ=1.0)': '0.68 / 0.41',
                    },
                  },
                  {
                    label: 'Fold 3 Held Out',
                    summary: 'Re-fit a fresh StandardScaler + Ridge on Folds {1,2,4,5}; never reuse Fold 1 scaler!',
                    state: {
                      'Active Train Folds': 'Folds 1, 2, 4, 5 (80%)',
                      'StandardScaler Fit': 'Folds {1,2,4,5} μ, σ ONLY',
                      'Val MSE (λ=0.01 / λ=1.0)': '0.74 / 0.38',
                    },
                  },
                  {
                    label: '5-Fold Mean ± Std',
                    summary: 'λ = 1.0 wins across all 5 folds with lower mean MSE and tighter fold-to-fold variance.',
                    status: 'ok',
                    state: {
                      'Active Train Folds': 'Refit winner λ=1.0 on full Train',
                      'StandardScaler Fit': 'Full Train split (sealed Test untouched)',
                      'Val MSE (λ=0.01 / λ=1.0)': '0.71 ± 0.08 / 0.39 ± 0.03 ✓',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Choosing k = 5 or 10</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Leave-one-out (<MathFormula tex="k=n" />) trains <MathFormula tex="n" /> nearly identical models
                      (high variance + <MathFormula tex="n\times" /> cost); <MathFormula tex="k=5" /> or{' '}
                      <MathFormula tex="10" /> balances bias, variance, and compute.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Purging &amp; Embargo in Finance</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If a target label spans a 7-day forward return window, rows right before the validation boundary
                      overlap future labels—insert a 7-day <strong>purge/embargo gap</strong> between train and val.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pick the CV row in the diagram above that matches the independence structure of your dataset:
              </p>
              <ul>
                <li>
                  <strong>Row 1 — Stratified k-Fold:</strong> Best for genuinely i.i.d. tabular rows; preserves class
                  balance (e.g., 5% fraud) inside every fold so no fold ends up with zero positives.
                </li>
                <li>
                  <strong>Row 2 — Group k-Fold:</strong> Mandatory whenever one entity (<code>user_id</code>,{' '}
                  <code>patient_id</code>) contributes multiple rows. All of Group C’s events stay together in Val so
                  the model cannot recognize the same user in Train.
                </li>
                <li>
                  <strong>Row 3 — Walk-Forward Time-Series CV:</strong> Training folds strictly precede validation, with
                  an optional <strong>embargo gap</strong> whenever target labels look ahead in time.
                </li>
              </ul>
              <p>
                In the <strong>5-fold StateTrace</strong> above, notice that <code>StandardScaler</code> is re-fit from
                scratch inside every fold (Folds 2..5 for Fold 1, then {'{'}1,2,4,5{'}'} for Fold 3) so validation mean
                and std never leak. Across all 5 folds, <MathFormula tex="\lambda = 1.0" /> wins decisively
                (<code>0.39 ± 0.03</code> vs. <code>0.71 ± 0.08</code>), so we refit that winning pipeline once on the
                full Train split before touching the sealed Test set.
              </p>
            </>
          ),
        },
        {
          id: 'check-regularization-scaling',
          title: 'Diagnostic Check: Ridge, Lasso & Feature Scaling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.3',
          takeaway:
            'Feature scaling ensures L1/L2 penalties act equitably across units, L2 stabilizes collinear (XᵀX + λI)⁻¹, and L1 drives irrelevant coefficients to exact zero.',
          visual: (
            <CheckQuestion
              scenario="A housing model has two identical collinear features x₁ (area in m²) and x₂ (area in cm² = 10,000·x₁), plus 40 noisy irrelevant features. You train unstandardized Ridge (λ=10) vs. standardized Lasso (λ=1)."
              prompt="Which statement accurately describes their behavior?"
              options={[
                {
                  id: 'a',
                  label: 'Unstandardized Ridge penalizes w₁ 10⁸× harder than w₂; standardized Lasso zeroes noisy features cleanly',
                  detail: 'Smaller raw feature units require larger weights, which L2 penalizes quadratically unless standardized.',
                },
                {
                  id: 'b',
                  label: 'OLS (λ=0) produces unique weights despite exact collinearity, while Ridge becomes singular',
                  detail: 'Adding λI decreases diagonal eigenvalues of XᵀX.',
                },
                {
                  id: 'c',
                  label: 'L2 Ridge sets the 40 irrelevant features to exact 0.0 because circles have corners',
                  detail: 'Euclidean balls force sparse coordinate axes solutions.',
                },
                {
                  id: 'd',
                  label: 'Standardizing features eliminates irreducible noise σ² in the Bias–Variance decomposition',
                  detail: 'Z-score scaling removes random label measurement noise.',
                },
              ]}
              correctId="a"
              explanation="Because x₂ = 10,000·x₁, achieving the same prediction requires w₁ = 10,000·w₂, so λw₁² is 10⁸× larger than λw₂²—making unstandardized regularization completely unit-dependent! Standardizing puts all features on unit variance so Lasso's L1 diamond corners cleanly zero out the 40 irrelevant predictors."
            />
          ),
          notes: (
            <>
              <p>
                Break down each option on collinearity, scaling, and sparsity:
              </p>
              <ul>
                <li>
                  <strong>Why A is right:</strong> Because <MathFormula tex="x_2 = 10{,}000 \cdot x_1" />, equal
                  contribution needs <MathFormula tex="w_1 = 10{,}000 \cdot w_2" />. Squaring that under L2 gives{' '}
                  <MathFormula tex="w_1^2 = 10^8 w_2^2" />, punishing the meter column <MathFormula tex="10^8\times" />{' '}
                  harder! Standardizing levels the playing field so Lasso’s L1 corners cleanly zero the 40 noisy
                  columns.
                </li>
                <li>
                  <strong>Why B fails:</strong> Exact collinearity makes <MathFormula tex="X^TX" /> singular (infinitely
                  many OLS solutions). Adding <MathFormula tex="\lambda I" /> <em>increases</em> every eigenvalue by{' '}
                  <MathFormula tex="\lambda" />, making Ridge strictly invertible.
                </li>
                <li>
                  <strong>Why C fails:</strong> L2 uses a smooth sphere/circle (no corners), so it shrinks weights near
                  zero without hitting exact 0.0. L1’s diamond has corners on the coordinate axes.
                </li>
                <li>
                  <strong>Why D fails:</strong> Rescaling units cannot remove random label noise{' '}
                  <MathFormula tex="\sigma^2" />; irreducible noise comes from unmeasured variation in{' '}
                  <MathFormula tex="y" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
