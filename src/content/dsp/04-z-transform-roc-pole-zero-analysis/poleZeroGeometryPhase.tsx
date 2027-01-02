import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  CustomLab,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { ZPlaneRocStabilityLab } from './labs/ZPlaneRocStabilityLab';

const REFLECT_ZEROS_RS = `/// 2nd-order real section: b0 + b1 z^-1 + b2 z^-2 (b0 != 0)
#[derive(Clone, Copy, Debug)]
pub struct ZeroSection {
    pub b0: f64,
    pub b1: f64,
    pub b2: f64,
}

/// Reflects any zeros strictly outside |z| = 1 to their reciprocal mirror 1/z*
/// while preserving exact |H(e^{j omega})| magnitude at every frequency.
pub fn to_minimum_phase(sec: ZeroSection) -> ZeroSection {
    if sec.b0.abs() < 1e-15 {
        return sec;
    }
    let c1 = sec.b1 / sec.b0;
    let c2 = sec.b2 / sec.b0; // equals product of the two zeros (z1 * z2)
    let disc = c1 * c1 - 4.0 * c2;

    if disc < 0.0 {
        // Complex conjugate pair: |z1| = |z2| = sqrt(c2).
        // Outside unit circle iff c2 > 1.0 -> reverse coeffs!
        if c2 > 1.0 {
            return ZeroSection { b0: sec.b2, b1: sec.b1, b2: sec.b0 };
        }
        return sec;
    }

    // Two real zeros: reflect only those with |z_k| > 1
    let sqrt_d = disc.sqrt();
    let mut z1 = (-c1 + sqrt_d) * 0.5;
    let mut z2 = (-c1 - sqrt_d) * 0.5;
    let mut gain = sec.b0;
    if z1.abs() > 1.0 { gain *= z1.abs(); z1 = 1.0 / z1; }
    if z2.abs() > 1.0 { gain *= z2.abs(); z2 = 1.0 / z2; }
    ZeroSection {
        b0: gain,
        b1: -gain * (z1 + z2),
        b2: gain * (z1 * z2),
    }
}

/// Schur-Cohn reflection check: all-pole lattice is strictly stable
/// iff every reflection coefficient satisfies |k_m| < 1.0 (no root-finding!).
pub fn lattice_is_stable(k_coeffs: &[f64]) -> bool {
    k_coeffs.iter().all(|&k| k.is_finite() && k.abs() < 1.0)
}`;

export const poleZeroGeometryPhaseTopic: Topic = {
  id: 'dsp-04-pole-zero-geometry-phase',
  number: '4.2',
  title: 'Pole-Zero Geometry, Phase & All-Pass Systems',
  summary:
    'Reading frequency response directly from z-plane vector lengths and angles, decomposing any rational filter into minimum-phase and all-pass factors, exploring the interactive Z-plane lab, and applying modern Schur/SSM stability methods.',
  status: 'ready',
  sections: [
    /* ================================================================
     * 4.2.1 Unit-Circle Pole-Zero Geometry (Concept)
     * ================================================================ */
    {
      id: 'dsp-04-unit-circle-geometry',
      number: '4.2.1',
      title: 'Unit-Circle Pole-Zero Geometry',
      depth: 'concept',
      summary:
        'How to sketch |H(e^{jω})| and ∠H(e^{jω}) by eye simply by walking around the unit circle and measuring distances to poles and zeros.',
      prerequisites: ['4.1.2 ROC & BIBO stability', 'Complex vector subtraction'],
      terms: [
        'Zero vector',
        'Pole vector',
        'Conjugate symmetry',
        'Resonator',
        'Notch filter',
        '3-dB bandwidth Δω ≈ 2(1−r)',
      ],
      slides: [
        {
          id: 'dsp-04-2-1-s1',
          title: 'Sketching Frequency Response Without a Computer',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation · Primer',
          fragments: 3,
          takeaway:
            'Poles pull the magnitude curve UP toward ∞ when you walk close to them; zeros pull the magnitude curve DOWN toward 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn">
                  <div style={{ fontSize: '0.87rem', lineHeight: 1.5 }}>
                    <strong>The Intuition Gap:</strong> Given coefficients{' '}
                    <span className="mono">b = [1, 0, 1], a = [1, 0, 0.25]</span>, almost nobody
                    can picture its frequency response from raw decimal numbers. Plot its two zeros
                    (<MathFormula tex="\pm j" />) and two poles (<MathFormula tex="\pm 0.5j" />) on
                    the z-plane, and in two seconds you instantly see a{' '}
                    <strong>razor-sharp notch at ω = π/2</strong> with mild boost at DC and Nyquist!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Plain-English Vocabulary Primer
                  </div>
                  <div
                    className="lab-grid-2"
                    style={{ gap: '0.65rem', fontSize: '0.82rem', lineHeight: 1.48 }}
                  >
                    <div>
                      <strong>Zero vector (v<sub>z</sub> = e<sup>jω</sup> − z<sub>k</sub>):</strong>{' '}
                      Arrow drawn from zero <span className="mono">z_k</span> to your current probe
                      point <span className="mono">e^(jω)</span> on the unit circle. Its length
                      sits in the <em>numerator</em>.
                    </div>
                    <div>
                      <strong>Pole vector (v<sub>p</sub> = e<sup>jω</sup> − p<sub>k</sub>):</strong>{' '}
                      Arrow drawn from pole <span className="mono">p_k</span> to{' '}
                      <span className="mono">e^(jω)</span>. Its length sits in the{' '}
                      <em>denominator</em> — shrinking it boosts gain!
                    </div>
                    <div>
                      <strong>Gain factor K = b₀/a₀:</strong> Overall constant multiplier scaling
                      the ratio of zero-vector lengths to pole-vector lengths.
                    </div>
                    <div>
                      <strong>Conjugate symmetry:</strong> Every filter with <em>real</em>{' '}
                      coefficients forces complex poles and zeros to appear in mirror pairs across
                      the real axis (<span className="mono">p</span> and{' '}
                      <span className="mono">p*</span>).
                    </div>
                    <div>
                      <strong>Notch vs. Resonator:</strong> Zero on{' '}
                      <span className="mono">|z| = 1</span> creates a complete null (notch). Pole
                      close to <span className="mono">|z| = 1</span> creates a narrow high-Q peak
                      (resonator).
                    </div>
                    <div>
                      <strong>3-dB Bandwidth rule:</strong> For a pole at radius{' '}
                      <span className="mono">r</span> close to 1, the resonance peak width is{' '}
                      <MathFormula tex="\Delta\omega \approx 2(1 - r)" /> radians/sample.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="invariant" title="The Rubber-Sheet Mental Model">
                  Imagine a rubber sheet pinned down to height <strong>0</strong> at every zero{' '}
                  <span className="mono">○</span> and pushed sky-high by tent poles{' '}
                  <span className="mono">×</span> at every pole. Walking along the circle{' '}
                  <MathFormula tex="|z| = 1" /> traces the exact height{' '}
                  <MathFormula tex="|H(e^{j\omega})|" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This geometric shortcut is arguably the single highest-leverage skill in DSP
              debugging: once you internalize how pole/zero vectors pull magnitude and rotate
              phase as <code>e^{'{jω}'}</code> travels counterclockwise from <code>0</code> to{' '}
              <code>π</code>, you can diagnose hum-canceling notches, vowel formants, and harsh
              EQ peaks directly from a pole-zero plot.
            </p>
          ),
        },
        {
          id: 'dsp-04-2-1-s2',
          title: 'Visualizing Zero & Pole Vectors Around the Unit Circle',
          subtitle: 'Reading magnitude ratios and phase angle differences',
          tag: 'Visual Diagram',
          fragments: 3,
          takeaway:
            'Magnitude is the product of zero lengths divided by pole lengths; phase is the sum of zero angles minus pole angles.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Vector Geometry at Probe Point e^(jω)
                  </div>
                  <svg viewBox="0 0 320 264" style={{ width: '100%', display: 'block' }}>
                    <rect x={4} y={4} width={312} height={256} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />
                    <g transform="translate(154, 136)">
                      {/* Axes */}
                      <line x1={-136} y1={0} x2={146} y2={0} stroke="var(--border-strong)" />
                      <line x1={0} y1={-118} x2={0} y2={116} stroke="var(--border-strong)" />
                      {/* Unit circle */}
                      <circle cx={0} cy={0} r={92} fill="none" stroke="var(--accent)" strokeWidth={2.2} />
                      {/* Probe point at ~50 deg */}
                      <circle cx={59} cy={-70} r={5} fill="var(--accent)" />
                      <text x={67} y={-74} fontSize={10} fontWeight={700} fill="var(--accent)">e^(jω)</text>
                      {/* Zero pair at ±j (on circle) -> (0, -92) and (0, +92) */}
                      <line x1={0} y1={-92} x2={59} y2={-70} stroke="var(--teal)" strokeWidth={2} />
                      <line x1={0} y1={92} x2={59} y2={-70} stroke="var(--teal)" strokeWidth={1.3} strokeDasharray="3 2" />
                      <circle cx={0} cy={-92} r={6} fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth={2.2} />
                      <circle cx={0} cy={92} r={6} fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth={2.2} />
                      <text x={-10} y={-95} textAnchor="end" fontSize={9.5} fontWeight={700} fill="var(--teal)">z₁ = +j</text>
                      <text x={-10} y={96} textAnchor="end" fontSize={9.5} fontWeight={700} fill="var(--teal)">z₂ = −j</text>
                      <text x={24} y={-88} fontSize={9} fontWeight={700} fill="var(--teal)">L_z1</text>
                      {/* Pole pair at ±0.5j -> (0, -46) and (0, +46) */}
                      <line x1={0} y1={-46} x2={59} y2={-70} stroke="var(--danger)" strokeWidth={2} />
                      <line x1={0} y1={46} x2={59} y2={-70} stroke="var(--danger)" strokeWidth={1.3} strokeDasharray="3 2" />
                      <g transform="translate(0, -46)">
                        <line x1={-5} y1={-5} x2={5} y2={5} stroke="var(--danger)" strokeWidth={2.2} />
                        <line x1={-5} y1={5} x2={5} y2={-5} stroke="var(--danger)" strokeWidth={2.2} />
                      </g>
                      <g transform="translate(0, 46)">
                        <line x1={-5} y1={-5} x2={5} y2={5} stroke="var(--danger)" strokeWidth={2.2} />
                        <line x1={-5} y1={5} x2={5} y2={-5} stroke="var(--danger)" strokeWidth={2.2} />
                      </g>
                      <text x={-9} y={-42} textAnchor="end" fontSize={9.5} fontWeight={700} fill="var(--danger)">p₁ = +0.5j</text>
                      <text x={-9} y={50} textAnchor="end" fontSize={9.5} fontWeight={700} fill="var(--danger)">p₂ = −0.5j</text>
                      <text x={32} y={-49} fontSize={9} fontWeight={700} fill="var(--danger)">L_p1</text>
                      {/* Angle arc label */}
                      <text x={15} y={-62} fontSize={8.5} fill="var(--text-muted)">θ_z1</text>
                    </g>
                  </svg>
                </div>
              </Fragment>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 0 }}>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Magnitude = Length Ratio
                    </div>
                    <MathFormula
                      tex="\big|H(e^{j\omega})\big| = |K|\;\frac{\prod_{m=1}^{M} |e^{j\omega} - z_m|}{\prod_{k=1}^{N} |e^{j\omega} - p_k|}"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      When <span className="mono">ω → π/2</span>, <span className="mono">L_z1 → 0</span>{' '}
                      so magnitude plunges to <strong>0 (−∞ dB)</strong> regardless of the other vectors.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3}>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Phase = Angle Difference
                    </div>
                    <MathFormula
                      tex="\angle H(e^{j\omega}) = \angle K + \sum_{m=1}^{M} \theta_{z_m}(\omega) - \sum_{k=1}^{N} \theta_{p_k}(\omega)"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Passing right <em>through</em> a unit-circle zero flips the zero vector 180° —
                      producing an instantaneous <strong>+π phase jump</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Don&rsquo;t forget the origin factor <span className="mono">z^(N-M)</span> when
              converting from <span className="mono">z^{'{-1}'}</span> polynomials to{' '}
              <span className="mono">z</span> polynomials! Extra poles at <code>z = 0</code> add a
              constant-length vector (<code>|e^{'{jω}'} - 0| = 1</code>, zero effect on magnitude)
              but contribute pure linear delay phase <code>−ω</code> per pole at the origin.
            </p>
          ),
        },
        {
          id: 'dsp-04-2-1-s3',
          title: 'Worked Example: Notch-Resonator at ω = π/2',
          subtitle: 'Hand-evaluating vector lengths at DC, quarter-rate, and Nyquist',
          tag: 'Hand Calculation',
          fragments: 3,
          takeaway:
            'Exact cancellation at ω = π/2 comes from zeros on the unit circle; the inner poles at ±0.5j pull the gain back up everywhere else.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <MathFormula
                    tex="H(z) = \frac{1 + z^{-2}}{1 + 0.25 z^{-2}} = \frac{(z - j)(z + j)}{(z - 0.5j)(z + 0.5j)}"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Gain <MathFormula tex="K = 1" />; zeros <MathFormula tex="z_{1,2} = \pm j" />{' '}
                    (on unit circle); poles <MathFormula tex="p_{1,2} = \pm 0.5j" /> (inside unit
                    circle → causal &amp; BIBO stable).
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      DC: ω = 0 (z = +1)
                    </div>
                    <div style={{ fontSize: '0.79rem', lineHeight: 1.5 }}>
                      Zeros: <MathFormula tex="|1-j|\cdot|1+j| = \sqrt{2}\cdot\sqrt{2} = 2" /><br />
                      Poles: <MathFormula tex="|1-0.5j|\cdot|1+0.5j| = 1.25" /><br />
                      <strong style={{ color: 'var(--ok)' }}>|H(1)| = 2 / 1.25 = 1.60 (+4.08 dB)</strong>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                      Notch: ω = π/2 (z = +j)
                    </div>
                    <div style={{ fontSize: '0.79rem', lineHeight: 1.5 }}>
                      Zeros: <MathFormula tex="|j-j|\cdot|j+j| = 0 \cdot 2 = 0" /><br />
                      Poles: <MathFormula tex="|0.5j|\cdot|1.5j| = 0.75" /><br />
                      <strong style={{ color: 'var(--teal)' }}>|H(j)| = 0 / 0.75 = 0 (−∞ dB)</strong>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Nyquist: ω = π (z = −1)
                    </div>
                    <div style={{ fontSize: '0.79rem', lineHeight: 1.5 }}>
                      Zeros: <MathFormula tex="|-1-j|\cdot|-1+j| = 2" /><br />
                      Poles: <MathFormula tex="|-1-0.5j|\cdot|-1+0.5j| = 1.25" /><br />
                      <strong style={{ color: 'var(--ok)' }}>|H(−1)| = 2 / 1.25 = 1.60 (+4.08 dB)</strong>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="production" title="How Audio EQs Make a Narrower Notch">
                  Move the poles <em>closer</em> to the unit-circle zeros — e.g., from{' '}
                  <span className="mono">±0.5j</span> to <span className="mono">±0.95j</span>. Away
                  from <span className="mono">π/2</span>, zero and pole lengths nearly cancel (
                  <MathFormula tex="L_z / L_p \approx 1.0" />, flat 0 dB!), while right at{' '}
                  <span className="mono">ω = π/2</span> the null stays exactly zero!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Try that exact configuration in the interactive lab in Section 4.2.3: click the{' '}
              <strong>Notch</strong> preset and drag the poles outward toward the zeros. Watch how
              the passband flattens to 0 dB while the notch becomes razor-thin — and watch the
              group delay spike right beside the notch (ringing trade-off)!
            </p>
          ),
        },
        {
          id: 'dsp-04-2-1-s4',
          title: 'Formal Symmetry, Bandwidth & Multiplicity Rules',
          subtitle: 'Quantitative design laws linking pole radius to Q and decay time',
          tag: 'Formal Theory',
          fragments: 3,
          takeaway:
            'Moving a pole from r to 1−ε multiplies peak gain by 1/ε, narrows 3-dB bandwidth to 2ε, and extends impulse ringing proportionally to 1/ε.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Conjugate Symmetry Invariant (Real Impulse Response)
                  </div>
                  <MathFormula
                    tex="h[n] \in \mathbb{R} \implies H(z^*) = H^*(z) \implies \begin{cases} |H(e^{-j\omega})| = |H(e^{j\omega})| & (\text{even}) \\ \angle H(e^{-j\omega}) = -\angle H(e^{j\omega}) & (\text{odd}) \end{cases}"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    That is why plotting <MathFormula tex="\omega \in [0, \pi]" /> captures 100% of
                    the spectrum of any real-valued filter.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      High-Q Pole Bandwidth &amp; Q-Factor
                    </div>
                    <MathFormula tex="\Delta\omega_{3\text{dB}} \approx 2(1 - r) \;\text{rad}, \qquad Q \approx \frac{\theta_p}{2(1 - r)}" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <MathFormula tex="r" />: pole radius (<MathFormula tex="r \to 1^-" />);{' '}
                      <MathFormula tex="\theta_p" />: pole angle (center frequency in rad/sample).
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Time-Domain Ringing Decay (RT60 / −60 dB)
                    </div>
                    <MathFormula tex="r^{N} = 10^{-3} \implies N_{60\text{dB}} \approx \frac{6.91}{1 - r} \;\text{samples}" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Using <MathFormula tex="-\ln(10^{-3}) \approx 6.91" /> and{' '}
                      <MathFormula tex="-\ln r \approx 1-r" /> near 1.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="invariant" title="Multiplicity Effect">
                  A repeated pole of order <MathFormula tex="m" /> multiplies the peak steepness by{' '}
                  <MathFormula tex="m" /> (roll-off <span className="mono">−20m dB/decade</span>)
                  and multiplies the phase transition by <MathFormula tex="m" />. A pole at{' '}
                  <MathFormula tex="z = 0" /> contributes magnitude 1 and pure delay{' '}
                  <MathFormula tex="−\omega" /> rad.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Do a quick mental sanity check on <code>N_60dB</code>: a 60 Hz mains notch with{' '}
              <code>r = 0.99</code> at 48 kHz rings for <code>6.91 / 0.01 = 691</code> samples (~14.4
              ms). Push <code>r</code> to <code>0.999</code> for a surgical notch and it rings for{' '}
              <strong>6,910 samples (~144 ms)</strong> — long enough to hear an audible metallic
              tail on drum transients!
            </p>
          ),
        },
        {
          id: 'dsp-04-2-1-s5',
          title: 'Retrieval Check: Pole Radius vs. Resonance',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A causal 2nd-order resonator has conjugate poles at p = r e^(±jπ/4). An engineer increases r from 0.90 to 0.99 without changing angle θp."
              prompt="How do the 3-dB bandwidth Δω and peak magnitude near ω = π/4 change?"
              options={[
                {
                  id: 'a',
                  label: 'Bandwidth widens 10× and peak magnitude drops by 20 dB.',
                  detail: 'Assumes moving closer to |z| = 1 damps the resonance.',
                },
                {
                  id: 'b',
                  label: 'Bandwidth stays constant while peak frequency shifts up toward Nyquist.',
                  detail: 'Confuses radial coordinate r with angular coordinate θp.',
                },
                {
                  id: 'c',
                  label: 'Bandwidth narrows ~10× (0.20 → 0.02 rad) and peak gain rises ~20 dB (10×).',
                  detail: 'Closest pole vector length (1 − r) shrinks from 0.10 to 0.01.',
                },
                {
                  id: 'd',
                  label: 'Peak gain becomes infinite because r > 0.95 crosses the stability limit.',
                  detail: 'Causally stable for every r strictly less than 1.0.',
                },
              ]}
              correctId="c"
              explanation="At ω = π/4, the distance to the pole is |e^(jπ/4) − r e^(jπ/4)| = 1 − r. Increasing r from 0.90 to 0.99 cuts (1 − r) by 10× (0.10 → 0.01), narrowing Δω ≈ 2(1 − r) from 0.20 to 0.02 rad/sample while boosting peak magnitude ~1/(1 − r) by 10× (+20 dB) — and extending ringing decay 10× longer!"
            />
          ),
          notes: (
            <p>
              Note the exact duality: sharper frequency selectivity (smaller <code>Δω</code>) always
              costs proportionally longer time-domain decay (<code>N_60dB ≈ 6.91 / (1 - r)</code>).
            </p>
          ),
        },
      ],
    },

    /* ================================================================
     * 4.2.2 Minimum-Phase, Maximum-Phase & All-Pass Decomposition
     * ================================================================ */
    {
      id: 'dsp-04-min-phase-allpass',
      number: '4.2.2',
      title: 'Minimum-Phase, Maximum-Phase & All-Pass Decomposition',
      depth: 'mechanism',
      summary:
        'Why multiple systems share identical |H(e^{jω})|, the exact reciprocal-zero reflection that creates all-pass filters, and why minimum-phase systems minimize both group delay and energy spread.',
      prerequisites: ['4.2.1 Unit-circle geometry', 'Logarithm & derivative of phase'],
      terms: [
        'Minimum-phase system',
        'Maximum-phase system',
        'All-pass filter H_ap(z)',
        'Group delay τg(ω)',
        'Minimum energy delay',
        'Causal-stable invertibility',
      ],
      slides: [
        {
          id: 'dsp-04-2-2-s1',
          title: 'Same Magnitude, Completely Different Timing',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation · Primer',
          fragments: 3,
          takeaway:
            'Magnitude alone never fixes phase: reflecting any zero across the unit circle leaves |H(e^{jω})| untouched while injecting positive group delay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn">
                  <div style={{ fontSize: '0.87rem', lineHeight: 1.5 }}>
                    <strong>The Inversion Puzzle:</strong> You measure a speaker&rsquo;s room
                    impulse response and build its exact inverse filter{' '}
                    <MathFormula tex="H_{\text{inv}}(z) = 1/H(z)" />. Every zero of{' '}
                    <span className="mono">H(z)</span> becomes a <em>pole</em> of{' '}
                    <span className="mono">1/H(z)</span>! If even <strong>one</strong> zero sat
                    outside <MathFormula tex="|z| = 1" />, the causal inverse explodes to{' '}
                    <MathFormula tex="\infty" />!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Plain-English Vocabulary Primer
                  </div>
                  <div
                    className="lab-grid-2"
                    style={{ gap: '0.65rem', fontSize: '0.82rem', lineHeight: 1.48 }}
                  >
                    <div>
                      <strong>Minimum-phase:</strong> Causal, stable system whose <em>poles AND
                      zeros</em> all lie inside (or zeros on) <span className="mono">|z| ≤ 1</span>.
                      Unique causal-stable inverse exists when strictly inside!
                    </div>
                    <div>
                      <strong>Maximum-phase:</strong> Stable system with all non-origin zeros
                      strictly <em>outside</em> <span className="mono">|z| &gt; 1</span>. Packs
                      energy as late as possible.
                    </div>
                    <div>
                      <strong>All-pass filter H<sub>ap</sub>(z):</strong> Exact unit magnitude{' '}
                      <MathFormula tex="|H_{\text{ap}}(e^{j\omega})| = 1" /> (0 dB flat) at every
                      frequency — reshapes <em>only</em> phase and group delay.
                    </div>
                    <div>
                      <strong>Reciprocal-conjugate mirror:</strong> Reflecting zero{' '}
                      <span className="mono">z₀</span> to <span className="mono">1/z₀*</span> flips
                      its radius (<span className="mono">r ↔ 1/r</span>) while keeping angle{' '}
                      <span className="mono">θ</span> identical.
                    </div>
                    <div>
                      <strong>Group delay τ<sub>g</sub>(ω):</strong>{' '}
                      <MathFormula tex="-d\phi(\omega)/d\omega" /> (in samples). Measures the delay
                      experienced by a narrowband wave packet centered at <span className="mono">ω</span>.
                    </div>
                    <div>
                      <strong>Energy compaction:</strong> Minimum-phase filters front-load the
                      largest fraction of <MathFormula tex="\sum_{n=0}^{M} |h[n]|^2" /> into the
                      earliest samples — critical for low-latency audio and control!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="invariant" title="Canonical Factorization">
                  Every causal, stable rational transfer function decomposes uniquely (up to a
                  unit-modulus scalar) as{' '}
                  <MathFormula tex="H(z) = H_{\text{min}}(z) \cdot H_{\text{ap}}(z)" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Keep the big picture in mind: for a real filter with <code>M</code> zeros off the
              unit circle (and say <code>K</code> distinct real/conjugate groups), there are up to{' '}
              <code>2^K</code> different systems sharing the <em>exact same</em>{' '}
              <code>|H(e^{'{jω}'})|</code>. Minimum-phase is the unique one with the smallest
              possible group delay at every frequency and the earliest possible impulse energy.
            </p>
          ),
        },
        {
          id: 'dsp-04-2-2-s2',
          title: 'Geometric Proof of the All-Pass Filter',
          subtitle: 'Why z₀ and 1/z₀* maintain a constant chord ratio around the unit circle',
          tag: 'Visual Proof',
          fragments: 3,
          takeaway:
            'By similar triangles (power of a point), |e^{jω} − z₀| / |e^{jω} − 1/z₀*| equals |z₀| identically for every ω ∈ [−π, π].',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Reciprocal Mirror Pair (p = 0.5 e^(jπ/4), z = 2 e^(jπ/4))
                  </div>
                  <svg viewBox="0 0 320 250" style={{ width: '100%', display: 'block' }}>
                    <rect x={4} y={4} width={312} height={242} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />
                    <g transform="translate(116, 174)">
                      <line x1={-96} y1={0} x2={182} y2={0} stroke="var(--border-strong)" />
                      <line x1={0} y1={-152} x2={0} y2={58} stroke="var(--border-strong)" />
                      {/* Unit circle r = 74 px */}
                      <circle cx={0} cy={0} r={74} fill="none" stroke="var(--accent)" strokeWidth={2} />
                      {/* Ray at 35 deg */}
                      <line x1={0} y1={0} x2={132} y2={-92} stroke="var(--border-strong)" strokeDasharray="4 3" />
                      {/* Inner pole at 0.5 -> r = 37 px */}
                      <g transform="translate(30, -21)">
                        <line x1={-5} y1={-5} x2={5} y2={5} stroke="var(--danger)" strokeWidth={2.2} />
                        <line x1={-5} y1={5} x2={5} y2={-5} stroke="var(--danger)" strokeWidth={2.2} />
                      </g>
                      <text x={36} y={-8} fontSize={9} fontWeight={700} fill="var(--danger)">p = 1/z₀*</text>
                      {/* Outer zero at 2.0 -> r = 148 px */}
                      <circle cx={121} cy={-85} r={6} fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth={2.2} />
                      <text x={118} y={-98} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="var(--purple)">z₀ = 2 e^(jθ)</text>
                      {/* Probe point on unit circle at angle ~105 deg */}
                      <circle cx={-19} cy={-71} r={5} fill="var(--accent)" />
                      <text x={-26} y={-78} textAnchor="end" fontSize={9.5} fontWeight={700} fill="var(--accent)">e^(jω)</text>
                      {/* Chords */}
                      <line x1={-19} y1={-71} x2={30} y2={-21} stroke="var(--danger)" strokeWidth={1.9} />
                      <line x1={-19} y1={-71} x2={121} y2={-85} stroke="var(--purple)" strokeWidth={1.9} />
                      <text x={-2} y={-40} textAnchor="end" fontSize={9} fontWeight={700} fill="var(--danger)">L_p</text>
                      <text x={52} y={-85} textAnchor="middle" fontSize={9} fontWeight={700} fill="var(--purple)">L_z = 2·L_p</text>
                      {/* Origin radius */}
                      <line x1={0} y1={0} x2={-19} y2={-71} stroke="var(--accent)" strokeWidth={1.2} strokeDasharray="2 2" />
                      <text x={-16} y={-34} fontSize={8.5} fill="var(--accent)">1</text>
                    </g>
                  </svg>
                </div>
              </Fragment>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 0 }}>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1st-Order All-Pass Building Block
                    </div>
                    <MathFormula
                      tex="H_{\text{ap}}(z) = \frac{a^* - z^{-1}}{1 - a z^{-1}}, \quad |a| < 1"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Numerator is literally the <em>time-reversed conjugate</em> of the
                      denominator. On <MathFormula tex="|z| = 1" />, numerator and denominator are
                      complex conjugates (times <MathFormula tex="-e^{-j\omega}" />), so{' '}
                      <strong>|H<sub>ap</sub>(e<sup>jω</sup>)| = 1</strong> identically!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3}>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Strictly Positive Excess Group Delay
                    </div>
                    <MathFormula
                      tex="\tau_{\text{ap}}(\omega) = \frac{1 - |a|^2}{1 + |a|^2 - 2|a|\cos(\omega - \angle a)} > 0"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Every causal stable all-pass stage <strong>adds</strong> delay at every
                      frequency — peaking right at <MathFormula tex="\omega = \angle a" /> with{' '}
                      <MathFormula tex="\tau_{\max} = \frac{1+|a|}{1-|a|}" /> samples!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Check the triangle similarity algebraically in two lines: triangles{' '}
              <code>(0, p, e^{'{jω}'})</code> and <code>(0, e^{'{jω}'}, z₀)</code> share the angle
              at the origin and satisfy <code>|p| / 1 = 1 / |z₀|</code> (since{' '}
              <code>|p| = 1/|z₀|</code>). Therefore they are similar SAS triangles for{' '}
              <em>every</em> angle <code>ω</code>, locking the ratio{' '}
              <code>L_z / L_p = |z₀|</code> identically around the entire unit circle!
            </p>
          ),
        },
        {
          id: 'dsp-04-2-2-s3',
          title: 'Worked Example: Factoring H(z) = 1 − 2z⁻¹',
          subtitle: 'Hand-verifying identical magnitude, energy compaction, and excess delay',
          tag: 'Hand Calculation',
          fragments: 3,
          takeaway:
            'Same magnitude spectrum √(5−4cosω), same total energy 5 — yet minimum-phase packs 80% of energy into sample n=0 vs. only 20%!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Step 1 — Factor Out the All-Pass Mirror
                  </div>
                  <MathFormula
                    tex="H(z) = 1 - 2z^{-1} = \underbrace{2(1 - 0.5z^{-1})}_{H_{\min}(z)\;:\;\text{zero at } z=0.5} \cdot \underbrace{\frac{0.5 - z^{-1}}{1 - 0.5z^{-1}}}_{H_{\text{ap}}(z)\;:\;|H_{\text{ap}}|=1}"
                    display
                  />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                    Check multiplication: <MathFormula tex="2(1 - 0.5z^{-1}) \cdot \frac{0.5 - z^{-1}}{1 - 0.5z^{-1}} = 2(0.5 - z^{-1}) = 1 - 2z^{-1}" />. Exact!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      Original Non-Min-Phase h[n] = [1, −2]
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.55 }}>
                      <MathFormula tex="|H(e^{j\omega})|^2 = 1^2 + (-2)^2 - 4\cos\omega = 5 - 4\cos\omega" /><br />
                      Partial energy at <span className="mono">n=0</span>: <strong>1 / 5 (20%)</strong><br />
                      Partial energy at <span className="mono">n=1</span>: <strong>5 / 5 (100%)</strong><br />
                      Causal inverse <span className="mono">1/(1−2z⁻¹)</span>: <strong style={{ color: 'var(--danger)' }}>UNSTABLE (|p|=2)</strong>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                      Minimum-Phase h_min[n] = [2, −1]
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.55 }}>
                      <MathFormula tex="|H_{\min}(e^{j\omega})|^2 = 2^2 + (-1)^2 - 4\cos\omega = 5 - 4\cos\omega" /><br />
                      Partial energy at <span className="mono">n=0</span>: <strong style={{ color: 'var(--ok)' }}>4 / 5 (80%)</strong><br />
                      Partial energy at <span className="mono">n=1</span>: <strong>5 / 5 (100%)</strong><br />
                      Causal inverse <span className="mono">0.5/(1−0.5z⁻¹)</span>: <strong style={{ color: 'var(--ok)' }}>STABLE (|p|=0.5)</strong>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <div className="lab-banner">
                  <div style={{ fontSize: '0.82rem' }}>
                    <strong>All-pass excess delay check (<span className="mono">a = 0.5</span>):</strong>{' '}
                    At DC (<span className="mono">ω = 0</span>),{' '}
                    <MathFormula tex="\tau_{\text{ap}}(0) = \frac{1 + 0.5}{1 - 0.5} = 3.00" />{' '}
                    samples extra delay! At Nyquist (<span className="mono">ω = π</span>),{' '}
                    <MathFormula tex="\tau_{\text{ap}}(\pi) = \frac{1 - 0.5}{1 + 0.5} = \frac{1}{3}" />{' '}
                    sample extra delay.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look how vividly the partial-energy check illuminates minimum-phase: both{' '}
              <code>[1, -2]</code> and <code>[2, -1]</code> have identical total energy 5 and
              identical magnitude response <code>√(5 - 4 cos ω)</code>, yet <code>[2, -1]</code>{' '}
              fires 80% of its punch immediately at <code>n = 0</code>!
            </p>
          ),
        },
        {
          id: 'dsp-04-2-2-s4',
          title: 'Formal Decomposition & Extremal Theorems',
          subtitle: 'Proof of minimum group delay, energy delay, and invertibility',
          tag: 'Proof · Bounds',
          fragments: 3,
          takeaway:
            'Among all causal stable systems sharing |H(e^{jω})|, the minimum-phase realization achieves the lowest group delay and maximum front-loaded energy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="Minimum-Phase / All-Pass Factorization"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Partition zeros inside and outside |z| = 1',
                      tex: 'H(z) = H_{\\text{in}}(z) \\prod_{k=1}^{K} (1 - c_k z^{-1}), \\qquad |c_k| > 1',
                      note: 'H_in(z) holds all stable poles (|p| < 1) and all zeros satisfying |z| ≤ 1.',
                    },
                    {
                      label: 'Multiply and divide by the inside mirror factor',
                      tex: '1 - c_k z^{-1} = (-c_k)(1 - c_k^{*-1} z^{-1}) \\cdot \\frac{c_k^{*-1} - z^{-1}}{1 - c_k^{*-1} z^{-1}}',
                      note: 'Notice |c_k^{*-1}| = 1/|c_k| < 1, so the new zero lies strictly INSIDE the unit circle.',
                    },
                    {
                      label: 'Collect into minimum-phase × all-pass',
                      tex: 'H(z) = H_{\\min}(z)\\, H_{\\text{ap}}(z), \\qquad \\tau_g(\\omega) = \\tau_{\\min}(\\omega) + \\underbrace{\\sum_k \\tau_{\\text{ap},k}(\\omega)}_{\\ge\\, 0}',
                      note: 'Every term τ_ap,k(ω) > 0 strictly, proving τ_min(ω) ≤ τ_g(ω) pointwise at every ω!',
                    },
                    {
                      label: 'Minimum energy-delay theorem (Parseval / Paley-Wiener)',
                      tex: '\\sum_{n=0}^{M} |h_{\\min}[n]|^2 \\ge \\sum_{n=0}^{M} |h[n]|^2 \\quad \\forall\\, M \\ge 0',
                      note: 'At every partial horizon M, minimum-phase front-loads strictly more (or equal) energy than any sibling filter with the same magnitude.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="When Does a Causal, BIBO-Stable Inverse Exist?">
                  <MathFormula tex="H^{-1}(z) = 1/H(z)" /> is causal AND BIBO stable if and only if
                  all poles <em>and</em> all zeros of <MathFormula tex="H(z)" /> lie strictly inside{' '}
                  <MathFormula tex="|z| < 1" /> (strictly minimum-phase). Zeros ON{' '}
                  <MathFormula tex="|z| = 1" /> (perfect notches) cannot be inverted at all because{' '}
                  <MathFormula tex="1/0 = \infty" />.
                </Callout>
              </Fragment>

              <Fragment index={3}>
                <div className="panel-box" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Uniqueness Note:</strong> The factorization is unique up to a constant
                  phase factor <MathFormula tex="e^{j\phi_0}" /> (or <MathFormula tex="\pm 1" /> for
                  real filters). Note that a <em>linear-phase</em> symmetric FIR filter is{' '}
                  <strong>mixed-phase</strong>: for every zero at <span className="mono">z₀</span>,
                  symmetry forces a matching zero at <span className="mono">1/z₀*</span> — trading
                  extra latency for zero phase distortion!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of the classic audio mastering choice: <strong>linear-phase FIR EQ</strong>{' '}
              (constant group delay, but symmetric pre-ringing before sharp drum hits) versus{' '}
              <strong>minimum-phase IIR/FIR EQ</strong> (minimal latency and zero pre-ringing, but
              frequency-dependent phase shift).
            </p>
          ),
        },
        {
          id: 'dsp-04-2-2-s5',
          title: 'Retrieval Check: Minimum-Phase Reflection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A causal 2-tap FIR equalizer has H(z) = 1 + 4z⁻¹ (impulse response h = [1, 4]). You need a causal, BIBO-stable inverse filter with the exact same magnitude response."
              prompt="Which minimum-phase filter shares |H(e^{jω})| identically and admits a causal, BIBO-stable inverse?"
              options={[
                {
                  id: 'a',
                  label: 'H_min(z) = 1 + 0.25z⁻¹, with no gain scaling needed.',
                  detail: 'DC gain drops from |1+4| = 5 down to |1+0.25| = 1.25 (−12 dB error).',
                },
                {
                  id: 'b',
                  label: 'H_min(z) = 4 + z⁻¹ = 4(1 + 0.25z⁻¹), whose causal inverse has a single pole at p = −0.25.',
                  detail: 'Time-reverses [1, 4] → [4, 1], preserving |H| = √(17 + 8cosω) and placing zero at −0.25.',
                },
                {
                  id: 'c',
                  label: 'H_min(z) = 1 − 4z⁻¹, flipping the zero to the positive real axis.',
                  detail: 'Still has |z| = 4 > 1 and changes the magnitude spectrum at DC and Nyquist.',
                },
                {
                  id: 'd',
                  label: 'No minimum-phase equivalent exists for a 2-tap FIR filter.',
                  detail: 'Every rational filter with zeros off |z|=1 has a unique minimum-phase partner.',
                },
              ]}
              correctId="b"
              explanation="H(z) = 1 + 4z⁻¹ has its zero at z = −4 (outside |z|=1). Reflecting z₀ = −4 to 1/z₀* = −0.25 and scaling by |z₀| = 4 gives H_min(z) = 4(1 + 0.25z⁻¹) = 4 + z⁻¹. Check |H_min(e^{jω})|² = 17 + 8cosω = |H(e^{jω})|², and its causal inverse 0.25/(1 + 0.25z⁻¹) is BIBO stable with pole at −0.25."
            />
          ),
          notes: (
            <p>
              For a real 2-tap FIR <code>[b0, b1]</code> with zero outside the unit circle, minimum-phase
              conversion is literally reversing the coefficients: <code>[b1, b0]</code>!
            </p>
          ),
        },
      ],
    },

    /* ================================================================
     * 4.2.3 Interactive Z-Plane, ROC & Phase Lab (Internals)
     * ================================================================ */
    {
      id: 'dsp-04-interactive-lab',
      number: '4.2.3',
      title: 'Interactive Z-Plane, ROC & Phase Lab',
      depth: 'internals',
      summary:
        'Hands-on exploration of draggable conjugate pole/zero pairs, causal/anti-causal/two-sided ROC annuli, live |H(e^{jω})|, unwrapped phase, group delay, and all-pass zero reflection.',
      prerequisites: ['4.1.2 ROC annuli', '4.2.1 Unit-circle geometry', '4.2.2 All-pass reflection'],
      terms: [
        'ROC annulus',
        'Conjugate pole/zero pair',
        'Group delay τg(ω)',
        'All-pass excess delay',
      ],
      slides: [
        {
          id: 'dsp-04-2-3-s1',
          title: 'ZPlaneRocStabilityLab',
          subtitle: 'Drag poles (×) and zeros (○) directly on the z-plane to inspect ROC, |H(ejω)|, phase, and group delay',
          tag: 'Interactive Lab',
          fragments: 0,
          visual: (
            <CustomLab
              title="Z-Plane, ROC Stability & Minimum-Phase Lab"
              badge="Live Sandbox"
            >
              <ZPlaneRocStabilityLab />
            </CustomLab>
          ),
          notes: (
            <>
              <p>
                <strong>Guided Lab Experiments:</strong>
              </p>
              <ol>
                <li>
                  Click <strong>Resonator</strong> and drag the red pole pair <code>×</code> outward
                  past <code>|z| = 1</code>. Watch the banner flip from green (BIBO stable) to red
                  (unstable) — then switch ROC mode to <strong>Anti-causal (|z| &lt; rₚ)</strong>{' '}
                  and watch stability return!
                </li>
                <li>
                  Click <strong>Two-Sided Stable</strong> and drag <code>p</code> inside{' '}
                  <code>|z| = 1</code> while keeping real pole <code>p₃ &gt; 1</code>. Confirm the
                  annulus straddles the blue unit circle.
                </li>
                <li>
                  Click <strong>Non-Min Phase</strong>, toggle between <strong>τg(ω)</strong> and{' '}
                  <strong>∠H(ω)</strong>, and press <strong>Reflect Zeros</strong> repeatedly.
                  Verify the <code>|H(e^{'{jω}'})|</code> curve does not budge by even 0.01 dB,
                  while the active group delay jumps between the dashed teal and dotted purple curves!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'dsp-04-2-3-s2',
          title: 'Retrieval Check: Lab Zero-Reflection Observation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="In ZPlaneRocStabilityLab, you place stable poles at rₚ = 0.68 and conjugate zeros at r_z = 0.65, θ_z = 1.85 rad. Then you click 'Reflect Zeros' so r_z moves to 1 / 0.65 ≈ 1.54 (keeping θ_z fixed)."
              prompt="What happens to |H(e^{jω})| and group delay τg(ω) near ω = 1.85 rad?"
              options={[
                {
                  id: 'a',
                  label: '|H(e^{jω})| stays identically unchanged (0.00 dB diff), while τg(ω) rises sharply near ω = 1.85 rad.',
                  detail: 'Zero reflection multiplies H(z) by a causal stable 2nd-order all-pass factor with strictly positive τ_ap(ω).',
                },
                {
                  id: 'b',
                  label: '|H(e^{jω})| becomes unstable and diverges to +∞ dB.',
                  detail: 'Zeros outside |z| = 1 never cause instability; only poles outside the ROC do.',
                },
                {
                  id: 'c',
                  label: 'Group delay τg(ω) decreases to zero because the zeros moved farther from the origin.',
                  detail: 'Moving zeros outside |z| = 1 switches the filter from minimum-phase to maximum-phase, adding delay.',
                },
                {
                  id: 'd',
                  label: 'The notch flips into a resonant peak at ω = 1.85 rad.',
                  detail: 'Zeros always attenuate regardless of whether r_z = 0.65 or 1/0.65.',
                },
              ]}
              correctId="a"
              explanation="Reflecting a conjugate zero pair from r_z = 0.65 to 1/0.65 = 1.54 multiplies H(z) by a 2nd-order causal stable all-pass filter H_ap(z) whose magnitude is identically 1.000 (0.00 dB) everywhere. Its excess group delay peaks sharply near θ_z = 1.85 rad at roughly 2·(1+0.65)/(1−0.65) ≈ +9.4 samples (plus minor contribution from the conjugate mirror at −1.85 rad)."
            />
          ),
          notes: (
            <p>
              Try verifying that peak excess delay directly in the lab: click{' '}
              <strong>Non-Min Phase</strong> and check the purple readout — right around{' '}
              <code>ω = 1.85 rad</code> it reads just under <code>+10 samples</code>!
            </p>
          ),
        },
      ],
    },

    /* ================================================================
     * 4.2.4 Modern Filter Design, Neural Audio & Production Triage (SOTA)
     * ================================================================ */
    {
      id: 'dsp-04-sota-production-triage',
      number: '4.2.4',
      title: 'Modern Filter Design, Neural Audio & Production Triage',
      depth: 'sota',
      summary:
        'How 2024–2026 differentiable DSP, state-space sequence models (S4/Mamba), and Schur-lattice audio engines enforce unit-disk pole stability — plus Staff-level production triage.',
      prerequisites: ['4.1.3 Biquad internals', '4.2.2 Minimum-phase / all-pass'],
      terms: [
        'Differentiable IIR (DDSP)',
        'Schur-Cohn / lattice reflection coefficients',
        'SSM eigenvalue constraint |λ| < 1',
        'Cepstral minimum-phase conversion',
        'Pre-ringing vs. group delay',
      ],
      slides: [
        {
          id: 'dsp-04-2-4-s1',
          title: '2024–2026 SOTA: Unit-Disk Stability in Neural Audio & SSMs',
          subtitle: 'Connecting classical Z-plane theory to modern AI and differentiable DSP',
          tag: 'SOTA · Research',
          fragments: 3,
          takeaway:
            'Modern differentiable IIRs and state-space sequence models (S4/S5/Mamba) enforce |p_k| < 1 by parameterizing stable geometry — never unconstrained polynomials.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    1. Differentiable IIR &amp; All-Pass Parameterization
                  </div>
                  <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Training raw feedback weights <span className="mono">(a₁, a₂)</span> with Adam
                    routinely steps outside the Jury-Marden triangle, causing instant{' '}
                    <span className="mono">NaN</span> gradients. Modern differentiable audio
                    pipelines instead parameterize:
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                      <li>
                        <strong>Lattice / Schur reflection coefficients:</strong>{' '}
                        <MathFormula tex="k_m = \tanh(\alpha_m) \in (-1, 1)" /> — guarantees
                        stability of <em>arbitrary</em> filter order by construction.
                      </li>
                      <li>
                        <strong>Polar biquad / complex-diagonal heads:</strong>{' '}
                        <MathFormula tex="p = \sigma(u)\, e^{j\theta}" /> with{' '}
                        <MathFormula tex="\sigma(u) \in (0, 1)" /> — smooth gradients directly in
                        the z-plane!
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    2. State-Space Models (S4, S5, Mamba) Are Z-Plane Poles
                  </div>
                  <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                    A discretized diagonal SSM{' '}
                    <MathFormula tex="h[n] = \bar{A}\,h[n-1] + \bar{B}\,x[n]" /> with{' '}
                    <MathFormula tex="\bar{A} = \mathrm{diag}(\lambda_1, \dots, \lambda_N)" /> has
                    exact transfer function{' '}
                    <MathFormula tex="H(z) = \sum_k \frac{c_k}{1 - \lambda_k z^{-1}}" />. Long-range
                    memory corresponds directly to poles placed near <MathFormula tex="|\lambda_k| \to 1^-" />{' '}
                    (e.g., HiPPO initialization via bilinear / zero-order-hold mapping from the
                    left-half s-plane into the open unit disk <MathFormula tex="\mathbb{D}" />).
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="research" title="Real-Time Minimum-Phase & Phase Linearizers">
                  Production room-correction engines (2024–2026) compute minimum-phase targets from
                  any arbitrary measured magnitude via the <strong>real cepstrum</strong> (log
                  magnitude → IFFT → double causal quefrencies → FFT → exp), eliminating manual root
                  finding for 4,096-tap FIR filters — paired with cascaded low-order all-pass
                  filters to gently flatten excess group delay without massive pre-ringing.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              That bridge between classical DSP and modern sequence modeling is worth remembering in
              senior ML/systems interviews: <em>diagonal recurrent models (LRU, S4D, Mamba)</em> are
              literally parallel banks of 1st-order complex Z-domain poles constrained inside{' '}
              <code>|z| &lt; 1</code>! That is why they avoid exploding gradients and can be
              evaluated via FFT convolution when parameters are time-invariant.
            </p>
          ),
        },
        {
          id: 'dsp-04-2-4-s2',
          title: 'Staff Production Triage Playbook',
          subtitle: 'Diagnosing the 4 highest-severity Z-domain incidents in the field',
          tag: 'Production Triage',
          fragments: 3,
          takeaway:
            'Every Z-domain incident leaves a distinct signature: runaway amplitude = pole outside ROC; metallic pre-echo = excess group delay / mixed phase; CPU cliff = denormals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      1. Output Hits +Inf / NaN at Low Cutoff
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.48 }}>
                      <strong>Symptom:</strong> Passes tests at 8 kHz, explodes at 40 Hz.<br />
                      <strong>Cause:</strong> High-order direct-form rounding pushes clustered poles
                      outside <span className="mono">|z| = 1</span>.<br />
                      <strong>Fix:</strong> Factor into SOS DF-II-T biquads (or TPT SVF) and enforce
                      Jury-Marden guard on every coefficient update.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      2. Room / Speaker Inverse EQ Blow-Up
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.48 }}>
                      <strong>Symptom:</strong> Exact FFT division looks clean; causal IIR explodes.<br />
                      <strong>Cause:</strong> Measured room path is non-minimum-phase (zeros outside{' '}
                      <span className="mono">|z| = 1</span> become unstable poles in{' '}
                      <span className="mono">1/H(z)</span>).<br />
                      <strong>Fix:</strong> Reflect outside zeros (minimum-phase part only) +
                      Tikhonov regularization near deep notches.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      3. Audible Smearing / Transient Ringing
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.48 }}>
                      <strong>Symptom:</strong> Magnitude looks flat/clean, drums sound hollow or
                      delayed.<br />
                      <strong>Cause:</strong> Excess group delay from high-Q poles near{' '}
                      <span className="mono">|z| = 1</span> or unnecessary all-pass / linear-phase
                      pre-ringing.<br />
                      <strong>Fix:</strong> Cap max Q (bound <span className="mono">r_p</span>) and
                      audit peak <MathFormula tex="\tau_g(\omega)" /> in ms against perceptual budget.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      4. CPU Jumps 10× During Silence
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.48 }}>
                      <strong>Symptom:</strong> Audio thread xruns only <em>after</em> playback stops.<br />
                      <strong>Cause:</strong> Pole tail <span className="mono">r^n</span> decays into
                      IEEE 754 subnormals (<span className="mono">&lt; 1.17e-38</span>).<br />
                      <strong>Fix:</strong> Enable FTZ/DAZ hardware flags + block-boundary flush in
                      software for portable builds.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="production" title="Fastest First Check During Live Debugging">
                  Always inspect the <strong>pole-zero map AND group delay</strong> together — a
                  magnitude-only spectrum plot hides unstable non-minimum-phase reflections,
                  excess phase smearing, and sub-sample pole drift.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Incident #4 (&ldquo;CPU spikes when the track goes silent&rdquo;) catches almost every
              junior audio engineer off guard — and instantly reveals whether someone has actually
              shipped real-time IIR filters to production!
            </p>
          ),
        },
        {
          id: 'dsp-04-2-4-s3',
          title: 'Rust Walkthrough: Zero Reflection & Schur-Cohn Check',
          subtitle: 'Numerically safe minimum-phase conversion and root-free stability checks',
          tag: 'Rust Internals',
          fragments: 0,
          visual: (
            <CodeWalkthrough
              title="Minimum-Phase Zero Reflection & Lattice Stability in Rust"
              filename="zplane_safety.rs"
              language="rust"
              code={REFLECT_ZEROS_RS}
              steps={[
                {
                  title: 'Normalize polynomial & classify roots',
                  tag: 'PARSE',
                  lines: [10, 11, 12, 13, 14, 15, 16],
                  explanation:
                    'Dividing by b0 makes c2 = z1·z2 (the product of the two zeros by Vieta’s formulas). The discriminant c1² − 4c2 separates conjugate pairs from real roots without complex arithmetic.',
                },
                {
                  title: 'Conjugate pair reflection via coefficient reversal',
                  tag: 'ALL-PASS',
                  lines: [18, 19, 20, 21, 22, 23, 24, 25],
                  explanation:
                    'For a complex conjugate pair, |z1| = |z2| = sqrt(c2). It lies outside the unit circle iff c2 > 1.0! Swapping (b0, b1, b2) → (b2, b1, b0) reflects BOTH zeros to 1/z* and automatically preserves |H(e^{jω})| with zero trig or division.',
                },
                {
                  title: 'Real zero reflection with exact gain scaling',
                  tag: 'MAG-MATCH',
                  lines: [27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39],
                  explanation:
                    'When roots are real, one zero might lie inside and the other outside |z| = 1. We reflect only those with |z_k| > 1 and multiply gain by |z_k| so the resulting minimum-phase section matches |H(e^{jω})| to machine precision without inverting polarity.',
                },
                {
                  title: 'Schur-Cohn root-free lattice check',
                  tag: 'SOTA',
                  lines: [41, 42, 43, 44],
                  explanation:
                    'In neural audio / adaptive LPC filters of order N = 32+, root-finding fails under rounding. In lattice form, ALL N poles are strictly inside |z| < 1 iff every reflection coefficient satisfies |k_m| < 1.0 — an O(N) check with zero NaNs.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Double-check the conjugate pair reversal trick on a concrete example: take{' '}
              <code>b = [1, -1.5, 4]</code> (zeros at <code>|z| = √4 = 2 &gt; 1</code>). Reversing
              gives <code>b_min = [4, -1.5, 1] = 4(1 - 0.375 z^{'{-1}'} + 0.25 z^{'{-2}'})</code>.
              New zeros have radius <code>√0.25 = 0.5 = 1/2</code> and identical angle cosine{' '}
              <code>0.375 / (2·0.5) = 0.375 = 1.5 / (2·2)</code>! Exact!
            </p>
          ),
        },
        {
          id: 'dsp-04-2-4-s4',
          title: 'Retrieval Check: Production Inverse-EQ Blow-Up',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check · Triage',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An audio team measures a studio monitor's 4th-order impulse response H(z) (all poles inside |z| < 1, but one conjugate zero pair at r_z = 1.25). They invert it offline via FFT division (1 / H(ω)) with clean results, then deploy 1 / H(z) as a causal DF-II-T IIR plugin — and output immediately hits +inf."
              prompt="Why did the offline FFT inverse stay bounded while the causal DF-II-T inverse blew up, and what is the proper fix?"
              options={[
                {
                  id: 'a',
                  label: 'DF-II-T cannot represent 4th-order filters even as SOS cascades.',
                  detail: 'Cascading two DF-II-T biquads handles 4th-order filters trivially.',
                },
                {
                  id: 'b',
                  label: 'FFT division ignores denominator poles completely.',
                  detail: 'FFT division evaluates H(e^{jω}) on the unit circle, where |H(e^{jω})| ≠ 0 since r_z = 1.25 ≠ 1.',
                },
                {
                  id: 'c',
                  label: 'The offline FFT implicitly selected the stable two-sided annulus (ROC includes |z|=1); the causal IIR forced ROC |z| > 1.25 which excludes |z|=1. Fix: reflect r_z to 1/1.25 = 0.80 before inverting.',
                  detail: 'Inverting H_min(z) yields a causal, BIBO-stable inverse with identical magnitude correction.',
                },
                {
                  id: 'd',
                  label: 'Denormal flushing was disabled on the plugin thread.',
                  detail: 'Denormals slow CPU speed; they never cause exponential +inf amplitude growth.',
                },
              ]}
              correctId="c"
              explanation="When H(z) is inverted, its zeros at r_z = 1.25 become poles of 1/H(z) at |p| = 1.25. Offline FFT division evaluates on |z| = 1, corresponding to a non-causal two-sided ROC containing the unit circle (bounded, with pre-ringing!). A causal real-time IIR must pick the exterior ROC |z| > 1.25, which excludes |z| = 1 and explodes. Extracting H_min(z) (reflecting r_z → 0.80) produces a causal, BIBO-stable exact-magnitude equalizer."
            />
          ),
          notes: (
            <p>
              This single scenario unifies every concept in Chapter 4: ROC ambiguity, unit-circle
              BIBO stability, causal vs. two-sided inverses, and minimum-phase / all-pass
              factorization!
            </p>
          ),
        },
        {
          id: 'dsp-04-2-4-s5',
          title: 'Retrieval Check: Guaranteed-Stable Neural Filters',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check · SOTA',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You are designing a differentiable 16th-order IIR filter trained end-to-end with Adam on GPU inside a real-time speech enhancement network. Direct polynomial coefficients (a₁..a₁₆) keep diverging to NaN during training."
              prompt="Which parameterization guarantees strict causal BIBO stability for arbitrary order N = 16 at every gradient step without calling a root-finder?"
              options={[
                {
                  id: 'a',
                  label: 'Clamp every polynomial coefficient a_k to [−1, +1].',
                  detail: 'Even a₁ = 0.9, a₂ = 0.9 has roots outside the unit circle (fails Jury-Marden).',
                },
                {
                  id: 'b',
                  label: 'Add L2 weight decay to a₁..a₁₆ without changing the parameterization.',
                  detail: 'Slows drift on average, but never guarantees |p_k| < 1 on individual gradient steps.',
                },
                {
                  id: 'c',
                  label: 'Run the filter in Direct Form I instead of DF-II-T.',
                  detail: 'DF-I and DF-II-T share the exact same poles and stability region.',
                },
                {
                  id: 'd',
                  label: 'Use an all-pole lattice with Schur-Cohn reflection coefficients k_m = tanh(α_m) ∈ (−1, 1).',
                  detail: 'By Schur-Cohn theorem, |k_m| < 1 for all m=1..N is necessary and sufficient for every pole to stay strictly inside |z| < 1.',
                },
              ]}
              correctId="d"
              explanation="The Schur-Cohn theorem proves that an Nth-order all-pole filter represented in lattice form has all N poles strictly inside the open unit disk |z| < 1 if and only if every reflection coefficient satisfies |k_m| < 1. Passing unconstrained parameters α_m through tanh guarantees stability at every optimizer step with smooth, cheap gradients — and no brittle polynomial root-finding!"
            />
          ),
          notes: (
            <p>
              Note that clamping polynomial coefficients <code>a_k ∈ [-1, 1]</code> fails miserably:
              a degree-2 filter <code>1 + 0.9 z^{'{-1}'} + 0.9 z^{'{-2}'}</code> is stable, whereas{' '}
              <code>1 - 1.0 z^{'{-1}'} + 1.0 z^{'{-2}'}</code> sits right on the unit circle, and
              higher orders blow up even for tiny <code>|a_k| = 0.5</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
