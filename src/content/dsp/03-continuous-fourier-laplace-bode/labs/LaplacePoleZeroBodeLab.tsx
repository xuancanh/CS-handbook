import { useMemo, useRef, useState, type MouseEvent } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ZeroMode = 'none' | 'lhp' | 'rhp';

interface LabPreset {
  id: string;
  label: string;
  zeta: number;
  wn: number;
  gainK: number;
  zeroMode: ZeroMode;
  note: string;
}

const PRESETS: LabPreset[] = [
  {
    id: 'underdamped',
    label: 'Underdamped',
    zeta: 0.25,
    wn: 4,
    gainK: 4,
    zeroMode: 'none',
    note: 'Lightly damped poles near jω axis create lively ringing and high resonant peak.',
  },
  {
    id: 'butterworth',
    label: 'Butterworth (0.707)',
    zeta: 0.7,
    wn: 4,
    gainK: 4,
    zeroMode: 'none',
    note: '45° pole angle yields maximally flat magnitude and ~4.6% overshoot.',
  },
  {
    id: 'critical',
    label: 'Critically Damped',
    zeta: 1.0,
    wn: 4,
    gainK: 4,
    zeroMode: 'none',
    note: 'Repeated real poles at s = −ωₙ give the fastest non-oscillating settle.',
  },
  {
    id: 'overdamped',
    label: 'Overdamped',
    zeta: 1.5,
    wn: 4,
    gainK: 4,
    zeroMode: 'none',
    note: 'Two separated real poles; the slower pole dominates the sluggish tail.',
  },
  {
    id: 'marginal',
    label: 'Marginal (jω Axis)',
    zeta: 0.0,
    wn: 4,
    gainK: 2,
    zeroMode: 'none',
    note: 'Poles on the jω axis oscillate forever without growing or decaying.',
  },
  {
    id: 'unstable',
    label: 'Unstable (RHP)',
    zeta: -0.15,
    wn: 4,
    gainK: 2,
    zeroMode: 'none',
    note: 'Poles in the Right-Half Plane explode exponentially as e^(+|σ|t).',
  },
  {
    id: 'nmp-zero',
    label: 'RHP Zero (NMP)',
    zeta: 0.45,
    wn: 4,
    gainK: 3,
    zeroMode: 'rhp',
    note: 'Non-minimum-phase zero causes initial undershoot and eats away phase margin.',
  },
];

interface ComplexPt {
  re: number;
  im: number;
}

function evalOpenLoop(
  w: number,
  zeta: number,
  wn: number,
  gainK: number,
  zeroMode: ZeroMode
): { magDb: number; phaseDeg: number } {
  const wn2 = wn * wn;
  const reDen = wn2 - w * w;
  const imDen = 2 * zeta * wn * w;
  const denMag = Math.hypot(reDen, imDen);
  let phaseRad = -Math.atan2(imDen, reDen);

  let numMag = wn2;
  if (zeroMode !== 'none') {
    const za = zeroMode === 'lhp' ? 2 * wn : 1.5 * wn;
    const ratio = w / za;
    numMag *= Math.hypot(1, ratio);
    phaseRad += zeroMode === 'lhp' ? Math.atan(ratio) : -Math.atan(ratio);
  }

  const mag = (gainK * numMag) / Math.max(denMag, 1e-9);
  const magDb = 20 * Math.log10(Math.max(mag, 1e-9));
  const phaseDeg = (phaseRad * 180) / Math.PI;
  return { magDb, phaseDeg };
}

function evalStepPoint(
  t: number,
  zeta: number,
  wn: number,
  zeroMode: ZeroMode
): number {
  let y0 = 0;
  let dy0 = 0;
  if (Math.abs(zeta - 1) < 1e-3) {
    const e = Math.exp(-wn * t);
    y0 = 1 - e * (1 + wn * t);
    dy0 = wn * wn * t * e;
  } else if (zeta < 1) {
    const sigma = -zeta * wn;
    const wd = wn * Math.sqrt(Math.max(1 - zeta * zeta, 1e-6));
    const e = Math.exp(Math.min(sigma * t, 4.5));
    const c = Math.cos(wd * t);
    const s = Math.sin(wd * t);
    y0 = 1 - e * (c - (sigma / wd) * s);
    dy0 = ((wn * wn) / wd) * e * s;
  } else {
    const alpha = wn * Math.sqrt(zeta * zeta - 1);
    const p1 = -zeta * wn + alpha;
    const p2 = -zeta * wn - alpha;
    const e1 = Math.exp(p1 * t);
    const e2 = Math.exp(p2 * t);
    y0 = 1 + (p2 * e1 - p1 * e2) / (p1 - p2);
    dy0 = ((wn * wn) / (2 * alpha)) * (e1 - e2);
  }

  if (zeroMode === 'lhp') {
    const za = 2 * wn;
    return y0 + dy0 / za;
  }
  if (zeroMode === 'rhp') {
    const za = 1.5 * wn;
    return y0 - dy0 / za;
  }
  return y0;
}

function formatNum(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return '∞';
  return v.toFixed(digits);
}

export function LaplacePoleZeroBodeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [zeta, setZeta] = useState(0.25);
  const [wn, setWn] = useState(4.0);
  const [gainK, setGainK] = useState(4.0);
  const [zeroMode, setZeroMode] = useState<ZeroMode>('none');
  const [activePreset, setActivePreset] = useState<string>('underdamped');
  const sPlaneSvgRef = useRef<SVGSVGElement | null>(null);

  const transitionStyle = reducedMotion ? undefined : 'all 140ms ease-out';

  const applyPreset = (p: LabPreset) => {
    setZeta(p.zeta);
    setWn(p.wn);
    setGainK(p.gainK);
    setZeroMode(p.zeroMode);
    setActivePreset(p.id);
  };

  // Exact poles and optional zero
  const { poles, zero, stabilityLabel, stabilityTone } = useMemo(() => {
    const pList: ComplexPt[] = [];
    if (Math.abs(zeta - 1) < 1e-3) {
      pList.push({ re: -wn, im: 0 });
    } else if (zeta < 1) {
      const re = -zeta * wn;
      const im = wn * Math.sqrt(Math.max(1 - zeta * zeta, 0));
      pList.push({ re, im }, { re, im: -im });
    } else {
      const alpha = wn * Math.sqrt(zeta * zeta - 1);
      pList.push({ re: -zeta * wn + alpha, im: 0 }, { re: -zeta * wn - alpha, im: 0 });
    }

    const zPt: ComplexPt | null =
      zeroMode === 'lhp'
        ? { re: -2 * wn, im: 0 }
        : zeroMode === 'rhp'
          ? { re: 1.5 * wn, im: 0 }
          : null;

    let label = 'BIBO Stable (All Poles in LHP)';
    let tone: 'ok' | 'warn' | 'danger' = 'ok';
    if (Math.abs(zeta) < 1e-3) {
      label = 'Marginally Stable (Poles on jω Axis)';
      tone = 'warn';
    } else if (zeta < 0) {
      label = 'Unstable (Poles in Right-Half Plane)';
      tone = 'danger';
    }

    return { poles: pList, zero: zPt, stabilityLabel: label, stabilityTone: tone };
  }, [zeta, wn, zeroMode]);

  // Step response curve
  const stepData = useMemo(() => {
    const tMax = zeta < 0 ? 3.2 : 4.0;
    const n = 160;
    const pts: { t: number; y: number }[] = [];
    let yMin = 0;
    let yMax = 1.4;
    for (let i = 0; i <= n; i++) {
      const t = (tMax * i) / n;
      const yRaw = evalStepPoint(t, zeta, wn, zeroMode);
      const y = Math.max(-2.5, Math.min(3.5, yRaw));
      pts.push({ t, y });
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    }
    const pad = Math.max(0.15, (yMax - yMin) * 0.12);
    yMin = Math.min(-0.2, yMin - pad * 0.5);
    yMax = Math.max(1.35, yMax + pad * 0.5);

    const overshootPct =
      zeta >= 1
        ? 0
        : zeta <= 0
          ? Number.POSITIVE_INFINITY
          : 100 * Math.exp((-Math.PI * zeta) / Math.sqrt(1 - zeta * zeta));
    const ts2pct =
      zeta <= 0 ? Number.POSITIVE_INFINITY : 4 / (Math.min(zeta, 1) * wn);

    return { pts, tMax, yMin, yMax, overshootPct, ts2pct };
  }, [zeta, wn, zeroMode]);

  // Bode response & margins
  const bode = useMemo(() => {
    const wMin = 0.2;
    const wMax = 100;
    const logMin = Math.log10(wMin);
    const logMax = Math.log10(wMax);
    const n = 320;
    const pts: { w: number; logW: number; magDb: number; phaseDeg: number }[] = [];
    for (let i = 0; i <= n; i++) {
      const logW = logMin + ((logMax - logMin) * i) / n;
      const w = Math.pow(10, logW);
      const res = evalOpenLoop(w, zeta, wn, gainK, zeroMode);
      pts.push({ w, logW, magDb: res.magDb, phaseDeg: res.phaseDeg });
    }

    let wgc: number | null = null;
    let pmDeg: number | null = null;
    let wpc: number | null = null;
    let gmDb: number | null = null;

    if (zeta >= 0) {
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        // Downward gain crossover across 0 dB
        if (a.magDb >= 0 && b.magDb < 0) {
          const frac = a.magDb / (a.magDb - b.magDb);
          const logCross = a.logW + frac * (b.logW - a.logW);
          const wCross = Math.pow(10, logCross);
          const cross = evalOpenLoop(wCross, zeta, wn, gainK, zeroMode);
          wgc = wCross;
          pmDeg = 180 + cross.phaseDeg;
        }
        // Downward phase crossover across -180 deg
        if (wpc === null && a.phaseDeg > -180 && b.phaseDeg <= -180) {
          const frac = (a.phaseDeg - -180) / (a.phaseDeg - b.phaseDeg);
          const logCross = a.logW + frac * (b.logW - a.logW);
          const wCross = Math.pow(10, logCross);
          const cross = evalOpenLoop(wCross, zeta, wn, gainK, zeroMode);
          wpc = wCross;
          gmDb = -cross.magDb;
        }
      }
    }

    return { pts, wMin, wMax, logMin, logMax, wgc, pmDeg, wpc, gmDb };
  }, [zeta, wn, gainK, zeroMode]);

  // s-plane coordinates
  const spW = 340;
  const spH = 260;
  const spPad = { l: 34, r: 22, t: 22, b: 30 };
  const reMin = -14;
  const reMax = 8;
  const imMax = 12;
  const reToX = (re: number) =>
    spPad.l + ((re - reMin) / (reMax - reMin)) * (spW - spPad.l - spPad.r);
  const imToY = (im: number) =>
    spPad.t + ((imMax - im) / (2 * imMax)) * (spH - spPad.t - spPad.b);

  const handleSPlaneClick = (evt: MouseEvent<SVGSVGElement>) => {
    const svg = sPlaneSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((evt.clientX - rect.left) / rect.width) * spW;
    const ySvg = ((evt.clientY - rect.top) / rect.height) * spH;
    const reRaw = reMin + ((xSvg - spPad.l) / (spW - spPad.l - spPad.r)) * (reMax - reMin);
    const imRaw = imMax - ((ySvg - spPad.t) / (spH - spPad.t - spPad.b)) * (2 * imMax);
    const reClamped = Math.max(-10, Math.min(3.5, reRaw));
    const imAbs = Math.max(0, Math.min(11, Math.abs(imRaw)));
    const nextWn = Math.max(1.0, Math.min(12.0, Math.hypot(reClamped, imAbs)));
    const nextZeta = Math.max(-0.3, Math.min(1.8, -reClamped / nextWn));
    setWn(Math.round(nextWn * 2) / 2);
    setZeta(Math.round(nextZeta * 20) / 20);
    setActivePreset('custom');
  };

  // Step plot coordinates
  const stW = 340;
  const stH = 260;
  const stPad = { l: 42, r: 18, t: 22, b: 30 };
  const tToX = (t: number) =>
    stPad.l + (t / stepData.tMax) * (stW - stPad.l - stPad.r);
  const yToY = (y: number) =>
    stPad.t +
    ((stepData.yMax - y) / (stepData.yMax - stepData.yMin)) * (stH - stPad.t - stPad.b);
  const stepPath = stepData.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${tToX(p.t).toFixed(1)},${yToY(p.y).toFixed(1)}`)
    .join(' ');

  // Bode plot coordinates
  const bdW = 340;
  const bdH = 165;
  const bdPad = { l: 48, r: 18, t: 18, b: 26 };
  const logWToX = (lw: number) =>
    bdPad.l + ((lw - bode.logMin) / (bode.logMax - bode.logMin)) * (bdW - bdPad.l - bdPad.r);
  const dbMin = -60;
  const dbMax = 40;
  const dbToY = (db: number) => {
    const clamped = Math.max(dbMin, Math.min(dbMax, db));
    return bdPad.t + ((dbMax - clamped) / (dbMax - dbMin)) * (bdH - bdPad.t - bdPad.b);
  };
  const phMin = -270;
  const phMax = 180;
  const phToY = (ph: number) => {
    const clamped = Math.max(phMin, Math.min(phMax, ph));
    return bdPad.t + ((phMax - clamped) / (phMax - phMin)) * (bdH - bdPad.t - bdPad.b);
  };

  const magPath = bode.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${logWToX(p.logW).toFixed(1)},${dbToY(p.magDb).toFixed(1)}`)
    .join(' ');
  const phasePath = bode.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${logWToX(p.logW).toFixed(1)},${phToY(p.phaseDeg).toFixed(1)}`)
    .join(' ');

  const freqTicks = [0.2, 1, 10, 100];
  const zeroLineX = reToX(0);
  const imAxisY = imToY(0);
  const wnRadiusX = (wn / (reMax - reMin)) * (spW - spPad.l - spPad.r);
  const wnRadiusY = (wn / (2 * imMax)) * (spH - spPad.t - spPad.b);

  const primaryPreset = PRESETS.find((p) => p.id === activePreset);
  const loopNote =
    zeta < 0
      ? 'Open-loop poles are already in the RHP: unstable before closing the loop (PM/GM apply to open-loop stable plants).'
      : primaryPreset?.note ?? 'Drag sliders or click inside the s-plane to move the pole pair directly.';

  return (
    <CustomLab
      title="s-Plane Pole-Zero, Bode & Step Response Explorer"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`step-btn ${activePreset === p.id ? 'active' : ''}`}
              onClick={() => applyPreset(p)}
            >
              {p.label}
            </button>
          ))}
        </div>
      }
    >
      {/* Status Banner */}
      <div className={`lab-banner lab-banner--${stabilityTone}`}>
        <div>
          <strong style={{ fontSize: '0.88rem' }}>{stabilityLabel}</strong>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 2 }}>
            {loopNote}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', fontSize: '0.8rem' }} className="mono">
          <span>
            <strong>PM:</strong>{' '}
            {bode.pmDeg === null ? (zeta < 0 ? 'N/A (RHP)' : '∞') : `${formatNum(bode.pmDeg, 1)}°`}
          </span>
          <span>
            <strong>GM:</strong>{' '}
            {bode.gmDb === null ? (zeta < 0 ? 'N/A (RHP)' : '∞ dB') : `${formatNum(bode.gmDb, 1)} dB`}
          </span>
          <span>
            <strong>Mp:</strong>{' '}
            {!Number.isFinite(stepData.overshootPct)
              ? '∞'
              : `${formatNum(stepData.overshootPct, 1)}%`}
          </span>
          <span>
            <strong>ts(2%):</strong>{' '}
            {!Number.isFinite(stepData.ts2pct) ? '∞' : `${formatNum(stepData.ts2pct, 2)} s`}
          </span>
        </div>
      </div>

      {/* Sliders */}
      <div className="lab-grid-4">
        <label className="slider-control panel-box" style={{ padding: '0.6rem 0.8rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Damping ratio ζ</span>
            <span className="mono" style={{ fontWeight: 700 }}>{zeta.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={-0.3}
            max={1.8}
            step={0.05}
            value={zeta}
            onChange={(e) => {
              setZeta(parseFloat(e.target.value));
              setActivePreset('custom');
            }}
          />
          <span style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
            &lt;0 RHP · 0 jω · &lt;1 under · ≥1 over
          </span>
        </label>

        <label className="slider-control panel-box" style={{ padding: '0.6rem 0.8rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Natural freq ωₙ</span>
            <span className="mono" style={{ fontWeight: 700 }}>{wn.toFixed(1)} rad/s</span>
          </div>
          <input
            type="range"
            min={1}
            max={12}
            step={0.5}
            value={wn}
            onChange={(e) => {
              setWn(parseFloat(e.target.value));
              setActivePreset('custom');
            }}
          />
          <span style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
            Radius from origin in s-plane
          </span>
        </label>

        <label className="slider-control panel-box" style={{ padding: '0.6rem 0.8rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Loop DC gain K</span>
            <span className="mono" style={{ fontWeight: 700 }}>{gainK.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={16}
            step={0.5}
            value={gainK}
            onChange={(e) => {
              setGainK(parseFloat(e.target.value));
              setActivePreset('custom');
            }}
          />
          <span style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
            Shifts Bode mag up/down (0 dB = {(20 * Math.log10(gainK)).toFixed(1)} dB)
          </span>
        </label>

        <div className="panel-box" style={{ padding: '0.6rem 0.8rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <span style={{ fontSize: '0.8rem' }}>Optional Zero Location</span>
          <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
            {([
              { id: 'none', label: 'None' },
              { id: 'lhp', label: 'LHP (−2ωₙ)' },
              { id: 'rhp', label: 'RHP (+1.5ωₙ)' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${zeroMode === opt.id ? 'active' : ''}`}
                style={{ padding: '0.2rem 0.48rem', fontSize: '0.72rem' }}
                onClick={() => {
                  setZeroMode(opt.id);
                  setActivePreset('custom');
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
            Compare LHP lead vs RHP lag
          </span>
        </div>
      </div>

      {/* Top Row: s-Plane & Step Response */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            s-Plane Pole-Zero Map (Click anywhere to place poles)
          </div>
          <svg
            ref={sPlaneSvgRef}
            viewBox={`0 0 ${spW} ${spH}`}
            onClick={handleSPlaneClick}
            style={{ width: '100%', height: 'auto', display: 'block', cursor: 'crosshair' }}
            role="img"
            aria-label="Interactive s-plane pole-zero plot"
          >
            {/* LHP / RHP shading */}
            <rect
              x={spPad.l}
              y={spPad.t}
              width={zeroLineX - spPad.l}
              height={spH - spPad.t - spPad.b}
              fill="var(--ok-soft)"
              opacity="0.55"
            />
            <rect
              x={zeroLineX}
              y={spPad.t}
              width={spW - spPad.r - zeroLineX}
              height={spH - spPad.t - spPad.b}
              fill="var(--danger-soft)"
              opacity="0.55"
            />
            <text x={spPad.l + 8} y={spPad.t + 14} fontSize="9.5" fontWeight="700" fill="var(--ok)">
              LHP (Stable)
            </text>
            <text x={spW - spPad.r - 8} y={spPad.t + 14} textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--danger)">
              RHP (Unstable)
            </text>

            {/* Axes */}
            <line
              x1={spPad.l}
              y1={imAxisY}
              x2={spW - spPad.r}
              y2={imAxisY}
              stroke="var(--text-faint)"
              strokeWidth="1.2"
            />
            <line
              x1={zeroLineX}
              y1={spPad.t}
              x2={zeroLineX}
              y2={spH - spPad.b}
              stroke="var(--text-secondary)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text x={spW - spPad.r - 4} y={imAxisY + 13} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
              σ (Re)
            </text>
            <text x={zeroLineX + 5} y={spPad.t + 26} fontSize="9.5" fill="var(--text-muted)">
              jω
            </text>

            {/* Constant wn ellipse (true circle in equal scale, ellipse in panel scale) */}
            <ellipse
              cx={zeroLineX}
              cy={imAxisY}
              rx={wnRadiusX}
              ry={wnRadiusY}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.55"
              style={{ transition: transitionStyle }}
            />

            {/* Ray from origin to first pole */}
            {poles[0] && (
              <line
                x1={zeroLineX}
                y1={imAxisY}
                x2={Math.max(spPad.l + 4, Math.min(spW - spPad.r - 4, reToX(poles[0].re)))}
                y2={Math.max(spPad.t + 4, Math.min(spH - spPad.b - 4, imToY(poles[0].im)))}
                stroke="var(--accent)"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                opacity="0.65"
                style={{ transition: transitionStyle }}
              />
            )}

            {/* Zero marker */}
            {zero && (
              <g style={{ transition: transitionStyle }}>
                <circle
                  cx={Math.max(spPad.l + 8, Math.min(spW - spPad.r - 8, reToX(zero.re)))}
                  cy={imToY(zero.im)}
                  r="6"
                  fill="var(--bg-stage)"
                  stroke="var(--purple)"
                  strokeWidth="2.5"
                />
                <text
                  x={Math.max(spPad.l + 8, Math.min(spW - spPad.r - 8, reToX(zero.re)))}
                  y={imToY(zero.im) - 10}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="var(--purple)"
                >
                  zero ({zero.re.toFixed(1)})
                </text>
              </g>
            )}

            {/* Pole markers (X) */}
            {poles.map((p, idx) => {
              const cx = Math.max(spPad.l + 8, Math.min(spW - spPad.r - 8, reToX(p.re)));
              const cy = Math.max(spPad.t + 8, Math.min(spH - spPad.b - 8, imToY(p.im)));
              const col = zeta < 0 ? 'var(--danger)' : zeta === 0 ? 'var(--warn)' : 'var(--accent)';
              return (
                <g key={idx} style={{ transition: transitionStyle }}>
                  <line x1={cx - 6} y1={cy - 6} x2={cx + 6} y2={cy + 6} stroke={col} strokeWidth="2.6" />
                  <line x1={cx - 6} y1={cy + 6} x2={cx + 6} y2={cy - 6} stroke={col} strokeWidth="2.6" />
                </g>
              );
            })}

            {/* Axis ticks */}
            {[-10, -5, 0, 5].map((tick) => (
              <text
                key={tick}
                x={reToX(tick)}
                y={spH - 10}
                textAnchor="middle"
                fontSize="9"
                fontFamily="var(--font-mono)"
                fill="var(--text-faint)"
              >
                {tick}
              </text>
            ))}
          </svg>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }} className="mono">
            {poles.length === 1
              ? `Double pole: s = ${poles[0].re.toFixed(2)}`
              : Math.abs(poles[0].im) > 0.01
                ? `Poles: s = ${poles[0].re.toFixed(2)} ± j${Math.abs(poles[0].im).toFixed(2)}`
                : `Poles: s₁ = ${poles[0].re.toFixed(2)}, s₂ = ${poles[1].re.toFixed(2)}`}
            {zero ? ` · Zero: z = ${zero.re.toFixed(1)}` : ''}
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Normalized Plant Step Response y(t) for Unit Step u(t)
          </div>
          <svg
            viewBox={`0 0 ${stW} ${stH}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Unit step response curve showing overshoot and settling or instability"
          >
            <rect
              x={stPad.l}
              y={stPad.t}
              width={stW - stPad.l - stPad.r}
              height={stH - stPad.t - stPad.b}
              fill="var(--bg-subtle)"
              stroke="var(--border)"
              strokeWidth="1"
            />
            {/* y = 1 reference */}
            <line
              x1={stPad.l}
              y1={yToY(1)}
              x2={stW - stPad.r}
              y2={yToY(1)}
              stroke="var(--ok)"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <text x={stW - stPad.r - 4} y={yToY(1) - 4} textAnchor="end" fontSize="9" fill="var(--ok)">
              y = 1.0 target
            </text>
            {/* y = 0 axis */}
            <line
              x1={stPad.l}
              y1={yToY(0)}
              x2={stW - stPad.r}
              y2={yToY(0)}
              stroke="var(--text-faint)"
              strokeWidth="1"
            />
            {/* Step curve */}
            <path
              d={stepPath}
              fill="none"
              stroke={zeta < 0 ? 'var(--danger)' : zeta === 0 ? 'var(--warn)' : 'var(--accent)'}
              strokeWidth="2.4"
              style={{ transition: transitionStyle }}
            />
            {/* Y labels */}
            {[0, 0.5, 1, 1.5].map((yv) =>
              yv >= stepData.yMin && yv <= stepData.yMax ? (
                <text
                  key={yv}
                  x={stPad.l - 6}
                  y={yToY(yv) + 3}
                  textAnchor="end"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-faint)"
                >
                  {yv.toFixed(1)}
                </text>
              ) : null
            )}
            {/* X ticks */}
            {[0, 1, 2, 3, 4].map((tv) =>
              tv <= stepData.tMax ? (
                <text
                  key={tv}
                  x={tToX(tv)}
                  y={stH - 10}
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-faint)"
                >
                  {tv}s
                </text>
              ) : null
            )}
          </svg>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
            {zeroMode === 'rhp'
              ? 'Notice the negative initial dip (inverse response) caused by the RHP zero.'
              : zeroMode === 'lhp'
                ? 'LHP zero accelerates initial rise by adding derivative action +s/z.'
                : 'Pure 2-pole response (no finite zeros): starts flat with y(0) = 0, dy/dt(0) = 0.'}
          </div>
        </div>
      </div>

      {/* Bottom Row: Bode Magnitude & Phase */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Open-Loop Bode Magnitude |L(jω)| (dB)
          </div>
          <svg
            viewBox={`0 0 ${bdW} ${bdH}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Open-loop Bode magnitude plot in decibels"
          >
            <rect
              x={bdPad.l}
              y={bdPad.t}
              width={bdW - bdPad.l - bdPad.r}
              height={bdH - bdPad.t - bdPad.b}
              fill="var(--bg-subtle)"
              stroke="var(--border)"
            />
            {[-40, -20, 0, 20].map((db) => (
              <g key={db}>
                <line
                  x1={bdPad.l}
                  y1={dbToY(db)}
                  x2={bdW - bdPad.r}
                  y2={dbToY(db)}
                  stroke={db === 0 ? 'var(--text-secondary)' : 'var(--border)'}
                  strokeWidth={db === 0 ? 1.3 : 0.8}
                  strokeDasharray={db === 0 ? '4 3' : undefined}
                />
                <text
                  x={bdPad.l - 6}
                  y={dbToY(db) + 3}
                  textAnchor="end"
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-faint)"
                >
                  {db}
                </text>
              </g>
            ))}
            {freqTicks.map((ft) => (
              <text
                key={ft}
                x={logWToX(Math.log10(ft))}
                y={bdH - 8}
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="var(--font-mono)"
                fill="var(--text-faint)"
              >
                {ft}
              </text>
            ))}
            <path d={magPath} fill="none" stroke="var(--accent)" strokeWidth="2.2" />
            {bode.wgc !== null && (
              <circle
                cx={logWToX(Math.log10(bode.wgc))}
                cy={dbToY(0)}
                r="4.5"
                fill="var(--ok)"
                stroke="var(--bg-stage)"
                strokeWidth="1.5"
              />
            )}
            {bode.wpc !== null && bode.gmDb !== null && (
              <line
                x1={logWToX(Math.log10(bode.wpc))}
                y1={dbToY(0)}
                x2={logWToX(Math.log10(bode.wpc))}
                y2={dbToY(-bode.gmDb)}
                stroke={bode.gmDb >= 0 ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
              />
            )}
          </svg>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 3 }} className="mono">
            {bode.wgc !== null
              ? `Gain crossover ω_gc = ${formatNum(bode.wgc, 2)} rad/s`
              : 'Gain never crosses 0 dB downward'}
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Open-Loop Bode Phase ∠L(jω) (degrees)
          </div>
          <svg
            viewBox={`0 0 ${bdW} ${bdH}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Open-loop Bode phase plot in degrees"
          >
            <rect
              x={bdPad.l}
              y={bdPad.t}
              width={bdW - bdPad.l - bdPad.r}
              height={bdH - bdPad.t - bdPad.b}
              fill="var(--bg-subtle)"
              stroke="var(--border)"
            />
            {[-270, -180, -90, 0, 90].map((ph) => (
              <g key={ph}>
                <line
                  x1={bdPad.l}
                  y1={phToY(ph)}
                  x2={bdW - bdPad.r}
                  y2={phToY(ph)}
                  stroke={ph === -180 ? 'var(--danger)' : 'var(--border)'}
                  strokeWidth={ph === -180 ? 1.3 : 0.8}
                  strokeDasharray={ph === -180 ? '4 3' : undefined}
                />
                <text
                  x={bdPad.l - 6}
                  y={phToY(ph) + 3}
                  textAnchor="end"
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                  fill={ph === -180 ? 'var(--danger)' : 'var(--text-faint)'}
                >
                  {ph}°
                </text>
              </g>
            ))}
            {freqTicks.map((ft) => (
              <text
                key={ft}
                x={logWToX(Math.log10(ft))}
                y={bdH - 8}
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="var(--font-mono)"
                fill="var(--text-faint)"
              >
                {ft}
              </text>
            ))}
            <path d={phasePath} fill="none" stroke="var(--purple)" strokeWidth="2.2" />
            {bode.wgc !== null && bode.pmDeg !== null && (
              <line
                x1={logWToX(Math.log10(bode.wgc))}
                y1={phToY(-180)}
                x2={logWToX(Math.log10(bode.wgc))}
                y2={phToY(-180 + bode.pmDeg)}
                stroke={bode.pmDeg >= 0 ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.4"
              />
            )}
            {bode.wpc !== null && (
              <circle
                cx={logWToX(Math.log10(bode.wpc))}
                cy={phToY(-180)}
                r="4.5"
                fill="var(--danger)"
                stroke="var(--bg-stage)"
                strokeWidth="1.5"
              />
            )}
          </svg>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 3 }} className="mono">
            {bode.wpc !== null
              ? `Phase crossover ω_pc = ${formatNum(bode.wpc, 2)} rad/s`
              : zeta < 0
                ? 'RHP poles invert phase direction'
                : 'Phase never crosses −180° (GM = ∞)'}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
