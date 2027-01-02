import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart } from '@/primitives';

function BvhTreeSvg() {
  return (
    <svg
      viewBox="0 0 800 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Bounding Volume Hierarchy tree turning O(T) linear ray checks into O(log T) pruning"
    >
      <defs>
        <marker id="bvhArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      {/* Root */}
      <rect x="300" y="16" width="200" height="40" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="400" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Root AABB (All 1M tris)</text>

      {/* Branches */}
      <line x1="360" y1="56" x2="210" y2="86" stroke="var(--ok)" strokeWidth="2" />
      <line x1="440" y1="56" x2="590" y2="86" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />

      {/* Left Hit */}
      <rect x="110" y="88" width="200" height="40" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="210" y="112" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">Left Box: HIT → descend</text>

      {/* Right Miss */}
      <rect x="490" y="88" width="200" height="40" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="590" y="112" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">Right Box: MISS → skip 500k!</text>

      {/* Leaves */}
      <line x1="170" y1="128" x2="115" y2="158" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="250" y1="128" x2="310" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />

      <rect x="30" y="160" width="170" height="38" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="115" y="183" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">Leaf: test 4 triangles</text>

      <rect x="225" y="160" width="170" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="310" y="183" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Leaf: skip (miss pointer)</text>

      {/* Skip pointer arrow */}
      <path d="M 395 179 Q 460 179 490 128" fill="none" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#bvhArr)" />
      <text x="488" y="176" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">escape/skip ptr</text>
    </svg>
  );
}

const STACKLESS_BVH_CODE = `// Stackless BVH traversal using hit/miss skip pointers (zero per-thread stack!)
int hitIdx = -1;
float closestT = 1e30f;
int nodeIdx = 0; // root

while (nodeIdx >= 0) {
    const BVHNode* n = &nodes[nodeIdx];
    if (!intersectAABB(ray, n->boundsMin, n->boundsMax, closestT)) {
        nodeIdx = n->missNext; // jump past entire subtree in O(1)!
        continue;
    }
    if (n->isLeaf) {
        for (int i = 0; i < n->triCount; ++i) {
            float t = intersectTriWatertight(ray, tris[n->firstTri + i]);
            if (t > 0.0f && t < closestT) {
                closestT = t;
                hitIdx = n->firstTri + i;
            }
        }
        nodeIdx = n->missNext; // advance to next sibling subtree
    } else {
        nodeIdx = n->hitNext;  // usually nodeIdx + 1 in DFS layout
    }
}`;

export const rayIntersectionAndBvhTopic: Topic = {
  id: 'ray-intersection-and-bvh',
  number: '9.1',
  title: 'Watertight Intersection & SAH BVH Traversal',
  summary:
    'Eliminating hairline edge leaks with Woop–Benthin–Wald watertight ray-triangle math, Surface Area Heuristic (SAH) tree construction, CWBVH compression, and stackless GPU traversal.',
  status: 'ready',
  sections: [
    {
      id: '9-1-1-watertight-ray-tri',
      number: '9.1.1',
      title: 'Watertight Ray-Triangle Intersection',
      depth: 'internals',
      summary:
        'Why standard Möller–Trumbore lets rays slip through shared mesh edges, the Woop–Benthin–Wald shear transform, and exact floating-point sign consistency.',
      terms: ['Möller–Trumbore', 'Watertight', 'Barycentric Coordinates', 'Edge Function', 'Hairline Crack'],
      slides: [
        {
          id: 'gfx-9-1-1-s1',
          title: 'The Hairline Crack Problem & Vocabulary Primer',
          subtitle: 'Why rays can pass straight through two triangles that share the exact same edge vertices.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Watertight intersection guarantees zero rays slip between adjacent triangles sharing identical edge endpoints.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Classic Möller–Trumbore Leaks</div>
                <p style={{ margin: 0, fontSize: 13 }}>
                  Classic Möller–Trumbore computes edge cross products in <strong>world space</strong> using each
                  triangle’s local vertex order (<code>v1 - v0</code>, <code>v2 - v0</code>). Tiny IEEE-754 rounding
                  differences can make <em>both</em> adjacent triangles decide the ray is <code>-1e-8</code> outside
                  their shared edge—spawning bright sky pixels through solid walls!
                </p>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Barycentric Coords (u, v, w)</div>
                    <p style={{ margin: 0, fontSize: 12.2 }}>
                      Any point inside triangle <code>(A, B, C)</code> is{' '}
                      <code>wA + uB + vC</code> with <code>u, v, w ≥ 0</code> and <code>u + v + w = 1</code>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Watertight Guarantee</div>
                    <p style={{ margin: 0, fontSize: 12.2 }}>
                      Woop, Benthin &amp; Wald (2013) shear coordinates so the ray travels along <code>+Z</code> from{' '}
                      <code>(0, 0, 0)</code>, reducing the test to 2D edge determinants that evaluate{' '}
                      <strong>bit-identically</strong> (with opposite sign) on both triangles!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Key Trick: Major-Axis Permutation</div>
                  <p style={{ margin: 0, fontSize: 12.2 }}>
                    Pick <code>kz</code> = axis of largest <code>|dir|</code> so division <code>1 / d_z</code> is never
                    near zero; cyclically permute <code>(kx, ky, kz)</code> to preserve winding sign.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                In offline film rendering and hardware ray tracing (DXR / Vulkan RT), watertight intersection is
                non-negotiable. Even a 1-in-a-million edge crack shines white firefly dots straight through indoor
                corridors and breaks shadow integrity.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-1-1-s2',
          title: 'Worked Example: 2D Projected Edge-Function Test',
          subtitle: 'Once sheared along +Z, ray-triangle hit is just three 2D cross products.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'U = C_x B_y - C_y B_x, \\quad V = A_x C_y - A_y C_x, \\quad W = B_x A_y - B_y A_x'}
              />
              <div className="panel-box">
                <div className="panel-box-title">Sheared Vertices: A = (-1, -1), B = (2, -1), C = (0, 2)</div>
                <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  U = 0·(-1) - 2·2 = <strong>-4</strong>
                  <br />
                  V = (-1)·2 - (-1)·0 = <strong>-2</strong>
                  <br />
                  W = 2·(-1) - (-1)·(-1) = <strong>-3</strong>
                  <br />
                  All three share the <strong>same sign (≤ 0)</strong> → HIT! Barycentrics = (U, V, W)/(U+V+W) = (4/9, 2/9, 3/9).
                </p>
              </div>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
                Variables: <code>A, B, C</code> are triangle vertices translated by <code>-rayOrigin</code> and sheared
                by <code>(-d_x/d_z, -d_y/d_z, 1/d_z)</code>. Fallback to <code>double</code> only when{' '}
                <code>U == 0 || V == 0 || W == 0</code>!
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Because the shear matrix depends <em>only on the ray</em> (never on the triangle), vertices{' '}
                <code>A, B, C</code> get transformed identically whether processed as part of Triangle 1 or Triangle 2.
                Flipping edge <code>B → C</code> to <code>C → B</code> negates the determinant bit-for-bit, guaranteeing
                at least one triangle hits!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-1-1-s3',
          title: 'Retrieval Check: Watertight Edge Test',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does the Woop–Benthin–Wald algorithm compute the ray-axis permutation and shear transform using only the ray direction before testing any triangle?"
              options={[
                { id: 'a', label: 'It eliminates the need to normalize vertex normals before lighting' },
                { id: 'b', label: 'It compresses every triangle into 16 bits inside VRAM' },
                { id: 'c', label: 'Two adjacent triangles sharing an edge then transform those shared vertices identically, making edge tests strictly antisymmetric with zero cracks' },
                { id: 'd', label: 'It converts triangles into spheres so SAH BVH splits are rotation-invariant' },
              ]}
              correctId="c"
              explanation="When the coordinate transform depends solely on the ray, shared vertices produce bit-identical sheared coordinates across neighboring triangles—preventing rounding mismatches that cause hairline leaks."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Also note the self-intersection companion rule: after a hit, offset the next ray origin slightly along
                the geometric normal using <strong>Wächter &amp; Binder’s float-bit offset</strong> so secondary shadow
                rays never re-hit the triangle they just left!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '9-1-2-sah-bvh-stackless',
      number: '9.1.2',
      title: 'SAH BVH Construction & Stackless GPU Traversal',
      depth: 'internals',
      summary:
        'Using the Surface Area Heuristic to minimize expected ray visits, stackless skip pointers vs. local stacks, 8-wide compressed BVH (CWBVH), and RT core throughput.',
      terms: ['BVH', 'AABB', 'SAH', 'Stackless Traversal', 'Skip Pointer', 'CWBVH', 'BLAS / TLAS'],
      slides: [
        {
          id: 'gfx-9-1-2-s1',
          title: 'BVH Tree Pruning & Skip Pointers',
          subtitle: 'Rejecting half a million triangles with a single 6-float bounding-box test.',
          tag: 'Diagram',
          visual: <BvhTreeSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Testing every ray against 1,000,000 triangles takes ~1M ops per ray—unusable even offline. A{' '}
                <strong>Bounding Volume Hierarchy (BVH)</strong> wraps clusters inside nested Axis-Aligned Bounding
                Boxes (AABBs), dropping average work to <code>O(log T)</code> (~25 box tests!).
              </p>
              <p>
                Modern APIs split BVHs into two layers: <strong>BLAS</strong> (Bottom-Level, per rigid mesh) and{' '}
                <strong>TLAS</strong> (Top-Level, instanced transform matrices—rebuilt cheaply every frame for moving
                characters!).
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-1-2-s2',
          title: 'The Surface Area Heuristic (SAH)',
          subtitle: 'Probability a random ray hits child box B equals SurfaceArea(B) / SurfaceArea(Parent).',
          tag: 'Formal',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'\\text{Cost}(L, R) = C_{\\text{trav}} + \\frac{\\text{SA}(L)}{\\text{SA}(P)} N_L C_{\\text{isect}} + \\frac{\\text{SA}(R)}{\\text{SA}(P)} N_R C_{\\text{isect}}'}
              />
              <div className="panel-box">
                <div className="panel-box-title">Why SAH Beats Equal-Count Median Splits</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  Imagine 1 giant wall spanning 100 m next to 99 tiny pebbles in a 1 m shoebox. A naive 50/50 median
                  split lumps the giant wall with 49 pebbles, forcing rays anywhere near the wall to test 50 items. SAH
                  gladly splits <code>1 | 99</code>—shrinking the pebble box’s surface area by <strong>100×</strong>!
                </p>
              </div>
              <p style={{ margin: 0, fontSize: 11.8, color: 'var(--text-muted)' }}>
                Variables: <code>C_trav</code> = cost to test 2 child boxes; <code>C_isect</code> = cost per triangle
                test; <code>SA(B)</code> = box surface area <code>2(wh + hd + dw)</code>; <code>N_L, N_R</code> =
                triangle counts.
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Builders approximate exact <code>O(T log T)</code> sweep SAH with <strong>8–16-bin binned SAH</strong>{' '}
                (Wald 2007), building a 1M-triangle BVH in milliseconds on GPU/CPU with &lt;2% trace-speed loss!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-1-2-s3',
          title: 'Stackless GPU BVH Traversal Walkthrough',
          subtitle: 'Precomputed hitNext/missNext indices eliminate per-thread stack memory pressure.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Stackless Skip-Pointer BVH Loop"
              filename="bvh_stackless.c"
              language="c"
              code={STACKLESS_BVH_CODE}
              steps={[
                {
                  title: 'Miss skips entire subtree immediately',
                  lines: [8, 9, 10, 11],
                  explanation:
                    'No stack pop needed! In depth-first pre-order layout, n->missNext points directly to the next sibling or uncle node.',
                },
                {
                  title: 'Leaf updates closestT for early pruning',
                  lines: [12, 13, 14, 15, 16, 17, 18, 19, 20],
                  explanation:
                    'Shrinking closestT immediately rejects farther AABBs on subsequent iterations—huge speedup for opaque primary rays.',
                },
                {
                  title: 'Hit descends to first child',
                  lines: [21, 22, 23],
                  explanation:
                    'n->hitNext visits the left child next (typically nodeIdx + 1 for tight cache locality).',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                On hardware GPUs, storing a 64-entry software stack per thread burns precious register/local memory
                and caps occupancy. Stackless skip-pointers—or NVIDIA/AMD’s quantized <strong>8-wide CWBVH</strong>{' '}
                (testing 8 child boxes in one compressed cache line!)—keep warps humming efficiently.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-1-2-s4',
          title: 'Ray Throughput Across Architectures',
          subtitle: 'Relative rays/second on a typical 1080p path-tracing scene (normalized).',
          tag: 'Benchmark',
          visual: (
            <MetricChart
              title="Relative Ray-Intersection Throughput (Higher = Faster)"
              defaultScale="log"
              items={[
                { label: 'Brute Force (No BVH)', sublabel: 'O(T) per ray', value: 0.01, displayValue: '0.01×', tone: 'danger' },
                { label: 'Median-Split Binary BVH', sublabel: 'Software compute shader', value: 1.0, displayValue: '1.0× (baseline)', tone: 'warn' },
                { label: 'SAH Binary BVH', sublabel: '2–3× fewer box visits', value: 2.6, displayValue: '2.6×', tone: 'accent' },
                { label: '8-Wide CWBVH (Ylitie et al.)', sublabel: 'Compressed quantized nodes', value: 4.8, displayValue: '4.8×', tone: 'teal' },
                { label: 'Dedicated RT Cores (DXR / VK RT)', sublabel: 'Fixed-function box/tri units', value: 18.0, displayValue: '18×+', tone: 'ok' },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Dedicated RT cores offload the entire <code>intersectAABB</code> + <code>intersectTri</code> traversal
                loop off shader ALUs while the SM handles material evaluation and path state.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
