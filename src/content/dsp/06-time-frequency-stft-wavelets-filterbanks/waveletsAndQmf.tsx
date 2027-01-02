import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function WaveletTilingSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Wavelet multiresolution dyadic tiling compared to uniform STFT tiling"
    >
      {/* Left: STFT Uniform */}
      <rect x="24" y="20" width="330" height="175" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="189" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">STFT: Fixed Uniform Tiles</text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect
            key={`u-${r}-${c}`}
            x={48 + c * 71}
            y={56 + r * 31}
            width="67"
            height="27"
            rx="4"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.1"
          />
        ))
      )}
      <text x="189" y="186" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Same Δt and Δf at every frequency</text>

      {/* Right: DWT Dyadic */}
      <rect x="426" y="20" width="330" height="175" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="591" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">DWT: Dyadic Octave Tiles</text>
      {/* D1: top half, 8 narrow tall tiles */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
        <rect
          key={`d1-${c}`}
          x={450 + c * 35.5}
          y={56}
          width="32"
          height="62"
          rx="3"
          fill="var(--purple-soft)"
          stroke="var(--purple)"
          strokeWidth="1.1"
        />
      ))}
      {/* D2: next quarter, 4 medium tiles */}
      {[0, 1, 2, 3].map((c) => (
        <rect
          key={`d2-${c}`}
          x={450 + c * 71}
          y={122}
          width="67"
          height="28"
          rx="3"
          fill="var(--teal-soft)"
          stroke="var(--teal)"
          strokeWidth="1.1"
        />
      ))}
      {/* D3 + A3: bottom quarter, 2 wide short tiles */}
      {[0, 1].map((c) => (
        <rect
          key={`d3-${c}`}
          x={450 + c * 142}
          y={154}
          width="138"
          height="16"
          rx="3"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
          strokeWidth="1.1"
        />
      ))}
      <text x="591" y="186" textAnchor="middle" fontSize="10" fill="var(--text-muted)">High freq = sharp time · Low freq = sharp freq</text>

      <text x="390" y="218" textAnchor="middle" fontSize="11.2" fill="var(--text-secondary)">
        Wavelets obey the same area floor as STFT, but spend time resolution where high frequencies need it and frequency resolution where bass needs it.
      </text>
    </svg>
  );
}

function QmfBankSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Two-channel quadrature mirror filter bank with analysis filters, downsamplers, upsamplers, and synthesis filters"
    >
      <defs>
        <marker id="qmfArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Input */}
      <text x="24" y="114" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">x[n]</text>
      <line x1="62" y1="110" x2="98" y2="110" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="98" y1="58" x2="98" y2="162" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="98" y1="58" x2="146" y2="58" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#qmfArr)" />
      <line x1="98" y1="162" x2="146" y2="162" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#qmfArr)" />

      {/* Analysis Filters */}
      <rect x="150" y="34" width="110" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="205" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">H₀(z) LPF</text>
      <text x="205" y="72" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">0 .. π/2</text>

      <rect x="150" y="138" width="110" height="48" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="205" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">H₁(z) HPF</text>
      <text x="205" y="176" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">π/2 .. π</text>

      {/* Downsamplers */}
      <line x1="260" y1="58" x2="296" y2="58" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <line x1="260" y1="162" x2="296" y2="162" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <rect x="300" y="38" width="46" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="323" y="63" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">↓2</text>
      <rect x="300" y="142" width="46" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="323" y="167" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">↓2</text>

      {/* Subband processing / coding */}
      <line x1="346" y1="58" x2="368" y2="58" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="346" y1="162" x2="368" y2="162" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="370" y="28" width="60" height="164" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="400" y="106" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-muted)">Quantize</text>
      <text x="400" y="121" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-muted)">/ Codec</text>

      {/* Upsamplers */}
      <line x1="430" y1="58" x2="452" y2="58" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <line x1="430" y1="162" x2="452" y2="162" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <rect x="456" y="38" width="46" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="479" y="63" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">↑2</text>
      <rect x="456" y="142" width="46" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="479" y="167" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">↑2</text>

      {/* Synthesis Filters */}
      <line x1="502" y1="58" x2="536" y2="58" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <line x1="502" y1="162" x2="536" y2="162" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <rect x="540" y="34" width="110" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="595" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">F₀(z) LPF</text>
      <text x="595" y="72" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">synthesis</text>

      <rect x="540" y="138" width="110" height="48" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="595" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">F₁(z) HPF</text>
      <text x="595" y="176" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">synthesis</text>

      {/* Summer */}
      <line x1="650" y1="58" x2="692" y2="58" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="692" y1="58" x2="692" y2="94" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <line x1="650" y1="162" x2="692" y2="162" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="692" y1="162" x2="692" y2="126" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <circle cx="692" cy="110" r="14" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="692" y="115" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent)">+</text>
      <line x1="706" y1="110" x2="732" y2="110" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#qmfArr)" />
      <text x="738" y="114" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">x̂[n]</text>

      <text x="225" y="208" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">Analysis Bank</text>
      <text x="565" y="208" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">Synthesis Bank</text>
    </svg>
  );
}

export const dsp06WaveletsAndQmfTopic: Topic = {
  id: 'wavelets-and-qmf',
  number: '6.2',
  title: 'Wavelets (Haar, Daubechies) & QMF Filter Banks',
  summary:
    'Multiresolution analysis with CWT and critically sampled DWT, hand-worked Haar decomposition and reconstruction, Daubechies vanishing moments, and perfect-reconstruction two-channel QMF filter banks powering modern audio/image codecs.',
  status: 'ready',
  sections: [
    {
      id: 'cwt-dwt-haar-db',
      number: '6.3',
      title: 'Continuous & Discrete Wavelet Transforms (Haar & Daubechies)',
      depth: 'mechanism',
      summary:
        'Why adaptive octave tiling beats fixed STFT windows for real-world transients, plus hand-worked Haar DWT arithmetic and Daubechies vanishing moments.',
      terms: ['CWT', 'DWT', 'Haar Wavelet', 'Daubechies', 'Vanishing Moments', 'Mallat Pyramid'],
      slides: [
        {
          id: 'wavelet-tiling-slide',
          title: 'Trading Fixed Windows for Multiresolution Zoom',
          subtitle: 'Short wavelets at high frequencies, long wavelets at low frequencies',
          tag: 'Motivation',
          takeaway: 'DWT gives pinpoint timing on fast clicks and fine pitch resolution on slow bass waves simultaneously.',
          visual: <WaveletTilingSvg />,
          notes: (
            <>
              <p>
                Real-world signals—music, EEG brainwaves, seismic tremors, and JPEG photographs—are rarely stationary.
                They mix <strong>brief high-frequency spikes</strong> (snare hits, image edges) with{' '}
                <strong>long low-frequency trends</strong> (bass notes, smooth sky gradients).
              </p>
              <p>
                The <strong>Continuous Wavelet Transform (CWT)</strong> replaces the fixed-length STFT window with a
                mother wavelet <code>ψ(t)</code> that gets <em>stretched</em> to hunt low frequencies and{' '}
                <em>compressed</em> to pinpoint high-frequency edges. The <strong>Discrete Wavelet Transform (DWT)</strong>{' '}
                samples only powers of two (dyadic scales), so N input samples produce exactly N wavelet coefficients—zero
                redundancy!
              </p>
            </>
          ),
        },
        {
          id: 'haar-worked-example',
          title: 'Hand-Worked Example: 4-Sample Haar DWT & Exact Inverse',
          subtitle: 'Averages keep the trend; differences catch the edges',
          tag: 'Worked Example',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Forward Haar Step (Orthonormal Factor 1/√2 ≈ 0.7071)</div>
                <div className="mono" style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
                  <div>Input x = [ <strong>4, 2, 10, 10</strong> ]</div>
                  <div>Approx A₁[k] = (x[2k] + x[2k+1]) / √2 → [ 6/√2, 20/√2 ] ≈ [ <strong>4.243, 14.142</strong> ]</div>
                  <div>Detail D₁[k] = (x[2k] - x[2k+1]) / √2 → [ 2/√2, 0/√2 ] ≈ [ <strong>1.414, 0.000</strong> ]</div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Inverse Haar Reconstruction (Zero Loss!)</div>
                  <div className="mono" style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
                    <div>x̂[2k]   = (A₁[k] + D₁[k]) / √2 → [(6+2)/2, (20+0)/2] = [ <strong>4, 10</strong> ]</div>
                    <div>x̂[2k+1] = (A₁[k] - D₁[k]) / √2 → [(6-2)/2, (20-0)/2] = [ <strong>2, 10</strong> ]</div>
                    <div>Result: x̂ = [ <strong>4, 2, 10, 10</strong> ] (exact bit-for-bit match in real arithmetic!)</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the second pair <code>[10, 10]</code>: because it is flat, its detail coefficient <strong>D₁[1] = 0</strong>.
                That is the magic behind wavelet compression! Most natural audio and images are smooth across wide regions,
                so most high-frequency detail coefficients are near zero and can be dropped cheaply.
              </p>
              <p>
                The 1/√2 scaling factor makes the Haar transform <strong>orthogonal (unitary)</strong>: the total energy
                <code>A₁² + D₁²</code> equals the original energy <code>4² + 2² + 10² + 10² = 220</code> identically.
              </p>
            </>
          ),
        },
        {
          id: 'daubechies-vanishing-moments',
          title: 'Beyond Haar: Daubechies Wavelets & Vanishing Moments',
          subtitle: 'Why smooth wavelets compress ramps and curves dramatically better than stair-steps',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Compression Sparsity: Typical Detail Energy Kept at 99% Reconstruction"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Haar (db1)', sublabel: '1 vanishing moment (kills constants)', value: 28, displayValue: '28% coeffs', tone: 'warn' },
                  { label: 'Daubechies db4', sublabel: '4 vanishing moments (kills cubics)', value: 11, displayValue: '11% coeffs', tone: 'accent' },
                  { label: 'CDF 9/7 (JPEG 2000)', sublabel: 'Biorthogonal linear-phase', value: 8, displayValue: '8% coeffs', tone: 'ok' },
                ]}
                footnote="Illustrative smoothness-dependent sparsity on piecewise-polynomial signals."
              />
              <Callout kind="invariant" title="What Is a Vanishing Moment?">
                A wavelet has <strong>p vanishing moments</strong> if it is orthogonal to every polynomial of degree{' '}
                <strong>&lt; p</strong>: <MathFormula tex="\int t^k \psi(t)\,dt = 0 \text{ for } k = 0,\dots,p-1" />.
                Haar (p=1) zeroes constants; <strong>db4</strong> (p=4, 8-tap FIR) zeroes constants, lines, quadratics,
                and cubics—leaving almost all detail coefficients at 0 except right at genuine singularities!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Haar is intuitive and ultra-fast, but its blocky step shape produces jagged artifacts on smooth ramps and
                sine waves. Ingrid Daubechies solved the problem in 1988 by designing compactly supported orthogonal FIR
                wavelets (<code>db2, db4, db8, ...</code>) with the maximum possible number of vanishing moments for a
                given filter length <code>2p</code>.
              </p>
              <p>
                The trade-off: orthogonal Daubechies wavelets longer than Haar <strong>cannot be symmetric</strong> (linear
                phase). In image coding, linear phase prevents ringing asymmetries around edges, which is why JPEG 2000
                uses <em>biorthogonal</em> CDF 5/3 (lossless) and CDF 9/7 (lossy) wavelets instead.
              </p>
            </>
          ),
        },
        {
          id: 'wavelet-check-1',
          title: 'Concept Check: Haar & Daubechies Wavelets',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You apply a 1-level orthonormal Haar DWT to a smooth linear ramp x = [0, 1, 2, 3, 4, 5, 6, 7]. What do you observe in the detail coefficients D₁?"
              options={[
                { id: 'a', label: 'All D₁ values are identically zero because Haar kills linear ramps.' },
                { id: 'b', label: 'All D₁ values are nonzero and constant (-1/√2), because Haar has only 1 vanishing moment.' },
                { id: 'c', label: 'D₁ grows linearly with n and diverges at the end.' },
                { id: 'd', label: 'D₁ contains the exact same energy as the approximation A₁.' },
              ]}
              correctId="b"
              explanation="Haar (db1) has only p = 1 vanishing moment, so it annihilates constants (degree 0) but NOT linear ramps (degree 1). Every adjacent difference is x[2k] - x[2k+1] = -1, giving constant D₁ = -1/√2. You need db2+ (p ≥ 2) to annihilate linear ramps."
            />
          ),
          notes: (
            <p>
              This concrete example makes vanishing moments click forever: Haar kills flat segments, <code>db2</code>{' '}
              kills straight lines, <code>db3</code> kills parabolas, and <code>db4</code> kills cubic curves.
            </p>
          ),
        },
      ],
    },
    {
      id: 'qmf-perfect-reconstruction',
      number: '6.4',
      title: 'Perfect-Reconstruction QMF Filter Banks & Modern Codecs',
      depth: 'internals',
      summary:
        'Algebraic alias cancellation in two-channel Quadrature Mirror Filter banks, lifting-scheme factorization, and how MP3, Opus/MDCT, and JPEG 2000 deploy filter banks in production.',
      terms: ['QMF', 'Alias Cancellation', 'Perfect Reconstruction', 'MDCT', 'Lifting Scheme', 'JPEG 2000'],
      slides: [
        {
          id: 'qmf-diagram-slide',
          title: 'Two-Channel Analysis/Synthesis Filter Bank Architecture',
          subtitle: 'Splitting a signal into half-rate subbands without aliasing leakage',
          tag: 'Architecture',
          visual: <QmfBankSvg />,
          notes: (
            <>
              <p>
                A <strong>two-channel filter bank</strong> splits <code>x[n]</code> into a low-pass half (<code>H₀</code>)
                and a high-pass half (<code>H₁</code>). Because each band holds only half the spectrum, we immediately
                downsample by 2 (<code>↓2</code>), keeping the total sample rate identical to the input (critical sampling).
              </p>
              <p>
                Wait—real FIR filters never have infinitely sharp brick-wall cutoffs! So the transition band around{' '}
                <code>ω = π/2</code> <em>intentionally aliases</em> when downsampled. The miracle of{' '}
                <strong>Quadrature Mirror Filters (QMF)</strong> is designing the synthesis filters <code>F₀, F₁</code> so
                that the aliasing from the low branch and the aliasing from the high branch have <em>equal magnitude and
                opposite sign</em>, cancelling identically when summed!
              </p>
            </>
          ),
        },
        {
          id: 'qmf-pr-derivation',
          title: 'Deriving Exact Alias Cancellation & Perfect Reconstruction',
          subtitle: 'The two z-domain equations every filter bank must satisfy',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Two-Channel QMF Reconstruction Conditions"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Output in the z-domain (↓2 followed by ↑2 introduces X(-z))',
                  tex: '\\hat{X}(z) = \\tfrac{1}{2}\\big[H_0(z)F_0(z)+H_1(z)F_1(z)\\big]X(z) + \\tfrac{1}{2}\\big[H_0(-z)F_0(z)+H_1(-z)F_1(z)\\big]X(-z)',
                  note: 'Here X(z) is the desired signal term, and X(-z) is the unwanted spectral alias shifted by π radians.',
                },
                {
                  label: '2. Alias cancellation condition',
                  tex: 'H_0(-z)F_0(z) + H_1(-z)F_1(z) = 0',
                  note: 'Classic QMF choice sets F₀(z) = H₁(-z) and F₁(z) = -H₀(-z), which zeroes the X(-z) term identically for ANY filter pair!',
                },
                {
                  label: '3. Distortion-free (perfect reconstruction) condition',
                  tex: 'H_0(z)F_0(z) + H_1(z)F_1(z) = 2 z^{-d}',
                  note: 'Defines the product filter P(z) = H₀(z)F₀(z). If P(z) - P(-z) = 2 z^{-d} (half-band filter), the output is simply a pure delay x[n - d] with zero amplitude or phase distortion.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the design separates into two algebraic goals: <strong>alias cancellation</strong>{' '}
                simply pairs the synthesis filters to mirror the analysis filters, while <strong>perfect reconstruction</strong>{' '}
                demands that the product filter <code>P(z) = H₀(z)F₀(z)</code> satisfy the half-band constraint (all even
                nonzero lag coefficients equal zero).
              </p>
            </>
          ),
        },
        {
          id: 'qmf-sota-production',
          title: 'Production Filter Banks: MDCT, Lifting Scheme & 2024–2026 SOTA',
          subtitle: 'Where theory meets real-time codecs and neural-audio hybrids',
          tag: 'Production & SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Callout kind="production" title="Opus, AAC & MP3: MDCT Filter Bank">
                  The <strong>Modified Discrete Cosine Transform (MDCT)</strong> is an M-channel lapped filter bank using
                  50% overlapped windows. It achieves Time-Domain Aliasing Cancellation (TDAC)—exact analogue of QMF alias
                  cancellation across 120–1024 bands in O(M log M) via FFT.
                </Callout>
                <Callout kind="production" title="JPEG 2000: Reversible Lifting DWT">
                  Sweldens&apos; <strong>lifting scheme</strong> factors the CDF 5/3 and 9/7 filter banks into tiny
                  in-place predict/update steps, cutting multiplications by ~2× and enabling bit-exact{' '}
                  <em>integer-to-integer</em> lossless image compression.
                </Callout>
              </div>
              <Callout kind="research" title="Subband Neural Audio (2024–2026)">
                Modern ultra-low-latency speech enhancement and acoustic echo cancellers (e.g., PQMF-based lightweight
                models and DeepFilterNet variants) split 48 kHz audio into 4–16 PQMF subbands first, running small neural
                networks in parallel at reduced sample rates to cut MACs by 3–6× with &lt;10 ms algorithmic delay.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic Staff interview distinction: why do MP3/AAC/Opus use <strong>MDCT</strong> instead of a plain
                STFT? Because a 50%-overlapped STFT produces <em>2× as many output values as input samples</em> (100%
                redundant), wasting bitrate. MDCT is critically sampled (1 output per input sample) while still using a
                smooth overlapping window to eliminate blocking clicks!
              </p>
            </>
          ),
        },
        {
          id: 'qmf-check-2',
          title: 'Concept Check: QMF Alias Cancellation',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In a two-channel critically sampled QMF filter bank, what happens if you heavily quantize the high-frequency subband (setting H₁'s output to zero) while leaving the low-frequency subband untouched?"
              options={[
                { id: 'a', label: 'The output remains perfectly alias-free, only losing frequencies above π/2.' },
                { id: 'b', label: 'Because the high branch no longer cancels the low branch alias X(-z), residual aliasing leaks into the reconstructed signal.' },
                { id: 'c', label: 'The filter bank becomes unstable and diverges to infinity.' },
                { id: 'd', label: 'The delay increases by a factor of 2.' },
              ]}
              correctId="b"
              explanation="Alias cancellation relies on summing BOTH branches together so their X(-z) alias components cancel. Independently modifying or zeroing one subband breaks that exact cancellation—which is why codecs quantize gently around crossover frequencies and use steep transition bands."
            />
          ),
          notes: (
            <p>
              This is a subtle real-world pitfall: PR filter banks are only guaranteed alias-free when the subbands pass
              through <em>unmodified</em> (or identically scaled). Heavy subband gain changes in a graphic EQ or aggressive
              compressor must use oversampled or steeper banks to hide residual aliasing.
            </p>
          ),
        },
      ],
    },
  ],
};
