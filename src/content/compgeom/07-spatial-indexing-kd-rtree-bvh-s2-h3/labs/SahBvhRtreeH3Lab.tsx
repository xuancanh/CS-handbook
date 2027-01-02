import { useMemo, useState } from 'react';
import { Box, Hexagon, Grid3x3 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Prim {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx: number;
  cy: number;
}

const SCENES: Record<string, { label: string; desc: string; prims: Prim[] }> = {
  clustered: {
    label: 'Clustered Objects',
    desc: '6 tight objects on the left + 2 wide objects on the right. SAH avoids splitting through the big box.',
    prims: [
      { id: 0, x1: 20, y1: 30, x2: 55, y2: 65, cx: 37.5, cy: 47.5 },
      { id: 1, x1: 35, y1: 75, x2: 70, y2: 110, cx: 52.5, cy: 92.5 },
      { id: 2, x1: 60, y1: 28, x2: 92, y2: 60, cx: 76, cy: 44 },
      { id: 3, x1: 72, y1: 72, x2: 108, y2: 108, cx: 90, cy: 90 },
      { id: 4, x1: 95, y1: 36, x2: 128, y2: 70, cx: 111.5, cy: 53 },
      { id: 5, x1: 110, y1: 82, x2: 145, y2: 116, cx: 127.5, cy: 99 },
      { id: 6, x1: 245, y1: 18, x2: 370, y2: 118, cx: 307.5, cy: 68 },
      { id: 7, x1: 280, y1: 125, x2: 385, y2: 162, cx: 332.5, cy: 143.5 },
    ],
  },
  uniform: {
    label: 'Uniform Row',
    desc: 'Evenly spaced boxes: SAH minimum matches spatial midpoint and object median.',
    prims: Array.from({ length: 8 }, (_, i) => {
      const x1 = 18 + i * 47;
      const y1 = 55 + (i % 2) * 32;
      return { id: i, x1, y1, x2: x1 + 36, y2: y1 + 42, cx: x1 + 18, cy: y1 + 21 };
    }),
  },
};

function bboxPerimeter(list: Prim[]): number {
  if (list.length === 0) return 0;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of list) {
    if (p.x1 < minX) minX = p.x1;
    if (p.y1 < minY) minY = p.y1;
    if (p.x2 > maxX) maxX = p.x2;
    if (p.y2 > maxY) maxY = p.y2;
  }
  return 2 * (maxX - minX + (maxY - minY));
}

function bboxRect(list: Prim[]) {
  if (list.length === 0) return null;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of list) {
    if (p.x1 < minX) minX = p.x1;
    if (p.y1 < minY) minY = p.y1;
    if (p.x2 > maxX) maxX = p.x2;
    if (p.y2 > maxY) maxY = p.y2;
  }
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

const C_TRAV = 1.0;
const C_ISECT = 1.0;

function computeSah(prims: Prim[], splitX: number) {
  const left = prims.filter((p) => p.cx <= splitX);
  const right = prims.filter((p) => p.cx > splitX);
  const pRoot = bboxPerimeter(prims) || 1;
  const pL = bboxPerimeter(left);
  const pR = bboxPerimeter(right);
  const cost = C_TRAV + (pL / pRoot) * left.length * C_ISECT + (pR / pRoot) * right.length * C_ISECT;
  return { left, right, pRoot, pL, pR, cost };
}

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = ((60 * i - 30) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function SahBvhRtreeH3Lab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<'sah' | 'grid'>('sah');
  const [sceneKey, setSceneKey] = useState<string>('clustered');
  const [splitX, setSplitX] = useState<number>(195);
  const [selectedHex, setSelectedHex] = useState<number>(4);

  const prims = SCENES[sceneKey].prims;
  const curSah = useMemo(() => computeSah(prims, splitX), [prims, splitX]);

  const bestSplit = useMemo(() => {
    let best = { x: 20, cost: Infinity };
    for (let x = 25; x <= 375; x += 5) {
      const s = computeSah(prims, x);
      if (s.left.length > 0 && s.right.length > 0 && s.cost < best.cost) {
        best = { x, cost: s.cost };
      }
    }
    return best;
  }, [prims]);

  const sahCurve = useMemo(() => {
    const samples: { x: number; cost: number }[] = [];
    for (let x = 25; x <= 375; x += 10) {
      const s = computeSah(prims, x);
      samples.push({ x, cost: s.cost });
    }
    return samples;
  }, [prims]);

  const leftRect = useMemo(() => bboxRect(curSah.left), [curSah.left]);
  const rightRect = useMemo(() => bboxRect(curSah.right), [curSah.right]);
  const maxCost = useMemo(() => Math.max(...sahCurve.map((c) => c.cost), 9), [sahCurve]);

  // 3x3 grid centers for H3 vs S2 neighbor distance demo
  const hexCells = useMemo(() => {
    const arr: { id: number; q: number; r: number; cx: number; cy: number }[] = [];
    const size = 24;
    let id = 0;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const cx = 62 + col * size * 1.75 + (row % 2 ? size * 0.87 : 0);
        const cy = 54 + row * size * 1.52;
        arr.push({ id: id++, q: col, r: row, cx, cy });
      }
    }
    return arr;
  }, []);

  const selHex = hexCells[selectedHex] ?? hexCells[4];

  return (
    <CustomLab
      title="SAH BVH Cost & S2/H3 Grid Geometry Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'sah' ? 'active' : ''}`}
            onClick={() => setMode('sah')}
          >
            <Box size={13} /> BVH SAH Split
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'grid' ? 'active' : ''}`}
            onClick={() => setMode('grid')}
          >
            <Hexagon size={13} /> S2 Square vs H3 Hex
          </button>
        </>
      }
    >
      {mode === 'sah' ? (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10, alignItems: 'center' }}>
            {Object.entries(SCENES).map(([k, sc]) => (
              <button
                key={k}
                type="button"
                className={`step-btn ${sceneKey === k ? 'active' : ''}`}
                onClick={() => {
                  setSceneKey(k);
                  setSplitX(k === 'clustered' ? 195 : 200);
                }}
              >
                {sc.label}
              </button>
            ))}
            <button type="button" className="step-btn primary" onClick={() => setSplitX(bestSplit.x)}>
              Snap to Optimal SAH (x={bestSplit.x})
            </button>
          </div>

          <div className="lab-grid-4" style={{ marginBottom: 10 }}>
            <div className="panel-box" style={{ padding: '8px 10px' }}>
              <div className="panel-box-title">Split X</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--accent)' }}>
                x = {splitX}
              </div>
            </div>
            <div className="panel-box" style={{ padding: '8px 10px' }}>
              <div className="panel-box-title">Left / Right Count</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>
                {curSah.left.length} L / {curSah.right.length} R
              </div>
            </div>
            <div className="panel-box" style={{ padding: '8px 10px' }}>
              <div className="panel-box-title">Current SAH Cost</div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 15,
                  fontWeight: 700,
                  color: curSah.cost <= bestSplit.cost + 0.15 ? 'var(--ok)' : 'var(--warn)',
                }}
              >
                {curSah.cost.toFixed(2)}
              </div>
            </div>
            <div className="panel-box" style={{ padding: '8px 10px' }}>
              <div className="panel-box-title">Best Possible SAH</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--ok)' }}>
                {bestSplit.cost.toFixed(2)} (x={bestSplit.x})
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
            <div className="panel-box" style={{ padding: 10, minWidth: 0 }}>
              <div className="panel-box-title" style={{ marginBottom: 6 }}>2D Scene Bounding Boxes (2D perimeter proxy for 3D SA)</div>
              <svg
                viewBox="0 0 400 185"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)' }}
                role="img"
                aria-label="BVH child bounding boxes split by vertical candidate plane"
              >
                {leftRect && (
                  <rect
                    x={leftRect.x - 4}
                    y={leftRect.y - 4}
                    width={leftRect.w + 8}
                    height={leftRect.h + 8}
                    rx={4}
                    fill="var(--accent-soft)"
                    fillOpacity={0.35}
                    stroke="var(--accent)"
                    strokeWidth={1.8}
                    style={{ transition: reducedMotion ? 'none' : 'all 0.12s ease' }}
                  />
                )}
                {rightRect && (
                  <rect
                    x={rightRect.x - 4}
                    y={rightRect.y - 4}
                    width={rightRect.w + 8}
                    height={rightRect.h + 8}
                    rx={4}
                    fill="var(--purple-soft)"
                    fillOpacity={0.35}
                    stroke="var(--purple)"
                    strokeWidth={1.8}
                    style={{ transition: reducedMotion ? 'none' : 'all 0.12s ease' }}
                  />
                )}
                {prims.map((p) => {
                  const isL = p.cx <= splitX;
                  return (
                    <g key={p.id}>
                      <rect
                        x={p.x1}
                        y={p.y1}
                        width={p.x2 - p.x1}
                        height={p.y2 - p.y1}
                        rx={3}
                        fill={isL ? 'var(--accent)' : 'var(--purple)'}
                        fillOpacity={0.28}
                        stroke={isL ? 'var(--accent)' : 'var(--purple)'}
                        strokeWidth={1.5}
                      />
                      <circle cx={p.cx} cy={p.cy} r={2.5} fill="var(--text)" />
                    </g>
                  );
                })}
                <line x1={splitX} y1={8} x2={splitX} y2={176} stroke="var(--danger)" strokeWidth={2} strokeDasharray="5 3" />
                <text x={Math.min(350, Math.max(46, splitX))} y={178} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
                  split={splitX}
                </text>
              </svg>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, fontSize: 12 }}>
                <span style={{ fontFamily: 'var(--font-mono)', minWidth: 74 }}>x = {splitX}</span>
                <input
                  type="range"
                  min={25}
                  max={375}
                  step={5}
                  value={splitX}
                  onChange={(e) => setSplitX(Number(e.target.value))}
                  style={{ flex: 1 }}
                />
              </label>
            </div>

            <div className="panel-box" style={{ padding: 10, minWidth: 0 }}>
              <div className="panel-box-title" style={{ marginBottom: 6 }}>SAH Cost Function C(split) Across X</div>
              <svg
                viewBox="0 0 400 185"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)' }}
                role="img"
                aria-label="SAH cost curve as split plane sweeps across the scene"
              >
                <line x1="36" y1="152" x2="380" y2="152" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="36" y1="18" x2="36" y2="152" stroke="var(--border-strong)" strokeWidth="1.2" />
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={2.2}
                  points={sahCurve
                    .map((s) => `${36 + ((s.x - 25) / 350) * 340},${152 - (s.cost / maxCost) * 124}`)
                    .join(' ')}
                />
                {/* Optimal dot */}
                <circle
                  cx={36 + ((bestSplit.x - 25) / 350) * 340}
                  cy={152 - (bestSplit.cost / maxCost) * 124}
                  r={5}
                  fill="var(--ok)"
                />
                {/* Current dot */}
                <circle
                  cx={36 + ((splitX - 25) / 350) * 340}
                  cy={152 - (curSah.cost / maxCost) * 124}
                  r={5.5}
                  fill="var(--danger)"
                  stroke="var(--bg-stage)"
                  strokeWidth={1.5}
                />
                <text x="206" y="172" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Candidate Split X</text>
                <text x="14" y="88" textAnchor="middle" fontSize="10" fill="var(--text-muted)" transform="rotate(-90 14 88)">Expected Cost</text>
                <text x="372" y="28" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
                  min={bestSplit.cost.toFixed(2)} @ x={bestSplit.x}
                </text>
              </svg>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 8 }}>
                {SCENES[sceneKey].desc}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
          <div className="panel-box" style={{ padding: 10, minWidth: 0 }}>
            <div className="panel-box-title" style={{ marginBottom: 6 }}>
              <Grid3x3 size={12} style={{ verticalAlign: -2, marginRight: 5 }} />
              S2 Square Grid (4 edge + 4 diagonal neighbors)
            </div>
            <svg
              viewBox="0 0 260 190"
              style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)' }}
              role="img"
              aria-label="Square grid showing unequal neighbor distances 1.0 versus 1.414"
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isCenter = r === 1 && c === 1;
                  const isEdge = Math.abs(r - 1) + Math.abs(c - 1) === 1;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={55 + c * 50}
                      y={20 + r * 50}
                      width={48}
                      height={48}
                      rx={3}
                      fill={isCenter ? 'var(--accent-soft)' : isEdge ? 'var(--ok-soft)' : 'var(--warn-soft)'}
                      stroke={isCenter ? 'var(--accent)' : isEdge ? 'var(--ok)' : 'var(--warn)'}
                      strokeWidth={isCenter ? 2.2 : 1.2}
                    />
                  );
                })
              )}
              <line x1="129" y1="94" x2="179" y2="94" stroke="var(--ok)" strokeWidth="2" />
              <text x="154" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">1.00d</text>
              <line x1="129" y1="94" x2="179" y2="44" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 2" />
              <text x="165" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">1.41d</text>
            </svg>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 6 }}>
              Exact hierarchical containment (1 parent = 4 children), but diagonal neighbors are 41% farther than edge neighbors.
            </div>
          </div>

          <div className="panel-box" style={{ padding: 10, minWidth: 0 }}>
            <div className="panel-box-title" style={{ marginBottom: 6 }}>
              <Hexagon size={12} style={{ verticalAlign: -2, marginRight: 5 }} />
              H3 Hex Grid (6 equidistant neighbors)
            </div>
            <svg
              viewBox="0 0 260 190"
              style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)' }}
              role="img"
              aria-label="Hexagonal grid showing uniform neighbor distances"
            >
              {hexCells.map((cell) => {
                const dist = Math.hypot(cell.cx - selHex.cx, cell.cy - selHex.cy);
                const isSel = cell.id === selHex.id;
                const isNbr = !isSel && dist < 50;
                return (
                  <g
                    key={cell.id}
                    onClick={() => setSelectedHex(cell.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <polygon
                      points={hexPoints(cell.cx, cell.cy, 22)}
                      fill={isSel ? 'var(--purple-soft)' : isNbr ? 'var(--ok-soft)' : 'var(--bg-stage)'}
                      stroke={isSel ? 'var(--purple)' : isNbr ? 'var(--ok)' : 'var(--border-strong)'}
                      strokeWidth={isSel ? 2.2 : 1.3}
                    />
                    <text
                      x={cell.cx}
                      y={cell.cy + 4}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fill={isSel ? 'var(--purple)' : 'var(--text-muted)'}
                    >
                      {isSel ? 'H0' : isNbr ? '1.0d' : ''}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 6 }}>
              Click any hex cell to highlight its ring-1 neighbors — every edge neighbor sits at the exact same center-to-center distance (1.0d), making smoothing and radius queries isotropic.
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
