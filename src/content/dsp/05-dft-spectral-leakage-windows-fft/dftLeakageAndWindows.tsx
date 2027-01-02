import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { SpectralLeakageWindowLab } from './labs/SpectralLeakageWindowLab';

export const dftLeakageAndWindowsTopic: Topic = {
  id: 'dft-leakage-and-windows',
  number: '01',
  title: 'DFT Orthogonality, Zero-Padding & Window Functions',
  summary:
    'Why finite captures leak energy across frequency bins, how the discrete Fourier matrix enforces orthogonality, why zero-padding interpolates without improving Rayleigh resolution, and how Hann, Hamming, Blackman, and Kaiser windows trade main-lobe width for side-lobe suppression.',
  status: 'ready',
  sections: [
    {
      id: 'dft-orthogonality-and-leakage',
      number: '1.1',
      title: 'DFT Orthogonality and the Finite-Window Illusion',
      depth: 'concept',
      summary:
        'Build the exact geometric and algebraic mental model of the N-point DFT, work a 4-point matrix by hand, and prove why a fractional-bin sinusoid splashes energy across every bin.',
      prerequisites: ['Complex exponentials and Euler formula', 'Linear algebra inner products'],
      terms: [
        'DFT',
        'DTFT',
        'Twiddle Factor',
        'Orthogonality',
        'Spectral Leakage',
        'Dirichlet Kernel',
        'Parseval Theorem',
      ],
      slides: [
        {
          id: 'dft-vocab-primer',
          title: 'Why a Single Pure Sine Wave Turns Into a Forest of Spikes',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation · Primer',
          fragments: 2,
          takeaway:
            'The DFT sees your N-sample capture as one period of an infinitely repeating loop — any seam jump at the boundary becomes broadband energy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <Fragment index={0}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
                  <div>
                    <strong>The Mystery:</strong> You feed a mathematically pure cosine at{' '}
                    <span className="mono">8.5</span> cycles per frame into a 64-point DFT. Expecting one
                    razor-sharp spike, you get a smeared mountain splashing energy into all 64 frequency bins —
                    even at DC (<span className="mono">k = 0</span>) and Nyquist (<span className="mono">k = 32</span>).
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                      Capture &amp; Grid Symbols
                    </h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--accent)' }}>N</strong>
                        <span>Total number of time samples collected</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--accent)' }}>n ∈ {'{0,…,N−1}'}</strong>
                        <span>Discrete time index (sample number)</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--purple)' }}>k ∈ {'{0,…,N−1}'}</strong>
                        <span>Frequency bin index (cycles per N samples)</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--teal)' }}>f_s / N</strong>
                        <span>Bin spacing Δf in Hz (f_s = sample rate)</span>
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                      Core Transform Terms
                    </h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--ok)' }}>W_N</strong>
                        <span>Twiddle factor e^(−j2π/N), one 1/N turn</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--ok)' }}>DTFT</strong>
                        <span>Continuous-frequency spectrum of finite clip</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--ok)' }}>DFT</strong>
                        <span>DTFT sampled at N evenly spaced angles</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--warn)' }}>Leakage</strong>
                        <span>Energy spilling from a tone into neighbor bins</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                  <div style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
                    <strong>Key Mental Shift:</strong> Orthogonality means two basis waves have zero net dot
                    product — their products cancel out to zero over the frame. The N complex exponentials{' '}
                    <MathFormula tex="e^{j 2\pi k n / N}" /> are mutually orthogonal <em>only</em> when{' '}
                    <MathFormula tex="k" /> is an integer number of full cycles inside <MathFormula tex="N" />{' '}
                    samples.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Before writing a single matrix, lock in what every symbol represents. Imagine recording{' '}
                <strong>N = 64</strong> samples from a sensor. A DFT asks 64 independent questions:
                &ldquo;How much of my signal looks like a wave making exactly <em>k</em> complete loops
                around the circle during these 64 samples?&rdquo;
              </p>
              <p>
                The shorthand <strong>twiddle factor</strong> <MathFormula tex="W_N = e^{-j 2\pi / N}" />{' '}
                simply means &ldquo;step clockwise by one-Nth of a full circle.&rdquo; Raising it to{' '}
                <MathFormula tex="nk" /> steps clockwise <em>k</em> times per sample.
              </p>
              <p>
                When the real-world tone makes an <strong>integer</strong> number of loops (say 8.0 loops),
                every other basis wave completely cancels it out. When it makes a{' '}
                <strong>fractional</strong> number of loops (8.5 loops), the end of the recording fails to
                meet the beginning — and every single DFT bin notices that sudden cliff.
              </p>
            </div>
          ),
        },
        {
          id: 'dft-orthogonality-diagram',
          title: 'Integer vs. Fractional Bins on the Unit Circle and in Time',
          subtitle: 'Periodic extension seam discontinuity explains leakage geometrically',
          tag: 'Visual Intuition',
          fragments: 2,
          takeaway:
            'Zero leakage happens strictly when the end of the N-sample clip stitches smoothly to its start, making the wave periodic in N.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <svg
                  viewBox="0 0 760 225"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Comparison of integer bin k=2 with clean periodic wrap versus fractional bin k=2.5 with seam discontinuity"
                >
                  {/* Left Panel: Integer bin k0 = 2 */}
                  <rect x="16" y="16" width="352" height="193" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="192" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
                    Integer Bin (k₀ = 2.0 cycles in N)
                  </text>
                  {/* Baseline */}
                  <line x1="36" y1="108" x2="348" y2="108" stroke="var(--border-strong)" strokeWidth="1" />
                  {/* Frame boundary */}
                  <line x1="192" y1="54" x2="192" y2="164" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 3" />
                  <text x="114" y="64" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Frame 1 (captured)</text>
                  <text x="270" y="64" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Frame 2 (assumed repeat)</text>
                  {/* Smooth 2-cycle cosine in frame 1 + repeat in frame 2 */}
                  <path
                    d="M36,74 C55,74 55,142 75,142 C94,142 94,74 114,74 C133,74 133,142 153,142 C172,142 172,74 192,74 C211,74 211,142 231,142 C250,142 250,74 270,74 C289,74 289,142 309,142 C328,142 328,74 348,74"
                    fill="none"
                    stroke="var(--ok)"
                    strokeWidth="2.4"
                  />
                  <circle cx="192" cy="74" r="4.5" fill="var(--ok)" />
                  <rect x="64" y="172" width="256" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="192" y="188" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ok)">
                    Smooth seam → all other DFT bins = 0
                  </text>

                  {/* Right Panel: Fractional bin k0 = 2.5 */}
                  <rect x="392" y="16" width="352" height="193" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                  <text x="568" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">
                    Fractional Bin (k₀ = 2.5 cycles in N)
                  </text>
                  <line x1="412" y1="108" x2="724" y2="108" stroke="var(--border-strong)" strokeWidth="1" />
                  <line x1="568" y1="54" x2="568" y2="164" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
                  <text x="490" y="64" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Frame 1 (captured)</text>
                  <text x="646" y="64" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Frame 2 (assumed repeat)</text>
                  {/* 2.5-cycle cosine ends at -1 (y=142) and jumps abruptly to +1 (y=74)! */}
                  <path
                    d="M412,74 C427,74 427,142 443,142 C459,142 459,74 474,74 C490,74 490,142 506,142 C521,142 521,74 537,74 C553,74 553,142 568,142"
                    fill="none"
                    stroke="var(--danger)"
                    strokeWidth="2.4"
                  />
                  {/* Jump cliff */}
                  <line x1="568" y1="142" x2="568" y2="74" stroke="var(--danger)" strokeWidth="2.6" strokeDasharray="3 2" />
                  <path
                    d="M568,74 C583,74 583,142 599,142 C615,142 615,74 630,74 C646,74 646,142 662,142 C677,142 677,74 693,74 C709,74 709,142 724,142"
                    fill="none"
                    stroke="var(--danger)"
                    strokeWidth="2.4"
                    opacity="0.72"
                  />
                  <circle cx="568" cy="142" r="4.5" fill="var(--danger)" />
                  <circle cx="568" cy="74" r="4.5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
                  <rect x="424" y="172" width="288" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="568" y="188" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--danger)">
                    Cliff jump (+1 to −1) → broadband leakage
                  </text>
                </svg>
              </Fragment>

              <Fragment index={1}>
                <svg
                  viewBox="0 0 760 156"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Vector cancellation around the complex unit circle for orthogonal roots of unity"
                >
                  {/* Unit circle for N=8 sum of W_8^n = 0 */}
                  <text x="190" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                    Orthogonal Basis Vectors (N = 8, k − m = 1)
                  </text>
                  <circle cx="190" cy="88" r="46" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
                    const ang = (-2 * Math.PI * idx) / 8;
                    const x2 = 190 + 46 * Math.cos(ang);
                    const y2 = 88 + 46 * Math.sin(ang);
                    return (
                      <g key={idx}>
                        <line x1="190" y1="88" x2={x2} y2={y2} stroke="var(--accent)" strokeWidth="1.8" />
                        <circle cx={x2} cy={y2} r="3.4" fill="var(--accent)" />
                      </g>
                    );
                  })}
                  <text x="256" y="84" fontSize="11" fontWeight="600" fill="var(--accent)" fontFamily="var(--font-mono)">
                    Σ vectors = 0
                  </text>
                  <text x="256" y="100" fontSize="10" fill="var(--text-muted)">
                    (balanced tug-of-war)
                  </text>

                  {/* Right side: Non-integer offset */}
                  <text x="560" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                    Fractional Offset (k − k₀ = 0.5)
                  </text>
                  <circle cx="560" cy="88" r="46" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
                    const ang = (-2 * Math.PI * 0.5 * idx) / 8;
                    const x2 = 560 + 46 * Math.cos(ang);
                    const y2 = 88 + 46 * Math.sin(ang);
                    return (
                      <g key={idx}>
                        <line x1="560" y1="88" x2={x2} y2={y2} stroke="var(--warn)" strokeWidth="1.8" />
                        <circle cx={x2} cy={y2} r="3.4" fill="var(--warn)" />
                      </g>
                    );
                  })}
                  <text x="618" y="84" fontSize="11" fontWeight="600" fill="var(--warn)" fontFamily="var(--font-mono)">
                    Σ ≠ 0!
                  </text>
                  <text x="618" y="100" fontSize="10" fill="var(--text-muted)">
                    (half-circle pull)
                  </text>
                </svg>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Two Equivalent Views of Spectral Leakage">
                  <div style={{ fontSize: '0.86rem', lineHeight: 1.55 }}>
                    <strong>Time domain:</strong> Truncating to N samples multiplies the infinite wave by a
                    rectangular boxcar window, creating a sharp wrap-around discontinuity whenever k₀ is not an
                    integer. <strong>Frequency domain:</strong> Multiplication in time equals convolution in
                    frequency — the pure impulse splits into a wide sinc-like Dirichlet kernel whose side lobes
                    only hide at integer bins when k₀ is an integer.
                  </div>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk your eyes across the top SVG first. On the left, a cosine completes exactly{' '}
                <strong>2.0 cycles</strong> inside the captured frame. When the DFT mentally glues Frame 2
                right after Frame 1, the ending peak (+1) meets the starting peak (+1) seamlessly. No kink,
                no cliff, zero energy spilled anywhere else.
              </p>
              <p>
                On the right, a <strong>2.5-cycle</strong> cosine starts at +1 and ends at −1. Gluing Frame 2
                onto Frame 1 forces a vertical step discontinuity! Sharp vertical cliffs require high-frequency
                harmonics to build — and those harmonics show up across every single DFT bin.
              </p>
              <p>
                Now look at the bottom unit-circle tug-of-war. When comparing bin <em>k</em> against an
                integer tone <em>m</em> (where <em>k − m</em> is a nonzero integer), the N product vectors
                fan symmetrically all the way around the origin and sum to exactly zero. For a fractional
                offset like 0.5, the 8 vectors only cover half the circle — they all pull to one side,
                leaving a large nonzero residual that leaks into bin <em>k</em>.
              </p>
            </div>
          ),
        },
        {
          id: 'dft-4pt-worked-example',
          title: 'Worked Example: Computing a 4-Point DFT Matrix by Hand',
          subtitle: 'Exact arithmetic with W₄ = −j, orthogonality check, and Parseval energy',
          tag: 'Hand Worked Example',
          fragments: 2,
          takeaway:
            'The N-point DFT is literally a matrix-vector multiply X = W_N · x whose rows are mutually orthogonal vectors of squared length N.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="panel-box">
                  <h4 className="panel-box-title">Step 1 — Build the 4×4 DFT Matrix</h4>
                  <div style={{ fontSize: '0.86rem', marginBottom: '0.45rem' }}>
                    For <MathFormula tex="N = 4" />, the twiddle factor is{' '}
                    <MathFormula tex="W_4 = e^{-j 2\pi / 4} = e^{-j\pi/2} = -j" />. Its powers cycle every 4
                    steps: <MathFormula tex="W_4^0 = 1,\; W_4^1 = -j,\; W_4^2 = -1,\; W_4^3 = +j" />.
                  </div>
                  <MathFormula
                    display
                    tex="\mathbf{W}_4 = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & -j & -1 & +j \\ 1 & -1 & 1 & -1 \\ 1 & +j & -1 & -j \end{bmatrix}"
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.8rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Step 2 — Multiply x = [1, 0, −1, 0]ᵀ</h4>
                    <div className="kv-list" style={{ fontSize: '0.84rem' }}>
                      <div className="kv-row">
                        <span className="mono">X[0]</span>
                        <span className="mono">1 + 0 + (−1) + 0 = <strong>0</strong></span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">X[1]</span>
                        <span className="mono">1 + 0 + (−1)(−1) + 0 = <strong>2</strong></span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">X[2]</span>
                        <span className="mono">1 + 0 + (−1)(1) + 0 = <strong>0</strong></span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">X[3]</span>
                        <span className="mono">1 + 0 + (−1)(−1) + 0 = <strong>2</strong></span>
                      </div>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                      Input is cos(2π·1·n/4) — pure bin 1! So energy lands <em>exclusively</em> at k = 1 and its
                      negative-frequency conjugate k = 3.
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Step 3 — Verify Orthogonality &amp; Parseval</h4>
                    <div style={{ fontSize: '0.82rem', lineHeight: 1.55 }}>
                      <div>
                        <strong>Row inner product</strong> (rows 1 &amp; 2, conjugating row 2):
                        <MathFormula tex="1(1)+(-j)(-1)+(-1)(1)+(j)(-1) = 1+j-1-j = 0" display />
                      </div>
                      <div style={{ marginTop: '0.35rem' }}>
                        <strong>Parseval energy check:</strong>
                        <MathFormula tex="\sum|x|^2 = 1^2 + (-1)^2 = 2 \;\overset{?}{=}\; \tfrac{1}{4}(2^2 + 2^2) = 2\;\checkmark" display />
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.85rem' }}>
                  <div>
                    <strong>Invertibility Bonus:</strong> Because{' '}
                    <MathFormula tex="\mathbf{W}_N^H \mathbf{W}_N = N\mathbf{I}" />, the inverse DFT needs zero
                    matrix inversion — just conjugate the twiddles and divide by{' '}
                    <MathFormula tex="N" />!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Nothing demystifies the DFT faster than multiplying a 4×4 matrix by hand. Each entry{' '}
                <MathFormula tex="(k, n)" /> is simply <MathFormula tex="W_4^{nk} = (-j)^{nk}" />.
              </p>
              <p>
                Notice our test signal <MathFormula tex="x = [1, 0, -1, 0]" /> is exactly{' '}
                <MathFormula tex="\cos(2\pi n / 4)" /> — one complete cycle over 4 samples. Multiply each
                row of <MathFormula tex="\mathbf{W}_4" /> against <em>x</em>: bins 0 and 2 vanish identically,
                while bins 1 and 3 each collect amplitude 2 (splitting the cosine into{' '}
                <MathFormula tex="\frac{1}{2}e^{+j\omega} + \frac{1}{2}e^{-j\omega}" /> times{' '}
                <MathFormula tex="N = 4" />).
              </p>
              <p>
                Finally, verify Parseval: time-domain energy is 2, and frequency-domain energy divided by{' '}
                <MathFormula tex="N=4" /> is <MathFormula tex="8/4 = 2" />. No energy was created or lost —
                orthogonal transforms are rigid rotations in <MathFormula tex="\mathbb{C}^N" />.
              </p>
            </div>
          ),
        },
        {
          id: 'dft-formal-orthogonality',
          title: 'Formal Proof: Orthogonality Sum and the Dirichlet Kernel',
          subtitle: 'Finite geometric series proof explaining exact null crossings',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'The Dirichlet kernel has zeros at every integer bin offset Δk = 1, 2, …, N−1, which is why off-bin tones leak through its non-zero lobes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Geometric Series Proof of DFT Orthogonality & Leakage"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Define the N-point DFT inner product',
                      tex: 'X[k] = \\sum_{n=0}^{N-1} x[n]\\, e^{-j\\frac{2\\pi}{N}kn}, \\qquad k \\in \\{0,\\dots,N-1\\}',
                      note: 'Here x[n] is the captured sample sequence of length N, k is the integer bin index, and e^{-j2πkn/N} is the analyzing complex exponential.',
                    },
                    {
                      label: 'Plug in a single complex exponential tone at arbitrary frequency k₀ ∈ ℝ',
                      tex: 'X[k] = \\sum_{n=0}^{N-1} e^{-j\\frac{2\\pi}{N}(k - k_0)n}',
                      note: 'k₀ is the true signal frequency in bins. If k₀ is an integer m, Δk = k − m is an integer; otherwise Δk is fractional.',
                    },
                    {
                      label: 'Evaluate the finite geometric sum (r = e^{-j2πΔk/N} ≠ 1)',
                      tex: 'X[k] = \\frac{1 - e^{-j2\\pi(k-k_0)}}{1 - e^{-j\\frac{2\\pi}{N}(k-k_0)}} = e^{-j\\pi(k-k_0)\\frac{N-1}{N}} \\cdot \\underbrace{\\frac{\\sin\\big(\\pi(k-k_0)\\big)}{\\sin\\big(\\frac{\\pi}{N}(k-k_0)\\big)}}_{D_N(\\Delta k)\\text{ — Dirichlet kernel}}',
                      note: 'D_N(Δk) is the periodic sinc (Dirichlet kernel). The leading exponential is only a phase shift; magnitude depends purely on |D_N(Δk)|.',
                    },
                    {
                      label: 'Evaluate integer vs. fractional offsets',
                      tex: '\\sum_{n=0}^{N-1} e^{-j\\frac{2\\pi}{N}(k-m)n} = N\\,\\delta\\big[(k-m)\\bmod N\\big]',
                      note: 'When k − m is an integer multiple of N, numerator and denominator vanish together and the sum equals N. For any other integer k − m, sin(π(k−m)) = 0 gives exact cancellation. For fractional k₀, sin(π(k−k₀)) ≠ 0 everywhere!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <strong>Unitary Convention Note:</strong> Multiplying by{' '}
                    <MathFormula tex="1/\sqrt{N}" /> makes <MathFormula tex="\mathbf{U}_N = \frac{1}{\sqrt{N}}\mathbf{W}_N" />{' '}
                    strictly unitary (<MathFormula tex="\mathbf{U}_N^H \mathbf{U}_N = \mathbf{I}" />, energy preserved
                    without a <MathFormula tex="1/N" /> factor). Engineering libraries (FFTW, NumPy, PocketFFT)
                    default to unnormalized forward + <MathFormula tex="1/N" /> inverse to save N multiplications on
                    forward-only spectral displays.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Step through the four lines of the derivation carefully. The entire phenomenon of spectral
                leakage falls out of a single high-school formula: the finite geometric series{' '}
                <MathFormula tex="\sum_{n=0}^{N-1} r^n = (1 - r^N)/(1 - r)" />.
              </p>
              <p>
                Look at the numerator <MathFormula tex="\sin(\pi(k - k_0))" />. At half-bin offset{' '}
                <MathFormula tex="k - k_0 = \pm 0.5" />, <MathFormula tex="|\sin(\pi \cdot 0.5)| = 1" /> —
                the DFT samples right on the <strong>maximum peaks of every side lobe</strong>! For large N,
                the peak magnitude ratio at the first side lobe (<MathFormula tex="\Delta k = 1.5" />)
                converges to <MathFormula tex="2/(3\pi) \approx 0.212 = -13.46\text{ dB}" /> (and{' '}
                <MathFormula tex="-13.26\text{ dB}" /> for the continuous sinc).
              </p>
            </div>
          ),
        },
        {
          id: 'dft-check-orthogonality',
          title: 'Retrieval Check: Diagnosing Spectral Leakage',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Understanding',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="fs = 1024 Hz | N = 128 samples (no window) | Input: x[n] = cos(2π · 84 Hz · n / 1024)"
              prompt="The DFT bin spacing is Δf = 1024 / 128 = 8 Hz, so 84 Hz lands at bin k₀ = 10.5. What appears in the magnitude spectrum |X[k]|?"
              options={[
                {
                  id: 'a',
                  label: 'Exactly two nonzero bins (k = 10 and k = 11), each with half the energy',
                  detail: 'No other bins receive any energy because 84 Hz lies strictly between 80 Hz and 88 Hz.',
                },
                {
                  id: 'b',
                  label: 'Nonzero energy across ALL 128 bins, peaking at k = 10 and k = 11',
                  detail: 'The Dirichlet kernel is sampled off its zero crossings; periodic wrap-around creates a cliff jump.',
                },
                {
                  id: 'c',
                  label: 'A single impulse at bin k = 10 because integer division truncates 10.5 to 10',
                  detail: 'The DFT rounds frequencies to the nearest bin index before computing.',
                },
                {
                  id: 'd',
                  label: 'Energy appears only at even bins due to symmetry of the real cosine',
                  detail: 'Real cosines cancel odd-indexed basis vectors over 128 samples.',
                },
              ]}
              correctId="b"
              explanation="Because k₀ = 10.5 is non-integer, the captured cosine completes 10.5 cycles and ends inverted relative to its start, creating a seam discontinuity under periodic extension. Algebraically, sin(π(k − 10.5)) = ±1 is nonzero for every integer k, so every single bin picks up Dirichlet side-lobe energy — with the two nearest bins (k=10 and k=11) tied for peak height, suffering a 3.92 dB scalloping loss relative to an integer-bin tone."
            />
          ),
          notes: (
            <div>
              <p>
                Notice how tempting option A is! Beginners often assume an energy packet between two bins
                splits cleanly between just those two bins. In reality, because the rectangular window is
                sharp-edged, its frequency response decays slowly as <MathFormula tex="1/|\Delta k|" />
                (only −6 dB per octave), spilling measurable energy all the way across the spectrum.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'zero-padding-vs-resolution',
      number: '1.2',
      title: 'Zero-Padding vs. True Rayleigh Resolution',
      depth: 'mechanism',
      summary:
        'Separate bin spacing (interpolated by appending zeros) from true spectral resolution (fundamentally bounded by observation time T = N / fs).',
      prerequisites: ['Section 1.1 DFT Orthogonality & Dirichlet Kernel'],
      terms: [
        'Zero-Padding',
        'Bin Spacing',
        'Rayleigh Resolution Limit',
        'Scalloping Loss',
        'Sinc Interpolation',
        'Observation Time',
      ],
      slides: [
        {
          id: 'zp-vocab-primer',
          title: 'The Zero-Padding Myth: Does Appending Zeros Create Information?',
          subtitle: 'Vocabulary primer distinguishing display density from resolving power',
          tag: 'Motivation · Primer',
          fragments: 2,
          takeaway:
            'Appending zeros buys finer frequency sampling along the exact same DTFT curve — only more real samples shrink the main lobe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>
                  <div>
                    <strong>Common Interview Trap:</strong> &ldquo;My 64-sample capture can&rsquo;t separate two
                    close peaks, so I&rsquo;ll append 960 zeros to run a 1024-point FFT and boost resolution by
                    16×.&rdquo; <strong>False!</strong> Zeros contain zero new measurements — they only draw a
                    smoother curve through the same blurry main lobe.
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Display / Grid Terms</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--accent)' }}>Zero-padding</strong>
                        <span>Appending zeros to length N_fft &gt; N_data</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--accent)' }}>Bin spacing Δf</strong>
                        <span>f_s / N_fft — distance between plotted dots</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--teal)' }}>Sinc interpolation</strong>
                        <span>Exact smooth curve connecting DFT bins</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Physical Resolution Terms</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--ok)' }}>Observation time T</strong>
                        <span>N_data / f_s — real seconds captured</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--ok)' }}>Rayleigh limit</strong>
                        <span>Min Δf ≈ f_s / N_data (1/T) to split two tones</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--warn)' }}>Scalloping loss</strong>
                        <span>Peak amplitude drop when tone falls off-bin</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>
                    <strong>What Zero-Padding Actually Excels At:</strong> (1) Pinpointing the center frequency
                    of an <em>isolated</em> peak, (2) eliminating rectangular worst-case{' '}
                    <strong>3.92 dB scalloping loss</strong> (Hann drops from 1.42 dB to &lt;0.1 dB with 4× pad),
                    and (3) rounding buffer lengths up to a fast power-of-2 FFT size!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of taking a blurry photograph of two distant headlights with a low-aperture lens.
                Zero-padding is like <strong>digital zooming with smooth bilinear interpolation</strong>: the
                pixels look silkier and you can find the center of one bright headlight more accurately, but
                two merged headlights stay merged into one single blob.
              </p>
              <p>
                Capturing <em>more real samples</em> (increasing observation time{' '}
                <MathFormula tex="T = N_{\text{data}} / f_s" />) is like buying a wider camera lens — it
                physically shrinks the diffraction main lobe and resolves the two headlights into distinct peaks.
              </p>
            </div>
          ),
        },
        {
          id: 'zp-vs-longer-record-svg',
          title: 'Visual Proof: 64 + 192 Zeros vs. 256 Real Samples',
          subtitle: 'Same FFT length (N_fft = 256), completely different resolving power',
          tag: 'Side-by-Side Diagram',
          fragments: 2,
          takeaway:
            'Two tones separated by Δf = 0.8 · (f_s / N_data) remain fused regardless of zero-padding factor, yet snap cleanly apart once N_data increases.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <svg
                  viewBox="0 0 760 225"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Comparison of zero-padded 64-sample FFT showing one merged peak versus 256 real samples showing two resolved peaks"
                >
                  {/* Left: Zero padded 64 + 192 zeros */}
                  <rect x="16" y="16" width="352" height="193" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                  <text x="192" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">
                    64 Real + 192 Zeros (N_fft = 256)
                  </text>
                  <line x1="36" y1="154" x2="348" y2="154" stroke="var(--border-strong)" />
                  {/* Wide merged hump */}
                  <path
                    d="M36,150 Q65,134 90,148 Q118,128 138,144 Q165,64 192,62 Q219,64 246,144 Q266,128 294,148 Q319,134 348,150"
                    fill="none"
                    stroke="var(--warn)"
                    strokeWidth="2.5"
                  />
                  {/* Dense sampling dots along the merged hump */}
                  {[140, 152, 164, 176, 188, 200, 212, 224, 236].map((cx) => {
                    const dy = Math.pow((cx - 192) / 52, 2) * 72;
                    return <circle key={cx} cx={cx} cy={62 + dy} r="2.6" fill="var(--accent)" />;
                  })}
                  {/* True tone dashed markers */}
                  <line x1="178" y1="50" x2="178" y2="154" stroke="var(--text-muted)" strokeDasharray="3 3" />
                  <line x1="206" y1="50" x2="206" y2="154" stroke="var(--text-muted)" strokeDasharray="3 3" />
                  <rect x="46" y="168" width="292" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                  <text x="192" y="186" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--warn)">
                    1 merged blob — dense dots, zero extra detail
                  </text>

                  {/* Right: 256 real samples */}
                  <rect x="392" y="16" width="352" height="193" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="568" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
                    256 Real Samples (N_fft = 256)
                  </text>
                  <line x1="412" y1="154" x2="724" y2="154" stroke="var(--border-strong)" />
                  {/* Two crisp resolved narrow spikes */}
                  <path
                    d="M412,152 L495,152 Q522,150 536,144 Q548,136 554,62 Q560,122 568,142 Q576,122 582,62 Q588,136 600,144 Q614,150 641,152 L724,152"
                    fill="none"
                    stroke="var(--ok)"
                    strokeWidth="2.5"
                  />
                  <line x1="554" y1="50" x2="554" y2="154" stroke="var(--text-muted)" strokeDasharray="3 3" />
                  <line x1="582" y1="50" x2="582" y2="154" stroke="var(--text-muted)" strokeDasharray="3 3" />
                  <circle cx="554" cy="62" r="3.4" fill="var(--ok)" />
                  <circle cx="582" cy="62" r="3.4" fill="var(--ok)" />
                  <rect x="422" y="168" width="292" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="568" y="186" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ok)">
                    Main lobe 4× narrower — 2 tones resolved!
                  </text>
                </svg>
              </Fragment>

              <Fragment index={1}>
                <MathFormula
                  display
                  tex="\Delta f_{\text{bin}} = \frac{f_s}{N_{\text{fft}}} \qquad \text{vs.} \qquad \Delta f_{\text{Rayleigh}} = k_w \cdot \frac{f_s}{N_{\text{data}}} = \frac{k_w}{T}"
                />
              </Fragment>

              <Fragment index={2}>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Here <MathFormula tex="k_w" /> is the window&rsquo;s resolution factor (roughly{' '}
                  <strong>1.0</strong> for Rectangular, <strong>1.44–2.0</strong> for Hann,{' '}
                  <strong>1.68–3.0</strong> for Blackman depending on -3 dB vs. null-to-null criterion), and{' '}
                  <MathFormula tex="T = N_{\text{data}}/f_s" /> is the actual observation duration in seconds.
                  Notice <MathFormula tex="N_{\text{fft}}" /> does not even appear in the Rayleigh limit!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Both panels above run a <strong>256-point FFT</strong> — the exact same CPU work, the exact
                same number of frequency bins returned in the output array.
              </p>
              <p>
                Yet the left panel fed the FFT only 64 real measurements and padded the remaining 192 slots
                with zeros. Those extra 192 output points simply trace along the smooth orange curve of the
                64-sample Dirichlet kernel. Because the two dashed true frequencies sit closer together than
                the 64-sample main lobe width, the blue dots show one single broad peak.
              </p>
              <p>
                On the right, capturing 256 genuine time samples quadruples <MathFormula tex="T" />, shrinking
                the main lobe by 4× and dropping a deep valley cleanly between the two tones.
              </p>
            </div>
          ),
        },
        {
          id: 'zp-worked-example',
          title: 'Worked Example: Designing Capture Duration for Two Close Tones',
          subtitle: 'Hand calculations at fs = 1024 Hz showing when zero-padding helps vs. fails',
          tag: 'Hand Worked Example',
          fragments: 1,
          takeaway:
            'To separate tones spaced by Δf Hz with a window of main-lobe factor k_w, you must capture at least T ≥ k_w / Δf seconds of real data.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="panel-box">
                  <h4 className="panel-box-title">Scenario: f_s = 1024 Hz, Tones at 100 Hz and 108 Hz (Δf = 8 Hz)</h4>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Configuration</th>
                        <th>Real Samples N_data</th>
                        <th>FFT Size N_fft</th>
                        <th>Bin Spacing Δf_bin</th>
                        <th>True Limit (Rect / Hann)</th>
                        <th>100 &amp; 108 Hz Resolved?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Baseline capture</td>
                        <td className="mono">64 (62.5 ms)</td>
                        <td className="mono">64</td>
                        <td className="mono">16.0 Hz</td>
                        <td className="mono">16.0 Hz / 23.0 Hz</td>
                        <td style={{ color: 'var(--danger)', fontWeight: 700 }}>NO — fused</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>16× zero-padded</td>
                        <td className="mono">64 (62.5 ms)</td>
                        <td className="mono">1024</td>
                        <td className="mono">1.0 Hz</td>
                        <td className="mono">16.0 Hz / 23.0 Hz</td>
                        <td style={{ color: 'var(--danger)', fontWeight: 700 }}>NO — still fused!</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>2× longer record</td>
                        <td className="mono">128 (125 ms)</td>
                        <td className="mono">128</td>
                        <td className="mono">8.0 Hz</td>
                        <td className="mono">8.0 Hz / 11.5 Hz</td>
                        <td style={{ color: 'var(--warn)', fontWeight: 700 }}>Rect barely / Hann NO</td>
                      </tr>
                      <tr className="state-trace-row changed">
                        <td style={{ fontWeight: 600 }}>4× longer record</td>
                        <td className="mono">256 (250 ms)</td>
                        <td className="mono">256</td>
                        <td className="mono">4.0 Hz</td>
                        <td className="mono">4.0 Hz / 5.8 Hz</td>
                        <td style={{ color: 'var(--ok)', fontWeight: 700 }}>YES — both clean!</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Rule of Thumb for Spectral Peak Finding">
                  <div style={{ fontSize: '0.85rem', lineHeight: 1.55 }}>
                    Choose <MathFormula tex="N_{\text{data}}" /> first from physics (required Rayleigh
                    resolution <MathFormula tex="T \ge k_w / \Delta f" />). Only <em>then</em> zero-pad by{' '}
                    <strong>2×–4×</strong> (or use parabolic/Quinn interpolation on the log-magnitude peak) to
                    suppress scalloping loss and measure peak frequency accurately without wasting CPU on 16×
                    zero-padding.
                  </div>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize this two-step engineering recipe because it eliminates guesswork on every RF,
                vibration, and audio project:
              </p>
              <p>
                <strong>Step 1 (Physics):</strong> Two equal tones are 8 Hz apart. Under a Hann window (whose
                −3 dB width is 1.44 bins, so safe separation is roughly 1.5–2 bins), you need bin width{' '}
                <MathFormula tex="\le 4\text{ Hz}" />, so <MathFormula tex="T \ge 1/4 = 0.25\text{ s}" />,
                meaning <MathFormula tex="N_{\text{data}} = 256" /> real samples at 1024 Hz.
              </p>
              <p>
                <strong>Step 2 (Measurement):</strong> Once the two peaks are resolved, if you want to know
                whether a single isolated peak is at 100.0 Hz or 100.4 Hz, <em>that</em> is when 2×–4×
                zero-padding (or a 3-point quadratic peak fit on <MathFormula tex="\log|X[k]|" />) shines!
              </p>
            </div>
          ),
        },
        {
          id: 'zp-aliasing-in-time-metrics',
          title: 'DTFT Sampling Duality and Scalloping-Loss Gains',
          subtitle: 'Exact algebraic equivalence and measurable zero-padding benefits',
          tag: 'Analysis · Metrics',
          fragments: 1,
          takeaway:
            'Zero-padding yields genuine wins in peak amplitude accuracy (removing scalloping loss) while leaving two-tone resolution strictly flat.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="panel-box">
                  <h4 className="panel-box-title">Why Zero-Padding Equals Exact DTFT Sampling</h4>
                  <MathFormula
                    display
                    tex="X_{\text{zp}}[k] = \sum_{n=0}^{N_{\text{fft}}-1} x_{\text{zp}}[n]\, e^{-j\frac{2\pi}{N_{\text{fft}}}kn} = \sum_{n=0}^{N_{\text{data}}-1} x[n]\, e^{-j\omega_k n} = X\big(e^{j\omega_k}\big)\Big|_{\omega_k = \frac{2\pi k}{N_{\text{fft}}}}"
                  />
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Appended terms (<MathFormula tex="n \ge N_{\text{data}}" />) multiply by zero and drop out
                    of the sum identically. Thus <MathFormula tex="X_{\text{zp}}[k]" /> evaluates the exact
                    same continuous DTFT <MathFormula tex="X(e^{j\omega})" /> on a denser grid{' '}
                    <MathFormula tex="\omega_k = 2\pi k / N_{\text{fft}}" />.
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <MetricChart
                  title="Worst-Case Scalloping Loss (dB drop for off-bin pure tone)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Rectangular (1× pad)',
                      sublabel: 'Worst case at half-bin Δk = 0.5',
                      value: 3.92,
                      displayValue: '−3.92 dB',
                      tone: 'danger',
                    },
                    {
                      label: 'Hann (1× pad)',
                      sublabel: 'Wider main lobe softens drop',
                      value: 1.42,
                      displayValue: '−1.42 dB',
                      tone: 'warn',
                    },
                    {
                      label: 'Blackman (1× pad)',
                      sublabel: '3× wide main lobe flattens crest',
                      value: 1.1,
                      displayValue: '−1.10 dB',
                      tone: 'teal',
                    },
                    {
                      label: 'Rectangular (2× pad)',
                      sublabel: 'Worst case moves to Δk = 0.25',
                      value: 0.91,
                      displayValue: '−0.91 dB',
                      tone: 'accent',
                    },
                    {
                      label: 'Hann (4× pad)',
                      sublabel: 'Peak accuracy < 1% amplitude error',
                      value: 0.09,
                      displayValue: '−0.09 dB',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Lower is better (0 dB = exact peak amplitude recovery). Note: Flat-top windows achieve < 0.02 dB scalloping loss even at 1× pad for calibration meters."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Scalloping loss happens when a pure tone sits exactly halfway between two FFT bins (say bin
                10.5). Neither bin 10 nor bin 11 catches the top of the main lobe, so a naive{' '}
                <MathFormula tex="\max|X[k]|" /> reads <strong>−3.92 dB</strong> (36% amplitude error!) for
                a rectangular window.
              </p>
              <p>
                Look at the chart: simply adding <strong>2×–4× zero-padding</strong> pulls Hann&rsquo;s worst
                scalloping error down from 1.42 dB to a tiny <strong>0.09 dB</strong>. That is why
                zero-padding is genuinely useful in production — just never confuse it with resolving two
                close signals!
              </p>
            </div>
          ),
        },
        {
          id: 'zp-check-resolution',
          title: 'Retrieval Check: Zero-Padding vs. Capture Duration',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Understanding',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Vibration sensor | fs = 2000 Hz | Goal: resolve two equal-strength gear tones at 400 Hz and 405 Hz (Δf = 5 Hz)"
              prompt="An engineer captures N_data = 100 samples (50 ms) and plans to zero-pad to N_fft = 4096. Which statement is right?"
              options={[
                {
                  id: 'a',
                  label: 'Zero-padding to 4096 yields 0.49 Hz bin spacing, cleanly splitting 400 and 405 Hz',
                  detail: 'Bin spacing Δf = 2000/4096 = 0.49 Hz is well under 5 Hz.',
                },
                {
                  id: 'b',
                  label: 'Switching from Rectangular to Blackman on the same 100 samples will split the two peaks',
                  detail: 'Blackman has better side lobes so it sharpens close peaks.',
                },
                {
                  id: 'c',
                  label: 'Applying a 4096-point Kaiser window to the 100 real samples + 3996 zeros fixes resolution',
                  detail: 'Kaiser optimizes energy concentration over all 4096 points.',
                },
                {
                  id: 'd',
                  label: 'It fails — 50 ms gives a ≥ 20 Hz Rayleigh limit; capture at least N_data ≥ 400–600 real samples first',
                  detail: 'True resolution scales with 1/T = fs/N_data, not fs/N_fft.',
                },
              ]}
              correctId="d"
              explanation="With only 50 ms of data (N_data = 100 at 2000 Hz), the rectangular Rayleigh limit is already 1/0.05 s = 20 Hz — four times too wide to separate 400 Hz and 405 Hz! Zero-padding to 4096 only samples that 20 Hz-wide main lobe at 0.49 Hz spacing. Worse, switching to Blackman makes the main lobe ~2.4–3× wider still. You must collect at least T = 0.2 s (400 samples) for Rectangular or ~0.3–0.4 s (600–800 samples) for Hann."
            />
          ),
          notes: (
            <div>
              <p>
                Every distracting option here represents a real mistake made in engineering interviews and
                hardware bring-up reviews. Always check <MathFormula tex="T = N_{\text{data}} / f_s" /> first
                before looking at <MathFormula tex="N_{\text{fft}}" />.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'window-functions-and-lab',
      number: '1.3',
      title: 'Hann, Hamming, Blackman & Kaiser Windows + Interactive Lab',
      depth: 'mechanism',
      summary:
        'Master the main-lobe width vs. peak side-lobe trade-off, learn coherent gain vs. ENBW scaling, compare exact Harris (1978) metrics, and explore live in the DFT Spectrum Analyzer Lab.',
      prerequisites: ['Section 1.1 & 1.2 DFT Leakage and Rayleigh Resolution'],
      terms: [
        'Coherent Gain',
        'ENBW',
        'Peak Side-Lobe Level',
        'Roll-Off Rate',
        'Hann Window',
        'Hamming Window',
        'Blackman Window',
        'Kaiser Window',
        'COLA',
      ],
      slides: [
        {
          id: 'win-vocab-primer',
          title: 'Trading Sharpness for Silence: Why We Taper the Frame Edges',
          subtitle: 'Vocabulary primer for window function metrics',
          tag: 'Motivation · Primer',
          fragments: 2,
          takeaway:
            'Tapering w[n] smoothly to zero erases the periodic seam cliff — suppressing side lobes by 30 to 90 dB in exchange for a modestly wider main lobe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.87rem', lineHeight: 1.5 }}>
                  <div>
                    <strong>Dynamic-Range Crisis:</strong> You are measuring a <strong>−60 dB</strong> distortion
                    harmonic sitting 5 bins away from a <strong>0 dB</strong> fundamental carrier. A rectangular
                    window&rsquo;s side lobes hover near <strong>−13 dB to −25 dB</strong> — completely burying
                    the harmonic under fake leakage!
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Amplitude &amp; Noise Metrics</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--accent)' }}>Coherent Gain (CG)</strong>
                        <span>Mean of w[n]: scales pure-tone peak height</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--purple)' }}>ENBW (bins)</strong>
                        <span>Noise-bandwidth multiplier for broadband PSD</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--ok)' }}>COLA</strong>
                        <span>Constant Overlap-Add property for STFT/audio</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Spectral Shape Metrics</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--danger)' }}>Peak Side Lobe (PSL)</strong>
                        <span>Tallest spurious skirt relative to main peak (dB)</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--warn)' }}>Roll-off (dB/oct)</strong>
                        <span>How fast far-away side lobes fade with Δf</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--teal)' }}>Kaiser β</strong>
                        <span>Single knob smoothly trading width vs. PSL</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                  <div style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>
                    <strong>No Free Lunch (Heisenberg–Gabor Uncertainty):</strong> Smoothly pinching the signal
                    toward zero at <span className="mono">n = 0</span> and <span className="mono">n = N−1</span>{' '}
                    effectively shortens the active capture duration. Shorter active time <em>always</em> widens
                    the main lobe — so every window chooses a point on the Pareto frontier between{' '}
                    <strong>frequency selectivity</strong> (narrow lobe) and <strong>dynamic range</strong>{' '}
                    (low side lobes).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A window <MathFormula tex="w[n]" /> is simply a bell-shaped weight curve multiplied
                element-by-element against your captured frame: <MathFormula tex="x_w[n] = x[n]\cdot w[n]" />.
              </p>
              <p>
                Pay special attention to the two different scaling constants — confusing them is one of the
                most common bugs in production instrumentation:
              </p>
              <ul>
                <li>
                  <strong>Measuring a single sine tone&rsquo;s amplitude:</strong> divide by{' '}
                  <strong>Coherent Gain</strong> (<MathFormula tex="\sum w[n]" />).
                </li>
                <li>
                  <strong>Measuring broadband noise PSD (V²/Hz):</strong> divide by{' '}
                  <strong>power gain</strong> (<MathFormula tex="\sum w[n]^2" />), which differs by the{' '}
                  <strong>ENBW</strong> factor!
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'win-family-svg',
          title: 'Time-Domain Tapers and Their Frequency-Domain Footprints',
          subtitle: 'How endpoint smoothness directly governs side-lobe height and decay',
          tag: 'Visual Comparison',
          fragments: 2,
          takeaway:
            'Continuity of w[n] and its derivatives at the endpoints controls the far side-lobe decay rate: jump → −6 dB/oct, smooth zero slope → −18 dB/oct.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <svg
                  viewBox="0 0 760 220"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Schematic comparison of time-domain window envelopes and frequency-domain log-magnitude responses"
                >
                  {/* Left box: Time Domain */}
                  <rect x="16" y="16" width="336" height="188" rx="8" fill="var(--bg)" stroke="var(--border)" />
                  <text x="184" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                    Time Domain: Taper w[n]
                  </text>
                  <line x1="40" y1="168" x2="328" y2="168" stroke="var(--border-strong)" />
                  {/* Rectangular */}
                  <path d="M52,168 L52,62 L316,62 L316,168" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
                  {/* Hamming (tiny pedestal!) */}
                  <path d="M52,159 Q118,159 184,62 Q250,159 316,159" fill="none" stroke="var(--warn)" strokeWidth="1.9" />
                  {/* Hann */}
                  <path d="M52,168 C108,168 128,62 184,62 C240,62 260,168 316,168" fill="none" stroke="var(--accent)" strokeWidth="2.3" />
                  {/* Blackman (narrower bell) */}
                  <path d="M52,168 C126,168 148,62 184,62 C220,62 242,168 316,168" fill="none" stroke="var(--ok)" strokeWidth="2.3" />
                  <text x="184" y="186" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                    Hamming leaves a 0.08 edge pedestal → −6 dB/oct roll-off
                  </text>

                  {/* Right box: Frequency Domain (Log dB) */}
                  <rect x="372" y="16" width="372" height="188" rx="8" fill="var(--bg)" stroke="var(--border)" />
                  <text x="558" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                    Frequency Domain: |W(e^jω)| (schematic dB)
                  </text>
                  {/* Grid */}
                  <line x1="398" y1="60" x2="722" y2="60" stroke="var(--border)" />
                  <line x1="398" y1="98" x2="722" y2="98" stroke="var(--border)" strokeDasharray="3 3" />
                  <line x1="398" y1="136" x2="722" y2="136" stroke="var(--border)" strokeDasharray="3 3" />
                  <line x1="398" y1="168" x2="722" y2="168" stroke="var(--border-strong)" />
                  <text x="394" y="64" textAnchor="end" fontSize="9.5" fill="var(--text-faint)" fontFamily="var(--font-mono)">0</text>
                  <text x="394" y="102" textAnchor="end" fontSize="9.5" fill="var(--text-faint)" fontFamily="var(--font-mono)">−30</text>
                  <text x="394" y="140" textAnchor="end" fontSize="9.5" fill="var(--text-faint)" fontFamily="var(--font-mono)">−60</text>
                  {/* Rect curve: narrow lobe, high -13 dB side lobes */}
                  <path
                    d="M402,168 L402,60 Q416,60 422,155 Q432,76 446,155 Q460,86 476,155 Q494,94 516,155 Q540,100 572,155 Q610,106 655,155 Q692,112 722,155"
                    fill="none"
                    stroke="var(--danger)"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                    opacity="0.85"
                  />
                  {/* Hann curve: 2x wider lobe, -31.5 dB first lobe, steep decay */}
                  <path
                    d="M402,168 L402,60 Q432,60 444,160 Q462,102 480,162 Q502,124 528,164 Q560,144 600,165 Q652,156 722,166"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.1"
                  />
                  {/* Blackman curve: 3x wider lobe, -58 dB side lobes */}
                  <path
                    d="M402,168 L402,60 Q446,60 468,164 Q492,135 516,166 Q548,148 592,167 Q646,158 722,167"
                    fill="none"
                    stroke="var(--ok)"
                    strokeWidth="2.2"
                  />
                  <text x="558" y="186" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                    Distance from center bin (Δk →)
                  </text>
                </svg>
              </Fragment>

              <Fragment index={1}>
                <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', fontSize: '0.8rem', flexWrap: 'wrap' }}>
                  <span><strong style={{ color: 'var(--danger)' }}>┅ Rectangular</strong> (−13.3 dB)</span>
                  <span><strong style={{ color: 'var(--warn)' }}>― Hamming</strong> (−42.7 dB, 0.08 step)</span>
                  <span><strong style={{ color: 'var(--accent)' }}>― Hann</strong> (−31.5 dB, −18 dB/oct)</span>
                  <span><strong style={{ color: 'var(--ok)' }}>― Blackman</strong> (−58.1 dB, −18 dB/oct)</span>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Smoothness Law of Fourier Decay">
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                    Every extra continuous derivative at the endpoints buys another <strong>−6 dB/octave</strong>{' '}
                    of far side-lobe roll-off! Rectangular &amp; Hamming have a step jump (0 continuous
                    derivatives → −6 dB/oct). Hann &amp; Blackman vanish smoothly with zero slope (→ −18
                    dB/oct).
                  </div>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the time-domain geometry explains the frequency-domain mystery!
                Rectangular drops vertically from 1 to 0 at both edges — giving the worst side lobes.
              </p>
              <p>
                <strong>Hamming</strong> is a clever trick: it tunes the raised cosine slightly (0.54 / 0.46
                instead of 0.5 / 0.5) so the first side lobe cancels all the way down to{' '}
                <strong>−42.7 dB</strong>. However, leaving a tiny 0.08 step at the edges limits its far
                roll-off to −6 dB/octave — so far away from the main lobe, <strong>Hann</strong> actually
                beats Hamming!
              </p>
            </div>
          ),
        },
        {
          id: 'win-formulas-comparison',
          title: 'Closed-Form Equations: Cosine-Sum & Kaiser–Bessel Windows',
          subtitle: 'Exact formulas and periodic vs. symmetric endpoint subtleties',
          tag: 'Formal Definitions',
          fragments: 1,
          takeaway:
            'Use periodic endpoints (divide by N) for FFT spectral analysis; use symmetric endpoints (divide by N−1) for linear-phase FIR filter design.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Hann (Raised Cosine)</h4>
                    <MathFormula tex="w[n] = 0.5 - 0.5\cos\!\left(\frac{2\pi n}{N}\right)" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Zero at n = 0; exact 50% overlap COLA sum w[n]+w[n+N/2] = 1. Default general-purpose
                      spectral window.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Hamming (First-Lobe Cancel)</h4>
                    <MathFormula tex="w[n] = 0.54 - 0.46\cos\!\left(\frac{2\pi n}{N}\right)" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Classic speech/MFCC window. Suppresses adjacent −42.7 dB interference, tiny 0.08 edge
                      pedestal.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Blackman (3-Term Cosine)</h4>
                    <MathFormula tex="w[n] = 0.42 - 0.5\cos\!\left(\frac{2\pi n}{N}\right) + 0.08\cos\!\left(\frac{4\pi n}{N}\right)" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      −58.1 dB peak side lobe for high dynamic range audio/ADC testing. (4-term Blackman–Harris
                      reaches −92 dB!)
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                      Kaiser–Bessel (Parameter β)
                    </h4>
                    <MathFormula
                      tex="w[n] = \frac{I_0\!\left(\beta\sqrt{1 - \left(\frac{2n}{N-1}-1\right)^2}\right)}{I_0(\beta)}"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      I₀ is the 0th-order modified Bessel function. Approximates optimal Slepian (DPSS) energy
                      concentration inside main lobe.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="SciPy / NumPy Endpoint Trap: sym=True vs. fftbins=True">
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <span className="mono">np.hanning(N)</span> divides by <span className="mono">N − 1</span>{' '}
                    (symmetric, for FIR filters), which puts a duplicate zero at both ends and slightly breaks
                    exact DFT-bin cancellation and COLA! For FFT analysis and STFT overlap-add, always request{' '}
                    <strong>periodic</strong> mode (<span className="mono">scipy.signal.windows.hann(N, sym=False)</span>).
                  </div>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why <strong>Kaiser</strong> is the favorite of DSP library authors: instead of memorizing
                a dozen named windows, one continuous knob <MathFormula tex="\beta" /> sweeps smoothly across
                the entire Pareto curve:
              </p>
              <ul>
                <li><MathFormula tex="\beta = 0" /> → Rectangular (−13.3 dB)</li>
                <li><MathFormula tex="\beta = 5.0" /> → Hamming-like (−37 dB)</li>
                <li><MathFormula tex="\beta = 6.0" /> → Hann-like (−44 dB)</li>
                <li><MathFormula tex="\beta = 8.6" /> → Blackman–Harris range (−63 dB)</li>
                <li><MathFormula tex="\beta = 14.0" /> → Ultra-deep −100+ dB (beyond 16-bit ADC floor!)</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'win-metrics-chart',
          title: 'Reference Metrics: Harris (1978) Window Trade-Off Table',
          subtitle: 'Quantitative side-lobe attenuation, coherent gain, ENBW, and lobe widths',
          tag: 'Reference Data',
          fragments: 1,
          takeaway:
            'Moving from Rectangular to Blackman–Harris trades 2× wider −3 dB main lobe for an extraordinary +79 dB gain in side-lobe suppression.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Peak Side-Lobe Attenuation (higher = cleaner dynamic range, dB)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    { label: 'Rectangular', sublabel: 'Main lobe (-3 dB): 0.89 bins', value: 13.3, displayValue: '13.3 dB', tone: 'danger' },
                    { label: 'Hann', sublabel: 'Main lobe (-3 dB): 1.44 bins', value: 31.5, displayValue: '31.5 dB', tone: 'accent' },
                    { label: 'Hamming', sublabel: 'Main lobe (-3 dB): 1.30 bins', value: 42.7, displayValue: '42.7 dB', tone: 'warn' },
                    { label: 'Blackman', sublabel: 'Main lobe (-3 dB): 1.68 bins', value: 58.1, displayValue: '58.1 dB', tone: 'teal' },
                    { label: 'Kaiser (β = 8.6)', sublabel: 'Main lobe (-3 dB): 1.75 bins', value: 63.0, displayValue: '63.0 dB', tone: 'purple' },
                    { label: 'Blackman–Harris (4-term)', sublabel: 'Main lobe (-3 dB): 1.90 bins', value: 92.0, displayValue: '92.0 dB', tone: 'ok' },
                  ]}
                  footnote="Source: classic Harris (1978) Proc. IEEE window catalog, asymptotic large-N values."
                />
              </Fragment>

              <Fragment index={1}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Window</th>
                      <th>Coherent Gain</th>
                      <th>ENBW (bins)</th>
                      <th>−3 dB Width</th>
                      <th>Null-to-Null</th>
                      <th>Roll-Off</th>
                      <th>Best Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Rectangular</td>
                      <td className="mono">1.000</td>
                      <td className="mono">1.00</td>
                      <td className="mono">0.89 bins</td>
                      <td className="mono">2.0 bins</td>
                      <td className="mono">−6 dB/oct</td>
                      <td>Transients, synchronous capture</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Hann</td>
                      <td className="mono">0.500</td>
                      <td className="mono">1.50</td>
                      <td className="mono">1.44 bins</td>
                      <td className="mono">4.0 bins</td>
                      <td className="mono">−18 dB/oct</td>
                      <td>General audio, STFT, vibration</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Hamming</td>
                      <td className="mono">0.540</td>
                      <td className="mono">1.36</td>
                      <td className="mono">1.30 bins</td>
                      <td className="mono">4.0 bins</td>
                      <td className="mono">−6 dB/oct</td>
                      <td>Speech / MFCC, close interferer</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Blackman</td>
                      <td className="mono">0.420</td>
                      <td className="mono">1.73</td>
                      <td className="mono">1.68 bins</td>
                      <td className="mono">6.0 bins</td>
                      <td className="mono">−18 dB/oct</td>
                      <td>Harmonic distortion, 12–16b ADC</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Blackman–Harris</td>
                      <td className="mono">0.359</td>
                      <td className="mono">2.00</td>
                      <td className="mono">1.90 bins</td>
                      <td className="mono">8.0 bins</td>
                      <td className="mono">−6 dB/oct</td>
                      <td>16–24b ADC SFDR, RF spurs</td>
                    </tr>
                  </tbody>
                </table>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the <strong>ENBW column</strong> (Equivalent Noise Bandwidth): a Blackman–Harris window
                collects <strong>2.00×</strong> as much white noise power per bin as a rectangular window —
                raising the apparent broadband noise floor by +3.0 dB unless you normalize by{' '}
                <MathFormula tex="\sum w[n]^2" />!
              </p>
              <p>
                Also remember that for a 24-bit ADC (theoretical dynamic range ≈ 144 dB), Hann (−31.5 dB) or
                even Blackman (−58 dB) will expose side lobes way above the converter floor whenever the signal
                is off-bin — which is why audio analyzers default to Blackman–Harris (−92 dB) or Kaiser (β ≈ 14).
              </p>
            </div>
          ),
        },
        {
          id: 'win-interactive-lab',
          title: 'Interactive Lab: Spectral Leakage, Windows & Two-Tone Resolution',
          subtitle: 'Experiment live with an N = 64 real-time FFT analyzer',
          tag: 'Interactive Lab',
          fragments: 0,
          visual: <SpectralLeakageWindowLab />,
          notes: (
            <div>
              <p>Run these <strong>four quick experiments</strong> right inside the lab:</p>
              <ol>
                <li>
                  <strong>Trigger Leakage:</strong> Click <em>Integer Bin (8.0)</em>, then{' '}
                  <em>Worst Leakage (8.5)</em>. Watch the Rectangular noise floor explode from −100 dB up to
                  −13 dB!
                </li>
                <li>
                  <strong>Bust the Zero-Padding Myth:</strong> Stay at 8.5 with Rectangular, then toggle
                  Zero-pad factor <code>1× → 4× → 16×</code>. Watch the blue DFT dots multiply smoothly along
                  the exact same gray DTFT curve — main-lobe width never shrinks.
                </li>
                <li>
                  <strong>Weak-Tone Dynamic Range:</strong> Click <em>Weak-Tone Test (−40 dB)</em>. Under
                  Rectangular/Hann the −40 dB purple tone vanishes inside side lobes. Switch to{' '}
                  <strong>Blackman</strong> or <strong>Kaiser (β ≥ 8)</strong> and watch it pop cleanly into view!
                </li>
                <li>
                  <strong>Close Equal Tones:</strong> Click <em>Close Equal Tones</em> (Δk = 1.4 bins). Now{' '}
                  <strong>Rectangular</strong> separates them while <strong>Blackman</strong> merges them into
                  one hump — proving there is no single &ldquo;best&rdquo; window.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'win-check-selection',
          title: 'Retrieval Check: Choosing a Window & Scaling Correctly',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Understanding',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="16-bit ADC SFDR test (dynamic range ~96 dB) | Non-coherent sine wave | Measuring both tone peak amplitude AND noise floor PSD"
              prompt="You apply a Hann window (CG = 0.50, ENBW = 1.50) and compute the DFT. Which pair of statements is accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Tone amplitude needs 1/CG = 2× scaling; noise PSD needs 1/Σw[n]² (accounting for ENBW = 1.50), AND Hann is still too leaky for −85 dB spurs',
                  detail: 'Hann peak side lobe is −31.5 dB; Blackman–Harris (−92 dB) or high-β Kaiser is required.',
                },
                {
                  id: 'b',
                  label: 'Both tone amplitude and broadband noise PSD should be divided by CG² = 0.25',
                  detail: 'A single scaling factor handles coherent and incoherent signals identically.',
                },
                {
                  id: 'c',
                  label: 'Hann side lobes drop below −95 dB as soon as you apply 8× zero-padding',
                  detail: 'Zero-padding increases dynamic range by suppressing side lobes.',
                },
                {
                  id: 'd',
                  label: 'Hamming has faster far roll-off than Hann, so Hamming is always preferable for −85 dB spurs',
                  detail: 'Hamming beats Hann at every offset frequency.',
                },
              ]}
              correctId="a"
              explanation="Coherent tones add in voltage (scale by Σw[n] = N·CG), whereas uncorrelated white noise adds in power (scale by Σw[n]² = N·CG²·ENBW). Dividing noise PSD by CG² instead of Σw[n]² causes a +1.76 dB (10·log10(1.5)) error! Equally critical: Hann's −31.5 dB first side lobe still masks nearby −85 dB ADC spurs even if zero-padded — you need Blackman–Harris (−92 dB) or Kaiser (β ≈ 12–14)."
            />
          ),
          notes: (
            <div>
              <p>
                Two classic senior-level interview insights live in this single question: separating{' '}
                <strong>coherent amplitude gain</strong> from <strong>incoherent noise power gain</strong>,
                and recognizing that window side-lobe floor must be strictly deeper than the weakest spur you
                need to certify.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
