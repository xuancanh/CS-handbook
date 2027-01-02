import { useMemo, useState } from 'react';
import { RotateCcw, Sparkles, AlertTriangle, CheckCircle2, Binary } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type FuncId = 'linear' | 'quad' | 'hole' | 'osc' | 'jump';
type LabMode = 'epsdelta' | 'float';
type FloatFmt = 'fp64' | 'fp32' | 'bf16';

interface FuncSpec {
  id: FuncId;
  label: string;
  formula: string;
  c: number;
  L: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  hasLimit: boolean;
  f: (x: number) => number;
  safeDelta: (eps: number) => number | null;
  note: string;
}

const FUNCS: Record<FuncId, FuncSpec> = {
  linear: {
    id: 'linear',
    label: '2x + 1',
    formula: 'f(x) = 2x + 1,  c = 1,  L = 3',
    c: 1,
    L: 3,
    xMin: -0.2,
    xMax: 2.2,
    yMin: 0.4,
    yMax: 5.6,
    hasLimit: true,
    f: (x) => 2 * x + 1,
    safeDelta: (eps) => Math.min(1.1, eps / 2),
    note: 'Constant slope 2 means δ = ε / 2 always guarantees |f(x) − 3| < ε.',
  },
  quad: {
    id: 'quad',
    label: 'x²',
    formula: 'f(x) = x²,  c = 2,  L = 4',
    c: 2,
    L: 4,
    xMin: 0.4,
    xMax: 3.6,
    yMin: 0.0,
    yMax: 9.0,
    hasLimit: true,
    f: (x) => x * x,
    safeDelta: (eps) => Math.min(1.0, eps / 5),
    note: 'Slope grows to the right of c = 2. Clamping δ ≤ 1 gives |x + 2| < 5, so δ = min(1, ε / 5) works.',
  },
  hole: {
    id: 'hole',
    label: '(x²−1)/(x−1)',
    formula: 'f(x) = (x² − 1)/(x − 1),  c = 1,  L = 2',
    c: 1,
    L: 2,
    xMin: -0.4,
    xMax: 2.4,
    yMin: 0.4,
    yMax: 3.6,
    hasLimit: true,
    f: (x) => x + 1, // punctured at x = 1 in plot & sampling
    safeDelta: (eps) => Math.min(1.1, eps),
    note: 'Undefined at x = 1 (removable hole), yet the limit still equals 2 because 0 < |x − 1| < δ excludes x = 1.',
  },
  osc: {
    id: 'osc',
    label: 'sin(1/x)',
    formula: 'f(x) = sin(1/x),  c = 0,  candidate L = 0',
    c: 0,
    L: 0,
    xMin: -1.1,
    xMax: 1.1,
    yMin: -1.45,
    yMax: 1.45,
    hasLimit: false,
    f: (x) => (Math.abs(x) < 1e-6 ? NaN : Math.sin(1 / x)),
    safeDelta: () => null,
    note: 'No matter how tiny δ > 0 is, sin(1/x) hits both +1 and −1 inside (0, δ). For ε < 1, NO valid δ exists.',
  },
  jump: {
    id: 'jump',
    label: '⌊x⌋ (floor)',
    formula: 'f(x) = ⌊x⌋,  c = 1,  candidate L = 1',
    c: 1,
    L: 1,
    xMin: -0.2,
    xMax: 2.2,
    yMin: -0.5,
    yMax: 2.5,
    hasLimit: false,
    f: (x) => Math.floor(x),
    safeDelta: (eps) => (eps > 1.0 ? 0.5 : null),
    note: 'Left limit is 0 while right limit is 1. When ε ≤ 1, every window around x = 1 leaks points at height 0.',
  },
};

const FLOAT_SPECS: Record<
  FloatFmt,
  { name: string; mantissaBits: number; expBits: number; eps: number; maxExpArg: number; minSubnormal: string; maxFinite: string; color: string }
> = {
  fp64: {
    name: 'float64 (FP64)',
    mantissaBits: 52,
    expBits: 11,
    eps: 2.220446049250313e-16,
    maxExpArg: 709.78,
    minSubnormal: '4.94e−324',
    maxFinite: '1.80e+308',
    color: 'var(--ok)',
  },
  fp32: {
    name: 'float32 (FP32)',
    mantissaBits: 23,
    expBits: 8,
    eps: 1.1920928955078125e-7,
    maxExpArg: 88.72,
    minSubnormal: '1.40e−45',
    maxFinite: '3.40e+38',
    color: 'var(--accent)',
  },
  bf16: {
    name: 'bfloat16 (BF16)',
    mantissaBits: 7,
    expBits: 8,
    eps: 0.0078125, // 2^-7
    maxExpArg: 88.72,
    minSubnormal: '9.18e−41',
    maxFinite: '3.39e+38',
    color: 'var(--warn)',
  },
};

function fmtNum(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return String(n);
  return n.toFixed(digits);
}

function quantizeToMantissa(x: number, mantissaBits: number): number {
  if (x === 0 || !Number.isFinite(x)) return x;
  const exp = Math.floor(Math.log2(Math.abs(x)));
  const ulp = Math.pow(2, exp - mantissaBits);
  return Math.round(x / ulp) * ulp;
}

export function EpsilonDeltaLimitLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('epsdelta');
  const [funcId, setFuncId] = useState<FuncId>('quad');
  const [eps, setEps] = useState(0.7);
  const [delta, setDelta] = useState(0.28);

  const [floatFmt, setFloatFmt] = useState<FloatFmt>('bf16');
  const [expX, setExpX] = useState(84);
  const [baseXExp, setBaseXExp] = useState(0); // 10^baseXExp

  const spec = FUNCS[funcId];

  const svgW = 680;
  const svgH = 260;
  const padL = 52;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const toX = (x: number) => padL + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * plotW;
  const toY = (y: number) => padT + ((spec.yMax - y) / (spec.yMax - spec.yMin)) * plotH;

  const analysis = useMemo(() => {
    const samples = funcId === 'osc' ? 1200 : 320;
    let firstFail: { x: number; y: number } | null = null;
    let maxErr = 0;
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const x = spec.c - delta + 2 * delta * t;
      if (Math.abs(x - spec.c) < 1e-6) continue;
      const y = spec.f(x);
      if (!Number.isFinite(y)) continue;
      const err = Math.abs(y - spec.L);
      if (err > maxErr) maxErr = err;
      if (err >= eps && firstFail === null) {
        firstFail = { x, y };
      }
    }
    // Check analytic extremes for oscillated sin(1/x) when delta is non-zero
    if (funcId === 'osc' && eps <= 1.0 && delta > 0) {
      const k = Math.max(1, Math.ceil((1 / delta) / (2 * Math.PI) + 0.5));
      const xPeak = 1 / (2 * Math.PI * k + Math.PI / 2);
      if (Math.abs(xPeak) < delta) {
        maxErr = 1;
        firstFail = { x: xPeak, y: 1 };
      }
    }
    if (funcId === 'jump' && eps <= 1.0 && delta > 0) {
      const xLeft = spec.c - Math.min(delta * 0.5, 0.2);
      maxErr = Math.max(maxErr, 1);
      firstFail = { x: xLeft, y: 0 };
    }
    return { valid: firstFail === null, firstFail, maxErr };
  }, [spec, funcId, eps, delta]);

  const curveSegments = useMemo(() => {
    if (funcId === 'jump') {
      return [
        { x1: -0.2, x2: 0.0, y: -1 },
        { x1: 0.0, x2: 1.0, y: 0 },
        { x1: 1.0, x2: 2.0, y: 1 },
        { x1: 2.0, x2: 2.2, y: 2 },
      ].map((seg) => `M ${toX(seg.x1).toFixed(1)} ${toY(seg.y).toFixed(1)} L ${toX(seg.x2).toFixed(1)} ${toY(seg.y).toFixed(1)}`);
    }
    const pts: string[] = [];
    const n = funcId === 'osc' ? 1400 : 220;
    let penDown = false;
    let d = '';
    for (let i = 0; i <= n; i++) {
      const x = spec.xMin + ((spec.xMax - spec.xMin) * i) / n;
      if (funcId === 'hole' && Math.abs(x - 1) < 0.025) {
        penDown = false;
        continue;
      }
      if (funcId === 'osc' && Math.abs(x) < 0.015) {
        penDown = false;
        continue;
      }
      const y = spec.f(x);
      if (!Number.isFinite(y) || y < spec.yMin - 0.5 || y > spec.yMax + 0.5) {
        penDown = false;
        continue;
      }
      const sx = toX(x).toFixed(1);
      const sy = toY(y).toFixed(1);
      d += penDown ? ` L ${sx} ${sy}` : `M ${sx} ${sy}`;
      penDown = true;
    }
    pts.push(d);
    return pts;
  }, [spec, funcId]);

  const fmtSpec = FLOAT_SPECS[floatFmt];
  const baseX = Math.pow(10, baseXExp);
  const ulpAtBase = useMemo(() => {
    const e = Math.floor(Math.log2(baseX));
    return Math.pow(2, e - fmtSpec.mantissaBits);
  }, [baseX, fmtSpec.mantissaBits]);
  const expOverflow = expX > fmtSpec.maxExpArg;

  // Step staircase for float quantization of f(x) = x near baseX
  const floatStairPath = useMemo(() => {
    const span = ulpAtBase * 8;
    const xStart = baseX - span / 2;
    const xEnd = baseX + span / 2;
    const toFX = (x: number) => 56 + ((x - xStart) / (xEnd - xStart)) * 596;
    const toFY = (y: number) => 176 - ((y - xStart) / (xEnd - xStart)) * 144;
    let d = '';
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const x = xStart + (span * i) / steps;
      const q = quantizeToMantissa(x, fmtSpec.mantissaBits);
      const sx = toFX(x).toFixed(1);
      const sy = toFY(q).toFixed(1);
      d += i === 0 ? `M ${sx} ${sy}` : ` L ${sx} ${sy}`;
    }
    return d;
  }, [baseX, ulpAtBase, fmtSpec.mantissaBits]);

  const handleSelectFunc = (id: FuncId) => {
    setFuncId(id);
    const next = FUNCS[id];
    const auto = next.safeDelta(eps);
    setDelta(auto ?? 0.35);
  };

  const handleAutoDelta = () => {
    const auto = spec.safeDelta(eps);
    if (auto !== null) setDelta(Number(auto.toFixed(2)));
  };

  const transitionStyle = reducedMotion ? undefined : { transition: 'all 180ms ease' };

  return (
    <CustomLab
      title="ε–δ Limit Game & IEEE 754 Float Cliff Explorer"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'epsdelta' ? 'active' : ''}`}
            onClick={() => setMode('epsdelta')}
          >
            ε–δ Challenge
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'float' ? 'active' : ''}`}
            onClick={() => setMode('float')}
          >
            <Binary size={13} /> Float Cliff
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setFuncId('quad');
              setEps(0.7);
              setDelta(0.28);
              setFloatFmt('bf16');
              setExpX(84);
              setBaseXExp(0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {mode === 'epsdelta' ? (
        <div style={{ display: 'grid', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
            {(Object.keys(FUNCS) as FuncId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${funcId === id ? 'active' : ''}`}
                onClick={() => handleSelectFunc(id)}
              >
                {FUNCS[id].label}
              </button>
            ))}
            <button
              type="button"
              className="step-btn primary"
              style={{ marginLeft: 'auto' }}
              disabled={spec.safeDelta(eps) === null}
              onClick={handleAutoDelta}
            >
              <Sparkles size={13} /> Auto-pick valid δ
            </button>
          </div>

          <div
            style={{
              background: 'var(--bg-stage)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.5rem',
            }}
          >
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem', paddingLeft: '0.35rem' }}>
              {spec.formula}
            </div>
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label={`Epsilon delta plot for ${spec.label}`}
            >
              {/* Clip plot region */}
              <defs>
                <clipPath id="ed-plot-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {/* Background grid box */}
              <rect x={padL} y={padT} width={plotW} height={plotH} fill="var(--bg-subtle)" stroke="var(--border)" />

              {/* Epsilon band (horizontal) */}
              <rect
                x={padL}
                y={Math.max(padT, toY(spec.L + eps))}
                width={plotW}
                height={Math.max(0, Math.min(padT + plotH, toY(spec.L - eps)) - Math.max(padT, toY(spec.L + eps)))}
                fill="var(--ok-soft)"
                opacity="0.85"
                clipPath="url(#ed-plot-clip)"
                style={transitionStyle}
              />

              {/* Delta band (vertical) */}
              <rect
                x={Math.max(padL, toX(spec.c - delta))}
                y={padT}
                width={Math.max(0, Math.min(padL + plotW, toX(spec.c + delta)) - Math.max(padL, toX(spec.c - delta)))}
                fill="var(--accent-soft)"
                opacity="0.72"
                clipPath="url(#ed-plot-clip)"
                style={transitionStyle}
              />

              {/* Intersection box (the safe target zone!) */}
              <rect
                x={Math.max(padL, toX(spec.c - delta))}
                y={Math.max(padT, toY(spec.L + eps))}
                width={Math.max(0, Math.min(padL + plotW, toX(spec.c + delta)) - Math.max(padL, toX(spec.c - delta)))}
                height={Math.max(0, Math.min(padT + plotH, toY(spec.L - eps)) - Math.max(padT, toY(spec.L + eps)))}
                fill="none"
                stroke={analysis.valid ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2"
                strokeDasharray="5 3"
                clipPath="url(#ed-plot-clip)"
                style={transitionStyle}
              />

              {/* Target L and c lines */}
              <line x1={padL} y1={toY(spec.L)} x2={padL + plotW} y2={toY(spec.L)} stroke="var(--ok)" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1={toX(spec.c)} y1={padT} x2={toX(spec.c)} y2={padT + plotH} stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />

              {/* Function curve */}
              {curveSegments.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  clipPath="url(#ed-plot-clip)"
                />
              ))}

              {/* Removable hole or limit target marker */}
              <circle
                cx={toX(spec.c)}
                cy={toY(spec.L)}
                r={funcId === 'hole' ? 5.5 : 4.5}
                fill={funcId === 'hole' ? 'var(--bg-stage)' : 'var(--ok)'}
                stroke={funcId === 'hole' ? 'var(--accent)' : 'var(--bg-stage)'}
                strokeWidth="2"
              />
              {funcId === 'jump' && (
                <>
                  <circle cx={toX(1)} cy={toY(0)} r={4.5} fill="var(--bg-stage)" stroke="var(--text)" strokeWidth="2" />
                  <circle cx={toX(1)} cy={toY(1)} r={4.5} fill="var(--text)" />
                </>
              )}

              {/* Failure witness point */}
              {analysis.firstFail && (
                <g>
                  <circle
                    cx={toX(analysis.firstFail.x)}
                    cy={Math.max(padT + 4, Math.min(padT + plotH - 4, toY(analysis.firstFail.y)))}
                    r="6"
                    fill="var(--danger)"
                    stroke="var(--bg-stage)"
                    strokeWidth="2"
                  />
                  <line
                    x1={toX(analysis.firstFail.x)}
                    y1={toY(spec.L)}
                    x2={toX(analysis.firstFail.x)}
                    y2={Math.max(padT + 4, Math.min(padT + plotH - 4, toY(analysis.firstFail.y)))}
                    stroke="var(--danger)"
                    strokeWidth="1.5"
                    strokeDasharray="2 2"
                  />
                </g>
              )}

              {/* Axis labels */}
              <text x={padL - 8} y={toY(spec.L) + 4} textAnchor="end" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
                L={spec.L}
              </text>
              <text x={padL - 8} y={Math.max(padT + 10, toY(spec.L + eps) + 4)} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                L+ε
              </text>
              <text x={padL - 8} y={Math.min(padT + plotH - 2, toY(spec.L - eps) + 4)} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                L−ε
              </text>
              <text x={toX(spec.c)} y={svgH - 12} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
                c={spec.c}
              </text>
              <text x={Math.max(padL + 16, toX(spec.c - delta))} y={svgH - 12} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                c−δ
              </text>
              <text x={Math.min(padL + plotW - 16, toX(spec.c + delta))} y={svgH - 12} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                c+δ
              </text>
            </svg>
          </div>

          <div className="lab-grid-2">
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Target tolerance ε (adversary sets)</span>
                <strong className="mono tabular">{fmtNum(eps, 2)}</strong>
              </div>
              <input
                type="range"
                min={0.1}
                max={1.5}
                step={0.05}
                value={eps}
                onChange={(e) => setEps(Number(e.target.value))}
              />
            </label>
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Input radius δ (your response)</span>
                <strong className="mono tabular">{fmtNum(delta, 2)}</strong>
              </div>
              <input
                type="range"
                min={0.02}
                max={1.1}
                step={0.02}
                value={delta}
                onChange={(e) => setDelta(Number(e.target.value))}
              />
            </label>
          </div>

          <div className={`lab-banner ${analysis.valid ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {analysis.valid ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div style={{ fontSize: '0.83rem' }}>
                <strong>
                  {analysis.valid
                    ? `PASS: Every sampled x with 0 < |x − ${spec.c}| < ${fmtNum(delta, 2)} stays inside L ± ${fmtNum(eps, 2)} (max |f(x) − L| = ${fmtNum(analysis.maxErr, 3)}). `
                    : `FAIL: Witness x = ${fmtNum(analysis.firstFail?.x ?? 0, 3)} yields f(x) = ${fmtNum(analysis.firstFail?.y ?? 0, 3)}, escaping L ± ${fmtNum(eps, 2)}. `}
                </strong>
                {spec.note}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {(['fp64', 'fp32', 'bf16'] as FloatFmt[]).map((fmt) => (
              <button
                key={fmt}
                type="button"
                className={`step-pill ${floatFmt === fmt ? 'active' : ''}`}
                onClick={() => setFloatFmt(fmt)}
              >
                {FLOAT_SPECS[fmt].name}
              </button>
            ))}
          </div>

          <div
            style={{
              background: 'var(--bg-stage)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.6rem',
            }}
          >
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Hardware quantization staircase of the identity function near <strong className="mono">x = 10^{baseXExp}</strong> — a finite computer CANNOT shrink δ below <strong className="mono">ulp(x)</strong>.
            </div>
            <svg viewBox="0 0 680 205" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Floating point quantization staircase">
              <rect x="56" y="32" width="596" height="144" fill="var(--bg-subtle)" stroke="var(--border)" />
              {/* Ideal continuous diagonal y = x */}
              <line x1="56" y1="176" x2="652" y2="32" stroke="var(--text-faint)" strokeWidth="1.5" strokeDasharray="5 4" />
              {/* Discrete staircase */}
              <path d={floatStairPath} fill="none" stroke={fmtSpec.color} strokeWidth="2.6" />
              <text x="68" y="50" fontSize="11" fill="var(--text-muted)">Dashed: Ideal real ℝ (smooth)</text>
              <text x="68" y="66" fontSize="11" fontWeight="700" fill={fmtSpec.color}>
                Solid: {fmtSpec.name} ({fmtSpec.mantissaBits} mantissa bits)
              </text>
              <text x="354" y="195" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Width = 8 × ulp({baseX.toExponential(0)}) = {(ulpAtBase * 8).toExponential(2)} · each cliff jump = {(ulpAtBase).toExponential(2)}
              </text>
            </svg>
          </div>

          <div className="lab-grid-2">
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Magnitude x = 10^k</span>
                <strong className="mono tabular">10^{baseXExp}</strong>
              </div>
              <input
                type="range"
                min={-6}
                max={12}
                step={1}
                value={baseXExp}
                onChange={(e) => setBaseXExp(Number(e.target.value))}
              />
            </label>
            <label className="slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Softmax logit exp(x) test</span>
                <strong className="mono tabular">x = {expX}</strong>
              </div>
              <input
                type="range"
                min={-10}
                max={720}
                step={2}
                value={expX}
                onChange={(e) => setExpX(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">ULP spacing at 10^{baseXExp}</div>
              <div className="mono tabular" style={{ fontSize: '0.95rem', fontWeight: 700, color: fmtSpec.color }}>
                {ulpAtBase.toExponential(3)}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                If 0 &lt; δ &lt; ulp/2, x + δ rounds right back to x!
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Max Finite / Min Subnormal</div>
              <div className="mono tabular" style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                {fmtSpec.maxFinite}
              </div>
              <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                subnormal floor: {fmtSpec.minSubnormal}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">exp({expX}) Status</div>
              <div
                className="mono tabular"
                style={{ fontSize: '0.95rem', fontWeight: 700, color: expOverflow ? 'var(--danger)' : 'var(--ok)' }}
              >
                {expOverflow ? '+Infinity (OVERFLOW!)' : expX <= 709 ? Math.exp(expX).toExponential(2) : '+Infinity'}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                threshold: x &gt; {fmtSpec.maxExpArg}
              </div>
            </div>
          </div>

          <div className={`lab-banner ${expOverflow ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <div style={{ fontSize: '0.82rem' }}>
              {expOverflow ? (
                <>
                  <strong>OVERFLOW CLIFF:</strong> In {fmtSpec.name}, <code>exp({expX})</code> exceeds max finite{' '}
                  <span className="mono">{fmtSpec.maxFinite}</span> and collapses to <code>+Inf</code>. Softmax{' '}
                  <code>exp(x) / sum(exp(x))</code> then evaluates <code>Inf / Inf = NaN</code> — always subtract{' '}
                  <code>max(x)</code> first!
                </>
              ) : (
                <>
                  <strong>FINITE:</strong> <code>exp({expX})</code> fits inside {fmtSpec.name} (overflow begins past{' '}
                  <span className="mono">x = {fmtSpec.maxExpArg}</span>). Notice BF16 shares FP32&apos;s 8-bit exponent range but only has 7 mantissa bits (≈ 0.8% relative step cliff).
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
