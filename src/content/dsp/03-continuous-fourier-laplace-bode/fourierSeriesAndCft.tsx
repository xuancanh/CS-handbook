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

function OrthogonalityPhasorSvg() {
  return (
    <svg
      viewBox="0 0 760 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Unit circle phasor diagram comparing matched harmonic frequencies that accumulate area versus mismatched harmonic frequencies that cancel to zero over one period"
    >
      {/* Left panel: matched k = m */}
      <rect x="16" y="14" width="352" height="216" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="34" y="39" fontSize="13" fontWeight="700" fill="var(--ok)">
        Matched Frequency (k = m): Reinforces
      </text>
      <circle cx="118" cy="130" r="62" fill="var(--bg-stage)" stroke="var(--ok)" strokeWidth="1.5" opacity="0.9" />
      <line x1="48" y1="130" x2="188" y2="130" stroke="var(--text-faint)" strokeWidth="1" />
      <line x1="118" y1="60" x2="118" y2="200" stroke="var(--text-faint)" strokeWidth="1" />
      {/* Phasor parked at +1 + j0 */}
      <line x1="118" y1="130" x2="178" y2="130" stroke="var(--ok)" strokeWidth="3.5" />
      <circle cx="178" cy="130" r="5" fill="var(--ok)" />
      <text x="178" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        e^(j0) = 1
      </text>
      {/* Constant integral box */}
      <rect x="206" y="80" width="142" height="96" rx="8" fill="var(--bg-stage)" stroke="var(--ok-border)" />
      <text x="277" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Product stays at +1
      </text>
      <line x1="222" y1="126" x2="332" y2="126" stroke="var(--ok)" strokeWidth="3" />
      <rect x="222" y="126" width="110" height="22" fill="var(--ok)" opacity="0.22" />
      <line x1="222" y1="148" x2="332" y2="148" stroke="var(--text-faint)" strokeWidth="1" />
      <text x="277" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)" fontFamily="var(--font-mono)">
        ∫₀ᵀ 1 dt = T
      </text>
      <text x="192" y="212" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Only harmonic k = m survives division by T
      </text>

      {/* Right panel: mismatched k != m */}
      <rect x="392" y="14" width="352" height="216" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="410" y="39" fontSize="13" fontWeight="700" fill="var(--warn)">
        Mismatched (k ≠ m): Exact Cancellation
      </text>
      <circle cx="494" cy="130" r="62" fill="var(--bg-stage)" stroke="var(--warn)" strokeWidth="1.5" opacity="0.9" />
      <line x1="424" y1="130" x2="564" y2="130" stroke="var(--text-faint)" strokeWidth="1" />
      <line x1="494" y1="60" x2="494" y2="200" stroke="var(--text-faint)" strokeWidth="1" />
      {/* Balanced symmetric phasors around circle */}
      {[0, 90, 180, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x2 = 494 + 58 * Math.cos(rad);
        const y2 = 130 - 58 * Math.sin(rad);
        return (
          <g key={deg}>
            <line x1="494" y1="130" x2={x2} y2={y2} stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 2" />
            <circle cx={x2} cy={y2} r="4" fill="var(--warn)" />
          </g>
        );
      })}
      <text x="494" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        |k−m| full turns
      </text>
      {/* Sine wave cancellation box */}
      <rect x="582" y="80" width="142" height="96" rx="8" fill="var(--bg-stage)" stroke="var(--warn-border)" />
      <text x="653" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        + and − lobes cancel
      </text>
      <line x1="598" y1="133" x2="708" y2="133" stroke="var(--text-faint)" strokeWidth="1" />
      <path d="M598,133 Q625,99 653,133 Q680,167 708,133" fill="var(--warn)" fillOpacity="0.22" stroke="var(--warn)" strokeWidth="2.4" />
      <text x="653" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)" fontFamily="var(--font-mono)">
        ∫₀ᵀ e^(jΔωt) dt = 0
      </text>
      <text x="568" y="212" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Every integer spin averages to zero at origin
      </text>
    </svg>
  );
}

function SquareWavePartialSumSvg() {
  const buildWave = (harmonics: number[]) => {
    const pts: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const t = (i / 200) * 2.0; // 0 to T=2
      let y = 0;
      for (const k of harmonics) {
        y += (4 / (Math.PI * k)) * Math.sin(Math.PI * k * t);
      }
      const x = 52 + (t / 2.0) * 320;
      const py = 122 - y * 56;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Square wave reconstruction using 1, 3, and 5 odd harmonics alongside its discrete line spectrum"
    >
      {/* Left: time domain partial sums */}
      <rect x="16" y="12" width="382" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="34" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Time-Domain Partial Sums (T = 2, ω₀ = π)
      </text>
      {/* Target ideal square wave */}
      <path
        d="M52,122 L52,66 L212,66 L212,178 L372,178 L372,122"
        fill="none"
        stroke="var(--text-faint)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <line x1="48" y1="122" x2="378" y2="122" stroke="var(--border-strong)" strokeWidth="1" />
      <path d={buildWave([1])} fill="none" stroke="var(--teal)" strokeWidth="1.8" opacity="0.7" />
      <path d={buildWave([1, 3])} fill="none" stroke="var(--purple)" strokeWidth="1.8" opacity="0.8" />
      <path d={buildWave([1, 3, 5])} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="64" y="54" fontSize="10" fontWeight="600" fill="var(--accent)">
        N=5 (blue) · N=3 (purple) · N=1 (teal)
      </text>
      <text x="212" y="198" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        t = 0 → 1 → 2 (one full period T = 2)
      </text>

      {/* Right: discrete magnitude spectrum |c_k| */}
      <rect x="414" y="12" width="330" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="432" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Line Spectrum |cₖ| (Even k = 0!)
      </text>
      <line x1="444" y1="168" x2="722" y2="168" stroke="var(--text-secondary)" strokeWidth="1.4" />
      {[
        { k: 0, amp: 0, label: '0' },
        { k: 1, amp: 2 / Math.PI, label: '1' },
        { k: 2, amp: 0, label: '2' },
        { k: 3, amp: 2 / (3 * Math.PI), label: '3' },
        { k: 4, amp: 0, label: '4' },
        { k: 5, amp: 2 / (5 * Math.PI), label: '5' },
        { k: 6, amp: 0, label: '6' },
      ].map((bar, idx) => {
        const x = 460 + idx * 40;
        const h = bar.amp * 165;
        return (
          <g key={bar.k}>
            {bar.amp > 0 ? (
              <>
                <line x1={x} y1={168} x2={x} y2={168 - h} stroke="var(--accent)" strokeWidth="4" />
                <circle cx={x} cy={168 - h} r="4.5" fill="var(--accent)" />
                <text x={x} y={168 - h - 8} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {bar.amp.toFixed(2)}
                </text>
              </>
            ) : (
              <circle cx={x} cy={168} r="3" fill="var(--text-faint)" />
            )}
            <text x={x} y={185} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              k={bar.k}
            </text>
          </g>
        );
      })}
      <text x="583" y="203" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Odd harmonics decay slowly as 2/(kπ)
      </text>
    </svg>
  );
}

function FsToCftBridgeSvg() {
  const panels = [
    {
      x: 16,
      title: 'T = 2 (Sparse Lines)',
      spacing: 'Δω = π rad/s',
      bars: [-3, -2, -1, 0, 1, 2, 3],
      scale: Math.PI,
      color: 'var(--teal)',
    },
    {
      x: 266,
      title: 'T = 8 (Denser Lines)',
      spacing: 'Δω = π/4 rad/s',
      bars: Array.from({ length: 25 }, (_, i) => i - 12),
      scale: Math.PI / 4,
      color: 'var(--purple)',
    },
    {
      x: 516,
      title: 'T → ∞ (Continuous CFT)',
      spacing: 'Δω → dω (smooth sinc)',
      bars: [],
      scale: 1,
      color: 'var(--accent)',
    },
  ];

  const sincPts = () => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const u = ((i / 140) - 0.5) * 20; // -10 to +10 rad/s
      const val = Math.abs(u) < 1e-4 ? 1 : Math.sin(u) / u;
      const px = 532 + (i / 140) * 196;
      const py = 148 - val * 86;
      pts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <svg
      viewBox="0 0 760 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Transition from discrete Fourier series line spectra at T=2 and T=8 to the continuous Fourier transform sinc envelope as T approaches infinity"
    >
      {panels.map((p, idx) => (
        <g key={p.title}>
          <rect x={p.x} y="14" width="228" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x={p.x + 114} y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={p.color}>
            {p.title}
          </text>
          <line x1={p.x + 18} y1="148" x2={p.x + 210} y2="148" stroke="var(--text-faint)" strokeWidth="1.2" />
          {/* Envelope ghost */}
          {idx < 2 && (
            <path
              d={Array.from({ length: 80 }, (_, i) => {
                const u = ((i / 79) - 0.5) * 20;
                const val = Math.abs(u) < 1e-4 ? 1 : Math.sin(u) / u;
                const px = p.x + 18 + (i / 79) * 192;
                const py = 148 - val * 86;
                return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
              }).join(' ')}
              fill="none"
              stroke="var(--text-faint)"
              strokeWidth="1.1"
              strokeDasharray="3 3"
              opacity="0.7"
            />
          )}
          {p.bars.map((k) => {
            const u = k * p.scale;
            if (Math.abs(u) > 9.6) return null;
            const val = Math.abs(u) < 1e-4 ? 1 : Math.sin(u) / u;
            const px = p.x + 114 + (u / 10) * 96;
            const py = 148 - val * 86;
            return (
              <g key={k}>
                <line x1={px} y1="148" x2={px} y2={py} stroke={p.color} strokeWidth={idx === 0 ? 3 : 1.7} />
                <circle cx={px} cy={py} r={idx === 0 ? 3.2 : 2.1} fill={p.color} />
              </g>
            );
          })}
          {idx === 2 && (
            <path d={sincPts()} fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeWidth="2.5" />
          )}
          <text x={p.x + 114} y="180" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {p.spacing}
          </text>
        </g>
      ))}
    </svg>
  );
}

const WINDOW_CODE = `import numpy as np

fs = 1024.0
t = np.arange(0, 1.0, 1.0 / fs)
# Continuous tone NOT aligned to an integer bin (10.5 Hz)
x = np.cos(2 * np.pi * 10.5 * t)

# 1. Rectangular truncation (raw finite slice)
rect_spec = np.fft.rfft(x) / len(x)

# 2. Hann window with coherent amplitude & energy normalization
w = np.hanning(len(x))
hann_spec = np.fft.rfft(x * w) / np.sum(w)

# 3. Verify discrete Parseval energy conservation
energy_time = np.sum(np.abs(x) ** 2)
X_full = np.fft.fft(x)
energy_freq = np.sum(np.abs(X_full) ** 2) / len(x)

assert np.isclose(energy_time, energy_freq, rtol=1e-12)
peak_rect_db = 20 * np.log10(np.max(np.abs(rect_spec)))
peak_hann_db = 20 * np.log10(np.max(np.abs(hann_spec)))`;

export const fourierSeriesAndCftTopic: Topic = {
  id: 'fourier-series-and-cft',
  number: '3.1',
  title: 'Fourier Series & Continuous-Time Fourier Transform',
  summary:
    'Decompose periodic signals into orthogonal harmonics, bridge line spectra to the continuous Fourier transform (CFT), apply duality, modulation, and Parseval energy conservation, and avoid spectral leakage in numerical pipelines.',
  status: 'ready',
  sections: [
    {
      id: 'fourier-series-orthogonality',
      number: '3.1.1',
      title: 'Fourier Series: Orthogonality & Periodic Spectra',
      depth: 'concept',
      summary:
        'Why periodic signals project cleanly onto orthogonal spinning phasors, worked by hand on a square wave with exact Gibbs overshoot and Dirichlet convergence rules.',
      terms: [
        'Fourier series',
        'Fundamental frequency',
        'Harmonic',
        'Orthogonality',
        'Gibbs phenomenon',
        'Dirichlet conditions',
      ],
      slides: [
        {
          id: 'fs-intro-vocab',
          title: 'Why Break Waves into Spinning Circles?',
          subtitle: 'Any well-behaved repeating signal is a weighted recipe of pure sinusoidal frequencies',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Orthogonality turns a messy curve-fitting problem into independent single-frequency inner products.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Engineering Problem</div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A violin note, a PWM motor drive, and a switching power rail all repeat every{' '}
                  <MathFormula tex="T" /> seconds—yet none of them looks like a simple sine wave.
                  If we know how a circuit responds to a single pure frequency, we can predict its
                  exact output for <strong>every</strong> periodic wave by splitting the input into
                  simple spinning complex exponentials and summing the responses.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Core Vocabulary (Plain English)
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong>Period T</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Repeat interval (seconds)</span>
                      </div>
                      <div className="kv-row">
                        <strong>Fundamental ω₀ = 2π/T</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Lowest base spin rate (rad/s)</span>
                      </div>
                      <div className="kv-row">
                        <strong>Harmonic kω₀</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Integer multiple k ∈ ℤ of ω₀</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Complex Basis Symbols
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <MathFormula tex="e^{jk\omega_0 t}" />
                        <span style={{ color: 'var(--text-muted)' }}>Unit-circle phasor spinning k×</span>
                      </div>
                      <div className="kv-row">
                        <MathFormula tex="c_k \in \mathbb{C}" />
                        <span style={{ color: 'var(--text-muted)' }}>Amplitude & phase weight</span>
                      </div>
                      <div className="kv-row">
                        <strong>Orthogonality</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Distinct spins average to zero</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Key Mental Model">
                  Think of multiplying <MathFormula tex="x(t)" /> by{' '}
                  <MathFormula tex="e^{-jk\omega_0 t}" /> as putting on a pair of{' '}
                  <strong>stroboscopic glasses</strong> spinning at speed{' '}
                  <MathFormula tex="k\omega_0" />. Only the matching component stands still and
                  accumulates area; every other harmonic spins around the origin and cancels out.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Linear time-invariant (LTI) systems love complex exponentials{' '}
                <MathFormula tex="e^{j\omega t}" /> because they are <strong>eigenfunctions</strong>:
                put a sinusoid in, and the exact same frequency comes out—only scaled and phase-shifted.
              </p>
              <p>
                Before reading any formula, lock in the vocabulary on the slide: <MathFormula tex="T" />{' '}
                is the repeat period in seconds, <MathFormula tex="\omega_0 = 2\pi / T" /> is the
                fundamental angular frequency in radians per second, and the integers{' '}
                <MathFormula tex="k = \dots, -1, 0, +1, +2, \dots" /> index the harmonics.
              </p>
            </>
          ),
        },
        {
          id: 'fs-orthogonality-svg',
          title: 'Orthogonality on the Unit Circle',
          subtitle: 'Why multiplying by a conjugate basis vector isolates one frequency without interference',
          tag: 'Visual Intuition',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <OrthogonalityPhasorSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ textAlign: 'center' }}>
                  <MathFormula
                    tex="\frac{1}{T}\int_0^T e^{jm\omega_0 t}\,e^{-jk\omega_0 t}\,dt = \delta_{mk} = \begin{cases} 1 & \text{if } m = k \\ 0 & \text{if } m \neq k \end{cases}"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the diagram. When we want to measure how much of harmonic{' '}
                <MathFormula tex="k" /> hides inside a signal <MathFormula tex="x(t)" />, we multiply{' '}
                <MathFormula tex="x(t)" /> by the <em>opposite-spinning</em> test phasor{' '}
                <MathFormula tex="e^{-jk\omega_0 t}" /> and average over one exact period{' '}
                <MathFormula tex="T" />.
              </p>
              <p>
                <strong>Left panel (k = m):</strong> The exponents cancel to{' '}
                <MathFormula tex="e^{j(m-k)\omega_0 t} = e^{0} = 1" />. The arrow parks firmly at{' '}
                <MathFormula tex="+1" /> for the entire period, so the integral builds a steady
                rectangle of area <MathFormula tex="T" />. Dividing by <MathFormula tex="T" />{' '}
                recovers <MathFormula tex="c_k" /> cleanly.
              </p>
              <p>
                <strong>Right panel (k ≠ m):</strong> The difference{' '}
                <MathFormula tex="m - k" /> is a nonzero integer, so the product phasor completes an
                exact integer number of full revolutions during <MathFormula tex="T" />. Every
                positive real lobe matches an equal negative real lobe, and every imaginary lobe
                cancels too—leaving identically <strong>zero</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'fs-square-wave-example',
          title: 'Hand-Worked Example: 50% Square Wave',
          subtitle: 'Compute c₀, c₁, c₂, c₃ step-by-step for x(t) = ±1 with period T = 2',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SquareWavePartialSumSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, fontSize: '0.84rem' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Step 1: Define x(t) & DC Term c₀
                    </div>
                    <MathFormula tex="x(t) = \begin{cases}+1 & 0 < t < 1 \\ -1 & 1 < t < 2\end{cases},\; T = 2,\; \omega_0 = \pi" display />
                    <MathFormula tex="c_0 = \frac{1}{2}\left(\int_0^1 1\,dt + \int_1^2 (-1)\,dt\right) = 0" display />
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, fontSize: '0.84rem' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Step 2: Harmonics k ≠ 0
                    </div>
                    <MathFormula tex="c_k = \frac{1}{2}\!\left[\frac{1 - e^{-jk\pi}}{jk\pi} - \frac{e^{-jk\pi} - 1}{jk\pi}\right] = \frac{1 - (-1)^k}{jk\pi}" display />
                    <div style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
                      <strong>Even k:</strong> <MathFormula tex="c_2 = c_4 = 0" /> ·{' '}
                      <strong>Odd k:</strong> <MathFormula tex="c_1 = -j\frac{2}{\pi},\; c_3 = -j\frac{2}{3\pi}" />
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Sanity check at t = 0.5 s (true value = +1.00):</strong>{' '}
                    1 term (<MathFormula tex="\frac{4}{\pi}" />) = <strong>1.273</strong> →
                    2 terms (<MathFormula tex="\frac{4}{\pi}(1 - \frac{1}{3})" />) = <strong>0.849</strong> →
                    3 terms (<MathFormula tex="\frac{4}{\pi}(1 - \frac{1}{3} + \frac{1}{5})" />) = <strong>1.104</strong>.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how pairing opposite complex terms <MathFormula tex="c_k e^{jk\pi t} + c_{-k} e^{-jk\pi t}" />{' '}
                yields pure real sines: <MathFormula tex="\frac{4}{k\pi}\sin(k\pi t)" />. That matches
                our symmetry check immediately: <MathFormula tex="x(t)" /> is an <strong>odd</strong>{' '}
                function around <MathFormula tex="t = 0" />, so no cosines can appear.
              </p>
              <p>
                Look at the decay rate <MathFormula tex="1/k" />. Because the square wave has sharp
                instantaneous jumps (discontinuities), its high-frequency harmonics shrink slowly.
                Smooth signals like a triangle wave decay much faster (<MathFormula tex="1/k^2" />).
              </p>
            </>
          ),
        },
        {
          id: 'fs-formal-derivation',
          title: 'Complex Fourier Series, Dirichlet Rules & Gibbs Overshoot',
          subtitle: 'Formal synthesis/analysis pair and why discontinuous jumps always ring by ~8.95%',
          tag: 'Formal Theory',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Fourier Series Analysis, Synthesis & Parseval Power"
                revealAllByDefault
                steps={[
                  {
                    label: 'Synthesis equation (build x(t) from harmonics)',
                    tex: 'x(t) = \\sum_{k=-\\infty}^{\\infty} c_k e^{jk\\omega_0 t}, \\qquad \\omega_0 = \\frac{2\\pi}{T}',
                    note: 'x(t) is T-periodic; c_k are complex weights; j is the imaginary unit (j² = −1).',
                  },
                  {
                    label: 'Analysis equation (extract harmonic k via inner product)',
                    tex: 'c_k = \\frac{1}{T} \\int_{t_0}^{t_0+T} x(t)\\, e^{-jk\\omega_0 t}\\, dt',
                    note: 'Any full interval [t₀, t₀+T] gives the exact same coefficient c_k.',
                  },
                  {
                    label: 'Parseval average-power identity',
                    tex: 'P_{\\text{avg}} = \\frac{1}{T}\\int_0^T |x(t)|^2\\,dt = \\sum_{k=-\\infty}^{\\infty} |c_k|^2',
                    note: 'Total average signal power equals the sum of squared harmonic magnitudes.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Gibbs Phenomenon Never Vanishes!">
                  Under <strong>Dirichlet conditions</strong> (finite absolute integral, finite
                  extrema, finite jump discontinuities per period), the series converges to the
                  midpoint at jumps. Even at <MathFormula tex="N = 10{,}000" /> harmonics, a sharp
                  step still overshoots by <strong>~8.95% of the jump height</strong> on each side—the
                  ringing spike only gets narrower, never shorter.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that the mean-square error <MathFormula tex="\int |x(t) - x_N(t)|^2 dt" />{' '}
                <em>does</em> converge to zero as <MathFormula tex="N \to \infty" /> because the
                width of the Gibbs ear shrinks like <MathFormula tex="1/N" />. However, the peak
                height stays pinned at <MathFormula tex="\frac{1}{\pi}\int_0^\pi \frac{\sin u}{u}\,du - \frac{1}{2} \approx 0.08949" />.
              </p>
              <p>
                In hardware and audio DSP, this is why hard brick-wall low-pass filtering creates
                audible pre-ringing around sharp drum transients!
              </p>
            </>
          ),
        },
        {
          id: 'fs-check-question',
          title: 'Retrieval Check: Orthogonality & Harmonic Symmetry',
          subtitle: 'Predict which harmonic coefficients vanish and why',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A periodic signal x(t) has period T = 4 s and satisfies half-wave symmetry: x(t + T/2) = −x(t) for every t."
              prompt="Which statement about its complex Fourier series coefficients cₖ is guaranteed to be TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'All odd harmonics vanish (c₁ = c₃ = c₅ = 0)',
                  detail: 'Only DC and even multiples of ω₀ remain.',
                },
                {
                  id: 'b',
                  label: 'All even harmonics including DC vanish (c₀ = c₂ = c₄ = 0)',
                  detail: 'Integrating over [0, T/2] and [T/2, T] cancels whenever (−1)^k = +1.',
                },
                {
                  id: 'c',
                  label: 'Every coefficient cₖ is purely real',
                  detail: 'No imaginary sine terms can exist.',
                },
                {
                  id: 'd',
                  label: 'The Gibbs overshoot drops to 0% at discontinuities',
                  detail: 'Half-wave symmetry eliminates ringing spikes.',
                },
              ]}
              correctId="b"
              explanation="Splitting the analysis integral at T/2 and substituting u = t − T/2 introduces e^(−jkπ) = (−1)^k. Because x(u + T/2) = −x(u), we factor out [1 − (−1)^k]. Whenever k is even (including k = 0), 1 − 1 = 0, so every even harmonic vanishes identically!"
            />
          ),
          notes: (
            <p>
              This exact half-wave symmetry check is why balanced AC power inverters and symmetric
              50%-duty PWM clocks produce zero DC offset and zero even-order harmonic distortion.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cft-duality-parseval-modulation',
      number: '3.1.2',
      title: 'CFT: Duality, Parseval & Modulation',
      depth: 'mechanism',
      summary:
        'Stretch the period T to infinity to turn discrete line spectra into continuous Fourier transforms, then master duality, AM frequency shifting, and Parseval energy conservation.',
      terms: [
        'Continuous-Time Fourier Transform (CFT)',
        'Sinc function',
        'Time-frequency duality',
        'Modulation property',
        'Parseval theorem',
        'Energy spectral density',
      ],
      slides: [
        {
          id: 'cft-intro-primer',
          title: 'From Line Spectra to Continuous Densities',
          subtitle: 'What happens to Fourier harmonics when a pulse happens only once and never repeats?',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'A non-repeating finite-energy pulse has a continuous continuum of frequencies, not discrete lines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Fourier Series Is Not Enough</div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A radar chirp, a dropped glass, or a single Ethernet voltage pulse does{' '}
                  <strong>not</strong> repeat forever. To analyze it, we pretend it repeats with
                  period <MathFormula tex="T" /> and then let <MathFormula tex="T \to \infty" />. As
                  the period grows, the harmonic spacing <MathFormula tex="\Delta\omega = 2\pi/T" />{' '}
                  shrinks to zero—melting discrete bars into a smooth continuous density{' '}
                  <MathFormula tex="X(j\omega)" />.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      New Symbols & Concepts
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <MathFormula tex="X(j\omega)" />
                        <span style={{ color: 'var(--text-muted)' }}>Spectral density (amplitude·s)</span>
                      </div>
                      <div className="kv-row">
                        <MathFormula tex="|X(j\omega)|^2" />
                        <span style={{ color: 'var(--text-muted)' }}>Energy spectral density (ESD)</span>
                      </div>
                      <div className="kv-row">
                        <strong>Duality</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Time & frequency swap shapes</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Two Core Transforms
                    </div>
                    <MathFormula tex="X(j\omega) = \int_{-\infty}^{\infty} x(t)\,e^{-j\omega t}\,dt" display />
                    <MathFormula tex="x(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty} X(j\omega)\,e^{j\omega t}\,d\omega" display />
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Watch the 1/(2π) Factor">
                  In angular-frequency convention (<MathFormula tex="\omega" /> in rad/s), the
                  inverse transform carries <MathFormula tex="\frac{1}{2\pi}" />. In ordinary Hz
                  convention (<MathFormula tex="f" />), <MathFormula tex="e^{-j2\pi ft}" /> is
                  symmetric with <strong>no</strong> prefactor on either integral.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of <MathFormula tex="X(j\omega)" /> as <strong>spectral density</strong> (energy
              amplitude per radian-per-second), not the amplitude of a single sine wave. That is why
              its units are volts-times-seconds, and why the sum over harmonics turns into an integral
              weighted by <MathFormula tex="d\omega / (2\pi)" />.
            </p>
          ),
        },
        {
          id: 'cft-bridge-svg',
          title: 'Stretching the Period: FS → CFT Bridge',
          subtitle: 'Watch a rectangular pulse train melt into a continuous sinc(ω/π) spectrum',
          tag: 'Visual Intuition',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FsToCftBridgeSvg />
              <Fragment index={1}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.85rem' }}>
                    <strong>Notice the envelope stays identical:</strong> Increasing{' '}
                    <MathFormula tex="T" /> packs more harmonic lines under the exact same{' '}
                    <MathFormula tex="\text{sinc}" /> curve while individual amplitudes{' '}
                    <MathFormula tex="c_k = X(jk\omega_0)/T" /> shrink proportionally to{' '}
                    <MathFormula tex="1/T" />.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Scan left to right. Every panel shows the spectrum of a single width-2 rectangular
                pulse repeated every <MathFormula tex="T" /> seconds.
              </p>
              <p>
                At <MathFormula tex="T = 2" /> (spacing <MathFormula tex="\Delta\omega = \pi" />),
                you only sample the dashed <MathFormula tex="\text{sinc}" /> envelope at wide
                intervals—in fact, every nonzero integer multiple lands right on a zero crossing!
                At <MathFormula tex="T = 8" />, four times as many lines appear inside
                every lobe. As <MathFormula tex="T \to \infty" />, the gap{' '}
                <MathFormula tex="\Delta\omega = 2\pi/T" /> vanishes and the discrete sum becomes a
                Riemann integral!
              </p>
            </>
          ),
        },
        {
          id: 'cft-rect-worked',
          title: 'Hand-Worked Example: Rectangular Pulse → Sinc & Parseval',
          subtitle: 'Evaluate X(jω) at key frequencies and verify total energy in both domains',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Step 1: Integrate Pulse on [−1, +1]
                  </div>
                  <MathFormula tex="x(t) = \begin{cases} 1 & |t| \le 1 \\ 0 & |t| > 1 \end{cases}" display />
                  <MathFormula tex="X(j\omega) = \int_{-1}^{1} e^{-j\omega t}\,dt = \frac{e^{j\omega} - e^{-j\omega}}{j\omega} = \frac{2\sin\omega}{\omega}" display />
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Step 2: Plug In Concrete Frequencies
                  </div>
                  <div className="kv-list" style={{ marginTop: 6 }}>
                    <div className="kv-row">
                      <MathFormula tex="\omega = 0" />
                      <span className="mono">X(0) = 2.000 (pulse area)</span>
                    </div>
                    <div className="kv-row">
                      <MathFormula tex="\omega = \pi/2" />
                      <span className="mono">4/π ≈ 1.273</span>
                    </div>
                    <div className="kv-row">
                      <MathFormula tex="\omega = \pi" />
                      <span className="mono">2 sin(π)/π = 0 (1st null)</span>
                    </div>
                    <div className="kv-row">
                      <MathFormula tex="\omega = 3\pi/2" />
                      <span className="mono">−4/(3π) ≈ −0.424</span>
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Step 3: Exact Parseval Energy Check
                  </div>
                  <MathFormula
                    tex="E_t = \int_{-1}^{1} 1^2\,dt = 2 \qquad \Longleftrightarrow \qquad E_\omega = \frac{1}{2\pi}\int_{-\infty}^{\infty} \frac{4\sin^2\omega}{\omega^2}\,d\omega = \frac{2}{\pi}\cdot\pi = 2"
                    display
                  />
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Time-Bandwidth Uncertainty">
                  Make the pulse <strong>half as wide</strong> (<MathFormula tex="|t| \le 0.5" />)
                  and the first spectral null jumps from <MathFormula tex="\pi" /> to{' '}
                  <MathFormula tex="2\pi" />—twice as wide! You can never squeeze a signal arbitrarily
                  tight in both time and frequency simultaneously.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note that we used the unnormalized physics/math sinc here ({' '}
              <MathFormula tex="\sin(\omega)/\omega" />). Whenever you read a paper or call{' '}
              <code>np.sinc(u)</code> in Python, check the definition: NumPy defines{' '}
              <MathFormula tex="\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}" />, which places
              the first zero at <MathFormula tex="u = 1" /> instead of <MathFormula tex="\pi" />.
            </p>
          ),
        },
        {
          id: 'cft-properties-derivation',
          title: 'Duality, Modulation & Parseval Theorem',
          subtitle: 'Three algebraic shortcuts that power radio links, OFDM, and optical physics',
          tag: 'Formal Theory',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="High-Leverage CFT Properties"
                revealAllByDefault
                steps={[
                  {
                    label: 'Time-Frequency Duality',
                    tex: 'x(t) \\xleftrightarrow{\\mathcal{F}} X(j\\omega) \\implies X(jt) \\xleftrightarrow{\\mathcal{F}} 2\\pi\\, x(-\\omega)',
                    note: 'A sinc pulse in time has a brick-wall rectangular spectrum in frequency—the ideal low-pass filter!',
                  },
                  {
                    label: 'Frequency Shifting (Complex Modulation)',
                    tex: 'x(t)\\,e^{j\\omega_c t} \\xleftrightarrow{\\mathcal{F}} X\\big(j(\\omega - \\omega_c)\\big)',
                    note: 'Multiplying by carrier ω_c translates the entire baseband spectrum rightward by ω_c without distortion.',
                  },
                  {
                    label: 'Cosine AM Modulation (Two Sidebands)',
                    tex: 'x(t)\\cos(\\omega_c t) \\xleftrightarrow{\\mathcal{F}} \\tfrac{1}{2}X\\big(j(\\omega - \\omega_c)\\big) + \\tfrac{1}{2}X\\big(j(\\omega + \\omega_c)\\big)',
                    note: 'Real carrier splits baseband energy equally into upper (+ω_c) and lower (−ω_c) half-height copies.',
                  },
                  {
                    label: 'Parseval Energy Conservation',
                    tex: '\\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |X(j\\omega)|^2\\,d\\omega',
                    note: 'The Fourier transform is a unitary rotation (up to 1/2π): zero energy is ever created or destroyed.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, fontSize: '0.84rem' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Real Signal Symmetry
                    </div>
                    If <MathFormula tex="x(t) \in \mathbb{R}" />, then{' '}
                    <MathFormula tex="X(-j\omega) = X^*(j\omega)" /> (Hermitian symmetric): even
                    magnitude, odd phase. Negative frequencies carry zero new information.
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, fontSize: '0.84rem' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Convolution Theorem
                    </div>
                    <MathFormula tex="(x * h)(t) \xleftrightarrow{\mathcal{F}} X(j\omega)\,H(j\omega)" />.
                    Expensive time-domain filtering becomes simple pointwise multiplication in
                    frequency!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Every Wi-Fi, 5G, and FM radio transceiver rides directly on the modulation property:
              baseband data pulses <MathFormula tex="x(t)" /> are shifted up to a GHz carrier{' '}
              <MathFormula tex="\omega_c" /> so they propagate cleanly through antennas without
              colliding with neighboring channels.
            </p>
          ),
        },
        {
          id: 'cft-check-question',
          title: 'Retrieval Check: Modulation & Parseval Energy',
          subtitle: 'Predict the total energy of a cosine-modulated pulse',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A real baseband pulse x(t) has bandwidth |ω| ≤ 10 rad/s and total energy E = ∫|x(t)|² dt = 12 J. It is multiplied by a high-frequency carrier cos(1000 t) to form y(t) = x(t) cos(1000 t)."
              prompt="Assuming no overlap between the shifted sidebands, what is the total energy of y(t) and where does its spectrum sit?"
              options={[
                {
                  id: 'a',
                  label: '12 J, centered solely at ω = +1000 rad/s',
                  detail: 'One full-height copy shifted right.',
                },
                {
                  id: 'b',
                  label: '3 J, split between ω = ±1000 rad/s',
                  detail: 'Each sideband has amplitude 1/2 so energy quarters.',
                },
                {
                  id: 'c',
                  label: '12 J, split equally at ω = ±1000 rad/s',
                  detail: 'Conservation of energy keeps 12 J intact.',
                },
                {
                  id: 'd',
                  label: '6 J, split equally between ω = ±1000 rad/s (3 J each)',
                  detail: 'Amplitude scales by 1/2, so squared magnitude scales by 1/4 per sideband (2 × 1/4 = 1/2).',
                },
              ]}
              correctId="d"
              explanation="Because cos(1000 t) = ½e^(j1000t) + ½e^(−j1000t), the spectrum splits into two non-overlapping half-amplitude copies at ±1000 rad/s. By Parseval's theorem, energy scales with amplitude squared: (½)² E + (½)² E = ¼(12) + ¼(12) = 6 J!"
            />
          ),
          notes: (
            <p>
              This exact factor-of-½ shows up in RF link budgets too: multiplying by{' '}
              <MathFormula tex="\cos(\omega_c t)" /> averages <MathFormula tex="\cos^2(\omega_c t) = 1/2" />,
              dropping signal power by <strong>3.01 dB</strong> unless you normalize the carrier by{' '}
              <MathFormula tex="\sqrt{2}" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cft-internals-sota',
      number: '3.1.3',
      title: 'Windowing, Leakage & Modern Spectral Estimation',
      depth: 'internals',
      summary:
        'Why finite-length capture breaks CFT purity, Python verification of Parseval & Hann windowing, sidelobe vs mainlobe trade-offs, and 2024–2026 SOTA spectral methods.',
      terms: [
        'Spectral leakage',
        'Hann window',
        'Sidelobe rejection',
        'Scalloping loss',
        'Multitaper (DPSS)',
        'FINUFFT',
      ],
      slides: [
        {
          id: 'cft-code-walkthrough',
          title: 'Discretizing the CFT: Truncation, Windowing & Parseval',
          subtitle: 'Python walkthrough comparing rectangular truncation vs Hann windowing on a 10.5 Hz tone',
          tag: 'Code Internals',
          fragments: 0,
          visual: (
            <CodeWalkthrough
              title="Windowing & Discrete Parseval Verification"
              filename="spectral_leakage.py"
              language="python"
              code={WINDOW_CODE}
              steps={[
                {
                  title: 'Off-bin continuous tone',
                  lines: [3, 4, 5, 6],
                  tag: 'SETUP',
                  explanation:
                    'Sampling 1 second at 1024 Hz gives 1 Hz bin spacing. A 10.5 Hz cosine sits halfway between bins 10 and 11, maximizing discontinuity at the wraparound seam.',
                },
                {
                  title: 'Rectangular window leakage',
                  lines: [8, 9],
                  tag: 'NAIVE',
                  explanation:
                    'Taking a finite slice implicitly multiplies by a boxcar pulse. Its sinc spectrum smears energy across dozens of neighboring bins, burying weak nearby tones.',
                },
                {
                  title: 'Coherent Hann normalization',
                  lines: [11, 12, 13],
                  tag: 'FIX',
                  explanation:
                    'Multiplying by a smooth Hann taper drives both endpoints to zero. Dividing by sum(w)—NOT len(x)—restores the true sinusoid peak amplitude (coherent gain correction).',
                },
                {
                  title: 'Unitary Parseval assertion',
                  lines: [15, 16, 17, 18, 20],
                  tag: 'INVARIANT',
                  explanation:
                    'Because NumPy fft() omits 1/N on forward transform, dividing frequency energy by N matches time-domain energy to machine precision (~1e−15 relative error).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In real production telemetry (vibration sensors, radar IQ, audio analyzers), forgetting{' '}
              <code>np.sum(w)</code> for amplitude peaks—or <code>np.sum(w**2)</code> for noise power
              spectral density (PSD)—quietly introduces a <strong>6.02 dB</strong> (2×) amplitude error
              or <strong>4.26 dB</strong> power error with a Hann window.
            </p>
          ),
        },
        {
          id: 'cft-window-metrics',
          title: 'Window Sidelobe Rejection Cost Model',
          subtitle: 'Every dB of sidelobe suppression widens the mainlobe and blurs closely spaced tones',
          tag: 'Trade-off Chart',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Peak Sidelobe Attenuation (dB below mainlobe — higher is cleaner)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Rectangular (Boxcar)',
                    sublabel: 'Mainlobe: 0.89 bin (sharpest)',
                    value: 13.3,
                    displayValue: '13.3 dB',
                    tone: 'danger',
                  },
                  {
                    label: 'Hann',
                    sublabel: 'Mainlobe: 1.44 bin (general purpose)',
                    value: 31.5,
                    displayValue: '31.5 dB',
                    tone: 'warn',
                  },
                  {
                    label: 'Hamming',
                    sublabel: 'Mainlobe: 1.30 bin (speech / LPC)',
                    value: 42.7,
                    displayValue: '42.7 dB',
                    tone: 'teal',
                  },
                  {
                    label: 'Blackman-Harris (4-term)',
                    sublabel: 'Mainlobe: 1.90 bin (audio / RF)',
                    value: 92.0,
                    displayValue: '92.0 dB',
                    tone: 'ok',
                  },
                  {
                    label: 'Kaiser (β = 14)',
                    sublabel: 'Mainlobe: ~2.1 bin (tunable)',
                    value: 112.0,
                    displayValue: '112 dB',
                    tone: 'purple',
                  },
                ]}
                footnote="Approximate −3 dB mainlobe widths shown in bins; deeper suppression costs frequency resolution."
              />
              <Fragment index={1}>
                <Callout kind="production" title="Choosing a Window in 5 Seconds">
                  Need to split two equal-strength tones sitting 1.2 bins apart? Use{' '}
                  <strong>Rectangular</strong>. Measuring a tiny −80 dBc spur next to a huge RF
                  carrier? Use <strong>Blackman-Harris</strong> or <strong>Kaiser</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              There is no free lunch in finite-time spectral analysis—this is the discrete face of
              the time-frequency uncertainty principle. Tapering samples near the edges lowers the
              effective duration, broadening the central peak while dramatically knocking down the
              distant sidelobe wings.
            </p>
          ),
        },
        {
          id: 'cft-sota-triage',
          title: '2024–2026 SOTA & Staff Production Triage',
          subtitle: 'Modern non-uniform transforms, multitaper estimators, and subtle production bugs',
          tag: 'SOTA & Triage',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    2024–2026 SOTA Spectral Methods
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Multitaper (DPSS / Slepian):</strong> Averages orthogonal tapers for
                      low-variance EEG, seismology, and telemetry PSDs without losing edge data.
                    </li>
                    <li>
                      <strong>GPU Non-Uniform FFT (cuFINUFFT / FINUFFT v2.x):</strong> Evaluates exact
                      continuous-coordinate Fourier integrals for MRI and radio astronomy at{' '}
                      <MathFormula tex="O(N \log N + M)" />.
                    </li>
                    <li>
                      <strong>Fourier Neural Operators (FNO):</strong> Solve PDEs by learning linear
                      weights directly on low-order continuous Fourier modes.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Staff Triage Checklist
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Phantom −6 dB gain drop:</strong> Applied Hann window and divided by{' '}
                      <MathFormula tex="N" /> instead of <MathFormula tex="\sum w[n]" />.
                    </li>
                    <li>
                      <strong>Double-counted Nyquist / DC:</strong> Multiplying one-sided{' '}
                      <code>rfft</code> bins by 2 at index 0 or <MathFormula tex="N/2" /> breaks
                      Parseval!
                    </li>
                    <li>
                      <strong>Clock drift leakage:</strong> Non-coherent sampling smears a sharp
                      carrier into false adjacent sidebands mimicking phase noise.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Continuous vs Discrete Bridge">
                  Every modern FNO and neural audio codec operates on truncated, windowed approximations
                  of the CFT. Verifying Parseval energy conservation in CI catches 90% of silent FFT
                  normalization regressions before models ever train.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note on one-sided real FFTs: for an even-length signal, every interior bin{' '}
              <MathFormula tex="1 \le k \le N/2 - 1" /> represents both <MathFormula tex="+k" /> and{' '}
              <MathFormula tex="-k" />, so its power doubles—but DC (<MathFormula tex="k=0" />) and
              Nyquist (<MathFormula tex="k=N/2" />) appear only once.
            </p>
          ),
        },
        {
          id: 'cft-internals-check',
          title: 'Retrieval Check: Windowing Trade-offs',
          subtitle: 'Diagnose why a weak adjacent tone disappeared in a spectrum analyzer',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An RF engineer captures a strong 0 dBm carrier at 100.5 bins alongside a tiny −60 dBc spur at 112.0 bins. With a Rectangular window, the spur is completely buried under a −28 dB leakage skirt."
              prompt="What is the BEST immediate fix to expose the −60 dBc spur?"
              options={[
                {
                  id: 'a',
                  label: 'Switch to a Blackman-Harris window (92 dB sidelobe rejection)',
                  detail: 'Suppresses the carrier leakage skirt well below −60 dBc while keeping bins separated.',
                },
                {
                  id: 'b',
                  label: 'Zero-pad the rectangular capture to 8× length',
                  detail: 'Interpolates the sinc shape smoothly without lowering sidelobes.',
                },
                {
                  id: 'c',
                  label: 'Switch from rfft to full complex fft',
                  detail: 'Produces identical positive-frequency bins and leakage.',
                },
                {
                  id: 'd',
                  label: 'Remove the 1/N Parseval scaling factor',
                  detail: 'Raises both carrier and spur equally without changing dynamic range.',
                },
              ]}
              correctId="a"
              explanation="Zero-padding only interpolates points on the SAME rectangular sinc envelope—it never knocks down the −13.3 dB first sidelobe! At 11.5 bins away, Blackman-Harris's slightly wider mainlobe (1.9 bins) easily separates the two tones while dropping the leakage skirt more than 60 dB below the spur."
            />
          ),
          notes: (
            <p>
              One of the most common interview myths is that zero-padding increases frequency
              resolution. Zero-padding smooths the curve (reducing scalloping loss), but only
              capturing <em>more seconds</em> of real data narrows the mainlobe!
            </p>
          ),
        },
      ],
    },
  ],
};
