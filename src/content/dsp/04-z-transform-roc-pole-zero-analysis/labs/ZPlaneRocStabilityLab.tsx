import { useMemo, useRef, useState } from 'react';
import { Eye, RotateCcw, Sparkles } from 'lucide-react';
import { useSlidePlayback } from '@/components/SlideContext';

type RocMode = 'causal' | 'anti-causal' | 'two-sided';
type DragTarget = 'pole' | 'zero' | null;

const PLOT_SIZE = 320;
const PLOT_CX = PLOT_SIZE / 2;
const PLOT_CY = PLOT_SIZE / 2;
const PLOT_R = 2.0; // complex plane range [-2, +2]
const PX_PER_UNIT = (PLOT_SIZE / 2 - 26) / PLOT_R; // ~67 px per unit

const RESP_W = 420;
const RESP_H = 148;
const RESP_PAD = { top: 18, right: 16, bottom: 26, left: 42 };

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function toSvg(re: number, im: number): [number, number] {
  return [PLOT_CX + re * PX_PER_UNIT, PLOT_CY - im * PX_PER_UNIT];
}

function fromSvg(x: number, y: number): [number, number] {
  return [(x - PLOT_CX) / PX_PER_UNIT, (PLOT_CY - y) / PX_PER_UNIT];
}

function factorGroupDelay(
  omega: number,
  r: number,
  theta: number,
  isZero: boolean
): number {
  const diff = omega - theta;
  const c = Math.cos(diff);
  const denom = Math.max(1 + r * r - 2 * r * c, 1e-4);
  const num = r * r - r * c;
  return isZero ? num / denom : -num / denom;
}

function evalFactorComplex(omega: number, r: number, theta: number): [number, number] {
  // 1 - r e^{j theta} e^{-j omega} = (1 - r cos(omega - theta)) + j r sin(omega - theta)
  const diff = omega - theta;
  return [1 - r * Math.cos(diff), r * Math.sin(diff)];
}

function cmul(a: [number, number], b: [number, number]): [number, number] {
  return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
}

function cdiv(a: [number, number], b: [number, number]): [number, number] {
  const d = Math.max(b[0] * b[0] + b[1] * b[1], 1e-10);
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
}

function unwrapPhase(raw: number[]): number[] {
  const out = [raw[0] ?? 0];
  for (let i = 1; i < raw.length; i++) {
    let delta = raw[i] - raw[i - 1];
    while (delta > Math.PI) delta -= 2 * Math.PI;
    while (delta < -Math.PI) delta += 2 * Math.PI;
    out.push(out[i - 1] + delta);
  }
  return out;
}

function buildPolyline(
  vals: number[],
  yMin: number,
  yMax: number,
  innerW: number,
  innerH: number
): string {
  const n = vals.length;
  return vals
    .map((v, i) => {
      const x = RESP_PAD.left + (i / Math.max(1, n - 1)) * innerW;
      const clamped = clamp(v, yMin, yMax);
      const t = (clamped - yMin) / Math.max(yMax - yMin, 1e-6);
      const y = RESP_PAD.top + (1 - t) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function ZPlaneRocStabilityLab() {
  const { reducedMotion } = useSlidePlayback();
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [rp, setRp] = useState(0.76);
  const [tp, setTp] = useState(0.92); // radians
  const [rz, setRz] = useState(0.66);
  const [tz, setTz] = useState(2.15); // radians
  const [r3, setR3] = useState(1.28); // real pole for two-sided annulus mode
  const [rocMode, setRocMode] = useState<RocMode>('causal');
  const [comparePhase, setComparePhase] = useState(true);
  const [showVectors, setShowVectors] = useState(true);
  const [phaseView, setPhaseView] = useState<'gd' | 'phase'>('gd');
  const [probeOmega, setProbeOmega] = useState(0.92);
  const [dragTarget, setDragTarget] = useState<DragTarget>(null);

  const isTransition = reducedMotion ? 'none' : 'all 0.14s ease';

  // Effective ROC annulus bounds & BIBO stability
  const rocInfo = useMemo(() => {
    if (rocMode === 'causal') {
      const stable = rp < 1.0;
      return {
        label: `|z| > ${rp.toFixed(2)}`,
        rInner: rp,
        rOuter: PLOT_R * 1.45,
        stable,
        causal: true,
        sideLabel: 'Right-sided (causal)',
        note: stable
          ? 'Unit circle |z|=1 lies inside ROC → BIBO stable & causal.'
          : 'Pole at |z| ≥ 1 pushes ROC outside the unit circle → causal but unstable.',
      };
    }
    if (rocMode === 'anti-causal') {
      const stable = rp > 1.0;
      return {
        label: `|z| < ${rp.toFixed(2)}`,
        rInner: 0,
        rOuter: rp,
        stable,
        causal: false,
        sideLabel: 'Left-sided (anti-causal)',
        note: stable
          ? 'Unit circle |z|=1 lies inside ROC → BIBO stable but non-causal.'
          : 'Pole at |z| ≤ 1 keeps ROC inside the unit circle → anti-causal & unstable.',
      };
    }
    const rInner = Math.min(rp, r3);
    const rOuter = Math.max(rp, r3);
    const stable = rInner < 1.0 && 1.0 < rOuter;
    return {
      label: `${rInner.toFixed(2)} < |z| < ${rOuter.toFixed(2)}`,
      rInner,
      rOuter,
      stable,
      causal: false,
      sideLabel: 'Two-sided (annulus)',
      note: stable
        ? 'Unit circle |z|=1 lies inside the annulus → BIBO stable, two-sided impulse response.'
        : 'Unit circle |z|=1 falls outside the annulus → two-sided DTFT diverges (unstable).',
    };
  }, [rocMode, rp, r3]);

  // Minimum-phase and maximum-phase zero radii for comparison
  const rzMin = rz <= 1 ? rz : 1 / rz;
  const rzMax = rz <= 1 ? 1 / rz : rz;

  const response = useMemo(() => {
    const N = 161;
    const omegas: number[] = [];
    const magDb: number[] = [];
    const magMinDb: number[] = [];
    const phaseRaw: number[] = [];
    const phaseMinRaw: number[] = [];
    const phaseMaxRaw: number[] = [];
    const gd: number[] = [];
    const gdMin: number[] = [];
    const gdMax: number[] = [];

    for (let i = 0; i < N; i++) {
      const w = (i / (N - 1)) * Math.PI;
      omegas.push(w);

      // Denominator: conjugate pole pair (+ optional real pole in two-sided mode)
      let den = cmul(evalFactorComplex(w, rp, tp), evalFactorComplex(w, rp, -tp));
      let gdPoles = factorGroupDelay(w, rp, tp, false) + factorGroupDelay(w, rp, -tp, false);
      if (rocMode === 'two-sided') {
        den = cmul(den, evalFactorComplex(w, r3, 0));
        gdPoles += factorGroupDelay(w, r3, 0, false);
      }

      // Numerator: actual zeros (normalized so reflected min/max share identical |H(e^{jω})|)
      const numGain = rz <= 1 ? 1 : 1 / (rz * rz);
      const num = cmul(evalFactorComplex(w, rz, tz), evalFactorComplex(w, rz, -tz));
      const H = cdiv([num[0] * numGain, num[1] * numGain], den);
      const m = Math.hypot(H[0], H[1]);
      magDb.push(20 * Math.log10(Math.max(m, 1e-4)));
      phaseRaw.push(Math.atan2(H[1], H[0]));
      gd.push(gdPoles + factorGroupDelay(w, rz, tz, true) + factorGroupDelay(w, rz, -tz, true));

      // Minimum-phase counterpart (zeros at rzMin <= 1)
      const numMin = cmul(evalFactorComplex(w, rzMin, tz), evalFactorComplex(w, rzMin, -tz));
      const Hmin = cdiv(numMin, den);
      magMinDb.push(20 * Math.log10(Math.max(Math.hypot(Hmin[0], Hmin[1]), 1e-4)));
      phaseMinRaw.push(Math.atan2(Hmin[1], Hmin[0]));
      gdMin.push(
        gdPoles + factorGroupDelay(w, rzMin, tz, true) + factorGroupDelay(w, rzMin, -tz, true)
      );

      // Maximum-phase counterpart (zeros at rzMax >= 1, scaled by rzMin^2 so |H_max|=|H_min|)
      const maxGain = rzMin * rzMin;
      const numMax = cmul(evalFactorComplex(w, rzMax, tz), evalFactorComplex(w, rzMax, -tz));
      const Hmax = cdiv([numMax[0] * maxGain, numMax[1] * maxGain], den);
      phaseMaxRaw.push(Math.atan2(Hmax[1], Hmax[0]));
      gdMax.push(
        gdPoles + factorGroupDelay(w, rzMax, tz, true) + factorGroupDelay(w, rzMax, -tz, true)
      );
    }

    return {
      omegas,
      magDb,
      magMinDb,
      phase: unwrapPhase(phaseRaw),
      phaseMin: unwrapPhase(phaseMinRaw),
      phaseMax: unwrapPhase(phaseMaxRaw),
      gd,
      gdMin,
      gdMax,
    };
  }, [rp, tp, rz, tz, r3, rocMode, rzMin, rzMax]);

  const innerW = RESP_W - RESP_PAD.left - RESP_PAD.right;
  const innerH = RESP_H - RESP_PAD.top - RESP_PAD.bottom;
  const magMinY = -28;
  const magMaxY = 26;
  const gdMinY = -6;
  const gdMaxY = 18;
  const phaseValsAll = comparePhase
    ? [...response.phase, ...response.phaseMin, ...response.phaseMax]
    : response.phase;
  const rawPhMin = Math.min(...phaseValsAll, -Math.PI);
  const rawPhMax = Math.max(...phaseValsAll, Math.PI);
  const phPad = Math.max(0.4, (rawPhMax - rawPhMin) * 0.08);
  const phMinY = rawPhMin - phPad;
  const phMaxY = rawPhMax + phPad;

  // All-pass excess delay at probeOmega
  const excessDelayAtProbe = useMemo(() => {
    const t1 =
      (1 - rzMin * rzMin) /
      Math.max(1 + rzMin * rzMin - 2 * rzMin * Math.cos(probeOmega - tz), 1e-4);
    const t2 =
      (1 - rzMin * rzMin) /
      Math.max(1 + rzMin * rzMin - 2 * rzMin * Math.cos(probeOmega + tz), 1e-4);
    return t1 + t2;
  }, [rzMin, tz, probeOmega]);

  const probeIdx = Math.round((probeOmega / Math.PI) * (response.omegas.length - 1));
  const probeX = RESP_PAD.left + (probeOmega / Math.PI) * innerW;

  // Geometric vector lengths at probeOmega
  const [ux, uy] = toSvg(Math.cos(probeOmega), Math.sin(probeOmega));
  const pPos = toSvg(rp * Math.cos(tp), rp * Math.sin(tp));
  const pNeg = toSvg(rp * Math.cos(tp), -rp * Math.sin(tp));
  const zPos = toSvg(rz * Math.cos(tz), rz * Math.sin(tz));
  const zNeg = toSvg(rz * Math.cos(tz), -rz * Math.sin(tz));
  const zRefl = toSvg((1 / rz) * Math.cos(tz), (1 / rz) * Math.sin(tz));
  const p3Pos = toSvg(r3, 0);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragTarget || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = PLOT_SIZE / rect.width;
    const scaleY = PLOT_SIZE / rect.height;
    const sx = (e.clientX - rect.left) * scaleX;
    const sy = (e.clientY - rect.top) * scaleY;
    const [re, im] = fromSvg(sx, sy);
    const r = Math.hypot(re, im);
    const theta = clamp(Math.abs(Math.atan2(im, re)), 0.12, Math.PI - 0.12);
    if (dragTarget === 'pole') {
      setRp(Number(clamp(r, 0.1, 1.45).toFixed(2)));
      setTp(Number(theta.toFixed(2)));
    } else {
      setRz(Number(clamp(r, 0.55, 1.8).toFixed(2)));
      setTz(Number(theta.toFixed(2)));
    }
  };

  const resetPreset = (preset: 'resonant' | 'notch' | 'nonmin' | 'twosided') => {
    if (preset === 'resonant') {
      setRp(0.86);
      setTp(0.95);
      setRz(0.65);
      setTz(2.15);
      setRocMode('causal');
      setProbeOmega(0.95);
    } else if (preset === 'notch') {
      setRp(0.84);
      setTp(1.25);
      setRz(0.99);
      setTz(1.25);
      setRocMode('causal');
      setProbeOmega(1.25);
    } else if (preset === 'nonmin') {
      setRp(0.68);
      setTp(0.8);
      setRz(1.54);
      setTz(1.85);
      setRocMode('causal');
      setComparePhase(true);
      setProbeOmega(1.85);
    } else {
      setRp(0.62);
      setTp(0.75);
      setRz(0.72);
      setTz(2.35);
      setR3(1.28);
      setRocMode('two-sided');
      setProbeOmega(0.75);
    }
  };

  const annInnerPx = rocInfo.rInner * PX_PER_UNIT;
  const annOuterPx = rocInfo.rOuter * PX_PER_UNIT;
  const clipId = 'zplane-roc-clip';
  const maskId = 'zplane-roc-mask';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* Top Presets & ROC Mode Switcher */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {(['causal', 'anti-causal', 'two-sided'] as RocMode[]).map((m) => (
            <button
              key={m}
              type="button"
              className={`step-btn ${rocMode === m ? 'active' : ''}`}
              onClick={() => setRocMode(m)}
            >
              {m === 'causal'
                ? 'Causal (|z| > rₚ)'
                : m === 'anti-causal'
                ? 'Anti-causal (|z| < rₚ)'
                : 'Two-sided (annulus)'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          <button
            type="button"
            className="step-btn"
            onClick={() => resetPreset('resonant')}
          >
            Resonator
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => resetPreset('notch')}
          >
            Notch
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => resetPreset('nonmin')}
          >
            <Sparkles size={12} /> Non-Min Phase
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => resetPreset('twosided')}
          >
            Two-Sided Stable
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setRz(Number((1 / rz).toFixed(2)));
              setComparePhase(true);
            }}
            title="Reflect conjugate zero pair across the unit circle (z → 1/z*)"
          >
            <RotateCcw size={12} /> Reflect Zeros
          </button>
        </div>
      </div>

      {/* Live Stability & Phase Status Banner */}
      <div
        className={`lab-banner ${
          rocInfo.stable ? 'lab-banner--ok' : 'lab-banner--danger'
        }`}
      >
        <div style={{ fontSize: '0.82rem' }}>
          <strong>
            {rocInfo.sideLabel} · ROC: <span className="mono">{rocInfo.label}</span>
          </strong>{' '}
          — {rocInfo.note}
        </div>
        <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
          <span
            className="mono"
            style={{
              fontSize: '0.75rem',
              padding: '0.18rem 0.45rem',
              borderRadius: 'var(--radius-xs)',
              background: rz <= 1 ? 'var(--teal-soft)' : 'var(--purple-soft)',
              color: rz <= 1 ? 'var(--teal)' : 'var(--purple)',
              border: `1px solid ${rz <= 1 ? 'var(--teal-border)' : 'var(--purple-border)'}`,
            }}
          >
            {rz <= 1 ? 'Minimum-Phase (|z₀| ≤ 1)' : 'Non-Min / Max-Phase (|z₀| > 1)'}
          </span>
        </div>
      </div>

      {/* Main 2-column Interactive Workspace */}
      <div className="lab-grid-2">
        {/* Left: Interactive z-plane */}
        <div
          className="panel-box"
          style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span className="panel-box-title" style={{ margin: 0, textTransform: 'none' }}>
              z-Plane (Drag × Poles or ○ Zeros)
            </span>
            <button
              type="button"
              className={`step-btn ${showVectors ? 'active' : ''}`}
              onClick={() => setShowVectors((v) => !v)}
            >
              <Eye size={12} /> Vectors
            </button>
          </div>

          <svg
            ref={svgRef}
            viewBox={`0 0 ${PLOT_SIZE} ${PLOT_SIZE}`}
            style={{
              width: '100%',
              maxWidth: '340px',
              margin: '0 auto',
              display: 'block',
              touchAction: 'none',
              cursor: dragTarget ? 'grabbing' : 'crosshair',
              userSelect: 'none',
            }}
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDragTarget(null)}
            onPointerLeave={() => setDragTarget(null)}
          >
            <defs>
              <clipPath id={clipId}>
                <rect x={10} y={10} width={PLOT_SIZE - 20} height={PLOT_SIZE - 20} rx={8} />
              </clipPath>
              <mask id={maskId}>
                <rect x={0} y={0} width={PLOT_SIZE} height={PLOT_SIZE} fill="white" />
                {annInnerPx > 0 && (
                  <circle cx={PLOT_CX} cy={PLOT_CY} r={annInnerPx} fill="black" />
                )}
              </mask>
            </defs>

            {/* Background frame */}
            <rect
              x={10}
              y={10}
              width={PLOT_SIZE - 20}
              height={PLOT_SIZE - 20}
              rx={8}
              fill="var(--bg-subtle)"
              stroke="var(--border)"
            />

            {/* ROC shaded region */}
            <g clipPath={`url(#${clipId})`}>
              <circle
                cx={PLOT_CX}
                cy={PLOT_CY}
                r={annOuterPx}
                mask={`url(#${maskId})`}
                fill={rocInfo.stable ? 'var(--ok)' : 'var(--danger)'}
                fillOpacity={0.14}
                style={{ transition: isTransition }}
              />
              {/* ROC boundary dashed circles */}
              {annInnerPx > 1 && (
                <circle
                  cx={PLOT_CX}
                  cy={PLOT_CY}
                  r={annInnerPx}
                  fill="none"
                  stroke={rocInfo.stable ? 'var(--ok)' : 'var(--danger)'}
                  strokeWidth={1.1}
                  strokeDasharray="4 3"
                  style={{ transition: isTransition }}
                />
              )}
              {rocMode !== 'causal' && (
                <circle
                  cx={PLOT_CX}
                  cy={PLOT_CY}
                  r={annOuterPx}
                  fill="none"
                  stroke={rocInfo.stable ? 'var(--ok)' : 'var(--danger)'}
                  strokeWidth={1.1}
                  strokeDasharray="4 3"
                  style={{ transition: isTransition }}
                />
              )}
            </g>

            {/* Axes */}
            <line
              x1={16}
              y1={PLOT_CY}
              x2={PLOT_SIZE - 16}
              y2={PLOT_CY}
              stroke="var(--border-strong)"
              strokeWidth={1}
            />
            <line
              x1={PLOT_CX}
              y1={16}
              x2={PLOT_CX}
              y2={PLOT_SIZE - 16}
              stroke="var(--border-strong)"
              strokeWidth={1}
            />
            <text
              x={PLOT_SIZE - 20}
              y={PLOT_CY - 6}
              textAnchor="end"
              fontSize={10}
              fill="var(--text-muted)"
            >
              Re(z)
            </text>
            <text x={PLOT_CX + 6} y={24} fontSize={10} fill="var(--text-muted)">
              Im(z)
            </text>

            {/* Unit circle |z| = 1 */}
            <circle
              cx={PLOT_CX}
              cy={PLOT_CY}
              r={PX_PER_UNIT}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={1.8}
              strokeDasharray={rocInfo.stable ? undefined : '5 3'}
            />
            <text
              x={PLOT_CX + PX_PER_UNIT + 4}
              y={PLOT_CY + 12}
              fontSize={9.5}
              fontWeight={600}
              fill="var(--accent)"
            >
              |z|=1
            </text>

            {/* Reflected zero ghost marker (all-pass mirror) */}
            {comparePhase && (
              <g opacity={0.55}>
                <line
                  x1={zPos[0]}
                  y1={zPos[1]}
                  x2={zRefl[0]}
                  y2={zRefl[1]}
                  stroke="var(--purple)"
                  strokeWidth={1}
                  strokeDasharray="3 2"
                />
                <circle
                  cx={zRefl[0]}
                  cy={zRefl[1]}
                  r={5.5}
                  fill="none"
                  stroke="var(--purple)"
                  strokeWidth={1.6}
                  strokeDasharray="2 1.5"
                />
              </g>
            )}

            {/* Geometric vectors to e^{jω} */}
            {showVectors && (
              <g opacity={0.72}>
                <line
                  x1={pPos[0]}
                  y1={pPos[1]}
                  x2={ux}
                  y2={uy}
                  stroke="var(--danger)"
                  strokeWidth={1.2}
                />
                <line
                  x1={zPos[0]}
                  y1={zPos[1]}
                  x2={ux}
                  y2={uy}
                  stroke="var(--teal)"
                  strokeWidth={1.2}
                />
                {rocMode === 'two-sided' && (
                  <line
                    x1={p3Pos[0]}
                    y1={p3Pos[1]}
                    x2={ux}
                    y2={uy}
                    stroke="var(--warn)"
                    strokeWidth={1.1}
                    strokeDasharray="3 2"
                  />
                )}
              </g>
            )}

            {/* Probe point e^{jω} */}
            <circle
              cx={ux}
              cy={uy}
              r={4.5}
              fill="var(--accent)"
              stroke="var(--bg-elevated)"
              strokeWidth={1.5}
            />
            <text
              x={ux + (ux >= PLOT_CX ? 7 : -7)}
              y={uy + (uy <= PLOT_CY ? -7 : 13)}
              textAnchor={ux >= PLOT_CX ? 'start' : 'end'}
              fontSize={9.5}
              fontWeight={700}
              fill="var(--accent)"
            >
              e^(jω)
            </text>

            {/* Optional real pole p3 for two-sided mode */}
            {rocMode === 'two-sided' && (
              <g>
                <line
                  x1={p3Pos[0] - 5}
                  y1={p3Pos[1] - 5}
                  x2={p3Pos[0] + 5}
                  y2={p3Pos[1] + 5}
                  stroke="var(--warn)"
                  strokeWidth={2.2}
                />
                <line
                  x1={p3Pos[0] - 5}
                  y1={p3Pos[1] + 5}
                  x2={p3Pos[0] + 5}
                  y2={p3Pos[1] - 5}
                  stroke="var(--warn)"
                  strokeWidth={2.2}
                />
                <text
                  x={p3Pos[0]}
                  y={p3Pos[1] + 16}
                  textAnchor="middle"
                  fontSize={9}
                  fontWeight={600}
                  fill="var(--warn)"
                >
                  p₃={r3.toFixed(2)}
                </text>
              </g>
            )}

            {/* Conjugate pole pair (draggable) */}
            {[pPos, pNeg].map(([px, py], i) => (
              <g
                key={`p-${i}`}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  (e.currentTarget as Element).closest('svg')?.setPointerCapture?.(e.pointerId);
                  setDragTarget('pole');
                }}
                style={{ cursor: 'grab' }}
              >
                <circle cx={px} cy={py} r={12} fill="transparent" />
                <line
                  x1={px - 5.5}
                  y1={py - 5.5}
                  x2={px + 5.5}
                  y2={py + 5.5}
                  stroke="var(--danger)"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
                <line
                  x1={px - 5.5}
                  y1={py + 5.5}
                  x2={px + 5.5}
                  y2={py - 5.5}
                  stroke="var(--danger)"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Conjugate zero pair (draggable) */}
            {[zPos, zNeg].map(([zx, zy], i) => (
              <g
                key={`z-${i}`}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  (e.currentTarget as Element).closest('svg')?.setPointerCapture?.(e.pointerId);
                  setDragTarget('zero');
                }}
                style={{ cursor: 'grab' }}
              >
                <circle cx={zx} cy={zy} r={12} fill="transparent" />
                <circle
                  cx={zx}
                  cy={zy}
                  r={6}
                  fill="var(--bg-elevated)"
                  stroke="var(--teal)"
                  strokeWidth={2.4}
                />
              </g>
            ))}
          </svg>

          {/* Compact Sliders */}
          <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
            <label className="slider-control">
              <span>
                Pole r<sub>p</sub>: <strong className="mono">{rp.toFixed(2)}</strong>
              </span>
              <input
                type="range"
                min={0.1}
                max={1.45}
                step={0.01}
                value={rp}
                onChange={(e) => setRp(Number(e.target.value))}
              />
            </label>
            <label className="slider-control">
              <span>
                Pole θ<sub>p</sub>:{' '}
                <strong className="mono">{(tp / Math.PI).toFixed(2)}π</strong>
              </span>
              <input
                type="range"
                min={0.12}
                max={3.02}
                step={0.02}
                value={tp}
                onChange={(e) => setTp(Number(e.target.value))}
              />
            </label>
            <label className="slider-control">
              <span>
                Zero r<sub>z</sub>: <strong className="mono">{rz.toFixed(2)}</strong>
              </span>
              <input
                type="range"
                min={0.55}
                max={1.8}
                step={0.01}
                value={rz}
                onChange={(e) => setRz(Number(e.target.value))}
              />
            </label>
            <label className="slider-control">
              <span>
                Zero θ<sub>z</sub>:{' '}
                <strong className="mono">{(tz / Math.PI).toFixed(2)}π</strong>
              </span>
              <input
                type="range"
                min={0.12}
                max={3.02}
                step={0.02}
                value={tz}
                onChange={(e) => setTz(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
            <label className="slider-control">
              <span>
                Probe ω: <strong className="mono">{(probeOmega / Math.PI).toFixed(2)}π</strong>
              </span>
              <input
                type="range"
                min={0}
                max={Math.PI}
                step={0.02}
                value={probeOmega}
                onChange={(e) => setProbeOmega(Number(e.target.value))}
              />
            </label>
            {rocMode === 'two-sided' ? (
              <label className="slider-control">
                <span>
                  Real pole p<sub>3</sub>: <strong className="mono">{r3.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={0.25}
                  max={1.55}
                  step={0.01}
                  value={r3}
                  onChange={(e) => setR3(Number(e.target.value))}
                />
              </label>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  paddingBottom: '0.1rem',
                }}
              >
                <button
                  type="button"
                  className={`step-btn ${comparePhase ? 'active' : ''}`}
                  onClick={() => setComparePhase((v) => !v)}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {comparePhase ? 'Comparing Min vs Max Phase' : 'Show Min vs Max Phase'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Magnitude, Phase & Group Delay Plots */}
        <div
          className="panel-box"
          style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
        >
          {/* Magnitude Plot */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.76rem',
                marginBottom: '0.2rem',
              }}
            >
              <strong style={{ color: 'var(--text)' }}>
                Magnitude |H(e<sup>jω</sup>)| (dB)
              </strong>
              <span className="mono" style={{ color: 'var(--accent)' }}>
                {(response.magDb[probeIdx] ?? 0).toFixed(1)} dB
              </span>
            </div>
            <svg
              viewBox={`0 0 ${RESP_W} ${RESP_H}`}
              style={{ width: '100%', display: 'block', background: 'var(--bg-subtle)', borderRadius: 6, border: '1px solid var(--border)' }}
            >
              {/* Grid lines */}
              {[-20, -10, 0, 10, 20].map((db) => {
                const t = (db - magMinY) / (magMaxY - magMinY);
                const y = RESP_PAD.top + (1 - t) * innerH;
                return (
                  <g key={db}>
                    <line
                      x1={RESP_PAD.left}
                      y1={y}
                      x2={RESP_W - RESP_PAD.right}
                      y2={y}
                      stroke={db === 0 ? 'var(--border-strong)' : 'var(--border)'}
                      strokeWidth={db === 0 ? 1.1 : 0.7}
                      strokeDasharray={db === 0 ? '3 2' : undefined}
                    />
                    <text
                      x={RESP_PAD.left - 5}
                      y={y + 3}
                      textAnchor="end"
                      fontSize={9}
                      fill="var(--text-faint)"
                    >
                      {db}
                    </text>
                  </g>
                );
              })}
              {/* X-axis ticks */}
              {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                const x = RESP_PAD.left + f * innerW;
                return (
                  <text
                    key={f}
                    x={x}
                    y={RESP_H - 8}
                    textAnchor="middle"
                    fontSize={9}
                    fill="var(--text-faint)"
                  >
                    {f === 0 ? '0' : f === 1 ? 'π' : `${f}π`}
                  </text>
                );
              })}
              {/* Probe vertical line */}
              <line
                x1={probeX}
                y1={RESP_PAD.top}
                x2={probeX}
                y2={RESP_H - RESP_PAD.bottom}
                stroke="var(--accent)"
                strokeWidth={1}
                strokeDasharray="3 2"
                opacity={0.7}
              />
              {/* Min-phase curve (overlaps identically!) */}
              {comparePhase && (
                <polyline
                  fill="none"
                  stroke="var(--teal)"
                  strokeWidth={3.2}
                  opacity={0.45}
                  points={buildPolyline(response.magMinDb, magMinY, magMaxY, innerW, innerH)}
                />
              )}
              <polyline
                fill="none"
                stroke="var(--accent)"
                strokeWidth={2}
                points={buildPolyline(response.magDb, magMinY, magMaxY, innerW, innerH)}
              />
              {!rocInfo.stable && (
                <text
                  x={RESP_PAD.left + 8}
                  y={RESP_PAD.top + 12}
                  fontSize={9.5}
                  fontWeight={600}
                  fill="var(--danger)"
                >
                  Boundary evaluation (|z|=1 outside ROC)
                </text>
              )}
            </svg>
          </div>

          {/* Group Delay / Unwrapped Phase Plot */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.76rem',
                marginBottom: '0.25rem',
              }}
            >
              <strong style={{ color: 'var(--text)' }}>
                {phaseView === 'gd'
                  ? 'Group Delay τg(ω) (samples)'
                  : 'Unwrapped Phase ∠H(ejω) (rad)'}
              </strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span className="mono" style={{ color: 'var(--purple)', fontSize: '0.72rem' }}>
                  {phaseView === 'gd'
                    ? `+${excessDelayAtProbe.toFixed(2)} smp excess`
                    : `${(response.phase[probeIdx] ?? 0).toFixed(2)} rad`}
                </span>
                <button
                  type="button"
                  className={`step-btn ${phaseView === 'gd' ? 'active' : ''}`}
                  style={{ padding: '0.16rem 0.45rem', fontSize: '0.71rem' }}
                  onClick={() => setPhaseView('gd')}
                >
                  τg(ω)
                </button>
                <button
                  type="button"
                  className={`step-btn ${phaseView === 'phase' ? 'active' : ''}`}
                  style={{ padding: '0.16rem 0.45rem', fontSize: '0.71rem' }}
                  onClick={() => setPhaseView('phase')}
                >
                  ∠H(ω)
                </button>
              </div>
            </div>
            {phaseView === 'gd' ? (
              <svg
                viewBox={`0 0 ${RESP_W} ${RESP_H}`}
                style={{ width: '100%', display: 'block', background: 'var(--bg-subtle)', borderRadius: 6, border: '1px solid var(--border)' }}
              >
                {[-4, 0, 4, 8, 12, 16].map((val) => {
                  const t = (val - gdMinY) / (gdMaxY - gdMinY);
                  const y = RESP_PAD.top + (1 - t) * innerH;
                  return (
                    <g key={val}>
                      <line
                        x1={RESP_PAD.left}
                        y1={y}
                        x2={RESP_W - RESP_PAD.right}
                        y2={y}
                        stroke={val === 0 ? 'var(--border-strong)' : 'var(--border)'}
                        strokeWidth={val === 0 ? 1.1 : 0.7}
                        strokeDasharray={val === 0 ? '3 2' : undefined}
                      />
                      <text
                        x={RESP_PAD.left - 5}
                        y={y + 3}
                        textAnchor="end"
                        fontSize={9}
                        fill="var(--text-faint)"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
                {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                  const x = RESP_PAD.left + f * innerW;
                  return (
                    <text
                      key={f}
                      x={x}
                      y={RESP_H - 8}
                      textAnchor="middle"
                      fontSize={9}
                      fill="var(--text-faint)"
                    >
                      {f === 0 ? '0' : f === 1 ? 'π' : `${f}π`}
                    </text>
                  );
                })}
                <line
                  x1={probeX}
                  y1={RESP_PAD.top}
                  x2={probeX}
                  y2={RESP_H - RESP_PAD.bottom}
                  stroke="var(--accent)"
                  strokeWidth={1}
                  strokeDasharray="3 2"
                  opacity={0.7}
                />
                {comparePhase && (
                  <>
                    <polyline
                      fill="none"
                      stroke="var(--teal)"
                      strokeWidth={1.8}
                      strokeDasharray="5 3"
                      points={buildPolyline(response.gdMin, gdMinY, gdMaxY, innerW, innerH)}
                    />
                    <polyline
                      fill="none"
                      stroke="var(--purple)"
                      strokeWidth={1.8}
                      strokeDasharray="2 2"
                      points={buildPolyline(response.gdMax, gdMinY, gdMaxY, innerW, innerH)}
                    />
                  </>
                )}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={2.2}
                  points={buildPolyline(response.gd, gdMinY, gdMaxY, innerW, innerH)}
                />
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${RESP_W} ${RESP_H}`}
                style={{ width: '100%', display: 'block', background: 'var(--bg-subtle)', borderRadius: 6, border: '1px solid var(--border)' }}
              >
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const val = phMinY + frac * (phMaxY - phMinY);
                  const y = RESP_PAD.top + (1 - frac) * innerH;
                  return (
                    <g key={frac}>
                      <line
                        x1={RESP_PAD.left}
                        y1={y}
                        x2={RESP_W - RESP_PAD.right}
                        y2={y}
                        stroke="var(--border)"
                        strokeWidth={0.7}
                      />
                      <text
                        x={RESP_PAD.left - 5}
                        y={y + 3}
                        textAnchor="end"
                        fontSize={9}
                        fill="var(--text-faint)"
                      >
                        {val.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
                {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                  const x = RESP_PAD.left + f * innerW;
                  return (
                    <text
                      key={f}
                      x={x}
                      y={RESP_H - 8}
                      textAnchor="middle"
                      fontSize={9}
                      fill="var(--text-faint)"
                    >
                      {f === 0 ? '0' : f === 1 ? 'π' : `${f}π`}
                    </text>
                  );
                })}
                <line
                  x1={probeX}
                  y1={RESP_PAD.top}
                  x2={probeX}
                  y2={RESP_H - RESP_PAD.bottom}
                  stroke="var(--accent)"
                  strokeWidth={1}
                  strokeDasharray="3 2"
                  opacity={0.7}
                />
                {comparePhase && (
                  <>
                    <polyline
                      fill="none"
                      stroke="var(--teal)"
                      strokeWidth={1.8}
                      strokeDasharray="5 3"
                      points={buildPolyline(response.phaseMin, phMinY, phMaxY, innerW, innerH)}
                    />
                    <polyline
                      fill="none"
                      stroke="var(--purple)"
                      strokeWidth={1.8}
                      strokeDasharray="2 2"
                      points={buildPolyline(response.phaseMax, phMinY, phMaxY, innerW, innerH)}
                    />
                  </>
                )}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={2.2}
                  points={buildPolyline(response.phase, phMinY, phMaxY, innerW, innerH)}
                />
              </svg>
            )}
          </div>

          {/* Readout Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '0.45rem',
              fontSize: '0.75rem',
            }}
          >
            <div
              style={{
                padding: '0.4rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ color: 'var(--text-muted)' }}>Min-phase τg</div>
              <div className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>
                {(response.gdMin[probeIdx] ?? 0).toFixed(2)} smp
              </div>
            </div>
            <div
              style={{
                padding: '0.4rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ color: 'var(--text-muted)' }}>Active τg</div>
              <div className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                {(response.gd[probeIdx] ?? 0).toFixed(2)} smp
              </div>
            </div>
            <div
              style={{
                padding: '0.4rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ color: 'var(--text-muted)' }}>Max-phase τg</div>
              <div className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>
                {(response.gdMax[probeIdx] ?? 0).toFixed(2)} smp
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
            Legend: <span style={{ color: 'var(--accent)', fontWeight: 600 }}>solid blue</span> = active H(z),{' '}
            <span style={{ color: 'var(--teal)', fontWeight: 600 }}>dashed teal</span> = min-phase zeros (|z| = {rzMin.toFixed(2)}),{' '}
            <span style={{ color: 'var(--purple)', fontWeight: 600 }}>dotted purple</span> = reflected max-phase zeros (|z| = {rzMax.toFixed(2)}).
            Notice that reflecting zeros leaves <strong>|H(e<sup>jω</sup>)| unchanged to 0.00 dB</strong> while adding strictly positive all-pass group delay.
          </div>
        </div>
      </div>
    </div>
  );
}
