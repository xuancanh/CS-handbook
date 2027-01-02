import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function MicrofacetVCorSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Macroscopic surface split into microscopic mirror facets showing normal N, half-vector h, masking G1(V), and shadowing G1(L)"
    >
      <defs>
        <marker id="pbrArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pbrWarn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Half-vector alignment */}
      <g transform="translate(20, 14)">
        <rect x="0" y="0" width="355" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Half-Vector h = normalize(L + V)</text>
        <line x1="46" y1="154" x2="308" y2="154" stroke="var(--text)" strokeWidth="2.5" />
        {/* Macro normal */}
        <line x1="177" y1="154" x2="177" y2="48" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" />
        <text x="185" y="54" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">N</text>
        {/* V and L */}
        <line x1="177" y1="154" x2="92" y2="74" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#pbrArr)" />
        <text x="76" y="70" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">V</text>
        <line x1="177" y1="154" x2="280" y2="96" stroke="var(--warn)" strokeWidth="2.4" markerEnd="url(#pbrWarn)" />
        <text x="288" y="96" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">L</text>
        {/* Half vector */}
        <line x1="177" y1="154" x2="198" y2="56" stroke="var(--purple)" strokeWidth="2.6" />
        <text x="208" y="64" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">h</text>
        <text x="177" y="175" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Only microfacets whose normal equals h bounce L straight into V!</text>
      </g>

      {/* Right: Masking & Shadowing */}
      <g transform="translate(405, 14)">
        <rect x="0" y="0" width="355" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Smith Geometry G (Shadowing &amp; Masking)</text>
        {/* Jagged microfacets */}
        <polyline points="42,148 84,116 118,144 164,86 206,138 258,92 314,148" fill="var(--bg-elevated)" stroke="var(--text-secondary)" strokeWidth="2.2" />
        {/* Blocked light ray (shadowing) */}
        <line x1="296" y1="54" x2="232" y2="115" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
        <text x="275" y="62" fontSize="9.5" fontWeight="700" fill="var(--danger)">Shadowed (L blocked)</text>
        {/* Blocked view ray (masking) */}
        <line x1="48" y1="68" x2="146" y2="110" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 3" />
        <text x="64" y="62" fontSize="9.5" fontWeight="700" fill="var(--purple)">Masked (V blocked)</text>
        <text x="177" y="175" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">G keeps grazing specular energy strictly &le; 1.0 (no white rims!)</text>
      </g>
    </svg>
  );
}

const PBR_COOK_TORRANCE_CODE = `// Production Cook-Torrance GGX specular + Lambert diffuse (Height-Correlated Smith)
float D_GGX(float NoH, float a2) {
  float d = (NoH * a2 - NoH) * NoH + 1.0f;
  return a2 / (3.14159265f * d * d + 1e-7f);
}

// Visibility term V = G / (4 * NoV * NoL) cancels the denominator cleanly!
float V_SmithGGXCorrelated(float NoV, float NoL, float a2) {
  float ggxV = NoL * sqrtf(NoV * NoV * (1.0f - a2) + a2);
  float ggxL = NoV * sqrtf(NoL * NoL * (1.0f - a2) + a2);
  return 0.5f / (ggxV + ggxL + 1e-5f);
}

float F_Schlick_f(float VoH, float f0) {
  float x = 1.0f - VoH;
  return f0 + (1.0f - f0) * (x * x * x * x * x);
}`;

export const radiometryToCookTorranceTopic: Topic = {
  id: 'radiometry-to-cook-torrance',
  number: '6.1',
  title: 'Rendering Equation & Cook–Torrance GGX BRDF',
  summary:
    'Kajiya’s rendering equation, Helmholtz reciprocity, energy conservation (why Lambert has 1/π), and deriving the GGX (D), Schlick (F), and height-correlated Smith (V) microfacet model.',
  status: 'ready',
  sections: [
    {
      id: 'rendering-eq-conservation',
      number: '6.1.1',
      title: 'Energy Conservation, Helmholtz Reciprocity & Lambert 1/π',
      depth: 'concept',
      summary:
        'The three laws every physically based BRDF obeys so materials never glow impossibly under bright HDR lighting.',
      terms: ['BRDF', 'Rendering Equation', 'Energy Conservation', 'Helmholtz Reciprocity', 'Lambertian 1/π'],
      slides: [
        {
          id: 'gfx-c6-brdf-primer',
          title: 'Physically Based Shading: A Vocabulary Primer',
          subtitle: 'Old Blinn–Phong artists guessed shininess knobs; PBR enforces energy conservation automatically.',
          tag: 'Primer',
          fragments: 3,
          takeaway: 'Every valid BRDF satisfies: (1) Non-negative f_r ≥ 0, (2) Helmholtz reciprocity f_r(ω_i, ω_o) = f_r(ω_o, ω_i), and (3) Energy conservation ∫ f_r cosθ dω ≤ 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MathFormula display tex={'L_o(\\omega_o) = L_e(\\omega_o) + \\int_{\\Omega^+} f_r(\\omega_i, \\omega_o)\\, L_i(\\omega_i)\\, (n \\cdot \\omega_i)\\, d\\omega_i'} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">BRDF f_r (1/sr)</div>
                    <div style={{ fontSize: 12 }}>Ratio of outgoing radiance <code>L_o</code> to incoming differential irradiance <code>L_i cos&theta; d&omega;</code>.</div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Energy Conservation</div>
                    <div style={{ fontSize: 12 }}>Total reflected light over the hemisphere &Omega;&sup;+ can never exceed incoming energy (<code>&le; 1</code>).</div>
                  </div>
                </Fragment>
                <Fragment index={3}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Helmholtz Reciprocity</div>
                    <div style={{ fontSize: 12 }}>Swapping light and camera directions leaves <code>f_r</code> unchanged — required for bidirectional path tracers!</div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of the Rendering Equation as a simple weighted sum over the sky dome (<code>&Omega;+</code>): for every incoming light direction <code>&omega;_i</code>, multiply incoming brightness <code>L_i</code> by cosine tilt <code>(n·&omega;_i)</code> and surface reflectivity <code>f_r</code>.
            </p>
          ),
        },
        {
          id: 'gfx-c6-lambert-worked',
          title: 'Worked Proof: Why Diffuse Lambertian BRDF Must Divide by π',
          subtitle: 'Hand-integrating cos(θ) over the upper hemisphere.',
          tag: 'Proof',
          visual: (
            <Derivation
              title="Energy Conservation Forces f_Lambert = ρ / π"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Suppose a perfectly matte surface reflects constant f_r = c in all directions',
                  tex: '\\int_{\\Omega^+} c\\,\\cos\\theta\\,d\\omega = c \\int_0^{2\\pi}\\! d\\phi \\int_0^{\\pi/2} \\cos\\theta\\sin\\theta\\,d\\theta',
                  note: 'Spherical coordinates give solid angle dω = sinθ dθ dφ.',
                },
                {
                  label: 'Evaluate the azimuth and polar integrals',
                  tex: '= c \\cdot (2\\pi) \\cdot \\left[\\tfrac{1}{2}\\sin^2\\theta\\right]_0^{\\pi/2} = c \\cdot \\pi',
                  note: 'The cosine-weighted hemisphere integral equals exactly π (NOT 2π!).',
                },
                {
                  label: 'Set total reflected fraction equal to albedo ρ ∈ [0, 1]',
                  tex: 'c\\,\\pi = \\rho \\implies f_{\\text{Lambert}} = \\frac{\\rho}{\\pi}',
                  note: 'Forgetting 1/π makes diffuse surfaces emit 3.14× too much light — breaking energy conservation!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Remember the quick sanity check for artists: realistic charcoal albedo is ~<code>0.04</code> linear (not pure 0), and fresh snow is ~<code>0.85–0.90</code> linear (never 1.0!).
            </p>
          ),
        },
      ],
    },
    {
      id: 'cook-torrance-ggx',
      number: '6.1.2',
      title: 'Cook–Torrance Microfacet BRDF: GGX (D), Schlick (F), Smith (G)',
      depth: 'mechanism',
      summary:
        'Modeling rough surfaces as statistical mirrors, computing D_GGX, F_Schlick, and G_Smith by hand, and shipping the NaN-safe height-correlated Visibility term.',
      terms: ['Microfacet', 'Half-Vector (h)', 'GGX / Trowbridge-Reitz', 'Schlick Fresnel', 'Height-Correlated Smith', 'Disney α = r²'],
      slides: [
        {
          id: 'gfx-c6-micro-svg',
          title: 'Microfacet Geometry: Half-Vector h & Masking-Shadowing',
          subtitle: 'Every pixel covers millions of microscopic mirror facets tilted randomly around N.',
          tag: 'Diagram',
          visual: <MicrofacetVCorSvg />,
          notes: (
            <ol>
              <li><strong>D(h) — Normal Distribution Function (GGX):</strong> What fraction of microfacets point strictly along half-vector <code>h = normalize(L+V)</code>? GGX has a long, soft highlight tail that looks far more realistic than Beckmann or Blinn–Phong!</li>
              <li><strong>F(V·h) — Schlick Fresnel:</strong> Fraction of light reflected vs. refracted into the surface. Always approaches <code>1.0</code> at grazing angles!</li>
              <li><strong>G(L, V) — Smith Masking-Shadowing:</strong> Fraction of aligned facets NOT blocked by neighboring peaks from either the light (<em>shadowing</em>) or the camera (<em>masking</em>).</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c6-ggx-worked',
          title: 'Worked Example: Evaluating Cook–Torrance GGX by Hand',
          subtitle: 'Plastic (F0 = 0.04), perceptual roughness r = 0.5 (α = r² = 0.25), N·H = 1, N·V = N·L = 0.5, V·H = 0.5.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MathFormula display tex={'f_{\\text{spec}}(L, V) = \\frac{D(h)\\; F(V \\cdot h)\\; G(L, V)}{4\\,(N \\cdot V)\\,(N \\cdot L)}'} />
              <div className="panel-box" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.2, lineHeight: 1.8 }}>
                a&sup2; = &alpha;&sup2; = 0.25&sup2; = <strong>0.0625</strong> &nbsp;(Disney perceptually linear roughness r = 0.5)<br />
                D_GGX(N&middot;H=1) = a&sup2; / (&pi; &middot; a⁴) = 1 / (&pi; &middot; 0.0625) = <strong>5.093</strong><br />
                F_Schlick(V&middot;H=0.5, F0=0.04) = 0.04 + 0.96&middot;(0.5)&sup5; = 0.04 + 0.03 = <strong>0.070</strong><br />
                G1_Smith(0.5, k=0.281) = 0.5 / (0.5&middot;0.719 + 0.281) = <strong>0.781</strong> &rArr; G = 0.781&sup2; = <strong>0.610</strong><br />
                f_spec = (5.093 &times; 0.070 &times; 0.610) / (4 &times; 0.5 &times; 0.5) = <strong>0.217</strong>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                Notice the <strong>Disney remapping &alpha; = r&sup2;</strong>: artists drag a roughness slider smoothly from 0 (mirror) to 1 (chalk), while shaders square it so specular highlights expand perceptually evenly!
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Firefly / NaN protection:</strong> At <code>r = 0.0</code>, <code>&alpha; = 0</code> causes <code>0 / 0</code> in GGX when <code>N·H = 1</code>! Production engines always clamp perceptual roughness to <code>max(r, 0.045)</code> (Filament) and add tiny <code>1e-5</code> epsilons to denominators.
            </p>
          ),
        },
        {
          id: 'gfx-c6-pbr-code',
          title: 'Production Height-Correlated Smith GGX Shader',
          subtitle: 'Combining G and the 4(N·V)(N·L) denominator into one faster, more accurate Visibility term V.',
          tag: 'Code',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <CodeWalkthrough
                title="Heitz 2014 Height-Correlated Smith-GGX (Filament / Frostbite / UE5)"
                filename="cook_torrance.c"
                language="c"
                code={PBR_COOK_TORRANCE_CODE}
                steps={[
                  { title: 'Stable GGX denominator', lines: [2, 5], explanation: 'Writing (NoH*a2 - NoH)*NoH + 1 avoids catastrophic cancellation in FP16 at mirror roughness!', tag: 'D_GGX' },
                  { title: 'Correlated Visibility V', lines: [8, 12], explanation: 'Correlated heights are more physically accurate than separable G1(V)*G1(L) AND cancel 4*NoV*NoL algebraically!', tag: 'V_GGX' },
                  { title: 'Schlick 5th-power Fresnel', lines: [14, 17], explanation: 'Fast polynomial approximation replacing full complex-IOR Fresnel equations.', tag: 'F' },
                ]}
              />
              <Callout kind="pitfall" title="Classic FP16 Mobile Shader Bug: Specular Square Artifacts">
                On mobile GPUs running <code>half</code> (FP16), <code>D_GGX</code> with roughness &lt; 0.04 overflows 65,504 to <strong>+Inf / NaN</strong>, which bloom smears into blinding black or white squares across the entire screen! Use <code>1.0 - NoH*NoH</code> (or Lagrange cross-product <code>length(cross(N, H))</code>) to preserve FP16 precision near 1.0!
              </Callout>
              <CheckQuestion
                prompt="Why does modern Frostbite/Filament/UE5 code compute a Visibility function V_SmithGGXCorrelated instead of separately computing G and dividing by 4(N·V)(N·L)?"
                options={[
                  { id: 'a', label: 'It cancels 4(N·V)(N·L) algebraically (saving divides & avoiding 0/0 singularities) while modeling correlated microfacet heights.' },
                  { id: 'b', label: 'It replaces the need for a Normal Distribution Function D.' },
                  { id: 'c', label: 'It disables Fresnel reflection at grazing angles.' },
                  { id: 'd', label: 'It converts metals automatically into dielectrics.' },
                ]}
                correctId="a"
                explanation="Height-correlated Smith visibility embeds 1/(4 NoV NoL) directly into V, preventing divide-by-zero instability at grazing angles while matching Heitz's reference microfacet height correlation."
              />
            </div>
          ),
          notes: (
            <p>
              Also note the subtle shift in <strong>2024–2026 OpenPBR / MaterialX</strong>: modern engines agree on <code>F0</code> + roughness + correlated Smith-GGX, standardizing material interchange cleanly across Blender, USD, Unreal, and Filament!
            </p>
          ),
        },
      ],
    },
  ],
};
