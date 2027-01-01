import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SegmentationSamPromptLab } from './labs/SegmentationSamPromptLab';

function SamArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Segment Anything Model SAM decoupled heavy image encoder and lightweight 5ms two-way prompt mask decoder"
    >
      <defs>
        <marker id="samArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        SAM (Kirillov et al., ICCV 2023): Decoupled Cached Image Encoder + Sub-10ms Prompt Decoder
      </text>

      {/* Heavy Image Encoder */}
      <rect x="24" y="46" width="218" height="92" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="133" y="67" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--purple)">
        Image Encoder (MAE ViT-H)
      </text>
      <text x="133" y="85" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        1024×1024 → 64×64×256
      </text>
      <text x="133" y="102" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Windowed + 4 Global Attn blocks
      </text>
      <text x="133" y="121" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        Run ONCE per image (~150 ms) &amp; CACHE
      </text>

      {/* Prompt Encoder */}
      <rect x="24" y="150" width="218" height="68" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="133" y="170" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--teal)">
        Prompt Encoder (~0.5 ms)
      </text>
      <text x="133" y="188" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        + / − Points, Box corners → Fourier + Pos
      </text>
      <text x="133" y="203" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Dense Coarse Mask → Strided Conv add
      </text>

      <line x1="246" y1="92" x2="294" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#samArr)" />
      <line x1="246" y1="184" x2="294" y2="152" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#samArr)" />

      {/* Two-way Mask Decoder */}
      <rect x="298" y="54" width="234" height="156" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="415" y="75" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Two-Way Mask Decoder (~5 ms!)
      </text>
      <rect x="314" y="88" width="202" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="415" y="106" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--text)">2× Two-Way Transformer Blocks</text>
      <text x="415" y="121" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Prompt ↔ Image bidirectional attn</text>
      <text x="415" y="134" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Runs in browser ONNX / WebGPU!</text>

      <rect x="314" y="152" width="202" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="415" y="170" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        4× Transposed Conv → 256×256
      </text>
      <text x="415" y="185" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Dot(Output Tokens, Upscaled Map)
      </text>

      <line x1="536" y1="132" x2="572" y2="132" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#samArr)" />

      {/* Ambiguity Output */}
      <rect x="576" y="54" width="200" height="156" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="676" y="76" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        3 Ambiguity-Aware Masks
      </text>
      <rect x="592" y="90" width="168" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="676" y="109" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--warn)">Mask 1: Subpart (IoU 0.86)</text>
      <rect x="592" y="126" width="168" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="676" y="145" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--ok)">Mask 2: Part (IoU 0.91)</text>
      <rect x="592" y="162" width="168" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="676" y="181" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">Mask 3: Whole (IoU 0.84)</text>
    </svg>
  );
}

function Sam2StreamingMemorySvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="SAM 2 streaming video segmentation loop with Hiera backbone, Memory Attention, FIFO Memory Bank, and Occlusion Head"
    >
      <defs>
        <marker id="sam2Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        SAM 2 Streaming Video Architecture (Ravi et al., ICLR 2025): O(1) Bounded FIFO Memory Bank
      </text>

      {/* Frame t -> Hiera */}
      <rect x="24" y="50" width="146" height="82" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="97" y="73" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--teal)">Hiera Backbone</text>
      <text x="97" y="90" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">Frame t (Streaming)</text>
      <text x="97" y="107" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Multi-scale pyramid</text>
      <text x="97" y="121" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">Run unconditioned once</text>

      <line x1="174" y1="91" x2="210" y2="91" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sam2Arr)" />

      {/* Memory Attention */}
      <rect x="214" y="46" width="178" height="92" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="303" y="68" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--accent)">Memory Attention</text>
      <text x="303" y="86" textAnchor="middle" fontSize="7.7" fill="var(--text)">Self-attn (Frame t) +</text>
      <text x="303" y="101" textAnchor="middle" fontSize="7.7" fill="var(--text)">Cross-attn to Memory Bank</text>
      <text x="303" y="119" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">Conditions Frame t on past!</text>

      <line x1="396" y1="91" x2="432" y2="91" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sam2Arr)" />

      {/* Mask Decoder + Occlusion Head */}
      <rect x="436" y="46" width="168" height="92" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="520" y="68" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--ok)">Mask Decoder +</text>
      <text x="520" y="83" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--ok)">Occlusion Head</text>
      <text x="520" y="103" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">→ Mask_t + Obj Ptr_t</text>
      <text x="520" y="120" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--warn)">→ Visibility Score s_occ</text>

      <line x1="608" y1="91" x2="640" y2="91" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sam2Arr)" />

      {/* Memory Encoder */}
      <rect x="644" y="46" width="132" height="92" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="710" y="70" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">Memory Encoder</text>
      <text x="710" y="89" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Fuses Mask_t +</text>
      <text x="710" y="103" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Hiera features</text>
      <text x="710" y="120" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--purple)">Skip if occluded!</text>

      {/* Feedback to Memory Bank */}
      <path d="M 710 140 L 710 182 L 560 182" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#sam2Arr)" />

      {/* FIFO Memory Bank */}
      <rect x="214" y="154" width="342" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="385" y="174" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--purple)">
        FIFO Memory Bank (Fixed K ≤ 7 Frames + 16 Object Pointers)
      </text>
      <text x="385" y="191" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [Prompted Frame t=0 (Pinned)] + [6 Most Recent Visible Frames]
      </text>
      <text x="385" y="206" textAnchor="middle" fontSize="7.4" fill="var(--ok)">
        Constant O(1) memory &amp; FPS regardless of 10-second or 10-hour video!
      </text>

      <line x1="303" y1="154" x2="303" y2="140" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sam2Arr)" />
    </svg>
  );
}

export const samAndVideoMemoryPromptingTopic: Topic = {
  id: 'sam-and-video-memory-prompting',
  number: '8.2',
  title: 'SAM Promptable Decoders, SAM 2 Streaming Memory & Open-Vocab Grounding',
  summary:
    'Segment Anything (SAM) decoupled encoder–decoder and 3-mask ambiguity resolution, SAM 2 streaming video memory banks & occlusion handling, and Grounded-SAM / open-vocabulary mask grounding.',
  status: 'ready',
  sections: [
    {
      id: 'sam-promptable-segmentation',
      number: '8.2.1',
      title: 'SAM Promptable Point/Box/Mask Decoders & Ambiguity Resolution',
      depth: 'sota',
      summary:
        'Why SAM separated a heavyweight cached image encoder from a ~5 ms prompt decoder, how 3 ranked masks solve single-click ambiguity, and latency profiles across SAM variants.',
      prerequisites: ['Section 8.1 (Masks & IoU)', 'Section 6.1.2 (ViT encoders)'],
      terms: ['Segment Anything (SAM)', 'Promptable Segmentation', 'Two-Way Mask Decoder', 'Ambiguity-Aware Multi-Mask', 'SA-1B'],
      slides: [
        {
          id: 'sam-vocab-primer',
          title: 'Foundation Models for Segmentation: SAM Vocabulary Primer',
          subtitle: 'Stage 1 · Promptable zero-shot mask extraction from a single click or bounding box',
          tag: 'SOTA · Section 8.2.1',
          fragments: 2,
          takeaway:
            'SAM decouples image encoding (run once & cached) from a tiny ~5 ms Two-Way Mask Decoder that predicts 3 ranked masks (whole, part, subpart) to handle ambiguous single clicks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.87rem' }}>
                  <strong>Core Paradigm Shift:</strong> Instead of training a fixed closed-set 80-class segmenter,{' '}
                  <strong>Promptable Segmentation</strong> takes <em>any</em> spatial cue (positive/negative point,
                  bounding box, or coarse mask) and returns a valid object boundary zero-shot!
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">1. Heavyweight Cached Image Encoder</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    An <code>MAE ViT-H/16</code> (632M params) uses <MathFormula tex="14\times 14" /> windowed
                    attention + 4 global attention blocks on <MathFormula tex="1024\times 1024" /> inputs, producing a{' '}
                    <MathFormula tex="64\times 64\times 256" /> embedding <strong>once</strong> per image.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">2. Prompt Encoder + Two-Way Mask Decoder</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Encodes clicks/boxes with Fourier positional encodings + learned type embeddings (<code>+</code>,{' '}
                    <code>−</code>, <code>top-left</code>, <code>bottom-right</code>). A tiny 2-layer{' '}
                    <strong>Two-Way Transformer</strong> runs prompt→image and image→prompt cross-attention in{' '}
                    <strong>~5 ms</strong>!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    3. Ambiguity-Aware Multi-Mask Output + IoU Head
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    If you click once on a shirt pocket, did you mean the <em>pocket</em> (subpart), the{' '}
                    <em>shirt</em> (part), or the <em>person</em> (whole)? SAM emits <strong>3 masks</strong> and
                    supervises <em>only the minimum-loss mask</em> during training—plus predicts each mask’s expected{' '}
                    <code>IoU</code> score so callers pick cleanly!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">SA-1B Data Engine (1.1 Billion Masks!)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                    SAM trained in a 3-stage flywheel: (1) human annotators interactively corrected SAM masks; (2)
                    semi-automatic refinement; (3) fully automatic <MathFormula tex="32\times 32" /> point-grid
                    prompting + IoU/stability filtering to generate <strong>11M images, 1.1B high-quality masks</strong>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice the clever loss trick for <strong>ambiguity-aware training</strong>: if you averaged loss over all 3
              output masks, all 3 masks would blur into the mean of pocket, shirt, and person! By backpropagating{' '}
              <code>min(loss_1, loss_2, loss_3)</code> (winner-take-all across the 3 slots), SAM naturally specializes
              Slot 0 to subparts, Slot 1 to parts, and Slot 2 to whole objects.
            </p>
          ),
          terms: ['Segment Anything (SAM)', 'Promptable Segmentation', 'Two-Way Mask Decoder', 'Ambiguity-Aware Multi-Mask', 'SA-1B'],
        },
        {
          id: 'sam-architecture-diagram',
          title: 'SAM Architecture: Cached Encoder vs. Sub-10ms Prompt Decoder',
          subtitle: 'Stage 2 · Guided walkthrough of why interactive web annotation feels instantaneous',
          tag: 'SOTA · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Running the 632M ViT-H encoder once and exporting the 64×64×256 embedding lets a lightweight ONNX mask decoder run at 5 ms/click in browser.',
          visual: <SamArchitectureSvg />,
          notes: (
            <>
              <p>
                Follow the timing numbers carefully. The purple <strong>Image Encoder</strong> does 99% of the FLOPs
                (~150–400 ms on GPU depending on precision), turning <MathFormula tex="1024\times 1024" /> pixels into a{' '}
                <MathFormula tex="64\times 64\times 256" /> spatial feature map (just 4 MB in FP32).
              </p>
              <p>
                Once that embedding is cached in browser/server memory, every time the user clicks a point or drags a
                box, only the teal <strong>Prompt Encoder</strong> and blue <strong>Two-Way Mask Decoder</strong> run!
                Notice why it is called <em>Two-Way</em>: prompt tokens attend to the <MathFormula tex="64\times 64" />{' '}
                image grid to pull mask cues, <em>and</em> the image grid attends back to the prompt tokens so spatial
                features dynamically shift to highlight the prompted instance before dot-product mask generation.
              </p>
            </>
          ),
        },
        {
          id: 'sam-ambiguity-worked',
          title: 'Worked Example: Resolving Nested Object Ambiguity with 1 Extra Cue',
          subtitle: 'Stage 3 · Exact IoU progression from 1 ambiguous click to crisp target selection',
          tag: 'Mechanism · Section 8.2.1',
          fragments: 1,
          takeaway:
            'When a single positive click hits nested subparts, either one negative click outside the part or a bounding box collapses ambiguity immediately.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Interactive Prompt Progression on Person Wearing a Backpack</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Prompt State</th>
                      <th>Mask 0 (Strap)</th>
                      <th>Mask 1 (Backpack)</th>
                      <th>Mask 2 (Whole Person)</th>
                      <th>Ambiguity?</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">1. Click (+Strap)</td>
                      <td className="mono">IoU 0.86</td>
                      <td className="mono">IoU 0.89</td>
                      <td className="mono">IoU 0.84</td>
                      <td className="mono" style={{ color: 'var(--warn)', fontWeight: 700 }}>YES (3-way tie)</td>
                    </tr>
                    <tr>
                      <td className="mono">2a. Add (−Person shoulder)</td>
                      <td className="mono">IoU 0.86</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>IoU 0.94 ★</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>IoU 0.16</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>Whole suppressed</td>
                    </tr>
                    <tr>
                      <td className="mono">2b. Box [Backpack] instead</td>
                      <td className="mono">IoU 0.32</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>IoU 0.96 ★</td>
                      <td className="mono">IoU 0.21</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>Unambiguous!</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>Iterative Mask Refinement:</strong> SAM also feeds the previous step’s low-res{' '}
                    <MathFormula tex="256\times 256" /> logit mask back into the Prompt Encoder on click 2, giving the
                    decoder smooth spatial continuity instead of starting from zero!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This explains why automated pipelines (like Grounded-SAM) prefer passing <strong>bounding boxes</strong>{' '}
              from a detector rather than center points: a bounding box pins down outer extent immediately, collapsing
              SAM’s whole/part/subpart ambiguity in a single pass without needing negative clicks!
            </p>
          ),
        },
        {
          id: 'sam-latency-and-distillation',
          title: 'Production Latency Trade-Offs: ViT-H vs. MobileSAM & SAM 2 Hiera',
          subtitle: 'Stage 4 · Why ViT-H bottlenecks automated batch pipelines and how distilled/Hiera encoders fix it',
          tag: 'Internals · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Caching ViT-H works for interactive single-image UI, but real-time video/cloud throughput requires MobileSAM / EfficientSAM / SAM 2 Hiera backbones.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Image Encoder Latency per 1024×1024 Frame (FP16 GPU Reference, ms — lower is faster)"
                defaultScale="log"
                allowScaleToggle={true}
                items={[
                  { label: 'SAM ViT-H (632M params)', sublabel: 'Original flagship encoder', value: 165, displayValue: '165 ms (6 FPS)', tone: 'danger' },
                  { label: 'SAM ViT-B (91M params)', sublabel: 'Lighter MAE ViT', value: 42, displayValue: '42 ms (24 FPS)', tone: 'warn' },
                  { label: 'SAM 2 Hiera-L (224M params)', sublabel: 'Hierarchical FPN + video', value: 33, displayValue: '33 ms (30 FPS)', tone: 'accent' },
                  { label: 'SAM 2 Hiera-T (38.9M params)', sublabel: 'Real-time streaming video', value: 11, displayValue: '11 ms (90 FPS)', tone: 'ok' },
                  { label: 'MobileSAM (TinyViT 9.6M)', sublabel: 'Decoupled distillation from ViT-H', value: 8, displayValue: '8 ms (125 FPS)', tone: 'teal' },
                ]}
                footnote="Approximate single-frame FP16 encoder latency; mask decoder adds only ~2–5 ms per prompt batch."
              />

              <Callout kind="production" title="Production Guardrail: Batch All Prompts per Image + Cache Embeddings">
                Never call <code>predictor.set_image(img)</code> inside a loop over 50 bounding boxes—that re-runs the
                image encoder 50×! Call <code>set_image(img)</code> once, then batch all 50 box prompts into a single tensor
                <code>boxes = (50, 4)</code> for the Two-Way Decoder (total &lt;10 ms for all 50 masks).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>MobileSAM</strong> (Zhang et al., 2023) achieved that <MathFormula tex="20\times" /> speedup via a
              clever trick called <em>decoupled distillation</em>: instead of end-to-end training on SA-1B masks, it
              distilled only the <MathFormula tex="64\times 64\times 256" /> output feature map of ViT-H into a 5.7M
              TinyViT, reusing SAM’s frozen mask decoder directly!
            </p>
          ),
          references: [
            {
              label: 'Segment Anything (SAM)',
              authors: 'Kirillov et al.',
              venue: 'ICCV',
              year: 2023,
            },
            {
              label: 'Faster Segment Anything: Towards Lightweight SAM for Mobile Applications (MobileSAM)',
              authors: 'Zhang et al.',
              venue: 'arXiv',
              year: 2023,
            },
          ],
        },
        {
          id: 'sam-check',
          title: 'Retrieval Check: SAM Ambiguity & Encoder-Decoder Decoupling',
          subtitle: 'Verify how SAM trains its 3-mask head and avoids re-encoding on every click',
          tag: 'Check · Section 8.2.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An annotation web app lets radiologists refine a tumor mask on a 1024×1024 CT slice with 6 consecutive positive/negative mouse clicks."
              prompt="Which architectural property of SAM makes clicks 2 through 6 respond in ~5 ms?"
              options={[
                {
                  id: 'a',
                  label: 'SAM uses a tiny 3-layer CNN encoder that ignores image resolution above 256×256',
                  detail: 'SAM uses a heavy 632M ViT-H at 1024×1024',
                },
                {
                  id: 'b',
                  label: 'SAM quantizes the image to 1-bit binary pixels after the first click',
                  detail: 'SAM caches full continuous float feature maps, not binary pixels',
                },
                {
                  id: 'c',
                  label: 'Image encoding is decoupled from prompt decoding: the 64×64×256 ViT-H embedding is computed once and cached, so subsequent clicks only re-run the lightweight Prompt Encoder + Two-Way Mask Decoder',
                  detail: 'Decoupling allows real-time interactive refinement without re-running the 632M backbone',
                },
                {
                  id: 'd',
                  label: 'SAM drops all cross-attention layers on clicks 2..6 and only shifts the first mask rigidly',
                  detail: 'Two-Way Transformer cross-attention runs on every click',
                },
              ]}
              correctId="c"
              explanation="SAM explicitly places all prompt conditioning AFTER the heavyweight ViT image encoder. Once the 64×64×256 feature map is cached on click 1, clicks 2..6 only pass through the ~0.5 ms prompt encoder and ~5 ms two-way mask decoder."
            />
          ),
          notes: (
            <p>
              This exact decoupled pattern also carries directly into <strong>SAM 2</strong>, where the Hiera backbone
              encodes each video frame once and a lightweight memory-conditioned decoder handles prompts and masks!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sam2-video-and-open-vocab',
      number: '8.2.2',
      title: 'SAM 2 Streaming Video Memory Banks & Open-Vocabulary Mask Grounding',
      depth: 'sota',
      summary:
        'How SAM 2 tracks and segments objects across videos with an O(1) FIFO memory bank and occlusion head, plus Grounded-SAM and VLM open-vocabulary mask grounding.',
      prerequisites: ['Section 8.2.1 (SAM)', 'Section 5.2.2 (Occlusion tracking challenge)'],
      terms: ['SAM 2', 'Hiera Backbone', 'Memory Attention', 'Memory Bank', 'Occlusion Head', 'Grounded-SAM', 'LISA'],
      slides: [
        {
          id: 'sam2-vocab-primer',
          title: 'From Images to Streaming Video: SAM 2 & Grounding Vocabulary Primer',
          subtitle: 'Stage 1 · Promptable Visual Segmentation (PVS) across arbitrary-length video streams',
          tag: 'SOTA · Section 8.2.2',
          fragments: 2,
          takeaway:
            'SAM 2 processes video frame-by-frame in O(1) bounded memory by conditioning each frame on a fixed-size FIFO Memory Bank of past masks and object pointers, gated by an Occlusion Head.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Why Frame-by-Frame SAM 1 Fails on Video</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Running SAM 1 independently per frame using the previous frame’s bounding box drifts off-target on
                    motion blur, flickers at boundaries, and permanently locks onto the occluder when a target walks
                    behind a wall!
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">SAM 2 Hiera Backbone + Multi-Scale Skips</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Replaces SAM 1’s flat single-scale ViT-H with a hierarchical <strong>Hiera</strong> transformer,
                    feeding <MathFormula tex="1/4" /> and <MathFormula tex="1/8" /> high-resolution skip features directly
                    into the mask decoder for sharper edges at <MathFormula tex="3\times\text{–}10\times" /> higher FPS!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Streaming FIFO Memory Bank + Memory Attention
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Stores spatial memory maps + compact <strong>object pointers</strong> for up to{' '}
                      <MathFormula tex="K = 7" /> frames (always pinning prompted frames + the most recent frames).
                      Frame <MathFormula tex="t" /> attends to this bank so it stays locked onto the exact instance!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Occlusion Head (Visibility Gating)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Predicts a scalar <em>object-present logit</em> alongside the mask. When an object disappears
                      behind an obstacle (<MathFormula tex="\text{logit} &lt; 0" />), SAM 2 outputs an empty mask and{' '}
                      <strong>refuses to pollute the Memory Bank</strong> with occluder pixels!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', background: 'var(--teal-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Open-Vocabulary Mask Grounding (Grounded-SAM 2 / LISA / OVSeg)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                    SAM 1 &amp; 2 have <strong>no class labels</strong>—they only understand geometry prompts.{' '}
                    <strong>Grounded-SAM 2</strong> pairs <code>Grounding DINO</code> (text → boxes) with{' '}
                    <code>SAM 2</code> (boxes → video masks), while <strong>LISA</strong> trains a VLM to emit a
                    special <code>&lt;SEG&gt;</code> token directly into SAM’s decoder for reasoning segmentation (e.g.,{' '}
                    <em>&quot;segment the tool used to open cans&quot;</em>)!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how naturally <strong>SAM 2</strong> solves both images and video in one model: an image is simply
              a 1-frame video with an empty Memory Bank! And because the FIFO Memory Bank caps spatial memory at{' '}
              <MathFormula tex="K \le 7" /> frames regardless of video duration, inference runs in strict{' '}
              <MathFormula tex="O(1)" /> memory per frame even on hour-long surgical or sports recordings.
            </p>
          ),
          terms: ['SAM 2', 'Hiera Backbone', 'Memory Attention', 'Memory Bank', 'Occlusion Head', 'Grounded-SAM', 'LISA'],
        },
        {
          id: 'sam2-streaming-diagram',
          title: 'SAM 2 Streaming Video Memory Loop Diagram',
          subtitle: 'Stage 2 · Guided walkthrough of frame-by-frame memory conditioning and occlusion protection',
          tag: 'SOTA · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Pinning prompted frames + gating memory writes via the Occlusion Head keeps SAM 2 locked onto objects across full occlusion without drifting.',
          visual: <Sam2StreamingMemorySvg />,
          notes: (
            <>
              <p>
                Trace one streaming step at frame <MathFormula tex="t" />. First, the teal <strong>Hiera Backbone</strong>{' '}
                encodes raw frame <MathFormula tex="t" /> independently. Second, the blue{' '}
                <strong>Memory Attention</strong> block conditions frame <MathFormula tex="t" /> by cross-attending to
                spatial memory maps and compact object pointer tokens inside the purple <strong>FIFO Memory Bank</strong>{' '}
                (which always keeps your original prompted frame <MathFormula tex="t=0" /> pinned so appearance never
                drifts away!).
              </p>
              <p>
                Third, the green <strong>Mask Decoder</strong> outputs the mask plus the{' '}
                <strong>Occlusion Head</strong> visibility score. Finally, the <strong>Memory Encoder</strong> fuses
                the predicted mask with Hiera features and pushes it into the FIFO bank—<em>unless</em> the object is
                occluded, preventing background garbage from overwriting clean object memories.
              </p>
            </>
          ),
        },
        {
          id: 'sam2-occlusion-trace',
          title: 'Worked Video Trace: Surviving 2-Frame Total Occlusion Behind a Pillar',
          subtitle: 'Stage 3 · Tracing FIFO bank slots and occlusion gating across frames t=0..4',
          tag: 'Mechanism · Section 8.2.2',
          fragments: 0,
          takeaway:
            'By skipping memory updates when the occlusion logit drops negative and keeping prompted frame t=0 pinned, SAM 2 re-acquires the target immediately upon re-emergence.',
          visual: (
            <StateTrace
              title="SAM 2 Streaming Memory State Trace (Skater Behind Pillar at t=2..3)"
              columns={['Streaming Field', 'State Value', 'Transition']}
              steps={[
                {
                  label: 't=0 (User Click Prompt)',
                  status: 'ok',
                  summary: 'User clicks skater at t=0. Mask predicted (IoU 0.95); t=0 memory pinned permanently in bank.',
                  state: {
                    'Frame t': 't=0 (Prompted)',
                    'Occ Logit': '+3.10 (Visible)',
                    'Bank Slots': '[t=0* (Pinned)]',
                    'Output Mask': 'Skater Mask (IoU 0.95)',
                  },
                },
                {
                  label: 't=1 (Visible Approach)',
                  status: 'normal',
                  summary: 'Memory attention aligns skater cleanly via t=0* pointer; Memory Encoder appends t=1.',
                  state: {
                    'Frame t': 't=1',
                    'Occ Logit': '+2.85 (Visible)',
                    'Bank Slots': '[t=0*, t=1]',
                    'Output Mask': 'Skater Mask (IoU 0.92)',
                  },
                },
                {
                  label: 't=2..3 (Hidden Behind Pillar)',
                  status: 'fault',
                  summary: 'Skater fully occluded! Occlusion Head drops to −2.40; empty mask emitted and bank write SKIPPED.',
                  state: {
                    'Frame t': 't=2..3 (Occluded)',
                    'Occ Logit': '−2.40 (OCCLUDED)',
                    'Bank Slots': '[t=0*, t=1] (Protected!)',
                    'Output Mask': 'Empty (No Pillar Drift)',
                  },
                },
                {
                  label: 't=4 (Re-emerges from Pillar)',
                  status: 'ok',
                  summary: 'Memory Attention matches emerging skater against clean t=0* & t=1 memories; track resumes!',
                  state: {
                    'Frame t': 't=4',
                    'Occ Logit': '+2.60 (Visible)',
                    'Bank Slots': '[t=0*, t=1, t=4]',
                    'Output Mask': 'Skater Mask (IoU 0.91)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through Frames 2–3 and Frame 4 carefully. Notice why protecting the FIFO bank during occlusion is so
              decisive: if SAM 2 blindly encoded every frame’s prediction into the bank, an accidental sliver of the
              pillar at <MathFormula tex="t=2" /> would poison the bank at <MathFormula tex="t=3" />, locking the
              tracker onto the pillar forever!
            </p>
          ),
        },
        {
          id: 'sam2-open-vocab-triage',
          title: 'Open-Vocabulary Grounding & Staff Production Segmentation Triage',
          subtitle: 'Stage 4 · Combining Grounding DINO + SAM 2, reasoning masks (LISA), and production pitfalls',
          tag: 'SOTA · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Lookalike distractors in crowds still fool SAM 2’s appearance-heavy memory unless combined with motion/ReID gating; Grounded-SAM 2 turns text into tracked masks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="research" title="Open-Vocabulary &amp; Reasoning Segmentation (2024–2026)">
                <ul>
                  <li>
                    <strong>Grounded-SAM 2:</strong> Run <code>Grounding DINO</code> (or <code>Florence-2</code>) on
                    frame 0 to turn arbitrary text prompts (<code>"damaged cardboard box ."</code>) into bounding boxes,
                    feed those boxes into <code>SAM 2</code> to extract crisp masks and stream them across video frames.
                  </li>
                  <li>
                    <strong>LISA / PixelLM (VLM Reasoning Segmentation):</strong> Fine-tune an LLM-vision model to emit
                    a special <code>&lt;SEG&gt;</code> token whose last-layer hidden state projects directly into SAM’s
                    prompt embedding space—enabling indirect reasoning queries like{' '}
                    <em>&quot;segment the healthiest-looking apple in the basket&quot;</em>.
                  </li>
                </ul>
              </Callout>

              <Callout kind="pitfall" title="Staff Production Triage: SAM 2 Distractor Swaps &amp; Thin Hair Alpha Matte">
                <ul>
                  <li>
                    <strong>Identical-Uniform Distractor Swap (SAM 2.1 Fix):</strong> If two basketball players in
                    identical jerseys cross paths while one is briefly occluded, SAM 2’s spatial memory attention can
                    jump onto the wrong player! Fix: <strong>SAM 2.1</strong> added occlusion-aware multi-object pointer
                    attention + temporal RoPE, or trigger periodic Grounding/ReID re-prompting.
                  </li>
                  <li>
                    <strong>Jagged Edges on Hair / Glass / Fine Wires:</strong> Because SAM’s mask decoder upsamples from
                    a <MathFormula tex="256\times 256" /> logit grid (<MathFormula tex="4\times" /> coarser than 1024px),
                    binary thresholding creates stair-stepped hair edges. For studio green-screen/compositing, pair SAM
                    masks as trimap priors into a dedicated <strong>alpha matting</strong> head (e.g., ViTMatte / MatAnyone).
                  </li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Keep that <MathFormula tex="256\times 256" /> decoder grid resolution in mind whenever someone asks why
              SAM 1/2 struggles on fine translucent hair or spiderwebs compared to dedicated alpha matters: SAM outputs
              hard binary segmentation masks at <MathFormula tex="1/4" /> native resolution, not continuous sub-pixel
              transparency <MathFormula tex="\alpha \in [0, 1]" />.
            </p>
          ),
          references: [
            {
              label: 'SAM 2: Segment Anything in Images and Videos',
              authors: 'Ravi et al.',
              venue: 'ICLR',
              year: 2025,
            },
            {
              label: 'LISA: Reasoning Segmentation via Large Language Model',
              authors: 'Lai et al.',
              venue: 'CVPR',
              year: 2024,
            },
          ],
        },
        {
          id: 'sam2-check',
          title: 'Retrieval Check: SAM 2 Memory Bank & Open-Vocabulary Grounding',
          subtitle: 'Diagnose occlusion drift protection and prompt-to-mask grounding pipelines',
          tag: 'Check · Section 8.2.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You use SAM 2 to segment a cyclist across a 5-minute 1080p video. At minute 2:10, a delivery truck completely blocks the cyclist for 18 frames before the cyclist rides back into view."
              prompt="Which mechanism prevents SAM 2 from consuming unbounded GPU memory over 5 minutes AND prevents the mask from locking onto the truck?"
              options={[
                {
                  id: 'a',
                  label: 'A fixed-size FIFO Memory Bank (O(1) bounded slots keeping prompted + recent frames) paired with an Occlusion Head that suppresses empty masks and skips memory writes while occluded',
                  detail: 'Caps VRAM independently of video length and protects bank purity during occlusion',
                },
                {
                  id: 'b',
                  label: 'Storing full 1024×1024 embeddings for all 9,000 video frames and running global 3D self-attention',
                  detail: 'Explodes VRAM linearly/quadratically with video duration',
                },
                {
                  id: 'c',
                  label: 'Converting SAM 2 into Greedy NMS over per-frame Faster R-CNN bounding boxes',
                  detail: 'SAM 2 uses memory attention on Hiera features, not Faster R-CNN NMS',
                },
                {
                  id: 'd',
                  label: 'Disabling the prompted t=0 frame memory immediately after Frame 1',
                  detail: 'Evicting prompted frames removes the clean anchor and causes long-term drift',
                },
              ]}
              correctId="a"
              explanation="SAM 2 bounds per-frame memory to O(1) via a fixed-capacity FIFO Memory Bank (pinning prompted frames + up to 6 recent frames), and its Occlusion Head predicts negative visibility logits during full occlusion so blank truck frames do not overwrite clean cyclist memories."
            />
          ),
          notes: (
            <p>
              Always verify both ingredients in streaming video segmentation: <strong>bounded FIFO memory</strong> for
              constant runtime/VRAM, and <strong>occlusion-gated bank updates</strong> to survive full disappearances.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sam-prompt-lab-section',
      number: '8.2.3',
      title: 'Interactive Lab: SAM Multi-Mask Prompting & SAM 2 Video Memory',
      depth: 'internals',
      summary:
        'Click nested parts to watch SAM’s 3-mask ambiguity collapse with negative clicks or boxes, and scrub SAM 2 through full video occlusion.',
      prerequisites: ['Sections 8.1.1, 8.2.1, and 8.2.2'],
      terms: ['Segment Anything (SAM)', 'SAM 2', 'Memory Bank', 'Occlusion Head'],
      slides: [
        {
          id: 'sam-prompt-lab-slide',
          title: 'Interactive Lab: SAM Prompt Ambiguity & SAM 2 Streaming Memory',
          subtitle: 'Experiment with positive/negative clicks, box prompts, and occlusion-gated video memory',
          tag: 'Interactive Lab · Section 8.2.3',
          fragments: 0,
          takeaway:
            'A single positive click leaves nested masks ambiguous until a negative click or bounding box disambiguates scale; SAM 2’s occlusion-gated Memory Bank prevents drift.',
          visual: <SegmentationSamPromptLab />,
          notes: (
            <>
              <p>
                <strong>Tab 1 (SAM Prompt):</strong> Start with the single positive click on the strap and inspect the
                near-tie across <em>Subpart (0.86)</em>, <em>Part (0.89)</em>, and <em>Whole (0.84)</em>. Then click{' '}
                <em>Demo: +Strap &amp; −Person</em> or toggle <em>Box Prompt: ON</em> to watch the ambiguity collapse
                cleanly onto the backpack!
              </p>
              <p>
                <strong>Tab 2 (SAM 2 Video):</strong> Scrub frame <MathFormula tex="t" /> from 0 through 5 with{' '}
                <em>SAM 2 Memory Bank: ON</em>, watching the Occlusion Head gate bank writes at <MathFormula tex="t=2,3" />{' '}
                and recover cleanly at <MathFormula tex="t=4" />. Then toggle to <em>Frame-by-Frame SAM 1</em> to observe
                instant drift onto the pillar!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
