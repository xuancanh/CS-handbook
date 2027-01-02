import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { GaborStftWaveletLab } from './labs/GaborStftWaveletLab';

function TimeFreqTilingSvg() {
  return (
    <svg
      viewBox="0 0 780 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of short window STFT, long window STFT, and equal-area Heisenberg tiles in the time-frequency plane"
    >
      {/* Panel 1: Short Window */}
      <rect x="20" y="20" width="220" height="190" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="130" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Short Window (N = 128)</text>
      <text x="130" y="58" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">Sharp time, blurry frequency</text>
      {[0, 1, 2, 3, 4, 5].map((c) =>
        [0, 1].map((r) => (
          <rect
            key={`s-${c}-${r}`}
            x={42 + c * 29}
            y={74 + r * 62}
            width="25"
            height="56"
            rx="4"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.2"
          />
        ))
      )}
      <text x="130" y="200" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">Area = Δt · Δf (same!)</text>

      {/* Panel 2: Balanced Window */}
      <rect x="280" y="20" width="220" height="190" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="390" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">Balanced Window (N = 512)</text>
      <text x="390" y="58" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">Compromise for speech</text>
      {[0, 1, 2].map((c) =>
        [0, 1, 2, 3].map((r) => (
          <rect
            key={`b-${c}-${r}`}
            x={302 + c * 58}
            y={74 + r * 31}
            width="54"
            height="27"
            rx="4"
            fill="var(--teal-soft)"
            stroke="var(--teal)"
            strokeWidth="1.2"
          />
        ))
      )}
      <text x="390" y="200" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">Area = Δt · Δf (same!)</text>

      {/* Panel 3: Long Window */}
      <rect x="540" y="20" width="220" height="190" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="650" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Long Window (N = 2048)</text>
      <text x="650" y="58" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">Blurry time, sharp frequency</text>
      {[0, 1].map((c) =>
        [0, 1, 2, 3, 4, 5].map((r) => (
          <rect
            key={`l-${c}-${r}`}
            x={562 + c * 88}
            y={74 + r * 20.5}
            width="84"
            height="17"
            rx="3"
            fill="var(--purple-soft)"
            stroke="var(--purple)"
            strokeWidth="1.2"
          />
        ))
      )}
      <text x="650" y="200" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">Area = Δt · Δf (same!)</text>

      <text x="390" y="236" textAnchor="middle" fontSize="11.2" fill="var(--text-secondary)">
        Every tile represents one STFT bin X[m, k]. You can reshape a tile, but never shrink its area below 1 / (4π).
      </text>
    </svg>
  );
}

function MelAndCqtSvg() {
  const triangles = [
    [50, 88, 126],
    [88, 126, 174],
    [126, 174, 236],
    [174, 236, 318],
    [236, 318, 424],
    [318, 424, 560],
    [424, 560, 720],
  ];
  const colors = [
    'var(--ok)',
    'var(--teal)',
    'var(--accent)',
    'var(--purple)',
    'var(--warn)',
    'var(--danger)',
    'var(--accent)',
  ];
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Triangular Mel filterbank showing narrow filters at low frequencies and wide filters at high frequencies"
    >
      <line x1="45" y1="165" x2="735" y2="165" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="45" y1="30" x2="45" y2="165" stroke="var(--border-strong)" strokeWidth="1.5" />
      {triangles.map(([x0, xm, x1], i) => (
        <polygon
          key={i}
          points={`${x0},165 ${xm},48 ${x1},165`}
          fill={colors[i]}
          fillOpacity="0.14"
          stroke={colors[i]}
          strokeWidth="2"
        />
      ))}
      <text x="50" y="185" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0 Hz</text>
      <text x="174" y="185" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">500 Hz</text>
      <text x="318" y="185" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.5 kHz</text>
      <text x="560" y="185" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">4 kHz</text>
      <text x="720" y="185" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">8 kHz</text>
      <text x="390" y="212" textAnchor="middle" fontSize="11.2" fill="var(--text-secondary)">
        Mel filters are narrow below 1 kHz (matching human pitch sensitivity) and progressively wider at higher frequencies.
      </text>
      <text x="38" y="54" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
      <text x="38" y="168" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>
    </svg>
  );
}

export const dsp06StftAndGaborTopic: Topic = {
  id: 'stft-and-gabor',
  number: '6.1',
  title: 'Gabor Uncertainty, STFT & Perceptual Scales',
  summary:
    'Why a single FFT loses timing information, how sliding-window STFT spectrograms obey the Heisenberg-Gabor bound, COLA overlap-add invariants, and how Mel and Constant-Q scales align with human hearing and musical harmony.',
  status: 'ready',
  sections: [
    {
      id: 'gabor-uncertainty-stft',
      number: '6.1',
      title: 'Why Pure FFT Misses Time & the Gabor Uncertainty Bound',
      depth: 'concept',
      summary:
        'Start from a real-world failure of the plain FFT, learn the vocabulary of time-frequency analysis, trace a hand-worked 8-sample STFT, prove the Gabor bound, and test it in an interactive spectrogram lab.',
      prerequisites: ['Basic familiarity with sine waves, sampling rate fs, and the Discrete Fourier Transform (DFT).'],
      terms: ['STFT', 'Spectrogram', 'Gabor Uncertainty', 'Window Length', 'Hop Size', 'Gaussian Window'],
      slides: [
        {
          id: 'stft-motivation-primer',
          title: 'Two Identical FFTs, Two Completely Different Sounds',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'The FFT integrates over all time, so it tells you WHAT frequencies existed but never WHEN they occurred.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Signal A: Low Then High</div>
                  <p style={{ margin: 0, fontSize: '0.87rem', lineHeight: 1.55 }}>
                    Play <strong>440 Hz (A4)</strong> for 0.5 s, then <strong>880 Hz (A5)</strong> for 0.5 s.
                    Its 1-second FFT shows two tall spikes at 440 Hz and 880 Hz.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Signal B: High Then Low</div>
                  <p style={{ margin: 0, fontSize: '0.87rem', lineHeight: 1.55 }}>
                    Play <strong>880 Hz</strong> first, then <strong>440 Hz</strong>.
                    Its 1-second FFT magnitude spectrum is <em>virtually identical</em> to Signal A!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Plain-English Vocabulary Primer (Zero External Lookup)</div>
                  <div className="kv-list">
                    <div className="kv-row"><span><strong>Window w[n]</strong></span><span>A smooth bell-shaped envelope of length N that isolates a short slice of audio.</span></div>
                    <div className="kv-row"><span><strong>Hop size H</strong></span><span>How many samples the window slides forward between consecutive FFT frames.</span></div>
                    <div className="kv-row"><span><strong>STFT X[m, k]</strong></span><span>Short-Time Fourier Transform: the DFT at frequency bin k inside frame m.</span></div>
                    <div className="kv-row"><span><strong>Spectrogram</strong></span><span>2D heatmap of |X[m, k]|² (often in dB) with time on X and frequency on Y.</span></div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="No Free Lunch in Time-Frequency">
                  <MathFormula tex="\Delta t \cdot \Delta f \ge \frac{1}{4\pi}" />{' '}
                  where <strong>Δt</strong> is effective time duration (RMS spread in seconds) and{' '}
                  <strong>Δf</strong> is effective bandwidth (RMS spread in Hz). Narrowing one forces the other wider.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine transcribing a piano melody by staring at a single FFT of the entire 3-minute song. You would see
                which notes were pressed over the whole piece, but you would have zero clue what order they were played in
                or how long each chord lasted.
              </p>
              <p>
                The obvious fix is the <strong>Short-Time Fourier Transform (STFT)</strong>: chop the signal into short,
                overlapping frames using a smooth window function <em>w[n]</em>, run an FFT on each frame, and stack the
                resulting magnitude spectra left-to-right into a 2D image called a <strong>spectrogram</strong>.
              </p>
              <p>
                Why can we not make the window 1 millisecond long and still distinguish 100 Hz from 105 Hz? Because in
                1 millisecond a 100 Hz wave only completes one-tenth of a single cycle—there simply is not enough oscillation
                to measure frequency accurately. That physical limit is the <strong>Gabor uncertainty principle</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'stft-tiling-diagram',
          title: 'Visualizing the Heisenberg-Gabor Tiling Trade-Off',
          subtitle: 'Every STFT window carves the time-frequency plane into equal-area rectangles',
          tag: 'Diagram',
          takeaway: 'Changing window length N reshapes every time-frequency tile while preserving its minimum area.',
          visual: <TimeFreqTilingSvg />,
          notes: (
            <>
              <p>
                Walk across the three panels from left to right:
              </p>
              <ol>
                <li>
                  <strong>Left (short window, e.g. 128 samples):</strong> Each frame spans a tiny slice of time, so drum
                  hits and consonant bursts snap into crisp vertical lines. The price is tall, blurry frequency bins—two
                  close bass notes merge into one wide smear.
                </li>
                <li>
                  <strong>Middle (balanced window, e.g. 512 samples):</strong> At 16 kHz, 512 samples is 32 ms—the
                  classic speech-recognition sweet spot where phonemes stay distinct while vowel formants remain readable.
                </li>
                <li>
                  <strong>Right (long window, e.g. 2048 samples):</strong> Frequency bins become razor-thin so closely
                  spaced harmonics separate cleanly, but a fast snare click smears across a wide horizontal strip of time.
                </li>
              </ol>
              <p>
                Notice that the <strong>area</strong> of every single tile is constant for a given window shape! A Gaussian
                window achieves the exact mathematical minimum area, 1 / (4π).
              </p>
            </>
          ),
        },
        {
          id: 'stft-worked-example',
          title: 'Hand-Worked Example: 2-Frame STFT on an 8-Sample Signal',
          subtitle: 'Concrete arithmetic before any continuous integrals',
          tag: 'Worked Example',
          takeaway: 'With N = 4 and H = 2, even an 8-sample array yields 3 overlapping frames capturing a sudden burst.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Setup: Signal x[n], Window N = 4, Hop H = 2</div>
                <div className="mono" style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
                  <div>x[0..7] = [ <strong>0, 0, 0, 0, 1, -1, 1, -1</strong> ] (silence, then Nyquist tone!)</div>
                  <div>Rectangular window w[0..3] = [1, 1, 1, 1] · 4-pt DFT bin k = 2 detects alternating (+1, -1)</div>
                </div>
              </div>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Frame m = 0 (n = 0..3)</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.65 }}>
                    <div>slice: [0, 0, 0, 0]</div>
                    <div>X[0, 0] = 0</div>
                    <div>X[0, 2] = 0</div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Frame m = 1 (n = 2..5)</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.65 }}>
                    <div>slice: [0, 0, 1, -1]</div>
                    <div>X[1, 0] = 0+0+1-1 = 0</div>
                    <div>X[1, 2] = 0-0+1-(-1) = <strong>2</strong></div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Frame m = 2 (n = 4..7)</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.65 }}>
                    <div>slice: [1, -1, 1, -1]</div>
                    <div>X[2, 0] = 0</div>
                    <div>X[2, 2] = 1+1+1+1 = <strong>4</strong></div>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here we compute the Nyquist bin <strong>k = 2</strong> of a 4-point DFT by hand, where the basis weights
                are <code>e^(-j 2π · 2 · r / 4) = (-1)^r = [1, -1, 1, -1]</code>:
              </p>
              <ul>
                <li><strong>Frame 0</strong> sees only zeros, so energy is 0.</li>
                <li><strong>Frame 1</strong> catches the transition at index 4: <code>0·(1) + 0·(-1) + 1·(1) + (-1)·(-1) = 2</code>.</li>
                <li><strong>Frame 2</strong> sits squarely inside the burst, doubling the magnitude to <code>4</code>.</li>
              </ul>
              <p>
                By reading <code>|X[m, 2]| = [0, 2, 4]</code>, we immediately know the high-frequency tone switched on
                around sample 4—something the global 8-point FFT alone hides inside phase terms!
              </p>
            </>
          ),
        },
        {
          id: 'gabor-formal-derivation',
          title: 'Formal Proof: The Gabor-Heisenberg Uncertainty Inequality',
          subtitle: 'Why Gaussian windows uniquely minimize the time-frequency spread product',
          tag: 'Proof',
          visual: (
            <Derivation
              title="Gabor Uncertainty Theorem (Continuous-Time Proof Sketch)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Define RMS time and frequency spreads',
                  tex: '\\Delta t^2 = \\frac{\\int t^2 |x(t)|^2 dt}{\\|x\\|^2}, \\qquad \\Delta f^2 = \\frac{\\int f^2 |X(f)|^2 df}{\\|X\\|^2}',
                  note: 'Assume zero mean time and mean frequency and unit energy ||x|| = 1 (by Parseval, ||X|| = 1 too). Here x(t) is the signal, X(f) is its Fourier transform.',
                },
                {
                  label: '2. Rewrite frequency spread via derivative',
                  tex: '\\int f^2 |X(f)|^2 df = \\frac{1}{4\\pi^2} \\int |x\'(t)|^2 dt',
                  note: 'Because differentiation multiplies X(f) by j·2πf, Parseval turns the frequency second moment into a time-domain energy of x\'(t).',
                },
                {
                  label: '3. Apply Cauchy-Schwarz inequality',
                  tex: '\\Delta t^2 \\cdot \\Delta f^2 = \\frac{1}{4\\pi^2} \\Big(\\int |t x(t)|^2 dt\\Big)\\Big(\\int |x\'(t)|^2 dt\\Big) \\ge \\frac{1}{4\\pi^2} \\Big|\\int t\\, x^*(t) x\'(t)\\, dt\\Big|^2',
                  note: 'Cauchy-Schwarz links the product of two integrals to the squared inner product of t·x(t) and x\'(t).',
                },
                {
                  label: '4. Integrate by parts (assuming t|x(t)|² → 0)',
                  tex: '\\operatorname{Re}\\!\\int t\\, x^*(t) x\'(t)\\, dt = \\frac{1}{2} \\int t \\frac{d}{dt}|x(t)|^2 dt = -\\frac{1}{2} \\int |x(t)|^2 dt = -\\frac{1}{2}',
                  note: 'Taking the square gives 1/4; multiplying by 1/(4π²) yields Δt²·Δf² ≥ 1/(16π²), hence Δt·Δf ≥ 1/(4π).',
                },
                {
                  label: '5. Equality condition (Gaussian envelope)',
                  tex: 'x\'(t) = -c\\, t\\, x(t) \\iff x(t) = A e^{-c t^2 / 2}',
                  note: 'Equality in Cauchy-Schwarz holds iff x\'(t) is proportional to t·x(t). The unique minimizer is a Gaussian (Gabor atom).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice this is the <em>exact same mathematics</em> as Heisenberg&apos;s position-momentum uncertainty in
                quantum mechanics—only with <strong>t</strong> and <strong>f</strong> instead of <strong>x</strong> and
                <strong>p</strong>.
              </p>
              <p>
                In practical discrete-time DSP, remember there is a factor of 2π difference depending on whether you write
                bandwidth in Hertz (<code>Δt·Δf ≥ 1/4π</code>) or angular frequency rad/s (<code>Δt·Δω ≥ 1/2</code>).
                Always check units before comparing papers!
              </p>
            </>
          ),
        },
        {
          id: 'gabor-interactive-lab',
          title: 'Interactive Lab: STFT Windowing, Mel/CQT & Haar DWT',
          subtitle: 'Switch window lengths and frequency scales live on chirps, clicks, and impulses',
          tag: 'Interactive Lab',
          visual: <GaborStftWaveletLab />,
          notes: (
            <>
              <p>
                Try these three quick experiments in the lab above:
              </p>
              <ol>
                <li>Select <strong>Sine + Clicks</strong> and toggle window length between <strong>16</strong> and <strong>128</strong> samples. Watch the two vertical click lines sharpen at N = 16 while the 96 Hz horizontal tone sharpens at N = 128.</li>
                <li>Select <strong>Chirp</strong> and switch the frequency axis from <strong>Linear Hz</strong> to <strong>Mel</strong> and <strong>Constant-Q</strong>. Notice how a linear frequency sweep bends upward on log-like perceptual scales.</li>
                <li>Compare the STFT spectrogram with the <strong>Haar DWT</strong> bands on the right: high-frequency clicks light up cleanly inside <strong>D1</strong> (highest octave) with pinpoint time accuracy, while the steady low tone lives in <strong>A3</strong>.</li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'cola-mel-cqt',
      number: '6.2',
      title: 'Windowing, COLA Overlap-Add, Mel & Constant-Q Scales',
      depth: 'mechanism',
      summary:
        'How to invert an STFT cleanly without amplitude modulation using the COLA condition, plus how Mel filterbanks and Constant-Q transforms warp linear FFT bins onto human perception and music.',
      terms: ['COLA', 'Hann Window', 'Mel Scale', 'Constant-Q Transform', 'Q-Factor', 'MFCC'],
      slides: [
        {
          id: 'cola-invariant',
          title: 'Reconstructing Audio: The COLA Overlap-Add Condition',
          subtitle: 'Why hop size H cannot be chosen arbitrarily when inverting an STFT',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Constant Overlap-Add (COLA) Requirement</div>
                <MathFormula display tex="\sum_{m=-\infty}^{\infty} w[n - mH] = C \quad (\text{constant for all } n)" />
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.86rem', lineHeight: 1.55 }}>
                  Variables: <strong>w[n]</strong> = analysis window, <strong>H</strong> = hop size in samples,{' '}
                  <strong>m</strong> = frame index, <strong>C</strong> = nonzero constant.
                  For a periodic <strong>Hann window</strong>, 50% overlap (<code>H = N/2</code>) gives <code>C = 1</code>;
                  75% overlap (<code>H = N/4</code>) gives <code>C = 2</code>.
                </p>
              </div>
              <div className="lab-grid-2">
                <Callout kind="pitfall" title="Symmetric vs. Periodic Window Trap">
                  In <code>scipy.signal.hann</code> / NumPy, passing <code>sym=True</code> (the default in many textbooks)
                  breaks COLA at <code>H = N/2</code> by leaving a small ripple at frame seams. Always pass{' '}
                  <code>sym=False</code> (<code>fftbins=True</code>) for STFT processing!
                </Callout>
                <Callout kind="production" title="Weighted Overlap-Add (WOLA)">
                  When modifying bins in the frequency domain (noise reduction, speech enhancement), apply the square-root
                  Hann window on both analysis and synthesis so <code>w_a[n] · w_s[n] = Hann[n]</code> sums flat to 1,
                  suppressing frame-boundary clicks.
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Running an STFT for visualization only requires caring about leakage and resolution. Running an STFT inside
                a real-time audio effect or noise canceller requires transforming <em>back</em> to the time domain without
                leaving a buzzing amplitude wobble at the frame rate <code>fs / H</code>.
              </p>
              <p>
                The <strong>COLA condition</strong> simply guarantees that if you lay down copies of the window shifted by
                the hop size <code>H</code> and add them up, every sample sees the exact same total weight.
              </p>
            </>
          ),
        },
        {
          id: 'mel-and-cqt-visual',
          title: 'Perceptual Frequency Scales: Mel Filterbanks & Constant-Q',
          subtitle: 'Human pitch perception is approximately logarithmic above 1 kHz',
          tag: 'Diagram',
          visual: <MelAndCqtSvg />,
          notes: (
            <>
              <p>
                A linear FFT spaces bins uniformly: at 48 kHz with <code>N = 2048</code>, every bin is <strong>23.4 Hz</strong>{' '}
                wide. That feels generous at 10 kHz (10,000 vs 10,023 Hz is barely detectable) but painfully coarse at 80 Hz
                (80 vs 103 Hz is nearly a musical major third!).
              </p>
              <ul>
                <li>
                  <strong>Mel Filterbank:</strong> Groups FFT power bins using overlapping triangular weights spaced
                  uniformly on the Mel curve <code>m = 2595 · log₁₀(1 + f / 700)</code>. Virtually every speech ASR and
                  TTS pipeline (Whisper, Conformer, Tacotron) uses 80- or 128-bin log-Mel spectrograms.
                </li>
                <li>
                  <strong>Constant-Q Transform (CQT):</strong> Instead of summing linear FFT bins, uses a variable-length
                  window whose length shrinks as frequency rises so the quality factor <code>Q = f_k / Δf_k</code> stays
                  constant—giving exact semitone spacing across every musical octave.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'mel-worked-and-code',
          title: 'Python Implementation: Log-Mel Spectrogram Pipeline',
          subtitle: 'Step-by-step walkthrough of a production feature extractor',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Production Log-Mel Extractor (NumPy)"
              filename="mel_frontend.py"
              language="python"
              code={`import numpy as np

def hz_to_mel(f):
    return 2595.0 * np.log10(1.0 + f / 700.0)

def mel_filterbank(fs, n_fft, n_mels=80, f_min=0.0):
    mel_pts = np.linspace(hz_to_mel(f_min), hz_to_mel(fs / 2), n_mels + 2)
    hz_pts = 700.0 * (10.0 ** (mel_pts / 2595.0) - 1.0)
    bins = np.floor((n_fft + 1) * hz_pts / fs).astype(int)
    fb = np.zeros((n_mels, n_fft // 2 + 1))
    for m in range(1, n_mels + 1):
        l, c, r = bins[m - 1], bins[m], bins[m + 1]
        for k in range(l, c):
            fb[m - 1, k] = (k - l) / max(1, c - l)
        for k in range(c, r):
            fb[m - 1, k] = (r - k) / max(1, r - c)
    return fb`}
              steps={[
                {
                  title: 'Forward Mel warp',
                  lines: [3, 4],
                  explanation: 'Maps linear Hz to perceptual Mel units: nearly linear below 700 Hz and logarithmic above.',
                },
                {
                  title: 'Place triangle vertices',
                  lines: [6, 9],
                  explanation: 'Creates n_mels + 2 evenly spaced Mel points, inverts back to Hz, and snaps to nearest FFT bin indices.',
                },
                {
                  title: 'Rising & falling slopes',
                  lines: [10, 16],
                  explanation: 'Builds each triangular filter from left bin l up to peak c (1.0) and back down to right bin r (0.0). Guard max(1, ...) prevents division by zero on low bins.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a classic real-world bug this code quietly guards against: when <code>n_fft</code> is small and{' '}
                <code>n_mels</code> is large (e.g., 128 mels at <code>n_fft = 512</code>), two adjacent Mel vertices can
                snap to the <em>same</em> integer FFT bin, leaving an empty all-zero row or a divide-by-zero crash. Always
                use <code>max(1, ...)</code> or Slaney area normalization when generating filterbanks.
              </p>
            </>
          ),
        },
        {
          id: 'stft-check-1',
          title: 'Concept Check: STFT Resolution & Mel Scaling',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You double the STFT Hann window length N from 512 to 1024 samples while keeping the sampling rate fs = 16 kHz fixed. What happens to the time-frequency resolution?"
              scenario="fs = 16,000 Hz · Hann window · zero-padding disabled"
              options={[
                { id: 'a', label: 'Both Δt and Δf improve by 2× (sharper time AND frequency).' },
                { id: 'b', label: 'Δf becomes 2× finer (narrower bins), while Δt becomes 2× coarser (longer frame).' },
                { id: 'c', label: 'Δt becomes 2× finer, while Δf becomes 2× coarser.' },
                { id: 'd', label: 'Neither changes unless you also change the hop size H.' },
              ]}
              correctId="b"
              explanation="Frequency bin spacing is fs / N (31.25 Hz → 15.625 Hz, 2× finer), while window duration is N / fs (32 ms → 64 ms, 2× coarser). Their product stays constant per the Gabor uncertainty bound."
            />
          ),
          notes: (
            <p>
              Changing hop size <code>H</code> only increases frame overlap (interpolating the spectrogram horizontally in
              time); it never shrinks the underlying window duration <code>Δt</code> or improves frequency resolution{' '}
              <code>Δf</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
