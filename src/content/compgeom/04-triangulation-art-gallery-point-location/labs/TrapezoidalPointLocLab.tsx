import { useMemo, useState } from 'react';
import { Shield, Compass, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'artgallery' | 'trapmap';

interface Pt {
  x: number;
  y: number;
}

interface PolyPreset {
  label: string;
  verts: Pt[];
  diags: [number, number][];
  colors: (0 | 1 | 2)[]; // 3-coloring for Fisk's proof
}

const POLY_PRESETS: Record<string, PolyPreset> = {
  comb9: {
    label: '9-Vertex Comb (⌊9/3⌋ = 3)',
    verts: [
      { x: 40, y: 205 },
      { x: 350, y: 205 },
      { x: 350, y: 55 },
      { x: 300, y: 155 },
      { x: 245, y: 55 },
      { x: 195, y: 155 },
      { x: 140, y: 55 },
      { x: 90, y: 155 },
      { x: 40, y: 55 },
    ],
    diags: [
      [0, 7],
      [7, 1],
      [7, 5],
      [5, 1],
      [5, 3],
      [3, 1],
    ],
    colors: [0, 1, 0, 2, 0, 1, 0, 2, 1],
  },
  lshape6: {
    label: '6-Vertex L-Shape (⌊6/3⌋ = 2)',
    verts: [
      { x: 75, y: 40 },
      { x: 175, y: 40 },
      { x: 175, y: 135 },
      { x: 315, y: 135 },
      { x: 315, y: 215 },
      { x: 75, y: 215 },
    ],
    diags: [
      [0, 2],
      [2, 5],
      [2, 4],
    ],
    colors: [0, 1, 2, 0, 1, 0],
  },
};

const COLOR_MAP: Record<0 | 1 | 2, { fg: string; bg: string; label: string }> = {
  0: { fg: 'var(--accent)', bg: 'var(--accent-soft)', label: 'Color A' },
  1: { fg: 'var(--ok)', bg: 'var(--ok-soft)', label: 'Color B' },
  2: { fg: 'var(--danger)', bg: 'var(--danger-soft)', label: 'Color C' },
};

// Segments defining a crisp 4-trapezoid vertical decomposition for point-location DAG tracing
const MAP_SEGS = [
  { id: 's1', x1: 90, y1: 110, x2: 290, y2: 75 },
  { id: 's2', x1: 120, y1: 190, x2: 255, y2: 155 },
];

export function TrapezoidalPointLocLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('trapmap');
  const [polyKey, setPolyKey] = useState<string>('comb9');
  const [stepIdx, setStepIdx] = useState<number>(POLY_PRESETS.comb9.diags.length + 1);
  const [queryPt, setQueryPt] = useState<Pt>({ x: 185, y: 125 });

  const poly = POLY_PRESETS[polyKey];
  const maxStep = poly.diags.length + 1;
  const safeStep = Math.min(stepIdx, maxStep);
  const showColoring = safeStep >= maxStep;

  const colorCounts = useMemo(() => {
    const c = [0, 0, 0];
    for (const v of poly.colors) c[v]++;
    return c;
  }, [poly]);
  const guardColor = colorCounts.indexOf(Math.min(...colorCounts)) as 0 | 1 | 2;

  // Compute exact trapezoid & DAG search trace for queryPt
  const dagTrace = useMemo(() => {
    const path: string[] = [];
    let region = '';
    const { x, y } = queryPt;

    path.push(`X-Node (x = 90): q.x=${x} ${x < 90 ? '< 90 → LEFT' : '≥ 90 → RIGHT'}`);
    if (x < 90) {
      region = 'Δ₀ (Leftmost open slab: x < 90)';
    } else {
      path.push(`X-Node (x = 290): q.x=${x} ${x > 290 ? '> 290 → RIGHT' : '≤ 290 → LEFT'}`);
      if (x > 290) {
        region = 'Δ₅ (Rightmost open slab: x > 290)';
      } else {
        const yS1 = 110 + ((x - 90) / (290 - 90)) * (75 - 110);
        path.push(`Y-Node (s₁): q.y=${y} ${y < yS1 ? '< s₁(x) → ABOVE' : '≥ s₁(x) → BELOW'}`);
        if (y < yS1) {
          region = 'Δ₁ (Above s₁, 90 ≤ x ≤ 290)';
        } else {
          path.push(`X-Node (x = 120): q.x=${x} ${x < 120 ? '< 120 → LEFT' : '≥ 120 → RIGHT'}`);
          if (x < 120) {
            region = 'Δ₂ (Below s₁, left of s₂: 90 ≤ x < 120)';
          } else {
            path.push(`X-Node (x = 255): q.x=${x} ${x > 255 ? '> 255 → RIGHT' : '≤ 255 → LEFT'}`);
            if (x > 255) {
              region = 'Δ₄ (Below s₁, right of s₂: 255 < x ≤ 290)';
            } else {
              const yS2 = 190 + ((x - 120) / (255 - 120)) * (155 - 190);
              path.push(`Y-Node (s₂): q.y=${y} ${y < yS2 ? '< s₂(x) → BETWEEN s₁ & s₂' : '≥ s₂(x) → BELOW s₂'}`);
              region =
                y < yS2
                  ? 'Δ₃A (Between s₁ and s₂: 120 ≤ x ≤ 255)'
                  : 'Δ₃B (Below s₂: 120 ≤ x ≤ 255)';
            }
          }
        }
      }
    }
    return { path, region };
  }, [queryPt]);

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(15, Math.min(365, Math.round(((e.clientX - rect.left) / rect.width) * 380)));
    const y = Math.max(15, Math.min(225, Math.round(((e.clientY - rect.top) / rect.height) * 240)));
    setQueryPt({ x, y });
  };

  return (
    <CustomLab
      title="Triangulation, Art Gallery & Trapezoidal Map Lab"
      badge="Interactive"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${tab === 'trapmap' ? 'active' : ''}`}
            onClick={() => setTab('trapmap')}
          >
            <Compass size={13} /> Trapezoidal DAG
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'artgallery' ? 'active' : ''}`}
            onClick={() => setTab('artgallery')}
          >
            <Shield size={13} /> Art Gallery
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setQueryPt({ x: 185, y: 125 });
              setStepIdx(0);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      {tab === 'trapmap' ? (
        <div className="lab-grid-2">
          <div className="panel-box" style={{ padding: '0.5rem' }}>
            <svg
              viewBox="0 0 380 240"
              onClick={handleMapClick}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                background: 'var(--bg-subtle)',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                cursor: 'crosshair',
              }}
              role="img"
              aria-label="Interactive trapezoidal map with vertical extensions and clickable query point"
            >
              {/* Vertical extension walls */}
              <line x1="90" y1="8" x2="90" y2="232" stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="1.2" opacity="0.7" />
              <line x1="290" y1="8" x2="290" y2="232" stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="1.2" opacity="0.7" />
              <line x1="120" y1="105" x2="120" y2="232" stroke="var(--purple)" strokeDasharray="4 3" strokeWidth="1.2" opacity="0.7" />
              <line x1="255" y1="82" x2="255" y2="232" stroke="var(--purple)" strokeDasharray="4 3" strokeWidth="1.2" opacity="0.7" />

              {/* Region labels */}
              <text x="50" y="124" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">Δ₀</text>
              <text x="190" y="48" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">Δ₁</text>
              <text x="105" y="165" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">Δ₂</text>
              <text x="190" y="138" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">Δ₃A</text>
              <text x="190" y="205" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">Δ₃B</text>
              <text x="273" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">Δ₄</text>
              <text x="330" y="124" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">Δ₅</text>

              {/* Planar segments */}
              {MAP_SEGS.map((s) => (
                <g key={s.id}>
                  <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="var(--text)" strokeWidth="2.8" />
                  <circle cx={s.x1} cy={s.y1} r={4} fill="var(--accent)" />
                  <circle cx={s.x2} cy={s.y2} r={4} fill="var(--accent)" />
                  <text x={(s.x1 + s.x2) / 2} y={(s.y1 + s.y2) / 2 - 9} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {s.id}
                  </text>
                </g>
              ))}

              {/* Query point */}
              <circle
                cx={queryPt.x}
                cy={queryPt.y}
                r={7}
                fill="var(--ok)"
                stroke="var(--bg-elevated)"
                strokeWidth="2"
                style={{ transition: reducedMotion ? 'none' : 'cx 0.15s ease, cy 0.15s ease' }}
              />
              <text x={queryPt.x + 10} y={queryPt.y + 4} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                q({queryPt.x},{queryPt.y})
              </text>
            </svg>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="panel-box-title">Live History DAG Query Trace (Click Map)</div>
            <div
              style={{
                padding: '0.5rem 0.65rem',
                borderRadius: '6px',
                background: 'var(--ok-soft)',
                border: '1px solid var(--ok-border)',
                fontWeight: 700,
                fontSize: '0.82rem',
                color: 'var(--ok)',
              }}
            >
              Located: {dagTrace.region}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
              {dagTrace.path.map((step, idx) => (
                <div
                  key={idx}
                  style={{
                    fontSize: '0.77rem',
                    fontFamily: 'var(--font-mono)',
                    padding: '0.3rem 0.5rem',
                    borderRadius: '5px',
                    background: 'var(--bg-code)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {idx + 1}. {step}
                </div>
              ))}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Path depth: <strong>{dagTrace.path.length}</strong> comparisons (expected O(log n) for random insertion order).
            </div>
          </div>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
            <div className="step-pills">
              {Object.entries(POLY_PRESETS).map(([k, p]) => (
                <button
                  key={k}
                  type="button"
                  className={`step-pill ${polyKey === k ? 'active' : ''}`}
                  onClick={() => {
                    setPolyKey(k);
                    setStepIdx(p.diags.length + 1);
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className="step-btn"
                disabled={safeStep === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={13} /> Prev Diagonal
              </button>
              <span className="slide-counter">
                {safeStep} / {maxStep}
              </span>
              <button
                type="button"
                className="step-btn primary"
                disabled={safeStep >= maxStep}
                onClick={() => setStepIdx((i) => Math.min(maxStep, i + 1))}
              >
                Next <ChevronRight size={13} />
              </button>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.5rem' }}>
              <svg
                viewBox="0 0 390 240"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: '8px', border: '1px solid var(--border)' }}
                role="img"
                aria-label="Simple polygon triangulation and Fisk 3-coloring guard placement"
              >
                <polygon
                  points={poly.verts.map((p) => `${p.x},${p.y}`).join(' ')}
                  fill="var(--accent-soft)"
                  stroke="var(--text)"
                  strokeWidth="2.2"
                />
                {poly.diags.slice(0, Math.min(safeStep, poly.diags.length)).map(([i, j], idx) => (
                  <line
                    key={idx}
                    x1={poly.verts[i].x}
                    y1={poly.verts[i].y}
                    x2={poly.verts[j].x}
                    y2={poly.verts[j].y}
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                  />
                ))}
                {poly.verts.map((v, i) => {
                  const col = COLOR_MAP[poly.colors[i]];
                  const isGuard = showColoring && poly.colors[i] === guardColor;
                  return (
                    <g key={i}>
                      {isGuard && (
                        <circle cx={v.x} cy={v.y} r={12} fill="none" stroke="var(--danger)" strokeWidth="2.2" />
                      )}
                      <circle
                        cx={v.x}
                        cy={v.y}
                        r={6.5}
                        fill={showColoring ? col.fg : 'var(--bg-elevated)'}
                        stroke="var(--text)"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title">Fisk&apos;s 3-Coloring Guard Bound</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Vertices (n)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)' }}>{poly.verts.length}</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Diagonals added (n − 3)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)' }}>{Math.min(safeStep, poly.diags.length)} / {poly.diags.length}</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Triangles created (n − 2)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)' }}>{Math.min(safeStep, poly.diags.length) + 1} / {poly.verts.length - 2}</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Color counts (A / B / C)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)' }}>
                    {colorCounts[0]} / {colorCounts[1]} / {colorCounts[2]}
                  </strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--danger)' }}>Guards needed (min color)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--danger)' }}>
                    {Math.min(...colorCounts)} ≤ ⌊{poly.verts.length}/3⌋ = {Math.floor(poly.verts.length / 3)}
                  </strong>
                </div>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Every triangle receives all 3 colors. Placing cameras on the least frequent color (circled in red) covers every triangle — proving Chvátal&apos;s ⌊n/3⌋ theorem in 4 lines!
              </div>
            </div>
          </div>
        </>
      )}
    </CustomLab>
  );
}
