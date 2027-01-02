import { useMemo, useState } from 'react';
import { RotateCcw, Spline, CircleDot } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Vec2 = [number, number];

function lerp2(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function smin(a: number, b: number, k: number): number {
  if (k <= 0.001) return Math.min(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

export function BezierSubdivSdfLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<'bezier' | 'sdf'>('bezier');
  const [t, setT] = useState(0.5);
  const [smoothK, setSmoothK] = useState(0.45);
  const [rayAngleDeg, setRayAngleDeg] = useState(-12);

  // Cubic Bezier control points
  const P0: Vec2 = [38, 175];
  const P1: Vec2 = [95, 34];
  const P2: Vec2 = [285, 34];
  const P3: Vec2 = [342, 175];

  const deCasteljau = useMemo(() => {
    const Q0 = lerp2(P0, P1, t);
    const Q1 = lerp2(P1, P2, t);
    const Q2 = lerp2(P2, P3, t);
    const R0 = lerp2(Q0, Q1, t);
    const R1 = lerp2(Q1, Q2, t);
    const B = lerp2(R0, R1, t);
    const curvePts: string[] = [];
    for (let i = 0; i <= 48; i++) {
      const u = i / 48;
      const q0 = lerp2(P0, P1, u);
      const q1 = lerp2(P1, P2, u);
      const q2 = lerp2(P2, P3, u);
      const r0 = lerp2(q0, q1, u);
      const r1 = lerp2(q1, q2, u);
      const pt = lerp2(r0, r1, u);
      curvePts.push(`${i === 0 ? 'M' : 'L'} ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`);
    }
    return { Q0, Q1, Q2, R0, R1, B, path: curvePts.join(' ') };
  }, [t]);

  // 2D SDF sphere-tracing simulation with two circles merged by smooth-min smin
  const sdfTrace = useMemo(() => {
    const scene = (px: number, py: number) => {
      const d1 = Math.hypot(px - 1.1, py - 0.15) - 0.65;
      const d2 = Math.hypot(px - 1.8, py + 0.45) - 0.52;
      return smin(d1, d2, smoothK);
    };
    const rad = (rayAngleDeg * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    const steps: { x: number; y: number; d: number }[] = [];
    let cx = -1.6;
    let cy = 0.0;
    let hit = false;
    for (let i = 0; i < 12; i++) {
      const d = scene(cx, cy);
      steps.push({ x: cx, y: cy, d });
      if (d < 0.025) {
        hit = true;
        break;
      }
      if (d > 6) break;
      cx += dx * d;
      cy += dy * d;
    }
    return { steps, hit };
  }, [smoothK, rayAngleDeg]);

  const toSvg = (wx: number, wy: number): [number, number] => [190 + wx * 78, 108 + wy * 78];
  const transStyle = reducedMotion ? 'none' : 'all 140ms ease';

  return (
    <CustomLab
      title="De Casteljau Bézier & 2D SDF Sphere-Tracing Lab"
      badge="Live Geometry"
      actions={
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className={`step-btn ${mode === 'bezier' ? 'active' : ''}`} onClick={() => setMode('bezier')}>
            <Spline size={13} /> B&eacute;zier
          </button>
          <button type="button" className={`step-btn ${mode === 'sdf' ? 'active' : ''}`} onClick={() => setMode('sdf')}>
            <CircleDot size={13} /> SDF Trace
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setT(0.5);
              setSmoothK(0.45);
              setRayAngleDeg(-12);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      {mode === 'bezier' ? (
        <div className="lab-grid-2" style={{ gap: 14, alignItems: 'center' }}>
          <svg
            viewBox="0 0 380 205"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 10, border: '1px solid var(--border-strong)' }}
            role="img"
            aria-label="Cubic Bezier curve constructed via De Casteljau recursive linear interpolation"
          >
            {/* Convex hull */}
            <polygon points={`${P0} ${P1} ${P2} ${P3}`} fill="var(--accent-soft)" fillOpacity="0.35" stroke="var(--border-strong)" strokeDasharray="4 3" />
            {/* Control polygon */}
            <polyline points={`${P0} ${P1} ${P2} ${P3}`} fill="none" stroke="var(--text-faint)" strokeWidth="1.4" />
            {/* Curve */}
            <path d={deCasteljau.path} fill="none" stroke="var(--accent)" strokeWidth="3" />
            {/* Level 1 */}
            <polyline points={`${deCasteljau.Q0} ${deCasteljau.Q1} ${deCasteljau.Q2}`} fill="none" stroke="var(--teal)" strokeWidth="1.8" style={{ transition: transStyle }} />
            {/* Level 2 (Tangent!) */}
            <line x1={deCasteljau.R0[0]} y1={deCasteljau.R0[1]} x2={deCasteljau.R1[0]} y2={deCasteljau.R1[1]} stroke="var(--warn)" strokeWidth="2.2" style={{ transition: transStyle }} />
            {/* Dots */}
            {[P0, P1, P2, P3].map((p, i) => (
              <g key={i}>
                <circle cx={p[0]} cy={p[1]} r="5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.8" />
                <text x={p[0]} y={i < 2 ? p[1] - 9 : p[1] + 15} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">P{i}</text>
              </g>
            ))}
            {[deCasteljau.Q0, deCasteljau.Q1, deCasteljau.Q2].map((p, i) => (
              <circle key={i} cx={p[0]} cy={p[1]} r="3.8" fill="var(--teal)" style={{ transition: transStyle }} />
            ))}
            {[deCasteljau.R0, deCasteljau.R1].map((p, i) => (
              <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="var(--warn)" style={{ transition: transStyle }} />
            ))}
            <circle cx={deCasteljau.B[0]} cy={deCasteljau.B[1]} r="6.5" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="2" style={{ transition: transStyle }} />
          </svg>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>De Casteljau Evaluation Parameter</div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span>Parameter t &isin; [0, 1]</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{t.toFixed(2)}</strong>
            </label>
            <input type="range" min={0} max={1} step={0.01} value={t} onChange={(e) => setT(Number(e.target.value))} style={{ width: '100%', marginBottom: 10 }} />
            <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
              B(t) = (<strong>{deCasteljau.B[0].toFixed(1)}</strong>, <strong>{deCasteljau.B[1].toFixed(1)}</strong>)
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.5 }}>
              The amber segment (R₀&rarr;R₁) is the <strong>exact tangent vector</strong> at B(t), and the left sub-polygon (P₀, Q₀, R₀, B) splits the cubic into two exact child B&eacute;ziers for adaptive tessellation!
            </div>
          </div>
        </div>
      ) : (
        <div className="lab-grid-2" style={{ gap: 14, alignItems: 'center' }}>
          <svg
            viewBox="0 0 380 205"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 10, border: '1px solid var(--border-strong)' }}
            role="img"
            aria-label="2D SDF sphere tracing safe-distance circles marching toward a smooth-union pair of circles"
          >
            {/* Target circles */}
            <circle cx={toSvg(1.1, 0.15)[0]} cy={toSvg(1.1, 0.15)[1]} r={0.65 * 78} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
            <circle cx={toSvg(1.8, -0.45)[0]} cy={toSvg(1.8, -0.45)[1]} r={0.52 * 78} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
            {/* Sphere-tracing circles */}
            {sdfTrace.steps.map((s, idx) => {
              const [sx, sy] = toSvg(s.x, s.y);
              return (
                <g key={idx}>
                  <circle cx={sx} cy={sy} r={Math.max(2, s.d * 78)} fill="none" stroke="var(--ok)" strokeWidth="1.2" opacity="0.6" strokeDasharray="3 2" />
                  <circle cx={sx} cy={sy} r={idx === sdfTrace.steps.length - 1 ? 5 : 3.2} fill={idx === sdfTrace.steps.length - 1 && sdfTrace.hit ? 'var(--danger)' : 'var(--accent)'} />
                </g>
              );
            })}
            {/* Ray line */}
            {sdfTrace.steps.length >= 2 && (
              <polyline
                points={sdfTrace.steps.map((s) => toSvg(s.x, s.y).join(',')).join(' ')}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
              />
            )}
          </svg>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>SDF Smooth Union &amp; Sphere Tracing</div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span>CSG Smooth blend k</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{smoothK.toFixed(2)}</strong>
            </label>
            <input type="range" min={0} max={1.0} step={0.05} value={smoothK} onChange={(e) => setSmoothK(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span>Ray angle</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{rayAngleDeg}&deg;</strong>
            </label>
            <input type="range" min={-35} max={35} step={1} value={rayAngleDeg} onChange={(e) => setRayAngleDeg(Number(e.target.value))} style={{ width: '100%', marginBottom: 10 }} />
            <div className={`lab-banner ${sdfTrace.hit ? 'lab-banner--ok' : 'lab-banner--warn'}`} style={{ fontSize: 11.5 }}>
              {sdfTrace.hit
                ? `HIT surface in ${sdfTrace.steps.length} sphere-tracing steps! Each green circle proves zero geometry exists inside radius d(p).`
                : `Missed or grazed after ${sdfTrace.steps.length} steps (grazing rays need smaller step tolerance!).`}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
