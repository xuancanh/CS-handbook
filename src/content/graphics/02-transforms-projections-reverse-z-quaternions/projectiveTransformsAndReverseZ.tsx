import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MetricChart } from '@/primitives';

function MatrixBlock4x4Svg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', maxWidth: 760, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Anatomy of a 4x4 homogeneous transform matrix showing linear 3x3 rotation/scale, translation column, perspective row, and w scale"
    >
      {/* Matrix brackets */}
      <path d="M 38 22 L 24 22 L 24 198 L 38 198" fill="none" stroke="var(--text)" strokeWidth="2.5" />
      <path d="M 322 22 L 336 22 L 336 198 L 322 198" fill="none" stroke="var(--text)" strokeWidth="2.5" />

      {/* 3x3 Linear Block */}
      <rect x="38" y="30" width="204" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="140" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">3 &times; 3 Linear Block (A)</text>
      <text x="140" y="92" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">r₀₀  r₀₁  r₀₂</text>
      <text x="140" y="110" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">r₁₀  r₁₁  r₁₂</text>
      <text x="140" y="128" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">r₂₀  r₂₁  r₂₂</text>

      {/* Translation Column */}
      <rect x="250" y="30" width="66" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="283" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Trans (t)</text>
      <text x="283" y="92" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">t_x</text>
      <text x="283" y="110" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">t_y</text>
      <text x="283" y="128" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">t_z</text>

      {/* Perspective Row */}
      <rect x="38" y="156" width="204" height="36" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="140" y="179" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">p_x   p_y   p_z   (0 for affine)</text>

      {/* Bottom right scalar */}
      <rect x="250" y="156" width="66" height="36" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="283" y="179" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">1 / 0</text>

      {/* Right side legend */}
      <g transform="translate(370, 26)">
        <rect x="0" y="0" width="370" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
        <text x="14" y="20" fontSize="11.5" fontWeight="700" fill="var(--accent)">Rotation, Scale &amp; Shear</text>
        <text x="14" y="36" fontSize="10.5" fill="var(--text-muted)">Affects both points (w=1) and directions (w=0).</text>

        <rect x="0" y="52" width="370" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
        <text x="14" y="72" fontSize="11.5" fontWeight="700" fill="var(--ok)">Translation Column (Column-Major Convention)</text>
        <text x="14" y="88" fontSize="10.5" fill="var(--text-muted)">Multiplies w: shifts points (w=1), leaves vectors (w=0) untouched!</text>

        <rect x="0" y="104" width="370" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
        <text x="14" y="124" fontSize="11.5" fontWeight="700" fill="var(--purple)">Projective Row (Sets w_clip = -z_view)</text>
        <text x="14" y="140" fontSize="10.5" fill="var(--text-muted)">Non-zero only in perspective matrices — drives 1/z foreshortening.</text>
      </g>
    </svg>
  );
}

function FrustumToNdcSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Perspective view frustum mapped by projection matrix and perspective divide into NDC cube"
    >
      <defs>
        <marker id="projArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: View Space Frustum */}
      <g transform="translate(20, 18)">
        <rect x="0" y="0" width="340" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="170" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">View Space Frustum (Camera at Origin)</text>
        {/* Camera eye */}
        <circle cx="42" cy="112" r="5" fill="var(--accent)" />
        <text x="42" y="132" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Eye</text>
        {/* Frustum trapezoid */}
        <polygon points="108,82 296,42 296,180 108,142" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
        {/* Rays */}
        <line x1="42" y1="112" x2="108" y2="82" stroke="var(--border-strong)" strokeDasharray="3 3" />
        <line x1="42" y1="112" x2="108" y2="142" stroke="var(--border-strong)" strokeDasharray="3 3" />
        <text x="108" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Near (n)</text>
        <text x="296" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Far (f)</text>
        <text x="200" y="116" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">-z view axis &rarr;</text>
      </g>

      {/* Arrow */}
      <line x1="368" y1="115" x2="430" y2="115" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#projArr)" />
      <text x="399" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">M_proj</text>
      <text x="399" y="134" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">divide / w_c</text>

      {/* Right: NDC Box */}
      <g transform="translate(440, 18)">
        <rect x="0" y="0" width="320" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="160" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">NDC Box (Vulkan / D3D12 / Metal)</text>
        <rect x="92" y="54" width="136" height="106" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
        <text x="160" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x, y &isin; [-1, +1]</text>
        <text x="160" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">z_rev &isin; [1 &rarr; 0]</text>
        <text x="86" y="176" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Near = 1.0</text>
        <text x="234" y="176" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">Far &infin; = 0.0</text>
      </g>
    </svg>
  );
}

const REV_Z_CODE = `// Infinite Reverse-Z Perspective Matrix (Right-Handed, Vulkan/D3D12 [0,1] Z)
// f = 1 / tan(fovY / 2), aspect = width / height, zNear > 0
void mat4_perspective_reverse_z_inf(float out[16], float fovY, float aspect, float n) {
  float f = 1.0f / tanf(0.5f * fovY);
  memset(out, 0, 16 * sizeof(float));
  out[0]  = f / aspect;  // column 0, row 0
  out[5]  = f;           // column 1, row 1 (negate for Vulkan Y-down if desired)
  out[11] = -1.0f;       // w_clip = -z_view  (perspective divide!)
  out[14] = n;           // z_clip = +n  ==> z_ndc = n / (-z_view) in [1, 0]
}
// Pipeline setup:
// 1. Depth format: VK_FORMAT_D32_SFLOAT (NEVER UNORM24 — UNORM has NO exponent!)
// 2. Depth clear:  0.0f  (far infinity)
// 3. Depth test:   GREATER_OR_EQUAL`;

export const projectiveTransformsAndReverseZTopic: Topic = {
  id: 'projective-transforms-and-reverse-z',
  number: '2.1',
  title: 'Projective Spaces, Frustums & Reverse-Z Precision',
  summary:
    'Affine vs. projective ℝP³ coordinates, 4×4 matrix anatomy, perspective projection, and why infinite Reverse-Z with FP32 depth eliminates Z-fighting.',
  status: 'ready',
  sections: [
    {
      id: 'homogeneous-affine-projective',
      number: '2.1.1',
      title: 'Homogeneous Coordinates: Affine vs. Projective ℝP³',
      depth: 'concept',
      summary:
        'Why adding a single w coordinate unifies translation, rotation, scale, shear, and perspective division into one 4×4 matrix multiply.',
      terms: ['Homogeneous Coordinates', 'ℝP³', 'Affine Transform', 'Projective Transform', 'Perspective Divide'],
      slides: [
        {
          id: 'gfx-c2-rp3-primer',
          title: 'Why 3D Graphics Uses 4D Vectors: A Vocabulary Primer',
          subtitle: '3×3 matrices cannot translate points — adding w turns translation into matrix multiplication.',
          tag: 'Primer',
          fragments: 3,
          takeaway: 'Two homogeneous vectors (x, y, z, w) and (kx, ky, kz, kw) represent the exact same 3D point for any nonzero scalar k.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Projective Space &real;P&sup3;</div>
                  <div style={{ fontSize: 12.5 }}>3D points lifted to 4D equivalence classes <code>(x, y, z, w)</code> where scaling all 4 numbers by k gives the same point <code>(x/w, y/w, z/w)</code>.</div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Point (w = 1) vs. Direction (w = 0)</div>
                  <div style={{ fontSize: 12.5 }}>Points translate with the scene (<code>w = 1</code>). Directions, rays, and velocity vectors live &ldquo;at infinity&rdquo; (<code>w = 0</code>) and ignore translation.</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Affine Transformation</div>
                  <div style={{ fontSize: 12.5 }}>Bottom row is <code>[0 0 0 1]</code>. Preserves parallel lines and ratios along lines (translation, rotation, scale, shear — SRT).</div>
                </div>
              </Fragment>
              <Fragment index={3}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Projective Transformation</div>
                  <div style={{ fontSize: 12.5 }}>Bottom row is non-zero, making <code>w_clip</code> depend on depth <code>z</code>. Parallel railroad tracks now converge at vanishing points!</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of <code>w</code> as the &ldquo;perspective denominator waiting to happen.&rdquo; Even better: because matrices are associative, we can bake <code>Projection * View * Model</code> into a single 4×4 matrix on the CPU and run one multiply per vertex on the GPU!
            </p>
          ),
        },
        {
          id: 'gfx-c2-matrix-anatomy',
          title: 'Anatomy of a 4×4 Homogeneous Transform Matrix',
          subtitle: 'Every block of a column-vector 4×4 matrix has one distinct geometric job.',
          tag: 'Diagram',
          visual: <MatrixBlock4x4Svg />,
          notes: (
            <ol>
              <li><strong>Upper-left 3×3 (blue):</strong> Rotation, scale, and shear. Its columns are literally the transformed basis vectors (Right, Up, Forward) of the object!</li>
              <li><strong>Right column (green):</strong> Translation vector <code>(t_x, t_y, t_z)</code>. Multiplies <code>w</code>, so directions (<code>w = 0</code>) remain pure directions.</li>
              <li><strong>Bottom row (purple):</strong> Projective terms. For perspective cameras this becomes <code>[0, 0, -1, 0]</code> so that <code>w_clip = -z_view</code>.</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c2-homog-worked',
          title: 'Worked Example: Point vs. Direction & Transform Order',
          subtitle: 'Verify by hand why SRT ≠ TRS and how w=0 protects direction vectors.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="panel-box">
                <div className="panel-box-title">Matrix M = Translate(10, 0, 0) &middot; Scale(2, 1, 1)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 6 }}>
                  <div style={{ minWidth: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.7 }}>
                    <strong>Point p = (3, 4, 0, 1)</strong><br />
                    x&prime; = 2(3) + 10(1) = <strong>16</strong><br />
                    y&prime; = 1(4) + 0(1)  = 4<br />
                    w&prime; = 1 &rArr; (16, 4, 0)
                  </div>
                  <div style={{ minWidth: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.7 }}>
                    <strong>Direction d = (3, 4, 0, 0)</strong><br />
                    x&prime; = 2(3) + 10(0) = <strong>6</strong><br />
                    y&prime; = 1(4) + 0(0)  = 4<br />
                    w&prime; = 0 &rArr; not shifted!
                  </div>
                </div>
              </div>
              <Callout kind="pitfall" title="Transform Order Trap: Right-to-Left (Column Vectors)">
                In <code>M = T · R · S</code> applied to column vector <code>v</code>, <strong>Scale runs FIRST</strong>, then <strong>Rotate</strong> around the local origin, then <strong>Translate</strong> into the world. Reversing it to <code>S · R · T</code> makes the object orbit wildly around the world origin!
              </Callout>
              <CheckQuestion
                prompt="You want to double the size of a character mesh in place, spin it 90° around its feet, and move it to (20, 0, 5). Using column vectors (v' = M v), which matrix multiplication order is correct?"
                options={[
                  { id: 'a', label: 'M = S · R · T' },
                  { id: 'b', label: 'M = R · S · T' },
                  { id: 'c', label: 'M = T · S · R' },
                  { id: 'd', label: 'M = T · R · S' },
                ]}
                correctId="d"
                explanation="Column vectors multiply on the right, so the rightmost matrix applies first: S scales around the local origin, R rotates in place, and T translates the finished object into world space."
              />
            </div>
          ),
          notes: (
            <p>
              Watch out for row-vector APIs (older DirectX math docs) vs. column-vector APIs (OpenGL/Vulkan/GLM/GLSL/WGSL): row-vector multiplication puts the vector on the left (<code>vᵀ · S · R · T</code>), reversing matrix order and transposing the translation slot to the bottom row.
            </p>
          ),
        },
      ],
    },
    {
      id: 'perspective-reverse-z',
      number: '2.1.2',
      title: 'View Frustum, Perspective Projection & Reverse-Z',
      depth: 'mechanism',
      summary:
        'Deriving the hyperbolic depth curve, seeing why IEEE-754 float32 mantissa bits collide with standard [0,1] depth, and implementing infinite Reverse-Z.',
      terms: ['Clip Space', 'NDC', 'Z-Fighting', 'Reverse-Z', 'IEEE-754 Exponent', 'Infinite Far Plane'],
      slides: [
        {
          id: 'gfx-c2-frustum-diagram',
          title: 'Mapping the View Frustum to the NDC Box',
          subtitle: 'The GPU clips triangles in homogeneous clip space before dividing by w_clip.',
          tag: 'Diagram',
          visual: <FrustumToNdcSvg />,
          notes: (
            <ol>
              <li><strong>Perspective divide:</strong> Setting <code>w_clip = -z_view</code> makes distant objects shrink proportionally to <code>1 / z</code>.</li>
              <li><strong>Why Standard-Z [0, 1] fails:</strong> Standard projection puts <code>z = 0</code> at the near plane (where FP32 has <em>microscopic</em> sub-nanometer precision!) and crams everything from <code>10 m</code> to <code>1,000 m</code> into <code>[0.99, 1.00]</code> (where FP32 has almost no exponent range left!).</li>
              <li><strong>The Reverse-Z miracle:</strong> Swap Near to <code>1.0</code> and Far to <code>0.0</code>! Now the <strong>logarithmic precision of IEEE-754 floats near 0.0</strong> cancels the <strong>1/z compression of perspective</strong>!</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c2-revz-worked',
          title: 'Worked Example: Depth Values at z = 50 m (n = 0.1, f = 1000)',
          subtitle: 'Seeing with raw numbers why Standard-Z throws away 99% of depth codes near the camera.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="panel-box">
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                      <th style={{ padding: '6px 8px' }}>View Distance z</th>
                      <th style={{ padding: '6px 8px' }}>Standard-Z [0, 1]</th>
                      <th style={{ padding: '6px 8px' }}>Reverse-Z (inf far) n/z</th>
                      <th style={{ padding: '6px 8px' }}>FP32 Exponent Bin</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { z: '0.1 m (near)', s: '0.000000', r: '1.000000', e: '2⁻¹ (dense!)' },
                      { z: '1.0 m', s: '0.900090', r: '0.100000', e: '2⁻⁴ (+3 bits!)' },
                      { z: '50.0 m', s: '0.998099', r: '0.002000', e: '2⁻⁹ (+8 bits!)' },
                      { z: '1000 m (far)', s: '1.000000', r: '0.000100', e: '2⁻¹⁴ (+13 bits!)' },
                    ].map((row) => (
                      <tr key={row.z} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '6px 8px' }}>{row.z}</td>
                        <td style={{ padding: '6px 8px', color: 'var(--danger)' }}>{row.s}</td>
                        <td style={{ padding: '6px 8px', color: 'var(--ok)' }}>{row.r}</td>
                        <td style={{ padding: '6px 8px', color: 'var(--accent)' }}>{row.e}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                Between <strong>50 m and 1000 m</strong>, Standard-Z squeezes the entire world into the single exponent bin <code>[0.998, 1.000]</code> (only ~33,000 distinct float32 values!). Reverse-Z spreads that exact same range across <strong>5 full IEEE-754 exponent octaves</strong> — over <strong>1,000&times; higher precision</strong>!
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Important caveat:</strong> Reverse-Z ONLY delivers this magic with a <em>floating-point</em> depth buffer (<code>D32_SFLOAT</code> or <code>D32_SFLOAT_S8_UINT</code>). With a fixed-point integer buffer (<code>D24_UNORM</code>), spacing is uniform across [0, 1], so flipping 0 and 1 gives zero precision benefit!
            </p>
          ),
        },
        {
          id: 'gfx-c2-revz-derivation',
          title: 'Derivation: Infinite Reverse-Z & Near-Zero Cancellation',
          subtitle: 'Why z_ndc = n / z delivers nearly constant relative precision all the way to infinity.',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="FP32 Relative Depth Resolution With Infinite Reverse-Z"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Take the limit f → ∞ of Reverse-Z [1, 0] projection',
                  tex: 'z_{\\text{ndc}}(z) = \\lim_{f\\to\\infty} \\frac{n(f - z)}{z(f - n)} = \\frac{n}{z}',
                  note: 'You do not even need a far clipping plane — skyboxes sit cleanly at z_ndc = 0.0!',
                },
                {
                  label: 'Differentiate to get depth sensitivity',
                  tex: '\\left|\\frac{dz_{\\text{ndc}}}{dz}\\right| = \\frac{n}{z^2}',
                  note: 'Standard depth falls off as 1/z², losing precision quadratically with distance.',
                },
                {
                  label: 'Compare with IEEE-754 FP32 step size Δz_ndc ≈ ε · z_ndc',
                  tex: '\\Delta z_{\\text{world}} = \\frac{\\varepsilon \\cdot (n/z)}{n/z^2} = \\varepsilon \\cdot z \\implies \\frac{\\Delta z_{\\text{world}}}{z} \\approx 1.19 \\times 10^{-7}',
                  note: 'The n and z cancel! Error grows only linearly with distance (~0.12 mm at 1 km!).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              That single cancellation (<code>&epsilon; · z</code>) is one of the cleanest engineering wins in modern real-time graphics (popularized by Nathan Reed &amp; Outerra). Almost every AAA engine (UE5, Unity HDRP, Frostbite, Filament) ships Reverse-Z FP32 by default.
            </p>
          ),
        },
        {
          id: 'gfx-c2-revz-code',
          title: 'Production Reverse-Z Matrix & Precision Comparison',
          subtitle: 'Drop-in C code and quantization error comparison across modern depth formats.',
          tag: 'Code',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <CodeWalkthrough
                title="Infinite Reverse-Z Projection (Vulkan / D3D12 / Metal)"
                filename="reverse_z.c"
                language="c"
                code={REV_Z_CODE}
                steps={[
                  { title: 'Focal length & aspect scaling', lines: [4, 7], explanation: 'f = cot(fovY/2) scales Y to [-1,1] and X by 1/aspect.', tag: 'XY' },
                  { title: 'Set w_clip = -z_view', lines: [8, 9], explanation: 'After GPU divide by w_clip, z_ndc = z_clip / (-z_view) = n / distance.', tag: 'Proj' },
                  { title: 'Mandatory pipeline state', lines: [11, 14], explanation: 'Must pair with D32_SFLOAT, clear=0.0f, and compare op GREATER_OR_EQUAL.', tag: 'State' },
                ]}
              />
              <MetricChart
                title="Worst-Case World Error at z = 1,000 m (n = 0.1 m, f = 10,000 m)"
                defaultScale="log"
                items={[
                  { label: 'Reverse-Z (FP32, inf far)', value: 0.00012, displayValue: '0.12 mm', tone: 'ok' },
                  { label: 'D24_UNORM (Fixed-Point)', value: 0.6, displayValue: '60 cm', tone: 'warn' },
                  { label: 'Standard-Z [0,1] (FP32)', value: 0.06, displayValue: '6 cm', tone: 'danger' },
                  { label: 'OpenGL [-1,1] (FP32)', value: 0.12, displayValue: '12 cm', tone: 'danger' },
                ]}
                footnote="Reverse-Z beats Standard-Z FP32 by ~500× and D24_UNORM by ~5,000× at 1 km."
              />
              <CheckQuestion
                prompt="You switch your engine to Reverse-Z (near=1, far=0, clear=0, GREATER_OR_EQUAL) but keep VK_FORMAT_D24_UNORM to save bandwidth. How much does distant Z-fighting improve?"
                options={[
                  { id: 'a', label: 'It improves by ~1,000× immediately.' },
                  { id: 'b', label: 'Almost zero — UNORM integer formats have uniform spacing across [0, 1], with no exponent concentration near 0.' },
                  { id: 'c', label: 'It gets 2× worse because the MSB flips sign.' },
                  { id: 'd', label: 'Only objects closer than 1 meter improve.' },
                ]}
                correctId="b"
                explanation="Reverse-Z works exclusively because IEEE-754 floats pack exponentially many values near 0.0. Fixed-point UNORM formats distribute bits linearly, so reversing the range changes nothing."
              />
            </div>
          ),
          notes: (
            <p>
              <strong>Staff Z-fighting triage:</strong> If distant walls flicker even on Reverse-Z, check: (1) Are you using <code>OpenGL</code> without <code>glClipControl(GL_LOWER_LEFT, GL_ZERO_TO_ONE)</code>? (Without ZERO_TO_ONE, OpenGL shifts depth into [-1, 1], destroying the precision near 0!) (2) Is your depth target actually <code>D32_SFLOAT</code>? (3) Are two decals strictly coplanar (add a tiny view-space depth bias or normal offset)?
            </p>
          ),
        },
      ],
    },
  ],
};
