import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function CoinDiceWarmupSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Small probability examples: 1 fair coin with 2 outcomes, 2 fair coins with 4 ordered outcomes, and two 6-sided dice grid with 36 pairs and the sum-equals-7 diagonal highlighted"
    >
      {/* Panel 1: 1 Fair Coin */}
      <rect x="14" y="10" width="196" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. One Fair Coin
      </text>
      <text x="30" y="48" fontSize="9.3" fill="var(--text-muted)">
        |Ω| = 2 outcomes
      </text>
      <circle cx="72" cy="108" r="28" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="72" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">H</text>
      <circle cx="152" cy="108" r="28" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="152" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">T</text>
      <rect x="28" y="152" width="168" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="112" y="170" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Ω = &#123;H, T&#125;
      </text>
      <text x="112" y="185" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P(H) = 1/2 = 0.50
      </text>

      {/* Panel 2: 2 Fair Coins */}
      <rect x="224" y="10" width="234" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="240" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        2. Two Fair Coins (Ordered)
      </text>
      <text x="240" y="48" fontSize="9.3" fill="var(--text-muted)">
        |Ω| = 2 × 2 = 4 traces
      </text>
      {[
        { lbl: 'HH', sub: '2 Heads', x: 242, y: 66, hi: false },
        { lbl: 'HT', sub: '1 Head', x: 348, y: 66, hi: true },
        { lbl: 'TH', sub: '1 Head', x: 242, y: 108, hi: true },
        { lbl: 'TT', sub: '0 Heads', x: 348, y: 108, hi: false },
      ].map((c) => (
        <g key={c.lbl}>
          <rect
            x={c.x}
            y={c.y}
            width="92"
            height="34"
            rx="6"
            fill={c.hi ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
            stroke={c.hi ? 'var(--teal)' : 'var(--border)'}
            strokeWidth={c.hi ? 1.5 : 1}
          />
          <text x={c.x + 46} y={c.y + 15} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={c.hi ? 'var(--teal)' : 'var(--text)'}>
            ({c.lbl[0]}, {c.lbl[1]})
          </text>
          <text x={c.x + 46} y={c.y + 28} textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
            {c.sub}
          </text>
        </g>
      ))}
      <rect x="240" y="152" width="202" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="341" y="170" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Event &ldquo;exactly 1 Head&rdquo;
      </text>
      <text x="341" y="185" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        A = &#123;HT, TH&#125; → P(A) = 2/4
      </text>

      {/* Panel 3: Two 6-Sided Dice */}
      <rect x="472" y="10" width="334" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="488" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        3. Two 6-Sided Dice (Sum = 7)
      </text>
      <text x="488" y="48" fontSize="9.3" fill="var(--text-muted)">
        |Ω| = 6 × 6 = 36 equally likely pairs
      </text>

      {/* 6x6 mini grid */}
      {[1, 2, 3, 4, 5, 6].map((d1) =>
        [1, 2, 3, 4, 5, 6].map((d2) => {
          const isSeven = d1 + d2 === 7;
          const gx = 516 + (d2 - 1) * 26;
          const gy = 62 + (d1 - 1) * 21;
          return (
            <g key={`${d1}-${d2}`}>
              <rect
                x={gx}
                y={gy}
                width="24"
                height="19"
                rx="3"
                fill={isSeven ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                stroke={isSeven ? 'var(--purple)' : 'var(--border)'}
                strokeWidth={isSeven ? 1.4 : 0.8}
              />
              <text
                x={gx + 12}
                y={gy + 13}
                textAnchor="middle"
                fontSize="8.2"
                fontWeight={isSeven ? '700' : '500'}
                fontFamily="var(--font-mono)"
                fill={isSeven ? 'var(--purple)' : 'var(--text-muted)'}
              >
                {d1 + d2}
              </text>
            </g>
          );
        })
      )}
      <text x="502" y="128" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">d₁</text>
      <text x="594" y="198" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">d₂ (1..6)</text>

      {/* Right summary callout inside Panel 3 */}
      <rect x="684" y="64" width="108" height="122" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="738" y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">Sum = 7</text>
      <text x="738" y="102" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        (1,6)(2,5)
      </text>
      <text x="738" y="116" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        (3,4)(4,3)
      </text>
      <text x="738" y="130" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        (5,2)(6,1)
      </text>
      <text x="738" y="154" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        6 / 36
      </text>
      <text x="738" y="170" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        = 1/6 ≈ 16.7%
      </text>
    </svg>
  );
}

function SampleSpaceSigmaSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sample space Omega containing outcomes and measurable event subsets governed by sigma-algebra closure axioms"
    >
      {/* Left: Sample Space Omega & Events */}
      <rect x="14" y="10" width="398" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Outcomes ω ∈ Ω &amp; Events A, B ∈ ℱ
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Events are sets of outcomes; probability P maps sets in ℱ to [0, 1]
      </text>

      <rect x="30" y="62" width="366" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="80" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Ω (Sample Space, P(Ω) = 1)
      </text>

      {/* Event A */}
      <rect x="46" y="92" width="144" height="86" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="118" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Event A
      </text>
      <text x="118" y="132" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ω₁ = (H, H)
      </text>
      <text x="118" y="149" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ω₂ = (H, T)
      </text>
      <text x="118" y="168" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P(A) = 2/4 = 0.50
      </text>

      {/* Event A complement */}
      <rect x="208" y="92" width="172" height="86" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="294" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Complement Aᶜ
      </text>
      <text x="294" y="132" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ω₃ = (T, H)
      </text>
      <text x="294" y="149" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ω₄ = (T, T)
      </text>
      <text x="294" y="168" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P(Aᶜ) = 1 − P(A) = 0.50
      </text>

      {/* Right: Sigma-Algebra Intuition */}
      <rect x="426" y="10" width="380" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="442" y="33" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Why Event Family ℱ Must Be a σ-Algebra
      </text>
      <text x="442" y="49" fontSize="9.1" fill="var(--text-muted)">
        Closed under NOT and OR so every event query has a valid P(·)
      </text>

      {[
        {
          rule: '1. Contains Full Space (and Empty Set)',
          expr: 'Ω ∈ ℱ  and  ∅ = Ωᶜ ∈ ℱ',
          y: 64,
          tone: 'var(--accent)',
          soft: 'var(--accent-soft)',
          bd: 'var(--accent-border)',
        },
        {
          rule: '2. Closed Under Complements (Logical NOT)',
          expr: 'A ∈ ℱ  ⇒  Aᶜ = Ω \\ A ∈ ℱ',
          y: 112,
          tone: 'var(--teal)',
          soft: 'var(--teal-soft)',
          bd: 'var(--teal-border)',
        },
        {
          rule: '3. Closed Under Countable Unions (OR)',
          expr: 'A₁, A₂, … ∈ ℱ  ⇒  ⋃ᵢ Aᵢ ∈ ℱ (and ⋂ᵢ Aᵢ ∈ ℱ)',
          y: 160,
          tone: 'var(--purple)',
          soft: 'var(--purple-soft)',
          bd: 'var(--purple-border)',
        },
      ].map((r) => (
        <g key={r.rule}>
          <rect x="442" y={r.y} width="348" height="40" rx="7" fill={r.soft} stroke={r.bd} />
          <text x="454" y={r.y + 15} fontSize="9.8" fontWeight="700" fill={r.tone}>
            {r.rule}
          </text>
          <text x="454" y={r.y + 32} fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.expr}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BirthdayGrowthSvg() {
  const n = 365;
  const prob = (k: number) => {
    let pNo = 1;
    for (let i = 0; i < k; i++) pNo *= (n - i) / n;
    return 1 - pNo;
  };
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive linear collision intuition k over 365 versus actual quadratic Birthday Paradox collision probability reaching 50.7 percent at k equals 23"
    >
      {/* Left: Why Pairs Grow Quadratically */}
      <rect x="14" y="10" width="322" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Linear vs. Quadratic Scaling (N = 365)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        k = 23 people generate C(23, 2) = 253 distinct pairs!
      </text>

      <rect x="30" y="64" width="290" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="83" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Naive 1-to-1 Match vs. Fixed Target:
      </text>
      <text x="42" y="103" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        23 / 365 = 6.3%  (only 22 pairs with YOU)
      </text>

      <rect x="30" y="130" width="290" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="42" y="149" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Any-Pair Collision (Birthday Bound):
      </text>
      <text x="42" y="169" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1 − e^(−253/365) = 50.0%  (Exact: 50.7%)
      </text>

      {/* Right: Curve */}
      <rect x="352" y="10" width="454" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="370" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        B. P(At Least 1 Collision) Across k Draws (N = 365)
      </text>

      {/* Axes: x in [408..782] for k=0..60; y in [168..54] for 0..1 */}
      <line x1="408" y1="168" x2="782" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="408" y1="54" x2="408" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="408" y1="111" x2="782" y2="111" stroke="var(--warn)" strokeDasharray="4 3" strokeWidth="1.2" />

      <text x="400" y="58" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">100%</text>
      <text x="400" y="114" textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">50%</text>
      <text x="400" y="171" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0%</text>

      {[0, 15, 23, 40, 60].map((kv) => {
        const x = 408 + (kv / 60) * 374;
        return (
          <g key={kv}>
            <line x1={x} y1="168" x2={x} y2="173" stroke="var(--border-strong)" />
            <text x={x} y="186" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={kv === 23 ? 'var(--warn)' : 'var(--text-muted)'}>
              {kv}
            </text>
          </g>
        );
      })}

      {/* Naive linear line */}
      <line
        x1="408"
        y1="168"
        x2="782"
        y2={168 - (60 / 365) * 114}
        stroke="var(--text-faint)"
        strokeDasharray="3 3"
        strokeWidth="1.5"
      />
      <text x="778" y={168 - (60 / 365) * 114 - 5} textAnchor="end" fontSize="8.8" fill="var(--text-muted)">
        Linear k/365
      </text>

      {/* Birthday curve */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        points={Array.from({ length: 61 }, (_, kv) => {
          const px = 408 + (kv / 60) * 374;
          const py = 168 - prob(kv) * 114;
          return `${px.toFixed(1)},${py.toFixed(1)}`;
        }).join(' ')}
      />

      {/* k=23 marker */}
      <circle cx={408 + (23 / 60) * 374} cy={168 - prob(23) * 114} r="5.5" fill="var(--warn)" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="574" y="92" width="142" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="645" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        k=23: 50.7% (√365≈19.1)
      </text>
    </svg>
  );
}

function LotpAndDisjointVsIndepSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Law of Total Probability partitioning event A across disjoint hypotheses B1 B2 B3, contrasted with mutually exclusive versus independent events"
    >
      {/* Left: Law of Total Probability Partition */}
      <rect x="14" y="10" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Law of Total Probability (LOTP) Partition
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Disjoint B₁ ⊔ B₂ ⊔ B₃ = Ω  ⇒  P(A) = ∑ᵢ P(A | Bᵢ) P(Bᵢ)
      </text>

      {/* Partition columns */}
      <rect x="30" y="62" width="110" height="126" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="85" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B₁ (50%)
      </text>
      <rect x="38" y="128" width="94" height="52" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="85" y="158" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A ∩ B₁
      </text>

      <rect x="150" y="62" width="110" height="126" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="205" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B₂ (30%)
      </text>
      <rect x="158" y="112" width="94" height="68" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="205" y="150" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        A ∩ B₂
      </text>

      <rect x="270" y="62" width="116" height="126" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="328" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B₃ (20%)
      </text>
      <rect x="278" y="144" width="100" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="328" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        A ∩ B₃
      </text>

      {/* Right: Mutually Exclusive vs Independent */}
      <rect x="418" y="10" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        B. Disjoint ≠ Independent (The #1 Exam &amp; Design Trap)
      </text>
      <text x="434" y="48" fontSize="9.1" fill="var(--text-muted)">
        If P(A), P(B) &gt; 0, disjoint events can NEVER be independent!
      </text>

      {/* Top box: Mutually Exclusive */}
      <rect x="434" y="62" width="356" height="60" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <circle cx="476" cy="92" r="20" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="476" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">A</text>
      <circle cx="536" cy="92" r="20" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="536" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">B</text>
      <text x="574" y="84" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Mutually Exclusive (A ∩ B = ∅)
      </text>
      <text x="574" y="102" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        P(A ∩ B) = 0 ≠ P(A)P(B) ⇒ P(A|B) = 0!
      </text>

      {/* Bottom box: Independent */}
      <rect x="434" y="132" width="356" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <rect x="448" y="144" width="110" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <rect x="448" y="144" width="56" height="36" rx="4" fill="var(--accent-soft)" opacity="0.8" />
      <rect x="448" y="144" width="110" height="18" rx="4" fill="var(--teal-soft)" opacity="0.7" />
      <text x="503" y="166" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P(A∩B)=P(A)P(B)
      </text>
      <text x="570" y="155" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Independent (A ⊥ B) MUST Overlap
      </text>
      <text x="570" y="173" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text)">
        P(A | B) = P(A) (same share in B!)
      </text>
    </svg>
  );
}

function ScreeningTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked probability tree for 100,000 screening cases at 0.5 percent prevalence with 98 percent True Positive Rate and 2 percent False Positive Rate yielding 19.76 percent Positive Predictive Value"
    >
      <defs>
        <marker id="tree-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Natural-Frequency Probability Tree: 100,000 Screened Subjects (Base Rate P(D) = 0.5%)
      </text>

      {/* Root */}
      <rect x="28" y="88" width="134" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="95" y="110" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        N = 100,000
      </text>
      <text x="95" y="128" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Population Ω
      </text>

      {/* Edges to Disease / Healthy */}
      <line x1="162" y1="104" x2="216" y2="80" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#tree-arr)" />
      <line x1="162" y1="124" x2="216" y2="152" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#tree-arr)" />

      {/* Disease node */}
      <rect x="222" y="54" width="168" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="306" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        D: 500 (0.5%)
      </text>
      <text x="306" y="92" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TPR P(+|D) = 98%
      </text>

      {/* Healthy node */}
      <rect x="222" y="128" width="168" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="306" y="149" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Dᶜ: 99,500 (99.5%)
      </text>
      <text x="306" y="166" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FPR P(+|Dᶜ) = 2%
      </text>

      {/* Edges to TP / FP */}
      <line x1="390" y1="78" x2="432" y2="78" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#tree-arr)" />
      <line x1="390" y1="152" x2="432" y2="152" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#tree-arr)" />

      {/* TP */}
      <rect x="438" y="54" width="154" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="515" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        490 True Pos (+)
      </text>
      <text x="515" y="92" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        10 False Neg (−)
      </text>

      {/* FP */}
      <rect x="438" y="128" width="154" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="515" y="149" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1,990 False Pos (+)
      </text>
      <text x="515" y="166" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        97,510 True Neg (−)
      </text>

      {/* PPV Box */}
      <rect x="610" y="54" width="180" height="122" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="700" y="77" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Positive Predictive Value
      </text>
      <text x="700" y="93" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PPV = P(D | +)
      </text>
      <text x="700" y="117" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        490 / 2,480
      </text>
      <text x="700" y="137" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        = 19.76%
      </text>
      <text x="700" y="160" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        80.24% of + are false!
      </text>
    </svg>
  );
}

export const sampleSpacesCountingAndConditioningTopic: Topic = {
  id: 'sample-spaces-counting-and-conditioning',
  number: '1.1',
  title: 'Sample Spaces, Counting Principles & Conditional Foundations',
  summary:
    'Build probability from outcomes, events, and sigma-algebra intuition through permutations, combinations, O(sqrt(N)) Birthday Paradox collisions, the Law of Total Probability, and false-positive screening trees.',
  status: 'ready',
  sections: [
    {
      id: 'sample-spaces-events-counting',
      number: '1.1.1',
      title: 'Sample Spaces, Sigma-Algebra Intuition & Combinatorial Counting',
      depth: 'concept',
      summary:
        'Define sample spaces, outcomes, and sigma-algebra closure rules, then derive permutations, combinations C(n, k), and balls-into-bins formulas for finite counting.',
      prerequisites: [],
      terms: [
        'Sample Space (Ω)',
        'Sigma-Algebra (σ-Algebra ℱ)',
        'Permutations & Combinations',
        'Stars and Bars',
      ],
      slides: [
        {
          id: 'ch1-zero-jargon-coin-dice-onramp',
          title: 'First Principles: Outcomes, Events & Counting Chance With Coins and Dice',
          subtitle:
            'A zero-jargon starting point: turning uncertainty into a list of equally likely outcomes before introducing any advanced notation',
          tag: 'Basics · Opening On-Ramp',
          fragments: 2,
          takeaway:
            'Probability starts with listing every possible atomic result (Sample Space Ω), grouping the ones you care about into a set (Event A), and dividing |A| by |Ω| when every outcome is equally likely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CoinDiceWarmupSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Plain-English Vocabulary Primer
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Experiment:</strong> a repeatable random action (flipping 2 coins, rolling 2 dice).{' '}
                      <strong>Outcome</strong> (<MathFormula tex="\omega" />): one exact atomic result, such as{' '}
                      <MathFormula tex="(H, T)" />. <strong>Sample Space</strong> (<MathFormula tex="\Omega" />): the
                      set of <em>all</em> possible outcomes. <strong>Event</strong> (<MathFormula tex="A" />): a subset
                      of outcomes answering a question (e.g., &ldquo;sum equals 7&rdquo;).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Classical Counting Rule &amp; Complement
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      When every outcome <MathFormula tex="\omega \in \Omega" /> is <em>equally likely</em>,{' '}
                      <MathFormula tex="P(A) = |A| / |\Omega|" /> (number of favorable outcomes divided by total
                      outcomes). The <strong>complement</strong> <MathFormula tex="A^c" /> means &ldquo;event{' '}
                      <MathFormula tex="A" /> did NOT happen&rdquo;, so{' '}
                      <MathFormula tex="P(A^c) = 1 - P(A)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to <strong>Book #04: Probability &amp; Statistics</strong>! Read the three panels in the
                diagram above from left to right—every idea in this entire handbook builds upward from these tiny
                counting pictures:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (One Fair Coin):</strong> There are only two possible atomic results:{' '}
                  <MathFormula tex="H" /> (Heads) and <MathFormula tex="T" /> (Tails). We collect them into the{' '}
                  <strong>Sample Space</strong> <MathFormula tex="\Omega = \{H, T\}" />, whose size is{' '}
                  <MathFormula tex="|\Omega| = 2" />. Asking &ldquo;did I flip Heads?&rdquo; picks the single-element
                  event <MathFormula tex="A = \{H\}" />, giving <MathFormula tex="P(H) = 1/2 = 0.50" />.
                </li>
                <li>
                  <strong>Panel 2 (Two Fair Coins):</strong> We keep <em>order</em> so every trace is equally likely:
                  coin 1 can be H or T (2 ways) and coin 2 can be H or T (2 ways), giving{' '}
                  <MathFormula tex="2 \times 2 = 4" /> ordered outcomes: <MathFormula tex="(H,H), (H,T), (T,H), (T,T)" />.
                  Notice why &ldquo;exactly 1 Head&rdquo; has probability <MathFormula tex="2/4 = 0.50" />—not{' '}
                  <MathFormula tex="1/3" />! Two distinct traces produce 1 Head: <MathFormula tex="(H,T)" /> and{' '}
                  <MathFormula tex="(T,H)" />.
                </li>
                <li>
                  <strong>Panel 3 (Two 6-Sided Dice):</strong> The <MathFormula tex="6 \times 6" /> table lists all
                  36 ordered pairs <MathFormula tex="(d_1, d_2)" />. Inside each cell we print the sum{' '}
                  <MathFormula tex="d_1 + d_2" />. Highlighted along the diagonal are the 6 ways to roll a 7:{' '}
                  <MathFormula tex="(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)" />. Dividing gives{' '}
                  <MathFormula tex="P(\text{sum}=7) = 6/36 = 1/6 \approx 16.7\%" />—making 7 the most likely sum (while
                  2 and 12 appear in only 1 cell each, <MathFormula tex="1/36" />).
                </li>
              </ul>
              <Callout kind="invariant" title="Always Check: Are Your Outcomes Equally Likely?">
                The shortcut <MathFormula tex="P(A) = |A|/|\Omega|" /> only works when every outcome in{' '}
                <MathFormula tex="\Omega" /> has the exact same chance. Keep coin flips and dice rolls{' '}
                <em>ordered</em> (distinguishing die 1 from die 2) so that condition stays true!
              </Callout>
            </>
          ),
          terms: ['Sample Space (Ω)'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Chapter 1 (Probability & Counting)',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'sample-spaces-and-sigma-algebra',
          title: 'Outcomes, Events & Sigma-Algebra (σ-Algebra) Intuition',
          subtitle:
            'Why probability is a set function over measurable subsets rather than individual continuous points',
          tag: 'Concept · Probability Space (Ω, ℱ, P)',
          fragments: 2,
          takeaway:
            'An outcome ω is one atomic execution trace in Sample Space Ω; an event A ∈ ℱ is a set of outcomes whose σ-algebra closure guarantees complements and countable unions remain measurable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SampleSpaceSigmaSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. From Finite Sets to Power Set 2^Ω
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For two coins <MathFormula tex="\Omega = \{HH, HT, TH, TT\}" />, the event &ldquo;first coin is
                      Heads&rdquo; is <MathFormula tex="A = \{HH, HT\}" />, and its complement is{' '}
                      <MathFormula tex="A^c = \{TH, TT\}" />. With finite <MathFormula tex="\Omega" />, every subset
                      is allowed in <MathFormula tex="\mathcal{F} = 2^\Omega" /> (all <MathFormula tex="2^4 = 16" />{' '}
                      subsets).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Why Real Intervals Need a σ-Algebra ℱ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>σ-algebra</strong> (pronounced &ldquo;sigma-algebra&rdquo;) <MathFormula tex="\mathcal{F}" />{' '}
                      is simply the curated collection of &ldquo;valid yes/no questions&rdquo; you are allowed to ask
                      about <MathFormula tex="\Omega" />. On the continuous line <MathFormula tex="[0,1]" />, exotic
                      non-measurable sets (Vitali sets) break probability addition; restricting{' '}
                      <MathFormula tex="\mathcal{F}" /> to Borel intervals (and their NOTs/ORs) ensures every normal
                      query—like <MathFormula tex="P(X &gt; 50\text{ ms})" />—is always well-defined.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels of the diagram above to connect concrete coin flips to formal measure
                theory:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Left — Sample Space &amp; Complement):</strong> The outer gray box is the entire
                  sample space <MathFormula tex="\Omega" /> of 2 coin flips, carrying total probability{' '}
                  <MathFormula tex="P(\Omega) = 1" />. Inside, the blue box groups the two traces starting with Heads
                  into event <MathFormula tex="A = \{HH, HT\}" /> (<MathFormula tex="P(A) = 2/4 = 0.50" />), and the
                  teal box collects everything left over into the complement{' '}
                  <MathFormula tex="A^c = \{TH, TT\}" /> (<MathFormula tex="P(A^c) = 1 - 0.50 = 0.50" />). Notice that{' '}
                  <MathFormula tex="A" /> and <MathFormula tex="A^c" /> never overlap and cover all of{' '}
                  <MathFormula tex="\Omega" />.
                </li>
                <li>
                  <strong>Panel B (Right — The 3 σ-Algebra Closure Rules):</strong> If you are allowed to ask a
                  question <MathFormula tex="A" />, you must also be allowed to ask &ldquo;NOT{' '}
                  <MathFormula tex="A" />&rdquo; (Rule 2) and &ldquo;did at least one of{' '}
                  <MathFormula tex="A_1, A_2, \dots" /> happen?&rdquo; (Rule 3), plus the trivial question &ldquo;did
                  anything happen?&rdquo; (Rule 1: <MathFormula tex="\Omega \in \mathcal{F}" />, which forces{' '}
                  <MathFormula tex="\emptyset = \Omega^c \in \mathcal{F}" />). By De Morgan&rsquo;s laws, closure
                  under NOT and countable OR automatically guarantees closure under countable AND (intersections).
                </li>
              </ul>
              <p>
                <strong>Intuition check:</strong> You never need to construct a Vitali set in engineering work—just
                remember that <MathFormula tex="\mathcal{F}" /> is the &ldquo;legal query menu&rdquo; attached to{' '}
                <MathFormula tex="\Omega" /> so that probability rules never contradict themselves.
              </p>
            </>
          ),
          terms: ['Sample Space (Ω)', 'Sigma-Algebra (σ-Algebra ℱ)'],
          references: [
            {
              label: 'Foundations of the Theory of Probability',
              authors: 'Kolmogorov, A. N.',
              venue: 'Chelsea Publishing (original 1933)',
              year: 1956,
            },
            {
              label: 'Probability and Measure (3rd ed.)',
              authors: 'Billingsley, P.',
              venue: 'Wiley',
              year: 1995,
            },
          ],
        },
        {
          id: 'permutations-combinations-balls-bins',
          title: 'Counting Principles: Permutations, Combinations & Balls-into-Bins',
          subtitle:
            'From the Rule of Product to binomial coefficients C(n, k) and indistinguishable Stars-and-Bars allocations',
          tag: 'Concept · Combinatorics',
          fragments: 2,
          takeaway:
            'Divide ordered k-permutations P(n, k) by k! whenever order does not matter, and distinguish labeled balls (kⁿ) from unlabeled balls (Stars-and-Bars) before computing probabilities.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving k-Permutations, Binomial Combinations C(n, k) & Balls-into-Bins"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Rule of Product & Ordered k-Permutations',
                    tex: String.raw`P(n, k) = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}`,
                    note: 'Choosing k distinct items IN ORDER (e.g., Primary, Secondary, Tertiary replica) from n nodes.',
                  },
                  {
                    label: 'Combinations C(n, k): Divide Out k! Identical Orderings',
                    tex: String.raw`\binom{n}{k} = \frac{P(n,k)}{k!} = \frac{n!}{k!(n-k)!}`,
                    note: 'Each unordered k-subset appears k! times in P(n, k), so dividing by k! counts unique quorums.',
                  },
                  {
                    label: 'Distinguishable vs. Indistinguishable Balls in m Bins',
                    tex: String.raw`\text{Labeled: } m^n \qquad\text{vs.}\qquad \text{Unlabeled (Stars \& Bars): } \binom{n + m - 1}{m - 1}`,
                    note: 'Routing n labeled requests across m shards yields mⁿ outcomes; allocating n identical CPU credits across m queues places m − 1 dividers.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Example: 5-Card / Quorum Subsets</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Choosing 3 replicas out of 7 servers for a Raft quorum has{' '}
                      <MathFormula tex="\binom{7}{3} = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35" />{' '}
                      unordered quorums, whereas assigning 3 distinct roles yields{' '}
                      <MathFormula tex="P(7,3) = 210" /> ordered tuples.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Why Equiprobability Prefers Labeled Balls
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Stars-and-Bars counts{' '}
                      <MathFormula tex="\binom{n+m-1}{m-1}" /> histogram vectors, which are{' '}
                      <strong>NOT equally likely</strong> when tossing independent coins or routing requests! Always
                      compute probabilities in the <MathFormula tex="m^n" /> labeled sample space.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the derivation steps from top to bottom as a simple decision tree: first ask{' '}
                <em>&ldquo;Does order matter?&rdquo;</em>, then ask <em>&ldquo;Can items repeat?&rdquo;</em>
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Order matters, no repeats (<MathFormula tex="P(n,k)" />):</strong> Pick slot 1 in{' '}
                  <MathFormula tex="n" /> ways, slot 2 in <MathFormula tex="n-1" /> ways, stopping after{' '}
                  <MathFormula tex="k" /> slots. With 7 servers and 3 distinct roles (Primary, Secondary, Tertiary),
                  that gives <MathFormula tex="7 \times 6 \times 5 = 210" /> assignments.
                </li>
                <li>
                  <strong>Step 2 — Order does NOT matter, no repeats (<MathFormula tex="\binom{n}{k}" />):</strong>{' '}
                  Every group of 3 servers can be arranged in <MathFormula tex="3! = 6" /> ways, so dividing{' '}
                  <MathFormula tex="210 / 6 = 35" /> removes the duplicate orderings.
                </li>
                <li>
                  <strong>Step 3 — Repeats allowed (<MathFormula tex="m^n" /> vs. Stars &amp; Bars):</strong> Routing{' '}
                  <MathFormula tex="n" /> labeled requests to <MathFormula tex="m" /> shards gives{' '}
                  <MathFormula tex="m^n" /> ordered choices. Stars &amp; Bars counts only the final bin tallies{' '}
                  <MathFormula tex="(c_1, \dots, c_m)" /> summing to <MathFormula tex="n" />.
                </li>
              </ul>
              <Callout kind="pitfall" title="The Bose–Einstein (Unlabeled) Equiprobability Trap">
                Tossing two fair coins gives 3 unordered counts (2 Heads, 1 Head + 1 Tail, 2 Tails), yet those 3
                histograms have probabilities <MathFormula tex="1/4, 1/2, 1/4" />, NOT <MathFormula tex="1/3" /> each!
                Always track distinguishable trials in <MathFormula tex="m^n" /> space when evaluating random routing
                or independent coin probabilities.
              </Callout>
            </>
          ),
          terms: ['Permutations & Combinations', 'Stars and Bars'],
          references: [
            {
              label: 'An Introduction to Probability Theory and Its Applications, Vol. 1 (3rd ed.)',
              authors: 'Feller, W.',
              venue: 'Wiley',
              year: 1968,
            },
          ],
        },
        {
          id: 'check-counting-basics',
          title: 'Diagnostic Check: Permutations, Combinations & Equiprobability',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Use C(n, k) when selecting an unordered committee or quorum, and P(n, k) when distinct positions or ordered steps matter.',
          visual: (
            <CheckQuestion
              scenario="A storage cluster has 8 independent replica nodes. You must select a 3-node read quorum (all 3 nodes play the identical role of voting) from the 8 nodes."
              prompt="How many distinct 3-node read quorums exist, and how does that compare to selecting an ordered (Primary, Secondary, Witness) triple?"
              options={[
                {
                  id: 'a',
                  label: '336 unordered quorums vs. 56 ordered triples',
                  detail: 'Dividing by 3! makes unordered combinations larger than ordered permutations.',
                },
                {
                  id: 'b',
                  label: '56 unordered quorums C(8, 3) vs. 336 ordered triples P(8, 3)',
                  detail: 'P(8, 3) = 8 × 7 × 6 = 336; dividing by 3! = 6 removes the 6 duplicate orderings per subset.',
                },
                {
                  id: 'c',
                  label: '512 unordered quorums vs. 56 ordered triples',
                  detail: '8³ = 512 allows the same node to be picked three times with replacement.',
                },
                {
                  id: 'd',
                  label: '120 unordered quorums vs. 24 ordered triples',
                  detail: 'Stars-and-Bars C(8 + 3 − 1, 3) = 120 counts with-replacement histograms.',
                },
              ]}
              correctId="b"
              explanation="An unordered quorum of 3 distinct nodes out of 8 has C(8, 3) = (8 × 7 × 6) / (3 × 2 × 1) = 56 combinations. Assigning 3 distinct roles (Primary, Secondary, Witness) preserves order and gives P(8, 3) = 8 × 7 × 6 = 336."
            />
          ),
          notes: (
            <>
              <p>
                Verify the exact ratio between your two numbers: <MathFormula tex="336 / 56 = 6 = 3!" />. Whenever
                two problems share the same pool (<MathFormula tex="n=8" />) and sample size (<MathFormula tex="k=3" />),
                forgetting whether roles are identical or distinct always creates a factor-of-<MathFormula tex="k!" />{' '}
                error.
              </p>
              <p>
                Also watch option <code>c</code> (<MathFormula tex="8^3 = 512" />): that counts triples where the{' '}
                <em>same</em> node can vote three times, which breaks quorum fault tolerance!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'birthday-paradox-hash-collisions',
      number: '1.1.2',
      title: 'Birthday Paradox, Hash Collisions & Balls-into-Bins',
      depth: 'mechanism',
      summary:
        'Derive the exact and exponential Birthday Paradox collision bounds in O(sqrt(N)) draws and size 32-bit, 64-bit, and Universally Unique Identifier (UUID) key spaces safely.',
      prerequisites: ['Section 1.1.1 (Counting Principles)'],
      terms: [
        'Birthday Paradox Bound',
        'Hash Collision Threshold',
        'Universally Unique Identifier (UUID)',
      ],
      slides: [
        {
          id: 'birthday-paradox-derivation',
          title: 'The Birthday Paradox: Why Collisions Hit at O(√N)',
          subtitle:
            'Pairwise collisions scale with C(k, 2) = k(k − 1)/2 rather than linear occupancy k/N',
          tag: 'Mechanism · Collision Math',
          fragments: 2,
          takeaway:
            'Because k random draws create k(k − 1)/2 unordered pairs, a 50% collision risk strikes at k ≈ 1.177√N — only 23 people for N = 365 days or 5 keys for N = 16 buckets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BirthdayGrowthSvg />
              <Derivation
                title="Exact Survival Product & Exponential Birthday Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Count All-Distinct k-Tuples Out of N Buckets',
                    tex: String.raw`P(\text{no collision}) = \frac{N(N-1)\cdots(N-k+1)}{N^k} = \prod_{i=0}^{k-1}\left(1 - \frac{i}{N}\right)`,
                    note: 'Key 1 hits an empty bucket with prob 1; key i+1 avoids i occupied buckets with prob (N − i)/N.',
                  },
                  {
                    label: 'Apply Tangent Inequality 1 − x ≤ e^(−x)',
                    tex: String.raw`\prod_{i=0}^{k-1}\left(1 - \frac{i}{N}\right) \le \prod_{i=0}^{k-1} e^{-i/N} = \exp\!\left(-\frac{k(k-1)}{2N}\right)`,
                    note: 'Summing 0 + 1 + ⋯ + (k − 1) gives C(k, 2) = k(k − 1)/2 pairwise collision checks!',
                  },
                  {
                    label: 'Solve for 50% and Small-Target p Collision Budgets',
                    tex: String.raw`1 - e^{-k(k-1)/(2N)} = p \implies k \approx \sqrt{2 N \ln\!\left(\frac{1}{1-p}\right)} \;\xrightarrow{p=0.5}\; 1.177\sqrt{N}`,
                    note: 'For tiny safe budgets (e.g. p = 10⁻⁶), Taylor expansion gives k_max ≈ √(2 N p).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tiny Hand-Traceable Check (N = 16 Buckets)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With just <MathFormula tex="k=5" /> keys in <MathFormula tex="N=16" /> buckets:{' '}
                      <MathFormula tex="P(\text{distinct}) = \frac{16\cdot 15\cdot 14\cdot 13\cdot 12}{16^5} = 0.501" />,
                      so <MathFormula tex="P(\text{collision}) = 49.9\%" />—right next to{' '}
                      <MathFormula tex="1.177\sqrt{16} = 4.71" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Intuition Fails: Fixed Target vs. Any Pair
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Matching <em>one specific</em> key takes <MathFormula tex="\Theta(N)" /> draws, whereas{' '}
                      <em>any two keys</em> colliding in a bucket takes only <MathFormula tex="\Theta(\sqrt{N})" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the diagram above to see why the Birthday Paradox feels paradoxical at first glance:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Left — Pair Counting):</strong> With 23 people in a room, there are only 22 other
                  people who can match <em>your</em> birthday (<MathFormula tex="22/365 \approx 6\%" />). But there are{' '}
                  <MathFormula tex="\binom{23}{2} = 23 \times 22 / 2 = 253" /> <em>total</em> pairs of people! That
                  quadratic growth in pairs drives the exponent <MathFormula tex="253/365 \approx 0.693 \approx \ln 2" />,
                  pushing the collision chance to <MathFormula tex="1 - e^{-0.693} = 50\%" />.
                </li>
                <li>
                  <strong>Panel B (Right — Growth Curve):</strong> The faint dashed line shows naive linear intuition{' '}
                  <MathFormula tex="k/365" /> (still under 17% at <MathFormula tex="k=60" />). The bold blue S-curve
                  tracks the actual collision probability, crossing the 50% dashed line at{' '}
                  <MathFormula tex="k = 23" /> (orange dot, right near <MathFormula tex="\sqrt{365} \approx 19.1" />)
                  and passing 99% before <MathFormula tex="k = 60" />!
                </li>
              </ul>
              <p>
                In cryptographic hashes and distributed IDs, this is the exact gap between{' '}
                <strong>second-preimage resistance</strong> (matching a fixed target in <MathFormula tex="O(N)" />{' '}
                work) and <strong>collision resistance</strong> (finding any colliding pair in{' '}
                <MathFormula tex="O(\sqrt{N})" /> work).
              </p>
            </>
          ),
          terms: ['Birthday Paradox Bound', 'Hash Collision Threshold'],
          references: [
            {
              label: 'An Introduction to Probability Theory and Its Applications, Vol. 1 (3rd ed.)',
              authors: 'Feller, W.',
              venue: 'Wiley',
              year: 1968,
            },
            {
              label: 'Probability and Computing (2nd ed.) — Chapter 5 (Balls, Bins & Random Graphs)',
              authors: 'Mitzenmacher, M. & Upfal, E.',
              venue: 'Cambridge University Press',
              year: 2017,
            },
          ],
        },
        {
          id: 'hash-uuid-collision-sizing',
          title: 'Staff Engineering Sizing: 64-Bit Hashes, UUIDv4 & Collision Budgets',
          subtitle:
            'Translating bit-widths—32-bit, 64-bit, Universally Unique Identifier Version 4 (UUIDv4), and Secure Hash Algorithm 256-bit (SHA-256)—into safe key counts',
          tag: 'Mechanism · Production Sizing',
          fragments: 2,
          takeaway:
            'A 64-bit random ID hits 50% collision at ~5.06 billion items (not 2⁶⁴!), whereas UUIDv4 (122 random bits) safely handles trillions of IDs per second for millennia.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Keys Required for 50% Collision Probability (k₅₀% ≈ 1.177 · 2^(b/2))"
                defaultScale="log"
                items={[
                  {
                    label: '32-bit Hash (N = 2³²)',
                    sublabel: 'CRC32 / 32-bit MurmurHash',
                    value: 77163,
                    displayValue: '77,163 keys',
                    tone: 'danger',
                  },
                  {
                    label: '64-bit Hash (N = 2⁶⁴)',
                    sublabel: '64-bit request IDs / xxHash64',
                    value: 5.06e9,
                    displayValue: '5.06 × 10⁹ keys',
                    tone: 'warn',
                  },
                  {
                    label: 'UUIDv4 (122 random bits)',
                    sublabel: 'Universally Unique Identifier v4',
                    value: 2.71e18,
                    displayValue: '2.71 × 10¹⁸ keys',
                    tone: 'ok',
                  },
                  {
                    label: 'SHA-256 (256 bits)',
                    sublabel: 'Content-addressed Git / Merkle',
                    value: 4.0e38,
                    displayValue: '4.0 × 10³⁸ keys',
                    tone: 'accent',
                  },
                ]}
                footnote="Note: Log₁₀ scale — every +2 bits doubles the safe key capacity (2^(b/2))."
              />

              <CodeWalkthrough
                title="Exact vs. Asymptotic Hash Collision & Safe Key Budget Calculator"
                filename="birthday_sizing.py"
                language="python"
                code={`import math

def collision_prob_approx(num_buckets: int, num_keys: int) -> float:
    exponent = -(num_keys * (num_keys - 1)) / (2.0 * num_buckets)
    return 1.0 - math.exp(exponent)

def max_safe_keys(num_bits: int, target_risk: float = 1e-6) -> float:
    space_size = 2.0 ** num_bits
    return math.sqrt(2.0 * space_size * (-math.log(1.0 - target_risk)))

# Example: 64-bit request IDs at target risk p = 1e-6 vs. 122-bit UUIDv4
safe_64 = max_safe_keys(64, target_risk=1e-6)    # ~6.07e6 keys!
safe_uuid = max_safe_keys(122, target_risk=1e-9) # ~1.03e14 keys`}
                steps={[
                  {
                    title: '1. Exponential Collision Probability Approximation',
                    lines: [3, 4, 5],
                    tag: 'Overflow-Safe',
                    explanation:
                      'For huge N such as 2⁶⁴, multiplying N terms directly is slow and underflows; computing 1 − exp(−k(k−1)/(2N)) works in O(1) time.',
                  },
                  {
                    title: '2. Inverting for a Strict SLA Collision Budget',
                    lines: [7, 8, 9],
                    tag: 'Capacity Rule',
                    explanation:
                      'To keep collision probability below p = 10⁻⁶ on a b-bit ID, take the square root of 2 · 2ᵇ · (−ln(1 − p)). Each bit adds only √2x key headroom!',
                  },
                  {
                    title: '3. Why 64-Bit Random Trace IDs Silently Collide at Scale',
                    lines: [11, 12, 13],
                    tag: 'Staff Sizing',
                    explanation:
                      'At p = 10⁻⁶ risk, a 64-bit random ID only lasts ~6.07 million requests (under 1 minute at 100k Queries Per Second (QPS))! Switching to 122 random bits (UUIDv4) raises safe capacity to 10¹⁴+ keys.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Sharding &amp; Bloom Filter Sizing Rule</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If your deduplication cache stores <MathFormula tex="10^8" /> URLs and hashes them to 64-bit digests,
                      the collision probability is{' '}
                      <MathFormula tex="\approx 1 - e^{-10^{16}/(2\cdot 2^{64})} \approx 0.027\%" />—acceptable for caching,
                      fatal for cryptographic ownership!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Weak Seed / Modulo Bias Pitfall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Birthday formulas assume <strong>uniform</strong> bucket selection. Skewed keys or poor hash
                      functions cluster hot keys and trigger collisions far earlier than <MathFormula tex="O(\sqrt{N})" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the log-scale chart from top to bottom: each time you double the bit-width, the exponent in{' '}
                <MathFormula tex="2^{b/2}" /> doubles too—so going from 32 bits to 64 bits increases safe key capacity
                by <MathFormula tex="2^{16} = 65{,}536\times" /> (not <MathFormula tex="2\times" />), yet 64 bits is
                still surprisingly small under modern request rates!
              </p>
              <Callout kind="production" title="Why Git Migrated Toward SHA-256 and UUIDv4 Uses 122 Random Bits">
                UUIDv4 reserves 6 bits for version/variant metadata, leaving <MathFormula tex="122" /> random bits (
                <MathFormula tex="N = 2^{122} \approx 5.3 \times 10^{36}" />). Generating 1 billion UUIDv4 tokens per
                second for 100 years produces <MathFormula tex="\sim 3.15 \times 10^{18}" /> tokens, keeping collision
                probability near <MathFormula tex="50\%" /> only at the full <MathFormula tex="2.71 \times 10^{18}" />{' '}
                scale—while a 32-bit CRC32 collides after only <MathFormula tex="77{,}163" /> files.
              </Callout>
            </>
          ),
          terms: ['Universally Unique Identifier (UUID)', 'Hash Collision Threshold'],
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 3: Sorting and Searching (2nd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley',
              year: 1998,
            },
          ],
        },
        {
          id: 'check-birthday-collision',
          title: 'Diagnostic Check: Birthday Paradox Collision Scaling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'Hash collision thresholds scale with the square root of the bucket space N: k₅₀% ≈ 1.177√N.',
          visual: (
            <CheckQuestion
              scenario="A caching proxy maps incoming keys uniformly onto a 20-bit hash ring with N = 2²⁰ = 1,048,576 buckets."
              prompt="Approximately how many keys k are needed before the probability of at least one hash collision reaches 50%?"
              options={[
                {
                  id: 'a',
                  label: 'About 524,288 keys (N / 2)',
                  detail: 'Halving the bucket space corresponds to linear occupancy, ignoring pairwise collisions.',
                },
                {
                  id: 'b',
                  label: 'About 20 keys (log₂ N)',
                  detail: 'Logarithmic scaling governs binary tree depth, not Birthday collision pairs.',
                },
                {
                  id: 'c',
                  label: 'About 104,857 keys (10% of N)',
                  detail: 'Even 10% occupancy on 1M buckets yields C(k, 2)/N ≈ 5,240 expected collisions!',
                },
                {
                  id: 'd',
                  label: 'About 1,206 keys (≈ 1.177 · √2²⁰ = 1.177 × 1,024)',
                  detail: 'At k = 1,206, C(1206, 2) ≈ 726,615 pairs gives 1 − e^(−726615/1048576) ≈ 50%.',
                },
              ]}
              correctId="d"
              explanation="Using the Birthday threshold k₅₀% ≈ 1.177√N with √(2²⁰) = 2¹⁰ = 1,024 gives 1.177 × 1,024 ≈ 1,205–1,206 keys. Notice the table is barely 0.115% full when a 50% collision probability is already reached!"
            />
          ),
          notes: (
            <>
              <p>
                Memorize the power-of-two shortcut for fast mental sizing: for a <MathFormula tex="b" />-bit hash,
                cut the bit count in half (<MathFormula tex="b/2" />) and multiply by <MathFormula tex="1.177" />.
                Here <MathFormula tex="b = 20 \implies 2^{10} = 1{,}024" />, and{' '}
                <MathFormula tex="1.177 \times 1{,}024 \approx 1{,}205" /> keys.
              </p>
              <p>
                The key engineering intuition is how <em>empty</em> the table still looks: 1,206 keys in 1,048,576
                buckets is only <strong>0.115% full</strong>, yet a collision is already a coin flip!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lotp-independence-and-trees',
      number: '1.1.3',
      title: 'Law of Total Probability, Independence Traps & Probability Trees',
      depth: 'mechanism',
      summary:
        'Decompose probabilities across disjoint partitions with the Law of Total Probability (LOTP), dismantle the Independent vs. Mutually Exclusive trap, and solve screening false-positive trees.',
      prerequisites: ['Section 1.1.1 (Sample Spaces & Counting)'],
      terms: [
        'Law of Total Probability (LOTP)',
        'Mutually Exclusive vs. Independent',
        'Positive Predictive Value (PPV)',
        'Base-Rate Fallacy',
      ],
      slides: [
        {
          id: 'lotp-and-independence-vs-disjoint',
          title: 'Law of Total Probability (LOTP) & Independent vs. Mutually Exclusive Trap',
          subtitle:
            'Why partitioning simplifies conditional queries—and why disjoint positive-probability events are never independent',
          tag: 'Mechanism · Conditioning Laws',
          fragments: 2,
          takeaway:
            'LOTP splits P(A) across a partition {Bᵢ} via ∑ P(A | Bᵢ)P(Bᵢ); meanwhile, mutually exclusive events with P(A), P(B) > 0 have P(A ∩ B) = 0 ≠ P(A)P(B) and are strongly dependent.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LotpAndDisjointVsIndepSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Partitioning with LOTP</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="B_1, \dots, B_m" /> are pairwise disjoint and{' '}
                      <MathFormula tex="\bigcup_{i=1}^m B_i = \Omega" />, then{' '}
                      <MathFormula tex="P(A) = \sum_{i=1}^m P(A \cap B_i) = \sum_{i=1}^m P(A \mid B_i)P(B_i)" />.
                      Think of it as a weighted average of conditional rates!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Proof: Mutually Exclusive Implies Dependent
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose <MathFormula tex="A \cap B = \emptyset" /> with <MathFormula tex="P(A) &gt; 0" /> and{' '}
                      <MathFormula tex="P(B) &gt; 0" />. Then <MathFormula tex="P(A \cap B) = 0 &lt; P(A)P(B)" />,
                      so learning <MathFormula tex="B" /> happened drops <MathFormula tex="P(A \mid B)" /> to{' '}
                      <strong>zero</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Use the two panels above to cement both conditioning rules visually:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Left — Law of Total Probability):</strong> Imagine cutting the sample space into
                  three non-overlapping vertical strips <MathFormula tex="B_1 (50\%), B_2 (30\%), B_3 (20\%)" /> that
                  cover 100% of <MathFormula tex="\Omega" />. Event <MathFormula tex="A" /> spans across them; its
                  total area is simply the sum of the three colored slices{' '}
                  <MathFormula tex="P(A \cap B_1) + P(A \cap B_2) + P(A \cap B_3)" />, where each slice equals{' '}
                  <MathFormula tex="P(A \mid B_i) \cdot P(B_i)" />.
                </li>
                <li>
                  <strong>Panel B (Right — Disjoint vs. Independent):</strong> The red box shows two circles with zero
                  overlap (<MathFormula tex="A \cap B = \emptyset" />). Knowing <MathFormula tex="B" /> happened
                  instantly drops <MathFormula tex="P(A \mid B)" /> to <strong>0</strong>—maximum dependence! The
                  green box shows true independence: <MathFormula tex="A" /> occupies the <em>exact same fraction</em>{' '}
                  inside <MathFormula tex="B" /> as it does inside <MathFormula tex="\Omega" />, forcing them to
                  overlap with area <MathFormula tex="P(A)P(B)" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Law of Total Probability (LOTP)', 'Mutually Exclusive vs. Independent'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Chapter 2 (Conditional Probability)',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'worked-screening-probability-tree',
          title: 'Worked Probability Tree: Medical Screening & False-Positive Rate Fallacy',
          subtitle:
            'Tracing True Positive Rate (TPR), False Positive Rate (FPR), and Positive Predictive Value (PPV) with natural frequencies',
          tag: 'Mechanism · Worked Trees',
          fragments: 2,
          takeaway:
            'When a condition has a low base rate (0.5%), even a 98%-accurate test (TPR = 98%, FPR = 2%) produces 4x more false positives than true positives (PPV = 19.76%).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ScreeningTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Two-Line LOTP + Bayes Verification</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="P(+) = P(+\mid D)P(D) + P(+\mid D^c)P(D^c)" />{' '}
                      <MathFormula tex="= (0.98)(0.005) + (0.02)(0.995) = 0.0049 + 0.0199 = 0.0248" />. Therefore{' '}
                      <MathFormula tex="P(D \mid +) = \frac{0.0049}{0.0248} \approx 19.76\%" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Natural Frequencies Prevent Mistakes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Convert abstract decimals into <MathFormula tex="100{,}000" /> concrete subjects first: 490 true
                      positives sit beside 1,990 false positives, making{' '}
                      <MathFormula tex="490 / (490 + 1{,}990) = 19.76\%" /> visually obvious.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the probability tree from left to right using concrete headcounts—no abstract algebra needed:
              </p>
              <ul>
                <li>
                  <strong>Start with <MathFormula tex="N = 100{,}000" /> people (left box):</strong> Because the
                  disease prevalence is <MathFormula tex="0.5\%" />, only <strong>500</strong> people actually have it
                  (top green branch) while <strong>99,500</strong> are healthy (bottom gray branch).
                </li>
                <li>
                  <strong>Apply the test accuracy to each branch:</strong> The test catches 98% of the 500 sick
                  people (<MathFormula tex="0.98 \times 500 = 490" /> True Positives, 10 missed). On the huge healthy
                  group, a tiny 2% false-positive rate still flags <MathFormula tex="0.02 \times 99{,}500 = 1{,}990" />{' '}
                  healthy people!
                </li>
                <li>
                  <strong>Zoom into all positive flags (right amber box):</strong> There are{' '}
                  <MathFormula tex="490 + 1{,}990 = 2{,}480" /> total positive alerts. Only{' '}
                  <MathFormula tex="490 / 2{,}480 = 19.76\%" /> are truly sick!
                </li>
              </ul>
              <Callout kind="pitfall" title="The Prosecutor’s / Transposed Conditional Fallacy">
                Confusing <MathFormula tex="P(+ \mid D) = 98\%" /> (<strong>True Positive Rate</strong>) with{' '}
                <MathFormula tex="P(D \mid +) = 19.76\%" /> (<strong>Positive Predictive Value</strong>) is the single
                most common statistical error in medical diagnostics, fraud detection, and pager alerting. Always multiply
                by the base rate <MathFormula tex="P(D)" /> and compare <MathFormula tex="\text{TP}" /> against{' '}
                <MathFormula tex="\text{FP}" />!
              </Callout>
            </>
          ),
          terms: ['Positive Predictive Value (PPV)', 'Base-Rate Fallacy', 'Law of Total Probability (LOTP)'],
          references: [
            {
              label: 'How to Improve Bayesian Reasoning Without Instruction: Frequency Formats',
              authors: 'Gigerenzer, G. & Hoffrage, U.',
              venue: 'Psychological Review, 102(4)',
              year: 1995,
            },
            {
              label: 'Introduction to Probability (2nd ed.)',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-lotp-disjoint-screening',
          title: 'Diagnostic Check: Mutually Exclusive vs. Independent & Screening Trees',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.3',
          fragments: 0,
          takeaway:
            'Apply the Law of Total Probability across the Disease / Healthy partition before dividing True Positives by Total Positives.',
          visual: (
            <CheckQuestion
              scenario="An anomaly detector screens 100,000 API requests where true fraud prevalence is 1% (1,000 fraudulent, 99,000 benign). Its True Positive Rate (TPR) is 90% and False Positive Rate (FPR) is 5%."
              prompt="Using the Law of Total Probability (LOTP), what is the Positive Predictive Value (PPV = P(Fraud | Flagged)), and why can 'Fraud' and 'Benign' never be independent events?"
              options={[
                {
                  id: 'a',
                  label: 'PPV = 900 / 5,850 ≈ 15.38%; mutually exclusive positive-probability events are dependent',
                  detail: 'TP = 900 and FP = 4,950 give 5,850 total flags; P(Fraud ∩ Benign) = 0 ≠ P(Fraud)P(Benign).',
                },
                {
                  id: 'b',
                  label: 'PPV = 90.00%; Fraud and Benign are independent because their outcomes do not overlap',
                  detail: '90% is the True Positive Rate P(Flagged | Fraud), not P(Fraud | Flagged).',
                },
                {
                  id: 'c',
                  label: 'PPV = 900 / 4,950 ≈ 18.18%; mutually exclusive events are always independent',
                  detail: 'The denominator of PPV must include BOTH True Positives and False Positives (900 + 4,950).',
                },
                {
                  id: 'd',
                  label: 'PPV = 900 / 100,000 = 0.90%; independence requires P(A ∩ B) = 0',
                  detail: '0.90% is the unconditional joint rate P(Fraud ∩ Flagged), not the conditional PPV.',
                },
              ]}
              correctId="a"
              explanation="Out of 100,000 requests, 1,000 × 0.90 = 900 true fraud requests are flagged and 99,000 × 0.05 = 4,950 benign requests are falsely flagged. By LOTP, total flagged = 900 + 4,950 = 5,850, so PPV = 900 / 5,850 ≈ 15.38%. Moreover, Fraud and Benign are mutually exclusive (disjoint) with positive probabilities, so P(Fraud ∩ Benign) = 0 ≠ P(Fraud)P(Benign) — making them maximally dependent."
            />
          ),
          notes: (
            <>
              <p>
                Draw the same natural-frequency tree mentally: 100,000 requests split into{' '}
                <strong>1,000 Fraud</strong> and <strong>99,000 Benign</strong>. The detector flags{' '}
                <MathFormula tex="900" /> Fraud and <MathFormula tex="4{,}950" /> Benign requests, for{' '}
                <MathFormula tex="5{,}850" /> total flags—so <MathFormula tex="900 / 5{,}850 \approx 15.38\%" />.
              </p>
              <p>
                Double-check using odds (which we formalize as Bayes&rsquo; Theorem in Chapter 2): prior odds{' '}
                <MathFormula tex="1:99" /> multiplied by the Likelihood Ratio{' '}
                <MathFormula tex="0.90 / 0.05 = 18" /> yields posterior odds <MathFormula tex="18:99 = 2:11" />,
                and <MathFormula tex="2 / (2 + 11) = 2/13 \approx 15.38\%" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
