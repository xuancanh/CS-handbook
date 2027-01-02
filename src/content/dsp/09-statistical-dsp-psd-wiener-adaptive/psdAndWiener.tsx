import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function WelchVsPeriodogramSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Noisy single periodogram vs smooth Welch averaged PSD"
    >
      {/* Left: Periodogram */}
      <rect x="24" y="18" width="350" height="172" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="199" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Raw Periodogram (1 Long FFT)</text>
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="1.5"
        points="42,145 55,105 68,152 80,120 92,158 106,112 118,148 130,98 144,155 156,125 168,54 180,138 192,115 206,158 218,108 232,142 246,118 258,154 272,102 284,148 298,124 312,156 326,114 340,146 355,130"
      />
      <text x="199" y="178" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Variance = 100% of mean (does NOT shrink as N → ∞!)</text>

      {/* Right: Welch / Multitaper */}
      <rect x="406" y="18" width="350" height="172" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="581" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Welch / Multitaper PSD (Averaged)</text>
      <path
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.4"
        d="M 424,136 C 460,135 495,137 528,133 C 542,125 546,56 552,56 C 558,56 562,125 576,133 C 620,137 680,136 738,135"
      />
      <text x="581" y="178" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Variance shrinks ~1/K · Weak tone clearly emerges</text>
    </svg>
  );
}

export const dsp09PsdAndWienerTopic: Topic = {
  id: 'psd-and-wiener',
  number: '9.1',
  title: 'Random Processes, PSD Estimation & Wiener Filters',
  summary:
    'Wide-sense stationarity, the Wiener-Khinchin theorem, comparing Periodogram, Welch, Multitaper, and AR/Burg spectral estimators, and deriving the optimal MMSE Wiener filter via the orthogonality principle.',
  status: 'ready',
  sections: [
    {
      id: 'wss-wiener-khinchin',
      number: '9.1',
      title: 'Random Processes, Autocorrelation & Wiener-Khinchin Theorem',
      depth: 'concept',
      summary:
        'Why random noise has no ordinary Fourier transform, how autocorrelation exposes hidden periodicity, and a hand-worked 4-lag PSD calculation.',
      terms: ['WSS', 'Autocorrelation', 'PSD', 'Wiener-Khinchin', 'Ergodicity'],
      slides: [
        {
          id: 'random-dsp-primer',
          title: 'How Do You Take the Spectrum of Unpredictable Noise?',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'We cannot predict a random signal sample-by-sample, so we transform its autocorrelation instead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Random process X[n]</strong></span><span>A signal where each sample has a probability distribution (e.g., thermal noise, speech, vibration).</span></div>
                  <div className="kv-row"><span><strong>WSS (Wide-Sense Stationary)</strong></span><span>Mean μ_x is constant and autocorrelation depends only on lag τ, not absolute time n.</span></div>
                  <div className="kv-row"><span><strong>Autocorrelation R_xx[τ]</strong></span><span>E[x[n] · x*[n - τ]] — how similar the signal is to a shifted copy of itself τ samples away.</span></div>
                  <div className="kv-row"><span><strong>PSD S_xx(ω)</strong></span><span>Power Spectral Density: average signal power per unit frequency (W/Hz or V²/Hz).</span></div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Wiener-Khinchin Theorem (The Bridge Between Time & Frequency)</div>
                  <MathFormula display tex="S_{xx}(e^{j\omega}) = \sum_{\tau = -\infty}^{\infty} R_{xx}[\tau]\, e^{-j\omega\tau}" />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    For any WSS process, the <strong>PSD is simply the Fourier transform of the autocorrelation</strong>!
                    And at lag τ = 0, <code>R_xx[0] = E[|x[n]|²]</code> equals total average power (integral of S_xx).
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Hand-Worked White Noise Check">
                  White noise has <code>R_xx[τ] = σ² · δ[τ]</code> (completely uncorrelated with any shifted copy,
                  τ ≠ 0). Its DTFT is <strong>S_xx(ω) = σ²</strong>—perfectly flat across every frequency!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Thermal noise inside an amplifier never repeats and never dies out, so its ordinary infinite-time Fourier
                transform does not converge. Yet every EE knows thermal noise has a flat power spectrum!
              </p>
              <p>
                The trick is squaring and averaging over time via the <strong>autocorrelation function</strong>{' '}
                <code>R_xx[τ]</code>. Even when a tiny sine wave is buried -10 dB below noise, its noise component drops
                to zero at nonzero lags while the sine wave&apos;s cosine autocorrelation stands tall!
              </p>
            </>
          ),
        },
        {
          id: 'wk-worked-example',
          title: 'Hand-Worked Example: From Autocorrelation to PSD',
          subtitle: 'Computing a 3-lag symmetric autocorrelation spectrum by hand',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Example: Colored AR(1) Noise with R_xx[0] = 1.0, R_xx[±1] = 0.5</div>
              <MathFormula display tex="S_{xx}(e^{j\omega}) = 0.5 e^{j\omega} + 1.0 + 0.5 e^{-j\omega} = 1 + \cos\omega" />
              <div className="kv-list mono" style={{ fontSize: '0.84rem', marginTop: '0.5rem', lineHeight: 1.7 }}>
                <div className="kv-row"><span>DC (ω = 0):</span><span>1 + cos(0) = <strong>2.0</strong> (low-freq power dominates!)</span></div>
                <div className="kv-row"><span>Mid (ω = π/2):</span><span>1 + cos(π/2) = <strong>1.0</strong> (equals total variance R_xx[0])</span></div>
                <div className="kv-row"><span>Nyquist (ω = π):</span><span>1 + cos(π) = <strong>0.0</strong> (non-negative everywhere ✓)</span></div>
              </div>
            </div>
          ),
          notes: (
            <p>
              A fundamental sanity check on any PSD estimator: <strong>S_xx(ω) must always be real and non-negative</strong>{' '}
              because power cannot be negative. If a biased autocorrelation estimate ever produces negative PSD dips,
              your matrix <strong>R</strong> is not positive semi-definite!
            </p>
          ),
        },
        {
          id: 'psd-methods-comparison',
          title: 'Spectral Estimation: Periodogram vs. Welch vs. Multitaper vs. AR/Burg',
          subtitle: 'Why a single longer FFT NEVER makes a noisy spectrum smoother',
          tag: 'Comparison',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <WelchVsPeriodogramSvg />
              <MetricChart
                title="Qualitative Estimator Strengths (Relative Variance Reduction / Resolution)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Raw Periodogram', sublabel: 'Best freq res, terrible O(1) variance', value: 15, displayValue: '1× (noisy)', tone: 'danger' },
                  { label: 'Welch (50% Overlap)', sublabel: 'Averages K Hann segments — production default', value: 72, displayValue: '~K× lower var', tone: 'accent' },
                  { label: 'Multitaper (DPSS/Slepian)', sublabel: 'Optimal orthogonal tapers on short records', value: 88, displayValue: 'Near-optimal', tone: 'ok' },
                  { label: 'AR / Burg Parametric', sublabel: 'All-pole model — super-sharp narrow peaks!', value: 94, displayValue: 'Sub-bin res', tone: 'purple' },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                One of the biggest surprises in statistical DSP: taking a <strong>10× longer FFT</strong> of random noise
                does <em>not</em> average out the jagged grass! It just packs 10× more jagged spikes into the same plot
                (variance stays equal to mean²!).
              </p>
              <ul>
                <li><strong>Welch&apos;s Method:</strong> Slice the recording into <code>K</code> overlapping windowed frames and average their periodograms. Variance drops by ~<code>1/K</code> at the cost of slightly wider frequency bins.</li>
                <li><strong>Multitaper (Thomson):</strong> Multiplies the <em>entire</em> signal by several orthogonal Slepian (DPSS) tapers and averages—maximizing statistical degrees of freedom on precious short recordings (EEG, astronomy).</li>
                <li><strong>AR / Burg:</strong> Fits an all-pole model of order <code>p</code> directly to the data, resolving closely spaced tones far narrower than the <code>1/T</code> Rayleigh limit—but risk inventing fake peaks if order <code>p</code> is set too high!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'psd-check-1',
          title: 'Concept Check: Welch Variance vs. Resolution',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You record 10 seconds of stationary sensor noise and compute a single raw periodogram. To cut the jagged spectral variance roughly in half (or more), what should you do?"
              options={[
                { id: 'a', label: 'Zero-pad the 10-second signal to 100 seconds before taking the FFT.' },
                { id: 'b', label: 'Apply a rectangular window instead of a Hann window.' },
                { id: 'c', label: 'Record longer data and average K overlapping windowed segments (Welch method).' },
                { id: 'd', label: 'Subtract the mean twice before computing |X[k]|².' },
              ]}
              correctId="c"
              explanation="Zero-padding only interpolates between existing noisy bins—variance stays O(1)! Welch averaging across K segments reduces variance roughly by 1/K (with minor correlation for overlapping segments)."
            />
          ),
          notes: (
            <p>
              Memorize this distinction: <strong>zero-padding</strong> interpolates the display grid;{' '}
              <strong>segment averaging (Welch)</strong> or <strong>orthogonal tapering (Multitaper)</strong> reduces
              estimation variance.
            </p>
          ),
        },
      ],
    },
    {
      id: 'wiener-optimal-filters',
      number: '9.2',
      title: 'Wiener Optimal Filters & the Normal Equations',
      depth: 'mechanism',
      summary:
        'Minimizing Mean Square Error (MSE) to recover clean signals from noise via the orthogonality principle and the Wiener-Hopf equation R w* = p.',
      terms: ['Wiener Filter', 'MMSE', 'Orthogonality Principle', 'Wiener-Hopf', 'Toeplitz Matrix'],
      slides: [
        {
          id: 'wiener-derivation',
          title: 'Deriving the Optimal Linear Filter: Wiener-Hopf Equations',
          subtitle: 'Finding the exact tap vector w* that minimizes E[e²[n]]',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="FIR Wiener Filter (Normal Equations)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Define estimation error e[n]',
                  tex: 'e[n] = d[n] - \\mathbf{w}^T \\mathbf{x}[n]',
                  note: 'Here d[n] is the desired signal, x[n] is the vector of last M noisy inputs, and w are the M filter taps we want to optimize.',
                },
                {
                  label: '2. Mean Square Error (MSE) cost bowl',
                  tex: 'J(\\mathbf{w}) = E\\big[e^2[n]\\big] = \\sigma_d^2 - 2\\mathbf{p}^T\\mathbf{w} + \\mathbf{w}^T \\mathbf{R}\\, \\mathbf{w}',
                  note: 'Quadratic bowl! R = E[x xᵀ] is the M×M symmetric Toeplitz autocorrelation matrix; p = E[d x] is the cross-correlation vector.',
                },
                {
                  label: '3. Set gradient ∇_w J = 0 (Orthogonality Principle)',
                  tex: 'E\\big[e[n]\\,\\mathbf{x}[n]\\big] = \\mathbf{0} \\implies \\mathbf{R}\\,\\mathbf{w}^* = \\mathbf{p}',
                  note: 'At the optimum, the leftover error e[n] is completely orthogonal (uncorrelated) to every input tap x[n-k]—no linear tweak can squeeze out more error!',
                },
                {
                  label: '4. Closed-form Wiener solution',
                  tex: '\\mathbf{w}^* = \\mathbf{R}^{-1}\\mathbf{p}',
                  note: 'Because R is Toeplitz, solving directly takes O(M²) via Levinson-Durbin recursion rather than O(M³) general matrix inversion.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice that the Wiener filter is literally <strong>linear regression (ordinary least squares)</strong>{' '}
                applied to time-series signals! The MSE cost surface <code>J(w)</code> is a perfectly smooth upward bowl
                with a single global minimum—no local minima traps.
              </p>
            </>
          ),
        },
        {
          id: 'wiener-worked-2tap',
          title: 'Hand-Worked Example: 2-Tap Optimal Wiener Filter',
          subtitle: 'Solve R w* = p by hand in three lines',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Given: R = [[1.0, 0.5], [0.5, 1.0]] and p = [1.0, 0.2]ᵀ</div>
              <div className="kv-list mono" style={{ fontSize: '0.84rem', lineHeight: 1.7 }}>
                <div className="kv-row"><span>Determinant det(R):</span><span>1.0·1.0 - 0.5·0.5 = <strong>0.75</strong></span></div>
                <div className="kv-row"><span>Inverse R⁻¹:</span><span>(1/0.75) · [[1.0, -0.5], [-0.5, 1.0]]</span></div>
                <div className="kv-row"><span>w₀* = (1.0·1.0 - 0.5·0.2) / 0.75:</span><span>0.90 / 0.75 = <strong>+1.20</strong></span></div>
                <div className="kv-row"><span>w₁* = (-0.5·1.0 + 1.0·0.2) / 0.75:</span><span>-0.30 / 0.75 = <strong>-0.40</strong></span></div>
              </div>
              <p style={{ margin: '0.6rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Verify: <code>R w* = [1.2 - 0.2, 0.6 - 0.4] = [1.0, 0.2] = p ✓</code>. Because the noise is correlated
                across adjacent samples (<code>R[0,1] = 0.5</code>), the filter uses a negative second tap to cancel
                part of the predictable noise!
              </p>
            </div>
          ),
          notes: (
            <p>
              If the statistics <code>R</code> and <code>p</code> are known and unchanging, Wiener is unbeatable among
              all linear filters. In the real world—a speaker moving across a room, a laptop lid opening—the echo path{' '}
              <code>h[n]</code> changes continuously. We need a filter that <strong>learns R⁻¹p on the fly</strong>:
              enter LMS, NLMS, and RLS!
            </p>
          ),
        },
        {
          id: 'wiener-check-2',
          title: 'Concept Check: Orthogonality Principle',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You inspect a converged optimal FIR Wiener filter and compute the cross-correlation between its output error e[n] and the delayed input x[n - k] for k = 0..M-1. What must this value equal?"
              options={[
                { id: 'a', label: 'Equal to the signal variance σ_d².' },
                { id: 'b', label: 'Equal to the input autocorrelation R_xx[k].' },
                { id: 'c', label: 'Strictly positive for all causal taps.' },
                { id: 'd', label: 'Zero — the residual error is orthogonal to every input tap used by the filter.' },
              ]}
              correctId="d"
              explanation="If E[e[n] x[n-k]] were nonzero for any tap k, adjusting tap w_k slightly in that direction would strictly reduce the MSE—contradicting optimality! Orthogonality E[e·x] = 0 directly yields R w* = p."
            />
          ),
          notes: (
            <p>
              This geometric picture (dropping a perpendicular from vector <strong>d</strong> onto the subspace spanned by
              delayed inputs) unifies Wiener filters, Kalman filters, and least-squares regression into one crisp mental
              model.
            </p>
          ),
        },
      ],
    },
  ],
};
