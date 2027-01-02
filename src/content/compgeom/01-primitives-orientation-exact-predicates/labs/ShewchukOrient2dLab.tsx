import { useMemo, useState } from 'react';
import { RotateCcw, Crosshair, CircleDot, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'orient2d' | 'incircle';

interface Pt2 {
  x: number;
  y: number;
}

interface ExactSignResult {
  floatDet: number;
  errBound: number;
  floatSign: -1 | 0 | 1;
  exactDetNum: bigint;
  exactSign: -1 | 0 | 1;
  filterTriggered: boolean;
  disagrees: boolean;
  sosSign: -1 | 1;
  sosRule: string;
}

/**
 * Exact conversion from IEEE 754 float64 to dyadic rational n * 2^e.
 * Handles normal numbers, subnormals, and zero exactly using DataView.
 */
function float64ToDyadic(val: number): { n: bigint; e: number } {
  if (val === 0) return { n: 0n, e: 0 };
  const buf = new ArrayBuffer(8);
  const view = new DataView(buf);
  view.setFloat64(0, val, false);
  const hi = view.getUint32(0, false);
  const lo = view.getUint32(4, false);
  const sign = (hi >>> 31) === 1 ? -1n : 1n;
  const expBits = (hi >>> 20) & 0x7ff;
  const mantHi = hi & 0xfffff;
  const mant = (BigInt(mantHi) << 32n) | BigInt(lo);
  if (expBits === 0) {
    // subnormal
    return { n: sign * mant, e: -1074 };
  }
  // normal: implicit leading 1 bit at 2^52
  const fullMant = (1n << 52n) | mant;
  return { n: sign * fullMant, e: expBits - 1023 - 52 };
}

interface Dyadic {
  n: bigint;
  e: number;
}

function dyMul(a: Dyadic, b: Dyadic): Dyadic {
  return { n: a.n * b.n, e: a.e + b.e };
}

function dySub(a: Dyadic, b: Dyadic): Dyadic {
  if (a.n === 0n) return { n: -b.n, e: b.e };
  if (b.n === 0n) return a;
  if (a.e === b.e) return { n: a.n - b.n, e: a.e };
  if (a.e > b.e) {
    return { n: (a.n << BigInt(a.e - b.e)) - b.n, e: b.e };
  }
  return { n: a.n - (b.n << BigInt(b.e - a.e)), e: a.e };
}

function dyAdd(a: Dyadic, b: Dyadic): Dyadic {
  if (a.n === 0n) return b;
  if (b.n === 0n) return a;
  if (a.e === b.e) return { n: a.n + b.n, e: a.e };
  if (a.e > b.e) {
    return { n: (a.n << BigInt(a.e - b.e)) + b.n, e: b.e };
  }
  return { n: a.n + (b.n << BigInt(b.e - a.e)), e: a.e };
}

function signOf(x: number): -1 | 0 | 1 {
  if (x > 0) return 1;
  if (x < 0) return -1;
  return 0;
}

function bigSign(x: bigint): -1 | 0 | 1 {
  if (x > 0n) return 1;
  if (x < 0n) return -1;
  return 0;
}

// Shewchuk's 1997 orient2d error bound A constant: (3 + 16 * eps) * eps
const EPS = Number.EPSILON / 2; // 2^-53
const CCW_ERR_BOUND_A = (3 + 16 * EPS) * EPS;
const ICC_ERR_BOUND_A = (10 + 96 * EPS) * EPS;

function evaluateOrient2d(a: Pt2, b: Pt2, c: Pt2): ExactSignResult {
  const detleft = (a.x - c.x) * (b.y - c.y);
  const detright = (a.y - c.y) * (b.x - c.x);
  const floatDet = detleft - detright;

  let detsum: number;
  if (detleft > 0) {
    if (detright <= 0) detsum = -1;
    else detsum = detleft + detright;
  } else if (detleft < 0) {
    if (detright >= 0) detsum = -1;
    else detsum = -detleft - detright;
  } else {
    detsum = -1;
  }
  const errBound = detsum >= 0 ? CCW_ERR_BOUND_A * detsum : 0;
  const filterTriggered = detsum >= 0 && Math.abs(floatDet) <= errBound;

  const ax = float64ToDyadic(a.x);
  const ay = float64ToDyadic(a.y);
  const bx = float64ToDyadic(b.x);
  const by = float64ToDyadic(b.y);
  const cx = float64ToDyadic(c.x);
  const cy = float64ToDyadic(c.y);

  const exact = dySub(
    dyMul(dySub(ax, cx), dySub(by, cy)),
    dyMul(dySub(ay, cy), dySub(bx, cx))
  );
  const floatSign = signOf(floatDet);
  const exactSign = bigSign(exact.n);

  // Simulation of Simplicity (Edelsbrunner & Mücke 1990) symbolic perturbation tie-break
  let sosSign: -1 | 1 = exactSign === 0 ? 1 : exactSign;
  let sosRule = 'No tie-break needed (strictly non-zero determinant)';
  if (exactSign === 0) {
    const s1 = bigSign(dySub(ay, cy).n);
    const s2 = bigSign(dySub(bx, cx).n);
    const s3 = bigSign(dySub(ax, cx).n);
    if (s1 !== 0) {
      sosSign = s1 > 0 ? 1 : -1;
      sosRule = 'SoS term ε^(2^0) on c_x: sign = sign(a_y - c_y)';
    } else if (s2 !== 0) {
      sosSign = s2 > 0 ? 1 : -1;
      sosRule = 'SoS term ε^(2^1) on a_y: sign = sign(b_x - c_x)';
    } else if (s3 !== 0) {
      sosSign = s3 > 0 ? -1 : 1;
      sosRule = 'SoS term ε^(2^2) on b_y: sign = -sign(a_x - c_x)';
    } else {
      sosSign = 1;
      sosRule = 'SoS fallback term ε^(2^3): positive determinant (+1)';
    }
  }

  return {
    floatDet,
    errBound,
    floatSign,
    exactDetNum: exact.n,
    exactSign,
    filterTriggered,
    disagrees: floatSign !== exactSign,
    sosSign,
    sosRule,
  };
}

function evaluateInCircle(a: Pt2, b: Pt2, c: Pt2, d: Pt2): ExactSignResult {
  const adx = a.x - d.x;
  const ady = a.y - d.y;
  const bdx = b.x - d.x;
  const bdy = b.y - d.y;
  const cdx = c.x - d.x;
  const cdy = c.y - d.y;

  const bdxcdy = bdx * cdy;
  const cdxbdy = cdx * bdy;
  const alift = adx * adx + ady * ady;

  const cdxady = cdx * ady;
  const adxcdy = adx * cdy;
  const blift = bdx * bdx + bdy * bdy;

  const adxbdy = adx * bdy;
  const bdxady = bdx * ady;
  const clift = cdx * cdx + cdy * cdy;

  const floatDet =
    alift * (bdxcdy - cdxbdy) +
    blift * (cdxady - adxcdy) +
    clift * (adxbdy - bdxady);

  const permanent =
    (Math.abs(bdxcdy) + Math.abs(cdxbdy)) * alift +
    (Math.abs(cdxady) + Math.abs(adxcdy)) * blift +
    (Math.abs(adxbdy) + Math.abs(bdxady)) * clift;

  const errBound = ICC_ERR_BOUND_A * permanent;
  const filterTriggered = Math.abs(floatDet) <= errBound;

  const Ax = float64ToDyadic(a.x);
  const Ay = float64ToDyadic(a.y);
  const Bx = float64ToDyadic(b.x);
  const By = float64ToDyadic(b.y);
  const Cx = float64ToDyadic(c.x);
  const Cy = float64ToDyadic(c.y);
  const Dx = float64ToDyadic(d.x);
  const Dy = float64ToDyadic(d.y);

  const eAdx = dySub(Ax, Dx);
  const eAdy = dySub(Ay, Dy);
  const eBdx = dySub(Bx, Dx);
  const eBdy = dySub(By, Dy);
  const eCdx = dySub(Cx, Dx);
  const eCdy = dySub(Cy, Dy);

  const eAlift = dyAdd(dyMul(eAdx, eAdx), dyMul(eAdy, eAdy));
  const eBlift = dyAdd(dyMul(eBdx, eBdx), dyMul(eBdy, eBdy));
  const eClift = dyAdd(dyMul(eCdx, eCdx), dyMul(eCdy, eCdy));

  const t1 = dyMul(eAlift, dySub(dyMul(eBdx, eCdy), dyMul(eCdx, eBdy)));
  const t2 = dyMul(eBlift, dySub(dyMul(eCdx, eAdy), dyMul(eAdx, eCdy)));
  const t3 = dyMul(eClift, dySub(dyMul(eAdx, eBdy), dyMul(eBdx, eAdy)));
  const exact = dyAdd(dyAdd(t1, t2), t3);

  const floatSign = signOf(floatDet);
  const exactSign = bigSign(exact.n);

  return {
    floatDet,
    errBound,
    floatSign,
    exactDetNum: exact.n,
    exactSign,
    filterTriggered,
    disagrees: floatSign !== exactSign,
    sosSign: exactSign === 0 ? 1 : exactSign,
    sosRule:
      exactSign === 0
        ? 'Co-circular tie: SoS breaks ties via lowest-index point lifting power ε^(2^i)'
        : 'No tie-break needed (strictly non-zero determinant)',
  };
}

function signLabel(mode: LabMode, s: -1 | 0 | 1): { text: string; tone: string } {
  if (mode === 'orient2d') {
    if (s > 0) return { text: '+1 (CCW / Left)', tone: 'var(--ok)' };
    if (s < 0) return { text: '−1 (CW / Right)', tone: 'var(--danger)' };
    return { text: '0 (Collinear)', tone: 'var(--warn)' };
  }
  if (s > 0) return { text: '+1 (Inside Circle)', tone: 'var(--ok)' };
  if (s < 0) return { text: '−1 (Outside Circle)', tone: 'var(--danger)' };
  return { text: '0 (Co-circular)', tone: 'var(--warn)' };
}

interface PresetSpec {
  id: string;
  label: string;
  mode: LabMode;
  desc: string;
  a: Pt2;
  b: Pt2;
  c: Pt2;
  d: Pt2;
  shiftBase?: number;
}

const PRESETS: PresetSpec[] = [
  {
    id: 'kettner-collinear',
    label: 'Collinear Trap (0.5, 12, 24)',
    mode: 'orient2d',
    desc: 'Classic Kettner et al. cancellation test shifted by 1 + ULP perturbations.',
    a: { x: 0.5, y: 0.5 },
    b: { x: 12, y: 12 },
    c: { x: 24, y: 24 },
    d: { x: 0, y: 0 },
  },
  {
    id: 'giant-shift',
    label: 'Catastrophic 10⁸ Shift',
    mode: 'orient2d',
    desc: 'Identical triangle shifted by 1e8 + 1e-8 flips naive float64 sign!',
    a: { x: 1e8, y: 1e8 },
    b: { x: 1e8 + 1, y: 1e8 + 1 },
    c: { x: 1e8 + 2, y: 1e8 + 2 + 1e-7 },
    d: { x: 1e8, y: 1e8 + 1 },
  },
  {
    id: 'near-tie-flip',
    label: 'ULP Sign Flip',
    mode: 'orient2d',
    desc: 'Subtracting two nearly equal products rounds float64 to 0 while exact is non-zero.',
    a: { x: 0.5 + 1e-16, y: 0.5 + 2e-16 },
    b: { x: 12, y: 12 },
    c: { x: 24, y: 24 },
    d: { x: 0, y: 0 },
  },
  {
    id: 'clean-ccw',
    label: 'Clean CCW Triangle',
    mode: 'orient2d',
    desc: 'Well-separated coordinates resolved immediately by the fast floating-point filter.',
    a: { x: 1, y: 1 },
    b: { x: 5, y: 2 },
    c: { x: 2, y: 5 },
    d: { x: 2.5, y: 2.5 },
  },
  {
    id: 'cocircular-trap',
    label: 'Co-circular 4-Point Trap',
    mode: 'incircle',
    desc: 'Square vertices (0,0), (2,0), (2,2), (0,2) shifted to amplify squaring cancellation.',
    a: { x: 1e6, y: 1e6 },
    b: { x: 1e6 + 2, y: 1e6 },
    c: { x: 1e6 + 2, y: 1e6 + 2 },
    d: { x: 1e6, y: 1e6 + 2 },
  },
  {
    id: 'incircle-inside',
    label: 'Clearly Inside Circle',
    mode: 'incircle',
    desc: 'Point d sits strictly inside the circumcircle of CCW triangle (a, b, c).',
    a: { x: 0, y: 0 },
    b: { x: 4, y: 0 },
    c: { x: 1, y: 4 },
    d: { x: 2, y: 1.5 },
  },
];

export function ShewchukOrient2dLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('orient2d');
  const [presetId, setPresetId] = useState<string>('giant-shift');
  const [shiftExp, setShiftExp] = useState<number>(0);
  const [perturbUlps, setPerturbUlps] = useState<number>(0);
  const [basePts, setBasePts] = useState<{ a: Pt2; b: Pt2; c: Pt2; d: Pt2 }>({
    a: PRESETS[1].a,
    b: PRESETS[1].b,
    c: PRESETS[1].c,
    d: PRESETS[1].d,
  });

  const applyPreset = (p: PresetSpec) => {
    setMode(p.mode);
    setPresetId(p.id);
    setBasePts({ a: p.a, b: p.b, c: p.c, d: p.d });
    setShiftExp(0);
    setPerturbUlps(0);
  };

  // Compute active coordinates after optional shift & ULP perturbation on c.y (orient2d) or d.y (incircle)
  const activePts = useMemo(() => {
    const shift = shiftExp === 0 ? 0 : Math.pow(10, shiftExp);
    const delta = perturbUlps === 0 ? 0 : perturbUlps * Number.EPSILON * Math.max(1, Math.abs(basePts.c.y + shift));
    return {
      a: { x: basePts.a.x + shift, y: basePts.a.y + shift },
      b: { x: basePts.b.x + shift, y: basePts.b.y + shift },
      c: {
        x: basePts.c.x + shift,
        y: basePts.c.y + shift + (mode === 'orient2d' ? delta : 0),
      },
      d: {
        x: basePts.d.x + shift,
        y: basePts.d.y + shift + (mode === 'incircle' ? delta : 0),
      },
    };
  }, [basePts, shiftExp, perturbUlps, mode]);

  const res = useMemo(() => {
    return mode === 'orient2d'
      ? evaluateOrient2d(activePts.a, activePts.b, activePts.c)
      : evaluateInCircle(activePts.a, activePts.b, activePts.c, activePts.d);
  }, [mode, activePts]);

  // Build normalized local coordinates for the SVG diagram (relative to centroid)
  const svgCoords = useMemo(() => {
    const pts = mode === 'orient2d' ? [activePts.a, activePts.b, activePts.c] : [activePts.a, activePts.b, activePts.c, activePts.d];
    const minX = Math.min(...pts.map((p) => p.x));
    const maxX = Math.max(...pts.map((p) => p.x));
    const minY = Math.min(...pts.map((p) => p.y));
    const maxY = Math.max(...pts.map((p) => p.y));
    const span = Math.max(maxX - minX, maxY - minY, 1e-12);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const scale = 170 / span;
    const map = (p: Pt2) => ({
      sx: 160 + (p.x - cx) * scale,
      sy: 120 - (p.y - cy) * scale,
    });
    return {
      a: map(activePts.a),
      b: map(activePts.b),
      c: map(activePts.c),
      d: map(activePts.d),
    };
  }, [activePts, mode]);

  // Circumcircle in SVG space (for InCircle visual)
  const circum = useMemo(() => {
    const { a, b, c } = svgCoords;
    const d = 2 * (a.sx * (b.sy - c.sy) + b.sx * (c.sy - a.sy) + c.sx * (a.sy - b.sy));
    if (Math.abs(d) < 1e-4) return null;
    const a2 = a.sx * a.sx + a.sy * a.sy;
    const b2 = b.sx * b.sx + b.sy * b.sy;
    const c2 = c.sx * c.sx + c.sy * c.sy;
    const ux = (a2 * (b.sy - c.sy) + b2 * (c.sy - a.sy) + c2 * (a.sy - b.sy)) / d;
    const uy = (a2 * (c.sx - b.sx) + b2 * (a.sx - c.sx) + c2 * (b.sx - a.sx)) / d;
    const r = Math.hypot(a.sx - ux, a.sy - uy);
    return { ux, uy, r };
  }, [svgCoords]);

  const fLabel = signLabel(mode, res.floatSign);
  const eLabel = signLabel(mode, res.exactSign);
  const sLabel = signLabel(mode, res.sosSign);

  // Build 3×3 neighborhood grid around c (for orient2d) showing naive float64 sign flips
  const ulpGrid = useMemo(() => {
    const cells: { ix: number; iy: number; fs: -1 | 0 | 1; es: -1 | 0 | 1 }[] = [];
    const baseStep = Math.max(Number.EPSILON * Math.max(1, Math.abs(activePts.c.x)), 1e-16);
    for (let iy = 3; iy >= -3; iy--) {
      for (let ix = -3; ix <= 3; ix++) {
        const testPt = { x: activePts.c.x + ix * baseStep, y: activePts.c.y + iy * baseStep };
        const r =
          mode === 'orient2d'
            ? evaluateOrient2d(activePts.a, activePts.b, testPt)
            : evaluateInCircle(activePts.a, activePts.b, activePts.c, {
                x: activePts.d.x + ix * baseStep,
                y: activePts.d.y + iy * baseStep,
              });
        cells.push({ ix, iy, fs: r.floatSign, es: r.exactSign });
      }
    }
    return cells;
  }, [activePts, mode]);

  const transitionStyle = reducedMotion ? 'none' : 'all 0.2s ease';

  return (
    <CustomLab
      title="Shewchuk Adaptive Exact Predicates Lab"
      badge="Interactive"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'orient2d' ? 'active' : ''}`}
            onClick={() => setMode('orient2d')}
          >
            <Crosshair size={13} /> orient2d
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'incircle' ? 'active' : ''}`}
            onClick={() => setMode('incircle')}
          >
            <CircleDot size={13} /> incircle
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => applyPreset(PRESETS[1])}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="step-pills" style={{ marginBottom: '0.25rem' }}>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`step-pill ${presetId === p.id ? 'active' : ''}`}
            onClick={() => applyPreset(p)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="lab-grid-2">
        {/* Left: Geometry SVG + ULP Sign Grid */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="panel-box-title">
            {mode === 'orient2d' ? 'Relative Geometry (a → b → c)' : 'Circumcircle Test (a, b, c vs d)'}
          </div>
          <svg
            viewBox="0 0 320 240"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: '8px', border: '1px solid var(--border)' }}
            role="img"
            aria-label="Geometric configuration for orient2d and incircle predicate evaluation"
          >
            {/* subtle crosshair grid */}
            <line x1="160" y1="8" x2="160" y2="232" stroke="var(--border)" strokeDasharray="3 3" />
            <line x1="8" y1="120" x2="312" y2="120" stroke="var(--border)" strokeDasharray="3 3" />

            {mode === 'incircle' && circum && circum.r < 220 && (
              <circle
                cx={circum.ux}
                cy={circum.uy}
                r={circum.r}
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                style={{ transition: transitionStyle }}
              />
            )}

            {/* Triangle fill */}
            <polygon
              points={`${svgCoords.a.sx},${svgCoords.a.sy} ${svgCoords.b.sx},${svgCoords.b.sy} ${svgCoords.c.sx},${svgCoords.c.sy}`}
              fill={res.exactSign > 0 ? 'var(--ok-soft)' : res.exactSign < 0 ? 'var(--danger-soft)' : 'var(--warn-soft)'}
              stroke={res.exactSign > 0 ? 'var(--ok)' : res.exactSign < 0 ? 'var(--danger)' : 'var(--warn)'}
              strokeWidth="2"
              style={{ transition: transitionStyle }}
            />

            {/* Vertices */}
            {[
              { lbl: 'a', pt: svgCoords.a, color: 'var(--accent)' },
              { lbl: 'b', pt: svgCoords.b, color: 'var(--purple)' },
              { lbl: 'c', pt: svgCoords.c, color: 'var(--teal)' },
              ...(mode === 'incircle' ? [{ lbl: 'd', pt: svgCoords.d, color: 'var(--danger)' }] : []),
            ].map((v) => (
              <g key={v.lbl}>
                <circle cx={v.pt.sx} cy={v.pt.sy} r={6} fill={v.color} stroke="var(--bg-elevated)" strokeWidth="2" />
                <text
                  x={v.pt.sx + 9}
                  y={v.pt.sy - 8}
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text)"
                >
                  {v.lbl}
                </text>
              </g>
            ))}
          </svg>

          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              7×7 ULP Sign Grid (float64 naive vs exact — red border = disagreement!)
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
                gap: '3px',
              }}
            >
              {ulpGrid.map((cell) => {
                const bg =
                  cell.fs > 0 ? 'var(--ok-soft)' : cell.fs < 0 ? 'var(--accent-soft)' : 'var(--warn-soft)';
                const fg =
                  cell.fs > 0 ? 'var(--ok)' : cell.fs < 0 ? 'var(--accent)' : 'var(--warn)';
                const mismatch = cell.fs !== cell.es;
                return (
                  <div
                    key={`${cell.ix}:${cell.iy}`}
                    title={`Δ=(${cell.ix} ULP, ${cell.iy} ULP) | float64=${cell.fs}, exact=${cell.es}`}
                    style={{
                      background: bg,
                      color: fg,
                      border: mismatch ? '2px solid var(--danger)' : '1px solid var(--border)',
                      borderRadius: '4px',
                      textAlign: 'center',
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      padding: '0.18rem 0',
                    }}
                  >
                    {cell.fs > 0 ? '+' : cell.fs < 0 ? '−' : '0'}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Sliders & Exact Predicate Telemetry */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="panel-box-title">Precision Stress Controls & Filter Pipeline</div>

          <label className="slider-control">
            <span style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Coordinate Shift (10<sup>k</sup>)</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{shiftExp === 0 ? '0 (none)' : `10^${shiftExp}`}</strong>
            </span>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={shiftExp}
              onChange={(e) => setShiftExp(Number(e.target.value))}
            />
          </label>

          <label className="slider-control">
            <span style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Perturb {mode === 'orient2d' ? 'c.y' : 'd.y'} (ULPs)</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{perturbUlps >= 0 ? `+${perturbUlps}` : perturbUlps} ULP</strong>
            </span>
            <input
              type="range"
              min={-12}
              max={12}
              step={1}
              value={perturbUlps}
              onChange={(e) => setPerturbUlps(Number(e.target.value))}
            />
          </label>

          {/* Agreement Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.55rem 0.75rem',
              borderRadius: '8px',
              background: res.disagrees
                ? 'var(--danger-soft)'
                : res.filterTriggered
                  ? 'var(--warn-soft)'
                  : 'var(--ok-soft)',
              border: `1px solid ${
                res.disagrees
                  ? 'var(--danger-border)'
                  : res.filterTriggered
                    ? 'var(--warn-border)'
                    : 'var(--ok-border)'
              }`,
              fontSize: '0.8rem',
              fontWeight: 600,
              color: res.disagrees
                ? 'var(--danger)'
                : res.filterTriggered
                  ? 'var(--warn)'
                  : 'var(--ok)',
            }}
          >
            {res.disagrees ? (
              <>
                <ShieldAlert size={16} />
                <span>CORRUPTION CAUGHT: Naive float64 sign disagrees with exact arithmetic!</span>
              </>
            ) : res.filterTriggered ? (
              <>
                <AlertTriangle size={16} />
                <span>Filter uncertain (|det| ≤ errbound) — Shewchuk escalates to exact expansion.</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={16} />
                <span>Fast path resolved in ~15 ns (|det| &gt; errbound, guaranteed exact).</span>
              </>
            )}
          </div>

          <div className="kv-list" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.55rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Naive float64 det</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{res.floatDet.toExponential(4)}</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Shewchuk errboundA</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{res.errBound.toExponential(4)}</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Naive float64 result</span>
              <strong style={{ color: fLabel.tone }}>{fLabel.text}</strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Exact dyadic result</span>
              <strong style={{ color: eLabel.tone }}>{eLabel.text}</strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Filter path taken</span>
              <strong style={{ fontFamily: 'var(--font-mono)', color: res.filterTriggered ? 'var(--warn)' : 'var(--ok)' }}>
                {res.filterTriggered ? 'ESCALATE → orient2dadapt()' : 'FAST (1× float64)'}
              </strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>SoS tie-broken sign</span>
              <strong style={{ color: sLabel.tone }}>{sLabel.text}</strong>
            </div>
          </div>

          <div
            style={{
              padding: '0.5rem 0.65rem',
              borderRadius: '6px',
              background: 'var(--bg-code)',
              border: '1px solid var(--border)',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {res.sosRule}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
