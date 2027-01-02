import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';

function GBufferLayoutSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Deferred rendering G-Buffer Multiple Render Target layout feeding lighting pass"
    >
      <defs>
        <marker id="gbArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      {/* Geometry Pass */}
      <rect x="14" y="54" width="150" height="114" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="89" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Geometry Pass</text>
      <text x="89" y="108" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Rasterize scene ONCE</text>
      <text x="89" y="124" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">No light loops yet!</text>
      <text x="89" y="144" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">MRT Outputs →</text>

      <line x1="168" y1="111" x2="206" y2="111" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#gbArr)" />

      {/* MRT Stack */}
      {[
        { y: 18, name: 'RT0: Albedo + AO', fmt: 'RGBA8_SRGB (4 B/px)', color: 'var(--ok)', soft: 'var(--ok-soft)' },
        { y: 68, name: 'RT1: World Normal (Oct)', fmt: 'RG16_SNORM / RGB10A2 (4 B/px)', color: 'var(--accent)', soft: 'var(--accent-soft)' },
        { y: 118, name: 'RT2: Rough · Metal · Spec', fmt: 'RGBA8_UNORM (4 B/px)', color: 'var(--warn)', soft: 'var(--warn-soft)' },
        { y: 168, name: 'Depth + Velocity (Motion)', fmt: 'D32F + RG16F (8 B/px)', color: 'var(--teal)', soft: 'var(--teal-soft)' },
      ].map((rt) => (
        <g key={rt.name}>
          <rect x="212" y={rt.y} width="268" height="40" rx="7" fill={rt.soft} stroke={rt.color} strokeWidth="1.5" />
          <text x="226" y={rt.y + 17} fontSize="10.5" fontWeight="700" fill={rt.color}>{rt.name}</text>
          <text x="226" y={rt.y + 32} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">{rt.fmt}</text>
          <line x1="484" y1={rt.y + 20} x2="534" y2={111} stroke="var(--border-strong)" strokeWidth="1.4" />
        </g>
      ))}

      {/* Lighting Pass */}
      <rect x="540" y="34" width="246" height="154" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="663" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Deferred Lighting Pass</text>
      <text x="663" y="88" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Fullscreen quad or light volumes</text>
      <text x="663" y="108" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Reconstruct P from Depth + InvVP</text>
      <text x="663" y="130" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">O(pixels × lights)</text>
      <text x="663" y="150" textAnchor="middle" fontSize="9.5" fill="var(--ok)">Zero wasted shading on</text>
      <text x="663" y="164" textAnchor="middle" fontSize="9.5" fill="var(--ok)">occluded overdrawn pixels!</text>
    </svg>
  );
}

function ClusteredGridSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="3D frustum partitioned into clustered shading froxels using logarithmic depth slices"
    >
      <rect x="10" y="10" width="780" height="185" rx="10" fill="var(--bg-code)" stroke="var(--border)" />
      {/* Camera */}
      <circle cx="48" cy="102" r="7" fill="var(--text)" />
      <text x="48" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Eye</text>
      {/* Logarithmic slices */}
      {[90, 140, 210, 310, 445, 610].map((x, idx) => {
        const h = 30 + (x - 60) * 0.23;
        return (
          <line
            key={x}
            x1={x}
            y1={102 - h}
            x2={x}
            y2={102 + h}
            stroke={idx === 2 || idx === 3 ? 'var(--teal)' : 'var(--accent-border)'}
            strokeWidth={idx === 2 || idx === 3 ? 2 : 1.2}
          />
        );
      })}
      {/* Top/Bottom frustum */}
      <line x1="54" y1="98" x2="610" y2="20" stroke="var(--text-secondary)" strokeWidth="1.4" />
      <line x1="54" y1="106" x2="610" y2="184" stroke="var(--text-secondary)" strokeWidth="1.4" />
      {/* Highlighted froxel */}
      <polygon points="210,68 310,50 310,88 210,102" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <circle cx="268" cy="76" r="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="268" y="80" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">L4</text>
      {/* Annotations */}
      <rect x="630" y="34" width="146" height="136" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="703" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Froxel = 3D Tile</text>
      <text x="703" y="76" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">16 × 9 × 24 = 3,456</text>
      <text x="703" y="96" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Exponential z slices</text>
      <text x="703" y="111" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">prevent huge depth</text>
      <text x="703" y="126" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">ranges behind foreground</text>
      <text x="703" y="141" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">objects (unlike 2D Tiled!)</text>
    </svg>
  );
}

const CLUSTER_CULL_CODE = `// Compute shader: 1 thread per 3D froxel cluster (e.g. 16×9×24)
void cullLightsForCluster(uint clusterIdx, AABB froxelBox,
                          const Light* lights, uint numLights,
                          uint* globalLightList, ClusterHeader* headers) {
    uint localCount = 0;
    uint localIndices[MAX_LIGHTS_PER_CLUSTER];

    for (uint i = 0; i < numLights; ++i) {
        if (sphereIntersectsAABB(lights[i].posView, lights[i].radius, froxelBox)) {
            if (localCount < MAX_LIGHTS_PER_CLUSTER) {
                localIndices[localCount++] = i;
            }
        }
    }

    // One atomic add reserves a contiguous slice in the global index list
    uint offset = atomicAdd(globalListCursor, localCount);
    headers[clusterIdx].offset = offset;
    headers[clusterIdx].count  = localCount;

    for (uint j = 0; j < localCount; ++j) {
        globalLightList[offset + j] = localIndices[j];
    }
}`;

export const deferredAndClusteredShadingTopic: Topic = {
  id: 'deferred-and-clustered-shading',
  number: '7.2',
  title: 'Forward, Deferred G-Buffer & Clustered Shading',
  summary:
    'Decoupling geometry complexity from light count with G-Buffers, handling MSAA and transparency limitations, Visibility Buffers, and 3D Clustered Forward+ culling.',
  status: 'ready',
  sections: [
    {
      id: '7-2-1-forward-vs-deferred',
      number: '7.2.1',
      title: 'Forward vs. Deferred G-Buffer Architecture',
      depth: 'concept',
      summary:
        'Comparing O(fragments × lights) forward rendering against decoupled O(pixels × lights) deferred shading, G-Buffer packing tricks, and the Visibility Buffer evolution.',
      terms: ['Forward Shading', 'Deferred Shading', 'G-Buffer', 'MRT', 'Overdraw', 'Visibility Buffer'],
      slides: [
        {
          id: 'gfx-7-2-1-s1',
          title: 'The Light-Scaling Wall & Vocabulary Primer',
          subtitle: 'Why naive Forward rendering collapses as dynamic lights grow from 4 to 200.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Deferred shading turns O(overdrawn_fragments × lights) into O(visible_pixels × lights) by saving surface attributes first.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Core Problem</div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>
                  In classic Forward rendering, if 3 overlapping walls draw onto the same pixel and your scene has 100
                  lights, the GPU evaluates <code>3 × 100 = 300</code> BRDF calls—then throws away the first two walls!
                </p>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">G-Buffer &amp; MRT</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      <strong>G-Buffer (Geometry Buffer):</strong> a stack of screen-sized textures storing albedo,
                      normal, roughness, metallic, and depth per visible pixel. Written simultaneously via{' '}
                      <strong>MRT (Multiple Render Targets)</strong>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Overdraw</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      <strong>Overdraw:</strong> how many times the GPU shades the same screen pixel per frame before
                      the final winning depth sticks. Dense foliage and cityscapes routinely hit 2.5×–5× overdraw.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Visibility Buffer (Modern Evolution)</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    A <strong>Visibility Buffer</strong> stores only <code>(triangleId, instanceId)</code>—just{' '}
                    <strong>4–8 bytes/pixel</strong> instead of 24–40 bytes/pixel—then re-evaluates UVs and materials in
                    a compute pass (used heavily in UE5 Nanite and modern AAA engines).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly the history of real-time lighting evolved: classic Forward was simple but slow with
                many lights; Deferred decoupled lighting from geometry at the cost of fat DRAM buffers; Clustered
                Forward+ and Visibility Buffers combine the best traits of both.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-2-1-s2',
          title: 'Deferred G-Buffer MRT Layout',
          subtitle: 'Writing packed surface properties once, then reconstructing world position from depth.',
          tag: 'Diagram',
          visual: <GBufferLayoutSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Never waste an <code>RGBA16F</code> target storing world-space <code>(x, y, z)</code> position! You
                already have hardware Depth—multiplying <code>(ndcX, ndcY, depth, 1)</code> by <code>invViewProj</code>{' '}
                and dividing by <code>w</code> reconstructs exact world position for free in ALU.
              </p>
              <p>
                Similarly, unit normals have only 2 degrees of freedom: <strong>Octahedral encoding</strong> packs them
                into <code>RG16_SNORM</code> (4 bytes) or <code>RGB10A2</code> with sub-degree accuracy—saving 8 bytes
                per pixel over raw <code>RGBA32F</code>!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-2-1-s3',
          title: 'Worked Example: 1440p & 4K G-Buffer Bandwidth Budget',
          subtitle: 'Calculating raw DRAM traffic at 60 FPS before compression.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">20 Bytes/Pixel Compact G-Buffer vs. 40 Bytes/Pixel Fat G-Buffer</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>Resolution</th>
                    <th style={{ padding: 6 }}>Pixels</th>
                    <th style={{ padding: 6 }}>20 B Write + Read</th>
                    <th style={{ padding: 6 }}>At 60 FPS</th>
                    <th style={{ padding: 6 }}>4× MSAA (20 B)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>1920×1080</td>
                    <td style={{ padding: 6 }}>2.07 M</td>
                    <td style={{ padding: 6 }}>82.9 MB</td>
                    <td style={{ padding: 6 }}>4.98 GB/s</td>
                    <td style={{ padding: 6, color: 'var(--warn)' }}>19.9 GB/s</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>2560×1440</td>
                    <td style={{ padding: 6 }}>3.69 M</td>
                    <td style={{ padding: 6 }}>147.5 MB</td>
                    <td style={{ padding: 6 }}>8.85 GB/s</td>
                    <td style={{ padding: 6, color: 'var(--warn)' }}>35.4 GB/s</td>
                  </tr>
                  <tr>
                    <td style={{ padding: 6 }}>3840×2160 (4K)</td>
                    <td style={{ padding: 6 }}>8.29 M</td>
                    <td style={{ padding: 6 }}>331.8 MB</td>
                    <td style={{ padding: 6, color: 'var(--warn)' }}>19.9 GB/s</td>
                    <td style={{ padding: 6, color: 'var(--danger)' }}>79.6 GB/s</td>
                  </tr>
                </tbody>
              </table>
              <p style={{ margin: '8px 0 0', fontSize: 11.5, color: 'var(--text-muted)' }}>
                Formula: <code>pixels × B/px × 2 (write + read) × 60 fps</code>. Real engines add overdraw writes and
                lighting readbacks, making a 40 B/px G-Buffer at 4K easily eat &gt;60 GB/s by itself!
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                This bandwidth explosion explains two huge shifts in modern graphics: (1) why mobile TBDR GPUs keep
                G-Buffer targets in on-chip SRAM tile memory (Chapter 11), and (2) why games replaced MSAA with TAA /
                DLSS / FSR—multiplying G-Buffer targets by 4× MSAA kills DRAM bandwidth.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-2-1-s4',
          title: 'Classic Deferred Limitations & Retrieval Check',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Callout kind="pitfall" title="Three Classic Deferred Headaches">
                (1) <strong>Transparency:</strong> a G-Buffer stores only <em>one</em> frontmost surface per pixel, so
                glass/smoke still needs a separate Forward pass. (2) <strong>Material diversity:</strong> hair, skin,
                and clearcoat must all squeeze into one shared G-Buffer layout or branch by material ID. (3){' '}
                <strong>Hardware MSAA:</strong> storing 4 samples per pixel multiplies G-Buffer VRAM and forces
                per-sample lighting on silhouettes.
              </Callout>
              <CheckQuestion
                prompt="Why does classic Deferred Shading struggle to render semi-transparent glass panes in the same pass as opaque walls?"
                options={[
                  { id: 'a', label: 'A single-layer G-Buffer stores only the closest surface attributes per pixel, overwriting whatever is behind the glass' },
                  { id: 'b', label: 'Alpha blending is forbidden in Vulkan fragment shaders whenever MRT is enabled' },
                  { id: 'c', label: 'Depth reconstruction fails on glass normals due to octahedral encoding overflow' },
                  { id: 'd', label: 'Point lights cannot intersect transparent meshes during shadow map culling' },
                ]}
                correctId="a"
                explanation="Blending albedo/normal/roughness in a G-Buffer produces physically nonsensical normals and materials. Engines render opaques into the G-Buffer, light them, and then draw sorted transparents in a separate Forward pass."
              />
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice why <strong>Hybrid Deferred + Forward</strong> is standard across every major engine: opaques use
                Deferred (or Visibility Buffer), while glass, particles, and hair fall back to Clustered Forward.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '7-2-2-clustered-forward-plus',
      number: '7.2.2',
      title: 'Tiled & Clustered Forward+ Shading',
      depth: 'mechanism',
      summary:
        'Partitioning screen tiles into 3D logarithmic depth clusters (froxels) so Forward and Deferred shaders evaluate only the handful of lights overlapping each pixel.',
      terms: ['Tiled Shading', 'Clustered Shading', 'Froxel', 'Forward+', 'Depth Discontinuity', 'Light Index List'],
      slides: [
        {
          id: 'gfx-7-2-2-s1',
          title: 'From 2.5D Tiles to 3D Clustered Froxels',
          subtitle: 'Fixing the foreground-tree depth-discontinuity spike of Tiled Forward+.',
          tag: 'Diagram',
          visual: <ClusteredGridSvg />,
          notes: (
            <div className="study-notes">
              <p>
                <strong>Tiled Shading (2.5D)</strong> groups screen pixels into <code>16×16</code> pixel tiles and
                records each tile’s min/max depth. That works great—until a single leaf sits 1 m from the camera in the
                same tile as a mountain 500 m away! The tile’s depth box stretches 499 m deep and swallows almost every
                light in the scene.
              </p>
              <p>
                <strong>Clustered Shading (3D)</strong> solves that permanently by slicing depth into fixed{' '}
                <em>exponential (logarithmic)</em> planes independent of geometry. Every 3D cell (a{' '}
                <strong>froxel</strong>) stays tightly bounded even across giant silhouettes—and works equally well for
                transparent Forward meshes!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-2-2-s2',
          title: 'Compute Shader Light-Culling Walkthrough',
          subtitle: 'One thread per cluster fills a compact global light index buffer.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Clustered Light Culling Kernel"
              filename="cluster_cull.comp.c"
              language="c"
              code={CLUSTER_CULL_CODE}
              steps={[
                {
                  title: 'Test light spheres against froxel AABB',
                  lines: [8, 9, 10, 11, 12, 13],
                  explanation:
                    'Each thread handles one 3D froxel (total 3,456 threads for 16×9×24). Testing light spheres in view space against the cluster AABB skips irrelevant lights cheaply.',
                },
                {
                  title: 'Reserve contiguous slice with one atomic',
                  lines: [16, 17, 18, 19],
                  explanation:
                    'Instead of allocating a huge worst-case array per cluster (waste!), one atomicAdd appends only the surviving lights into a compact global list.',
                },
                {
                  title: 'Fragment shader reads O(1) header',
                  lines: [21, 22, 23],
                  explanation:
                    'During shading, every pixel computes its (tileX, tileY, logSliceZ) index in 3 ALU ops and loops strictly over headers[clusterIdx].count lights.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Note the massive efficiency win: in a 1080p scene with 512 active lights, <code>16×9×24 = 3,456</code>{' '}
                clusters require only <code>3,456 × 512 ≈ 1.7M</code> cheap sphere-AABB tests on a compute queue—which
                finishes in under <strong>0.15 ms</strong> on modern GPUs!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-2-2-s3',
          title: 'Worked Budget: Cluster Memory & Lighting Latency',
          subtitle: 'Logarithmic slice formula and memory footprint for 16 × 9 × 24 clusters.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Memory Footprint (Zero Per-Pixel Bloat)</div>
                <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  Clusters = 16 × 9 × 24 = 3,456 froxels
                  <br />
                  Headers = 3,456 × 8 B (offset + count) = <strong>27.6 KB</strong> (fits entirely in L1/L2 cache!)
                  <br />
                  Index List (avg 16 lights/cluster × 4 B) = <strong>221 KB</strong>
                </p>
              </div>
              <MetricChart
                title="Typical Frame Lighting Cost (1440p, 256 Dynamic Lights, ms)"
                defaultScale="linear"
                items={[
                  { label: 'Classic Forward', sublabel: '2.4× overdraw × 256 lights', value: 14.2, displayValue: '14.2 ms', tone: 'danger' },
                  { label: 'Tiled Forward+ (discontinuity)', sublabel: 'Depth spikes widen tiles', value: 4.8, displayValue: '4.8 ms', tone: 'warn' },
                  { label: 'Deferred G-Buffer + Scissor', sublabel: '24 B/px DRAM traffic', value: 3.1, displayValue: '3.1 ms', tone: 'accent' },
                  { label: 'Clustered Forward+', sublabel: 'Tight 3D froxels + Z-prepass', value: 1.9, displayValue: '1.9 ms', tone: 'ok' },
                ]}
              />
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                With a fast <strong>Z-prepass</strong> to eliminate opaque overdraw, Clustered Forward+ rivals or beats
                Deferred G-Buffer speed while natively supporting MSAA, transparency, and custom per-material BRDFs—with
                under 250 KB of cluster metadata!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-2-2-s4',
          title: 'Staff Triage: Clustered Shading Bottlenecks',
          subtitle: 'What breaks in production at 1,000+ lights.',
          tag: 'Production',
          visual: (
            <Callout kind="production" title="Production Debug Checklist">
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55 }}>
                <li>
                  <strong>Silent missing lights:</strong> <code>MAX_LIGHTS_PER_CLUSTER</code> overflowed in a dense
                  tavern or city street—add a heatmap debug view highlighting clusters hitting the cap!
                </li>
                <li>
                  <strong>Z-slice overflow at near plane:</strong> linear depth slices crush 80% of gameplay into slice 0;
                  always use <code>slice = floor(log(z/n) / log(f/n) * numSlices)</code>.
                </li>
                <li>
                  <strong>Non-uniform light attenuation:</strong> tiny emissive lamps given giant fallback radii waste
                  every froxel slot—clamp physical cutoff radii tightly using luminance thresholds.
                </li>
              </ul>
            </Callout>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Building a simple <strong>cluster light-count heatmap</strong> (blue = 0, green = 8, red = cap) is the
                single fastest tool to debug slow lighting spikes in AAA scenes.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
