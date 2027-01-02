import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, MathFormula, StateTrace } from '@/primitives';
import { PathTraceBvhRestirLab } from './labs/PathTraceBvhRestirLab';

const PATH_LOOP_CODE = `// Unbiased iterative path tracer with Next Event Estimation (NEE) + MIS
Vec3 tracePath(Ray ray, Scene s, Rng* rng) {
    Vec3 L = {0, 0, 0};       // accumulated radiance
    Vec3 beta = {1, 1, 1};    // cumulative path throughput
    float prevBrdfPdf = 0.0f;
    bool prevSpecular = true; // camera ray counts like specular for emission

    for (int bounce = 0; bounce < MAX_BOUNCES; ++bounce) {
        Hit hit = intersectBVH(s, ray);
        if (!hit.valid) { L += beta * evalEnvMap(ray.dir); break; }

        // Add emission ONLY with MIS weight (avoid double-counting NEE!)
        if (hit.isEmissive) {
            float w = prevSpecular ? 1.0f : powerMis(prevBrdfPdf, lightPdf(hit));
            L += beta * hit.Le * w;
        }

        // Next Event Estimation: direct shadow ray to a sampled light
        L += beta * sampleDirectLightMIS(s, hit, rng);

        // Indirect bounce via BRDF importance sampling
        BrdfSample bs = sampleBrdf(hit, -ray.dir, rng);
        if (bs.pdf <= 1e-6f) break;
        beta *= bs.f * bs.cosTheta / bs.pdf;
        prevBrdfPdf = bs.pdf;
        prevSpecular = bs.isDelta;
        ray = offsetRay(hit.pos, hit.geomNormal, bs.wi);

        // Russian Roulette after bounce 3
        if (bounce >= 3) {
            float p = clamp(maxComp(beta), 0.05f, 0.95f);
            if (rand01(rng) > p) break;
            beta /= p;
        }
    }
    return L;
}`;

export const pathTracingAndRestirTopic: Topic = {
  id: 'path-tracing-and-restir',
  number: '9.2',
  title: 'Path Tracing, NEE & ReSTIR DI/GI',
  summary:
    'Iterative path tracing without double-counting light emission, Weighted Reservoir Sampling (WRS), ReSTIR DI & GI spatiotemporal reuse, and the Jacobian bias guardrails.',
  status: 'ready',
  sections: [
    {
      id: '9-2-1-path-tracing-nee',
      number: '9.2.1',
      title: 'Path Tracing with Next Event Estimation (NEE)',
      depth: 'mechanism',
      summary:
        'Why blind BSDF rays struggle indoors, connecting every vertex explicitly to lights (NEE), preventing 2× double-counting brightness, and full iterative path loop walkthrough.',
      terms: ['Path Tracing', 'NEE', 'Double-Counting', 'Throughput', 'Shadow Ray'],
      slides: [
        {
          id: 'gfx-9-2-1-s1',
          title: 'Iterative Path Tracer + NEE + MIS',
          subtitle: 'Every production path tracer boils down to these ~35 lines of code.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Core Path-Tracing Loop (PBRT / Cycles Style)"
              filename="path_trace.c"
              language="c"
              code={PATH_LOOP_CODE}
              steps={[
                {
                  title: 'Prevent double-counting direct emission',
                  lines: [12, 13, 14, 15, 16],
                  explanation:
                    'Because the previous bounce already shot an NEE shadow ray toward lights, adding raw hit.Le directly would count every light TWICE! MIS cleanly splits energy between the NEE shadow ray and the lucky BRDF hit.',
                },
                {
                  title: 'Next Event Estimation (NEE) shadow ray',
                  lines: [18, 19],
                  explanation:
                    'At every non-specular vertex, explicitly sample a light surface point and fire one shadow ray—bringing bright direct light immediately even through tiny keyholes.',
                },
                {
                  title: 'Update path throughput & bounce',
                  lines: [21, 22, 23, 24, 25, 26, 27],
                  explanation:
                    'Multiply cumulative throughput β by f·cos/pdf, offset the new ray origin safely along the geometric normal, and repeat.',
                },
                {
                  title: 'Russian Roulette termination',
                  lines: [29, 30, 31, 32, 33, 34],
                  explanation:
                    'Wait until bounce ≥ 3 so primary/first-indirect bounces stay clean, then terminate dim rays with clamped p ∈ [0.05, 0.95].',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice <code>prevSpecular = true</code> on the very first camera ray! Why? Camera rays never perform NEE
                against the light bulb itself, so if the player stares straight at a glowing lamp, we MUST add{' '}
                <code>100%</code> of its emission (<code>w = 1.0</code>).
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-2-1-s2',
          title: 'Worked Example: 2-Bounce Throughput Decay',
          subtitle: 'Tracking RGB path weight β from eye → red floor → white wall → ceiling light.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Cosine-Weighted Diffuse Bounces (f·cos/pdf = albedo ρ)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>Vertex</th>
                    <th style={{ padding: 6 }}>Surface Albedo</th>
                    <th style={{ padding: 6 }}>Updated β (RGB)</th>
                    <th style={{ padding: 6 }}>NEE Contribution (Le = 10)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>0 (Eye hit)</td>
                    <td style={{ padding: 6 }}>Red [0.8, 0.2, 0.2]</td>
                    <td style={{ padding: 6 }}>[1.00, 1.00, 1.00]</td>
                    <td style={{ padding: 6 }}>Direct lit red floor!</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>1 (Wall hit)</td>
                    <td style={{ padding: 6 }}>White [0.8, 0.8, 0.8]</td>
                    <td style={{ padding: 6 }}>[0.80, 0.20, 0.20]</td>
                    <td style={{ padding: 6, color: 'var(--danger)' }}>Pink color bleed [0.64, 0.16, 0.16]·E</td>
                  </tr>
                  <tr>
                    <td style={{ padding: 6 }}>2 (Ceiling)</td>
                    <td style={{ padding: 6 }}>Light [Le = 10]</td>
                    <td style={{ padding: 6 }}>[0.64, 0.16, 0.16]</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>MIS-weighted indirect hit</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Color bleeding happens completely automatically! Because the ray bounced off the red floor,{' '}
                <code>β</code> turned <code>[0.8, 0.2, 0.2]</code>, naturally tinting the white wall faintly pink when
                the second bounce connects to the overhead lamp.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-2-1-s3',
          title: 'Retrieval Check: Double-Counting Lights',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You add Next Event Estimation (NEE) to a brute-force path tracer without modifying the emission line `if (hit.isEmissive) L += beta * hit.Le;`. How does the resulting image look compared to ground truth?"
              options={[
                { id: 'a', label: 'Completely black because shadow rays cancel out primary rays' },
                { id: 'b', label: 'Missing all indirect color bleeding past bounce 2' },
                { id: 'c', label: 'Identical mean brightness, only slightly noisier near mirrors' },
                { id: 'd', label: 'Too bright — diffuse direct lighting is roughly doubled because both NEE and random BRDF hits add the same light' },
              ]}
              correctId="d"
              explanation="NEE already estimates direct light at every non-specular vertex. Keeping un-weighted hit.Le adds that same energy a second time whenever the indirect BRDF ray happens to hit a light source. Either zero out emission on non-specular bounces or blend both via Veach MIS."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Checking your path tracer against a <strong>naive brute-force reference render</strong> (NEE off,
                16,384 spp) in a Cornell Box is the gold-standard unit test for catching double-counting or missing
                cosine factors!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '9-2-2-restir-di-gi',
      number: '9.2.2',
      title: 'ReSTIR DI & GI Reservoir Resampling',
      depth: 'sota',
      summary:
        'Sampling among millions of dynamic emissive triangles in real time with O(1) memory per pixel via Weighted Reservoir Sampling, spatiotemporal reuse, and Jacobian bias correction.',
      terms: ['ReSTIR', 'RIS', 'WRS', 'Reservoir', 'Target PDF', 'Jacobian', 'ReSTIR GI'],
      slides: [
        {
          id: 'gfx-9-2-2-s1',
          title: 'Why ReSTIR Revolutionized Real-Time Path Tracing',
          subtitle: 'Sharing lucky light discoveries across neighboring pixels and frames in O(1) memory.',
          tag: 'Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'\\text{Reservoir } R = (y,\\; w_{\\text{sum}},\\; M,\\; W), \\qquad W = \\frac{1}{\\hat{p}(y)} \\cdot \\frac{w_{\\text{sum}}}{M}'}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Reservoir Fields (16–32 Bytes)</div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.2 }}>
                    <li><code>y</code>: single winning light sample (or indirect hit point for ReSTIR GI).</li>
                    <li><code>w_sum</code>: running sum of importance weights seen so far.</li>
                    <li><code>M</code>: total candidate count merged into this reservoir.</li>
                    <li><code>W</code>: unbiased contribution weight applied during shading!</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">The Reuse Multiplier</div>
                  <p style={{ margin: 0, fontSize: 12.2 }}>
                    Draw <code>M = 32</code> cheap unshadowed candidates → test shadow ray on ONLY <strong>1</strong>{' '}
                    winner → merge with last frame’s pixel (<code>M = 20×</code>) + 5 spatial neighbors → effective{' '}
                    <strong>thousands of light samples</strong> per pixel at <strong>1 shadow ray!</strong>
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                In Cyberpunk 2077 Overdrive and Alan Wake 2, neon city scenes contain <strong>hundreds of thousands</strong>{' '}
                of emissive triangles. Picking lights uniformly produces pure static noise. <strong>ReSTIR
                (Bitterli et al. 2020)</strong> combines <em>Resampled Importance Sampling (RIS)</em> with{' '}
                <em>streaming Weighted Reservoir Sampling (WRS)</em> so every pixel caches and shares its brightest
                visible light across time and space!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-2-2-s2',
          title: 'State Trace: Merging Two Reservoirs in ReSTIR',
          subtitle: 'Combining pixel A’s current reservoir with neighbor B’s reservoir.',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="ReSTIR Temporal/Spatial Reservoir Merge"
              columns={['Field', 'Value', 'Change']}
              steps={[
                {
                  label: 'Init',
                  summary: 'Pixel A holds Candle y=L1 after 16 local candidates.',
                  status: 'normal',
                  state: { 'R.y': 'L1 (Candle)', 'R.w_sum': '4.0', 'R.M': '16', 'R.W': '0.25' },
                },
                {
                  label: 'Read Neighbor B',
                  summary: 'Neighbor B carries Bright Sign y=L3 with M=32, W=0.80. Re-evaluate p̂_A(L3) = 5.0.',
                  status: 'normal',
                  state: { 'w_B': 'p̂_A(L3)*W_B*M_B = 128', 'R.w_sum': '4.0', 'R.M': '16', 'R.W': '0.25' },
                },
                {
                  label: 'Accept / Merge',
                  summary: 'P(swap) = 128 / 132 = 97%! Swap y → L3, add M_B.',
                  status: 'ok',
                  state: { 'R.y': 'L3 (Bright Sign)', 'R.w_sum': '132.0', 'R.M': '48', 'R.W': '132/(48*5)=0.55' },
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Two critical production guardrails keep ReSTIR clean: (1) <strong>Clamp temporal <code>M</code></strong>{' '}
                (e.g. <code>M ≤ 20·M_curr</code>) so stale history doesn’t overpower moving lights; (2) for{' '}
                <strong>ReSTIR GI</strong> (reusing full indirect bounce hits <code>x₂</code>), multiply neighbor
                weight by the solid-angle <strong>Jacobian |J|</strong> transforming from neighbor <code>x₁'</code> to
                current pixel <code>x₁</code>!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-2-2-s3',
          title: 'Interactive Lab: ReSTIR WRS & SAH BVH',
          subtitle: 'Stream lights one by one into a single reservoir, or drag the SAH split plane across two triangle clusters.',
          tag: 'Lab',
          visual: <PathTraceBvhRestirLab />,
          notes: (
            <div className="study-notes">
              <p>
                Click <strong>Stream Next Light</strong> repeatedly to watch how <strong>Bright Sign (w = 25.6)</strong>{' '}
                and <strong>Headlight (w = 16.0)</strong> dominate the winning slot while keeping <code>W</code> scaled
                exactly to stay unbiased. Then flip to <strong>SAH BVH Splits</strong> and see how splitting cleanly in
                the empty gap at <strong>#4</strong> beats every other split!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
