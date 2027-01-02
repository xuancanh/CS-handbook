import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment } from '@/primitives';

function HomogeneousClipSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Homogeneous clipping before divide by w versus guard-band culling for triangles outside X and Y viewport bounds"
    >
      {/* Left: Why clip z_c >= 0 BEFORE dividing by w */}
      <g transform="translate(20, 14)">
        <rect x="0" y="0" width="355" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Clip Before /w (Avoids Behind-Eye Flip!)</text>
        <line x1="115" y1="36" x2="115" y2="170" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
        <text x="115" y="180" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">w_clip = 0 (eye plane)</text>
        {/* Original segment crossing eye plane */}
        <line x1="50" y1="138" x2="290" y2="68" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="4 3" />
        {/* Clipped valid part */}
        <line x1="115" y1="119" x2="290" y2="68" stroke="var(--ok)" strokeWidth="3.5" />
        <circle cx="50" cy="138" r="5" fill="var(--danger)" />
        <text x="50" y="156" textAnchor="middle" fontSize="9.5" fill="var(--danger)">w = -1</text>
        <circle cx="115" cy="119" r="5.5" fill="var(--ok)" />
        <text x="148" y="136" fontSize="9.5" fontWeight="700" fill="var(--ok)">Clipped A&prime;</text>
        <circle cx="290" cy="68" r="5" fill="var(--ok)" />
        <text x="290" y="57" textAnchor="middle" fontSize="9.5" fill="var(--ok)">w = +3</text>
      </g>

      {/* Right: Guard-Band Optimization */}
      <g transform="translate(405, 14)">
        <rect x="0" y="0" width="355" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Modern GPU Guard-Band (Skip XY Clipping!)</text>
        {/* Huge guard band */}
        <rect x="36" y="38" width="283" height="122" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="5 3" />
        <text x="177" y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">Guard Band (e.g. &plusmn;32,768 px)</text>
        {/* Actual viewport */}
        <rect x="115" y="72" width="124" height="62" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
        <text x="177" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Screen Viewport</text>
        {/* Triangle poking outside viewport but inside guard band */}
        <polygon points="155,95 270,74 260,145" fill="var(--warn-soft)" fillOpacity="0.7" stroke="var(--warn)" strokeWidth="1.8" />
        <text x="177" y="176" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
          No new vertices created — rasterizer simply discards outside-viewport pixels!
        </text>
      </g>
    </svg>
  );
}

function EdgeFuncTopLeftSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Top-left fill rule on shared triangle edge preventing cracks and double-shading plus 2x2 quad evaluation"
    >
      {/* Left: Shared edge pixel centers */}
      <g transform="translate(20, 14)">
        <rect x="0" y="0" width="355" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Shared Edge Ownership (Top-Left Rule)</text>
        {/* Two triangles meeting at vertical edge x=177 */}
        <polygon points="75,54 177,54 177,154" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
        <polygon points="177,54 279,154 177,154" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
        {/* Shared edge highlighted */}
        <line x1="177" y1="54" x2="177" y2="154" stroke="var(--warn)" strokeWidth="3.5" />
        {/* Sample dot right on the edge */}
        <circle cx="177" cy="104" r="5" fill="var(--warn)" stroke="var(--text)" strokeWidth="1.5" />
        <text x="128" y="88" fontSize="10.5" fontWeight="700" fill="var(--accent)">Tri A</text>
        <text x="208" y="132" fontSize="10.5" fontWeight="700" fill="var(--teal)">Tri B</text>
        <text x="177" y="176" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
          Edge going UP is &ldquo;Left&rdquo; &rarr; owned by Tri B ONLY (no seam, no double blend!)
        </text>
      </g>

      {/* Right: 2x2 Hardware Pixel Quad */}
      <g transform="translate(405, 14)">
        <rect x="0" y="0" width="355" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Hardware 2&times;2 Pixel Quad &amp; Helper Lanes</text>
        <rect x="115" y="42" width="60" height="60" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
        <rect x="179" y="42" width="60" height="60" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
        <rect x="115" y="106" width="60" height="60" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 2" />
        <rect x="179" y="106" width="60" height="60" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
        <text x="145" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Live</text>
        <text x="209" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Live</text>
        <text x="145" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Helper</text>
        <text x="209" y="139" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Live</text>
        <text x="177" y="182" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
          Helper runs FS solely for ddx/ddy derivatives — output write masked off!
        </text>
      </g>
    </svg>
  );
}

const RASTER_CODE = `// Half-space edge function rasterizer (28.4 fixed-point sub-pixel snapping)
static inline int64_t edge(int32_t ax, int32_t ay, int32_t bx, int32_t by,
                           int32_t px, int32_t py) {
  return (int64_t)(px - ax) * (by - ay) - (int64_t)(py - ay) * (bx - ax);
}

// Perspective-correct attribute interpolation across pixel (x, y)
float inv_w = l0 * v0.inv_w + l1 * v1.inv_w + l2 * v2.inv_w;
float u_over_w = l0 * (v0.u * v0.inv_w) + l1 * (v1.u * v1.inv_w) + l2 * (v2.u * v2.inv_w);
float u_correct = u_over_w / inv_w;  // Exact! Never interpolate raw v.u!`;

export const clippingAndRasterizationTopic: Topic = {
  id: 'clipping-and-rasterization',
  number: '3.1',
  title: 'Homogeneous Clipping & Edge-Function Rasterization',
  summary:
    'Clipping before perspective divide, GPU guard-band optimization, half-space edge equations with the top-left fill rule, and perspective-correct barycentric interpolation.',
  status: 'ready',
  sections: [
    {
      id: 'homogeneous-clipping',
      number: '3.1.1',
      title: 'Homogeneous Clipping & Guard-Band Hardware',
      depth: 'concept',
      summary:
        'Why triangles straddling the eye plane must be clipped in 4D clip space before dividing by w, and how guard bands avoid creating clipped vertices for XY edges.',
      terms: ['Clip Volume', 'Sutherland–Hodgman', 'Outcode', 'Guard Band', 'Watertight'],
      slides: [
        {
          id: 'gfx-c3-clip-primer',
          title: 'Before Pixels Exist: Clipping in 4D Homogeneous Space',
          subtitle: 'Dividing by w ≤ 0 turns geometry behind your head upside-down onto your screen.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'GPUs test and clip against z_c ≥ 0 (near plane) before dividing by w_c, and use a giant guard band to skip XY clipping whenever possible.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Clip Volume (D3D12/Vulkan)</div>
                  <div style={{ fontSize: 12.5 }}>A vertex lies inside the frustum iff <code>-w_c &le; x_c, y_c &le; w_c</code> and <code>0 &le; z_c &le; w_c</code>. Notice zero division is needed!</div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Why Behind-Eye Fails After /w</div>
                  <div style={{ fontSize: 12.5 }}>If vertex A has <code>w_c = -1</code>, dividing <code>x_c / (-1)</code> flips its sign across the center of the screen, tearing massive black triangles over the camera.</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Sutherland–Hodgman Clipping</div>
                  <div style={{ fontSize: 12.5 }}>Clips a polygon sequentially against 6 frustum planes by computing linear parameter <code>t</code> where a signed plane distance crosses 0.</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Guard-Band Culling</div>
                  <div style={{ fontSize: 12.5 }}>Hardware skips expensive XY geometry clipping when vertices sit inside a huge 2D box (e.g. &plusmn;32,768 px), just scissoring pixels during rasterization.</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Trivial accept / trivial reject:</strong> Every vertex gets a 6-bit outcode (one bit per frustum plane). If <code>(out0 &amp; out1 &amp; out2) != 0</code>, the entire triangle lies outside one plane and is instantly discarded! If <code>(out0 | out1 | out2) == 0</code>, skip clipping completely.
            </p>
          ),
        },
        {
          id: 'gfx-c3-clip-svg',
          title: 'Near-Plane Homogeneous Clipping vs. Guard-Band Rasterization',
          subtitle: 'Worked geometry showing where w_c = 0 is handled vs. where guard bands save silicon.',
          tag: 'Diagram',
          visual: <HomogeneousClipSvg />,
          notes: (
            <ol>
              <li><strong>Left:</strong> A segment spanning from behind the camera (<code>w = -1</code>) to in front (<code>w = +3</code>). Clipping against <code>z_c = 0</code> (or <code>w_c = &epsilon;</code>) cuts off the negative side before division.</li>
              <li><strong>Right:</strong> A triangle extending past the right edge of the 1920&times;1080 screen still lives inside the fixed-point rasterizer&rsquo;s guard band, so the GPU never wastes cycles splitting it into two triangles.</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c3-clip-worked',
          title: 'Worked Example: Clipping a Segment Crossing w_c = 0 (z_c = 0)',
          subtitle: 'Computing exact linear clip parameter t in 4D homogeneous space.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="panel-box" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.8 }}>
                A = (x=2, y=1, z=-1, w=-1) &nbsp;&larr; behind camera!<br />
                B = (x=6, y=5, z=+3, w=+3) &nbsp;&larr; inside frustum<br />
                Near plane (Vulkan Reverse-Z): <strong>z_c = w_c</strong> or standard <strong>z_c = 0</strong>.<br />
                Solve for z_c(t) = 0:&nbsp; t = (0 &minus; (-1)) / (3 &minus; (-1)) = <strong>1/4 = 0.25</strong><br />
                A&prime; = A + 0.25(B &minus; A) = (3.0, 2.0, <strong>0.0</strong>, 0.0) &mdash; linear interpolation in 4D stays exact!
              </div>
              <CheckQuestion
                prompt="Why do modern GPUs still clip against the near plane z_c ≥ 0 even when they have a huge ±32,768-pixel XY guard band?"
                options={[
                  { id: 'a', label: 'Near-plane crossing implies w_c ≤ 0, which flips projected X/Y coordinates and causes divide-by-zero.' },
                  { id: 'b', label: 'Guard bands only support orthographic cameras.' },
                  { id: 'c', label: 'The Z-buffer cannot represent values above 0.5.' },
                  { id: 'd', label: 'Texture coordinates are undefined outside X = [-1, 1].' },
                ]}
                correctId="a"
                explanation="XY clipping only limits screen coordinates, so a guard band eliminates splitting triangles there. Crossing the near/eye plane hits w_c = 0 and reverses signs behind the camera, which cannot be fixed by scissoring."
              />
            </div>
          ),
          notes: (
            <p>
              <strong>Subtlety:</strong> For Reverse-Z Vulkan/D3D12 where near maps to <code>z_ndc = 1</code>, the near clip plane inequality is actually <code>z_c &le; w_c</code> (so <code>z_c = w_c</code> at near) and far is <code>z_c &ge; 0</code>! Clipping linearly in 4D handles both cleanly.
            </p>
          ),
        },
      ],
    },
    {
      id: 'edge-functions-barycentrics',
      number: '3.1.2',
      title: 'Edge Functions, Top-Left Fill Rule & Perspective-Correct Barycentrics',
      depth: 'mechanism',
      summary:
        'Parallel half-space rasterization, exact tie-breaking for shared edges, sub-pixel fixed-point snapping, and proving why u/w and 1/w are screen-space affine.',
      terms: ['Edge Function', 'Barycentric Coordinates', 'Top-Left Rule', 'Perspective-Correct', 'Fixed-Point 28.4', '2×2 Quad'],
      slides: [
        {
          id: 'gfx-c3-edge-diagram',
          title: 'Half-Space Rasterization, Top-Left Rule & 2×2 Pixel Quads',
          subtitle: 'GPUs test every pixel in parallel with three linear equations and dispatch 2×2 quads.',
          tag: 'Diagram',
          visual: <EdgeFuncTopLeftSvg />,
          notes: (
            <ol>
              <li><strong>Edge function:</strong> <code>E(x,y) = (x - x₀)(y₁ - y₀) - (y - y₀)(x₁ - x₀)</code> is positive on one side of an edge, negative on the other, and zero exactly on the edge. It increments by pure addition as we step right (<code>+Δy</code>) or down (<code>-Δx</code>)!</li>
              <li><strong>Top-Left Rule:</strong> A pixel center landing exactly on <code>E = 0</code> is drawn only if that edge is a <em>top</em> (horizontal, going right) or <em>left</em> edge. That guarantees zero cracks AND zero double-blended seams between adjacent triangles.</li>
              <li><strong>2×2 Quads:</strong> Fragment shaders always execute in 2&times;2 groups so hardware can compute finite differences for texture mipmaps (<code>dFdx = right - left</code>). Tiny 1-pixel triangles suffer up to 75% wasted helper lanes!</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c3-bary-worked',
          title: 'Worked Example: Affine vs. Perspective-Correct UV at Midpoint',
          subtitle: 'A foreshortened road strip from z₀ = 1 (u = 0) to z₁ = 9 (u = 1) at screen midpoint t = 0.5.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Buggy Affine (Screen-Linear)</div>
                <div style={{ fontSize: 12.5, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
                  u_affine = 0.5&middot;0 + 0.5&middot;1 = <strong>0.500</strong>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
                  Places the halfway texture stripe halfway up the screen — completely ignores that the top half spans far more world meters!
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Perspective-Correct (1/w)</div>
                <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
                  1/w = 0.5(1/1) + 0.5(1/9) = 5/9 = 0.556<br />
                  u/w = 0.5(0/1) + 0.5(1/9) = 1/18 = 0.056<br />
                  u = (u/w)/(1/w) = <strong>0.100</strong>!
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
                  Screen midpoint is only 10% down the actual road (the other 90% recedes rapidly toward z = 9).
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Wait — why is <strong>0.100</strong> right? Think about perspective: at <code>z = 1</code>, 1 meter looks 9&times; larger on screen than 1 meter at <code>z = 9</code>. So by the time you travel halfway up the screen, you are still very close to the near edge (10% along the road)!
            </p>
          ),
        },
        {
          id: 'gfx-c3-persp-proof',
          title: 'Proof: Why u/w and 1/w Are Screen-Space Linear',
          subtitle: 'Combined with fixed-point rasterization code.',
          tag: 'Proof',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Derivation
                title="Perspective-Correct Barycentric Interpolation Theorem"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Attribute u is affine in 3D view space, mapped by screen projection',
                    tex: '\\frac{1}{z_{\\text{view}}} = \\lambda_0 \\frac{1}{z_0} + \\lambda_1 \\frac{1}{z_1} + \\lambda_2 \\frac{1}{z_2}',
                    note: 'The screen-space plane equation of a 3D triangle is linear in 1/z (and therefore linear in 1/w_clip)!',
                  },
                  {
                    label: 'Multiply attribute u by 1/w before interpolating with screen barycentrics',
                    tex: '\\frac{u}{w} = \\lambda_0 \\frac{u_0}{w_0} + \\lambda_1 \\frac{u_1}{w_1} + \\lambda_2 \\frac{u_2}{w_2}',
                    note: 'Both numerator u/w and denominator 1/w are strictly linear in screen pixels (x, y)!',
                  },
                  {
                    label: 'Recover exact 3D attribute with one reciprocal per pixel',
                    tex: 'u_{\\text{correct}} = \\frac{\\sum \\lambda_i (u_i / w_i)}{\\sum \\lambda_i (1 / w_i)}',
                    note: 'GPUs compute 1/w once per pixel and multiply all varying attributes (UV, normal, color) by it.',
                  },
                ]}
              />
              <CodeWalkthrough
                title="Fixed-Point Edge Function & Perspective-Correct UV"
                filename="rasterizer.c"
                language="c"
                code={RASTER_CODE}
                steps={[
                  { title: 'Exact integer 2D cross product', lines: [2, 5], explanation: '28.4 fixed-point integers eliminate floating-point cracks between adjacent triangles.', tag: 'Watertight' },
                  { title: 'Perspective-correct recovery', lines: [7, 10], explanation: 'Linearly interpolate (u/w) and (1/w), then divide once to recover exact world UV.', tag: 'Exact UV' },
                ]}
              />
              <CheckQuestion
                prompt="You see occasional 1-pixel flickering cracks showing skybox pixels strictly along the diagonal seam between two adjacent static wall triangles. Which fix eliminates this at the hardware level?"
                options={[
                  { id: 'a', label: 'Enable anisotropic filtering on the wall albedo texture.' },
                  { id: 'b', label: 'Snap vertex coordinates to fixed-point sub-pixel grid and apply a consistent top-left fill rule on identical edge positions.' },
                  { id: 'c', label: 'Switch fragment interpolation from perspective-correct to affine.' },
                  { id: 'd', label: 'Increase far plane distance from 1,000 to 10,000.' },
                ]}
                correctId="b"
                explanation="Watertight rasterization requires identical snapped vertex coordinates (no T-junctions!) and an unambiguous edge tie-breaker (top-left rule) so shared edges are shaded by strictly one triangle."
              />
            </div>
          ),
          notes: (
            <p>
              Note on T-junctions: even with the top-left rule and fixed-point snapping, if a vertex of triangle B sits midway along an unsplit edge of triangle A, rounding error can still open a 1-pixel pinhole. Always eliminate T-junctions in terrain/LOD stitching!
            </p>
          ),
        },
      ],
    },
  ],
};
