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

function AsymptoticFamilySvg() {
  const rows = [
    {
      sym: 'f = o(g)',
      ineq: 'f < g',
      limit: 'lim f(n)/g(n) = 0',
      meaning: 'Strictly slower (∀c > 0, ∃n₀)',
      tone: 'teal',
    },
    {
      sym: 'f = O(g)',
      ineq: 'f ≤ g',
      limit: 'lim sup f(n)/g(n) < ∞',
      meaning: 'Upper bound (∃c > 0, ∃n₀)',
      tone: 'accent',
    },
    {
      sym: 'f = Θ(g)',
      ineq: 'f = g',
      limit: '0 < lim f(n)/g(n) < ∞',
      meaning: 'Tight bound: O(g) ∩ Ω(g)',
      tone: 'ok',
    },
    {
      sym: 'f = Ω(g)',
      ineq: 'f ≥ g',
      limit: 'lim inf f(n)/g(n) > 0',
      meaning: 'Lower bound (∃c > 0, ∃n₀)',
      tone: 'purple',
    },
    {
      sym: 'f = ω(g)',
      ineq: 'f > g',
      limit: 'lim f(n)/g(n) = ∞',
      meaning: 'Strictly faster (∀c > 0, ∃n₀)',
      tone: 'warn',
    },
  ] as const;

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Asymptotic notation comparison showing Big-O, Big-Omega, Big-Theta, Little-o, and Little-omega limit rules and inequality analogies"
    >
      {/* Left: 5-row Limit & Quantifier Table */}
      <rect x="12" y="10" width="496" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Asymptotic Relations as Growth Inequalities (as n → ∞)
      </text>

      {rows.map((r, idx) => {
        const y = 46 + idx * 32;
        return (
          <g key={r.sym}>
            <rect x="24" y={y} width="472" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="28" y={y + 3} width="76" height="20" rx="4" fill={`var(--${r.tone}-soft)`} stroke={`var(--${r.tone})`} strokeWidth="1.1" />
            <text x="66" y={y + 16.5} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.sym}
            </text>
            <text x="126" y={y + 16.5} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${r.tone})`}>
              {r.ineq}
            </text>
            <text x="252" y={y + 16.5} textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.limit}
            </text>
            <text x="488" y={y + 16.5} textAnchor="end" fontSize="9.4" fill="var(--text-secondary)">
              {r.meaning}
            </text>
          </g>
        );
      })}

      {/* Right: Growth Ladder */}
      <rect x="522" y="10" width="286" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="538" y="33" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Standard Growth Hierarchy (o)
      </text>
      <text x="538" y="50" fontSize="9.8" fill="var(--text-muted)">
        Each class is strictly little-o of the next
      </text>

      {[
        { label: 'Θ(1) ≺ Θ(log log n) ≺ Θ(log n)', note: 'Sub-linear (hash, binary search)', y: 74 },
        { label: '≺ Θ(n^ε) ≺ Θ(n) ≺ Θ(n log n)', note: 'Linearithmic (Merge Sort, Fast Fourier Transform)', y: 112 },
        { label: '≺ Θ(n²) ≺ Θ(n³) ≺ Θ(2^n)', note: 'Polynomial vs. Exponential', y: 150 },
        { label: '≺ Θ(n!) ≺ Θ(n^n)', note: 'Stirling: n! ~ √(2πn)·(n/e)^n', y: 188 },
      ].map((step) => (
        <g key={step.label}>
          <rect x="536" y={step.y - 14} width="258" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="546" y={step.y} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {step.label}
          </text>
          <text x="546" y={step.y + 12} fontSize="8.8" fill="var(--text-muted)">
            {step.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

function CharacteristicPolynomialSvg() {
  const boxes = [
    {
      step: '1. Recurrence',
      title: 'Linear Homogeneous (LHR)',
      expr: 'aₙ + c₁aₙ₋₁ + … + cₖaₙ₋ₖ = 0',
      sub: 'Constant coefficients, order k',
      tone: 'accent',
      x: 16,
    },
    {
      step: '2. Ansatz aₙ = rⁿ',
      title: 'Characteristic Polynomial',
      expr: 'rᵏ + c₁rᵏ⁻¹ + … + cₖ = 0',
      sub: 'Factor into roots r₁, …, rₘ',
      tone: 'teal',
      x: 216,
    },
    {
      step: '3. Root Multiplicity',
      title: 'General Solution Form',
      expr: 'Σᵢ (Aᵢ,₀ + Aᵢ,₁n + …) rᵢⁿ',
      sub: 'Multiplicity mᵢ adds n⁰..n^(mᵢ−1)',
      tone: 'purple',
      x: 416,
    },
    {
      step: '4. Initial Conditions',
      title: 'Exact Closed Form',
      expr: 'Solve k×k linear system',
      sub: 'Match a₀, a₁, …, aₖ₋₁',
      tone: 'ok',
      x: 616,
    },
  ] as const;

  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four-stage pipeline solving Linear Homogeneous Recurrences via characteristic polynomial roots and initial conditions"
    >
      <defs>
        <marker id="cp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      {boxes.map((b, idx) => (
        <g key={b.step}>
          <rect
            x={b.x}
            y="14"
            width="186"
            height="126"
            rx="10"
            fill="var(--bg-elevated)"
            stroke={`var(--${b.tone})`}
            strokeWidth="1.6"
          />
          <rect
            x={b.x + 12}
            y="24"
            width="162"
            height="22"
            rx="5"
            fill={`var(--${b.tone}-soft)`}
          />
          <text
            x={b.x + 93}
            y="38.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={`var(--${b.tone})`}
          >
            {b.step}
          </text>
          <text
            x={b.x + 93}
            y="66"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="var(--text)"
          >
            {b.title}
          </text>
          <text
            x={b.x + 93}
            y="92"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {b.expr}
          </text>
          <text
            x={b.x + 93}
            y="120"
            textAnchor="middle"
            fontSize="9.4"
            fill="var(--text-muted)"
          >
            {b.sub}
          </text>
          {idx < boxes.length - 1 && (
            <line
              x1={b.x + 186}
              y1="77"
              x2={b.x + 198}
              y2="77"
              stroke="var(--border-strong)"
              strokeWidth="2"
              markerEnd="url(#cp-arr)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

const MATRIX_FIB_PYTHON = `def mat_mul(A, B, mod):
    return [
        [(A[0][0]*B[0][0] + A[0][1]*B[1][0]) % mod,
         (A[0][0]*B[0][1] + A[0][1]*B[1][1]) % mod],
        [(A[1][0]*B[0][0] + A[1][1]*B[1][0]) % mod,
         (A[1][0]*B[0][1] + A[1][1]*B[1][1]) % mod],
    ]

def fib_log_n(n, mod=10**9 + 7):
    res = [[1, 0], [0, 1]]      # Identity matrix I_2
    base = [[1, 1], [1, 0]]     # Companion matrix Q
    while n > 0:
        if n & 1:
            res = mat_mul(res, base, mod)
        base = mat_mul(base, base, mod)
        n >>= 1
    return res[0][1]            # F_n in O(log n) ops`;

export const asymptoticAnalysisAndLinearRecurrencesTopic: Topic = {
  id: 'asymptotic-bounds-linear-recurrences',
  number: '7.1',
  title: 'Asymptotic Limits, Stirling’s Approximation & Linear Recurrences',
  summary:
    'Formalize asymptotic growth rates (O, Ω, Θ, o, ω) using quantifiers and limits, derive Stirling’s factorial approximation and the Ω(n log n) comparison-sorting lower bound, and solve Linear Homogeneous and Non-Homogeneous Recurrences via characteristic polynomial roots and O(log n) matrix exponentiation.',
  status: 'ready',
  sections: [
    {
      id: 'asymptotic-limits-stirling',
      number: '7.1.1',
      title: 'Asymptotic Notation (O, Ω, Θ, o, ω) & Stirling’s Approximation',
      depth: 'concept',
      summary:
        'Separate tight bounds (Θ), upper/lower bounds (O, Ω), and strict growth separations (o, ω), then apply integral bounds to prove Stirling’s factorial approximation.',
      prerequisites: ['Chapter 2 (Induction & Summations)'],
      terms: [
        'Big-O / Big-Omega / Big-Theta',
        'Little-o / Little-omega',
        'Stirling’s Approximation',
        'Comparison Sorting Lower Bound',
      ],
      slides: [
        {
          id: 'asymptotic-notation-limits',
          title: 'Asymptotic Families: Big-O, Omega, Theta, Little-o & Little-omega',
          subtitle: 'Abstracting away hardware Central Processing Unit (CPU) constants to classify long-run algorithm scaling',
          tag: 'Concept · Asymptotic Bounds',
          fragments: 4,
          takeaway:
            'Big-O, Ω, and Θ correspond to ≤, ≥, and = up to constant factors for large n, while little-o and little-ω enforce strict growth separation where the ratio f(n)/g(n) converges to 0 or ∞.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AsymptoticFamilySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Quantifier Definitions</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="f(n) = O(g(n))" /> iff <MathFormula tex="\exists c &gt; 0, n_0" /> such that{' '}
                      <MathFormula tex="0 \le f(n) \le c\,g(n)" /> for all <MathFormula tex="n \ge n_0" />. Flip the
                      inequality for <MathFormula tex="\Omega" />, and require both for <MathFormula tex="\Theta" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Strict Separation (o, ω)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="o(g)" />, the bound must hold for <em>every</em> constant{' '}
                      <MathFormula tex="c &gt; 0" /> (so <MathFormula tex="2n = O(n)" /> is true, but{' '}
                      <MathFormula tex="2n = o(n)" /> is false). Equivalently,{' '}
                      <MathFormula tex="\lim_{n\to\infty} f(n)/g(n) = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Log Bases &amp; Exponents
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      All constant logarithm bases agree up to a constant:{' '}
                      <MathFormula tex="\log_a n = \frac{\log_b n}{\log_b a} = \Theta(\log n)" />. By contrast,{' '}
                      <MathFormula tex="2^n" /> and <MathFormula tex="3^n" /> differ by <MathFormula tex="(3/2)^n" />,
                      so <MathFormula tex="2^n = o(3^n)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={4}>
                <Callout kind="production" title="Constant-Factor Crossover Cliffs: Cache, SIMD &amp; Branch Misprediction">
                  Big-<MathFormula tex="O" /> hides hardware constants that dominate small/medium{' '}
                  <MathFormula tex="n" />: <code>std::sort</code> and TimSort switch from{' '}
                  <MathFormula tex="O(n \log n)" /> Quicksort/Merge Sort to <MathFormula tex="O(n^2)" /> Insertion Sort
                  below <MathFormula tex="n \approx 16\text{–}32" /> to avoid recursion and branch-misprediction stalls.
                  Similarly, a contiguous <MathFormula tex="O(n)" /> Single Instruction, Multiple Data (SIMD / AVX2) scan
                  beats <MathFormula tex="O(\log n)" /> pointer-chasing binary trees for{' '}
                  <MathFormula tex="n \le 256" />! Verify real crossover <MathFormula tex="n_0" /> empirically via{' '}
                  <code>hyperfine</code> and <code>perf stat -e cache-misses,branch-misses ./bench</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every limit rule has an edge case worth remembering: if <MathFormula tex="f(n)/g(n)" /> oscillates
                without converging—for instance <MathFormula tex="f(n) = n(2 + \sin n)" /> and{' '}
                <MathFormula tex="g(n) = n" />—the limit does not exist, yet <MathFormula tex="f(n) = \Theta(n)" />{' '}
                still holds because <MathFormula tex="1 \le 2 + \sin n \le 3" />! That is why formal definitions use{' '}
                <MathFormula tex="\exists c, n_0" /> (or <MathFormula tex="\limsup / \liminf" />).
              </p>
              <Callout kind="pitfall" title="Do Not Confuse O() with Worst-Case">
                Big-<MathFormula tex="O" /> is an upper bound on a <em>function</em>, not a synonym for worst-case
                runtime. Merge Sort has worst-case runtime <MathFormula tex="\Theta(n \log n)" />, best-case runtime{' '}
                <MathFormula tex="\Theta(n \log n)" />, and is also <MathFormula tex="O(n^2)" /> (valid upper bound,
                just not tight).
              </Callout>
            </>
          ),
          terms: ['Big-O / Big-Omega / Big-Theta', 'Little-o / Little-omega'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 3: Characterizing Running Times)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
            {
              label: 'Concrete Mathematics (2nd ed., Ch. 9: Asymptotics)',
              authors: 'Graham, R. L., Knuth, D. E. & Patashnik, O.',
              venue: 'Addison-Wesley',
              year: 1994,
            },
          ],
        },
        {
          id: 'stirling-approximation-and-growth-chart',
          title: 'Stirling’s Approximation & The Factorial Growth Bridge',
          subtitle: 'Converting log(n!) sums into integrals to prove n! ~ √(2πn)·(n/e)ⁿ and log₂(n!) = Θ(n log n)',
          tag: 'Concept · Stirling & Lower Bounds',
          fragments: 2,
          takeaway:
            'Because ln(n!) traps the area under ln x between n ln n − n and n ln n − n + ln n, Stirling’s approximation pins n! = Θ(√n · (n/e)ⁿ) and forces log₂(n!) = Θ(n log n)—proving comparison sorting needs Ω(n log n) comparisons.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Integral Bound & Stirling’s Formula"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Turn Factorial Product into Sum',
                      tex: '\\ln(n!) = \\sum_{k=1}^{n} \\ln k',
                      note: 'Monotone increasing function ln(x) lets us sandwich the sum by integrals.',
                    },
                    {
                      label: 'Integral Sandwich',
                      tex: '\\int_{1}^{n} \\ln x\\,dx \\le \\sum_{k=1}^{n} \\ln k \\le \\int_{1}^{n} \\ln x\\,dx + \\ln n',
                      note: 'Left Riemann sum under-estimates by at most the final term ln n.',
                    },
                    {
                      label: 'Evaluate ∫ ln x dx = x ln x − x',
                      tex: '\\ln(n!) = n\\ln n - n + \\Theta(\\ln n)',
                      note: 'Base-2 logarithm immediately satisfies log₂(n!) = n log₂ n − n log₂ e + O(log n) = Θ(n log n).',
                    },
                    {
                      label: 'Stirling’s Tight Asymptotic',
                      tex: 'n! = \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n \\left(1 + \\Theta\\!\\left(\\frac{1}{n}\\right)\\right)',
                      note: 'Sharp constant √(2πn) comes from Euler–Maclaurin summation; gives n! = ω(cⁿ) and n! = o(nⁿ).',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <MetricChart
                  title="Operation Counts at n = 16 (Log₁₀ Scale)"
                  defaultScale="log"
                  footnote="Notice how 2¹⁶ = 65,536 already dwarfs n² = 256, while 16! ≈ 2.09 × 10¹³ exceeds 2¹⁶ by over 300 million times."
                  items={[
                    { label: 'log₂ n', sublabel: 'Binary Search', value: 4, displayValue: '4', tone: 'teal' },
                    { label: 'n', sublabel: 'Linear Scan', value: 16, displayValue: '16', tone: 'ok' },
                    { label: 'n log₂ n', sublabel: 'Merge Sort', value: 64, displayValue: '64', tone: 'accent' },
                    { label: 'n²', sublabel: 'Insertion Sort', value: 256, displayValue: '256', tone: 'purple' },
                    { label: '2ⁿ', sublabel: 'Subset Enum.', value: 65536, displayValue: '65,536', tone: 'warn' },
                    { label: 'n!', sublabel: 'All Permutations', value: 20922789888000, displayValue: '2.09 × 10¹³', tone: 'danger' },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does Stirling’s formula matter in systems and algorithms? A comparison-based sorting algorithm
                distinguishes among all <MathFormula tex="n!" /> input permutations using binary yes/no comparisons. A
                decision tree of height <MathFormula tex="h" /> has at most <MathFormula tex="2^h" /> leaves, so{' '}
                <MathFormula tex="2^h \ge n! \implies h \ge \log_2(n!) = \Omega(n \log n)" />!
              </p>
              <Callout kind="invariant" title="Handy Polynomial vs. Polylog Rule">
                Any positive polynomial beats any polylogarithm:{' '}
                <MathFormula tex="\log^k n = o(n^\varepsilon)" /> for every <MathFormula tex="k &gt; 0" /> and{' '}
                <MathFormula tex="\varepsilon &gt; 0" /> (prove via L’Hôpital’s rule after substituting{' '}
                <MathFormula tex="u = \ln n" />). Similarly, <MathFormula tex="n^k = o(c^n)" /> for all{' '}
                <MathFormula tex="c &gt; 1" />.
              </Callout>
            </>
          ),
          terms: ['Stirling’s Approximation', 'Comparison Sorting Lower Bound'],
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 1: Fundamental Algorithms (3rd ed., §1.2.5 & §1.2.11)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley',
              year: 1997,
            },
            {
              label: 'Introduction to Algorithms (4th ed., §8.1: Lower Bounds for Sorting)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-asymptotic-limits-stirling',
          title: 'Diagnostic Check: Asymptotic Limits & Stirling Bounds',
          subtitle: 'Predict → Observe → Explain on strict growth comparisons',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Always convert exponentials and factorials with logarithms or ratio limits: polylogarithms lose to any n^ε, while log₂(n!) scales as Θ(n log n).',
          visual: (
            <CheckQuestion
              scenario="Compare the growth rates of four positive functions as n → ∞: f₁(n) = n · (log₂ n)¹⁰, f₂(n) = n^(1.01), f₃(n) = log₂(n!), and f₄(n) = 2^(log₂ n) = n."
              prompt="Which asymptotic statement is TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'n^(1.01) = O(n · (log₂ n)¹⁰) AND log₂(n!) = Θ(n log₂ n)',
                  detail: 'Assumes a high power of log n eventually overtakes n^(0.01).',
                },
                {
                  id: 'b',
                  label: 'n · (log₂ n)¹⁰ = o(n^(1.01)) AND log₂(n!) = Θ(n log₂ n)',
                  detail: 'Every polylogarithm is o(n^ε) for ε = 0.01 > 0, and Stirling gives log₂(n!) = n log₂ n − Θ(n).',
                },
                {
                  id: 'c',
                  label: 'n · (log₂ n)¹⁰ = o(n^(1.01)) AND log₂(n!) = Θ(n²)',
                  detail: 'Mistakes Σ_{k=1..n} log k for Σ_{k=1..n} k.',
                },
                {
                  id: 'd',
                  label: '2^(log₂ n) = ω(n) AND n · (log₂ n)¹⁰ = Θ(n^(1.01))',
                  detail: 'Forgets that 2^(log₂ n) simplifies identically to n = Θ(n).',
                },
              ]}
              correctId="b"
              explanation="Dividing f₁(n)/f₂(n) yields (log₂ n)¹⁰ / n^(0.01). Because ln^k(n) / n^ε → 0 for every k > 0 and ε > 0, f₁(n) = o(f₂(n)). Meanwhile Stirling’s integral gives ln(n!) = n ln n − n + Θ(ln n), so log₂(n!) = Θ(n log₂ n)."
            />
          ),
          notes: (
            <p>
              In asymptotic analysis, never compare <MathFormula tex="(\log n)^k" /> against <MathFormula tex="n^\varepsilon" />{' '}
              by plugging in small <MathFormula tex="n" /> like <MathFormula tex="n = 1000" />! At <MathFormula tex="n = 1000" />,{' '}
              <MathFormula tex="(\log_2 n)^{10} \approx 10^{10}" /> while <MathFormula tex="n^{0.01} \approx 1.07" />,
              yet as <MathFormula tex="n \to \infty" /> the polynomial factor <MathFormula tex="n^{0.01}" /> always wins.
            </p>
          ),
        },
      ],
    },
    {
      id: 'characteristic-polynomial-linear-recurrences',
      number: '7.1.2',
      title: 'Characteristic-Polynomial Linear Recurrences',
      depth: 'mechanism',
      summary:
        'Transform constant-coefficient Linear Homogeneous Recurrences (LHR) into characteristic polynomials, handle distinct vs. repeated roots and non-homogeneous forcing terms, and compute Fibonacci F_n in O(log n) steps via matrix exponentiation.',
      prerequisites: ['Section 7.1.1 (Asymptotics)', 'Basic Polynomial Factoring & 2×2 Matrices'],
      terms: [
        'Linear Homogeneous Recurrence (LHR)',
        'Characteristic Polynomial',
        'Repeated Root Multiplicity',
        'Non-Homogeneous Particular Solution',
        'Companion Matrix Exponentiation',
      ],
      slides: [
        {
          id: 'linear-homogeneous-characteristic-roots',
          title: 'Linear Homogeneous Recurrences (LHR) & Characteristic Roots',
          subtitle: 'Turning shift equations aₙ + c₁aₙ₋₁ + … + cₖaₙ₋ₖ = 0 into algebraic root-finding',
          tag: 'Mechanism · Characteristic Roots',
          fragments: 4,
          takeaway:
            'Substituting the geometric ansatz aₙ = rⁿ turns any order-k Linear Homogeneous Recurrence (LHR) into a degree-k characteristic polynomial; distinct roots give Σ Aᵢ rᵢⁿ while a root r of multiplicity m spawns (A₀ + A₁n + … + A_{m−1}n^{m−1}) rⁿ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CharacteristicPolynomialSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Distinct Real Roots</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="a_n = 5a_{n-1} - 6a_{n-2}" />, characteristic equation{' '}
                      <MathFormula tex="r^2 - 5r + 6 = (r-2)(r-3) = 0" /> yields roots <MathFormula tex="2, 3" />, so{' '}
                      <MathFormula tex="a_n = A \cdot 2^n + B \cdot 3^n" />. Asymptotically dominated by{' '}
                      <MathFormula tex="\Theta(3^n)" /> (if <MathFormula tex="B \neq 0" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Repeated Roots (Multiplicity m)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If root <MathFormula tex="r" /> repeats <MathFormula tex="m" /> times (e.g.,{' '}
                      <MathFormula tex="r^2 - 4r + 4 = (r-2)^2 = 0" />), <MathFormula tex="2^n" /> and{' '}
                      <MathFormula tex="2^n" /> are linearly dependent! Multiply by <MathFormula tex="1, n, \dots, n^{m-1}" />:
                      <MathFormula tex="a_n = (A + Bn)\,2^n" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      3. Non-Homogeneous Forcing F(n)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="a_n + c_1 a_{n-1} = F(n)" />, solve{' '}
                      <MathFormula tex="a_n = a_n^{(h)} + a_n^{(p)}" />: homogeneous solution plus a particular guess
                      matching <MathFormula tex="F(n)" /> (multiply by <MathFormula tex="n^m" /> if resonant with a
                      characteristic root!).
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={4}>
                <Callout kind="production" title="Retry-Storm Geometric Amplification &amp; Backoff Recurrences">
                  Under degraded downstream latency, if each failed request with probability{' '}
                  <MathFormula tex="p" /> triggers <MathFormula tex="r" /> retries, wave-<MathFormula tex="k" /> load
                  obeys the linear recurrence <MathFormula tex="R_k = (p \cdot r) R_{k-1} + \lambda_0" />! Whenever
                  characteristic root <MathFormula tex="\rho = p \cdot r \ge 1" />, retries explode exponentially as{' '}
                  <MathFormula tex="\Theta(\rho^k)" /> into a cascading outage. Adding jittered exponential backoff,
                  retry budgets, and circuit breaking keeps <MathFormula tex="\rho &lt; 1" />, bounding total load at{' '}
                  <MathFormula tex="\lambda_0 / (1 - \rho)" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does multiplying by <MathFormula tex="n" /> work for a double root <MathFormula tex="r_0" />?
                Differentiating <MathFormula tex="P(r) \cdot r^{n-k} = 0" /> with respect to <MathFormula tex="r" />{' '}
                shows that when both <MathFormula tex="P(r_0) = 0" /> and <MathFormula tex="P'(r_0) = 0" />, the sequence{' '}
                <MathFormula tex="n r_0^n" /> automatically annihilates the linear recurrence operator!
              </p>
              <Callout kind="invariant" title="Resonance in Non-Homogeneous Recurrences">
                Consider <MathFormula tex="a_n = 2a_{n-1} + 2^n" />. The homogeneous root is <MathFormula tex="r = 2" />,
                which collides with the forcing term <MathFormula tex="2^n" />. Guessing <MathFormula tex="a_n^{(p)} = C \cdot 2^n" />{' '}
                gives <MathFormula tex="0 = 2^n" />, so you promote the particular guess to{' '}
                <MathFormula tex="a_n^{(p)} = C n \cdot 2^n" />, yielding <MathFormula tex="C = 1" /> and{' '}
                <MathFormula tex="a_n = (a_0 + n)2^n" />.
              </Callout>
            </>
          ),
          terms: [
            'Linear Homogeneous Recurrence (LHR)',
            'Characteristic Polynomial',
            'Repeated Root Multiplicity',
            'Non-Homogeneous Particular Solution',
          ],
          references: [
            {
              label: 'Discrete Mathematics and Its Applications (8th ed., §8.2: Solving Linear Recurrence Relations)',
              authors: 'Rosen, K. H.',
              venue: 'McGraw-Hill',
              year: 2019,
            },
            {
              label: 'Concrete Mathematics (2nd ed., Ch. 7: Generating Functions & Linear Recurrences)',
              authors: 'Graham, R. L., Knuth, D. E. & Patashnik, O.',
              venue: 'Addison-Wesley',
              year: 1994,
            },
          ],
        },
        {
          id: 'fibonacci-binet-and-matrix-exponentiation',
          title: 'Fibonacci Closed Form (Binet’s Formula) & O(log n) Matrix Powering',
          subtitle: 'From golden-ratio characteristic roots φ = (1+√5)/2 to exact integer O(log n) computation',
          tag: 'Mechanism · Fibonacci & Matrices',
          fragments: 2,
          takeaway:
            'Characteristic roots of Fₙ = Fₙ₋₁ + Fₙ₋₂ give Binet’s closed form Θ(φⁿ), while companion-matrix binary exponentiation avoids floating-point error and computes exact Fₙ mod m in O(log n) multiplications.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Deriving Binet’s Formula for Fibonacci Fₙ"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Characteristic Equation',
                      tex: 'F_n - F_{n-1} - F_{n-2} = 0 \\implies r^2 - r - 1 = 0',
                      note: 'Two distinct real roots via the quadratic formula.',
                    },
                    {
                      label: 'Golden Ratio Roots',
                      tex: '\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618, \\quad \\hat{\\varphi} = \\frac{1 - \\sqrt{5}}{2} \\approx -0.618',
                      note: 'Notice |φ̂| < 1, so φ̂ⁿ decays exponentially to 0!',
                    },
                    {
                      label: 'Fit Initial Conditions F₀ = 0, F₁ = 1',
                      tex: 'A + B = 0, \\quad A\\varphi + B\\hat{\\varphi} = 1 \\implies A = \\frac{1}{\\sqrt{5}},\\; B = -\\frac{1}{\\sqrt{5}}',
                      note: 'Since φ − φ̂ = √5, solving the 2×2 system is immediate.',
                    },
                    {
                      label: 'Binet’s Closed Form',
                      tex: 'F_n = \\frac{\\varphi^n - \\hat{\\varphi}^n}{\\sqrt{5}} = \\mathrm{round}\\!\\left(\\frac{\\varphi^n}{\\sqrt{5}}\\right) = \\Theta(\\varphi^n)',
                      note: 'Because |φ̂ⁿ / √5| < 1/2 for all n ≥ 0, rounding φⁿ/√5 gives exact Fₙ in ideal real arithmetic.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <CodeWalkthrough
                  title="Exact O(log n) Companion-Matrix Exponentiation"
                  filename="fib_matrix.py"
                  language="python"
                  code={MATRIX_FIB_PYTHON}
                  steps={[
                    {
                      title: '2×2 Companion Matrix Multiplication',
                      lines: [1, 2, 3, 4, 5, 6, 7],
                      tag: 'O(1) per product',
                      explanation:
                        'Every 2×2 matrix multiply uses 8 integer multiplications modulo mod, completely avoiding Institute of Electrical and Electronics Engineers (IEEE) 754 floating-point precision loss from √5.',
                    },
                    {
                      title: 'Initialize Identity & Transition Matrix Q',
                      lines: [9, 10, 11],
                      tag: 'Linear State Shift',
                      explanation:
                        'Since Q · [Fₙ, Fₙ₋₁]ᵀ = [Fₙ + Fₙ₋₁, Fₙ]ᵀ = [Fₙ₊₁, Fₙ]ᵀ, raising Q to power n yields Qⁿ = [[Fₙ₊₁, Fₙ], [Fₙ, Fₙ₋₁]].',
                    },
                    {
                      title: 'Binary Squaring Loop (O(log n))',
                      lines: [12, 13, 14, 15, 16, 17],
                      tag: 'Exponentiation by Squaring',
                      explanation:
                        'Inspect bits of n from least-significant to most-significant: multiply res by base when bit is 1 and square base every iteration—finishing in ⌊log₂ n⌋ + 1 iterations.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In practice, Binet’s formula breaks down around <MathFormula tex="n \ge 71" /> in 64-bit IEEE-754
                floating-point because <MathFormula tex="\varphi^{71}/\sqrt{5}" /> exceeds 53 bits of significand
                precision. Companion-matrix binary exponentiation works for arbitrary <MathFormula tex="n" /> (say{' '}
                <MathFormula tex="n = 10^{18}" /> mod <MathFormula tex="10^9+7" />) in ~60 loop iterations!
              </p>
              <Callout kind="invariant" title="Generalizing Companion Matrices to Order k">
                Any order-<MathFormula tex="k" /> Linear Homogeneous Recurrence (LHR) maps to a{' '}
                <MathFormula tex="k \times k" /> companion matrix whose eigenvalues are precisely the roots of its
                characteristic polynomial, yielding an <MathFormula tex="O(k^3 \log n)" /> exact algorithm.
              </Callout>
            </>
          ),
          terms: ['Companion Matrix Exponentiation'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Problem 4-6 & Ch. 31)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
            {
              label: 'The Art of Computer Programming, Vol. 1 (3rd ed., §1.2.8: Fibonacci Numbers)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-characteristic-polynomial-roots',
          title: 'Diagnostic Check: Repeated Roots & Non-Homogeneous Recurrences',
          subtitle: 'Predict → Observe → Explain on characteristic polynomials',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'A characteristic root r of multiplicity m generates m linearly independent basis terms rⁿ, n·rⁿ, …, n^{m−1}·rⁿ; without the n factors you cannot fit arbitrary initial conditions.',
          visual: (
            <CheckQuestion
              scenario="Consider the Linear Homogeneous Recurrence aₙ = 6aₙ₋₁ − 9aₙ₋₂ with initial conditions a₀ = 1 and a₁ = 6."
              prompt="What is the characteristic polynomial and exact closed-form solution for aₙ?"
              options={[
                {
                  id: 'a',
                  label: 'r² − 6r + 9 = 0 ⇒ r = 3, so aₙ = A·3ⁿ + B·3ⁿ fails; only 3ⁿ works ⇒ aₙ = 3ⁿ',
                  detail: 'Drops the second linearly independent solution, violating a₁ = 6 (3¹ = 3 ≠ 6).',
                },
                {
                  id: 'b',
                  label: 'r² + 6r − 9 = 0 ⇒ distinct irrational roots',
                  detail: 'Sign error when moving 6aₙ₋₁ − 9aₙ₋₂ to the left-hand side.',
                },
                {
                  id: 'c',
                  label: '(r − 3)² = 0 (multiplicity 2) ⇒ aₙ = (A + Bn)·3ⁿ, giving aₙ = (1 + n)·3ⁿ',
                  detail: 'Fitting a₀ = A = 1 and a₁ = (1 + B)·3 = 6 yields B = 1, so aₙ = (1 + n)·3ⁿ.',
                },
                {
                  id: 'd',
                  label: 'aₙ = Θ(n²) because multiplicity is 2',
                  detail: 'Forgets the exponential 3ⁿ factor from the repeated root r = 3.',
                },
              ]}
              correctId="c"
              explanation="Rewriting as aₙ − 6aₙ₋₁ + 9aₙ₋₂ = 0 gives characteristic polynomial r² − 6r + 9 = (r − 3)² = 0, a double root r = 3. The general solution is aₙ = (A + Bn)·3ⁿ. Plugging n = 0 gives A = 1; plugging n = 1 gives (1 + B)·3 = 6 ⇒ B = 1. Check n = 2: a₂ = 6(6) − 9(1) = 27 = (1 + 2)·3²."
            />
          ),
          notes: (
            <p>
              Always verify your closed form at <MathFormula tex="n = 2" /> and <MathFormula tex="n = 3" /> directly
              against the recurrence! That 5-second sanity check immediately catches sign flips and missed multiplicity{' '}
              <MathFormula tex="n" /> factors.
            </p>
          ),
        },
      ],
    },
  ],
};
