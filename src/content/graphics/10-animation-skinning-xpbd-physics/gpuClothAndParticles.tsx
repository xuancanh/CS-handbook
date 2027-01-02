import type { Topic } from '@/types/content';
import { CheckQuestion, MetricChart } from '@/primitives';

function SpatialHashSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Uniform spatial hash grid turning O(N^2) particle collision checks into O(N) 3x3x3 neighborhood lookups"
    >
      <rect x="14" y="14" width="352" height="156" rx="10" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="190" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Naive All-Pairs: O(N²)
      </text>
      <text x="190" y="88" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        N = 100,000 particles
      </text>
      <text x="190" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        5,000,000,000 pair checks / substep!
      </text>
      <text x="190" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Unusable on any GPU</text>

      <rect x="404" y="14" width="382" height="156" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="595" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Spatial Hash Grid: O(N)
      </text>
      {/* 5x3 mini grid */}
      {[0, 1, 2, 3, 4].map((c) =>
        [0, 1, 2].map((r) => {
          const near = c >= 1 && c <= 3;
          return (
            <rect
              key={`${r}-${c}`}
              x={465 + c * 52}
              y={54 + r * 30}
              width="50"
              height="28"
              rx="4"
              fill={near ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={near ? 'var(--ok)' : 'var(--border)'}
            />
          );
        })
      )}
      <circle cx="594" cy="98" r="5" fill="var(--accent)" />
      <text x="595" y="158" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Hash (ix, iy, iz) → check ONLY 27 adjacent cells!
      </text>
    </svg>
  );
}

export const gpuClothAndParticlesTopic: Topic = {
  id: 'gpu-cloth-and-particles',
  number: '10.3',
  title: 'GPU Cloth, Graph Coloring & Spatial Hashing',
  summary:
    'Scaling XPBD to 100k+ particles in compute shaders without race conditions using graph coloring vs. Jacobi averaging, self-collision spatial hashes, and 2024–2026 GPU solvers.',
  status: 'ready',
  sections: [
    {
      id: '10-3-1-gpu-cloth-spatial-hash',
      number: '10.3.1',
      title: 'Parallel Constraint Solving & Spatial Hash Grids',
      depth: 'sota',
      summary:
        'Solving Gauss-Seidel write races on GPU via graph coloring or Jacobi blending, O(N) self-collision spatial hashing, and real-time GPU solver budgets.',
      terms: ['Graph Coloring', 'Jacobi Solver', 'Spatial Hash', 'Self-Collision', 'MPM'],
      slides: [
        {
          id: 'gfx-10-3-1-s1',
          title: 'Eliminating Parallel Write Races on GPU Cloth',
          subtitle: 'Two threads updating the same cloth vertex simultaneously corrupt positions.',
          tag: 'Internals',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Graph Coloring (Gauss-Seidel)</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  Group cloth edges into colors (e.g. horizontal even, horizontal odd, vertical even, vertical odd) so
                  no two edges of the same color share a vertex. Dispatch one color per barrier—<strong>zero race
                  conditions, fast convergence!</strong>
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Jacobi Averaging</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  Every constraint accumulates deltas atomically into a separate scratch buffer, then applies the
                  averaged correction <code>Δx / count</code>. Embarrassingly parallel and great for irregular meshes,
                  but converges ~2× slower than colored Gauss-Seidel.
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Structured grids (flags, capes, curtains) always favor <strong>graph-colored XPBD</strong>—just 4–6
                edge colors for stretch plus 4–8 for bending constraints keep GPU ALUs saturated with zero atomic
                contention.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-3-1-s2',
          title: 'O(N) Particle Self-Collision via Spatial Hashing',
          subtitle: 'Finding every nearby particle in 27 cells regardless of world bounds.',
          tag: 'Diagram',
          visual: <SpatialHashSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Hash cell coordinates with large primes: <code>h = ((ix * 92837111) ^ (iy * 689287499) ^ (iz * 283923481)) % tableSize</code>.
                Prefix-sum the cell counts (parallel scan) so particles sharing a cell sit contiguously in memory—zero
                linked lists, pure coalesced GPU reads!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-3-1-s3',
          title: 'GPU Solver Comparison & Retrieval Check',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MetricChart
                title="Typical GPU Sim Time (50,000 Cloth/Particle Elements, ms/frame)"
                defaultScale="linear"
                items={[
                  { label: 'Colored XPBD Cloth (4 substeps)', sublabel: 'Game capes, hair, banners', value: 0.6, displayValue: '0.6 ms', tone: 'ok' },
                  { label: 'Spatial-Hash XPBD Fluids/Sand', sublabel: '27-cell coalesced neighbor pass', value: 1.9, displayValue: '1.9 ms', tone: 'accent' },
                  { label: 'GPU MPM (Snow/Mud Coupling)', sublabel: 'Grid-particle two-way transfer', value: 4.5, displayValue: '4.5 ms', tone: 'purple' },
                  { label: 'Naive Unhashed Self-Collision', sublabel: 'O(N²) pairwise explosion', value: 180.0, displayValue: '180 ms+', tone: 'danger' },
                ]}
              />
              <CheckQuestion
                prompt="Why does a GPU XPBD cloth solver partition stretch constraints into disjoint edge colors before dispatching compute threads?"
                options={[
                  { id: 'a', label: 'So two threads never read/write the same particle position simultaneously within one dispatch, eliminating race conditions without atomics' },
                  { id: 'b', label: 'To shade cloth vertices with different RGB albedo colors during rasterization' },
                  { id: 'c', label: 'Because HLSL compute shaders forbid more than 16 constraints per buffer' },
                  { id: 'd', label: 'To eliminate the need for compliance α scaling by Δt²' },
                ]}
                correctId="a"
                explanation="Graph coloring guarantees no two constraints in the same color share a vertex, enabling race-free Gauss-Seidel updates in parallel across thousands of GPU threads with a barrier only between colors."
              />
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly <strong>XPBD + graph coloring + spatial hashing</strong> unify cloth, hair, ropes,
                soft bodies, and granular sand under one tiny, predictable real-time GPU solver!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
