import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function WilkinsonDiagramSvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Wilkinson backward error paradigm comparing exact problem f(x), computed result f_hat(x), forward error, and backward error perturbation Delta x"
    >
      <defs>
        <marker id="wkArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--text-secondary)" />
        </marker>
        <marker id="wkBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
        <marker id="wkGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Problem space */}
      <rect x="28" y="20" width="210" height="162" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="133" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
        Input / Problem Space
      </text>
      <circle cx="133" cy="82" r="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="133" y="87" textAnchor="middle" fontSize="13" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        x
      </text>
      <circle cx="133" cy="148" r="22" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="133" y="153" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        x+Δx
      </text>
      <line x1="133" y1="106" x2="133" y2="124" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#wkGreen)" />
      <text x="148" y="120" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Backward error
      </text>

      {/* Output space */}
      <rect x="502" y="20" width="210" height="162" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="607" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
        Output / Answer Space
      </text>
      <circle cx="607" cy="82" r="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="607" y="87" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        f(x)
      </text>
      <circle cx="607" cy="148" r="22" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="607" y="153" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        f̂(x)
      </text>
      <line x1="607" y1="106" x2="607" y2="124" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="620" y="120" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Forward err
      </text>

      {/* Exact f(x) */}
      <line x1="158" y1="80" x2="581" y2="80" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#wkBlue)" />
      <rect x="295" y="61" width="150" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="370" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Exact Math f(x)
      </text>

      {/* Computed f_hat(x) */}
      <line x1="158" y1="90" x2="581" y2="145" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#wkArrow)" />
      <rect x="292" y="103" width="156" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="370" y="118" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text-secondary)">
        Floating-Point Alg f̂(x)
      </text>

      {/* Exact f(x + dx) = f_hat(x) */}
      <line x1="158" y1="148" x2="581" y2="148" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#wkGreen)" />
      <rect x="275" y="154" width="190" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="370" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Exact f(x + Δx) = f̂(x)
      </text>
    </svg>
  );
}

export const conditioningAndWilkinsonTopic: Topic = {
  id: 'conditioning-and-wilkinson',
  number: '2.1',
  title: 'Conditioning, Forward vs. Backward Error & Wilkinson’s Paradigm',
  summary:
    'Separate problem sensitivity (condition number κ) from algorithm quality (backward stability), bound rounding propagation with Higham’s γ_n lemma, and diagnose ill-conditioned matrices.',
  status: 'ready',
  sections: [
    {
      id: 'forward-backward-conditioning',
      number: '2.1.1',
      title: 'Forward Error, Backward Error & Conditioning',
      depth: 'concept',
      summary:
        'Why an accurate algorithm can still output a terrible answer — and how Wilkinson reframed numerical analysis forever.',
      terms: ['forward error', 'backward error', 'condition number', 'backward stable', 'Wilkinson'],
      slides: [
        {
          id: 'num-2-1-1-primer',
          title: 'Two Distinct Causes of Numerical Error',
          subtitle: 'Always blame either the PROBLEM (conditioning) or the ALGORITHM (stability) — never confuse them.',
          tag: 'Primer',
          takeaway: 'Forward error ≈ (Problem condition number κ) × (Algorithm backward error).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Question</div>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                  Suppose LAPACK solves a linear system <span className="mono">Ax = b</span> in 64-bit precision (16
                  digits), yet your answer is wrong by <strong>6 digits</strong>! Is there a bug in LAPACK? Almost never —
                  your matrix likely has condition number <span className="mono">κ(A) ≈ 10¹⁰</span>, meaning <em>no</em>{' '}
                  FP64 algorithm could do better from rounded inputs.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Forward Error (Output Space)</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    How wrong is the answer? <span className="mono">‖f̂(x) − f(x)‖ / ‖f(x)‖</span>. Hard to compute
                    directly when the true answer <span className="mono">f(x)</span> is unknown.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Backward Error (Input Space)</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    How small a perturbation <span className="mono">Δx</span> makes our computed output the{' '}
                    <strong>exact</strong> answer to a slightly perturbed problem <span className="mono">f(x + Δx) = f̂(x)</span>?
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Condition Number κ (Problem Property)</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    Maximum factor by which the <em>mathematical problem itself</em> magnifies relative input perturbations
                    into relative output perturbations. Completely independent of computers!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Backward Stability (Algorithm Property)</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    An algorithm is <strong>backward stable</strong> if for every input <span className="mono">x</span>,
                    its floating-point result has backward error <span className="mono">‖Δx‖ / ‖x‖ = O(u)</span> — as
                    good as exact math on slightly noisy input data.
                  </p>
                </div>
              </div>
              <MathFormula display tex={String.raw`\underbrace{\frac{\|\hat{f}(x) - f(x)\|}{\|f(x)\|}}_{\text{forward error}} \;\lesssim\; \underbrace{\kappa(x)}_{\text{problem sensitivity}} \;\times\; \underbrace{\frac{\|\Delta x\|}{\|x\|}}_{\text{algorithm backward error}}`} />
            </div>
          ),
          notes: (
            <div>
              <p>
                James Hardy Wilkinson revolutionized numerical computing in the 1960s by inverting the error question.
                Instead of asking "how far is my answer from the exact answer?" (which is hopelessly tangled when the
                problem is sensitive), ask: <strong>"is my answer the exact answer to a nearby question?"</strong>
              </p>
              <p>
                If your input measurements only have 5 digits of sensor accuracy and a backward-stable algorithm delivers
                the exact solution to an input within <span className="mono">10⁻¹⁶</span> of yours, then the algorithm is
                essentially <strong>perfect</strong> — any remaining error lives entirely in the problem’s condition
                number <span className="mono">κ</span>!
              </p>
            </div>
          ),
        },
        {
          id: 'num-2-1-1-diagram',
          title: 'Wilkinson’s Backward-Error Triangle',
          subtitle: 'Exact math on a tiny Δx perturbation equals our floating-point algorithm on x.',
          tag: 'Diagram',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <WilkinsonDiagramSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Golden Rule of Significant Digits Lost">
                  If an algorithm is backward stable in precision <span className="mono">u</span> (giving{' '}
                  <span className="mono">d_prec ≈ −log₁₀ u</span> digits), solving a problem with condition number{' '}
                  <span className="mono">κ</span> loses roughly <strong>log₁₀ κ</strong> digits of forward accuracy.
                  In FP64 (16 digits), <span className="mono">κ = 10¹⁰</span> leaves only <strong>~6 reliable digits</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Trace the two routes from <span className="mono">x</span> (top left) to <span className="mono">f̂(x)</span>{' '}
                (bottom right): the dashed diagonal is what silicon actually runs. Wilkinson shows that we can replace it
                with a tiny vertical step <span className="mono">Δx</span> in input space (green arrow) followed by{' '}
                <em>exact</em> mathematics <span className="mono">f(x + Δx)</span>!
              </p>
              <p>
                Notice that the backward error of a linear system <span className="mono">Ax = b</span> is computable in
                real time <strong>without knowing the exact solution x*</strong>, using the residual{' '}
                <span className="mono">r = b − Ax̂</span>: Rigal–Gaches gives{' '}
                <span className="mono">η = ‖r‖ / (‖A‖‖x̂‖ + ‖b‖)</span>. That is the single best diagnostic to log in any
                production solver!
              </p>
            </div>
          ),
        },
        {
          id: 'num-2-1-1-worked',
          title: 'Worked Example: Computing Relative Condition Numbers by Hand',
          subtitle: 'For a differentiable scalar function f(x), κ(x) = |x · f′(x) / f(x)|.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Three Classic Scalar Condition Numbers Calculated Step-by-Step"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'General Scalar Formula (first-order Taylor)',
                  tex: String.raw`\kappa_f(x) = \lim_{\delta \to 0} \left|\frac{(f(x+\delta)-f(x))/f(x)}{\delta/x}\right| = \left|\frac{x \, f'(x)}{f(x)}\right|`,
                  note: 'A problem is well-conditioned when κ ≈ O(1) and ill-conditioned when κ ≫ 1.',
                },
                {
                  label: 'Example A — Square Root f(x) = √x',
                  tex: String.raw`f'(x) = \frac{1}{2\sqrt{x}} \implies \kappa(x) = \left|\frac{x}{2\sqrt{x}\sqrt{x}}\right| = \frac{1}{2} \quad \forall x > 0`,
                  note: 'Square root is wonderfully well-conditioned everywhere — it actually HALVES relative input error!',
                },
                {
                  label: 'Example B — Exponential f(x) = e^x',
                  tex: String.raw`f'(x) = e^x \implies \kappa(x) = \left|\frac{x e^x}{e^x}\right| = |x|`,
                  note: 'At x = 1000, a tiny 1e-16 relative change in x shifts e^x by 1000×1e-16 = 1e-13 (3 digits lost in the problem itself!).',
                },
                {
                  label: 'Example C — Subtraction f(x, y) = x − y (y fixed)',
                  tex: String.raw`\kappa_x = \left|\frac{x \cdot 1}{x - y}\right| = \frac{|x|}{|x - y|}`,
                  note: 'When x = 1.0001 and y = 1.0000, κ = 10,001 — catastrophic cancellation IS literally ill-conditioned subtraction!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the condition number formula unifies Chapter 1 and Chapter 2: catastrophic cancellation
                in <span className="mono">x − y</span> is simply an input pair where{' '}
                <span className="mono">κ = |x| / |x − y| ≫ 1</span>!
              </p>
              <p>
                Meanwhile, <span className="mono">f(x) = √x</span> has <span className="mono">κ = 1/2</span> everywhere,
                so rounding error never explodes during square roots.
              </p>
            </div>
          ),
        },
        {
          id: 'num-2-1-1-check',
          title: 'Quick Check: Separating Conditioning from Stability',
          subtitle: 'Diagnose a production solver complaint correctly.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You solve Ax = b in FP64 using a backward-stable LU solver. You measure the relative residual η = ‖b − Ax̂‖ / (‖A‖‖x̂‖ + ‖b‖) = 3e-16, yet comparing against a known reference shows forward error ‖x̂ − x*‖ / ‖x*‖ = 4e-6. What is the most likely diagnosis?"
              options={[
                { id: 'a', label: 'The problem is ill-conditioned with κ(A) ≈ 10¹⁰; the solver worked properly.' },
                { id: 'b', label: 'The LU solver has a severe stability bug and must be rewritten.' },
                { id: 'c', label: 'Machine epsilon in FP64 is 1e-6, so this is expected for any matrix.' },
                { id: 'd', label: 'The right-hand side b triggered subnormal FTZ flushing.' },
              ]}
              correctId="a"
              explanation="A tiny backward error (3e-16 ≈ O(u)) proves the solver found the exact answer to a problem perturbed by ~1e-16. The 10-order-of-magnitude gap between forward error (4e-6) and backward error (3e-16) reveals κ(A) ≈ 10¹⁰."
            />
          ),
          notes: (
            <div>
              <p>
                This diagnostic is one of the highest-leverage skills in scientific computing and ML infrastructure:
                compute the <strong>backward residual η</strong> first. If <span className="mono">η ~ O(u)</span>,
                your solver did its job — improve accuracy only by using higher precision, preconditioning, or
                reformulating the model to lower <span className="mono">κ(A)</span>.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'rounding-propagation-kappa-a',
      number: '2.1.2',
      title: 'Rounding-Error Propagation, γ_n Lemma & Matrix Conditioning',
      depth: 'mechanism',
      summary:
        'Bound chains of rounding errors cleanly with Higham’s γ_n notation, define κ₂(A) = σ_max/σ_min, and see how fast Hilbert matrices blow up.',
      terms: ['gamma_n', 'matrix condition number', 'singular value', 'Hilbert matrix', 'mixed stability'],
      slides: [
        {
          id: 'num-2-1-2-gamma',
          title: 'Higham’s γ_n Lemma: Counting Multiplied (1 + δ) Factors',
          subtitle: 'Every textbook proof in numerical linear algebra collapses into one compact inequality.',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Bounding a Product of n Rounding Perturbations"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Chain of n Rounded Operations',
                  tex: String.raw`\prod_{i=1}^{n} (1 + \delta_i)^{\rho_i} = 1 + \theta_n, \quad |\delta_i| \le u, \quad \rho_i \in \{-1, +1\}`,
                  note: 'Each multiplication or division contributes a (1 + δ_i) factor (ρ=+1) or 1/(1+δ_i) factor (ρ=−1).',
                },
                {
                  label: 'Higham’s Lemma (assuming n u < 1)',
                  tex: String.raw`|\theta_n| \le \gamma_n := \frac{nu}{1 - nu} = nu + O(n^2 u^2)`,
                  note: 'γ_n neatly absorbs ALL higher-order cross terms into a single crisp closed-form bound.',
                },
                {
                  label: 'Application to Dot Product s = xᵀy',
                  tex: String.raw`|\hat{s} - x^\top y| \le \gamma_n \sum_{i=1}^{n} |x_i| |y_i| = \gamma_n |x|^\top |y|`,
                  note: 'Note the absolute values! Even if xᵀy = 0 due to cancellation, the error bound is proportional to |x|ᵀ|y|, NOT |xᵀy|.',
                },
                {
                  label: 'Matrix Multiplication C = AB',
                  tex: String.raw`|\widehat{AB} - AB| \le \gamma_n |A||B|`,
                  note: 'Componentwise backward error bound: GEMM is backward stable relative to entry magnitudes |A||B|.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Whenever you read a LAPACK paper or Nick Higham’s <em>Accuracy and Stability of Numerical Algorithms</em>,{' '}
                <span className="mono">γ_n = nu / (1 − nu)</span> appears on almost every page. It is simply the neat
                upper bound on multiplying <span className="mono">n</span> rounding errors together.
              </p>
              <p>
                Also remember the <strong>probabilistic refinement</strong> (Higham &amp; Mary 2019): worst-case bounds
                scale linearly as <span className="mono">n u</span>, assuming every single rounding error conspires in the
                exact same sign. In practice, rounding errors behave roughly like zero-mean random walks, growing closer to{' '}
                <span className="mono">√n · u</span>!
              </p>
            </div>
          ),
        },
        {
          id: 'num-2-1-2-kappa-a',
          title: 'Matrix Condition Number κ(A) for Linear Systems Ax = b',
          subtitle: 'Geometric stretch ratio: the widest axis of the unit sphere image divided by the narrowest axis.',
          tag: 'Theorem',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MathFormula display tex={String.raw`\kappa_p(A) = \|A\|_p \|A^{-1}\|_p, \qquad \kappa_2(A) = \frac{\sigma_{\max}(A)}{\sigma_{\min}(A)} \ge 1`} />
              <MathFormula display tex={String.raw`\text{If } (A + \Delta A)\hat{x} = b + \Delta b, \;\text{ then }\; \frac{\|\hat{x} - x\|}{\|x\|} \le \frac{\kappa(A)}{1 - \kappa(A)\frac{\|\Delta A\|}{\|A\|}}\left(\frac{\|\Delta A\|}{\|A\|} + \frac{\|\Delta b\|}{\|b\|}\right)`} />
              <MetricChart
                title="Hilbert Matrix H_n (H_ij = 1/(i+j−1)) — Explosive Condition Number κ₂(H_n)"
                defaultScale="log"
                items={[
                  { label: 'n = 2', sublabel: 'Easy in FP16', value: 19.3, displayValue: '1.9 × 10¹', tone: 'ok' },
                  { label: 'n = 4', sublabel: 'Easy in FP32', value: 1.55e4, displayValue: '1.6 × 10⁴', tone: 'accent' },
                  { label: 'n = 6', sublabel: 'FP32 near limit', value: 1.50e7, displayValue: '1.5 × 10⁷', tone: 'warn' },
                  { label: 'n = 8', sublabel: 'FP32 completely broken', value: 1.53e10, displayValue: '1.5 × 10¹⁰', tone: 'danger' },
                  { label: 'n = 12', sublabel: 'FP64 completely broken!', value: 1.75e16, displayValue: '1.7 × 10¹⁶', tone: 'danger' },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                A matrix <span className="mono">A</span> maps the unit sphere to a hyper-ellipsoid whose semi-axes have
                lengths equal to the singular values <span className="mono">σ₁ ≥ σ₂ ≥ … ≥ σ_n</span>. The 2-norm condition
                number <span className="mono">κ₂(A) = σ_max / σ_min</span> measures how squashed that ellipsoid is.
              </p>
              <p>
                <strong>Warning about determinants:</strong> <span className="mono">det(A) ≈ 0</span> is a{' '}
                <em>terrible</em> indicator of ill-conditioning! For example, <span className="mono">A = 0.01 · I₁₀₀</span>{' '}
                has <span className="mono">det(A) = 10⁻²⁰⁰</span> (underflows near zero!), yet{' '}
                <span className="mono">κ₂(A) = 1</span> (perfectly conditioned!). Conversely, an upper-triangular matrix
                with 1s on the diagonal and −1s above has <span className="mono">det = 1</span> yet exponentially large{' '}
                <span className="mono">κ</span>. Always estimate <span className="mono">κ</span> via singular values or{' '}
                <span className="mono">dgecon</span>, never via <span className="mono">det(A)</span>.
              </p>
            </div>
          ),
        },
        {
          id: 'num-2-1-2-stability-types',
          title: 'Backward Stable vs. Forward Stable vs. Mixed Stability',
          subtitle: 'Subtle distinctions that matter when proving correctness of multi-stage algorithms.',
          tag: 'Taxonomy',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-strong)' }}>
                      <th style={{ padding: '0.4rem 0.5rem' }}>Property</th>
                      <th style={{ padding: '0.4rem 0.5rem' }}>Definition</th>
                      <th style={{ padding: '0.4rem 0.5rem' }}>Classic Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.5rem' }}><strong>Backward Stable</strong></td>
                      <td style={{ padding: '0.4rem 0.5rem' }} className="mono">f̂(x) = f(x + Δx), ‖Δx‖ = O(u)‖x‖</td>
                      <td style={{ padding: '0.4rem 0.5rem' }}>Householder QR, Cholesky, GE with partial pivoting (when ρ small)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.5rem' }}><strong>Mixed Forward–Backward</strong></td>
                      <td style={{ padding: '0.4rem 0.5rem' }} className="mono">f̂(x) + Δy = f(x + Δx), small Δx, Δy</td>
                      <td style={{ padding: '0.4rem 0.5rem' }}>Certain FFT variants, Krylov solvers with small residual</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.4rem 0.5rem' }}><strong>Forward Stable Only</strong></td>
                      <td style={{ padding: '0.4rem 0.5rem' }} className="mono">‖f̂(x) − f(x)‖ ≤ O(κ u)‖f(x)‖</td>
                      <td style={{ padding: '0.4rem 0.5rem' }}>Iterative refinement, rationalized quadratic (forward accuracy matches backward-stable alg)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <CheckQuestion
                prompt="Which statement about the matrix determinant det(A) and condition number κ₂(A) is TRUE?"
                options={[
                  { id: 'a', label: 'A matrix with det(A) = 1.0 is guaranteed to be well-conditioned.' },
                  { id: 'b', label: 'det(A) is unreliable for conditioning: 0.01·I₁₀₀ has det = 10⁻²⁰⁰ yet κ₂ = 1, while some det = 1 matrices have huge κ₂.' },
                  { id: 'c', label: 'For every invertible matrix, κ₂(A) = 1 / |det(A)|.' },
                  { id: 'd', label: 'κ₂(A) can be less than 1 when A is orthogonal.' },
                ]}
                correctId="b"
                explanation="Determinant scales as c^n when multiplying a matrix by c, whereas condition number κ₂(A) = σ_max/σ_min is completely scale-invariant! Never use det(A) to judge ill-conditioning."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice that <strong>backward stability implies forward stability</strong> (via{' '}
                <span className="mono">fwd ≤ κ · bwd</span>), but the converse is false. In practice, backward stability
                is the gold standard because it guarantees your solver produces physically meaningful solutions even when
                inputs carry noise.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
