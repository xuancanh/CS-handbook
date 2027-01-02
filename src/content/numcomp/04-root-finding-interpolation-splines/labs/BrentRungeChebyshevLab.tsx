import { useMemo, useState } from 'react';
import { Spline, Target } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface RootProblem {
  id: 'sqrt2' | 'mult' | 'flat';
  label: string;
  f: (x: number) => number;
  df: (x: number) => number;
  a: number;
  b: number;
  x0: number;
  root: number;
}

const ROOT_PROBLEMS: RootProblem[] = [
  {
    id: 'sqrt2',
    label: 'x² − 2 = 0 (simple root)',
    f: (x) => x * x - 2,
    df: (x) => 2 * x,
    a: 1,
    b: 2,
    x0: 2,
    root: Math.SQRT2,
  },
  {
    id: 'mult',
    label: '(x − 1)³ = 0 (triple root)',
    f: (x) => (x - 1) ** 3,
    df: (x) => 3 * (x - 1) ** 2,
    a: 0,
    b: 2.3,
    x0: 2.3,
    root: 1,
  },
  {
    id: 'flat',
    label: 'eˣ − 4x = 0 (transcendental)',
    f: (x) => Math.exp(x) - 4 * x,
    df: (x) => Math.exp(x) - 4,
    a: 0,
    b: 1,
    x0: 0.9,
    root: 0.3574029561813889,
  },
];

function runBisection(p: RootProblem, maxIt = 14): number[] {
  let a = p.a;
  let b = p.b;
  let fa = p.f(a);
  const errs: number[] = [];
  for (let i = 0; i < maxIt; i++) {
    const m = 0.5 * (a + b);
    const fm = p.f(m);
    errs.push(Math.abs(m - p.root));
    if (fa * fm <= 0) {
      b = m;
    } else {
      a = m;
      fa = fm;
    }
  }
  return errs;
}

function runNewton(p: RootProblem, maxIt = 14): number[] {
  let x = p.x0;
  const errs: number[] = [];
  for (let i = 0; i < maxIt; i++) {
    errs.push(Math.abs(x - p.root));
    const dfx = p.df(x);
    if (Math.abs(dfx) < 1e-15) break;
    x -= p.f(x) / dfx;
  }
  return errs;
}

function runSecant(p: RootProblem, maxIt = 14): number[] {
  let x0 = p.a;
  let x1 = p.b;
  let f0 = p.f(x0);
  let f1 = p.f(x1);
  const errs: number[] = [];
  for (let i = 0; i < maxIt; i++) {
    errs.push(Math.abs(x1 - p.root));
    const denom = f1 - f0;
    if (Math.abs(denom) < 1e-15) break;
    const x2 = x1 - (f1 * (x1 - x0)) / denom;
    x0 = x1;
    f0 = f1;
    x1 = x2;
    f1 = p.f(x1);
  }
  return errs;
}

function runBrent(p: RootProblem, maxIt = 14): number[] {
  let a = p.a;
  let b = p.b;
  let fa = p.f(a);
  let fb = p.f(b);
  let c = a;
  let fc = fa;
  let d = b - a;
  let e = d;
  const errs: number[] = [];
  for (let i = 0; i < maxIt; i++) {
    if ((fb > 0 && fc > 0) || (fb < 0 && fc < 0)) {
      c = a;
      fc = fa;
      d = b - a;
      e = d;
    }
    if (Math.abs(fc) < Math.abs(fb)) {
      a = b; b = c; c = a;
      fa = fb; fb = fc; fc = fa;
    }
    errs.push(Math.abs(b - p.root));
    if (Math.abs(fb) < 1e-15) break;
    const tol = 2e-15 * Math.abs(b) + 1e-15;
    const xm = 0.5 * (c - b);
    if (Math.abs(xm) <= tol) break;
    if (Math.abs(e) >= tol && Math.abs(fa) > Math.abs(fb)) {
      const s = fb / fa;
      let pp: number;
      let qq: number;
      if (a === c) {
        pp = 2 * xm * s;
        qq = 1 - s;
      } else {
        qq = fa / fc;
        const r = fb / fc;
        pp = s * (2 * xm * qq * (qq - r) - (b - a) * (r - 1));
        qq = (qq - 1) * (r - 1) * (s - 1);
      }
      if (pp > 0) qq = -qq;
      pp = Math.abs(pp);
      const min1 = 3 * xm * qq - Math.abs(tol * qq);
      const min2 = Math.abs(e * qq);
      if (2 * pp < Math.min(min1, min2)) {
        e = d;
        d = pp / qq;
      } else {
        d = xm;
        e = d;
      }
    } else {
      d = xm;
      e = d;
    }
    a = b;
    fa = fb;
    if (Math.abs(d) > tol) b += d;
    else b += xm > 0 ? tol : -tol;
    fb = p.f(b);
  }
  return errs;
}

const runge = (x: number) => 1 / (1 + 25 * x * x);

function barycentricEval(xs: number[], ys: number[], x: number): number {
  const n = xs.length;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    if (Math.abs(x - xs[i]) < 1e-14) return ys[i];
    let w = 1;
    for (let j = 0; j < n; j++) {
      if (i !== j) w /= xs[i] - xs[j];
    }
    const term = w / (x - xs[i]);
    num += term * ys[i];
    den += term;
  }
  return num / den;
}

function naturalSplineBuild(xs: number[], ys: number[]) {
  const n = xs.length - 1;
  const h: number[] = Array.from({ length: n }, (_, i) => xs[i + 1] - xs[i]);
  const alpha: number[] = new Array(n).fill(0);
  for (let i = 1; i < n; i++) {
    alpha[i] = (3 / h[i]) * (ys[i + 1] - ys[i]) - (3 / h[i - 1]) * (ys[i] - ys[i - 1]);
  }
  const l = new Array(n + 1).fill(1);
  const mu = new Array(n + 1).fill(0);
  const z = new Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) {
    l[i] = 2 * (xs[i + 1] - xs[i - 1]) - h[i - 1] * mu[i - 1];
    mu[i] = h[i] / l[i];
    z[i] = (alpha[i] - h[i - 1] * z[i - 1]) / l[i];
  }
  const c = new Array(n + 1).fill(0);
  const b = new Array(n).fill(0);
  const d = new Array(n).fill(0);
  for (let j = n - 1; j >= 0; j--) {
    c[j] = z[j] - mu[j] * c[j + 1];
    b[j] = (ys[j + 1] - ys[j]) / h[j] - (h[j] * (c[j + 1] + 2 * c[j])) / 3;
    d[j] = (c[j + 1] - c[j]) / (3 * h[j]);
  }
  return (x: number) => {
    let i = 0;
    while (i < n - 1 && x > xs[i + 1]) i++;
    const dx = x - xs[i];
    return ys[i] + b[i] * dx + c[i] * dx * dx + d[i] * dx * dx * dx;
  };
}

export function BrentRungeChebyshevLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'roots' | 'runge'>('roots');
  const [probId, setProbId] = useState<RootProblem['id']>('sqrt2');
  const [deg, setDeg] = useState<number>(10);
  const [showEqui, setShowEqui] = useState<boolean>(true);
  const [showCheb, setShowCheb] = useState<boolean>(true);
  const [showSpline, setShowSpline] = useState<boolean>(true);

  const rootData = useMemo(() => {
    const p = ROOT_PROBLEMS.find((x) => x.id === probId) ?? ROOT_PROBLEMS[0];
    return {
      p,
      bis: runBisection(p, 14),
      newt: runNewton(p, 14),
      sec: runSecant(p, 14),
      brent: runBrent(p, 14),
    };
  }, [probId]);

  const interpData = useMemo(() => {
    const count = deg + 1;
    const eqX = Array.from({ length: count }, (_, i) => -1 + (2 * i) / deg);
    const eqY = eqX.map(runge);
    const chX = Array.from({ length: count }, (_, i) => Math.cos(((2 * i + 1) / (2 * count)) * Math.PI)).reverse();
    const chY = chX.map(runge);
    const splineFn = naturalSplineBuild(eqX, eqY);

    const samples = 140;
    const gridX = Array.from({ length: samples + 1 }, (_, i) => -1 + (2 * i) / samples);
    const trueY = gridX.map(runge);
    const equiY = gridX.map((x) => barycentricEval(eqX, eqY, x));
    const chebY = gridX.map((x) => barycentricEval(chX, chY, x));
    const splY = gridX.map(splineFn);

    const maxErr = (arr: number[]) =>
      arr.reduce((m, v, i) => Math.max(m, Math.abs(v - trueY[i])), 0);

    return {
      gridX,
      trueY,
      equiY,
      chebY,
      splY,
      errEqui: maxErr(equiY),
      errCheb: maxErr(chebY),
      errSpl: maxErr(splY),
    };
  }, [deg]);

  const rx = (i: number) => 52 + (i / 13) * 486;
  const ry = (err: number) => {
    const lg = Math.max(-15, Math.min(1, Math.log10(Math.max(err, 1e-16))));
    return 165 - ((lg + 15) / 16) * 140;
  };
  const errPoly = (arr: number[]) =>
    arr.map((e, i) => `${rx(i).toFixed(1)},${ry(e).toFixed(1)}`).join(' ');

  const ix = (x: number) => 46 + ((x + 1) / 2) * 490;
  const iy = (y: number) => {
    const yc = Math.max(-0.6, Math.min(1.4, y));
    return 165 - ((yc + 0.6) / 2.0) * 140;
  };
  const fnPoly = (arr: number[]) =>
    interpData.gridX.map((x, i) => `${ix(x).toFixed(1)},${iy(arr[i]).toFixed(1)}`).join(' ');

  const transition = reducedMotion ? 'none' : 'all 0.2s ease';

  return (
    <CustomLab
      title="Root-Finder Convergence Race & Runge / Chebyshev / Spline Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button type="button" className={`step-btn ${tab === 'roots' ? 'active' : ''}`} onClick={() => setTab('roots')}>
            <Target size={13} /> Root-Finder Race
          </button>
          <button type="button" className={`step-btn ${tab === 'runge' ? 'active' : ''}`} onClick={() => setTab('runge')}>
            <Spline size={13} /> Runge vs. Chebyshev
          </button>
        </div>
      }
    >
      {tab === 'roots' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {ROOT_PROBLEMS.map((prob) => (
              <button
                key={prob.id}
                type="button"
                className={`step-pill ${probId === prob.id ? 'active' : ''}`}
                onClick={() => setProbId(prob.id)}
              >
                {prob.label}
              </button>
            ))}
          </div>

          <div className="panel-box">
            <div className="panel-box-title">log₁₀ |x_k − r*| vs. Iteration k</div>
            <svg viewBox="0 0 560 192" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Log-scale convergence of Bisection, Secant, Newton, and Brent root finding">
              <line x1="52" y1="25" x2="52" y2="165" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="52" y1="165" x2="538" y2="165" stroke="var(--border-strong)" strokeWidth="1" />
              {[0, -5, -10, -15].map((tick) => {
                const y = 165 - ((tick + 15) / 16) * 140;
                return (
                  <g key={tick}>
                    <line x1="52" y1={y} x2="538" y2={y} stroke="var(--border)" strokeDasharray="3 3" />
                    <text x="46" y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">10^{tick}</text>
                  </g>
                );
              })}
              <text x="295" y="184" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Iteration k</text>

              <polyline fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 3" points={errPoly(rootData.bis)} style={{ transition }} />
              <polyline fill="none" stroke="var(--warn)" strokeWidth="2" points={errPoly(rootData.sec)} style={{ transition }} />
              <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={errPoly(rootData.newt)} style={{ transition }} />
              <polyline fill="none" stroke="var(--ok)" strokeWidth="2.5" points={errPoly(rootData.brent)} style={{ transition }} />

              <text x="64" y="18" fontSize="10.5" fill="var(--text-muted)">-- Bisection</text>
              <text x="155" y="18" fontSize="10.5" fill="var(--warn)">— Secant</text>
              <text x="230" y="18" fontSize="10.5" fill="var(--accent)">— Newton</text>
              <text x="308" y="18" fontSize="10.5" fill="var(--ok)">— Brent (brentq)</text>
            </svg>
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {probId === 'sqrt2'
              ? 'On a simple root, Newton hits 10⁻¹⁵ in just ~5 steps (doubling digits each step). Brent matches superlinear speed while keeping the bracket guarantee.'
              : probId === 'mult'
                ? 'On the triple root (x − 1)³ = 0, f′(r) = 0 breaks quadratic convergence: Newton collapses to a linear rate factor of 2/3 per step!'
                : 'Brent keeps a guaranteed bracket and automatically switches between inverse quadratic interpolation, secant, and bisection steps.'}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            <label style={{ fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <span>Degree n = <strong className="mono">{deg}</strong></span>
              <input type="range" min={4} max={16} step={2} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
            </label>
            <button type="button" className={`step-pill ${showEqui ? 'active' : ''}`} onClick={() => setShowEqui((v) => !v)}>Equispaced</button>
            <button type="button" className={`step-pill ${showCheb ? 'active' : ''}`} onClick={() => setShowCheb((v) => !v)}>Chebyshev</button>
            <button type="button" className={`step-pill ${showSpline ? 'active' : ''}`} onClick={() => setShowSpline((v) => !v)}>Cubic Spline</button>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Runge Function f(x) = 1 / (1 + 25x²) on [−1, 1] (clipped to [−0.6, 1.4])</div>
            <svg viewBox="0 0 560 190" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Runge function interpolated by equispaced polynomial, Chebyshev nodes, and natural cubic spline">
              <line x1="46" y1={iy(0)} x2="536" y2={iy(0)} stroke="var(--border)" strokeWidth="1" />
              <line x1={ix(0)} y1="25" x2={ix(0)} y2="165" stroke="var(--border)" strokeWidth="1" />
              <polyline fill="none" stroke="var(--text)" strokeWidth="2" strokeDasharray="5 3" points={fnPoly(interpData.trueY)} />
              {showEqui && <polyline fill="none" stroke="var(--danger)" strokeWidth="2" points={fnPoly(interpData.equiY)} />}
              {showCheb && <polyline fill="none" stroke="var(--accent)" strokeWidth="2.2" points={fnPoly(interpData.chebY)} />}
              {showSpline && <polyline fill="none" stroke="var(--ok)" strokeWidth="2.2" points={fnPoly(interpData.splY)} />}
              <text x="54" y="18" fontSize="10" fill="var(--text)">-- True f(x)</text>
              <text x="145" y="18" fontSize="10" fill="var(--danger)">— Equispaced (‖e‖∞={interpData.errEqui.toFixed(2)})</text>
              <text x="305" y="18" fontSize="10" fill="var(--accent)">— Chebyshev ({interpData.errCheb.toFixed(3)})</text>
              <text x="435" y="18" fontSize="10" fill="var(--ok)">— Spline ({interpData.errSpl.toFixed(3)})</text>
            </svg>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Slide <strong>n → 16</strong>: equispaced interpolation explodes violently at ±1 (Runge's phenomenon), while <strong>Chebyshev nodes</strong> cluster near the endpoints and <strong>cubic splines</strong> keep error tiny everywhere.
          </div>
        </div>
      )}
    </CustomLab>
  );
}
