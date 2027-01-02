import { useMemo, useState } from 'react';
import { GitCommitHorizontal, Layers, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Mode = 'sweep' | 'dcel';
type BoolOp = 'intersection' | 'union' | 'difference';

interface Seg {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}

const SEG_PRESETS: Record<string, { label: string; segs: Seg[] }> = {
  crossing: {
    label: '4 Crossing Segments',
    segs: [
      { id: 's1', x1: 60, y1: 30, x2: 260, y2: 210, color: 'var(--accent)' },
      { id: 's2', x1: 270, y1: 35, x2: 75, y2: 205, color: 'var(--purple)' },
      { id: 's3', x1: 150, y1: 25, x2: 195, y2: 220, color: 'var(--teal)' },
      { id: 's4', x1: 45, y1: 135, x2: 340, y2: 105, color: 'var(--warn)' },
    ],
  },
  degen: {
    label: 'T-Junction & Multi-Way',
    segs: [
      { id: 's1', x1: 60, y1: 60, x2: 320, y2: 180, color: 'var(--accent)' },
      { id: 's2', x1: 190, y1: 25, x2: 190, y2: 225, color: 'var(--purple)' },
      { id: 's3', x1: 60, y1: 180, x2: 320, y2: 60, color: 'var(--teal)' },
      { id: 's4', x1: 110, y1: 120, x2: 270, y2: 120, color: 'var(--warn)' },
    ],
  },
};

function segXAtY(s: Seg, y: number): number {
  if (Math.abs(s.y2 - s.y1) < 1e-9) return Math.min(s.x1, s.x2);
  const t = (y - s.y1) / (s.y2 - s.y1);
  return s.x1 + t * (s.x2 - s.x1);
}

function intersectSegs(a: Seg, b: Seg): { x: number; y: number } | null {
  const dax = a.x2 - a.x1;
  const day = a.y2 - a.y1;
  const dbx = b.x2 - b.x1;
  const dby = b.y2 - b.y1;
  const denom = dax * dby - day * dbx;
  if (Math.abs(denom) < 1e-9) return null;
  const t = ((b.x1 - a.x1) * dby - (b.y1 - a.y1) * dbx) / denom;
  const u = ((b.x1 - a.x1) * day - (b.y1 - a.y1) * dax) / denom;
  if (t >= -1e-9 && t <= 1 + 1e-9 && u >= -1e-9 && u <= 1 + 1e-9) {
    return { x: a.x1 + t * dax, y: a.y1 + t * day };
  }
  return null;
}

interface HalfEdgeInfo {
  id: string;
  origin: string;
  target: string;
  twin: string;
  next: string;
  face: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const DCEL_EDGES: HalfEdgeInfo[] = [
  { id: 'e0', origin: 'v0(70,175)', target: 'v1(190,175)', twin: 'e1', next: 'e2', face: 'f1 (P \\ Q)', x1: 70, y1: 175, x2: 190, y2: 175 },
  { id: 'e2', origin: 'v1(190,175)', target: 'v2(190,65)', twin: 'e3', next: 'e4', face: 'f2 (P ∩ Q)', x1: 190, y1: 175, x2: 190, y2: 65 },
  { id: 'e4', origin: 'v2(190,65)', target: 'v3(70,65)', twin: 'e5', next: 'e6', face: 'f1 (P \\ Q)', x1: 190, y1: 65, x2: 70, y2: 65 },
  { id: 'e6', origin: 'v3(70,65)', target: 'v0(70,175)', twin: 'e7', next: 'e0', face: 'f1 (P \\ Q)', x1: 70, y1: 65, x2: 70, y2: 175 },
  { id: 'e1', origin: 'v1(190,175)', target: 'v4(310,175)', twin: 'e0', next: 'e8', face: 'f3 (Q \\ P)', x1: 190, y1: 175, x2: 310, y2: 175 },
  { id: 'e3', origin: 'v2(190,65)', target: 'v1(190,175)', twin: 'e2', next: 'e1', face: 'f3 (Q \\ P)', x1: 190, y1: 65, x2: 190, y2: 175 },
];

export function SweepLineDcelOverlayLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<Mode>('sweep');
  const [presetKey, setPresetKey] = useState<string>('crossing');
  const [sweepY, setSweepY] = useState<number>(115);
  const [boolOp, setBoolOp] = useState<BoolOp>('intersection');
  const [selectedEdge, setSelectedEdge] = useState<string>('e2');

  const segs = SEG_PRESETS[presetKey].segs;

  const intersections = useMemo(() => {
    const hits: { a: string; b: string; x: number; y: number }[] = [];
    for (let i = 0; i < segs.length; i++) {
      for (let j = i + 1; j < segs.length; j++) {
        const pt = intersectSegs(segs[i], segs[j]);
        if (pt) hits.push({ a: segs[i].id, b: segs[j].id, x: pt.x, y: pt.y });
      }
    }
    return hits.sort((u, v) => u.y - v.y || u.x - v.x);
  }, [segs]);

  // Active status structure T sorted left-to-right by x-intersection at sweepY
  const activeStatus = useMemo(() => {
    return segs
      .filter((s) => Math.min(s.y1, s.y2) <= sweepY && Math.max(s.y1, s.y2) >= sweepY)
      .map((s) => ({ s, xAt: segXAtY(s, sweepY) }))
      .sort((a, b) => a.xAt - b.xAt);
  }, [segs, sweepY]);

  const discoveredCount = intersections.filter((h) => h.y <= sweepY).length;
  const activeEdge = DCEL_EDGES.find((e) => e.id === selectedEdge) ?? DCEL_EDGES[0];

  return (
    <CustomLab
      title="Sweep-Line Intersection & DCEL Map Overlay Lab"
      badge="Interactive"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'sweep' ? 'active' : ''}`}
            onClick={() => setMode('sweep')}
          >
            <GitCommitHorizontal size={13} /> Bentley–Ottmann
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'dcel' ? 'active' : ''}`}
            onClick={() => setMode('dcel')}
          >
            <Layers size={13} /> DCEL Overlay
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setSweepY(115);
              setBoolOp('intersection');
            }}
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      {mode === 'sweep' ? (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="step-pills">
              {Object.entries(SEG_PRESETS).map(([k, p]) => (
                <button
                  key={k}
                  type="button"
                  className={`step-pill ${presetKey === k ? 'active' : ''}`}
                  onClick={() => setPresetKey(k)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <label className="slider-control" style={{ minWidth: '220px' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Sweep line y</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>{sweepY} px</strong>
              </span>
              <input
                type="range"
                min={20}
                max={230}
                value={sweepY}
                onChange={(e) => setSweepY(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.5rem' }}>
              <svg
                viewBox="0 0 380 245"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: '8px', border: '1px solid var(--border)' }}
                role="img"
                aria-label="Bentley-Ottmann horizontal sweep line crossing segments"
              >
                {segs.map((s) => (
                  <g key={s.id}>
                    <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={s.color} strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx={s.x1} cy={s.y1} r={3.5} fill={s.color} />
                    <circle cx={s.x2} cy={s.y2} r={3.5} fill={s.color} />
                    <text x={s.x1 - 14} y={s.y1 - 6} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={s.color}>
                      {s.id}
                    </text>
                  </g>
                ))}

                {/* Sweep line */}
                <line
                  x1="10"
                  y1={sweepY}
                  x2="370"
                  y2={sweepY}
                  stroke="var(--danger)"
                  strokeWidth="2"
                  strokeDasharray="6 3"
                  style={{ transition: reducedMotion ? 'none' : 'all 0.08s linear' }}
                />
                <text x="14" y={Math.max(14, sweepY - 5)} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  sweep y = {sweepY}
                </text>

                {/* Discovered & upcoming intersections */}
                {intersections.map((h, i) => {
                  const found = h.y <= sweepY;
                  return (
                    <g key={i}>
                      <circle
                        cx={h.x}
                        cy={h.y}
                        r={found ? 6 : 4}
                        fill={found ? 'var(--ok)' : 'var(--bg-elevated)'}
                        stroke={found ? 'var(--bg-elevated)' : 'var(--text-faint)'}
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title">Status Structure T (Left → Right)</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {activeStatus.length === 0 ? (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>Empty — no segments intersect y = {sweepY}.</span>
                ) : (
                  activeStatus.map((item, idx) => (
                    <div
                      key={item.s.id}
                      style={{
                        padding: '0.35rem 0.65rem',
                        borderRadius: '6px',
                        background: 'var(--bg-code)',
                        border: `1.5px solid ${item.s.color}`,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                      }}
                    >
                      [{idx}] {item.s.id} @ x={Math.round(item.xAt)}
                    </div>
                  ))
                )}
              </div>
              <div className="kv-list" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.55rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Discovered crossings (y ≤ sweep)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--ok)' }}>
                    {discoveredCount} / {intersections.length}
                  </strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Invariant</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Only adjacent pairs in T are tested!</span>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="step-pills">
            {([
              ['intersection', 'P ∩ Q (in_P ∧ in_Q)'],
              ['union', 'P ∪ Q (in_P ∨ in_Q)'],
              ['difference', 'P \\ Q (in_P ∧ ¬in_Q)'],
            ] as [BoolOp, string][]).map(([op, lbl]) => (
              <button
                key={op}
                type="button"
                className={`step-pill ${boolOp === op ? 'active' : ''}`}
                onClick={() => setBoolOp(op)}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.5rem' }}>
              <svg
                viewBox="0 0 380 240"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: '8px', border: '1px solid var(--border)' }}
                role="img"
                aria-label="Boolean map overlay of polygons P and Q showing DCEL faces and half-edges"
              >
                {/* Left face: P \ Q */}
                <rect
                  x="70"
                  y="65"
                  width="120"
                  height="110"
                  fill={boolOp === 'union' || boolOp === 'difference' ? 'var(--ok-soft)' : 'var(--accent-soft)'}
                  stroke={boolOp === 'union' || boolOp === 'difference' ? 'var(--ok)' : 'var(--accent)'}
                  strokeWidth="1.5"
                />
                {/* Overlap face: P ∩ Q */}
                <rect
                  x="190"
                  y="65"
                  width="70"
                  height="110"
                  fill={boolOp === 'intersection' || boolOp === 'union' ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={boolOp === 'intersection' || boolOp === 'union' ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth="2"
                />
                {/* Right face: Q \ P */}
                <rect
                  x="260"
                  y="65"
                  width="55"
                  height="110"
                  fill={boolOp === 'union' ? 'var(--ok-soft)' : 'var(--purple-soft)'}
                  stroke={boolOp === 'union' ? 'var(--ok)' : 'var(--purple)'}
                  strokeWidth="1.5"
                />

                <text x="130" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">P \ Q</text>
                <text x="130" y="132" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">(1, 0)</text>

                <text x="225" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">P ∩ Q</text>
                <text x="225" y="132" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">(1, 1)</text>

                <text x="287" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Q \ P</text>
                <text x="287" y="132" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">(0, 1)</text>

                <text x="190" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
                  Unbounded outer face f0 — label (0, 0)
                </text>

                {/* Clickable half-edge highlight */}
                <line
                  x1={activeEdge.x1}
                  y1={activeEdge.y1}
                  x2={activeEdge.x2}
                  y2={activeEdge.y2}
                  stroke="var(--danger)"
                  strokeWidth="4"
                />
              </svg>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title">DCEL Half-Edge Inspector</div>
              <div className="step-pills">
                {DCEL_EDGES.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    className={`step-pill ${selectedEdge === e.id ? 'active' : ''}`}
                    onClick={() => setSelectedEdge(e.id)}
                  >
                    {e.id}
                  </button>
                ))}
              </div>
              <div className="kv-list" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.5rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>origin → target</span>
                  <strong style={{ fontFamily: 'var(--font-mono)' }}>{activeEdge.origin} → {activeEdge.target}</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>twin(e)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)' }}>{activeEdge.twin}</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>next(e)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{activeEdge.next}</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>incidentFace(e)</span>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--ok)' }}>{activeEdge.face}</strong>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </CustomLab>
  );
}
