import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function HemisphereBounceSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Upper hemisphere Omega above surface point x with incoming radiance omega_i, outgoing eye ray omega_o, and surface normal n"
    >
      <defs>
        <marker id="reArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="reWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="reOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>
      <rect x="10" y="10" width="780" height="205" rx="10" fill="var(--bg-code)" stroke="var(--border)" />
      {/* Surface */}
      <line x1="80" y1="175" x2="720" y2="175" stroke="var(--text)" strokeWidth="2.5" />
      <text x="120" y="196" fontSize="11" fill="var(--text-muted)">Surface point x</text>
      {/* Hemisphere */}
      <path d="M 240 175 A 160 160 0 0 1 560 175" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="400" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Upper Hemisphere Ω⁺ (2π steradians)</text>

      {/* Normal */}
      <line x1="400" y1="175" x2="400" y2="52" stroke="var(--text-secondary)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="410" y="64" fontSize="12" fontWeight="700" fill="var(--text-secondary)">n</text>

      {/* Incoming ray omega_i */}
      <line x1="278" y1="74" x2="395" y2="171" stroke="var(--warn)" strokeWidth="2.5" markerEnd="url(#reWarn)" />
      <circle cx="272" cy="68" r="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="272" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Sun</text>
      <text x="255" y="116" fontSize="11" fontWeight="700" fill="var(--warn)">ωᵢ (incoming)</text>
      {/* Differential solid angle cone */}
      <path d="M 398 173 L 315 80 L 336 67 Z" fill="var(--warn)" fillOpacity="0.18" />
      <text x="336" y="60" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">dωᵢ</text>

      {/* Outgoing ray omega_o */}
      <line x1="405" y1="171" x2="532" y2="80" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#reOk)" />
      <text x="540" y="78" fontSize="11" fontWeight="700" fill="var(--ok)">ωₒ (to eye)</text>

      {/* Surface point dot */}
      <circle cx="400" cy="175" r="5" fill="var(--accent)" />
      <text x="400" y="196" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)">
        BRDF f_r(x, ωᵢ, ωₒ) · (n · ωᵢ)
      </text>

      {/* Theta arc */}
      <path d="M 378 152 A 30 30 0 0 1 400 144" fill="none" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="372" y="140" fontSize="10.5" fontWeight="700" fill="var(--warn)">θ</text>
    </svg>
  );
}

function McConvergenceSvg() {
  return (
    <svg
      viewBox="0 0 800 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="O(N^-1/2) Monte Carlo error decay curve showing 4x samples required to halve noise"
    >
      <rect x="10" y="10" width="780" height="170" rx="10" fill="var(--bg-code)" stroke="var(--border)" />
      {/* Axes */}
      <line x1="70" y1="145" x2="740" y2="145" stroke="var(--text)" strokeWidth="1.5" />
      <line x1="70" y1="30" x2="70" y2="145" stroke="var(--text)" strokeWidth="1.5" />
      {/* 1/sqrt(N) curve */}
      <path
        d="M 90 38 Q 160 95, 260 112 T 460 129 T 720 137"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.8"
      />
      {[
        { x: 90, y: 38, lbl: '1 spp (100%)' },
        { x: 185, y: 95, lbl: '4 spp (50%)' },
        { x: 350, y: 121, lbl: '16 spp (25%)' },
        { x: 560, y: 133, lbl: '64 spp (12.5%)' },
        { x: 710, y: 137, lbl: '1024 spp (3.1%)' },
      ].map((p) => (
        <g key={p.lbl}>
          <circle cx={p.x} cy={p.y} r="4.5" fill="var(--accent)" />
          <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {p.lbl}
          </text>
        </g>
      ))}
      <text x="405" y="168" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Samples per pixel (N) — quadrupling N only halves noise (σ ∝ 1 / √N)!
      </text>
      <text x="28" y="88" fontSize="10" fill="var(--text-muted)" transform="rotate(-90 28 88)" textAnchor="middle">
        Std Error
      </text>
    </svg>
  );
}

export const renderingEquationAndMcTopic: Topic = {
  id: 'rendering-equation-and-mc',
  number: '8.1',
  title: 'Kajiya’s Rendering Equation & Monte Carlo',
  summary:
    'Building physical light transport from first principles: solid angles, Kajiya’s integral equation, area-form conversion, unbiased estimators, and the 1/√N noise barrier.',
  status: 'ready',
  sections: [
    {
      id: '8-1-1-kajiya-rendering-equation',
      number: '8.1.1',
      title: 'Kajiya’s Rendering Equation & Solid Angle Intuition',
      depth: 'concept',
      summary:
        'What every symbol in the 1986 Rendering Equation means in plain English, hemisphere visualization, a 2-light hand calculation, and conversion to area-integral form.',
      terms: ['Radiance', 'Solid Angle', 'Steradian', 'BRDF', 'Rendering Equation', 'Geometry Term'],
      slides: [
        {
          id: 'gfx-8-1-1-s1',
          title: 'The Conservation of Light — Vocabulary Primer',
          subtitle: 'Every pixel color equals self-emission plus all incoming light reflected toward the eye.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'The Rendering Equation is an energy-balance statement: light leaving point x equals light emitted + light bounced in.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'L_o(\\mathbf{x}, \\omega_o) = L_e(\\mathbf{x}, \\omega_o) + \\int_{\\Omega^+} f_r(\\mathbf{x}, \\omega_i, \\omega_o)\\, L_i(\\mathbf{x}, \\omega_i)\\, (\\mathbf{n} \\cdot \\omega_i)\\, d\\omega_i'}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Radiance &amp; Emission</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      <strong>L_o(x, ω_o)</strong>: outgoing radiance leaving surface <code>x</code> toward eye{' '}
                      <code>ω_o</code>. <strong>L_e</strong>: self-emitted glow (zero for non-lights).{' '}
                      <strong>L_i(x, ω_i)</strong>: incoming radiance arriving from direction <code>ω_i</code>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">BRDF &amp; Foreshortening</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      <strong>f_r</strong> (BRDF): fraction of light from <code>ω_i</code> bounced into{' '}
                      <code>ω_o</code>. <strong>(n · ω_i) = cos θ</strong>: grazing rays spread energy over a wider
                      patch, weakening brightness.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Solid Angle (dω_i) &amp; Steradians</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    A <strong>solid angle</strong> is the 3D cone equivalent of a 2D angle, measured in{' '}
                    <strong>steradians (sr)</strong>: the patch area projected onto a unit sphere. A full sphere has{' '}
                    <code>4π sr</code>; an upper hemisphere <code>Ω⁺</code> has <code>2π sr</code>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Do not be intimidated by the integral symbol! Read it aloud as a plain English sentence: “To find the
                brightness leaving point <code>x</code> toward the camera, start with any light <code>x</code> emits
                itself, then loop over every tiny direction cone <code>dω_i</code> in the sky dome above{' '}
                <code>x</code>, multiply incoming brightness by material reflectivity and cosine angle, and add them
                up.”
              </p>
              <p>
                What makes it famously hard is <strong>recursion</strong>: <code>L_i(x, ω_i)</code> comes from the{' '}
                <code>L_o</code> of whatever other surface the ray hits next!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-1-1-s2',
          title: 'Hemisphere Geometry of One Bounce',
          subtitle: 'Every variable from Kajiya’s equation placed directly on a surface patch.',
          tag: 'Diagram',
          visual: <HemisphereBounceSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Follow the yellow arrow arriving from the sun inside cone <code>dω_i</code> at polar angle{' '}
                <code>θ</code> from normal <code>n</code>. At <code>θ = 0°</code> (straight overhead),{' '}
                <code>cos 0° = 1</code> so the patch receives full energy. At <code>θ = 90°</code> (horizontal graze),{' '}
                <code>cos 90° = 0</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-1-1-s3',
          title: 'Worked Example: Two Tiny Lights on a Matte Red Floor',
          subtitle: 'Exact discrete evaluation for a Lambertian BRDF f_r = albedo / π.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Floor Albedo ρ = 0.60 → f_r = 0.60 / π ≈ 0.191 sr⁻¹ (L_e = 0)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>Source</th>
                    <th style={{ padding: 6 }}>L_i</th>
                    <th style={{ padding: 6 }}>cos θ = n·ω_i</th>
                    <th style={{ padding: 6 }}>Δω_i (sr)</th>
                    <th style={{ padding: 6 }}>f_r · L_i · cos θ · Δω_i</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>Overhead Lamp</td>
                    <td style={{ padding: 6 }}>10.0</td>
                    <td style={{ padding: 6 }}>1.00 (0°)</td>
                    <td style={{ padding: 6 }}>0.20</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>0.191 × 10 × 1.0 × 0.20 = 0.382</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>Side Window</td>
                    <td style={{ padding: 6 }}>4.0</td>
                    <td style={{ padding: 6 }}>0.50 (60°)</td>
                    <td style={{ padding: 6 }}>0.50</td>
                    <td style={{ padding: 6, color: 'var(--accent)' }}>0.191 × 4 × 0.5 × 0.50 = 0.191</td>
                  </tr>
                  <tr>
                    <td style={{ padding: 6, fontWeight: 700 }}>Total L_o</td>
                    <td style={{ padding: 6 }}>—</td>
                    <td style={{ padding: 6 }}>—</td>
                    <td style={{ padding: 6 }}>—</td>
                    <td style={{ padding: 6, fontWeight: 700, color: 'var(--purple)' }}>0.573 W/(sr·m²)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice why Lambertian diffuse divides albedo by <code>π</code>: integrating <code>cos θ</code> over the
                entire upper hemisphere equals <code>π</code>! Dividing by <code>π</code> guarantees a white surface
                (<code>ρ = 1.0</code>) never reflects more light than it receives (energy conservation).
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-1-1-s4',
          title: 'Area-Form Rendering Equation & Geometry Term',
          subtitle: 'Switching integration from hemisphere directions ω_i to physical light surface area A.',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Hemisphere Form → Area Form (Jacobian)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Solid angle projection',
                  tex: 'd\\omega_i = \\frac{\\cos\\theta_y\\, dA_y}{\\|\\mathbf{x} - \\mathbf{y}\\|^2}',
                  note: 'A surface patch dA_y at distance r subtends a smaller cone when far away (1/r²) or tilted away from x (cos θ_y).',
                },
                {
                  label: 'Define symmetric Geometry Term G',
                  tex: 'G(\\mathbf{x}, \\mathbf{y}) = V(\\mathbf{x}, \\mathbf{y})\\, \\frac{\\cos\\theta_x\\, \\cos\\theta_y}{\\|\\mathbf{x} - \\mathbf{y}\\|^2}',
                  note: 'V(x, y) ∈ {0, 1} is binary line-of-sight visibility between point x and light point y.',
                },
                {
                  label: 'Area-Form Rendering Equation',
                  tex: 'L_o(\\mathbf{x}, \\omega_o) = L_e(\\mathbf{x}, \\omega_o) + \\int_{\\mathcal{M}} f_r(\\mathbf{x}, \\mathbf{y}\\to\\mathbf{x}, \\omega_o)\\, L_e(\\mathbf{y})\\, G(\\mathbf{x}, \\mathbf{y})\\, dA_y',
                  note: 'Crucial for Next Event Estimation (NEE): lets you pick points directly ON small light fixtures instead of firing blind rays.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the dreaded <code>1 / r²</code> singularity when <code>x</code> approaches a light corner{' '}
                <code>y</code>! That singularity is the #1 source of blinding single-pixel <strong>fireflies</strong> in
                naive area-light sampling.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-1-1-s5',
          title: 'Retrieval Check: Energy Conservation',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A matte white wall (albedo ρ = 1.0) is lit uniformly from every direction by a bright dome with L_i = 1.0. If a shader mistakenly sets f_r = ρ instead of f_r = ρ / π, how much outgoing radiance does the wall emit?"
              options={[
                { id: 'a', label: '1.0 (exact conservation)' },
                { id: 'b', label: '1 / π ≈ 0.318 (too dark)' },
                { id: 'c', label: 'π ≈ 3.1416 (violates physics — wall creates free energy!)' },
                { id: 'd', label: '2π ≈ 6.283 (full sphere integral)' },
              ]}
              correctId="c"
              explanation="The cosine-weighted integral over the upper hemisphere equals π. Without dividing the Lambertian BRDF by π, the surface multiplies incoming energy by π on every bounce—causing path tracers to blow up exponentially to white!"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Forgetting <code>1 / π</code> on Lambertian diffuse is one of the most classic bugs when porting between
                older ad-hoc Phong engines (which often hid <code>π</code> inside light intensity units) and PBR path
                tracers.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '8-1-2-unbiased-mc-estimators',
      number: '8.1.2',
      title: 'Unbiased Monte Carlo Estimators & Convergence',
      depth: 'mechanism',
      summary:
        'Why grid quadrature dies in high dimensions, the Monte Carlo estimator formula, proof of unbiasedness, a 4-sample hand integral, and the O(N^{-1/2}) noise wall.',
      terms: ['Monte Carlo Estimator', 'PDF', 'Unbiased', 'Consistent', 'Variance', 'Firefly'],
      slides: [
        {
          id: 'gfx-8-1-2-s1',
          title: 'Monte Carlo Beats the Curse of Dimensionality',
          subtitle: 'Random sampling converges at O(N^{-1/2}) regardless of whether you integrate 2D or 100D.',
          tag: 'Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'\\langle F_N \\rangle = \\frac{1}{N} \\sum_{i=1}^{N} \\frac{f(X_i)}{p(X_i)}, \\qquad X_i \\sim p(x)'}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Variables &amp; PDF Rules</div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.2 }}>
                    <li><code>X_i</code>: random sample drawn from probability density <code>p(x)</code>.</li>
                    <li><code>p(x) ≥ 0</code> and <code>∫ p(x) dx = 1</code>.</li>
                    <li><strong>Support rule:</strong> wherever <code>f(x) ≠ 0</code>, we MUST have <code>p(x) &gt; 0</code>!</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Unbiased vs. Consistent</div>
                  <p style={{ margin: 0, fontSize: 12.2 }}>
                    <strong>Unbiased:</strong> <code>E[F_N] = I</code> for <em>every</em> <code>N</code> (even{' '}
                    <code>N = 1</code>!). Noise averages out cleanly. <strong>Consistent:</strong> converges to{' '}
                    <code>I</code> as <code>N → ∞</code>, e.g. photon mapping, though biased at finite <code>N</code>.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                A 5-bounce path integrates over a <strong>10-dimensional</strong> space (2 angles per bounce). A Riemann
                grid with just 10 ticks per axis would require <code>10¹⁰</code> rays per pixel! Monte Carlo skips the
                grid entirely by drawing random paths and dividing each sample by its probability <code>p(X_i)</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-1-2-s2',
          title: 'The Brutal O(1 / √N) Convergence Law',
          subtitle: 'Every halving of visual noise demands 4× as many rays.',
          tag: 'Diagram',
          visual: <McConvergenceSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Since variance shrinks as <code>σ² / N</code>, standard deviation (visual noise amplitude) shrinks only
                as <code>σ / √N</code>. Brute-forcing from 16 spp to 1024 spp costs <strong>64×</strong> longer render
                time just to shrink noise by <strong>8×</strong>.
              </p>
              <p>
                That is why modern graphics obsesses over shrinking the <em>numerator</em> <code>σ</code> (using
                Importance Sampling, MIS, Blue Noise, ReSTIR) instead of blindly throwing more samples at <code>N</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-1-2-s3',
          title: 'Worked Example: 4-Sample Integral Estimate',
          subtitle: 'Estimating I = ∫₀¹ 3x² dx (true value = 1.000) using uniform p(x) = 1.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Samples X = [0.10, 0.45, 0.72, 0.90], p(x) = 1</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>i</th>
                    <th style={{ padding: 6 }}>X_i</th>
                    <th style={{ padding: 6 }}>f(X_i) = 3X_i²</th>
                    <th style={{ padding: 6 }}>f(X_i) / p(X_i)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: 6 }}>1</td><td style={{ padding: 6 }}>0.10</td><td style={{ padding: 6 }}>0.030</td><td style={{ padding: 6 }}>0.030</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: 6 }}>2</td><td style={{ padding: 6 }}>0.45</td><td style={{ padding: 6 }}>0.608</td><td style={{ padding: 6 }}>0.608</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: 6 }}>3</td><td style={{ padding: 6 }}>0.72</td><td style={{ padding: 6 }}>1.555</td><td style={{ padding: 6 }}>1.555</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: 6 }}>4</td><td style={{ padding: 6 }}>0.90</td><td style={{ padding: 6 }}>2.430</td><td style={{ padding: 6 }}>2.430</td></tr>
                  <tr><td style={{ padding: 6, fontWeight: 700 }} colSpan={3}>Average F_4 = (0.030 + 0.608 + 1.555 + 2.430) / 4</td><td style={{ padding: 6, fontWeight: 700, color: 'var(--ok)' }}>1.156 (vs 1.000)</td></tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                With uniform sampling, <code>f(x) / p(x)</code> swings wildly from <code>0.03</code> to{' '}
                <code>2.43</code>! Now imagine picking <code>p(x) = 3x²</code> (exact shape match): then{' '}
                <code>f(x)/p(x) = 1.000</code> for <em>every single sample</em>—<strong>zero variance</strong> from just
                1 sample!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-1-2-s4',
          title: 'Unbiasedness Proof & Support Violation Trap',
          subtitle: 'One missing region where p(x) = 0 silently darkens your entire render.',
          tag: 'Formal',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'\\mathbb{E}[F_N] = \\frac{1}{N} \\sum_{i=1}^N \\int \\frac{f(x)}{p(x)}\\, p(x)\\, dx = \\int f(x)\\, dx = I'}
              />
              <Callout kind="pitfall" title="Silent Bias From Zero-PDF Holes">
                If your PDF equals <code>0</code> over a tiny region where <code>f(x) &gt; 0</code> (for example,
                clamping GGX roughness or skipping back-lit lobes), <code>p(x)</code> cancels ONLY where{' '}
                <code>p(x) &gt; 0</code>—leaving your image permanently too dark even at 100,000 samples!
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Always verify your sampler’s support covers the full positive domain of the integrand. In production,
                never clamp away nonzero tails unless you explicitly accept controlled bias (such as firefly clamping at{' '}
                <code>maxLuminance = 10</code>).
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
