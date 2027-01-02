import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function IirFamiliesSvg() {
  // Hand-plotted stylized magnitude response curves (passband 0..240, transition 240..330, stopband 330..620)
  const butter = 'M 60,60 L 175,61 Q 225,63 255,95 T 345,158 L 620,175';
  const cheby1 = 'M 60,64 Q 82,48 104,64 T 148,64 T 192,64 T 236,64 Q 250,74 268,125 T 345,168 L 620,177';
  const elliptic = 'M 60,64 Q 82,48 104,64 T 148,64 T 192,64 T 236,64 L 258,158 Q 290,140 322,162 T 395,162 T 470,162 T 545,162 L 620,152';
  return (
    <svg
      viewBox="0 0 680 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 680, margin: '0 auto' }}
      role="img"
      aria-label="Magnitude responses of Butterworth, Chebyshev Type I, and Elliptic IIR filter families"
    >
      {/* Passband & stopband shading */}
      <rect x="60" y="34" width="180" height="150" fill="var(--ok-soft)" opacity="0.45" />
      <rect x="280" y="34" width="340" height="150" fill="var(--danger-soft)" opacity="0.35" />
      <line x1="60" y1="184" x2="625" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="60" y1="30" x2="60" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="150" y="47" textAnchor="middle" fontSize="10" fill="var(--ok)" fontWeight="600">Passband</text>
      <text x="450" y="47" textAnchor="middle" fontSize="10" fill="var(--danger)" fontWeight="600">Stopband</text>

      <path d={butter} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <path d={cheby1} fill="none" stroke="var(--warn)" strokeWidth="2.1" strokeDasharray="6 3" />
      <path d={elliptic} fill="none" stroke="var(--purple)" strokeWidth="2.1" />

      <text x="52" y="62" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">0 dB</text>
      <text x="52" y="160" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">-As</text>
      <text x="240" y="200" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">ωp</text>
      <text x="280" y="200" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">ωs</text>

      {/* Legend */}
      <line x1="115" y1="215" x2="140" y2="215" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="146" y="218" fontSize="10.2" fill="var(--text)">Butterworth (flat)</text>
      <line x1="275" y1="215" x2="300" y2="215" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="6 3" />
      <text x="306" y="218" fontSize="10.2" fill="var(--text)">Chebyshev I (pass ripple)</text>
      <line x1="470" y1="215" x2="495" y2="215" stroke="var(--purple)" strokeWidth="2.2" />
      <text x="501" y="218" fontSize="10.2" fill="var(--text)">Elliptic (both ripple, min order)</text>
    </svg>
  );
}

export const dsp07FirAndIirDesignTopic: Topic = {
  id: 'fir-and-iir-design',
  number: '7.1',
  title: 'Linear-Phase FIR & Classical IIR Filter Design',
  summary:
    'Choosing between guaranteed-stable linear-phase FIR filters (Parks-McClellan/Remez equiripple) and steep recursive IIR families (Butterworth, Chebyshev, Elliptic) mapped from analog prototypes via the Bilinear Transform with pre-warping.',
  status: 'ready',
  sections: [
    {
      id: 'linear-phase-fir-remez',
      number: '7.1',
      title: 'Linear-Phase FIR Filters & Parks-McClellan (Remez) Design',
      depth: 'concept',
      summary:
        'Understand why symmetric FIR taps prevent waveform phase distortion, work a 3-tap FIR by hand, and see why equiripple Parks-McClellan beats windowed-sinc in tap efficiency.',
      terms: ['FIR', 'Linear Phase', 'Group Delay', 'Parks-McClellan', 'Remez Exchange', 'Equiripple'],
      slides: [
        {
          id: 'fir-primer',
          title: 'Two Ways to Build a Digital Filter: FIR vs. IIR',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'FIR uses only past inputs (always stable, exact linear phase); IIR adds feedback (steep roll-off with few taps, nonlinear phase).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">FIR (Finite Impulse Response)</div>
                  <MathFormula tex="y[n] = \sum_{k=0}^{N-1} b_k x[n-k]" />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    No feedback loop! Output depends only on the last <strong>N</strong> inputs. Always BIBO stable,
                    and can achieve <strong>exact linear phase</strong> (every frequency delayed equally).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">IIR (Infinite Impulse Response)</div>
                  <MathFormula tex="y[n] = \sum_{k=0}^{M} b_k x[n-k] - \sum_{m=1}^{K} a_m y[n-m]" />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    Includes feedback from past outputs. Achieves brick-wall cutoffs with <strong>5–15× fewer MACs</strong>,
                    but can go unstable if poles cross |z| = 1 and distorts phase near the cutoff.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Vocabulary Primer</div>
                  <div className="kv-list">
                    <div className="kv-row"><span><strong>Group delay τ_g(ω)</strong></span><span>-dφ(ω)/dω — the time delay (in samples) experienced by a frequency component ω.</span></div>
                    <div className="kv-row"><span><strong>Passband / Stopband</strong></span><span>Frequencies kept (ripple δ_p) vs. frequencies rejected (attenuation δ_s or A_s dB).</span></div>
                    <div className="kv-row"><span><strong>Transition width Δω</strong></span><span>Gap between passband edge ω_p and stopband edge ω_s; narrower = more taps!</span></div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="When Linear Phase Is Mandatory">
                  ECG diagnostics, digital modem pulse shaping, and image filtering require <strong>zero phase distortion</strong>{' '}
                  so pulse peaks and edges do not smear asymmetrically. Use symmetric FIR whenever waveform shape matters.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a filter as an equalizer in time. If low frequencies arrive 2 ms later than high frequencies, a
                sharp square wave or heartbeat spike rounds off into an unrecognizable lopsided blip—even if the
                <em>magnitude</em> spectrum looks textbook flat!
              </p>
              <p>
                A <strong>linear-phase FIR</strong> has a symmetric impulse response: <code>h[n] = h[N - 1 - n]</code>.
                That single symmetry guarantees constant group delay <code>τ_g = (N - 1) / 2</code> samples across all
                frequencies. Every sine wave slows down by the exact same number of samples, preserving waveform shape.
              </p>
            </>
          ),
        },
        {
          id: 'fir-worked-example',
          title: 'Hand-Worked Example: 3-Tap Symmetric FIR Phase & Delay',
          subtitle: 'Proving constant delay of exactly 1 sample in 4 lines of algebra',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Type I Symmetric FIR: h = [0.25, 0.5, 0.25]</div>
                <MathFormula display tex="H(e^{j\omega}) = 0.25 + 0.5 e^{-j\omega} + 0.25 e^{-j2\omega} = e^{-j\omega}\big(0.5 + 0.5\cos\omega\big)" />
                <div className="kv-list mono" style={{ fontSize: '0.83rem', marginTop: '0.5rem' }}>
                  <div className="kv-row"><span>DC (ω = 0):</span><span>H(1) = 0.5 + 0.5(1) = <strong>1.0</strong> (0 dB)</span></div>
                  <div className="kv-row"><span>Mid (ω = π/2):</span><span>H(j) = 0.5 + 0.5(0) = <strong>0.5</strong> (-6 dB)</span></div>
                  <div className="kv-row"><span>Nyquist (ω = π):</span><span>H(-1) = 0.5 + 0.5(-1) = <strong>0.0</strong> (-∞ dB)</span></div>
                  <div className="kv-row"><span>Phase φ(ω):</span><span>-1 · ω → Group delay τ_g = -dφ/dω = <strong>1 sample</strong> at ALL ω!</span></div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Four Linear-Phase FIR Symmetry Types</div>
                <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                  <div className="kv-row"><span><strong>Type I</strong> (even sym, odd N)</span><span>General purpose — low/high/band-pass & band-stop.</span></div>
                  <div className="kv-row"><span><strong>Type II</strong> (even sym, even N)</span><span>Forced zero at ω = π → cannot be a high-pass filter!</span></div>
                  <div className="kv-row"><span><strong>Type III</strong> (odd sym, odd N)</span><span>Forced zeros at 0 and π → differentiators, Hilbert transformers.</span></div>
                  <div className="kv-row"><span><strong>Type IV</strong> (odd sym, even N)</span><span>Forced zero at ω = 0 → high-pass & wide-band differentiators.</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Factoring out the center delay <code>e^(-jω)</code> leaves a purely real bracket{' '}
                <code>0.5 + 0.5 cos(ω)</code>. Notice that its phase is strictly <code>-ω</code> everywhere (except a
                harmless sign flip if the real bracket ever crosses zero in a stopband).
              </p>
              <p>
                Bookmark the <strong>Type II trap</strong>: if you accidentally ask a filter designer for an{' '}
                <em>even-length</em> symmetric high-pass FIR (e.g., 64 taps), the symmetry forces a null right at Nyquist
                (<code>ω = π</code>), wrecking your high-pass response. Always use an <strong>odd tap count</strong> (e.g.,
                63 or 65) for Type I high-pass and band-stop filters!
              </p>
            </>
          ),
        },
        {
          id: 'remez-vs-window',
          title: 'Parks-McClellan (Remez) Equiripple Optimal FIR Design',
          subtitle: 'Minimizing the worst-case (Chebyshev / minimax) error across all bands',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Typical Tap Count Needed (fc = 0.2·fs, Δf = 0.04·fs, As = 60 dB)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Windowed Sinc (Hann)', sublabel: 'Easy closed form, wastes passband accuracy', value: 83, displayValue: '83 taps', tone: 'warn' },
                  { label: 'Windowed Sinc (Kaiser)', sublabel: 'Tunable β parameter', value: 93, displayValue: '93 taps', tone: 'teal' },
                  { label: 'Parks-McClellan (Remez)', sublabel: 'Equiripple optimal minimax FIR', value: 65, displayValue: '65 taps', tone: 'ok' },
                  { label: 'Elliptic IIR (for ref)', sublabel: 'Nonlinear phase, recursive', value: 6, displayValue: 'Order 6', tone: 'purple' },
                ]}
                footnote="Kaiser estimate (A-8)/(2.285·Δω); Herrmann/Bellanger equiripple approximation."
              />
              <Callout kind="invariant" title="Chebyshev Alternation Theorem">
                A linear-phase FIR minimizes the maximum weighted error <code>max |W(ω)(H(ω) - D(ω))|</code> if and only
                if the error oscillates with <strong>equal peak magnitude</strong> and alternating sign at least{' '}
                <strong>L + 2</strong> times across the pass/stop bands (where L is the number of independent coefficients).
                The Remez exchange iteratively slides extremal frequencies until all peaks match.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does a windowed-sinc filter need more taps than Parks-McClellan (<code>scipy.signal.remez</code> /
                MATLAB <code>firpm</code>)? Because a windowed-sinc concentrates its error right next to the band edges
                while delivering absurdly over-engineered -100 dB rejection far away at Nyquist.
              </p>
              <p>
                Parks-McClellan spreads the error evenly like a sawtooth wave across every band (<strong>equiripple</strong>),
                squeezing the maximum possible sharpness out of the fewest possible taps.
              </p>
            </>
          ),
        },
        {
          id: 'fir-check-1',
          title: 'Concept Check: Linear-Phase FIR Symmetry',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You design a symmetric even-length (N = 64 taps) FIR filter using Parks-McClellan for a high-pass audio crossover at 8 kHz (fs = 48 kHz). Why does the stop/pass response unexpectedly drop to 0 at 24 kHz?"
              options={[
                { id: 'a', label: 'A 64-tap even symmetric Type II FIR mathematically enforces a zero at ω = π (Nyquist).' },
                { id: 'b', label: 'Remez cannot converge above fs / 4.' },
                { id: 'c', label: 'The group delay becomes negative for even N.' },
                { id: 'd', label: 'Sampling at 48 kHz aliases high-pass frequencies to DC.' },
              ]}
              correctId="a"
              explanation="Because h[n] = h[N-1-n] with even N, evaluating H(z) at z = -1 (ω = π) pairs every tap +h[k] with -h[N-1-k] = -h[k], cancelling identically to 0! Use an odd tap count (Type I, e.g., N = 63 or 65) for high-pass and band-stop filters."
            />
          ),
          notes: (
            <p>
              Rule of thumb in production DSP: default to <strong>odd tap counts</strong> (Type I) for symmetric FIR
              design unless you specifically want a half-sample delay or a guaranteed Nyquist null (such as a decimate-by-2
              halfband filter).
            </p>
          ),
        },
      ],
    },
    {
      id: 'iir-bilinear-transform',
      number: '7.2',
      title: 'IIR Families & the Bilinear Transform (with Pre-Warping)',
      depth: 'mechanism',
      summary:
        'Trade-offs across Butterworth, Chebyshev I/II, and Elliptic filters, how the Bilinear Transform maps the entire s-plane cleanly into the unit circle, and a hand-worked pre-warping calculation.',
      terms: ['Butterworth', 'Chebyshev', 'Elliptic', 'Bilinear Transform', 'Pre-Warping', 'Frequency Warping'],
      slides: [
        {
          id: 'iir-families-svg',
          title: 'Comparing the Classical Analog/IIR Filter Families',
          subtitle: 'Monotonic smoothness vs. ripple-for-sharpness trade-offs',
          tag: 'Visual',
          visual: <IirFamiliesSvg />,
          notes: (
            <>
              <p>
                Every classical IIR filter solves the same optimization problem with a different constraint:
              </p>
              <ul>
                <li><strong>Butterworth:</strong> Maximally flat in both passband and stopband. Gentle roll-off and mildest phase distortion—default choice for audio tone controls and antialiasing when order budget is comfortable.</li>
                <li><strong>Chebyshev Type I / II:</strong> Allows equiripple in <em>either</em> passband (Type I) or stopband (Type II) to cut filter order roughly in half relative to Butterworth.</li>
                <li><strong>Elliptic (Cauer):</strong> Allows equiripple in <em>both</em> bands. Achieves the absolute <strong>minimum filter order</strong> for any given (δ_p, δ_s, ω_p, ω_s) spec, at the cost of sharpest phase nonlinearity near ω_p.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'bilinear-derivation',
          title: 'Mapping s-Plane to z-Plane: The Bilinear Transform',
          subtitle: 'Guaranteed stability preservation with zero aliasing—at the cost of frequency warping',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Bilinear Transform (Trapezoidal Integration Mapping)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Substitution rule (T = 1 / fs)',
                  tex: 's = \\frac{2}{T} \\cdot \\frac{1 - z^{-1}}{1 + z^{-1}}',
                  note: 'Maps the entire left half s-plane Re(s) < 0 strictly inside the unit circle |z| < 1! Stable analog prototypes ALWAYS yield stable digital filters.',
                },
                {
                  label: '2. Evaluate on the unit circle z = e^{jω}',
                  tex: 'j\\Omega = \\frac{2}{T}\\cdot\\frac{1 - e^{-j\\omega}}{1 + e^{-j\\omega}} = j\\frac{2}{T}\\tan\\!\\left(\\frac{\\omega}{2}\\right)',
                  note: 'Here Ω is analog frequency (rad/s) and ω ∈ [0, π) is digital frequency (rad/sample). Infinite analog axis Ω ∈ [0, ∞) compresses smoothly into [0, π) with zero aliasing!',
                },
                {
                  label: '3. Pre-warping formula (always do this first!)',
                  tex: '\\Omega_p = \\frac{2}{T}\\tan\\!\\left(\\frac{\\omega_p}{2}\\right) = 2 f_s \\tan\\!\\left(\\frac{\\pi f_c}{f_s}\\right)',
                  note: 'Pre-warp your desired digital cutoff f_c BEFORE designing the analog prototype, so the nonlinear tangent compression lands your exact cutoff right on f_c.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Unlike <em>impulse invariance</em> (which aliases high-frequency tails back into the passband, ruining
                high-pass and band-stop designs), the Bilinear Transform is a one-to-one conformal map from the imaginary
                axis <code>jΩ</code> onto the entire unit circle.
              </p>
              <p>
                You never pay an aliasing penalty—instead, you pay a <strong>frequency warping</strong> penalty: analog
                frequencies squeeze closer together as digital frequency approaches Nyquist (<code>fs / 2</code>).
              </p>
            </>
          ),
        },
        {
          id: 'prewarp-worked-example',
          title: 'Hand-Worked Example: Pre-Warping a 10 kHz Cutoff at fs = 48 kHz',
          subtitle: 'How badly does your cutoff shift if you forget pre-warping?',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Target: Digital Cutoff fc = 10 kHz at fs = 48 kHz</div>
              <div className="kv-list mono" style={{ fontSize: '0.84rem', lineHeight: 1.7 }}>
                <div className="kv-row"><span>Digital ω_c = 2π·fc/fs:</span><span>2π·10/48 = <strong>1.3090 rad</strong> (ω_c/2 = 0.6545 rad)</span></div>
                <div className="kv-row"><span>Naive analog Ω_naive = 2π·10k:</span><span>62,832 rad/s → lands at <strong>8.79 kHz</strong> (1.21 kHz error!)</span></div>
                <div className="kv-row"><span>Pre-warped Ω_p = 2·48000·tan(0.6545):</span><span>96,000 × 0.7673 = <strong>73,663 rad/s</strong></span></div>
                <div className="kv-row"><span>Mapped back to digital:</span><span>(48000/π)·arctan(73663 / 96000) = <strong>10.000 kHz ✓</strong></span></div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                At low frequencies (say <code>fc = 500 Hz</code> at 48 kHz), <code>tan(x) ≈ x</code>, so forgetting
                pre-warping barely moves the cutoff. But near Nyquist (like 10 kHz or 18 kHz at 48 kHz), ignoring
                pre-warping shifts your cutoff down by over <strong>12%</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'iir-check-2',
          title: 'Concept Check: Bilinear Transform & IIR Choice',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which property is uniquely guaranteed by the Bilinear Transform when discretizing a stable causal analog filter prototype?"
              options={[
                { id: 'a', label: 'Linear phase response across the entire passband.' },
                { id: 'b', label: 'No frequency warping between Ω and ω.' },
                { id: 'c', label: 'Constant impulse response duration (FIR equivalence).' },
                { id: 'd', label: 'Stability preservation (all left-half s-plane poles map strictly inside |z| < 1) with zero spectral aliasing.' },
              ]}
              correctId="d"
              explanation="The Bilinear Transform maps Re(s) < 0 strictly inside |z| < 1 and compresses jΩ ∈ [0, ∞) onto ω ∈ [0, π) bijectively—guaranteeing stability and zero aliasing, while introducing tangent frequency warping."
            />
          ),
          notes: (
            <p>
              Libraries like <code>scipy.signal.butter(..., output='sos')</code> handle pre-warping automatically inside
              <code>bilinear_zpk</code>. Still, understanding warping explains why an analog Butterworth filter loses its
              asymptotic -20N dB/decade straight slope and plunges to -∞ at Nyquist!
            </p>
          ),
        },
      ],
    },
  ],
};
