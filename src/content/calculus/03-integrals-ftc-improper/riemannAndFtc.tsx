import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function DarbouxSumsSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Lower Darboux sum inscribing rectangles under a curve and Upper Darboux sum circumscribing rectangles above the curve"
    >
      {/* Left: Lower Sum */}
      <rect x="14" y="14" width="356" height="192" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="192" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Lower Sum L(f, P): Inscribed Min Heights</text>
      <line x1="56" y1="172" x2="332" y2="172" stroke="var(--text-faint)" strokeWidth="1.4" />
      {/* 4 rectangles under parabola x^2 on [0,2] */}
      {[
        { x: 66, w: 62, h: 0 },
        { x: 128, w: 62, h: 10 },
        { x: 190, w: 62, h: 32 },
        { x: 252, w: 62, h: 72 },
      ].map((r, i) => (
        <rect key={i} x={r.x} y={172 - r.h} width={r.w} height={r.h} fill="var(--accent)" opacity="0.28" stroke="var(--accent)" strokeWidth="1.4" />
      ))}
      <path d="M 66 172 Q 190 166 314 52" fill="none" stroke="var(--text)" strokeWidth="2.8" />
      <text x="192" y="192" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">L(f, P) = 1.75 (underestimate)</text>

      {/* Right: Upper Sum */}
      <rect x="390" y="14" width="356" height="192" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="568" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">Upper Sum U(f, P): Circumscribed Max Heights</text>
      <line x1="432" y1="172" x2="708" y2="172" stroke="var(--text-faint)" strokeWidth="1.4" />
      {[
        { x: 442, w: 62, h: 10 },
        { x: 504, w: 62, h: 32 },
        { x: 566, w: 62, h: 72 },
        { x: 628, w: 62, h: 120 },
      ].map((r, i) => (
        <rect key={i} x={r.x} y={172 - r.h} width={r.w} height={r.h} fill="var(--warn)" opacity="0.28" stroke="var(--warn)" strokeWidth="1.4" />
      ))}
      <path d="M 442 172 Q 566 166 690 52" fill="none" stroke="var(--text)" strokeWidth="2.8" />
      <text x="568" y="192" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">U(f, P) = 3.75 · gap U − L = 2.00</text>
    </svg>
  );
}

function FtcAccumulatorSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Fundamental Theorem of Calculus showing a thin sliver of area of width h and height f(x) added to the accumulated integral A(x)"
    >
      <rect x="14" y="12" width="732" height="181" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <line x1="60" y1="162" x2="480" y2="162" stroke="var(--text-faint)" strokeWidth="1.4" />
      {/* Shaded area A(x) */}
      <path d="M 100 162 L 100 120 C 170 50, 260 112, 330 68 L 330 162 Z" fill="var(--accent-soft)" />
      {/* Thin sliver of width h */}
      <rect x="330" y="68" width="28" height="94" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <path d="M 88 128 C 170 46, 260 114, 440 48" fill="none" stroke="var(--text)" strokeWidth="2.8" />
      <line x1="330" y1="68" x2="330" y2="162" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 3" />

      <text x="214" y="128" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">A(x) = ∫ₐˣ f(t) dt</text>
      <text x="344" y="180" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">h</text>
      <text x="100" y="180" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">a</text>
      <text x="322" y="180" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">x</text>

      {/* Right explanation box */}
      <rect x="502" y="34" width="224" height="136" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="518" y="60" fontSize="12" fontWeight="700" fill="var(--ok)">Added Sliver ≈ f(x) · h</text>
      <text x="518" y="84" fontSize="11" fill="var(--text-secondary)">ΔA = A(x+h) − A(x) ≈ f(x)·h</text>
      <text x="518" y="108" fontSize="11" fill="var(--text-secondary)">Divide by h:</text>
      <text x="518" y="130" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">ΔA / h → f(x)</text>
      <text x="518" y="152" fontSize="10.5" fill="var(--text-muted)">So A′(x) = f(x)!</text>
    </svg>
  );
}

export const riemannAndFtcTopic: Topic = {
  id: 'riemann-and-ftc',
  number: '3.1',
  title: 'Riemann Sums, Fundamental Theorem of Calculus & Quadrature',
  summary:
    'Building signed area rigorously from Darboux upper/lower sums, proving FTC I & II, mastering substitution and integration by parts, and comparing Trapezoid vs. Simpson numerical quadrature.',
  status: 'ready',
  sections: [
    {
      id: 'calc-03-riemann-darboux',
      number: '3.1.1',
      title: 'Riemann & Darboux Sums Worked by Hand',
      depth: 'concept',
      summary:
        'Why curved area cannot use a single rectangle formula, partition and supremum/infimum vocabulary, hand-worked x² integral bounds, and the Riemann–Darboux integrability criterion.',
      terms: ['Partition P', 'Mesh ||P||', 'Lower Sum L(f,P)', 'Upper Sum U(f,P)', 'Darboux Integrability'],
      slides: [
        {
          id: 'calc-03-int-primer',
          title: 'How Do You Measure Area Under a Curved Graph?',
          subtitle: 'Trap the true area between skinny rectangles that clearly under-shoot and over-shoot.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'A bounded function is Riemann integrable when the gap between its upper and lower rectangle sums can be squeezed below any ε > 0.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                  Geometry easily handles flat rectangles (<MathFormula tex="\text{width} \times \text{height}" />). How do you compute total distance traveled when velocity curves continuously like <MathFormula tex="v(t) = t^2" />, or total probability under a bell curve? Slice time into <MathFormula tex="n" /> narrow strips, trap each strip between its lowest and highest height, and shrink strip width to zero!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Partition P</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      Ordered grid cuts <MathFormula tex="a = x_0 < x_1 < \dots < x_n = b" />. Strip width is <MathFormula tex="\Delta x_i = x_i - x_{i-1}" />.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">mᵢ and Mᵢ (inf / sup)</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      On strip <MathFormula tex="i" />, <MathFormula tex="m_i = \inf f" /> (floor height) and <MathFormula tex="M_i = \sup f" /> (ceiling height).
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Lower &amp; Upper Sums</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      <MathFormula tex="L(f,P) = \sum m_i \Delta x_i" />
                      <br />
                      <MathFormula tex="U(f,P) = \sum M_i \Delta x_i" />
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <MathFormula tex="L(f, P) \;\le\; \int_a^b f(x)\,dx \;\le\; U(f, P) \qquad \text{with } \sup_P L(f,P) = \inf_P U(f,P)" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    <strong>Signed area note:</strong> Where <MathFormula tex="f(x) &lt; 0" />, rectangles hang <em>below</em> the x-axis and contribute negative area.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly <strong>Darboux sums</strong> reuse Chapter 1&apos;s <MathFormula tex="\inf" /> and <MathFormula tex="\sup" />! Instead of worrying about which sample point <MathFormula tex="x_i^*" /> to pick inside each strip (as in general Riemann sums), Darboux always takes the absolute worst-case floor <MathFormula tex="m_i" /> and ceiling <MathFormula tex="M_i" />.
              </p>
              <p>
                When the gap <MathFormula tex="U(f, P) - L(f, P)" /> can be made smaller than any <MathFormula tex="\varepsilon &gt; 0" />, <em>every</em> Riemann sum (left, right, midpoint, random!) gets squeezed to the exact same unique limit <MathFormula tex="\int_a^b f(x)\,dx" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-darboux-svg',
          title: 'Visualizing the Squeeze: Lower vs. Upper Darboux Sums',
          subtitle: 'Refining the partition always pushes L upward and pulls U downward.',
          tag: 'Visual Mental Model',
          visual: <DarbouxSumsSvg />,
          notes: (
            <div>
              <p>
                Compare the blue bars on the left with the amber bars on the right for <MathFormula tex="f(x) = x^2" /> on <MathFormula tex="[0, 2]" /> split into 4 equal strips (<MathFormula tex="\Delta x = 0.5" />). Because <MathFormula tex="x^2" /> is strictly increasing on <MathFormula tex="[0, 2]" />, the floor <MathFormula tex="m_i" /> is always at the left edge and the ceiling <MathFormula tex="M_i" /> is always at the right edge!
              </p>
              <p>
                Here the gap <MathFormula tex="U - L = 3.75 - 1.75 = 2.00" /> telescopes neatly to <MathFormula tex="\Delta x \cdot (f(b) - f(a)) = 0.5 \times (4 - 0) = 2.00" />. Double the strips and the gap cuts cleanly in half!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-riemann-worked',
          title: 'Worked by Hand: Exact Integral of x² on [0, 2]',
          subtitle: 'Compute L(f, P₄), U(f, P₄), and take n → ∞ to lock onto 8/3.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Computing ∫₀² x² dx Directly from Darboux Sums"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Slice [0, 2] into n = 4 strips (Δx = 0.5)',
                  tex: 'x_0=0,\\ x_1=0.5,\\ x_2=1.0,\\ x_3=1.5,\\ x_4=2.0',
                  note: 'Heights f(xᵢ) = xᵢ² are 0, 0.25, 1.0, 2.25, 4.0.',
                },
                {
                  label: 'Evaluate Lower and Upper sums for n = 4',
                  tex: 'L_4 = 0.5(0 + 0.25 + 1 + 2.25) = 1.75, \\qquad U_4 = 0.5(0.25 + 1 + 2.25 + 4) = 3.75',
                  note: 'True area sits guaranteed inside [1.75, 3.75]. Note their average (trapezoid!) is 2.75.',
                },
                {
                  label: 'Generalize to any n with Δx = 2/n',
                  tex: 'U_n = \\sum_{i=1}^{n} \\left(\\frac{2i}{n}\\right)^2 \\frac{2}{n} = \\frac{8}{n^3} \\sum_{i=1}^{n} i^2 = \\frac{8}{n^3} \\cdot \\frac{n(n+1)(2n+1)}{6}',
                  note: 'And the gap telescopes cleanly: Uₙ − Lₙ = (2/n)(f(2) − f(0)) = 8/n → 0!',
                },
                {
                  label: 'Take the limit n → ∞',
                  tex: '\\lim_{n\\to\\infty} U_n = \\frac{8}{6} \\cdot 2 = \\frac{8}{3} \\approx 2.6667',
                  note: 'Exact! Yet doing sums by hand for every function would be painful — FTC rescues us next.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the monotonicity trick works: for <em>any</em> increasing bounded function on <MathFormula tex="[a, b]" />, the error gap satisfies <MathFormula tex="U_n - L_n = \frac{b-a}{n}(f(b) - f(a)) \to 0" />, proving immediately that every monotone function is Riemann integrable — even one with jumps!
              </p>
              <p>
                By contrast, the classic <strong>Dirichlet function</strong> (<MathFormula tex="1" /> on rationals, <MathFormula tex="0" /> on irrationals) has <MathFormula tex="L = 0" /> and <MathFormula tex="U = 1" /> for <em>every</em> partition, so it is NOT Riemann integrable (motivating Lebesgue integration in Probability/Measure Theory).
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-integrability-check',
          title: 'Which Functions Are Integrable? & Retrieval Check',
          subtitle: 'Continuity (via Heine–Cantor uniform continuity!) and monotonicity both guarantee integrability.',
          tag: 'Criterion & Check',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Darboux Integrability Criterion</div>
                  <MathFormula tex="\forall\,\varepsilon > 0,\ \exists\,P:\ U(f,P) - L(f,P) < \varepsilon" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <strong>Key guarantee:</strong> Every continuous function on <MathFormula tex="[a, b]" />, every monotone function, and every bounded function with finitely many jump discontinuities is Riemann integrable.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Why Uniform Continuity Matters</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Pick <MathFormula tex="\delta" /> so <MathFormula tex="|x - y| &lt; \delta \implies |f(x) - f(y)| &lt; \frac{\varepsilon}{b-a}" />. Choosing any grid with mesh <MathFormula tex="\|P\| &lt; \delta" /> makes <MathFormula tex="M_i - m_i &lt; \frac{\varepsilon}{b-a}" /> on every strip simultaneously, so <MathFormula tex="U - L &lt; \varepsilon" />!
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="Which bounded function on [0, 1] is NOT Riemann integrable?"
                options={[
                  { id: 'a', label: 'Dirichlet function: f(x) = 1 if x ∈ ℚ, else 0', detail: 'Every non-empty subinterval contains both rationals and irrationals.' },
                  { id: 'b', label: 'Step function: f(x) = 0 for x < 0.5, and 1 for x ≥ 0.5', detail: 'Has one jump discontinuity at 0.5.' },
                  { id: 'c', label: 'f(x) = x² on [0, 1]', detail: 'Continuous on compact [0, 1].' },
                  { id: 'd', label: 'f(x) = sin(1/x) for x > 0, and f(0) = 0', detail: 'Bounded with just one discontinuity at x = 0.' },
                ]}
                correctId="a"
                explanation="Because both ℚ and ℝ\ℚ are dense in every subinterval [xᵢ₋₁, xᵢ], the Dirichlet function always has mᵢ = 0 and Mᵢ = 1, giving L(f, P) = 0 and U(f, P) = 1 forever — the gap can never shrink below 1. Options (b) and (d) are bounded with only one discontinuity, so both remain Riemann integrable."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Fun fact to tie back to Chapter 1: <strong>Lebesgue&apos;s criterion</strong> generalizes this completely — a bounded function on <MathFormula tex="[a, b]" /> is Riemann integrable if and only if its set of discontinuities has <em>measure zero</em> (loosely, can be covered by tiny intervals of arbitrarily small total length).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'calc-03-ftc-techniques',
      number: '3.1.2',
      title: 'FTC I & II, Substitution, IBP & Quadrature',
      depth: 'mechanism',
      summary:
        'Why differentiation and integration undo each other, u-substitution and integration by parts as inverse chain/product rules, and Trapezoid vs. Simpson error rates.',
      terms: ['FTC Part I', 'FTC Part II', 'u-Substitution', 'Integration by Parts', 'Simpson’s Rule'],
      slides: [
        {
          id: 'calc-03-ftc-visual',
          title: 'The Fundamental Theorem of Calculus (The Big Unification)',
          subtitle: 'Adding one skinny sliver of area f(x)·h explains why derivatives and integrals are exact inverses.',
          tag: 'Motivation & Visual',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <FtcAccumulatorSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>FTC Part I (Derivative of Area)</div>
                  <MathFormula tex="\frac{d}{dx} \int_a^x f(t)\,dt = f(x)" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Holds whenever <MathFormula tex="f" /> is continuous at <MathFormula tex="x" />. Tells us every continuous function has an antiderivative!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>FTC Part II (Evaluation Shortcut)</div>
                  <MathFormula tex="\int_a^b f(x)\,dx = F(b) - F(a)" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Where <MathFormula tex="F'(x) = f(x)" />. Turns infinitely many rectangles into two endpoint lookups! Check: <MathFormula tex="[x^3/3]_0^2 = 8/3" />.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Pause and appreciate what FTC II just did to our previous slide: instead of computing <MathFormula tex="\sum i^2" /> and taking <MathFormula tex="n \to \infty" />, we simply find <MathFormula tex="F(x) = x^3/3" /> (since <MathFormula tex="F'(x) = x^2" />) and subtract <MathFormula tex="F(2) - F(0) = 8/3 - 0 = 8/3" />.
              </p>
              <p>
                Also remember the <strong>Leibniz Integral Rule</strong> extension of FTC I when the upper limit is a function <MathFormula tex="g(x)" />: by the Chain Rule, <MathFormula tex="\frac{d}{dx}\int_a^{g(x)} f(t)\,dt = f(g(x)) \cdot g'(x)" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-sub-ibp',
          title: 'Worked by Hand: u-Substitution & Integration by Parts',
          subtitle: 'Reversing the Chain Rule and Product Rule turns messy integrals into one-line evaluations.',
          tag: 'Worked Examples',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="u-Sub (Inverse Chain Rule): ∫₀¹ 2x e^(x²) dx"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Spot inner function and its derivative',
                      tex: 'u = x^2 \\implies du = 2x\\,dx',
                      note: 'Also convert integration bounds: x=0 → u=0, x=1 → u=1.',
                    },
                    {
                      label: 'Rewrite entirely in terms of u',
                      tex: '\\int_0^1 e^u\\,du = \\big[e^u\\big]_0^1',
                      note: 'Changing limits avoids substituting back later!',
                    },
                    {
                      label: 'Evaluate endpoints via FTC II',
                      tex: 'e^1 - e^0 = e - 1 \\approx 1.71828',
                      note: 'Sanity check: d/dx (e^(x²)) = 2x e^(x²). Exact match!',
                    },
                  ]}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="IBP (Inverse Product Rule): ∫₀¹ x eˣ dx"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Recall ∫ u dv = uv − ∫ v du',
                      tex: 'u = x \\ (du = dx), \\qquad dv = e^x\\,dx \\ (v = e^x)',
                      note: 'Pick u to simplify when differentiated (LIATE: Logs, Inverse trig, Algebraic, Trig, Exp).',
                    },
                    {
                      label: 'Apply the integration by parts formula',
                      tex: '\\big[x e^x\\big]_0^1 - \\int_0^1 e^x\\,dx',
                      note: 'Notice the new integral is strictly simpler than the original!',
                    },
                    {
                      label: 'Evaluate both pieces',
                      tex: '(1\\cdot e - 0) - (e - 1) = 1',
                      note: 'Clean result: exact area equals 1!',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Two golden rules prevent 90% of integration mistakes: (1) whenever you use <strong>u-substitution</strong> on a definite integral, immediately update the lower and upper limits to <MathFormula tex="u" />-values so you never accidentally plug <MathFormula tex="x" />-bounds into a <MathFormula tex="u" />-expression; (2) for <strong>integration by parts</strong>, pick <MathFormula tex="u" /> in <strong>LIATE</strong> priority so differentiating kills the stubborn factor.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-quadrature-check',
          title: 'Numeric Quadrature (When No Closed Form Exists) & Check',
          subtitle: 'Many vital integrals like e^(−x²) have no elementary antiderivative — quadrature rules approximate them fast.',
          tag: 'Numerical Methods',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">Left / Right Riemann</div>
                  <MathFormula tex="\text{Error} = O(h) = O(1/n)" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    10× more strips → only 10× more accuracy. Flat tops miss linear slope.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Midpoint &amp; Trapezoid</div>
                  <MathFormula tex="\text{Error} = O(h^2) = O(1/n^2)" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    10× more strips → 100× more accuracy! Note Midpoint error is half Trapezoid&apos;s.
                  </div>
                </div>
                <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Simpson&apos;s 1/3 Rule</div>
                  <MathFormula tex="\text{Error} = O(h^4) = O(1/n^4)" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Fits parabolas across pairs of strips (weights 1, 4, 2, 4, …, 1). Exact for all cubics!
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="Applying FTC Part I and the Chain Rule, what is d/dx [ ∫₀^(x²) cos(t) dt ]?"
                options={[
                  { id: 'a', label: 'cos(x²)', detail: 'Just substitute the upper limit x² for t.' },
                  { id: 'b', label: 'sin(x²)', detail: 'Integrate cos(t) first.' },
                  { id: 'c', label: '−2x sin(x²)', detail: 'Differentiate cos(x²).' },
                  { id: 'd', label: '2x cos(x²)', detail: 'f(g(x)) · g′(x) = cos(x²) · d/dx(x²) = 2x cos(x²).' },
                ]}
                correctId="d"
                explanation="Let A(u) = ∫₀^u cos(t) dt, so A′(u) = cos(u) by FTC Part I. We want d/dx A(x²), which by the Chain Rule is A′(x²) · (2x) = 2x cos(x²). Quick sanity check: ∫₀^(x²) cos(t) dt = sin(x²), whose derivative is indeed 2x cos(x²)."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the huge jump in efficiency for smooth curves: going from <MathFormula tex="n = 10" /> to <MathFormula tex="n = 100" /> cuts Left Riemann error by <MathFormula tex="10\times" />, Trapezoid error by <MathFormula tex="100\times" />, and <strong>Simpson&apos;s rule error by <MathFormula tex="10{,}000\times" /></strong>! In production libraries like SciPy&apos;s <code>quad</code> (QUADPACK), adaptive <strong>Gauss–Kronrod quadrature</strong> concentrates strips only where the curve bends sharply.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
