import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Pause, Play, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type DitherMode = 'off' | 'tpdf';
type NoiseShapingOrder = 0 | 1 | 2;

function foldAlias(f0: number, fs: number): number {
  if (fs <= 0) return 0;
  const k = Math.round(f0 / fs);
  return Math.abs(f0 - k * fs);
}

// Deterministic pseudo-random helper for stable TPDF dither across renders
function hashNoise(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function tpdfNoise(idx: number, step: number): number {
  // Sum of two independent Uniform[-0.5, 0.5] => Triangular[-1, 1] * LSB
  const u1 = hashNoise(idx * 2 + 1) - 0.5;
  const u2 = hashNoise(idx * 2 + 2) - 0.5;
  return (u1 + u2) * step;
}

export function NyquistAliasingSqnrLab() {
  const { reducedMotion } = useSlidePlayback();

  const [f0, setF0] = useState(3.0);
  const [fs, setFs] = useState(12.0);
  const [bits, setBits] = useState(4);
  const [dither, setDither] = useState<DitherMode>('off');
  const [antiAlias, setAntiAlias] = useState(false);
  const [osr, setOsr] = useState(1);
  const [order, setOrder] = useState<NoiseShapingOrder>(1);
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(0);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing || reducedMotion) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTimeRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTimeRef.current !== null) {
        const dt = (now - lastTimeRef.current) / 1000;
        setPhase((p) => (p + dt * 1.4) % (2 * Math.PI));
      }
      lastTimeRef.current = now;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, reducedMotion]);

  const nyquist = fs / 2;
  const isAliased = f0 > nyquist + 1e-6;
  const isAtNyquist = Math.abs(f0 - nyquist) <= 1e-6;
  const fAlias = foldAlias(f0, fs);
  const levels = 1 << bits;
  const lsb = 2 / levels; // Full-scale range [-1, +1]

  const duration = 1.0; // 1.0 second observation window

  const computation = useMemo(() => {
    const analogPts = 280;
    const analogPath: { t: number; y: number }[] = [];
    const aliasPath: { t: number; y: number }[] = [];

    const effectiveGain = antiAlias && isAliased ? 0.08 : 1.0;
    // Compute exact folded phase for cos/sin consistency
    const k = Math.round(f0 / fs);
    const signedDiff = f0 - k * fs;

    for (let i = 0; i <= analogPts; i++) {
      const t = (i / analogPts) * duration;
      const y = effectiveGain * Math.sin(2 * Math.PI * f0 * t + phase);
      analogPath.push({ t, y });

      const yRec = effectiveGain * Math.sin(2 * Math.PI * signedDiff * t + phase);
      aliasPath.push({ t, y: yRec });
    }

    const numSamples = Math.max(2, Math.floor(fs * duration) + 1);
    const samples: { t: number; raw: number; quant: number; err: number }[] = [];
    let sigPower = 0;
    let errPower = 0;

    for (let n = 0; n < numSamples; n++) {
      const t = n / fs;
      if (t > duration + 1e-9) break;
      const raw = effectiveGain * Math.sin(2 * Math.PI * f0 * t + phase);
      const d = dither === 'tpdf' ? tpdfNoise(n + 11, lsb) : 0;
      const shifted = raw + d;
      // Mid-riser style clipped uniform quantization on [-1, 1]
      const qIdx = Math.round(shifted / lsb);
      const qClipped = Math.max(-levels / 2, Math.min(levels / 2 - 1, qIdx));
      const quant = qClipped * lsb;
      const err = quant - raw;
      samples.push({ t, raw, quant, err });
      sigPower += raw * raw;
      errPower += err * err;
    }

    const empSqnr =
      errPower > 1e-12 ? 10 * Math.log10(sigPower / errPower) : 99.9;
    const theoSqnr = 6.0206 * bits + 1.7609;
    const log2Osr = Math.log2(osr);
    const osrGainDb =
      order === 0
        ? 3.0103 * log2Osr
        : order === 1
          ? 9.0309 * log2Osr - 5.17 * (osr > 1 ? 1 : 0)
          : 15.0515 * log2Osr - 12.9 * (osr > 1 ? 1 : 0);
    const effectiveSqnr = theoSqnr + osrGainDb;
    const enob = (effectiveSqnr - 1.7609) / 6.0206;

    return {
      analogPath,
      aliasPath,
      samples,
      empSqnr,
      theoSqnr,
      osrGainDb,
      effectiveSqnr,
      enob,
      effectiveGain,
    };
  }, [f0, fs, bits, dither, antiAlias, osr, order, phase, lsb, levels, isAliased]);

  const applyPreset = (preset: 'clean' | 'nyquist' | 'alias' | 'lowbit') => {
    if (preset === 'clean') {
      setF0(2.0);
      setFs(12.0);
      setBits(6);
      setDither('off');
      setAntiAlias(false);
    } else if (preset === 'nyquist') {
      setF0(6.0);
      setFs(12.0);
      setBits(6);
      setDither('off');
      setAntiAlias(false);
    } else if (preset === 'alias') {
      setF0(9.0);
      setFs(12.0);
      setBits(6);
      setDither('off');
      setAntiAlias(false);
    } else {
      setF0(2.0);
      setFs(20.0);
      setBits(3);
      setDither('tpdf');
      setAntiAlias(false);
    }
    setPhase(0.25);
  };

  // SVG Time Plot geometry
  const tw = 490;
  const th = 210;
  const tPadL = 42;
  const tPadR = 16;
  const tPadT = 20;
  const tPadB = 28;
  const tPlotW = tw - tPadL - tPadR;
  const tPlotH = th - tPadT - tPadB;
  const tx = (t: number) => tPadL + (t / duration) * tPlotW;
  const ty = (y: number) => tPadT + ((1.2 - y) / 2.4) * tPlotH;

  const analogPolyline = computation.analogPath
    .map((p) => `${tx(p.t).toFixed(1)},${ty(p.y).toFixed(1)}`)
    .join(' ');
  const aliasPolyline = computation.aliasPath
    .map((p) => `${tx(p.t).toFixed(1)},${ty(p.y).toFixed(1)}`)
    .join(' ');

  // SVG Spectrum Plot geometry
  const sw = 280;
  const sh = 210;
  const sPadL = 34;
  const sPadR = 14;
  const sPadT = 20;
  const sPadB = 28;
  const sPlotW = sw - sPadL - sPadR;
  const sPlotH = sh - sPadT - sPadB;
  const fMax = 14;
  const sx = (f: number) => sPadL + (Math.min(fMax, Math.max(0, f)) / fMax) * sPlotW;
  const syBase = sPadT + sPlotH;

  const reset = () => {
    setF0(3.0);
    setFs(12.0);
    setBits(4);
    setDither('off');
    setAntiAlias(false);
    setOsr(1);
    setOrder(1);
    setPhase(0);
    setPlaying(false);
  };

  return (
    <CustomLab
      title="Nyquist, Aliasing & SQNR Interactive Lab"
      badge="Interactive Lab"
      actions={
        <>
          {!reducedMotion && (
            <button
              type="button"
              className={`step-btn ${playing ? 'active' : ''}`}
              onClick={() => setPlaying((v) => !v)}
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
              {playing ? 'Pause' : 'Animate Phase'}
            </button>
          )}
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '4px 2px' }}>
        {/* Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Presets:</span>
          <button type="button" className="step-btn" onClick={() => applyPreset('clean')}>
            Clean (2 Hz @ 12 Hz)
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('nyquist')}>
            Nyquist (6 Hz @ 12 Hz)
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('alias')}>
            Severe Alias (9 Hz @ 12 Hz)
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('lowbit')}>
            3-Bit + TPDF Dither
          </button>
        </div>

        {/* Sliders */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: 12,
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '10px 12px',
          }}
        >
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
            <span>
              Tone Frequency <strong>f0 = {f0.toFixed(1)} Hz</strong>
            </span>
            <input
              type="range"
              min={0.5}
              max={12}
              step={0.5}
              value={f0}
              onChange={(e) => setF0(Number(e.target.value))}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
            <span>
              Sample Rate <strong>fs = {fs.toFixed(1)} Hz</strong>
            </span>
            <input
              type="range"
              min={2}
              max={24}
              step={1}
              value={fs}
              onChange={(e) => setFs(Number(e.target.value))}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
            <span>
              ADC Bits <strong>N = {bits} bits</strong> ({levels} levels)
            </span>
            <input
              type="range"
              min={2}
              max={10}
              step={1}
              value={bits}
              onChange={(e) => setBits(Number(e.target.value))}
            />
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`step-btn ${antiAlias ? 'active' : ''}`}
                onClick={() => setAntiAlias((v) => !v)}
              >
                Anti-Alias LPF: {antiAlias ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${dither === 'tpdf' ? 'active' : ''}`}
                onClick={() => setDither((d) => (d === 'off' ? 'tpdf' : 'off'))}
              >
                TPDF Dither: {dither === 'tpdf' ? 'ON' : 'OFF'}
              </button>
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>OSR:</span>
              {[1, 2, 4, 8, 16].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`step-btn ${osr === val ? 'active' : ''}`}
                  style={{ padding: '2px 7px', fontSize: 11 }}
                  onClick={() => setOsr(val)}
                >
                  {val}×
                </button>
              ))}
              <select
                value={order}
                onChange={(e) => setOrder(Number(e.target.value) as NoiseShapingOrder)}
                style={{
                  fontSize: 11,
                  padding: '2px 6px',
                  borderRadius: 6,
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text)',
                }}
                aria-label="Noise shaping order"
              >
                <option value={0}>Flat (0th)</option>
                <option value={1}>ΣΔ 1st-ord</option>
                <option value={2}>ΣΔ 2nd-ord</option>
              </select>
            </div>
          </div>
        </div>

        {/* Plots */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.75fr) minmax(0, 1fr)',
            gap: 12,
          }}
        >
          {/* Time Domain */}
          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: 8,
              minWidth: 0,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 11.5,
                color: 'var(--text-muted)',
                marginBottom: 4,
              }}
            >
              <strong style={{ color: 'var(--text)' }}>Time Domain: Analog vs. Sampled &amp; Quantized</strong>
              <span>
                <span style={{ color: 'var(--accent)' }}>● True f0</span>{' '}
                {isAliased && !antiAlias && <span style={{ color: 'var(--danger)' }}>-- Alias</span>}{' '}
                <span style={{ color: 'var(--teal)' }}>◆ Quantized</span>
              </span>
            </div>
            <svg
              viewBox={`0 0 ${tw} ${th}`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Time-domain sampling and quantization waveform"
            >
              {/* Quantization horizontal grid lines (show when <= 4 bits so readable) */}
              {bits <= 4 &&
                Array.from({ length: levels + 1 }, (_, i) => -1 + i * lsb).map((lvl) => (
                  <line
                    key={lvl.toFixed(3)}
                    x1={tPadL}
                    y1={ty(lvl)}
                    x2={tw - tPadR}
                    y2={ty(lvl)}
                    stroke="var(--border)"
                    strokeWidth="0.7"
                    strokeDasharray="2 3"
                  />
                ))}
              {/* Zero axis */}
              <line x1={tPadL} y1={ty(0)} x2={tw - tPadR} y2={ty(0)} stroke="var(--border-strong)" strokeWidth="1" />
              <line x1={tPadL} y1={tPadT} x2={tPadL} y2={tPadT + tPlotH} stroke="var(--border-strong)" strokeWidth="1" />
              <text x={tPadL - 6} y={ty(1) + 4} textAnchor="end" fontSize="9.5" fill="var(--text-faint)">
                +1
              </text>
              <text x={tPadL - 6} y={ty(0) + 4} textAnchor="end" fontSize="9.5" fill="var(--text-faint)">
                0
              </text>
              <text x={tPadL - 6} y={ty(-1) + 4} textAnchor="end" fontSize="9.5" fill="var(--text-faint)">
                -1
              </text>
              <text x={tPadL} y={th - 8} textAnchor="start" fontSize="9.5" fill="var(--text-faint)">
                0.0s
              </text>
              <text x={tPadL + tPlotW / 2} y={th - 8} textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
                0.5s
              </text>
              <text x={tw - tPadR} y={th - 8} textAnchor="end" fontSize="9.5" fill="var(--text-faint)">
                1.0s
              </text>

              {/* True continuous wave */}
              <polyline
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                opacity={antiAlias && isAliased ? 0.35 : 0.85}
                points={analogPolyline}
              />

              {/* Reconstructed alias wave */}
              {isAliased && !antiAlias && (
                <polyline
                  fill="none"
                  stroke="var(--danger)"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                  points={aliasPolyline}
                />
              )}

              {/* Discrete stems + quantized points */}
              {computation.samples.map((s, idx) => (
                <g key={idx}>
                  <line
                    x1={tx(s.t)}
                    y1={ty(0)}
                    x2={tx(s.t)}
                    y2={ty(s.quant)}
                    stroke="var(--teal)"
                    strokeWidth="1.2"
                    opacity="0.7"
                  />
                  {/* Ideal unquantized sample */}
                  <circle cx={tx(s.t)} cy={ty(s.raw)} r="2.6" fill="var(--accent)" opacity="0.6" />
                  {/* Quantized sample */}
                  <rect
                    x={tx(s.t) - 3.2}
                    y={ty(s.quant) - 3.2}
                    width="6.4"
                    height="6.4"
                    rx="1.2"
                    fill="var(--teal)"
                    stroke="var(--bg-elevated)"
                    strokeWidth="0.9"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Spectrum */}
          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: 8,
              minWidth: 0,
            }}
          >
            <div style={{ fontSize: 11.5, marginBottom: 4 }}>
              <strong style={{ color: 'var(--text)' }}>Spectrum (0–14 Hz) &amp; Folding</strong>
            </div>
            <svg
              viewBox={`0 0 ${sw} ${sh}`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Frequency-domain spectrum showing true tone, Nyquist limit, and alias"
            >
              {/* Alias zone shading */}
              <rect
                x={sx(nyquist)}
                y={sPadT}
                width={Math.max(0, sx(fMax) - sx(nyquist))}
                height={sPlotH}
                fill="var(--danger-soft)"
                opacity="0.7"
              />
              {/* Axes */}
              <line x1={sPadL} y1={syBase} x2={sw - sPadR} y2={syBase} stroke="var(--border-strong)" strokeWidth="1" />
              <line x1={sPadL} y1={sPadT} x2={sPadL} y2={syBase} stroke="var(--border-strong)" strokeWidth="1" />

              {/* Nyquist vertical line */}
              <line
                x1={sx(nyquist)}
                y1={sPadT}
                x2={sx(nyquist)}
                y2={syBase}
                stroke="var(--warn)"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />
              <text
                x={Math.min(sw - sPadR - 4, Math.max(sPadL + 4, sx(nyquist)))}
                y={sPadT - 5}
                textAnchor={nyquist > 11 ? 'end' : 'middle'}
                fontSize="9.5"
                fontWeight="700"
                fill="var(--warn)"
              >
                fs/2={nyquist.toFixed(1)}
              </text>

              {/* True tone spike */}
              <line
                x1={sx(f0)}
                y1={syBase}
                x2={sx(f0)}
                y2={syBase - sPlotH * 0.82 * computation.effectiveGain}
                stroke="var(--accent)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle
                cx={sx(f0)}
                cy={syBase - sPlotH * 0.82 * computation.effectiveGain}
                r="4"
                fill="var(--accent)"
              />

              {/* Alias folded spike */}
              {isAliased && !antiAlias && (
                <>
                  <line
                    x1={sx(fAlias)}
                    y1={syBase}
                    x2={sx(fAlias)}
                    y2={syBase - sPlotH * 0.82}
                    stroke="var(--danger)"
                    strokeWidth="3.2"
                    strokeDasharray="4 2"
                    strokeLinecap="round"
                  />
                  <circle cx={sx(fAlias)} cy={syBase - sPlotH * 0.82} r="3.8" fill="var(--danger)" />
                  <text
                    x={sx(fAlias)}
                    y={syBase - sPlotH * 0.82 - 8}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="var(--danger)"
                  >
                    alias {fAlias.toFixed(1)}
                  </text>
                </>
              )}

              {/* X-axis ticks */}
              {[0, 3, 6, 9, 12].map((tick) => (
                <text key={tick} x={sx(tick)} y={sh - 8} textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
                  {tick}
                </text>
              ))}
              <text x={sPadL - 6} y={sPadT + 8} textAnchor="end" fontSize="9" fill="var(--text-faint)">
                |X|
              </text>
              <text x={sw - sPadR} y={sh - 19} textAnchor="end" fontSize="8.5" fill="var(--text-faint)">
                Hz
              </text>
            </svg>
          </div>
        </div>

        {/* Metrics Readout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
            gap: 8,
            fontSize: 12,
          }}
        >
          <div
            style={{
              background: isAliased && !antiAlias ? 'var(--danger-soft)' : isAtNyquist ? 'var(--warn-soft)' : 'var(--ok-soft)',
              border: `1px solid ${isAliased && !antiAlias ? 'var(--danger-border)' : isAtNyquist ? 'var(--warn-border)' : 'var(--ok-border)'}`,
              borderRadius: 6,
              padding: '7px 10px',
            }}
          >
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Activity size={12} /> Aliasing State
            </div>
            <div
              style={{
                fontWeight: 700,
                color: isAliased && !antiAlias ? 'var(--danger)' : isAtNyquist ? 'var(--warn)' : 'var(--ok)',
              }}
            >
              {isAliased
                ? antiAlias
                  ? 'Attenuated (LPF)'
                  : `Aliased → ${fAlias.toFixed(1)} Hz`
                : isAtNyquist
                  ? 'At Nyquist Limit!'
                  : 'Safe (f0 < fs/2)'}
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '7px 10px',
            }}
          >
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>Ideal SQNR (6.02N+1.76)</div>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {computation.theoSqnr.toFixed(1)} dB
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '7px 10px',
            }}
          >
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>Window Sample SQNR</div>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {computation.empSqnr.toFixed(1)} dB
            </div>
          </div>

          <div
            style={{
              background: 'var(--purple-soft)',
              border: '1px solid var(--purple-border)',
              borderRadius: 6,
              padding: '7px 10px',
            }}
          >
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>With {osr}× OSR Gain</div>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--purple)' }}>
              {computation.effectiveSqnr.toFixed(1)} dB ({computation.enob.toFixed(1)} ENOB)
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
