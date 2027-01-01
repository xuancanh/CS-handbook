import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Box, GitMerge, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'iou-ciou' | 'nms-detr';
type CrowdPreset = 'crowd' | 'duplicate';

interface RectBox {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  score: number;
  gtId?: number;
}

function toCorners(b: { cx: number; cy: number; w: number; h: number }) {
  return {
    x1: b.cx - b.w / 2,
    y1: b.cy - b.h / 2,
    x2: b.cx + b.w / 2,
    y2: b.cy + b.h / 2,
  };
}

function boxMetrics(
  gt: { cx: number; cy: number; w: number; h: number },
  pred: { cx: number; cy: number; w: number; h: number }
) {
  const a = toCorners(gt);
  const b = toCorners(pred);

  const ix1 = Math.max(a.x1, b.x1);
  const iy1 = Math.max(a.y1, b.y1);
  const ix2 = Math.min(a.x2, b.x2);
  const iy2 = Math.min(a.y2, b.y2);

  const interW = Math.max(0, ix2 - ix1);
  const interH = Math.max(0, iy2 - iy1);
  const inter = interW * interH;

  const areaA = gt.w * gt.h;
  const areaB = pred.w * pred.h;
  const union = areaA + areaB - inter;
  const iou = union > 0 ? inter / union : 0;

  // Enclosing box C
  const cx1 = Math.min(a.x1, b.x1);
  const cy1 = Math.min(a.y1, b.y1);
  const cx2 = Math.max(a.x2, b.x2);
  const cy2 = Math.max(a.y2, b.y2);
  const areaC = Math.max(1e-6, (cx2 - cx1) * (cy2 - cy1));

  const giou = iou - (areaC - union) / areaC;

  // DIoU & CIoU
  const rho2 = (gt.cx - pred.cx) ** 2 + (gt.cy - pred.cy) ** 2;
  const cDiag2 = Math.max(1e-6, (cx2 - cx1) ** 2 + (cy2 - cy1) ** 2);
  const diou = iou - rho2 / cDiag2;

  const v = (4 / (Math.PI * Math.PI)) * (Math.atan(gt.w / gt.h) - Math.atan(pred.w / pred.h)) ** 2;
  const alpha = iou + v > 0 ? v / (1 - iou + v + 1e-6) : 0;
  const ciou = diou - alpha * v;

  return {
    a,
    b,
    interRect: inter > 0 ? { x: ix1, y: iy1, w: interW, h: interH } : null,
    enclosing: { x: cx1, y: cy1, w: cx2 - cx1, h: cy2 - cy1 },
    iou,
    giou,
    diou,
    ciou,
    disjoint: inter === 0,
  };
}

const GT_BOX = { cx: 145, cy: 105, w: 110, h: 86 };

const NMS_PRESETS: Record<
  CrowdPreset,
  {
    label: string;
    gts: Array<{ id: number; label: string; cx: number; cy: number; w: number; h: number }>;
    preds: RectBox[];
  }
> = {
  crowd: {
    label: 'Crowded Scene (2 Real Pedestrians, IoU = 0.56)',
    gts: [
      { id: 1, label: 'GT1 (Front)', cx: 145, cy: 108, w: 72, h: 124 },
      { id: 2, label: 'GT2 (Behind)', cx: 165, cy: 108, w: 72, h: 124 },
    ],
    preds: [
      { id: 'Q1', cx: 145, cy: 108, w: 72, h: 124, score: 0.92, gtId: 1 },
      { id: 'Q2', cx: 165, cy: 108, w: 72, h: 124, score: 0.78, gtId: 2 },
      { id: 'Q3', cx: 295, cy: 112, w: 56, h: 96, score: 0.14 },
    ],
  },
  duplicate: {
    label: 'Duplicate Cluster (1 Real Person, 3 Over-Proposed Anchors)',
    gts: [{ id: 1, label: 'GT1 (Person)', cx: 155, cy: 108, w: 76, h: 126 }],
    preds: [
      { id: 'Q1', cx: 155, cy: 108, w: 76, h: 126, score: 0.94, gtId: 1 },
      { id: 'Q2', cx: 163, cy: 112, w: 74, h: 122, score: 0.81, gtId: 1 },
      { id: 'Q3', cx: 148, cy: 105, w: 78, h: 128, score: 0.67, gtId: 1 },
    ],
  },
};

export function IouNmsDetrMatchingLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<LabTab>('iou-ciou');

  // IoU / GIoU / CIoU sliders
  const [predCx, setPredCx] = useState<number>(215);
  const [predCy, setPredCy] = useState<number>(115);
  const [predW, setPredW] = useState<number>(100);
  const [predH, setPredH] = useState<number>(80);

  // NMS vs DETR state
  const [presetKey, setPresetKey] = useState<CrowdPreset>('crowd');
  const [tauNms, setTauNms] = useState<number>(0.5);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, presetKey] }
  );

  const metrics = useMemo(
    () => boxMetrics(GT_BOX, { cx: predCx, cy: predCy, w: predW, h: predH }),
    [predCx, predCy, predW, predH]
  );

  const nmsDetrData = useMemo(() => {
    const scene = NMS_PRESETS[presetKey];
    const sorted = [...scene.preds].sort((a, b) => b.score - a.score);
    const kept: RectBox[] = [];
    const suppressed: Array<{ box: RectBox; killedBy: string; iou: number }> = [];

    for (const cand of sorted) {
      let killer: { id: string; iou: number } | null = null;
      for (const k of kept) {
        const iou = boxMetrics(k, cand).iou;
        if (iou >= tauNms) {
          killer = { id: k.id, iou };
          break;
        }
      }
      if (killer) {
        suppressed.push({ box: cand, killedBy: killer.id, iou: killer.iou });
      } else if (cand.score >= 0.25) {
        kept.push(cand);
      }
    }

    // DETR bipartite cost matrix C[query][gt] = -score + 2*L1_norm + 2*(1 - GIoU)
    const costMatrix = scene.preds.map((q) =>
      scene.gts.map((gt) => {
        const m = boxMetrics(gt, q);
        const l1 =
          (Math.abs(gt.cx - q.cx) +
            Math.abs(gt.cy - q.cy) +
            Math.abs(gt.w - q.w) +
            Math.abs(gt.h - q.h)) /
          380;
        const cost = -q.score + 2.0 * l1 + 2.0 * (1 - m.giou);
        return { cost, iou: m.iou, giou: m.giou };
      })
    );

    // Exhaustive exact bipartite optimum (small 3x1 or 3x2)
    const assignments = new Map<string, string>();
    if (scene.gts.length === 1) {
      let bestQi = 0;
      let bestC = Infinity;
      costMatrix.forEach((row, qi) => {
        if (row[0].cost < bestC) {
          bestC = row[0].cost;
          bestQi = qi;
        }
      });
      scene.preds.forEach((q, qi) => {
        assignments.set(q.id, qi === bestQi ? scene.gts[0].label : '∅ (no-object)');
      });
    } else {
      let bestPair: [number, number] = [0, 1];
      let bestCost = Infinity;
      for (let i = 0; i < scene.preds.length; i++) {
        for (let j = 0; j < scene.preds.length; j++) {
          if (i === j) continue;
          const total = costMatrix[i][0].cost + costMatrix[j][1].cost;
          if (total < bestCost) {
            bestCost = total;
            bestPair = [i, j];
          }
        }
      }
      scene.preds.forEach((q, qi) => {
        if (qi === bestPair[0]) assignments.set(q.id, scene.gts[0].label);
        else if (qi === bestPair[1]) assignments.set(q.id, scene.gts[1].label);
        else assignments.set(q.id, '∅ (no-object)');
      });
    }

    const missedGt = scene.gts.filter(
      (gt) => !kept.some((k) => boxMetrics(gt, k).iou >= 0.5)
    );

    return { scene, kept, suppressed, costMatrix, assignments, missedGt };
  }, [presetKey, tauNms]);

  const resetAll = () => {
    setPredCx(215);
    setPredCy(115);
    setPredW(100);
    setPredH(80);
    setPresetKey('crowd');
    setTauNms(0.5);
  };

  return (
    <CustomLab
      title="Box Geometry (IoU / GIoU / CIoU) & NMS vs. DETR Bipartite Matching Lab"
      badge="Chapter 7 Lab"
    >
      <div className="lab-card">
        <div className="prim-header">
          <div className="step-pills">
            <button
              type="button"
              className={`step-pill ${tab === 'iou-ciou' ? 'active' : ''}`}
              onClick={() => setTab('iou-ciou')}
            >
              <Box size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              1. IoU / GIoU / CIoU Box Geometry
            </button>
            <button
              type="button"
              className={`step-pill ${tab === 'nms-detr' ? 'active' : ''}`}
              onClick={() => setTab('nms-detr')}
            >
              <GitMerge size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              2. Greedy NMS vs. DETR Hungarian
            </button>
          </div>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset Defaults
          </button>
        </div>

        <div ref={stageRef}>
          {tab === 'iou-ciou' ? (
            <div className="lab-grid-2">
              {/* Left: Interactive SVG Canvas + Sliders */}
              <div className="panel-box">
                <div className="panel-box-title">Ground Truth vs. Predicted Box + Enclosing Hull C</div>
                <div className="lab-grid-2" style={{ gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <label className="slider-control">
                    <span>Pred Center X: <strong>{predCx}px</strong></span>
                    <input type="range" min={80} max={310} step={5} value={predCx} onChange={(e) => setPredCx(parseInt(e.target.value, 10))} />
                  </label>
                  <label className="slider-control">
                    <span>Pred Center Y: <strong>{predCy}px</strong></span>
                    <input type="range" min={60} max={160} step={5} value={predCy} onChange={(e) => setPredCy(parseInt(e.target.value, 10))} />
                  </label>
                  <label className="slider-control">
                    <span>Pred Width: <strong>{predW}px</strong></span>
                    <input type="range" min={30} max={160} step={5} value={predW} onChange={(e) => setPredW(parseInt(e.target.value, 10))} />
                  </label>
                  <label className="slider-control">
                    <span>Pred Height: <strong>{predH}px</strong></span>
                    <input type="range" min={30} max={140} step={5} value={predH} onChange={(e) => setPredH(parseInt(e.target.value, 10))} />
                  </label>
                </div>

                <svg
                  viewBox="0 0 380 215"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Ground truth box, predicted box, intersection area, and smallest enclosing rectangle C"
                >
                  {/* Enclosing Box C */}
                  <rect
                    x={metrics.enclosing.x}
                    y={metrics.enclosing.y}
                    width={metrics.enclosing.w}
                    height={metrics.enclosing.h}
                    rx="3"
                    fill="var(--purple-soft)"
                    fillOpacity="0.35"
                    stroke="var(--purple)"
                    strokeWidth="1.4"
                    strokeDasharray="5 3"
                  />

                  {/* GT Box */}
                  <rect
                    x={metrics.a.x1}
                    y={metrics.a.y1}
                    width={GT_BOX.w}
                    height={GT_BOX.h}
                    rx="3"
                    fill="var(--ok)"
                    fillOpacity="0.16"
                    stroke="var(--ok)"
                    strokeWidth="2"
                  />
                  <text x={metrics.a.x1 + 5} y={metrics.a.y1 + 14} fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    GT (110×86)
                  </text>

                  {/* Predicted Box */}
                  <rect
                    x={metrics.b.x1}
                    y={metrics.b.y1}
                    width={predW}
                    height={predH}
                    rx="3"
                    fill="var(--accent)"
                    fillOpacity="0.16"
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />
                  <text x={metrics.b.x1 + 5} y={metrics.b.y2 - 6} fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Pred ({predW}×{predH})
                  </text>

                  {/* Intersection */}
                  {metrics.interRect && (
                    <rect
                      x={metrics.interRect.x}
                      y={metrics.interRect.y}
                      width={metrics.interRect.w}
                      height={metrics.interRect.h}
                      fill="var(--warn)"
                      fillOpacity="0.4"
                      stroke="var(--warn)"
                      strokeWidth="1.5"
                    />
                  )}

                  {/* Center distance line */}
                  <line x1={GT_BOX.cx} y1={GT_BOX.cy} x2={predCx} y2={predCy} stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" />
                  <circle cx={GT_BOX.cx} cy={GT_BOX.cy} r="3" fill="var(--ok)" />
                  <circle cx={predCx} cy={predCy} r="3" fill="var(--accent)" />
                </svg>

                <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.55rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setPredCx(285);
                      setPredCy(110);
                      setPredW(90);
                      setPredH(70);
                    }}
                  >
                    Preset: Disjoint Boxes (IoU = 0)
                  </button>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setPredCx(145);
                      setPredCy(105);
                      setPredW(50);
                      setPredH(40);
                    }}
                  >
                    Preset: Concentric Nested (GIoU = IoU)
                  </button>
                </div>
              </div>

              {/* Right: Live Loss & Gradient Diagnostics */}
              <div className="panel-box">
                <div className="panel-box-title">Live Box Metrics &amp; Optimization Gradient Status</div>
                <div className="kv-list" style={{ marginBottom: '0.75rem' }}>
                  <div className="kv-row">
                    <span>Intersection over Union (IoU)</span>
                    <strong className="mono" style={{ color: metrics.disjoint ? 'var(--danger)' : 'var(--ok)' }}>
                      {metrics.iou.toFixed(3)}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Generalized IoU (GIoU = IoU − |C\U|/|C|)</span>
                    <strong className="mono">{metrics.giou.toFixed(3)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Distance IoU (DIoU = IoU − ρ²/c²)</span>
                    <strong className="mono">{metrics.diou.toFixed(3)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Complete IoU (CIoU = DIoU − αv)</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {metrics.ciou.toFixed(3)}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Losses (1 − IoU / 1 − GIoU / 1 − CIoU)</span>
                    <strong className="mono">
                      {(1 - metrics.iou).toFixed(2)} / {(1 - metrics.giou).toFixed(2)} / {(1 - metrics.ciou).toFixed(2)}
                    </strong>
                  </div>
                </div>

                <div
                  className={`lab-banner ${metrics.disjoint ? 'lab-banner--danger' : 'lab-banner--ok'}`}
                  style={{ fontSize: '0.82rem' }}
                >
                  <div>
                    <strong>
                      {metrics.disjoint
                        ? 'Disjoint Boxes: L_IoU Gradient = 0!'
                        : Math.abs(metrics.giou - metrics.iou) < 0.005
                        ? 'Nested Box Degeneracy: GIoU = IoU!'
                        : 'Overlapping Boxes: Smooth Gradients'}
                    </strong>
                    <div style={{ marginTop: 3, color: 'var(--text-secondary)' }}>
                      {metrics.disjoint
                        ? 'Because intersection is zero, L_IoU = 1.0 everywhere and gives zero gradient! GIoU shrinks enclosing hull C, while DIoU/CIoU directly pull Pred center toward GT center.'
                        : Math.abs(metrics.giou - metrics.iou) < 0.005
                        ? 'When Pred sits completely inside GT, C equals GT so |C\\U| = 0 and GIoU degrades to plain IoU! CIoU breaks the tie using center distance ρ² and aspect-ratio penalty v.'
                        : 'All losses pull edges closer; CIoU additionally enforces matching center alignment and aspect ratio w/h.'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="lab-grid-2">
              {/* Left: Scene & Greedy NMS Controls */}
              <div className="panel-box">
                <div className="panel-box-title">Candidate Boxes &amp; Greedy NMS Threshold</div>
                <div className="step-pills" style={{ marginBottom: '0.6rem' }}>
                  {(['crowd', 'duplicate'] as CrowdPreset[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={`step-pill ${presetKey === k ? 'active' : ''}`}
                      onClick={() => setPresetKey(k)}
                    >
                      {k === 'crowd' ? 'Crowded Pedestrians' : 'Duplicate Anchors'}
                    </button>
                  ))}
                </div>

                <label className="slider-control" style={{ marginBottom: '0.65rem' }}>
                  <span>Greedy NMS Threshold τ_nms: <strong>{tauNms.toFixed(2)}</strong></span>
                  <input
                    type="range"
                    min={0.3}
                    max={0.75}
                    step={0.05}
                    value={tauNms}
                    onChange={(e) => setTauNms(parseFloat(e.target.value))}
                  />
                </label>

                <svg
                  viewBox="0 0 360 190"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Ground truth objects and predicted candidate bounding boxes under Greedy NMS"
                >
                  {nmsDetrData.scene.preds.map((p) => {
                    const c = toCorners(p);
                    const isKept = nmsDetrData.kept.some((k) => k.id === p.id);
                    const isKilled = nmsDetrData.suppressed.some((s) => s.box.id === p.id);
                    const color = isKept ? 'var(--ok)' : isKilled ? 'var(--danger)' : 'var(--text-faint)';
                    return (
                      <g key={p.id}>
                        <rect
                          x={c.x1}
                          y={c.y1}
                          width={p.w}
                          height={p.h}
                          rx="4"
                          fill={color}
                          fillOpacity={isKept ? 0.14 : 0.05}
                          stroke={color}
                          strokeWidth={isKept ? 2 : 1.4}
                          strokeDasharray={isKilled ? '4 3' : undefined}
                        />
                        <text x={c.x1 + 4} y={c.y1 - 5} fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
                          {p.id} ({p.score.toFixed(2)}) {isKept ? '✓' : isKilled ? '✗' : ''}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div
                  className={`lab-banner ${
                    nmsDetrData.missedGt.length > 0 || (presetKey === 'duplicate' && nmsDetrData.kept.length > 1)
                      ? 'lab-banner--danger'
                      : 'lab-banner--ok'
                  }`}
                  style={{ marginTop: '0.6rem', fontSize: '0.8rem' }}
                >
                  {presetKey === 'crowd' ? (
                    nmsDetrData.missedGt.length > 0 ? (
                      <span>
                        <strong>NMS Recall Collapse!</strong> Q1 suppressed distinct pedestrian Q2 because their IoU
                        (0.56) ≥ τ_nms ({tauNms.toFixed(2)}). Raising τ_nms fixes Q2, but fails on Duplicate Anchors!
                      </span>
                    ) : (
                      <span>
                        <strong>Both Pedestrians Survived</strong> at τ_nms={tauNms.toFixed(2)}, but switching to
                        Duplicate Anchors at this high threshold will now leak duplicate boxes!
                      </span>
                    )
                  ) : nmsDetrData.kept.length > 1 ? (
                    <span>
                      <strong>Duplicate Leak!</strong> τ_nms={tauNms.toFixed(2)} is too permissive—{nmsDetrData.kept.length}{' '}
                      boxes fired for 1 person (False Positives).
                    </span>
                  ) : (
                    <span>
                      <strong>Duplicates Suppressed Cleanly:</strong> Only Q1 survived at τ_nms={tauNms.toFixed(2)}.
                    </span>
                  )}
                </div>
              </div>

              {/* Right: DETR Bipartite Hungarian Assignment */}
              <div className="panel-box">
                <div className="panel-box-title">DETR 1-to-1 Hungarian Matching (No NMS Threshold!)</div>
                <table className="state-trace-table" style={{ marginBottom: '0.7rem' }}>
                  <thead>
                    <tr>
                      <th>Query</th>
                      {nmsDetrData.scene.gts.map((gt) => (
                        <th key={gt.id}>Cost vs. {gt.label}</th>
                      ))}
                      <th>Optimal Match</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nmsDetrData.scene.preds.map((q, qi) => {
                      const assigned = nmsDetrData.assignments.get(q.id) ?? '∅';
                      const isObj = assigned !== '∅ (no-object)';
                      return (
                        <tr key={q.id}>
                          <td className="mono" style={{ fontWeight: 700 }}>{q.id} ({q.score.toFixed(2)})</td>
                          {nmsDetrData.costMatrix[qi].map((cell, gi) => (
                            <td key={gi} className="mono">
                              {cell.cost.toFixed(2)} (IoU {cell.iou.toFixed(2)})
                            </td>
                          ))}
                          <td className="mono" style={{ fontWeight: 700, color: isObj ? 'var(--ok)' : 'var(--text-muted)' }}>
                            {assigned}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem' }}>
                  <div>
                    <strong>Why DETR Solves Both Presets Simultaneously:</strong>
                    <div style={{ marginTop: 3, color: 'var(--text-secondary)' }}>
                      Hungarian matching enforces a strict <strong>1-to-1 bijection</strong> during training: in{' '}
                      <em>Crowded Pedestrians</em>, Q1 claims GT1 and Q2 claims GT2 despite IoU = 0.56; in{' '}
                      <em>Duplicate Anchors</em>, Q1 claims GT1 while Q2 and Q3 are explicitly trained to predict{' '}
                      <code>∅ (no-object)</code>—eliminating NMS completely!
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
