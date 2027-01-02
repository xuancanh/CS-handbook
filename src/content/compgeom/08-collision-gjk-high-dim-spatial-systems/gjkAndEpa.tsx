import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';
import { GjkEpaCollisionLab } from './labs/GjkEpaCollisionLab';

export const gjkAndEpaTopic: Topic = {
  id: 'gjk-and-epa',
  number: '8.2',
  title: 'GJK & EPA Convex Collision via Minkowski Difference',
  summary:
    'Detecting collisions and computing penetration depth for ANY convex shape — polygons, hulls, capsules, spheres — using support mappings without building A - B.',
  status: 'ready',
  sections: [
    {
      id: 'gjk-epa-core',
      number: '8.2.1',
      title: 'Minkowski Difference, Support Functions & Simplex Evolution',
      depth: 'mechanism',
      summary: 'Two convex shapes intersect iff their Minkowski difference contains the origin — and GJK probes it with a tiny simplex.',
      terms: ['Minkowski sum', 'Minkowski difference', 'Support function', 'GJK', 'Simplex', 'Voronoi regions', 'EPA'],
      slides: [
        {
          id: 'gjk-primer',
          title: 'The Minkowski Difference Trick: One Point Replaces Two Shapes',
          subtitle: 'Every collision problem collapses into: does the single convex shape A - B contain (0, 0)?',
          tag: 'Vocabulary Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Minkowski Difference &amp; Support Mapping</div>
                <MathFormula display tex="A \ominus B = \{\, a - b \mid a \in A,\; b \in B \,\}" />
                <div style={{ fontSize: 13, marginTop: 6 }}>
                  Two shapes <MathFormula tex="A, B" /> share a point <MathFormula tex="p \in A \cap B" /> <strong>if and only if</strong> <MathFormula tex="p - p = \mathbf{0} \in A \ominus B" />!
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Why We NEVER Build the Full Polygon A - B</div>
                  <p style={{ margin: '4px 0 0', fontSize: 13 }}>
                    Building <MathFormula tex="A \ominus B" /> explicitly creates up to <MathFormula tex="O(|A| \cdot |B|)" /> vertices. Instead, <strong>GJK</strong> only queries a <strong>support function</strong> <MathFormula tex="S(\mathbf{d})" /> that returns the farthest point along direction <MathFormula tex="\mathbf{d}" />:
                  </p>
                  <MathFormula display tex="S_{A \ominus B}(\mathbf{d}) = S_A(\mathbf{d}) - S_B(-\mathbf{d})" />
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    Works seamlessly for <strong>implicit shapes</strong>: sphere <MathFormula tex="S(\mathbf{d}) = c + r\,\hat{\mathbf{d}}" />, capsule, cylinder, cone, or convex hull — zero tessellation needed!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Early-Rejection Theorem">
                  If the brand-new extreme point <MathFormula tex="p = S_{A \ominus B}(\mathbf{d})" /> fails to pass the origin along search direction <MathFormula tex="\mathbf{d}" /> — i.e., <strong><MathFormula tex="p \cdot \mathbf{d} < 0" /></strong> — then the entire convex shape <MathFormula tex="A \ominus B" /> lies behind the origin plane. <strong>No collision! Terminate immediately.</strong>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Pause and appreciate how brilliant <strong>GJK</strong> (Gilbert–Johnson–Keerthi, 1988) is: you never compute a single edge-edge cross product! You only ask two shapes: &ldquo;what is your extreme point in direction <MathFormula tex="\mathbf{d}" />?&rdquo; and &ldquo;what is your extreme point in direction <MathFormula tex="-\mathbf{d}" />?&rdquo;
              </p>
              <p>
                In 2D, the evolving simplex has at most <strong>3 vertices</strong> (a triangle); in 3D, at most <strong>4 vertices</strong> (a tetrahedron). Typical game physics pairs converge in <strong>3 to 6 iterations</strong>!
              </p>
            </div>
          ),
          takeaway: 'GJK probes A - B strictly via support(A, d) - support(B, -d), handling implicit smooth shapes and high-poly hulls alike.',
        },
        {
          id: 'epa-derivation',
          title: 'From Collision Boolean to Penetration Depth: EPA',
          subtitle: 'GJK only tells you YES/NO — Expanding Polytope Algorithm (EPA) pushes the simplex outward to find the exact MTV',
          tag: 'EPA Mechanism',
          visual: (
            <Derivation
              title="Expanding Polytope Algorithm (EPA) Loop"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Seed EPA with GJK final simplex',
                  tex: '\\mathcal{P}_0 = \\text{GJK terminating triangle (2D) or tetrahedron (3D) containing } \\mathbf{0}',
                  note: 'Make sure the origin sits strictly inside (or handle touching-edge case if degenerate).',
                },
                {
                  label: '2. Find closest face/edge of polytope to origin',
                  tex: 'f^* = \\arg\\min_{f \\in \\mathcal{P}_k} (\\mathbf{n}_f \\cdot \\mathbf{v}_f), \\quad d^* = \\mathbf{n}_{f^*} \\cdot \\mathbf{v}_{f^*}',
                  note: 'Here n_f is unit outward normal and v_f is any vertex on face f. Distance d* is stored in a min-heap.',
                },
                {
                  label: '3. Probe Minkowski difference along outward normal',
                  tex: 'p = S_{A \\ominus B}(\\mathbf{n}_{f^*})',
                  note: 'Ask whether the true boundary of A - B extends farther outward past face f*.',
                },
                {
                  label: '4. Convergence or expand polytope',
                  tex: '(p \\cdot \\mathbf{n}_{f^*}) - d^* < \\varepsilon \\;\\Longrightarrow\\; \\text{MTV} = d^* \\mathbf{n}_{f^*}',
                  note: 'Otherwise delete all faces visible from p and stitch a new cone of triangles to p, repeating until converged!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly <strong>EPA</strong> mirrors the <strong>Quickhull / incremental convex hull</strong> algorithm! You repeatedly find the face closest to the origin, probe outward with the exact same `support` function GJK already gave you, and inflate the polytope until no point exists farther past that face.
              </p>
              <Callout kind="pitfall" title="Curved Shape EPA Iteration Cap">
                On smooth curved shapes like spheres or capsules, the exact Minkowski boundary has infinitely many faces, so EPA approaches convergence asymptotically. Production engines (<strong>Jolt, PhysX, Rapier</strong>) cap EPA iterations (e.g., 32–64) and add an exact fast-path for sphere/capsule primitives!
              </Callout>
            </div>
          ),
          takeaway: 'EPA inflates GJK’s terminating simplex outward toward the closest boundary face of A - B to extract exact penetration depth & MTV.',
        },
        {
          id: 'gjk-trace',
          title: 'Worked 2D GJK Trace: Step-by-Step Simplex Evolution',
          subtitle: 'Watch the triple-product vector always point directly toward the origin (0, 0)',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="GJK 2D Simplex Evolution (Origin Inside Minkowski Difference)"
              columns={['Simplex', 'Search Direction d', 'Action']}
              steps={[
                {
                  label: '1. Initial support',
                  summary: 'Pick arbitrary d = (1, 0), probe v0 = S(d) = (4, -1).',
                  status: 'normal',
                  state: {
                    'Simplex': '[ v0=(4,-1) ]',
                    'Next dir d': '-v0 = (-4, 1) (toward origin!)',
                    'Status': 'Need second vertex',
                  },
                },
                {
                  label: '2. Segment check',
                  summary: 'Probe v1 = S(-4, 1) = (-3, 2). Check v1 · d = 12+2 = 14 > 0 (passed origin!).',
                  status: 'normal',
                  state: {
                    'Simplex': '[ v0=(4,-1), v1=(-3,2) ]',
                    'Edge normal': 'd = (ab × ao) × ab points toward (0,0)',
                    'Status': 'Segment does not enclose origin',
                  },
                },
                {
                  label: '3. Triangle check',
                  summary: 'Probe v2 = S(d) = (-1, -3). Test Voronoi regions outside edges v2-v0 and v2-v1.',
                  status: 'ok',
                  state: {
                    'Simplex': '[ v0, v1, v2 ] (triangle)',
                    'Outside v2-v0?': 'NO (dot <= 0)',
                    'Outside v2-v1?': 'NO => Origin is INSIDE! COLLISION!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice the vector triple-product shortcut `(a × b) × c = b(a·c) - a(b·c)`: it computes the exact perpendicular vector pointing <em>toward the origin</em> without ever calling `sqrt` or `normalize`!
              </p>
            </div>
          ),
        },
        {
          id: 'gjk-lab-slide',
          title: 'Interactive Lab: Live SAT / GJK / EPA & Minkowski Difference',
          subtitle: 'Drag Shape B around with sliders and watch the Minkowski polygon, GJK simplex, and EPA edge react live!',
          tag: 'Hands-On Lab',
          visual: <GjkEpaCollisionLab />,
          notes: (
            <div>
              <p>
                Watch both canvases together!
              </p>
              <ol>
                <li>Click <strong>Separated</strong>: notice `(0, 0)` sits outside the purple Minkowski polygon on the right, and GJK exits in just a few support calls.</li>
                <li>Click <strong>Shallow Overlap</strong>: `(0, 0)` slips inside `A - B`, the GJK blue simplex wraps right around `(0, 0)`, and the yellow EPA edge highlights the shortest face to escape!</li>
                <li>Slide <strong>Angle</strong> slowly and watch how the shape of `A - B` morphs continuously while the collision invariant stays 100% exact: <strong>touching ↔ origin inside `A - B`</strong>.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'gjk-check',
          title: 'Concept Check: GJK Termination',
          subtitle: 'Confirm the exact geometric stopping condition for separation',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="During a GJK iteration with current search direction d, you compute the new Minkowski difference extreme point p = S_A(d) - S_B(-d). Which condition IMMEDIATELY proves shapes A and B do NOT collide?"
              options={[
                { id: 'a', label: 'p · d < 0 (the farthest point in direction d did not reach past the origin)' },
                { id: 'b', label: '||p|| > ||d|| (the support vector is longer than d)' },
                { id: 'c', label: 'p · d > 0 (the support point crossed past the origin)' },
                { id: 'd', label: 'The simplex now contains 3 vertices in 2D' },
              ]}
              correctId="a"
              explanation="Because p is the MOST extreme point of the convex set A - B along direction d, p · d < 0 proves that EVERY point of A - B has negative dot product with d — meaning a hyperplane normal to d cleanly separates A - B from the origin (0, 0)!"
            />
          ),
          notes: (
            <div>
              <p>
                Always include a tiny duplicate-vertex guard (`p already in simplex`) in production GJK to prevent infinite loops on floating-point rounding near grazing faces!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
