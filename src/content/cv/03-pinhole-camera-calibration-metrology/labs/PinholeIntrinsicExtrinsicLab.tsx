import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const CUBE_VERTS: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

function rotatePoint(p: Vec3, yawDeg: number, pitchDeg: number): Vec3 {
  const ry = (yawDeg * Math.PI) / 180;
  const rx = (pitchDeg * Math.PI) / 180;
  // Yaw around Y
  const x1 = Math.cos(ry) * p.x + Math.sin(ry) * p.z;
  const y1 = p.y;
  const z1 = -Math.sin(ry) * p.x + Math.cos(ry) * p.z;
  // Pitch around X
  const x2 = x1;
  const y2 = Math.cos(rx) * y1 - Math.sin(rx) * z1;
  const z2 = Math.sin(rx) * y1 + Math.cos(rx) * z1;
  return { x: x2, y: y2, z: z2 };
}

export function PinholeIntrinsicExtrinsicLab() {
  const { reducedMotion } = useSlidePlayback();
  const [focal, setFocal] = useState<number>(420);
  const [cxShift, setCxShift] = useState<number>(0);
  const [yaw, setYaw] = useState<number>(28);
  const [pitch, setPitch] = useState<number>(16);
  const [tz, setTz] = useState<number>(5.0);
  const [k1, setK1] = useState<number>(0.0);
  const svgRef = useRef<SVGSVGElement>(null);

  const imgW = 600;
  const imgH = 320;
  const cx = imgW / 2 + cxShift;
  const cy = imgH / 2;

  const project = useMemo(() => {
    return (pWorld: Vec3, applyDistortion: boolean) => {
      const rot = rotatePoint(pWorld, yaw, pitch);
      const Xc = rot.x;
      const Yc = -rot.y; // flip Y so +Y_world points up in SVG
      const Zc = rot.z + tz;
      if (Zc <= 0.25) return null;
      const xn = Xc / Zc;
      const yn = Yc / Zc;
      let xd = xn;
      let yd = yn;
      if (applyDistortion) {
        const r2 = xn * xn + yn * yn;
        const radial = 1 + k1 * r2 + 0.08 * k1 * r2 * r2;
        xd = xn * radial;
        yd = yn * radial;
      }
      return {
        u: focal * xd + cx,
        v: focal * yd + cy,
        Xc,
        Yc,
        Zc,
      };
    };
  }, [focal, cx, cy, yaw, pitch, tz, k1]);

  const { undistorted, distorted, floorLines, sampleCorner, vpRight } = useMemo(() => {
    const und = CUBE_VERTS.map((v) => project(v, false));
    const dis = CUBE_VERTS.map((v) => project(v, true));
    const lines: { a: { u: number; v: number }; b: { u: number; v: number } }[] = [];
    for (let g = -2; g <= 2; g++) {
      const a1 = project({ x: g, y: -1, z: -2 }, true);
      const b1 = project({ x: g, y: -1, z: 2 }, true);
      if (a1 && b1) lines.push({ a: a1, b: b1 });
      const a2 = project({ x: -2, y: -1, z: g }, true);
      const b2 = project({ x: 2, y: -1, z: g }, true);
      if (a2 && b2) lines.push({ a: a2, b: b2 });
    }
    // Vanishing point along world +X axis direction (1, 0, 0) rotated
    const dirX = rotatePoint({ x: 1, y: 0, z: 0 }, yaw, pitch);
    const vp =
      dirX.z > 0.05
        ? { u: focal * (dirX.x / dirX.z) + cx, v: focal * (-dirX.y / dirX.z) + cy }
        : null;
    return {
      undistorted: und,
      distorted: dis,
      floorLines: lines,
      sampleCorner: dis[6],
      vpRight: vp,
    };
  }, [project, yaw, pitch, focal, cx, cy]);

  useEffect(() => {
    if (reducedMotion || !svgRef.current) return;
    gsap.fromTo(svgRef.current, { opacity: 0.92 }, { opacity: 1, duration: 0.16, ease: 'power1.out' });
  }, [focal, cxShift, yaw, pitch, tz, k1, reducedMotion]);

  const reset = () => {
    setFocal(420);
    setCxShift(0);
    setYaw(28);
    setPitch(16);
    setTz(5.0);
    setK1(0.0);
  };

  return (
    <CustomLab
      title="Pinhole Intrinsics (K), Extrinsics [R|t] & Radial Distortion Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={reset}>
          <RotateCcw size={13} /> Reset Pose &amp; K
        </button>
      }
    >
      <div className="lab-grid-3">
        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Focal Length (fx = fy)</span>
            <span className="mono">{focal} px</span>
          </div>
          <input
            type="range"
            min={200}
            max={850}
            step={10}
            value={focal}
            onChange={(e) => setFocal(parseInt(e.target.value, 10))}
          />
        </label>

        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Principal Point Shift (cx - 300)</span>
            <span className="mono">{cxShift >= 0 ? `+${cxShift}` : cxShift} px</span>
          </div>
          <input
            type="range"
            min={-120}
            max={120}
            step={5}
            value={cxShift}
            onChange={(e) => setCxShift(parseInt(e.target.value, 10))}
          />
        </label>

        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Radial Distortion (k1)</span>
            <span className="mono">
              {k1.toFixed(2)} ({k1 < -0.02 ? 'Barrel' : k1 > 0.02 ? 'Pincushion' : 'Pinhole'})
            </span>
          </div>
          <input
            type="range"
            min={-0.45}
            max={0.45}
            step={0.03}
            value={k1}
            onChange={(e) => setK1(parseFloat(e.target.value))}
          />
        </label>

        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Extrinsic Yaw (theta_y)</span>
            <span className="mono">{yaw}°</span>
          </div>
          <input
            type="range"
            min={-75}
            max={75}
            step={2}
            value={yaw}
            onChange={(e) => setYaw(parseInt(e.target.value, 10))}
          />
        </label>

        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Extrinsic Pitch (theta_x)</span>
            <span className="mono">{pitch}°</span>
          </div>
          <input
            type="range"
            min={-35}
            max={45}
            step={2}
            value={pitch}
            onChange={(e) => setPitch(parseInt(e.target.value, 10))}
          />
        </label>

        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Camera Depth (tz)</span>
            <span className="mono">{tz.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min={2.6}
            max={9.0}
            step={0.2}
            value={tz}
            onChange={(e) => setTz(parseFloat(e.target.value))}
          />
        </label>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <svg
            ref={svgRef}
            viewBox="0 0 600 320"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: '8px', border: '1px solid var(--border-strong)' }}
            role="img"
            aria-label="Projected 3D unit cube and ground grid under live pinhole intrinsics, extrinsics, and radial lens distortion"
          >
            {/* Principal axis crosshairs */}
            <line x1={cx - 10} y1={cy} x2={cx + 10} y2={cy} stroke="var(--danger)" strokeWidth="1.5" />
            <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} stroke="var(--danger)" strokeWidth="1.5" />
            <text x={cx + 12} y={cy - 4} fontSize="10" fontWeight="700" fill="var(--danger)">
              (cx={cx}, cy={cy})
            </text>

            {/* Floor grid */}
            {floorLines.map((seg, i) => (
              <line
                key={i}
                x1={seg.a.u}
                y1={seg.a.v}
                x2={seg.b.u}
                y2={seg.b.v}
                stroke="var(--border-strong)"
                strokeWidth="1"
              />
            ))}

            {/* Ghost undistorted wireframe when k1 != 0 */}
            {Math.abs(k1) > 0.01 &&
              CUBE_EDGES.map(([i, j], idx) => {
                const a = undistorted[i];
                const b = undistorted[j];
                if (!a || !b) return null;
                return (
                  <line
                    key={`u-${idx}`}
                    x1={a.u}
                    y1={a.v}
                    x2={b.u}
                    y2={b.v}
                    stroke="var(--text-muted)"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                    opacity={0.65}
                  />
                );
              })}

            {/* Distorted / Active wireframe */}
            {CUBE_EDGES.map(([i, j], idx) => {
              const a = distorted[i];
              const b = distorted[j];
              if (!a || !b) return null;
              const isFront = i >= 4 && j >= 4;
              return (
                <line
                  key={`d-${idx}`}
                  x1={a.u}
                  y1={a.v}
                  x2={b.u}
                  y2={b.v}
                  stroke={isFront ? 'var(--accent)' : 'var(--ok)'}
                  strokeWidth={isFront ? 2.4 : 1.7}
                />
              );
            })}

            {/* Highlighted Corner X=(1,1,1) */}
            {sampleCorner && (
              <g>
                <circle cx={sampleCorner.u} cy={sampleCorner.v} r="5.5" fill="var(--warn)" stroke="var(--bg)" strokeWidth="1.5" />
                <text x={sampleCorner.u + 8} y={sampleCorner.v - 6} fontSize="10" fontWeight="700" fill="var(--warn)">
                  P(1,1,1)
                </text>
              </g>
            )}

            {/* Vanishing point indicator if inside canvas */}
            {vpRight && vpRight.u > 15 && vpRight.u < 585 && vpRight.v > 15 && vpRight.v < 305 && (
              <g>
                <circle cx={vpRight.u} cy={vpRight.v} r="4" fill="var(--purple)" />
                <text x={vpRight.u - 35} y={vpRight.v - 8} fontSize="9.5" fontWeight="700" fill="var(--purple)">
                  VP_x
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Live K Matrix &amp; Highlighted Corner P(1, 1, 1) Readout
          </div>
          <div className="mono" style={{ fontSize: '0.78rem', padding: '0.55rem', borderRadius: '6px', background: 'var(--bg-code)', border: '1px solid var(--border)' }}>
            K = [<br />
            &nbsp;&nbsp;[{focal.toFixed(0)},&nbsp;&nbsp;&nbsp;0,&nbsp;{cx.toFixed(0)}],<br />
            &nbsp;&nbsp;[&nbsp;&nbsp;0,&nbsp;{focal.toFixed(0)},&nbsp;{cy.toFixed(0)}],<br />
            &nbsp;&nbsp;[&nbsp;&nbsp;0,&nbsp;&nbsp;&nbsp;0,&nbsp;&nbsp;&nbsp;1]<br />
            ]
          </div>
          {sampleCorner && (
            <div className="kv-list">
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Camera Coords (Xc, Yc, Zc):</span>
                <span className="mono">
                  ({sampleCorner.Xc.toFixed(2)}, {sampleCorner.Yc.toFixed(2)}, {sampleCorner.Zc.toFixed(2)}) m
                </span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Projected Pixel (u, v):</span>
                <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                  ({sampleCorner.u.toFixed(1)}, {sampleCorner.v.toFixed(1)}) px
                </span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Active Distortion Regime:</span>
                <span className="mono">
                  {Math.abs(k1) < 0.01 ? 'Ideal Pinhole' : k1 < 0 ? 'Barrel (wide-angle)' : 'Pincushion (tele)'}
                </span>
              </div>
            </div>
          )}
          <div className="lab-banner" style={{ marginTop: 'auto', fontSize: '0.76rem' }}>
            Notice: Increasing <strong>focal length f</strong> zooms in WITHOUT changing perspective foreshortening ratios, whereas decreasing <strong>depth tz</strong> makes the front face loom dramatically larger than the rear face!
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
