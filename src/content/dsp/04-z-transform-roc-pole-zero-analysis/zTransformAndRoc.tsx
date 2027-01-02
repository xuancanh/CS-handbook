import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

const BIQUAD_DF2T_C = `typedef struct {
  float b0, b1, b2;   // feedforward zeros numerator B(z)
  float a1, a2;       // feedback poles denominator A(z), a0 = 1.0
  float s1, s2;       // canonical DF-II-T delay registers
} BiquadDF2T;

static inline int biquad_is_stable(const BiquadDF2T *q) {
  // Jury-Marden stability triangle for 2nd-order A(z) = 1 + a1 z^-1 + a2 z^-2
  return (q->a2 < 1.0f) && (q->a2 > -1.0f) &&
         (1.0f + q->a1 + q->a2 > 0.0f) &&
         (1.0f - q->a1 + q->a2 > 0.0f);
}

void sos_process_block(BiquadDF2T *stages, int num_stages,
                       float *buf, int num_samples) {
  const float DENORMAL_FLOOR = 1e-24f;
  for (int s = 0; s < num_stages; ++s) {
    BiquadDF2T *q = &stages[s];
    float s1 = q->s1, s2 = q->s2;
    for (int n = 0; n < num_samples; ++n) {
      float x = buf[n];
      float y = q->b0 * x + s1;
      s1 = q->b1 * x - q->a1 * y + s2;
      s2 = q->b2 * x - q->a2 * y;
      buf[n] = y;
    }
    // Flush subnormals after block to avoid x86/ARM microcode stalls
    q->s1 = (s1 > -DENORMAL_FLOOR && s1 < DENORMAL_FLOOR) ? 0.0f : s1;
    q->s2 = (s2 > -DENORMAL_FLOOR && s2 < DENORMAL_FLOOR) ? 0.0f : s2;
  }
}`;

export const zTransformAndRocTopic: Topic = {
  id: 'dsp-04-z-transform-roc',
  number: '4.1',
  title: 'Z-Transform, ROC & Rational Systems',
  summary:
    'Bilateral and unilateral Z-transforms, Region of Convergence (ROC) geometry as the arbiter of causality and BIBO stability, partial-fraction inversion across annuli, and production DF-II-T biquad internals.',
  status: 'ready',
  sections: [
    /* ================================================================
     * 4.1.1 Bilateral & Unilateral Z-Transform (Concept)
     * ================================================================ */
    {
      id: 'dsp-04-bilateral-unilateral-z',
      number: '4.1.1',
      title: 'Bilateral & Unilateral Z-Transform',
      depth: 'concept',
      summary:
        'Why the DTFT breaks down on growing sequences, how complex radial weighting z = r e^{jω} rescues convergence, and the crucial difference between bilateral X(z) and unilateral X+(z).',
      prerequisites: ['DTFT & geometric series', 'Complex polar form r e^{jω}'],
      terms: [
        'Bilateral Z-transform',
        'Unilateral Z-transform',
        'Region of Convergence (ROC)',
        'Unit delay operator z⁻¹',
        'Laurent series',
      ],
      slides: [
        {
          id: 'dsp-04-1-1-s1',
          title: 'Why the DTFT Fails — and How the z-Plane Rescues It',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation · Primer',
          fragments: 3,
          takeaway:
            'The Z-transform multiplies x[n] by r^{-n} before taking a DTFT, turning unstable or transient signals into convergent complex polynomials.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn">
                  <div style={{ fontSize: '0.87rem', lineHeight: 1.5 }}>
                    <strong>The Problem:</strong> A causal unstable step response like{' '}
                    <MathFormula tex="x[n] = 2^n u[n]" /> explodes toward{' '}
                    <MathFormula tex="+\infty" />. Its Discrete-Time Fourier Transform (DTFT){' '}
                    <MathFormula tex="\sum x[n] e^{-j\omega n}" /> diverges — leaving you unable to
                    analyze feedback loops, startup transients, or poles outside the unit circle.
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
                      <strong>Complex variable z = r e<sup>jω</sup>:</strong> A point in the 2D
                      complex plane with radius <span className="mono">r</span> (exponential
                      damping/growth factor) and angle <span className="mono">ω</span> (normalized
                      radian frequency, <span className="mono">−π</span> to{' '}
                      <span className="mono">π</span>).
                    </div>
                    <div>
                      <strong>Unit delay z<sup>−1</sup>:</strong> Algebraically encodes a 1-sample
                      memory register (<span className="mono">x[n] → x[n−1]</span>). Multiplying by{' '}
                      <span className="mono">z<sup>−k</sup></span> delays by{' '}
                      <span className="mono">k</span> samples.
                    </div>
                    <div>
                      <strong>Bilateral X(z):</strong> Sums over all integers{' '}
                      <span className="mono">n = −∞ … +∞</span>. Ideal for steady-state,
                      two-sided, and anti-causal LTI system analysis.
                    </div>
                    <div>
                      <strong>Unilateral X<sub>+</sub>(z):</strong> Sums only over{' '}
                      <span className="mono">n = 0 … +∞</span>. Built for causal difference
                      equations with non-zero initial memory (<span className="mono">x[−1]</span>).
                    </div>
                    <div>
                      <strong>ROC (Region of Convergence):</strong> The set of complex points{' '}
                      <span className="mono">z</span> where the infinite series actually sums to a
                      finite number. Always a circular disk, exterior, or ring (annulus).
                    </div>
                    <div>
                      <strong>Laurent series:</strong> A power series with both positive and
                      negative powers of <span className="mono">z</span> — the coefficients of{' '}
                      <span className="mono">z<sup>−n</sup></span> literally recover{' '}
                      <span className="mono">x[n]</span>.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="invariant" title="The One-Line Bridge to DTFT">
                  Setting <MathFormula tex="r = 1" /> puts <MathFormula tex="z = e^{j\omega}" />{' '}
                  directly on the <strong>unit circle</strong>. Whenever the unit circle lies inside
                  the ROC, the Z-transform reduces verbatim to the DTFT:{' '}
                  <MathFormula tex="X(z)\big|_{z=e^{j\omega}} = X(e^{j\omega})" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every engineer who has debugged a runaway feedback equalizer hits the same wall: the
                DTFT can only describe signals whose energy or absolute sum converges. Real control
                loops, room echoes, and filter transients frequently contain growing modes like{' '}
                <code>2^n u[n]</code>.
              </p>
              <p>
                The Z-transform solves this by introducing a tunable exponential damper{' '}
                <code>r^{'{-n}'}</code>. By choosing <code>r &gt; 2</code>, the damped sequence{' '}
                <code>(2/r)^n u[n]</code> decays smoothly to zero, so its sum converges to a compact
                rational fraction. You analyze the system algebraically with polynomials in{' '}
                <code>z^{'{-1}'}</code>, and only evaluate on <code>|z| = 1</code> when the ROC
                includes the unit circle.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-04-1-1-s2',
          title: 'Visualizing the z-Plane & Delay Operator',
          subtitle: 'Radial damping, angular frequency, and the unit circle',
          tag: 'Visual Intuition',
          fragments: 3,
          takeaway:
            'Radius |z| controls exponential decay or growth; angle ω sweeps from DC (z=1) to Nyquist (z=−1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      z-Plane Polar Coordinate Map
                    </div>
                    <svg viewBox="0 0 320 228" style={{ width: '100%', display: 'block' }}>
                      <rect
                        x={4}
                        y={4}
                        width={312}
                        height={220}
                        rx={8}
                        fill="var(--bg-subtle)"
                        stroke="var(--border)"
                      />
                      <g transform="translate(160, 116)">
                        <circle
                          cx={0}
                          cy={0}
                          r={88}
                          fill="var(--danger)"
                          fillOpacity={0.07}
                          stroke="var(--danger)"
                          strokeWidth={1}
                          strokeDasharray="4 3"
                        />
                        <circle
                          cx={0}
                          cy={0}
                          r={60}
                          fill="var(--bg-elevated)"
                          stroke="var(--accent)"
                          strokeWidth={2.3}
                        />
                        <circle
                          cx={0}
                          cy={0}
                          r={34}
                          fill="var(--ok)"
                          fillOpacity={0.12}
                          stroke="var(--ok)"
                          strokeWidth={1.2}
                          strokeDasharray="3 2"
                        />
                        <line x1={-108} y1={0} x2={108} y2={0} stroke="var(--border-strong)" />
                        <line x1={0} y1={-98} x2={0} y2={98} stroke="var(--border-strong)" />
                        <text x={112} y={4} fontSize={10} fill="var(--text-muted)">Re</text>
                        <text x={6} y={-92} fontSize={10} fill="var(--text-muted)">Im</text>
                        <text x={64} y={13} fontSize={9.5} fontWeight={700} fill="var(--accent)">DC (ω=0)</text>
                        <text x={-64} y={13} textAnchor="end" fontSize={9.5} fontWeight={700} fill="var(--accent)">π (Nyq)</text>
                        <text x={0} y={-66} textAnchor="middle" fontSize={9} fontWeight={600} fill="var(--accent)">ω = +π/2</text>
                        <line x1={0} y1={0} x2={58} y2={-48} stroke="var(--purple)" strokeWidth={2} />
                        <circle cx={58} cy={-48} r={4.5} fill="var(--purple)" />
                        <text x={66} y={-50} fontSize={9.5} fontWeight={700} fill="var(--purple)">z = r e^(jω)</text>
                        <text x={26} y={-12} fontSize={9} fontWeight={600} fill="var(--purple)">ω</text>
                        <text x={0} y={9} textAnchor="middle" fontSize={8.5} fill="var(--ok)" fontWeight={600}>|z|&lt;1 decays</text>
                        <text x={0} y={80} textAnchor="middle" fontSize={8.5} fill="var(--danger)" fontWeight={600}>|z|&gt;1 grows</text>
                      </g>
                    </svg>
                  </div>
                </Fragment>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 0 }}>
                  <Fragment index={2}>
                    <div className="panel-box">
                      <div className="panel-box-title" style={{ textTransform: 'none' }}>
                        1-Sample Delay Register (z⁻¹)
                      </div>
                      <svg viewBox="0 0 296 72" style={{ width: '100%', display: 'block' }}>
                        <rect x={2} y={2} width={292} height={68} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />
                        <text x={18} y={40} fontSize={12} fontFamily="var(--font-mono)" fill="var(--text)">x[n]</text>
                        <line x1={56} y1={36} x2={106} y2={36} stroke="var(--accent)" strokeWidth={2} />
                        <rect x={106} y={20} width={68} height={32} rx={6} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
                        <text x={140} y={41} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--accent)">z⁻¹</text>
                        <line x1={174} y1={36} x2={224} y2={36} stroke="var(--accent)" strokeWidth={2} />
                        <text x={232} y={40} fontSize={12} fontFamily="var(--font-mono)" fill="var(--text)">x[n−1]</text>
                      </svg>
                    </div>
                  </Fragment>

                  <Fragment index={3}>
                    <div className="panel-box">
                      <div className="panel-box-title" style={{ textTransform: 'none' }}>
                        Unilateral vs. Bilateral Shift
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.82rem' }}>
                        <div>
                          <span className="mono" style={{ color: 'var(--teal)', fontWeight: 700 }}>Bilateral:</span>{' '}
                          <MathFormula tex="\mathcal{Z}\{x[n-1]\} = z^{-1} X(z)" />
                        </div>
                        <div>
                          <span className="mono" style={{ color: 'var(--purple)', fontWeight: 700 }}>Unilateral:</span>{' '}
                          <MathFormula tex="\mathcal{Z}_+\{x[n-1]\} = z^{-1} X_+(z) + x[-1]" />
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          Initial memory <span className="mono">x[−1]</span> enters automatically at <span className="mono">n = 0</span>.
                        </div>
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk clockwise or counterclockwise through the diagram:
              </p>
              <ol>
                <li>
                  <strong>Three radial zones:</strong> The blue ring is the unit circle{' '}
                  <code>|z| = 1</code>, where <code>ω = 0</code> (DC) sits at <code>(+1, 0)</code>,{' '}
                  <code>ω = +π/2</code> (quarter sample rate) at <code>(0, +1)</code>, and{' '}
                  <code>ω = π</code> (Nyquist) at <code>(−1, 0)</code>. Inside the ring (
                  <code>|z| &lt; 1</code>), causal sequences <code>r^n u[n]</code> decay to zero;
                  outside (<code>|z| &gt; 1</code>), they grow exponentially.
                </li>
                <li>
                  <strong>Complex coordinate:</strong> A point <code>z = r e^{'{jω}'}</code> combines
                  a damping knob <code>r</code> and a frequency knob <code>ω</code>.
                </li>
                <li>
                  <strong>Hardware tie-in:</strong> In a DSP block diagram, <code>z^{'{-1}'}</code>{' '}
                  is literally one register holding the previous sample. In the unilateral transform,
                  shifting injects the stored value <code>x[-1]</code> right into the algebra.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'dsp-04-1-1-s3',
          title: 'Worked Example: Same Algebra, Opposite Signals',
          subtitle: 'Computing bilateral and unilateral Z-transforms by hand',
          tag: 'Hand Calculation',
          fragments: 3,
          takeaway:
            'Two completely different signals share the exact same algebraic formula X(z); only the ROC tells them apart.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Case A: Right-Sided (Causal) Sequence
                    </div>
                    <MathFormula tex="x_1[n] = (0.5)^n u[n]" display />
                    <MathFormula
                      tex="X_1(z) = \sum_{n=0}^{\infty} (0.5 z^{-1})^n = \frac{1}{1 - 0.5 z^{-1}}"
                      display
                    />
                    <div style={{ fontSize: '0.8rem', color: 'var(--ok)', fontWeight: 600 }}>
                      Converges iff |0.5 z⁻¹| &lt; 1 ⟺ ROC: |z| &gt; 0.5
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Case B: Left-Sided (Anti-Causal) Sequence
                    </div>
                    <MathFormula tex="x_2[n] = -(0.5)^n u[-n-1]" display />
                    <MathFormula
                      tex="X_2(z) = -\sum_{m=1}^{\infty} (2z)^m = -\frac{2z}{1 - 2z} = \frac{1}{1 - 0.5 z^{-1}}"
                      display
                    />
                    <div style={{ fontSize: '0.8rem', color: 'var(--purple)', fontWeight: 600 }}>
                      Converges iff |2z| &lt; 1 ⟺ ROC: |z| &lt; 0.5
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Tiny 4-Sample Unilateral Shift With Initial Condition
                  </div>
                  <div style={{ fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Suppose <MathFormula tex="x[-1] = 4" /> and{' '}
                    <MathFormula tex="x[n] = 2^n" /> for <MathFormula tex="n \ge 0" /> (
                    <span className="mono">1, 2, 4, 8, …</span>), so{' '}
                    <MathFormula tex="X_+(z) = \frac{1}{1 - 2z^{-1}}" /> (<span className="mono">|z| &gt; 2</span>).
                    Then the delayed sequence <span className="mono">y[n] = x[n−1]</span> starts at{' '}
                    <span className="mono">4, 1, 2, 4, 8, …</span>:
                  </div>
                  <MathFormula
                    tex="\mathcal{Z}_+\{x[n-1]\} = 4 + z^{-1}(1 + 2z^{-1} + 4z^{-2} + \cdots) = 4 + z^{-1} X_+(z)"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Check sample-by-sample: coefficient of <span className="mono">z⁰</span> is{' '}
                    <span className="mono">4 = x[−1]</span>; coefficient of{' '}
                    <span className="mono">z⁻¹</span> is <span className="mono">1 = x[0]</span>;{' '}
                    coefficient of <span className="mono">z⁻²</span> is{' '}
                    <span className="mono">2 = x[1]</span>.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the punchline comparing Case A and Case B: both evaluate to the{' '}
                <strong>identical</strong> rational fraction <code>1 / (1 - 0.5 z^{'{-1}'})</code>!
                Without specifying the ROC, you cannot recover the time-domain signal — you don't
                even know whether the system runs forward in time or backward in time.
              </p>
              <p>
                For the anti-causal geometric sum, substituting <code>m = -n</code> gives{' '}
                <code>-∑_{'{m=1}'}^{'∞'} (0.5)^{'{-m}'} z^m = -∑_{'{m=1}'}^{'∞'} (2z)^m</code>.
                Using <code>∑_{'{m=1}'}^{'∞'} q^m = q/(1-q)</code> for <code>|q| &lt; 1</code>{' '}
                yields <code>-2z/(1-2z)</code>; dividing top and bottom by <code>-2z</code> yields{' '}
                <code>1/(1 - 0.5 z^{'{-1}'})</code>.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-04-1-1-s4',
          title: 'Formal Definitions & Core Transform Properties',
          subtitle: 'Bilateral, unilateral, and the property table for LTI algebra',
          tag: 'Formal Theory',
          fragments: 3,
          takeaway:
            'Linear convolution in time becomes pointwise multiplication X(z)H(z) in the z-domain on the intersection of their ROCs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Bilateral Definition
                    </div>
                    <MathFormula
                      tex="X(z) = \sum_{n=-\infty}^{\infty} x[n]\, z^{-n}, \quad z \in \mathcal{R}_x"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <MathFormula tex="x[n]" />: discrete sequence; <MathFormula tex="z \in \mathbb{C}" />:
                      complex frequency; <MathFormula tex="\mathcal{R}_x" />: ROC.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Unilateral Definition
                    </div>
                    <MathFormula
                      tex="X_+(z) = \sum_{n=0}^{\infty} x[n]\, z^{-n}, \quad |z| > R_x^-"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      ROC is always the exterior of some circle (right-sided by construction).
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Essential Bilateral Properties (with ROC Rules)
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.8rem' }}>
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Time Domain</th>
                        <th>Z-Domain</th>
                        <th>ROC</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Linearity</strong></td>
                        <td><MathFormula tex="a x[n] + b y[n]" /></td>
                        <td><MathFormula tex="a X(z) + b Y(z)" /></td>
                        <td><MathFormula tex="\supseteq \mathcal{R}_x \cap \mathcal{R}_y" /></td>
                      </tr>
                      <tr>
                        <td><strong>Time shift</strong></td>
                        <td><MathFormula tex="x[n - n_0]" /></td>
                        <td><MathFormula tex="z^{-n_0} X(z)" /></td>
                        <td><MathFormula tex="\mathcal{R}_x" /> (check <span className="mono">0, ∞</span>)</td>
                      </tr>
                      <tr>
                        <td><strong>Scaling</strong></td>
                        <td><MathFormula tex="z_0^n x[n]" /></td>
                        <td><MathFormula tex="X(z / z_0)" /></td>
                        <td><MathFormula tex="|z_0|\,\mathcal{R}_x" /></td>
                      </tr>
                      <tr>
                        <td><strong>Time reversal</strong></td>
                        <td><MathFormula tex="x[-n]" /></td>
                        <td><MathFormula tex="X(z^{-1})" /></td>
                        <td><MathFormula tex="1 / \mathcal{R}_x" /></td>
                      </tr>
                      <tr>
                        <td><strong>Differentiation</strong></td>
                        <td><MathFormula tex="n\,x[n]" /></td>
                        <td><MathFormula tex="-z\,\frac{dX(z)}{dz}" /></td>
                        <td><MathFormula tex="\mathcal{R}_x" /></td>
                      </tr>
                      <tr>
                        <td><strong>Convolution</strong></td>
                        <td><MathFormula tex="(x * h)[n]" /></td>
                        <td><MathFormula tex="X(z)\,H(z)" /></td>
                        <td><MathFormula tex="\supseteq \mathcal{R}_x \cap \mathcal{R}_h" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="production" title="Initial & Final Value Theorems (Causal Only)">
                  For causal <MathFormula tex="x[n] = 0\ (n < 0)" />:{' '}
                  <strong>Initial value</strong>{' '}
                  <MathFormula tex="x[0] = \lim_{z \to \infty} X_+(z)" />.{' '}
                  <strong>Final value</strong>{' '}
                  <MathFormula tex="\lim_{n \to \infty} x[n] = \lim_{z \to 1} (1 - z^{-1}) X_+(z)" />{' '}
                  <em>only if</em> every pole of <MathFormula tex="(1 - z^{-1}) X_+(z)" /> lies
                  strictly inside <MathFormula tex="|z| < 1" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subset-or-equal symbol <span className="mono">⊇</span> on Linearity and
                Convolution! Why can the ROC <em>grow</em>? Because a zero of <code>X(z)</code> can
                cancel an unstable pole of <code>H(z)</code> — removing that boundary circle from
                the combined ROC (though in real hardware, exact cancellation never survives
                floating-point rounding!).
              </p>
              <p>
                The Final Value Theorem is a classic interview trap: blindly plugging{' '}
                <code>z = 1</code> into <code>(1 - z^{'{-1}'}) X_+(z)</code> for an oscillating
                cosine <code>cos(ω₀ n) u[n]</code> outputs <code>0</code> even though the cosine
                never settles! Always verify all remaining poles satisfy <code>|p_k| &lt; 1</code>.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-04-1-1-s5',
          title: 'Retrieval Check: Bilateral vs. Unilateral Ambiguity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A causal system obeys y[n] - 0.6 y[n-1] = x[n] with non-zero initial state y[-1] = 5 and zero input x[n] = 0 for n >= 0."
              prompt="Which transform yields the exact zero-input response y[n] = 5(0.6)^(n+1) u[n], and why?"
              options={[
                {
                  id: 'a',
                  label: 'Bilateral Z-transform, because X(z) = 0 enforces causality.',
                  detail: 'Uses Z{y[n-1]} = z⁻¹ Y(z) without initial condition terms.',
                },
                {
                  id: 'b',
                  label: 'Unilateral Z-transform, because Z+{y[n-1]} = z⁻¹ Y+(z) + y[-1].',
                  detail: 'Explicitly injects y[-1] = 5, giving Y+(z) = 3 / (1 - 0.6 z⁻¹).',
                },
                {
                  id: 'c',
                  label: 'DTFT evaluated at ω = 0, because x[n] is constant zero.',
                  detail: 'Ignores all transient decay terms for n >= 0.',
                },
                {
                  id: 'd',
                  label: 'Bilateral Z-transform with ROC |z| < 0.6.',
                  detail: 'Selects an anti-causal left-sided sequence for n < 0.',
                },
              ]}
              correctId="b"
              explanation="The unilateral time-shift theorem Z+{y[n-1]} = z⁻¹ Y+(z) + y[-1] turns the difference equation into Y+(z) - 0.6(z⁻¹ Y+(z) + 5) = 0, so Y+(z) = 3 / (1 - 0.6 z⁻¹). Inverting gives y[n] = 3 (0.6)^n u[n] = 5 (0.6)^(n+1) u[n]. Check n=0: y[0] = 0.6 · y[-1] = 3."
            />
          ),
          notes: (
            <p>
              Always verify n = 0 by hand: from <code>y[0] = 0.6 y[-1] + x[0] = 0.6(5) + 0 = 3</code>.
              The unilateral transform captures this automatically; the bilateral transform assumes
              zero initial rest when written as <code>z^{'{-1}'} Y(z)</code>.
            </p>
          ),
        },
      ],
    },

    /* ================================================================
     * 4.1.2 ROC Geometry, Causality & BIBO Stability (Mechanism)
     * ================================================================ */
    {
      id: 'dsp-04-roc-causality-stability',
      number: '4.1.2',
      title: 'ROC Geometry, Causality & BIBO Stability',
      depth: 'mechanism',
      summary:
        'How the shape of the ROC annulus dictates sidedness, causality, and BIBO stability — plus partial-fraction inversion across every distinct region of the z-plane.',
      prerequisites: ['4.1.1 Bilateral Z-transform', 'Geometric series convergence'],
      terms: [
        'Annulus',
        'Right-sided vs. left-sided',
        'Two-sided sequence',
        'BIBO stability',
        'Partial-fraction expansion',
      ],
      slides: [
        {
          id: 'dsp-04-1-2-s1',
          title: 'Four Possible Worlds From One Pole Map',
          subtitle: 'Why poles never define stability by themselves',
          tag: 'Motivation · Primer',
          fragments: 3,
          takeaway:
            'Poles are forbidden circles where the ROC stops; choosing WHICH ring between them IS the choice between causal, anti-causal, and two-sided behavior.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn">
                  <div style={{ fontSize: '0.87rem', lineHeight: 1.5 }}>
                    <strong>The Common Myth:</strong> &ldquo;A pole outside the unit circle always
                    means an unstable filter.&rdquo; <strong>Wrong!</strong> In offline image
                    filtering, audio linear-phase restoration, and smoothing, a non-causal{' '}
                    <em>two-sided</em> impulse response can be completely{' '}
                    <strong>BIBO stable</strong> even with poles at <MathFormula tex="|p| = 2" />!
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
                      <strong>Annulus:</strong> A flat donut-shaped ring{' '}
                      <span className="mono">r₁ &lt; |z| &lt; r₂</span> between two concentric
                      circles centered at the origin <span className="mono">z = 0</span>.
                    </div>
                    <div>
                      <strong>Pole boundary:</strong> The ROC can <em>never</em> contain a pole
                      (where <MathFormula tex="|H(z)| = \infty" />). Poles act as circular fences
                      partitioning the z-plane into valid ROC regions.
                    </div>
                    <div>
                      <strong>Causality:</strong> <span className="mono">h[n] = 0</span> for all{' '}
                      <span className="mono">n &lt; 0</span>. Output depends only on present and
                      past inputs — mandatory for real-time streaming.
                    </div>
                    <div>
                      <strong>BIBO Stability:</strong> Bounded-Input Bounded-Output stability. For
                      LTI systems, equivalent to absolute summability{' '}
                      <MathFormula tex="\sum_{n=-\infty}^{\infty} |h[n]| < \infty" />.
                    </div>
                    <div>
                      <strong>Right-sided / Left-sided / Two-sided:</strong> Sequences vanishing
                      left of some <span className="mono">N₁</span>, vanishing right of some{' '}
                      <span className="mono">N₂</span>, or non-zero in both directions to{' '}
                      <span className="mono">±∞</span>.
                    </div>
                    <div>
                      <strong>Marginal stability:</strong> Simple pole directly ON{' '}
                      <span className="mono">|z| = 1</span> (e.g., pure resonator / accumulator).
                      Bounded input can cause unbounded output — <em>not</em> BIBO stable.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="invariant" title="Two Golden Decoders">
                  <strong>BIBO Stable</strong> ⟺ Unit circle <MathFormula tex="|z| = 1" /> lies
                  inside the ROC. &nbsp;|&nbsp; <strong>Causal &amp; BIBO Stable</strong> ⟺ ROC is
                  exterior to the outermost pole <em>and</em> every pole satisfies{' '}
                  <MathFormula tex="|p_k| < 1" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Separate the two concepts cleanly in your head: <strong>poles</strong> determine
                where the circular fences sit; the <strong>ROC</strong> chooses which region between
                the fences you live in.
              </p>
              <p>
                For real-time causal DSP (like a microphone preamp or motor controller), you are
                forced to pick the outermost exterior region <code>|z| &gt; max|p_k|</code> — which
                is why causal stability collapses to the familiar rule <code>all |p_k| &lt; 1</code>.
                For offline batch processing (like zero-phase <code>filtfilt</code> or Wiener
                deconvolution), you are free to live in an annulus straddling <code>|z| = 1</code>!
              </p>
            </>
          ),
        },
        {
          id: 'dsp-04-1-2-s2',
          title: 'Visual Anatomy of the Four ROC Shapes',
          subtitle: 'Finite-duration, right-sided, left-sided, and two-sided',
          tag: 'Visual Diagram',
          fragments: 3,
          takeaway:
            'Every Z-transform ROC is strictly connected and circularly symmetric — never a wedge, quadrant, or disconnected pair of rings.',
          visual: (
            <div className="lab-grid-4">
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, textAlign: 'center', padding: '0.7rem' }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                    1. Finite Duration
                  </div>
                  <svg viewBox="0 0 140 132" style={{ width: '100%', display: 'block' }}>
                    <g transform="translate(70, 66)">
                      <circle cx={0} cy={0} r={54} fill="var(--ok)" fillOpacity={0.16} stroke="var(--ok)" strokeDasharray="3 2" />
                      <line x1={-60} y1={0} x2={60} y2={0} stroke="var(--border-strong)" />
                      <line x1={0} y1={-60} x2={0} y2={60} stroke="var(--border-strong)" />
                      <circle cx={0} cy={0} r={34} fill="none" stroke="var(--accent)" strokeWidth={1.7} />
                      <circle cx={0} cy={0} r={4} fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth={1.6} />
                    </g>
                  </svg>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Entire ℂ (except 0, ∞)</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--ok)' }}>Always BIBO stable</div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, textAlign: 'center', padding: '0.7rem' }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                    2. Right-Sided
                  </div>
                  <svg viewBox="0 0 140 132" style={{ width: '100%', display: 'block' }}>
                    <g transform="translate(70, 66)">
                      <circle cx={0} cy={0} r={54} fill="var(--ok)" fillOpacity={0.16} />
                      <circle cx={0} cy={0} r={22} fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth={1.4} strokeDasharray="3 2" />
                      <line x1={-60} y1={0} x2={60} y2={0} stroke="var(--border-strong)" />
                      <line x1={0} y1={-60} x2={0} y2={60} stroke="var(--border-strong)" />
                      <circle cx={0} cy={0} r={36} fill="none" stroke="var(--accent)" strokeWidth={1.8} />
                      <text x={18} y={-12} fontSize={12} fontWeight={700} fill="var(--danger)">×</text>
                    </g>
                  </svg>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>|z| &gt; r_max</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--ok)' }}>Stable iff r_max &lt; 1</div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, textAlign: 'center', padding: '0.7rem' }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                    3. Left-Sided
                  </div>
                  <svg viewBox="0 0 140 132" style={{ width: '100%', display: 'block' }}>
                    <g transform="translate(70, 66)">
                      <circle cx={0} cy={0} r={48} fill="var(--purple)" fillOpacity={0.16} stroke="var(--danger)" strokeWidth={1.4} strokeDasharray="3 2" />
                      <line x1={-60} y1={0} x2={60} y2={0} stroke="var(--border-strong)" />
                      <line x1={0} y1={-60} x2={0} y2={60} stroke="var(--border-strong)" />
                      <circle cx={0} cy={0} r={34} fill="none" stroke="var(--accent)" strokeWidth={1.8} />
                      <text x={42} y={-12} fontSize={12} fontWeight={700} fill="var(--danger)">×</text>
                    </g>
                  </svg>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>|z| &lt; r_min</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--purple)' }}>Stable iff r_min &gt; 1</div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <div className="panel-box" style={{ minWidth: 0, textAlign: 'center', padding: '0.7rem' }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                    4. Two-Sided
                  </div>
                  <svg viewBox="0 0 140 132" style={{ width: '100%', display: 'block' }}>
                    <g transform="translate(70, 66)">
                      <circle cx={0} cy={0} r={48} fill="var(--ok)" fillOpacity={0.18} stroke="var(--danger)" strokeWidth={1.4} strokeDasharray="3 2" />
                      <circle cx={0} cy={0} r={22} fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth={1.4} strokeDasharray="3 2" />
                      <line x1={-60} y1={0} x2={60} y2={0} stroke="var(--border-strong)" />
                      <line x1={0} y1={-60} x2={0} y2={60} stroke="var(--border-strong)" />
                      <circle cx={0} cy={0} r={35} fill="none" stroke="var(--accent)" strokeWidth={1.8} />
                      <text x={17} y={-10} fontSize={12} fontWeight={700} fill="var(--danger)">×</text>
                      <text x={42} y={13} fontSize={12} fontWeight={700} fill="var(--danger)">×</text>
                    </g>
                  </svg>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>r₁ &lt; |z| &lt; r₂</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--ok)' }}>Stable iff r₁ &lt; 1 &lt; r₂</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every single panel draws the blue unit circle <code>|z| = 1</code> and dashed red
                pole boundary circles:
              </p>
              <ol>
                <li>
                  <strong>Finite-duration (FIR)</strong> systems have no non-trivial poles outside{' '}
                  <code>0</code> or <code>∞</code>, so they are always BIBO stable. (Note a causal
                  FIR has no poles at <code>∞</code>, so its ROC includes <code>∞</code>; an
                  anti-causal FIR includes <code>0</code>.)
                </li>
                <li>
                  <strong>Right-sided</strong> sequences converge outside the outermost pole.
                </li>
                <li>
                  <strong>Left-sided</strong> sequences converge inside the innermost pole.
                </li>
                <li>
                  <strong>Two-sided</strong> sequences converge in an annulus bounded on the inside
                  by the right-sided pole and on the outside by the left-sided pole.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'dsp-04-1-2-s3',
          title: 'Worked Example: One Mixed-Pole H(z), Three Inverses',
          subtitle: 'Exact partial fractions evaluated across all three ROCs',
          tag: 'Hand Calculation',
          fragments: 3,
          takeaway:
            'When poles straddle the unit circle (0.5 and 2), only the two-sided annulus 0.5 < |z| < 2 is BIBO stable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Step 1 — Partial-Fraction Expansion
                  </div>
                  <MathFormula
                    tex="H(z) = \frac{1}{(1 - 0.5 z^{-1})(1 - 2 z^{-1})} = \frac{-1/3}{1 - 0.5 z^{-1}} + \frac{4/3}{1 - 2 z^{-1}}"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Residues: set <MathFormula tex="z^{-1}=2 \Rightarrow A = \frac{1}{1-4} = -\frac{1}{3}" />;
                    set <MathFormula tex="z^{-1}=0.5 \Rightarrow B = \frac{1}{1-0.25} = \frac{4}{3}" />.
                    Check: <MathFormula tex="(-1/3)(1 - 2z^{-1}) + (4/3)(1 - 0.5z^{-1}) = 1" />.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      ROC 1: |z| &gt; 2
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Causal · Unstable
                    </div>
                    <MathFormula
                      tex="h[n] = \Big(-\tfrac{1}{3}(0.5)^n + \tfrac{4}{3}(2)^n\Big) u[n]"
                      display
                    />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      <span className="mono">2ⁿ</span> explodes as <span className="mono">n → +∞</span>.
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      ROC 2: 0.5 &lt; |z| &lt; 2
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Two-Sided · BIBO Stable
                    </div>
                    <MathFormula
                      tex="h[n] = -\tfrac{1}{3}(0.5)^n u[n] - \tfrac{4}{3}(2)^n u[-n-1]"
                      display
                    />
                    <div style={{ fontSize: '0.76rem', color: 'var(--ok)' }}>
                      <MathFormula tex="\sum |h[n]| = \frac{2}{3} + \frac{4}{3} = 2 < \infty" />
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      ROC 3: |z| &lt; 0.5
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Anti-Causal · Unstable
                    </div>
                    <MathFormula
                      tex="h[n] = \Big(\tfrac{1}{3}(0.5)^n - \tfrac{4}{3}(2)^n\Big) u[-n-1]"
                      display
                    />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      <span className="mono">(0.5)ⁿ = 2<sup>|n|</sup></span> explodes as{' '}
                      <span className="mono">n → −∞</span>.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="pitfall" title="The Sign Flip Trap on Left-Sided Terms">
                  Whenever a partial-fraction pole <span className="mono">p</span> lies{' '}
                  <strong>outside</strong> the chosen ROC (<span className="mono">|z| &lt; |p|</span>),
                  its inverse carries a <strong>minus sign</strong>:{' '}
                  <MathFormula tex="\frac{1}{1 - p z^{-1}} \leftrightarrow -p^n u[-n-1]" />. Forgetting
                  that minus sign silently breaks offline zero-phase deconvolution!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the exact absolute sum for ROC 2:
              </p>
              <ul>
                <li>
                  Causal tail (<code>n ≥ 0</code>):{' '}
                  <code>(1/3) ∑_{'{n=0}'}^{'∞'} (0.5)^n = (1/3) · 1/(1 - 0.5) = 2/3</code>.
                </li>
                <li>
                  Anti-causal tail (<code>n ≤ -1</code>): letting <code>m = -n ≥ 1</code>,{' '}
                  <code>(4/3) ∑_{'{m=1}'}^{'∞'} (1/2)^m = (4/3) · (0.5 / 0.5) = 4/3</code>.
                </li>
                <li>
                  Total: <code>2/3 + 4/3 = 2</code> exactly — finite, convergent, and DTFT-valid!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'dsp-04-1-2-s4',
          title: 'Proof Sketch: Why |z|=1 ∈ ROC ⟺ BIBO Stability',
          subtitle: 'Step-by-step Laurent convergence proof and inverse methods',
          tag: 'Proof · Bounds',
          fragments: 3,
          takeaway:
            'Absolute convergence of the Laurent series on |z|=1 is identically the BIBO stability criterion ∑|h[n]| < ∞.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="ROC & Unit-Circle BIBO Equivalence"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Radial weighting representation',
                      tex: 'H(r e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} \\big(h[n]\\, r^{-n}\\big) e^{-j\\omega n}',
                      note: 'Here r = |z| > 0 scales h[n] before computing a standard DTFT.',
                    },
                    {
                      label: 'Sufficient condition for absolute convergence',
                      tex: '\\sum_{n=-\\infty}^{\\infty} |h[n]\\, z^{-n}| = \\sum_{n=-\\infty}^{\\infty} |h[n]|\\, r^{-n} < \\infty',
                      note: 'By the Weierstrass M-test, convergence depends ONLY on radius r = |z|, never angle ω — proving ROCs are circular rings.',
                    },
                    {
                      label: 'Evaluate at the unit circle r = 1',
                      tex: '|z| = 1 \\in \\mathcal{R}_h \\iff \\sum_{n=-\\infty}^{\\infty} |h[n]| < \\infty \\iff \\text{BIBO Stable}',
                      note: 'Because r^{-n} = 1^ {-n} = 1 on the unit circle, the series reduces verbatim to the L1 norm ‖h‖₁.',
                    },
                    {
                      label: 'Causal stability corollary (rational H)',
                      tex: '\\mathcal{R}_h = \\{|z| > \\max_k |p_k|\\} \\text{ contains } |z|=1 \\iff \\max_k |p_k| < 1',
                      note: 'Every pole p_k must lie strictly inside the open unit disk 𝔻 = {|z| < 1}.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Choosing an Inverse Z-Transform Method
                  </div>
                  <div className="lab-grid-3" style={{ fontSize: '0.79rem', lineHeight: 1.45 }}>
                    <div>
                      <strong>1. Partial Fractions:</strong> Best for rational <span className="mono">H(z)</span>{' '}
                      with known poles. Fast closed form for all ROCs (handles repeated poles via{' '}
                      <MathFormula tex="n\,p^n" />).
                    </div>
                    <div>
                      <strong>2. Long Division:</strong> Best when you just need the first 4–6
                      samples (<span className="mono">h[0], h[1], h[2]</span>) to sanity-check a
                      filter or C implementation.
                    </div>
                    <div>
                      <strong>3. Contour Integral (Residue):</strong>{' '}
                      <MathFormula tex="h[n] = \frac{1}{2\pi j}\oint_C H(z) z^{n-1} dz" /> inside
                      the ROC — underpins FFT-based numerical inversion.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="invariant" title="Six Canonical ROC Laws (Checklist)">
                  (1) Ring/disk/exterior centered at 0. &nbsp;(2) Contains no poles. &nbsp;(3)
                  Finite-duration ⇒ whole z-plane (maybe minus 0 or ∞). &nbsp;(4) Right-sided ⇒
                  exterior <span className="mono">|z| &gt; r_max</span>. &nbsp;(5) Left-sided ⇒
                  interior <span className="mono">|z| &lt; r_min</span>. &nbsp;(6) Connected: never
                  split across a pole circle.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Step through the <code>Derivation</code> widget above carefully. Notice that the
              converse of step 2 has a subtle technicality for non-rational sequences, which is why
              for rational LTI systems (finite number of poles), <code>|z| = 1 ∈ ROC</code> and{' '}
              <code>∑|h[n]| &lt; ∞</code> are strictly equivalent (necessary and sufficient).
            </p>
          ),
        },
        {
          id: 'dsp-04-1-2-s5',
          title: 'Retrieval Check: Choosing the Stable ROC',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An offline restoration filter has rational transfer function H(z) with poles at p₁ = 0.4, p₂ = -0.7, and p₃ = 1.5 (all simple)."
              prompt="How many distinct valid ROCs exist, and which one produces a BIBO-stable impulse response?"
              options={[
                {
                  id: 'a',
                  label: '2 ROCs; causal |z| > 1.5 is stable.',
                  detail: 'Ignores the pole circle at 0.4 and treats 1.5 as harmless.',
                },
                {
                  id: 'b',
                  label: '3 ROCs; |z| < 0.4 is stable.',
                  detail: 'Left-sided inside 0.4 excludes the unit circle |z| = 1.',
                },
                {
                  id: 'c',
                  label: '3 ROCs; 0.4 < |z| < 0.7 is stable.',
                  detail: 'Ring between 0.4 and 0.7 lies strictly inside |z| = 1.',
                },
                {
                  id: 'd',
                  label: '4 ROCs; the annulus 0.7 < |z| < 1.5 is BIBO stable (two-sided).',
                  detail: 'Three distinct pole radii (0.4, 0.7, 1.5) partition ℂ into 4 regions.',
                },
              ]}
              correctId="d"
              explanation="Three distinct pole radii (0.4, 0.7, 1.5) create 4 connected circular regions: |z| < 0.4, 0.4 < |z| < 0.7, 0.7 < |z| < 1.5, and |z| > 1.5. Only the annulus 0.7 < |z| < 1.5 contains the unit circle |z| = 1, yielding a unique two-sided, non-causal, BIBO-stable impulse response."
            />
          ),
          notes: (
            <p>
              Always count <em>distinct pole radii</em> (<code>|p_k|</code>), not total pole count!
              Conjugate pairs share the same radius, so they create only one circular fence; here
              all three radii (0.4, 0.7, 1.5) are distinct, giving <code>3 + 1 = 4</code> regions.
            </p>
          ),
        },
      ],
    },

    /* ================================================================
     * 4.1.3 Rational H(z), Difference Equations & Biquad Internals
     * ================================================================ */
    {
      id: 'dsp-04-rational-hz-biquad-internals',
      number: '4.1.3',
      title: 'Rational H(z), Difference Equations & Biquad Internals',
      depth: 'internals',
      summary:
        'Mapping LCCDEs to rational H(z)=B(z)/A(z), Direct Form I vs. Transposed Direct Form II (DF-II-T) state-register layouts, production C code, sample-by-sample StateTrace, and pole quantization precision.',
      prerequisites: ['4.1.2 ROC & BIBO stability', 'Basic C floating-point arithmetic'],
      terms: [
        'LCCDE',
        'Transposed Direct Form II (DF-II-T)',
        'Second-Order Sections (SOS)',
        'Jury-Marden stability triangle',
        'Coefficient quantization',
        'Denormal flushing',
      ],
      slides: [
        {
          id: 'dsp-04-1-3-s1',
          title: 'From Difference Equations to Real-Time Silicon',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation · Primer',
          fragments: 3,
          takeaway:
            'Factoring a high-order IIR into cascaded 2nd-order DF-II-T biquads slashes rounding error and cuts delay state registers in half.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn">
                  <div style={{ fontSize: '0.87rem', lineHeight: 1.5 }}>
                    <strong>The Production Failure:</strong> You design a textbook 10th-order
                    Butterworth lowpass in SciPy/MATLAB, paste its 11 <span className="mono">b</span>{' '}
                    and <span className="mono">a</span> coefficients into C as{' '}
                    <span className="mono">float32</span>, run it on audio… and the output explodes
                    to <span className="mono">NaN</span> within 200 samples! Tiny rounding errors in
                    high-degree polynomial coefficients push clustered poles outside{' '}
                    <MathFormula tex="|z| = 1" />.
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
                      <strong>LCCDE:</strong> Linear Constant-Coefficient Difference Equation{' '}
                      <MathFormula tex="\sum a_k y[n-k] = \sum b_m x[n-m]" /> — the discrete
                      instruction loop your CPU executes per sample.
                    </div>
                    <div>
                      <strong>Rational H(z) = B(z)/A(z):</strong> Ratio of feedforward zero
                      polynomial <span className="mono">B(z)</span> to feedback pole polynomial{' '}
                      <span className="mono">A(z)</span>, normalized so{' '}
                      <span className="mono">a₀ = 1</span>.
                    </div>
                    <div>
                      <strong>DF-I vs. DF-II-T:</strong> Two algebraic rearrangements of the same
                      biquad. DF-I keeps 4 delay states (<span className="mono">x[n-1],x[n-2],y[n-1],y[n-2]</span>);
                      DF-II-T uses only 2 (<span className="mono">s1, s2</span>) and sums small terms
                      early for superior <span className="mono">float32</span> accuracy.
                    </div>
                    <div>
                      <strong>SOS (Second-Order Sections):</strong> Factoring an order-2K filter
                      into K cascaded biquads <MathFormula tex="\prod H_k(z)" />. Each pole pair is
                      isolated so rounding cannot cascade across high powers of <span className="mono">z</span>.
                    </div>
                    <div>
                      <strong>Jury-Marden triangle:</strong> Three cheap inequalities on{' '}
                      <span className="mono">(a₁, a₂)</span> that guarantee both poles of a real
                      biquad satisfy <span className="mono">|p| &lt; 1</span> without complex
                      square roots.
                    </div>
                    <div>
                      <strong>Denormals (subnormals):</strong> Tiny floats (<span className="mono">&lt; 1.17e-38</span>)
                      generated as an IIR decays toward silence. On x86/ARM without FTZ, they can
                      trigger 100× CPU stalls!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="production" title="Rule of Thumb for Embedded & Audio DSP">
                  Never deploy an IIR filter of order &gt; 2 in direct form. Always factor into{' '}
                  <strong>SOS biquads</strong>, use <strong>DF-II-T</strong> (floating-point) or{' '}
                  <strong>DF-I with wide accumulator</strong> (fixed-point), and flush subnormals
                  once per audio block.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This phenomenon is Wilkinson&rsquo;s polynomial root sensitivity in action: when poles
              cluster near <code>z = 1</code> (typical of low-cutoff filters at 48 kHz or 96 kHz),
              perturbing the constant term of a degree-10 polynomial by <code>10^{'{-7}'}</code>{' '}
              moves the roots by <code>(10^{'{-7}'})^{'{1/10}'} ≈ 0.2</code> — easily crossing the
              unit circle!
            </p>
          ),
        },
        {
          id: 'dsp-04-1-3-s2',
          title: 'Signal-Flow Architecture: DF-I vs. DF-II-T',
          subtitle: 'Comparing register count and floating-point rounding order',
          tag: 'Architecture Diagram',
          fragments: 3,
          takeaway:
            'DF-II-T is the canonical floating-point workhorse: 2 states, 5 multiplies, 4 adds, and minimal quantization noise at low cutoff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Direct Form I (4 Delay States)
                    </div>
                    <svg viewBox="0 0 300 170" style={{ width: '100%', display: 'block' }}>
                      <rect x={2} y={2} width={296} height={166} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />
                      <text x={14} y={38} fontSize={10} fontFamily="var(--font-mono)" fill="var(--accent)">x[n]</text>
                      <line x1={44} y1={34} x2={134} y2={34} stroke="var(--text-secondary)" strokeWidth={1.5} />
                      <text x={84} y={28} fontSize={9} fontFamily="var(--font-mono)" fill="var(--teal)">×b₀</text>
                      <rect x={36} y={56} width={38} height={24} rx={4} fill="var(--accent-soft)" stroke="var(--accent)" />
                      <text x={55} y={72} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--accent)">z⁻¹</text>
                      <rect x={36} y={102} width={38} height={24} rx={4} fill="var(--accent-soft)" stroke="var(--accent)" />
                      <text x={55} y={118} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--accent)">z⁻¹</text>
                      <line x1={55} y1={34} x2={55} y2={56} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={55} y1={80} x2={55} y2={102} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={55} y1={126} x2={55} y2={138} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={74} y1={91} x2={132} y2={91} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={55} y1={138} x2={132} y2={138} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <text x={84} y={85} fontSize={9} fontFamily="var(--font-mono)" fill="var(--teal)">×b₁</text>
                      <text x={84} y={132} fontSize={9} fontFamily="var(--font-mono)" fill="var(--teal)">×b₂</text>
                      <circle cx={148} cy={34} r={14} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth={1.8} />
                      <text x={148} y={39} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--accent)">+</text>
                      <line x1={132} y1={91} x2={148} y2={48} stroke="var(--text-secondary)" strokeWidth={1.2} />
                      <line x1={132} y1={138} x2={148} y2={48} stroke="var(--text-secondary)" strokeWidth={1.2} />
                      <line x1={162} y1={34} x2={252} y2={34} stroke="var(--text-secondary)" strokeWidth={1.5} />
                      <text x={258} y={38} fontSize={10} fontFamily="var(--font-mono)" fill="var(--ok)">y[n]</text>
                      <rect x={212} y={56} width={38} height={24} rx={4} fill="var(--danger-soft)" stroke="var(--danger)" />
                      <text x={231} y={72} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--danger)">z⁻¹</text>
                      <rect x={212} y={102} width={38} height={24} rx={4} fill="var(--danger-soft)" stroke="var(--danger)" />
                      <text x={231} y={118} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--danger)">z⁻¹</text>
                      <line x1={231} y1={34} x2={231} y2={56} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={231} y1={80} x2={231} y2={102} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={231} y1={126} x2={231} y2={138} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={231} y1={91} x2={164} y2={91} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={231} y1={138} x2={164} y2={138} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={164} y1={91} x2={148} y2={48} stroke="var(--text-secondary)" strokeWidth={1.2} />
                      <line x1={164} y1={138} x2={148} y2={48} stroke="var(--text-secondary)" strokeWidth={1.2} />
                      <text x={178} y={85} fontSize={9} fontFamily="var(--font-mono)" fill="var(--danger)">−a₁</text>
                      <text x={178} y={132} fontSize={9} fontFamily="var(--font-mono)" fill="var(--danger)">−a₂</text>
                      <text x={148} y={156} textAnchor="middle" fontSize={8.8} fill="var(--text-muted)">
                        Preferred for fixed-point Q15/Q31 (no internal overflow)
                      </text>
                    </svg>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Transposed Direct Form II (2 Delay States)
                    </div>
                    <svg viewBox="0 0 300 170" style={{ width: '100%', display: 'block' }}>
                      <rect x={2} y={2} width={296} height={166} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />
                      <text x={12} y={36} fontSize={10} fontFamily="var(--font-mono)" fill="var(--accent)">x[n]</text>
                      <line x1={40} y1={32} x2={170} y2={32} stroke="var(--text-secondary)" strokeWidth={1.5} />
                      <text x={98} y={26} fontSize={9} fontFamily="var(--font-mono)" fill="var(--teal)">×b₀</text>
                      <line x1={48} y1={32} x2={48} y2={132} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={48} y1={82} x2={170} y2={82} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <line x1={48} y1={132} x2={170} y2={132} stroke="var(--text-secondary)" strokeWidth={1.3} />
                      <text x={98} y={76} fontSize={9} fontFamily="var(--font-mono)" fill="var(--teal)">×b₁</text>
                      <text x={98} y={126} fontSize={9} fontFamily="var(--font-mono)" fill="var(--teal)">×b₂</text>
                      <circle cx={182} cy={32} r={11} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth={1.7} />
                      <text x={182} y={36} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--accent)">+</text>
                      <circle cx={182} cy={82} r={11} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth={1.7} />
                      <text x={182} y={86} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--accent)">+</text>
                      <circle cx={182} cy={132} r={11} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth={1.7} />
                      <text x={182} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--accent)">+</text>
                      <rect x={160} y={49} width={44} height={17} rx={3} fill="var(--purple-soft)" stroke="var(--purple)" />
                      <text x={182} y={61} textAnchor="middle" fontSize={8.5} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--purple)">s₁ (z⁻¹)</text>
                      <rect x={160} y={99} width={44} height={17} rx={3} fill="var(--purple-soft)" stroke="var(--purple)" />
                      <text x={182} y={111} textAnchor="middle" fontSize={8.5} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--purple)">s₂ (z⁻¹)</text>
                      <line x1={193} y1={32} x2={258} y2={32} stroke="var(--text-secondary)" strokeWidth={1.5} />
                      <text x={262} y={36} fontSize={10} fontFamily="var(--font-mono)" fill="var(--ok)">y[n]</text>
                      <line x1={246} y1={32} x2={246} y2={132} stroke="var(--danger)" strokeWidth={1.4} />
                      <line x1={246} y1={82} x2={193} y2={82} stroke="var(--danger)" strokeWidth={1.4} />
                      <line x1={246} y1={132} x2={193} y2={132} stroke="var(--danger)" strokeWidth={1.4} />
                      <text x={210} y={76} fontSize={9} fontFamily="var(--font-mono)" fill="var(--danger)">−a₁</text>
                      <text x={210} y={126} fontSize={9} fontFamily="var(--font-mono)" fill="var(--danger)">−a₂</text>
                      <text x={148} y={156} textAnchor="middle" fontSize={8.8} fill="var(--text-muted)">
                        Preferred for IEEE 754 float32 / float64 audio plugins
                      </text>
                    </svg>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="lab-banner">
                  <div className="mono" style={{ fontSize: '0.82rem', width: '100%', textAlign: 'center' }}>
                    <strong>DF-II-T recurrence:</strong> &nbsp; y[n] = b₀ x[n] + s₁ &nbsp;|&nbsp; s₁ ← b₁ x[n] − a₁ y[n] + s₂ &nbsp;|&nbsp; s₂ ← b₂ x[n] − a₂ y[n]
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Why does DF-II-T beat standard DF-II in floating point? In DF-II (untransposed), the
              high-Q poles act <em>first</em>, creating huge intermediate node values that lose
              mantissa precision before the zeros cancel them. DF-II-T flips the flow graph: the
              zeros and poles add directly into <code>s1</code> and <code>s2</code> in small
              incremental steps — dramatically lowering roundoff noise.
            </p>
          ),
        },
        {
          id: 'dsp-04-1-3-s3',
          title: 'Production C Walkthrough: Cascaded DF-II-T Biquad',
          subtitle: 'Jury-Marden stability guard, inner loop, and denormal flush',
          tag: 'C Internals',
          fragments: 0,
          visual: (
            <CodeWalkthrough
              title="Cascaded SOS DF-II-T Biquad in C"
              filename="biquad_df2t.c"
              language="c"
              code={BIQUAD_DF2T_C}
              steps={[
                {
                  title: 'Canonical 2-state struct',
                  tag: 'LAYOUT',
                  lines: [1, 2, 3, 4, 5],
                  explanation:
                    'Each biquad stage fits inside 7 floats (28 bytes — less than half a 64-byte cache line), keeping multi-stage SOS cascades resident in L1D.',
                },
                {
                  title: 'Jury-Marden stability triangle',
                  tag: 'SAFETY',
                  lines: [7, 8, 9, 10, 11, 12],
                  explanation:
                    'Before swapping updated coefficients from a UI thread, check |a2| < 1 and A(±1) > 0. That exact 3-condition triangle is necessary and sufficient for both poles to satisfy |p| < 1 — zero sqrt() or complex math needed.',
                },
                {
                  title: 'Register-promoted hot loop',
                  tag: 'PERF',
                  lines: [18, 19, 20, 21, 22, 23, 24, 25],
                  explanation:
                    'Hoisting s1 and s2 into local variables lets the compiler pin them in FPU registers instead of spilling to memory every sample. Notice that DF-II-T exposes the exact recurrence y = b0*x + s1 with minimal latency.',
                },
                {
                  title: 'Block-boundary denormal flush',
                  tag: 'TRIAGE',
                  lines: [27, 28, 29],
                  explanation:
                    'Once a note or impulse ends, exponential pole decay (0.99^n) enters IEEE 754 subnormal territory (< 1.17e-38), causing catastrophic microcode slowdowns on CPUs without FTZ/DAZ enabled. Flushing once per block costs ~2 cycles.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Verify the Jury-Marden triangle on a quick example: <code>a1 = -0.8, a2 = 0.64</code>.
              Here <code>|0.64| &lt; 1</code> ✓, <code>1 - 0.8 + 0.64 = 0.84 &gt; 0</code> ✓, and{' '}
              <code>1 + 0.8 + 0.64 = 2.44 &gt; 0</code> ✓. Now check unstable{' '}
              <code>a2 = 1.003</code>: fails <code>a2 &lt; 1.0f</code> immediately!
            </p>
          ),
        },
        {
          id: 'dsp-04-1-3-s4',
          title: 'StateTrace: Sample-by-Sample DF-II-T Registers',
          subtitle: 'Tracing H(z) = (0.2 + 0.4z⁻¹ + 0.2z⁻²) / (1 − 0.8z⁻¹ + 0.64z⁻²) on an impulse',
          tag: 'Register Trace',
          fragments: 0,
          visual: (
            <StateTrace
              title="DF-II-T Impulse Response vs. Quantized Pole Fault"
              columns={['Register / Value', 'Current State', 'Change vs. Prior']}
              steps={[
                {
                  label: 'Init',
                  summary: 'Zero-state rest before unit impulse x[0] = 1.0. Poles at 0.8 e^(±jπ/3), |p| = 0.80 < 1.',
                  status: 'normal',
                  state: {
                    'x[n]': '—',
                    'y[n]': '—',
                    's1': '0.0000',
                    's2': '0.0000',
                    'a2 (|p|²)': '0.6400',
                  },
                },
                {
                  label: 'n = 0',
                  summary: 'y[0] = 0.2(1)+0 = 0.2000; s1 = 0.4+0.8(0.2) = 0.5600; s2 = 0.2−0.64(0.2) = 0.0720.',
                  status: 'normal',
                  state: {
                    'x[n]': '1.0000',
                    'y[n]': '0.2000',
                    's1': '0.5600',
                    's2': '0.0720',
                    'a2 (|p|²)': '0.6400',
                  },
                },
                {
                  label: 'n = 1',
                  summary: 'Input drops to 0. y[1] = s1 = 0.5600; s1 = 0.8(0.56)+0.072 = 0.5200; s2 = −0.64(0.56) = −0.3584.',
                  status: 'normal',
                  state: {
                    'x[n]': '0.0000',
                    'y[n]': '0.5600',
                    's1': '0.5200',
                    's2': '−0.3584',
                    'a2 (|p|²)': '0.6400',
                  },
                },
                {
                  label: 'n = 2',
                  summary: 'y[2] = 0.5200; s1 = 0.8(0.52)−0.3584 = 0.0576; s2 = −0.64(0.52) = −0.3328.',
                  status: 'normal',
                  state: {
                    'x[n]': '0.0000',
                    'y[n]': '0.5200',
                    's1': '0.0576',
                    's2': '−0.3328',
                    'a2 (|p|²)': '0.6400',
                  },
                },
                {
                  label: 'n = 3',
                  summary: 'Zero-crossing begins as pole pair oscillates at π/3 rad/sample: y[3] = 0.0576.',
                  status: 'normal',
                  state: {
                    'x[n]': '0.0000',
                    'y[n]': '0.0576',
                    's1': '−0.2867',
                    's2': '−0.0369',
                    'a2 (|p|²)': '0.6400',
                  },
                },
                {
                  label: 'n = 4',
                  summary: 'Negative swing peaks near y[4] = −0.2867, decaying geometrically by r^n = 0.8^n.',
                  status: 'ok',
                  state: {
                    'x[n]': '0.0000',
                    'y[n]': '−0.2867',
                    's1': '−0.2662',
                    's2': '0.1835',
                    'a2 (|p|²)': '0.6400',
                  },
                },
                {
                  label: 'FAULT: a₂→1.003',
                  summary: 'If rounding pushes a2 past 1.0 (|p| ≈ 1.0015 > 1), energy grows by +0.3%/sample → +26 dB blow-up in 2,000 samples!',
                  status: 'fault',
                  state: {
                    'x[n]': '0.0000',
                    'y[n]': 'diverging ∞',
                    's1': 'unbounded',
                    's2': 'unbounded',
                    'a2 (|p|²)': '1.0030 (> 1!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Cross-check against the LCCDE <code>y[n] = 0.2x[n] + 0.4x[n-1] + 0.2x[n-2] + 0.8y[n-1] - 0.64y[n-2]</code>:
              at <code>n=2</code>, <code>0.2(0) + 0.4(0) + 0.2(1) + 0.8(0.56) - 0.64(0.2) = 0.5200</code>{' '}
              — identical to <code>s1</code> entering sample <code>n=2</code>!
            </p>
          ),
        },
        {
          id: 'dsp-04-1-3-s5',
          title: 'Quantization & Topology Trade-Offs (Order-10 Lowpass)',
          subtitle: 'Max pole-radius error across filter topologies and precisions',
          tag: 'Benchmarks',
          fragments: 0,
          visual: (
            <MetricChart
              title="Pole-Radius Drift Error (lower is better; relative scale, Order-10, fc = 0.02·fs)"
              defaultScale="log"
              items={[
                {
                  label: 'Direct Form (float32)',
                  sublabel: 'Single degree-10 polynomial — catastrophic root drift',
                  value: 1800,
                  displayValue: 'UNSTABLE (>1.0)',
                  tone: 'danger',
                },
                {
                  label: 'SOS DF-II-T (Q15 fixed)',
                  sublabel: '16-bit coefficients; tight near z = 1 without noise shaping',
                  value: 42,
                  displayValue: '4.2 × 10⁻³',
                  tone: 'warn',
                },
                {
                  label: 'SOS DF-II-T (float32)',
                  sublabel: 'Standard audio/embedded plugin workhorse (5 stages)',
                  value: 0.9,
                  displayValue: '9.0 × 10⁻⁵',
                  tone: 'accent',
                },
                {
                  label: 'ZDF / TPT SVF (float32)',
                  sublabel: 'State-Variable Filter; superior modulation & low-freq precision',
                  value: 0.22,
                  displayValue: '2.2 × 10⁻⁵',
                  tone: 'teal',
                },
                {
                  label: 'SOS DF-II-T (float64)',
                  sublabel: 'Reference mastery / mastering EQ path',
                  value: 0.1,
                  displayValue: '< 10⁻¹³',
                  tone: 'ok',
                },
              ]}
              footnote="Illustrative relative magnitude chart for a steep low-cutoff IIR at 48 kHz (poles tightly clustered near z = 1). Exact error depends on pole Q and cutoff ratio fc/fs."
            />
          ),
          notes: (
            <p>
              When cutoff frequency <code>f_c</code> drops far below Nyquist (e.g., 50 Hz highpass at
              96 kHz), poles pack within <code>10^{'{-3}'}</code> of <code>z = 1</code>. Even in
              single-precision <code>float32</code>, a monolithic direct-form polynomial loses all
              meaningful bits; splitting into 5 SOS biquads or using a State-Variable Filter (SVF)
              recovers 4–5 orders of magnitude in pole accuracy.
            </p>
          ),
        },
        {
          id: 'dsp-04-1-3-s6',
          title: 'Retrieval Check: Why SOS Cascades Dominate',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An engineer implements an 8th-order elliptic bandpass filter at 48 kHz using a single Direct Form II equation in float32. Unit tests pass at fc = 10 kHz, but at fc = 80 Hz the filter outputs NaN."
              prompt="What is the primary root cause and the canonical fix?"
              options={[
                {
                  id: 'a',
                  label: 'Polynomial root sensitivity pushes clustered poles past |z| = 1; refactor to 4 cascaded SOS DF-II-T biquads.',
                  detail: 'Each 2nd-order section isolates one conjugate pole pair so rounding errors stay bounded.',
                },
                {
                  id: 'b',
                  label: 'Direct Form II has fewer multiplications than SOS, causing divide-by-zero.',
                  detail: 'Biquad cascades actually use roughly the same multiply count (5 per pair).',
                },
                {
                  id: 'c',
                  label: 'Elliptic filters are inherently non-causal and require two-sided ROC.',
                  detail: 'Causal BIBO-stable elliptic IIR filters exist for every valid specification.',
                },
                {
                  id: 'd',
                  label: 'Lowering sample rate increases pole proximity to z = 1.',
                  detail: 'The opposite is true: lowering fs increases normalized fc/fs and pulls poles away from z = 1.',
                },
              ]}
              correctId="a"
              explanation="At fc = 80 Hz / 48 kHz (ω ≈ 0.01 rad), all 8 poles cluster tightly around z = 1. Perturbing a degree-8 polynomial coefficient by float32 epsilon (~1e-7) shifts roots by orders of magnitude more, easily crossing |z| = 1. Factoring into 4 cascaded SOS DF-II-T sections isolates each conjugate pair and preserves stability."
            />
          ),
          notes: (
            <p>
              Another helpful production bonus: when you factor into SOS, you can check the
              3-inequality Jury-Marden stability guard on each biquad individually in ~6 CPU
              instructions!
            </p>
          ),
        },
      ],
    },
  ],
};
