import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  MathFormula,
  MetricChart,
} from '@/primitives';

function QuadNodesSvg() {
  // Exact 9-node positions on [-1, 1] mapped to [50, 710]
  const mapX = (x: number) => 380 + x * 320;
  const uniform = Array.from({ length: 9 }, (_, i) => -1 + (2 * i) / 8);
  const cheb = Array.from({ length: 9 }, (_, i) => Math.cos((Math.PI * i) / 8));
  const gl9 = [-0.96816, -0.83603, -0.61337, -0.32425, 0, 0.32425, 0.61337, 0.83603, 0.96816];
  const ts9 = [
    -0.99999,
    -0.9949,
    -0.922,
    -0.656,
    0,
    0.656,
    0.922,
    0.9949,
    0.99999,
  ];

  const rows = [
    { label: 'Newton–Cotes (Uniform)', xs: uniform, color: 'var(--danger)', y: 42 },
    { label: 'Clenshaw–Curtis (Chebyshev)', xs: cheb, color: 'var(--accent)', y: 92 },
    { label: 'Gauss–Legendre (Opt. Poly)', xs: gl9, color: 'var(--teal)', y: 142 },
    { label: 'Tanh–Sinh (Double-Exp)', xs: ts9, color: 'var(--ok)', y: 192 },
  ];

  return (
    <svg
      viewBox="0 0 760 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Node placement on [-1, 1] comparing uniform Newton-Cotes, Clenshaw-Curtis, Gauss-Legendre, and Tanh-Sinh"
    >
      {rows.map((row) => (
        <g key={row.label}>
          <text x="60" y={row.y - 14} fontSize="11.5" fontWeight="650" fill="var(--text)">
            {row.label}
          </text>
          <line x1="60" y1={row.y} x2="700" y2={row.y} stroke="var(--border-strong)" strokeWidth="1.5" />
          {row.xs.map((x, idx) => (
            <circle key={idx} cx={mapX(x)} cy={row.y} r="5.5" fill={row.color} stroke="var(--bg-elevated)" strokeWidth="1.2" />
          ))}
        </g>
      ))}
      <text x="60" y="220" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        x = −1
      </text>
      <text x="380" y="220" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        x = 0
      </text>
      <text x="700" y="220" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        x = +1
      </text>
    </svg>
  );
}

function QmcVsMcSvg() {
  const vdc = (idx: number, base: number) => {
    let r = 0;
    let f = 1 / base;
    let i = idx;
    while (i > 0) {
      r += f * (i % base);
      i = Math.floor(i / base);
      f /= base;
    }
    return r;
  };
  let seed = 42;
  const rand = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const mcPts = Array.from({ length: 64 }, () => [rand(), rand()]);
  const haltonPts = Array.from({ length: 64 }, (_, i) => [vdc(i + 1, 2), vdc(i + 1, 3)]);

  return (
    <svg
      viewBox="0 0 700 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 700, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of 64 Monte Carlo points vs 64 Halton low-discrepancy points"
    >
      {/* Left: MC */}
      <rect x="65" y="26" width="180" height="180" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="155" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Pseudo-Random MC (N = 64)
      </text>
      {[0.25, 0.5, 0.75].map((g) => (
        <g key={`m-${g}`}>
          <line x1={65 + g * 180} y1="26" x2={65 + g * 180} y2="206" stroke="var(--border)" />
          <line x1="65" y1={26 + g * 180} x2="245" y2={26 + g * 180} stroke="var(--border)" />
        </g>
      ))}
      {mcPts.map(([x, y], i) => (
        <circle key={i} cx={65 + x * 180} cy={206 - y * 180} r="3" fill="var(--warn)" opacity="0.85" />
      ))}

      {/* Center arrow / caption */}
      <text x="350" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Low Discrepancy
      </text>
      <text x="350" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Avoids random gaps
      </text>
      <text x="350" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        and clumps → faster
      </text>
      <text x="350" y="154" textAnchor="middle" fontSize="10.5" fill="var(--ok)">
        O((log N)ᵈ / N) rate
      </text>

      {/* Right: Halton */}
      <rect x="455" y="26" width="180" height="180" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="545" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Halton(2, 3) QMC (N = 64)
      </text>
      {[0.25, 0.5, 0.75].map((g) => (
        <g key={`h-${g}`}>
          <line x1={455 + g * 180} y1="26" x2={455 + g * 180} y2="206" stroke="var(--border)" />
          <line x1="455" y1={26 + g * 180} x2="635" y2={26 + g * 180} stroke="var(--border)" />
        </g>
      ))}
      {haltonPts.map(([x, y], i) => (
        <circle key={i} cx={455 + x * 180} cy={206 - y * 180} r="3" fill="var(--ok)" opacity="0.9" />
      ))}
    </svg>
  );
}

export const quadratureAndQmcTopic: Topic = {
  id: 'quadrature-and-qmc',
  number: '5.2',
  title: 'Quadrature: Gauss–Legendre, Clenshaw–Curtis, Tanh–Sinh & QMC',
  summary:
    'Why uniform Newton–Cotes rules break at high order, how clustering nodes unlocks spectral accuracy for smooth and singular integrals, and how Sobol/Halton Quasi-Monte Carlo beats O(N^(-1/2)) in moderate dimensions.',
  status: 'ready',
  sections: [
    {
      id: 'quadrature-rules',
      number: '5.2.1',
      title: 'Why Node Placement Beats Equally Spaced Rules',
      depth: 'concept',
      summary:
        'From midpoint/trapezoid to Gauss–Legendre, Clenshaw–Curtis, and Tanh–Sinh endpoint-singularity quadrature.',
      terms: ['Quadrature', 'Newton–Cotes', 'Gauss–Legendre', 'Clenshaw–Curtis', 'Tanh–Sinh', 'Gauss–Kronrod'],
      slides: [
        {
          id: 'quad-primer',
          title: 'What Is Quadrature? Picking Smart Sample Points',
          subtitle: 'Replacing a continuous integral with a weighted sum of function evaluations',
          tag: 'Primer',
          takeaway: 'Every 1D quadrature rule has the same form Σ wᵢ f(xᵢ)—the magic is choosing WHERE to place xᵢ and how to weight them.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.88rem' }}>
                  Approximate <MathFormula tex="I = \int_{-1}^{1} f(x)\,dx \approx \sum_{i=1}^{n} w_i\,f(x_i)" /> where{' '}
                  <strong>nodes</strong> <MathFormula tex="x_i" /> are sample locations and <strong>weights</strong> <MathFormula tex="w_i" /> sum to 2.
                </span>
              </div>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Newton–Cotes</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Uniformly spaced nodes (Trapezoid, Simpson). High order suffers <strong>Runge oscillation</strong> and negative weights!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Gauss–Legendre / CC</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Cluster nodes near <MathFormula tex="\pm 1" />. All weights positive, defeating Runge instability with exponential convergence on smooth <MathFormula tex="f" />.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Tanh–Sinh (Double-Exp)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Transforms <MathFormula tex="[-1,1]" /> to <MathFormula tex="(-\infty,\infty)" /> via <MathFormula tex="x = \tanh(\frac{\pi}{2}\sinh t)" />, crushing endpoint singularities like <MathFormula tex="1/\sqrt{1-x^2}" />.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                As Chapter 4 proved for polynomial interpolation, spacing points evenly near the boundary causes wild Runge oscillations. High-order Newton–Cotes rules (Boole, 10-point, 20-point) actually develop huge <strong>negative weights</strong> that trigger catastrophic cancellation!
              </p>
              <p>
                Clustering sample points quadratically near the endpoints <MathFormula tex="\pm 1" />—as both Chebyshev (Clenshaw–Curtis) and Legendre (Gauss–Legendre) nodes do—keeps every weight strictly positive and turns smooth integration into a machine-precision snap.
              </p>
            </div>
          ),
        },
        {
          id: 'quad-nodes-visual',
          title: 'Seeing Where Each Rule Places 9 Sample Points',
          subtitle: 'Notice the progressive clustering toward the endpoints x = ±1',
          tag: 'Visual Model',
          takeaway: 'Clustered endpoints kill polynomial wiggle; double-exponential clustering even tames integrable blowups at ±1.',
          visual: <QuadNodesSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Compare the four rows from top to bottom for the exact same budget of <strong>9 function evaluations</strong>:
              </p>
              <ul>
                <li><strong>Newton–Cotes:</strong> Uniform gaps everywhere. Safe only in low-order <em>composite</em> form (many small trapezoids or Simpson panels).</li>
                <li><strong>Clenshaw–Curtis:</strong> Cosine spacing <MathFormula tex="x_j = \cos(\pi j / n)" />. Bonus: nodes are <em>nested</em> when you double <MathFormula tex="n" />, so you reuse all old evaluations!</li>
                <li><strong>Gauss–Legendre:</strong> Roots of the Legendre polynomial <MathFormula tex="P_n(x)" />. Exact for every polynomial up to degree <MathFormula tex="2n - 1" />—twice as high as fixed-node rules!</li>
                <li><strong>Tanh–Sinh:</strong> Nodes pile up exponentially close to <MathFormula tex="\pm 1" /> (the outer two dots nearly touch the boundary). The Jacobian <MathFormula tex="dx/dt" /> decays as <MathFormula tex="e^{-e^{|t|}}" />, silencing blowups like <MathFormula tex="(1-x)^{-0.99}" />!</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'quad-worked-gl2',
          title: 'Worked Example: 2-Point Gauss–Legendre by Hand',
          subtitle: 'Exactness for all cubics (degree 2n − 1 = 3) with just TWO evaluations',
          tag: 'Worked Example',
          takeaway: 'Choosing free nodes x₁, x₂ gives 2n degrees of freedom, doubling algebraic exactness from n−1 to 2n−1.',
          visual: (
            <Derivation
              title="Solving for 2-Point Gauss–Legendre Nodes & Weights"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Enforce exactness on 1, x, x², x³ on [−1, 1]',
                  tex: 'w_1 + w_2 = 2,\\quad w_1 x_1 + w_2 x_2 = 0,\\quad w_1 x_1^2 + w_2 x_2^2 = \\frac{2}{3},\\quad w_1 x_1^3 + w_2 x_2^3 = 0',
                  note: 'Four unknowns (w₁, w₂, x₁, x₂) match the first four monomial integrals exactly.',
                },
                {
                  label: 'Symmetry solves all four immediately',
                  tex: 'w_1 = w_2 = 1,\\quad x_1 = -\\frac{1}{\\sqrt{3}} \\approx -0.57735,\\quad x_2 = +\\frac{1}{\\sqrt{3}} \\approx +0.57735',
                  note: 'Notice ±1/√3 are exactly the roots of the degree-2 Legendre polynomial P₂(x) = ½(3x² − 1)!',
                },
                {
                  label: 'Test on f(x) = x³ + 2x² + 1 (exact integral = 10/3)',
                  tex: 'f(-1/\\sqrt{3}) + f(+1/\\sqrt{3}) = \\left(2\\cdot\\tfrac{1}{3} + 1\\right) + \\left(2\\cdot\\tfrac{1}{3} + 1\\right) = \\frac{10}{3}',
                  note: 'Zero error on a cubic with only 2 points! By contrast, 2-point Trapezoid gives 6 (80% error).',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                A 2-point Gauss–Legendre rule outperforms Simpson’s rule (3 points) on cubics—using only 2 evaluations!
              </p>
              <p>
                In production, libraries like SciPy’s <span className="mono">quad</span> use <strong>adaptive Gauss–Kronrod</strong> (<span className="mono">G7–K15</span> or <span className="mono">G10–K21</span>): Kronrod adds <MathFormula tex="n+1" /> extra nodes <em>interlaced</em> with the <MathFormula tex="n" /> Gauss nodes, giving a nested error estimate <MathFormula tex="|K_{2n+1} - G_n|" /> without wasting any evaluations!
              </p>
            </div>
          ),
        },
        {
          id: 'gl-vs-cc-vs-ts',
          title: 'Gauss–Legendre vs. Clenshaw–Curtis vs. Tanh–Sinh',
          subtitle: 'Real trade-offs (Trefethen 2008): when each algorithm wins in production',
          tag: 'Trade-offs',
          takeaway: 'Clenshaw–Curtis matches Gauss–Legendre asymptotically on nearly all functions, computes weights in O(n log n) via FFT, and nests cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Weight Cost</th>
                      <th>Nested Reuse?</th>
                      <th>Exact Degree</th>
                      <th>Best Regime</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Gauss–Legendre</strong></td>
                      <td className="mono">O(n) (Hale–Townsend)</td>
                      <td>No (use Kronrod!)</td>
                      <td className="mono">2n − 1</td>
                      <td>Repeated integrals of smooth <MathFormula tex="f" />, small–mod <MathFormula tex="n" /></td>
                    </tr>
                    <tr>
                      <td><strong>Clenshaw–Curtis</strong></td>
                      <td className="mono">O(n log n) via FFT</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Yes (n → 2n)</td>
                      <td className="mono">n</td>
                      <td>Adaptive doubling, Chebyshev approximation, large <MathFormula tex="n" /></td>
                    </tr>
                    <tr>
                      <td><strong>Tanh–Sinh</strong></td>
                      <td className="mono">O(n) closed-form</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Yes (h → h/2)</td>
                      <td>Double-exp</td>
                      <td>Endpoint singularities <MathFormula tex="(1-x)^{-\alpha}" />, high precision</td>
                    </tr>
                    <tr>
                      <td><strong>Composite Trapezoid (periodic)</strong></td>
                      <td className="mono">O(1) uniform</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Yes</td>
                      <td>Spectral!</td>
                      <td>Smooth periodic integrals on <MathFormula tex="[0, 2\pi]" /> (beats Gauss!)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Callout kind="research" title="Surprise Theorem (Trefethen 2008)">
                Even though Gauss–Legendre is exact for degree <MathFormula tex="2n-1" /> vs. Clenshaw–Curtis’s <MathFormula tex="n" />, for almost all analytic and <MathFormula tex="C^k" /> functions their actual errors decay at nearly the <strong>same rate</strong> once <MathFormula tex="n" /> grows past the transition knee!
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Tanh–Sinh is the secret weapon of arbitrary-precision libraries (like <span className="mono">mpmath</span> and Boost.Math): its rule is literally the plain <strong>trapezoidal rule</strong> after substituting <MathFormula tex="x = \tanh(\frac{\pi}{2}\sinh t)" />. Halving <MathFormula tex="h" /> roughly <strong>doubles the number of accurate digits</strong> at every refinement level!
              </p>
              <p>
                One practical caveat with Tanh–Sinh: near <MathFormula tex="x = \pm 1" />, floating-point rounding turns <MathFormula tex="1 - x" /> into zero unless you compute the distance to the endpoint directly as <MathFormula tex="\delta(t) = 1 - \tanh(\arg) = \frac{2}{e^{2\arg}+1}" />.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'qmc-sobol-halton',
      number: '5.2.2',
      title: 'High Dimensions: Quasi-Monte Carlo (Sobol & Halton)',
      depth: 'sota',
      summary:
        'Defeating the curse of dimensionality when tensor-product Gauss rules explode exponentially as n^d.',
      terms: ['Curse of dimensionality', 'Monte Carlo', 'Quasi-Monte Carlo', 'Star discrepancy', 'Koksma–Hlawka', 'Sobol sequence', 'Halton sequence'],
      slides: [
        {
          id: 'qmc-curse-dim',
          title: 'Why Tensor-Product Quadrature Dies in High Dimensions',
          subtitle: 'Comparing work required for d = 1, 5, 20, and 100 dimensions',
          tag: 'Motivation',
          takeaway: 'A 10-point Gauss rule in d dimensions needs 10^d evaluations—at d = 20 that exceeds the age of the universe.',
          visual: (
            <MetricChart
              title="Function Evaluations Needed (Log₁₀ Scale)"
              defaultScale="log"
              items={[
                { label: '1D Gauss–Legendre (10 pts)', sublabel: '10¹ evaluations', value: 10, displayValue: '10', tone: 'ok' },
                { label: '3D Tensor Gauss (10³)', sublabel: 'Still cheap', value: 1000, displayValue: '1,000', tone: 'teal' },
                { label: '6D Tensor Gauss (10⁶)', sublabel: 'Getting heavy', value: 1_000_000, displayValue: '10⁶', tone: 'warn' },
                { label: '10D Tensor Gauss (10¹⁰)', sublabel: 'Minutes to hours', value: 10_000_000_000, displayValue: '10¹⁰', tone: 'danger' },
                { label: 'Randomized Sobol QMC (any d)', sublabel: 'Fixed sample budget', value: 4096, displayValue: '4,096', tone: 'accent' },
              ]}
              footnote="In high dimensions (finance pricing, Bayesian expectations, path-traced rendering), switch from tensor grids to MC or QMC."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Standard Monte Carlo converges at rate <MathFormula tex="O(N^{-1/2})" />—completely independent of dimension <MathFormula tex="d" />! The catch is that <MathFormula tex="N^{-1/2}" /> is slow: gaining <strong>1 extra decimal digit</strong> requires <strong>100× more samples</strong>.
              </p>
              <p>
                <strong>Quasi-Monte Carlo (QMC)</strong> replaces pseudo-random points with deterministic <strong>low-discrepancy sequences</strong> (like <strong>Halton</strong> and <strong>Sobol</strong>) that purposefully fill gaps rather than clumping.
              </p>
            </div>
          ),
        },
        {
          id: 'qmc-visual-discrepancy',
          title: 'Random Clumps vs. Low-Discrepancy Stratification',
          subtitle: 'Koksma–Hlawka inequality separates integrand smoothness from point quality',
          tag: 'Visual Model',
          takeaway: 'QMC cuts error from O(N^(-1/2)) down toward O(N^(-1) (log N)^d) whenever effective dimension is moderate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <QmcVsMcSvg />
              <div className="panel-box" style={{ textAlign: 'center' }}>
                <MathFormula
                  display
                  tex="\left|\frac{1}{N}\sum_{i=1}^{N} f(\mathbf{x}_i) - \int_{[0,1]^d} f(\mathbf{x})\,d\mathbf{x}\right| \;\le\; V_{\text{HK}}(f)\;\cdot\; D_N^*(\mathbf{x}_1,\dots,\mathbf{x}_N)"
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <MathFormula tex="V_{\text{HK}}(f)" /> = Hardy–Krause variation of <MathFormula tex="f" /> (roughness) ·{' '}
                  <MathFormula tex="D_N^*" /> = star discrepancy (max box-fill error) = <MathFormula tex="O\!\left(\frac{(\log N)^d}{N}\right)" />
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                The Koksma–Hlawka inequality is a thing of beauty: it bounds integration error as the product of two separate quantities: how rough your function is (<MathFormula tex="V_{\text{HK}}" />) and how unevenly your points cover the unit hypercube (<MathFormula tex="D_N^*" />).
              </p>
              <p>
                Because Halton and Sobol sequences drive <MathFormula tex="D_N^* \approx (\log N)^d / N" />, gaining 1 decimal digit costs closer to <strong>10×</strong> samples instead of 100×!
              </p>
            </div>
          ),
        },
        {
          id: 'qmc-halton-sobol-code',
          title: 'How Halton & Sobol Work (Plus Scrambled RQMC)',
          subtitle: 'Radical inverse in prime bases vs. fast XOR digital nets in base 2',
          tag: 'Code',
          takeaway: 'Always use power-of-2 N with Owen-scrambled Sobol (scipy.stats.qmc.Sobol) so you get unbiased error bars.',
          visual: (
            <CodeWalkthrough
              title="Van der Corput / Halton vs. Randomized Sobol in Practice"
              filename="qmc_compare.py"
              language="python"
              code={`def van_der_corput(n: int, base: int) -> float:
    q, f = 0.0, 1.0 / base
    while n > 0:
        q += f * (n % base)
        n //= base
        f /= base
    return q

# Halton in d dims: use distinct primes (2, 3, 5, 7, ...)
def halton_point(i: int, primes=(2, 3, 5, 7)):
    return [van_der_corput(i, p) for p in primes]

# Production: Owen-scrambled Sobol (power-of-2 N required!)
from scipy.stats import qmc
sampler = qmc.Sobol(d=16, scramble=True, rng=42)
pts = sampler.random_base2(m=12)  # N = 2**12 = 4096`}
              steps={[
                {
                  title: 'Van der Corput mirrors digits across the decimal point',
                  lines: [1, 7],
                  tag: 'BASE-b',
                  explanation: 'In base 2: 1→0.1₂ (0.5), 2→0.01₂ (0.25), 3→0.11₂ (0.75), 4→0.001₂ (0.125). Every new point lands in the biggest empty interval!',
                },
                {
                  title: 'Halton correlates at high prime bases',
                  lines: [9, 11],
                  tag: 'TRAP',
                  explanation: 'For d > 15, large prime bases (e.g., 53 and 59) show diagonal stripe correlations unless scrambled or leaped.',
                },
                {
                  title: 'Scrambled Sobol (RQMC) is the 2026 gold standard',
                  lines: [13, 16],
                  tag: 'SOTA',
                  explanation: 'Sobol works strictly in base 2 using fast XOR direction numbers. Owen scrambling restores unbiased expectation, enables confidence intervals from R replicates, and preserves digital-net balance properties (often O(N⁻¹·⁵) on smooth f!).',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <Callout kind="production" title="Production Rule: Never Truncate Sobol at Non-Power-of-2">
                Sobol balance properties hold strictly for <MathFormula tex="N = 2^m" /> (e.g., 1024, 4096, 16384). Taking <span className="mono">N = 5000</span> throws away a partial dyadic block and degrades convergence!
              </Callout>
              <p>
                Real-world uses: physically based rendering (blue-noise/Sobol pixel sampling), quantitative finance (Black–Scholes basket options), and Bayesian hyperparameter / neural radiance field (NeRF) integration.
              </p>
            </div>
          ),
        },
        {
          id: 'quad-check-q',
          title: 'Retrieval Check: Matching Method to Integrand',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You need to integrate ∫₀¹ x⁻⁰·⁸ · cos(x) dx to 14 digits of accuracy inside a scientific simulation."
              prompt="Which quadrature strategy converges fastest and avoids endpoint blowup errors?"
              options={[
                { id: 'a', label: 'Uniform composite Trapezoid rule with 1,000 panels.', detail: 'Evenly spaced grid captures the pole at x = 0.' },
                { id: 'b', label: '20-point un-transformed Gauss–Legendre directly on [0, 1].', detail: 'Always achieves 15 digits in 20 nodes.' },
                { id: 'c', label: 'Tanh–Sinh (double-exponential) quadrature (or variable substitution u = x⁰·²).', detail: 'Clusters nodes exponentially near x = 0 where the singularity lives.' },
                { id: 'd', label: '1D pseudo-random Monte Carlo with 10,000 samples.', detail: 'O(N⁻¹/²) gets 14 digits quickly.' },
              ]}
              correctId="c"
              explanation="Because x⁻⁰·⁸ blows up at x = 0, polynomial-based rules (Gauss–Legendre, Trapezoid) lose exponential convergence and converge only algebraically. Tanh–Sinh clusters points exponentially near endpoints and suppresses the singularity Jacobian, reaching 14+ digits with ~50–100 evaluations (and substitution u = x⁰·² makes it analytic)."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Always ask two questions before picking a quadrature rule: <em>(1) What is the dimension <MathFormula tex="d" />?</em> and <em>(2) Are there endpoint singularities or kinks?</em> That single decision narrows you to Gauss/CC, Tanh–Sinh, or Scrambled Sobol instantly.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
