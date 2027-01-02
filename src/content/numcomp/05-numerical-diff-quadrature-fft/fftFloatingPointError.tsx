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

function ButterflySvg() {
  const ys = [40, 88, 136, 184];
  return (
    <svg
      viewBox="0 0 740 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="4-point radix-2 Cooley-Tukey FFT butterfly graph showing log2(N)=2 stages"
    >
      {/* Stage labels */}
      <text x="110" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
        Bit-Reversed Input
      </text>
      <text x="300" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Stage 1 (pairs)
      </text>
      <text x="515" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Stage 2 (quad)
      </text>
      <text x="645" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
        DFT Output
      </text>

      {/* Stage 1 butterflies */}
      <line x1="170" y1={ys[0]} x2="290" y2={ys[0]} stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="170" y1={ys[0]} x2="290" y2={ys[1]} stroke="var(--accent)" strokeWidth="1.5" opacity="0.65" />
      <line x1="170" y1={ys[1]} x2="290" y2={ys[0]} stroke="var(--accent)" strokeWidth="1.5" opacity="0.65" />
      <line x1="170" y1={ys[1]} x2="290" y2={ys[1]} stroke="var(--accent)" strokeWidth="1.8" />

      <line x1="170" y1={ys[2]} x2="290" y2={ys[2]} stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="170" y1={ys[2]} x2="290" y2={ys[3]} stroke="var(--accent)" strokeWidth="1.5" opacity="0.65" />
      <line x1="170" y1={ys[3]} x2="290" y2={ys[2]} stroke="var(--accent)" strokeWidth="1.5" opacity="0.65" />
      <line x1="170" y1={ys[3]} x2="290" y2={ys[3]} stroke="var(--accent)" strokeWidth="1.8" />

      {/* Stage 2 butterflies */}
      <line x1="330" y1={ys[0]} x2="505" y2={ys[0]} stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="330" y1={ys[0]} x2="505" y2={ys[2]} stroke="var(--teal)" strokeWidth="1.4" opacity="0.65" />
      <line x1="330" y1={ys[2]} x2="505" y2={ys[0]} stroke="var(--teal)" strokeWidth="1.4" opacity="0.65" />
      <line x1="330" y1={ys[2]} x2="505" y2={ys[2]} stroke="var(--teal)" strokeWidth="1.8" />

      <line x1="330" y1={ys[1]} x2="505" y2={ys[1]} stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="330" y1={ys[1]} x2="505" y2={ys[3]} stroke="var(--teal)" strokeWidth="1.4" opacity="0.65" />
      <line x1="330" y1={ys[3]} x2="505" y2={ys[1]} stroke="var(--teal)" strokeWidth="1.4" opacity="0.65" />
      <line x1="330" y1={ys[3]} x2="505" y2={ys[3]} stroke="var(--teal)" strokeWidth="1.8" />

      {/* Twiddle labels */}
      <rect x="408" y="122" width="44" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="430" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        W₄⁰
      </text>
      <rect x="408" y="170" width="44" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="430" y="183" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        W₄¹=-i
      </text>

      {/* Nodes */}
      {['x[0]', 'x[2]', 'x[1]', 'x[3]'].map((lbl, i) => (
        <g key={lbl}>
          <rect x="70" y={ys[i] - 14} width="100" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="120" y={ys[i] + 4} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {lbl}
          </text>
          <circle cx="310" cy={ys[i]} r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="310" y={ys[i] + 4} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
            ±
          </text>
          <circle cx="518" cy={ys[i]} r="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
          <text x="518" y={ys[i] + 4} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">
            ±
          </text>
          <rect x="595" y={ys[i] - 14} width="96" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="643" y={ys[i] + 4} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
            X[{i}]
          </text>
        </g>
      ))}
      <text x="370" y="220" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Each butterfly multiplies by a unit-circle twiddle Wₙᵏ and adds/subtracts: only log₂(N) rounding layers!
      </text>
    </svg>
  );
}

export const fftFloatingPointErrorTopic: Topic = {
  id: 'fft-floating-point-error',
  number: '5.3',
  title: 'Cooley–Tukey FFT Floating-Point Error O(ε log N)',
  summary:
    'Why the Fast Fourier Transform is not just dramatically faster than the naive DFT, it is also dramatically more accurate—plus twiddle-factor recurrence drift and FP16/FP32 spectral triage.',
  status: 'ready',
  sections: [
    {
      id: 'fft-fp-stability',
      number: '5.3.1',
      title: 'Why FFT Beats Naive DFT on Both Speed AND Accuracy',
      depth: 'internals',
      summary:
        'Orthogonal butterfly factorization compresses error growth from O(εN) down to O(ε log N) worst-case (O(ε √log N) RMS).',
      terms: ['Cooley–Tukey FFT', 'Butterfly', 'Twiddle factor', 'O(ε log N) error', 'Pairwise summation', 'Twiddle recurrence drift'],
      slides: [
        {
          id: 'fft-primer',
          title: 'The Surprise Bonus of Divide-and-Conquer FFT',
          subtitle: 'Factorizing the DFT matrix cuts flops from N² to N log N — and error from εN to ε log N',
          tag: 'Primer',
          takeaway: 'Every FFT output sees only log₂(N) butterfly additions instead of N sequential terms, slashing rounding accumulation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.88rem' }}>
                  For <MathFormula tex="N = 2^{20} \approx 10^6" />, naive DFT has <strong>1,048,576</strong> sequential terms;
                  Cooley–Tukey FFT runs just <strong>20 butterfly stages</strong>!
                </span>
              </div>
              <ButterflySvg />
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Most textbooks introduce the FFT strictly for its <MathFormula tex="O(N \log N)" /> speed (algebraic signal theory belongs in our Signal Processing book). Here in Numerical Computing, we focus on the <strong>floating-point stability miracle</strong>:
              </p>
              <p>
                The DFT matrix <MathFormula tex="F_N" /> is unitary (up to <MathFormula tex="\sqrt{N}" />), so its condition number is <MathFormula tex="\kappa_2(F_N) = 1" />. The matrix itself never amplifies error—all numerical error comes purely from how you <em>sum</em> and compute <em>twiddle factors</em> <MathFormula tex="W_N^k = e^{-2\pi i k / N}" />!
              </p>
            </div>
          ),
        },
        {
          id: 'fft-error-bounds',
          title: 'Comparing Naive DFT vs. FFT Error Growth',
          subtitle: 'For N = 1,048,576 in IEEE 754 float32 (ε ≈ 1.2e-7)',
          tag: 'Comparison',
          fragments: 1,
          takeaway: 'FFT keeps float32 accurate to ~6 digits even at N = 1M, whereas naive sequential DFT loses 3–5 digits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Approximate Worst-Case Relative Norm Error ‖X̂ − X‖₂ / ‖X‖₂ at N = 2²⁰ (FP32)"
                defaultScale="log"
                items={[
                  { label: 'FFT w/ accurate twiddles', sublabel: 'O(ε √log N) RMS ≈ 5e-7', value: 0.0000005, displayValue: '5 × 10⁻⁷', tone: 'ok' },
                  { label: 'FFT worst-case bound', sublabel: 'O(ε log N) ≈ 2.4e-6', value: 0.0000024, displayValue: '2.4 × 10⁻⁶', tone: 'teal' },
                  { label: 'FFT w/ naive recurrence twiddles', sublabel: 'w *= Wₙ accumulates O(ε N)!', value: 0.015, displayValue: '~1.5 × 10⁻²', tone: 'warn' },
                  { label: 'Naive DFT sequential sum', sublabel: 'O(ε N) worst-case ≈ 0.12', value: 0.12, displayValue: '~1.2 × 10⁻¹', tone: 'danger' },
                ]}
                footnote="Note: Log₁₀ scale is clipped at 0.1 minimum in standard charts; displayed values show exact relative error scale."
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="The #1 Hand-Rolled FFT Bug: Recurrence Twiddle Drift">
                  Never generate twiddle factors via repeated multiplication <span className="mono">w = w * w_step</span>! Each multiply adds <MathFormula tex="O(\varepsilon)" /> radial and phase drift—after <MathFormula tex="N = 2^{20}" /> steps, your unit circle spirals off by <MathFormula tex="O(\varepsilon N)" />, completely erasing the FFT’s <MathFormula tex="O(\varepsilon \log N)" /> guarantee!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice a subtle detail about FFT error: the <em>root-mean-square (RMS)</em> error of Cooley–Tukey (with accurate twiddles computed directly via <span className="mono">cos/sin</span> in FP64 or trigonometric recurrence like Singleton/Gentleman–Sande) grows only as <MathFormula tex="O(\varepsilon \sqrt{\log_2 N})" /> (Schatzman 1996).
              </p>
              <p>
                Even in the absolute worst case (adversarial inputs), Gentleman &amp; Sande (1966) proved the relative <MathFormula tex="\ell_2" /> error satisfies <MathFormula tex="\|\hat{X} - X\|_2 / \|X\|_2 \le c\,\varepsilon \log_2 N" />—the exact same stability law as pairwise summation!
              </p>
            </div>
          ),
        },
        {
          id: 'fft-error-derivation',
          title: 'Proving the O(ε log N) Forward Error Bound',
          subtitle: 'Stage-by-stage backward error through orthogonal butterfly factors',
          tag: 'Proof',
          takeaway: 'Because every stage matrix Bₛ is unitary up to √2, rounding errors simply add across the log₂(N) stages instead of multiplying exponentially.',
          visual: (
            <Derivation
              title="Stagewise Error Bound of Radix-2 Cooley–Tukey"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Factor the DFT matrix into L = log₂(N) sparse stages',
                  tex: 'F_N = B_L B_{L-1} \\cdots B_1 P, \\qquad \\|B_s\\|_2 = \\sqrt{2}',
                  note: 'P is bit-reversal permutation (exact, zero error). Each butterfly doubles energy, so ‖F_N‖₂ = √N.',
                },
                {
                  label: 'Bound one rounded stage with exact twiddles',
                  tex: '\\hat{x}^{(s)} = B_s \\hat{x}^{(s-1)} + e_s, \\qquad \\|e_s\\|_2 \\le c\\,\\varepsilon\\,\\|B_s\\hat{x}^{(s-1)}\\|_2',
                  note: 'With twiddle error |ŵ − w| ≤ c₁ε, each complex multiply-add introduces relative error O(ε).',
                },
                {
                  label: 'Propagate across all L = log₂(N) stages',
                  tex: '\\frac{\\|\\hat{X} - X\\|_2}{\\|X\\|_2} \\le \\left((1 + c\\varepsilon)^{\\log_2 N} - 1\\right) \\approx c\\,\\varepsilon\\,\\log_2 N',
                  note: 'Because each later stage preserves the relative norm ratio, errors accumulate linearly in L = log₂(N)!',
                },
                {
                  label: 'Round-trip Parseval check (sanity invariant)',
                  tex: '\\frac{\\|\\text{IFFT}(\\text{FFT}(x)) - x\\|_2}{\\|x\\|_2} = O(\\varepsilon \\log N)',
                  note: 'If your pipeline round-trip fails worse than ~10⁻⁵ in FP32 or ~10⁻¹⁴ in FP64, inspect twiddles or FP16 overflow!',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Contrast this with Gaussian elimination (Chapter 3), where non-orthogonal triangular factors can cause exponential growth factor <MathFormula tex="2^n" />. Every FFT butterfly matrix is a direct sum of scaled <MathFormula tex="2 \times 2" /> Hadamard matrices—maximally well-conditioned!
              </p>
              <p>
                In 2024–2026 GPU inference (audio codecs, FlashFFTConv, neural operators), FP16 FFTs routinely hit <strong>overflow at 65,504</strong> because intermediate DFT bins scale up by <MathFormula tex="\sqrt{N}" /> (or <MathFormula tex="N" /> for unnormalized forward FFT). Production kernels compute butterflies in <strong>FP32</strong> or insert per-stage <MathFormula tex="1/\sqrt{2}" /> scaling.
              </p>
            </div>
          ),
        },
        {
          id: 'fft-code-twiddle',
          title: 'Fixing Twiddle Drift & Checking FFT Precision',
          subtitle: 'Accurate direct twiddles vs. naive multiplicative recurrence',
          tag: 'Code',
          takeaway: 'Compute twiddles via direct sin/cos (or FP64 table) and verify accuracy with a Parseval round-trip test.',
          visual: (
            <CodeWalkthrough
              title="Safe Twiddle Generation & Parseval Precision Triage"
              filename="fft_accuracy.c"
              language="c"
              code={`#include <math.h>
#include <complex.h>

// BAD: multiplicative recurrence drifts by O(eps * m)
void twiddle_bad(double complex *w, int m) {
    double theta = -2.0 * M_PI / m;
    double complex step = cos(theta) + I * sin(theta);
    w[0] = 1.0;
    for (int k = 1; k < m / 2; k++)
        w[k] = w[k - 1] * step; // radial & phase drift!
}

// GOOD: exact angle per index (zero cumulative drift)
void twiddle_exact(double complex *w, int m) {
    double base = -2.0 * M_PI / m;
    for (int k = 0; k < m / 2; k++) {
        double ang = base * k; // computed in FP64
        w[k] = cos(ang) + I * sin(ang);
    }
}`}
              steps={[
                {
                  title: 'Why the recurrence fails silently',
                  lines: [5, 10],
                  tag: 'BUG',
                  explanation: 'Each multiply injects ~1 ULP into |w[k]| and phase. For large N in FP32, |w[k]| drifts visibly off 1.0 and phase slips by degrees—ruining narrow spectral notch filters!',
                },
                {
                  title: 'Direct evaluation resets error every index',
                  lines: [14, 19],
                  tag: 'FIX',
                  explanation: 'Every w[k] comes straight from libm cos/sin in FP64 with ≤ 1 ULP error, independent of k. Libraries like FFTW precompute tables in higher precision (FP80/FP64) for maximum accuracy.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                <strong>Staff Triage Checklist for FFT Pipelines:</strong>
              </p>
              <ol>
                <li>Check dynamic range first: a single DC spike of <MathFormula tex="10^6" /> swamps small AC bins by <MathFormula tex="10^6 \varepsilon \log N" /> (use mean subtraction / windowing before FFT).</li>
                <li>Check FP16/BF16 overflow: use symmetric <MathFormula tex="1/\sqrt{N}" /> normalization (<span className="mono">norm=&quot;ortho&quot;</span>) or accumulate stages in FP32.</li>
                <li>Verify <span className="mono">IFFT(FFT(x))</span> residual and Parseval energy <MathFormula tex="\sum |x_n|^2 \approx \frac{1}{N}\sum |X_k|^2" /> in CI tests for large <MathFormula tex="N" />.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'fft-check-q',
          title: 'Retrieval Check: Diagnosing Large-N FFT Drift',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A team rewrites an FP32 1D audio FFT (N = 2¹⁸) to avoid calling sin/cos inside the butterfly loop by doing w = w * w_step. Afterward, high-frequency bins lose 3 full digits of precision compared to FFTW."
              prompt="Why did precision collapse despite the FFT matrix being unitary?"
              options={[
                { id: 'a', label: 'The DFT matrix condition number grows as κ(F_N) = N.', detail: 'Larger N makes the matrix inherently ill-conditioned.' },
                { id: 'b', label: 'Iterative multiplication accumulates phase and magnitude drift proportional to O(ε·N), breaking the O(ε log N) FFT bound.', detail: 'Computing twiddles directly (or in FP64 table) fixes it.' },
                { id: 'c', label: 'Bit-reversal permutation introduces rounding noise into the indices.', detail: 'Integer permutations lose mantissa bits.' },
                { id: 'd', label: 'Cooley–Tukey radix-2 always loses 3 digits above N = 2¹⁶.', detail: 'Switch to naive O(N²) DFT to restore accuracy.' },
              ]}
              correctId="b"
              explanation="The DFT matrix is unitary (κ₂ = 1) and bit-reversal is exact. Repeatedly multiplying w *= w_step introduces O(ε) rounding drift at every step, growing linearly across thousands of twiddles instead of staying bounded by O(ε). Direct cos/sin (or FP64 precomputed twiddles) restores the O(ε log N) bound."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly this finishes Chapter 5: accurate derivatives (complex-step), accurate integrals (Gauss–Legendre / Clenshaw–Curtis / Tanh–Sinh / Sobol QMC), and accurate spectral transforms (FFT with clean twiddles) all boil down to preventing silent rounding accumulation!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
