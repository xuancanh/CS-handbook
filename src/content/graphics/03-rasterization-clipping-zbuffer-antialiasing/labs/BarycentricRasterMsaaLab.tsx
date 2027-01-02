import { useMemo, useState } from 'react';
import { RotateCcw, Grid3X3 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

const GRID = 10;

// Rotated Grid Super-Sampling (RGSS) 4x offsets inside pixel [0,1]^2
const RGSS_OFFSETS: [number, number][] = [
  [0.375, 0.125],
  [0.875, 0.375],
  [0.125, 0.625],
  [0.625, 0.875],
];

function edgeFn(ax: number, ay: number, bx: number, by: number, px: number, py: number): number {
  return (px - ax) * (by - ay) - (py - ay) * (bx - ax);
}

// Top-left rule for clockwise screen-space (y down) triangles
function isTopLeft(ax: number, ay: number, bx: number, by: number): boolean {
  const dx = bx - ax;
  const dy = by - ay;
  return dy < 0 || (dy === 0 && dx > 0);
}

export function BarycentricRasterMsaaLab() {
  const { reducedMotion } = useSlidePlayback();
  const [msaaMode, setMsaaMode] = useState<1 | 4>(4);
  const [perspectiveCorrect, setPerspectiveCorrect] = useState(true);
  const [topLeftRule, setTopLeftRule] = useState(true);
  const [slantZ, setSlantZ] = useState(6.0);

  // Two adjacent triangles sharing diagonal edge (2,1) -> (7,8) to test top-left fill rule!
  const triA = useMemo(
    () => ({ v0: [1, 8] as [number, number], v1: [2, 1] as [number, number], v2: [7, 8] as [number, number] }),
    []
  );
  const triB = useMemo(
    () => ({ v0: [7, 8] as [number, number], v1: [2, 1] as [number, number], v2: [8.5, 2] as [number, number] }),
    []
  );

  const testTri = (
    tri: { v0: [number, number]; v1: [number, number]; v2: [number, number] },
    px: number,
    py: number
  ) => {
    const e0 = edgeFn(tri.v1[0], tri.v1[1], tri.v2[0], tri.v2[1], px, py);
    const e1 = edgeFn(tri.v2[0], tri.v2[1], tri.v0[0], tri.v0[1], px, py);
    const e2 = edgeFn(tri.v0[0], tri.v0[1], tri.v1[0], tri.v1[1], px, py);
    const area = edgeFn(tri.v0[0], tri.v0[1], tri.v1[0], tri.v1[1], tri.v2[0], tri.v2[1]);
    const sign = area >= 0 ? 1 : -1;
    const ok0 = topLeftRule
      ? e0 * sign > 0 || (e0 === 0 && isTopLeft(tri.v1[0], tri.v1[1], tri.v2[0], tri.v2[1]))
      : e0 * sign >= 0;
    const ok1 = topLeftRule
      ? e1 * sign > 0 || (e1 === 0 && isTopLeft(tri.v2[0], tri.v2[1], tri.v0[0], tri.v0[1]))
      : e1 * sign >= 0;
    const ok2 = topLeftRule
      ? e2 * sign > 0 || (e2 === 0 && isTopLeft(tri.v0[0], tri.v0[1], tri.v1[0], tri.v1[1]))
      : e2 * sign >= 0;
    if (ok0 && ok1 && ok2 && Math.abs(area) > 1e-6) {
      return { inside: true, l0: e0 / area, l1: e1 / area, l2: e2 / area };
    }
    return { inside: false, l0: 0, l1: 0, l2: 0 };
  };

  const cells = useMemo(() => {
    const out: { x: number; y: number; covA: number; covB: number; doubleHit: boolean; samplesA: boolean[]; samplesB: boolean[] }[] = [];
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const offsets = msaaMode === 1 ? [[0.5, 0.5] as [number, number]] : RGSS_OFFSETS;
        const samplesA = offsets.map(([ox, oy]) => testTri(triA, x + ox, y + oy).inside);
        const samplesB = offsets.map(([ox, oy]) => testTri(triB, x + ox, y + oy).inside);
        const covA = samplesA.filter(Boolean).length / offsets.length;
        const covB = samplesB.filter(Boolean).length / offsets.length;
        const doubleHit = samplesA.some((v, i) => v && samplesB[i]);
        out.push({ x, y, covA, covB, doubleHit, samplesA, samplesB });
      }
    }
    return out;
  }, [msaaMode, topLeftRule, triA, triB]);

  const doubleCount = cells.filter((c) => c.doubleHit).length;

  // Perspective-correct vs affine UV checkerboard strip comparison
  const stripWidth = 240;
  const strips = useMemo(() => {
    const z0 = 1.0;
    const z1 = slantZ;
    const arr: { i: number; color: string }[] = [];
    const N = 48;
    for (let i = 0; i < N; i++) {
      const t = (i + 0.5) / N;
      const u = perspectiveCorrect
        ? (t / z1) / ((1 - t) / z0 + t / z1)
        : t;
      const stripe = Math.floor(u * 8) % 2 === 0;
      arr.push({ i, color: stripe ? 'var(--accent)' : 'var(--bg-elevated)' });
    }
    return arr;
  }, [perspectiveCorrect, slantZ]);

  const transStyle = reducedMotion ? 'none' : 'all 140ms ease';

  return (
    <CustomLab
      title="Edge-Function Rasterizer, Top-Left Rule & MSAA Lab"
      badge="Live Raster"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setMsaaMode(4);
            setPerspectiveCorrect(true);
            setTopLeftRule(true);
            setSlantZ(6.0);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2" style={{ gap: 14, alignItems: 'start' }}>
        {/* Left: 10x10 Pixel Grid with MSAA + Top-Left Rule */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            1. Shared-Edge Raster Grid (Blue = Tri A, Teal = Tri B)
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            <button type="button" className={`step-btn ${msaaMode === 1 ? 'active' : ''}`} onClick={() => setMsaaMode(1)}>
              1&times; Center
            </button>
            <button type="button" className={`step-btn ${msaaMode === 4 ? 'active' : ''}`} onClick={() => setMsaaMode(4)}>
              4&times; RGSS MSAA
            </button>
            <button type="button" className={`step-btn ${topLeftRule ? 'active' : ''}`} onClick={() => setTopLeftRule((v) => !v)}>
              Top-Left Rule: {topLeftRule ? 'ON' : 'OFF'}
            </button>
          </div>
          <svg
            viewBox="0 0 260 260"
            style={{ width: '100%', maxWidth: 270, height: 'auto', display: 'block', margin: '0 auto' }}
            role="img"
            aria-label="10x10 pixel grid showing rasterized adjacent triangles with MSAA sample coverage"
          >
            {cells.map((c) => {
              const px = 10 + c.x * 24;
              const py = 10 + c.y * 24;
              const fill = c.doubleHit
                ? 'var(--danger-soft)'
                : c.covA > 0 && c.covB > 0
                  ? 'var(--purple-soft)'
                  : c.covA > 0
                    ? `rgba(29, 78, 216, ${0.18 + c.covA * 0.55})`
                    : c.covB > 0
                      ? `rgba(15, 118, 110, ${0.18 + c.covB * 0.55})`
                      : 'var(--bg-subtle)';
              return (
                <g key={`${c.x}-${c.y}`}>
                  <rect
                    x={px}
                    y={py}
                    width="24"
                    height="24"
                    fill={fill}
                    stroke={c.doubleHit ? 'var(--danger)' : 'var(--border)'}
                    strokeWidth={c.doubleHit ? 1.4 : 0.7}
                    style={{ transition: transStyle }}
                  />
                  {msaaMode === 4 &&
                    RGSS_OFFSETS.map(([ox, oy], idx) => (
                      <circle
                        key={idx}
                        cx={px + ox * 24}
                        cy={py + oy * 24}
                        r="1.9"
                        fill={
                          c.samplesA[idx] && c.samplesB[idx]
                            ? 'var(--danger)'
                            : c.samplesA[idx]
                              ? 'var(--accent)'
                              : c.samplesB[idx]
                                ? 'var(--teal)'
                                : 'var(--border-strong)'
                        }
                      />
                    ))}
                </g>
              );
            })}
            {/* True triangle outlines */}
            <polygon points="34,202 58,34 178,202" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 2" />
            <polygon points="178,202 58,34 214,58" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="3 2" />
          </svg>
          <div className={`lab-banner ${doubleCount > 0 ? 'lab-banner--danger' : 'lab-banner--ok'}`} style={{ marginTop: 8, fontSize: 11.5 }}>
            <Grid3X3 size={13} style={{ display: 'inline', marginRight: 5 }} />
            {doubleCount > 0
              ? `OVERLAP! ${doubleCount} pixel(s) double-shaded on the shared edge (alpha blending will show bright seams!).`
              : 'Zero double-shaded samples! Every edge sample belongs strictly to ONE triangle.'}
          </div>
        </div>

        {/* Right: Perspective-Correct vs Affine Interpolation */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            2. Perspective-Correct vs. Affine UV Interpolation
          </div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            <button type="button" className={`step-btn ${perspectiveCorrect ? 'active' : ''}`} onClick={() => setPerspectiveCorrect(true)}>
              1/w Perspective-Correct
            </button>
            <button type="button" className={`step-btn ${!perspectiveCorrect ? 'active' : ''}`} onClick={() => setPerspectiveCorrect(false)}>
              Buggy Affine (PS1)
            </button>
          </div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
            <span>Far vertex depth ratio z₁ / z₀</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{slantZ.toFixed(1)}&times;</strong>
          </label>
          <input
            type="range"
            min={1}
            max={12}
            step={0.5}
            value={slantZ}
            onChange={(e) => setSlantZ(Number(e.target.value))}
            style={{ width: '100%', marginBottom: 12 }}
          />
          <svg
            viewBox={`0 0 ${stripWidth + 20} 86`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="1D checkerboard texture strip showing affine swimming versus perspective-correct foreshortening"
          >
            <rect x="10" y="12" width={stripWidth} height="48" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            {strips.map((s) => (
              <rect
                key={s.i}
                x={10 + (s.i / strips.length) * stripWidth}
                y="12"
                width={stripWidth / strips.length + 0.5}
                height="48"
                fill={s.color}
                style={{ transition: transStyle }}
              />
            ))}
            <text x="10" y="76" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">Near (z = 1.0)</text>
            <text x={10 + stripWidth} y="76" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Far (z = {slantZ.toFixed(1)})
            </text>
          </svg>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.5 }}>
            {perspectiveCorrect
              ? 'Interpolating u/w and 1/w linearly in screen space, then dividing (u/w)/(1/w), compresses distant stripes realistically toward the horizon.'
              : 'Linearly interpolating raw u in screen space (like PlayStation 1 hardware) produces uniform stripe widths regardless of depth — causing notorious texture warping!'}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
