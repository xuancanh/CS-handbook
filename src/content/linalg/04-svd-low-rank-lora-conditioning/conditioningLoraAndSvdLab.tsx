import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SvdLowRankConditionLab } from './labs/SvdLowRankConditionLab';

function ConditionEllipsoidSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Condition number kappa_2 equals sigma_1 over sigma_r showing how a tiny perturbation delta b along the squashed singular direction u_r explodes by 1 over sigma_r when solving Ax = b"
    >
      <defs>
        <marker id="cond-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="cond-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="cond-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Codomain b + delta b */}
      <rect x="12" y="10" width="382" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        1. Codomain: Squashed Ellipse (σ₁ = 100, σ₂ = 0.01)
      </text>
      <text x="28" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        b = 100 u₁ (along major axis) + tiny noise δb = 0.01 u₂ (0.01%!)
      </text>

      <line x1="42" y1="126" x2="366" y2="126" stroke="var(--border)" strokeWidth="1" />
      <line x1="168" y1="68" x2="168" y2="180" stroke="var(--border)" strokeWidth="1" />
      <ellipse cx="168" cy="126" rx="136" ry="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <line x1="168" y1="126" x2="300" y2="126" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#cond-arr-ok)" />
      <text x="242" y="113" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        b = 100 u₁
      </text>
      <line x1="304" y1="126" x2="304" y2="108" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#cond-arr-danger)" />
      <text x="312" y="104" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        δb = 0.01 u₂
      </text>

      <rect x="28" y="170" width="350" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="203" y="187" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Relative input noise: ‖δb‖₂ / ‖b‖₂ = 0.01 / 100 = 10⁻⁴ (0.01%)
      </text>

      {/* Middle Arrow A^-1 */}
      <line x1="398" y1="109" x2="424" y2="109" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#cond-arr-acc)" />
      <text x="411" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A⁻¹
      </text>

      {/* Right: Domain x + delta x */}
      <rect x="428" y="10" width="380" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="444" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        2. Solution: x = A⁻¹(b + δb) = v₁ + (0.01/0.01)v₂
      </text>
      <text x="444" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Dividing by tiny σ₂ = 0.01 amplifies δb by κ₂(A) = 10,000×!
      </text>

      <line x1="468" y1="146" x2="660" y2="146" stroke="var(--border)" strokeWidth="1" />
      <line x1="538" y1="68" x2="538" y2="164" stroke="var(--border)" strokeWidth="1" />
      <circle cx="538" cy="146" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="538" y1="146" x2="606" y2="146" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#cond-arr-ok)" />
      <text x="614" y="150" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x = 1.0 v₁
      </text>
      <line x1="608" y1="146" x2="608" y2="74" stroke="var(--danger)" strokeWidth="2.5" markerEnd="url(#cond-arr-danger)" />
      <text x="616" y="84" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        δx = 1.0 v₂ (100% error!)
      </text>

      <rect x="444" y="170" width="348" height="26" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="618" y="187" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ‖δx‖₂ / ‖x‖₂ = κ₂(A) · (‖δb‖₂ / ‖b‖₂) = 10⁴ · 10⁻⁴ = 100%
      </text>
    </svg>
  );
}

export const conditioningLoraAndSvdLabTopic: Topic = {
  id: 'conditioning-lora-and-svd-lab',
  number: '6.2',
  title: 'Conditioning, Numerical Stability, LoRA & Low-Rank AI Systems',
  summary:
    'Quantify floating-point sensitivity via the spectral condition number κ₂(A) = σ₁/σᵣ, examine Golub–Kahan bidiagonalization and Tikhonov regularization, analyze Low-Rank Adaptation (LoRA) and DeepSeek Multi-Head Latent Attention (MLA), and explore SvdLowRankConditionLab.',
  status: 'ready',
  sections: [
    {
      id: 'conditioning-and-numerical-svd',
      number: '6.2.1',
      title: 'Condition Number κ₂(A), Perturbation Amplification & Numerical SVD',
      depth: 'internals',
      summary:
        'Connect κ₂(A) = σ₁/σᵣ to IEEE 754 floating-point digit loss, explain why forming AᵀA squares conditioning in Ordinary Least Squares (OLS), and inspect Golub–Kahan SVD and regularization.',
      prerequisites: ['Section 6.1.2 (Eckart–Young–Mirsky & Pseudoinverse)'],
      terms: [
        'Condition Number',
        'Ill-Conditioned Matrix',
        'Truncated SVD',
        'Tikhonov Regularization',
        'Golub–Kahan Bidiagonalization',
        'Randomized SVD',
      ],
      slides: [
        {
          id: 'condition-number-perturbation-amplification',
          title: 'Condition Number κ₂(A) = σ₁ / σᵣ: How Tiny Noise Explodes',
          subtitle:
            'Why floating-point accuracy in IEEE 754 64-bit Floating-Point (FP64) and Brain Floating-Point 16 (BF16) depends on singular value ratios, not determinants',
          tag: 'Internals · Conditioning',
          fragments: 3,
          takeaway:
            'The spectral condition number κ₂(A) = σ₁/σᵣ bounds relative error amplification in Ax = b, costs ≈ log₁₀ κ₂(A) decimal digits of precision, and squares to κ₂(A)² when forming AᵀA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConditionEllipsoidSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Perturbation Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For invertible <MathFormula tex="A" />, solving <MathFormula tex="A(x + \delta x) = b + \delta b" />{' '}
                      satisfies <MathFormula tex="\frac{\|\delta x\|_2}{\|x\|_2} \le \kappa_2(A)\,\frac{\|\delta b\|_2}{\|b\|_2}" />{' '}
                      with <MathFormula tex="\kappa_2(A) = \|A\|_2 \|A^{-1}\|_2 = \frac{\sigma_1}{\sigma_n}" /> (equality
                      when <MathFormula tex="b \parallel u_1" /> and <MathFormula tex="\delta b \parallel u_n" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. IEEE 754 Digit Loss
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Machine epsilon is <MathFormula tex="\approx 2.2 \times 10^{-16}" /> (~16 decimal digits) in{' '}
                      <strong>FP64</strong> and <MathFormula tex="\approx 7.8 \times 10^{-3}" /> (~2.1 digits) in{' '}
                      <strong>BF16</strong>. Backward-stable solvers lose{' '}
                      <MathFormula tex="\approx \log_{10} \kappa_2(A)" /> digits—so <MathFormula tex="\kappa_2 = 10^8" />{' '}
                      leaves 8 digits in FP64, and 0 in BF16!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      3. Normal-Equations <MathFormula tex="\kappa^2" /> Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In Ordinary Least Squares (OLS), solving <MathFormula tex="A^T A x = A^T b" /> squares the
                      singular values: <MathFormula tex="\kappa_2(A^T A) = \kappa_2(A)^2" />. Orthogonal{' '}
                      <strong>Householder QR</strong> (Orthogonal–Upper-Triangular factorization) and{' '}
                      <strong>SVD</strong> keep conditioning linear at <MathFormula tex="\kappa_2(A)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the diagram above left to right to see conditioning geometrically: when <MathFormula tex="A" />{' '}
                squashes the unit circle into a razor-thin ellipse (<MathFormula tex="\sigma_1 = 100, \sigma_2 = 0.01" />),
                tiny <MathFormula tex="0.01\%" /> noise pointing along the squashed axis <MathFormula tex="u_2" /> gets
                divided by <MathFormula tex="0.01" /> during <MathFormula tex="A^{-1}" />, exploding into{' '}
                <MathFormula tex="100\%" /> relative solution error!
              </p>
              <p>
                A perennial trap in linear algebra is using the <strong>determinant</strong>{' '}
                <MathFormula tex="\det(A)" /> to judge near-singularity:
              </p>
              <ul>
                <li>
                  The matrix <MathFormula tex="0.1 I_{100}" /> has <MathFormula tex="\det = 10^{-100}" /> (tiny!), yet it
                  is <em>perfectly conditioned</em> with <MathFormula tex="\kappa_2 = 1" />.
                </li>
                <li>
                  Conversely, an upper-triangular matrix with <MathFormula tex="1" /> on the diagonal and{' '}
                  <MathFormula tex="-2" /> above it has <MathFormula tex="\det = 1" />, yet{' '}
                  <MathFormula tex="\kappa_2" /> grows exponentially as <MathFormula tex="2^n" />!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Orthogonal Matrices Have Ideal Conditioning κ₂(Q) = 1">
                Every orthogonal matrix <MathFormula tex="Q" /> has <MathFormula tex="\sigma_1 = \dots = \sigma_n = 1" />,
                so <MathFormula tex="\kappa_2(Q) = 1" /> (the minimum possible!). Multiplying by <MathFormula tex="Q" />{' '}
                never amplifies roundoff noise—which is why Householder QR and SVD are the gold standards of numerical
                linear algebra.
              </Callout>
            </>
          ),
          terms: ['Condition Number', 'Ill-Conditioned Matrix'],
          references: [
            {
              label: 'Accuracy and Stability of Numerical Algorithms (2nd ed., Ch. 7 & Ch. 20)',
              authors: 'Higham, N. J.',
              venue: 'SIAM',
              year: 2002,
            },
            {
              label: 'Numerical Linear Algebra (Lecture 12: Conditioning and Condition Numbers)',
              authors: 'Trefethen, L. N. & Bau, D. III',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'numerical-svd-internals-and-regularization',
          title: 'Numerical SVD Internals: Golub–Kahan Bidiagonalization & Regularization',
          subtitle:
            'How Linear Algebra PACKage (LAPACK) computes SVD in O(mn²) Floating-Point Operations (FLOPs), randomized top-k SVD in O(mnk), and how Truncated SVD / Tikhonov tame small σᵢ',
          tag: 'Internals · Solvers & Regularization',
          fragments: 0,
          takeaway:
            'Production SVD uses Householder bidiagonalization plus implicit QR shifts in O(mn²) FLOPs (or O(mnk) via randomized sketching), while Truncated SVD and Tikhonov filter σᵢ⁻¹ blow-up.',
          visual: (
            <CodeWalkthrough
              title="Stabilizing Ill-Conditioned Solves: Truncated SVD vs. Tikhonov Damping vs. Randomized SVD"
              filename="svd_conditioning.py"
              language="python"
              code={`import numpy as np

# 1. Exact Thin SVD via LAPACK (Golub-Kahan Householder bidiagonalization + QR, O(mn^2))
U, S, Vt = np.linalg.svd(A, full_matrices=False)
kappa_2 = S[0] / S[-1]

# 2. Truncated SVD Pseudoinverse (hard cutoff rcond drops noise-dominated directions)
rcond = np.finfo(A.dtype).eps * max(A.shape)
inv_S_trunc = np.where(S > rcond * S[0], 1.0 / S, 0.0)
x_tsvd = Vt.T @ (inv_S_trunc * (U.T @ b))

# 3. Tikhonov / Ridge Regularization (smooth filter: sigma / (sigma^2 + lam))
lam = 1e-3
filter_factors = S / (S**2 + lam)
x_ridge = Vt.T @ (filter_factors * (U.T @ b))

# 4. Randomized Top-k SVD (Halko-Martinsson-Tropp, O(mnk) for massive matrices):
Omega = np.random.standard_normal((A.shape[1], k + 8))
Q, _ = np.linalg.qr(A @ Omega, mode="reduced")  # sketch range C(A)
U_b, S_k, Vt_k = np.linalg.svd(Q.T @ A, full_matrices=False)
U_k = Q @ U_b`}
              steps={[
                {
                  title: '1. Golub–Kahan Bidiagonalization + Implicit QR (Never Form AᵀA)',
                  lines: [4, 5],
                  tag: 'LAPACK O(mn²)',
                  explanation:
                    'LAPACK (dgesdd / dgesvd) applies left and right Householder reflections to reduce A to a bidiagonal matrix B in O(mn²) FLOPs (for m ≥ n), then runs implicit zero-shift QR iterations on B to isolate singular values down to machine precision without ever forming AᵀA.',
                },
                {
                  title: '2. Truncated SVD (Hard Spectral Cutoff)',
                  lines: [8, 9, 10],
                  tag: 'np.linalg.pinv',
                  explanation:
                    'Dividing by tiny σᵢ below rcond · σ₁ turns floating-point roundoff into massive solution spikes. Setting 1/σᵢ → 0 below the threshold implements np.linalg.pinv(A, rcond=...) and clips the nullspace noise.',
                },
                {
                  title: '3. Tikhonov (Ridge) Spectral Damping',
                  lines: [13, 14, 15],
                  tag: 'Smooth Filter',
                  explanation:
                    'Adding λ‖x‖₂² to ‖Ax − b‖₂² yields x_ridge = (AᵀA + λI)⁻¹Aᵀb, which in SVD coordinates replaces 1/σᵢ with σᵢ/(σᵢ² + λ). When σᵢ ≫ √λ the factor is ≈ 1/σᵢ; when σᵢ ≪ √λ it smoothly vanishes as σᵢ/λ → 0!',
                },
                {
                  title: '4. Randomized Top-k SVD in O(mnk)',
                  lines: [18, 19, 20, 21],
                  tag: 'Large-Scale AI',
                  explanation:
                    'For million-row matrices where only top-k singular vectors are needed, multiplying A by a thin Gaussian sketch Ω finds an approximate column-space basis Q via QR, then runs SVD on the tiny (k+8) × n projection QᵀA—cutting cost from O(mn²) to O(mnk) and maximizing GPU cache locality!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four highlighted stages in <code>svd_conditioning.py</code> to see how production
                libraries compute and stabilize the SVD without squaring <MathFormula tex="A" />:
              </p>
              <ol>
                <li>
                  <strong>Golub–Kahan SVD (lines 4–5):</strong> Rather than forming <MathFormula tex="A^T A" /> (which
                  squares <MathFormula tex="\kappa_2" />), LAPACK uses alternating left/right Householder reflections to
                  make <MathFormula tex="A" /> bidiagonal (only diagonal and first superdiagonal nonzero), then runs
                  implicit QR shifts directly on that compact band in <MathFormula tex="O(mn^2)" /> FLOPs.
                </li>
                <li>
                  <strong>Truncated SVD (lines 8–10):</strong> Any singular value below{' '}
                  <MathFormula tex="\text{rcond}\cdot \sigma_1" /> is treated as numerical zero so dividing by tiny noise
                  does not blow up the solution—exact behavior of <code>np.linalg.pinv</code>.
                </li>
                <li>
                  <strong>Tikhonov / Ridge smooth filter (lines 13–15):</strong> Minimizing{' '}
                  <MathFormula tex="\|Ax - b\|_2^2 + \lambda \|x\|_2^2" /> acts directly on each singular mode:
                </li>
              </ol>
              <MathFormula
                tex="x_{\lambda} = \sum_{i=1}^{r} \frac{\sigma_i^2}{\sigma_i^2 + \lambda} \cdot \frac{u_i^T b}{\sigma_i}\, v_i."
                display
              />
              <p>
                The shrinkage factor <MathFormula tex="f_i = \frac{\sigma_i^2}{\sigma_i^2 + \lambda} \in (0, 1)" /> leaves
                strong signal directions (<MathFormula tex="\sigma_i^2 \gg \lambda" />) nearly untouched while smoothly
                damping weak, ill-conditioned directions (<MathFormula tex="\sigma_i^2 \ll \lambda" />).
              </p>
              <p>
                <strong>Randomized SVD (lines 18–21):</strong> When <MathFormula tex="m, n" /> hit millions and you only
                need the top <MathFormula tex="k" /> components, sketching <MathFormula tex="A\Omega" /> with a narrow
                random Gaussian matrix captures the column space in <MathFormula tex="O(mnk)" /> FLOPs and replaces one
                giant SVD with a tiny <MathFormula tex="(k+8)\times n" /> decomposition!
              </p>
              <Callout kind="research" title="Power Iteration Boost in Randomized SVD">
                When singular values decay slowly, Halko, Martinsson &amp; Tropp (2011) perform <MathFormula tex="q = 1" />{' '}
                or <MathFormula tex="2" /> subspace power iterations <MathFormula tex="(A A^T)^q A \Omega" /> with QR
                re-orthogonalization between steps—raising the effective singular gap from{' '}
                <MathFormula tex="\sigma_{k+1}/\sigma_k" /> to <MathFormula tex="(\sigma_{k+1}/\sigma_k)^{2q+1}" />.
              </Callout>
            </>
          ),
          terms: [
            'Truncated SVD',
            'Tikhonov Regularization',
            'Golub–Kahan Bidiagonalization',
            'Randomized SVD',
          ],
          references: [
            {
              label: 'Calculating the Singular Values and Pseudo-Inverse of a Matrix',
              authors: 'Golub, G. H. & Kahan, W.',
              venue: 'Journal of the Society for Industrial and Applied Mathematics, Series B: Numerical Analysis, 2(2), pp. 205–224',
              year: 1965,
            },
            {
              label: 'Finding Structure with Randomness: Probabilistic Algorithms for Constructing Approximate Matrix Decompositions',
              authors: 'Halko, N., Martinsson, P. G., & Tropp, J. A.',
              venue: 'SIAM Review, 53(2), pp. 217–288',
              year: 2011,
            },
          ],
        },
        {
          id: 'check-conditioning-and-regularization',
          title: 'Diagnostic Check: Condition Number, Digit Loss & Normal-Equations Squaring',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Normal equations square κ₂(A) into κ₂(AᵀA) = κ₂(A)², doubling decimal digits lost; orthogonal QR or SVD keeps κ₂ linear and Tikhonov damps small σᵢ.',
          visual: (
            <CheckQuestion
              scenario="A full-column-rank design matrix A ∈ ℝ^{1000×20} has σ₁ = 10³ and σ₂₀ = 10⁻²."
              prompt="What are κ₂(A) and κ₂(AᵀA), and roughly how many decimal digits are lost if you solve least squares via normal equations AᵀAx = Aᵀb in IEEE 754 FP64 (~16 digits)?"
              options={[
                {
                  id: 'a',
                  label: 'κ₂(A) = 10⁵ and κ₂(AᵀA) = 10¹⁰, losing ~10 digits (leaving only ~6 digits vs. ~11 with QR/SVD)',
                  detail: 'κ₂(A) = 10³ / 10⁻² = 10⁵; forming AᵀA squares it to 10¹⁰, losing log₁₀(10¹⁰) = 10 digits.',
                },
                {
                  id: 'b',
                  label: 'κ₂(A) = 10⁵ and κ₂(AᵀA) = 10⁵, losing ~5 digits regardless of solver',
                  detail: 'Multiplying Aᵀ by A preserves singular values and condition number.',
                },
                {
                  id: 'c',
                  label: 'κ₂(A) = 10 and κ₂(AᵀA) = 100, losing at most 2 digits',
                  detail: 'Condition number sums or divides log-exponents instead of ratios.',
                },
                {
                  id: 'd',
                  label: 'κ₂(A) = 10⁵ and κ₂(AᵀA) = 10²·⁵, so normal equations actually improve conditioning',
                  detail: 'Taking AᵀA averages out noise and shrinks conditioning by √κ₂(A).',
                },
              ]}
              correctId="a"
              explanation="The spectral condition number is κ₂(A) = σ₁ / σ₂₀ = 10³ / 10⁻² = 10⁵. When you materialize AᵀA, its eigenvalues are σᵢ², so κ₂(AᵀA) = σ₁² / σ₂₀² = (10⁵)² = 10¹⁰! In IEEE 754 FP64 (~16 decimal digits), solving via normal equations loses log₁₀(10¹⁰) = 10 digits (leaving only ~6 digits of accuracy), whereas Householder QR or SVD solves directly with κ₂(A) = 10⁵ and loses only ~5 digits."
            />
          ),
          notes: (
            <>
              <p>
                Step through the digit-loss math behind <strong>Option A</strong>:
              </p>
              <ul>
                <li>
                  <strong>Direct solver (QR / SVD):</strong> <MathFormula tex="\kappa_2(A) = 10^3 / 10^{-2} = 10^5" />,
                  so FP64 (~16 digits) loses <MathFormula tex="\log_{10}(10^5) = 5" /> digits and retains ~11 accurate
                  digits.
                </li>
                <li>
                  <strong>Normal equations (<MathFormula tex="A^T A" />):</strong> Forming <MathFormula tex="A^T A" />{' '}
                  squares every singular value, jumping to <MathFormula tex="\kappa_2(A^T A) = (10^5)^2 = 10^{10}" />—losing
                  10 digits and leaving only ~6 digits!
                </li>
                <li>
                  <strong>Cliff at <MathFormula tex="\kappa_2(A) = 10^8" />:</strong> Orthogonal QR or SVD still keeps ~8
                  valid digits in FP64, whereas forming <MathFormula tex="A^T A" /> hits{' '}
                  <MathFormula tex="\kappa_2(A^T A) = 10^{16}" /> and destroys <strong>every single digit</strong>!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'lora-mla-sota-and-lab',
      number: '6.2.2',
      title: 'Low-Rank Adaptation (LoRA), DeepSeek MLA & Interactive SVD/Conditioning Lab',
      depth: 'sota',
      summary:
        'Connect low-rank factorization to Low-Rank Adaptation (LoRA), DeepSeek Multi-Head Latent Attention (MLA) Key–Value (KV) compression, and run the Predict–Observe–Explain (POE) SvdLowRankConditionLab.',
      prerequisites: ['Section 6.2.1 (Condition Number & Numerical SVD)'],
      terms: [
        'Low-Rank Adaptation (LoRA)',
        'Multi-Head Latent Attention (MLA)',
        'Key–Value (KV) Cache',
        'Intrinsic Rank',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'lora-and-deepseek-mla-sota',
          title: 'State of the Art: Low-Rank Adaptation (LoRA) & DeepSeek Multi-Head Latent Attention (MLA)',
          subtitle:
            'How rank-r outer-product bottlenecks compress Large Language Model (LLM) fine-tuning weights and Key–Value (KV) caches in High-Bandwidth Memory (HBM)',
          tag: 'SOTA · AI Systems',
          fragments: 3,
          takeaway:
            'LoRA freezes W₀ and learns rank-r ΔW = BA (zero inference merge cost), while DeepSeek MLA projects Key–Value caches into a tiny latent c_t^{KV} and absorbs up-projection W_UK into W_Q.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Key–Value (KV) Cache Elements per Token per Layer (d_model = 4096, 32 Heads × d_h = 128)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Standard Multi-Head Attention (MHA, 32 KV heads)',
                    sublabel: '2 × (32 × 128) full-rank K and V tensors per token',
                    value: 8192,
                    displayValue: '8,192 elems (100%)',
                    tone: 'danger',
                  },
                  {
                    label: 'Grouped-Query Attention (GQA, 8 KV heads)',
                    sublabel: '2 × (8 × 128) shared across query groups of 4',
                    value: 2048,
                    displayValue: '2,048 elems (25.0%)',
                    tone: 'warn',
                  },
                  {
                    label: 'Grouped-Query Attention (GQA, 4 KV heads)',
                    sublabel: '2 × (4 × 128) aggressive head-sharing bottleneck',
                    value: 1024,
                    displayValue: '1,024 elems (12.5%)',
                    tone: 'accent',
                  },
                  {
                    label: 'DeepSeek MLA (Latent c_t^{KV} d_c=512 + Decoupled RoPE 64)',
                    sublabel: 'Low-rank bottleneck W^{DKV} h_t + Rotary Position Embedding key',
                    value: 576,
                    displayValue: '576 elems (7.0% — 14.2× smaller!)',
                    tone: 'ok',
                  },
                ]}
                footnote="MLA stores only the compressed latent vector c_t^{KV} ∈ ℝ^{512} (plus 64-dim decoupled RoPE key) in GPU Video Random-Access Memory (VRAM), reconstructing per-head keys/values implicitly via matrix associativity!"
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. LoRA: Zero-Latency Merge
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hu et al. (2022) parameterize <MathFormula tex="W = W_0 + \frac{\alpha}{r} B A" /> with{' '}
                      <MathFormula tex="B \in \mathbb{R}^{d \times r}" /> (zero-initialized) and{' '}
                      <MathFormula tex="A \in \mathbb{R}^{r \times d}" /> (Gaussian). Because{' '}
                      <MathFormula tex="r \ll d" /> (e.g. <MathFormula tex="r = 16" /> vs. <MathFormula tex="4096" />),
                      optimizer states drop &gt;99%, and <MathFormula tex="BA" /> adds straight into{' '}
                      <MathFormula tex="W_0" /> before deployment!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. DeepSeek MLA Weight Absorption
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      MLA compresses hidden state <MathFormula tex="h_t" /> into{' '}
                      <MathFormula tex="c_t^{KV} = W^{DKV} h_t" />. In attention scores{' '}
                      <MathFormula tex="q_t^T k_j = (W^Q h_t)^T (W^{UK} c_j^{KV})" />, associativity absorbs{' '}
                      <MathFormula tex="(W^Q)^T W^{UK}" /> into <MathFormula tex="Q" />—so{' '}
                      <MathFormula tex="W^{UK} c_j^{KV}" /> is <em>never materialized</em>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      3. Intrinsic Rank &amp; Scaling <MathFormula tex="\alpha/r" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Aghajanyan et al. (2021) showed pre-trained Large Language Models (LLMs) occupy a tiny intrinsic
                      subspace during fine-tuning. Scaling by <MathFormula tex="\alpha / r" /> keeps update norms and
                      singular conditioning steady when sweeping rank <MathFormula tex="r" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Observe how <strong>DeepSeek-V2 Multi-Head Latent Attention (MLA)</strong> turns pure matrix
                associativity into a 14× inference memory win:
              </p>
              <MathFormula
                tex="(W^{UQ} c_t^Q)^T (W^{UK} c_j^{KV}) = (c_t^Q)^T \underbrace{\big((W^{UQ})^T W^{UK}\big)}_{\text{absorbed offline!}} c_j^{KV}."
                display
              />
              <p>
                Notice why Rotary Position Embedding (RoPE) requires a small separate 64-dimensional vector: RoPE
                multiplies keys and queries by a position-dependent rotation matrix <MathFormula tex="R_{\Theta, t-j}" />{' '}
                between <MathFormula tex="W^{UQ}" /> and <MathFormula tex="W^{UK}" />, which blocks algebraic
                absorption! Decoupling a tiny 64-dim RoPE key lets the main 512-dim content latent absorb cleanly.
              </p>
              <Callout kind="production" title="Rank-Stabilized LoRA (rsLoRA) & Conditioning">
                In standard LoRA (<MathFormula tex="\alpha / r" />), raising <MathFormula tex="r" /> shrinks step sizes
                and can collapse gradient norms at large ranks; Kalajdzievski (2023) showed scaling by{' '}
                <MathFormula tex="\alpha / \sqrt{r}" /> stabilizes singular value growth across ranks. Also note:
                merging <MathFormula tex="W_0 + \frac{\alpha}{r} B A" /> in Brain Floating-Point 16 (BF16) requires care
                when <MathFormula tex="\sigma_i(W_0)" /> and <MathFormula tex="\sigma_i(\Delta W)" /> differ by orders
                of magnitude.
              </Callout>
            </>
          ),
          terms: [
            'Low-Rank Adaptation (LoRA)',
            'Multi-Head Latent Attention (MLA)',
            'Key–Value (KV) Cache',
            'Intrinsic Rank',
          ],
          references: [
            {
              label: 'LoRA: Low-Rank Adaptation of Large Language Models',
              authors: 'Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S., Wang, L., & Chen, W.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2022,
            },
            {
              label: 'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2405.04434',
              year: 2024,
            },
            {
              label: 'Intrinsic Dimensionality Explains the Effectiveness of Language Model Fine-Tuning',
              authors: 'Aghajanyan, A., Zettlemoyer, L., & Gupta, S.',
              venue: 'ACL-IJCNLP',
              year: 2021,
            },
          ],
        },
        {
          id: 'low-rank-ai-systems-trace',
          title: 'Production Trace: Comparing Dense, LoRA, MLA & Truncated SVD Regimes',
          subtitle:
            'Track parameter count, rank cap, BF16 memory footprint, and Floating-Point Operations (FLOPs) across four matrix regimes for a 4096 × 4096 Transformer layer',
          tag: 'SOTA · Systems Tradeoff Trace',
          fragments: 0,
          takeaway:
            'Choosing between dense W₀, LoRA ΔW = BA, MLA latent compression, and truncated SVD trades expressivity (rank k) against HBM bandwidth and optimizer memory.',
          visual: (
            <StateTrace
              title="4096 × 4096 Linear Operator Regimes in BF16 (2 Bytes / Param)"
              columns={['System Metric', 'Active Value', 'Regime Shift']}
              steps={[
                {
                  label: 'Full-Rank Dense W₀',
                  summary:
                    'Baseline pre-trained weight matrix W₀ ∈ ℝ^{4096×4096}: full rank 4096, full expressivity, massive AdamW optimizer states (16 bytes/param across FP32 master, grads, m, v).',
                  status: 'normal',
                  state: {
                    Factorization: 'Dense W₀ (no low-rank split)',
                    'Max Matrix Rank': 'r = 4,096',
                    'Trainable / Active Params': '16,777,216 (100%)',
                    'BF16 Weight Size': '33.55 MB (plus 268 MB AdamW)',
                    'Matvec FLOPs (2·ops)': '33.55 MFLOPs / token',
                  },
                },
                {
                  label: 'LoRA Adapter (r = 16)',
                  summary:
                    'Freeze W₀; train only B ∈ ℝ^{4096×16} and A ∈ ℝ^{16×4096}. Trainable params drop 128× (0.78%), AdamW optimizer memory drops 128×, and BA merges into W₀ with zero inference overhead.',
                  status: 'ok',
                  state: {
                    Factorization: 'W₀ (frozen) + (α/16) B A',
                    'Max Matrix Rank': 'rank(ΔW) ≤ 16',
                    'Trainable / Active Params': '131,072 trainable (0.78%)',
                    'BF16 Weight Size': '0.26 MB adapter (+ 2.1 MB AdamW)',
                    'Matvec FLOPs (2·ops)': '0 extra at inference (merged!)',
                  },
                },
                {
                  label: 'DeepSeek MLA (d_c = 512)',
                  summary:
                    'Project h_t ∈ ℝ^{4096} into 512-dim latent c_t^{KV}, shrinking per-token KV cache by 14.2× vs. MHA and absorbing W^{UK} into query matrices at inference.',
                  status: 'ok',
                  state: {
                    Factorization: 'c_t^{KV} = W^{DKV} h_t (d_c = 512)',
                    'Max Matrix Rank': 'rank(KV latent) ≤ 512',
                    'Trainable / Active Params': '2,097,152 down-proj (12.5%)',
                    'BF16 Weight Size': '1.15 KB / token KV (vs 16.4 KB MHA)',
                    'Matvec FLOPs (2·ops)': '4.19 MFLOPs down-proj / token',
                  },
                },
                {
                  label: 'Truncated SVD (k = 256)',
                  summary:
                    'Replace dense W directly by A_k = (U_k Σ_k) V_kᵀ with k = 256 when singular tail decays fast: Eckart–Young–Mirsky guarantees minimum ‖W − A_k‖_F while cutting matvec FLOPs 8×!',
                  status: 'normal',
                  state: {
                    Factorization: 'W ≈ (U₂₅₆ Σ₂₅₆) V₂₅₆ᵀ',
                    'Max Matrix Rank': 'r = 256',
                    'Trainable / Active Params': '2,097,152 (12.5%)',
                    'BF16 Weight Size': '4.19 MB (8× smaller than W₀)',
                    'Matvec FLOPs (2·ops)': '4.19 MFLOPs (associate U(Vᵀx))',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through all four rows of the <code>StateTrace</code> above for a single{' '}
                <MathFormula tex="4096 \times 4096" /> Transformer projection matrix in BF16 (2 bytes per parameter) to
                see where each low-rank tool saves memory versus compute:
              </p>
              <ul>
                <li>
                  <strong>Row 1 (Dense <MathFormula tex="W_0" />):</strong> Weights take 33.55 MB, yet AdamW training
                  state (FP32 master copy, gradient, first/second moments = 16 bytes/param) balloons to 268 MB per layer!
                </li>
                <li>
                  <strong>Row 2 (LoRA <MathFormula tex="r=16" />):</strong> Compresses only the <em>fine-tuning delta</em>{' '}
                  <MathFormula tex="\Delta W = BA" /> while keeping the full-rank pre-trained backbone{' '}
                  <MathFormula tex="W_0" /> intact. Trainable params and AdamW memory drop <MathFormula tex="128\times" />{' '}
                  (down to 0.78%), and merging <MathFormula tex="W_0 + \frac{\alpha}{16}BA" /> offline adds zero
                  inference FLOPs!
                </li>
                <li>
                  <strong>Row 3 (DeepSeek MLA <MathFormula tex="d_c=512" />):</strong> Compresses the per-token{' '}
                  <em>KV cache</em> by <MathFormula tex="14.2\times" /> versus standard MHA (from 16.4 KB to 1.15 KB
                  per token per layer in BF16), using matrix associativity to absorb <MathFormula tex="W^{UK}" /> into
                  queries so full keys/values are never materialized.
                </li>
                <li>
                  <strong>Row 4 (Truncated SVD <MathFormula tex="k=256" />):</strong> Compresses <MathFormula tex="W" />{' '}
                  <em>itself</em> (often after activation-aware scaling like ASVD / SVD-LLM to protect high-energy input
                  channels). Eckart–Young–Mirsky guarantees minimum <MathFormula tex="\|W - A_k\|_F" /> while cutting
                  both weight memory and matvec FLOPs by <MathFormula tex="8\times" />!
                </li>
              </ul>
            </>
          ),
          terms: ['Low-Rank Adaptation (LoRA)', 'Multi-Head Latent Attention (MLA)', 'Truncated SVD'],
          references: [
            {
              label: 'LoRA: Low-Rank Adaptation of Large Language Models',
              authors: 'Hu, E. J. et al.',
              venue: 'ICLR',
              year: 2022,
            },
            {
              label: 'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2405.04434',
              year: 2024,
            },
          ],
        },
        {
          id: 'svd-low-rank-condition-lab',
          title: 'Interactive Lab: Singular Value Decomposition (SVD), Rank-k Truncation, LoRA & Conditioning',
          subtitle:
            'Run Predict–Observe–Explain (POE) at Step 0 to forecast κ₂(A), rank-1 Eckart–Young–Mirsky error, PCA variance retention, and LoRA parameter savings',
          tag: 'Interactive Lab · Section 6.2.2',
          fragments: 0,
          takeaway:
            'The singular spectrum Σ simultaneously governs geometric stretch, optimal rank-k truncation error σₖ₊₁, PCA variance σᵢ², and perturbation amplification κ₂(A) = σ₁/σᵣ.',
          visual: <SvdLowRankConditionLab />,
          notes: (
            <>
              <p>
                Walk through all four presets from Step 0 (<strong>Inspect &amp; Predict</strong> →{' '}
                <strong>SVD (UΣVᵀ)</strong> → <strong>Truncate / Perturb</strong> →{' '}
                <strong>Verdict &amp; Witness</strong>):
              </p>
              <ol>
                <li>
                  <strong>Rank-1 Dominant (<MathFormula tex="\sigma_1=5, \sigma_2=1" />):</strong> Verify{' '}
                  <MathFormula tex="\kappa_2 = 5" />, spectral error <MathFormula tex="\|A - A_1\|_2 = \sigma_2 = 1" />,
                  and energy retention <MathFormula tex="25/26 = 96.2\%" />.
                </li>
                <li>
                  <strong>Ill-Conditioned Cliff (<MathFormula tex="\sigma_1=10, \sigma_2=0.05" />):</strong> Watch{' '}
                  <MathFormula tex="0.5\%" /> orthogonal noise <MathFormula tex="\delta b = 0.05 u_2" /> explode to{' '}
                  <MathFormula tex="100\%" /> relative solution error via <MathFormula tex="\kappa_2 = 200" />.
                </li>
                <li>
                  <strong>PCA Data Cloud (<MathFormula tex="\sigma_1=4.2, \sigma_2=0.6" />):</strong> Confirm PC1
                  retains <MathFormula tex="17.64 / 18.00 = 98.0\%" /> of total variance without forming{' '}
                  <MathFormula tex="\tilde{X}^T \tilde{X}" />.
                </li>
                <li>
                  <strong>LoRA &amp; DeepSeek MLA (<MathFormula tex="r = 16" />):</strong> Inspect how steep singular
                  decay enables <MathFormula tex="0.78\%" /> trainable parameters (<MathFormula tex="131\text{K}" /> vs.{' '}
                  <MathFormula tex="16.78\text{M}" />) while preserving &gt;99% spectral energy.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Singular Value Decomposition (SVD)',
            'Eckart–Young–Mirsky Theorem',
            'Condition Number',
            'Low-Rank Adaptation (LoRA)',
          ],
        },
        {
          id: 'check-lora-mla-conditioning',
          title: 'Diagnostic Check: LoRA Factorization, MLA Weight Absorption & Rank Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'LoRA ΔW = BA is rank-bounded by r with 2rd trainable weights and zero inference overhead once merged, while MLA uses associativity to avoid materializing full KV tensors.',
          visual: (
            <CheckQuestion
              scenario="A Transformer linear layer W₀ ∈ ℝ^{4096×4096} is fine-tuned with a LoRA adapter ΔW = (α/r) B A of rank r = 8, where B ∈ ℝ^{4096×8} is initialized to 0 and A ∈ ℝ^{8×4096} is initialized from a Gaussian distribution."
              prompt="How many trainable parameters does ΔW add, why is B initialized to 0, and how does inference avoid extra latency?"
              options={[
                {
                  id: 'a',
                  label: '65,536 params; B=0 keeps ΔW=0 at step 0; at inference keep B and A separate for faster matmuls',
                  detail: 'Keeping B and A unmerged avoids touching W₀ and always cuts inference FLOPs.',
                },
                {
                  id: 'b',
                  label: '32,768 params; B=0 zeros out W₀ at step 0; inference replaces W₀ with BA',
                  detail: 'Only one 4096×8 matrix is trained and W₀ is discarded after fine-tuning.',
                },
                {
                  id: 'c',
                  label: '65,536 params; B=0 guarantees ΔW=0 at step 0 while A provides nonzero gradients; merge W₀ + (α/r)BA for zero extra latency',
                  detail: '8×(4096+4096) = 65,536 params (0.39%); ∂L/∂B depends on A≠0; merged W has identical inference cost to W₀.',
                },
                {
                  id: 'd',
                  label: '524,288 params; both A and B are zero-initialized so gradients start symmetric',
                  detail: 'Zero-initializing both A and B prevents exploding activations at step 0.',
                },
              ]}
              correctId="c"
              explanation="B ∈ ℝ^{4096×8} and A ∈ ℝ^{8×4096} together hold 8 × (4096 + 4096) = 65,536 trainable parameters (just 0.39% of 16,777,216!). Initializing B = 0 and A ~ N(0, σ²) ensures ΔW = BA = 0 at training step 0 (preserving the pre-trained model exactly) while ∂L/∂B = (∂L/∂y)(Ax)ᵀ is nonzero—whereas initializing BOTH A=0 and B=0 (Option D) traps both gradients at 0! Once trained, linearity lets us merge W_merged = W₀ + (α/r)BA offline for zero added inference latency."
            />
          ),
          notes: (
            <>
              <p>
                Walk through all three LoRA invariants tested by <strong>Option C</strong>:
              </p>
              <ul>
                <li>
                  <strong>Parameter count:</strong> <MathFormula tex="B" /> has <MathFormula tex="4096 \times 8 = 32{,}768" />{' '}
                  weights and <MathFormula tex="A" /> has <MathFormula tex="8 \times 4096 = 32{,}768" /> weights,
                  totaling <MathFormula tex="65{,}536" /> trainable weights (just 0.39% of 16.78M!).
                </li>
                <li>
                  <strong>Why <MathFormula tex="B = 0, A \sim \mathcal{N}(0, \sigma^2)" />:</strong> At step 0,{' '}
                  <MathFormula tex="\Delta W = BA = 0" />, preserving the pretrained checkpoint exactly. Initializing
                  <em>both</em> <MathFormula tex="A = 0" /> and <MathFormula tex="B = 0" /> (Option D) fails completely
                  because by the chain rule <MathFormula tex="\nabla_A \mathcal{L} \propto B^T(\nabla_y \mathcal{L})x^T = 0" />{' '}
                  and <MathFormula tex="\nabla_B \mathcal{L} \propto (\nabla_y \mathcal{L})(Ax)^T = 0" />—a dead saddle!
                </li>
                <li>
                  <strong>Zero-latency inference:</strong> Once trained, linearity lets us fold{' '}
                  <MathFormula tex="W_{\text{merged}} = W_0 + \frac{\alpha}{r}BA" /> offline into a single matrix.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
