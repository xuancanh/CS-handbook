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
import { LaplacePoleZeroBodeLab } from './labs/LaplacePoleZeroBodeLab';

function SPlaneRocDiagramSvg() {
  return (
    <svg
      viewBox="0 0 760 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Three complex s-plane diagrams showing causal right-sided ROC containing j-omega axis, anti-causal left-sided ROC, and two-sided strip ROC"
    >
      {/* Panel 1: Causal Stable */}
      <rect x="14" y="14" width="234" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="131" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Right-Sided (Causal &amp; Stable)
      </text>
      {/* Shaded ROC: Re(s) > -2 */}
      <rect x="108" y="50" width="126" height="122" fill="var(--ok-soft)" />
      <line x1="108" y1="50" x2="108" y2="172" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />
      {/* Axes */}
      <line x1="28" y1="111" x2="234" y2="111" stroke="var(--text-faint)" strokeWidth="1.1" />
      <line x1="146" y1="50" x2="146" y2="172" stroke="var(--text-secondary)" strokeWidth="1.5" />
      {/* Pole at s = -2 */}
      <g>
        <line x1="102" y1="105" x2="114" y2="117" stroke="var(--danger)" strokeWidth="2.6" />
        <line x1="102" y1="117" x2="114" y2="105" stroke="var(--danger)" strokeWidth="2.6" />
        <text x="108" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
          −2
        </text>
      </g>
      <text x="190" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        ROC: σ &gt; −2
      </text>
      <text x="146" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Includes jω axis → CFT exists!
      </text>
      <text x="146" y="204" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        e^(−2t) u(t)
      </text>

      {/* Panel 2: Anti-causal */}
      <rect x="263" y="14" width="234" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="380" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Left-Sided (Anti-Causal)
      </text>
      {/* Shaded ROC: Re(s) < -2 */}
      <rect x="277" y="50" width="80" height="122" fill="var(--warn-soft)" />
      <line x1="357" y1="50" x2="357" y2="172" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="277" y1="111" x2="483" y2="111" stroke="var(--text-faint)" strokeWidth="1.1" />
      <line x1="395" y1="50" x2="395" y2="172" stroke="var(--text-secondary)" strokeWidth="1.5" />
      <g>
        <line x1="351" y1="105" x2="363" y2="117" stroke="var(--danger)" strokeWidth="2.6" />
        <line x1="351" y1="117" x2="363" y2="105" stroke="var(--danger)" strokeWidth="2.6" />
        <text x="357" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
          −2
        </text>
      </g>
      <text x="317" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        ROC: σ &lt; −2
      </text>
      <text x="380" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Misses jω axis → unstable!
      </text>
      <text x="380" y="204" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        −e^(−2t) u(−t)
      </text>

      {/* Panel 3: Two-sided strip */}
      <rect x="512" y="14" width="234" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="629" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Two-Sided (Vertical Strip)
      </text>
      {/* Shaded ROC: -2 < Re(s) < +1 */}
      <rect x="586" y="50" width="84" height="122" fill="var(--purple-soft)" />
      <line x1="586" y1="50" x2="586" y2="172" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="670" y1="50" x2="670" y2="172" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="526" y1="111" x2="732" y2="111" stroke="var(--text-faint)" strokeWidth="1.1" />
      <line x1="642" y1="50" x2="642" y2="172" stroke="var(--text-secondary)" strokeWidth="1.5" />
      {/* Poles at -2 and +1 */}
      <g>
        <line x1="580" y1="105" x2="592" y2="117" stroke="var(--danger)" strokeWidth="2.6" />
        <line x1="580" y1="117" x2="592" y2="105" stroke="var(--danger)" strokeWidth="2.6" />
        <text x="586" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
          −2
        </text>
        <line x1="664" y1="105" x2="676" y2="117" stroke="var(--danger)" strokeWidth="2.6" />
        <line x1="664" y1="117" x2="676" y2="105" stroke="var(--danger)" strokeWidth="2.6" />
        <text x="670" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
          +1
        </text>
      </g>
      <text x="628" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        −2 &lt; σ &lt; +1
      </text>
      <text x="629" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Includes jω axis → BIBO stable!
      </text>
      <text x="629" y="204" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        Non-causal decaying both ways
      </text>
    </svg>
  );
}

function BodeMarginsAnatomySvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Stacked Bode magnitude and phase plots marking gain crossover frequency, phase margin, phase crossover frequency, and gain margin"
    >
      {/* Top: Magnitude plot */}
      <rect x="20" y="10" width="720" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
        Open-Loop Magnitude |L(jω)| (dB)
      </text>
      {/* 0 dB line */}
      <line x1="76" y1="62" x2="716" y2="62" stroke="var(--text-secondary)" strokeWidth="1.3" strokeDasharray="5 3" />
      <text x="68" y="66" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0 dB
      </text>
      {/* Curve crossing 0 dB at x=330, below 0 at x=540 */}
      <path d="M76,34 C180,36 250,42 330,62 C410,82 470,92 540,98 L716,110" fill="none" stroke="var(--accent)" strokeWidth="2.8" />
      {/* Gain crossover vertical guide */}
      <line x1="330" y1="62" x2="330" y2="226" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="4 3" />
      <circle cx="330" cy="62" r="5" fill="var(--ok)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="330" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        ω_gc (|L| = 0 dB)
      </text>
      {/* Gain Margin vertical arrow at phase crossover x=540 */}
      <line x1="540" y1="62" x2="540" y2="98" stroke="var(--teal)" strokeWidth="3" />
      <circle cx="540" cy="98" r="4" fill="var(--teal)" />
      <rect x="552" y="66" width="136" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="620" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        Gain Margin ≈ +12 dB
      </text>

      {/* Bottom: Phase plot */}
      <rect x="20" y="128" width="720" height="112" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="146" fontSize="11" fontWeight="700" fill="var(--text)">
        Open-Loop Phase ∠L(jω) (degrees)
      </text>
      {/* -180 deg line */}
      <line x1="76" y1="202" x2="716" y2="202" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="68" y="206" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        −180°
      </text>
      {/* Phase curve passing through -125 deg at x=330 and -180 deg at x=540 */}
      <path d="M76,144 C180,148 250,158 330,173 C410,188 470,196 540,202 C610,208 665,218 716,228" fill="none" stroke="var(--purple)" strokeWidth="2.8" />
      {/* Phase margin vertical arrow at x=330 */}
      <line x1="330" y1="173" x2="330" y2="202" stroke="var(--ok)" strokeWidth="3.2" />
      <circle cx="330" cy="173" r="4" fill="var(--ok)" />
      <rect x="166" y="176" width="152" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="242" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Phase Margin ≈ +55°
      </text>
      {/* Phase crossover vertical guide */}
      <line x1="540" y1="98" x2="540" y2="202" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="4 3" />
      <circle cx="540" cy="202" r="5" fill="var(--danger)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="540" y="224" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        ω_pc (∠L = −180°)
      </text>
    </svg>
  );
}

function SToZPlaneSvg() {
  return (
    <svg
      viewBox="0 0 760 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Conformal mapping z equals e to the s T_s from the continuous s-plane left half-plane into the discrete z-plane unit circle"
    >
      {/* Left: s-plane */}
      <rect x="16" y="14" width="308" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="170" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Continuous s-Plane (s = σ + jω)
      </text>
      {/* LHP strip between -w_s/2 and +w_s/2 */}
      <rect x="44" y="66" width="170" height="106" fill="var(--ok-soft)" />
      <rect x="44" y="46" width="170" height="20" fill="var(--warn-soft)" opacity="0.7" />
      <rect x="44" y="172" width="170" height="20" fill="var(--warn-soft)" opacity="0.7" />
      <line x1="214" y1="46" x2="214" y2="194" stroke="var(--accent)" strokeWidth="2.5" />
      <line x1="44" y1="119" x2="306" y2="119" stroke="var(--text-faint)" strokeWidth="1" />
      <line x1="44" y1="66" x2="306" y2="66" stroke="var(--warn)" strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1="44" y1="172" x2="306" y2="172" stroke="var(--warn)" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="129" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Stable LHP
      </text>
      <text x="129" y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Primary strip
      </text>
      <text x="266" y="62" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        +jωₛ/2
      </text>
      <text x="266" y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        −jωₛ/2
      </text>
      <text x="262" y="105" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        RHP
      </text>

      {/* Mapping arrow */}
      <g>
        <line x1="336" y1="114" x2="420" y2="114" stroke="var(--accent)" strokeWidth="2.8" />
        <polygon points="424,114 412,107 412,121" fill="var(--accent)" />
        <rect x="336" y="76" width="88" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
        <text x="380" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          z = e^(sTₛ)
        </text>
        <text x="380" y="136" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
          wraps every ωₛ
        </text>
      </g>

      {/* Right: z-plane */}
      <rect x="436" y="14" width="308" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="590" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Discrete z-Plane (|z| = e^(σTₛ))
      </text>
      {/* Danger outside circle */}
      <rect x="470" y="48" width="240" height="148" rx="8" fill="var(--danger-soft)" opacity="0.4" />
      {/* Unit circle = stable interior */}
      <circle cx="590" cy="122" r="56" fill="var(--ok-soft)" stroke="var(--accent)" strokeWidth="2.5" />
      <line x1="478" y1="122" x2="702" y2="122" stroke="var(--text-faint)" strokeWidth="1" />
      <line x1="590" y1="54" x2="590" y2="190" stroke="var(--text-faint)" strokeWidth="1" />
      <text x="590" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Stable
      </text>
      <text x="590" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        |z| &lt; 1
      </text>
      <text x="655" y="117" fontSize="9" fontWeight="700" fontFamily="var(--accent)">
        z=1 (DC)
      </text>
      <text x="526" y="117" textAnchor="end" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        −1 (ωₛ/2)
      </text>
      <text x="674" y="66" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        |z| &gt; 1
      </text>
    </svg>
  );
}

const TUSTIN_C_CODE = `/* 2nd-order Butterworth LPF via pre-warped Tustin (bilinear) transform */
#include <math.h>

typedef struct {
    double b0, b1, b2, a1, a2;
    double x1, x2, y1, y2;
} Biquad;

void biquad_design_tustin(Biquad *f, double fc_hz, double fs_hz, double q) {
    /* Pre-warp target digital frequency onto analog s-plane axis */
    double k0 = tan(M_PI * fc_hz / fs_hz);
    double k0_sq = k0 * k0;
    double inv_q = k0 / q;

    /* Normalized denominator z^0 term (always > 0 -> guaranteed stable) */
    double a0 = 1.0 + inv_q + k0_sq;

    f->b0 = k0_sq / a0;
    f->b1 = (2.0 * k0_sq) / a0;
    f->b2 = k0_sq / a0;
    f->a1 = (2.0 * (k0_sq - 1.0)) / a0;
    f->a2 = (1.0 - inv_q + k0_sq) / a0;
    f->x1 = f->x2 = f->y1 = f->y2 = 0.0;
}

double biquad_step(Biquad *f, double x0) {
    double y0 = f->b0 * x0 + f->b1 * f->x1 + f->b2 * f->x2
              - f->a1 * f->y1 - f->a2 * f->y2;
    f->x2 = f->x1; f->x1 = x0;
    f->y2 = f->y1; f->y1 = y0;
    return y0;
}`;

export const laplaceAndBodeTopic: Topic = {
  id: 'laplace-and-bode',
  number: '3.2',
  title: 'Laplace s-Plane, Bode Stability & Discrete Mapping',
  summary:
    'Extend Fourier analysis to growing and transient signals with the bilateral Laplace transform, locate stability via poles and ROC, shape feedback loops using Bode gain/phase margins, and map continuous designs into stable digital code.',
  status: 'ready',
  sections: [
    {
      id: 'laplace-splane-roc',
      number: '3.2.1',
      title: 'The Laplace s-Plane: Poles, Zeros & ROC',
      depth: 'concept',
      summary:
        'Why CFT fails on growing signals, how complex frequency s = σ + jω introduces damping, why identical rational algebra produces opposite signals under different ROCs, and how 2nd-order pole angles govern overshoot.',
      terms: [
        'Laplace transform',
        'Complex frequency (s)',
        'Pole',
        'Zero',
        'Region of Convergence (ROC)',
        'BIBO stability',
        'Damping ratio (ζ)',
        'Natural frequency (ωₙ)',
      ],
      slides: [
        {
          id: 'laplace-intro-primer',
          title: 'When the Fourier Integral Blows Up',
          subtitle: 'Adding a real exponential multiplier e^(−σt) tames growing signals and exposes hidden poles',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'The Laplace transform is the Fourier transform evaluated on the damped signal x(t)·e^(−σt).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Engineering Problem</div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Try plugging a unit step <MathFormula tex="u(t)" /> or an unstable rocket pitch{' '}
                  <MathFormula tex="e^{2t} u(t)" /> into the CFT integral: it blows up to{' '}
                  <MathFormula tex="\infty" />! By replacing pure imaginary frequency{' '}
                  <MathFormula tex="j\omega" /> with complex frequency{' '}
                  <MathFormula tex="s = \sigma + j\omega" />, we multiply by a tunable damping
                  blanket <MathFormula tex="e^{-\sigma t}" /> that forces the integral to converge.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      On-Canvas Vocabulary Primer
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <MathFormula tex="s = \sigma + j\omega" />
                        <span style={{ color: 'var(--text-muted)' }}>Decay/growth σ + spin ω</span>
                      </div>
                      <div className="kv-row">
                        <strong>Pole (×)</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Root of denominator (blow-up)</span>
                      </div>
                      <div className="kv-row">
                        <strong>Zero (○)</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Root of numerator (nulls output)</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Convergence &amp; Stability Terms
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong>ROC</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Set of σ where integral is finite</span>
                      </div>
                      <div className="kv-row">
                        <strong>Causal</strong>
                        <span style={{ color: 'var(--text-muted)' }}>h(t) = 0 for all t &lt; 0</span>
                      </div>
                      <div className="kv-row">
                        <strong>BIBO Stable</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Bounded input ⇒ bounded output</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ textAlign: 'center' }}>
                  <MathFormula
                    tex="X(s) = \int_{-\infty}^{\infty} x(t)\,e^{-st}\,dt = \int_{-\infty}^{\infty} \big[\underbrace{x(t)\,e^{-\sigma t}}_{\text{damped signal}}\big]\,e^{-j\omega t}\,dt"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Always remember: the Laplace transform does <em>not</em> replace the Fourier
              transform—it surrounds it with a 2D map! Setting <MathFormula tex="\sigma = 0" />{' '}
              walks straight up the vertical <MathFormula tex="j\omega" /> axis and recovers the
              exact CFT whenever that axis lies inside the Region of Convergence.
            </p>
          ),
        },
        {
          id: 'laplace-roc-svg',
          title: 'Mapping the s-Plane: Stability & ROC Geometry',
          subtitle: 'The ROC is always vertical strips bounded by poles—never containing a pole itself',
          tag: 'Visual Intuition',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SPlaneRocDiagramSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Two Golden Rules of BIBO Stability">
                  <strong>1. General rule:</strong> An LTI system is BIBO stable if and only if
                  its <strong>ROC contains the entire jω axis</strong> (<MathFormula tex="\sigma = 0" />).{' '}
                  <strong>2. Causal shortcut:</strong> For a causal system (right-sided ROC), that
                  holds iff <strong>every pole lies strictly in the Left-Half Plane</strong> (
                  <MathFormula tex="\operatorname{Re}(p_i) < 0" />).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why ROC boundaries are purely <strong>vertical lines</strong>: convergence
                depends only on the real decay rate <MathFormula tex="\sigma = \operatorname{Re}(s)" />,
                because <MathFormula tex="|e^{-j\omega t}| = 1" /> has zero effect on magnitude!
              </p>
              <p>
                Scan the three panels: right-sided causal signals converge to the <em>right</em> of
                the rightmost pole; left-sided anti-causal signals converge to the <em>left</em> of
                the leftmost pole; two-sided signals converge in a vertical <em>strip</em> between
                two poles.
              </p>
            </>
          ),
        },
        {
          id: 'laplace-worked-roc',
          title: 'Hand-Worked Example: Same Formula, Two Opposite Signals',
          subtitle: 'Why X(s) = 1/(s+2) is ambiguous until you state its Region of Convergence',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Case A: Causal x₁(t) = e^(−2t) u(t)
                  </div>
                  <MathFormula tex="X_1(s) = \int_{0}^{\infty} e^{-(s+2)t}\,dt = \left.\frac{-e^{-(s+2)t}}{s+2}\right|_{0}^{\infty}" display />
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Upper limit vanishes iff <MathFormula tex="\operatorname{Re}(s+2) > 0 \iff \sigma > -2" />.
                    Result: <MathFormula tex="\frac{1}{s+2}" />, <strong>ROC: Re(s) &gt; −2</strong>.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Case B: Anti-Causal x₂(t) = −e^(−2t) u(−t)
                  </div>
                  <MathFormula tex="X_2(s) = -\int_{-\infty}^{0} e^{-(s+2)t}\,dt = \left.\frac{e^{-(s+2)t}}{s+2}\right|_{-\infty}^{0}" display />
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Lower limit vanishes iff <MathFormula tex="\operatorname{Re}(s+2) < 0 \iff \sigma < -2" />.
                    Result: <MathFormula tex="\frac{1}{s+2}" />, <strong>ROC: Re(s) &lt; −2</strong>.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.85rem' }}>
                    <strong>Physical test at t = +1 s vs t = −1 s:</strong> Case A includes{' '}
                    <MathFormula tex="\sigma = 0" />, so its energy is finite and{' '}
                    <MathFormula tex="H(j\omega) = \frac{1}{2+j\omega}" /> exists. Case B explodes
                    as <MathFormula tex="t \to -\infty" />, so <MathFormula tex="\sigma = 0" /> is{' '}
                    <strong>outside</strong> the ROC and no steady-state frequency response exists!
                  </span>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Unilateral vs Bilateral Trap">
                  In ODE homework using the <em>unilateral</em> transform{' '}
                  <MathFormula tex="\int_{0^-}^{\infty}" />, causality is assumed silently so
                  textbooks drop the ROC. In bilateral signal processing, dropping the ROC makes
                  the inverse transform non-unique!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Both signals share the exact same algebraic expression{' '}
              <MathFormula tex="\frac{1}{s+2}" /> and the exact same pole at{' '}
              <MathFormula tex="s = -2" />. The ROC is the extra bit of metadata that tells you
              whether time runs forward or backward from that pole.
            </p>
          ),
        },
        {
          id: 'laplace-second-order',
          title: 'Second-Order Pole Geometry: Damping ζ & Natural Frequency ωₙ',
          subtitle: 'Read overshoot and settling time straight off the polar angle of a pole pair',
          tag: 'Formal Theory',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Canonical Second-Order Transfer Function"
                revealAllByDefault
                steps={[
                  {
                    label: 'Standard transfer function & pole pair (0 ≤ ζ < 1)',
                    tex: 'H(s) = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2} \\implies s_{1,2} = -\\zeta\\omega_n \\pm j\\,\\omega_n\\sqrt{1-\\zeta^2}',
                    note: 'ωₙ (rad/s) is the radial distance from the origin; σ = −ζωₙ sets decay speed; ω_d = ωₙ√(1−ζ²) sets ringing frequency.',
                  },
                  {
                    label: 'Percent overshoot (depends ONLY on damping ratio ζ)',
                    tex: 'M_p = 100\\cdot \\exp\\!\\left(-\\frac{\\pi\\zeta}{\\sqrt{1-\\zeta^2}}\\right)\\%',
                    note: 'At ζ = 0.25 → 44.4%; ζ = 0.5 → 16.3%; ζ = 0.707 (Butterworth, 45° angle) → 4.3%; ζ ≥ 1 → 0%.',
                  },
                  {
                    label: '2% settling time (depends ONLY on real part |σ| = ζωₙ)',
                    tex: 't_{s,2\\%} \\approx \\frac{4}{\\zeta\\omega_n} = \\frac{4}{|\\sigma|}',
                    note: 'Since e^(−4) ≈ 0.0183 < 2%, sliding poles farther left in the s-plane always speeds up settling.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Geometric Cheat Sheet">
                  Move poles <strong>horizontally left</strong> → faster settle, smaller overshoot.
                  Move poles <strong>radially out</strong> along the same angle → faster response,
                  identical % overshoot! Move poles onto the <strong>jω axis</strong> → endless
                  oscillation (<MathFormula tex="\zeta = 0" />).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Memorize those two rules—they let you eyeball the transient response of any servo
              motor, PLL clock recovery loop, or op-amp stage in under two seconds before opening a
              simulator.
            </p>
          ),
        },
        {
          id: 'laplace-roc-check',
          title: 'Retrieval Check: ROC, Causality & BIBO Stability',
          subtitle: 'Classify a system whose poles sit on opposite sides of the jω axis',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An LTI system has transfer function H(s) = 3 / [(s + 1)(s − 2)], with poles at s = −1 and s = +2."
              prompt="Which Region of Convergence makes this system BIBO stable?"
              options={[
                {
                  id: 'a',
                  label: 'Re(s) > 2 (causal)',
                  detail: 'Right-sided impulse response, all poles to the left.',
                },
                {
                  id: 'b',
                  label: 'Re(s) < −1 (anti-causal)',
                  detail: 'Left-sided impulse response, excludes both poles.',
                },
                {
                  id: 'c',
                  label: '−1 < Re(s) < 2 (two-sided, non-causal)',
                  detail: 'The vertical strip between −1 and +2 contains the entire jω axis (σ = 0).',
                },
                {
                  id: 'd',
                  label: 'No ROC can make it BIBO stable',
                  detail: 'Any pole in the RHP automatically forbids stability.',
                },
              ]}
              correctId="c"
              explanation="A pole in the RHP only forbids CAUSAL stability! For the non-causal two-sided ROC −1 < Re(s) < 2, the jω axis (σ = 0) sits right inside the strip: the s = −1 term decays for t > 0, and the s = +2 term decays for t < 0. Therefore h(t) is absolutely integrable and BIBO stable!"
            />
          ),
          notes: (
            <p>
              This is a classic systems-interview separator: offline image and audio filters can run
              forward <em>and</em> backward in time (non-causal), so they happily stabilize RHP
              poles via two-sided strips!
            </p>
          ),
        },
      ],
    },
    {
      id: 'bode-stability-margins',
      number: '3.2.2',
      title: 'Bode Plots & Feedback Stability Margins',
      depth: 'mechanism',
      summary:
        'Convert transfer functions into stacked logarithmic magnitude and phase curves, compute a 1st-order RC filter by hand, and quantify feedback robustness using gain margin and phase margin.',
      terms: [
        'Bode plot',
        'Decibel (dB)',
        'Decade',
        'Corner frequency (ω_c)',
        'Gain crossover (ω_gc)',
        'Phase crossover (ω_pc)',
        'Gain margin (GM)',
        'Phase margin (PM)',
      ],
      slides: [
        {
          id: 'bode-intro-primer',
          title: 'Reading Frequency Response on Logarithmic Scales',
          subtitle: 'Why engineers convert multiplication into addition using decibels and frequency decades',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'In log-dB space, cascading filters simply adds their magnitude curves and phase curves pointwise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Bode Beats Linear Plots</div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Real analog circuits span <strong>6+ orders of magnitude</strong> in frequency
                  (1 Hz to 10 MHz) and <strong>100+ dB</strong> in gain. On linear axes, low-frequency
                  roll-off and high-frequency ringing get crushed into invisible pixels. Logarithmic
                  Bode plots turn products <MathFormula tex="|H_1 H_2|" /> into straight-line sums!
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Bode Units &amp; Slope Rules
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong>Magnitude (dB)</strong>
                        <MathFormula tex="20\log_{10}|H(j\omega)|" />
                      </div>
                      <div className="kv-row">
                        <strong>1 Decade</strong>
                        <span style={{ color: 'var(--text-muted)' }}>10× jump in frequency ω</span>
                      </div>
                      <div className="kv-row">
                        <strong>1 Pole / 1 Zero</strong>
                        <span style={{ color: 'var(--text-muted)' }}>−20 dB/dec or +20 dB/dec</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Feedback Margin Terms
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong>Corner ω_c</strong>
                        <span style={{ color: 'var(--text-muted)' }}>Pole/zero bend (−3 dB, ±45°)</span>
                      </div>
                      <div className="kv-row">
                        <strong>Gain Margin (GM)</strong>
                        <span style={{ color: 'var(--text-muted)' }}>dB headroom at ∠L = −180°</span>
                      </div>
                      <div className="kv-row">
                        <strong>Phase Margin (PM)</strong>
                        <span style={{ color: 'var(--text-muted)' }}>deg above −180° at |L| = 0 dB</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Why −180° + 0 dB Turns Negative Feedback Positive">
                  If open-loop gain <MathFormula tex="|L(j\omega)| = 1" /> (0 dB) AND phase lag hits{' '}
                  <MathFormula tex="-180^\circ" />, the subtracting junction flips sign:{' '}
                  <MathFormula tex="1 + L(j\omega) = 1 - 1 = 0" />. The closed-loop gain explodes
                  and the loop becomes an oscillator!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              In production power supplies, audio op-amps, and flight controllers, engineers rarely
              settle for "just barely stable" (PM &gt; 0°). Typical design targets demand{' '}
              <strong>PM ≥ 45°–60°</strong> and <strong>GM ≥ 6–12 dB</strong> to survive temperature
              drift, capacitor aging, and unmodeled parasitic delay.
            </p>
          ),
        },
        {
          id: 'bode-anatomy-svg',
          title: 'Anatomy of Gain & Phase Margins',
          subtitle: 'Reading stability headroom directly off open-loop L(jω) magnitude and phase plots',
          tag: 'Visual Intuition',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BodeMarginsAnatomySvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, textAlign: 'center' }}>
                    <MathFormula tex="\text{PM} = 180^\circ + \angle L(j\omega_{gc})" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Extra phase lag you can tolerate before oscillating
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, textAlign: 'center' }}>
                    <MathFormula tex="\text{GM}_{\text{dB}} = -20\log_{10}|L(j\omega_{pc})|" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Extra loop gain you can crank up before oscillating
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the two vertical dashed guide lines straight between the top and bottom plots:
              </p>
              <p>
                <strong>Green guide (<MathFormula tex="\omega_{gc}" />):</strong> Start on the top
                magnitude curve where it crosses <strong>0 dB</strong>. Drop straight down to the
                phase curve. How far above <MathFormula tex="-180^\circ" /> are you? Here you sit
                at <MathFormula tex="-125^\circ" />, so <MathFormula tex="\text{PM} = +55^\circ" />—rock
                solid!
              </p>
              <p>
                <strong>Red guide (<MathFormula tex="\omega_{pc}" />):</strong> Start on the bottom
                phase curve where it crosses <strong>−180°</strong>. Shoot straight up to the
                magnitude curve. How far below <strong>0 dB</strong> are you? About{' '}
                <MathFormula tex="-12" /> dB, giving <MathFormula tex="\text{GM} = +12" /> dB of
                safety factor (about 4× extra gain).
              </p>
            </>
          ),
        },
        {
          id: 'bode-rc-worked',
          title: 'Hand-Worked Example: First-Order RC Low-Pass Filter',
          subtitle: 'Exact magnitude & phase vs straight-line asymptotes for H(s) = 1 / (1 + s/10)',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ textAlign: 'center' }}>
                <MathFormula
                  tex="H(j\omega) = \frac{1}{1 + j(\omega/10)} \implies |H|_{\text{dB}} = -10\log_{10}\!\left(1 + \frac{\omega^2}{100}\right), \quad \angle H = -\arctan\!\left(\frac{\omega}{10}\right)"
                  display
                />
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Frequency ω</th>
                        <th>Exact |H| (dB)</th>
                        <th>Asymptote (dB)</th>
                        <th>Exact ∠H</th>
                        <th>Straight-Line ∠H</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">1 rad/s (0.1 ω_c)</td>
                        <td className="mono">−0.04 dB</td>
                        <td className="mono">0 dB</td>
                        <td className="mono">−5.7°</td>
                        <td className="mono">0°</td>
                      </tr>
                      <tr className="state-trace-row changed">
                        <td className="mono"><strong>10 rad/s (ω_c)</strong></td>
                        <td className="mono"><strong>−3.01 dB</strong></td>
                        <td className="mono">0 dB (corner)</td>
                        <td className="mono"><strong>−45.0°</strong></td>
                        <td className="mono">−45°</td>
                      </tr>
                      <tr>
                        <td className="mono">100 rad/s (10 ω_c)</td>
                        <td className="mono">−20.04 dB</td>
                        <td className="mono">−20 dB</td>
                        <td className="mono">−84.3°</td>
                        <td className="mono">−90°</td>
                      </tr>
                      <tr>
                        <td className="mono">1000 rad/s (100 ω_c)</td>
                        <td className="mono">−40.00 dB</td>
                        <td className="mono">−40 dB</td>
                        <td className="mono">−89.4°</td>
                        <td className="mono">−90°</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Half-power point:</strong> At <MathFormula tex="\omega = \omega_c = 10" />{' '}
                    rad/s, voltage drops to <MathFormula tex="1/\sqrt{2} \approx 0.707" /> (
                    <strong>−3.01 dB</strong>), so power <MathFormula tex="|H|^2" /> equals{' '}
                    <strong>exactly 50%</strong>!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look how astonishingly accurate the straight-line approximation already is just one
              decade away from the corner frequency: only <strong>0.04 dB</strong> error in
              magnitude and <strong>5.7°</strong> error in phase! That is why analog engineers can
              sketch a 4-pole amplifier Bode plot on a napkin in 30 seconds.
            </p>
          ),
        },
        {
          id: 'bode-statetrace-delay',
          title: 'Asymptotic Slope Accumulation & Pure Time-Delay Killer',
          subtitle: 'Trace a 2-pole + integrator loop across frequency decades',
          tag: 'Mechanism Trace',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Bode Asymptote Sweep: L(s) = 100 / [s · (1 + s/10)]"
                columns={['Quantity', 'Value', 'Change']}
                steps={[
                  {
                    label: 'Low Freq (ω = 1 rad/s)',
                    summary: 'Pure integrator 1/s dominates: −20 dB/dec slope and −90° phase.',
                    status: 'normal',
                    state: {
                      'ω (rad/s)': '1.0',
                      'Mag slope': '−20 dB/dec',
                      'Approx |L|': '+40.0 dB',
                      'Exact ∠L': '−95.7°',
                    },
                  },
                  {
                    label: 'Pole Corner (ω = 10 rad/s)',
                    summary: 'Pole at 10 rad/s bends slope steeper to −40 dB/dec and adds −45° phase.',
                    status: 'normal',
                    state: {
                      'ω (rad/s)': '10.0',
                      'Mag slope': '−40 dB/dec',
                      'Approx |L|': '+17.0 dB',
                      'Exact ∠L': '−135.0°',
                    },
                  },
                  {
                    label: 'Gain Crossover (ω_gc ≈ 30.8)',
                    summary: '|L| hits 0 dB while phase is −162.0°, leaving a tight +18.0° phase margin!',
                    status: 'ok',
                    state: {
                      'ω (rad/s)': '30.8',
                      'Mag slope': '−40 dB/dec',
                      'Approx |L|': '0.0 dB',
                      'Exact ∠L': '−162.0° (PM=+18°)',
                    },
                  },
                  {
                    label: 'Add 15 ms Time Delay!',
                    summary: 'e^(−0.015s) keeps |L| unchanged but subtracts 26.5° at ω_gc → UNSTABLE!',
                    status: 'fault',
                    state: {
                      'ω (rad/s)': '30.8',
                      'Mag slope': '−40 dB/dec',
                      'Approx |L|': '0.0 dB',
                      'Exact ∠L': '−188.5° (PM=−8.5°)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Pure Time Delay Has Zero Magnitude Signature">
                  A network lag or ADC pipeline delay <MathFormula tex="e^{-s\tau}" /> has{' '}
                  <MathFormula tex="|e^{-j\omega\tau}| = 1" /> (<strong>0 dB everywhere</strong>),
                  yet injects <MathFormula tex="-\omega\tau \cdot \frac{180^\circ}{\pi}" /> of
                  linearly growing phase lag! At high crossover speeds, even 5 ms of jitter silently
                  turns a stable control loop unstable.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Step 4 of the trace explains one of the nastiest bugs in embedded systems and cloud
              autoscalers: adding latency barely moves the magnitude curve, yet it shears straight
              through your phase margin proportional to crossover frequency <MathFormula tex="\omega_{gc}" />.
            </p>
          ),
        },
        {
          id: 'bode-check-question',
          title: 'Retrieval Check: Bode Slope & Phase Margin',
          subtitle: 'Calculate phase margin after adding a pure transport delay',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A motor control loop has gain crossover frequency ω_gc = 20 rad/s and a healthy phase margin of PM = +50°. A software update inserts a buffered sensor delay of τ = 0.02 s (20 ms) in the feedback path."
              prompt="Approximately how much phase margin remains after adding the 20 ms delay?"
              options={[
                {
                  id: 'a',
                  label: 'About +27° remaining (delay steals ≈ 22.9°)',
                  detail: 'Δφ = ω_gc · τ = 20 × 0.02 = 0.40 rad ≈ 22.9°.',
                },
                {
                  id: 'b',
                  label: 'Still +50° (delay only lowers magnitude)',
                  detail: 'Pure delay adds attenuation, not phase shift.',
                },
                {
                  id: 'c',
                  label: 'About +73° (delay adds phase lead)',
                  detail: 'e^(−jωτ) rotates phase counterclockwise.',
                },
                {
                  id: 'd',
                  label: 'About −10° (already unstable)',
                  detail: 'Delay subtracts 60° at 20 rad/s.',
                },
              ]}
              correctId="a"
              explanation="A pure delay e^(−sτ) leaves |L(jω)| untouched (so ω_gc stays 20 rad/s) and adds phase lag −ω_gc·τ = −20 × 0.02 = −0.40 rad. Converting to degrees: 0.40 × (180/π) ≈ 22.9°. Thus PM drops from 50° to ≈ 27.1°—still stable, but noticeably ringier!"
            />
          ),
          notes: (
            <p>
              Rule of thumb: to lose at most <MathFormula tex="10^\circ" /> of phase margin to
              latency, keep <MathFormula tex="\omega_{gc}\cdot\tau \le 0.175\text{ rad}" />—roughly
              a <strong>36×</strong> ratio between sample/update rate and loop bandwidth!
            </p>
          ),
        },
      ],
    },
    {
      id: 'continuous-to-discrete-intuition',
      number: '3.2.3',
      title: 'Continuous-to-Discrete Intuition: s-Plane to z-Plane',
      depth: 'internals',
      summary:
        'Map continuous LHP stability into the discrete unit circle via z = e^(sT_s), implement a pre-warped Tustin bilinear biquad in C, compare discretization trade-offs, and review 2024–2026 SOTA.',
      terms: [
        'z-plane',
        'Unit circle',
        'Bilinear (Tustin) transform',
        'Frequency pre-warping',
        'Forward Euler instability',
        'Zero-Order Hold (ZOH)',
      ],
      slides: [
        {
          id: 's-to-z-svg',
          title: 'Bridging Analog Physics to Digital Code',
          subtitle: 'Sampling wraps the infinite left half-plane into the interior of the unit circle |z| < 1',
          tag: 'Visual Intuition',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SToZPlaneSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0, textAlign: 'center', fontSize: '0.82rem' }}>
                    <strong style={{ color: 'var(--ok)' }}>LHP (σ &lt; 0)</strong>
                    <div className="mono" style={{ marginTop: 3 }}>|z| = e^(σTₛ) &lt; 1</div>
                    <div style={{ color: 'var(--text-muted)' }}>Inside unit circle</div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, textAlign: 'center', fontSize: '0.82rem' }}>
                    <strong style={{ color: 'var(--accent)' }}>jω axis (σ = 0)</strong>
                    <div className="mono" style={{ marginTop: 3 }}>|z| = 1</div>
                    <div style={{ color: 'var(--text-muted)' }}>On unit circle rim</div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, textAlign: 'center', fontSize: '0.82rem' }}>
                    <strong style={{ color: 'var(--danger)' }}>RHP (σ &gt; 0)</strong>
                    <div className="mono" style={{ marginTop: 3 }}>|z| = e^(σTₛ) &gt; 1</div>
                    <div style={{ color: 'var(--text-muted)' }}>Outside unit circle</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every discrete-time step multiplies the previous state by{' '}
                <MathFormula tex="z = e^{sT_s}" />. That single formula explains why stability
                changes shape from a half-plane to a circle:
              </p>
              <p>
                In continuous time, decay means negative real part (<MathFormula tex="\sigma < 0" />).
                In discrete time, repeated multiplication <MathFormula tex="z^n" /> shrinks only
                when <MathFormula tex="|z| = e^{\sigma T_s} < 1" />. Meanwhile, walking above the
                Nyquist limit <MathFormula tex="\pm j\omega_s/2" /> wraps right back around the
                circle—that geometric folding <em>is</em> aliasing!
              </p>
            </>
          ),
        },
        {
          id: 'tustin-c-walkthrough',
          title: 'Pre-Warped Bilinear (Tustin) Transform in C',
          subtitle: 'Guaranteed LHP-to-unit-circle stability mapping for embedded audio and control biquads',
          tag: 'Code Internals',
          fragments: 0,
          visual: (
            <CodeWalkthrough
              title="Pre-Warped Tustin 2nd-Order Low-Pass Biquad"
              filename="biquad_tustin.c"
              language="c"
              code={TUSTIN_C_CODE}
              steps={[
                {
                  title: 'Frequency pre-warping',
                  lines: [9, 10, 11],
                  tag: 'WARP',
                  explanation:
                    'Bilinear substitution s = (2/Ts)(1−z⁻¹)/(1+z⁻¹) compresses the infinite analog jω axis onto [−π, π]. Using tan(π fc / fs) pre-warps the cutoff so the digital −3 dB corner hits fc_hz exactly.',
                },
                {
                  title: 'Strictly positive denominator',
                  lines: [13, 15, 16],
                  tag: 'STABILITY',
                  explanation:
                    'For any positive k0 and Q, a0 = 1 + k0/Q + k0² > 0 and both poles are guaranteed strictly inside |z| < 1—even if fc approaches Nyquist!',
                },
                {
                  title: 'Normalized Direct Form I coefficients',
                  lines: [18, 19, 20, 21, 22],
                  tag: 'MAP',
                  explanation:
                    'Check DC gain (z = 1): (b0+b1+b2)/(1+a1+a2) = 4k0² / 4k0² = 1.0 exactly. Check Nyquist (z = −1): b0−b1+b2 = 0 exact null!',
                },
                {
                  title: 'Real-time sample step',
                  lines: [26, 27, 28, 29, 30, 31, 32],
                  tag: 'RUNTIME',
                  explanation:
                    'Only 5 multiplies and 4 adds per sample (zero transcendental calls at runtime). In fixed-point Q31 DSPs, clamp poles well clear of |z|=1 to prevent limit-cycle quantization noise.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Compare this to naive <strong>Forward Euler</strong> ({' '}
              <MathFormula tex="s \approx (z-1)/T_s" />), which maps the stable s-plane LHP into a
              disk shifted left—meaning even a perfectly stable high-frequency analog pole easily
              lands <em>outside</em> <MathFormula tex="|z| = 1" /> and explodes in firmware!
            </p>
          ),
        },
        {
          id: 'discretization-metrics-sota',
          title: 'Discretization Trade-offs, Triage & 2024–2026 SOTA',
          subtitle: 'Comparing s-to-z methods and modern automated control synthesis',
          tag: 'SOTA & Triage',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Phase-Preservation Fidelity at f_c = 0.15 f_s (out of 100)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Forward Euler',
                    sublabel: 'Can destabilize stable LHP poles!',
                    value: 32,
                    displayValue: '32 / 100',
                    tone: 'danger',
                  },
                  {
                    label: 'Backward Euler',
                    sublabel: 'Always stable, over-damps fast modes',
                    value: 58,
                    displayValue: '58 / 100',
                    tone: 'warn',
                  },
                  {
                    label: 'Impulse Invariant',
                    sublabel: 'Exact h[n], suffers high-freq aliasing',
                    value: 74,
                    displayValue: '74 / 100',
                    tone: 'teal',
                  },
                  {
                    label: 'Zero-Order Hold (ZOH)',
                    sublabel: 'Matches DAC staircase step response',
                    value: 86,
                    displayValue: '86 / 100',
                    tone: 'accent',
                  },
                  {
                    label: 'Pre-warped Bilinear (Tustin)',
                    sublabel: 'Exact LHP→|z|<1, zero aliasing',
                    value: 95,
                    displayValue: '95 / 100',
                    tone: 'ok',
                  },
                ]}
                footnote="Qualitative engineering score reflecting stability preservation, aliasing immunity, and corner accuracy for f_c = 0.15 f_s."
              />
              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 SOTA: Differentiable Control & State-Space">
                  Modern audio and robotics stacks increasingly discretize continuous state-space
                  models (<MathFormula tex="\dot{x}=Ax+Bu" />) directly via exact{' '}
                  <strong>matrix-exponential ZOH / bilinear layers</strong> (used in S4/Mamba
                  sequence models!), while aerospace &amp; power electronics run automated{' '}
                  <MathFormula tex="\mathcal{H}_\infty" /> loop-shaping solvers that certify
                  gain/phase margins across worst-case component corners before flashing MCU code.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Staff production tip: when you migrate an analog PID controller to a digital MCU,
              always check both the discretization method <strong>and</strong> the half-sample ZOH
              delay (<MathFormula tex="T_s / 2" />), which quietly removes{' '}
              <MathFormula tex="\omega_{gc} T_s / 2" /> radians of phase margin!
            </p>
          ),
        },
        {
          id: 's-to-z-check',
          title: 'Retrieval Check: Stability Mapping s → z',
          subtitle: 'Identify which discretization method guarantees stability preservation',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An engineer designs a stable continuous-time controller H(s) whose poles lie in the Left-Half Plane near ω_n = 0.4 ω_s, and needs to run it digitally without any chance of mapping a stable pole outside the unit circle |z| = 1."
              prompt="Which s-to-z mapping guarantees that ALL stable LHP poles map strictly inside |z| < 1 with zero aliasing?"
              options={[
                {
                  id: 'a',
                  label: 'Forward Euler: s = (z − 1) / Tₛ',
                  detail: 'Simplest explicit difference equation.',
                },
                {
                  id: 'b',
                  label: 'Bilinear (Tustin) transform: s = (2/Tₛ)(z − 1)/(z + 1)',
                  detail: 'Bijectively maps the entire LHP strictly inside |z| < 1 and compresses jω to [−π, π].',
                },
                {
                  id: 'c',
                  label: 'Impulse invariance without an anti-aliasing filter',
                  detail: 'Samples h(t) directly so high frequencies fold back into baseband.',
                },
                {
                  id: 'd',
                  label: 'Direct coefficient copy (replace s by z)',
                  detail: 'Copies analog polynomial coefficients straight into z.',
                },
              ]}
              correctId="b"
              explanation="The bilinear (Tustin) transform maps the entire open Left-Half Plane Re(s) < 0 one-to-one onto the open unit disk |z| < 1 with zero aliasing! Forward Euler only stays stable inside a small disk centered at s = −1/Ts, and copying s→z puts negative real poles like s = −2 outside the unit circle (|z| = 2 > 1)!"
            />
          ),
          notes: (
            <p>
              Always keep the golden mapping in mind: <MathFormula tex="s = -2" /> is super stable
              in analog hardware, yet <MathFormula tex="z = -2" /> explodes like{' '}
              <MathFormula tex="(-2)^n" /> in digital firmware!
            </p>
          ),
        },
      ],
    },
    {
      id: 'laplace-bode-lab-section',
      number: '3.2.4',
      title: 'Interactive Lab: s-Plane, Bode & Step Response',
      depth: 'mechanism',
      summary:
        'Explore live pole-zero placement, damping ratio ζ presets, non-minimum-phase RHP zeros, Bode gain/phase margins, and unit step response side-by-side.',
      terms: [
        'Pole-zero interaction',
        'Non-minimum-phase zero',
        'Inverse response',
        'Gain margin',
        'Phase margin',
      ],
      slides: [
        {
          id: 'laplace-bode-interactive-lab',
          title: 'Interactive Laplace Pole-Zero & Bode Stability Lab',
          subtitle: 'Click anywhere in the s-plane, test presets, and compare LHP vs RHP zeros live',
          tag: 'Interactive Lab',
          fragments: 0,
          visual: <LaplacePoleZeroBodeLab />,
          notes: (
            <>
              <p>Try these 4 quick guided experiments directly in the lab:</p>
              <ol style={{ margin: '0.3rem 0 0', paddingLeft: '1.2rem' }}>
                <li>
                  Click <strong>Butterworth (0.707)</strong> and verify <MathFormula tex="M_p \approx 4.6\%" />{' '}
                  (at ζ = 0.70). Now lower ζ to <strong>0.25</strong> and watch the ringing jump past 44%!
                </li>
                <li>
                  Click <strong>Marginal (jω Axis)</strong>, then <strong>Unstable (RHP)</strong>:
                  notice how crossing σ = 0 flips sustained sine waves into exponential blow-up.
                </li>
                <li>
                  Select <strong>RHP Zero (NMP)</strong>: compare toggling zero between{' '}
                  <strong>LHP (−2ωₙ)</strong> and <strong>RHP (+1.5ωₙ)</strong>. Both boost
                  high-frequency magnitude, yet the RHP zero causes an initial negative dip
                  (<em>inverse response</em>) and drags phase down past −180°!
                </li>
                <li>
                  With RHP Zero active, crank <strong>Loop DC gain K</strong> upward until{' '}
                  <strong>GM turns negative</strong>—you just found the exact oscillation threshold!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'lab-check-rhp-zero',
          title: 'Lab Verification Check: Non-Minimum-Phase RHP Zero',
          subtitle: 'Explain what you observed when toggling LHP vs RHP zeros',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Inside the lab, you hold the two poles fixed in the LHP (ζ = 0.45, ωₙ = 4) and switch the optional zero from LHP (−2ωₙ) to RHP (+1.5ωₙ)."
              prompt="Which pair of effects occurs ONLY with the Right-Half Plane (non-minimum-phase) zero?"
              options={[
                {
                  id: 'a',
                  label: 'The system becomes open-loop unstable and |L(jω)| rolls off faster',
                  detail: 'RHP zeros move poles into the RHP.',
                },
                {
                  id: 'b',
                  label: 'Initial rise speeds up positively and phase margin increases',
                  detail: 'RHP zeros add +90° phase lead.',
                },
                {
                  id: 'c',
                  label: 'Magnitude drops to zero at ω = 0 (DC blocking)',
                  detail: 'A zero at +1.5ωₙ cancels DC gain.',
                },
                {
                  id: 'd',
                  label: 'Initial step response dips negative AND phase lags by −90° (eroding PM)',
                  detail: 'Same magnitude boost as an LHP zero at −1.5ωₙ, but opposite phase sign and inverse transient.',
                },
              ]}
              correctId="d"
              explanation="A zero at s = +zₐ keeps open-loop poles safely in the LHP (so the plant itself is still BIBO stable!), and has the exact same magnitude √(1 + ω²/zₐ²) as a mirror zero at −zₐ. However, its phase flips sign to −arctan(ω/zₐ), eroding phase margin and causing the classic negative initial dip seen in aircraft pitch and boiler-level control!"
            />
          ),
          notes: (
            <p>
              This is why RHP zeros impose a fundamental speed limit on feedback control: you cannot
              cancel an RHP zero with an RHP controller pole, because that creates an unstable
              hidden mode!
            </p>
          ),
        },
        {
          id: 'lab-check-settling',
          title: 'Lab Verification Check: Damping Ratio & Settling Time',
          subtitle: 'Predict the effect of doubling ωₙ while keeping ζ constant',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You start with ζ = 0.50 and ωₙ = 4.0 rad/s (poles at s = −2.0 ± j3.46, Mp = 16.3%, ts ≈ 2.0 s). You keep ζ = 0.50 fixed and double ωₙ to 8.0 rad/s."
              prompt="How do the percent overshoot (Mp) and 2% settling time (ts) change?"
              options={[
                {
                  id: 'a',
                  label: 'Overshoot doubles; settling time stays 2.0 s',
                  detail: 'Higher ωₙ pushes energy into overshoot.',
                },
                {
                  id: 'b',
                  label: 'Overshoot halves to 8.1%; settling time doubles to 4.0 s',
                  detail: 'Larger ωₙ slows down exponential decay.',
                },
                {
                  id: 'c',
                  label: 'Overshoot stays 16.3%; settling time halves to 1.0 s',
                  detail: 'Pole angle (hence ζ) is unchanged while |σ| = ζωₙ doubles from 2.0 to 4.0.',
                },
                {
                  id: 'd',
                  label: 'Both overshoot and settling time drop to zero',
                  detail: 'The poles become critically damped.',
                },
              ]}
              correctId="c"
              explanation="Percent overshoot Mp = 100·exp(−πζ/√(1−ζ²)) depends ONLY on the damping ratio ζ (pole angle from the negative real axis), so it remains 16.3%! Meanwhile, 2% settling time ts ≈ 4/(ζωₙ) scales inversely with ωₙ: doubling ωₙ from 4 to 8 rad/s cuts ts cleanly in half from 2.0 s to 1.0 s."
            />
          ),
          notes: (
            <p>
              Verify this right now in the lab: drag <strong>ωₙ</strong> from 4.0 to 8.0 while
              holding <strong>ζ = 0.50</strong>—the step curve keeps the exact same shape and
              simply plays at 2× fast-forward speed!
            </p>
          ),
        },
      ],
    },
  ],
};
