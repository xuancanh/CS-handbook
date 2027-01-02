import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MetricChart } from '@/primitives';
import { BezierSubdivSdfLab } from './labs/BezierSubdivSdfLab';

function SubdivAndNaniteSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Loop subdivision edge stencil weights versus Nanite-style hierarchical cluster DAG cut"
    >
      {/* Left: Loop Edge Split Stencil */}
      <g transform="translate(20, 14)">
        <rect x="0" y="0" width="355" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Loop Subdivision Edge Vertex Stencil</text>
        <polygon points="85,102 177,42 269,102 177,162" fill="var(--accent-soft)" fillOpacity="0.4" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="85" y1="102" x2="269" y2="102" stroke="var(--accent)" strokeWidth="2.2" />
        {/* Weights */}
        <circle cx="85" cy="102" r="16" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
        <text x="85" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">3/8</text>
        <circle cx="269" cy="102" r="16" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
        <text x="269" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">3/8</text>
        <circle cx="177" cy="42" r="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
        <text x="177" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">1/8</text>
        <circle cx="177" cy="162" r="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
        <text x="177" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">1/8</text>
        <circle cx="177" cy="102" r="6" fill="var(--danger)" />
        <text x="177" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">new v_e</text>
        <text x="177" y="179" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Sum = 3/8 + 3/8 + 1/8 + 1/8 = 1.0 (C² smooth!)</text>
      </g>

      {/* Right: Nanite Cluster DAG */}
      <g transform="translate(405, 14)">
        <rect x="0" y="0" width="355" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Nanite Cluster DAG (Crack-Free LOD Cut)</text>
        {/* Coarse root */}
        <rect x="122" y="38" width="110" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
        <text x="177" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">128-Tri Root</text>
        {/* Mid level */}
        <rect x="44" y="88" width="102" height="26" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
        <text x="95" y="105" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Group A (LOD1)</text>
        <rect x="208" y="88" width="102" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
        <text x="259" y="105" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Far Cluster &checkmark;</text>
        {/* Fine level */}
        <rect x="24" y="136" width="68" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
        <text x="58" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Near C0 &checkmark;</text>
        <rect x="102" y="136" width="68" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
        <text x="136" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Near C1 &checkmark;</text>
        {/* DAG links */}
        <line x1="150" y1="66" x2="95" y2="88" stroke="var(--border-strong)" strokeWidth="1.4" />
        <line x1="204" y1="66" x2="259" y2="88" stroke="var(--border-strong)" strokeWidth="1.4" />
        <line x1="80" y1="114" x2="58" y2="136" stroke="var(--border-strong)" strokeWidth="1.4" />
        <line x1="110" y1="114" x2="136" y2="136" stroke="var(--border-strong)" strokeWidth="1.4" />
        <line x1="230" y1="114" x2="136" y2="136" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="177" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Shared locked borders between groups &rarr; zero cracks!</text>
      </g>
    </svg>
  );
}

const SDF_CSG_CODE = `// 3D SDF primitives & polynomial smooth union (Inigo Quilez)
float sd_sphere(float px, float py, float pz, float r) {
  return sqrtf(px*px + py*py + pz*pz) - r;
}

float op_smooth_union(float d1, float d2, float k) {
  float h = fmaxf(k - fabsf(d1 - d2), 0.0f) / k;
  return fminf(d1, d2) - h * h * k * 0.25f;  // Exact C1 fillet blend!
}

// Sphere tracing loop: advance strictly by safe radius d(p)
float t = 0.0f;
for (int i = 0; i < 64 && t < 100.0f; ++i) {
  float d = map_scene(ro + rd * t);
  if (d < 0.001f) break;  // HIT!
  t += d;                 // Lipschitz-1 guarantees no tunneling
}`;

export const subdivisionSdfAndNaniteTopic: Topic = {
  id: 'subdivision-sdf-and-nanite',
  number: '4.2',
  title: 'Subdivision, QEM Decimation, SDFs & Nanite Clusters',
  summary:
    'Catmull–Clark and Loop subdivision, Garland–Heckbert QEM simplification, sphere-traced Signed Distance Fields (SDFs), and Nanite-style virtualized micro-polygon clusters.',
  status: 'ready',
  sections: [
    {
      id: 'subdivision-and-qem',
      number: '4.2.1',
      title: 'Catmull–Clark / Loop Subdivision & QEM Decimation',
      depth: 'mechanism',
      summary:
        'Smoothing coarse cages into film-grade surfaces and collapsing million-triangle scans down cleanly by minimizing squared distance to adjacent planes.',
      terms: ['Catmull–Clark', 'Loop Subdivision', 'Extraordinary Vertex', 'QEM', 'Edge Collapse'],
      slides: [
        {
          id: 'gfx-c4-subdiv-primer',
          title: 'Two Opposites: Refine (Subdivision) & Simplify (QEM)',
          subtitle: 'Pixar films subdivide up; game engines & Nanite build LODs by collapsing down.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Loop works on triangles (C² except extraordinary vertices of valence ≠ 6); Catmull–Clark works on quads (C² except valence ≠ 4).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Catmull–Clark (Quads)</div>
                  <div style={{ fontSize: 12.5 }}>Each step inserts a <strong>Face point</strong> (average of vertices), an <strong>Edge point</strong> (avg of endpoints + adjacent face pts), and repositions old vertices with <code>(F + 2R + (n-3)P) / n</code>.</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">QEM (Quadric Error Metric)</div>
                  <div style={{ fontSize: 12.5 }}>Assigns each vertex a 4&times;4 matrix <code>Q = &Sigma; p pᵀ</code> measuring sum of squared distances to all incident triangle planes — greedily collapsing the lowest-error edge!</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Why QEM preserves sharp corners:</strong> Because squared distance to <em>multiple</em> meeting planes creates a steep error valley right at the corner apex! Uniform smoothing destroys creases; QEM places collapsed vertices exactly along original edges and corners.
            </p>
          ),
        },
        {
          id: 'gfx-c4-qem-derivation',
          title: 'Formalizing Garland–Heckbert QEM Error Minimizer',
          subtitle: 'One 4×4 symmetric matrix per vertex encodes arbitrary numbers of planes in O(1) memory.',
          tag: 'Proof',
          visual: (
            <Derivation
              title="QEM Sum-of-Squared-Plane-Distances Matrix"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Plane equation p = [a, b, c, d]ᵀ with unit normal (a²+b²+c²=1)',
                  tex: 'd^2(v, p) = (p^T v)^2 = v^T (p p^T) v = v^T K_p v',
                  note: 'v = [x, y, z, 1]ᵀ is homogeneous; K_p is a symmetric 4×4 fundamental error quadric.',
                },
                {
                  label: 'Sum over all triangles meeting at vertices v₁ and v₂',
                  tex: 'Q_{\\text{new}} = Q_1 + Q_2 \\implies E(v) = v^T Q_{\\text{new}} v',
                  note: 'Merging two vertices is literally adding two 4×4 matrices — only 10 unique floats stored per vertex!',
                },
                {
                  label: 'Solve linear system for optimal collapsed vertex v*',
                  tex: '\\nabla E(v^*) = 0 \\iff Q_{\\text{upper 3}\\times 3}\\,v^*_{xyz} = -q_{\\text{col}}',
                  note: 'If invertible, jump directly to optimal apex v*; otherwise pick best of v₁, v₂, or midpoint.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              QEM (Garland &amp; Heckbert, 1997) still powers almost every modern LOD pipeline, including Blender Decimate, meshoptimizer, and <strong>Unreal Engine 5 Nanite</strong>&rsquo;s offline DAG builder!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sdf-and-nanite',
      number: '4.2.2',
      title: 'Signed Distance Fields, Sphere Tracing & Nanite Micro-Polygons',
      depth: 'sota',
      summary:
        'Implicit CSG geometry without triangles, 2024–2026 virtualized cluster DAGs with software compute rasterizers, and the interactive Bézier/SDF lab.',
      terms: ['SDF', 'Lipschitz-1', 'Sphere Tracing', 'CSG Smooth Union', 'Meshlet', 'Software Rasterizer'],
      slides: [
        {
          id: 'gfx-c4-subdiv-nanite-svg',
          title: 'Loop Stencils & Nanite Hierarchical Cluster DAG',
          subtitle: 'Locking shared border vertices lets neighboring clusters switch LOD seamlessly without cracks.',
          tag: 'Diagram',
          visual: <SubdivAndNaniteSvg />,
          notes: (
            <ol>
              <li><strong>Left:</strong> Loop subdivision splits every triangle into 4 and weights new edge vertices as <code>3/8</code> endpoints + <code>1/8</code> opposite corners.</li>
              <li><strong>Right (Nanite):</strong> Meshes are partitioned into <strong>128-triangle clusters</strong> grouped bottom-up. Before simplifying each group via QEM, <em>shared boundary edges with neighbor groups are locked</em>, creating a Directed Acyclic Graph (DAG) that cuts seamlessly at pixel error &lt; 1 px!</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c4-sdf-code',
          title: 'CSG Smooth-Union SDF & Nanite Raster Efficiency',
          subtitle: 'Why sub-pixel triangles break hardware 2×2 pixel quads — and why compute software rasterizers win.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <CodeWalkthrough
                title="Lipschitz-1 Signed Distance Field & Sphere Tracing"
                filename="sdf_trace.c"
                language="c"
                code={SDF_CSG_CODE}
                steps={[
                  { title: 'Exact distance primitive', lines: [2, 4], explanation: 'Negative inside surface, 0 on boundary, positive Euclidean distance outside.', tag: 'SDF' },
                  { title: 'Polynomial smooth union (smin)', lines: [6, 9], explanation: 'Creates organic fillets automatically without boolean mesh intersections or remeshing!', tag: 'CSG' },
                  { title: 'Guaranteed-safe ray march', lines: [12, 17], explanation: 'Because |∇f| ≤ 1 (Lipschitz-1), stepping forward by d(p) can never skip past the surface.', tag: 'Trace' },
                ]}
              />
              <MetricChart
                title="Why Nanite Uses a Compute Software Rasterizer for 1-Pixel Triangles"
                defaultScale="linear"
                items={[
                  { label: 'Hardware 2×2 Quad (1-px tri)', sublabel: '3 of 4 lanes wasted as helpers!', value: 25, displayValue: '25% active', tone: 'danger' },
                  { label: 'Compute SW Rasterizer (Nanite)', sublabel: '64-bit atomic Z+ID packing, no quads', value: 88, displayValue: '3× faster', tone: 'ok' },
                ]}
                footnote="Nanite sends LARGE triangles to hardware rasterization and MICRO-triangles (≤ few px) to a Visibility Buffer compute shader."
              />
            </div>
          ),
          notes: (
            <p>
              <strong>2024–2026 Visibility Buffer standard:</strong> Rather than running full PBR during geometry rasterization, micro-polygon engines write a tiny <code>(clusterID, triangleID)</code> into a 64-bit Visibility Buffer using <code>atomicMax</code> (with Reverse-Z packed into the top 32 bits!), then evaluate materials <em>once per visible screen pixel</em> in a single screen-space pass!
            </p>
          ),
        },
        {
          id: 'gfx-c4-lab-slide',
          title: 'Interactive Lab: De Casteljau Bézier & 2D SDF Sphere Tracing',
          subtitle: 'Switch modes to inspect tangent subdivision or watch smooth-union sphere tracing circles converge.',
          tag: 'Lab',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <BezierSubdivSdfLab />
              <CheckQuestion
                prompt="In Nanite-style virtualized geometry, why does a compute-shader software rasterizer beat the GPU's fixed-function hardware rasterizer on 1-pixel micro-triangles?"
                options={[
                  { id: 'a', label: 'Hardware rasterizers cannot render more than 10,000 triangles per frame.' },
                  { id: 'b', label: 'Fixed-function rasterization dispatches 2×2 pixel quads (wasting ~75% of lanes on 1-px triangles), whereas compute packs depth+ID into a single 64-bit atomicMax visibility buffer.' },
                  { id: 'c', label: 'Compute shaders automatically apply ray-traced global illumination.' },
                  { id: 'd', label: 'Hardware rasterizers only support quads, not triangles.' },
                ]}
                correctId="b"
                explanation="Small micro-triangles drown hardware pixel pipelines in quad overhead and helper lanes. Writing a 64-bit (Reverse-Z depth << 32 | visID) atomically skips shading until one final pass evaluates visible pixels."
              />
            </div>
          ),
          notes: (
            <p>
              Remember to flip <code>SDF Trace</code> in the lab and slide <code>rayAngle</code> to graze the top silhouette — you can watch the step circles shrink dramatically, illustrating why naive sphere tracing slows down near silhouettes (solved via over-relaxation or cone tracing).
            </p>
          ),
        },
      ],
    },
  ],
};
