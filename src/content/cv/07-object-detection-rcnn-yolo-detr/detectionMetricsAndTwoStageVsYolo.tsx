import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function IouGiouCiouSvg() {
  return (
    <svg
      viewBox="0 0 800 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Visual comparison of IoU, GIoU enclosing box penalty, and CIoU center plus aspect ratio geometry"
    >
      <rect x="8" y="8" width="784" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Evolution of Box Regression Metrics: IoU → GIoU → CIoU
      </text>

      {/* Panel 1: IoU */}
      <rect x="22" y="44" width="236" height="176" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">1. Vanilla IoU</text>
      <rect x="52" y="86" width="64" height="54" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="156" y="86" width="64" height="54" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="84" y="116" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">GT</text>
      <text x="188" y="116" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">Pred</text>
      <text x="140" y="166" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Disjoint → IoU = 0
      </text>
      <text x="140" y="185" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Gradient ∂(1−IoU)/∂Pred = 0!
      </text>
      <text x="140" y="200" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Cannot pull non-overlapping boxes
      </text>

      {/* Panel 2: GIoU */}
      <rect x="282" y="44" width="236" height="176" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="400" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">2. Generalized IoU (GIoU)</text>
      <rect x="304" y="80" width="192" height="66" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" strokeDasharray="4 3" strokeWidth="1.5" />
      <rect x="312" y="86" width="64" height="54" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="424" y="86" width="64" height="54" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="400" y="116" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--purple)">|C \ U|</text>
      <text x="400" y="166" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        GIoU = IoU − |C \ U| / |C|
      </text>
      <text x="400" y="185" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Shrinks hull C toward GT (−1..1)
      </text>
      <text x="400" y="200" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Degrades to IoU when nested inside!
      </text>

      {/* Panel 3: CIoU */}
      <rect x="542" y="44" width="236" height="176" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="660" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">3. Complete IoU (CIoU)</text>
      <rect x="564" y="80" width="192" height="66" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <line x1="564" y1="146" x2="756" y2="80" stroke="var(--text-faint)" strokeWidth="1.2" strokeDasharray="2 2" />
      <rect x="580" y="86" width="82" height="54" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="650" y="92" width="86" height="44" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="621" y1="113" x2="693" y2="114" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="657" y="108" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">ρ</text>
      <text x="660" y="166" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        CIoU = IoU − ρ²/c² − αv
      </text>
      <text x="660" y="185" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Penalizes overlap + center ρ + aspect v
      </text>
      <text x="660" y="200" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Standard regression loss in YOLOv8+
      </text>
    </svg>
  );
}

function FasterRcnnVsYoloSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Two-stage Faster R-CNN with RPN and RoIAlign versus single-stage anchor-free YOLO decoupled heads"
    >
      <defs>
        <marker id="detArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Two-Stage Faster R-CNN (RPN + RoIAlign) vs. Single-Stage Anchor-Free YOLO
      </text>

      {/* Top: Faster R-CNN */}
      <rect x="24" y="44" width="752" height="82" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="38" y="63" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Two-Stage: Faster R-CNN + FPN (Ren et al., 2015 / He et al., 2017)
      </text>

      <rect x="38" y="74" width="124" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="100" y="92" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--text)">Backbone + FPN</text>
      <text x="100" y="106" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">P2..P5 pyramid</text>

      <line x1="166" y1="94" x2="196" y2="94" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#detArr)" />

      <rect x="200" y="74" width="144" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="272" y="92" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--purple)">Stage 1: RPN</text>
      <text x="272" y="106" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Top-2000 objectness RoIs</text>

      <line x1="348" y1="94" x2="378" y2="94" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#detArr)" />

      <rect x="382" y="74" width="166" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="465" y="92" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--teal)">RoIAlign (Bilinear)</text>
      <text x="465" y="106" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Float coords → 7×7 grid</text>

      <line x1="552" y1="94" x2="582" y2="94" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#detArr)" />

      <rect x="586" y="74" width="176" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="674" y="92" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--ok)">Stage 2: Per-RoI Head</text>
      <text x="674" y="106" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Class logits + Δbox (+mask)</text>

      {/* Bottom: Single-stage YOLO */}
      <rect x="24" y="138" width="752" height="84" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="38" y="157" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Single-Stage Anchor-Free: Modern YOLO (YOLOv8 / v11)
      </text>

      <rect x="38" y="168" width="150" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="113" y="186" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--text)">CSP / C2f Backbone</text>
      <text x="113" y="201" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">+ PAN-FPN (P3, P4, P5)</text>

      <line x1="192" y1="189" x2="230" y2="189" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#detArr)" />

      <rect x="234" y="168" width="246" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="357" y="186" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--teal)">Decoupled Anchor-Free Dense Heads</text>
      <text x="357" y="201" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Branch A: Class BCE · Branch B: 4×DFL distances (l,t,r,b)</text>

      <line x1="484" y1="189" x2="522" y2="189" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#detArr)" />

      <rect x="526" y="168" width="236" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="644" y="186" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--ok)">One-Shot Grid Decode (2–4 ms)</text>
      <text x="644" y="201" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Task-Aligned Assigner · Single TensorRT pass</text>
    </svg>
  );
}

export const detectionMetricsAndTwoStageVsYoloTopic: Topic = {
  id: 'detection-metrics-and-two-stage-vs-yolo',
  number: '7.1',
  title: 'Detection Losses, mAP Evaluation, Faster R-CNN & YOLO',
  summary:
    'Bounding-box losses (IoU, GIoU, CIoU), Precision–Recall & COCO mAP@0.5:0.95 evaluation, and two-stage Faster R-CNN (RPN + RoIAlign) vs. single-stage anchor-free YOLO heads.',
  status: 'ready',
  sections: [
    {
      id: 'iou-giou-ciou-map',
      number: '7.1.1',
      title: 'Precision–Recall, IoU / GIoU / CIoU & mAP@0.5:0.95 Evaluation',
      depth: 'concept',
      summary:
        'Why classification accuracy fails for object detection, how Precision–Recall and COCO mAP@0.5:0.95 evaluate ranked boxes, and why GIoU/CIoU replaced raw IoU and L1 losses.',
      prerequisites: ['Basic precision, recall, and 2D rectangle coordinates'],
      terms: ['IoU', 'GIoU', 'CIoU', 'Precision–Recall Curve', 'Average Precision (AP)', 'mAP@0.5:0.95'],
      slides: [
        {
          id: 'det-metrics-vocab',
          title: 'How Do We Score Predicted Bounding Boxes? Vocabulary Primer',
          subtitle: 'Stage 1 · Jointly grading what is inside the box and how tightly it fits',
          tag: 'Concept · Section 7.1.1',
          fragments: 2,
          takeaway:
            'Object detection pairs confidence-ranked Precision–Recall curves with IoU overlap thresholds, summarized across strictness levels by COCO mAP@0.5:0.95.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Intersection over Union (IoU)</div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Measures overlap between predicted box <MathFormula tex="B_p" /> and ground-truth box{' '}
                    <MathFormula tex="B_{gt}" />:
                  </p>
                  <MathFormula tex="\text{IoU}(B_p, B_{gt}) = \frac{|B_p \cap B_{gt}|}{|B_p \cup B_{gt}|} \in [0, 1]" display />
                  <p style={{ fontSize: '0.79rem', margin: 0, color: 'var(--text-muted)' }}>
                    A detection counts as a <strong>True Positive (TP)</strong> only if class matches AND{' '}
                    <MathFormula tex="\text{IoU} \ge \tau" /> (and at most 1 prediction claims each GT!).
                  </p>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title">Precision, Recall &amp; Average Precision (AP)</div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Sort predictions by descending confidence score:
                    <br />
                    • <MathFormula tex="\text{Precision} = \frac{TP}{TP + FP}" /> (how pure are my fired boxes?)
                    <br />
                    • <MathFormula tex="\text{Recall} = \frac{TP}{TP + FN}" /> (what fraction of real objects did I find?)
                    <br />
                    <strong>AP</strong> is the area under the monotonic interpolated Precision–Recall curve!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">COCO mAP@0.5:0.95 vs. PASCAL mAP@0.5</div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <code>AP@0.5</code> accepts sloppy boxes covering only half the object.{' '}
                    <strong>COCO mAP</strong> averages AP across all object classes <em>and</em> across 10 IoU
                    thresholds <MathFormula tex="\tau \in \{0.50, 0.55, \dots, 0.95\}" />—heavily rewarding tight,
                    pixel-accurate localization!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why L1/L2 Coordinate Regression Needed GIoU &amp; CIoU
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Two boxes with identical <MathFormula tex="\|b_p - b_{gt}\|_1" /> error can have wildly different IoU
                    depending on box size! Training directly on <MathFormula tex="1 - \text{GIoU}" /> or{' '}
                    <MathFormula tex="1 - \text{CIoU}" /> is scale-invariant and aligns loss with the evaluation metric.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an important rule in AP scoring: <strong>duplicate predictions on the same ground-truth object
                count as False Positives</strong>! If a detector outputs two overlapping boxes around one car and both
                have <MathFormula tex="\text{IoU}=0.85" />, the higher-confidence box is matched as 1 TP, and the second
                box is penalized as an FP—pushing precision down. That is why duplicate suppression (NMS or DETR 1-to-1
                matching) directly governs mAP.
              </p>
            </>
          ),
          terms: ['IoU', 'Precision–Recall Curve', 'Average Precision (AP)', 'mAP@0.5:0.95'],
        },
        {
          id: 'iou-giou-ciou-diagram',
          title: 'Visualizing Box Losses: IoU vs. GIoU vs. CIoU',
          subtitle: 'Stage 2 · Guided walkthrough of disjoint gradients, enclosing hulls, and center-aspect penalties',
          tag: 'Mechanism · Section 7.1.1',
          fragments: 0,
          takeaway:
            'GIoU adds a non-zero gradient for disjoint boxes via the smallest enclosing hull C, while CIoU adds center distance ρ²/c² and aspect consistency v.',
          visual: <IouGiouCiouSvg />,
          notes: (
            <>
              <p>
                Walk across the three panels. On the left, when GT and Pred do not touch, <MathFormula tex="\text{IoU} = 0" />{' '}
                whether the boxes are <MathFormula tex="2\text{ px}" /> apart or <MathFormula tex="500\text{ px}" />{' '}
                apart—so <MathFormula tex="1 - \text{IoU} = 1" /> everywhere has zero derivative!
              </p>
              <p>
                In the middle, <strong>GIoU</strong> draws the dashed smallest enclosing rectangle <MathFormula tex="C" />{' '}
                wrapping both boxes and subtracts the empty slack ratio <MathFormula tex="|C \setminus U| / |C|" />. Even
                when disjoint, moving Pred toward GT shrinks <MathFormula tex="|C|" />, producing clean gradients.
                However, notice GIoU’s blind spot: if Pred sits strictly <em>inside</em> GT, then{' '}
                <MathFormula tex="C = \text{GT}" />, <MathFormula tex="|C \setminus U| = 0" />, and GIoU collapses back
                to plain IoU! On the right, <strong>CIoU</strong> adds normalized center distance{' '}
                <MathFormula tex="\rho^2 / c^2" /> and aspect-ratio penalty <MathFormula tex="\alpha v" />, converging
                faster even for concentric or skinny boxes.
              </p>
            </>
          ),
          terms: ['GIoU', 'CIoU'],
        },
        {
          id: 'map-and-giou-worked-example',
          title: 'Worked Example: Hand-Computing GIoU and AP@0.5 from 5 Detections',
          subtitle: 'Stage 3 · Exact step-by-step arithmetic for box overlap and ranked Precision–Recall',
          tag: 'Mechanism · Section 7.1.1',
          fragments: 2,
          takeaway:
            'Computing AP@0.5 sorts detections by confidence, accumulates TP/FP running precision, and integrates the right-envelope monotonic precision envelope.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Part A: Disjoint Box GIoU Calculation</div>
                <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  GT = <MathFormula tex="[0, 0, 2, 2]" /> (area 4), Pred = <MathFormula tex="[4, 0, 6, 2]" /> (area 4).
                  <br />• Intersection = 0, Union <MathFormula tex="U = 4 + 4 = 8" />, <MathFormula tex="\text{IoU} = 0" />.
                  <br />• Enclosing hull <MathFormula tex="C = [0, 0, 6, 2]" />, area <MathFormula tex="|C| = 12" />.
                  <br />• <MathFormula tex="\text{GIoU} = 0 - \frac{12 - 8}{12} = -\frac{1}{3} \approx -0.333" /> (loss ={' '}
                  <MathFormula tex="1.333" />).
                </p>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Part B: Ranked Precision–Recall Table (3 Ground-Truth Cars in Image)</div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Rank / Det</th>
                        <th>Conf</th>
                        <th>IoU ≥ 0.5?</th>
                        <th>Cum TP / FP</th>
                        <th>Precision</th>
                        <th>Recall</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">1. Det A</td>
                        <td className="mono">0.95</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>TP (0.82)</td>
                        <td className="mono">1 / 0</td>
                        <td className="mono">1/1 = 1.00</td>
                        <td className="mono">1/3 = 0.33</td>
                      </tr>
                      <tr>
                        <td className="mono">2. Det B</td>
                        <td className="mono">0.88</td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>FP (0.31)</td>
                        <td className="mono">1 / 1</td>
                        <td className="mono">1/2 = 0.50</td>
                        <td className="mono">1/3 = 0.33</td>
                      </tr>
                      <tr>
                        <td className="mono">3. Det C</td>
                        <td className="mono">0.76</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>TP (0.71)</td>
                        <td className="mono">2 / 1</td>
                        <td className="mono">2/3 = 0.67</td>
                        <td className="mono">2/3 = 0.67</td>
                      </tr>
                      <tr>
                        <td className="mono">4. Det D</td>
                        <td className="mono">0.61</td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>FP (dup!)</td>
                        <td className="mono">2 / 2</td>
                        <td className="mono">2/4 = 0.50</td>
                        <td className="mono">2/3 = 0.67</td>
                      </tr>
                      <tr>
                        <td className="mono">5. Det E</td>
                        <td className="mono">0.42</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>TP (0.55)</td>
                        <td className="mono">3 / 2</td>
                        <td className="mono">3/5 = 0.60</td>
                        <td className="mono">3/3 = 1.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>Continuous Interpolated AP@0.5:</strong> Smoothing precision monotonically from the right
                    (max precision at recall <MathFormula tex="\ge r" />):{' '}
                    <MathFormula tex="r \in [0, 1/3] \to 1.00" />;{' '}
                    <MathFormula tex="r \in (1/3, 2/3] \to 0.67" />;{' '}
                    <MathFormula tex="r \in (2/3, 1.0] \to 0.60" />. Area ={' '}
                    <MathFormula tex="\frac{1}{3}(1.00 + 0.67 + 0.60) = 0.756" /> (<strong>75.6% AP@0.5</strong>)!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how Det D (a duplicate box on a GT car already matched by Det A or Det C) hurts precision from{' '}
              <MathFormula tex="0.67" /> down to <MathFormula tex="0.50" />—luckily Det E at{' '}
              <MathFormula tex="0.60" /> rescues the right-envelope slightly, otherwise AP would drop even lower! Note also
              that COCO uses 101-point interpolation (<MathFormula tex="r \in \{0, 0.01, \dots, 1.0\}" />), matching
              this exact monotonic envelope rule.
            </p>
          ),
        },
        {
          id: 'giou-ciou-derivation',
          title: 'Formal Equations: IoU, GIoU, DIoU & CIoU Losses',
          subtitle: 'Stage 4 · Exact geometric penalties and variable definitions',
          tag: 'Mechanism · Section 7.1.1',
          fragments: 0,
          takeaway:
            'CIoU unifies overlap area, normalized Euclidean center distance, and aspect-ratio consistency into a single smooth differentiable loss.',
          visual: (
            <Derivation
              title="Bounding Box Regression Loss Hierarchy"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Generalized IoU (Rezatofighi et al., CVPR 2019)',
                  tex: String.raw`\mathcal{L}_{\text{GIoU}} = 1 - \left(\text{IoU} - \frac{|C \setminus (B_p \cup B_{gt})|}{|C|}\right), \qquad \text{GIoU} \in [-1, 1]`,
                  note: 'C is the smallest axis-aligned rectangle enclosing both B_p and B_gt. As boxes drift infinitely far apart, |B_p ∪ B_gt|/|C| → 0 so GIoU → −1.',
                },
                {
                  label: 'Distance IoU (Zheng et al., AAAI 2020)',
                  tex: String.raw`\mathcal{L}_{\text{DIoU}} = 1 - \left(\text{IoU} - \frac{\rho^2(\mathbf{b}_p, \mathbf{b}_{gt})}{c^2}\right)`,
                  note: 'ρ(b_p, b_gt) is Euclidean distance between box centers; c is the diagonal length of enclosing box C (scale normalization).',
                },
                {
                  label: 'Complete IoU (CIoU — aspect ratio term v)',
                  tex: String.raw`\mathcal{L}_{\text{CIoU}} = 1 - \left(\text{IoU} - \frac{\rho^2}{c^2} - \alpha v\right), \quad v = \frac{4}{\pi^2}\left(\arctan\frac{w_{gt}}{h_{gt}} - \arctan\frac{w_p}{h_p}\right)^2`,
                  note: 'α = v / ((1 − IoU) + v) gives overlap higher priority when boxes barely touch, then refines aspect ratio once IoU grows.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In modern YOLO models (YOLOv8/v11), <code>CIoU</code> is paired with <strong>Distribution Focal Loss (DFL)</strong>:
              instead of predicting a single crisp scalar for each box side <MathFormula tex="(l, t, r, b)" />, the head
              predicts a discrete probability distribution over 16 bins—allowing the model to express boundary uncertainty
              (e.g., blurry motion edges) while optimizing CIoU on the expected box!
            </p>
          ),
          references: [
            {
              label: 'Generalized Intersection over Union: A Metric and A Loss for Bounding Box Regression',
              authors: 'Rezatofighi et al.',
              venue: 'CVPR',
              year: 2019,
            },
            {
              label: 'Distance-IoU Loss: Faster and Better Learning for Bounding Box Regression',
              authors: 'Zheng et al.',
              venue: 'AAAI',
              year: 2020,
            },
          ],
        },
        {
          id: 'det-metrics-check',
          title: 'Retrieval Check: mAP@0.5:0.95 & Disjoint IoU Loss',
          subtitle: 'Diagnose localization strictness and GIoU gradient behavior',
          tag: 'Check · Section 7.1.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A warehouse pallet detector achieves 89% AP@0.5 on validation images, yet its COCO mAP@0.5:0.95 is only 41%. Meanwhile, during training on tiny screws, predicted anchors frequently start disjoint from ground truth."
              prompt="Which diagnosis and fix address BOTH issues accurately?"
              options={[
                {
                  id: 'a',
                  label: 'High AP@0.5 with low mAP@0.5:0.95 means too many false-positive classes; raise confidence threshold',
                  detail: 'Confidence thresholding drops recall across all IoU thresholds, not just high IoU',
                },
                {
                  id: 'b',
                  label: 'Boxes find the right objects (IoU ≥ 0.5) but have loose boundaries (failing IoU ≥ 0.75..0.95); train with CIoU/GIoU loss instead of plain IoU so disjoint small boxes still receive gradients',
                  detail: 'Directly targets tight box alignment and fixes zero-gradient disjoint failures',
                },
                {
                  id: 'c',
                  label: 'Switch from CIoU to vanilla 1 − IoU loss because IoU is always smoother than CIoU',
                  detail: '1 − IoU has zero gradient whenever boxes do not intersect',
                },
                {
                  id: 'd',
                  label: 'mAP@0.5:0.95 averages across confidence thresholds 0.5 to 0.95, so lower the NMS threshold',
                  detail: '0.5:0.95 refers to IoU overlap thresholds, not confidence thresholds',
                },
              ]}
              correctId="b"
              explanation="AP@0.5 only requires 50% overlap, whereas COCO mAP@0.5:0.95 averages up to IoU=0.95—demanding pixel-tight edges. Using CIoU (plus DFL/L1) gives non-zero center and enclosing-hull gradients on disjoint small screws while tightening aspect ratio and edge accuracy."
            />
          ),
          notes: (
            <p>
              Whenever you see a huge gap between <code>AP@0.5</code> and <code>AP@0.75</code>, look at localization
              precision (feature stride, RoIAlign vs. coarse stride, or box regression loss) rather than classification!
            </p>
          ),
        },
      ],
    },
    {
      id: 'faster-rcnn-vs-yolo',
      number: '7.1.2',
      title: 'Two-Stage Faster R-CNN (RPN + RoIAlign) vs. Anchor-Free YOLO Heads',
      depth: 'mechanism',
      summary:
        'Compare proposal-then-refine Faster R-CNN against single-stage anchor-free YOLO, work through RoIPool quantization error vs. RoIAlign bilinear sampling by hand, and review speed-accuracy trade-offs.',
      prerequisites: ['Section 7.1.1 (IoU/mAP)', 'Feature Pyramid Networks (FPN)'],
      terms: ['Faster R-CNN', 'RPN', 'RoIPool', 'RoIAlign', 'Anchor-Free', 'Decoupled Head', 'DFL'],
      slides: [
        {
          id: 'rcnn-yolo-vocab',
          title: 'Two-Stage Proposals vs. Single-Stage Dense Grids: Vocabulary Primer',
          subtitle: 'Stage 1 · How detectors decide where to look before classifying',
          tag: 'Mechanism · Section 7.1.2',
          fragments: 2,
          takeaway:
            'Faster R-CNN filters candidate regions first via RPN and crops exact features via RoIAlign; modern YOLO predicts class and box edges directly at every pyramid cell without anchors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">RPN (Region Proposal Network)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Slides a small <MathFormula tex="3\times 3" /> head over FPN feature maps to score class-agnostic{' '}
                    <em>objectness</em> (“is something here?”) and coarse box deltas, keeping the top ~1,000–2,000
                    candidate Regions of Interest (RoIs).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">RoIAlign vs. RoIPool (Mask R-CNN, 2017)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>RoIPool</strong> rounds floating-point box coordinates to integer feature-map cells (causing
                    up to 16 px shift!). <strong>RoIAlign</strong> keeps exact float coordinates and bilinearly samples
                    4 sub-points per bin—essential for small objects and pixel masks.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Anchor Boxes vs. Anchor-Free (Center/Edge)</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Older detectors (`YOLOv3`, `RetinaNet`) tiled 3–9 hand-tuned anchor aspect ratios per pixel. Modern{' '}
                      <strong>anchor-free</strong> heads (`FCOS`, `YOLOv8/v11`) simply predict distances{' '}
                      <MathFormula tex="(l, t, r, b)" /> from each grid cell center directly to the four box edges!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Decoupled Head + Task-Aligned Assigner</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Classification wants translation invariance; box regression wants translation sensitivity.{' '}
                      <strong>Decoupled heads</strong> split cls and box into separate conv towers, while{' '}
                      <strong>Task-Aligned Assignment</strong> selects positive cells scoring high on <em>both</em>{' '}
                      class confidence and IoU.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', background: 'var(--teal-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    FPN Scale Assignment (P3 / P4 / P5)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Small objects (<MathFormula tex="&lt; 32^2\text{ px}" />) assign to high-res{' '}
                    <MathFormula tex="P_3" /> (stride 8), medium objects to <MathFormula tex="P_4" /> (stride 16), and
                    large objects to <MathFormula tex="P_5" /> (stride 32).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>anchor-free decoupled YOLO</strong> superseded anchor-based YOLOv3/v5 in production:
                no K-means clustering of anchor priors when switching to a custom dataset (like thin vertical utility
                poles or wide license plates), fewer hyperparameters, and cleaner export to ONNX/TensorRT!
              </p>
            </>
          ),
          terms: ['Faster R-CNN', 'RPN', 'RoIPool', 'RoIAlign', 'Anchor-Free', 'Decoupled Head'],
        },
        {
          id: 'faster-rcnn-vs-yolo-diagram',
          title: 'Architecture Comparison: Faster R-CNN vs. Anchor-Free YOLO',
          subtitle: 'Stage 2 · Guided walkthrough of RoI cropping latency vs. single-shot TensorRT graphs',
          tag: 'Mechanism · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Faster R-CNN runs a per-proposal second stage (1000× RoI crops + MLPs) that hurts latency predictability, whereas YOLO executes one static tensor graph in 2–4 ms.',
          visual: <FasterRcnnVsYoloSvg />,
          notes: (
            <>
              <p>
                Compare the two dataflows. In <strong>Faster R-CNN</strong> (top), the backbone + FPN runs once, then the
                RPN generates ~1,000–2,000 candidate boxes. Dynamic data-dependent NMS trims proposals before{' '}
                <strong>RoIAlign</strong> slices 1,000 separate <MathFormula tex="7\times 7" /> feature crops and runs
                two 1024-dim FC layers <em>1,000 times per image</em>! That dynamic RPN-to-RoI loop makes TensorRT/ONNX
                export and batching clunky.
              </p>
              <p>
                In <strong>modern YOLO</strong> (bottom), there is no proposal crop loop: the PAN-FPN outputs three
                dense grids (<MathFormula tex="80\times 80, 40\times 40, 20\times 20" /> at <MathFormula tex="640\text{ px}" />)
                and two tiny decoupled conv towers predict class probabilities + 4-edge <code>DFL</code> box
                distributions at every cell in a single static forward pass!
              </p>
            </>
          ),
        },
        {
          id: 'roialign-worked-example',
          title: 'Worked Example: Why RoIPool Quantization Breaks Small Boxes (vs. RoIAlign)',
          subtitle: 'Stage 3 · Exact coordinate calculation on a stride-16 feature map',
          tag: 'Internals · Section 7.1.2',
          fragments: 1,
          takeaway:
            'Two integer roundings inside RoIPool shift a 32×32 px pedestrian crop by up to half a stride (8–16 input pixels), whereas RoIAlign preserves exact sub-pixel alignment.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">RoI Box on 640×640 Image → Stride-16 Feature Map (40×40)</div>
                <p style={{ fontSize: '0.83rem', margin: '0 0 0.5rem', color: 'var(--text-secondary)' }}>
                  Suppose a small object box is <MathFormula tex="[x_1=145,\, y_1=145,\, x_2=227,\, y_2=227]" /> (size{' '}
                  <MathFormula tex="82\times 82\text{ px}" />), pooled into a <MathFormula tex="2\times 2" /> output grid:
                </p>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th>RoIPool (2× Integer Rounding)</th>
                      <th>RoIAlign (Zero Rounding + Bilinear)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">1. Map to Stride-16</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>
                        145/16 = 9.06 → round(9); 227/16 = 14.19 → round(14)
                      </td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>
                        Exact floats: [9.0625, 14.1875] (span 5.125)
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">2. Divide into 2×2 Bins</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>
                        Width 14−9 = 5 → floor(5/2) = 2 cells/bin (loses 1 cell!)
                      </td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>
                        Exact bin width 5.125 / 2 = 2.5625 cells/bin
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">3. Input-Image Drift</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>
                        Loses ~19 px right/bottom border (23% of the object!)
                      </td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>
                        0 px misalignment; samples 4 sub-points bilinearly
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>Why It Matters:</strong> On COCO, swapping RoIPool for RoIAlign immediately boosted Mask R-CNN
                    mask AP by <strong>+3.0 to +4.0 AP</strong>—and on small objects (<MathFormula tex="\text{AP}_S" />),
                    eliminating integer stride quantization prevents tiny targets from collapsing to a 1×1 feature bin!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how devastating that double quantization is: first snapping the outer RoI coordinates to integer
              stride-16 cells drops <MathFormula tex="0.0625 + 0.1875" /> cells, and then integer-dividing{' '}
              <MathFormula tex="5 / 2 = 2" /> drops an entire <MathFormula tex="16\text{ px}" /> strip! In RoIAlign,
              every bin samples 4 regular floating-point locations (at <MathFormula tex="1/4" /> and{' '}
              <MathFormula tex="3/4" /> bin offsets) using exact bilinear interpolation from the 4 surrounding feature
              grid cells and averages them.
            </p>
          ),
        },
        {
          id: 'detector-speed-accuracy-tradeoff',
          title: 'Production Comparison: Latency vs. Accuracy Across Detector Families',
          subtitle: 'Stage 4 · Choosing between YOLO, Faster R-CNN, and DETR variants on T4/L4 GPUs',
          tag: 'Internals · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Anchor-free YOLO and RT-DETR dominate real-time edge/GPU throughput (<5 ms FP16), while Faster R-CNN remains useful for multi-head RoI attribute extraction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="COCO val2017 mAP@0.5:0.95 (%) — Single-Scale 640px/800px Reference Detectors"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Faster R-CNN R50-FPN (~46 ms)', sublabel: 'Two-stage anchor + RoIAlign', value: 40.2, displayValue: '40.2 mAP', tone: 'purple' },
                  { label: 'YOLOv8-S (1.5 ms TRT FP16)', sublabel: 'Anchor-free decoupled + DFL', value: 44.9, displayValue: '44.9 mAP', tone: 'teal' },
                  { label: 'YOLOv8-L (4.2 ms TRT FP16)', sublabel: 'High-capacity single-stage', value: 52.9, displayValue: '52.9 mAP', tone: 'ok' },
                  { label: 'YOLO11-L (3.8 ms TRT FP16)', sublabel: 'C3k2 + C2PSA spatial attention', value: 53.4, displayValue: '53.4 mAP', tone: 'ok' },
                  { label: 'RT-DETR-L (4.6 ms TRT FP16)', sublabel: 'Hybrid encoder + Hungarian (NMS-free)', value: 53.0, displayValue: '53.0 mAP', tone: 'accent' },
                ]}
                footnote="Illustrative COCO val2017 mAP and TensorRT FP16 batch-1 T4/L4 latency regimes; exact ms depends on NMS top-k and GPU SKU."
              />

              <Callout kind="production" title="Production Rule: Why Small-Object Detection Needs SAHI or P2 Stride-4 Heads">
                Standard 640×640 YOLO starts at <MathFormula tex="P_3" /> (stride 8 = 80×80 grid). A{' '}
                <MathFormula tex="10\times 10\text{ px}" /> defect in a 4K drone photo shrinks to{' '}
                <MathFormula tex="1.5\times 1.5\text{ px}" /> after resizing to 640—falling below a single{' '}
                <MathFormula tex="P_3" /> stride-8 cell! Fix: add a <MathFormula tex="P_2" /> stride-4 head (higher VRAM)
                or run tiled inference (<strong>SAHI</strong>: Slicing Aided Hyper Inference) with overlapping crops.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Do not try to force a 640px global resize on 4K aerial or PCB inspection images. Either slice into
              overlapping <MathFormula tex="640\times 640" /> batches (SAHI) or train a high-resolution{' '}
              <MathFormula tex="P_2" /> model directly—that single choice routinely yields +15–25 mAP on small objects.
            </p>
          ),
          references: [
            {
              label: 'Faster R-CNN: Towards Real-Time Object Detection with Region Proposal Networks',
              authors: 'Ren et al.',
              venue: 'NeurIPS',
              year: 2015,
            },
            {
              label: 'Mask R-CNN (RoIAlign)',
              authors: 'He et al.',
              venue: 'ICCV',
              year: 2017,
            },
          ],
        },
        {
          id: 'rcnn-yolo-check',
          title: 'Retrieval Check: RoIAlign & FPN Scale Selection',
          subtitle: 'Verify quantization effects and multi-scale feature mapping',
          tag: 'Check · Section 7.1.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You are detecting 24×24 pixel traffic signs inside 1280×1280 dashcam frames. You notice that pooling proposals from P5 (stride 32) using RoIPool causes frequent missed detections and misaligned masks."
              prompt="Which two changes directly resolve this?"
              options={[
                {
                  id: 'a',
                  label: 'Use larger 9×9 anchors on P5 and switch from RoIAlign back to RoIPool',
                  detail: 'P5 stride 32 shrinks a 24px sign to 0.75×0.75 feature cells',
                },
                {
                  id: 'b',
                  label: 'Remove FPN completely and predict only from the final 1/64 stage',
                  detail: 'Further loses spatial resolution for small objects',
                },
                {
                  id: 'c',
                  label: 'Route small proposals to high-resolution P3/P2 (stride 8 or 4) and replace RoIPool with bilinear RoIAlign',
                  detail: 'Preserves 3×3 to 6×6 feature resolution and eliminates integer stride rounding',
                },
                {
                  id: 'd',
                  label: 'Merge classification and box regression into one shared linear layer without decoupling',
                  detail: 'Coupled heads worsen localization vs. classification conflict',
                },
              ]}
              correctId="c"
              explanation="At P5 (stride 32), a 24×24 px sign covers less than a single feature pixel (0.75×0.75), and RoIPool's integer rounding shifts it further. FPN routes small objects to P2/P3 (stride 4/8), giving 3×3–6×6 feature cells, and RoIAlign samples exact floating-point coordinates bilinearly."
            />
          ),
          notes: (
            <p>
              Small-object failure is almost always a <strong>stride mismatch</strong> combined with coarse pooling or
              aggressive downsampling at the input stem.
            </p>
          ),
        },
      ],
    },
  ],
};
