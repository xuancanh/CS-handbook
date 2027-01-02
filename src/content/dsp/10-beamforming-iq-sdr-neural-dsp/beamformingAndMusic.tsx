import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

function UlaGeometrySvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Uniform linear array plane-wave arrival geometry showing path delay d sin theta between adjacent microphones"
    >
      {/* Array baseline */}
      <line x1="120" y1="168" x2="660" y2="168" stroke="var(--border-strong)" strokeWidth="2" />
      {[0, 1, 2, 3].map((m) => {
        const cx = 180 + m * 130;
        return (
          <g key={m}>
            <circle cx={cx} cy="168" r="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
            <text x={cx} y="172" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
              m{m}
            </text>
            {/* Wavefront rays arriving at angle theta = 28 deg */}
            <line x1={cx - 60} y1="54" x2={cx} y2="156" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="5 3" />
          </g>
        );
      })}
      {/* Distance bracket d */}
      <line x1="180" y1="194" x2="310" y2="194" stroke="var(--text-muted)" strokeWidth="1.4" />
      <text x="245" y="209" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        spacing d (≤ λ/2 to avoid grating lobes!)
      </text>
      {/* Extra path length highlight on sensor 1 */}
      <line x1="180" y1="156" x2="278" y2="108" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" />
      <line x1="278" y1="108" x2="310" y2="156" stroke="var(--danger)" strokeWidth="2.8" />
      <text x="336" y="128" fontSize="10.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Δr = d · sin(θ)
      </text>
      <text x="245" y="64" fontSize="11.2" fontWeight="600" fill="var(--teal)">
        Incoming Plane Wave (angle θ from broadside)
      </text>
      <text x="560" y="194" textAnchor="middle" fontSize="10.4" fill="var(--text-secondary)">
        Phase shift per hop: Δφ = -2π (d/λ) sin(θ)
      </text>
    </svg>
  );
}

function MusicSubspaceSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="MUSIC eigendecomposition splitting array covariance matrix R into signal subspace and noise subspace"
    >
      <rect x="30" y="34" width="165" height="96" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="112" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Covariance R</text>
      <text x="112" y="88" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">M × M Hermitian</text>
      <text x="112" y="106" textAnchor="middle" fontSize="10" fill="var(--text-muted)">E[x(t) xᴴ(t)]</text>

      <text x="224" y="87" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--text-muted)">→</text>

      <rect x="252" y="20" width="230" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="367" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Signal Subspace (K largest λ)</text>
      <text x="367" y="64" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">U_s — spanned by K target waves</text>

      <rect x="252" y="92" width="230" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="367" y="117" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">Noise Subspace (M - K small λ)</text>
      <text x="367" y="136" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">U_n ⊥ steering vectors a(θ_k)</text>

      <text x="512" y="87" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--text-muted)">→</text>

      <rect x="540" y="34" width="210" height="96" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="645" y="62" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">MUSIC Pseudospectrum</text>
      <text x="645" y="86" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">1 / ||U_nᴴ a(θ)||²</text>
      <text x="645" y="109" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Denom → 0 ⇒ razor-sharp spikes!</text>

      <text x="390" y="170" textAnchor="middle" fontSize="10.8" fill="var(--text-secondary)">
        By orthogonality between signal and noise eigenvectors, MUSIC breaks the Rayleigh diffraction limit on closely spaced sources.
      </text>
    </svg>
  );
}

export const dsp10BeamformingAndMusicTopic: Topic = {
  id: 'beamforming-and-music',
  number: '10.1',
  title: 'Array Beamforming (DAS, MVDR) & MUSIC DOA',
  summary:
    'Spatial filtering with uniform linear arrays, avoiding grating lobes (d ≤ λ/2), Delay-and-Sum vs. adaptive MVDR/Capon null-steering, and MUSIC subspace super-resolution direction-of-arrival estimation.',
  status: 'ready',
  sections: [
    {
      id: 'ula-delay-and-sum',
      number: '10.1',
      title: 'Sensor Arrays, Spatial Aliasing & Delay-and-Sum Beamforming',
      depth: 'concept',
      summary:
        'See how time shifts turn into phase shifts across a microphone or antenna array, work a 2-sensor steering angle by hand, and spot spatial grating lobes.',
      terms: ['ULA', 'Steering Vector', 'Delay-and-Sum', 'Grating Lobe', 'Spatial Aliasing'],
      slides: [
        {
          id: 'beamforming-primer',
          title: 'Listening in One Direction: Space Is the Mirror of Time',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'An array of M sensors samples space exactly the way an ADC samples time — spacing d > λ/2 causes spatial aliasing (grating lobes).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <UlaGeometrySvg />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Steering Vector a(θ) — Worked 2-Mic Example (d = λ/2, θ = 30°)</div>
                  <div className="kv-list mono" style={{ fontSize: '0.84rem', lineHeight: 1.7 }}>
                    <div className="kv-row"><span>sin(30°):</span><span><strong>0.5</strong></span></div>
                    <div className="kv-row"><span>Extra distance Δr = d·sin(30°):</span><span>(λ/2)·0.5 = <strong>λ/4</strong> (quarter wavelength!)</span></div>
                    <div className="kv-row"><span>Phase lag Δφ = -2π (Δr / λ):</span><span><strong>-π/2 rad (-90°)</strong></span></div>
                    <div className="kv-row"><span>Steering vector a(30°):</span><span>[ 1, e^(-jπ/2) ] = [ <strong>1, -j</strong> ]</span></div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Spatial Nyquist Rule: d ≤ λ / 2">
                  Just as sampling time slower than <code>2 f_max</code> creates frequency aliases, spacing antennas
                  wider than <strong>half a wavelength (λ/2)</strong> creates false full-gain beams called{' '}
                  <strong>grating lobes</strong> pointing at the wrong angles!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A single microphone hears the whole room summed together. Place <strong>M</strong> microphones in a line
                spaced by distance <code>d</code>, and a wave arriving from angle <code>θ</code> hits each neighbor
                slightly later by <code>τ = d sin(θ) / c</code> (where <code>c</code> is speed of sound ~343 m/s, or
                speed of light 3×10⁸ m/s for RF).
              </p>
              <p>
                <strong>Delay-and-Sum (DAS)</strong> simply delays each channel to cancel that offset and averages them:
                the desired target adds <em>constructively</em> (<code>+10 log₁₀ M</code> dB array gain against
                uncorrelated noise), while sounds from other directions partially cancel!
              </p>
            </>
          ),
        },
        {
          id: 'das-check-1',
          title: 'Concept Check: Spatial Nyquist & Grating Lobes',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You design a 2.4 GHz Wi-Fi smart antenna array (wavelength λ = 12.5 cm) as a Uniform Linear Array. What is the maximum element spacing d that guarantees NO grating lobes for arrivals in [-90°, +90°]?"
              options={[
                { id: 'a', label: '25.0 cm (2λ).' },
                { id: 'b', label: '12.5 cm (1λ).' },
                { id: 'c', label: '6.25 cm (λ / 2).' },
                { id: 'd', label: '1.0 cm (λ / 12.5).' },
              ]}
              correctId="c"
              explanation="For full-hemisphere scanning [-90°, +90°], spatial Nyquist demands d ≤ λ/2 so that 2π(d/λ)sin(θ) spans at most [-π, +π] without wrapping around 2π into duplicate grating lobes: 12.5 / 2 = 6.25 cm."
            />
          ),
          notes: (
            <p>
              Remember the quick speech sanity check too: at 4 kHz voice in air (<code>c = 343 m/s</code>),{' '}
              <code>λ = 8.6 cm</code>, so <code>λ/2 = 4.3 cm</code>—almost exactly the mic spacing on smart speakers
              and laptop webcam bars!
            </p>
          ),
        },
      ],
    },
    {
      id: 'mvdr-capon-music',
      number: '10.2',
      title: 'MVDR/Capon Adaptive Beamforming & MUSIC DOA',
      depth: 'mechanism',
      summary:
        'Steering deep nulls straight onto loud interferers using MVDR constrained optimization, and achieving super-resolution angle finding with MUSIC eigendecomposition.',
      terms: ['MVDR', 'Capon', 'MUSIC', 'DOA', 'Diagonal Loading', 'Subspace Method'],
      slides: [
        {
          id: 'mvdr-derivation',
          title: 'MVDR (Capon) Beamforming: Keep Target at 1, Crush Everything Else',
          subtitle: 'Optimal data-dependent weights that automatically null loud jammers',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Minimum Variance Distortionless Response (MVDR)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Constrained optimization problem',
                  tex: '\\min_{\\mathbf{w}} \\; \\mathbf{w}^H \\mathbf{R}_{xx} \\mathbf{w} \\qquad \\text{subject to} \\qquad \\mathbf{w}^H \\mathbf{a}(\\theta_0) = 1',
                  note: 'Minimize total output power (noise + interferers) while forcing unity gain (0 dB distortionless) toward target angle θ₀.',
                },
                {
                  label: '2. Lagrange multiplier solution',
                  tex: '\\mathbf{w}_{\\text{MVDR}} = \\frac{\\mathbf{R}_{xx}^{-1} \\mathbf{a}(\\theta_0)}{\\mathbf{a}^H(\\theta_0)\\, \\mathbf{R}_{xx}^{-1} \\mathbf{a}(\\theta_0)}',
                  note: 'If a strong interferer sits at θᵢ, R⁻¹ places a razor-sharp -40 dB null directly at θᵢ—even inside the Delay-and-Sum sidelobes!',
                },
                {
                  label: '3. Production fix: Diagonal loading',
                  tex: '\\tilde{\\mathbf{R}}_{xx} = \\mathbf{R}_{xx} + \\delta \\mathbf{I}',
                  note: 'Prevents target self-cancellation when the steering angle is slightly off or mic gain/phase calibration drifts.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Delay-and-Sum only depends on the geometry—it is <em>blind</em> to where the loud interferer is sitting.
                If a siren or second speaker lands right on a -13 dB DAS sidelobe, it blasts right through!
              </p>
              <p>
                <strong>MVDR</strong> adapts its weights from the measured covariance matrix <code>R_xx</code> so it spends
                its <code>M - 1</code> spatial degrees of freedom aiming deep nulls directly at active jammers.
              </p>
            </>
          ),
        },
        {
          id: 'music-doa-slide',
          title: 'MUSIC Super-Resolution DOA & Algorithm Trade-Offs',
          subtitle: 'Separating two closely spaced targets narrower than the array beamwidth',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MusicSubspaceSvg />
              <MetricChart
                title="Array Processing Comparison (Relative Angular Resolution)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Delay-and-Sum (DAS)', sublabel: 'O(M) · Rock-solid, Rayleigh limited', value: 32, displayValue: 'Coarse (Rayleigh)', tone: 'warn' },
                  { label: 'MVDR / Capon', sublabel: 'O(M³) · Deep nulling, sharp peaks', value: 70, displayValue: 'Sharp (needs R⁻¹)', tone: 'accent' },
                  { label: 'MUSIC Subspace', sublabel: 'O(M³) eigen · Super-resolution DOA', value: 96, displayValue: 'Sub-beamwidth!', tone: 'purple' },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              <strong>Caveat for Staff engineers:</strong> MUSIC breaks down if two arriving signals are{' '}
              <em>coherent</em> (e.g., direct path + strong mirror-wall multipath reflection), because their rank drops
              from 2 to 1! Production radar and Wi-Fi CSI systems apply <strong>spatial smoothing</strong> (averaging
              overlapping subarrays) to restore matrix rank before eigendecomposition.
            </p>
          ),
        },
        {
          id: 'mvdr-check-2',
          title: 'Concept Check: MVDR & Diagonal Loading',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your MVDR microphone beamformer cancels a loud TV superbly in the lab, but when a user tilts their head 5° away from the assumed steering angle θ₀, it accidentally suppresses the user's OWN voice! What fixes this immediately?"
              options={[
                { id: 'a', label: 'Add diagonal loading (R_xx + δI) to trade slight null depth for steering-mismatch robustness.' },
                { id: 'b', label: 'Set d = 2λ to widen the aperture.' },
                { id: 'c', label: 'Remove the constraint wᴴ a(θ₀) = 1 completely.' },
                { id: 'd', label: 'Invert the sign of the imaginary part of all weights.' },
              ]}
              correctId="a"
              explanation="When the true user angle drifts slightly from θ₀, the user's voice looks to MVDR like an 'interferer' to be cancelled (target self-cancellation). Diagonal loading R_xx + δI regularizes R⁻¹ and widens the distortionless main lobe."
            />
          ),
          notes: (
            <p>
              Head over to the next topic to play with the live <strong>Array Beamforming &amp; IQ Costas PLL Lab</strong>{' '}
              and watch MVDR carve out a deep null right on top of the interferer!
            </p>
          ),
        },
      ],
    },
  ],
};
