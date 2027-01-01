import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const UNET_MASK2FORMER_CODE = `import torch
import torch.nn as nn
import torch.nn.functional as F

class UNetUpBlock(nn.Module):
    def __init__(self, in_ch, skip_ch, out_ch):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(in_ch + skip_ch, out_ch, 3, padding=1, bias=False),
            nn.BatchNorm2d(out_ch), nn.ReLU(inplace=True),
            nn.Conv2d(out_ch, out_ch, 3, padding=1, bias=False),
            nn.BatchNorm2d(out_ch), nn.ReLU(inplace=True),
        )
    def forward(self, x, skip):
        up = F.interpolate(x, size=skip.shape[-2:], mode="bilinear", align_corners=False)
        return self.conv(torch.cat([up, skip], dim=1)) # restores crisp boundary edges

def mask2former_mask_head(query_emb, pixel_feat, prev_mask):
    # query_emb: (B, K=100, D), pixel_feat: (B, D, H/4, W/4)
    # 1. Masked cross-attention restricts queries inside prev_mask > 0.5
    attn_mask = (prev_mask.sigmoid().flatten(2) < 0.5) # True -> -inf in PyTorch MHA
    # 2. Predict unified mask logits via dot product across all K=100 queries
    mask_logits = torch.einsum("bkd,bdhw->bkhw", query_emb, pixel_feat)
    return mask_logits, attn_mask`;

function SegmentationParadigmsSvg() {
  return (
    <svg
      viewBox="0 0 800 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Semantic, Instance, and Panoptic segmentation outputs on the same street scene"
    >
      <rect x="8" y="8" width="784" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Three Segmentation Paradigms: Things (Countable Objects) vs. Stuff (Amorphous Regions)
      </text>

      {/* Semantic */}
      <rect x="22" y="44" width="236" height="170" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        1. Semantic Segmentation
      </text>
      <rect x="38" y="74" width="204" height="50" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="140" y="96" textAnchor="middle" fontSize="8.0" fill="var(--accent)">Sky (Class: sky)</text>
      <rect x="38" y="124" width="204" height="44" rx="4" fill="var(--bg-muted)" stroke="var(--border-strong)" />
      <text x="140" y="159" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Road (Class: road)</text>
      <rect x="58" y="102" width="66" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <rect x="120" y="104" width="66" height="34" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="121" y="124" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--teal)">All = &quot;Car&quot; (Merged!)</text>
      <text x="140" y="190" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Per-pixel class ID only;</text>
      <text x="140" y="203" textAnchor="middle" fontSize="7.6" fill="var(--danger)">Cannot count overlapping cars</text>

      {/* Instance */}
      <rect x="282" y="44" width="236" height="170" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="400" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        2. Instance Segmentation
      </text>
      <rect x="298" y="74" width="204" height="94" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="400" y="92" textAnchor="middle" fontSize="7.8" fill="var(--text-faint)">Sky &amp; Road ignored (unlabeled)</text>
      <rect x="318" y="104" width="68" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="352" y="126" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--purple)">Car #1</text>
      <rect x="394" y="104" width="68" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="428" y="126" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--warn)">Car #2</text>
      <text x="400" y="190" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Separates countable &quot;things&quot;,</text>
      <text x="400" y="203" textAnchor="middle" fontSize="7.6" fill="var(--warn)">Ignores background &quot;stuff&quot;</text>

      {/* Panoptic */}
      <rect x="542" y="44" width="236" height="170" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="660" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        3. Panoptic Segmentation
      </text>
      <rect x="558" y="74" width="204" height="50" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="660" y="94" textAnchor="middle" fontSize="7.8" fill="var(--accent)">Stuff: (sky, id=0)</text>
      <rect x="558" y="124" width="204" height="44" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="660" y="159" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Stuff: (road, id=0)</text>
      <rect x="578" y="104" width="68" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="612" y="126" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--purple)">(car, #1)</text>
      <rect x="654" y="104" width="68" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="688" y="126" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--warn)">(car, #2)</text>
      <text x="660" y="190" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">Every pixel gets (class, inst_id)</text>
      <text x="660" y="203" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Unified Things + Stuff! (PQ metric)</text>
    </svg>
  );
}

function UNetVsMask2FormerSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="U-Net encoder-decoder skip connections versus Mask2Former masked cross-attention pixel decoder"
    >
      <defs>
        <marker id="segArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Per-Pixel Classification (U-Net) vs. Universal Mask Classification (Mask2Former)
      </text>

      {/* Left: U-Net */}
      <rect x="24" y="44" width="356" height="178" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="202" y="64" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--teal)">
        U-Net (Ronneberger et al., 2015) · Per-Pixel Softmax
      </text>

      {/* U shape */}
      <rect x="46" y="80" width="66" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="79" y="100" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">Enc H×W</text>
      <rect x="78" y="126" width="66" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="111" y="144" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">Enc H/2</text>
      <rect x="148" y="168" width="108" height="28" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="202" y="186" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Bottleneck H/16</text>
      <rect x="260" y="126" width="66" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="293" y="144" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">Dec H/2</text>
      <rect x="292" y="80" width="66" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="325" y="100" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">Out H×W</text>

      {/* Skip arrows */}
      <line x1="116" y1="96" x2="288" y2="96" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#segArr)" />
      <text x="202" y="90" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--warn)">Skip Concat (Crisp Edges!)</text>
      <line x1="148" y1="140" x2="256" y2="140" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#segArr)" />

      {/* Right: Mask2Former */}
      <rect x="398" y="44" width="378" height="178" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="587" y="64" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        Mask2Former (Cheng et al., CVPR 2022) · Masked Cross-Attn
      </text>

      <rect x="414" y="78" width="128" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="478" y="98" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--accent)">Pixel Decoder</text>
      <text x="478" y="114" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">1/32, 1/16, 1/8 + 1/4 F_pix</text>
      <text x="478" y="128" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">Multi-scale DeformAttn</text>

      <line x1="546" y1="107" x2="578" y2="107" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#segArr)" />

      <rect x="582" y="78" width="178" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="671" y="97" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--purple)">K=100 Mask Queries</text>
      <text x="671" y="113" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">Masked Cross-Attn:</text>
      <text x="671" y="127" textAnchor="middle" fontSize="7.3" fill="var(--ok)">Attend ONLY inside M_{'{ℓ-1}'}!</text>

      <rect x="414" y="148" width="346" height="60" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="587" y="168" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        Unified Output: Class_k + Binary Mask_k = sigmoid(E_k · F_pixel)
      </text>
      <text x="587" y="185" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        1 architecture solves Semantic, Instance &amp; Panoptic with Hungarian loss!
      </text>
      <text x="587" y="199" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Supervised with Focal Mask Loss + Dice Loss on sampled PointRend points
      </text>
    </svg>
  );
}

export const segmentationParadigmsAndMaskArchsTopic: Topic = {
  id: 'segmentation-paradigms-and-mask-archs',
  number: '8.1',
  title: 'Segmentation Paradigms, Metrics, U-Net & Mask2Former',
  summary:
    'Semantic vs. Instance vs. Panoptic segmentation, Dice / mIoU / Panoptic Quality (PQ) metrics, FCN & U-Net skip connections, and Mask2Former masked cross-attention.',
  status: 'ready',
  sections: [
    {
      id: 'semantic-instance-panoptic-metrics',
      number: '8.1.1',
      title: 'Semantic vs. Instance vs. Panoptic Segmentation & Metrics (Dice, mIoU, PQ)',
      depth: 'concept',
      summary:
        'Distinguish countable “things” from amorphous “stuff”, work a 4×4 mask grid to compute IoU, Dice, and PQ by hand, and understand why Dice/Focal losses prevent class-imbalance collapse.',
      prerequisites: ['Section 7.1.1 (IoU concept)'],
      terms: ['Semantic Segmentation', 'Instance Segmentation', 'Panoptic Segmentation', 'mIoU', 'Dice Coefficient', 'Panoptic Quality (PQ)'],
      slides: [
        {
          id: 'seg-paradigms-vocab',
          title: 'Pixel-Level Vision: Segmentation Paradigms & Vocabulary Primer',
          subtitle: 'Stage 1 · Partitioning images into classes, countable instances, or unified panoptic scenes',
          tag: 'Concept · Section 8.1.1',
          fragments: 2,
          takeaway:
            'Semantic segmentation labels per-pixel classes, Instance segmentation separates countable objects, and Panoptic segmentation unifies both into non-overlapping (class, instance_id) masks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">Semantic Segmentation</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Assigns every pixel a class label <MathFormula tex="c \in \{1\dots C\}" />. Two adjacent cars
                    merge into one “car” blob—great for road drivable area, useless for counting!
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Instance Segmentation</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Detects and segments each countable <strong>thing</strong> (<code>car #1</code>,{' '}
                    <code>car #2</code>, <code>person #1</code>), ignoring uncountable background <strong>stuff</strong>{' '}
                    (sky, asphalt, grass).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Panoptic Segmentation</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Unifies both: every pixel gets a unique tuple <code>(class_id, instance_id)</code> covering both
                    countable <em>things</em> and background <em>stuff</em> with zero overlaps!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">mIoU &amp; Dice (F1) Metrics</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      For binary/class mask <MathFormula tex="A" /> vs. ground truth <MathFormula tex="B" />:
                    </p>
                    <MathFormula
                      tex={String.raw`\text{IoU} = \frac{|A \cap B|}{|A \cup B|}, \qquad \text{Dice} = \frac{2|A \cap B|}{|A| + |B|} = \frac{2\,\text{IoU}}{1 + \text{IoU}}`}
                      display
                    />
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Panoptic Quality (PQ = SQ × RQ)</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Match predicted &amp; GT segments with <MathFormula tex="\text{IoU} &gt; 0.5" /> (uniquely!):
                      <br />• <strong>SQ (Segmentation Quality):</strong> Mean IoU of matched TP masks.
                      <br />• <strong>RQ (Recognition Quality):</strong> F1 detection score{' '}
                      <MathFormula tex="\frac{|TP|}{|TP| + \frac{1}{2}|FP| + \frac{1}{2}|FN|}" />.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', background: 'var(--teal-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Why Dice ≥ IoU Always
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Because <MathFormula tex="\text{Dice} = \frac{2\,\text{IoU}}{1+\text{IoU}}" />, an IoU of{' '}
                    <MathFormula tex="0.50" /> equals <MathFormula tex="\text{Dice} = 0.667" />. Both rank models in the
                    exact same order on a single mask, though averaging IoU vs. Dice across images weights small vs.
                    large objects slightly differently!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of Kirillov et al.’s (2019) <strong>things vs. stuff</strong> distinction whenever scoping a
              segmentation project: if your autonomous car needs to count pedestrians and know drivable lane boundaries in
              one coherent map without conflicting pixels, you want <strong>panoptic segmentation</strong> evaluated via{' '}
              <code>PQ</code>! Notice why <code>IoU &gt; 0.5</code> makes panoptic matching uniquely clean: mathematically,
              at most <em>one</em> predicted non-overlapping mask can overlap a GT mask by strictly more than 50%!
            </p>
          ),
          terms: ['Semantic Segmentation', 'Instance Segmentation', 'Panoptic Segmentation', 'Panoptic Quality (PQ)'],
        },
        {
          id: 'seg-paradigms-diagram',
          title: 'Visualizing Semantic, Instance & Panoptic Outputs',
          subtitle: 'Stage 2 · Guided comparison of pixel labeling and instance disambiguation',
          tag: 'Concept · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Semantic maps merge touching instances; Instance maps drop uncountable context; Panoptic maps enforce a complete non-overlapping partition of the entire image.',
          visual: <SegmentationParadigmsSvg />,
          notes: (
            <p>
              Look at the two parked cars in all three panels. In <strong>Semantic</strong> (left), both cars share the
              same teal class ID—you cannot tell where Car #1 ends and Car #2 begins. In <strong>Instance</strong>{' '}
              (middle), Car #1 and Car #2 get distinct masks, but the sky and road are left unlabeled. In{' '}
              <strong>Panoptic</strong> (right), every single pixel belongs to exactly one{' '}
              <code>(class, id)</code> segment—combining countable instances and background stuff seamlessly.
            </p>
          ),
        },
        {
          id: 'seg-metrics-worked-example',
          title: 'Hand-Worked Example: Computing IoU, Dice & PQ on a 4×4 Grid',
          subtitle: 'Stage 3 · Exact pixel-count arithmetic for foreground masks and panoptic matching',
          tag: 'Mechanism · Section 8.1.1',
          fragments: 2,
          takeaway:
            'PQ cleanly separates mask boundary tightness (SQ = average TP IoU) from object recall/precision (RQ = F1 at IoU > 0.5).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Part A: 4×4 Binary Mask (16 Pixels)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    • Ground-truth mask <MathFormula tex="B" /> has <strong>6 pixels</strong>.
                    <br />• Predicted mask <MathFormula tex="A" /> has <strong>5 pixels</strong>.
                    <br />• Overlap <MathFormula tex="|A \cap B| = 4" /> pixels.
                    <br />• Union <MathFormula tex="|A \cup B| = 5 + 6 - 4 = 7" /> pixels.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">IoU &amp; Dice Calculation</div>
                  <MathFormula tex={String.raw`\text{IoU} = \frac{4}{7} \approx 0.571`} display />
                  <MathFormula tex={String.raw`\text{Dice} = \frac{2 \times 4}{5 + 6} = \frac{8}{11} \approx 0.727`} display />
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Part B: Panoptic Quality (PQ) for Class &quot;Car&quot; Across a Scene</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Suppose an image has 3 GT cars; your model predicts 3 cars with IoUs:{' '}
                    <code>Car1: 0.80</code> (TP), <code>Car2: 0.60</code> (TP), <code>Car3: 0.30</code> (&lt; 0.5 → 1 FP + 1 FN):
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>SQ</strong> = <MathFormula tex="\frac{0.80 + 0.60}{2} = 0.70" />;{' '}
                    <strong>RQ</strong> = <MathFormula tex="\frac{2}{2 + 0.5(1) + 0.5(1)} = \frac{2}{3} \approx 0.667" />;{' '}
                    <strong>PQ = SQ × RQ</strong> = <MathFormula tex="0.70 \times 0.667 = 0.467" /> (46.7%).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Verify the algebra in Part A: <MathFormula tex="\frac{2 \cdot (4/7)}{1 + 4/7} = \frac{8/7}{11/7} = \frac{8}{11}" />!
              And notice in Part B how unforgiving Panoptic Quality is: failing the <MathFormula tex="0.50" /> IoU bar on
              Car3 counts simultaneously as a False Positive (the bad prediction) and a False Negative (the missed GT
              car), cutting RQ to <MathFormula tex="2/3" />.
            </p>
          ),
        },
        {
          id: 'dice-vs-ce-derivation',
          title: 'Formal Loss Derivation: Why Dice + Focal Beats Cross-Entropy on Small Masks',
          subtitle: 'Stage 4 · Class-imbalance gradients in medical lesions and tiny instance masks',
          tag: 'Mechanism · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Standard Cross-Entropy is dominated by 99% easy background pixels; Soft Dice Loss normalizes directly by mask area so tiny foreground objects retain strong gradients.',
          visual: (
            <Derivation
              title="Soft Dice Loss & Panoptic Quality Decomposition"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'The 99% Background Trap in Pixel-Wise Cross-Entropy',
                  tex: String.raw`\mathcal{L}_{\text{CE}} = -\frac{1}{HW}\sum_{i=1}^{HW} \bigl[y_i \log p_i + (1-y_i)\log(1-p_i)\bigr]`,
                  note: 'If a tumor occupies 1% of pixels, predicting p_i = 0 everywhere gives 99% pixel accuracy and tiny CE gradient—collapsing foreground recall!',
                },
                {
                  label: 'Differentiable Soft Dice Loss',
                  tex: String.raw`\mathcal{L}_{\text{Dice}} = 1 - \frac{2\sum_{i} p_i y_i + \epsilon}{\sum_{i} p_i + \sum_{i} y_i + \epsilon}`,
                  note: 'p_i ∈ (0,1) is sigmoid probability, y_i ∈ {0,1} is GT, ε ≈ 1 prevents 0/0. Denominator scales naturally with predicted + true foreground area!',
                },
                {
                  label: 'Production Combo: Focal / BCE + Soft Dice',
                  tex: String.raw`\mathcal{L}_{\text{mask}} = \lambda_{\text{focal}}\,\mathcal{L}_{\text{Focal}}(p, y) + \lambda_{\text{dice}}\,\mathcal{L}_{\text{Dice}}(p, y)`,
                  note: 'Soft Dice alone can oscillate sharply when true foreground has only 3 pixels; combining Focal Loss (stabilizes per-pixel calibration) + Dice (maximizes region overlap) is standard in Mask2Former & SAM.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In medical imaging (lesions, vessels) and Mask2Former/SAM mask heads, pairing{' '}
              <strong>Focal (or BCE) + Soft Dice</strong> is practically universal: BCE/Focal gives smooth per-pixel
              gradients even on empty masks, while Dice directly optimizes region-level F1 overlap!
            </p>
          ),
          references: [
            {
              label: 'Panoptic Segmentation (PQ Metric)',
              authors: 'Kirillov et al.',
              venue: 'CVPR',
              year: 2019,
            },
          ],
        },
        {
          id: 'seg-metrics-check',
          title: 'Retrieval Check: Dice vs. IoU vs. Panoptic Quality',
          subtitle: 'Diagnose imbalanced segmentation losses and PQ behavior',
          tag: 'Check · Section 8.1.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You train a retinal micro-aneurysm detector where lesions cover 0.3% of each 1024×1024 scan. Using unweighted pixel Cross-Entropy gives 99.7% pixel accuracy on validation, yet mIoU = 0.02."
              prompt="Why did this happen and what loss change fixes it?"
              options={[
                {
                  id: 'a',
                  label: '99.7% accuracy means the model overfit; add more dropout without changing the loss',
                  detail: 'Predicting all-background achieves 99.7% accuracy trivially',
                },
                {
                  id: 'b',
                  label: 'Switch to Panoptic Quality (PQ) as a differentiable training loss',
                  detail: 'PQ uses hard IoU > 0.5 matching and is non-differentiable',
                },
                {
                  id: 'c',
                  label: 'Use L2 MSE loss on integer class IDs instead of Cross-Entropy',
                  detail: 'MSE on categorical IDs breaks probability calibration and still suffers imbalance',
                },
                {
                  id: 'd',
                  label: 'Unweighted CE is overwhelmed by 99.7% background pixels so predicting all-zero is an easy local minimum; switch to Focal + Soft Dice Loss so gradients normalize by foreground overlap',
                  detail: 'Dice normalizes by |P| + |G| and Focal down-weights confident background pixels',
                },
              ]}
              correctId="d"
              explanation="Pixel accuracy is meaningless under extreme foreground/background skew (predicting zero everywhere yields 99.7% accuracy!). Soft Dice Loss normalizes intersection by foreground area, and Focal Loss (1−p_t)^γ down-weights easy background pixels so tiny lesions drive training."
            />
          ),
          notes: (
            <p>
              Never report pixel accuracy on imbalanced segmentation tasks—always report per-class <code>IoU</code> /{' '}
              <code>Dice</code> (and <code>PQ</code> for panoptic scenes).
            </p>
          ),
        },
      ],
    },
    {
      id: 'fcn-unet-mask2former',
      number: '8.1.2',
      title: 'FCN, U-Net Skip Connections & Mask2Former Masked Cross-Attention',
      depth: 'mechanism',
      summary:
        'Evolution from Fully Convolutional Networks (FCN) and U-Net’s symmetric skip-connection decoder to Mask2Former’s unified query-based masked cross-attention architecture.',
      prerequisites: ['Section 8.1.1', 'Section 7.2.2 (Transformer query decoders)'],
      terms: ['FCN', 'U-Net', 'Skip Connections', 'Mask2Former', 'Masked Cross-Attention', 'PointRend Sampling'],
      slides: [
        {
          id: 'unet-mask2former-vocab',
          title: 'Restoring Crisp Pixel Boundaries: U-Net & Mask2Former Vocabulary Primer',
          subtitle: 'Stage 1 · Why strided encoders lose edges and how skip links + masked queries recover them',
          tag: 'Mechanism · Section 8.1.2',
          fragments: 2,
          takeaway:
            'U-Net restores fine edges by concatenating high-resolution encoder feature maps directly into the decoder; Mask2Former unifies all segmentation tasks via K mask queries attending inside predicted foreground regions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">FCN (Long et al., 2015)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Replaced final dense FC classification layers with <MathFormula tex="1\times 1" /> convs to handle
                    arbitrary image sizes, then upsampled the coarse <MathFormula tex="1/32" /> map (<code>FCN-32s</code>{' '}
                    → <code>FCN-8s</code>). Coarse upsampling still left blobby boundaries!
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">U-Net Skip Connections (Ronneberger et al., 2015)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Symmetric contracting encoder + expanding decoder connected by horizontal{' '}
                    <strong>channel-wise skip concatenations</strong> at every resolution (<MathFormula tex="1/2, 1/4, 1/8, 1/16" />
                    ): deep bottleneck features supply <em>“what”</em>, shallow skips supply <em>“exact edge where”</em>!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Mask2Former (Cheng et al., CVPR 2022) · Mask Classification Paradigm
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Instead of classifying every pixel into <MathFormula tex="C" /> classes directly, predict{' '}
                    <MathFormula tex="K = 100" /> binary masks + <MathFormula tex="K" /> class labels (just like DETR
                    boxes, but for pixel masks!). A multi-scale <strong>Pixel Decoder</strong> creates a high-res{' '}
                    <MathFormula tex="1/4" /> embedding map <MathFormula tex="F_{\text{pixel}}" />, and each query{' '}
                    <MathFormula tex="E_k" /> produces its mask simply by dot product:{' '}
                    <MathFormula tex="M_k = \sigma(E_k \cdot F_{\text{pixel}})" />.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Masked Cross-Attention</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of global cross-attention over all pixels, decoder layer <MathFormula tex="\ell" /> masks
                      attention strictly to pixels where layer <MathFormula tex="\ell-1" /> predicted foreground
                      (<MathFormula tex="M_k^{\ell-1} \ge 0.5" />).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">PointRend Importance Sampling (Training)</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Computing Dice/BCE on all <MathFormula tex="100 \times H \times W" /> masks wastes VRAM; Mask2Former
                      computes loss on only 12,544 sampled points concentrated near uncertain mask edges!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how deeply influential <strong>U-Net</strong> remains: not only in medical imaging, its symmetric
              encoder–decoder with high-resolution skip concatenations became the backbone of diffusion image generators
              and Mask2Former’s multi-scale Pixel Decoder. Meanwhile, <strong>Mask2Former</strong> eliminated the need for
              three separate architectures (DeepLab for semantic, Mask R-CNN for instance, Panoptic-FPN for panoptic)—one
              model handles all three tasks at SOTA accuracy!
            </p>
          ),
          terms: ['FCN', 'U-Net', 'Skip Connections', 'Mask2Former', 'Masked Cross-Attention', 'PointRend Sampling'],
        },
        {
          id: 'unet-vs-mask2former-diagram',
          title: 'U-Net Skip Architecture vs. Mask2Former Query Decoder',
          subtitle: 'Stage 2 · Guided walkthrough of spatial detail preservation and unified mask decoding',
          tag: 'Mechanism · Section 8.1.2',
          fragments: 0,
          takeaway:
            'U-Net fuses fine spatial detail via channel concatenation; Mask2Former fuses multi-scale features in a Pixel Decoder and decodes K unified masks via dot-product queries.',
          visual: <UNetVsMask2FormerSvg />,
          notes: (
            <>
              <p>
                Compare the two philosophies side by side. In <strong>U-Net</strong> (left), spatial resolution drops
                down to the bottleneck (<MathFormula tex="1/16" /> or <MathFormula tex="1/32" />) so neurons gather broad
                context, then steps back up. At every upsampling step, concatenating the matching encoder tensor hands
                the decoder untouched edge gradients that never suffered stride downsampling!
              </p>
              <p>
                In <strong>Mask2Former</strong> (right), the <em>Pixel Decoder</em> acts like an FPN/U-Net to build
                multi-scale feature maps (<MathFormula tex="1/32, 1/16, 1/8" />) plus a crisp <MathFormula tex="1/4" />{' '}
                per-pixel embedding map <MathFormula tex="F_{\text{pixel}}" />. The Transformer Decoder iterates{' '}
                <MathFormula tex="K=100" /> queries through <MathFormula tex="1/32 \to 1/16 \to 1/8" /> scales in
                round-robin fashion using <strong>Masked Cross-Attention</strong>, focusing only on each query’s current
                foreground silhouette.
              </p>
            </>
          ),
        },
        {
          id: 'mask2former-worked-trace',
          title: 'Worked Trace: How Masked Cross-Attention Restricts Tokens Across Layers',
          subtitle: 'Stage 3 · Tracing attention mask updates from coarse 1/32 blobs to crisp 1/8 edges',
          tag: 'Internals · Section 8.1.2',
          fragments: 1,
          takeaway:
            'Thresholding the previous layer’s predicted mask cuts irrelevant background keys by 80–95% while avoiding empty-mask NaNs via an unmasked fallback.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Query k Tracking a Small Bicycle (1024×1024 Image)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Decoder Stage</th>
                      <th>Feature Scale</th>
                      <th>Foreground Tokens Attended (M &gt; 0.5)</th>
                      <th>Effect</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">Layer 0 (Init)</td>
                      <td className="mono">1/32 (32×32 = 1,024)</td>
                      <td className="mono">~180 coarse tokens</td>
                      <td className="mono">Locates bicycle roughly</td>
                    </tr>
                    <tr>
                      <td className="mono">Layer 1</td>
                      <td className="mono">1/16 (64×64 = 4,096)</td>
                      <td className="mono" style={{ color: 'var(--teal)', fontWeight: 700 }}>
                        ~240 tokens (6% of map!)
                      </td>
                      <td className="mono">Ignores 94% sky/road</td>
                    </tr>
                    <tr>
                      <td className="mono">Layer 2</td>
                      <td className="mono">1/8 (128×128 = 16,384)</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        ~610 tokens (3.7% of map!)
                      </td>
                      <td className="mono">Refines spokes &amp; frame</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Edge Case Guard: Empty Attention Mask → Softmax NaN!">
                  What happens if layer <MathFormula tex="\ell-1" /> predicts probability <MathFormula tex="&lt; 0.5" />{' '}
                  at <em>every</em> pixel for query <MathFormula tex="k" /> (e.g., an unused <code>∅</code> query)? Then
                  every key gets <MathFormula tex="-\infty" /> and <code>softmax([-∞, ..., -∞])</code> outputs{' '}
                  <strong>NaN</strong>, crashing the entire training run! Mask2Former explicitly checks{' '}
                  <code>attn_mask[all_masked] = False</code> (reverting to full unmasked attention for any empty mask
                  query).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              That NaN guard is a classic production gotcha when implementing masked attention in PyTorch{' '}
              <code>MultiheadAttention</code>: whenever all keys in a row are masked out, softmax divides{' '}
              <MathFormula tex="0 / 0" />. Always unmask rows where <code>mask.all(dim=-1)</code>!
            </p>
          ),
        },
        {
          id: 'unet-mask2former-code',
          title: 'PyTorch Walkthrough: U-Net Skip Decoder & Mask2Former Einsum Head',
          subtitle: 'Stage 4 · Clean resize-conv upsampling and unified mask dot-product generation',
          tag: 'Internals · Section 8.1.2',
          fragments: 0,
          takeaway:
            'U-Net pairs bilinear resize + Conv2d with skip concatenation to avoid checkerboard artifacts; Mask2Former computes all K masks via one fast einsum.',
          visual: (
            <CodeWalkthrough
              title="U-Net Skip Block & Mask2Former Dot-Product Head"
              filename="seg_decoders.py"
              language="python"
              code={UNET_MASK2FORMER_CODE}
              steps={[
                {
                  title: 'Resize-Conv + Skip Concatenation (U-Net)',
                  lines: [14, 15, 16],
                  tag: 'Boundary Fidelity',
                  explanation:
                    'Bilinear interpolation aligns x to the exact spatial shape of skip (handling odd input dimensions cleanly!) before concatenating along channels and running two 3×3 convs.',
                },
                {
                  title: 'Masked Cross-Attention Gate (Mask2Former)',
                  lines: [20, 21],
                  tag: 'Sparse Focus',
                  explanation:
                    'Pixels below sigmoid 0.5 get True in PyTorch attn_mask (added as -inf before softmax), focusing each query solely on its current foreground region.',
                },
                {
                  title: 'Einsum Mask Dot-Product Head',
                  lines: [22, 23, 24],
                  tag: 'Unified Mask',
                  explanation:
                    'Each query embedding E_k (D-dim) dots against every spatial pixel feature in F_pixel (D-dim), producing K=100 high-resolution binary mask logits simultaneously.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice line 15 in <code>UNetUpBlock</code>: passing <code>size=skip.shape[-2:]</code> instead of a fixed{' '}
              <code>scale_factor=2</code> prevents shape mismatch crashes whenever an input image height/width is not a
              power of 2 (e.g., <MathFormula tex="500\times 375" />)!
            </p>
          ),
          references: [
            {
              label: 'U-Net: Convolutional Networks for Biomedical Image Segmentation',
              authors: 'Ronneberger, Fischer & Brox',
              venue: 'MICCAI',
              year: 2015,
            },
            {
              label: 'Masked-attention Mask Transformer for Universal Image Segmentation (Mask2Former)',
              authors: 'Cheng et al.',
              venue: 'CVPR',
              year: 2022,
            },
          ],
        },
        {
          id: 'unet-mask2former-check',
          title: 'Retrieval Check: U-Net Skips & Mask2Former Masked Attention',
          subtitle: 'Verify why skip links and masked cross-attention improve mask sharpness and speed',
          tag: 'Check · Section 8.1.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You are comparing a plain encoder–decoder (no skip links) against U-Net and Mask2Former for segmenting thin electrical wires and small vehicles."
              prompt="Why do U-Net skip connections and Mask2Former’s masked cross-attention preserve thin boundaries better than FCN-32s or standard DETR-mask heads?"
              options={[
                {
                  id: 'a',
                  label: 'They replace all convolutions with 1×1 layers so spatial resolution is never downsampled',
                  detail: 'Without downsampling, receptive field stays tiny and global context vanishes',
                },
                {
                  id: 'b',
                  label: 'U-Net routes high-res encoder edges directly to the decoder via skip concatenation, while Mask2Former pairs a multi-scale Pixel Decoder with masked cross-attention that focuses queries strictly on foreground regions across 1/32 → 1/8 maps',
                  detail: 'Both inject untouched high-resolution spatial features into mask prediction',
                },
                {
                  id: 'c',
                  label: 'They drop positional encodings completely so queries generalize by symmetry',
                  detail: 'Mask2Former requires positional encodings in pixel/transformer attention',
                },
                {
                  id: 'd',
                  label: 'They run Greedy NMS between every decoder layer to prune thin wires',
                  detail: 'Neither U-Net nor Mask2Former uses NMS between decoder layers',
                },
              ]}
              correctId="b"
              explanation="FCN-32s upsamples 32× from a heavily strided bottleneck, washing out thin wires. U-Net bypasses that bottleneck via high-res skip concatenations, and Mask2Former builds a multi-scale Pixel Decoder (up to 1/4 res) while using masked cross-attention to focus queries cleanly on foreground boundaries."
            />
          ),
          notes: (
            <p>
              Both architectures solve the exact same fundamental tension: deep low-resolution layers know <em>what</em>{' '}
              the object is, while shallow high-resolution layers know <em>where</em> its exact 1-pixel edge lies.
            </p>
          ),
        },
      ],
    },
  ],
};
