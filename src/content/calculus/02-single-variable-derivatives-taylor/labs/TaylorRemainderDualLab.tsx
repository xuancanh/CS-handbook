import { useMemo, useState } from 'react';
import { RotateCcw, Sigma, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'taylor' | 'dual';
type TaylorFuncId = 'exp' | 'sin' | 'ln1p' | 'geom';

interface Dual {
  v: number; // primal value
  d: number; // derivative tangent
}

const dAdd = (a: Dual, b: Dual): Dual => ({ v: a.v + b.v, d: a.d + b.d });
const dMul = (a: Dual, b: Dual): Dual => ({ v: a.v * b.v, d: a.v * b.d + a.d * b.v });
const dSin = (a: Dual): Dual => ({ v: Math.sin(a.v), d: Math.cos(a.v) * a.d });
const dExp = (a: Dual): Dual => {
  const e = Math.exp(a.v);
  return { v: e, d: e * a.d };
};

// Target function for dual vs finite diff demo: f(x) = x^2 * sin(x) + exp(0.4 * x)
function evalTargetReal(x: number): number {
  return x * x * Math.sin(x) + Math.exp(0.4 * x);
}

function evalTargetDual(x: number): Dual {
  const xd: Dual = { v: x, d: 1 };
  const x2 = dMul(xd, xd);
  const term1 = dMul(x2, dSin(xd));
  const term2 = dExp({ v: 0.4 * x, d: 0.4 });
  return dAdd(term1, term2);
}

function fact(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

interface TaylorSpec {
  id: TaylorFuncId;
  label: string;
  formula: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  rocNote: string;
  f: (x: number) => number;
  poly: (x: number, n: number) => number;
  lagrangeBound: (x: number, n: number) => number | null;
}

const TAYLOR_SPECS: Record<TaylorFuncId, TaylorSpec> = {
  exp: {
    id: 'exp',
    label: 'eˣ',
    formula: 'Pₙ(x) = ∑ xᵏ / k!  (around x₀ = 0)',
    xMin: -2.6,
    xMax: 2.6,
    yMin: -1.0,
    yMax: 9.0,
    rocNote: 'Converges for ALL x ∈ ℝ (radius R = ∞).',
    f: (x) => Math.exp(x),
    poly: (x, n) => {
      let s = 0;
      for (let k = 0; k <= n; k++) s += Math.pow(x, k) / fact(k);
      return s;
    },
    lagrangeBound: (x, n) => {
      const m = Math.max(1, Math.exp(x));
      return (m * Math.pow(Math.abs(x), n + 1)) / fact(n + 1);
    },
  },
  sin: {
    id: 'sin',
    label: 'sin(x)',
    formula: 'Pₙ(x) = ∑ (−1)ᵐ x^(2m+1) / (2m+1)!',
    xMin: -4.2,
    xMax: 4.2,
    yMin: -2.2,
    yMax: 2.2,
    rocNote: 'Converges for ALL x ∈ ℝ (|f^(n+1)(ξ)| ≤ 1 everywhere).',
    f: (x) => Math.sin(x),
    poly: (x, n) => {
      let s = 0;
      for (let k = 0; k <= n; k++) {
        if (k % 2 === 1) {
          const m = (k - 1) / 2;
          s += (m % 2 === 0 ? 1 : -1) * (Math.pow(x, k) / fact(k));
        }
      }
      return s;
    },
    lagrangeBound: (x, n) => Math.pow(Math.abs(x), n + 1) / fact(n + 1),
  },
  ln1p: {
    id: 'ln1p',
    label: 'ln(1 + x)',
    formula: 'Pₙ(x) = ∑ (−1)^(k−1) xᵏ / k  (k ≥ 1)',
    xMin: -0.9,
    xMax: 2.0,
    yMin: -2.4,
    yMax: 1.6,
    rocNote: 'Radius R = 1! Watch Pₙ explode wildly whenever x > 1.',
    f: (x) => (x <= -1 ? NaN : Math.log(1 + x)),
    poly: (x, n) => {
      let s = 0;
      for (let k = 1; k <= n; k++) {
        s += (k % 2 === 1 ? 1 : -1) * (Math.pow(x, k) / k);
      }
      return s;
    },
    lagrangeBound: (x, n) => {
      if (x <= -1) return null;
      const minBase = Math.min(1, 1 + x);
      return Math.pow(Math.abs(x), n + 1) / ((n + 1) * Math.pow(minBase, n + 1));
    },
  },
  geom: {
    id: 'geom',
    label: '1 / (1 − x)',
    formula: 'Pₙ(x) = 1 + x + x² + … + xⁿ',
    xMin: -1.5,
    xMax: 1.5,
    yMin: -1.5,
    yMax: 5.5,
    rocNote: 'Radius R = 1! Pole at x = 1 walls off the expansion.',
    f: (x) => (Math.abs(1 - x) < 1e-4 ? NaN : 1 / (1 - x)),
    poly: (x, n) => {
      let s = 0;
      for (let k = 0; k <= n; k++) s += Math.pow(x, k);
      return s;
    },
    lagrangeBound: (x, n) => {
      if (x >= 1) return null;
      const maxBase = Math.max(1, 1 - x);
      return Math.pow(Math.abs(x), n + 1) / Math.pow(Math.min(1, maxBase), n + 2);
    },
  },
};

export function TaylorRemainderDualLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('taylor');
  const [funcId, setFuncId] = useState<TaylorFuncId>('sin');
  const [degree, setDegree] = useState(3);
  const [evalX, setEvalX] = useState(1.2);

  const [dualX, setDualX] = useState(1.4);
  const [hExp, setHExp] = useState(-8); // h = 10^hExp

  const spec = TAYLOR_SPECS[funcId];
  const svgW = 680;
  const svgH = 240;
  const padL = 48;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const toX = (x: number) => padL + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * plotW;
  const toY = (y: number) => padT + ((spec.yMax - y) / (spec.yMax - spec.yMin)) * plotH;

  const { truePath, polyPath } = useMemo(() => {
    const N = 240;
    let tD = '';
    let pD = '';
    let tPen = false;
    let pPen = false;
    for (let i = 0; i <= N; i++) {
      const x = spec.xMin + ((spec.xMax - spec.xMin) * i) / N;
      const ty = spec.f(x);
      const py = spec.poly(x, degree);
      const sx = toX(x).toFixed(1);
      if (Number.isFinite(ty) && ty > spec.yMin - 3 && ty < spec.yMax + 3) {
        tD += tPen ? ` L ${sx} ${toY(ty).toFixed(1)}` : `M ${sx} ${toY(ty).toFixed(1)}`;
        tPen = true;
      } else tPen = false;
      if (Number.isFinite(py) && py > spec.yMin - 3 && py < spec.yMax + 3) {
        pD += pPen ? ` L ${sx} ${toY(py).toFixed(1)}` : `M ${sx} ${toY(py).toFixed(1)}`;
        pPen = true;
      } else pPen = false;
    }
    return { truePath: tD, polyPath: pD };
  }, [spec, degree]);

  const clampedX = Math.max(spec.xMin + 0.05, Math.min(spec.xMax - 0.05, evalX));
  const trueVal = spec.f(clampedX);
  const polyVal = spec.poly(clampedX, degree);
  const actualErr = Number.isFinite(trueVal) ? Math.abs(trueVal - polyVal) : NaN;
  const bound = spec.lagrangeBound(clampedX, degree);

  // Dual number computation
  const h = Math.pow(10, hExp);
  const dualRes = evalTargetDual(dualX);
  const fwdDiff = (evalTargetReal(dualX + h) - evalTargetReal(dualX)) / h;
  const cenDiff = (evalTargetReal(dualX + h) - evalTargetReal(dualX - h)) / (2 * h);
  const fwdErr = Math.abs(fwdDiff - dualRes.d);
  const cenErr = Math.abs(cenDiff - dualRes.d);

  // Newton–Raphson trace for g(x) = x^2 - 2 starting at x0 = 2.5
  const newtonRows = useMemo(() => {
    const rows: { iter: number; x: number; fx: number; err: number }[] = [];
    let x = 2.5;
    const target = Math.SQRT2;
    for (let k = 0; k < 5; k++) {
      rows.push({ iter: k, x, fx: x * x - 2, err: Math.abs(x - target) });
      x = x - (x * x - 2) / (2 * x);
    }
    return rows;
  }, []);

  const animStyle = reducedMotion ? undefined : { transition: 'all 160ms ease' };

  return (
    <CustomLab
      title="Taylor Remainder Explorer & Forward-Mode Dual Numbers"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button type="button" className={`step-btn ${tab === 'taylor' ? 'active' : ''}`} onClick={() => setTab('taylor')}>
            <Sigma size={13} /> Taylor &amp; Remainder
          </button>
          <button type="button" className={`step-btn ${tab === 'dual' ? 'active' : ''}`} onClick={() => setTab('dual')}>
            <Zap size={13} /> Dual vs. Finite Diff
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setFuncId('sin');
              setDegree(3);
              setEvalX(1.2);
              setDualX(1.4);
              setHExp(-8);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'taylor' ? (
        <div style={{ display: 'grid', gap: '0.8rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {(Object.keys(TAYLOR_SPECS) as TaylorFuncId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${funcId === id ? 'active' : ''}`}
                onClick={() => {
                  setFuncId(id);
                  setEvalX(id === 'ln1p' ? 0.6 : id === 'geom' ? 0.5 : 1.2);
                }}
              >
                {TAYLOR_SPECS[id].label}
              </button>
            ))}
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              {spec.formula}
            </span>
          </div>

          <div style={{ background: 'var(--bg-stage)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.5rem' }}>
            <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={`Taylor approximation of ${spec.label}`}>
              <defs>
                <clipPath id="tr-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <rect x={padL} y={padT} width={plotW} height={plotH} fill="var(--bg-subtle)" stroke="var(--border)" />
              <line x1={padL} y1={toY(0)} x2={padL + plotW} y2={toY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1={toX(0)} y1={padT} x2={toX(0)} y2={padT + plotH} stroke="var(--border-strong)" strokeWidth="1.2" />

              {/* True curve */}
              <path d={truePath} fill="none" stroke="var(--text)" strokeWidth="2.6" clipPath="url(#tr-clip)" />
              {/* Taylor polynomial */}
              <path d={polyPath} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="6 4" clipPath="url(#tr-clip)" style={animStyle} />

              {/* Evaluation vertical error bar */}
              {Number.isFinite(trueVal) && (
                <g clipPath="url(#tr-clip)">
                  <line
                    x1={toX(clampedX)}
                    y1={toY(trueVal)}
                    x2={toX(clampedX)}
                    y2={toY(polyVal)}
                    stroke="var(--danger)"
                    strokeWidth="2.6"
                  />
                  <circle cx={toX(clampedX)} cy={toY(trueVal)} r="4.5" fill="var(--text)" />
                  <circle cx={toX(clampedX)} cy={toY(polyVal)} r="4.5" fill="var(--accent)" />
                </g>
              )}

              <text x={padL + 10} y={padT + 18} fontSize="11" fontWeight="700" fill="var(--text)">— True f(x)</text>
              <text x={padL + 95} y={padT + 18} fontSize="11" fontWeight="700" fill="var(--accent)">--- P{degree}(x)</text>
              <text x={padL + 172} y={padT + 18} fontSize="11" fontWeight="700" fill="var(--danger)">| Error |Rₙ(x)|</text>
              <text x={toX(clampedX)} y={svgH - 10} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">
                x={clampedX.toFixed(2)}
              </text>
            </svg>
          </div>

          <div className="lab-grid-2">
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Polynomial degree n</span>
                <strong className="mono tabular">n = {degree}</strong>
              </div>
              <input type="range" min={0} max={8} step={1} value={degree} onChange={(e) => setDegree(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Test point x</span>
                <strong className="mono tabular">{clampedX.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min={spec.xMin + 0.1}
                max={spec.xMax - 0.1}
                step={0.05}
                value={clampedX}
                onChange={(e) => setEvalX(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">True f(x) vs P{degree}(x)</div>
              <div className="mono tabular" style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                {Number.isFinite(trueVal) ? trueVal.toFixed(5) : 'undefined'} vs {polyVal.toFixed(5)}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Actual Error |Rₙ(x)|</div>
              <div className="mono tabular" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--danger)' }}>
                {Number.isFinite(actualErr) ? actualErr.toExponential(2) : '—'}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Lagrange Upper Bound</div>
              <div className="mono tabular" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--ok)' }}>
                {bound !== null ? bound.toExponential(2) : 'N/A (beyond pole)'}
              </div>
            </div>
          </div>

          <div className="lab-banner lab-banner--ok">
            <div style={{ fontSize: '0.82rem' }}>
              <strong>Convergence Note:</strong> {spec.rocNote}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.85rem' }}>
          <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.82rem' }}>
            Target: <strong className="mono">f(x) = x² sin(x) + exp(0.4x)</strong>. Compare exact forward-mode dual numbers (<span className="mono">a + bε, ε² = 0</span>) against naive forward/central finite differences as step <span className="mono">h = 10^k</span> shrinks.
          </div>

          <div className="lab-grid-2">
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Evaluation point x</span>
                <strong className="mono tabular">{dualX.toFixed(2)}</strong>
              </div>
              <input type="range" min={-2.0} max={3.0} step={0.1} value={dualX} onChange={(e) => setDualX(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Finite-difference step h</span>
                <strong className="mono tabular">10^{hExp}</strong>
              </div>
              <input type="range" min={-16} max={-1} step={1} value={hExp} onChange={(e) => setHExp(Number(e.target.value))} />
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
              <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Dual Number (Exact)</div>
              <div className="mono tabular" style={{ fontSize: '0.9rem', fontWeight: 700 }}>f′ = {dualRes.d.toFixed(12)}</div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                f(x) = {dualRes.v.toFixed(6)} · 0 truncation error
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Forward Diff (f(x+h)−f(x))/h</div>
              <div className="mono tabular" style={{ fontSize: '0.9rem', fontWeight: 700, color: fwdErr > 1e-4 ? 'var(--danger)' : 'var(--accent)' }}>
                err = {fwdErr.toExponential(2)}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Best near h ≈ √ε_mach ≈ 10⁻⁸
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Central Diff (f(x+h)−f(x−h))/2h</div>
              <div className="mono tabular" style={{ fontSize: '0.9rem', fontWeight: 700, color: cenErr > 1e-5 ? 'var(--danger)' : 'var(--purple)' }}>
                err = {cenErr.toExponential(2)}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Best near h ≈ ε_mach^(1/3) ≈ 10⁻⁵
              </div>
            </div>
          </div>

          <div className={`lab-banner ${hExp <= -14 ? 'lab-banner--danger' : 'lab-banner--warn'}`}>
            <div style={{ fontSize: '0.81rem' }}>
              {hExp <= -14
                ? 'CATASTROPHIC CANCELLATION: h is so tiny that x + h loses almost every bit of difference against x in FP64 — finite differences collapse while Dual Numbers remain exact to machine precision!'
                : hExp >= -2
                ? 'TRUNCATION ERROR: h is too large, so the secant chord lags far behind the true tangent slope. Slide h leftward to −8, then past −14 to witness the classic U-shaped error curve.'
                : 'SWEET SPOT REGION: Try pushing h down to 10⁻¹⁵ or 10⁻¹⁶ and watch finite-difference error explode back up to 100% — whereas dual numbers never take a subtraction!'}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Bonus: 1D Newton–Raphson Convergence on x² − 2 = 0 (Digits Double Each Step!)</div>
            <table className="state-trace-table" style={{ marginTop: '0.35rem' }}>
              <thead>
                <tr>
                  <th>Iter k</th>
                  <th>xₖ</th>
                  <th>g(xₖ) = xₖ² − 2</th>
                  <th>|xₖ − √2|</th>
                </tr>
              </thead>
              <tbody>
                {newtonRows.map((r) => (
                  <tr key={r.iter}>
                    <td className="mono">{r.iter}</td>
                    <td className="mono tabular">{r.x.toFixed(15)}</td>
                    <td className="mono tabular">{r.fx.toExponential(2)}</td>
                    <td className="mono tabular" style={{ color: r.err < 1e-12 ? 'var(--ok)' : 'var(--text)' }}>{r.err.toExponential(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
