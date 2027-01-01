import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, Crosshair, GitCompare, Play, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'lk' | 'bytetrack';
type TextureKind = 'corner' | 'edge' | 'flat';

interface TrackBox {
  id: number;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}

interface DetectionBox {
  detId: string;
  x: number;
  y: number;
  w: number;
  h: number;
  score: number;
  gtLabel: string;
}

function computeIoU(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }): number {
  const x1 = Math.max(a.x, b.x);
  const y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.w, b.x + b.w);
  const y2 = Math.min(a.y + a.h, b.y + b.h);
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  if (inter <= 0) return 0;
  const union = a.w * a.h + b.w * b.h - inter;
  return union > 0 ? inter / union : 0;
}

const TRACKLETS: TrackBox[] = [
  { id: 1, label: 'ID #1 (Runner)', x: 74, y: 42, w: 68, h: 120, color: 'var(--accent)' },
  { id: 2, label: 'ID #2 (Occluded Walker)', x: 186, y: 52, w: 64, h: 112, color: 'var(--teal)' },
];

const DETECTIONS_BY_SCENARIO: Record<'occluded' | 'clear', DetectionBox[]> = {
  occluded: [
    { detId: 'D1', x: 78, y: 44, w: 68, h: 118, score: 0.91, gtLabel: 'Runner' },
    { detId: 'D2', x: 194, y: 56, w: 62, h: 108, score: 0.28, gtLabel: 'Occluded Walker (partial)' },
    { detId: 'D3', x: 295, y: 60, w: 54, h: 98, score: 0.19, gtLabel: 'Background Sign (FP)' },
  ],
  clear: [
    { detId: 'D1', x: 80, y: 42, w: 68, h: 120, score: 0.94, gtLabel: 'Runner' },
    { detId: 'D2', x: 192, y: 54, w: 64, h: 110, score: 0.82, gtLabel: 'Walker (clear)' },
    { detId: 'D3', x: 295, y: 60, w: 54, h: 98, score: 0.18, gtLabel: 'Background Sign (FP)' },
  ],
};

export function OpticalFlowByteTrackLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<LabTab>('lk');

  // Lucas-Kanade state
  const [texture, setTexture] = useState<TextureKind>('corner');
  const [trueU, setTrueU] = useState<number>(2.0);
  const [trueV, setTrueV] = useState<number>(-1.5);
  const [edgeAngleDeg, setEdgeAngleDeg] = useState<number>(35);

  // ByteTrack state
  const [scenario, setScenario] = useState<'occluded' | 'clear'>('occluded');
  const [trackerMode, setTrackerMode] = useState<'sort' | 'bytetrack'>('bytetrack');
  const [tauHigh, setTauHigh] = useState<number>(0.6);
  const [tauLow, setTauLow] = useState<number>(0.22);
  const [iouMin, setIouMin] = useState<number>(0.3);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, texture, scenario, trackerMode] }
  );

  // Compute 2x2 Lucas-Kanade structure tensor M = sum [Ix^2, IxIy; IxIy, Iy^2]
  const lkResult = useMemo(() => {
    const theta = (edgeAngleDeg * Math.PI) / 180;
    const nx = Math.cos(theta);
    const ny = Math.sin(theta);

    // Build 9 pixel samples in a 3x3 patch
    const samples: Array<{ ix: number; iy: number; it: number }> = [];
    if (texture === 'corner') {
      // Strong orthogonal gradients across the 3x3 patch
      const grads = [
        [24, 4], [22, 12], [6, 26],
        [26, 2], [20, 20], [4, 24],
        [18, -6], [8, 22], [2, 26],
      ];
      for (const [ix, iy] of grads) {
        samples.push({ ix, iy, it: -(ix * trueU + iy * trueV) });
      }
    } else if (texture === 'edge') {
      // All gradients collinear along normal (nx, ny) -> rank-1 structure tensor
      const mags = [28, 24, 30, 22, 26, 20, 25, 29, 21];
      for (const m of mags) {
        const ix = m * nx;
        const iy = m * ny;
        samples.push({ ix, iy, it: -(ix * trueU + iy * trueV) });
      }
    } else {
      // Flat region: tiny sensor noise only
      const noise = [
        [0.4, -0.3], [-0.3, 0.5], [0.2, 0.2],
        [-0.4, 0.1], [0.1, -0.4], [0.3, 0.3],
        [-0.2, -0.2], [0.4, 0.1], [-0.1, 0.4],
      ];
      for (const [ix, iy] of noise) {
        samples.push({ ix, iy, it: -(ix * trueU + iy * trueV) });
      }
    }

    let sxx = 0;
    let syy = 0;
    let sxy = 0;
    let sxt = 0;
    let syt = 0;
    for (const p of samples) {
      sxx += p.ix * p.ix;
      syy += p.iy * p.iy;
      sxy += p.ix * p.iy;
      sxt += p.ix * p.it;
      syt += p.iy * p.it;
    }

    const trace = sxx + syy;
    const det = sxx * syy - sxy * sxy;
    const disc = Math.sqrt(Math.max(0, (sxx - syy) * (sxx - syy) + 4 * sxy * sxy));
    const lam1 = 0.5 * (trace + disc);
    const lam2 = 0.5 * (trace - disc);
    const cond = lam2 > 1e-3 ? lam1 / lam2 : Infinity;

    // Solve with Tikhonov floor to show minimum-norm normal flow when rank-deficient
    let estU = 0;
    let estV = 0;
    let status: 'well-posed' | 'aperture' | 'flat' = 'well-posed';
    if (lam1 < 50) {
      status = 'flat';
      estU = 0;
      estV = 0;
    } else if (lam2 < 40 || cond > 80) {
      status = 'aperture';
      // Minimum-norm (normal flow) projection onto gradient normal (nx, ny)
      const proj = trueU * nx + trueV * ny;
      estU = proj * nx;
      estV = proj * ny;
    } else {
      status = 'well-posed';
      estU = (-syy * sxt + sxy * syt) / det;
      estV = (sxy * sxt - sxx * syt) / det;
    }

    return {
      sxx,
      syy,
      sxy,
      det,
      lam1,
      lam2,
      cond,
      estU,
      estV,
      nx,
      ny,
      status,
    };
  }, [texture, trueU, trueV, edgeAngleDeg]);

  // Compute ByteTrack vs SORT association
  const trackResult = useMemo(() => {
    const dets = DETECTIONS_BY_SCENARIO[scenario];
    const highDets = dets.filter((d) => d.score >= tauHigh);
    const lowDets = dets.filter((d) => d.score < tauHigh && d.score >= tauLow);
    const droppedDets = dets.filter((d) => d.score < tauLow);

    const iouMatrix = TRACKLETS.map((t) =>
      dets.map((d) => computeIoU(t, d))
    );

    const matchedTracks = new Map<number, { det: DetectionBox; iou: number; stage: 1 | 2 }>();
    const usedDetIds = new Set<string>();

    // Stage 1: match tracklets against highDets greedily by highest valid IoU
    const stage1Pairs: Array<{ trackId: number; det: DetectionBox; iou: number }> = [];
    for (let ti = 0; ti < TRACKLETS.length; ti++) {
      for (const d of highDets) {
        const iou = computeIoU(TRACKLETS[ti], d);
        if (iou >= iouMin) {
          stage1Pairs.push({ trackId: TRACKLETS[ti].id, det: d, iou });
        }
      }
    }
    stage1Pairs.sort((a, b) => b.iou - a.iou);
    for (const pair of stage1Pairs) {
      if (!matchedTracks.has(pair.trackId) && !usedDetIds.has(pair.det.detId)) {
        matchedTracks.set(pair.trackId, { det: pair.det, iou: pair.iou, stage: 1 });
        usedDetIds.add(pair.det.detId);
      }
    }

    // Stage 2 (ByteTrack only): rescue remaining unmatched tracklets with lowDets
    if (trackerMode === 'bytetrack') {
      const stage2Pairs: Array<{ trackId: number; det: DetectionBox; iou: number }> = [];
      for (let ti = 0; ti < TRACKLETS.length; ti++) {
        const t = TRACKLETS[ti];
        if (matchedTracks.has(t.id)) continue;
        for (const d of lowDets) {
          if (usedDetIds.has(d.detId)) continue;
          const iou = computeIoU(t, d);
          if (iou >= iouMin) {
            stage2Pairs.push({ trackId: t.id, det: d, iou });
          }
        }
      }
      stage2Pairs.sort((a, b) => b.iou - a.iou);
      for (const pair of stage2Pairs) {
        if (!matchedTracks.has(pair.trackId) && !usedDetIds.has(pair.det.detId)) {
          matchedTracks.set(pair.trackId, { det: pair.det, iou: pair.iou, stage: 2 });
          usedDetIds.add(pair.det.detId);
        }
      }
    }

    const lostTracks = TRACKLETS.filter((t) => !matchedTracks.has(t.id));
    return {
      dets,
      highDets,
      lowDets,
      droppedDets,
      iouMatrix,
      matchedTracks,
      lostTracks,
    };
  }, [scenario, trackerMode, tauHigh, tauLow, iouMin]);

  const resetAll = () => {
    setTexture('corner');
    setTrueU(2.0);
    setTrueV(-1.5);
    setEdgeAngleDeg(35);
    setScenario('occluded');
    setTrackerMode('bytetrack');
    setTauHigh(0.6);
    setTauLow(0.22);
    setIouMin(0.3);
  };

  return (
    <CustomLab
      title="Optical Flow Structure Tensor & ByteTrack Two-Stage MOT Lab"
      badge="Chapter 5 Lab"
    >
      <div className="lab-card">
        <div className="prim-header">
          <div className="step-pills">
            <button
              type="button"
              className={`step-pill ${tab === 'lk' ? 'active' : ''}`}
              onClick={() => setTab('lk')}
            >
              <Crosshair size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              1. Lucas–Kanade & Aperture Problem
            </button>
            <button
              type="button"
              className={`step-pill ${tab === 'bytetrack' ? 'active' : ''}`}
              onClick={() => setTab('bytetrack')}
            >
              <GitCompare size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              2. SORT vs. ByteTrack Association
            </button>
          </div>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset Defaults
          </button>
        </div>

        <div ref={stageRef}>
          {tab === 'lk' ? (
            <div className="lab-grid-2">
              {/* Left: Controls + SVG Velocity / Constraint Lines */}
              <div className="panel-box">
                <div className="panel-box-title">Patch Geometry & Constraint Lines (u, v)</div>
                <div className="step-pills" style={{ marginBottom: '0.65rem' }}>
                  {(['corner', 'edge', 'flat'] as TextureKind[]).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      className={`step-pill ${texture === kind ? 'active' : ''}`}
                      onClick={() => setTexture(kind)}
                    >
                      {kind === 'corner' ? 'Corner (Rank 2)' : kind === 'edge' ? 'Straight Edge (Rank 1)' : 'Flat Patch (Rank 0)'}
                    </button>
                  ))}
                </div>

                <div className="lab-grid-2" style={{ gap: '0.55rem', marginBottom: '0.7rem' }}>
                  <label className="slider-control">
                    <span>True Motion u: <strong>{trueU.toFixed(1)} px</strong></span>
                    <input
                      type="range"
                      min={-3.5}
                      max={3.5}
                      step={0.5}
                      value={trueU}
                      onChange={(e) => setTrueU(parseFloat(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span>True Motion v: <strong>{trueV.toFixed(1)} px</strong></span>
                    <input
                      type="range"
                      min={-3.5}
                      max={3.5}
                      step={0.5}
                      value={trueV}
                      onChange={(e) => setTrueV(parseFloat(e.target.value))}
                    />
                  </label>
                </div>

                {texture === 'edge' && (
                  <label className="slider-control" style={{ marginBottom: '0.65rem' }}>
                    <span>Edge Normal Angle θ: <strong>{edgeAngleDeg}°</strong></span>
                    <input
                      type="range"
                      min={0}
                      max={165}
                      step={15}
                      value={edgeAngleDeg}
                      onChange={(e) => setEdgeAngleDeg(parseInt(e.target.value, 10))}
                    />
                  </label>
                )}

                <svg
                  viewBox="0 0 340 220"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Velocity space plot showing optical flow constraint lines, true motion vector, and Lucas-Kanade estimate"
                >
                  <defs>
                    <marker id="lkTrueArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                    </marker>
                    <marker id="lkEstArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                    </marker>
                  </defs>

                  {/* Axes centered at (170, 110), 22px per px/frame */}
                  <line x1="20" y1="110" x2="320" y2="110" stroke="var(--border-strong)" strokeWidth="1" />
                  <line x1="170" y1="14" x2="170" y2="206" stroke="var(--border-strong)" strokeWidth="1" />
                  <text x="312" y="103" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">u</text>
                  <text x="178" y="24" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">v</text>

                  {/* Constraint lines in velocity space: Ix u + Iy v + It = 0 */}
                  {texture === 'corner' && (
                    <>
                      {/* Two representative intersecting constraint lines */}
                      {(() => {
                        const c1 = -(24 * trueU + 4 * trueV);
                        const c2 = -(4 * trueU + 24 * trueV);
                        const uA = -5;
                        const uB = 5;
                        const v1A = (-c1 - 24 * uA) / 4;
                        const v1B = (-c1 - 24 * uB) / 4;
                        const v2A = (-c2 - 4 * uA) / 24;
                        const v2B = (-c2 - 4 * uB) / 24;
                        return (
                          <>
                            <line
                              x1={170 + uA * 22}
                              y1={110 - v1A * 22}
                              x2={170 + uB * 22}
                              y2={110 - v1B * 22}
                              stroke="var(--purple)"
                              strokeWidth="1.4"
                              strokeDasharray="4 3"
                            />
                            <line
                              x1={170 + uA * 22}
                              y1={110 - v2A * 22}
                              x2={170 + uB * 22}
                              y2={110 - v2B * 22}
                              stroke="var(--teal)"
                              strokeWidth="1.4"
                              strokeDasharray="4 3"
                            />
                          </>
                        );
                      })()}
                    </>
                  )}

                  {texture === 'edge' && (
                    (() => {
                      const nx = lkResult.nx;
                      const ny = lkResult.ny;
                      const proj = trueU * nx + trueV * ny;
                      const tx = -ny;
                      const ty = nx;
                      return (
                        <line
                          x1={170 + (proj * nx - 6 * tx) * 22}
                          y1={110 - (proj * ny - 6 * ty) * 22}
                          x2={170 + (proj * nx + 6 * tx) * 22}
                          y2={110 - (proj * ny + 6 * ty) * 22}
                          stroke="var(--warn)"
                          strokeWidth="2"
                          strokeDasharray="5 3"
                        />
                      );
                    })()
                  )}

                  {/* True motion vector */}
                  <line
                    x1="170"
                    y1="110"
                    x2={170 + trueU * 22}
                    y2={110 - trueV * 22}
                    stroke="var(--ok)"
                    strokeWidth="2.4"
                    markerEnd="url(#lkTrueArrow)"
                  />

                  {/* Estimated motion vector */}
                  {lkResult.status !== 'flat' && (
                    <line
                      x1="170"
                      y1="110"
                      x2={170 + lkResult.estU * 22}
                      y2={110 - lkResult.estV * 22}
                      stroke="var(--accent)"
                      strokeWidth="2.2"
                      strokeDasharray={lkResult.status === 'aperture' ? '3 2' : undefined}
                      markerEnd="url(#lkEstArrow)"
                    />
                  )}

                  <rect x="12" y="10" width="144" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="20" y="27" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                    ● True (u,v): ({trueU.toFixed(1)}, {trueV.toFixed(1)})
                  </text>
                  <text x="20" y="43" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                    ● LK Est: ({lkResult.estU.toFixed(2)}, {lkResult.estV.toFixed(2)})
                  </text>
                </svg>
              </div>

              {/* Right: Structure Tensor Diagnostics */}
              <div className="panel-box">
                <div className="panel-box-title">2×2 Structure Tensor M = AᵀA Diagnostics</div>
                <div
                  className={`lab-banner ${
                    lkResult.status === 'well-posed'
                      ? 'lab-banner--ok'
                      : lkResult.status === 'aperture'
                      ? 'lab-banner--warn'
                      : 'lab-banner--danger'
                  }`}
                  style={{ marginBottom: '0.75rem' }}
                >
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>
                      {lkResult.status === 'well-posed'
                        ? 'Invertible Corner (λ₁, λ₂ both large)'
                        : lkResult.status === 'aperture'
                        ? 'Aperture Ambiguity (λ₂ ≈ 0: Straight Edge)'
                        : 'Flat Textureless Patch (λ₁ ≈ λ₂ ≈ 0)'}
                    </strong>
                    <div style={{ fontSize: '0.79rem', marginTop: 2, color: 'var(--text-secondary)' }}>
                      {lkResult.status === 'well-posed'
                        ? 'Two linearly independent constraint lines intersect at a unique (u, v).'
                        : lkResult.status === 'aperture'
                        ? 'All pixels yield parallel constraint lines! Only the normal flow perpendicular to the edge is observable; tangential slide vanishes.'
                        : 'Intensity gradients are drowned in sensor noise; M is singular and local flow cannot be recovered.'}
                    </div>
                  </div>
                </div>

                <div className="kv-list">
                  <div className="kv-row">
                    <span>Σ Iₓ² (horizontal gradient energy)</span>
                    <strong className="mono">{lkResult.sxx.toFixed(1)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Σ Iᵧ² (vertical gradient energy)</span>
                    <strong className="mono">{lkResult.syy.toFixed(1)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Σ IₓIᵧ (cross-term)</span>
                    <strong className="mono">{lkResult.sxy.toFixed(1)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Eigenvalues (λ₁, λ₂)</span>
                    <strong className="mono">
                      ({lkResult.lam1.toFixed(1)}, {lkResult.lam2.toFixed(1)})
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Condition Number κ = λ₁ / λ₂</span>
                    <strong className="mono">
                      {Number.isFinite(lkResult.cond) ? lkResult.cond.toFixed(2) : '∞'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Endpoint Error ‖u_est − u_true‖₂</span>
                    <strong className="mono" style={{ color: lkResult.status === 'well-posed' ? 'var(--ok)' : 'var(--danger)' }}>
                      {Math.hypot(lkResult.estU - trueU, lkResult.estV - trueV).toFixed(2)} px
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="lab-grid-2">
              {/* Left: Scene Canvas & Controls */}
              <div className="panel-box">
                <div className="panel-box-title">Kalman Predictions vs. Frame t+1 Detections</div>
                <div className="step-pills" style={{ marginBottom: '0.6rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${trackerMode === 'bytetrack' ? 'active' : ''}`}
                    onClick={() => setTrackerMode('bytetrack')}
                  >
                    <Play size={12} style={{ marginRight: 4, verticalAlign: -1 }} />
                    ByteTrack (2-Stage)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${trackerMode === 'sort' ? 'active' : ''}`}
                    onClick={() => setTrackerMode('sort')}
                  >
                    SORT (High-Conf Only)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${scenario === 'occluded' ? 'active' : ''}`}
                    onClick={() => setScenario('occluded')}
                  >
                    Occluded Frame (0.28)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${scenario === 'clear' ? 'active' : ''}`}
                    onClick={() => setScenario('clear')}
                  >
                    Clear Frame (0.82)
                  </button>
                </div>

                <div className="lab-grid-3" style={{ gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <label className="slider-control">
                    <span>τ_high: <strong>{tauHigh.toFixed(2)}</strong></span>
                    <input
                      type="range"
                      min={0.4}
                      max={0.85}
                      step={0.05}
                      value={tauHigh}
                      onChange={(e) => setTauHigh(parseFloat(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span>τ_low: <strong>{tauLow.toFixed(2)}</strong></span>
                    <input
                      type="range"
                      min={0.1}
                      max={0.45}
                      step={0.02}
                      value={tauLow}
                      onChange={(e) => setTauLow(parseFloat(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span>Min IoU: <strong>{iouMin.toFixed(2)}</strong></span>
                    <input
                      type="range"
                      min={0.1}
                      max={0.7}
                      step={0.05}
                      value={iouMin}
                      onChange={(e) => setIouMin(parseFloat(e.target.value))}
                    />
                  </label>
                </div>

                <svg
                  viewBox="0 0 380 190"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Predicted Kalman tracklet boxes overlaid with high and low confidence frame detections"
                >
                  {/* Predicted Tracklets (dashed) */}
                  {TRACKLETS.map((t) => (
                    <g key={t.id}>
                      <rect
                        x={t.x}
                        y={t.y}
                        width={t.w}
                        height={t.h}
                        rx="4"
                        fill="none"
                        stroke={t.color}
                        strokeWidth="2"
                        strokeDasharray="5 3"
                      />
                      <text x={t.x + 4} y={t.y - 6} fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill={t.color}>
                        {t.label}
                      </text>
                    </g>
                  ))}

                  {/* Detections */}
                  {trackResult.dets.map((d) => {
                    const isHigh = d.score >= tauHigh;
                    const isLow = d.score < tauHigh && d.score >= tauLow;
                    const stroke = isHigh ? 'var(--ok)' : isLow ? 'var(--warn)' : 'var(--danger)';
                    return (
                      <g key={d.detId}>
                        <rect
                          x={d.x}
                          y={d.y}
                          width={d.w}
                          height={d.h}
                          rx="4"
                          fill={stroke}
                          fillOpacity="0.11"
                          stroke={stroke}
                          strokeWidth="1.6"
                        />
                        <text x={d.x + 4} y={d.y + d.h + 13} fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                          {d.detId}: s={d.score.toFixed(2)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Right: IoU Cost Matrix & Association Outcome */}
              <div className="panel-box">
                <div className="panel-box-title">IoU Matching Matrix & Track Continuity</div>
                <table className="state-trace-table" style={{ marginBottom: '0.7rem' }}>
                  <thead>
                    <tr>
                      <th>Tracklet</th>
                      {trackResult.dets.map((d) => (
                        <th key={d.detId}>
                          {d.detId} ({d.score.toFixed(2)})
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TRACKLETS.map((t, ti) => (
                      <tr key={t.id}>
                        <td className="mono" style={{ fontWeight: 700 }}>ID #{t.id}</td>
                        {trackResult.dets.map((d, di) => {
                          const iou = trackResult.iouMatrix[ti][di];
                          const matched = trackResult.matchedTracks.get(t.id)?.det.detId === d.detId;
                          return (
                            <td
                              key={d.detId}
                              className="mono"
                              style={{
                                fontWeight: matched ? 700 : 500,
                                color: matched ? 'var(--ok)' : iou >= iouMin ? 'var(--text)' : 'var(--text-faint)',
                                background: matched ? 'var(--ok-soft)' : undefined,
                              }}
                            >
                              {iou.toFixed(2)} {matched ? '✓' : ''}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div
                  className={`lab-banner ${
                    trackResult.lostTracks.length === 0 ? 'lab-banner--ok' : 'lab-banner--danger'
                  }`}
                >
                  <div style={{ fontSize: '0.84rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Activity size={15} />
                      <strong>
                        {trackResult.lostTracks.length === 0
                          ? 'Zero Track Drops (All IDs Preserved)'
                          : `Track Lost: ${trackResult.lostTracks.map((t) => t.label).join(', ')}`}
                      </strong>
                    </div>
                    <div style={{ fontSize: '0.79rem', marginTop: 4, color: 'var(--text-secondary)' }}>
                      {Array.from(trackResult.matchedTracks.entries()).map(([tid, info]) => (
                        <div key={tid}>
                          • Track ID #{tid} → {info.det.detId} (IoU={info.iou.toFixed(2)}, Stage {info.stage}{' '}
                          {info.stage === 2 ? 'low-score rescue!' : 'high-score match'})
                        </div>
                      ))}
                      {trackResult.lostTracks.length > 0 && (
                        <div>
                          • SORT discarded D2 (score 0.28 &lt; τ_high={tauHigh.toFixed(2)}), causing an ID drop/switch when the walker re-emerges!
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
