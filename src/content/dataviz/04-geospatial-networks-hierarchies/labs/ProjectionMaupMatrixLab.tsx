import { useMemo, useState } from 'react';
import { Globe2, Grid, Network, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'geo' | 'matrix';
type GeoProjection = 'mercator' | 'equal_area';
type MaupZoning = 'horizontal' | 'vertical' | 'clustered';
type GraphView = 'nodelink' | 'matrix_alpha' | 'matrix_seriated';

// 4x4 precinct grid: pop = population (k), events = raw incidents, party = dominant score (0..10)
const GRID_DATA = [
  // Row 0
  { r: 0, c: 0, pop: 12, incidents: 24, metricA: 8 },
  { r: 0, c: 1, pop: 10, incidents: 20, metricA: 7 },
  { r: 0, c: 2, pop: 4, incidents: 2, metricA: 3 },
  { r: 0, c: 3, pop: 2, incidents: 1, metricA: 2 },
  // Row 1
  { r: 1, c: 0, pop: 14, incidents: 28, metricA: 8 },
  { r: 1, c: 1, pop: 8, incidents: 16, metricA: 6 },
  { r: 1, c: 2, pop: 3, incidents: 2, metricA: 4 },
  { r: 1, c: 3, pop: 2, incidents: 2, metricA: 3 },
  // Row 2
  { r: 2, c: 0, pop: 2, incidents: 6, metricA: 4 },
  { r: 2, c: 1, pop: 3, incidents: 9, metricA: 5 },
  { r: 2, c: 2, pop: 1, incidents: 5, metricA: 7 },
  { r: 2, c: 3, pop: 1, incidents: 6, metricA: 8 },
  // Row 3
  { r: 3, c: 0, pop: 2, incidents: 6, metricA: 3 },
  { r: 3, c: 1, pop: 2, incidents: 6, metricA: 4 },
  { r: 3, c: 2, pop: 1, incidents: 5, metricA: 8 },
  { r: 3, c: 3, pop: 1, incidents: 5, metricA: 9 },
];

const NODES_ALPHA = ['Auth', 'Billing', 'Cache', 'DB', 'Gateway', 'Metrics', 'Queue', 'Search'];
const NODES_SERIATED = ['Gateway', 'Auth', 'Cache', 'DB', 'Billing', 'Queue', 'Search', 'Metrics'];

const EDGES: [string, string][] = [
  ['Gateway', 'Auth'],
  ['Gateway', 'Cache'],
  ['Gateway', 'Search'],
  ['Auth', 'Cache'],
  ['Auth', 'DB'],
  ['Cache', 'DB'],
  ['Billing', 'Queue'],
  ['Billing', 'DB'],
  ['Queue', 'Metrics'],
  ['Search', 'Cache'],
  ['Search', 'Metrics'],
  ['Gateway', 'Billing'],
  ['Auth', 'Metrics'],
  ['DB', 'Metrics'],
];

export function ProjectionMaupMatrixLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('geo');
  const [projection, setProjection] = useState<GeoProjection>('mercator');
  const [zoning, setZoning] = useState<MaupZoning>('horizontal');
  const [normalizeRate, setNormalizeRate] = useState<boolean>(false);
  const [graphView, setGraphView] = useState<GraphView>('nodelink');

  // Compute MAUP 4 districts
  const zoneSummaries = useMemo(() => {
    const getZone = (r: number, c: number) => {
      if (zoning === 'horizontal') return r; // 4 horizontal strips
      if (zoning === 'vertical') return c; // 4 vertical strips
      // 2x2 quadrants
      return (r < 2 ? 0 : 2) + (c < 2 ? 0 : 1);
    };

    const buckets = [0, 1, 2, 3].map((z) => ({
      id: z,
      pop: 0,
      incidents: 0,
      ratePer1k: 0,
      highRateCount: 0,
    }));

    for (const cell of GRID_DATA) {
      const z = getZone(cell.r, cell.c);
      buckets[z].pop += cell.pop;
      buckets[z].incidents += cell.incidents;
    }
    for (const b of buckets) {
      b.ratePer1k = (b.incidents / b.pop); // per 1k since pop is in k
    }
    return buckets;
  }, [zoning]);

  const edgeSet = useMemo(() => {
    const s = new Set<string>();
    for (const [u, v] of EDGES) {
      s.add(`${u}|${v}`);
      s.add(`${v}|${u}`);
    }
    return s;
  }, []);

  const matrixOrder = graphView === 'matrix_seriated' ? NODES_SERIATED : NODES_ALPHA;

  // Positions for circular/force node-link preview
  const nodeCoords: Record<string, { x: number; y: number }> = {
    Auth: { x: 85, y: 55 },
    Billing: { x: 265, y: 65 },
    Cache: { x: 145, y: 145 },
    DB: { x: 230, y: 148 },
    Gateway: { x: 175, y: 38 },
    Metrics: { x: 300, y: 132 },
    Queue: { x: 295, y: 36 },
    Search: { x: 70, y: 138 },
  };

  return (
    <CustomLab
      title="Interactive Map Projection, MAUP & Network Matrix Lab"
      badge="Lab 4"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'geo' ? 'primary' : ''}`}
            onClick={() => setTab('geo')}
          >
            <Globe2 size={13} /> Projections &amp; MAUP
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'matrix' ? 'primary' : ''}`}
            onClick={() => setTab('matrix')}
          >
            <Network size={13} /> Hairball vs. Matrix
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setProjection('mercator');
              setZoning('horizontal');
              setNormalizeRate(false);
              setGraphView('nodelink');
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'geo' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            {/* Part 1: Web Mercator vs Equal Area */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>
                  1. Greenland (2.16M km²) vs. Africa (30.3M km²)
                </span>
                <div style={{ display: 'flex', gap: '0.3rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${projection === 'mercator' ? 'active' : ''}`}
                    onClick={() => setProjection('mercator')}
                  >
                    Web Mercator
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${projection === 'equal_area' ? 'active' : ''}`}
                    onClick={() => setProjection('equal_area')}
                  >
                    Equal-Area
                  </button>
                </div>
              </div>

              <svg
                viewBox="0 0 340 168"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label={`Greenland versus Africa projected area under ${projection}`}
              >
                <rect x="8" y="8" width="324" height="152" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                {/* Equator */}
                <line x1="16" y1="108" x2="324" y2="108" stroke="var(--border-strong)" strokeDasharray="4 3" />
                <text x="20" y="103" fontSize="8" fill="var(--text-muted)">0° Equator</text>
                <text x="20" y="34" fontSize="8" fill="var(--text-muted)">72°N Arctic</text>

                {/* Greenland box: in Mercator sec²(72°) ≈ 10.5x area -> looks ~equal to Africa! */}
                <rect
                  x="48"
                  y={projection === 'mercator' ? 20 : 28}
                  width={projection === 'mercator' ? 88 : 26}
                  height={projection === 'mercator' ? 76 : 22}
                  rx="6"
                  fill={projection === 'mercator' ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                  stroke={projection === 'mercator' ? 'var(--danger)' : 'var(--ok)'}
                  strokeWidth="2"
                  style={{ transition: reducedMotion ? 'none' : 'all 0.28s ease' }}
                />
                <text
                  x={projection === 'mercator' ? 92 : 61}
                  y={projection === 'mercator' ? 56 : 42}
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight="700"
                  fill={projection === 'mercator' ? 'var(--danger)' : 'var(--ok)'}
                >
                  Greenland
                </text>

                {/* Tissot circle at 72N */}
                <circle
                  cx="166"
                  cy="44"
                  r={projection === 'mercator' ? 22 : 7}
                  fill="none"
                  stroke="var(--purple)"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                  style={{ transition: reducedMotion ? 'none' : 'all 0.28s ease' }}
                />
                <text x="166" y="75" textAnchor="middle" fontSize="7.6" fill="var(--purple)">
                  Tissot 72°N ({projection === 'mercator' ? '10.5× area!' : '1.0× area'})
                </text>

                {/* Africa box (true ~14x Greenland) */}
                <rect
                  x="212"
                  y="62"
                  width="86"
                  height="84"
                  rx="10"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
                <text x="255" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                  Africa (30.3M km²)
                </text>
              </svg>

              <div className={`lab-banner ${projection === 'mercator' ? 'lab-banner--danger' : 'lab-banner--ok'}`} style={{ fontSize: '0.77rem' }}>
                {projection === 'mercator'
                  ? 'Web Mercator (EPSG:3857) preserves local angles (Conformal) for street routing, but inflates area by sec²(φ) — making 2.16M km² Greenland rival 30.3M km² Africa!'
                  : 'Equal-Area (Albers / Equal Earth) scales regions proportionally to true square kilometers (1:14 ratio) — mandatory for thematic choropleths!'}
              </div>
            </div>

            {/* Part 2: MAUP + Choropleth Normalization */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Grid size={13} /> 2. MAUP Zoning &amp; Normalization
                </span>
                <label style={{ fontSize: '0.74rem', fontWeight: 650, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <input type="checkbox" checked={normalizeRate} onChange={(e) => setNormalizeRate(e.target.checked)} />
                  Normalize (Rate / 1k pop)
                </label>
              </div>

              <div className="step-pills">
                {(
                  [
                    ['horizontal', 'Horizontal Strips'],
                    ['vertical', 'Vertical Strips'],
                    ['clustered', '2×2 Quadrants'],
                  ] as [MaupZoning, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-pill ${zoning === id ? 'active' : ''}`}
                    onClick={() => setZoning(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem', alignItems: 'center' }}>
                <svg viewBox="0 0 160 140" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="4 by 4 micro precinct grid colored by raw incidents or normalized per-capita rate">
                  {GRID_DATA.map((cell) => {
                    const val = normalizeRate ? cell.incidents / cell.pop : cell.incidents;
                    const maxV = normalizeRate ? 6 : 28;
                    const intensity = Math.min(1, val / maxV);
                    const fill =
                      intensity > 0.72
                        ? '#b91c1c'
                        : intensity > 0.45
                        ? '#f59e0b'
                        : intensity > 0.25
                        ? '#93c5fd'
                        : '#eff6ff';
                    const x = 16 + cell.c * 32;
                    const y = 8 + cell.r * 31;
                    return (
                      <g key={`${cell.r}-${cell.c}`}>
                        <rect x={x} y={y} width="30" height="29" rx="3" fill={fill} stroke="var(--border-strong)" />
                        <text
                          x={x + 15}
                          y={y + 18}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="700"
                          fill={intensity > 0.68 ? '#ffffff' : 'var(--text)'}
                        >
                          {normalizeRate ? (cell.incidents / cell.pop).toFixed(1) : cell.incidents}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', fontSize: '0.73rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--text)' }}>
                    Aggregated Zones ({normalizeRate ? 'Rate / 1k' : 'Raw Count'}):
                  </div>
                  {zoneSummaries.map((z) => {
                    const metric = normalizeRate ? z.ratePer1k : z.incidents;
                    const isHot = normalizeRate ? z.ratePer1k >= 3.0 : z.incidents >= 35;
                    return (
                      <div
                        key={z.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '0.18rem 0.4rem',
                          borderRadius: 4,
                          background: isHot ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                          border: `1px solid ${isHot ? 'var(--danger-border)' : 'var(--border)'}`,
                        }}
                      >
                        <span>Zone {z.id + 1} (pop {z.pop}k)</span>
                        <strong className="mono" style={{ color: isHot ? 'var(--danger)' : 'var(--text)' }}>
                          {normalizeRate ? `${metric.toFixed(2)}/1k` : `${metric}`}
                        </strong>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.76rem' }}>
                {normalizeRate
                  ? 'Normalized Rate flips the hotspot! High-population Zone 1 (top-left) has rate 2.0/1k, while rural bottom-right has 5.0–6.0/1k — completely invisible in Raw Counts!'
                  : 'Raw Counts simply mirror population density (top-left has 14k people!). Toggle "Normalize" and switch Zoning to see how MAUP boundaries rewrite the story.'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="step-pills">
            {(
              [
                ['nodelink', '1. Node-Link (Crossing Hairball)'],
                ['matrix_alpha', '2. Adjacency Matrix (Alphabetical)'],
                ['matrix_seriated', '3. Adjacency Matrix (Seriated / Clustered!)'],
              ] as [GraphView, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${graphView === id ? 'active' : ''}`}
                onClick={() => setGraphView(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              {graphView === 'nodelink' ? (
                <svg viewBox="0 0 360 185" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="8-node microservice dependency graph with crossing edges">
                  {EDGES.map(([u, v], i) => {
                    const a = nodeCoords[u];
                    const b = nodeCoords[v];
                    return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--text-faint)" strokeWidth="1.5" />;
                  })}
                  {Object.entries(nodeCoords).map(([name, pos]) => (
                    <g key={name}>
                      <circle cx={pos.x} cy={pos.y} r="15" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                      <text x={pos.x} y={pos.y + 3} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
                        {name}
                      </text>
                    </g>
                  ))}
                </svg>
              ) : (
                <svg viewBox="0 0 360 198" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={`Adjacency matrix ordered ${graphView === 'matrix_seriated' ? 'by cluster seriation' : 'alphabetically'}`}>
                  {matrixOrder.map((rowName, r) => (
                    <g key={rowName}>
                      <text x="66" y={34 + r * 19} textAnchor="end" fontSize="8.3" fontWeight="650" fill="var(--text)">
                        {rowName}
                      </text>
                      {matrixOrder.map((colName, c) => {
                        const connected = edgeSet.has(`${rowName}|${colName}`);
                        const self = r === c;
                        return (
                          <g key={`${rowName}-${colName}`}>
                            {r === 0 && (
                              <text
                                x={80 + c * 22}
                                y="16"
                                textAnchor="middle"
                                fontSize="7.5"
                                fontWeight="650"
                                fill="var(--text-muted)"
                              >
                                {colName.slice(0, 4)}
                              </text>
                            )}
                            <rect
                              x={70 + c * 22}
                              y={22 + r * 19}
                              width="20"
                              height="17"
                              rx="2"
                              fill={self ? 'var(--bg-muted)' : connected ? 'var(--accent)' : 'var(--bg-elevated)'}
                              stroke="var(--border)"
                            />
                          </g>
                        );
                      })}
                    </g>
                  ))}
                </svg>
              )}
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
                {graphView === 'nodelink'
                  ? 'Node-Link Graph (8 Nodes, 14 Edges → Density = 0.50)'
                  : graphView === 'matrix_alpha'
                  ? 'Alphabetical Matrix (Zero Edge Crossings, Scattered Cells)'
                  : 'Seriated Matrix (Clique Block + Hub Row Pop Out!)'}
              </div>
              <div className={`lab-banner ${graphView === 'matrix_seriated' ? 'lab-banner--ok' : 'lab-banner--accent'}`} style={{ fontSize: '0.79rem', lineHeight: 1.55 }}>
                {graphView === 'nodelink' &&
                  'Even with only 8 services, edge density 0.50 already creates crossing ambiguity (does Search hit DB directly or via Cache?). At 100 services, this becomes an unreadable hairball.'}
                {graphView === 'matrix_alpha' &&
                  'Every single possible edge now has its own dedicated grid cell (zero crossings!). However, alphabetical ordering scatters tight service cliques randomly across the grid.'}
                {graphView === 'matrix_seriated' &&
                  'Reordering rows/columns via seriation (e.g., Leaf-Order / Cuthill–McKee) reveals the tight [Gateway–Auth–Cache–DB] 4×4 block in the upper-left and exposes Metrics as a cross-cutting fan-in row!'}
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
