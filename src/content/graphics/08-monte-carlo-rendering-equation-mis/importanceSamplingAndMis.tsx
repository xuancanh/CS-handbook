import type { Topic } from '@/types/content';
import { CodeWalkthrough, Derivation, MathFormula } from '@/primitives';
import { VeachMisVarianceLab } from './labs/VeachMisVarianceLab';

const MIS_CODE = `// Veach Power Heuristic (beta = 2) for 2 strategies: Light (n1) & BRDF (n2)
static inline float powerHeuristic(int n1, float pdf1, int n2, float pdf2) {
    float a = (float)n1 * pdf1;
    float b = (float)n2 * pdf2;
    float a2 = a * a;
    float b2 = b * b;
    return a2 / (a2 + b2 + 1e-12f);
}

// Direct light estimate at hit point x (1 light sample + 1 BRDF sample)
Vec3 evalDirectMis(Hit x, Scene s) {
    Vec3 L = {0, 0, 0};

    // 1. Sample area light -> returns point y, pdfLight (solid angle)
    LightSample ls = sampleLightSolidAngle(s, x);
    if (!occluded(x, ls.y)) {
        float pdfBrdf = evalBrdfPdf(x, ls.wi);
        float w = powerHeuristic(1, ls.pdf, 1, pdfBrdf);
        L = add(L, scale(evalBrdf(x, ls.wi) * ls.Le * ls.cosTheta, w / ls.pdf));
    }

    // 2. Sample BRDF lobe -> returns wi, pdfBrdf
    BrdfSample bs = sampleBrdf(x);
    Hit lh = traceRay(x, bs.wi);
    if (lh.isLight) {
        float pdfLight = evalLightSolidAnglePdf(s, x, lh);
        float w = powerHeuristic(1, bs.pdf, 1, pdfLight);
        L = add(L, scale(bs.f * lh.Le * bs.cosTheta, w / bs.pdf));
    }
    return L;
}`;

export const importanceSamplingAndMisTopic: Topic = {
  id: 'importance-sampling-and-mis',
  number: '8.2',
  title: 'Importance Sampling & Veach MIS',
  summary:
    'Inversion-method sampling, cosine-weighted hemisphere & GGX VNDF strategies, Veach’s balance & power heuristics, and eliminating fireflies when light and BRDF lobes disagree.',
  status: 'ready',
  sections: [
    {
      id: '8-2-1-importance-sampling',
      number: '8.2.1',
      title: 'Importance Sampling & the Inversion Method',
      depth: 'mechanism',
      summary:
        'Drawing samples proportional to the integrand via CDF inversion, Malley’s cosine-weighted disk projection, and modern GGX VNDF sampling.',
      terms: ['Importance Sampling', 'CDF', 'Inversion Method', 'Cosine-Weighted', 'VNDF', 'Jacobian'],
      slides: [
        {
          id: 'gfx-8-2-1-s1',
          title: 'Shaping Your Dice: Inverse CDF Method',
          subtitle: 'Feed uniform random u ∈ [0, 1] into F⁻¹(u) to match any target curve p(x).',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="1D Inversion Method → Cosine-Weighted Hemisphere"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Compute CDF from normalized PDF',
                  tex: 'F(x) = \\int_{-\\infty}^{x} p(t)\\, dt \\in [0, 1]',
                  note: 'Since p(t) ≥ 0, F(x) is monotonically increasing—perfectly invertible.',
                },
                {
                  label: 'Invert uniform draw u ~ U[0, 1]',
                  tex: 'X = F^{-1}(u) \\implies P(X \\le x) = P(u \\le F(x)) = F(x)',
                  note: 'The output X naturally follows exact density p(x) without rejecting a single sample!',
                },
                {
                  label: 'Apply to cosine-weighted hemisphere',
                  tex: 'p(\\omega) = \\frac{\\cos\\theta}{\\pi} \\implies r = \\sqrt{u_1},\\quad \\phi = 2\\pi u_2,\\quad z = \\sqrt{1 - u_1}',
                  note: 'Malley’s method: pick a uniform point on a unit disk and lift straight up to the dome. Weight f·cos/p simplifies cleanly to albedo ρ!',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Cosine-weighted sampling cancels the <code>cos θ / π</code> factor completely out of a Lambertian
                bounce! Every bounce simply multiplies throughput by surface albedo <code>ρ</code>.
              </p>
              <p>
                For glossy metals and plastics, modern path tracers use <strong>GGX VNDF</strong> (Sampling the
                Distribution of Visible Normals, Heitz 2018 / Dupuy 2023 bounded VNDF) so rays never waste effort
                bouncing beneath the grazing microfacet horizon.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-2-1-s2',
          title: 'Worked Example: Uniform vs. Cosine-Weighted Bounce',
          subtitle: 'Comparing f·cos/p variance at grazing angle θ = 80° vs. straight overhead θ = 10°.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Lambertian White Surface (ρ = 1.0 → f_r = 1/π)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>Ray Angle θ</th>
                    <th style={{ padding: 6 }}>cos θ</th>
                    <th style={{ padding: 6 }}>Uniform p = 1/(2π)</th>
                    <th style={{ padding: 6 }}>Cosine p = cos θ / π</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>10° (bright overhead)</td>
                    <td style={{ padding: 6 }}>0.985</td>
                    <td style={{ padding: 6, color: 'var(--warn)' }}>f·cos/p = 1.970</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>f·cos/p = 1.000</td>
                  </tr>
                  <tr>
                    <td style={{ padding: 6 }}>80° (nearly black graze)</td>
                    <td style={{ padding: 6 }}>0.174</td>
                    <td style={{ padding: 6, color: 'var(--warn)' }}>f·cos/p = 0.347</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>f·cos/p = 1.000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how flat cosine-weighted weights are: literally <code>1.000</code> at every angle! Uniform
                sampling wastes rays at grazing angles and spikes nearly 6× higher overhead.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-2-1-s3',
          title: 'Why a Single Importance Sampler Always Fails Somewhere',
          subtitle: 'Light sampling hates mirrors; BRDF sampling hates pinprick light bulbs.',
          tag: 'Motivation',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Light Sampling Fails on Mirrors</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  Imagine a huge bright panel hanging over a mirror-smooth floor (<code>α = 0.01</code>). Most points
                  picked on the big panel miss the razor-thin reflection spike; the 1 in 1,000 ray that hits it divides
                  by tiny <code>p_L</code> and erupts into a blinding firefly!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">BRDF Sampling Fails on Small Lights</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  Imagine a tiny bright LED above a rough chalk floor (<code>α = 1.0</code>). Random cosine rays almost
                  never hit the 1 cm LED—leaving 99.9% of pixels pitch black and a few pixels exploding bright white.
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                No single PDF knows the product <code>f_r · L_i</code> in advance. Eric Veach’s 1995 thesis solved this
                elegantly: draw from <strong>both</strong> PDFs and weight each sample automatically by how well its
                strategy matches the exact direction it hit!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '8-2-2-veach-mis',
      number: '8.2.2',
      title: 'Veach Multiple Importance Sampling (MIS)',
      depth: 'internals',
      summary:
        'Combining multiple sampling strategies without bias using Veach’s Balance and Power Heuristics (β = 2), exact numeric firefly cancellation, and live variance lab.',
      terms: ['MIS', 'Balance Heuristic', 'Power Heuristic', 'Veach Weight', 'Firefly Suppression'],
      slides: [
        {
          id: 'gfx-8-2-2-s1',
          title: 'Balance & Power Heuristics',
          subtitle: 'Provably near-optimal weighting across any number of sampling techniques.',
          tag: 'Formal',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'w_s(x) = \\frac{\\bigl(n_s\\, p_s(x)\\bigr)^\\beta}{\\sum_{k=1}^{M} \\bigl(n_k\\, p_k(x)\\bigr)^\\beta}, \\qquad \\sum_{s=1}^{M} w_s(x) = 1'}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Balance Heuristic (β = 1)</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    No linear combination of weights can beat the balance heuristic’s worst-case variance by more than
                    an additive factor. Weights sum to exactly <code>1</code> at every <code>x</code>, keeping the
                    estimator strictly unbiased!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Power Heuristic (β = 2)</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    Squaring the PDFs aggressively suppresses whichever strategy only stumbled onto <code>x</code> by
                    dumb luck—sharpening variance reduction whenever one technique strongly dominates.
                  </p>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 11.8, color: 'var(--text-muted)' }}>
                Variables: <code>n_s</code> = number of samples drawn from technique <code>s</code>;{' '}
                <code>p_s(x)</code> = PDF that technique <code>s</code> assigns to sample <code>x</code> (both PDFs
                MUST be in the <strong>same measure</strong>, usually solid angle!).
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                The single most common MIS bug in real engines is mixing measures: evaluating <code>p_light</code> per
                unit <em>area</em> while evaluating <code>p_brdf</code> per unit <em>solid angle</em>. Always convert
                area PDFs using <code>p_ω = p_A · r² / cos θ_light</code> before computing weights!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-2-2-s2',
          title: 'Worked Example: How MIS Kills a 100× Firefly',
          subtitle: 'Comparing naive 50/50 averaging against Balance (β = 1) and Power (β = 2) weights.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Light sample lands on tiny glossy highlight: p_L = 0.05, p_B = 5.00, f·L = 10</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>Weighting Scheme</th>
                    <th style={{ padding: 6 }}>w_L(x)</th>
                    <th style={{ padding: 6 }}>Weighted Spike w_L · (f·L / p_L)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>Light Sampling Only</td>
                    <td style={{ padding: 6 }}>1.0000</td>
                    <td style={{ padding: 6, color: 'var(--danger)' }}>200.0 (blinding firefly!)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>Naive 50/50 Average</td>
                    <td style={{ padding: 6 }}>0.5000</td>
                    <td style={{ padding: 6, color: 'var(--warn)' }}>100.0 (still awful!)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>Balance Heuristic (β = 1)</td>
                    <td style={{ padding: 6 }}>0.05 / 5.05 = 0.0099</td>
                    <td style={{ padding: 6, color: 'var(--accent)' }}>1.98 (101× quieter!)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: 6 }}>Power Heuristic (β = 2)</td>
                    <td style={{ padding: 6 }}>0.0025 / 25.0025 = 0.0001</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>0.02 (completely gone!)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Stare at that last row—it is one of the most magical tricks in computer science. Because the BRDF
                sampler already has <code>p_B = 5.00</code> there, it will cleanly handle that peak, while the Power
                Heuristic multiplies the lucky light-sampler spike by <code>0.0001</code>—turning a <code>200.0</code>{' '}
                firefly into <code>0.02</code>!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-2-2-s3',
          title: 'Production C Implementation of Direct MIS',
          subtitle: 'Exact dual-sampling loop matching PBRT and Cycles.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Two-Strategy Direct Lighting with Power Heuristic"
              filename="direct_mis.c"
              language="c"
              code={MIS_CODE}
              steps={[
                {
                  title: 'Compute squared weighted PDFs',
                  lines: [2, 3, 4, 5, 6, 7],
                  explanation:
                    'Add a tiny epsilon (1e-12) only to avoid 0/0 NaNs; note n1 and n2 scale each strategy’s share of total rays.',
                },
                {
                  title: 'Light sample weighted against BRDF PDF',
                  lines: [14, 15, 16, 17, 18, 19],
                  explanation:
                    'Pick a point on the light, test shadow visibility, then ask the BRDF: "what was the probability YOU would have picked this direction?"',
                },
                {
                  title: 'BRDF sample weighted against Light PDF',
                  lines: [22, 23, 24, 25, 26, 27],
                  explanation:
                    'Trace a glossy ray; ONLY if it hits a light do we compute the light’s solid-angle PDF and apply the complementary MIS weight.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice that for a perfect Dirac delta mirror (roughness = 0), <code>pdfBrdf = ∞</code> along the mirror
                direction, so <code>w_light = 0</code> and <code>w_brdf = 1</code> automatically!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-2-2-s4',
          title: 'Interactive Lab: Veach MIS Variance',
          subtitle: 'Shrink σ_L and σ_B until lobes barely overlap, then compare Light-only, BRDF-only, Naive 50/50, and MIS Power (β = 2).',
          tag: 'Lab',
          visual: <VeachMisVarianceLab />,
          notes: (
            <div className="study-notes">
              <p>
                Try lowering both widths to <code>0.05</code> and observe the huge red/orange RMSE bars for single
                strategies and naive averaging—while both MIS bars stay flat and clean. Also drag the{' '}
                <strong>Russian Roulette survival probability</strong> slider down to <code>0.20</code> to see variance
                jump <strong>5×</strong>!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
