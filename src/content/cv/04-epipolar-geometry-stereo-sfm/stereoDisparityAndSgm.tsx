import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { EpipolarStereoDisparityLab } from './labs/EpipolarStereoDisparityLab';

function RectifiedStereoSvg() {
  return (
    <svg
      viewBox="0 0 760 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Top-down rectified stereo geometry deriving Z = fB / d from similar triangles"
    >
      {/* 3D Point P */}
      <circle cx="430" cy="30" r="6" fill="var(--ok)" />
      <text x="444" y="34" fontSize="11.5" fontWeight="700" fill="var(--ok)">3D Point P(X, Z)</text>

      {/* Camera Centers */}
      <circle cx="220" cy="180" r="5" fill="var(--accent)" />
      <text x="220" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">O_L (0, 0)</text>

      <circle cx="520" cy="180" r="5" fill="var(--teal)" />
      <text x="520" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">O_R (B, 0)</text>

      {/* Baseline */}
      <line x1="220" y1="180" x2="520" y2="180" stroke="var(--text)" strokeWidth="2.2" />
      <text x="370" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Baseline B
      </text>

      {/* Optical axes */}
      <line x1="220" y1="180" x2="220" y2="30" stroke="var(--border-strong)" strokeDasharray="4 4" />
      <line x1="520" y1="180" x2="520" y2="30" stroke="var(--border-strong)" strokeDasharray="4 4" />

      {/* Virtual Image Planes at Z = f */}
      <line x1="150" y1="125" x2="290" y2="125" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="450" y1="125" x2="590" y2="125" stroke="var(--teal)" strokeWidth="2.4" />
      <text x="142" y="128" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--accent)">Z = f</text>

      {/* Rays */}
      <line x1="220" y1="180" x2="430" y2="30" stroke="var(--warn)" strokeWidth="2" />
      <line x1="520" y1="180" x2="430" y2="30" stroke="var(--warn)" strokeWidth="2" />

      {/* Intersections xL and xR */}
      <circle cx="297" cy="125" r="4.5" fill="var(--purple)" />
      <text x="299" y="116" fontSize="10" fontWeight="700" fill="var(--purple)">x_L &gt; 0</text>
      <circle cx="487" cy="125" r="4.5" fill="var(--purple)" />
      <text x="458" y="116" fontSize="10" fontWeight="700" fill="var(--purple)">x_R &lt; 0</text>

      {/* Depth Z annotation */}
      <line x1="430" y1="30" x2="430" y2="180" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="436" y="92" fontSize="10.5" fontWeight="700" fill="var(--ok)">Z = fB / (x_L - x_R)</text>
    </svg>
  );
}

export const stereoDisparityAndSgmTopic: Topic = {
  id: 'stereo-disparity-and-sgm',
  number: '4.2',
  title: 'Rectified Stereo Disparity & Semi-Global Matching',
  summary:
    'Rectify stereo pairs so epipolar lines become horizontal scanlines, derive depth Z = fB/d and its quadratic error bound, and enforce smooth disparities on textureless surfaces with Semi-Global Matching (SGM).',
  status: 'ready',
  sections: [
    {
      id: 'rectified-stereo-disparity-depth',
      number: '4.2.1',
      title: 'Stereo Rectification, Z = fB/d & Depth Uncertainty',
      depth: 'mechanism',
      summary:
        'Derive metric depth from horizontal disparity, calculate real-world stereo range error at 20 m, and test baseline/focal trade-offs in the interactive lab.',
      terms: ['stereo rectification', 'disparity', 'Z = fB/d', 'baseline', 'quadratic depth error'],
      slides: [
        {
          id: 'cv-ch4-stereo-derivation',
          title: 'Rectified Stereo Geometry: Z = fB / d & Quadratic Error',
          subtitle: 'Rectification warps both images with homographies H_L, H_R onto a shared fronto-parallel plane so matches share identical row y.',
          tag: 'Derivation',
          takeaway: 'Disparity d = x_L - x_R is inversely proportional to depth Z, causing depth uncertainty sigma_Z to grow quadratically as Z^2 / (f B).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <RectifiedStereoSvg />
              <Derivation
                title="Deriving Metric Depth & Error Sensitivity"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Rectified Projections',
                    tex: String.raw`x_L = f \frac{X}{Z},\qquad x_R = f \frac{X - B}{Z}`,
                    note: 'Left camera sits at origin (0,0,0), right camera shifted by baseline B along +X with identical focal length f.',
                  },
                  {
                    label: '2. Disparity d and Depth Z',
                    tex: String.raw`d = x_L - x_R = \frac{f B}{Z} \implies Z = \frac{f B}{d}`,
                    note: 'Closer objects have larger horizontal shift d; infinitely far horizon points (mountains) have d -> 0.',
                  },
                  {
                    label: '3. Differentiate for Depth Uncertainty',
                    tex: String.raw`\left|\frac{\partial Z}{\partial d}\right| = \frac{f B}{d^2} = \frac{Z^2}{f B} \implies \sigma_Z \approx \frac{Z^2}{f B}\,\sigma_d`,
                    note: 'Crucial scaling law: doubling distance Z quadruples depth error! Only widening baseline B or increasing focal f restores precision.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <span className="mono">sigma_Z = (Z^2 / fB) * sigma_d</span> dictates physical robot
                design: a smartphone dual camera (<span className="mono">B = 2 cm</span>) works well for portrait bokeh
                at <span className="mono">Z = 1 m</span>, yet fails catastrophically for autonomous braking at{' '}
                <span className="mono">Z = 40 m</span>—which requires wide baselines (<span className="mono">B = 0.5–1.2 m</span>)
                and long focal lenses!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch4-worked-stereo-numbers',
          title: 'Worked Numerical Example: Short vs. Wide Stereo Baseline at Z = 20 m',
          subtitle: 'Comparing depth precision of a 12 cm indoor stereo bar against a 50 cm automotive stereo rig.',
          tag: 'Worked Example',
          takeaway: 'With 0.5 px sub-pixel disparity noise at 20 m, widening baseline from 12 cm to 50 cm drops range error from ±2.78 m down to ±0.67 m.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Rig A: Indoor B = 0.12 m, f = 600 px, sigma_d = 0.5 px
                </div>
                <MathFormula
                  display
                  tex={String.raw`d = \frac{600 \times 0.12}{20} = 3.60\text{ px}`}
                />
                <MathFormula
                  display
                  tex={String.raw`\sigma_Z = \frac{20^2}{600 \times 0.12} \times 0.5 = \frac{400}{72}(0.5) = \pm 2.78\text{ m!}`}
                />
              </div>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Rig B: Automotive B = 0.50 m, f = 600 px, sigma_d = 0.5 px
                </div>
                <MathFormula
                  display
                  tex={String.raw`d = \frac{600 \times 0.50}{20} = 15.0\text{ px}`}
                />
                <MathFormula
                  display
                  tex={String.raw`\sigma_Z = \frac{20^2}{600 \times 0.50} \times 0.5 = \frac{400}{300}(0.5) = \pm 0.67\text{ m}`}
                />
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also the trade-off of widening baseline <span className="mono">B</span>: while far-range precision
                improves linearly with <span className="mono">B</span>, close objects get huge disparities{' '}
                <span className="mono">d_max</span> (increasing search range and compute) and suffer larger{' '}
                <strong>stereo occlusion shadows</strong> where objects seen by the left camera are hidden behind foreground
                obstacles in the right camera!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch4-stereo-sgm-lab',
          title: 'Interactive Lab: Stereo Disparity & Semi-Global Matching (SGM)',
          subtitle: 'Explore Z = fB/d quadratic error in Mode A, then switch to Mode B to watch SGM smooth out noisy flat-wall disparities.',
          tag: 'Lab',
          visual: <EpipolarStereoDisparityLab />,
          notes: (
            <>
              <p>
                Try both modes in the lab above:
              </p>
              <ol>
                <li>In <strong>Mode A</strong>, drag <strong>True Depth Z</strong> out to 20 m and watch <span className="mono">±Delta Z</span> turn red—then raise <strong>Baseline B</strong> or <strong>Focal Length f</strong> to bring it back into the green zone.</li>
                <li>Switch to <strong>Mode B</strong>: notice how winner-take-all (WTA) picks erratic disparities <span className="mono">[2, 3, 4, 0, 2]</span> on the textureless middle pixels, while SGM with <span className="mono">P1=4, P2=16</span> smoothly locks every pixel onto <span className="mono">d=2</span>!</li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'semi-global-matching-sgm',
      number: '4.2.2',
      title: 'Semi-Global Matching (SGM) & Cost Volumes',
      depth: 'internals',
      summary:
        'Understand why local block matching fails on textureless walls, formulate Hirschmuller SGM 8/16-path dynamic programming with P1/P2 penalties, and check left-right occlusions.',
      terms: ['cost volume', 'Census transform', 'Semi-Global Matching', 'P1 P2 penalty', 'left-right consistency'],
      slides: [
        {
          id: 'cv-ch4-sgm-formulation',
          title: 'Why Local Windows Fail & How SGM Approximates 2D MRF Optimization',
          subtitle: '2D global smoothness optimization is NP-hard; Hirschmuller (2008) sums fast 1D dynamic programming paths from 8 or 16 directions.',
          tag: 'Internals',
          fragments: 2,
          takeaway: 'Small penalty P1 permits slanted planes (|d - d\'| = 1) while large penalty P2 preserves crisp object edges (|d - d\'| >= 2).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <MathFormula
                  display
                  tex={String.raw`L_{\mathbf{r}}(\mathbf{p}, d) = C(\mathbf{p}, d) + \min\!\Big(L_{\mathbf{r}}(\mathbf{p}-\mathbf{r}, d),\; L_{\mathbf{r}}(\mathbf{p}-\mathbf{r}, d\pm 1) + P_1,\; \min_{k} L_{\mathbf{r}}(\mathbf{p}-\mathbf{r}, k) + P_2\Big) - \min_k L_{\mathbf{r}}(\mathbf{p}-\mathbf{r}, k)`}
                />
                <MathFormula
                  display
                  tex={String.raw`S(\mathbf{p}, d) = \sum_{\mathbf{r} \in \{8\text{ or }16\text{ dirs}\}} L_{\mathbf{r}}(\mathbf{p}, d)`}
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Census Transform + P1 / P2?
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Census Cost <span className="mono">C(p,d)</span>:</strong> Compares bitstrings of <span className="mono">I(q) &lt; I(p)</span> in a 5x5 window—completely invariant to exposure/gain differences between L and R cameras!</li>
                      <li><strong><span className="mono">P1</span> (1-px step):</strong> Low cost lets tilted road surfaces ramp smoothly (<span className="mono">d = 10, 11, 12...</span>).</li>
                      <li><strong><span className="mono">P2 &gt; P1</span> (&gt;=2-px jump):</strong> High cost suppresses salt-and-pepper noise, often scaled inversely by intensity edge <span className="mono">|I(p) - I(p-r)|</span> so depth jumps align with visual edges!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ background: 'var(--bg-subtle)', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Post-Processing: Sub-Pixel &amp; Occlusion Check
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Parabolic Sub-Pixel Fit:</strong> Fit a quadratic through <span className="mono">S(d*-1), S(d*), S(d*+1)</span> to beat 1-px quantization staircase artifacts!</li>
                      <li><strong>Left–Right Consistency (LRC):</strong> Check <span className="mono">|d_L(x) - d_R(x - d_L(x))| &lt;= 1</span>; mismatches flag occluded pixels!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that tiny subtraction term at the end of <span className="mono">L_r(p, d)</span>:{' '}
                <span className="mono">- min_k L_r(p - r, k)</span>. Why subtract the minimum previous path cost at every
                pixel step? Simply to keep accumulated DP values bounded (around <span className="mono">&lt;= C_max + P2</span>)
                so they never overflow 16-bit integer registers on FPGAs and automotive stereo accelerators!
              </p>
              <Callout kind="research" title="From SGM to Learned 3D Cost Volumes (RAFT-Stereo & FoundationStereo)">
                Modern deep stereo networks (PSMNet, RAFT-Stereo, Selective-Stereo, FoundationStereo 2025) replace raw
                Census windows with learned convolutional features and replace 1D SGM DP paths with 3D cost-volume
                convolutions or iterative ConvGRU updates—handling reflective windshields and blank white walls while
                still honoring the exact same epipolar scanline constraint!
              </Callout>
            </>
          ),
        },
        {
          id: 'cv-ch4-sgm-check',
          title: 'Predict -> Observe -> Explain: Left-Right Consistency & P1/P2',
          subtitle: 'Verify what happens if P2 is set equal to P1 vs. why Left-Right Consistency detects occlusions.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="On a gently sloping highway surface in front of an autonomous vehicle, disparity increases smoothly by +1 px every few rows (d = 12 -> 13 -> 14). If an engineer sets P1 = P2 = 50 (instead of P1 = 8, P2 = 64), what artifact appears on the road?"
              scenario="SGM cost penalty: 0 for delta=0, P1 for |delta|=1, P2 for |delta|>=2"
              options={[
                { id: 'a', label: 'The road breaks into flat fronto-parallel stair-stepped plateaus (fattening/staircasing)', detail: 'Equal P1=P2 penalizes 1-px ramps as harshly as cliffs' },
                { id: 'b', label: 'Disparity becomes negative across the entire road', detail: 'Sign flip' },
                { id: 'c', label: 'Epipolar lines tilt diagonally by 45 degrees', detail: 'Rectification breaks' },
                { id: 'd', label: 'Baseline B shrinks by half', detail: 'Physical geometry changes' },
              ]}
              correctId="a"
              explanation="When P1 is huge (equal to P2), changing disparity by even ±1 px incurs a steep penalty—forcing SGM to hold constant disparity across wide patches and then jump in big cliffs (fronto-parallel staircasing). Keeping P1 small allows slanted planes to transition smoothly one disparity step at a time!"
            />
          ),
          notes: (
            <>
              <p>
                Seeing <span className="mono">P1 &lt;&lt; P2</span> in action explains SGM&rsquo;s entire design philosophy:
                treat slanted surfaces gently (<span className="mono">P1</span>), penalize abrupt depth breaks firmly (<span className="mono">P2</span>),
                and modulate <span className="mono">P2</span> downward wherever the RGB image itself shows a sharp brightness
                edge!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
