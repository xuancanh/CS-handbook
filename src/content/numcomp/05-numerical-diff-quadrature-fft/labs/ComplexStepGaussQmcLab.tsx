import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'diff' | 'quad' | 'qmc';
type IntegrandId = 'smooth' | 'runge' | 'singular';

// Squire & Trapp (1998) classic benchmark: f(x) = exp(x) / (sin(x)^3 + cos(x)^3)
function fReal(x: number): number {
  const s = Math.sin(x);
  const c = Math.cos(x);
  return Math.exp(x) / (s * s * s + c * c * c);
}

// Exact analytical derivative of f(x)
function fPrimeExact(x: number): number {
  const e = Math.exp(x);
  const s = Math.sin(x);
  const c = Math.cos(x);
  const d = s * s * s + c * c * c;
  const dp = 3 * s * s * c - 3 * c * c * s;
  return (e * d - e * dp) / (d * d);
}

// Complex arithmetic helpers for genuine IEEE 754 complex-step evaluation
interface Cpx {
  re: number;
  im: number;
}
const cMul = (a: Cpx, b: Cpx): Cpx => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
const cAdd = (a: Cpx, b: Cpx): Cpx => ({ re: a.re + b.re, im: a.im + b.im });
const cDiv = (a: Cpx, b: Cpx): Cpx => {
  const den = b.re * b.re + b.im * b.im;
  return {
    re: (a.re * b.re + a.im * b.im) / den,
    im: (a.im * b.re - a.re * b.im) / den,
  };
};
const cExp = (z: Cpx): Cpx => {
  const m = Math.exp(z.re);
  return { re: m * Math.cos(z.im), im: m * Math.sin(z.im) };
};
const cSin = (z: Cpx): Cpx => ({
  re: Math.sin(z.re) * Math.cosh(z.im),
  im: Math.cos(z.re) * Math.sinh(z.im),
});
const cCos = (z: Cpx): Cpx => ({
  re: Math.cos(z.re) * Math.cosh(z.im),
  im: -Math.sin(z.re) * Math.sinh(z.im),
});
function fComplexStep(x: number, h: number): number {
  const z: Cpx = { re: x, im: h };
  const s = cSin(z);
  const c = cCos(z);
  const s3 = cMul(cMul(s, s), s);
  const c3 = cMul(cMul(c, c), c);
  const val = cDiv(cExp(z), cAdd(s3, c3));
  return val.im / h;
}

// Compute Gauss-Legendre nodes & weights on [-1, 1] via Newton-Raphson on P_n(x)
function gaussLegendre(n: number): { nodes: number[]; weights: number[] } {
  const nodes = new Array<number>(n);
  const weights = new Array<number>(n);
  const m = Math.floor((n + 1) / 2);
  for (let i = 0; i < m; i++) {
    let x = Math.cos((Math.PI * (i + 0.75)) / (n + 0.5));
    let dp = 0;
    for (let iter = 0; iter < 50; iter++) {
      let p0 = 1;
      let p1 = x;
      for (let k = 2; k <= n; k++) {
        const pk = ((2 * k - 1) * x * p1 - (k - 1) * p0) / k;
        p0 = p1;
        p1 = pk;
      }
      dp = (n * (x * p1 - p0)) / (x * x - 1);
      const dx = p1 / dp;
      x -= dx;
      if (Math.abs(dx) < 1e-15) break;
    }
    nodes[i] = -x;
    nodes[n - 1 - i] = x;
    const w = 2 / ((1 - x * x) * dp * dp);
    weights[i] = w;
    weights[n - 1 - i] = w;
  }
  return { nodes, weights };
}

// Clenshaw-Curtis weights on [-1, 1] for n+1 Chebyshev extrema (n >= 2)
function clenshawCurtis(m: number): { nodes: number[]; weights: number[] } {
  const n = Math.max(2, m - 1);
  const nodes = new Array<number>(n + 1);
  const weights = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) {
    const theta = (Math.PI * j) / n;
    nodes[j] = Math.cos(theta);
    let sum = 0;
    const kMax = Math.floor(n / 2);
    for (let k = 1; k <= kMax; k++) {
      const b = 2 * k === n ? 1 : 2;
      sum += (b / (4 * k * k - 1)) * Math.cos(2 * k * theta);
    }
    const c = j === 0 || j === n ? 1 : 2;
    weights[j] = (c / n) * (1 - sum);
  }
  return { nodes, weights };
}

function compositeTrapezoid(fn: (x: number) => number, n: number): number {
  const pts = Math.max(2, n);
  const h = 2 / (pts - 1);
  let sum = 0;
  for (let i = 0; i < pts; i++) {
    const x = -1 + i * h;
    const safeX = Math.max(-0.999999, Math.min(0.999999, x));
    const w = i === 0 || i === pts - 1 ? 0.5 * h : h;
    sum += w * fn(safeX);
  }
  return sum;
}

function tanhSinh(fn: (x: number) => number, n: number): number {
  const half = Math.max(2, Math.floor((n - 1) / 2));
  const tMax = 3.2;
  const h = tMax / half;
  const pi2 = Math.PI / 2;
  let sum = 0;
  for (let k = -half; k <= half; k++) {
    const t = k * h;
    const s = Math.sinh(t);
    const ch = Math.cosh(t);
    const arg = pi2 * s;
    if (Math.abs(arg) > 18) continue;
    const x = Math.tanh(arg);
    const chArg = Math.cosh(arg);
    const dx = (pi2 * ch) / (chArg * chArg);
    if (!Number.isFinite(dx) || 1 - Math.abs(x) === 0) continue;
    const val = fn(x);
    if (Number.isFinite(val)) sum += h * val * dx;
  }
  return sum;
}

const INTEGRANDS: Record<
  IntegrandId,
  { label: string; texLabel: string; exact: number; fn: (x: number) => number; note: string }
> = {
  smooth: {
    label: 'Smooth: exp(x)',
    texLabel: '∫₋₁¹ eˣ dx',
    exact: Math.E - 1 / Math.E,
    fn: (x) => Math.exp(x),
    note: 'Analytic everywhere: Gauss-Legendre hits ~1e-15 by n = 14.',
  },
  runge: {
    label: 'Runge: 1 / (1 + 25x²)',
    texLabel: '∫₋₁¹ 1/(1+25x²) dx',
    exact: (2 * Math.atan(5)) / 5,
    fn: (x) => 1 / (1 + 25 * x * x),
    note: 'Poles near ±0.2i slow spectral convergence, yet Gauss & CC still beat trapezoid.',
  },
  singular: {
    label: 'Singular: 1 / √(1 − x²)',
    texLabel: '∫₋₁¹ 1/√(1−x²) dx = π',
    exact: Math.PI,
    fn: (x) => 1 / Math.sqrt(Math.max(1e-30, 1 - x * x)),
    note: 'Endpoint blowup crushes uniform grids; Tanh-Sinh clusters nodes exponentially near ±1.',
  },
};

function vanDerCorput(idx: number, base: number): number {
  let result = 0;
  let f = 1 / base;
  let i = idx;
  while (i > 0) {
    result += f * (i % base);
    i = Math.floor(i / base);
    f /= base;
  }
  return result;
}

// Deterministic pseudo-random LCG for reproducible MC demo
function generatePrngPoints(n: number): [number, number][] {
  let seed = 133742;
  const next = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: n }, () => [next(), next()]);
}

function generateHaltonPoints(n: number): [number, number][] {
  return Array.from({ length: n }, (_, i) => [
    vanDerCorput(i + 1, 2),
    vanDerCorput(i + 1, 3),
  ]);
}

// Quarter-circle indicator test + smooth bivariate polynomial on [0,1]^2
function qmcTarget(x: number, y: number): number {
  return Math.exp(-(x * x + y * y));
}
// High-accuracy reference via 20x20 Gauss-Legendre on [0,1]^2
const EXACT_2D = (() => {
  const gl = gaussLegendre(20);
  let s = 0;
  for (let i = 0; i < 20; i++) {
    const x = 0.5 * (gl.nodes[i] + 1);
    for (let j = 0; j < 20; j++) {
      const y = 0.5 * (gl.nodes[j] + 1);
      s += 0.25 * gl.weights[i] * gl.weights[j] * qmcTarget(x, y);
    }
  }
  return s;
})();

const fmtSci = (v: number) => {
  if (!Number.isFinite(v)) return 'NaN';
  if (v === 0) return '0.00e+0';
  return v.toExponential(2);
};

export function ComplexStepGaussQmcLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('diff');
  const [logH, setLogH] = useState<number>(-8);
  const [integrandId, setIntegrandId] = useState<IntegrandId>('singular');
  const [quadN, setQuadN] = useState<number>(21);
  const [qmcN, setQmcN] = useState<number>(128);

  const x0 = 1.5;
  const exactDeriv = useMemo(() => fPrimeExact(x0), []);

  const diffCurve = useMemo(() => {
    const pts: { k: number; h: number; fwd: number; ctr: number; cpx: number }[] = [];
    for (let k = -1; k >= -16; k -= 0.5) {
      const h = Math.pow(10, k);
      const fwd = Math.abs((fReal(x0 + h) - fReal(x0)) / h - exactDeriv) / Math.abs(exactDeriv);
      const ctr =
        Math.abs((fReal(x0 + h) - fReal(x0 - h)) / (2 * h) - exactDeriv) / Math.abs(exactDeriv);
      const cpx = Math.abs(fComplexStep(x0, h) - exactDeriv) / Math.abs(exactDeriv);
      pts.push({
        k,
        h,
        fwd: Math.max(1e-16, fwd),
        ctr: Math.max(1e-16, ctr),
        cpx: Math.max(1e-16, cpx),
      });
    }
    return pts;
  }, [exactDeriv]);

  const currentDiff = useMemo(() => {
    const h = Math.pow(10, logH);
    const fwdVal = (fReal(x0 + h) - fReal(x0)) / h;
    const ctrVal = (fReal(x0 + h) - fReal(x0 - h)) / (2 * h);
    const cpxVal = fComplexStep(x0, h);
    return {
      h,
      fwdErr: Math.abs(fwdVal - exactDeriv) / Math.abs(exactDeriv),
      ctrErr: Math.abs(ctrVal - exactDeriv) / Math.abs(exactDeriv),
      cpxErr: Math.abs(cpxVal - exactDeriv) / Math.abs(exactDeriv),
    };
  }, [logH, exactDeriv]);

  const quadResults = useMemo(() => {
    const spec = INTEGRANDS[integrandId];
    const trap = compositeTrapezoid(spec.fn, quadN);
    const gl = gaussLegendre(quadN);
    let glSum = 0;
    for (let i = 0; i < gl.nodes.length; i++) {
      glSum += gl.weights[i] * spec.fn(gl.nodes[i]);
    }
    const cc = clenshawCurtis(quadN);
    let ccSum = 0;
    for (let i = 0; i < cc.nodes.length; i++) {
      const safeX = Math.max(-0.999999999999, Math.min(0.999999999999, cc.nodes[i]));
      ccSum += cc.weights[i] * spec.fn(safeX);
    }
    const ts = tanhSinh(spec.fn, quadN);
    return {
      spec,
      rows: [
        { name: 'Trapezoid (Newton-Cotes)', val: trap, err: Math.abs(trap - spec.exact), tone: 'var(--warn)' },
        { name: 'Clenshaw-Curtis (Chebyshev)', val: ccSum, err: Math.abs(ccSum - spec.exact), tone: 'var(--accent)' },
        { name: 'Gauss-Legendre', val: glSum, err: Math.abs(glSum - spec.exact), tone: 'var(--teal)' },
        { name: 'Tanh-Sinh (Double-Exp)', val: ts, err: Math.abs(ts - spec.exact), tone: 'var(--ok)' },
      ],
    };
  }, [integrandId, quadN]);

  const qmcData = useMemo(() => {
    const prng = generatePrngPoints(qmcN);
    const halton = generateHaltonPoints(qmcN);
    let prngSum = 0;
    let haltonSum = 0;
    for (let i = 0; i < qmcN; i++) {
      prngSum += qmcTarget(prng[i][0], prng[i][1]);
      haltonSum += qmcTarget(halton[i][0], halton[i][1]);
    }
    return {
      prng,
      halton,
      mcErr: Math.abs(prngSum / qmcN - EXACT_2D),
      qmcErr: Math.abs(haltonSum / qmcN - EXACT_2D),
    };
  }, [qmcN]);

  const mapDiffX = (k: number) => 60 + ((k + 16) / 15) * 600;
  const mapDiffY = (err: number) => {
    const le = Math.max(-16, Math.min(0, Math.log10(Math.max(1e-16, err))));
    return 20 + ((-le) / 16) * 185;
  };
  const makePath = (sel: (p: { fwd: number; ctr: number; cpx: number }) => number) =>
    diffCurve
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapDiffX(p.k).toFixed(1)} ${mapDiffY(sel(p)).toFixed(1)}`)
      .join(' ');

  return (
    <CustomLab
      title="Complex-Step, Quadrature & QMC Workbench"
      badge="Live IEEE 754"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className={`step-btn ${tab === 'diff' ? 'active' : ''}`} onClick={() => setTab('diff')}>
            1. Diff Step Cliff
          </button>
          <button type="button" className={`step-btn ${tab === 'quad' ? 'active' : ''}`} onClick={() => setTab('quad')}>
            2. Quadrature Shootout
          </button>
          <button type="button" className={`step-btn ${tab === 'qmc' ? 'active' : ''}`} onClick={() => setTab('qmc')}>
            3. Halton QMC vs. MC
          </button>
        </div>
      }
    >
      {tab === 'diff' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2" style={{ alignItems: 'center' }}>
            <label className="slider-control">
              <span>
                Step size <span className="mono">h = 10^{logH.toFixed(1)}</span> ({fmtSci(currentDiff.h)}) at x = 1.5
              </span>
              <input
                type="range"
                min={-16}
                max={-1}
                step={0.5}
                value={logH}
                onChange={(e) => setLogH(Number(e.target.value))}
              />
            </label>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Test function: <span className="mono">f(x) = e^x / (sin³x + cos³x)</span> (Squire &amp; Trapp 1998).
              Exact <span className="mono">f&apos;(1.5) ≈ {exactDeriv.toFixed(6)}</span>.
            </div>
          </div>

          <div className="panel-box">
            <svg viewBox="0 0 700 245" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Log-log relative error of forward, central, and complex-step differentiation vs step size h">
              {/* Grid lines */}
              {[0, -4, -8, -12, -16].map((le) => {
                const y = 20 + ((-le) / 16) * 185;
                return (
                  <g key={le}>
                    <line x1="60" y1={y} x2="660" y2={y} stroke="var(--border)" strokeDasharray="3 3" />
                    <text x="52" y={y + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                      10^{le}
                    </text>
                  </g>
                );
              })}
              {[-16, -12, -8, -5, -1].map((k) => {
                const x = mapDiffX(k);
                return (
                  <g key={k}>
                    <line x1={x} y1="20" x2={x} y2="205" stroke="var(--border)" strokeDasharray="2 4" />
                    <text x={x} y="222" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                      10^{k}
                    </text>
                  </g>
                );
              })}
              <text x="360" y="239" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                Step size h (smaller to the left ←)
              </text>
              <text x="15" y="112" textAnchor="middle" fontSize="11" fill="var(--text-muted)" transform="rotate(-90 15 112)">
                Relative error
              </text>

              {/* Curves */}
              <path d={makePath((p) => p.fwd)} fill="none" stroke="var(--danger)" strokeWidth="2.2" />
              <path d={makePath((p) => p.ctr)} fill="none" stroke="var(--warn)" strokeWidth="2.2" />
              <path d={makePath((p) => p.cpx)} fill="none" stroke="var(--ok)" strokeWidth="2.6" />

              {/* Current cursor */}
              <line
                x1={mapDiffX(logH)}
                y1="16"
                x2={mapDiffX(logH)}
                y2="205"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                style={reducedMotion ? undefined : { transition: 'x1 0.12s, x2 0.12s' }}
              />
              <circle cx={mapDiffX(logH)} cy={mapDiffY(currentDiff.fwdErr)} r="4.5" fill="var(--danger)" />
              <circle cx={mapDiffX(logH)} cy={mapDiffY(currentDiff.ctrErr)} r="4.5" fill="var(--warn)" />
              <circle cx={mapDiffX(logH)} cy={mapDiffY(currentDiff.cpxErr)} r="4.5" fill="var(--ok)" />

              {/* Legend */}
              <rect x="440" y="14" width="215" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <line x1="452" y1="30" x2="472" y2="30" stroke="var(--danger)" strokeWidth="2.5" />
              <text x="480" y="34" fontSize="10.5" fill="var(--text)">Forward diff (O(ε¹/²))</text>
              <line x1="452" y1="47" x2="472" y2="47" stroke="var(--warn)" strokeWidth="2.5" />
              <text x="480" y="51" fontSize="10.5" fill="var(--text)">Central diff (O(ε²/³))</text>
              <line x1="452" y1="64" x2="472" y2="64" stroke="var(--ok)" strokeWidth="2.5" />
              <text x="480" y="68" fontSize="10.5" fill="var(--text)">Complex-step Im/h (O(ε))</text>
            </svg>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
              <div className="panel-box-title">Forward Difference</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--danger)' }}>
                {fmtSci(currentDiff.fwdErr)}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Optimal near h ≈ 10⁻⁸</div>
            </div>
            <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
              <div className="panel-box-title">Central Difference</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--warn)' }}>
                {fmtSci(currentDiff.ctrErr)}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Optimal near h ≈ 10⁻⁵·³</div>
            </div>
            <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
              <div className="panel-box-title">Complex-Step Im(f(x+ih))/h</div>
              <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ok)' }}>
                {fmtSci(currentDiff.cpxErr)}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Zero cancellation down to 10⁻¹⁶</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'quad' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2" style={{ alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {(Object.keys(INTEGRANDS) as IntegrandId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-btn ${integrandId === id ? 'active' : ''}`}
                  onClick={() => setIntegrandId(id)}
                >
                  {INTEGRANDS[id].label}
                </button>
              ))}
            </div>
            <label className="slider-control">
              <span>
                Function evaluations <span className="mono">n = {quadN}</span>
              </span>
              <input
                type="range"
                min={5}
                max={41}
                step={2}
                value={quadN}
                onChange={(e) => setQuadN(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-banner">
            <span style={{ fontSize: '0.84rem' }}>
              <strong>{quadResults.spec.texLabel}</strong> · Exact = <span className="mono">{quadResults.spec.exact.toFixed(12)}</span>
            </span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{quadResults.spec.note}</span>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {quadResults.rows.map((row) => {
              const logErr = Math.max(-16, Math.min(0, Math.log10(Math.max(1e-16, row.err))));
              const digits = Math.max(0, Math.min(16, -logErr));
              const pct = (digits / 16) * 100;
              return (
                <div key={row.name} style={{ display: 'grid', gridTemplateColumns: '210px 1fr 125px', gap: '0.75rem', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{row.name}</div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                      est {row.val.toFixed(8)}
                    </div>
                  </div>
                  <div style={{ height: 14, background: 'var(--bg-subtle)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${Math.max(3, pct)}%`,
                        background: row.tone,
                        borderRadius: 99,
                        transition: reducedMotion ? undefined : 'width 0.2s ease',
                      }}
                    />
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', textAlign: 'right' }}>
                    {digits.toFixed(1)} digits · {fmtSci(row.err)}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            Bar length shows accurate decimal digits (<span className="mono">-log₁₀|error|</span>, max 16 in IEEE 754 float64).
          </div>
        </div>
      )}

      {tab === 'qmc' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2" style={{ alignItems: 'center' }}>
            <label className="slider-control">
              <span>
                Sample count <span className="mono">N = {qmcN}</span> points on [0, 1]²
              </span>
              <input
                type="range"
                min={16}
                max={512}
                step={16}
                value={qmcN}
                onChange={(e) => setQmcN(Number(e.target.value))}
              />
            </label>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Integrand <span className="mono">exp(-(x²+y²))</span> · Exact ≈ <span className="mono">{EXACT_2D.toFixed(6)}</span>.
              Notice clusters/gaps in PRNG vs. uniform stratification in Halton(2, 3).
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">
                Pseudo-Random MC · Err = <span style={{ color: 'var(--warn)', textTransform: 'none' }}>{fmtSci(qmcData.mcErr)}</span>
              </div>
              <svg viewBox="0 0 240 240" style={{ width: '100%', maxWidth: 260, margin: '0 auto', display: 'block' }} role="img" aria-label="Pseudo-random Monte Carlo scatter plot showing clusters and empty gaps">
                <rect x="10" y="10" width="220" height="220" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                {[0.25, 0.5, 0.75].map((g) => (
                  <g key={g}>
                    <line x1={10 + 220 * g} y1="10" x2={10 + 220 * g} y2="230" stroke="var(--border)" />
                    <line x1="10" y1={10 + 220 * g} x2="230" y2={10 + 220 * g} stroke="var(--border)" />
                  </g>
                ))}
                {qmcData.prng.map(([x, y], i) => (
                  <circle key={i} cx={10 + x * 220} cy={230 - y * 220} r="2.2" fill="var(--warn)" opacity="0.82" />
                ))}
              </svg>
            </div>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">
                Halton(2, 3) QMC · Err = <span style={{ color: 'var(--ok)', textTransform: 'none' }}>{fmtSci(qmcData.qmcErr)}</span>
              </div>
              <svg viewBox="0 0 240 240" style={{ width: '100%', maxWidth: 260, margin: '0 auto', display: 'block' }} role="img" aria-label="Halton base 2 and 3 Quasi-Monte Carlo scatter plot showing even low-discrepancy coverage">
                <rect x="10" y="10" width="220" height="220" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                {[0.25, 0.5, 0.75].map((g) => (
                  <g key={g}>
                    <line x1={10 + 220 * g} y1="10" x2={10 + 220 * g} y2="230" stroke="var(--border)" />
                    <line x1="10" y1={10 + 220 * g} x2="230" y2={10 + 220 * g} stroke="var(--border)" />
                  </g>
                ))}
                {qmcData.halton.map(([x, y], i) => (
                  <circle key={i} cx={10 + x * 220} cy={230 - y * 220} r="2.2" fill="var(--ok)" opacity="0.85" />
                ))}
              </svg>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
