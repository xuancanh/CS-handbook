import { useMemo, useState } from 'react';
import { RotateCcw, Compass } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Quat {
  w: number;
  x: number;
  y: number;
  z: number;
}

function qNormalize(q: Quat): Quat {
  const len = Math.hypot(q.w, q.x, q.y, q.z) || 1;
  return { w: q.w / len, x: q.x / len, y: q.y / len, z: q.z / len };
}

function qFromAxisAngle(ax: number, ay: number, az: number, deg: number): Quat {
  const len = Math.hypot(ax, ay, az) || 1;
  const rad = (deg * Math.PI) / 180;
  const s = Math.sin(rad / 2);
  return { w: Math.cos(rad / 2), x: (ax / len) * s, y: (ay / len) * s, z: (az / len) * s };
}

function qSlerp(a: Quat, bRaw: Quat, t: number): Quat {
  let b = bRaw;
  let dot = a.w * b.w + a.x * b.x + a.y * b.y + a.z * b.z;
  // Double-cover shortest-path check!
  if (dot < 0) {
    dot = -dot;
    b = { w: -b.w, x: -b.x, y: -b.y, z: -b.z };
  }
  if (dot > 0.9995) {
    return qNormalize({
      w: a.w + (b.w - a.w) * t,
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
    });
  }
  const theta = Math.acos(Math.min(1, Math.max(-1, dot)));
  const sinT = Math.sin(theta);
  const wA = Math.sin((1 - t) * theta) / sinT;
  const wB = Math.sin(t * theta) / sinT;
  return {
    w: wA * a.w + wB * b.w,
    x: wA * a.x + wB * b.x,
    y: wA * a.y + wB * b.y,
    z: wA * a.z + wB * b.z,
  };
}

function qRotateVec(q: Quat, v: [number, number, number]): [number, number, number] {
  const [vx, vy, vz] = v;
  // v' = v + 2*q.w*(q.xyz x v) + 2*(q.xyz x (q.xyz x v))
  const tx = 2 * (q.y * vz - q.z * vy);
  const ty = 2 * (q.z * vx - q.x * vz);
  const tz = 2 * (q.x * vy - q.y * vx);
  return [
    vx + q.w * tx + (q.y * tz - q.z * ty),
    vy + q.w * ty + (q.z * tx - q.x * tz),
    vz + q.w * tz + (q.x * ty - q.y * tx),
  ];
}

function projectIso(v: [number, number, number]): [number, number] {
  const x = v[0] * 0.866 - v[2] * 0.55;
  const y = -v[1] * 0.92 + v[0] * 0.24 + v[2] * 0.36;
  return [120 + x * 62, 102 + y * 62];
}

export function ReverseZQuaternionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [nearPlane, setNearPlane] = useState(0.1);
  const [farPlane, setFarPlane] = useState(1000);
  const [slerpT, setSlerpT] = useState(0.5);
  const [pitchDeg, setPitchDeg] = useState(90);

  // Depth precision curves (ULP size in world meters at distance z)
  const depthPlot = useMemo(() => {
    const x0 = 56, y0 = 178, w = 360, h = 148;
    const minLogZ = Math.log10(Math.max(nearPlane, 0.01));
    const maxLogZ = Math.log10(farPlane);
    const minLogErr = -7; // 1e-7 m
    const maxLogErr = 1;  // 10 m
    const eps = Math.pow(2, -23); // FP32 unit roundoff ~ 1.19e-7

    const stdPts: string[] = [];
    const revPts: string[] = [];
    const glPts: string[] = [];
    const samples: { z: number; stdErr: number; revErr: number }[] = [];

    const N = 48;
    for (let i = 0; i <= N; i++) {
      const lz = minLogZ + (i / N) * (maxLogZ - minLogZ);
      const z = Math.pow(10, lz);
      const n = nearPlane;
      const f = farPlane;

      // D3D/Vulkan Standard [0, 1]: z_ndc = (f/(f-n)) * (1 - n/z)  -> approaches 1 at far
      const zStd = (f / (f - n)) * (1 - n / z);
      const dzStd = Math.max(1e-8, zStd * eps);
      const errStd = dzStd / Math.max(1e-12, (f * n) / ((f - n) * z * z));

      // Reverse-Z [1, 0] with infinite far: z_ndc = n / z  -> tiny near 0 at far!
      const zRev = n / z;
      const dzRev = Math.max(1e-15, zRev * eps);
      const errRev = dzRev / Math.max(1e-12, n / (z * z));

      // OpenGL [-1, 1]: exponent wastes half range and shifts around 0
      const zGl = (f + n) / (f - n) - (2 * f * n) / ((f - n) * z);
      const dzGl = Math.max(1e-8, Math.max(Math.abs(zGl), 0.1) * eps);
      const errGl = dzGl / Math.max(1e-12, (2 * f * n) / ((f - n) * z * z));

      const px = x0 + (i / N) * w;
      const toY = (e: number) => {
        const le = Math.max(minLogErr, Math.min(maxLogErr, Math.log10(Math.max(e, 1e-12))));
        return y0 - ((le - minLogErr) / (maxLogErr - minLogErr)) * h;
      };
      stdPts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${toY(errStd).toFixed(1)}`);
      revPts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${toY(errRev).toFixed(1)}`);
      glPts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${toY(errGl).toFixed(1)}`);
      if (i === 24 || i === 36 || i === 44) samples.push({ z, stdErr: errStd, revErr: errRev });
    }
    return { stdPath: stdPts.join(' '), revPath: revPts.join(' '), glPath: glPts.join(' '), samples };
  }, [nearPlane, farPlane]);

  // Quaternion SLERP vs Euler gimbal-lock demo
  const quatDemo = useMemo(() => {
    const qA = qFromAxisAngle(0, 1, 0, -45);
    const qB = qFromAxisAngle(0.4, 0.9, 0.2, 125);
    const qCur = qSlerp(qA, qB, slerpT);
    const xAxis = qRotateVec(qCur, [1, 0, 0]);
    const yAxis = qRotateVec(qCur, [0, 1, 0]);
    const zAxis = qRotateVec(qCur, [0, 0, 1]);
    return { qCur, xAxis, yAxis, zAxis };
  }, [slerpT]);

  const transStyle = reducedMotion ? 'none' : 'all 140ms ease';
  const gimbalGap = Math.abs(90 - Math.abs(pitchDeg));
  const isLocked = gimbalGap < 5;
  const origin = projectIso([0, 0, 0]);
  const pX = projectIso(quatDemo.xAxis);
  const pY = projectIso(quatDemo.yAxis);
  const pZ = projectIso(quatDemo.zAxis);
  const farSample = depthPlot.samples[depthPlot.samples.length - 1];

  return (
    <CustomLab
      title="Reverse-Z FP32 Depth Precision & Quaternion SLERP Lab"
      badge="Live Math"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setNearPlane(0.1);
            setFarPlane(1000);
            setSlerpT(0.5);
            setPitchDeg(90);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2" style={{ gap: 14, alignItems: 'start' }}>
        {/* Reverse-Z Precision Plot */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            1. FP32 World-Space Depth Error (Lower Is Better)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8, marginBottom: 8 }}>
            <label style={{ fontSize: 11.5 }}>
              Near plane: <strong style={{ fontFamily: 'var(--font-mono)' }}>{nearPlane.toFixed(2)} m</strong>
              <input
                type="range"
                min={0.01}
                max={1.0}
                step={0.01}
                value={nearPlane}
                onChange={(e) => setNearPlane(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label style={{ fontSize: 11.5 }}>
              Far plane: <strong style={{ fontFamily: 'var(--font-mono)' }}>{farPlane.toFixed(0)} m</strong>
              <input
                type="range"
                min={100}
                max={10000}
                step={100}
                value={farPlane}
                onChange={(e) => setFarPlane(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
          </div>
          <svg
            viewBox="0 0 436 206"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Log-log plot comparing FP32 depth quantization error for Standard-Z, OpenGL, and Reverse-Z"
          >
            <rect x="56" y="30" width="360" height="148" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            {[-7, -5, -3, -1, 1].map((le) => {
              const py = 178 - ((le + 7) / 8) * 148;
              return (
                <g key={le}>
                  <line x1="56" y1={py} x2="416" y2={py} stroke="var(--border)" strokeDasharray="3 3" />
                  <text x="50" y={py + 3} textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    10^{le}
                  </text>
                </g>
              );
            })}
            <path d={depthPlot.glPath} fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" style={{ transition: transStyle }} />
            <path d={depthPlot.stdPath} fill="none" stroke="var(--danger)" strokeWidth="2.4" style={{ transition: transStyle }} />
            <path d={depthPlot.revPath} fill="none" stroke="var(--ok)" strokeWidth="2.8" style={{ transition: transStyle }} />

            <text x="236" y="196" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
              Camera Distance z ({nearPlane.toFixed(2)} m &rarr; {farPlane.toFixed(0)} m, log scale)
            </text>
            <text x="15" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)" transform="rotate(-90 15 104)">
              ULP Error (m)
            </text>
            {/* Legend */}
            <rect x="64" y="6" width="344" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="74" y="19" fontSize="9.5" fontWeight="700" fill="var(--ok)">&#9644; Reverse-Z [1,0]</text>
            <text x="190" y="19" fontSize="9.5" fontWeight="700" fill="var(--danger)">&#9644; Standard [0,1]</text>
            <text x="308" y="19" fontSize="9.5" fontWeight="700" fill="var(--warn)">&#9476; OpenGL [-1,1]</text>
          </svg>
          {farSample && (
            <div className="lab-banner lab-banner--ok" style={{ marginTop: 8, fontSize: 11.5 }}>
              At <strong>z = {farSample.z.toFixed(0)} m</strong>: Standard-Z ULP ={' '}
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{farSample.stdErr.toFixed(4)} m</strong> vs.
              Reverse-Z ={' '}
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{farSample.revErr.toFixed(4)} m</strong>{' '}
              ({(farSample.stdErr / Math.max(farSample.revErr, 1e-12)).toFixed(0)}&times; better!).
            </div>
          )}
        </div>

        {/* Quaternion SLERP + Gimbal Lock Indicator */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            2. Unit Quaternion SLERP &amp; Gimbal-Lock Detector
          </div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
            <span>SLERP blend t (shortest arc on S&sup3;)</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{slerpT.toFixed(2)}</strong>
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={slerpT}
            onChange={(e) => setSlerpT(Number(e.target.value))}
            style={{ width: '100%', marginBottom: 8 }}
          />
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
            <span>Euler Pitch (middle ring YXZ)</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{pitchDeg}&deg;</strong>
          </label>
          <input
            type="range"
            min={0}
            max={180}
            step={1}
            value={pitchDeg}
            onChange={(e) => setPitchDeg(Number(e.target.value))}
            style={{ width: '100%', marginBottom: 8 }}
          />

          <svg
            viewBox="0 0 240 176"
            style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
            role="img"
            aria-label="3D orthonormal basis frame rotated smoothly by quaternion SLERP"
          >
            <circle cx="120" cy="102" r="66" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
            <ellipse cx="120" cy="102" rx="66" ry="20" fill="none" stroke="var(--border)" />
            <line x1={origin[0]} y1={origin[1]} x2={pX[0]} y2={pX[1]} stroke="var(--danger)" strokeWidth="3" strokeLinecap="round" style={{ transition: transStyle }} />
            <text x={pX[0] + 6} y={pX[1]} fontSize="10.5" fontWeight="700" fill="var(--danger)">X</text>
            <line x1={origin[0]} y1={origin[1]} x2={pY[0]} y2={pY[1]} stroke="var(--ok)" strokeWidth="3" strokeLinecap="round" style={{ transition: transStyle }} />
            <text x={pY[0] + 6} y={pY[1]} fontSize="10.5" fontWeight="700" fill="var(--ok)">Y</text>
            <line x1={origin[0]} y1={origin[1]} x2={pZ[0]} y2={pZ[1]} stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" style={{ transition: transStyle }} />
            <text x={pZ[0] + 6} y={pZ[1]} fontSize="10.5" fontWeight="700" fill="var(--accent)">Z</text>
            <circle cx={origin[0]} cy={origin[1]} r="4" fill="var(--text)" />
            <text x="120" y="18" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              q = ({quatDemo.qCur.w.toFixed(2)}, {quatDemo.qCur.x.toFixed(2)}, {quatDemo.qCur.y.toFixed(2)}, {quatDemo.qCur.z.toFixed(2)})
            </text>
          </svg>

          <div
            className={`lab-banner ${isLocked ? 'lab-banner--danger' : 'lab-banner--ok'}`}
            style={{ marginTop: 8, fontSize: 11.5, display: 'flex', gap: 6, alignItems: 'center' }}
          >
            <Compass size={14} />
            <span>
              {isLocked
                ? 'GIMBAL LOCK! Yaw & Roll axes align at ±90° pitch (Euler loses 1 DOF; quaternion retains full 3 DOF).'
                : `Euler axes independent (${gimbalGap}° from lock). Quaternion ||q|| = 1.000 always.`}
            </span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
