import { useMemo, useState } from 'react';
import { Search, Layers, ArrowRight } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Point2D {
  id: number;
  x: number;
  y: number;
}

const POINTS: Point2D[] = [
  { id: 0, x: 8, y: 22 },
  { id: 1, x: 14, y: 74 },
  { id: 2, x: 19, y: 41 },
  { id: 3, x: 25, y: 88 },
  { id: 4, x: 31, y: 15 },
  { id: 5, x: 37, y: 58 },
  { id: 6, x: 43, y: 33 },
  { id: 7, x: 49, y: 81 },
  { id: 8, x: 55, y: 47 },
  { id: 9, x: 61, y: 11 },
  { id: 10, x: 67, y: 69 },
  { id: 11, x: 73, y: 27 },
  { id: 12, x: 79, y: 53 },
  { id: 13, x: 85, y: 92 },
  { id: 14, x: 90, y: 36 },
  { id: 15, x: 95, y: 64 },
];

interface RTNode {
  id: number;
  depth: number;
  xMin: number;
  xMax: number;
  ys: Point2D[];
  left?: RTNode;
  right?: RTNode;
  leftBridge: number[];
  rightBridge: number[];
}

function buildRangeTree(pts: Point2D[], depth: number, nextId: { v: number }): RTNode {
  const id = nextId.v++;
  const ys = [...pts].sort((a, b) => a.y - b.y);
  const xMin = pts[0].x;
  const xMax = pts[pts.length - 1].x;
  if (pts.length === 1) {
    return { id, depth, xMin, xMax, ys, leftBridge: [], rightBridge: [] };
  }
  const mid = Math.floor(pts.length / 2);
  const left = buildRangeTree(pts.slice(0, mid), depth + 1, nextId);
  const right = buildRangeTree(pts.slice(mid), depth + 1, nextId);
  // Fractional cascading bridge: for each i in ys, lowest index j in child.ys with child.ys[j].y >= ys[i].y
  const makeBridge = (childYs: Point2D[]) => {
    const bridge: number[] = [];
    let j = 0;
    for (let i = 0; i < ys.length; i++) {
      while (j < childYs.length && childYs[j].y < ys[i].y) j++;
      bridge.push(j);
    }
    return bridge;
  };
  return {
    id,
    depth,
    xMin,
    xMax,
    ys,
    left,
    right,
    leftBridge: makeBridge(left.ys),
    rightBridge: makeBridge(right.ys),
  };
}

function lowerBoundY(arr: Point2D[], target: number): { idx: number; comps: number } {
  let lo = 0;
  let hi = arr.length;
  let comps = 0;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    comps++;
    if (arr[mid].y < target) lo = mid + 1;
    else hi = mid;
  }
  return { idx: lo, comps };
}

interface QueryStats {
  reported: Point2D[];
  canonicalNodes: RTNode[];
  naiveChecks: number;
  standardBinSearches: number;
  standardComps: number;
  cascadedBinSearches: number;
  cascadedHops: number;
  cascadedComps: number;
}

function runQuery(root: RTNode, x1: number, x2: number, y1: number, y2: number): QueryStats {
  const canonicalNodes: RTNode[] = [];
  const reported: Point2D[] = [];
  let standardBinSearches = 0;
  let standardComps = 0;
  let cascadedBinSearches = 0;
  let cascadedHops = 0;
  let cascadedComps = 0;

  // Initial single binary search at root for fractional cascading
  const rootStart = lowerBoundY(root.ys, y1);
  cascadedBinSearches = 1;
  cascadedComps += rootStart.comps;

  const visit = (node: RTNode | undefined, bridgeIdx: number, isRoot: boolean) => {
    if (!node) return;
    if (node.xMax < x1 || node.xMin > x2) return;
    if (node.xMin >= x1 && node.xMax <= x2) {
      canonicalNodes.push(node);
      // Standard 2D Range Tree does a fresh binary search in every canonical node
      const std = lowerBoundY(node.ys, y1);
      standardBinSearches++;
      standardComps += std.comps;
      // Fractional cascading starts directly at bridgeIdx (O(1) hop)
      let i = isRoot ? rootStart.idx : bridgeIdx;
      while (i < node.ys.length && node.ys[i].y <= y2) {
        reported.push(node.ys[i]);
        i++;
      }
      return;
    }
    if (node.left) {
      const nextIdx = bridgeIdx < node.leftBridge.length ? node.leftBridge[bridgeIdx] : node.left.ys.length;
      cascadedHops++;
      visit(node.left, nextIdx, false);
    }
    if (node.right) {
      const nextIdx = bridgeIdx < node.rightBridge.length ? node.rightBridge[bridgeIdx] : node.right.ys.length;
      cascadedHops++;
      visit(node.right, nextIdx, false);
    }
  };

  visit(root, rootStart.idx, true);
  return {
    reported,
    canonicalNodes,
    naiveChecks: POINTS.length,
    standardBinSearches,
    standardComps,
    cascadedBinSearches,
    cascadedHops,
    cascadedComps,
  };
}

export function FractionalCascadingRangeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [x1, setX1] = useState(22);
  const [x2, setX2] = useState(76);
  const [y1, setY1] = useState(25);
  const [y2, setY2] = useState(75);
  const [showBridges, setShowBridges] = useState(true);

  const tree = useMemo(() => buildRangeTree(POINTS, 0, { v: 0 }), []);
  const stats = useMemo(
    () => runQuery(tree, Math.min(x1, x2), Math.max(x1, x2), Math.min(y1, y2), Math.max(y1, y2)),
    [tree, x1, x2, y1, y2]
  );

  const reportedSet = useMemo(() => new Set(stats.reported.map((p) => p.id)), [stats.reported]);
  const loX = Math.min(x1, x2);
  const hiX = Math.max(x1, x2);
  const loY = Math.min(y1, y2);
  const hiY = Math.max(y1, y2);

  const applyPreset = (ax1: number, ax2: number, ay1: number, ay2: number) => {
    setX1(ax1);
    setX2(ax2);
    setY1(ay1);
    setY2(ay2);
  };

  // Sample bridge preview for root -> left child
  const rootLeftPreview = useMemo(() => {
    if (!tree.left) return [];
    return tree.ys.slice(0, 6).map((p, i) => ({
      parentY: p.y,
      bridgeIdx: tree.leftBridge[i],
      childY: tree.left!.ys[tree.leftBridge[i]]?.y ?? null,
    }));
  }, [tree]);

  return (
    <CustomLab
      title="2D Range Tree & Fractional Cascading Query Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button type="button" className="step-btn" onClick={() => applyPreset(22, 76, 25, 75)}>
            Mid Box
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset(35, 62, 5, 95)}>
            Tall X-Strip
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset(10, 96, 80, 98)}>
            High Y-Band
          </button>
          <button
            type="button"
            className={`step-btn ${showBridges ? 'active' : ''}`}
            onClick={() => setShowBridges((v) => !v)}
          >
            <Layers size={13} /> Bridge Pointers
          </button>
        </>
      }
    >
      <div className="lab-grid-4" style={{ marginBottom: 10 }}>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Reported (k)</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--ok)' }}>
            {stats.reported.length} / {POINTS.length} pts
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Canonical Nodes</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--accent)' }}>
            {stats.canonicalNodes.length} subtrees
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Std Binary Searches</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--warn)' }}>
            {stats.standardBinSearches} ({stats.standardComps} cmp)
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Cascaded Searches</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--purple)' }}>
            {stats.cascadedBinSearches} + {stats.cascadedHops} hops
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginBottom: 10 }}>
        <div className="panel-box" style={{ padding: 10, minWidth: 0 }}>
          <div className="panel-box-title" style={{ marginBottom: 6 }}>
            <Search size={12} style={{ verticalAlign: -2, marginRight: 5 }} />
            Query Rectangle [x1={loX}, x2={hiX}] x [y1={loY}, y2={hiY}]
          </div>
          <svg
            viewBox="0 0 360 220"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              background: 'var(--bg-code)',
              borderRadius: 6,
              border: '1px solid var(--border)',
            }}
            role="img"
            aria-label="2D orthogonal range query plane showing points and canonical x-slabs"
          >
            {/* Canonical x-slabs */}
            {stats.canonicalNodes.map((n) => {
              const sx = 32 + (n.xMin / 100) * 310 - 6;
              const sw = Math.max(12, ((n.xMax - n.xMin) / 100) * 310 + 12);
              return (
                <rect
                  key={`slab-${n.id}`}
                  x={sx}
                  y={16}
                  width={sw}
                  height={176}
                  fill="var(--purple-soft)"
                  opacity={0.45}
                  stroke="var(--purple)"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                />
              );
            })}

            {/* Axes */}
            <line x1="32" y1="192" x2="344" y2="192" stroke="var(--border-strong)" strokeWidth="1.2" />
            <line x1="32" y1="16" x2="32" y2="192" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="188" y="212" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">x coordinate (primary tree)</text>
            <text x="14" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)" transform="rotate(-90 14 106)">y (cascaded array)</text>

            {/* Query Box */}
            <rect
              x={32 + (loX / 100) * 310}
              y={192 - (hiY / 100) * 176}
              width={Math.max(2, ((hiX - loX) / 100) * 310)}
              height={Math.max(2, ((hiY - loY) / 100) * 176)}
              fill="var(--accent-soft)"
              fillOpacity={0.55}
              stroke="var(--accent)"
              strokeWidth={2}
              style={{ transition: reducedMotion ? 'none' : 'all 0.12s ease' }}
            />

            {/* Points */}
            {POINTS.map((p) => {
              const cx = 32 + (p.x / 100) * 310;
              const cy = 192 - (p.y / 100) * 176;
              const hit = reportedSet.has(p.id);
              return (
                <g key={p.id}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={hit ? 5.8 : 3.8}
                    fill={hit ? 'var(--ok)' : 'var(--text-faint)'}
                    stroke="var(--bg-stage)"
                    strokeWidth={1.2}
                  />
                  {hit && (
                    <text x={cx + 7} y={cy + 3} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
                      p{p.id}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="panel-box" style={{ padding: 10, minWidth: 0 }}>
          <div className="panel-box-title" style={{ marginBottom: 8 }}>Controls &amp; Canonical Subtrees</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8, fontSize: 12 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>x1: {x1}</span>
              <input type="range" min={0} max={90} value={x1} onChange={(e) => setX1(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>x2: {x2}</span>
              <input type="range" min={10} max={100} value={x2} onChange={(e) => setX2(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>y1: {y1}</span>
              <input type="range" min={0} max={90} value={y1} onChange={(e) => setY1(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>y2: {y2}</span>
              <input type="range" min={10} max={100} value={y2} onChange={(e) => setY2(Number(e.target.value))} />
            </label>
          </div>

          <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-secondary)' }}>
            <strong>Canonical x-nodes covered ({stats.canonicalNodes.length}):</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 5 }}>
              {stats.canonicalNodes.length === 0 ? (
                <span style={{ color: 'var(--text-faint)' }}>None (query x-range misses all points)</span>
              ) : (
                stats.canonicalNodes.map((n) => (
                  <span
                    key={n.id}
                    style={{
                      padding: '2px 7px',
                      borderRadius: 5,
                      background: 'var(--purple-soft)',
                      border: '1px solid var(--purple-border)',
                      color: 'var(--purple)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                    }}
                  >
                    d={n.depth} [{n.xMin}..{n.xMax}] ({n.ys.length}p)
                  </span>
                ))
              )}
            </div>
          </div>

          {showBridges && (
            <div style={{ marginTop: 10, padding: 8, background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)', fontSize: 11.5 }}>
              <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
                Root → Left Bridge Sample (first 6 y-sorted slots)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {rootLeftPreview.map((item, i) => (
                  <span
                    key={i}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3,
                      padding: '2px 6px',
                      borderRadius: 4,
                      background: 'var(--bg-stage)',
                      border: '1px solid var(--border)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10.5,
                    }}
                  >
                    y={item.parentY}
                    <ArrowRight size={10} color="var(--accent)" />
                    L[{item.bridgeIdx}]{item.childY !== null ? `=${item.childY}` : '=end'}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="lab-banner lab-banner--ok">
        <span>
          Standard 2D Range Tree ran <strong>{stats.standardBinSearches}</strong> binary searches ({stats.standardComps} comparisons).
          Fractional Cascading ran <strong>1</strong> binary search ({stats.cascadedComps} comparisons) + <strong>{stats.cascadedHops}</strong> O(1) bridge pointer hops — turning O(log² n + k) into O(log n + k).
        </span>
      </div>
    </CustomLab>
  );
}
