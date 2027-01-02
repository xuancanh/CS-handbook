import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Compass, Layers, ArrowRightLeft } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Vec3 = [number, number, number];
type Mat3 = [Vec3, Vec3, Vec3];
type Mat4 = [
  [number, number, number, number],
  [number, number, number, number],
  [number, number, number, number],
  [number, number, number, number],
];

const deg2rad = (d: number) => (d * Math.PI) / 180;
const fmt = (v: number, digits = 3) => (Math.abs(v) < 5e-4 ? (0).toFixed(digits) : v.toFixed(digits));

function rotZ(theta: number): Mat3 {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1],
  ];
}

function makeT(R: Mat3, p: Vec3): Mat4 {
  return [
    [R[0][0], R[0][1], R[0][2], p[0]],
    [R[1][0], R[1][1], R[1][2], p[1]],
    [R[2][0], R[2][1], R[2][2], p[2]],
    [0, 0, 0, 1],
  ];
}

function mat4Mul(A: Mat4, B: Mat4): Mat4 {
  const out: Mat4 = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 1],
  ];
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += A[i][k] * B[k][j];
      out[i][j] = s;
    }
  }
  return out;
}

function mat4Point(T: Mat4, p: Vec3): Vec3 {
  return [
    T[0][0] * p[0] + T[0][1] * p[1] + T[0][2] * p[2] + T[0][3],
    T[1][0] * p[0] + T[1][1] * p[1] + T[1][2] * p[2] + T[1][3],
    T[2][0] * p[0] + T[2][1] * p[1] + T[2][2] * p[2] + T[2][3],
  ];
}

function mat3T(R: Mat3): Mat3 {
  return [
    [R[0][0], R[1][0], R[2][0]],
    [R[0][1], R[1][1], R[2][1]],
    [R[0][2], R[1][2], R[2][2]],
  ];
}

function mat3Vec(R: Mat3, v: Vec3): Vec3 {
  return [
    R[0][0] * v[0] + R[0][1] * v[1] + R[0][2] * v[2],
    R[1][0] * v[0] + R[1][1] * v[1] + R[1][2] * v[2],
    R[2][0] * v[0] + R[2][1] * v[1] + R[2][2] * v[2],
  ];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function extractR(T: Mat4): Mat3 {
  return [
    [T[0][0], T[0][1], T[0][2]],
    [T[1][0], T[1][1], T[1][2]],
    [T[2][0], T[2][1], T[2][2]],
  ];
}

function extractP(T: Mat4): Vec3 {
  return [T[0][3], T[1][3], T[2][3]];
}

function invT(T: Mat4): Mat4 {
  const R = extractR(T);
  const Rt = mat3T(R);
  const p = extractP(T);
  const np = mat3Vec(Rt, [-p[0], -p[1], -p[2]]);
  return makeT(Rt, np);
}

/** Map spatial twist V = [omega_z, v_x, v_y] (planar subset of se(3)) via Ad_T */
function adjointPlanarTwist(T: Mat4, omegaZ: number, vx: number, vy: number): [number, number, number] {
  const R = extractR(T);
  const p = extractP(T);
  const w: Vec3 = [0, 0, omegaZ];
  const v: Vec3 = [vx, vy, 0];
  const Rw = mat3Vec(R, w);
  const Rv = mat3Vec(R, v);
  const pCrossRw = cross(p, Rw);
  return [Rw[2], Rv[0] + pCrossRw[0], Rv[1] + pCrossRw[1]];
}

interface Preset {
  label: string;
  baseX: number;
  baseY: number;
  baseYaw: number;
  camX: number;
  camY: number;
  camYaw: number;
  obsX: number;
  obsY: number;
  omegaZ: number;
  vx: number;
  vy: number;
  description: string;
}

const PRESETS: Preset[] = [
  {
    label: 'Warehouse AMR',
    baseX: 1.4,
    baseY: 0.8,
    baseYaw: 35,
    camX: 0.9,
    camY: 0.0,
    camYaw: -20,
    obsX: 1.8,
    obsY: 0.5,
    omegaZ: 0.6,
    vx: 1.0,
    vy: 0.0,
    description: 'Forward-mounted LiDAR detects a pallet; Ad_T maps base velocity into world frame.',
  },
  {
    label: 'Pure Spin-in-Place',
    baseX: 2.0,
    baseY: 1.0,
    baseYaw: 90,
    camX: 0.6,
    camY: 0.4,
    camYaw: 0,
    obsX: 1.0,
    obsY: 0.0,
    omegaZ: 1.0,
    vx: 0.0,
    vy: 0.0,
    description: 'Zero linear body velocity still produces large world-frame linear velocity via p × (Rω).',
  },
  {
    label: 'Small-Angle (SO(2)→so(2))',
    baseX: 0.2,
    baseY: 0.1,
    baseYaw: 4,
    camX: 0.5,
    camY: 0.0,
    camYaw: 0,
    obsX: 1.5,
    obsY: -0.3,
    omegaZ: 0.2,
    vx: 0.5,
    vy: 0.1,
    description: 'Near identity, exp([θ]×) ≈ I + [θ]× and TF2 yaw drift is nearly linear.',
  },
];

export function Se3TwistFrameTreeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [baseX, setBaseX] = useState(1.4);
  const [baseY, setBaseY] = useState(0.8);
  const [baseYaw, setBaseYaw] = useState(35);
  const [camX, setCamX] = useState(0.9);
  const [camY, setCamY] = useState(0.0);
  const [camYaw, setCamYaw] = useState(-20);
  const [obsX, setObsX] = useState(1.8);
  const [obsY, setObsY] = useState(0.5);
  const [omegaZ, setOmegaZ] = useState(0.6);
  const [vx, setVx] = useState(1.0);
  const [vy, setVy] = useState(0.0);
  const [showAdjoint, setShowAdjoint] = useState(true);
  const [pulsePhase, setPulsePhase] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setPulsePhase((p) => (p + 1) % 100);
    }, 60);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const applyPreset = (p: Preset) => {
    setBaseX(p.baseX);
    setBaseY(p.baseY);
    setBaseYaw(p.baseYaw);
    setCamX(p.camX);
    setCamY(p.camY);
    setCamYaw(p.camYaw);
    setObsX(p.obsX);
    setObsY(p.obsY);
    setOmegaZ(p.omegaZ);
    setVx(p.vx);
    setVy(p.vy);
  };

  const reset = () => applyPreset(PRESETS[0]);

  const calc = useMemo(() => {
    const T_wb = makeT(rotZ(deg2rad(baseYaw)), [baseX, baseY, 0]);
    const T_bc = makeT(rotZ(deg2rad(camYaw)), [camX, camY, 0]);
    const T_wc = mat4Mul(T_wb, T_bc);
    const T_cw = invT(T_wc);

    const p_c: Vec3 = [obsX, obsY, 0];
    const p_b = mat4Point(T_bc, p_c);
    const p_w = mat4Point(T_wc, p_c);
    const p_c_roundtrip = mat4Point(T_cw, p_w);

    const V_s = adjointPlanarTwist(T_wb, omegaZ, vx, vy);
    const R_wb = extractR(T_wb);
    const rv = mat3Vec(R_wb, [vx, vy, 0]);
    const pCrossW = cross([baseX, baseY, 0], [0, 0, omegaZ]);

    const theta = deg2rad(baseYaw);
    const qw = Math.cos(theta / 2);
    const qz = Math.sin(theta / 2);
    const smallAngleErr = Math.abs(Math.sin(theta) - theta) + Math.abs(Math.cos(theta) - 1);

    return {
      T_wb,
      T_bc,
      T_wc,
      p_c,
      p_b,
      p_w,
      p_c_roundtrip,
      V_s,
      rv,
      pCrossW,
      qw,
      qz,
      smallAngleErr,
    };
  }, [baseX, baseY, baseYaw, camX, camY, camYaw, obsX, obsY, omegaZ, vx, vy]);

  // SVG world coordinate mapping: world [-1, 5.5] x [-1.2, 4.0]
  const W = 560;
  const H = 310;
  const scale = 68;
  const ox = 95;
  const oy = 240;
  const toSvg = (x: number, y: number): [number, number] => [ox + x * scale, oy - y * scale];

  const drawAxes = (T: Mat4, label: string, colorX: string, colorY: string, accent: string, len = 0.65) => {
    const o = extractP(T);
    const px = mat4Point(T, [len, 0, 0]);
    const py = mat4Point(T, [0, len, 0]);
    const [sx, sy] = toSvg(o[0], o[1]);
    const [xx, xy] = toSvg(px[0], px[1]);
    const [yx, yy] = toSvg(py[0], py[1]);
    return (
      <g>
        <line x1={sx} y1={sy} x2={xx} y2={xy} stroke={colorX} strokeWidth={2.6} strokeLinecap="round" />
        <circle cx={xx} cy={xy} r={3} fill={colorX} />
        <line x1={sx} y1={sy} x2={yx} y2={yy} stroke={colorY} strokeWidth={2.2} strokeDasharray="3 2" strokeLinecap="round" />
        <circle cx={yx} cy={yy} r={2.5} fill={colorY} />
        <circle cx={sx} cy={sy} r={5} fill="var(--bg)" stroke={accent} strokeWidth={2.2} />
        <text x={sx - 6} y={sy + 16} fontSize={11} fontWeight={700} fill={accent} fontFamily="var(--font-mono)">
          {label}
        </text>
      </g>
    );
  };

  const [w0x, w0y] = toSvg(0, 0);
  const [bx, by] = toSvg(baseX, baseY);
  const [cx, cy] = toSvg(calc.T_wc[0][3], calc.T_wc[1][3]);
  const [pxS, pyS] = toSvg(calc.p_w[0], calc.p_w[1]);

  const vEndScale = 0.45;
  const [vsx, vsy] = toSvg(baseX + calc.rv[0] * vEndScale, baseY + calc.rv[1] * vEndScale);
  const [vsTotX, vsTotY] = toSvg(
    baseX + (calc.rv[0] + calc.pCrossW[0]) * vEndScale,
    baseY + (calc.rv[1] + calc.pCrossW[1]) * vEndScale
  );

  const pulseR = reducedMotion ? 8 : 7 + 3.5 * Math.sin((pulsePhase / 100) * Math.PI * 2);

  return (
    <CustomLab
      title="TF2 Frame Tree, SE(3) Composition & Adjoint Twist Explorer"
      badge="Interactive SE(3) Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${showAdjoint ? 'active' : ''}`}
            onClick={() => setShowAdjoint((v) => !v)}
          >
            <ArrowRightLeft size={13} /> Adjoint Vector
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {PRESETS.map((p) => (
            <button key={p.label} type="button" className="step-pill" onClick={() => applyPreset(p)}>
              {p.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 1fr)', gap: '0.85rem' }}>
          {/* Visual Canvas */}
          <div className="panel-box" style={{ padding: '0.6rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Compass size={13} /> World Frame {'{W}'} → Base {'{B}'} → Camera {'{C}'} → Obstacle p
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              <defs>
                <pattern id="se3Grid" width={scale * 0.5} height={scale * 0.5} patternUnits="userSpaceOnUse">
                  <path d={`M ${scale * 0.5} 0 L 0 0 0 ${scale * 0.5}`} fill="none" stroke="var(--border)" strokeWidth="0.7" />
                </pattern>
              </defs>
              <rect x={0} y={0} width={W} height={H} rx={8} fill="url(#se3Grid)" stroke="var(--border)" />

              {/* TF tree links */}
              <line x1={w0x} y1={w0y} x2={bx} y2={by} stroke="var(--accent)" strokeWidth={1.6} strokeDasharray="5 4" opacity={0.75} />
              <line x1={bx} y1={by} x2={cx} y2={cy} stroke="var(--purple)" strokeWidth={1.6} strokeDasharray="5 4" opacity={0.8} />
              <line x1={cx} y1={cy} x2={pxS} y2={pyS} stroke="var(--teal)" strokeWidth={1.8} opacity={0.85} />

              {/* Direct world ray */}
              <line x1={w0x} y1={w0y} x2={pxS} y2={pyS} stroke="var(--warn)" strokeWidth={1.3} strokeDasharray="2 3" opacity={0.7} />

              {/* Adjoint twist arrows */}
              {showAdjoint && (
                <g>
                  <line x1={bx} y1={by} x2={vsx} y2={vsy} stroke="var(--ok)" strokeWidth={2.5} />
                  <circle cx={vsx} cy={vsy} r={3.5} fill="var(--ok)" />
                  <line x1={vsx} y1={vsy} x2={vsTotX} y2={vsTotY} stroke="var(--danger)" strokeWidth={2.2} strokeDasharray="4 2" />
                  <circle cx={vsTotX} cy={vsTotY} r={4} fill="var(--danger)" />
                  <text x={vsTotX + 8} y={vsTotY - 4} fontSize={10} fontWeight={700} fill="var(--danger)" fontFamily="var(--font-mono)">
                    v_s = Rv + p×Rω
                  </text>
                </g>
              )}

              {/* Frames */}
              {drawAxes(makeT([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0, 0, 0]), '{W}', 'var(--text-muted)', 'var(--text-faint)', 'var(--text)')}
              {drawAxes(calc.T_wb, '{B}', 'var(--accent)', 'var(--ok)', 'var(--accent)')}
              {drawAxes(calc.T_wc, '{C}', 'var(--purple)', 'var(--teal)', 'var(--purple)', 0.5)}

              {/* Obstacle */}
              <circle cx={pxS} cy={pyS} r={pulseR} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth={1.8} opacity={0.75} />
              <circle cx={pxS} cy={pyS} r={4.5} fill="var(--warn)" />
              <text x={pxS + 10} y={pyS + 4} fontSize={11} fontWeight={700} fill="var(--warn)" fontFamily="var(--font-mono)">
                p_w=({fmt(calc.p_w[0], 2)}, {fmt(calc.p_w[1], 2)})
              </text>

              {/* Legend */}
              <rect x={12} y={10} width={226} height={46} rx={6} fill="var(--bg)" stroke="var(--border)" opacity={0.92} />
              <text x={22} y={28} fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                T_wc = T_wb · T_bc  (solid = x, dash = y)
              </text>
              <text x={22} y={45} fontSize={10} fill="var(--ok)" fontFamily="var(--font-mono)">
                Green: R·v_b   Red: + p × (R·ω_b)
              </text>
            </svg>
          </div>

          {/* Controls */}
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Layers size={13} /> Frame Transforms &amp; Body Twist
            </div>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Base T_wb position (x, y) &amp; yaw</span>
                <strong className="mono">({fmt(baseX, 1)}, {fmt(baseY, 1)}) m, {baseYaw}°</strong>
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.35rem' }}>
                <input type="range" min={-0.5} max={3.5} step={0.1} value={baseX} onChange={(e) => setBaseX(Number(e.target.value))} />
                <input type="range" min={-0.5} max={2.5} step={0.1} value={baseY} onChange={(e) => setBaseY(Number(e.target.value))} />
                <input type="range" min={-180} max={180} step={1} value={baseYaw} onChange={(e) => setBaseYaw(Number(e.target.value))} />
              </div>
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Camera T_bc offset (x, y) &amp; yaw</span>
                <strong className="mono">({fmt(camX, 1)}, {fmt(camY, 1)}) m, {camYaw}°</strong>
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.35rem' }}>
                <input type="range" min={-0.6} max={1.5} step={0.1} value={camX} onChange={(e) => setCamX(Number(e.target.value))} />
                <input type="range" min={-0.8} max={0.8} step={0.1} value={camY} onChange={(e) => setCamY(Number(e.target.value))} />
                <input type="range" min={-90} max={90} step={1} value={camYaw} onChange={(e) => setCamYaw(Number(e.target.value))} />
              </div>
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Obstacle in Camera p_c (x, y)</span>
                <strong className="mono">({fmt(obsX, 1)}, {fmt(obsY, 1)}) m</strong>
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem' }}>
                <input type="range" min={0.2} max={3.0} step={0.1} value={obsX} onChange={(e) => setObsX(Number(e.target.value))} />
                <input type="range" min={-1.5} max={1.5} step={0.1} value={obsY} onChange={(e) => setObsY(Number(e.target.value))} />
              </div>
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Body Twist V_b (ω_z, v_x, v_y)</span>
                <strong className="mono">ω={fmt(omegaZ, 1)} v=({fmt(vx, 1)}, {fmt(vy, 1)})</strong>
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.35rem' }}>
                <input type="range" min={-1.5} max={1.5} step={0.1} value={omegaZ} onChange={(e) => setOmegaZ(Number(e.target.value))} />
                <input type="range" min={-1.5} max={1.5} step={0.1} value={vx} onChange={(e) => setVx(Number(e.target.value))} />
                <input type="range" min={-1.0} max={1.0} step={0.1} value={vy} onChange={(e) => setVy(Number(e.target.value))} />
              </div>
            </label>

            <div className="kv-list" style={{ fontSize: '0.76rem', borderTop: '1px solid var(--border)', paddingTop: '0.45rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Point p_b (in Base)</span>
                <span className="mono">[{fmt(calc.p_b[0])}, {fmt(calc.p_b[1])}]</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Point p_w (in World)</span>
                <strong className="mono" style={{ color: 'var(--warn)' }}>
                  [{fmt(calc.p_w[0])}, {fmt(calc.p_w[1])}]
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Round-trip T_cw · p_w</span>
                <span className="mono" style={{ color: 'var(--ok)' }}>
                  [{fmt(calc.p_c_roundtrip[0])}, {fmt(calc.p_c_roundtrip[1])}]
                </span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Quaternion (w, x, y, z)</span>
                <span className="mono">({fmt(calc.qw)}, 0, 0, {fmt(calc.qz)})</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Spatial Twist V_s = Ad_T(V_b)</span>
                <span className="mono" style={{ color: 'var(--danger)' }}>
                  [{fmt(calc.V_s[0], 2)}, {fmt(calc.V_s[1], 2)}, {fmt(calc.V_s[2], 2)}]
                </span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>First-order exp error</span>
                <span className="mono">{fmt(calc.smallAngleErr, 4)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`lab-banner ${calc.smallAngleErr < 0.02 ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
          <strong>Physical Intuition:</strong> Transforming a point uses <code>T_wc · p_c = R p_c + t</code>, while
          transforming a velocity twist uses the 6×6 adjoint <code>Ad_T</code> which adds the lever-arm cross product{' '}
          <code>p × (Rω)</code>. Notice that when <code>baseYaw</code> is small ({baseYaw}°),{' '}
          <code>exp([θ]×) ≈ I + [θ]×</code> has error only {fmt(calc.smallAngleErr, 4)} — which is why Lie-algebra
          optimizers use exact Rodrigues exp/log at large angles and Taylor guards near 0.
        </div>
      </div>
    </CustomLab>
  );
}
