import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, RotateCcw, StepForward } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Pt2 {
  x: number;
  y: number;
}

interface MatchPair {
  id: number;
  a: Pt2;
  b: Pt2;
  isTrueInlier: boolean;
}

// Deterministic PRNG so lab behavior is reproducible across renders
function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Ground-truth 2D projective/affine-like transformation from Image A [0..220, 0..170] -> Image B [0..220, 0..170]
function applyTrueHomography(p: Pt2): Pt2 {
  // Slight scale + rotation + perspective shear
  const x = p.x - 110;
  const y = p.y - 85;
  const w = 1 + 0.0012 * x - 0.0008 * y;
  const nx = (0.92 * x - 0.16 * y + 8) / w + 112;
  const ny = (0.16 * x + 0.94 * y - 4) / w + 86;
  return { x: nx, y: ny };
}

// Fit 2D similarity (tx, ty, a, b) from 2 pairs or full 4-point DLT-like planar model;
// for clean deterministic browser math, 2 pairs solve exact similarity, 4+ pairs solve affine via least squares
function fitCandidateModel(sample: MatchPair[]): ((p: Pt2) => Pt2) | null {
  if (sample.length < 2) return null;
  if (sample.length === 2) {
    const [p1, p2] = sample;
    const dx = p2.a.x - p1.a.x;
    const dy = p2.a.y - p1.a.y;
    const denom = dx * dx + dy * dy;
    if (denom < 1e-4) return null;
    const dbx = p2.b.x - p1.b.x;
    const dby = p2.b.y - p1.b.y;
    const c = (dx * dbx + dy * dby) / denom;
    const s = (dx * dby - dy * dbx) / denom;
    const tx = p1.b.x - (c * p1.a.x - s * p1.a.y);
    const ty = p1.b.y - (s * p1.a.x + c * p1.a.y);
    return (p: Pt2) => ({ x: c * p.x - s * p.y + tx, y: s * p.x + c * p.y + ty });
  }
  // Solve 3x3 normal equations for affine u' = a0*x + a1*y + a2, v' = b0*x + b1*y + b2
  const n = sample.length;
  let sxx = 0, sxy = 0, sx = 0, syy = 0, sy = 0;
  let bx0 = 0, bx1 = 0, bx2 = 0, by0 = 0, by1 = 0, by2 = 0;
  for (const m of sample) {
    const { x, y } = m.a;
    sxx += x * x;
    sxy += x * y;
    sx += x;
    syy += y * y;
    sy += y;
    bx0 += x * m.b.x;
    bx1 += y * m.b.x;
    bx2 += m.b.x;
    by0 += x * m.b.y;
    by1 += y * m.b.y;
    by2 += m.b.y;
  }
  const A = [
    [sxx, sxy, sx],
    [sxy, syy, sy],
    [sx, sy, n],
  ];
  const solve3 = (rhs: number[]): number[] | null => {
    const M = A.map((r, i) => [...r, rhs[i]]);
    for (let col = 0; col < 3; col++) {
      let piv = col;
      for (let r = col + 1; r < 3; r++) {
        if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
      }
      if (Math.abs(M[piv][col]) < 1e-6) return null;
      [M[col], M[piv]] = [M[piv], M[col]];
      const div = M[col][col];
      for (let j = col; j < 4; j++) M[col][j] /= div;
      for (let r = 0; r < 3; r++) {
        if (r === col) continue;
        const factor = M[r][col];
        for (let j = col; j < 4; j++) M[r][j] -= factor * M[col][j];
      }
    }
    return [M[0][3], M[1][3], M[2][3]];
  };
  const cx = solve3([bx0, bx1, bx2]);
  const cy = solve3([by0, by1, by2]);
  if (!cx || !cy) return null;
  return (p: Pt2) => ({
    x: cx[0] * p.x + cx[1] * p.y + cx[2],
    y: cy[0] * p.x + cy[1] * p.y + cy[2],
  });
}

export function RansacHomographyMatchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [outlierPct, setOutlierPct] = useState<number>(45);
  const [sampleSize, setSampleSize] = useState<number>(4);
  const [confidence, setConfidence] = useState<number>(0.99);
  const [tau, setTau] = useState<number>(7);
  const [trialIndex, setTrialIndex] = useState<number>(0);
  const [bestSet, setBestSet] = useState<number[]>([]);
  const [bestSampleIds, setBestSampleIds] = useState<number[]>([]);
  const [lastSampleIds, setLastSampleIds] = useState<number[]>([]);
  const [statusMsg, setStatusMsg] = useState<string>(
    'Click "Step 1 Trial" or "Run Required N" to test minimal s-point hypotheses.'
  );
  const svgRef = useRef<SVGSVGElement>(null);

  const totalMatches = 20;
  const pairs: MatchPair[] = useMemo(() => {
    const rand = mulberry32(42 + outlierPct * 7);
    const numOutliers = Math.round((outlierPct / 100) * totalMatches);
    const list: MatchPair[] = [];
    for (let i = 0; i < totalMatches; i++) {
      const a: Pt2 = {
        x: 24 + rand() * 172,
        y: 22 + rand() * 126,
      };
      const isTrueInlier = i >= numOutliers;
      let b: Pt2;
      if (isTrueInlier) {
        const mapped = applyTrueHomography(a);
        b = {
          x: mapped.x + (rand() - 0.5) * 2.2,
          y: mapped.y + (rand() - 0.5) * 2.2,
        };
      } else {
        b = {
          x: 24 + rand() * 172,
          y: 22 + rand() * 126,
        };
      }
      list.push({ id: i, a, b, isTrueInlier });
    }
    return list;
  }, [outlierPct]);

  const w = Math.max(0.05, 1 - outlierPct / 100);
  const pAllInliers = Math.pow(w, sampleSize);
  const requiredN = useMemo(() => {
    if (pAllInliers >= 0.9999) return 1;
    return Math.min(9999, Math.ceil(Math.log(1 - confidence) / Math.log(1 - pAllInliers)));
  }, [confidence, pAllInliers]);

  const resetTrials = () => {
    setTrialIndex(0);
    setBestSet([]);
    setBestSampleIds([]);
    setLastSampleIds([]);
    setStatusMsg('Reset RANSAC state. Adjust w, s, or p, then step trials.');
  };

  useEffect(() => {
    resetTrials();
  }, [outlierPct, sampleSize, tau]);

  const runSingleTrial = (currentTrial: number, prevBest: number[], prevBestSample: number[]) => {
    const rand = mulberry32(1000 + currentTrial * 31 + outlierPct * 13 + sampleSize * 5);
    const chosen: number[] = [];
    const pool = pairs.map((m) => m.id);
    for (let k = 0; k < sampleSize && pool.length > 0; k++) {
      const idx = Math.floor(rand() * pool.length);
      chosen.push(pool[idx]);
      pool.splice(idx, 1);
    }
    const samplePairs = chosen.map((id) => pairs[id]);
    const model = fitCandidateModel(samplePairs);
    const inliers: number[] = [];
    if (model) {
      for (const m of pairs) {
        const pred = model(m.a);
        const err = Math.hypot(pred.x - m.b.x, pred.y - m.b.y);
        if (err <= tau) inliers.push(m.id);
      }
    }
    const sampleClean = samplePairs.every((m) => m.isTrueInlier);
    const nextBest = inliers.length > prevBest.length ? inliers : prevBest;
    const nextBestSample = inliers.length > prevBest.length ? chosen : prevBestSample;
    return { chosen, inliers, sampleClean, nextBest, nextBestSample };
  };

  const handleStepTrial = () => {
    const nextIdx = trialIndex + 1;
    const res = runSingleTrial(nextIdx, bestSet, bestSampleIds);
    setTrialIndex(nextIdx);
    setLastSampleIds(res.chosen);
    setBestSet(res.nextBest);
    setBestSampleIds(res.nextBestSample);
    setStatusMsg(
      res.sampleClean
        ? `Trial #${nextIdx}: Sampled ${sampleSize} clean inliers -> consensus ${res.inliers.length}/${totalMatches} matches (best=${res.nextBest.length}).`
        : `Trial #${nextIdx}: Sample contaminated by >=1 outlier -> consensus ${res.inliers.length}/${totalMatches} (best=${res.nextBest.length}).`
    );
  };

  const handleRunAllRequired = () => {
    let currBest = [...bestSet];
    let currBestSample = [...bestSampleIds];
    let lastChosen: number[] = [];
    const cap = Math.min(requiredN, 120);
    let idx = trialIndex;
    for (let k = 0; k < cap; k++) {
      idx += 1;
      const res = runSingleTrial(idx, currBest, currBestSample);
      currBest = res.nextBest;
      currBestSample = res.nextBestSample;
      lastChosen = res.chosen;
    }
    setTrialIndex(idx);
    setLastSampleIds(lastChosen);
    setBestSet(currBest);
    setBestSampleIds(currBestSample);
    setStatusMsg(
      `Executed ${cap} trials (theoretical N=${requiredN}): best consensus = ${currBest.length}/${totalMatches} matches!`
    );
  };

  useEffect(() => {
    if (reducedMotion || !svgRef.current) return;
    gsap.fromTo(
      svgRef.current,
      { opacity: 0.85 },
      { opacity: 1, duration: 0.2, ease: 'power1.out' }
    );
  }, [trialIndex, reducedMotion]);

  const bestSetLookup = useMemo(() => new Set(bestSet), [bestSet]);
  const lastSampleLookup = useMemo(() => new Set(lastSampleIds), [lastSampleIds]);

  return (
    <CustomLab
      title="RANSAC Outlier Rejection & Iteration Bound Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn primary" onClick={handleStepTrial}>
            <StepForward size={13} /> Step 1 Trial
          </button>
          <button type="button" className="step-btn" onClick={handleRunAllRequired}>
            <Play size={13} /> Run {Math.min(requiredN, 120)} Trials
          </button>
          <button type="button" className="step-btn" onClick={resetTrials}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div className="lab-grid-3">
        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Outlier Ratio (1 - w)</span>
            <span className="mono">{outlierPct}% (w={(1 - outlierPct / 100).toFixed(2)})</span>
          </div>
          <input
            type="range"
            min={0}
            max={80}
            step={5}
            value={outlierPct}
            onChange={(e) => setOutlierPct(parseInt(e.target.value, 10))}
          />
        </label>

        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Minimal Sample Size (s)</span>
            <span className="mono">
              s={sampleSize} ({sampleSize === 2 ? 'Sim' : sampleSize === 4 ? 'H-matrix' : 'F-matrix'})
            </span>
          </div>
          <input
            type="range"
            min={2}
            max={8}
            step={2}
            value={sampleSize}
            onChange={(e) => setSampleSize(parseInt(e.target.value, 10))}
          />
        </label>

        <label className="slider-control panel-box">
          <div className="kv-row">
            <span>Target Confidence (p) &amp; tau</span>
            <span className="mono">p={confidence.toFixed(2)}, tau={tau}px</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="range"
              min={0.9}
              max={0.99}
              step={0.03}
              value={confidence}
              onChange={(e) => setConfidence(parseFloat(e.target.value))}
            />
            <input
              type="range"
              min={3}
              max={15}
              step={1}
              value={tau}
              onChange={(e) => setTau(parseInt(e.target.value, 10))}
            />
          </div>
        </label>
      </div>

      {/* Live Bound Formula Readout */}
      <div className="lab-grid-4">
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div className="panel-box-title">Inlier Prob (w)</div>
          <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ok)' }}>
            {(w * 100).toFixed(0)}%
          </div>
        </div>
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div className="panel-box-title">Clean Sample w^s</div>
          <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>
            {(pAllInliers * 100).toFixed(2)}%
          </div>
        </div>
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div className="panel-box-title">Required Bound N</div>
          <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--warn)' }}>
            {requiredN} trials
          </div>
        </div>
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div className="panel-box-title">Best Consensus Set</div>
          <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--purple)' }}>
            {bestSet.length} / {totalMatches}
          </div>
        </div>
      </div>

      <div className="panel-box">
        <svg
          ref={svgRef}
          viewBox="0 0 640 205"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 640, margin: '0 auto' }}
          role="img"
          aria-label="Two-view keypoint correspondences showing RANSAC minimal sample and consensus inliers vs outliers"
        >
          {/* Image A */}
          <rect x="20" y="24" width="220" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="130" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            Image A (Source Frame)
          </text>

          {/* Image B */}
          <rect x="400" y="24" width="220" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="510" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            Image B (Target Frame)
          </text>

          {/* Correspondence lines */}
          {pairs.map((m) => {
            const x1 = 20 + m.a.x;
            const y1 = 24 + m.a.y;
            const x2 = 400 + m.b.x;
            const y2 = 24 + m.b.y;
            const isConsensus = bestSetLookup.has(m.id);
            const isSample = lastSampleLookup.has(m.id);
            const stroke = isSample
              ? 'var(--warn)'
              : isConsensus
              ? 'var(--ok)'
              : m.isTrueInlier
              ? 'var(--accent-border)'
              : 'var(--danger-border)';
            return (
              <g key={m.id}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={isSample ? 2.4 : isConsensus ? 1.8 : 1}
                  strokeDasharray={isConsensus || isSample ? undefined : '3 3'}
                  opacity={isConsensus || isSample ? 0.95 : 0.45}
                />
                <circle cx={x1} cy={y1} r={isSample ? 4.5 : 3.2} fill={isConsensus ? 'var(--ok)' : m.isTrueInlier ? 'var(--accent)' : 'var(--danger)'} />
                <circle cx={x2} cy={y2} r={isSample ? 4.5 : 3.2} fill={isConsensus ? 'var(--ok)' : m.isTrueInlier ? 'var(--accent)' : 'var(--danger)'} />
              </g>
            );
          })}
        </svg>

        <div
          className={`lab-banner ${
            bestSet.length >= Math.max(4, Math.round(w * totalMatches) - 1) ? 'lab-banner--ok' : ''
          }`}
          style={{ marginTop: '0.5rem' }}
        >
          {statusMsg}
        </div>
      </div>
    </CustomLab>
  );
}
