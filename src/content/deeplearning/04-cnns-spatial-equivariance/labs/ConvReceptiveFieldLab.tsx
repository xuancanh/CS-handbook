import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  Calculator,
  CheckCircle2,
  Grid3X3,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'erf' | 'blurpool' | 'arithmetic';

type ArchKind = 'standard' | 'dw-sep' | 'resnet-bottleneck' | 'convnext';
type DownsampleKind = 'maxpool-s2' | 'conv-s2' | 'blurpool-s2';
type SignalKind = 'step' | 'impulse' | 'checker';

function convolve1D(a: number[], b: number[]): number[] {
  const out = new Array<number>(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      out[i + j] += a[i] * b[j];
    }
  }
  return out;
}

function makeDilatedKernel(k: number, dilation: number): number[] {
  const span = dilation * (k - 1) + 1;
  const ker = new Array<number>(span).fill(0);
  const weight = 1 / k;
  for (let i = 0; i < k; i++) {
    ker[i * dilation] = weight;
  }
  return ker;
}

function compute1dErfProfile(
  depth: number,
  kernelSize: number,
  dilation: number,
  withResNetSkips: boolean
): {
  profile: number[];
  trfWidth: number;
  erf95Width: number;
  stdDev: number;
  centerMass: number;
} {
  const ker = makeDilatedKernel(kernelSize, dilation);
  let dist = [1.0];
  const layerProfiles: number[][] = [dist];

  for (let l = 1; l <= depth; l++) {
    const conv = convolve1D(dist, ker);
    if (withResNetSkips) {
      // Mixture of identity bypass (0.55) and residual branch (0.45)
      const pad = Math.floor((conv.length - dist.length) / 2);
      const mixed = conv.map((v, idx) => {
        const oldIdx = idx - pad;
        const skipVal = oldIdx >= 0 && oldIdx < dist.length ? dist[oldIdx] : 0;
        return 0.52 * skipVal + 0.48 * v;
      });
      const sum = mixed.reduce((acc, x) => acc + x, 0) || 1;
      dist = mixed.map((x) => x / sum);
    } else {
      const sum = conv.reduce((acc, x) => acc + x, 0) || 1;
      dist = conv.map((x) => x / sum);
    }
    layerProfiles.push(dist);
  }

  const final = layerProfiles[layerProfiles.length - 1];
  const trfWidth = final.length;
  const center = (trfWidth - 1) / 2;

  let variance = 0;
  for (let i = 0; i < final.length; i++) {
    const dx = i - center;
    variance += final[i] * dx * dx;
  }
  const stdDev = Math.sqrt(variance);

  // Measure smallest symmetric central interval capturing >= 95% of gradient mass
  const centerIdx = Math.floor(center);
  let mass = final[centerIdx];
  let radius = 0;
  while (mass < 0.95 && radius < centerIdx) {
    radius++;
    const left = centerIdx - radius;
    const right = centerIdx + radius;
    if (left >= 0) mass += final[left];
    if (right < final.length && right !== left) mass += final[right];
  }
  const erf95Width = 2 * radius + 1;
  const centerMass = final[centerIdx];

  return { profile: final, trfWidth, erf95Width, stdDev, centerMass };
}

function buildInputSignal(kind: SignalKind, length = 16): number[] {
  const arr = new Array<number>(length).fill(0);
  if (kind === 'step') {
    for (let i = 5; i <= 10; i++) arr[i] = 1.0;
  } else if (kind === 'impulse') {
    arr[6] = 1.0;
    arr[7] = 0.4;
  } else {
    for (let i = 2; i < 14; i++) {
      arr[i] = i % 2 === 0 ? 1.0 : 0.15;
    }
  }
  return arr;
}

function circularShift(arr: number[], delta: number): number[] {
  const n = arr.length;
  const out = new Array<number>(n).fill(0);
  for (let i = 0; i < n; i++) {
    const src = (((i - delta) % n) + n) % n;
    out[i] = arr[src];
  }
  return out;
}

function applyDownsample1D(signal: number[], mode: DownsampleKind): number[] {
  const n = signal.length;
  if (mode === 'maxpool-s2') {
    const out: number[] = [];
    for (let i = 0; i < n; i += 2) {
      const a = signal[i];
      const b = signal[(i + 1) % n];
      out.push(Math.max(a, b));
    }
    return out;
  }
  if (mode === 'conv-s2') {
    // Unfiltered stride-2 strided 1D edge/point filter [0.25, 0.75] sampled every 2 pixels
    const out: number[] = [];
    for (let i = 0; i < n; i += 2) {
      const a = signal[i];
      const b = signal[(i + 1) % n];
      out.push(0.2 * a + 0.8 * b);
    }
    return out;
  }
  // BlurPool: stride-1 MaxPool(k=2) followed by [1, 2, 1]/4 low-pass blur + stride-2 subsample
  const denseMax = signal.map((v, i) => Math.max(v, signal[(i + 1) % n]));
  const out: number[] = [];
  for (let i = 0; i < n; i += 2) {
    const left = denseMax[(i - 1 + n) % n];
    const mid = denseMax[i];
    const right = denseMax[(i + 1) % n];
    out.push(0.25 * left + 0.5 * mid + 0.25 * right);
  }
  return out;
}

function formatCompact(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(Math.round(n));
}

export function ConvReceptiveFieldLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<LabMode>('erf');

  // Tab 1: ERF state
  const [depth, setDepth] = useState<number>(6);
  const [kernelSize, setKernelSize] = useState<number>(3);
  const [dilation, setDilation] = useState<number>(1);
  const [withSkips, setWithSkips] = useState<boolean>(false);
  const [erfGuess, setErfGuess] = useState<string | null>(null);

  // Tab 2: BlurPool state
  const [signalKind, setSignalKind] = useState<SignalKind>('step');
  const [shiftPx, setShiftPx] = useState<number>(1);
  const [downsampleMode, setDownsampleMode] = useState<DownsampleKind>('maxpool-s2');

  // Tab 3: Arithmetic & FLOPs state
  const [inputRes, setInputRes] = useState<number>(56);
  const [channels, setChannels] = useState<number>(256);
  const [archKernel, setArchKernel] = useState<number>(3);
  const [stride, setStride] = useState<number>(1);
  const [archKind, setArchKind] = useState<ArchKind>('standard');

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current.querySelectorAll('.convlab-anim'),
        { opacity: 0.25, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.02, ease: 'power2.out' }
      );
    },
    { dependencies: [mode, depth, kernelSize, dilation, withSkips, downsampleMode, shiftPx, signalKind, archKind], scope: stageRef }
  );

  const erfData = useMemo(
    () => compute1dErfProfile(depth, kernelSize, dilation, withSkips),
    [depth, kernelSize, dilation, withSkips]
  );

  // Build 2D separable outer-product slice (cropped to max 21x21 center window for crisp SVG rendering)
  const grid2D = useMemo(() => {
    const p = erfData.profile;
    const mid = Math.floor(p.length / 2);
    const half = Math.min(10, mid);
    const size = 2 * half + 1;
    const slice = p.slice(mid - half, mid + half + 1);
    const maxCenter = (slice[half] ?? 1) * (slice[half] ?? 1);
    const cells: { r: number; c: number; norm: number }[] = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const val = slice[r] * slice[c];
        cells.push({ r, c, norm: maxCenter > 0 ? val / maxCenter : 0 });
      }
    }
    return { size, cells, isCropped: p.length > size };
  }, [erfData]);

  // Tab 2 computations
  const blurStats = useMemo(() => {
    const baseSignal = buildInputSignal(signalKind, 16);
    const shiftedSignal = circularShift(baseSignal, shiftPx);

    const outBase = applyDownsample1D(baseSignal, downsampleMode);
    const outShifted = applyDownsample1D(shiftedSignal, downsampleMode);

    // Compare total L1/L2 energy and fractional-shift consistency against 1-px reference shift
    const shift1 = applyDownsample1D(circularShift(baseSignal, 1), downsampleMode);
    const l2Norm = (v: number[]) => Math.sqrt(v.reduce((s, x) => s + x * x, 0));
    const baseNorm = l2Norm(outBase) || 1;
    const shift1Norm = l2Norm(shift1) || 1;
    const energyDriftPct = Math.abs(shift1Norm - baseNorm) / baseNorm * 100;

    // For even shifts (delta = 2*k), exact integer equivariance requires outShifted == circularShift(outBase, k)
    const evenAlignedDiff =
      shiftPx % 2 === 0
        ? (() => {
            const expected = circularShift(outBase, shiftPx / 2);
            const diffSq = outShifted.reduce((s, v, idx) => s + (v - expected[idx]) ** 2, 0);
            return Math.sqrt(diffSq) / baseNorm;
          })()
        : null;

    // Cosine similarity between interpolated shifted baseline and outShifted for 1-px shift
    const dot1 = outBase.reduce((s, v, idx) => s + v * shift1[idx], 0);
    const cosSim1 = dot1 / (baseNorm * shift1Norm);

    return {
      baseSignal,
      shiftedSignal,
      outBase,
      outShifted,
      energyDriftPct,
      evenAlignedDiff,
      cosSim1,
    };
  }, [signalKind, shiftPx, downsampleMode]);

  // Tab 3 computations
  const archStats = useMemo(() => {
    const H = inputRes;
    const C = channels;
    const k = archKind === 'convnext' ? 7 : archKernel;
    const p = Math.floor(k / 2);
    const effectiveStride = archKind === 'convnext' ? 1 : stride;
    const Hout = Math.floor((H + 2 * p - k) / effectiveStride) + 1;

    let params = 0;
    let macs = 0;
    let breakdown = '';

    if (archKind === 'standard') {
      params = k * k * C * C;
      macs = Hout * Hout * params;
      breakdown = `${k}×${k} × ${C} × ${C}`;
    } else if (archKind === 'dw-sep') {
      const dwParams = k * k * C;
      const pwParams = C * C;
      params = dwParams + pwParams;
      macs = Hout * Hout * params;
      breakdown = `DW(${k}×${k}×${C}) + PW(1×1×${C}²)`;
    } else if (archKind === 'resnet-bottleneck') {
      const mid = Math.max(16, Math.floor(C / 4));
      const p1 = C * mid;
      const p2 = 3 * 3 * mid * mid;
      const p3 = mid * C;
      params = p1 + p2 + p3;
      macs = H * H * p1 + Hout * Hout * (p2 + p3);
      breakdown = `1×1(${C}→${mid}) + 3×3(${mid}) + 1×1(${mid}→${C})`;
    } else {
      // ConvNeXt: 7x7 depthwise (C) -> 1x1 expand (C -> 4C) -> 1x1 project (4C -> C)
      const dw = 7 * 7 * C;
      const up = C * (4 * C);
      const down = (4 * C) * C;
      params = dw + up + down;
      macs = H * H * params;
      breakdown = `DW(7×7×${C}) + 1×1(${C}→${4 * C}→${C})`;
    }

    const stdParams = archKernel * archKernel * C * C;
    const stdHout = Math.floor((H + 2 * Math.floor(archKernel / 2) - archKernel) / stride) + 1;
    const stdMacs = stdHout * stdHout * stdParams;

    return {
      Hout,
      params,
      macs,
      flops: macs * 2,
      breakdown,
      ratioVsStd: stdMacs > 0 ? macs / stdMacs : 1,
      paramRatioVsStd: stdParams > 0 ? params / stdParams : 1,
    };
  }, [inputRes, channels, archKernel, stride, archKind]);

  return (
    <CustomLab
      title="ConvReceptiveFieldLab — ERF Gaussian Decay, BlurPool Equivariance & Arithmetic"
      badge="Interactive Simulator"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${mode === 'erf' ? 'active' : ''}`}
            onClick={() => setMode('erf')}
          >
            <Grid3X3 size={13} /> 1. ERF Decay
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'blurpool' ? 'active' : ''}`}
            onClick={() => setMode('blurpool')}
          >
            <Activity size={13} /> 2. BlurPool Shift
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'arithmetic' ? 'active' : ''}`}
            onClick={() => setMode('arithmetic')}
          >
            <Calculator size={13} /> 3. Params &amp; FLOPs
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* MODE 1: ERF GAUSSIAN DECAY */}
        {mode === 'erf' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem' }}>
                <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <span>
                  <strong>Predict → Observe:</strong> Stacking <strong>{depth}</strong> layers of{' '}
                  {kernelSize}×{kernelSize} (dilation d={dilation}) gives a Theoretical RF of{' '}
                  <strong className="mono">{erfData.trfWidth}×{erfData.trfWidth}</strong>. What fraction of that box holds 95% of gradient mass?
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {[
                  { id: 'uniform', label: 'Uniform (~95%)' },
                  { id: 'gaussian', label: 'Gaussian O(√L) core' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${
                      erfGuess === opt.id ? (opt.id === 'gaussian' ? 'active' : 'danger-active') : ''
                    }`}
                    onClick={() => setErfGuess(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {erfGuess && (
              <div className={`lab-banner ${erfGuess === 'gaussian' ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
                <span style={{ fontSize: '0.81rem' }}>
                  {erfGuess === 'gaussian' ? (
                    <>
                      <CheckCircle2 size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      <strong>Verified (Luo et al., 2016):</strong>
                    </>
                  ) : (
                    <strong>Actual Physics:</strong>
                  )}{' '}
                  Because each pixel's influence equals the number of paths reaching it (an L-fold convolution), the ERF decays as a Gaussian with{' '}
                  <span className="mono">σ = √(L·Var<sub>k</sub>)</span>: only{' '}
                  <strong className="mono">{erfData.erf95Width}×{erfData.erf95Width}</strong> of the{' '}
                  <strong className="mono">{erfData.trfWidth}×{erfData.trfWidth}</strong> TRF holds 95% of the gradient!
                </span>
                <button type="button" className="step-btn" onClick={() => setErfGuess(null)}>
                  <RotateCcw size={12} /> Reset
                </button>
              </div>
            )}

            <div className="lab-grid-4">
              <label className="slider-control panel-box">
                <span className="kv-row">
                  <span>Depth (L layers)</span>
                  <strong className="mono">{depth}</strong>
                </span>
                <input
                  type="range"
                  min={1}
                  max={14}
                  step={1}
                  value={depth}
                  onChange={(e) => setDepth(Number(e.target.value))}
                />
              </label>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Kernel Size (k×k)</span>
                <div className="prim-controls">
                  {[3, 5, 7].map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={`step-btn ${kernelSize === k ? 'active' : ''}`}
                      onClick={() => setKernelSize(k)}
                    >
                      {k}×{k}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Dilation (d)</span>
                <div className="prim-controls">
                  {[1, 2, 3].map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={`step-btn ${dilation === d ? 'active' : ''}`}
                      onClick={() => setDilation(d)}
                    >
                      d={d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Topology</span>
                <div className="prim-controls">
                  <button
                    type="button"
                    className={`step-btn ${!withSkips ? 'active' : ''}`}
                    onClick={() => setWithSkips(false)}
                  >
                    Plain
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${withSkips ? 'active' : ''}`}
                    onClick={() => setWithSkips(true)}
                  >
                    ResNet Skip
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <svg
                viewBox="0 0 820 258"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                role="img"
                aria-label="Effective Receptive Field 2D heatmap and 1D Gaussian profile"
              >
                <rect x="10" y="8" width="800" height="242" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />

                {/* Left: 2D ERF Heatmap */}
                <text x="26" y="29" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  2D Center ERF Window ({grid2D.size}×{grid2D.size}{grid2D.isCropped ? ` crop of ${erfData.trfWidth}×${erfData.trfWidth} TRF` : ' full TRF'})
                </text>
                {(() => {
                  const boxSize = 186;
                  const startX = 32;
                  const startY = 42;
                  const cell = boxSize / grid2D.size;
                  return (
                    <g className="convlab-anim">
                      <rect
                        x={startX - 2}
                        y={startY - 2}
                        width={boxSize + 4}
                        height={boxSize + 4}
                        rx="4"
                        fill="var(--bg-subtle)"
                        stroke="var(--border-strong)"
                      />
                      {grid2D.cells.map((pt) => {
                        const alpha = Math.max(0.05, Math.pow(pt.norm, 0.55));
                        return (
                          <rect
                            key={`${pt.r}-${pt.c}`}
                            x={startX + pt.c * cell}
                            y={startY + pt.r * cell}
                            width={Math.max(0.5, cell - 0.8)}
                            height={Math.max(0.5, cell - 0.8)}
                            rx={cell > 10 ? 2 : 0.8}
                            fill="var(--accent)"
                            fillOpacity={alpha}
                          />
                        );
                      })}
                      {/* 95% ERF circle overlay */}
                      {(() => {
                        const erfRadiusPx = Math.min(boxSize / 2, ((erfData.erf95Width / 2) * cell));
                        return (
                          <circle
                            cx={startX + boxSize / 2}
                            cy={startY + boxSize / 2}
                            r={erfRadiusPx}
                            fill="none"
                            stroke="var(--warn)"
                            strokeWidth="1.6"
                            strokeDasharray="4 2"
                          />
                        );
                      })()}
                    </g>
                  );
                })()}
                <text x="32" y="241" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Dashed amber ring = 95% ERF mass ({erfData.erf95Width}×{erfData.erf95Width})
                </text>

                {/* Right: 1D Slice Curve + Metrics */}
                <text x="278" y="29" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  1D Gradient Sensitivity Profile (Exact L-Fold Discrete Convolution)
                </text>
                {(() => {
                  const px0 = 286;
                  const px1 = 784;
                  const pyTop = 50;
                  const pyBot = 178;
                  const prof = erfData.profile;
                  const maxP = Math.max(...prof, 1e-6);
                  const pts = prof
                    .map((val, i) => {
                      const x = px0 + (prof.length === 1 ? (px1 - px0) / 2 : (i / (prof.length - 1)) * (px1 - px0));
                      const y = pyBot - (val / maxP) * (pyBot - pyTop);
                      return `${x.toFixed(1)},${y.toFixed(1)}`;
                    })
                    .join(' ');
                  const areaPts = `${px0},${pyBot} ${pts} ${px1},${pyBot}`;

                  return (
                    <g className="convlab-anim">
                      <line x1={px0} y1={pyBot} x2={px1} y2={pyBot} stroke="var(--border-strong)" strokeWidth="1.2" />
                      <line x1={(px0 + px1) / 2} y1={pyTop - 6} x2={(px0 + px1) / 2} y2={pyBot} stroke="var(--border)" strokeDasharray="3 3" />
                      {/* Uniform TRF reference line */}
                      <line
                        x1={px0}
                        y1={pyBot - ((1 / prof.length) / maxP) * (pyBot - pyTop)}
                        x2={px1}
                        y2={pyBot - ((1 / prof.length) / maxP) * (pyBot - pyTop)}
                        stroke="var(--text-faint)"
                        strokeDasharray="4 3"
                        strokeWidth="1.2"
                      />
                      <polygon points={areaPts} fill="var(--teal)" fillOpacity="0.18" />
                      <polyline fill="none" stroke="var(--teal)" strokeWidth="2.2" points={pts} />
                      <text x={px0} y={pyBot + 14} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        −{Math.floor(prof.length / 2)} px
                      </text>
                      <text x={(px0 + px1) / 2} y={pyBot + 14} textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        Center (0)
                      </text>
                      <text x={px1} y={pyBot + 14} textAnchor="end" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        +{Math.floor(prof.length / 2)} px
                      </text>
                    </g>
                  );
                })()}

                {/* Summary Stat Cards inside SVG */}
                <rect x="286" y="202" width="154" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="363" y="217" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  THEORETICAL RF (TRF)
                </text>
                <text x="363" y="231" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {erfData.trfWidth} × {erfData.trfWidth} px
                </text>

                <rect x="454" y="202" width="162" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="535" y="217" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
                  95% ERF CORE (σ={erfData.stdDev.toFixed(2)})
                </text>
                <text x="535" y="231" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  {erfData.erf95Width} × {erfData.erf95Width} ({((erfData.erf95Width / erfData.trfWidth) * 100).toFixed(0)}% span)
                </text>

                <rect x="630" y="202" width="154" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
                <text x="707" y="217" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--teal)">
                  CENTER PIXEL WEIGHT
                </text>
                <text x="707" y="231" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  {(erfData.centerMass * 100).toFixed(1)}% (1D slice)
                </text>
              </svg>
            </div>
          </>
        )}

        {/* MODE 2: BLURPOOL SHIFT EQUIVARIANCE */}
        {mode === 'blurpool' && (
          <>
            <div className="lab-grid-3">
              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>1D Input Pattern (N=16)</span>
                <div className="prim-controls">
                  {[
                    { id: 'step' as const, label: 'Step Edge' },
                    { id: 'impulse' as const, label: 'Sharp Spike' },
                    { id: 'checker' as const, label: 'High-Freq' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`step-btn ${signalKind === s.id ? 'active' : ''}`}
                      onClick={() => setSignalKind(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="slider-control panel-box">
                <span className="kv-row">
                  <span>Input Shift Δx</span>
                  <strong className="mono">+{shiftPx} px</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={shiftPx}
                  onChange={(e) => setShiftPx(Number(e.target.value))}
                />
              </label>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Stride-2 Downsampler</span>
                <div className="prim-controls">
                  <button
                    type="button"
                    className={`step-btn ${downsampleMode === 'maxpool-s2' ? 'danger-active' : ''}`}
                    onClick={() => setDownsampleMode('maxpool-s2')}
                  >
                    MaxPool s=2
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${downsampleMode === 'conv-s2' ? 'danger-active' : ''}`}
                    onClick={() => setDownsampleMode('conv-s2')}
                  >
                    Conv s=2
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${downsampleMode === 'blurpool-s2' ? 'active' : ''}`}
                    onClick={() => setDownsampleMode('blurpool-s2')}
                  >
                    BlurPool
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <svg
                viewBox="0 0 820 250"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                role="img"
                aria-label="1D signal shift equivariance test comparing MaxPool stride-2 vs BlurPool"
              >
                <rect x="10" y="8" width="800" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="26" y="28" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Shift Consistency Test: Input x vs. Shifted Input T
                  <tspan baselineShift="sub" fontSize="7">{shiftPx}</tspan>
                  (x) → Downsampled Output (N=16 → 8)
                </text>

                {/* Top row: Input 16 bins (Base vs Shifted) */}
                <text x="26" y="50" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Input Signal (N=16): Teal = Original x, Purple = Shifted T
                  <tspan baselineShift="sub" fontSize="6.4">{shiftPx}</tspan>
                  (x)
                </text>
                {blurStats.baseSignal.map((v, i) => {
                  const bx = 30 + i * 47.5;
                  const hBase = v * 48;
                  const hShift = blurStats.shiftedSignal[i] * 48;
                  return (
                    <g key={i} className="convlab-anim">
                      <rect x={bx} y={108 - hBase} width="19" height={Math.max(2, hBase)} rx="2" fill="var(--teal)" fillOpacity="0.65" />
                      <rect x={bx + 21} y={108 - hShift} width="19" height={Math.max(2, hShift)} rx="2" fill="var(--purple)" fillOpacity="0.72" />
                      <text x={bx + 20} y="121" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                        {i}
                      </text>
                    </g>
                  );
                })}

                {/* Bottom row: Output 8 bins */}
                <text x="26" y="146" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Downsampled Output (N=8): Notice {downsampleMode === 'blurpool-s2' ? 'smooth low-pass preservation across shifts' : 'aliasing / energy jump on odd 1-px shifts'}
                </text>
                {blurStats.outBase.map((v, i) => {
                  const bx = 30 + i * 95;
                  const hBase = Math.min(54, v * 52);
                  const hShift = Math.min(54, blurStats.outShifted[i] * 52);
                  return (
                    <g key={i} className="convlab-anim">
                      <rect x={bx + 8} y={208 - hBase} width="32" height={Math.max(2, hBase)} rx="3" fill="var(--teal)" />
                      <rect x={bx + 44} y={208 - hShift} width="32" height={Math.max(2, hShift)} rx="3" fill="var(--purple)" />
                      <text x={bx + 24} y={203 - hBase} textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--teal)">
                        {v.toFixed(2)}
                      </text>
                      <text x={bx + 60} y={203 - hShift} textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--purple)">
                        {blurStats.outShifted[i].toFixed(2)}
                      </text>
                      <text x={bx + 42} y="222" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                        out[{i}]
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className={`lab-banner ${downsampleMode === 'blurpool-s2' ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
              <span style={{ fontSize: '0.81rem' }}>
                <strong>1-px Shift L2 Energy Drift:</strong>{' '}
                <span className="mono">{blurStats.energyDriftPct.toFixed(1)}%</span> ·{' '}
                <strong>1-px Output Cosine Consistency:</strong>{' '}
                <span className="mono">{blurStats.cosSim1.toFixed(3)}</span>
                {blurStats.evenAlignedDiff !== null && (
                  <>
                    {' '}· <strong>Even-shift (Δx={shiftPx}) exact equivariance error:</strong>{' '}
                    <span className="mono">{blurStats.evenAlignedDiff.toFixed(3)}</span>
                  </>
                )}
              </span>
              <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {downsampleMode === 'blurpool-s2'
                  ? 'MaxPool(s=1) → [1,2,1]/4 Blur(s=2) satisfies Nyquist anti-aliasing (Zhang, ICML 2019)'
                  : 'Unfiltered stride-2 aliases frequencies above π/2'}
              </span>
            </div>
          </>
        )}

        {/* MODE 3: CONV ARITHMETIC & FLOPS */}
        {mode === 'arithmetic' && (
          <>
            <div className="lab-grid-4">
              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Resolution (H×W)</span>
                <div className="prim-controls">
                  {[56, 112, 224].map((res) => (
                    <button
                      key={res}
                      type="button"
                      className={`step-btn ${inputRes === res ? 'active' : ''}`}
                      onClick={() => setInputRes(res)}
                    >
                      {res}²
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Channels (C)</span>
                <div className="prim-controls">
                  {[64, 128, 256].map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`step-btn ${channels === c ? 'active' : ''}`}
                      onClick={() => setChannels(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Kernel / Stride</span>
                <div className="prim-controls">
                  {[3, 5, 7].map((k) => (
                    <button
                      key={k}
                      type="button"
                      disabled={archKind === 'convnext'}
                      className={`step-btn ${archKernel === k ? 'active' : ''}`}
                      onClick={() => setArchKernel(k)}
                    >
                      {k}×{k}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={archKind === 'convnext'}
                    className={`step-btn ${stride === 2 ? 'active' : ''}`}
                    onClick={() => setStride((s) => (s === 1 ? 2 : 1))}
                  >
                    s={stride}
                  </button>
                </div>
              </div>

              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Block Type</span>
                <div className="prim-controls">
                  {[
                    { id: 'standard' as const, label: 'Std' },
                    { id: 'dw-sep' as const, label: 'DW-Sep' },
                    { id: 'resnet-bottleneck' as const, label: 'ResNet' },
                    { id: 'convnext' as const, label: 'ConvNeXt' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      className={`step-btn ${archKind === b.id ? 'active' : ''}`}
                      onClick={() => setArchKind(b.id)}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Exact Tensor Geometry &amp; Cost Breakdown</div>
                <div className="kv-list mono" style={{ fontSize: '0.8rem' }}>
                  <div className="kv-row">
                    <span>Output Spatial Shape</span>
                    <strong>{archStats.Hout} × {archStats.Hout} × {channels}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Block Factorization</span>
                    <strong>{archStats.breakdown}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Parameters (Weights)</span>
                    <strong>{formatCompact(archStats.params)} ({(archStats.paramRatioVsStd * 100).toFixed(1)}% vs Std)</strong>
                  </div>
                  <div className="kv-row">
                    <span>Forward MACs / FLOPs</span>
                    <strong>{formatCompact(archStats.macs)} MACs · {formatCompact(archStats.flops)} FLOPs</strong>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Architectural Efficiency Insight</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {archKind === 'standard' && (
                    <>
                      Dense <span className="mono">{archKernel}×{archKernel}</span> convolution couples spatial and channel mixing in one tensor contraction, scaling compute as{' '}
                      <span className="mono">O(k² · C²)</span>.
                    </>
                  )}
                  {archKind === 'dw-sep' && (
                    <>
                      Depthwise-separable factorization decouples spatial filtering (<span className="mono">k²C</span>) from channel mixing (<span className="mono">C²</span>), cutting FLOPs to{' '}
                      <strong className="mono">{(archStats.ratioVsStd * 100).toFixed(1)}%</strong> of dense conv (exact factor <span className="mono">1/C + 1/k²</span>).
                    </>
                  )}
                  {archKind === 'resnet-bottleneck' && (
                    <>
                      ResNet bottleneck squeezes channels <span className="mono">C → C/4</span> before the expensive 3×3 conv, shrinking FLOPs to{' '}
                      <strong className="mono">{(archStats.ratioVsStd * 100).toFixed(1)}%</strong> while preserving outer residual width <span className="mono">C</span>.
                    </>
                  )}
                  {archKind === 'convnext' && (
                    <>
                      ConvNeXt moves the spatial <span className="mono">7×7</span> depthwise conv (only <span className="mono">{49 * channels}</span> params!) outside the <span className="mono">C → 4C → C</span> inverted bottleneck MLP, trading dense spatial params for wide 7×7 receptive fields.
                    </>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
