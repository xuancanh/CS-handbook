import { useMemo, useState } from 'react';
import { RotateCcw, AreaChart, Infinity as InfinityIcon } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'riemann' | 'improper';
type IntFuncId = 'x2' | 'sin' | 'gauss';
type RuleId = 'darboux' | 'left' | 'mid' | 'trap';

interface IntSpec {
  id: IntFuncId;
  label: string;
  formula: string;
  a: number;
  b: number;
  yMax: number;
  exact: number;
  f: (x: number) => number;
}

function erfApprox(x: number): number {
  const sgn = x >= 0 ? 1 : -1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-ax * ax);
  return sgn * y;
}

const INT_SPECS: Record<IntFuncId, IntSpec> = {
  x2: {
    id: 'x2',
    label: 'x² on [0, 2]',
    formula: '∫₀² x² dx = 8/3 ≈ 2.66667',
    a: 0,
    b: 2,
    yMax: 4.3,
    exact: 8 / 3,
    f: (x) => x * x,
  },
  sin: {
    id: 'sin',
    label: 'sin(x) on [0, π]',
    formula: '∫₀^π sin(x) dx = 2.00000',
    a: 0,
    b: Math.PI,
    yMax: 1.2,
    exact: 2,
    f: (x) => Math.sin(x),
  },
  gauss: {
    id: 'gauss',
    label: 'e^(−x²) on [0, 2]',
    formula: '∫₀² e^(−x²) dx = (√π/2) erf(2) ≈ 0.88208',
    a: 0,
    b: 2,
    yMax: 1.15,
    exact: (Math.sqrt(Math.PI) / 2) * erfApprox(2),
    f: (x) => Math.exp(-x * x),
  },
};

function factNum(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function RiemannFtcIntegralLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('riemann');
  const [funcId, setFuncId] = useState<IntFuncId>('x2');
  const [rule, setRule] = useState<RuleId>('darboux');
  const [n, setN] = useState(6);

  const [pVal, setPVal] = useState(1.2);
  const [upperR, setUpperR] = useState(50);
  const [stirlingN, setStirlingN] = useState(8);

  const spec = INT_SPECS[funcId];
  const svgW = 680;
  const svgH = 235;
  const padL = 46;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const toX = (x: number) => padL + ((x - spec.a) / (spec.b - spec.a)) * plotW;
  const toY = (y: number) => padT + ((spec.yMax - y) / spec.yMax) * plotH;

  const { est, lower, upper, shapes, curvePath } = useMemo(() => {
    const dx = (spec.b - spec.a) / n;
    let sumEst = 0;
    let sumL = 0;
    let sumU = 0;
    const rects: { x0: number; x1: number; hEst: number; hMin: number; hMax: number; y0: number; y1: number }[] = [];

    for (let i = 0; i < n; i++) {
      const x0 = spec.a + i * dx;
      const x1 = x0 + dx;
      const y0 = spec.f(x0);
      const y1 = spec.f(x1);
      // sample inside subinterval for true min/max on monotonic/unimodal curves
      let fMin = Math.min(y0, y1);
      let fMax = Math.max(y0, y1);
      for (let j = 1; j < 10; j++) {
        const y = spec.f(x0 + (dx * j) / 10);
        if (y < fMin) fMin = y;
        if (y > fMax) fMax = y;
      }
      sumL += fMin * dx;
      sumU += fMax * dx;

      let hEst = y0;
      if (rule === 'left') hEst = y0;
      else if (rule === 'mid') hEst = spec.f((x0 + x1) / 2);
      else if (rule === 'trap') hEst = (y0 + y1) / 2;
      else hEst = (fMin + fMax) / 2;
      sumEst += hEst * dx;
      rects.push({ x0, x1, hEst, hMin: fMin, hMax: fMax, y0, y1 });
    }

    let d = '';
    const samples = 180;
    for (let i = 0; i <= samples; i++) {
      const x = spec.a + ((spec.b - spec.a) * i) / samples;
      const y = spec.f(x);
      d += i === 0 ? `M ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}` : ` L ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`;
    }
    return { est: sumEst, lower: sumL, upper: sumU, shapes: rects, curvePath: d };
  }, [spec, rule, n]);

  // Improper integral ∫_1^R x^(-p) dx
  const improperVal = useMemo(() => {
    if (Math.abs(pVal - 1) < 1e-4) return Math.log(upperR);
    return (Math.pow(upperR, 1 - pVal) - 1) / (1 - pVal);
  }, [pVal, upperR]);
  const converges = pVal > 1.001;
  const infLimit = converges ? 1 / (pVal - 1) : Infinity;

  const exactFact = factNum(stirlingN);
  const stirlingApprox = Math.sqrt(2 * Math.PI * stirlingN) * Math.pow(stirlingN / Math.E, stirlingN);
  const stirlingRelErr = Math.abs(exactFact - stirlingApprox) / exactFact;

  const anim = reducedMotion ? undefined : { transition: 'all 140ms ease' };

  return (
    <CustomLab
      title="Riemann / Darboux Integrator & Improper p-Test Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button type="button" className={`step-btn ${tab === 'riemann' ? 'active' : ''}`} onClick={() => setTab('riemann')}>
            <AreaChart size={13} /> Riemann &amp; Darboux
          </button>
          <button type="button" className={`step-btn ${tab === 'improper' ? 'active' : ''}`} onClick={() => setTab('improper')}>
            <InfinityIcon size={13} /> p-Test &amp; Stirling
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setFuncId('x2');
              setRule('darboux');
              setN(6);
              setPVal(1.2);
              setUpperR(50);
              setStirlingN(8);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'riemann' ? (
        <div style={{ display: 'grid', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
            {(Object.keys(INT_SPECS) as IntFuncId[]).map((id) => (
              <button key={id} type="button" className={`step-pill ${funcId === id ? 'active' : ''}`} onClick={() => setFuncId(id)}>
                {INT_SPECS[id].label}
              </button>
            ))}
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {(
                [
                  ['darboux', 'Darboux L/U'],
                  ['left', 'Left'],
                  ['mid', 'Midpoint'],
                  ['trap', 'Trapezoid'],
                ] as [RuleId, string][]
              ).map(([id, lbl]) => (
                <button key={id} type="button" className={`step-btn ${rule === id ? 'active' : ''}`} onClick={() => setRule(id)}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: 'var(--bg-stage)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.5rem' }}>
            <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginBottom: '0.3rem', paddingLeft: '0.35rem' }}>
              {spec.formula} · subinterval width Δx = {((spec.b - spec.a) / n).toFixed(4)}
            </div>
            <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={`Riemann sum plot for ${spec.label}`}>
              <rect x={padL} y={padT} width={plotW} height={plotH} fill="var(--bg-subtle)" stroke="var(--border)" />

              {shapes.map((s, idx) => {
                const sx0 = toX(s.x0);
                const sx1 = toX(s.x1);
                const w = sx1 - sx0;
                const yBase = toY(0);
                if (rule === 'darboux') {
                  return (
                    <g key={idx} style={anim}>
                      {/* Upper overhang */}
                      <rect x={sx0} y={toY(s.hMax)} width={w} height={Math.max(0, yBase - toY(s.hMax))} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1" opacity="0.9" />
                      {/* Lower safe bar */}
                      <rect x={sx0} y={toY(s.hMin)} width={w} height={Math.max(0, yBase - toY(s.hMin))} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" opacity="0.95" />
                    </g>
                  );
                }
                if (rule === 'trap') {
                  const pts = `${sx0.toFixed(1)},${yBase.toFixed(1)} ${sx0.toFixed(1)},${toY(s.y0).toFixed(1)} ${sx1.toFixed(1)},${toY(s.y1).toFixed(1)} ${sx1.toFixed(1)},${yBase.toFixed(1)}`;
                  return <polygon key={idx} points={pts} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.1" style={anim} />;
                }
                return (
                  <rect
                    key={idx}
                    x={sx0}
                    y={toY(s.hEst)}
                    width={w}
                    height={Math.max(0, yBase - toY(s.hEst))}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="1.1"
                    style={anim}
                  />
                );
              })}

              <path d={curvePath} fill="none" stroke="var(--text)" strokeWidth="2.6" />
              <text x={padL} y={svgH - 10} fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">a={spec.a}</text>
              <text x={padL + plotW} y={svgH - 10} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">b={spec.b === Math.PI ? 'π' : spec.b}</text>
            </svg>
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Number of subintervals n</span>
              <strong className="mono tabular">n = {n}</strong>
            </div>
            <input type="range" min={2} max={40} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
          </label>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">{rule === 'darboux' ? 'Lower L(f,P) / Upper U(f,P)' : 'Quadrature Estimate'}</div>
              <div className="mono tabular" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent)' }}>
                {rule === 'darboux' ? `${lower.toFixed(4)} ≤ I ≤ ${upper.toFixed(4)}` : est.toFixed(6)}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">{rule === 'darboux' ? 'Darboux Gap U − L' : 'Absolute Error |est − exact|'}</div>
              <div className="mono tabular" style={{ fontSize: '0.9rem', fontWeight: 700, color: rule === 'darboux' ? 'var(--warn)' : 'var(--danger)' }}>
                {rule === 'darboux' ? (upper - lower).toFixed(5) : Math.abs(est - spec.exact).toExponential(2)}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Exact Integral</div>
              <div className="mono tabular" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--ok)' }}>
                {spec.exact.toFixed(6)}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.85rem' }}>
          <div className="lab-grid-2">
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Exponent p in ∫₁^R x^(−p) dx</span>
                <strong className="mono tabular">p = {pVal.toFixed(2)}</strong>
              </div>
              <input type="range" min={0.5} max={2.5} step={0.05} value={pVal} onChange={(e) => setPVal(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Upper cutoff R</span>
                <strong className="mono tabular">R = {upperR}</strong>
              </div>
              <input type="range" min={5} max={1000} step={5} value={upperR} onChange={(e) => setUpperR(Number(e.target.value))} />
            </label>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Partial Integral ∫₁^{upperR} x^(−{pVal.toFixed(2)}) dx</div>
              <div className="mono tabular" style={{ fontSize: '1.05rem', fontWeight: 700, color: converges ? 'var(--ok)' : 'var(--danger)' }}>
                {improperVal.toFixed(4)}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                {converges
                  ? `CONVERGES as R → ∞ to 1/(p − 1) = ${infLimit.toFixed(4)}`
                  : Math.abs(pVal - 1) < 0.01
                  ? 'DIVERGES logarithmically: ln(R) → +∞ (knife-edge p = 1!)'
                  : 'DIVERGES as power law: R^(1−p)/(1−p) → +∞'}
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Stirling Bound: n! ≈ √(2πn)(n/e)ⁿ</div>
              <label className="slider-control" style={{ marginTop: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem' }}>
                  <span>Integer n</span>
                  <strong className="mono">n = {stirlingN}</strong>
                </div>
                <input type="range" min={1} max={18} step={1} value={stirlingN} onChange={(e) => setStirlingN(Number(e.target.value))} />
              </label>
              <div className="mono tabular" style={{ fontSize: '0.8rem', marginTop: '0.35rem' }}>
                exact = {exactFact.toExponential(4)} · approx = {stirlingApprox.toExponential(4)}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--ok)', marginTop: '0.15rem' }}>
                rel error = {(stirlingRelErr * 100).toFixed(3)}% (≈ 1/(12n) = {((1 / (12 * stirlingN)) * 100).toFixed(3)}%)
              </div>
            </div>
          </div>

          <div className={`lab-banner ${converges ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
            <div style={{ fontSize: '0.82rem' }}>
              {converges
                ? `Even though the region stretches out to infinity, p = ${pVal.toFixed(2)} > 1 decays fast enough to trap finite area ${infLimit.toFixed(4)}.`
                : `Warning: p = ${pVal.toFixed(2)} ≤ 1 decays too slowly — the tail area keeps growing forever as R increases! (Remember on (0, 1] the rule FLIPS: convergent iff p < 1.)`}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
