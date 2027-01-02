import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { SahBvhRtreeH3Lab } from './labs/SahBvhRtreeH3Lab';

export const bvhSahAndLbvhTopic: Topic = {
  id: 'bvh-sah-and-lbvh',
  number: '7.3',
  title: 'BVH with Surface Area Heuristic (SAH) & GPU LBVH (Morton Codes)',
  summary:
    'Object-partitioning trees powering ray tracing and physics engines: exact SAH cost derivation, binned O(n log n) builders, and parallel Karras LBVH on GPUs.',
  status: 'ready',
  sections: [
    {
      id: 'bvh-sah-lbvh',
      number: '7.3.1',
      title: 'SAH Cost Model & Parallel Morton-Code LBVH',
      depth: 'sota',
      summary: 'Why surface area measures ray-hit probability — and how 30-bit Morton codes build a million-triangle BVH in milliseconds on a GPU.',
      terms: ['BVH', 'Surface Area Heuristic', 'SAH', 'Binned BVH', 'Morton code', 'Z-order curve', 'LBVH', 'Karras radix tree'],
      slides: [
        {
          id: 'bvh-primer',
          title: 'BVH vs. k-d Tree: Partition Objects, Not Empty Space',
          subtitle: 'Every triangle lives in EXACTLY one leaf — guaranteeing bounded O(n) memory and instant animation refits',
          tag: 'Motivation',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Ray Tracers &amp; Physics Engines Standardized on BVH</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>No primitive duplication:</strong> Unlike k-d/BSP trees (which duplicate triangles crossing split planes), a BVH stores each object in <em>one</em> leaf: at most <MathFormula tex="2n - 1" /> total nodes!
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Refit-friendly:</strong> When characters animate and vertices move, just recompute child bounding boxes bottom-up without rebuilding topology (covered in Chapter 8!).
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)', fontSize: 13 }}>
                  <strong>Core Ray-Hit Probability Law (Crofton / Convex Geometry):</strong> For any convex box <MathFormula tex="B" /> completely nested inside parent convex box <MathFormula tex="P" />, the probability that a random uniformly distributed ray hitting <MathFormula tex="P" /> also hits <MathFormula tex="B" /> is <strong>EXACTLY</strong> the ratio of surface areas: <MathFormula tex="\Pr[\text{hit } B \mid \text{hit } P] = \frac{\text{SA}(B)}{\text{SA}(P)}" />!
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="2024–2026 Hardware RT Core Reality">
                  Modern GPUs (NVIDIA Blackwell/Ada RT Cores, AMD RDNA 4, Apple M-series ray accelerators) execute BVH node-box and ray-triangle intersections in dedicated silicon — often using <strong>wide 4-way or 8-way BVHs (BVH4 / BVH8)</strong> compressed with quantized child bounds to maximize SIMD/memory bandwidth!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why <em>surface area</em> (and in 2D, <em>perimeter</em>) — NOT volume! — controls ray-tracing cost: a paper-thin giant wall has zero volume yet catches 100% of rays crossing the room. Surface area captures ray cross-section accurately.
              </p>
            </div>
          ),
          takeaway: 'Surface area (not volume) determines conditional ray-intersection probability for nested bounding boxes.',
        },
        {
          id: 'sah-derivation',
          title: 'Deriving the Surface Area Heuristic (SAH) & Binned Building',
          subtitle: 'Minimize expected ray cost directly — then approximate in O(n) per level with 12–32 spatial bins',
          tag: 'Formula Derivation',
          visual: (
            <Derivation
              title="Surface Area Heuristic (SAH) Split Cost"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Base cost of intersecting all N primitives without splitting',
                  tex: 'C_{\\text{leaf}}(P) = N \\cdot C_{\\text{isect}}',
                  note: 'Here N is primitive count in node P, and C_isect is cost of testing one triangle.',
                },
                {
                  label: 'Expected cost of splitting P into left (L) and right (R) child boxes',
                  tex: 'C_{\\text{SAH}}(L, R) = C_{\\text{trav}} + \\frac{\\text{SA}(L)}{\\text{SA}(P)} N_L C_{\\text{isect}} + \\frac{\\text{SA}(R)}{\\text{SA}(P)} N_R C_{\\text{isect}}',
                  note: 'C_trav is cost of entering node P and testing both child boxes. Stop splitting when min C_SAH >= C_leaf!',
                },
                {
                  label: 'Why exact sweep is slow & how Binned SAH fixes it',
                  tex: '\\text{Exact: } O(n \\log n) \\text{ sort/level} \\;\\longrightarrow\\; \\text{Binned (}B=16\\text{): } O(n) \\text{ pass/level!}',
                  note: 'Project centroids into 16 uniform bins per axis, prefix-sum left/right AABBs in O(B), evaluate 15 candidate planes!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly <strong>Binned SAH</strong> beats sorting every level: projecting 1 million triangles into 16 bins per axis takes one cache-friendly linear sweep with zero comparisons, and empirically achieves <strong>95–99% of exact SAH ray-trace speed</strong> in a fraction of build time!
              </p>
            </div>
          ),
          takeaway: 'Binned SAH (12–32 bins/axis) builds near-optimal BVHs with a single linear scan per level.',
        },
        {
          id: 'lbvh-morton',
          title: 'GPU Linear BVH (LBVH): 30-Bit Morton Codes & Karras Radix Trees',
          subtitle: 'Sort primitives along a 3D Z-order curve, then emit every internal node in parallel with zero locks!',
          tag: 'GPU SOTA',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <BitField
                title="30-Bit 3D Morton (Z-Order) Code Layout (10 bits per axis = 1024³ grid)"
                wordWidthLabel="30-bit Morton key"
                segments={[
                  { id: 'z9', bits: '29', name: 'z9', widthWeight: 1, tone: 'purple', description: 'Most significant bit of quantized Z coordinate (top octree level split).' },
                  { id: 'y9', bits: '28', name: 'y9', widthWeight: 1, tone: 'ok', description: 'Most significant bit of quantized Y coordinate (top octree level split).' },
                  { id: 'x9', bits: '27', name: 'x9', widthWeight: 1, tone: 'accent', description: 'Most significant bit of quantized X coordinate (top octree level split).' },
                  { id: 'mid', bits: '26:3', name: 'z8..x1 interleaved', value: '8 octree levels', widthWeight: 6, tone: 'teal', description: 'Bits from Z, Y, and X interleaved from coarse to fine so nearby 3D cells share long common prefixes.' },
                  { id: 'z0', bits: '2', name: 'z0', widthWeight: 1, tone: 'purple', description: 'Least significant bit of quantized Z coordinate.' },
                  { id: 'y0', bits: '1', name: 'y0', widthWeight: 1, tone: 'ok', description: 'Least significant bit of quantized Y coordinate.' },
                  { id: 'x0', bits: '0', name: 'x0', widthWeight: 1, tone: 'accent', description: 'Least significant bit of quantized X coordinate.' },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: 13 }}>
                  <div className="panel-box-title">Karras (2012) Fully-Parallel Construction Pipeline</div>
                  <ol style={{ margin: '4px 0 0', paddingLeft: 18 }}>
                    <li>Quantize each primitive centroid <MathFormula tex="(x, y, z) \in [0, 1]^3" /> to 10-bit ints; interleave bits into a 30-bit (or 60-bit) Morton code.</li>
                    <li>Parallel <strong>GPU Radix Sort</strong> all <MathFormula tex="n" /> primitives by Morton code.</li>
                    <li>Launch <MathFormula tex="n - 1" /> GPU threads simultaneously — thread <MathFormula tex="i" /> computes its binary-radix split range using <strong>hardware `clz` (count leading zeros)</strong> on XORed Morton codes to emit internal node <MathFormula tex="i" /> directly with zero mutexes!</li>
                    <li>Single bottom-up atomic pass unions child AABBs into parent nodes.</li>
                  </ol>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="HLBVH: Best of Both Worlds">
                  Pure LBVH builds <strong>10×–50× faster</strong> than CPU SAH (great for dynamic physics/frames), though ray trace speed is ~15–30% slower due to fixed grid splits. <strong>HLBVH</strong> builds LBVH clusters for the bottom treelets and runs high-quality <strong>SAH</strong> on the top nodes!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why `clz(morton[i] ^ morton[j])` is pure GPU magic: the number of matching leading bits between two sorted Morton codes equals the <strong>exact octree depth</strong> of their lowest common ancestor! Every thread writes its own node independently in parallel.
              </p>
            </div>
          ),
          takeaway: 'Karras LBVH turns 3D tree construction into a parallel radix sort plus O(1) clz() bit checks per internal node.',
        },
        {
          id: 'bvh-lab-slide',
          title: 'Interactive Lab: SAH Split Cost & S2/H3 Grid Geometry',
          subtitle: 'Sweep the candidate split plane to see why SAH avoids chopping large boxes — or toggle to S2/H3 grids!',
          tag: 'Hands-On Lab',
          visual: <SahBvhRtreeH3Lab />,
          notes: (
            <div>
              <p>
                Try the <strong>Clustered Objects</strong> preset first: slide `x` across the scene and notice where the global minimum of the SAH cost curve sits — right between the tight left cluster and the two wide right boxes (at `x ≈ 160`–`200`), keeping both child boxes tight and non-overlapping!
              </p>
              <p>
                Switch to the <strong>S2 Square vs H3 Hex</strong> tab to preview the exact neighbor-distance bias covered in the next topic!
              </p>
            </div>
          ),
        },
        {
          id: 'bvh-check',
          title: 'Concept Check: SAH & LBVH',
          subtitle: 'Check the geometric intuition behind SAH',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="In the 3D Surface Area Heuristic (SAH) for BVH splitting, why do we weight each child's primitive count by SA(child) / SA(parent) rather than Volume(child) / Volume(parent)?"
              options={[
                { id: 'a', label: 'Volumes cannot be computed for axis-aligned bounding boxes' },
                { id: 'b', label: 'Surface area is always an exact power of two for SIMD alignment' },
                { id: 'c', label: 'For a uniformly random ray hitting convex parent P, the conditional probability of hitting nested convex child C equals SA(C) / SA(P)' },
                { id: 'd', label: 'Volume weighting would make LBVH radix sort unstable' },
              ]}
              correctId="c"
              explanation="By integral (Crofton) geometry, a random line hitting convex body P hits nested convex body C with probability strictly proportional to surface area SA(C) / SA(P). A flat, zero-volume bounding box around a wall still intercepts rays proportional to its surface area."
            />
          ),
          notes: (
            <div>
              <p>
                Think of a flat glass window pane: zero volume, huge surface area, high probability of getting hit by rays!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
