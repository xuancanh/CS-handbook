import { useMemo, useState } from 'react';
import { RotateCcw, Grid, Wind } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Mode = 'jacobian' | 'green';
type MapId = 'shear' | 'polar' | 'coupling';
type FieldId = 'source' | 'vortex' | 'conservative' | 'punctured';

interface FieldSpec {
  id: FieldId;
  label: string;
  formula: string;
  F: (x: number, y: number) => [number, number];
  curl: (x: number, y: number) => number;
  note: string;
}

const FIELDS: Record<FieldId, FieldSpec> = {
  source: {
    id: 'source',
    label: 'Radial Source',
    formula: 'F(x, y) = (x, y)',
    F: (x, y) => [x, y],
    curl: () => 0,
    note: 'Pure divergence (∇·F = 2), zero curl. Green circulation is 0 around every closed loop.',
  },
  vortex: {
    id: 'vortex',
    label: 'Rigid Vortex',
    formula: 'F(x, y) = (−y, x)',
    F: (x, y) => [-y, x],
    curl: () => 2,
    note: 'Constant curl ∂Q/∂x − ∂P/∂y = 2. Circulation ∮ F·dr = 2 × Area(R) = 2πr²!',
  },
  conservative: {
    id: 'conservative',
    label: 'Gradient Field',
    formula: 'F(x, y) = (y, x) = ∇(xy)',
    F: (x, y) => [y, x],
    curl: () => 0,
    note: 'Exact gradient of φ = xy. Circulation is identically 0 by the Fundamental Theorem.',
  },
  punctured: {
    id: 'punctured',
    label: 'Punctured Vortex',
    formula: 'F = (−y, x) / (x² + y²)',
    F: (x, y) => {
      const r2 = Math.max(0.04, x * x + y * y);
      return [-y / r2, x / r2];
    },
    curl: () => 0,
    note: 'Curl = 0 everywhere EXCEPT origin! Enclosing (0,0) gives circulation 2π — Green requires no holes.',
  },
};

function mapPoint(mapId: MapId, u: number, v: number, k: number): [number, number] {
  if (mapId === 'shear') {
    return [u + k * v, v];
  }
  if (mapId === 'polar') {
    const r = 0.65 + (u + 1) * 0.55; // [0.65, 1.75]
    const theta = (v + 1) * 0.5 * (0.4 + k * 0.9); // sector angle
    return [r * Math.cos(theta), r * Math.sin(theta)];
  }
  // Affine coupling flow: x1 = u, x2 = v * exp(s) + t(u)
  const s = k * 0.65;
  return [u, v * Math.exp(s) + 0.35 * k * Math.sin(u * 2.2)];
}

function detJacobianAt(mapId: MapId, u: number, v: number, k: number): number {
  const eps = 1e-3;
  const [x1, y1] = mapPoint(mapId, u + eps, v, k);
  const [x0, y0] = mapPoint(mapId, u - eps, v, k);
  const [x3, y3] = mapPoint(mapId, u, v + eps, k);
  const [x2, y2] = mapPoint(mapId, u, v - eps, k);
  const j11 = (x1 - x0) / (2 * eps);
  const j21 = (y1 - y0) / (2 * eps);
  const j12 = (x3 - x2) / (2 * eps);
  const j22 = (y3 - y2) / (2 * eps);
  return j11 * j22 - j12 * j21;
}

export function JacobianFlowStokesLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<Mode>('jacobian');
  const [mapId, setMapId] = useState<MapId>('polar');
  const [warp, setWarp] = useState<number>(0.85);
  const [fieldId, setFieldId] = useState<FieldId>('vortex');
  const [cx, setCx] = useState<number>(0.0);
  const [cy, setCy] = useState<number>(0.0);
  const [radius, setRadius] = useState<number>(1.1);

  const size = 300;
  const pad = 22;

  const toX = (x: number, lim = 2.2) => pad + ((x + lim) / (2 * lim)) * (size - 2 * pad);
  const toY = (y: number, lim = 2.2) => size - pad - ((y + lim) / (2 * lim)) * (size - 2 * pad);

  const gridLines = useMemo(() => {
    const paths: string[] = [];
    const n = 8;
    const samples = 24;
    for (let i = 0; i <= n; i++) {
      const u = -1 + (2 * i) / n;
      let d = '';
      for (let j = 0; j <= samples; j++) {
        const v = -1 + (2 * j) / samples;
        const [x, y] = mapPoint(mapId, u, v, warp);
        d += `${j === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
      }
      paths.push(d);
    }
    for (let j = 0; j <= n; j++) {
      const v = -1 + (2 * j) / n;
      let d = '';
      for (let i = 0; i <= samples; i++) {
        const u = -1 + (2 * i) / samples;
        const [x, y] = mapPoint(mapId, u, v, warp);
        d += `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
      }
      paths.push(d);
    }
    return paths;
  }, [mapId, warp]);

  // Highlight one unit cell around (u=0.25, v=0.25)
  const cellPoly = useMemo(() => {
    const corners: [number, number][] = [
      mapPoint(mapId, 0, 0, warp),
      mapPoint(mapId, 0.5, 0, warp),
      mapPoint(mapId, 0.5, 0.5, warp),
      mapPoint(mapId, 0, 0.5, warp),
    ];
    return corners.map(([x, y]) => `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`).join(' ');
  }, [mapId, warp]);

  const jacDet = useMemo(() => Math.abs(detJacobianAt(mapId, 0.25, 0.25, warp)), [mapId, warp]);
  const logDet = Math.log(Math.max(jacDet, 1e-6));

  // Green's Theorem numerical verification
  const field = FIELDS[fieldId];
  const greenStats = useMemo(() => {
    const steps = 160;
    let lineInt = 0;
    for (let i = 0; i < steps; i++) {
      const t0 = (2 * Math.PI * i) / steps;
      const t1 = (2 * Math.PI * (i + 1)) / steps;
      const tm = 0.5 * (t0 + t1);
      const px = cx + radius * Math.cos(tm);
      const py = cy + radius * Math.sin(tm);
      const dx = -radius * Math.sin(tm) * (t1 - t0);
      const dy = radius * Math.cos(tm) * (t1 - t0);
      const [fx, fy] = field.F(px, py);
      lineInt += fx * dx + fy * dy;
    }
    // Area integral of curl over disk (skipping origin singularity if punctured)
    const nr = 16;
    const nt = 36;
    let curlInt = 0;
    for (let ir = 0; ir < nr; ir++) {
      const r = ((ir + 0.5) / nr) * radius;
      const dr = radius / nr;
      for (let it = 0; it < nt; it++) {
        const th = ((it + 0.5) / nt) * 2 * Math.PI;
        const dth = (2 * Math.PI) / nt;
        const px = cx + r * Math.cos(th);
        const py = cy + r * Math.sin(th);
        curlInt += field.curl(px, py) * r * dr * dth;
      }
    }
    const enclosesOrigin = Math.hypot(cx, cy) < radius;
    return { lineInt, curlInt, enclosesOrigin };
  }, [field, cx, cy, radius]);

  const arrows = useMemo(() => {
    const out: { x: number; y: number; dx: number; dy: number }[] = [];
    for (let ix = -2; ix <= 2; ix++) {
      for (let iy = -2; iy <= 2; iy++) {
        const px = ix * 0.75;
        const py = iy * 0.75;
        if (Math.hypot(px, py) < 0.25 && fieldId === 'punctured') continue;
        const [fx, fy] = field.F(px, py);
        const n = Math.hypot(fx, fy);
        if (n < 1e-4) continue;
        const len = Math.min(0.42, n * 0.2);
        out.push({ x: px, y: py, dx: (fx / n) * len, dy: (fy / n) * len });
      }
    }
    return out;
  }, [field, fieldId]);

  const anim = reducedMotion ? 'none' : 'all 0.14s ease-out';

  return (
    <CustomLab
      title="Jacobian Flow Warping & Green's Theorem Circulation Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setWarp(0.85);
            setCx(0);
            setCy(0);
            setRadius(1.1);
            setMapId('polar');
            setFieldId('vortex');
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        <button
          type="button"
          className={`step-btn ${mode === 'jacobian' ? 'active' : ''}`}
          onClick={() => setMode('jacobian')}
        >
          <Grid size={13} /> Change of Variables |det J|
        </button>
        <button
          type="button"
          className={`step-btn ${mode === 'green' ? 'active' : ''}`}
          onClick={() => setMode('green')}
        >
          <Wind size={13} /> Green&apos;s Theorem ∮ F·dr = ∬ curl dA
        </button>
      </div>

      {mode === 'jacobian' ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
            alignItems: 'start',
          }}
        >
          <div
            style={{
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-elevated)',
              padding: '0.5rem',
            }}
          >
            <svg viewBox={`0 0 ${size} ${size}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Warped coordinate grid showing local Jacobian area scaling">
              <line x1={pad} y1={toY(0)} x2={size - pad} y2={toY(0)} stroke="var(--border)" strokeWidth="1" />
              <line x1={toX(0)} y1={pad} x2={toX(0)} y2={size - pad} stroke="var(--border)" strokeWidth="1" />
              {gridLines.map((d, i) => (
                <path key={i} d={d} fill="none" stroke="var(--accent)" strokeWidth="1.1" opacity="0.55" style={{ transition: anim }} />
              ))}
              <polygon points={cellPoly} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" opacity="0.9" />
            </svg>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              Green patch = image of reference cell [0, 0.5] × [0, 0.5] (area 0.25)
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {[
                { id: 'polar' as MapId, label: 'Polar (r, θ)' },
                { id: 'shear' as MapId, label: 'Area-Preserving Shear' },
                { id: 'coupling' as MapId, label: 'Normalizing Flow Coupling' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`step-pill ${mapId === m.id ? 'active' : ''}`}
                  onClick={() => setMapId(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.82rem' }}>
              <span style={{ fontWeight: 600 }}>Warp / Scale parameter k = {warp.toFixed(2)}</span>
              <input type="range" min={0} max={1.5} step={0.05} value={warp} onChange={(e) => setWarp(Number(e.target.value))} />
            </label>

            <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.82rem' }}>
              <div>
                Local area factor <span className="mono" style={{ fontWeight: 700 }}>|det J| = {jacDet.toFixed(3)}</span>
              </div>
              <div style={{ marginTop: '0.2rem' }}>
                Log-density adjustment <span className="mono" style={{ fontWeight: 700 }}>log |det J| = {logDet.toFixed(3)}</span>
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {mapId === 'shear'
                  ? 'Shear preserves area identically: det([[1, k], [0, 1]]) = 1 regardless of k!'
                  : mapId === 'polar'
                  ? 'Polar area stretches proportionally to r — yielding the famous r dr dθ factor.'
                  : 'Coupling layers keep J triangular so log|det J| = s(u) in O(d) time instead of O(d³)!'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
            alignItems: 'start',
          }}
        >
          <div
            style={{
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-elevated)',
              padding: '0.5rem',
            }}
          >
            <svg viewBox={`0 0 ${size} ${size}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="2D vector field with closed circular loop checking Green's theorem">
              <defs>
                <marker id="jf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-faint)" />
                </marker>
              </defs>
              {arrows.map((a, i) => (
                <line
                  key={i}
                  x1={toX(a.x)}
                  y1={toY(a.y)}
                  x2={toX(a.x + a.dx)}
                  y2={toY(a.y + a.dy)}
                  stroke="var(--text-faint)"
                  strokeWidth="1.2"
                  markerEnd="url(#jf-arr)"
                />
              ))}
              {fieldId === 'punctured' && (
                <circle cx={toX(0)} cy={toY(0)} r={5} fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
              )}
              <circle
                cx={toX(cx)}
                cy={toY(cy)}
                r={(radius / 4.4) * (size - 2 * pad)}
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="2.2"
                fillOpacity="0.45"
                style={{ transition: anim }}
              />
              <circle cx={toX(cx)} cy={toY(cy)} r={3.5} fill="var(--accent)" />
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {(Object.keys(FIELDS) as FieldId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${fieldId === id ? 'active' : ''}`}
                  onClick={() => setFieldId(id)}
                >
                  {FIELDS[id].label}
                </button>
              ))}
            </div>

            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>
              {field.formula}
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.8rem' }}>
              <span>Loop center x = {cx.toFixed(2)}</span>
              <input type="range" min={-1.0} max={1.0} step={0.1} value={cx} onChange={(e) => setCx(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.8rem' }}>
              <span>Loop radius r = {radius.toFixed(2)}</span>
              <input type="range" min={0.4} max={1.5} step={0.05} value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
            </label>

            <div
              className={`lab-banner ${
                Math.abs(greenStats.lineInt - greenStats.curlInt) < 0.08 ? 'lab-banner--ok' : 'lab-banner--danger'
              }`}
              style={{ fontSize: '0.8rem' }}
            >
              <div className="mono">
                Boundary ∮ F·dr = <strong>{greenStats.lineInt.toFixed(3)}</strong>
              </div>
              <div className="mono" style={{ marginTop: '0.15rem' }}>
                Interior ∬ (∂Q/∂x − ∂P/∂y) dA = <strong>{greenStats.curlInt.toFixed(3)}</strong>
              </div>
              <div style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>{field.note}</div>
              {fieldId === 'punctured' && greenStats.enclosesOrigin && (
                <div style={{ marginTop: '0.2rem', fontWeight: 600, color: 'var(--danger)' }}>
                  Hole (0,0) is INSIDE the loop → mismatch ≈ 2π = 6.283! Slide cx past ±r to restore equality.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
