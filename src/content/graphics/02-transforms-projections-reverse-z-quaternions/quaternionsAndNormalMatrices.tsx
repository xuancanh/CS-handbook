import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { ReverseZQuaternionLab } from './labs/ReverseZQuaternionLab';

function GimbalAndQuatSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Euler gimbal lock when middle ring pitches 90 degrees versus unit quaternion double cover on the 3-sphere"
    >
      {/* Left: Euler Gimbal Lock */}
      <g transform="translate(20, 14)">
        <rect x="0" y="0" width="355" height="202" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
        <text x="177" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">Euler Gimbal Lock (Pitch = 90&deg;)</text>
        {/* Outer Yaw + Inner Roll collapsed into same plane */}
        <circle cx="177" cy="112" r="68" fill="none" stroke="var(--danger)" strokeWidth="3.5" />
        <circle cx="177" cy="112" r="56" fill="none" stroke="var(--warn)" strokeWidth="3" strokeDasharray="7 4" />
        {/* Middle Pitch ring edge-on */}
        <ellipse cx="177" cy="112" rx="62" ry="12" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
        <text x="177" y="191" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
          Outer (Yaw) &amp; Inner (Roll) rings spin the SAME axis &rarr; 1 DOF lost!
        </text>
      </g>

      {/* Right: Quaternion S^3 Double Cover */}
      <g transform="translate(405, 14)">
        <rect x="0" y="0" width="355" height="202" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
        <text x="177" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Unit Quaternion Double Cover (q &equiv; &minus;q)</text>
        <circle cx="177" cy="110" r="62" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
        <ellipse cx="177" cy="110" rx="62" ry="18" fill="none" stroke="var(--border-strong)" strokeDasharray="4 3" />
        {/* q and -q antipodal */}
        <circle cx="212" cy="70" r="6" fill="var(--accent)" />
        <text x="225" y="74" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">+q</text>
        <circle cx="142" cy="150" r="6" fill="var(--purple)" />
        <text x="115" y="155" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">&minus;q</text>
        {/* Long vs short arc */}
        <path d="M 186 50 A 62 62 0 0 1 212 70" fill="none" stroke="var(--ok)" strokeWidth="3.2" />
        <circle cx="186" cy="50" r="4.5" fill="var(--ok)" />
        <text x="177" y="42" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">q₀</text>
        <text x="177" y="191" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
          If dot(q₀, q₁) &lt; 0, negate q₁ to take the shortest arc!
        </text>
      </g>
    </svg>
  );
}

function NormalSquashSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', maxWidth: 760, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Ellipse squashed by non-uniform scale showing wrong normal transformed by M versus correct perpendicular normal transformed by inverse transpose"
    >
      <defs>
        <marker id="nBad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--danger)" />
        </marker>
        <marker id="nGood" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ok)" />
        </marker>
        <marker id="nTan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Unit Circle */}
      <g transform="translate(20, 14)">
        <rect x="0" y="0" width="290" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="145" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Original Circle (n &perp; t)</text>
        <circle cx="135" cy="116" r="56" fill="var(--bg-elevated)" stroke="var(--text-secondary)" strokeWidth="2" />
        {/* 45 deg point */}
        <line x1="175" y1="76" x2="215" y2="36" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#nGood)" />
        <text x="220" y="42" fontSize="11" fontWeight="700" fill="var(--ok)">n = (1,1)</text>
        <line x1="150" y1="51" x2="202" y2="103" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#nTan)" />
        <text x="206" y="106" fontSize="11" fontWeight="700" fill="var(--accent)">t = (1,-1)</text>
        <text x="145" y="183" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">dot(n, t) = 0</text>
      </g>

      {/* Middle arrow */}
      <text x="342" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Scale</text>
      <text x="342" y="122" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">(2x, 1y)</text>

      {/* Right: Stretched Ellipse */}
      <g transform="translate(375, 14)">
        <rect x="0" y="0" width="365" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="182" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">After M = diag(2, 1): Use (M&minus;&sup1;)&#7488;!</text>
        <ellipse cx="165" cy="116" rx="112" ry="56" fill="var(--bg-elevated)" stroke="var(--text-secondary)" strokeWidth="2" />
        {/* Tangent stretched correctly by M -> (2,-1) */}
        <line x1="210" y1="60" x2="294" y2="102" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#nTan)" />
        <text x="298" y="106" fontSize="10.5" fontWeight="700" fill="var(--accent)">t&prime; = M t</text>
        {/* Wrong normal by M -> (2,1) leans sideways! */}
        <line x1="244" y1="76" x2="310" y2="43" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="5 3" markerEnd="url(#nBad)" />
        <text x="285" y="38" fontSize="10" fontWeight="700" fill="var(--danger)">M n (WRONG!)</text>
        {/* Right normal by (M^-1)^T -> (0.5, 1) stays perpendicular! */}
        <line x1="244" y1="76" x2="266" y2="32" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#nGood)" />
        <text x="220" y="34" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--ok)">(M&minus;&sup1;)&#7488; n (RIGHT)</text>
        <text x="182" y="183" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">dot((M&minus;&sup1;)&#7488; n, M t) = n&#7488; M&minus;&sup1; M t = n&#7488; t = 0</text>
      </g>
    </svg>
  );
}

const SLERP_CODE = `// Production shortest-path quaternion SLERP (with double-cover flip + NLERP fallback)
typedef struct { float w, x, y, z; } Quat;

Quat quat_slerp(Quat a, Quat b, float t) {
  float dot = a.w*b.w + a.x*b.x + a.y*b.y + a.z*b.z;
  if (dot < 0.0f) {          // Flip antipodal -q to avoid spinning 300+ degrees!
    dot = -dot;
    b = (Quat){ -b.w, -b.x, -b.y, -b.z };
  }
  if (dot > 0.9995f) {       // Nearly parallel: avoid sin(theta) -> 0 division
    Quat r = { a.w+t*(b.w-a.w), a.x+t*(b.x-a.x), a.y+t*(b.y-a.y), a.z+t*(b.z-a.z) };
    float inv = 1.0f / sqrtf(r.w*r.w + r.x*r.x + r.y*r.y + r.z*r.z);
    return (Quat){ r.w*inv, r.x*inv, r.y*inv, r.z*inv };
  }
  float theta = acosf(dot), s = sinf(theta);
  float wa = sinf((1.0f - t) * theta) / s, wb = sinf(t * theta) / s;
  return (Quat){ wa*a.w + wb*b.w, wa*a.x + wb*b.x, wa*a.y + wb*b.y, wa*a.z + wb*b.z };
}`;

export const quaternionsAndNormalMatricesTopic: Topic = {
  id: 'quaternions-and-normal-matrices',
  number: '2.2',
  title: 'Unit Quaternions, SLERP & Normal Matrices',
  summary:
    'Fixing Euler gimbal lock with unit quaternions on S³ (double cover of SO(3)), shortest-path SLERP, and transforming normals under non-uniform scale via inverse-transpose.',
  status: 'ready',
  sections: [
    {
      id: 'quaternions-slerp',
      number: '2.2.1',
      title: 'Euler Gimbal Lock, SO(3) Double Cover & SLERP',
      depth: 'internals',
      summary:
        'Why 4 numbers beat 3 Euler angles for animation, how q and −q represent the same 3D rotation, and how to interpolate smoothly without 360° flips.',
      terms: ['Gimbal Lock', 'SO(3)', 'S³ Unit Quaternion', 'Double Cover', 'SLERP', 'NLERP'],
      slides: [
        {
          id: 'gfx-c2-quat-primer',
          title: 'Rotations Without Pain: A Quaternion Vocabulary Primer',
          subtitle: 'Three Euler angles trap cameras in singularities; four unit quaternion numbers never lock.',
          tag: 'Primer',
          fragments: 3,
          takeaway: 'Every 3D rotation corresponds to exactly two antipodal unit quaternions (+q and −q) on the 4D unit hypersphere S³.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">SO(3) &amp; Gimbal Lock</div>
                  <div style={{ fontSize: 12.5 }}><code>SO(3)</code> is the group of all 3D rotations. Euler/Tait-Bryan angles chain 3 single-axis spins — at &plusmn;90&deg; pitch, the outer &amp; inner axes align and collapse to 2 DOF.</div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Unit Quaternion (||q|| = 1)</div>
                  <div style={{ fontSize: 12.5 }}>Encodes an axis unit vector <code>u</code> and angle <code>&theta;</code> as <code>q = (cos &theta;/2, u&middot;sin &theta;/2)</code>. Compact (16 bytes), no lock, trivial normalization.</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Double Cover (q &equiv; &minus;q)</div>
                  <div style={{ fontSize: 12.5 }}>Rotating by <code>&theta; + 360&deg;</code> negates <code>cos(&theta;/2)</code> and <code>sin(&theta;/2)</code> — so <code>+q</code> and <code>&minus;q</code> produce the <strong>exact same rotation</strong>!</div>
                </div>
              </Fragment>
              <Fragment index={3}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">SLERP vs. NLERP</div>
                  <div style={{ fontSize: 12.5 }}><strong>SLERP</strong> interpolates at constant angular speed along the great circle on S&sup3;. <strong>NLERP</strong> normalizes linear blend — 5&times; faster, commutative, tiny speed wobble.</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Why &theta;/2?</strong> Quaternions rotate a pure vector <code>p = (0, v)</code> using the sandwich product <code>p&prime; = q p q⁻¹</code>. Because <code>q</code> acts <em>twice</em> (left and right), the angle halves inside <code>q</code> so the final rotation is full <code>&theta;</code>!
            </p>
          ),
        },
        {
          id: 'gfx-c2-gimbal-svg',
          title: 'Gimbal Collapse vs. Shortest-Arc Antipodal Check',
          subtitle: 'Why forgetting the dot(q₀, q₁) < 0 check makes animated bones spin the long way around.',
          tag: 'Diagram',
          visual: <GimbalAndQuatSvg />,
          notes: (
            <ol>
              <li><strong>Left (Euler lock):</strong> At pitch = 90&deg;, spinning Yaw and spinning Roll turn the spaceship around the <em>exact same world axis</em>. Smoothly blending Euler keyframes whips awkwardly sideways.</li>
              <li><strong>Right (S&sup3; double cover):</strong> Because <code>+q₁</code> and <code>&minus;q₁</code> represent the same pose, straight interpolation might accidentally travel 340&deg; instead of 20&deg;. Checking <code>dot(q₀, q₁) &lt; 0</code> and negating <code>q₁</code> enforces the shortest path (&le; 180&deg;).</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c2-quat-worked',
          title: 'Worked Example: Rotate (1, 0, 0) by 90° Around +Y',
          subtitle: 'Verifying the sandwich product q p q⁻¹ by hand.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MathFormula display tex={'q = \\bigl(\\cos 45^\\circ,\\; 0,\\; \\sin 45^\\circ,\\; 0\\bigr) = \\tfrac{\\sqrt{2}}{2}(1 + j), \\qquad q^{-1} = q^* = \\tfrac{\\sqrt{2}}{2}(1 - j)'} />
              <div className="panel-box" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.8 }}>
                Vector p = (0, 1, 0, 0) = <strong>i</strong> (recall Hamilton rules: <code>ij = k, jk = i, ki = j, ji = -k</code>)<br />
                Step 1: q &middot; p = (&radic;2/2)(1 + j)&middot;i = (&radic;2/2)(i + ji) = (&radic;2/2)(i &minus; k)<br />
                Step 2: (q&middot;p)&middot;q* = &frac12;(i &minus; k)(1 &minus; j) = &frac12;(i &minus; ij &minus; k + kj) = &frac12;(i &minus; k &minus; k &minus; i) = <strong>&minus;k = (0, 0, &minus;1)</strong>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                Right-hand rule check: point your right thumb along <strong>+Y</strong> (up); fingers curl from <strong>+X</strong> straight into <strong>&minus;Z</strong>! Exact match.
              </div>
            </div>
          ),
          notes: (
            <p>
              In shaders and physics engines, you never multiply <code>q · p · q*</code> directly (too slow). Use the expanded cross-product shortcut <code>v&prime; = v + 2 w (u &times; v) + 2 (u &times; (u &times; v))</code> — just 15 multiplies and 15 adds!
            </p>
          ),
        },
        {
          id: 'gfx-c2-slerp-code',
          title: 'Production SLERP Code & Concept Check',
          subtitle: 'Guarding both antipodal flips and the sin(θ) → 0 singularity.',
          tag: 'Code',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <CodeWalkthrough
                title="Shortest-Path SLERP With Near-Zero NLERP Guard"
                filename="quat_slerp.c"
                language="c"
                code={SLERP_CODE}
                steps={[
                  { title: 'Double-cover shortest arc', lines: [5, 9], explanation: 'If dot < 0, negate b so interpolation always spans ≤ 180°.', tag: 'S³' },
                  { title: 'Singularity fallback', lines: [10, 14], explanation: 'Near dot = 1.0, sin(θ) divides by zero — linear blend + normalize is exact to FP32!', tag: 'Safety' },
                  { title: 'Exact great-circle weights', lines: [15, 17], explanation: 'sin((1-t)θ)/sin(θ) maintains constant angular velocity across the full arc.', tag: 'Math' },
                ]}
              />
              <CheckQuestion
                prompt="A skeletal animation shoulder joint briefly flips 350° backward between two nearly identical keyframes. What single missing line in the quaternion blender caused this?"
                options={[
                  { id: 'a', label: 'Missing if (dot(a, b) < 0) b = -b; before interpolating.' },
                  { id: 'b', label: 'Using float32 instead of float64 for the joint matrix.' },
                  { id: 'c', label: 'Not converting the rotation axis to homogeneous w = 1.' },
                  { id: 'd', label: 'Applying Reverse-Z to the vertex skinning shader.' },
                ]}
                correctId="a"
                explanation="Exported keyframes can land on opposite hemispheres of S³ (+q vs. −q). Without checking the dot product sign and flipping b, SLERP travels the long 350° geodesic instead of the 10° shortcut."
              />
            </div>
          ),
          notes: (
            <p>
              For game animation blending across 4+ clips, engines use <strong>NLERP</strong> after aligning all quaternions to the same hemisphere as the first clip (<code>if (dot(q0, qi) &lt; 0) qi = -qi</code>). For skeletal skinning without &ldquo;candy-wrapper&rdquo; volume collapse, production rigs use <strong>Dual Quaternions</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'inverse-transpose-normals',
      number: '2.2.2',
      title: 'Inverse-Transpose Normal Matrices & Interactive Lab',
      depth: 'sota',
      summary:
        'Proving why surface normals break under non-uniform scale or shear, computing the cofactor matrix safely for zero-determinant mirrors, and exploring both labs live.',
      terms: ['Normal Matrix', 'Inverse-Transpose', 'Cofactor Matrix', 'Mirrored Winding', 'Dual Quaternion'],
      slides: [
        {
          id: 'gfx-c2-normal-diagram',
          title: 'Why Non-Uniform Scale Breaks Surface Normals',
          subtitle: 'Tangents transform by M — normals MUST remain perpendicular to tangents.',
          tag: 'Diagram',
          visual: <NormalSquashSvg />,
          notes: (
            <ol>
              <li>Stretch a unit circle by 2&times; along X (<code>M = diag(2, 1)</code>). A tangent line running diagonally stretches cleanly by <code>M</code>.</li>
              <li>If you lazily multiply the normal by <code>M</code> too (red dashed arrow), it leans <em>sideways toward the surface</em> instead of pointing outward!</li>
              <li>Using <code>(M⁻¹)ᵀ</code> (green arrow) shrinks X by &frac12;, keeping the normal strictly 90&deg; perpendicular to the ellipse everywhere!</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c2-normal-proof',
          title: 'Derivation: (M⁻¹)ᵀ Preserves Orthogonality & Determinant Sign',
          subtitle: 'Also note the cofactor shortcut when M has a negative scale (mirror).',
          tag: 'Proof',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Derivation
                title="Deriving the Normal Transform Matrix G"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Orthogonality invariant in object space',
                    tex: 'n^T t = 0',
                    note: 'The normal n must be perpendicular to every tangent vector t lying on the surface.',
                  },
                  {
                    label: 'Require orthogonality after transforming t′ = M t and n′ = G n',
                    tex: '(G n)^T (M t) = n^T (G^T M) t = 0',
                    note: 'This holds for ALL surface tangents t if Gᵀ M = I (the identity matrix).',
                  },
                  {
                    label: 'Solve for G',
                    tex: 'G^T = M^{-1} \\implies G = (M^{-1})^T',
                    note: 'Bonus: for pure rotation + uniform scale (M orthogonal), (M⁻¹)ᵀ = M / s² — you can skip the inverse!',
                  },
                ]}
              />
              <Callout kind="production" title="Mirrored Meshes: Use Cofactor(M) Instead of Naive Inverse">
                If an artist mirrors a mesh with scale <code>(-1, 1, 1)</code>, <code>det(M) &lt; 0</code>. Dividing by <code>det(M)</code> flips the normal inward! Using the <strong>3×3 cofactor matrix</strong> (<code>adj(M)ᵀ = det(M) · (M⁻¹)ᵀ</code>) handles negative determinant cleanly without dividing by zero on degenerate scale — just normalize afterward (and flip triangle cull winding!).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              In GLSL/HLSL you almost never want to invert a 3×3 matrix per vertex — pass the normal matrix as a uniform/instance buffer entry, or compute <code>cross(col1, col2), cross(col2, col0), cross(col0, col1)</code> (the exact 3×3 cofactor matrix!) right in the vertex shader.
            </p>
          ),
        },
        {
          id: 'gfx-c2-lab-slide',
          title: 'Interactive Lab: Reverse-Z Precision & Quaternion SLERP',
          subtitle: 'Compare FP32 depth error across 10 km and watch Euler gimbal lock collide with SLERP.',
          tag: 'Lab',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ReverseZQuaternionLab />
              <CheckQuestion
                prompt="A sphere has a surface tangent t = (1, -1, 0) and unit normal n = (1, 1, 0)/√2. You squash it vertically with M = diag(1, 0.5, 1). Which direction is the correct transformed normal?"
                options={[
                  { id: 'a', label: 'normalize(1, 0.5, 0) — multiplying by M' },
                  { id: 'b', label: 'normalize(1, 1, 0) — ignoring scale completely' },
                  { id: 'c', label: 'normalize(1, 2, 0) — multiplying by (M⁻¹)ᵀ = diag(1, 2, 1)' },
                  { id: 'd', label: 'normalize(0.5, 1, 0) — swapping X and Y scales' },
                ]}
                correctId="c"
                explanation="Check the dot product: new tangent t' = M t = (1, -0.5, 0). Dot with (1, 2, 0): 1·1 + (-0.5)·2 = 0! Squashing a sphere vertically makes its sloped sides point more straight up."
              />
            </div>
          ),
          notes: (
            <p>
              Try dragging the near plane in the lab down to <code>0.01 m</code> and the far plane up to <code>10,000 m</code>: Standard-Z collapses completely past 100 m, while Reverse-Z remains razor sharp!
            </p>
          ),
        },
      ],
    },
  ],
};
