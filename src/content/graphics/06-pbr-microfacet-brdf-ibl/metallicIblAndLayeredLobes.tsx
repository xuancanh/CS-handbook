import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
import { GgxMicrofacetBrdfLab } from './labs/GgxMicrofacetBrdfLab';

function SplitSumIblSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Karis Split-Sum Image-Based Lighting pipeline turning an HDR environment cubemap into an irradiance map, roughness pre-filtered mip chain, and 2D BRDF DFG LUT"
    >
      <defs>
        <marker id="iblArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* HDR Env Cubemap */}
      <rect x="20" y="66" width="136" height="82" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="88" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">HDR Env Map</text>
      <text x="88" y="119" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Cubemap / Sky</text>
      <text x="88" y="136" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">(baked / dynamic)</text>

      {/* Branches */}
      <line x1="158" y1="86" x2="218" y2="48" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#iblArr)" />
      <line x1="158" y1="107" x2="218" y2="107" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#iblArr)" />

      {/* 1. Diffuse Irradiance */}
      <rect x="222" y="18" width="218" height="58" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="331" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">1. Diffuse Irradiance Map</text>
      <text x="331" y="60" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Tiny 32&sup2; cubemap or 9 SH L2 coeffs!</text>

      {/* 2. Prefiltered Specular Mips */}
      <rect x="222" y="84" width="218" height="54" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="331" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">2. Pre-Filtered Radiance Mips</text>
      <text x="331" y="124" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Mip 0 = mirror &middot; Mip 5 = rough=1.0</text>

      {/* 3. Env-independent DFG LUT */}
      <rect x="222" y="148" width="218" height="52" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="331" y="170" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">3. 2D BRDF LUT (NoV, r)</text>
      <text x="331" y="187" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Outputs (scale, bias) — baked ONCE!</text>

      {/* Combine into final PBR pixel */}
      <line x1="442" y1="47" x2="508" y2="96" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#iblArr)" />
      <line x1="442" y1="111" x2="508" y2="108" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#iblArr)" />
      <line x1="442" y1="174" x2="508" y2="122" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#iblArr)" />

      <rect x="512" y="54" width="248" height="106" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="2" />
      <text x="636" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Final Indirect Lighting (O(1)!)</text>
      <text x="636" y="104" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">diff = kD * albedo * Irr(N)</text>
      <text x="636" y="124" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">spec = Pref(R,r) * (F0*s + b)</text>
      <text x="636" y="146" textAnchor="middle" fontSize="9.5" fill="var(--ok)">3 texture lookups replace 1,000 rays!</text>
    </svg>
  );
}

const IBL_CODE = `// Karis Split-Sum IBL evaluation + Kulla-Conty / Fdez-Aguera multi-scatter boost
vec3 F0 = mix(vec3(0.04), base_color, metallic);       // Dielectric 4% vs Metal albedo
vec3 F  = F0 + (max(vec3(1.0 - roughness), F0) - F0) * pow(1.0 - NoV, 5.0);
vec3 kD = (1.0 - F) * (1.0 - metallic);                // Conductors have zero diffuse!

vec3 diffuse_ibl  = kD * base_color * texture(irradiance_map, N).rgb;
vec3 prefiltered  = textureLod(prefilter_map, R, roughness * MAX_LOD).rgb;
vec2 dfg          = texture(brdf_lut, vec2(NoV, roughness)).rg;

// Single-scatter F*s + b loses up to 40% energy at roughness=1!
// Multi-scatter compensation (Fdez-Aguera 2019) restores missing bounces:
vec3 E_ss = F0 * dfg.x + dfg.y;                        // Single-scatter energy
vec3 Fms  = E_ss * (1.0 - (dfg.x + dfg.y)) / (dfg.x + dfg.y + 1e-4);
vec3 specular_ibl = prefiltered * (E_ss + Fms * 0.5);`;

export const metallicIblAndLayeredLobesTopic: Topic = {
  id: 'metallic-ibl-and-layered-lobes',
  number: '6.2',
  title: 'Metallic–Roughness, Multi-Scattering & Split-Sum IBL',
  summary:
    'Dielectric vs. conductor physics, Kulla–Conty multi-scatter energy compensation, clearcoat & anisotropic lobes, Karis Split-Sum IBL, and the interactive GGX lab.',
  status: 'ready',
  sections: [
    {
      id: 'metallic-multiscatter-clearcoat',
      number: '6.2.1',
      title: 'Metallic–Roughness, Multi-Scattering & Clearcoat / Anisotropy',
      depth: 'internals',
      summary:
        'Why metals tint reflections and kill diffuse, why single-scatter GGX turns rough gold dark brown, and how clearcoat & anisotropic NDFs layer materials.',
      terms: ['Dielectric', 'Conductor', 'Metallic–Roughness', 'Multi-Scattering', 'Kulla–Conty', 'Clearcoat', 'Anisotropy'],
      slides: [
        {
          id: 'gfx-c6-metal-primer',
          title: 'Dielectrics vs. Conductors: The Metallic–Roughness Model',
          subtitle: 'One slider (metallic ∈ {0, 1}) switches between completely different optical physics.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Dielectrics (plastic, wood, skin) have colorless F0 ≈ 0.04 and colored diffuse; conductors (gold, copper) have colored F0 = albedo and ZERO diffuse!',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Dielectric (metallic = 0)</div>
                  <div style={{ fontSize: 12.5 }}>~4% bounces off the surface un-tinted (<code>F0 &asymp; 0.04</code>). The remaining 96% refracts inside, scatters off pigments, and exits as colored <strong>diffuse albedo</strong>.</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Conductor / Metal (metallic = 1)</div>
                  <div style={{ fontSize: 12.5 }}>Any light entering metal is instantly absorbed by free electrons — so <strong>diffuse = 0</strong>! All visible color comes from wavelength-dependent <strong>tinted specular F0</strong> (e.g. gold <code>[1.0, 0.77, 0.34]</code>).</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Two extra lobes used everywhere in 2024–2026 engines:</strong> (1) <strong>Clearcoat</strong> layers a thin dielectric lacquer (IOR 1.5, <code>F0 = 0.04</code>) over metallic car paint or wet wood. (2) <strong>Anisotropy</strong> splits scalar <code>&alpha;</code> into <code>&alpha;_x, &alpha;_y</code> along tangent/bitangent to stretch highlights across brushed steel and hair!
            </p>
          ),
        },
        {
          id: 'gfx-c6-multiscatter-metrics',
          title: 'The Dark-Rough-Metal Bug & Multi-Scatter Compensation',
          subtitle: 'Single-scatter GGX drops photons that bounce a second time between micro-valleys.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MetricChart
                title="White-Furnace Energy Reflected by Single-Scatter GGX (Target = 100%)"
                defaultScale="linear"
                items={[
                  { label: 'Roughness r = 0.2 (glossy)', value: 98, displayValue: '98% (2% lost)', tone: 'ok' },
                  { label: 'Roughness r = 0.5 (satin)', value: 86, displayValue: '86% (14% lost)', tone: 'accent' },
                  { label: 'Roughness r = 0.8 (matte)', value: 68, displayValue: '68% (32% lost)', tone: 'warn' },
                  { label: 'Roughness r = 1.0 (rough gold)', value: 57, displayValue: '57% (43% lost!)', tone: 'danger' },
                ]}
                footnote="A perfect mirror-microfacet furnace (F0 = 1.0) MUST appear uniformly white — missing energy darkens rough metals!"
              />
              <Callout kind="research" title="2024–2026 Production Fix: Kulla–Conty / Turquin / Fdez-Agüera">
                Every modern renderer (Filament, UE5 Substrate, Blender Principled BSDF v2) adds a cheap multi-scatter term computed straight from the existing 2D DFG LUT (<code>E(&mu;) = dfg.x + dfg.y</code>) — restoring full saturation and brightness to rough gold, brushed aluminum, and matte plastic!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>White Furnace Test:</strong> Surround a sphere with a uniform <code>L = 1.0</code> white sky and set <code>F0 = 1.0, metallic = 1.0</code>. If your shader is 100% energy conserving, the sphere completely <em>disappears</em> into the white background at every roughness value!
            </p>
          ),
        },
      ],
    },
    {
      id: 'split-sum-ibl',
      number: '6.2.2',
      title: 'Image-Based Lighting (Karis Split-Sum) & Interactive Lab',
      depth: 'sota',
      summary:
        'Factoring the real-time environment lighting integral into 3 O(1) texture lookups, restoring multi-scatter energy, and experimenting live in the GGX BRDF Lab.',
      terms: ['IBL', 'Split-Sum Approximation', 'Spherical Harmonics (L2)', 'DFG LUT', 'White Furnace Test'],
      slides: [
        {
          id: 'gfx-c6-ibl-svg',
          title: 'Karis Split-Sum IBL Pipeline (Unreal Engine 4 → 5)',
          subtitle: 'Pre-convolving the environment cubemap turns thousands of rays per pixel into 3 fast taps.',
          tag: 'Diagram',
          visual: <SplitSumIblSvg />,
          notes: (
            <ol>
              <li><strong>Diffuse Irradiance:</strong> Convolve the HDR sky with a cosine lobe into a tiny 32&times;32 cubemap — or pack into just <strong>9 RGB Spherical Harmonics (L2)</strong> floats (27 floats total per light probe!).</li>
              <li><strong>Prefiltered Specular Mips:</strong> Importance-sample GGX for each roughness level into mips <code>0..5</code> (assuming isotropic view <code>V = N</code> — the key Split-Sum approximation).</li>
              <li><strong>2D BRDF LUT (Environment-Independent!):</strong> Integrates Fresnel scale <code>s</code> and bias <code>b</code> once offline for all <code>(NoV, roughness)</code> pairs!</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c6-ibl-code',
          title: 'Production Split-Sum IBL Shader + Worked LUT Readout',
          subtitle: 'Checking F0 = 0.04 vs F0 = 1.0 when the LUT returns (scale = 0.72, bias = 0.05).',
          tag: 'Code',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <CodeWalkthrough
                title="Split-Sum IBL With Multi-Scatter Compensation"
                filename="ibl_split_sum.c"
                language="c"
                code={IBL_CODE}
                steps={[
                  { title: 'Metallic-roughness F0 & roughness-clamped Fresnel', lines: [2, 4], explanation: 'Using max(1 - roughness, F0) prevents rough dielectrics from glowing unnaturally white at grazing silhouettes.', tag: 'F0 / kD' },
                  { title: '3-tap Split-Sum evaluation', lines: [6, 8], explanation: 'Diffuse SH/cubemap + prefiltered specular mip + 2D DFG LUT (RG16F).', tag: 'IBL' },
                  { title: 'Multi-scatter boost', lines: [12, 14], explanation: 'Restores the energy missing from single-scatter GGX using the exact same DFG LUT sample!', tag: 'Kulla-Conty' },
                ]}
              />
              <div className="panel-box" style={{ fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                Worked LUT check: given <code>dfg = (s=0.72, b=0.05)</code>:<br />
                &bull; Plastic (<code>F0 = 0.04</code>): <code>0.04 &times; 0.72 + 0.05 = 0.079</code> (7.9% specular)<br />
                &bull; Mirror-silver (<code>F0 = 1.00</code>): <code>1.00 &times; 0.72 + 0.05 = 0.770</code> (23% lost &rarr; restored by <code>Fms</code>!)
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Staff IBL Triage:</strong> Watch out for <em>light leaks</em> through walls (fix with parallax-corrected box-projected cubemaps + SDF/probe visibility flags) and <em>cubemap edge seams</em> (always enable hardware seamless cubemap filtering!).
            </p>
          ),
        },
        {
          id: 'gfx-c6-lab-slide',
          title: 'Interactive Lab: Cook–Torrance GGX Microfacet BRDF',
          subtitle: 'Switch between dielectrics and conductors, drag roughness and clearcoat, and watch D/G/F/k_D respond live.',
          tag: 'Lab',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <GgxMicrofacetBrdfLab />
              <CheckQuestion
                prompt="You run a White Furnace Test (uniform 1.0 white sky, metallic=1.0, F0=1.0) on a standard single-scatter GGX shader. At roughness = 1.0, the sphere looks noticeably dark gray instead of blending invisibly into white. Why?"
                options={[
                  { id: 'a', label: 'The HDR sky cubemap was accidentally gamma-encoded twice.' },
                  { id: 'b', label: 'Fresnel reflection drops to zero when roughness exceeds 0.5.' },
                  { id: 'c', label: 'Single-scatter microfacet BRDFs discard rays that bounce a second time between micro-valleys; adding Kulla–Conty multi-scatter compensation restores the lost energy.' },
                  { id: 'd', label: 'Metals need a non-zero Lambertian diffuse term to reach 1.0.' },
                ]}
                correctId="c"
                explanation="As roughness increases, Smith shadowing/masking discards rays that would realistically hit another microfacet and escape on a 2nd or 3rd bounce. Multi-scatter compensation adds that missing energy back without making metals diffuse."
              />
            </div>
          ),
          notes: (
            <p>
              Try dragging <strong>View angle &theta;_v</strong> in the lab up to 80&deg; on <em>Red Plastic</em> — watch Schlick Fresnel jump toward 1.0 and turn the grazing rim nearly neutral mirror-white while <code>k_D</code> drops automatically to conserve energy!
            </p>
          ),
        },
      ],
    },
  ],
};
