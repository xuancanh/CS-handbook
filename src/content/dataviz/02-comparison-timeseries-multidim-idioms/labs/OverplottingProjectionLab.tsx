import { useMemo, useState } from 'react';
import { Layers, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'overplotting' | 'projection';
type OverplotMethod = 'raw' | 'alpha' | 'hexbin' | 'kde';
type ProjMethod = 'pca' | 'tsne_low' | 'tsne_balanced' | 'umap';

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randn(rng: () => number): number {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

interface Pt {
  x: number;
  y: number;
}

const HEX_COLORS = [
  'var(--bg-subtle)',
  '#dbeafe',
  '#93c5fd',
  '#3b82f6',
  '#1d4ed8',
  '#1e3a8a',
];

export function OverplottingProjectionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('overplotting');
  const [overMethod, setOverMethod] = useState<OverplotMethod>('raw');
  const [alphaVal, setAlphaVal] = useState<number>(0.18);
  const [hexRadius, setHexRadius] = useState<number>(16);

  const [projMethod, setProjMethod] = useState<ProjMethod>('pca');

  // Generate 520 points: broad background cloud + 1 ultra-dense hidden hotspot (N=220) + secondary cluster
  const points = useMemo<Pt[]>(() => {
    const rng = mulberry32(4219);
    const pts: Pt[] = [];
    // Broad background diagonal band (220 pts)
    for (let i = 0; i < 220; i++) {
      const base = 60 + rng() * 230;
      pts.push({
        x: Math.max(22, Math.min(338, base + randn(rng) * 28)),
        y: Math.max(20, Math.min(180, 195 - base * 0.55 + randn(rng) * 24)),
      });
    }
    // Hidden dense core (220 pts packed tightly at x=190, y=92)
    for (let i = 0; i < 220; i++) {
      pts.push({
        x: 190 + randn(rng) * 10,
        y: 92 + randn(rng) * 8,
      });
    }
    // Secondary small tight cluster (80 pts at x=105, y=62)
    for (let i = 0; i < 80; i++) {
      pts.push({
        x: 105 + randn(rng) * 9,
        y: 62 + randn(rng) * 7,
      });
    }
    return pts;
  }, []);

  // Hexbin aggregation
  const hexbins = useMemo(() => {
    const r = hexRadius;
    const dx = Math.sqrt(3) * r;
    const dy = 1.5 * r;
    const map = new Map<string, { cx: number; cy: number; count: number }>();

    for (const p of points) {
      const row = Math.round(p.y / dy);
      const col = Math.round((p.x - (row % 2 === 0 ? 0 : dx / 2)) / dx);
      const cx = col * dx + (row % 2 === 0 ? 0 : dx / 2);
      const cy = row * dy;
      const key = `${col},${row}`;
      const existing = map.get(key);
      if (existing) existing.count += 1;
      else map.set(key, { cx, cy, count: 1 });
    }
    const bins = Array.from(map.values());
    const maxCount = Math.max(...bins.map((b) => b.count), 1);
    return { bins, maxCount };
  }, [points, hexRadius]);

  // Projection 3-cluster synthetic demo
  const projInfo = useMemo(() => {
    if (projMethod === 'pca') {
      return {
        title: 'PCA (Linear Orthogonal Projection — Top 2 Principal Components)',
        trust: 94,
        continuity: 96,
        clusters: [
          { cx: 95, cy: 112, rx: 32, ry: 22, col: 'var(--accent)', label: 'Cluster A (Sparse, wide variance)' },
          { cx: 205, cy: 84, rx: 14, ry: 12, col: 'var(--ok)', label: 'Cluster B (Dense core)' },
          { cx: 292, cy: 132, rx: 18, ry: 16, col: 'var(--purple)', label: 'Cluster C (Farther away)' },
        ],
        note: 'Global Euclidean distances and variance widths are faithful: B is visibly tighter than A, and C is genuinely farther from A than from B.',
        tone: 'ok' as const,
      };
    }
    if (projMethod === 'tsne_low') {
      return {
        title: 't-SNE (Perplexity = 5 — Too Low! Fractured False Sub-Clusters)',
        trust: 88,
        continuity: 54,
        clusters: [
          { cx: 74, cy: 64, rx: 16, ry: 14, col: 'var(--accent)', label: 'A-split 1 (Fake!)' },
          { cx: 118, cy: 138, rx: 15, ry: 14, col: 'var(--accent)', label: 'A-split 2 (Fake!)' },
          { cx: 210, cy: 64, rx: 22, ry: 18, col: 'var(--ok)', label: 'B (Inflated!)' },
          { cx: 274, cy: 128, rx: 20, ry: 17, col: 'var(--purple)', label: 'C' },
        ],
        note: 'TRAP: At Perplexity=5, t-SNE tears single Gaussian Cluster A into two fake "sub-types" and inflates dense Cluster B to match sparse A’s size!',
        tone: 'danger' as const,
      };
    }
    if (projMethod === 'tsne_balanced') {
      return {
        title: 't-SNE (Perplexity = 35 — Clean Local Neighborhoods, Non-Metric Gaps)',
        trust: 96,
        continuity: 79,
        clusters: [
          { cx: 98, cy: 105, rx: 26, ry: 22, col: 'var(--accent)', label: 'Cluster A' },
          { cx: 205, cy: 76, rx: 24, ry: 21, col: 'var(--ok)', label: 'Cluster B (Expanded!)' },
          { cx: 282, cy: 128, rx: 22, ry: 20, col: 'var(--purple)', label: 'Cluster C' },
        ],
        note: 'Cluster separation is clean, BUT notice Cluster B expanded to look just as large as sparse Cluster A (t-SNE equalizes local perplexity!), and inter-cluster whitespace is arbitrary.',
        tone: 'warn' as const,
      };
    }
    return {
      title: 'UMAP (n_neighbors = 15, min_dist = 0.1 — Tight Islands, Distorted Global Scale)',
      trust: 95,
      continuity: 85,
      clusters: [
        { cx: 96, cy: 110, rx: 18, ry: 16, col: 'var(--accent)', label: 'Cluster A' },
        { cx: 204, cy: 68, rx: 14, ry: 13, col: 'var(--ok)', label: 'Cluster B' },
        { cx: 272, cy: 134, rx: 16, ry: 15, col: 'var(--purple)', label: 'Cluster C' },
      ],
      note: 'UMAP packs clusters tightly and preserves slightly more global layout than t-SNE, yet distances between disconnected islands still depend on hyper-parameters rather than true metric distance.',
      tone: 'accent' as const,
    };
  }, [projMethod]);

  const hexPath = (cx: number, cy: number, r: number) => {
    const pts: string[] = [];
    for (let k = 0; k < 6; k++) {
      const ang = (Math.PI / 3) * k + Math.PI / 6;
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
    }
    return `M ${pts.join(' L ')} Z`;
  };

  return (
    <CustomLab
      title="Interactive Overplotting & Projection Distortion Workbench"
      badge="Lab 2"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'overplotting' ? 'primary' : ''}`}
            onClick={() => setMode('overplotting')}
          >
            <Layers size={13} /> Overplotting (N=520)
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'projection' ? 'primary' : ''}`}
            onClick={() => setMode('projection')}
          >
            <Sparkles size={13} /> PCA vs. t-SNE / UMAP
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setOverMethod('raw');
              setAlphaVal(0.18);
              setHexRadius(16);
              setProjMethod('pca');
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {mode === 'overplotting' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="step-pills">
            {(
              [
                ['raw', '1. Raw Scatter (α = 1.0 — Saturated!)'],
                ['alpha', '2. Alpha Blending'],
                ['hexbin', '3. Hexagonal Binning'],
                ['kde', '4. 2D KDE Density Contours'],
              ] as [OverplotMethod, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${overMethod === id ? 'active' : ''}`}
                onClick={() => setOverMethod(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <svg
                viewBox="0 0 360 205"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label={`520-point scatter plot rendered with ${overMethod}`}
              >
                <rect x="16" y="10" width="330" height="178" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                {(overMethod === 'raw' || overMethod === 'alpha') &&
                  points.map((p, i) => (
                    <circle
                      key={i}
                      cx={p.x}
                      cy={p.y}
                      r={overMethod === 'raw' ? 4.2 : 3.6}
                      fill="var(--accent)"
                      fillOpacity={overMethod === 'raw' ? 1.0 : alphaVal}
                    />
                  ))}

                {overMethod === 'hexbin' &&
                  hexbins.bins.map((b, i) => {
                    const level = Math.min(5, Math.ceil((b.count / hexbins.maxCount) * 5));
                    return (
                      <g key={i}>
                        <path
                          d={hexPath(b.cx, b.cy, hexRadius * 0.96)}
                          fill={HEX_COLORS[level]}
                          stroke="var(--bg-elevated)"
                          strokeWidth="1"
                        />
                        {b.count >= 12 && hexRadius >= 14 && (
                          <text
                            x={b.cx}
                            y={b.cy + 3}
                            textAnchor="middle"
                            fontSize="8"
                            fontWeight="700"
                            fill={level >= 4 ? '#ffffff' : 'var(--text)'}
                          >
                            {b.count}
                          </text>
                        )}
                      </g>
                    );
                  })}

                {overMethod === 'kde' && (
                  <g>
                    {points.map((p, i) => (
                      <circle key={i} cx={p.x} cy={p.y} r="2" fill="var(--text-faint)" fillOpacity="0.35" />
                    ))}
                    {/* Main broad band contour */}
                    <ellipse cx="176" cy="98" rx="115" ry="38" transform="rotate(-18 176 98)" fill="var(--accent-soft)" fillOpacity="0.35" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 3" />
                    {/* Dense core iso-density contours */}
                    <ellipse cx="190" cy="92" rx="34" ry="26" fill="var(--accent)" fillOpacity="0.18" stroke="var(--accent)" strokeWidth="1.6" />
                    <ellipse cx="190" cy="92" rx="20" ry="15" fill="var(--accent)" fillOpacity="0.32" stroke="var(--accent)" strokeWidth="1.8" />
                    <ellipse cx="190" cy="92" rx="10" ry="8" fill="var(--danger)" fillOpacity="0.55" stroke="var(--danger)" strokeWidth="1.8" />
                    {/* Secondary cluster contours */}
                    <ellipse cx="105" cy="62" rx="22" ry="16" fill="var(--teal)" fillOpacity="0.2" stroke="var(--teal)" strokeWidth="1.5" />
                    <ellipse cx="105" cy="62" rx="11" ry="8" fill="var(--teal)" fillOpacity="0.45" stroke="var(--teal)" strokeWidth="1.6" />
                  </g>
                )}

                <text x="180" y="200" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                  N = 520 events (220 broad band + 220 packed core at (190,92) + 80 sub-cluster at (105,62))
                </text>
              </svg>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {overMethod === 'alpha' && (
                <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Point Opacity α = <strong className="mono">{alphaVal.toFixed(2)}</strong>
                  <input
                    type="range"
                    min="0.04"
                    max="0.90"
                    step="0.02"
                    value={alphaVal}
                    onChange={(e) => setAlphaVal(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>
              )}
              {overMethod === 'hexbin' && (
                <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Hexagon Radius r = <strong className="mono">{hexRadius} px</strong> (Max bin count ={' '}
                  <strong className="mono">{hexbins.maxCount}</strong>)
                  <input
                    type="range"
                    min="10"
                    max="24"
                    step="2"
                    value={hexRadius}
                    onChange={(e) => setHexRadius(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>
              )}

              <div
                className={`lab-banner ${
                  overMethod === 'raw' ? 'lab-banner--danger' : 'lab-banner--ok'
                }`}
                style={{ fontSize: '0.8rem', lineHeight: 1.55 }}
              >
                {overMethod === 'raw' && (
                  <>
                    <strong>Overplotting Trap:</strong> At α = 1.0, 220 stacked points at the center paint the exact
                    same solid blue blob as 5 points! Both hidden high-density cores vanish completely.
                  </>
                )}
                {overMethod === 'alpha' && (
                  <>
                    <strong>Alpha Compositing:</strong> Each overlapping point accumulates{' '}
                    <code>α_eff = 1 − (1 − α)^k</code>. At α = 0.18, 10 overlapping points reach{' '}
                    <code>1 − 0.82¹⁰ = 86%</code> opacity — revealing the two hidden cores! Above ~50k points, even
                    8-bit alpha saturates to 255/255.
                  </>
                )}
                {overMethod === 'hexbin' && (
                  <>
                    <strong>Hexagonal Binning:</strong> Replaces overlapping points with aggregated count hexagons (0%
                    alpha saturation regardless of whether N = 500 or N = 50 million!). Hexagons minimize edge-to-center
                    distortion compared to squares.
                  </>
                )}
                {overMethod === 'kde' && (
                  <>
                    <strong>2D Kernel Density Contours:</strong> Smooth iso-density rings reveal peaks and multimodal
                    ridges cleanly even when raw dots are muted in the background.
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="step-pills">
            {(
              [
                ['pca', '1. PCA (Linear)'],
                ['tsne_low', '2. t-SNE (Perplexity = 5)'],
                ['tsne_balanced', '3. t-SNE (Perplexity = 35)'],
                ['umap', '4. UMAP (n_neighbors = 15)'],
              ] as [ProjMethod, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${projMethod === id ? 'active' : ''}`}
                onClick={() => setProjMethod(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.35rem' }}>
                {projInfo.title}
              </div>
              <svg
                viewBox="0 0 360 190"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label={projInfo.title}
              >
                <rect x="10" y="10" width="340" height="168" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                {projInfo.clusters.map((cl, idx) => {
                  const rng = mulberry32(900 + idx * 71);
                  return (
                    <g key={`${projMethod}-${idx}`}>
                      <ellipse
                        cx={cl.cx}
                        cy={cl.cy}
                        rx={cl.rx + 6}
                        ry={cl.ry + 6}
                        fill={cl.col}
                        fillOpacity="0.12"
                        stroke={cl.col}
                        strokeDasharray="3 3"
                        style={{ transition: reducedMotion ? 'none' : 'all 0.3s ease' }}
                      />
                      {Array.from({ length: 24 }).map((_, j) => {
                        const px = cl.cx + randn(rng) * (cl.rx * 0.45);
                        const py = cl.cy + randn(rng) * (cl.ry * 0.45);
                        return <circle key={j} cx={px} cy={py} r="2.7" fill={cl.col} fillOpacity="0.82" />;
                      })}
                      <text x={cl.cx} y={cl.cy + cl.ry + 17} textAnchor="middle" fontSize="8.3" fontWeight="700" fill={cl.col}>
                        {cl.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text)' }}>
                Projection Fidelity Metrics (Simulated 12D → 2D)
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                  <span>Local Trustworthiness (k-NN preserved)</span>
                  <strong className="mono">{projInfo.trust}%</strong>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-subtle)', marginTop: 3 }}>
                  <div style={{ width: `${projInfo.trust}%`, height: '100%', borderRadius: 4, background: 'var(--ok)' }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                  <span>Global Distance Continuity</span>
                  <strong className="mono">{projInfo.continuity}%</strong>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-subtle)', marginTop: 3 }}>
                  <div
                    style={{
                      width: `${projInfo.continuity}%`,
                      height: '100%',
                      borderRadius: 4,
                      background: projInfo.continuity >= 85 ? 'var(--accent)' : 'var(--warn)',
                    }}
                  />
                </div>
              </div>

              <div className={`lab-banner lab-banner--${projInfo.tone}`} style={{ fontSize: '0.79rem', marginTop: 'auto' }}>
                {projInfo.note}
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
