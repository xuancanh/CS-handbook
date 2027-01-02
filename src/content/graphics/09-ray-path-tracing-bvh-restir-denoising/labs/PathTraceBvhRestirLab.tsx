import { useMemo, useState } from 'react';
import { RotateCcw, Plus, GitBranch, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'restir' | 'bvh';

interface CandidateLight {
  id: number;
  name: string;
  pHat: number; // target luminance * BRDF * cos / r^2
  qPdf: number; // proposal PDF
  weight: number;
}

const DEFAULT_CANDIDATES: CandidateLight[] = [
  { id: 1, name: 'Candle A', pHat: 0.4, qPdf: 0.25, weight: 1.6 },
  { id: 2, name: 'Street Lamp', pHat: 1.2, qPdf: 0.25, weight: 4.8 },
  { id: 3, name: 'Bright Sign', pHat: 6.4, qPdf: 0.25, weight: 25.6 },
  { id: 4, name: 'Dim Window', pHat: 0.8, qPdf: 0.25, weight: 3.2 },
  { id: 5, name: 'Headlight', pHat: 4.0, qPdf: 0.25, weight: 16.0 },
  { id: 6, name: 'Far Torch', pHat: 0.2, qPdf: 0.25, weight: 0.8 },
];

// Simple PRNG for reproducible reservoir draws
function nextRand(seed: number): [number, number] {
  let x = (seed * 1664525 + 1013904223) >>> 0;
  return [x / 4294967296, x];
}

export function PathTraceBvhRestirLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('restir');

  // ReSTIR reservoir stepper
  const [stepCount, setStepCount] = useState(3);
  const [seed, setSeed] = useState(17);
  const [spatialReuse, setSpatialReuse] = useState(true);

  // SAH BVH split explorer (8 triangles along X axis)
  const [splitIdx, setSplitIdx] = useState(4);
  const triPositions = [1, 2, 3, 4, 14, 15, 16, 17]; // Two natural clusters!

  const reset = () => {
    setStepCount(3);
    setSeed(17);
    setSpatialReuse(true);
    setSplitIdx(4);
  };

  // Run WRS reservoir simulation up to stepCount
  const reservoirTrace = useMemo(() => {
    let wSum = 0;
    let M = 0;
    let y: CandidateLight | null = null;
    let rngState = seed;
    const steps: {
      cand: CandidateLight;
      wSum: number;
      probAccept: number;
      roll: number;
      accepted: boolean;
      chosen: CandidateLight;
      W: number;
    }[] = [];

    for (let i = 0; i < Math.min(stepCount, DEFAULT_CANDIDATES.length); i++) {
      const c = DEFAULT_CANDIDATES[i];
      wSum += c.weight;
      M += 1;
      const probAccept = c.weight / Math.max(1e-6, wSum);
      const [roll, nextS] = nextRand(rngState);
      rngState = nextS;
      const accepted = y === null || roll < probAccept;
      if (y === null || accepted) y = c;
      const chosen: CandidateLight = y;
      const W = (1 / Math.max(1e-6, chosen.pHat)) * (wSum / M);
      steps.push({ cand: c, wSum, probAccept, roll, accepted, chosen, W });
    }
    return steps;
  }, [stepCount, seed]);

  const currentRes = reservoirTrace[reservoirTrace.length - 1];
  const spatialM = currentRes ? currentRes.cand.id * (spatialReuse ? 5 : 1) : 0;

  // SAH BVH cost calculation for splitIdx (1..7)
  const bvhStats = useMemo(() => {
    const cTrav = 1.0;
    const cIsect = 1.5;
    const rootWidth = triPositions[triPositions.length - 1] - triPositions[0] + 1;
    const calc = (idx: number) => {
      const left = triPositions.slice(0, idx);
      const right = triPositions.slice(idx);
      const wL = left[left.length - 1] - left[0] + 1;
      const wR = right[right.length - 1] - right[0] + 1;
      // Approximate surface area ~ width + height(4)
      const saRoot = 2 * (rootWidth + 4);
      const saL = 2 * (wL + 4);
      const saR = 2 * (wR + 4);
      const cost = cTrav + (saL / saRoot) * left.length * cIsect + (saR / saRoot) * right.length * cIsect;
      return { idx, wL, wR, nL: left.length, nR: right.length, cost, leftMin: left[0], leftMax: left[left.length - 1] + 1, rightMin: right[0], rightMax: right[right.length - 1] + 1 };
    };
    const all = [1, 2, 3, 4, 5, 6, 7].map(calc);
    const best = all.reduce((a, b) => (b.cost < a.cost ? b : a));
    const selected = calc(splitIdx);
    const noSplitCost = triPositions.length * cIsect;
    return { all, best, selected, noSplitCost };
  }, [splitIdx]);

  const transitionStyle = reducedMotion ? 'none' : 'all 180ms ease';

  return (
    <CustomLab
      title="SAH BVH Split Cost & ReSTIR Reservoir Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'restir' ? 'primary' : ''}`}
            onClick={() => setMode('restir')}
          >
            <Sparkles size={13} /> ReSTIR WRS
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'bvh' ? 'primary' : ''}`}
            onClick={() => setMode('bvh')}
          >
            <GitBranch size={13} /> SAH BVH Splits
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {mode === 'restir' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="lab-banner lab-banner--ok">
            <span>
              Selected light <code>y = {currentRes?.chosen.name ?? 'none'}</code> |{' '}
              <code>w_sum = {currentRes?.wSum.toFixed(2) ?? '0.00'}</code> |{' '}
              <code>M = {stepCount}</code> (effective with reuse: <strong>{spatialM}</strong>) |{' '}
              Unbiased weight <code>W = {currentRes?.W.toFixed(2) ?? '0.00'}</code>
            </span>
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="step-btn primary"
              disabled={stepCount >= DEFAULT_CANDIDATES.length}
              onClick={() => setStepCount((n) => Math.min(DEFAULT_CANDIDATES.length, n + 1))}
            >
              <Plus size={13} /> Stream Next Light ({stepCount}/{DEFAULT_CANDIDATES.length})
            </button>
            <button type="button" className="step-btn" onClick={() => setSeed((s) => s + 7)}>
              New Random Seed ({seed})
            </button>
            <label style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, marginLeft: 8 }}>
              <input type="checkbox" checked={spatialReuse} onChange={(e) => setSpatialReuse(e.target.checked)} />
              Include 4 Spatial Neighbor Reservoirs (5× effective M)
            </label>
          </div>

          <div className="panel-box" style={{ overflowX: 'auto' }}>
            <div className="panel-box-title">Streaming Weighted Reservoir Sampling Trace (One Pass, O(1) Memory!)</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11.8, fontFamily: 'var(--font-mono)' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                  <th style={{ padding: 6 }}>Candidate</th>
                  <th style={{ padding: 6 }}>w_i = p̂/q</th>
                  <th style={{ padding: 6 }}>w_sum</th>
                  <th style={{ padding: 6 }}>P(accept)</th>
                  <th style={{ padding: 6 }}>u Roll</th>
                  <th style={{ padding: 6 }}>Result</th>
                  <th style={{ padding: 6 }}>Reservoir y</th>
                  <th style={{ padding: 6 }}>W = w_sum/(M·p̂)</th>
                </tr>
              </thead>
              <tbody>
                {reservoirTrace.map((st) => (
                  <tr key={st.cand.id} style={{ borderBottom: '1px solid var(--border)', background: st.accepted ? 'var(--ok-soft)' : undefined }}>
                    <td style={{ padding: 6 }}>{st.cand.name}</td>
                    <td style={{ padding: 6 }}>{st.cand.weight.toFixed(1)}</td>
                    <td style={{ padding: 6 }}>{st.wSum.toFixed(1)}</td>
                    <td style={{ padding: 6 }}>{(st.probAccept * 100).toFixed(1)}%</td>
                    <td style={{ padding: 6 }}>{st.roll.toFixed(2)}</td>
                    <td style={{ padding: 6, color: st.accepted ? 'var(--ok)' : 'var(--text-muted)', fontWeight: 700 }}>
                      {st.accepted ? 'SWAP' : 'keep'}
                    </td>
                    <td style={{ padding: 6, fontWeight: 700 }}>{st.chosen.name}</td>
                    <td style={{ padding: 6, color: 'var(--accent)' }}>{st.W.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ margin: 0, fontSize: 11.5, color: 'var(--text-muted)' }}>
            Only ONE candidate light + three scalars (<code>y, w_sum, M</code>) live in registers—yet each pixel ends up
            sampling bright signs &amp; headlights proportional to their exact unshadowed contribution <code>p̂</code>!
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className={`lab-banner ${bvhStats.selected.idx === bvhStats.best.idx ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
            <span>
              Split after triangle <strong>#{splitIdx}</strong>: SAH cost ={' '}
              <code>{bvhStats.selected.cost.toFixed(2)}</code> | Optimal SAH split ={' '}
              <strong>#{bvhStats.best.idx}</strong> (<code>{bvhStats.best.cost.toFixed(2)}</code>) vs. unsplit leaf{' '}
              <code>{bvhStats.noSplitCost.toFixed(2)}</code>
            </span>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Two-Cluster 1D Scene (Notice the Huge Empty Gap Between x=5 and x=14)</div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, marginBottom: 10 }}>
              <span>Split Plane Index: <strong>{splitIdx}</strong> ({bvhStats.selected.nL} Left / {bvhStats.selected.nR} Right)</span>
              <input type="range" min={1} max={7} value={splitIdx} onChange={(e) => setSplitIdx(Number(e.target.value))} />
            </label>
            <svg viewBox="0 0 600 110" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="BVH left and right bounding boxes across two triangle clusters">
              <rect x="0" y="0" width="600" height="110" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
              {/* Left AABB */}
              <rect
                x={20 + bvhStats.selected.leftMin * 28}
                y="24"
                width={(bvhStats.selected.leftMax - bvhStats.selected.leftMin) * 28}
                height="56"
                rx="6"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="2"
                style={{ transition: transitionStyle }}
              />
              {/* Right AABB */}
              <rect
                x={20 + bvhStats.selected.rightMin * 28}
                y="24"
                width={(bvhStats.selected.rightMax - bvhStats.selected.rightMin) * 28}
                height="56"
                rx="6"
                fill="var(--purple-soft)"
                stroke="var(--purple)"
                strokeWidth="2"
                style={{ transition: transitionStyle }}
              />
              {/* Triangles */}
              {triPositions.map((tx, i) => (
                <rect
                  key={tx}
                  x={22 + tx * 28}
                  y="40"
                  width="22"
                  height="24"
                  rx="3"
                  fill={i < splitIdx ? 'var(--accent)' : 'var(--purple)'}
                />
              ))}
              <text x="300" y="99" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                SAH = C_trav + (SA_L / SA_root)·N_L·C_isect + (SA_R / SA_root)·N_R·C_isect
              </text>
            </svg>
            <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
              {bvhStats.all.map((a) => (
                <button
                  key={a.idx}
                  type="button"
                  className={`step-btn ${a.idx === splitIdx ? 'primary' : ''}`}
                  onClick={() => setSplitIdx(a.idx)}
                >
                  #{a.idx}: {a.cost.toFixed(1)} {a.idx === bvhStats.best.idx ? '★' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
