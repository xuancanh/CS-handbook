import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { BrentRungeChebyshevLab } from './labs/BrentRungeChebyshevLab';

function ChebyshevNodesSvg() {
  const n = 9;
  const cx = 370;
  const cy = 138;
  const r = 108;
  const pts = Array.from({ length: n }, (_, k) => {
    const theta = ((2 * k + 1) / (2 * n)) * Math.PI;
    return {
      x: cx + r * Math.cos(theta),
      y: cy - r * Math.sin(theta),
      theta,
    };
  });
  return (
    <svg
      viewBox="0 0 740 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Unit semicircle projection demonstrating how equally spaced angles produce Chebyshev nodes clustered at -1 and +1"
    >
      {/* Horizontal axis [-1, 1] */}
      <line x1={cx - r - 28} y1={cy} x2={cx + r + 28} y2={cy} stroke="var(--border-strong)" strokeWidth="2" />
      {/* Semicircle */}
      <path
        d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="var(--accent-soft)"
        fillOpacity="0.45"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      {/* Projection rays & nodes */}
      {pts.map((p, idx) => (
        <g key={idx}>
          <line x1={p.x} y1={p.y} x2={p.x} y2={cy} stroke="var(--purple)" strokeWidth="1.3" strokeDasharray="3 3" />
          <circle cx={p.x} cy={p.y} r="4" fill="var(--accent)" />
          <circle cx={p.x} cy={cy} r="4.5" fill="var(--ok)" />
        </g>
      ))}
      <text x={cx - r} y={cy + 20} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">−1</text>
      <text x={cx} y={cy + 20} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">0</text>
      <text x={cx + r} y={cy + 20} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">+1</text>
      <text x="530" y="58" fontSize="11" fontWeight="700" fill="var(--accent)">Equal arc angles on semicircle</text>
      <text x="530" y="76" fontSize="10.2" fill="var(--text-secondary)">x_k = cos((2k+1)π / 2n)</text>
      <text x="530" y="102" fontSize="10.2" fill="var(--ok)" fontWeight="700">Project straight down → dense</text>
      <text x="530" y="117" fontSize="10.2" fill="var(--ok)" fontWeight="700">clustering near endpoints ±1!</text>
      <text x="370" y="175" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
        Clustering defeats Runge’s boundary oscillation and cuts Lebesgue constant from 2ⁿ to (2/π) ln n!
      </text>
    </svg>
  );
}

function EquioscillationSvg() {
  const xs = Array.from({ length: 121 }, (_, i) => i / 120);
  const toX = (t: number) => 60 + t * 620;
  // Smooth equioscillating error curve (cos(5 * acos(2t - 1)))
  const errPts = xs
    .map((t) => {
      const u = 2 * t - 1;
      const e = Math.cos(5 * Math.acos(Math.max(-1, Math.min(1, u))));
      return `${toX(t).toFixed(1)},${(90 - e * 44).toFixed(1)}`;
    })
    .join(' ');
  // Taylor error curve (tiny near 0, blows up at right edge)
  const tayPts = xs
    .map((t) => {
      const e = Math.pow(t, 4) * 1.38 - 0.02;
      return `${toX(t).toFixed(1)},${(90 - e * 44).toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg
      viewBox="0 0 740 175"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Chebyshev equioscillation error wave compared against skewed Taylor polynomial error"
    >
      <line x1="60" y1="46" x2="680" y2="46" stroke="var(--ok)" strokeDasharray="4 4" strokeWidth="1.2" />
      <line x1="60" y1="90" x2="680" y2="90" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="60" y1="134" x2="680" y2="134" stroke="var(--ok)" strokeDasharray="4 4" strokeWidth="1.2" />
      <text x="52" y="50" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">+E*</text>
      <text x="52" y="94" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">0</text>
      <text x="52" y="138" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">−E*</text>

      <polyline fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" points={tayPts} />
      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={errPts} />

      <text x="72" y="25" fontSize="11" fontWeight="700" fill="var(--ok)">— Remez Minimax Error (6 alternating ±E* peaks!)</text>
      <text x="415" y="25" fontSize="11" fill="var(--danger)">-- Taylor Error (wasted accuracy at left, huge at right)</text>
      <text x="370" y="160" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
        Chebyshev Equioscillation Theorem: unique degree-d minimax p* achieves d+2 alternating extrema of equal magnitude ±E*.
      </text>
    </svg>
  );
}

export const interpolationSplinesRemezTopic: Topic = {
  id: 'interpolation-splines-remez',
  number: '4.2',
  title: 'Runge’s Phenomenon, Chebyshev Nodes, B-Splines & Remez libm Polynomials',
  summary:
    'Defeat high-degree equispaced polynomial blow-up with Chebyshev nodes, construct smooth local-support cubic splines & B-splines, and design minimax Remez polynomials used in glibc and SLEEF.',
  status: 'ready',
  sections: [
    {
      id: 'runge-chebyshev-nodes',
      number: '4.2.1',
      title: 'Polynomial Interpolation & Chebyshev Nodes Defeating Runge',
      depth: 'concept',
      summary:
        'Why adding more equally spaced points can make polynomial interpolation WORSE — and how projecting a semicircle fixes it permanently.',
      terms: ['Runge phenomenon', 'Lagrange interpolation', 'Chebyshev nodes', 'Lebesgue constant', 'barycentric'],
      slides: [
        {
          id: 'num-4-2-1-primer',
          title: 'Runge’s Phenomenon: When More Data Makes the Fit Explode',
          subtitle: 'Through n+1 distinct points passes a UNIQUE degree-n polynomial — yet equally spaced nodes diverge wildly.',
          tag: 'Primer',
          takeaway: 'Never fit high-degree polynomials on equispaced grids; use Chebyshev nodes or piecewise splines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ChebyshevNodesSvg />
              <div className="panel-box">
                <div className="panel-box-title">The Lebesgue Constant Λ_n Explains Everything</div>
                <MathFormula display tex={String.raw`\|f - p_n\|_\infty \le (1 + \Lambda_n) \inf_{q \in \mathbb{P}_n} \|f - q\|_\infty, \qquad \Lambda_n^{\text{equi}} \sim \frac{2^n}{e n \ln n}, \qquad \Lambda_n^{\text{Cheb}} \sim \frac{2}{\pi} \ln n + 0.96`} />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  For <span className="mono">n = 40</span>, equispaced nodes amplify rounding/approximation error by{' '}
                  <strong>~10¹⁰</strong>! Chebyshev nodes amplify by less than <strong>3.3×</strong>.
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Carl Runge discovered in 1901 that interpolating the innocent bell curve{' '}
                <span className="mono">f(x) = 1 / (1 + 25x²)</span> on <span className="mono">[−1, 1]</span> with
                equally spaced points causes the polynomial error near <span className="mono">±1</span> to shoot toward{' '}
                <strong>infinity</strong> as <span className="mono">n → ∞</span>!
              </p>
              <p>
                <strong>Intuition for Chebyshev nodes:</strong> the interpolation error term contains the nodal
                polynomial <span className="mono">ω(x) = ∏(x − x_k)</span>. Equally spaced points let{' '}
                <span className="mono">|ω(x)|</span> spike huge near <span className="mono">±1</span>. Clustering nodes
                as <span className="mono">cos((2k+1)π / 2n)</span> makes <span className="mono">ω(x) = 2^(1−n) T_n(x)</span>{' '}
                — the unique monic polynomial with the <strong>smallest possible maximum magnitude</strong> on{' '}
                <span className="mono">[−1, 1]</span>!
              </p>
            </div>
          ),
        },
        {
          id: 'num-4-2-1-worked',
          title: 'Worked Example: Newton Divided Differences on 3 Points',
          subtitle: 'Hand-building an interpolant cleanly without ever inverting a catastrophically ill-conditioned Vandermonde matrix!',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Interpolating (0, 1), (1, 3), (3, 13) via Divided Differences"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Level 0 (Function Values)',
                  tex: String.raw`f[0]=1,\qquad f[1]=3,\qquad f[3]=13`,
                  note: 'Divided differences avoid Vandermonde systems (whose κ grows exponentially with n).',
                },
                {
                  label: 'Level 1 (First Slopes)',
                  tex: String.raw`f[0,1] = \frac{3-1}{1-0} = 2,\qquad f[1,3] = \frac{13-3}{3-1} = 5`,
                  note: 'Each entry is simply slope between adjacent nodes.',
                },
                {
                  label: 'Level 2 (Second Difference)',
                  tex: String.raw`f[0,1,3] = \frac{5-2}{3-0} = 1`,
                  note: 'Adding a 4th point only appends one diagonal — previous coefficients never change!',
                },
                {
                  label: 'Assemble Newton Form & Evaluate with Horner’s Rule',
                  tex: String.raw`p(x) = 1 + 2x + 1\cdot x(x-1) = x^2 + x + 1`,
                  note: 'Verify: p(0)=1, p(1)=3, p(3)=13. In production (e.g., Chebfun), evaluate Chebyshev nodes with the O(n) backward-stable Barycentric formula!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>Production rule:</strong> never solve the Vandermonde system <span className="mono">Va = y</span>{' '}
                to fit a polynomial — it is one of the most notoriously ill-conditioned matrices in all of math. For
                evaluation on Chebyshev nodes, the <strong>barycentric Lagrange formula</strong> runs in{' '}
                <span className="mono">O(n)</span> time per point and is provably backward stable!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'cubic-splines-bsplines',
      number: '4.2.2',
      title: 'Cubic Splines & B-Splines (Local Support Without Wiggles)',
      depth: 'mechanism',
      summary:
        'Stitch low-degree cubics with C² smoothness, solve the tridiagonal system in O(n), and understand Cox–de Boor B-spline local control.',
      terms: ['cubic spline', 'natural spline', 'not-a-knot', 'B-spline', 'Cox-de Boor', 'local support'],
      slides: [
        {
          id: 'num-4-2-2-splines',
          title: 'Natural, Clamped & Not-a-Knot Cubic Splines',
          subtitle: 'Minimize bending energy ∫(S″(x))² dx by stitching C² piecewise cubics via an O(n) tridiagonal solve.',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Why Cubic (Degree 3)?</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    4 coefficients per segment enforce <span className="mono">S</span>, <span className="mono">S′</span>,
                    and <span className="mono">S″</span> continuity at every interior knot (the minimum degree that matches
                    human-eye curvature smoothly!). By Holladay’s theorem, the natural cubic spline minimizes total
                    bending energy <span className="mono">∫ [S″(x)]² dx</span>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">3 Standard Boundary Conditions</div>
                  <p style={{ margin: 0, fontSize: '0.83rem' }}>
                    <strong>Natural:</strong> <span className="mono">S″(x₀)=S″(x_n)=0</span> (free ends).<br />
                    <strong>Clamped:</strong> specify exact slopes <span className="mono">S′(x₀), S′(x_n)</span> (best O(h⁴) accuracy).<br />
                    <strong>Not-a-knot:</strong> force <span className="mono">S‴</span> continuous at <span className="mono">x₁, x_{'{n−1}'}</span> (SciPy/MATLAB default!).
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>B-Splines &amp; Cox–de Boor Recursion (CAD, Fonts, Animation)</div>
                <MathFormula display tex={String.raw`N_{i,p}(x) = \frac{x - t_i}{t_{i+p} - t_i} N_{i,p-1}(x) + \frac{t_{i+p+1} - x}{t_{i+p+1} - t_{i+1}} N_{i+1,p-1}(x)`} />
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.83rem' }}>
                  Unlike global interpolating splines where moving 1 data point ripples the whole curve, a degree-
                  <span className="mono">p</span> B-spline basis function <span className="mono">N_{'{i,p}'}</span> is{' '}
                  <strong>nonzero on at most p + 1 knot spans</strong> (strict local support), non-negative, and forms a
                  partition of unity (<span className="mono">Σ N_i = 1</span>) — guaranteeing the curve stays inside the
                  convex hull of its control points!
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Because each cubic spline knot only couples to its immediate left and right neighbors, the linear system
                for second derivatives <span className="mono">c_i</span> is <strong>strictly diagonally dominant and tridiagonal</strong>.
                That means Thomas’s algorithm solves it in exact <strong>O(n) time</strong> with zero pivoting needed!
              </p>
              <p>
                In CAD (NURBS), TrueType fonts, robotics trajectories, and Kolmogorov–Arnold Networks (KANs, 2024),
                <strong>B-splines</strong> evaluated via Cox–de Boor dominate because editing one control point only
                changes a tiny local patch of the curve.
              </p>
            </div>
          ),
        },
        {
          id: 'num-4-2-2-lab',
          title: 'Interactive Lab: Root-Finder Race & Runge / Chebyshev / Spline Lab',
          subtitle: 'Watch Brent beat Newton on triple roots, and slide degree n → 16 to watch equispaced polynomials explode.',
          tag: 'Interactive Lab',
          visual: <BrentRungeChebyshevLab />,
          notes: (
            <div>
              <p>
                Try both tabs:
              </p>
              <ol>
                <li>
                  In <strong>Root-Finder Race</strong>, toggle between <strong>x² − 2</strong> (simple root: Newton hits
                  10⁻¹⁵ in ~5 steps!) and <strong>(x − 1)³</strong> (triple root: Newton crawls at 2/3 linear rate while
                  Brent keeps reliable speed).
                </li>
                <li>
                  In <strong>Runge vs. Chebyshev</strong>, drag <strong>Degree n</strong> up to <strong>16</strong>: watch
                  the red equispaced curve spike violently off the chart near ±1 while both Chebyshev (blue) and Natural
                  Cubic Spline (green) hug the true curve seamlessly!
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
    {
      id: 'remez-minimax-libm',
      number: '4.2.3',
      title: 'Minimax Remez Polynomials in glibc & SLEEF libm',
      depth: 'sota',
      summary:
        'See how math libraries compute sin, exp, and log to <0.5 ULP in a handful of FMA instructions using range reduction and Chebyshev equioscillation.',
      terms: ['Remez algorithm', 'minimax polynomial', 'equioscillation', 'range reduction', 'glibc', 'SLEEF', 'CORE-MATH'],
      slides: [
        {
          id: 'num-4-2-3-remez',
          title: 'Why Taylor Polynomials Are Terrible Inside libm',
          subtitle: 'Minimax Remez polynomials distribute error evenly across the entire interval — slashing polynomial degree in half!',
          tag: 'SOTA Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EquioscillationSvg />
              <MetricChart
                title="Typical libm Pipeline for exp(x) / sin(x) (glibc, SLEEF, CORE-MATH)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: '1. Range Reduction', sublabel: 'x = k·ln(2) + r, r ∈ [−ln2/2, ln2/2] (Cody–Waite hi/lo)', value: 30, displayValue: 'Exact hi/lo split', tone: 'accent' },
                  { label: '2. Remez Minimax Poly', sublabel: 'Sollya/Remez with FP64-constrained coeffs', value: 50, displayValue: 'd ≈ 5–11 (FMA)', tone: 'ok' },
                  { label: '3. Estrin / Horner Eval', sublabel: 'Estrin tree exposes ILP for SIMD pipelines', value: 20, displayValue: '≤ 0.5 ULP target', tone: 'purple' },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                A Taylor series is infinitely greedy at a single point <span className="mono">x₀</span> (zero error there,
                terrible error at the far edge of the interval). In contrast, the <strong>Remez exchange algorithm</strong>{' '}
                (implemented in tools like <strong>Sollya</strong>, used by <span className="mono">glibc</span>,{' '}
                <span className="mono">SLEEF</span>, <span className="mono">musl</span>, and <span className="mono">CORE-MATH</span>)
                iteratively moves <span className="mono">d + 2</span> extrema until the error curve oscillates evenly between{' '}
                <span className="mono">+E*</span> and <span className="mono">−E*</span>!
              </p>
              <p>
                Even better: <strong>CORE-MATH</strong> (2022–2026) proves that correctly rounded (≤0.5 ULP exact across{' '}
                <em>every single IEEE 754 input</em>) math functions can run at nearly the same speed as traditional
                1-ULP <span className="mono">glibc</span> routines using double-double fast-path/slow-path checks (Ziv’s
                strategy)!
              </p>
            </div>
          ),
        },
        {
          id: 'num-4-2-3-check',
          title: 'Final Check: Interpolation, Splines & Minimax Design',
          subtitle: 'Confirm mastery of Chapter 4 before moving to Chapter 5 (Differentiation & Quadrature).',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="invariant" title="Chebyshev Equioscillation Theorem">
                A degree-<span className="mono">d</span> polynomial <span className="mono">p*</span> minimizes{' '}
                <span className="mono">max |f(x) − p(x)|</span> on <span className="mono">[a, b]</span> if and only if
                there exist at least <span className="mono">d + 2</span> points where the error alternates sign with equal
                maximum magnitude <span className="mono">±E*</span>.
              </Callout>
              <CheckQuestion
                prompt="Why does glibc/SLEEF approximate sin(r) on [-π/4, π/4] using a Remez minimax polynomial rather than a truncated Taylor series of the same degree?"
                options={[
                  { id: 'a', label: 'A Remez polynomial spreads error evenly across the whole interval with d+2 alternating extrema, achieving a much smaller worst-case max error (often 10×–100× smaller) for the same FMA count.' },
                  { id: 'b', label: 'Taylor series cannot converge for trigonometric functions.' },
                  { id: 'c', label: 'Remez polynomials require zero range reduction even for x = 10⁸.' },
                  { id: 'd', label: 'Remez polynomials guarantee exact integer coefficients.' },
                ]}
                correctId="a"
                explanation="Taylor series minimize error only around r = 0 and waste precision near the center while blowing up at ±π/4. Minimizing the L∞ norm via Remez equioscillation shrinks maximum error across the entire reduced interval, saving multiple FMA instructions per call."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Congratulations on completing Chapters 1–4 of <strong>Book #41 Numerical Computing</strong>! You now command
                bit-level IEEE 754 / MXFP8 / NVFP4 arithmetic, Wilkinson backward stability &amp; mixed-precision
                refinement, dense NLA stability &amp; BLAS-3/TSQR execution, and root-finding / Chebyshev / spline /
                Remez approximation.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
