import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { RvPdfCdfAndExpectationLab } from './labs/RvPdfCdfAndExpectationLab';

function TwoCoinsPmfCdfSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two fair coins random variable X equal to number of Heads showing its PMF bars at 0, 1, 2 and cumulative CDF staircase stepping through 0.25, 0.75, and 1.00"
    >
      {/* Left: PMF bars */}
      <rect x="14" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. PMF p(x) = P(X = x) for 2 Fair Coins
      </text>
      <text x="30" y="48" fontSize="9.3" fill="var(--text-muted)">
        X = count of Heads: TT → 0, &#123;HT, TH&#125; → 1, HH → 2
      </text>

      <line x1="60" y1="158" x2="368" y2="158" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="60" y1="68" x2="60" y2="158" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="52" y="75" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.50</text>
      <text x="52" y="118" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.25</text>
      <text x="52" y="161" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.00</text>

      {[
        { xVal: '0', p: 0.25, cx: 118, col: 'var(--teal)' },
        { xVal: '1', p: 0.50, cx: 214, col: 'var(--accent)' },
        { xVal: '2', p: 0.25, cx: 310, col: 'var(--teal)' },
      ].map((b) => {
        const h = b.p * 172;
        return (
          <g key={b.xVal}>
            <rect x={b.cx - 24} y={158 - h} width="48" height={h} rx="4" fill={b.col} opacity="0.82" />
            <text x={b.cx} y={158 - h - 7} textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={b.col}>
              {b.p.toFixed(2)}
            </text>
            <text x={b.cx} y="174" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              X = {b.xVal}
            </text>
          </g>
        );
      })}
      {/* Mean fulcrum */}
      <polygon points="214,179 207,190 221,190" fill="var(--warn)" />
      <text x="278" y="191" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Balance E[X] = 1.0
      </text>

      {/* Right: CDF staircase */}
      <rect x="418" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. CDF F(x) = P(X ≤ x) (Running Total)
      </text>
      <text x="434" y="48" fontSize="9.3" fill="var(--text-muted)">
        Add up PMF bars from left to right; always climbs 0 → 1
      </text>

      <line x1="468" y1="158" x2="778" y2="158" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="468" y1="68" x2="468" y2="158" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="460" y="75" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.00</text>
      <text x="460" y="97" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.75</text>
      <text x="460" y="139" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.25</text>
      <text x="460" y="161" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.00</text>

      {/* Step segments: x<0 -> 0; [0,1) -> 0.25; [1,2) -> 0.75; >=2 -> 1.0 */}
      <line x1="468" y1="158" x2="528" y2="158" stroke="var(--teal)" strokeWidth="3" />
      <circle cx="528" cy="158" r="3.5" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.8" />
      <circle cx="528" cy="136" r="4" fill="var(--teal)" />
      <line x1="528" y1="136" x2="618" y2="136" stroke="var(--teal)" strokeWidth="3" />
      <text x="573" y="128" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">0.25</text>
      <circle cx="618" cy="136" r="3.5" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.8" />
      <circle cx="618" cy="92" r="4" fill="var(--teal)" />
      <line x1="618" y1="92" x2="708" y2="92" stroke="var(--teal)" strokeWidth="3" />
      <text x="663" y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">0.75</text>
      <circle cx="708" cy="92" r="3.5" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.8" />
      <circle cx="708" cy="70" r="4" fill="var(--teal)" />
      <line x1="708" y1="70" x2="774" y2="70" stroke="var(--teal)" strokeWidth="3" />
      <text x="742" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">1.00</text>

      <text x="528" y="174" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">0</text>
      <text x="618" y="174" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">1</text>
      <text x="708" y="174" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">2</text>
      <text x="622" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Step jump height at x = PMF p(x)
      </text>
    </svg>
  );
}

function PmfVsPdfSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of discrete Probability Mass Function point masses summing to 1 versus continuous Probability Density Function Uniform 0 to 0.25 with density f(x) equals 4 greater than 1 and total area 1"
    >
      {/* Left: Discrete PMF */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Discrete PMF p_X(x) = P(X = x) ∈ [0, 1]
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Probability lives directly at isolated points; ∑ p_X(x) = 1
      </text>

      <line x1="56" y1="164" x2="372" y2="164" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="56" y1="64" x2="56" y2="164" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="50" y="72" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
      <text x="50" y="167" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>

      {[
        { lbl: '0', p: 0.25, x: 112, tone: 'var(--teal)' },
        { lbl: '1', p: 0.50, x: 214, tone: 'var(--accent)' },
        { lbl: '2', p: 0.25, x: 316, tone: 'var(--teal)' },
      ].map((b) => {
        const h = b.p * 180;
        return (
          <g key={b.lbl}>
            <line x1={b.x} y1="164" x2={b.x} y2={164 - h} stroke={b.tone} strokeWidth="5" />
            <circle cx={b.x} cy={164 - h} r="6" fill={b.tone} />
            <text x={b.x} y={164 - h - 10} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={b.tone}>
              {b.p.toFixed(2)}
            </text>
            <text x={b.x} y="180" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              x={b.lbl}
            </text>
          </g>
        );
      })}
      <text x="214" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P(X = 1) = 0.50 &gt; 0 (discrete point mass)
      </text>

      {/* Right: Continuous PDF f(x) = 4 on [0, 0.25] */}
      <rect x="418" y="10" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.4" fontWeight="700" fill="var(--purple)">
        B. Continuous PDF f_X(x) ≥ 0 (Can Exceed 1!)
      </text>
      <text x="434" y="48" fontSize="9.6" fill="var(--text-muted)">
        Uniform(0, 0.25): f(x) = 4 on [0, 0.25], P(X = x) = 0, ∫ f(x)dx = 1
      </text>

      <line x1="466" y1="164" x2="778" y2="164" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="466" y1="64" x2="466" y2="164" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="466" y1="142" x2="778" y2="142" stroke="var(--text-faint)" strokeDasharray="3 3" />
      <text x="460" y="145" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>
      <text x="460" y="80" textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">4</text>
      <text x="460" y="167" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>

      {/* Box [0, 0.25] */}
      <rect x="466" y="76" width="210" height="88" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="571" y="114" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Area = 4 × 0.25 = 1.00
      </text>
      <text x="571" y="131" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Density = Prob / Unit Width
      </text>

      {/* Zero-width slice */}
      <line x1="536" y1="76" x2="536" y2="164" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 2" />
      <text x="466" y="180" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="536" y="180" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">0.08</text>
      <text x="676" y="180" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.25</text>

      <text x="614" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Slice x=0.08 has width dx=0 ⇒ P(X=0.08)=0!
      </text>
    </svg>
  );
}

function VarianceGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Variance of X plus Y under positive covariance, zero covariance Pythagorean rule, and negative covariance cancellation"
    >
      {[
        {
          title: '1. Positive Covariance (ρ > 0)',
          formula: 'Var(X+Y) = σ_X² + σ_Y² + 2Cov(X,Y)',
          sub: 'Risks stack! Shared DB lock or single-AZ outage amplifies total jitter.',
          x: 14,
          tone: 'var(--danger)',
          soft: 'var(--danger-soft)',
          bd: 'var(--danger-border)',
          barW: 224,
        },
        {
          title: '2. Zero Covariance (ρ = 0)',
          formula: 'Var(X+Y) = σ_X² + σ_Y²',
          sub: 'Orthogonal (like Pythagoras): independent / uncorrelated errors grow as √n, not n.',
          x: 282,
          tone: 'var(--accent)',
          soft: 'var(--accent-soft)',
          bd: 'var(--accent-border)',
          barW: 158,
        },
        {
          title: '3. Negative Covariance (ρ < 0)',
          formula: 'Var(X+Y) < σ_X² + σ_Y²',
          sub: 'Risks cancel! Antithetic variates (U and 1−U) slash Monte Carlo variance.',
          x: 550,
          tone: 'var(--ok)',
          soft: 'var(--ok-soft)',
          bd: 'var(--ok-border)',
          barW: 84,
        },
      ].map((card) => (
        <g key={card.title}>
          <rect x={card.x} y="12" width="256" height="184" rx="10" fill="var(--bg-elevated)" stroke={card.bd} strokeWidth="1.7" />
          <text x={card.x + 14} y="34" fontSize="11" fontWeight="700" fill={card.tone}>
            {card.title}
          </text>
          <rect x={card.x + 14} y="48" width="228" height="32" rx="6" fill={card.soft} stroke={card.bd} />
          <text x={card.x + 128} y="68" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {card.formula}
          </text>

          {/* Visual variance bar */}
          <text x={card.x + 14} y="102" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Total Spread Var(X + Y):
          </text>
          <rect x={card.x + 14} y="110" width="228" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <rect x={card.x + 14} y="110" width={card.barW} height="18" rx="4" fill={card.tone} opacity="0.85" />

          <text x={card.x + 14} y="152" fontSize="9.2" fill="var(--text-secondary)">
            {card.sub.slice(0, 42)}
          </text>
          <text x={card.x + 14} y="168" fontSize="9.2" fill="var(--text-secondary)">
            {card.sub.slice(42)}
          </text>
        </g>
      ))}
    </svg>
  );
}

function JointTableSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Joint Probability Mass Function table across cache state X and request outcome Y showing row and column marginals and conditional slice p(Y given X equals Miss)"
    >
      {/* Left: Joint PMF Matrix */}
      <rect x="14" y="10" width="446" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Joint PMF p_{'{X,Y}'}(x, y) &amp; Marginal Summation
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Sum rows/columns to get marginals p_X(x) and p_Y(y)
      </text>

      {/* Grid Headers */}
      <text x="166" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=Fast</text>
      <text x="244" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=Slow</text>
      <text x="322" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=Err</text>
      <text x="404" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">p_X(x)</text>

      {/* Row 1: X=Hit */}
      <text x="32" y="104" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=Hit</text>
      {[
        { v: '0.60', x: 132 },
        { v: '0.16', x: 210 },
        { v: '0.04', x: 288 },
      ].map((c) => (
        <g key={c.x}>
          <rect x={c.x} y="86" width="68" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x={c.x + 34} y="104" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">{c.v}</text>
        </g>
      ))}
      <rect x="370" y="86" width="68" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="404" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0.80</text>

      {/* Row 2: X=Miss */}
      <text x="32" y="140" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">X=Miss</text>
      {[
        { v: '0.02', x: 132 },
        { v: '0.12', x: 210 },
        { v: '0.06', x: 288 },
      ].map((c) => (
        <g key={c.x}>
          <rect x={c.x} y="122" width="68" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
          <text x={c.x + 34} y="140" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">{c.v}</text>
        </g>
      ))}
      <rect x="370" y="122" width="68" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="404" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0.20</text>

      {/* Marginals Row */}
      <text x="32" y="176" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">p_Y(y)</text>
      {[
        { v: '0.62', x: 132 },
        { v: '0.28', x: 210 },
        { v: '0.10', x: 288 },
      ].map((c) => (
        <g key={c.x}>
          <rect x={c.x} y="158" width="68" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x={c.x + 34} y="176" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">{c.v}</text>
        </g>
      ))}
      <text x="404" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Σ = 1.00</text>

      {/* Right: Conditional Slice & Independence Check */}
      <rect x="474" y="10" width="332" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="490" y="32" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        B. Conditional Slice p_{'{Y|X}'}(y | Miss)
      </text>
      <text x="490" y="48" fontSize="9.4" fill="var(--text-muted)">
        Divide the X=Miss row by p_X(Miss) = 0.20
      </text>

      <rect x="490" y="64" width="300" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="502" y="83" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Fast: 0.02/0.20 = 10%
      </text>
      <text x="502" y="99" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Slow: 0.12/0.20 = 60%   |   Err: 0.06/0.20 = 30%
      </text>
      <text x="502" y="114" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Rows sum to 100%: 10% + 60% + 30%
      </text>

      <rect x="490" y="132" width="300" height="56" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="502" y="151" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Independence Test: p(Miss, Fast) vs p_X p_Y
      </text>
      <text x="502" y="170" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
        0.02 ≠ 0.20 × 0.62 = 0.124 ⇒ Dependent!
      </text>
    </svg>
  );
}

function NonlinearZeroCorrSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Symmetric parabola Y equals X squared giving zero Pearson correlation despite deterministic dependence, alongside a Confounder Directed Acyclic Graph where Z drives both X and Y"
    >
      {/* Left: Y = X^2 zero correlation */}
      <rect x="14" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Cov(X, Y) = 0 Yet Y = X² (100% Dependent!)
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Symmetric branches (−x, x²) and (+x, x²) cancel E[XY] = E[X³] = 0
      </text>

      <line x1="56" y1="162" x2="366" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="211" y1="62" x2="211" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="56" y1="116" x2="366" y2="116" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="362" y="109" textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Best linear fit ρ = 0
      </text>

      {[
        { x: 96, y: 74, lbl: '(-2,4)' },
        { x: 154, y: 140, lbl: '(-1,1)' },
        { x: 211, y: 162, lbl: '(0,0)' },
        { x: 268, y: 140, lbl: '(+1,1)' },
        { x: 326, y: 74, lbl: '(+2,4)' },
      ].map((p) => (
        <g key={p.lbl}>
          <circle cx={p.x} cy={p.y} r="5.5" fill="var(--accent)" stroke="#ffffff" strokeWidth="1.4" />
          <text x={p.x} y={p.y - 9} textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {p.lbl}
          </text>
        </g>
      ))}
      <text x="211" y="184" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Independence ⇒ Cov=0, NEVER Cov=0 ⇒ Independence
      </text>

      {/* Right: Confounder DAG */}
      <rect x="418" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Correlation ≠ Causation: Hidden Confounder Z
      </text>
      <text x="434" y="48" fontSize="9.4" fill="var(--text-muted)">
        Directed Acyclic Graph (DAG): Traffic spike Z drives both X &amp; Y
      </text>

      <defs>
        <marker id="dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="526" y="64" width="172" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="612" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Confounder Z (Traffic)
      </text>

      <line x1="572" y1="100" x2="520" y2="128" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#dag-arr)" />
      <line x1="652" y1="100" x2="704" y2="128" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#dag-arr)" />

      <rect x="434" y="134" width="156" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="512" y="159" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X: CPU Load ↑
      </text>

      <rect x="634" y="134" width="156" height="42" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="712" y="159" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y: Error Rate ↑
      </text>

      <line x1="594" y1="155" x2="630" y2="155" stroke="var(--danger)" strokeDasharray="3 3" strokeWidth="1.6" />
      <text x="612" y="148" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        No causal edge!
      </text>
    </svg>
  );
}

export const randomVariablesPdfCdfExpectationTopic: Topic = {
  id: 'random-variables-pmf-pdf-cdf-expectation',
  number: '1.2',
  title: 'Random Variables, PMF/PDF/CDF, Expectation & Covariance',
  summary:
    'Connect discrete Probability Mass Functions (PMFs) and continuous Probability Density Functions (PDFs) through Cumulative Distribution Functions (CDFs) and Inverse Transform Sampling, prove Linearity of Expectation on dependent indicators, and separate Covariance from nonlinear dependence.',
  status: 'ready',
  sections: [
    {
      id: 'rv-pmf-pdf-cdf-inverse-sampling',
      number: '1.2.1',
      title: 'Random Variables, PMF vs. PDF, CDF & Inverse Transform Sampling',
      depth: 'mechanism',
      summary:
        'Distinguish discrete Probability Mass Functions (PMFs) from continuous Probability Density Functions (PDFs), resolve why P(X=x)=0 yet f(x)>1 is valid, and invert Cumulative Distribution Functions (CDFs) for sampling.',
      prerequisites: ['Topic 1 (Sample Spaces & Counting)'],
      terms: [
        'Random Variable (RV)',
        'Probability Mass Function (PMF)',
        'Probability Density Function (PDF)',
        'Cumulative Distribution Function (CDF)',
        'Inverse Transform Sampling',
      ],
      slides: [
        {
          id: 'rv-dice-coins-expectation-variance-primer',
          title: 'Random Variables, Expectation & Variance on Two Coins and a Die',
          subtitle:
            'Before formulas or continuous densities, trace PMF, CDF, E[X], and Var(X) by hand with tiny numbers',
          tag: 'Basics · Small-Number Worked Example',
          fragments: 2,
          takeaway:
            'A Random Variable X turns outcomes into numbers; E[X] = ∑ x·p(x) is its weighted balance point, and Var(X) = E[(X−μ)²] = E[X²] − (E[X])² measures average squared spread around that balance point.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TwoCoinsPmfCdfSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Expectation E[X] (Weighted Mean μ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A <strong>Random Variable</strong> <MathFormula tex="X" /> assigns a number to each outcome (here,
                      Heads count on 2 coins). Its <strong>Expectation</strong>{' '}
                      <MathFormula tex="\mathbb{E}[X] = \mu = \sum_x x \cdot p(x)" /> is:{' '}
                      <MathFormula tex="0(0.25) + 1(0.50) + 2(0.25) = \mathbf{1.0}" />. On one fair 6-sided die,{' '}
                      <MathFormula tex="\mathbb{E}[D] = \frac{1+2+3+4+5+6}{6} = \mathbf{3.5}" /> (notice the mean does
                      not have to be a rollable face!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Variance Var(X) &amp; Std Dev σ (Spread)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Variance</strong>{' '}
                      <MathFormula tex="\mathrm{Var}(X) = \mathbb{E}[(X-\mu)^2] = \mathbb{E}[X^2] - (\mathbb{E}[X])^2" />{' '}
                      averages squared distance from <MathFormula tex="\mu" />. For 2 coins:{' '}
                      <MathFormula tex="\mathbb{E}[X^2] = 0^2(0.25)+1^2(0.50)+2^2(0.25) = 1.5" />, so{' '}
                      <MathFormula tex="\mathrm{Var}(X) = 1.5 - 1^2 = \mathbf{0.5}" /> and standard deviation{' '}
                      <MathFormula tex="\sigma = \sqrt{0.5} \approx \mathbf{0.71}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the two charts above to make four core symbols completely concrete:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Left — PMF Bars):</strong> The <strong>Probability Mass Function</strong>{' '}
                  <MathFormula tex="p(x) = P(X=x)" /> puts a vertical bar above each possible numerical value{' '}
                  <MathFormula tex="x \in \{0, 1, 2\}" />. Because two of the four coin traces (<code>HT</code>,{' '}
                  <code>TH</code>) give <MathFormula tex="X=1" />, the middle bar has height{' '}
                  <MathFormula tex="0.50" />, while <code>0</code> and <code>2</code> each have height{' '}
                  <MathFormula tex="0.25" />. Check: <MathFormula tex="0.25 + 0.50 + 0.25 = 1.00" />. The orange
                  triangle marks the physical balance point <MathFormula tex="\mathbb{E}[X] = 1.0" />!
                </li>
                <li>
                  <strong>Panel B (Right — CDF Staircase):</strong> The <strong>Cumulative Distribution Function</strong>{' '}
                  <MathFormula tex="F(x) = P(X \le x)" /> accumulates those bars from left to right. At{' '}
                  <MathFormula tex="x=0" /> it jumps from <MathFormula tex="0" /> to <MathFormula tex="0.25" />; at{' '}
                  <MathFormula tex="x=1" /> it jumps by <MathFormula tex="0.50" /> up to <MathFormula tex="0.75" />;
                  at <MathFormula tex="x=2" /> it jumps by <MathFormula tex="0.25" /> up to <MathFormula tex="1.00" />.
                  Filled dots mark the closed right-continuous endpoint (so <MathFormula tex="F(1) = 0.75" /> includes
                  the bar at 1).
                </li>
                <li>
                  <strong>Why square deviations in Variance?</strong> Plain deviations{' '}
                  <MathFormula tex="(X - \mu)" /> always cancel to <MathFormula tex="0" /> (here{' '}
                  <MathFormula tex="-1" /> and <MathFormula tex="+1" /> cancel). Squaring keeps every distance positive
                  and penalizes outliers; taking the square root (<MathFormula tex="\sigma = \sqrt{\mathrm{Var}}" />)
                  brings the units back from &ldquo;Heads²&rdquo; to &ldquo;Heads.&rdquo;
                </li>
              </ul>
            </>
          ),
          terms: ['Random Variable (RV)', 'Probability Mass Function (PMF)', 'Cumulative Distribution Function (CDF)'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Chapter 3 & Chapter 4',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'rv-pmf-vs-pdf-paradox',
          title: 'Random Variables (RVs): Discrete PMF vs. Continuous PDF',
          subtitle:
            'Why Probability Mass Functions (PMFs) assign positive point mass while continuous Probability Density Functions (PDFs) can exceed 1 with zero point mass',
          tag: 'Mechanism · Discrete vs. Continuous',
          fragments: 2,
          takeaway:
            'A continuous PDF f(x) measures probability per unit length (not probability!), so f(x) > 1 on a narrow interval is valid as long as the integral equals 1, and every isolated point has P(X = x) = 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PmfVsPdfSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Random Variable X : Ω → ℝ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Random Variable (RV)</strong> is a deterministic numerical measurement on random
                      outcomes <MathFormula tex="\omega \in \Omega" />. For discrete{' '}
                      <MathFormula tex="X" />, the <strong>PMF</strong>{' '}
                      <MathFormula tex="p_X(x) = P(X=x) \in [0,1]" /> sums to <MathFormula tex="1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Resolving P(X = x) = 0 &amp; f(x) &gt; 1
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For continuous <MathFormula tex="X" />,{' '}
                      <MathFormula tex="P(a \le X \le b) = \int_a^b f_X(t)\,dt" />. An isolated point has zero width (
                      <MathFormula tex="\int_x^x f_X(t)\,dt = 0" />), while{' '}
                      <MathFormula tex="\text{Uniform}(0, 0.25)" /> has <MathFormula tex="f_X(x) = 4 &gt; 1" /> because{' '}
                      <MathFormula tex="4 \times 0.25 = 1" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels side by side to cure the #1 confusion when moving from dice to real numbers:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Left — Discrete PMF):</strong> Our 2-coin variable again. Mass sits on three isolated
                  spikes, so the height at <MathFormula tex="x=1" /> <em>is</em> the literal probability{' '}
                  <MathFormula tex="P(X=1) = 0.50" />. No spike can ever exceed 1.
                </li>
                <li>
                  <strong>Panel B (Right — Continuous PDF):</strong> Now imagine picking a real number uniformly
                  between <MathFormula tex="0" /> and <MathFormula tex="0.25" />. Because the interval width is only{' '}
                  <MathFormula tex="0.25" />, the rectangle must stand <strong>4 units tall</strong> so that its total{' '}
                  <strong>area</strong> (<MathFormula tex="\text{height} \times \text{width} = 4 \times 0.25" />)
                  equals <MathFormula tex="1.00" />! Density is probability <em>per unit length</em>—just like speed
                  (km/h) can exceed 1 km even on a 0.25-hour trip.
                </li>
                <li>
                  <strong>The dashed red slice at <MathFormula tex="x = 0.08" />:</strong> A single point has zero
                  width, so area <MathFormula tex="= 4 \times 0 = 0" />.
                </li>
              </ul>
              <Callout kind="invariant" title="Possible Does Not Mean Positive Probability">
                In continuous models, <MathFormula tex="P(X = 0.08) = 0" /> does <strong>not</strong> mean{' '}
                <MathFormula tex="0.08" /> is impossible—it only means a zero-width point holds zero fraction of a
                continuum of real numbers! Always ask interval questions like{' '}
                <MathFormula tex="P(0.07 \le X \le 0.09) = 4 \times 0.02 = 0.08" />.
              </Callout>
            </>
          ),
          terms: [
            'Random Variable (RV)',
            'Probability Mass Function (PMF)',
            'Probability Density Function (PDF)',
          ],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Chapter 3 & Chapter 5',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
            {
              label: 'All of Statistics: A Concise Course in Statistical Inference',
              authors: 'Wasserman, L.',
              venue: 'Springer',
              year: 2004,
            },
          ],
        },
        {
          id: 'cdf-and-inverse-transform-sampling',
          title: 'Cumulative Distribution Function (CDF) & Inverse Transform Sampling',
          subtitle:
            'Unifying discrete staircases and smooth continuous curves via F(x) = P(X ≤ x) to sample any distribution from Uniform(0, 1)',
          tag: 'Mechanism · Quantile Inversion',
          fragments: 2,
          takeaway:
            'Every Random Variable has a non-decreasing, right-continuous CDF F(x) ∈ [0, 1]; feeding U ~ Uniform(0, 1) into F⁻¹(U) produces exact samples from the target law.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Inverse Transform Sampling: Continuous Exponential & Discrete CDF Search"
                filename="inverse_cdf_sampler.py"
                language="python"
                code={`import bisect, math, random

def sample_exponential(rate_lambda: float) -> float:
    u = random.random()  # U ~ Uniform[0, 1)
    return -math.log(1.0 - u) / rate_lambda

def sample_discrete_cdf(values: list[str], probs: list[float]) -> str:
    cdf = []
    running = 0.0
    for p in probs:
        running += p
        cdf.append(running)
    u = random.random()
    idx = bisect.bisect_left(cdf, u)
    return values[min(idx, len(values) - 1)]`}
                steps={[
                  {
                    title: '1. Continuous Quantile Inversion: Exponential(λ)',
                    lines: [3, 4, 5],
                    tag: 'O(1) Closed Form',
                    explanation:
                      'Since F(x) = 1 − e^(−λx), solving F(X) = U gives X = −ln(1 − U)/λ. Uniform vertical spacing in U automatically stretches into the Exponential right tail!',
                  },
                  {
                    title: '2. Building the Discrete CDF Staircase',
                    lines: [7, 8, 9, 10, 11, 12],
                    tag: 'Prefix Sums',
                    explanation:
                      'Summing PMF weights produces cumulative step heights F(x₀), F(x₁), …, 1.0 across [0, 1].',
                  },
                  {
                    title: '3. Generalized Inverse via Binary Search (O(log K))',
                    lines: [13, 14, 15],
                    tag: 'CDF⁻¹(U)',
                    explanation:
                      'For discrete or empirical tables, generalized inverse F⁻¹(u) = inf{x : F(x) ≥ u} maps U into the first bucket whose cumulative height exceeds U.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Universal CDF Axioms</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For any RV <MathFormula tex="X" />, <MathFormula tex="F_X(x) = P(X \le x)" /> is monotone
                      non-decreasing, right-continuous, satisfies <MathFormula tex="\lim_{x\to-\infty}F(x)=0" />,{' '}
                      <MathFormula tex="\lim_{x\to+\infty}F(x)=1" />, and{' '}
                      <MathFormula tex="P(a &lt; X \le b) = F(b) - F(a)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Inverse Transform Sampling Works (2-Line Proof)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For strictly increasing <MathFormula tex="F" /> and <MathFormula tex="U \sim \text{Uniform}(0,1)" />:{' '}
                      <MathFormula tex="P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)" />! Notice the CDF of{' '}
                      <MathFormula tex="F(X)" /> is itself uniform (Probability Integral Transform).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two functions in <code>inverse_cdf_sampler.py</code>:
              </p>
              <ul>
                <li>
                  <strong>Continuous case (lines 3–5):</strong> Suppose you need random waiting times with rate{' '}
                  <MathFormula tex="\lambda" />. Start from a uniform draw <MathFormula tex="U = 0.632" />: then{' '}
                  <MathFormula tex="-\ln(1 - 0.632)/\lambda = 1.0/\lambda" />, landing right at the mean! Values near{' '}
                  <MathFormula tex="U = 0.99" /> stretch far out to <MathFormula tex="4.6/\lambda" /> in the right tail.
                </li>
                <li>
                  <strong>Discrete case (lines 7–15):</strong> Building <code>cdf</code> turns PMF probabilities like{' '}
                  <code>[0.25, 0.50, 0.25]</code> into cumulative thresholds <code>[0.25, 0.75, 1.00]</code>. Drawing{' '}
                  <MathFormula tex="U" /> uniformly on <MathFormula tex="[0, 1)" /> lands in each bucket with width
                  equal to its exact probability!
                </li>
              </ul>
              <p>
                Notice why <code>bisect_left(cdf, u)</code> takes <MathFormula tex="O(\log K)" /> per sample: when you
                need <MathFormula tex="O(1)" /> constant-time discrete sampling for large <MathFormula tex="K" /> (like
                LLM vocabulary sampling or weighted load-balancing), Vose&rsquo;s <strong>Alias Method</strong>{' '}
                pre-splits the <MathFormula tex="K" /> probability slabs into a flat <MathFormula tex="O(K)" /> table!
              </p>
            </>
          ),
          terms: ['Cumulative Distribution Function (CDF)', 'Inverse Transform Sampling'],
          references: [
            {
              label: 'Non-Uniform Random Variate Generation',
              authors: 'Devroye, L.',
              venue: 'Springer-Verlag',
              year: 1986,
            },
            {
              label: 'The Art of Computer Programming, Vol. 2: Seminumerical Algorithms (3rd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-pmf-pdf-cdf',
          title: 'Diagnostic Check: Continuous PDF Density & Inverse CDF Sampling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Continuous densities can exceed 1 provided their total integral is 1; integrate f(x) to get CDF F(x), then invert F(X) = U for sampling.',
          visual: (
            <CheckQuestion
              scenario="Continuous Random Variable X has Probability Density Function (PDF) f(x) = 2x on [0, 1] and 0 elsewhere (note f(1) = 2 > 1). Its Cumulative Distribution Function (CDF) on [0, 1] is F(x) = x²."
              prompt="What are P(X = 0.5), P(X ≤ 0.5), and the Inverse Transform Sampling formula F⁻¹(U) for U ~ Uniform(0, 1)?"
              options={[
                {
                  id: 'a',
                  label: 'P(X = 0.5) = 1.0, P(X ≤ 0.5) = 0.50, and F⁻¹(U) = U²',
                  detail: '1.0 is the density f(0.5) = 2(0.5), NOT the point probability, and U² applies F instead of F⁻¹.',
                },
                {
                  id: 'b',
                  label: 'Invalid PDF because f(1) = 2 > 1 violates probability ≤ 1',
                  detail: 'Density f(x) is probability per unit width, so f(x) > 1 is completely valid when ∫₀¹ 2x dx = 1.',
                },
                {
                  id: 'c',
                  label: 'P(X = 0.5) = 0, P(X ≤ 0.5) = 0.25, and F⁻¹(U) = √U',
                  detail: 'F(0.5) = 0.5² = 0.25; solving x² = U for x ∈ [0, 1] gives x = √U.',
                },
                {
                  id: 'd',
                  label: 'P(X = 0.5) = 0, P(X ≤ 0.5) = 0.50, and F⁻¹(U) = U / 2',
                  detail: 'Integrating 2x from 0 to 0.5 gives [x²]₀⁰·⁵ = 0.25, not 0.50.',
                },
              ]}
              correctId="c"
              explanation="First, ∫₀¹ 2x dx = [x²]₀¹ = 1, so f(x) = 2x is a completely valid PDF even though f(x) > 1 on (0.5, 1]. Any isolated point has zero width, so P(X = 0.5) = 0. The CDF at 0.5 is F(0.5) = 0.5² = 0.25. Setting F(x) = x² = U yields F⁻¹(U) = √U."
            />
          ),
          notes: (
            <>
              <p>
                Check all three pieces step by step: (1) Because <MathFormula tex="X" /> is continuous,{' '}
                <MathFormula tex="P(X = 0.5) = 0" /> (zero-width point). (2) Plugging into{' '}
                <MathFormula tex="F(x) = x^2" /> gives <MathFormula tex="P(X \le 0.5) = 0.5^2 = 0.25" />. (3) Solving{' '}
                <MathFormula tex="x^2 = U" /> yields <MathFormula tex="F^{-1}(U) = \sqrt{U}" />.
              </p>
              <p>
                Notice why <MathFormula tex="X = \sqrt{U}" /> biases samples toward 1: half of all uniform draws{' '}
                <MathFormula tex="U \in [0.5, 1)" /> land above <MathFormula tex="\sqrt{0.5} \approx 0.707" />, matching
                the triangular density <MathFormula tex="f(x) = 2x" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'linearity-expectation-variance-covariance',
      number: '1.2.2',
      title: 'Linearity of Expectation, Coupon Collector & Variance Covariance',
      depth: 'internals',
      summary:
        'Use Linearity of Expectation to solve dependent systems—Coupon Collector and Bloom filter occupancy—without joint distributions, then derive Var(X + Y) with its Covariance cross-term.',
      prerequisites: ['Section 1.2.1 (PMF, PDF & CDF)'],
      terms: [
        'Linearity of Expectation',
        'Indicator Random Variable',
        'Coupon Collector Problem',
        'Variance & Covariance',
      ],
      slides: [
        {
          id: 'linearity-of-expectation-coupon-bloom',
          title: 'Linearity of Expectation: Exact Means Without Independence',
          subtitle:
            'Decomposing Coupon Collector and Bloom filter False Positive Rates (FPRs) with Indicator Random Variables',
          tag: 'Internals · Indicator Method',
          fragments: 2,
          takeaway:
            'E[∑ Xᵢ] = ∑ E[Xᵢ] ALWAYS holds regardless of dependence—turning Coupon Collector into n H_n and Bloom filter empty-bit counts into m(1 − 1/m)^(kn).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Linearity of Expectation on Dependent Systems: Coupon Collector & Bloom Filters"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Universal Linearity Axiom (No Independence Needed)',
                    tex: String.raw`\mathbb{E}\!\left[\sum_{i=1}^{n} a_i X_i\right] = \sum_{i=1}^{n} a_i\,\mathbb{E}[X_i]`,
                    note: 'Follows directly from summing/integrating the joint distribution; holds even when Xᵢ are maximally coupled!',
                  },
                  {
                    label: 'Coupon Collector (n Cache Shards): Geometric Waiting Phases',
                    tex: String.raw`T = \sum_{i=0}^{n-1} T_i,\quad T_i \sim \text{Geom}\!\left(\frac{n-i}{n}\right) \implies \mathbb{E}[T] = \sum_{i=0}^{n-1}\frac{n}{n-i} = n H_n \approx n\ln n`,
                    note: 'To observe all n distinct shards/keys uniformly, you need n ln n draws (~451 draws for n = 100).',
                  },
                  {
                    label: 'Bloom Filter Expected Zero-Bits (Dependent Bit Array!)',
                    tex: String.raw`Z = \sum_{j=1}^{m} I_j,\quad \mathbb{E}[I_j] = \left(1 - \frac{1}{m}\right)^{kn} \approx e^{-kn/m} \implies \text{FPR} \approx \left(1 - e^{-kn/m}\right)^k`,
                    note: 'Bits j and j′ in an m-bit Bloom filter are negatively dependent (fixed total hashes kn), yet E[Z] = m · E[I₁] is exact!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Coupon Collector Check (n = 4)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Collecting 4 distinct shards takes{' '}
                      <MathFormula tex="1 + \frac{4}{3} + \frac{4}{2} + \frac{4}{1} = 8.33" /> draws on average—the
                      last missing shard alone costs <MathFormula tex="4" /> draws!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Optimal Bloom Filter Sizing (k* = (m/n) ln 2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Setting <MathFormula tex="k = \frac{m}{n}\ln 2 \approx 0.693(m/n)" /> puts each bit at 50%
                      occupancy, achieving <MathFormula tex="\text{FPR} \approx 0.6185^{m/n}" /> (~9.6 bits/key for 1%
                      FPR).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a problem asks for the <strong>expected count</strong> of successes, collisions, empty
                buckets, or cycles in a messy correlated system, reach immediately for{' '}
                <strong>Indicator Random Variables</strong>{' '}
                <MathFormula tex="I_j \in \{0, 1\}" /> with <MathFormula tex="\mathbb{E}[I_j] = P(\text{event } j)" />!
              </p>
              <p>
                Verify the Coupon Collector trace with <MathFormula tex="n = 4" /> shards: shard 1 is always new (wait
                1 draw, probability <MathFormula tex="4/4" />). Once you have 1 shard, 3 of 4 shards are still new, so
                the expected wait is <MathFormula tex="4/3 \approx 1.33" /> draws. Next comes{' '}
                <MathFormula tex="4/2 = 2" /> draws, and the final lonely shard takes <MathFormula tex="4/1 = 4" />{' '}
                draws. Summing gives <MathFormula tex="1 + 1.33 + 2 + 4 = 8.33" /> draws—even if you never wrote down
                the joint distribution of phase lengths!
              </p>
            </>
          ),
          terms: ['Linearity of Expectation', 'Indicator Random Variable', 'Coupon Collector Problem'],
          references: [
            {
              label: 'Space/Time Trade-offs in Hash Coding with Allowable Errors',
              authors: 'Bloom, B. H.',
              venue: 'Communications of the ACM, 13(7)',
              year: 1970,
            },
            {
              label: 'Probability and Computing (2nd ed.) — Chapter 2 (Expectation)',
              authors: 'Mitzenmacher, M. & Upfal, E.',
              venue: 'Cambridge University Press',
              year: 2017,
            },
          ],
        },
        {
          id: 'variance-sum-and-covariance',
          title: 'Variance of Sums Var(X + Y) & The Covariance Cross-Term',
          subtitle:
            'Why Variance is NOT linear for dependent variables—and how Covariance governs Independent and Identically Distributed (i.i.d.) error scaling vs. correlated outages',
          tag: 'Internals · Second Moments',
          fragments: 2,
          takeaway:
            'Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y): uncorrelated terms (Cov = 0) add variances like Pythagoras (σ scales as √n), while positive covariance amplifies tail risk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <VarianceGeometrySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Algebraic Identity &amp; Shortcut</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\text{Var}(X) = \mathbb{E}[(X-\mu)^2] = \mathbb{E}[X^2] - (\mathbb{E}[X])^2" />,
                      and <MathFormula tex="\text{Var}(aX + b) = a^2\text{Var}(X)" /> (constant shifts drop out;
                      scaling squares!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. Bilinear Covariance &amp; i.i.d. √n Law
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\text{Cov}(X,Y) = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]" />. For{' '}
                      <MathFormula tex="n" /> Independent and Identically Distributed (i.i.d.) variables with variance{' '}
                      <MathFormula tex="\sigma^2" />, <MathFormula tex="\text{Var}(\bar{X}_n) = \sigma^2/n" />, so
                      standard error shrinks as <MathFormula tex="\sigma/\sqrt{n}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three variance bars in the diagram from left to right:
              </p>
              <ul>
                <li>
                  <strong>Card 1 (Positive Covariance, red):</strong> When two latencies move up together, the cross-term{' '}
                  <MathFormula tex="+2\mathrm{Cov}(X,Y)" /> pushes total spread past the sum of individual variances.
                </li>
                <li>
                  <strong>Card 2 (Zero Covariance, blue):</strong> Uncorrelated errors add like perpendicular triangle
                  sides (<MathFormula tex="\sigma_{X+Y}^2 = \sigma_X^2 + \sigma_Y^2" />), giving the celebrated{' '}
                  <MathFormula tex="\sqrt{n}" /> scaling for sums (and <MathFormula tex="1/\sqrt{n}" /> shrinkage for
                  averages).
                </li>
                <li>
                  <strong>Card 3 (Negative Covariance, green):</strong> When one goes up and the other tends to go
                  down, fluctuations cancel each other—reducing total variance!
                </li>
              </ul>
              <MathFormula
                display
                tex={String.raw`\text{Var}\!\left(\sum_{i=1}^n X_i\right) = \sum_{i=1}^n \text{Var}(X_i) + 2\sum_{1 \le i < j \le n} \text{Cov}(X_i, X_j)`}
              />
              <p>
                When all <MathFormula tex="n" /> variables share even a tiny constant positive correlation{' '}
                <MathFormula tex="\rho &gt; 0" /> (e.g., replicas sharing one power grid or upstream lock), the{' '}
                <MathFormula tex="\binom{n}{2}" /> cross-terms grow as <MathFormula tex="O(n^2)" />, preventing the
                sample mean variance from ever dropping below <MathFormula tex="\rho \sigma^2" />!
              </p>
            </>
          ),
          terms: ['Variance & Covariance'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Chapter 7 (Covariance)',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-linearity-variance',
          title: 'Diagnostic Check: Linearity of Expectation vs. Variance Cross-Term',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'Linearity E[X + Y] = E[X] + E[Y] ignores correlation completely, whereas Var(X + Y) must include +2 Cov(X, Y).',
          visual: (
            <CheckQuestion
              scenario="A request fans out sequentially to two microservices whose execution times X and Y each have mean 20 ms and variance 25 ms² (standard deviation σ = 5 ms). Because both services contend on the same database row lock, their correlation is ρ = +0.6."
              prompt="What are the total expected latency E[X + Y] and total variance Var(X + Y)?"
              options={[
                {
                  id: 'a',
                  label: 'E[X + Y] = 40 ms and Var(X + Y) = 50 ms²',
                  detail: '50 ms² omits the +2 Cov(X, Y) cross-term, which is only valid when ρ = 0.',
                },
                {
                  id: 'b',
                  label: 'E[X + Y] = 40 ms and Var(X + Y) = 80 ms²',
                  detail: 'Expectation adds regardless of ρ; Cov(X,Y) = 0.6 × 5 × 5 = 15, so Var = 25 + 25 + 2(15) = 80.',
                },
                {
                  id: 'c',
                  label: 'E[X + Y] = 40 × 1.6 = 64 ms and Var(X + Y) = 80 ms²',
                  detail: 'Correlation affects Variance, NOT Linearity of Expectation.',
                },
                {
                  id: 'd',
                  label: 'E[X + Y] = 40 ms and Var(X + Y) = 65 ms²',
                  detail: '65 ms² forgets the factor of 2 in Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y).',
                },
              ]}
              correctId="b"
              explanation="By Linearity of Expectation, E[X + Y] = E[X] + E[Y] = 20 + 20 = 40 ms regardless of ρ = +0.6. For variance, Cov(X, Y) = ρ · σ_X · σ_Y = 0.6 × 5 × 5 = 15 ms², so Var(X + Y) = 25 + 25 + 2(15) = 80 ms² (60% more variance than independent services!)."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two steps separately so you never mix them up: (1) For the mean, ignore{' '}
                <MathFormula tex="\rho = +0.6" /> entirely—<MathFormula tex="\mathbb{E}[X+Y] = 20 + 20 = 40" /> ms.
                (2) For variance, compute <MathFormula tex="\mathrm{Cov}(X,Y) = \rho\sigma_X\sigma_Y = 0.6 \times 5 \times 5 = 15" />{' '}
                ms², then add <MathFormula tex="25 + 25 + 2(15) = 80" /> ms² (standard deviation{' '}
                <MathFormula tex="\sqrt{80} \approx 8.94" /> ms vs. <MathFormula tex="7.07" /> ms if independent).
              </p>
              <p>
                Contrast this with <strong>antithetic coupling</strong> (<MathFormula tex="\rho = -0.6" />):{' '}
                <MathFormula tex="\text{Var}(X + Y)" /> would drop to{' '}
                <MathFormula tex="25 + 25 - 30 = 20\text{ ms}^2" /> while <MathFormula tex="\mathbb{E}[X + Y]" />{' '}
                stays <MathFormula tex="40\text{ ms}" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'joint-nonlinear-dependence-sota-lab',
      number: '1.2.3',
      title: 'Joint Distributions, Nonlinear Zero-Correlation, SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Connect Joint, Marginal, and Conditional distributions, prove why zero correlation does not imply independence (Y = X^2), review 2024–2026 SOTA parallel sampling & filters, and verify everything in RvPdfCdfAndExpectationLab.',
      prerequisites: ['Section 1.2.1 (CDF & Sampling)', 'Section 1.2.2 (Expectation & Covariance)'],
      terms: [
        'Joint, Marginal & Conditional Distribution',
        'Zero-Correlation Nonlinear Dependence',
        'Correlation vs. Causation',
        'Counter-Based PRNG & Ribbon Filters',
      ],
      slides: [
        {
          id: 'joint-marginal-conditional-distributions',
          title: 'Joint, Marginal & Conditional Distributions',
          subtitle:
            'Moving seamlessly between the full 2D table p_{X,Y}(x, y), row/column Marginals p_X(x), and Conditional slices p_{Y|X}(y | x)',
          tag: 'Theory · Multivariate Basics',
          fragments: 2,
          takeaway:
            'Marginalization sums (or integrates) out nuisance variables, conditioning slices and renormalizes one row, and independence holds iff the joint factors into the product of marginals everywhere.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <JointTableSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Marginalization &amp; Conditioning Formulas</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Discrete:{' '}
                      <MathFormula tex="p_X(x)=\sum_y p_{X,Y}(x,y)" />,{' '}
                      <MathFormula tex="p_{Y\mid X}(y\mid x)=\frac{p_{X,Y}(x,y)}{p_X(x)}" />. Continuous:{' '}
                      <MathFormula tex="f_X(x)=\int_{-\infty}^{\infty} f_{X,Y}(x,y)\,dy" />,{' '}
                      <MathFormula tex="f_{Y\mid X}(y\mid x)=\frac{f_{X,Y}(x,y)}{f_X(x)}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Exact Factorization Test for Independence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="X \perp Y" /> iff{' '}
                      <MathFormula tex="p_{X,Y}(x,y) = p_X(x)\,p_Y(y)" /> for <strong>every</strong> pair{' '}
                      <MathFormula tex="(x, y)" />—equivalently, every conditional row{' '}
                      <MathFormula tex="p_{Y\mid X}(\cdot \mid x)" /> is identical to <MathFormula tex="p_Y(\cdot)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the 2D table in Panel A row by row, then move right to Panel B:
              </p>
              <ul>
                <li>
                  <strong>Marginals (blue edges):</strong> Summing the <code>X=Hit</code> row gives{' '}
                  <MathFormula tex="0.60 + 0.16 + 0.04 = 0.80" /> (80% cache hit rate). Summing the{' '}
                  <code>Y=Err</code> column gives <MathFormula tex="0.04 + 0.06 = 0.10" /> (10% overall error rate).
                </li>
                <li>
                  <strong>Conditioning (Panel B — amber slice):</strong> Once you know a request missed the cache
                  (<code>X=Miss</code>), throw away the Hit row and divide the remaining row by its total{' '}
                  <MathFormula tex="0.20" />. The error probability jumps from 10% overall to{' '}
                  <MathFormula tex="0.06 / 0.20 = 30\%" />!
                </li>
                <li>
                  <strong>Dependence test (red box):</strong> If cache state and latency were independent, cell{' '}
                  <code>(Miss, Fast)</code> would equal <MathFormula tex="0.20 \times 0.62 = 0.124" />. Seeing{' '}
                  <MathFormula tex="0.02" /> instead immediately proves dependence.
                </li>
              </ul>
              <p>
                Notice that the marginal distributions <MathFormula tex="p_X" /> and <MathFormula tex="p_Y" /> alone do{' '}
                <strong>not</strong> determine the joint distribution <MathFormula tex="p_{X,Y}" />!
              </p>
            </>
          ),
          terms: ['Joint, Marginal & Conditional Distribution'],
          references: [
            {
              label: 'All of Statistics: A Concise Course in Statistical Inference — Chapter 2',
              authors: 'Wasserman, L.',
              venue: 'Springer',
              year: 2004,
            },
          ],
        },
        {
          id: 'zero-correlation-nonlinear-and-causation',
          title: 'Correlation ≠ Causation & Zero-Correlation Dependent Variables (Y = X²)',
          subtitle:
            'Why Pearson correlation ρ only sees straight lines—and why confounding Directed Acyclic Graphs (DAGs) fool observational dashboards',
          tag: 'Theory · Dependence vs. Causation',
          fragments: 2,
          takeaway:
            'Independence implies Cov(X, Y) = 0, but Cov(X, Y) = 0 NEVER implies independence (e.g., Y = X²); meanwhile, high correlation can arise purely from a hidden confounder Z → X, Y.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NonlinearZeroCorrSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Why Pearson ρ Misses Nonlinear Dependence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\rho_{X,Y} = \frac{\text{Cov}(X,Y)}{\sigma_X \sigma_Y} \in [-1, 1]" /> measures{' '}
                      <em>only linear</em> slope. When <MathFormula tex="X" /> is symmetric around{' '}
                      <MathFormula tex="0" /> and <MathFormula tex="Y = X^2" />,{' '}
                      <MathFormula tex="\mathbb{E}[XY] = \mathbb{E}[X^3] = 0" />, so{' '}
                      <MathFormula tex="\rho_{X,Y} = 0" /> despite 100% deterministic coupling!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Confounders &amp; Mutual Information Fix
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      To detect nonlinear coupling like <MathFormula tex="Y = X^2" />, use{' '}
                      <strong>Mutual Information</strong> <MathFormula tex="I(X; Y) = 0 \iff X \perp Y" /> (or
                      Spearman/distance correlation). To separate correlation from causation, randomize treatment or
                      condition on confounders <MathFormula tex="Z" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both halves of the diagram above—each exposes a classic dashboard mistake:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Left — Parabola <MathFormula tex="Y = X^2" />):</strong> Plot the 5 points{' '}
                  <MathFormula tex="(-2,4), (-1,1), (0,0), (1,1), (2,4)" />. The best straight line through them is
                  perfectly flat (<MathFormula tex="\rho = 0" />) because the left downward slope cancels the right
                  upward slope! Yet knowing <MathFormula tex="X" /> determines <MathFormula tex="Y" /> with 100%
                  certainty.
                </li>
                <li>
                  <strong>Panel B (Right — Confounder DAG):</strong> A <strong>Directed Acyclic Graph (DAG)</strong>{' '}
                  draws arrows from causes to effects. Here, a hidden traffic spike <MathFormula tex="Z" /> drives up{' '}
                  <em>both</em> CPU Load (<MathFormula tex="X" />) and Error Rate (<MathFormula tex="Y" />). Even if
                  CPU and Errors correlate tightly on a graph, throttling CPU might not fix the errors if the true
                  cause is upstream traffic!
                </li>
              </ul>
              <Callout kind="invariant" title="Strict Implication Hierarchy">
                <strong>Statistical Independence</strong> (<MathFormula tex="X \perp Y" />){' '}
                <MathFormula tex="\implies" /> <strong>Zero Covariance / Uncorrelated</strong> (
                <MathFormula tex="\text{Cov}(X,Y) = 0" />), because{' '}
                <MathFormula tex="\mathbb{E}[XY] = \mathbb{E}[X]\mathbb{E}[Y]" />. The converse fails except for
                special families such as jointly Gaussian variables!
              </Callout>
            </>
          ),
          terms: ['Zero-Correlation Nonlinear Dependence', 'Correlation vs. Causation'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Chapter 7',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'sota-and-staff-production-applications',
          title: '2024–2026 State of the Art (SOTA) & Staff/Principal Engineering',
          subtitle:
            'Parallel Counter-Based Pseudorandom Number Generators (PRNGs), Xor/Ribbon Filters, and Production Sizing Checklists',
          tag: 'SOTA · Production Systems',
          fragments: 3,
          takeaway:
            'Modern systems replace sequential Mersenne Twister with counter-based stateless PRNGs on GPUs, compress Bloom filters toward information-theoretic bounds with Xor/Ribbon filters, and audit Birthday/nonlinear cliffs systematically.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Parallel Stateless PRNGs &amp; Ziggurat</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Large-scale Graphics Processing Unit (GPU) simulation and JAX/PyTorch frameworks replaced stateful
                    Mersenne Twister with <strong>counter-based stateless PRNGs</strong> (Philox, Threefry) paired with
                    branchless Ziggurat and Inverse CDF transforms so millions of threads sample independently with zero
                    lock contention.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Beyond Bloom: Xor &amp; Ribbon Filters
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    While classic Bloom filters require <MathFormula tex="1.44\log_2(1/\varepsilon)" /> bits/key, modern
                    static/LSM engines (such as RocksDB) adopt <strong>Xor Filters</strong> (Graf &amp; Lemire) and{' '}
                    <strong>Ribbon Filters</strong> (Dillinger et al.), cutting Random Access Memory (RAM) overhead by
                    ~30% toward the <MathFormula tex="\log_2(1/\varepsilon)" /> lower bound.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Staff/Principal Production Checklist
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    (a) Size IDs for Service-Level Agreement (SLA) Birthday budgets (
                    <MathFormula tex="k_{\max} \approx \sqrt{2Np}" />); (b) use Indicator Linearity before building
                    Monte Carlo sims; (c) never filter alerts or model features on linear Pearson{' '}
                    <MathFormula tex="\rho \approx 0" /> without checking U-shaped nonlinear cliffs.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every piece of this opening chapter already powers modern 2024–2026 production systems:
                stateless PRNGs rely on uniform draws and Inverse CDF transforms; Xor and Ribbon filters optimize the
                Bloom filter occupancy math we derived with indicator variables; and the Staff checklist translates
                Birthday bounds and nonlinear correlation directly into design reviews.
              </p>
              <Callout kind="research" title="Modern Randomized Data Structures & Sampling Lineage">
                Counter-based generators (Salmon et al., SC &rsquo;11) let any GPU thread evaluate{' '}
                <MathFormula tex="\text{PRNG}(\text{key}, \text{counter})" /> in <MathFormula tex="O(1)" /> registers
                without mutating shared state, guaranteeing bit-identical reproducibility across distributed workers.
                Meanwhile, Marsaglia &amp; Tsang&rsquo;s Ziggurat method avoids expensive inverse-erf /{' '}
                <code>log</code> evaluations on ~98% of Gaussian draws.
              </Callout>
            </>
          ),
          terms: ['Counter-Based PRNG & Ribbon Filters'],
          references: [
            {
              label: 'Parallel Random Numbers: As Easy as 1, 2, 3 (Philox & Threefry)',
              authors: 'Salmon, J. K., Moraes, M. A., Dror, R. O., & Shaw, D. E.',
              venue: 'SC ’11 (IEEE/ACM Supercomputing)',
              year: 2011,
            },
            {
              label: 'The Ziggurat Method for Generating Random Variables',
              authors: 'Marsaglia, G. & Tsang, W. W.',
              venue: 'Journal of Statistical Software, 5(8)',
              year: 2000,
            },
            {
              label: 'Xor Filters: Faster and Smaller Than Bloom and Cuckoo Filters',
              authors: 'Graf, T. M. & Lemire, D.',
              venue: 'ACM Journal of Experimental Algorithmics, 25',
              year: 2020,
            },
          ],
        },
        {
          id: 'lab-rv-pdf-cdf-expectation',
          title: 'Interactive Lab: Birthday Collisions, PDF/CDF, Inverse-CDF & Covariance',
          subtitle:
            'Predict → Observe → Explain (POE) across O(√N) collisions, f(x) > 1 density area, quantile inversion, and Y = X² zero-correlation dependence',
          tag: 'Interactive Lab · Step-0 POE',
          fragments: 0,
          takeaway:
            'Interactive verification locks in quadratic Birthday pair scaling, area-based continuous probability, quantile inversion via F⁻¹(U), and zero-covariance nonlinear coupling.',
          visual: <RvPdfCdfAndExpectationLab />,
          notes: (
            <>
              <p>
                Work through all four presets by selecting your prediction at Step 0 BEFORE stepping through the math and
                visual curves:
              </p>
              <ul>
                <li>
                  <strong>Preset 1:</strong> Scrub the key count <MathFormula tex="k" /> to watch the exact Birthday curve
                  cross 50% right at <MathFormula tex="1.177\sqrt{64} \approx 9.4" /> keys.
                </li>
                <li>
                  <strong>Preset 2:</strong> Scrub <MathFormula tex="x" /> on <MathFormula tex="\text{Uniform}(0, 0.25)" />{' '}
                  to see why <MathFormula tex="f(x) = 4 &gt; 1" /> integrates to CDF height <MathFormula tex="4x" />.
                </li>
                <li>
                  <strong>Preset 3:</strong> Scrub <MathFormula tex="U" /> to watch Inverse CDF{' '}
                  <MathFormula tex="F^{-1}(U) = -\ln(1-U)" /> stretch upper probabilities into the Exponential tail.
                </li>
                <li>
                  <strong>Preset 4:</strong> Inspect how <MathFormula tex="(-\text{x}, x^2)" /> and{' '}
                  <MathFormula tex="(+\text{x}, x^2)" /> force <MathFormula tex="\text{Cov}(X,Y) = 0" /> despite 100%
                  functional dependence.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-joint-correlation-final',
          title: 'Diagnostic Check: Joint Factorization & Zero-Correlation Dependence',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.3',
          fragments: 0,
          takeaway:
            'Zero covariance only indicates zero linear trend; conditional distributions p_{Y|X}(y | x) ≠ p_Y(y) immediately reveal nonlinear dependence.',
          visual: (
            <CheckQuestion
              scenario="Let discrete Random Variable X be uniform over {−2, −1, 0, 1, 2} (each value has probability 1/5), and define Y = X²."
              prompt="Which statement accurately describes Covariance Cov(X, Y), Pearson correlation ρ, and statistical independence between X and Y?"
              options={[
                {
                  id: 'a',
                  label: 'Cov(X, Y) = 0 implies X and Y are independent',
                  detail: 'Cov = 0 only proves zero LINEAR correlation; it never implies full independence.',
                },
                {
                  id: 'b',
                  label: 'Cov(X, Y) > 0 because Y increases quadratically with X²',
                  detail: 'For negative X values (−2, −1), X·Y is negative (−8, −1), cancelling (+2, +4) and (+1, +1) exactly.',
                },
                {
                  id: 'c',
                  label: 'P(Y = 4 | X = −2) = P(Y = 4) = 0.40',
                  detail: 'Once you observe X = −2, Y = (−2)² = 4 occurs with probability 1.0, not 0.40.',
                },
                {
                  id: 'd',
                  label: 'Cov(X, Y) = 0 and ρ = 0 by symmetry, yet X and Y are strictly dependent because P(Y = 4 | X = −2) = 1 ≠ P(Y = 4) = 0.40',
                  detail: 'E[XY] = E[X³] = (−8 − 1 + 0 + 1 + 8)/5 = 0 and E[X] = 0 give Cov = 0, while knowing X determines Y.',
                },
              ]}
              correctId="d"
              explanation="By odd-moment symmetry, E[X] = 0 and E[XY] = E[X³] = 0, so Cov(X, Y) = E[XY] − E[X]E[Y] = 0 and ρ = 0. Yet X and Y are completely dependent: marginally P(Y = 4) = P(X ∈ {−2, 2}) = 2/5 = 0.40, whereas P(Y = 4 | X = −2) = 1.0 ≠ 0.40."
            />
          ),
          notes: (
            <>
              <p>
                Compute the exact product sum to see the cancellation with your own eyes:{' '}
                <MathFormula tex="\mathbb{E}[XY] = \frac{(-2)(4) + (-1)(1) + (0)(0) + (1)(1) + (2)(4)}{5} = \frac{-8 - 1 + 0 + 1 + 8}{5} = 0" />.
                Yet the conditional distribution collapses to a single point whenever you observe{' '}
                <MathFormula tex="X = -2" /> (<MathFormula tex="P(Y=4 \mid X=-2) = 1.0 \neq 0.40" />).
              </p>
              <p>
                In feature engineering, detecting zero-correlation nonlinear relationships like <MathFormula tex="Y = X^2" />{' '}
                (e.g., latency blowing up when CPU utilization hits either 0% cold-cache or 100% saturation) requires
                nonlinear transforms, binning, or Mutual Information rather than Pearson correlation filtering.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
