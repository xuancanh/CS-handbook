import { useEffect, useMemo, useState } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useSlidePlayback } from '@/components/SlideContext';

interface ConvPreset {
  id: string;
  label: string;
  x: number[];
  h: number[];
  note: string;
}

const CONV_PRESETS: ConvPreset[] = [
  {
    id: 'hand',
    label: 'Worked: [1,2,3] * [2,1]',
    x: [1, 2, 3],
    h: [2, 1],
    note: 'Matches the hand example: linear length is 3 + 2 − 1 = 4.',
  },
  {
    id: 'boxcar',
    label: 'Boxcar * Boxcar',
    x: [1, 1, 1, 1],
    h: [1, 1, 1],
    note: 'Smoothing two rectangular pulses creates a trapezoid of length 6.',
  },
  {
    id: 'diff',
    label: 'Step * First-Diff',
    x: [1, 1, 1, 1, 1],
    h: [1, -1],
    note: 'First-difference filter [1, −1] catches the rising edge (+1) and falling edge (−1).',
  },
  {
    id: 'asym',
    label: 'Echo Kernel',
    x: [2, 0, -1, 3],
    h: [1, 0.5, 0.25],
    note: 'Decaying echo tail spreads energy across L + M − 1 = 6 samples.',
  },
];

type ImpulsePresetId = 'iir' | 'fir' | 'accum' | 'noncausal' | 'harmonic';

interface ImpulsePreset {
  id: ImpulsePresetId;
  label: string;
  description: string;
}

const IMPULSE_PRESETS: ImpulsePreset[] = [
  {
    id: 'iir',
    label: 'Causal IIR aⁿu[n]',
    description: '1st-order recursive pole at z = a. Stable iff |a| < 1.',
  },
  {
    id: 'fir',
    label: '3-Tap FIR Avg',
    description: 'h[n] = (1/3)(δ[n] + δ[n−1] + δ[n−2]). Finite support ⇒ always BIBO stable.',
  },
  {
    id: 'accum',
    label: 'Accumulator u[n]',
    description: 'Unit-step impulse response stays bounded (|h[n]| = 1) yet Σ|h[n]| = ∞.',
  },
  {
    id: 'noncausal',
    label: 'Two-Sided 0.6^{|n|}',
    description: 'Energy exists for n < 0 (non-causal), yet Σ|h[n]| = 3.0 < ∞ (BIBO stable).',
  },
  {
    id: 'harmonic',
    label: 'Harmonic (1/n)u[n−1]',
    description: 'Trap: h[n] → 0 as n → ∞, yet harmonic series diverges ⇒ BIBO unstable!',
  },
];

function computeLinearConv(x: number[], h: number[]): number[] {
  const len = x.length + h.length - 1;
  const out = new Array<number>(len).fill(0);
  for (let i = 0; i < x.length; i += 1) {
    for (let j = 0; j < h.length; j += 1) {
      out[i + j] += x[i] * h[j];
    }
  }
  return out;
}

function computeCircularConv(x: number[], h: number[], nPad: number): number[] {
  const out = new Array<number>(nPad).fill(0);
  for (let n = 0; n < nPad; n += 1) {
    let acc = 0;
    for (let k = 0; k < x.length; k += 1) {
      const idx = ((n - k) % nPad + nPad) % nPad;
      if (idx < h.length) {
        acc += x[k] * h[idx];
      }
    }
    out[n] = acc;
  }
  return out;
}

function fmt(val: number): string {
  if (Math.abs(val) < 1e-9) return '0';
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export function LtiImpulseConvolutionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'conv' | 'bibo'>('conv');

  // --- Convolution tab state ---
  const [presetId, setPresetId] = useState<string>('hand');
  const [xSig, setXSig] = useState<number[]>(CONV_PRESETS[0].x);
  const [hSig, setHSig] = useState<number[]>(CONV_PRESETS[0].h);
  const linLen = xSig.length + hSig.length - 1;
  const minN = Math.max(xSig.length, hSig.length);
  const maxN = linLen + 3;
  const [nPad, setNPad] = useState<number>(3);
  const [shiftN, setShiftN] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [compareMode, setCompareMode] = useState<'circular' | 'linear'>('circular');

  // --- BIBO tab state ---
  const [impPreset, setImpPreset] = useState<ImpulsePresetId>('iir');
  const [poleA, setPoleA] = useState<number>(0.75);

  const clampedN = Math.max(minN, Math.min(maxN, nPad));
  const maxShift = Math.max(linLen, clampedN) - 1;
  const clampedShift = Math.max(0, Math.min(maxShift, shiftN));

  const yLin = useMemo(() => computeLinearConv(xSig, hSig), [xSig, hSig]);
  const yCirc = useMemo(
    () => computeCircularConv(xSig, hSig, clampedN),
    [xSig, hSig, clampedN]
  );

  const hasAliasing = clampedN < linLen;
  const aliasedCount = Math.max(0, linLen - clampedN);

  const aliasErrorL2 = useMemo(() => {
    const compareLen = Math.max(yLin.length, yCirc.length);
    let sumSq = 0;
    for (let i = 0; i < compareLen; i += 1) {
      const a = yLin[i] ?? 0;
      const b = yCirc[i] ?? 0;
      sumSq += (a - b) * (a - b);
    }
    return Math.sqrt(sumSq);
  }, [yLin, yCirc]);

  // Stepper playback (honors reducedMotion with slower/disabled sweep or immediate toggle)
  useEffect(() => {
    if (!isPlaying || tab !== 'conv') return;
    if (reducedMotion) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setInterval(() => {
      setShiftN((prev) => (prev >= maxShift ? 0 : prev + 1));
    }, 850);
    return () => window.clearInterval(timer);
  }, [isPlaying, tab, maxShift, reducedMotion]);

  const applyConvPreset = (p: ConvPreset) => {
    setIsPlaying(false);
    setPresetId(p.id);
    setXSig([...p.x]);
    setHSig([...p.h]);
    const nextMin = Math.max(p.x.length, p.h.length);
    setNPad(nextMin);
    setShiftN(0);
  };

  const updateSample = (
    target: 'x' | 'h',
    idx: number,
    delta: number
  ) => {
    setIsPlaying(false);
    if (target === 'x') {
      setXSig((prev) =>
        prev.map((v, i) => (i === idx ? Math.max(-3, Math.min(4, Math.round((v + delta) * 4) / 4)) : v))
      );
    } else {
      setHSig((prev) =>
        prev.map((v, i) => (i === idx ? Math.max(-2, Math.min(3, Math.round((v + delta) * 4) / 4)) : v))
      );
    }
  };

  // Current flip-and-slide terms for shiftN
  const kMax = Math.max(linLen, clampedN);
  const terms = useMemo(() => {
    const rows: { k: number; xk: number; hVal: number; prod: number; wrapped: boolean }[] = [];
    for (let k = 0; k < kMax; k += 1) {
      const xk = k < xSig.length ? xSig[k] : 0;
      const linIdx = clampedShift - k;
      const modIdx = ((clampedShift - k) % clampedN + clampedN) % clampedN;
      let hVal = 0;
      let wrapped = false;
      if (compareMode === 'linear') {
        hVal = linIdx >= 0 && linIdx < hSig.length ? hSig[linIdx] : 0;
      } else {
        const directInBounds = linIdx >= 0 && linIdx < hSig.length;
        hVal = modIdx < hSig.length ? hSig[modIdx] : 0;
        wrapped = !directInBounds && modIdx < hSig.length;
      }
      rows.push({ k, xk, hVal, prod: xk * hVal, wrapped });
    }
    return rows;
  }, [kMax, xSig, hSig, clampedShift, clampedN, compareMode]);

  const currentDotSum = terms.reduce((s, r) => s + r.prod, 0);

  // Max amplitude for consistent SVG scaling in convolution plots
  const yAbsMax = useMemo(() => {
    const vals = [...yLin, ...yCirc, 1].map((v) => Math.abs(v));
    return Math.max(...vals);
  }, [yLin, yCirc]);

  const sigAbsMax = useMemo(() => {
    const vals = [...xSig, ...hSig, 1].map((v) => Math.abs(v));
    return Math.max(...vals);
  }, [xSig, hSig]);

  // --- BIBO calculations ---
  const biboNMin = -4;
  const biboNMax = 16;
  const biboData = useMemo(() => {
    const ns: number[] = [];
    const hs: number[] = [];
    const partialL1: number[] = [];
    let running = 0;
    for (let n = biboNMin; n <= biboNMax; n += 1) {
      let hVal = 0;
      if (impPreset === 'iir') {
        hVal = n >= 0 ? Math.pow(poleA, n) : 0;
      } else if (impPreset === 'fir') {
        hVal = n >= 0 && n <= 2 ? 1 / 3 : 0;
      } else if (impPreset === 'accum') {
        hVal = n >= 0 ? 1 : 0;
      } else if (impPreset === 'noncausal') {
        hVal = Math.pow(0.6, Math.abs(n));
      } else {
        hVal = n >= 1 ? 1 / n : 0;
      }
      ns.push(n);
      hs.push(hVal);
      running += Math.abs(hVal);
      partialL1.push(running);
    }

    const isCausal = ns.every((n, idx) => n >= 0 || Math.abs(hs[idx]) < 1e-12);
    const isFir = impPreset === 'fir';
    let isBiboStable = true;
    let exactL1Label = '';
    if (impPreset === 'iir') {
      isBiboStable = Math.abs(poleA) < 1;
      exactL1Label = isBiboStable
        ? `${(1 / (1 - Math.abs(poleA))).toFixed(2)} = 1 / (1 − |${poleA.toFixed(2)}|)`
        : '∞ (diverges since |a| ≥ 1)';
    } else if (impPreset === 'fir') {
      isBiboStable = true;
      exactL1Label = '1.00 (exact finite sum)';
    } else if (impPreset === 'accum') {
      isBiboStable = false;
      exactL1Label = '∞ (1 + 1 + 1 + …)';
    } else if (impPreset === 'noncausal') {
      isBiboStable = true;
      exactL1Label = '4.00 = (1 + 0.6)/(1 − 0.6)';
    } else {
      isBiboStable = false;
      exactL1Label = '∞ (harmonic series)';
    }

    const hMax = Math.max(1.2, ...hs.map((v) => Math.abs(v)));
    const l1Max = Math.max(1.5, ...partialL1);
    return { ns, hs, partialL1, isCausal, isFir, isBiboStable, exactL1Label, hMax, l1Max };
  }, [impPreset, poleA]);

  const activeConvPreset = CONV_PRESETS.find((p) => p.id === presetId);
  const activeImpPreset = IMPULSE_PRESETS.find((p) => p.id === impPreset)!;
  const transitionStyle = reducedMotion ? 'none' : 'all 0.2s ease';

  // Helper for stem plot X coordinate
  const stemX = (idx: number, count: number, x0: number, width: number) =>
    count <= 1 ? x0 + width / 2 : x0 + (idx / (count - 1)) * width;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      {/* Top mode switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'conv' ? 'primary' : ''}`}
            onClick={() => setTab('conv')}
          >
            Linear vs. Circular Convolution
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'bibo' ? 'primary' : ''}`}
            onClick={() => setTab('bibo')}
          >
            Impulse Response &amp; BIBO Checker
          </button>
        </div>
        {reducedMotion && (
          <span
            style={{
              fontSize: '0.73rem',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            Reduced motion active · instant step updates
          </span>
        )}
      </div>

      {tab === 'conv' ? (
        <>
          {/* Preset selector */}
          <div className="step-pills">
            {CONV_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-pill ${presetId === p.id ? 'active' : ''}`}
                onClick={() => applyConvPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Aliasing status banner */}
          <div
            className={`lab-banner ${hasAliasing ? 'lab-banner--danger' : 'lab-banner--ok'}`}
            style={{ transition: transitionStyle }}
          >
            <div style={{ fontSize: '0.83rem' }}>
              <strong>
                {hasAliasing
                  ? `Time-Domain Aliasing (N = ${clampedN} < L + M − 1 = ${linLen}):`
                  : `Exact Linear Match (N = ${clampedN} ≥ L + M − 1 = ${linLen}):`}
              </strong>{' '}
              {hasAliasing
                ? `${aliasedCount} tail sample${aliasedCount > 1 ? 's wrap' : ' wraps'} modulo ${clampedN} onto indices 0…${aliasedCount - 1}.`
                : 'Zero-padding leaves room for the full convolution tail — circular and linear agree identically.'}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 650,
                color: hasAliasing ? 'var(--danger)' : 'var(--ok)',
              }}
            >
              L₂ error = {fmt(aliasErrorL2)}
            </div>
          </div>

          {/* Controls row */}
          <div className="lab-grid-3">
            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Zero-padding / circular length N
              </div>
              <div className="slider-control">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  <span>N = {clampedN}</span>
                  <span style={{ color: hasAliasing ? 'var(--danger)' : 'var(--ok)' }}>
                    min exact: {linLen}
                  </span>
                </div>
                <input
                  type="range"
                  min={minN}
                  max={maxN}
                  step={1}
                  value={clampedN}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setNPad(next);
                  }}
                />
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Pad x and h with {clampedN - xSig.length} and {clampedN - hSig.length} trailing zeros.
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Flip-and-slide index n
              </div>
              <div className="slider-control">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  <span>n = {clampedShift}</span>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <button
                      type="button"
                      className="step-btn"
                      style={{ padding: '0.18rem 0.42rem' }}
                      disabled={clampedShift === 0}
                      onClick={() => {
                        setIsPlaying(false);
                        setShiftN((s) => Math.max(0, s - 1));
                      }}
                    >
                      <ChevronLeft size={13} />
                    </button>
                    <button
                      type="button"
                      className="step-btn"
                      style={{ padding: '0.18rem 0.42rem' }}
                      disabled={reducedMotion}
                      title={reducedMotion ? 'Auto-sweep disabled under reduced motion' : 'Play / pause shift sweep'}
                      onClick={() => setIsPlaying((p) => !p)}
                    >
                      {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                    </button>
                    <button
                      type="button"
                      className="step-btn"
                      style={{ padding: '0.18rem 0.42rem' }}
                      disabled={clampedShift >= maxShift}
                      onClick={() => {
                        setIsPlaying(false);
                        setShiftN((s) => Math.min(maxShift, s + 1));
                      }}
                    >
                      <ChevronRight size={13} />
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={maxShift}
                  step={1}
                  value={clampedShift}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setShiftN(Number(e.target.value));
                  }}
                />
                <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.15rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${compareMode === 'circular' ? 'active' : ''}`}
                    style={{ fontSize: '0.72rem', padding: '0.16rem 0.45rem' }}
                    onClick={() => setCompareMode('circular')}
                  >
                    Wrap h[(n−k) mod N]
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${compareMode === 'linear' ? 'active' : ''}`}
                    style={{ fontSize: '0.72rem', padding: '0.16rem 0.45rem' }}
                    onClick={() => setCompareMode('linear')}
                  >
                    Linear h[n−k]
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Tiny signal nudge (x[k], h[k])
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.74rem', fontFamily: 'var(--font-mono)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.28rem', flexWrap: 'wrap' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700, minWidth: 28 }}>x:</span>
                  {xSig.map((v, idx) => (
                    <span
                      key={`x-${idx}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.12rem',
                        border: '1px solid var(--border)',
                        borderRadius: '4px',
                        padding: '0.08rem 0.25rem',
                        background: 'var(--bg-subtle)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => updateSample('x', idx, -1)}
                        style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0 2px' }}
                        aria-label={`Decrement x[${idx}]`}
                      >
                        −
                      </button>
                      <span>{fmt(v)}</span>
                      <button
                        type="button"
                        onClick={() => updateSample('x', idx, 1)}
                        style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0 2px' }}
                        aria-label={`Increment x[${idx}]`}
                      >
                        +
                      </button>
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.28rem', flexWrap: 'wrap' }}>
                  <span style={{ color: 'var(--purple)', fontWeight: 700, minWidth: 28 }}>h:</span>
                  {hSig.map((v, idx) => (
                    <span
                      key={`h-${idx}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.12rem',
                        border: '1px solid var(--border)',
                        borderRadius: '4px',
                        padding: '0.08rem 0.25rem',
                        background: 'var(--bg-subtle)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => updateSample('h', idx, -0.5)}
                        style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0 2px' }}
                        aria-label={`Decrement h[${idx}]`}
                      >
                        −
                      </button>
                      <span>{fmt(v)}</span>
                      <button
                        type="button"
                        onClick={() => updateSample('h', idx, 0.5)}
                        style={{ border: 'none', background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0 2px' }}
                        aria-label={`Increment h[${idx}]`}
                      >
                        +
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Flip-and-slide SVG */}
          <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: '0.79rem', fontWeight: 650, color: 'var(--text)' }}>
                Step 1 — Flip-and-Slide Overlap at n = {clampedShift} (
                {compareMode === 'circular' ? `h[(${clampedShift} − k) mod ${clampedN}]` : `h[${clampedShift} − k]`})
              </span>
              <span style={{ fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                <span style={{ color: 'var(--accent)' }}>● x[k]</span>{' '}
                <span style={{ color: 'var(--purple)' }}>◆ h shifted</span>{' '}
                <span style={{ color: 'var(--danger)' }}>◇ wrapped mod N</span>
              </span>
            </div>
            <svg
              viewBox="0 0 720 148"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Flip and slide stem plot comparing x[k] and shifted h"
            >
              {/* Baseline */}
              <line x1={48} y1={84} x2={690} y2={84} stroke="var(--border-strong)" strokeWidth={1.5} />
              <text x={14} y={88} fontSize={11} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                0
              </text>
              {/* Circular boundary marker */}
              {compareMode === 'circular' && (
                <>
                  <rect
                    x={48}
                    y={16}
                    width={Math.max(40, ((clampedN - 1) / Math.max(1, kMax - 1)) * 580 + 36)}
                    height={118}
                    rx={6}
                    fill="var(--accent-soft)"
                    fillOpacity={0.35}
                    stroke="var(--accent-border)"
                    strokeDasharray="4 4"
                  />
                  <text x={58} y={30} fontSize={10} fill="var(--accent)" fontFamily="var(--font-mono)">
                    active mod-N window (0…{clampedN - 1})
                  </text>
                </>
              )}

              {terms.map((row) => {
                const cx = stemX(row.k, kMax, 80, 560);
                const xTop = 84 - (row.xk / sigAbsMax) * 44;
                const hTop = 84 - (row.hVal / sigAbsMax) * 44;
                const isOverlap = Math.abs(row.xk) > 1e-9 && Math.abs(row.hVal) > 1e-9;
                const hColor = row.wrapped ? 'var(--danger)' : 'var(--purple)';
                return (
                  <g key={`term-${row.k}`}>
                    {isOverlap && (
                      <rect
                        x={cx - 18}
                        y={22}
                        width={36}
                        height={104}
                        rx={4}
                        fill={row.wrapped ? 'var(--danger-soft)' : 'var(--teal-soft)'}
                        fillOpacity={0.65}
                      />
                    )}
                    {/* x[k] stem (offset slightly left) */}
                    <line
                      x1={cx - 6}
                      y1={84}
                      x2={cx - 6}
                      y2={xTop}
                      stroke="var(--accent)"
                      strokeWidth={2.5}
                      style={{ transition: transitionStyle }}
                    />
                    <circle
                      cx={cx - 6}
                      cy={xTop}
                      r={4.5}
                      fill={row.xk !== 0 ? 'var(--accent)' : 'var(--bg-elevated)'}
                      stroke="var(--accent)"
                      strokeWidth={1.6}
                    />
                    {/* h shifted stem (offset slightly right) */}
                    <line
                      x1={cx + 6}
                      y1={84}
                      x2={cx + 6}
                      y2={hTop}
                      stroke={hColor}
                      strokeWidth={2.5}
                      strokeDasharray={row.wrapped ? '3 2' : undefined}
                      style={{ transition: transitionStyle }}
                    />
                    <rect
                      x={cx + 2}
                      y={hTop - 4}
                      width={8}
                      height={8}
                      transform={`rotate(45 ${cx + 6} ${hTop})`}
                      fill={row.hVal !== 0 && !row.wrapped ? hColor : 'var(--bg-elevated)'}
                      stroke={hColor}
                      strokeWidth={1.6}
                    />
                    {/* Index label */}
                    <text
                      x={cx}
                      y={136}
                      textAnchor="middle"
                      fontSize={10.5}
                      fill="var(--text-muted)"
                      fontFamily="var(--font-mono)"
                    >
                      k={row.k}
                    </text>
                    {isOverlap && (
                      <text
                        x={cx}
                        y={18}
                        textAnchor="middle"
                        fontSize={9.5}
                        fontWeight={700}
                        fill={row.wrapped ? 'var(--danger)' : 'var(--teal)'}
                        fontFamily="var(--font-mono)"
                      >
                        {fmt(row.prod)}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div
              style={{
                marginTop: '0.35rem',
                padding: '0.45rem 0.65rem',
                background: 'var(--bg-code)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                color: 'var(--text-secondary)',
                overflowX: 'auto',
              }}
            >
              {compareMode === 'circular' ? `y_circ[${clampedShift}]` : `y_lin[${clampedShift}]`} ={' '}
              {terms
                .filter((r) => Math.abs(r.prod) > 1e-9 || r.k < xSig.length)
                .map((r) => `(${fmt(r.xk)}×${fmt(r.hVal)}${r.wrapped ? '↺' : ''})`)
                .join(' + ')}{' '}
              = <strong style={{ color: 'var(--text)' }}>{fmt(currentDotSum)}</strong>
              {activeConvPreset ? `  ·  ${activeConvPreset.note}` : ''}
            </div>
          </div>

          {/* Output comparison SVG */}
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.65rem 0.8rem', minWidth: 0 }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--teal)', marginBottom: '0.25rem' }}>
                Exact Linear Convolution y_lin[n] (len {linLen})
              </div>
              <svg viewBox="0 0 340 120" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <line x1={26} y1={72} x2={322} y2={72} stroke="var(--border-strong)" strokeWidth={1.3} />
                {Array.from({ length: kMax }, (_, i) => {
                  const val = i < yLin.length ? yLin[i] : 0;
                  const cx = stemX(i, kMax, 46, 252);
                  const top = 72 - (val / yAbsMax) * 46;
                  const isActive = i === clampedShift;
                  return (
                    <g key={`lin-${i}`}>
                      {isActive && (
                        <rect x={cx - 14} y={12} width={28} height={96} rx={4} fill="var(--teal-soft)" />
                      )}
                      <line
                        x1={cx}
                        y1={72}
                        x2={cx}
                        y2={top}
                        stroke={i < yLin.length ? 'var(--teal)' : 'var(--border-strong)'}
                        strokeWidth={isActive ? 3.2 : 2.3}
                      />
                      <circle
                        cx={cx}
                        cy={top}
                        r={isActive ? 5 : 4}
                        fill={i < yLin.length ? 'var(--teal)' : 'var(--bg-elevated)'}
                        stroke={i < yLin.length ? 'var(--teal)' : 'var(--border-strong)'}
                        strokeWidth={1.4}
                      />
                      <text x={cx} y={top + (val >= 0 ? -8 : 14)} textAnchor="middle" fontSize={10} fontWeight={650} fill="var(--text)" fontFamily="var(--font-mono)">
                        {i < yLin.length ? fmt(val) : '·'}
                      </text>
                      <text x={cx} y={112} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                        {i}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.8rem', minWidth: 0 }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 650, color: hasAliasing ? 'var(--danger)' : 'var(--ok)', marginBottom: '0.25rem' }}>
                Circular Convolution y_circ[n] (N = {clampedN})
              </div>
              <svg viewBox="0 0 340 120" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <line x1={26} y1={72} x2={322} y2={72} stroke="var(--border-strong)" strokeWidth={1.3} />
                {Array.from({ length: kMax }, (_, i) => {
                  const inN = i < clampedN;
                  const val = inN ? yCirc[i] : 0;
                  const linRef = i < yLin.length ? yLin[i] : 0;
                  const isDiff = inN && Math.abs(val - linRef) > 1e-6;
                  const cx = stemX(i, kMax, 46, 252);
                  const top = 72 - (val / yAbsMax) * 46;
                  const isActive = i === clampedShift;
                  const color = !inN ? 'var(--border-strong)' : isDiff ? 'var(--danger)' : 'var(--ok)';
                  return (
                    <g key={`circ-${i}`}>
                      {isActive && (
                        <rect
                          x={cx - 14}
                          y={12}
                          width={28}
                          height={96}
                          rx={4}
                          fill={isDiff ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                        />
                      )}
                      {inN && (
                        <>
                          <line x1={cx} y1={72} x2={cx} y2={top} stroke={color} strokeWidth={isActive ? 3.2 : 2.3} />
                          <circle cx={cx} cy={top} r={isActive ? 5 : 4} fill={color} />
                          <text x={cx} y={top + (val >= 0 ? -8 : 14)} textAnchor="middle" fontSize={10} fontWeight={650} fill={isDiff ? 'var(--danger)' : 'var(--text)'} fontFamily="var(--font-mono)">
                            {fmt(val)}{isDiff ? '!' : ''}
                          </text>
                        </>
                      )}
                      {!inN && (
                        <text x={cx} y={64} textAnchor="middle" fontSize={9.5} fill="var(--text-faint)" fontFamily="var(--font-mono)">
                          ×
                        </text>
                      )}
                      <text x={cx} y={112} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                        {i}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </>
      ) : (
        /* --- TAB 2: IMPULSE RESPONSE & BIBO STABILITY CHECKER --- */
        <>
          <div className="step-pills">
            {IMPULSE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-pill ${impPreset === p.id ? 'active' : ''}`}
                onClick={() => setImpPreset(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div
            className={`lab-banner ${biboData.isBiboStable ? 'lab-banner--ok' : 'lab-banner--danger'}`}
          >
            <div style={{ fontSize: '0.83rem' }}>
              <strong>{activeImpPreset.label}:</strong> {activeImpPreset.description}
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '0.73rem', fontWeight: 700 }}>
              <span
                style={{
                  padding: '0.18rem 0.48rem',
                  borderRadius: '9999px',
                  border: `1px solid ${biboData.isCausal ? 'var(--ok-border)' : 'var(--warn-border)'}`,
                  background: biboData.isCausal ? 'var(--ok-soft)' : 'var(--warn-soft)',
                  color: biboData.isCausal ? 'var(--ok)' : 'var(--warn)',
                }}
              >
                {biboData.isCausal ? 'CAUSAL' : 'NON-CAUSAL'}
              </span>
              <span
                style={{
                  padding: '0.18rem 0.48rem',
                  borderRadius: '9999px',
                  border: '1px solid var(--accent-border)',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                {biboData.isFir ? 'FIR' : 'IIR'}
              </span>
              <span
                style={{
                  padding: '0.18rem 0.48rem',
                  borderRadius: '9999px',
                  border: `1px solid ${biboData.isBiboStable ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                  background: biboData.isBiboStable ? 'var(--ok-soft)' : 'var(--danger-soft)',
                  color: biboData.isBiboStable ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {biboData.isBiboStable ? 'BIBO STABLE' : 'BIBO UNSTABLE'}
              </span>
            </div>
          </div>

          {impPreset === 'iir' && (
            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>
                  Pole location a (feedback coefficient in y[n] = a·y[n−1] + x[n])
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: Math.abs(poleA) < 1 ? 'var(--ok)' : 'var(--danger)' }}>
                    a = {poleA.toFixed(2)} (|a| {Math.abs(poleA) < 1 ? '< 1' : Math.abs(poleA) === 1 ? '= 1' : '> 1'})
                  </span>
                  <button
                    type="button"
                    className="step-btn"
                    style={{ padding: '0.18rem 0.45rem' }}
                    onClick={() => setPoleA(0.75)}
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={-1.25}
                max={1.25}
                step={0.05}
                value={poleA}
                onChange={(e) => setPoleA(Number(e.target.value))}
                style={{ width: '100%', accentColor: Math.abs(poleA) < 1 ? 'var(--ok)' : 'var(--danger)' }}
              />
            </div>
          )}

          <div className="lab-grid-2">
            {/* h[n] plot */}
            <div className="panel-box" style={{ padding: '0.65rem 0.8rem', minWidth: 0 }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 650, marginBottom: '0.2rem', color: 'var(--text)' }}>
                Impulse Response h[n] (n = −4…16)
              </div>
              <svg viewBox="0 0 360 155" style={{ width: '100%', height: 'auto', display: 'block' }}>
                {/* Non-causal shading */}
                <rect x={28} y={14} width={60} height={116} fill="var(--warn-soft)" fillOpacity={0.55} />
                <text x={58} y={26} textAnchor="middle" fontSize={9} fill="var(--warn)" fontFamily="var(--font-mono)">
                  n &lt; 0
                </text>
                <line x1={28} y1={82} x2={342} y2={82} stroke="var(--border-strong)" strokeWidth={1.3} />
                {biboData.ns.map((n, idx) => {
                  const cx = stemX(idx, biboData.ns.length, 38, 294);
                  const val = biboData.hs[idx];
                  const top = 82 - (val / biboData.hMax) * 54;
                  const stemColor = n < 0 && Math.abs(val) > 1e-9
                    ? 'var(--warn)'
                    : biboData.isBiboStable
                    ? 'var(--accent)'
                    : 'var(--danger)';
                  return (
                    <g key={`h-${n}`}>
                      <line x1={cx} y1={82} x2={cx} y2={top} stroke={stemColor} strokeWidth={2} />
                      <circle cx={cx} cy={top} r={3.2} fill={Math.abs(val) > 1e-9 ? stemColor : 'var(--bg-elevated)'} stroke={stemColor} strokeWidth={1.2} />
                      {n % 4 === 0 && (
                        <text x={cx} y={144} textAnchor="middle" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                          {n}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Running L1 sum plot */}
            <div className="panel-box" style={{ padding: '0.65rem 0.8rem', minWidth: 0 }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 650, marginBottom: '0.2rem', color: 'var(--text)' }}>
                Partial ℓ¹ Sum S(K) = Σ |h[n]| up to n = K
              </div>
              <svg viewBox="0 0 360 155" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <line x1={38} y1={124} x2={342} y2={124} stroke="var(--border-strong)" strokeWidth={1.3} />
                <line x1={38} y1={16} x2={38} y2={124} stroke="var(--border-strong)" strokeWidth={1.3} />
                <polyline
                  fill="none"
                  stroke={biboData.isBiboStable ? 'var(--ok)' : 'var(--danger)'}
                  strokeWidth={2.5}
                  points={biboData.partialL1
                    .map((s, idx) => {
                      const cx = stemX(idx, biboData.ns.length, 44, 288);
                      const cy = 124 - (s / biboData.l1Max) * 98;
                      return `${cx},${cy}`;
                    })
                    .join(' ')}
                />
                {biboData.partialL1.map((s, idx) => {
                  const cx = stemX(idx, biboData.ns.length, 44, 288);
                  const cy = 124 - (s / biboData.l1Max) * 98;
                  const n = biboData.ns[idx];
                  return (
                    <g key={`l1-${n}`}>
                      <circle cx={cx} cy={cy} r={2.5} fill={biboData.isBiboStable ? 'var(--ok)' : 'var(--danger)'} />
                      {n % 4 === 0 && (
                        <text x={cx} y={144} textAnchor="middle" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                          {n}
                        </text>
                      )}
                    </g>
                  );
                })}
                <text x={32} y={24} textAnchor="end" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                  {biboData.l1Max.toFixed(1)}
                </text>
                <text x={32} y={126} textAnchor="end" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                  0
                </text>
              </svg>
              <div style={{ fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                S(16) = {biboData.partialL1[biboData.partialL1.length - 1].toFixed(2)} · Exact ‖h‖₁ ={' '}
                <strong style={{ color: biboData.isBiboStable ? 'var(--ok)' : 'var(--danger)' }}>
                  {biboData.exactL1Label}
                </strong>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
