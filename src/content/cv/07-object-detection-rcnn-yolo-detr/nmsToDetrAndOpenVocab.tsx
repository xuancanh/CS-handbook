import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { IouNmsDetrMatchingLab } from './labs/IouNmsDetrMatchingLab';

function NmsCrowdingFailureSvg() {
  return (
    <svg
      viewBox="0 0 800 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Greedy NMS dilemma between deleting crowded overlapping pedestrians and leaking duplicate predictions"
    >
      <rect x="8" y="8" width="784" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        The Greedy NMS Threshold Trap: Crowded Recall Collapse vs. Duplicate False Positives
      </text>

      {/* Left: Crowded people */}
      <rect x="24" y="44" width="366" height="164" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="64" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        1. Crowded Scene (True IoU = 0.56, τ_nms = 0.50)
      </text>
      <rect x="64" y="78" width="68" height="114" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="98" y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">P1 (0.92) ✓</text>
      <rect x="84" y="82" width="68" height="114" rx="4" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
      <text x="160" y="98" fontSize="8.2" fontWeight="700" fill="var(--danger)">P2 (0.78) ✗ KILLED!</text>

      <rect x="204" y="114" width="172" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="214" y="134" fontSize="8.0" fontWeight="700" fill="var(--text)">Why P2 Vanished:</text>
      <text x="214" y="151" fontSize="7.8" fill="var(--text-secondary)">IoU(P1, P2) = 0.56 ≥ 0.50</text>
      <text x="214" y="167" fontSize="7.8" fill="var(--danger)">Greedy NMS assumes 2 boxes</text>
      <text x="214" y="180" fontSize="7.8" fill="var(--danger)">with IoU ≥ 0.50 = 1 object!</text>

      {/* Right: Soft-NMS & Raising Tau */}
      <rect x="410" y="44" width="366" height="164" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="593" y="64" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        2. Raising τ_nms = 0.70 or Soft-NMS Trade-Off
      </text>
      <rect x="442" y="82" width="76" height="108" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <rect x="452" y="86" width="74" height="104" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="480" y="136" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--warn)">Dup leaks!</text>

      <rect x="546" y="82" width="214" height="110" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="558" y="102" fontSize="8.1" fontWeight="700" fill="var(--text)">No Single τ_nms Works:</text>
      <text x="558" y="120" fontSize="7.7" fill="var(--text-secondary)">• Raise τ → duplicates become FPs</text>
      <text x="558" y="136" fontSize="7.7" fill="var(--text-secondary)">• Lower τ → crowded recall drops</text>
      <text x="558" y="154" fontSize="7.7" fill="var(--teal)">• Soft-NMS: s ← s·exp(−IoU²/σ)</text>
      <text x="558" y="170" fontSize="7.7" fill="var(--teal)">  decays score instead of hard-0,</text>
      <text x="558" y="183" fontSize="7.7" fill="var(--text-muted)">  still serial O(N²) CPU/GPU post-op!</text>
    </svg>
  );
}

function DetrArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="DETR set prediction architecture with Transformer encoder-decoder, N object queries, and bipartite Hungarian matching"
    >
      <defs>
        <marker id="detrArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        DETR Direct Set Prediction (Carion et al., ECCV 2020): Eliminating Anchors &amp; NMS
      </text>

      {/* Backbone + Encoder */}
      <rect x="24" y="54" width="136" height="142" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="92" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">Backbone +</text>
      <text x="92" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">2D Pos Enc</text>
      <text x="92" y="128" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">H/32 × W/32</text>
      <text x="92" y="146" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Flattened into</text>
      <text x="92" y="160" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">image tokens</text>

      <line x1="164" y1="125" x2="192" y2="125" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#detrArr)" />

      <rect x="196" y="54" width="132" height="142" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="262" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">Transformer</text>
      <text x="262" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">Encoder</text>
      <text x="262" y="128" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Global self-attn</text>
      <text x="262" y="145" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">(or Deformable</text>
      <text x="262" y="159" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">K=4 sparse keys)</text>

      <line x1="332" y1="125" x2="362" y2="125" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#detrArr)" />

      {/* Decoder + Queries */}
      <rect x="366" y="46" width="184" height="162" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="458" y="66" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--purple)">Transformer Decoder</text>
      <rect x="382" y="76" width="152" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="458" y="92" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--purple)">N = 100 Object Queries</text>
      <text x="458" y="105" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Self-attn stops duplicates!</text>

      <rect x="382" y="122" width="152" height="72" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="458" y="140" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--text)">Cross-Attn to Image</text>
      <text x="458" y="157" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">→ (class_k, box_k)</text>
      <text x="458" y="174" textAnchor="middle" fontSize="7.5" fill="var(--ok)">Parallel set output (no NMS!)</text>

      <line x1="554" y1="125" x2="582" y2="125" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#detrArr)" />

      {/* Hungarian Matching */}
      <rect x="586" y="54" width="190" height="142" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="681" y="76" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--ok)">Bipartite Hungarian Match</text>
      <text x="681" y="98" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">Q₁ ↔ GT Person 1</text>
      <text x="681" y="116" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">Q₂ ↔ GT Bike 2</text>
      <text x="681" y="136" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Q₃..Q₁₀₀ ↔ ∅ (no-obj)</text>
      <text x="681" y="164" textAnchor="middle" fontSize="7.5" fill="var(--ok)">Training-only 1-to-1 loss:</text>
      <text x="681" y="178" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Inference outputs raw set!</text>
    </svg>
  );
}

export const nmsToDetrAndOpenVocabTopic: Topic = {
  id: 'nms-to-detr-and-open-vocab',
  number: '7.2',
  title: 'NMS Crowding Failures, DETR Set Prediction & Grounding DINO',
  summary:
    'Why Greedy NMS collapses in dense crowds and creates GPU tail latency, how DETR bipartite Hungarian matching eliminates anchors & NMS, and open-vocabulary Grounding DINO.',
  status: 'ready',
  sections: [
    {
      id: 'nms-and-crowding-failures',
      number: '7.2.1',
      title: 'Non-Maximum Suppression (NMS) & Crowding Failure Modes',
      depth: 'mechanism',
      summary:
        'Step through Greedy NMS, see why overlapping objects trigger recall collapse, compare Soft-NMS and YOLOv10 dual-assignment NMS-free heads, and diagnose NMS tail latency.',
      prerequisites: ['Section 7.1 (Dense predictions & IoU)'],
      terms: ['Non-Maximum Suppression (NMS)', 'Soft-NMS', 'Class-Agnostic NMS', 'Dual Label Assignment'],
      slides: [
        {
          id: 'nms-vocab-primer',
          title: 'Why Dense Detectors Need Deduplication: NMS Vocabulary Primer',
          subtitle: 'Stage 1 · Turning thousands of overlapping grid votes into clean boxes—and the hidden cost',
          tag: 'Mechanism · Section 7.2.1',
          fragments: 1,
          takeaway:
            'One-to-many label assignment makes 5–15 nearby grid cells fire on every object, forcing a brittle post-processing Greedy NMS step that fails in dense crowds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Greedy NMS Algorithm</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    1. Filter boxes below confidence <MathFormula tex="\tau_{\text{conf}}" />.
                    <br />
                    2. Sort remaining boxes by descending score.
                    <br />
                    3. Pop the top box <MathFormula tex="B^*" />, emit it, and <strong>delete</strong> every lower box
                    with <MathFormula tex="\text{IoU}(B^*, B_j) \ge \tau_{\text{nms}}" /> (typically 0.45–0.65).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Class-Aware vs. Class-Agnostic NMS</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Class-Aware:</strong> Runs NMS separately per class (a person riding a bicycle can overlap
                    at IoU=0.80 without suppressing each other), at <MathFormula tex="C\times" /> cost.
                    <br />
                    <strong>Class-Agnostic:</strong> Faster single pass, but deletes valid overlapping different-class
                    objects!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Crowding Recall Collapse
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In crowded scenes (pedestrians, shelves, pallets), two genuinely distinct objects routinely share{' '}
                      <MathFormula tex="\text{IoU} > 0.50" />. Greedy NMS silently deletes the occluded person behind!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', background: 'var(--teal-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Soft-NMS &amp; Dual-Assignment (YOLOv10)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Soft-NMS</strong> multiplies overlapping scores by <MathFormula tex="e^{-\text{IoU}^2/\sigma}" />{' '}
                      instead of zeroing them. <strong>YOLOv10</strong> (2024) trains both a one-to-many head and a
                      one-to-one head, dropping NMS at inference completely!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think about why YOLO/Faster R-CNN need NMS in the first place: during training, multiple grid cells around
              an object center receive positive gradients (<em>one-to-many</em> supervision) because it makes feature
              learning richer and faster. The price you pay at inference is cleaning up those redundant positive votes
              with a heuristic threshold <MathFormula tex="\tau_{\text{nms}}" />.
            </p>
          ),
          terms: ['Non-Maximum Suppression (NMS)', 'Soft-NMS', 'Class-Agnostic NMS', 'Dual Label Assignment'],
        },
        {
          id: 'nms-crowding-diagram',
          title: 'Visualizing the NMS Threshold Dilemma',
          subtitle: 'Stage 2 · Why no fixed IoU cutoff separates crowded targets from duplicate anchors',
          tag: 'Mechanism · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Greedy NMS treats IoU ≥ τ_nms as identical to “same physical object”—an assumption that breaks whenever two real objects overlap heavily.',
          visual: <NmsCrowdingFailureSvg />,
          notes: (
            <p>
              Look closely at both sides of the trade-off. If you calibrate <MathFormula tex="\tau_{\text{nms}} = 0.45" />{' '}
              to keep precision clean against duplicate anchor firings, any pedestrian walking half-behind another
              pedestrian (<MathFormula tex="\text{IoU}=0.56" />) disappears immediately. If you raise{' '}
              <MathFormula tex="\tau_{\text{nms}} = 0.70" /> to save the second pedestrian, double-boxed detections leak
              through and tank precision!
            </p>
          ),
        },
        {
          id: 'nms-state-trace',
          title: 'Step-by-Step Trace: Greedy NMS on 5 Candidate Boxes',
          subtitle: 'Stage 3 · Exact sorting, suppression loop, and crowding casualty (τ_nms = 0.50)',
          tag: 'Mechanism · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Because Greedy NMS discards suppressed boxes irreversibly in score order, a high-confidence foreground box permanently kills an occluded neighbor.',
          visual: (
            <StateTrace
              title="Greedy NMS Execution Trace (τ_nms = 0.50, 2 Real Pedestrians)"
              columns={['Candidate Box', 'State / Action', 'Transition']}
              steps={[
                {
                  label: 'Init & Sort by Score',
                  status: 'normal',
                  summary: '5 boxes pass conf ≥ 0.25 and are sorted descending: B1 (0.94), B2 (0.85), B3 (0.79), B4 (0.64), B5 (0.41).',
                  state: {
                    'B1 (GT1 Front)': '0.94 · queued',
                    'B2 (dup of GT1)': '0.85 · queued (IoU w/ B1 = 0.74)',
                    'B3 (GT2 Behind!)': '0.79 · queued (IoU w/ B1 = 0.55)',
                    'B4 (dup of GT2)': '0.64 · queued (IoU w/ B3 = 0.78)',
                    'B5 (Car Far)': '0.41 · queued (IoU w/ B1 = 0.00)',
                  },
                },
                {
                  label: 'Pop B1 (0.94)',
                  status: 'fault',
                  summary: 'Emit B1! Suppress B2 (0.74 ≥ 0.50, good) AND accidentally suppress real person B3 (0.55 ≥ 0.50, False Negative!).',
                  state: {
                    'B1 (GT1 Front)': 'EMITTED ✓',
                    'B2 (dup of GT1)': 'SUPPRESSED (IoU 0.74 ≥ 0.50)',
                    'B3 (GT2 Behind!)': 'KILLED BY B1 (IoU 0.55 ≥ 0.50!)',
                    'B4 (dup of GT2)': '0.64 · queued (IoU w/ B1 = 0.38)',
                    'B5 (Car Far)': '0.41 · queued',
                  },
                },
                {
                  label: 'Pop Remaining (B4, B5)',
                  status: 'normal',
                  summary: 'B4 (IoU w/ B1 = 0.38 < 0.50) survives as a misaligned fallback for GT2, and B5 emits cleanly.',
                  state: {
                    'B1 (GT1 Front)': 'EMITTED ✓',
                    'B2 (dup of GT1)': 'SUPPRESSED',
                    'B3 (GT2 Behind!)': 'LOST (FN or poor box)',
                    'B4 (dup of GT2)': 'EMITTED (worse box for GT2)',
                    'B5 (Car Far)': 'EMITTED ✓',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look at what happened at Step 2: B3 was the crispest box around Pedestrian #2 (0.79), but because it overlapped
              B1 by 0.55 it got deleted—leaving either zero recall for Pedestrian #2 or a poorly aligned tail box B4 (0.64)!
            </p>
          ),
        },
        {
          id: 'nms-production-triage',
          title: 'Production Triage: NMS Latency Tail Spikes & TensorRT Caps',
          subtitle: 'Stage 4 · Why un-capped NMS stalls real-time video pipelines',
          tag: 'Internals · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Always enforce a pre-NMS top-k cap (e.g., 300 boxes) before sorting, or use NMS-free DETR / YOLOv10 heads for deterministic latency.',
          visual: (
            <Callout kind="pitfall" title="Production Incident: Untrained or Cluttered Frame Triggers O(N²) NMS Latency Spike">
              A 640×640 anchor-free YOLO model outputs <MathFormula tex="80^2 + 40^2 + 20^2 = 8,400" /> raw boxes per
              frame. Under normal scenes, <code>conf &gt; 0.25</code> leaves ~30 boxes, so NMS takes 0.1 ms. But when a
              domain-shifted scene (rain glare, dense gravel, or untrained class) causes 4,000 cells to exceed 0.25,
              pairwise IoU inside CPU/GPU NMS jumps to <MathFormula tex="4,000^2 / 2 = 8\text{M}" /> comparisons—spiking
              p99 frame latency from 4 ms to 45 ms and dropping camera frames! Fix: always apply{' '}
              <code>max_nms = 300</code> top-k truncation <em>before</em> NMS (built into TensorRT{' '}
              <code>EfficientNMS_TRT</code>).
            </Callout>
          ),
          notes: (
            <p>
              Remember to set <code>agnostic=False</code> vs. <code>True</code> deliberately and cap <code>topk</code>{' '}
              strictly in TensorRT / ONNX Runtime so no input image can trigger worst-case quadratic NMS stalls.
            </p>
          ),
        },
        {
          id: 'nms-check',
          title: 'Retrieval Check: NMS Crowding & Latency Behavior',
          subtitle: 'Diagnose why lowering τ_nms hurts crowds and how pre-NMS top-k prevents tail stalls',
          tag: 'Check · Section 7.2.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="In a retail shelf checkout detector, tightly packed soda cans frequently overlap by IoU = 0.58. Your baseline detector uses Greedy NMS with τ_nms = 0.45 and has low recall on back-row cans."
              prompt="Which statement explains why Greedy NMS fails here and what modern alternative eliminates the issue?"
              options={[
                {
                  id: 'a',
                  label: 'Greedy NMS deletes every overlapping lower-score can with IoU ≥ 0.45 as a duplicate; replacing one-to-many + NMS with DETR / RT-DETR or YOLOv10 one-to-one matching allows overlapping cans to survive cleanly',
                  detail: 'One-to-one set prediction learns deduplication inside attention rather than a blind IoU cutoff',
                },
                {
                  id: 'b',
                  label: 'Lowering τ_nms further to 0.20 will increase recall on back-row cans',
                  detail: 'Lowering τ_nms suppresses MORE overlapping boxes, destroying recall further',
                },
                {
                  id: 'c',
                  label: 'Class-agnostic NMS fixes overlapping cans of the same SKU class',
                  detail: 'Same-class cans are still suppressed identically by class-agnostic and class-aware NMS',
                },
                {
                  id: 'd',
                  label: 'Increasing pre-NMS top-k from 300 to 8,400 recovers boxes deleted by IoU ≥ 0.45',
                  detail: 'Top-k happens before IoU suppression; IoU=0.58 boxes still get deleted',
                },
              ]}
              correctId="a"
              explanation="Because real cans overlap at IoU=0.58 > 0.45, Greedy NMS treats back-row cans as duplicates of front-row cans. Lowering τ_nms makes it worse. One-to-one set prediction (DETR / RT-DETR / YOLOv10 dual head) uses self-attention among queries to suppress duplicates semantically without an IoU cutoff."
            />
          ),
          notes: (
            <p>
              Keep the direction of <MathFormula tex="\tau_{\text{nms}}" /> crystal clear: <strong>lower</strong>{' '}
              <MathFormula tex="\tau_{\text{nms}}" /> = <strong>more aggressive</strong> deletion = fewer duplicates
              but worse crowded recall.
            </p>
          ),
        },
      ],
    },
    {
      id: 'detr-bipartite-grounding-dino',
      number: '7.2.2',
      title: 'DETR Bipartite Hungarian Matching, Deformable Attention & Grounding DINO',
      depth: 'sota',
      summary:
        'How DETR frames detection as direct set prediction with learned object queries and 1-to-1 Hungarian matching, why Deformable/DINO-DETR sped up convergence 10×, and how Grounding DINO enables open-vocabulary detection.',
      prerequisites: ['Section 7.2.1 (Why NMS fails)', 'Transformer cross-attention'],
      terms: ['DETR', 'Object Queries', 'Hungarian Matching', 'Deformable DETR', 'DINO-DETR', 'Grounding DINO'],
      slides: [
        {
          id: 'detr-vocab-primer',
          title: 'Direct Set Prediction Without Anchors or NMS: DETR Vocabulary Primer',
          subtitle: 'Stage 1 · Turning detection into an unordered set-to-set assignment problem',
          tag: 'SOTA · Section 7.2.2',
          fragments: 2,
          takeaway:
            'DETR decodes a fixed set of N learned object queries in parallel and enforces 1-to-1 Hungarian matching during training so the network itself learns never to emit duplicates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Object Queries (N = 100..300 Slots)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Instead of thousands of dense spatial anchors, DETR passes <MathFormula tex="N" /> learned query
                    vectors into a Transformer Decoder. Decoder <strong>self-attention</strong> lets queries talk to
                    each other (“I already claimed the left car—you look elsewhere or output{' '}
                    <code>∅</code>!”).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Bipartite Hungarian Matching (Training Only)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Suppose an image has <MathFormula tex="M \ll N" /> ground-truth objects. Pad GT to length{' '}
                    <MathFormula tex="N" /> with <code>∅ (no-object)</code>, then solve the minimum-cost 1-to-1
                    permutation <MathFormula tex="\hat{\sigma} \in \mathfrak{S}_N" /> via the{' '}
                    <strong>Hungarian algorithm</strong>!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Deformable DETR (Zhu et al., ICLR 2021)</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Vanilla DETR took 500 epochs because global cross-attention over <MathFormula tex="HW" /> tokens
                      converges slowly. <strong>Deformable attention</strong> attends only to{' '}
                      <MathFormula tex="K=4" /> learned offset points around a 2D reference coordinate across multi-scale
                      FPN maps—cutting epochs <MathFormula tex="10\times" />!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">DINO-DETR &amp; RT-DETR</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>DINO-DETR</strong> adds <em>Contrastive DeNoising</em> (feeding noisy GT boxes with known
                      labels to stabilize early bipartite matching), while <strong>RT-DETR</strong> hits 100+ FPS in
                      TensorRT with zero NMS!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Grounding DINO (Open-Vocabulary Text-Conditioned Detection)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Replaces fixed 80-class linear logits with dot-product similarity against frozen/fine-tuned text
                    tokens (e.g., <code>"red hardhat . forklift ."</code>), using cross-modality encoder fusion and
                    language-guided query selection to detect arbitrary unseen categories zero-shot!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice one super important detail: the <strong>Hungarian algorithm never runs at inference</strong>! At
              inference time, DETR simply emits all <MathFormula tex="N" /> query predictions in one forward pass and
              drops queries whose top non-<code>∅</code> class probability is below your confidence threshold. Because
              training penalized duplicate assignments as <code>∅</code>, decoder self-attention suppresses duplicates
              natively.
            </p>
          ),
          terms: ['DETR', 'Object Queries', 'Hungarian Matching', 'Deformable DETR', 'DINO-DETR', 'Grounding DINO'],
        },
        {
          id: 'detr-diagram-walkthrough',
          title: 'DETR Encoder–Decoder & Bipartite Matching Pipeline',
          subtitle: 'Stage 2 · Guided walkthrough from 2D image tokens to 1-to-1 permutation loss',
          tag: 'SOTA · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Because each GT object gets exactly one winning query and all remaining N − M queries optimize toward ∅, DETR outputs a duplicate-free set directly.',
          visual: <DetrArchitectureSvg />,
          notes: (
            <>
              <p>
                Follow the flow from left to right. The CNN/Swin/ViT backbone + 2D sinusoidal positional encoding turns
                the image into a flattened sequence of spatial tokens, and the Transformer Encoder contextualizes global
                relationships across the scene.
              </p>
              <p>
                Inside the purple <strong>Decoder</strong>, <MathFormula tex="N=100" /> (or 300) queries first exchange
                information via self-attention so two queries do not lock onto the same bike, then cross-attend to image
                features to refine their bounding boxes layer by layer. During training, the green{' '}
                <strong>Hungarian matcher</strong> pairs each GT object with its single lowest-cost query; every
                unmatched query gets supervised against the <code>∅ (no-object)</code> class with zero box loss.
              </p>
            </>
          ),
        },
        {
          id: 'detr-hungarian-worked',
          title: 'Worked Example: 3×2 Bipartite Hungarian Cost Matrix by Hand',
          subtitle: 'Stage 3 · Evaluating exact matching costs across permutations and assigning ∅',
          tag: 'Mechanism · Section 7.2.2',
          fragments: 1,
          takeaway:
            'Optimal matching minimizes total pair cost across all queries simultaneously—not greedily row-by-row—resolving contested targets cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Cost Formula: C(i, j) = −p̂_j(c_i) + 2‖b_i − b̂_j‖₁ + 2(1 − GIoU(b_i, b̂_j))
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Query j</th>
                      <th>Cost vs. GT₁ (Person)</th>
                      <th>Cost vs. GT₂ (Backpack)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">Q₁ (p=0.90, near GT₁)</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>−0.90 + 0.10 + 0.20 = −0.60</td>
                      <td className="mono">−0.05 + 0.80 + 1.40 = +2.15</td>
                    </tr>
                    <tr>
                      <td className="mono">Q₂ (p=0.80, overlaps both)</td>
                      <td className="mono">−0.80 + 0.25 + 0.30 = −0.25</td>
                      <td className="mono" style={{ color: 'var(--teal)', fontWeight: 700 }}>−0.70 + 0.20 + 0.40 = −0.10</td>
                    </tr>
                    <tr>
                      <td className="mono">Q₃ (p=0.20, sky noise)</td>
                      <td className="mono">−0.20 + 1.20 + 2.20 = +3.20</td>
                      <td className="mono">−0.15 + 1.30 + 2.30 = +3.45</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>Optimal 1-to-1 Permutation:</strong>{' '}
                    <MathFormula tex="Q_1 \leftrightarrow \text{GT}_1\ (-0.60)" />,{' '}
                    <MathFormula tex="Q_2 \leftrightarrow \text{GT}_2\ (-0.10)" /> (total cost{' '}
                    <MathFormula tex="-0.70" />), and <MathFormula tex="Q_3 \leftrightarrow \varnothing" />! Notice
                    that every other pairing (like <MathFormula tex="Q_2 \to \text{GT}_1, Q_1 \to \text{GT}_2" />, total{' '}
                    <MathFormula tex="+1.90" />) is strictly worse. Note that DETR uses raw probability{' '}
                    <MathFormula tex="-\hat{p}_j(c_i)" /> (not <MathFormula tex="-\log \hat{p}" />) in matching cost
                    to balance scale against bounded box L1/GIoU terms!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look closely at that engineering detail from the original DETR paper: the matching cost uses linear{' '}
              <MathFormula tex="-\hat{p}" /> (later Focal-style probability difference in Deformable/DINO DETR), while
              the final backpropagation loss after matching uses standard cross-entropy / focal loss + L1 + GIoU. And
              when <MathFormula tex="M = 0" /> (empty background image), all <MathFormula tex="N" /> queries match{' '}
              <code>∅</code>!
            </p>
          ),
        },
        {
          id: 'grounding-dino-sota-triage',
          title: '2024–2026 SOTA: Grounding DINO, Florence-2 & Staff Detection Triage',
          subtitle: 'Stage 4 · Open-vocabulary phrasing pitfalls, contrastive denoising, and calibration',
          tag: 'SOTA · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Grounding DINO enables zero-shot detection of arbitrary text prompts, but prompt punctuation, attribute binding, and duplicate-query NMS calibration require careful production guardrails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="research" title="How Grounding DINO &amp; Open-Vocabulary Detectors Work (Liu et al., ECCV 2024)">
                <strong>Grounding DINO</strong> fuses an image backbone (Swin-T/B) and a text encoder (BERT) across{' '}
                <em>three</em> points: (1) bidirectional text–image cross-attention inside the feature enhancer, (2){' '}
                <strong>language-guided query selection</strong> picking top image tokens aligned with the text prompt as
                decoder initial queries, and (3) a cross-modality decoder computing dot-product logits between each
                query and every sub-word text token. Together with <strong>RT-DETRv2/v3</strong> and{' '}
                <strong>YOLO-World</strong>, open-vocabulary detection now runs in real time!
              </Callout>

              <Callout kind="pitfall" title="Staff Production Triage: Grounding DINO Prompt &amp; Duplicate Bugs">
                <ul>
                  <li>
                    <strong>Prompt Formatting Bug:</strong> Passing <code>"red car, blue truck"</code> without period
                    separators (<code>"red car . blue truck ."</code>) merges sub-word spans in Grounding DINO’s token
                    mask, causing both labels to score identically or drop recall!
                  </li>
                  <li>
                    <strong>Negation &amp; Counting Blindness:</strong> Text-conditioned detectors struggle with
                    <code>"person without helmet"</code> (often firing on every person because <code>"helmet"</code>{' '}
                    activates!). Instead, detect <code>"person ."</code> and <code>"helmet ."</code> separately and run
                    geometric containment logic in code.
                  </li>
                  <li>
                    <strong>Inference NMS on Open-Vocab Multi-Prompt Queries:</strong> Even though DETR is NMS-free for
                    closed-set labels, open-vocabulary multi-label phrasing (e.g., querying <code>"car . vehicle ."</code>)
                    can fire two distinct queries on the same object—apply mild class-agnostic NMS (e.g., 0.8) across
                    synonymous prompts!
                  </li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              That helmet example is one of the highest-leverage production lessons in applied CV: never rely on text
              negation inside an open-vocabulary detector for safety compliance! Detect the positive primitives reliably
              (<MathFormula tex="\text{person}" />, <MathFormula tex="\text{hardhat}" />,{' '}
              <MathFormula tex="\text{vest}" />) and enforce spatial inclusion predicates deterministically.
            </p>
          ),
          references: [
            {
              label: 'End-to-End Object Detection with Transformers (DETR)',
              authors: 'Carion et al.',
              venue: 'ECCV',
              year: 2020,
            },
            {
              label: 'DINO: DETR with Improved DeNoising Anchor Boxes for End-to-End Object Detection',
              authors: 'Zhang et al.',
              venue: 'ICLR',
              year: 2023,
            },
            {
              label: 'Grounding DINO: Marrying DINO with Grounded Pre-Training for Open-Set Object Detection',
              authors: 'Liu et al.',
              venue: 'ECCV',
              year: 2024,
            },
          ],
        },
        {
          id: 'detr-check',
          title: 'Retrieval Check: DETR Matching & Deformable Convergence',
          subtitle: 'Verify why DETR eliminates NMS and how Deformable/DINO-DETR accelerated training',
          tag: 'Check · Section 7.2.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A team replaces Faster R-CNN with vanilla DETR on a custom dataset, but notices training takes 500 epochs and struggles on small objects."
              prompt="Which architectural mechanism explains why Deformable DETR + DINO-DETR solve this?"
              options={[
                {
                  id: 'a',
                  label: 'Adding Greedy NMS during training prevents queries from collapsing onto large objects',
                  detail: 'DETR relies on 1-to-1 Hungarian matching, not NMS',
                },
                {
                  id: 'b',
                  label: 'Removing decoder self-attention lets all 100 queries independently predict the same object',
                  detail: 'Removing self-attention causes duplicate predictions and breaks 1-to-1 set prediction',
                },
                {
                  id: 'c',
                  label: 'Increasing object queries from 100 to 10,000 fixes global attention initialization',
                  detail: 'More queries worsens bipartite matching instability early in training',
                },
                {
                  id: 'd',
                  label: 'Replacing dense global attention over single-scale 1/32 features with sparse multi-scale Deformable Attention (K=4 offsets on FPN levels) plus Contrastive DeNoising stabilizes matching and cuts convergence ~10×',
                  detail: 'Multi-scale sparse sampling recovers small objects while denoising anchors early bipartite assignment',
                },
              ]}
              correctId="d"
              explanation="Vanilla DETR attends globally over coarse 1/32 features, forcing queries to spend hundreds of epochs learning sparse spatial focus and missing small objects. Deformable DETR attends to K=4 learned reference offsets across multi-scale FPN maps, and DINO-DETR adds noisy GT queries to stabilize early Hungarian matching—converging in 12–36 epochs."
            />
          ),
          notes: (
            <p>
              Think of <strong>DINO-DETR’s Contrastive DeNoising</strong> as giving the decoder explicit training wheels
              during epoch 1–5: even before random object queries converge, denoised GT queries teach the box regression
              and classification heads cleanly!
            </p>
          ),
        },
      ],
    },
    {
      id: 'det-lab-section',
      number: '7.2.3',
      title: 'Interactive Lab: Box Geometry (IoU/GIoU/CIoU) & NMS vs. DETR',
      depth: 'internals',
      summary:
        'Drag predicted box geometry to observe disjoint zero-gradient traps in IoU vs. GIoU/CIoU, and compare Greedy NMS crowding failure against DETR 1-to-1 Hungarian matching.',
      prerequisites: ['Sections 7.1.1, 7.2.1, and 7.2.2'],
      terms: ['IoU', 'GIoU', 'CIoU', 'Hungarian Matching', 'Non-Maximum Suppression (NMS)'],
      slides: [
        {
          id: 'iou-nms-detr-lab-slide',
          title: 'Interactive Lab: IoU/GIoU/CIoU & Greedy NMS vs. DETR Matching',
          subtitle: 'Experiment with disjoint/nested boxes and crowded vs. duplicate detection presets',
          tag: 'Interactive Lab · Section 7.2.3',
          fragments: 0,
          takeaway:
            'GIoU/CIoU provide smooth gradients even when boxes do not overlap, while DETR bipartite matching resolves both crowded overlap and duplicate suppression without an IoU cutoff.',
          visual: <IouNmsDetrMatchingLab />,
          notes: (
            <>
              <p>
                <strong>Tab 1 (Box Geometry):</strong> Click <em>Preset: Disjoint Boxes (IoU = 0)</em> to watch{' '}
                <code>IoU</code> freeze at <code>0.000</code> while <code>GIoU</code>, <code>DIoU</code>, and{' '}
                <code>CIoU</code> remain strictly negative and informative. Then click{' '}
                <em>Preset: Concentric Nested</em> to verify that <code>GIoU</code> degrades identically to{' '}
                <code>IoU</code> while <code>CIoU</code> breaks the tie!
              </p>
              <p>
                <strong>Tab 2 (NMS vs. DETR):</strong> Toggle between <em>Crowded Pedestrians</em> and{' '}
                <em>Duplicate Anchors</em> while sliding <MathFormula tex="\tau_{\text{nms}}" /> between{' '}
                <code>0.30</code> and <code>0.75</code>. Notice that no single <MathFormula tex="\tau_{\text{nms}}" />{' '}
                passes both presets, whereas DETR’s Hungarian table nails both automatically!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
