import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';
import { LbsDqsXpbdPhysicsLab } from './labs/LbsDqsXpbdPhysicsLab';

const DQS_CODE = `// Dual Quaternion Skinning vertex shader core (handles antipodal flip!)
DualQuat blendDQS(const DualQuat* boneDQ, const int idx[4], const float w[4]) {
    DualQuat q0 = boneDQ[idx[0]];
    DualQuat acc = scaleDQ(q0, w[0]);

    for (int i = 1; i < 4; ++i) {
        if (w[i] <= 0.0f) continue;
        DualQuat qi = boneDQ[idx[i]];
        // Shortest-arc guard: q and -q represent the SAME rotation!
        float sign = (dotQuat(q0.real, qi.real) < 0.0f) ? -1.0f : 1.0f;
        acc = addDQ(acc, scaleDQ(qi, w[i] * sign));
    }

    // Normalize by |q_real| to restore unit rigid screw motion
    float invLen = 1.0f / lengthQuat(acc.real);
    return scaleDQ(acc, invLen);
}`;

function BoneHierarchySvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Skeletal bone transform chain mapping bind-pose vertex via inverse bind matrix and world bone matrix"
    >
      <defs>
        <marker id="skArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      {[
        { x: 14, t: '1. Mesh Space', l1: 'Vertex v_bind', l2: '(T-pose rest mesh)', c: 'var(--text-secondary)', s: 'var(--bg-subtle)' },
        { x: 210, t: '2. Inv Bind Bᵢ⁻¹', l1: 'Move into Bone i', l2: 'local coordinate frame', c: 'var(--purple)', s: 'var(--purple-soft)' },
        { x: 406, t: '3. World Pose Wᵢ', l1: 'W_parent · L_i', l2: 'animated FK hierarchy', c: 'var(--accent)', s: 'var(--accent-soft)' },
        { x: 602, t: '4. Weighted Sum', l1: '∑ wᵢ · (Wᵢ Bᵢ⁻¹) v', l2: 'final deformed vertex', c: 'var(--ok)', s: 'var(--ok-soft)' },
      ].map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y={28} width={174} height={124} rx="10" fill={b.s} stroke={b.c} strokeWidth="1.6" />
          <text x={b.x + 87} y={56} textAnchor="middle" fontSize="11.2" fontWeight="700" fill={b.c}>{b.t}</text>
          <text x={b.x + 87} y={88} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">{b.l1}</text>
          <text x={b.x + 87} y={110} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{b.l2}</text>
          {i < 3 && (
            <line x1={b.x + 178} y1={90} x2={b.x + 190} y2={90} stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#skArr)" />
          )}
        </g>
      ))}
    </svg>
  );
}

export const skeletalSkinningAndBlendshapesTopic: Topic = {
  id: 'skeletal-skinning-and-blendshapes',
  number: '10.1',
  title: 'Skeletal Rigs, LBS vs. DQS & Blendshapes',
  summary:
    'Forward-kinematics bone palettes, inverse bind matrices, Linear Blend Skinning candy-wrapper collapse, Dual Quaternion Skinning with antipodal sign guards, and facial blendshapes.',
  status: 'ready',
  sections: [
    {
      id: '10-1-1-skeletal-rigs',
      number: '10.1.1',
      title: 'Skeletal Rigs & Hierarchy Transforms',
      depth: 'concept',
      summary:
        'Why characters deform via lightweight bone hierarchies instead of storing 60 meshes/second, bind pose vs. inverse bind matrix, and a 2-bone elbow worked example.',
      terms: ['Skeleton', 'Bind Pose', 'Inverse Bind Matrix', 'Skinning Palette', 'Bone Weight'],
      slides: [
        {
          id: 'gfx-10-1-1-s1',
          title: 'The Inverse Bind Matrix Pipeline',
          subtitle: 'Every animated character sends ~60–150 compact bone matrices per frame instead of gigabytes of vertices.',
          tag: 'Diagram',
          visual: <BoneHierarchySvg />,
          notes: (
            <div className="study-notes">
              <p>
                A vertex is modeled once in a neutral <strong>T-pose (Bind Pose)</strong>. To move it along with an
                animated elbow bone <code>i</code>, we first multiply by <code>Bᵢ⁻¹</code> (expressing the vertex
                relative to the elbow pivot), then by the animated world transform <code>Wᵢ = W_shoulder · L_elbow</code>!
              </p>
              <p>
                Engines pre-multiply <code>Mᵢ = Wᵢ · Bᵢ⁻¹</code> once per bone on the CPU and upload the{' '}
                <strong>skinning matrix palette</strong> to a GPU buffer once per character.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-1-1-s2',
          title: 'Worked Example: 2-Bone Elbow Chain',
          subtitle: 'Tracking a hand vertex when the shoulder rotates 90° CCW.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Upper arm length = 2 m along +X; Hand vertex v_bind = (2, 0, 0)</div>
              <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
                Bind pose of elbow: B₁ = Translate(2, 0, 0) → <strong>B₁⁻¹ = Translate(-2, 0, 0)</strong>
                <br />
                Move vertex into elbow local frame: B₁⁻¹ · (2, 0, 0) = <strong>(0, 0, 0)</strong> (right on pivot!)
                <br />
                Rotate shoulder 90° CCW: W₀ = RotZ(90°), W₁ = W₀ · Translate(2, 0, 0) = <strong>pos (0, 2, 0)</strong>
                <br />
                Final vertex: W₁ · (0, 0, 0) = <strong style={{ color: 'var(--ok)' }}>(0, 2, 0)</strong> ✓
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly <code>B₁⁻¹</code> strips away the bind-pose offset! When every bone stays in rest
                pose (<code>Wᵢ = Bᵢ</code>), <code>Mᵢ = Bᵢ · Bᵢ⁻¹ = I</code> (identity), leaving the mesh untouched.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-1-1-s3',
          title: 'Retrieval Check: Bone Weights',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An artist paints bone weights on a character’s knee vertex as [0.60, 0.60] instead of normalizing them to sum to 1.0. What happens to that vertex at runtime even in the neutral T-pose?"
              options={[
                { id: 'a', label: 'It stays in place because Mᵢ is identity' },
                { id: 'b', label: 'It explodes outward to 1.2× its distance from the mesh origin (scaled up 20%)' },
                { id: 'c', label: 'It collapses strictly onto the bone pivot at (0, 0, 0)' },
                { id: 'd', label: 'Only its normal flips backward while position stays unchanged' },
              ]}
              correctId="b"
              explanation="When Mᵢ = I, ∑ wᵢ Mᵢ v = (0.60 + 0.60) · I · v = 1.20 · v! Bone weights must form a convex combination (wᵢ ≥ 0 and ∑ wᵢ = 1) or the mesh inflates/shrinks relative to the origin."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Production asset pipelines always enforce normalized 4-bone weights packed into{' '}
                <code>RGBA8_UNORM</code> (keeping per-vertex skinning overhead to just 8 bytes: 4 bone indices + 4
                weights).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '10-1-2-lbs-vs-dqs',
      number: '10.1.2',
      title: 'Linear Blend Skinning (LBS) vs. Dual Quaternion Skinning (DQS)',
      depth: 'internals',
      summary:
        'Why blending 4×4 matrices shrinks wrists to zero volume (the candy-wrapper artifact), unit dual quaternions for exact rigid blending, antipodal sign guards, and interactive twist lab.',
      terms: ['LBS', 'Candy-Wrapper Artifact', 'Dual Quaternion', 'DQS', 'Antipodal Double Cover'],
      slides: [
        {
          id: 'gfx-10-1-2-s1',
          title: 'Why Matrix Averaging Destroys Volume',
          subtitle: 'The average of two rotation matrices is NOT a rotation matrix.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Dual quaternions blend rotations and translations as rigid screw motions, preserving 100% wrist/shoulder volume under twists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'\\text{LBS: } \\mathbf{v}\' = \\left(\\sum_i w_i \\mathbf{M}_i\\right)\\mathbf{v}, \\qquad \\text{DQS: } \\hat{\\mathbf{q}} = \\frac{\\sum_i w_i \\hat{\\mathbf{q}}_i}{\\left\\|\\operatorname{real}\\bigl(\\sum_i w_i \\hat{\\mathbf{q}}_i\\bigr)\\right\\|}'}
              />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked Proof: 180° Wrist Twist Collapse</div>
                  <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                    Bone 0 = I (0°), Bone 1 = RotX(180°) = diag(1, -1, -1).
                    <br />
                    At midpoint (w = 0.5, 0.5): 0.5·I + 0.5·RotX(180°) = <strong>diag(1, 0, 0)</strong>!
                    <br />
                    Every forearm vertex collapses straight onto the central bone axis —{' '}
                    <strong style={{ color: 'var(--danger)' }}>0% volume!</strong>
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Unit Dual Quaternion = Rigid Screw Motion</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    <code>q̂ = q_r + ε q_d</code> with dual unit <code>ε² = 0</code>. The real part{' '}
                    <code>q_r</code> encodes rotation; the dual part <code>q_d = ½ t q_r</code> encodes translation.
                    Blending and normalizing produces a <strong>pure rigid transform</strong> with zero volume loss!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                That catastrophic pinch is called the <strong>candy-wrapper artifact</strong> because the twisted sleeve
                looks exactly like the pinched ends of a foil candy wrapper. DQS eliminates it completely—with the
                small caveat of slight elbow “bulging” on extreme 135° hinge bends (fixed in AAA rigs via extra twist
                bones or pose-space blendshapes).
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-1-2-s2',
          title: 'DQS Shader Walkthrough & Antipodal Flip Guard',
          subtitle: 'Forgetting dot(q0, qi) < 0 flips the bone the long way around (350° spin!).',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Antipodal-Safe Dual Quaternion Blend"
              filename="dqs_skin.c"
              language="c"
              code={DQS_CODE}
              steps={[
                {
                  title: 'Shortest-arc hemisphere alignment',
                  lines: [8, 9, 10, 11],
                  explanation:
                    'Quaternions double-cover 3D rotations: q and -q represent the exact same orientation! If dot(q0.real, qi.real) < 0, negate qi before adding or the blend swings 300° backward through zero.',
                },
                {
                  title: 'Normalize dual quaternion',
                  lines: [14, 15, 16],
                  explanation:
                    'Dividing BOTH real and dual parts by |acc.real| restores unit rotation length and exact rigid screw motion.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Skipping that single <code>dot &lt; 0</code> sign flip is the #1 bug when implementing DQS for the
                first time—causing random limb segments to explode violently during specific animations.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-1-2-s3',
          title: 'Interactive Lab: LBS vs. DQS & XPBD Chain',
          subtitle: 'Drag wrist twist from 0° to 180° to see LBS collapse—then switch to XPBD Cloth Chain to compare integrators.',
          tag: 'Lab',
          visual: <LbsDqsXpbdPhysicsLab />,
          notes: (
            <div className="study-notes">
              <p>
                Watch the LBS cross-section pinch down to zero at <code>180°</code> while DQS preserves full radius.
                Then click <strong>XPBD Cloth Chain</strong> and press <strong>Play</strong> with{' '}
                <em>Explicit Euler</em> vs. <em>XPBD</em>!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '10-1-3-blendshapes-psd',
      number: '10.1.3',
      title: 'Blendshapes, Facial Rigs & Pose-Space Deformation',
      depth: 'mechanism',
      summary:
        'Additive linear morph targets for subtle facial expressions, FACS action units, GPU sparse delta packing, and corrective Pose-Space Deformation (PSD).',
      terms: ['Blendshape', 'Morph Target', 'FACS', 'Sparse Delta', 'PSD'],
      slides: [
        {
          id: 'gfx-10-1-3-s1',
          title: 'Linear Blendshape Formula & Worked Facial Example',
          subtitle: 'Adding weighted vertex deltas on top of the neutral mesh before skinning.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'\\mathbf{v}_{\\text{final}} = \\mathbf{v}_{\\text{base}} + \\sum_{k=1}^{K} w_k\\, \\Delta\\mathbf{v}_k'}
              />
              <div className="panel-box">
                <div className="panel-box-title">Corner-of-Mouth Vertex: Base = (2.0, 0.0, 1.0)</div>
                <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  Smile delta Δv₁ = (+0.3, +0.4, 0.0), weight w₁ = 0.8
                  <br />
                  Blink delta Δv₂ = (0.0, 0.0, 0.0) (unaffected — skipped via sparse packing!), weight w₂ = 1.0
                  <br />
                  Result = (2.0, 0.0, 1.0) + 0.8·(0.3, 0.4, 0.0) = <strong style={{ color: 'var(--ok)' }}>(2.24, 0.32, 1.00)</strong>
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Modern facial rigs (like MetaHuman) drive <strong>100–300+ FACS (Facial Action Coding System)</strong>{' '}
                shapes simultaneously. Because each shape only moves ~5–15% of head vertices, engines store{' '}
                <strong>sparse index+delta lists</strong> instead of dense full-mesh buffers, cutting VRAM by 10×!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-1-3-s2',
          title: 'Pose-Space Deformation (PSD) & 2024–2026 Neural Skinning',
          subtitle: 'Combining skeletons with corrective sculpts triggered automatically by joint angles.',
          tag: 'SOTA',
          visual: (
            <Callout kind="research" title="Fixing Skinning Limits With PSD & Neural Deformers">
              When an arm bends 130°, DQS prevents twisting collapse but creates subtle bulging; LBS shrinks the elbow.
              <strong> Pose-Space Deformation (PSD)</strong> triggers artist-sculpted corrective blendshapes keyed to
              joint angles. In 2024–2026 film/AAA pipelines (UE5 ML Deformer), compact MLPs compress 10,000-frame muscle
              &amp; cloth FEM simulations into real-time GPU vertex passes running under <strong>0.3 ms</strong>!
            </Callout>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the evaluation order: run <strong>blendshapes + PSD correctives FIRST</strong> in rest pose, then
                apply skeletal skinning (LBS/DQS) second so deltas rotate naturally with the head/arm!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
