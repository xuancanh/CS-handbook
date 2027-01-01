import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { ClipVlmConnectorLab } from './labs/ClipVlmConnectorLab';

function ClipVsSiglipSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="CLIP global softmax all-gather loss versus SigLIP independent pairwise sigmoid loss and SigLIP 2"
    >
      {/* Left: CLIP */}
      <rect x="14" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        A. CLIP (ICML 2021) — Symmetric Batch Softmax
      </text>

      <rect x="30" y="46" width="108" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="84" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Vision ViT(I)
      </text>
      <text x="84" y="84" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L2 norm → z_i
      </text>

      <rect x="30" y="114" width="108" height="52" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="84" y="136" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Text Transf.(T)
      </text>
      <text x="84" y="152" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L2 norm → t_j
      </text>

      <line x1="138" y1="72" x2="174" y2="96" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="138" y1="140" x2="174" y2="112" stroke="var(--teal)" strokeWidth="1.5" />

      <rect x="174" y="54" width="212" height="104" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="280" y="74" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Global B×B Matrix (exp(s/τ))
      </text>
      <text x="280" y="92" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Diagonal (i = j): Pull positive pairs
      </text>
      <text x="280" y="108" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Row + Col Softmax: needs ALL B negatives
      </text>
      <text x="280" y="128" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        Bottleneck: Global All-Gather across
      </text>
      <text x="280" y="142" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        all GPUs at B = 32k–65k!
      </text>

      <text x="208" y="192" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Symmetric Cross-Entropy: 0.5 · (L_i2t + L_t2i)
      </text>

      {/* Right: SigLIP */}
      <rect x="418" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. SigLIP (ICCV 2023) — Independent Pairwise Sigmoid
      </text>

      <rect x="434" y="48" width="164" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="516" y="70" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        No Global Softmax!
      </text>
      <text x="516" y="86" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Each cell (i, j) is binary
      </text>
      <text x="516" y="99" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        y_ij = +1 (diag) or −1
      </text>

      <rect x="612" y="48" width="178" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="701" y="70" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Learnable Bias b ≈ −10
      </text>
      <text x="701" y="86" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Balances 1 pos vs B−1 negs
      </text>
      <text x="701" y="99" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        from step 0 (prevents spike)
      </text>

      <rect x="434" y="120" width="356" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="612" y="140" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Chunked Ring / Local Pairs → Scales to B = 1M cleanly
      </text>
      <text x="612" y="158" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SigLIP 2 (2025): adds captioning decoder + self-distillation (loc/dense!)
      </text>

      <text x="612" y="194" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Loss_ij = −log σ( y_ij · (exp(t)·(z_i·t_j) + b) )
      </text>
    </svg>
  );
}

function VlmConnectorsSvg() {
  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four VLM connector architectures: MLP projection, Q-Former, Perceiver Resampler, and Native Early Fusion"
    >
      {/* 1. MLP Linear / 2-layer */}
      <rect x="14" y="12" width="190" height="218" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="109" y="32" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        1. MLP Projection (LLaVA)
      </text>
      <rect x="28" y="46" width="162" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="109" y="68" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Frozen/Tuned ViT (576)
      </text>
      <line x1="109" y1="82" x2="109" y2="98" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="28" y="98" width="162" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="109" y="117" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Linear → GELU → Linear
      </text>
      <text x="109" y="132" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (or 2×2 Pixel Shuffle → 144)
      </text>
      <line x1="109" y1="142" x2="109" y2="158" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="28" y="158" width="162" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="109" y="179" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        576 (or 144) LLM Tokens
      </text>
      <text x="109" y="214" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Best OCR &amp; spatial fidelity
      </text>

      {/* 2. Q-Former */}
      <rect x="216" y="12" width="190" height="218" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="311" y="32" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        2. Q-Former (BLIP-2)
      </text>
      <rect x="230" y="46" width="162" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="311" y="68" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Frozen ViT (576 patches)
      </text>
      <line x1="311" y1="82" x2="311" y2="98" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="230" y="98" width="162" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="311" y="117" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        32 Learned Queries
      </text>
      <text x="311" y="132" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cross-Attn + BERT-style Self
      </text>
      <line x1="311" y1="142" x2="311" y2="158" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="230" y="158" width="162" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="311" y="179" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Fixed 32 LLM Tokens
      </text>
      <text x="311" y="214" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bottleneck drops dense text!
      </text>

      {/* 3. Perceiver Resampler */}
      <rect x="418" y="12" width="190" height="218" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="513" y="32" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        3. Perceiver (Flamingo)
      </text>
      <rect x="432" y="46" width="162" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="513" y="68" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T Frames × N Patches
      </text>
      <line x1="513" y1="82" x2="513" y2="98" stroke="var(--warn)" strokeWidth="1.5" />
      <rect x="432" y="98" width="162" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="513" y="117" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        64 Latent Queries
      </text>
      <text x="513" y="132" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Attend + Gated Cross-Attn
      </text>
      <line x1="513" y1="142" x2="513" y2="158" stroke="var(--warn)" strokeWidth="1.5" />
      <rect x="432" y="158" width="162" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="513" y="179" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        64 Tokens (Video-Ready)
      </text>
      <text x="513" y="214" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fixed budget for N images/video
      </text>

      {/* 4. Native Early Fusion */}
      <rect x="620" y="12" width="186" height="218" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="713" y="32" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--teal)">
        4. Early Fusion (Fuyu/Chameleon)
      </text>
      <rect x="634" y="46" width="158" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="713" y="68" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Raw Image Patches (or VQ)
      </text>
      <line x1="713" y1="82" x2="713" y2="98" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="634" y="98" width="158" height="44" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="713" y="117" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Linear Patchify Only
      </text>
      <text x="713" y="132" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        NO separate ViT tower!
      </text>
      <line x1="713" y1="142" x2="713" y2="158" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="634" y="158" width="158" height="34" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="713" y="179" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Joint Self-Attn Every Layer
      </text>
      <text x="713" y="214" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unified any-aspect + gen/read
      </text>
    </svg>
  );
}

function HighResOcrAndPopeSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dynamic AnyRes high-resolution tiling for OCR VLMs and POPE object hallucination probing"
    >
      {/* Left: AnyRes / Naive Dynamic Resolution */}
      <rect x="14" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10" fontWeight="700" fill="var(--accent)">
        A. High-Res OCR: AnyRes Tiling vs. Native Dynamic Res
      </text>

      <rect x="30" y="48" width="116" height="92" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="88" y="66" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1344×896 Receipt
      </text>
      <line x1="30" y1="94" x2="146" y2="94" stroke="var(--accent)" strokeDasharray="3 2" />
      <line x1="68" y1="48" x2="68" y2="140" stroke="var(--accent)" strokeDasharray="3 2" />
      <line x1="108" y1="48" x2="108" y2="140" stroke="var(--accent)" strokeDasharray="3 2" />
      <text x="88" y="122" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        3×2 = 6 tiles
      </text>
      <text x="88" y="135" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +1 global thumb
      </text>

      <line x1="146" y1="94" x2="174" y2="94" stroke="var(--accent)" strokeWidth="1.5" />

      <rect x="174" y="48" width="214" height="92" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="281" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Why 336×336 Squashing Fails OCR
      </text>
      <text x="281" y="86" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        8pt invoice digit = 3px tall @ 336px
      </text>
      <text x="281" y="102" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        → illegible inside a 14×14px patch!
      </text>
      <text x="281" y="120" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Qwen2-VL/2.5-VL: Native Dynamic Res
      </text>
      <text x="281" y="133" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        (2D RoPE + M-RoPE, zero crop seams)
      </text>

      <text x="209" y="168" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        InternVL / LLaVA-NeXT insert newline &lt;img&gt; tokens at row ends
      </text>
      <text x="209" y="184" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        so the LLM tracks exact 2D reading order across tables!
      </text>

      {/* Right: POPE & MMVet */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10" fontWeight="700" fill="var(--danger)">
        B. Hallucination Probing: POPE vs. MMVet
      </text>

      <rect x="434" y="48" width="356" height="68" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="448" y="66" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        POPE: &quot;Is there a [object] in the image?&quot; (Yes/No)
      </text>
      <text x="448" y="84" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Random neg: unrelated class  2. Popular neg: top dataset objects
      </text>
      <text x="448" y="100" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Adversarial neg: co-occurring object (e.g. &quot;fork&quot; near &quot;table&quot;)!
      </text>

      <rect x="434" y="128" width="356" height="64" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="448" y="146" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        MMVet: Integrated 6-Capability Evaluation (GPT-4 Graded)
      </text>
      <text x="448" y="164" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Recognition · OCR · Knowledge · Language Gen · Spatial · Math
      </text>
      <text x="448" y="180" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Catches models that cheat single skills without compositional vision
      </text>
    </svg>
  );
}

export const clipSiglipAndVlmConnectorsTopic: Topic = {
  id: 'clip-siglip-and-vlm-connectors',
  number: '9.2',
  title: 'CLIP, SigLIP & Vision-Language Model Connectors',
  summary:
    'Dual-encoder contrastive alignment (CLIP InfoNCE vs. SigLIP pairwise sigmoid), bridging vision patches into LLMs (MLP, Pixel Shuffle, Q-Former, Perceiver, Early Fusion), high-resolution OCR tiling, and POPE/MMVet hallucination diagnostics.',
  status: 'ready',
  sections: [
    {
      id: 'clip-siglip-dual-encoder',
      number: '9.2.1',
      title: 'CLIP & SigLIP: Contrastive Image-Text Alignment',
      depth: 'concept',
      summary:
        'How dual-encoder contrastive pretraining aligns images and natural language onto a shared unit hypersphere, and why SigLIP replaces global softmax with pairwise sigmoid.',
      prerequisites: ['Cross-entropy loss and cosine similarity'],
      terms: ['Dual Encoder', 'InfoNCE', 'Temperature τ', 'SigLIP', 'Sigmoid Bias b', 'Zero-Shot Classification'],
      slides: [
        {
          id: 'clip-vocab-primer',
          title: 'Breaking Out of Closed-Set Image Labels',
          subtitle: 'Stage 1 · Motivating problem & plain-English contrastive alignment primer',
          tag: 'Concept · Foundations',
          fragments: 1,
          takeaway:
            'By training an image encoder and a text encoder to score matching captions above mismatched ones on a unit sphere, CLIP turns raw web captions into open-vocabulary supervision.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Fixed 1,000-Class Softmax Classifiers Break</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A traditional ResNet trained on ImageNet outputs a fixed 1,000-way vector. If a user queries{' '}
                  <em>&quot;broken forklift pallet on wet floor&quot;</em>, the classifier has no output neuron for it!
                  Instead, <strong>CLIP</strong> (Contrastive Language-Image Pre-training) embeds both images and
                  arbitrary text strings into the <strong>same shared embedding space</strong>{' '}
                  <MathFormula tex="\mathcal{S}^{d-1}" />.
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Geometry</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Dual Encoder</strong></span>
                        <span>Separate Vision ViT + Text Transformer</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>L2 Normalization</strong></span>
                        <span><MathFormula tex="\|z\|_2 = 1" />; dot product = cosine sim</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Temperature <span className="mono">τ</span></strong></span>
                        <span>Scales logits <MathFormula tex="s/\tau" /> (sharpens softmax)</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Objectives</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>CLIP InfoNCE</strong></span>
                        <span>Row &amp; column softmax over <span className="mono">B×B</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>SigLIP</strong></span>
                        <span>Pairwise binary sigmoid + bias <span className="mono">b</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Zero-Shot Eval</strong></span>
                        <span>Nearest text prompt embedding wins</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two design details make dual encoders fast in production: at inference time, you can{' '}
                <strong>pre-compute</strong> all text class embeddings once (or index billions of image embeddings in
                HNSW/IVF), because the image and text towers never interact until the final dot product!
              </p>
              <p>
                The trade-off? That late single-vector dot product cannot easily answer fine-grained spatial questions
                like <em>&quot;is the red cup to the left of the blue mug?&quot;</em> — which is why we need full
                Vision-Language Model (VLM) connectors in Section 9.2.2.
              </p>
            </>
          ),
        },
        {
          id: 'clip-vs-siglip-diagram',
          title: 'CLIP Global Softmax vs. SigLIP Pairwise Sigmoid',
          subtitle: 'Stage 2 · Distributed communication bottleneck vs. decoupled pairwise loss',
          tag: 'Concept · Visual Diagram',
          fragments: 0,
          takeaway:
            'SigLIP drops CLIP’s global softmax normalization in favor of independent pairwise binary classification with a learnable negative bias b, scaling effortlessly to huge batches.',
          visual: <ClipVsSiglipSvg />,
          notes: (
            <>
              <p>
                Look closely at the difference between Panel A and Panel B:
              </p>
              <ul>
                <li>
                  <strong>CLIP (Panel A):</strong> Computing the softmax denominator{' '}
                  <MathFormula tex="\sum_{j=1}^{B} \exp(s_{ij}/\tau)" /> forces every GPU to hold all <MathFormula tex="B" />{' '}
                  image and text embeddings via <code>all_gather</code>. At <MathFormula tex="B = 65{,}536" />, the{' '}
                  <MathFormula tex="B \times B" /> float32 matrix alone consumes <strong>17.2 GB per rank</strong>!
                </li>
                <li>
                  <strong>SigLIP (Panel B):</strong> Treats every <MathFormula tex="(i, j)" /> pair independently with
                  sigmoid loss <MathFormula tex="-\log \sigma(y_{ij}(t \cdot s_{ij} + b))" /> where{' '}
                  <MathFormula tex="y_{ij} = +1" /> on the diagonal and <MathFormula tex="-1" /> off-diagonal. Because
                  there is no cross-column softmax sum, GPUs only pass tiny feature chunks around a ring!
                </li>
                <li>
                  <strong>Why bias <MathFormula tex="b \approx -10" /> matters:</strong> In a batch of{' '}
                  <MathFormula tex="4{,}096" />, <MathFormula tex="4{,}095" /> pairs are negative and only{' '}
                  <MathFormula tex="1" /> is positive. Initializing <MathFormula tex="b = -10" /> starts every sigmoid
                  near <MathFormula tex="\sigma(-10) \approx 4.5 \times 10^{-5}" /> so initial gradients are not swamped
                  by millions of trivial negatives.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Learning Transferable Visual Models From Natural Language Supervision (CLIP)',
              authors: 'A. Radford et al.',
              venue: 'ICML',
              year: 2021,
            },
            {
              label: 'Sigmoid Loss for Language Image Pre-Training (SigLIP)',
              authors: 'X. Zhai, B. Mustafa, A. Kolesnikov, L. Beyer',
              venue: 'ICCV',
              year: 2023,
            },
            {
              label: 'SigLIP 2: Multilingual Vision-Language Encoders with Semantic Understanding, Localization, and Dense Features',
              authors: 'M. Tschannen et al.',
              venue: 'arXiv',
              year: 2025,
            },
          ],
        },
        {
          id: 'clip-siglip-worked-example',
          title: 'Worked Example: Hand-Tracing a 3×3 Batch in CLIP vs. SigLIP',
          subtitle: 'Stage 3 · Exact logits, softmax probabilities, and sigmoid losses by hand',
          tag: 'Mechanism · Worked Example',
          fragments: 1,
          takeaway:
            'In CLIP, only the relative gap (s_pos − s_neg)/τ matters; in SigLIP, the absolute threshold (s/τ + b) decides whether a pair crosses zero.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Given Row 1 Similarities for Image 1 (&quot;red kayak&quot;)</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Cosine similarities to 3 captions: <span className="mono">s = [0.82 (match), 0.45, 0.12]</span>. Let
                  inverse temperature <MathFormula tex="1/\tau = 10" /> (<MathFormula tex="\tau = 0.10" />).
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">A. CLIP Row Softmax (<MathFormula tex="z = 10 \cdot s" />)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Scaled logits</span>
                      <span className="mono">[8.20, 4.50, 1.20]</span>
                    </div>
                    <div className="kv-row">
                      <span>Subtract max (8.20)</span>
                      <span className="mono">[0.00, −3.70, −7.00]</span>
                    </div>
                    <div className="kv-row">
                      <span>Exponentials</span>
                      <span className="mono">[1.000, 0.0247, 0.0009]</span>
                    </div>
                    <div className="kv-row">
                      <span>Probability <span className="mono">p₁</span></span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>1 / 1.0256 = 0.975</strong>
                    </div>
                    <div className="kv-row">
                      <span>CLIP loss <span className="mono">−ln(p₁)</span></span>
                      <strong className="mono">0.025 nats</strong>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">B. SigLIP Pairwise (<MathFormula tex="z = 10s - 6" />)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Shifted logits (<span className="mono">b = −6</span>)</span>
                      <span className="mono">[+2.20, −1.50, −4.80]</span>
                    </div>
                    <div className="kv-row">
                      <span>Sigmoid <span className="mono">σ(z)</span></span>
                      <span className="mono">[0.900, 0.182, 0.008]</span>
                    </div>
                    <div className="kv-row">
                      <span>Pos loss (<span className="mono">y=+1</span>)</span>
                      <span className="mono">−ln(0.900) = 0.105</span>
                    </div>
                    <div className="kv-row">
                      <span>Neg losses (<span className="mono">y=−1</span>)</span>
                      <span className="mono">−ln(0.818)=0.201, 0.008</span>
                    </div>
                    <div className="kv-row">
                      <span>Mean row loss</span>
                      <strong className="mono">(0.105+0.201+0.008)/3 = 0.105</strong>
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="SigLIP 2 (2025): Making Contrastive ViTs Dense-Ready">
                  Pure CLIP/SigLIP global pooling loses fine spatial localization. <strong>SigLIP 2</strong> adds a
                  captioning decoder loss (predicting localized text/boxes) plus self-distillation &amp; masked
                  prediction during training — producing vision towers that excel both at zero-shot retrieval and as
                  high-precision VLM backbones!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an important subtlety in that hand calculation: in CLIP, subtracting the row maximum{' '}
                <MathFormula tex="8.20" /> cancels any additive constant <MathFormula tex="b" /> identically! In SigLIP,
                there is no softmax normalization across columns, so <MathFormula tex="b" /> sets the decision boundary{' '}
                <MathFormula tex="s_{\text{boundary}} = -b \cdot \tau" /> (here <MathFormula tex="6 \times 0.10 = 0.60" />):
                pairs above <MathFormula tex="0.60" /> are pushed toward <MathFormula tex="1" />, pairs below{' '}
                <MathFormula tex="0.60" /> toward <MathFormula tex="0" />.
              </p>
            </>
          ),
        },
        {
          id: 'clip-zeroshot-check',
          title: 'Retrieval Check: CLIP Zero-Shot Linear Classifier Equivalence',
          subtitle: 'Stage 4 · Predict → Observe → Explain',
          tag: 'Check · Dual Encoders',
          fragments: 0,
          takeaway:
            'Prompt-ensembling text embeddings creates a zero-shot linear classifier weight matrix W ∈ R^{C×D} directly from natural language.',
          visual: (
            <CheckQuestion
              prompt="You evaluate a frozen CLIP ViT-L/14 on a 50-class defect taxonomy using prompt templates ('a photo of a {class}'). Why is inference speed identical to a standard 50-class linear head regardless of how long the text encoder is?"
              options={[
                {
                  id: 'a',
                  label: 'All 50 normalized text embeddings are pre-computed once and cached as a static (50, D) matrix W, so each image runs only the Vision ViT + one matrix multiply',
                  detail: 'logits = scale * (z_img @ W.T); the text tower does not run per image!',
                },
                {
                  id: 'b',
                  label: 'CLIP discards the text encoder during training and only keeps image clusters',
                },
                {
                  id: 'c',
                  label: 'The Vision ViT runs inside the text tokenizer using cross-attention',
                },
                {
                  id: 'd',
                  label: 'SigLIP requires running the text encoder on every pixel patch',
                },
              ]}
              correctId="a"
              explanation="In dual-encoder retrieval/classification, text class prototypes W ∈ R^{C×D} are L2-normalized and pre-computed offline. At serving time, each incoming frame executes only the Vision encoder followed by a single (1, D) @ (D, C) dot product."
            />
          ),
          notes: (
            <>
              <p>
                This is also why <strong>prompt engineering</strong> (e.g., averaging 80 ImageNet templates like{' '}
                <em>&quot;a blurry photo of a {'{class}'}&quot;</em>, <em>&quot;a cropped photo of a {'{class}'}&quot;</em>)
                boosts CLIP zero-shot accuracy by +3–5% at zero runtime cost: the ensemble is averaged offline into the
                single static matrix <MathFormula tex="W" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'vlm-connectors-architecture',
      number: '9.2.2',
      title: 'VLM Connectors: MLP, Pixel Shuffle, Q-Former, Perceiver & Early Fusion',
      depth: 'mechanism',
      summary:
        'How Vision-Language Models project spatial ViT patches into LLM token space, and the exact trade-offs between token count, KV-cache footprint, and spatial fidelity.',
      prerequisites: ['9.2.1 Dual-encoder CLIP/SigLIP ViT features'],
      terms: ['MLP Linear Projection', 'Pixel Shuffle', 'Q-Former', 'Perceiver Resampler', 'Early Fusion', 'KV Cache'],
      slides: [
        {
          id: 'vlm-connector-vocab',
          title: 'The Modality Bridge Problem: 576 Patches vs. LLM Context',
          subtitle: 'Stage 1 · Motivating problem & plain-English connector vocabulary primer',
          tag: 'Mechanism · Foundations',
          fragments: 1,
          takeaway:
            'A Vision Transformer emits hundreds to thousands of grid patch vectors; the VLM connector decides how many tokens enter the LLM and whether fine 2D geometry survives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why We Need a Connector</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A CLIP/SigLIP Vision ViT outputs a <span className="mono">24×24 = 576</span> sequence of{' '}
                  <span className="mono">d_v = 1024</span> patch embeddings (not just the single pooled CLS vector!).
                  Meanwhile, a 7B/8B LLM expects tokens of width <span className="mono">d_llm = 4096</span>. How do we
                  translate those 576 spatial vectors into the LLM without blowing up memory on multi-image or video
                  inputs?
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Token-Preserving</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>MLP Projection</strong></span>
                        <span>2-layer MLP maps <span className="mono">d_v → d_llm</span> per patch</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Pixel Shuffle (2×2)</strong></span>
                        <span>Concat 4 adjacent patches <span className="mono">(4d_v → d_llm)</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Early Fusion</strong></span>
                        <span>No separate ViT; raw patches enter LLM</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Query-Compressing</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Q-Former (BLIP-2)</strong></span>
                        <span>32–64 learned queries cross-attend ViT</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Perceiver Resampler</strong></span>
                        <span>Fixed latent queries pool video/images</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Visual KV Cost</strong></span>
                        <span>Every visual token occupies LLM KV cache</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of the VLM connector along a single axis: <strong>spatial preservation vs. token compression</strong>.
                If you pass all 576 patches (or 5,760 patches for a 10-tile high-res document!) through a 2-layer MLP,
                every pixel neighborhood keeps its exact coordinates, so OCR and small-object counting thrive — at the
                expense of prefill FLOPs and KV cache.
              </p>
              <p>
                Conversely, if you squeeze an entire image through 32 learned cross-attention queries (`Q-Former`), the
                LLM barely pays any token cost — but asking 32 vectors to carry 200 words of tiny receipt text hits an
                information bottleneck!
              </p>
            </>
          ),
        },
        {
          id: 'vlm-connectors-diagram',
          title: 'Four VLM Connector Architectures Side-by-Side',
          subtitle: 'Stage 2 · Comparing MLP, Q-Former, Perceiver Resampler, and Native Early Fusion',
          tag: 'Mechanism · Architecture',
          fragments: 0,
          takeaway:
            'Modern 2024–2026 frontier VLMs converged away from aggressive Q-Former compression toward Pixel-Shuffle MLPs or Native Early Fusion to preserve dense visual details.',
          visual: <VlmConnectorsSvg />,
          notes: (
            <>
              <p>
                Compare the four architectural paradigms from left to right:
              </p>
              <ol>
                <li>
                  <strong>MLP Projection (LLaVA / InternVL / Qwen-VL):</strong> Simplest and strongest for fine detail.
                  Adding a <strong>2×2 Pixel Shuffle</strong> (space-to-depth) before the MLP merges 4 adjacent patches
                  (<MathFormula tex="576 \to 144" /> tokens), cutting LLM prefill by 4× without losing local 2D order.
                </li>
                <li>
                  <strong>Q-Former (BLIP-2 / InstructBLIP):</strong> Uses a BERT-like transformer where 32 learned query
                  tokens perform self-attention with text and cross-attention with frozen ViT patches. Great for
                  captioning at low token budget, weak at dense OCR or fine spatial grounding.
                </li>
                <li>
                  <strong>Perceiver Resampler (Flamingo / IDEFICS):</strong> Fixed 64 latent queries cross-attend over
                  arbitrarily many images or video frames, emitting a constant 64 visual tokens per frame, injected into
                  gated cross-attention layers inside a frozen LLM.
                </li>
                <li>
                  <strong>Native Early Fusion (Fuyu / Chameleon / modern native omni-models):</strong> Eliminates the
                  separate ViT encoder altogether! Raw image patches (or discrete VQ-VAE tokens) are projected linearly
                  and interleaved directly with text tokens inside one unified transformer.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Visual Instruction Tuning (LLaVA) & Improved Baselines (LLaVA-1.5)',
              authors: 'H. Liu, C. Li, Q. Wu, Y. J. Lee',
              venue: 'NeurIPS / CVPR',
              year: 2024,
            },
            {
              label: 'BLIP-2: Bootstrapping Language-Image Pre-training with Frozen Image Encoders and LLMs',
              authors: 'J. Li, D. Li, S. Savarese, S. Hoi',
              venue: 'ICML',
              year: 2023,
            },
            {
              label: 'Flamingo: a Visual Language Model for Few-Shot Learning',
              authors: 'J.-B. Alayrac et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 'vlm-token-kv-chart',
          title: 'Worked Budget: Visual Token Count & KV Cache on 672×672 AnyRes',
          subtitle: 'Stage 3 · Quantifying LLM memory & OCR trade-off across 5 connector designs',
          tag: 'Mechanism · Cost Model',
          fragments: 1,
          takeaway:
            'For a 5-tile 672×672 image on a 7B GQA LLM (128 KB/token KV cache), pure MLP consumes 360 MB per image while 2×2 Pixel Shuffle drops that to 90 MB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Visual Tokens Emitted for a 5-Tile (2×2 Grid + 1 Global Thumbnail) 672×672 Image"
                defaultScale="linear"
                items={[
                  {
                    label: '1. Pure 2-Layer MLP (LLaVA-NeXT)',
                    sublabel: '5 tiles × 576 patches · 360 MB KV cache',
                    value: 2880,
                    displayValue: '2,880 tok',
                    tone: 'accent',
                  },
                  {
                    label: '2. Native Early Fusion (Patchify)',
                    sublabel: 'All 14×14 patches across 5 tiles · 360 MB KV',
                    value: 2880,
                    displayValue: '2,880 tok',
                    tone: 'teal',
                  },
                  {
                    label: '3. 2×2 Pixel Shuffle + MLP (InternVL)',
                    sublabel: '5 tiles × 144 merged patches · 90 MB KV cache',
                    value: 720,
                    displayValue: '720 tok',
                    tone: 'ok',
                  },
                  {
                    label: '4. Perceiver Resampler (Flamingo)',
                    sublabel: '5 tiles × 64 latent queries · 40 MB KV cache',
                    value: 320,
                    displayValue: '320 tok',
                    tone: 'warn',
                  },
                  {
                    label: '5. Q-Former (BLIP-2)',
                    sublabel: '5 tiles × 32 learned queries · 20 MB KV cache',
                    value: 160,
                    displayValue: '160 tok',
                    tone: 'purple',
                  },
                ]}
                footnote="KV cache assumes a 7B GQA model (32 layers × 8 KV heads × head_dim 128 × 2 tensors × FP16 = 128 KB/token)."
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Why 2×2 Pixel Shuffle Became the Sweet Spot">
                  By reshaping a <MathFormula tex="24 \times 24 \times d_v" /> feature map into{' '}
                  <MathFormula tex="12 \times 12 \times (4 d_v)" /> before the MLP, <strong>zero features are discarded</strong>{' '}
                  — four neighboring patches are simply concatenated along the channel axis, giving a 4× token and
                  KV-cache reduction while keeping exact 2D locality!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Check the exact KV-cache arithmetic: a typical 7B/8B model with Grouped-Query Attention (32 layers, 8 KV
                heads, head dim 128, FP16) stores{' '}
                <MathFormula tex="2 \times 32 \times 8 \times 128 \times 2 = 131{,}072\text{ bytes} = 128\text{ KB}" />{' '}
                per token. Multiply <MathFormula tex="2{,}880 \times 128\text{ KB} = 368{,}640\text{ KB} \approx 360\text{ MB}" />{' '}
                for just a single 672×672 image! On a 16-frame video, pure MLP would hit <MathFormula tex="9{,}216" />{' '}
                tokens (<MathFormula tex="1.15\text{ GB}" /> KV cache per request), making Pixel Shuffle or spatiotemporal
                pooling mandatory.
              </p>
            </>
          ),
        },
        {
          id: 'clip-vlm-connector-lab-slide',
          title: 'Interactive Lab: CLIP / SigLIP & VLM Connector Trade-Offs',
          subtitle: 'Stage 4 · Experiment with temperature, sigmoid bias, batch scaling, and VLM token budgets',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Explore how τ and bias b shape contrastive gradients, and how AnyRes tiling + connector choice trade off KV-cache footprint against OCR fidelity and hallucination risk.',
          visual: <ClipVlmConnectorLab />,
          notes: (
            <>
              <p>
                Try two experiments inside the lab:
              </p>
              <ol>
                <li>
                  In <strong>1. CLIP vs. SigLIP</strong>, switch to SigLIP and drag bias <MathFormula tex="b" /> from{' '}
                  <MathFormula tex="-10" /> up toward <MathFormula tex="0" />: watch how the off-diagonal negative
                  probabilities shoot up and inflate the row loss.
                </li>
                <li>
                  In <strong>2. VLM Connectors &amp; AnyRes</strong>, increase resolution to <span className="mono">1008×1008</span>{' '}
                  (10 tiles) and compare <strong>MLP Linear/2L</strong> vs. <strong>Pixel Shuffle 2×2</strong> vs.{' '}
                  <strong>Q-Former</strong>. Observe the jump from 720 MB KV cache down to 180 MB (Pixel Shuffle) vs.
                  the OCR drop on Q-Former.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'high-res-ocr-and-hallucinations',
      number: '9.2.3',
      title: 'High-Res Document / OCR VLMs & Hallucination Benchmarks (POPE / MMVet)',
      depth: 'sota',
      summary:
        'Dynamic aspect-ratio tiling vs. native dynamic resolution (M-RoPE) for dense document parsing, and diagnosing language-prior object hallucinations with POPE and MMVet.',
      prerequisites: ['9.2.2 VLM Connectors and KV-cache scaling'],
      terms: ['AnyRes', 'Native Dynamic Resolution', 'M-RoPE', 'Object Hallucination', 'POPE', 'MMVet'],
      slides: [
        {
          id: 'ocr-tiling-and-pope-vocab',
          title: 'Why Standard VLMs Go Blind on Documents & Hallucinate Objects',
          subtitle: 'Stage 1 · High-resolution OCR bottlenecks and language-prior bias',
          tag: 'SOTA · Foundations',
          fragments: 1,
          takeaway:
            'Squashing an A4 page into 336×336 erases small text, forcing the LLM decoder to fall back on memorized language priors and hallucinate plausible text or co-occurring objects.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Resolution Blindness (OCR Failure)</div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A scanned 1700×2200 invoice resized to <span className="mono">336×336</span> shrinks every character
                    by <strong>6×</strong>. An 8pt decimal digit (<span className="mono">$14.99</span> vs{' '}
                    <span className="mono">$14.89</span>) becomes 2 blurry pixels — indistinguishable to the ViT!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Language-Prior Hallucination</div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Because the LLM backbone is 10–100× larger than the visual adapter, whenever visual tokens are
                    blurry or over-compressed, the LLM guesses from text statistics (predicting <em>&quot;fork&quot;</em>{' '}
                    next to <em>&quot;dining table&quot;</em> even when none exists!).
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">SOTA Vocabulary Primer</div>
                  <div className="lab-grid-2">
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>AnyRes / Dynamic Grid</strong></span>
                        <span>Slice image into aspect-matched <span className="mono">336²</span> crops</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Native Dynamic Res</strong></span>
                        <span>Pack variable H×W patches directly (Qwen2-VL)</span>
                      </div>
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>POPE Benchmark</strong></span>
                        <span>Yes/No polling: random, popular, adversarial</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>MMVet Benchmark</strong></span>
                        <span>Evaluates 6 integrated vision-language skills</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In production document AI (invoices, receipts, complex tables, engineering schematics), OCR errors and
                hallucinations are two sides of the same coin: if the visual tower cannot resolve a symbol cleanly, an
                autoregressive LLM will still emit a confident, grammatically fluent answer!
              </p>
            </>
          ),
        },
        {
          id: 'ocr-pope-diagram',
          title: 'AnyRes Tiling, Native Dynamic Resolution & POPE/MMVet Design',
          subtitle: 'Stage 2 · How frontier VLMs parse arbitrary aspect ratios and measure groundedness',
          tag: 'SOTA · Architecture & Benchmarks',
          fragments: 0,
          takeaway:
            'AnyRes preserves aspect ratio via crop grids plus a global thumbnail, while Qwen2-VL/2.5-VL remove grid seam artifacts using 2D window attention and Multimodal RoPE (M-RoPE).',
          visual: <HighResOcrAndPopeSvg />,
          notes: (
            <>
              <p>
                Compare the two high-resolution strategies in Panel A:
              </p>
              <ul>
                <li>
                  <strong>Dynamic Crop Tiling (LLaVA-NeXT / InternVL):</strong> Selects the closest aspect-ratio grid
                  (e.g., <MathFormula tex="3 \times 2" /> tiles for a wide landscape document), runs a fixed-size ViT on
                  each crop plus 1 downsampled global thumbnail, and inserts special newline/separator tokens between
                  rows so the LLM keeps 2D layout.
                </li>
                <li>
                  <strong>Native Dynamic Resolution (Qwen2-VL / Qwen2.5-VL):</strong> Replaces fixed-grid positional
                  embeddings with <strong>2D RoPE</strong> in the ViT and <strong>M-RoPE</strong> (decomposing rotary
                  positions into temporal, height, and width IDs) in the LLM. A tall <MathFormula tex="400 \times 2400" />{' '}
                  receipt enters natively with zero padding or tile boundary cuts!
                </li>
              </ul>
              <p>
                In Panel B, <strong>POPE</strong> exposes hallucination cleanly by flipping from open-ended captioning
                (which is hard to score) to balanced Yes/No questions on absent objects — especially{' '}
                <strong>Adversarial</strong> negatives that frequently co-occur in COCO training captions.
              </p>
            </>
          ),
          references: [
            {
              label: 'Evaluating Object Hallucination in Large Vision-Language Models (POPE)',
              authors: 'Y. Li, Y. Du, K. Zhou, J. Wang, W. X. Zhao, J.-R. Wen',
              venue: 'EMNLP',
              year: 2023,
            },
            {
              label: 'MM-Vet: Evaluating Large Multimodal Models for Integrated Capabilities',
              authors: 'W. Yu, Z. Yang, L. Li, J. Wang, K. Lin, Z. Liu, X. Wang, L. Wang',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'Qwen2-VL: Enhancing Vision-Language Model Perception of the World at Any Resolution',
              authors: 'P. Wang et al.',
              venue: 'arXiv',
              year: 2024,
            },
          ],
        },
        {
          id: 'pope-diagnostic-trace',
          title: 'Worked Diagnostic Trace: Catching Language-Prior Hallucination on POPE',
          subtitle: 'Stage 3 · Tracing Precision, Recall, and Yes-Ratio across POPE splits',
          tag: 'Mechanism · Diagnostic Trace',
          fragments: 0,
          takeaway:
            'A model with 95% Recall and 58% Precision (Yes-Ratio = 78%) is not perceiving objects — it is blindly answering "Yes" whenever the LLM prior expects an object.',
          visual: (
            <StateTrace
              title="POPE Evaluation Trace (50% Ground-Truth Positive, 50% Negative)"
              columns={['Metric / Split', 'Observed Value', 'Diagnosis']}
              steps={[
                {
                  label: '1. Strong Grounded VLM (AnyRes + 2×2 Pixel Shuffle)',
                  status: 'ok',
                  summary: 'Balanced Yes-Ratio near 50% across Random, Popular, and Adversarial splits.',
                  state: {
                    'POPE Random F1': '89.6% (Yes-Ratio 49.2%)',
                    'POPE Popular F1': '87.4% (Yes-Ratio 50.8%)',
                    'POPE Adversarial F1': '85.1% (Yes-Ratio 52.1%)',
                    'MMVet Integrated Score': '62.4 (OCR + Spatial strong)',
                  },
                },
                {
                  label: '2. Over-Compressed Connector (16Q Resampler)',
                  status: 'fault',
                  summary: 'Small background objects vanish in the 16-query bottleneck; LLM guesses from co-occurrence.',
                  state: {
                    'POPE Random F1': '84.2% (Yes-Ratio 56.0%)',
                    'POPE Popular F1': '76.8% (Yes-Ratio 65.4%)',
                    'POPE Adversarial F1': '69.3% (Precision drops to 57%!)',
                    'MMVet Integrated Score': '39.1 (OCR collapses)',
                  },
                },
                {
                  label: '3. Visual-Grounding Post-Training (DPO / Contrastive Decoding)',
                  status: 'ok',
                  summary: 'Contrastive decoding subtracts unconditioned/distorted-image logits, cutting Yes-bias.',
                  state: {
                    'POPE Random F1': '90.4% (Yes-Ratio 49.8%)',
                    'POPE Popular F1': '88.9% (Yes-Ratio 50.2%)',
                    'POPE Adversarial F1': '86.8% (Precision +7.4 pts)',
                    'MMVet Integrated Score': '64.8 (balanced grounding)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Always inspect <strong>Yes-Ratio</strong> alongside F1 on POPE! Since ground-truth labels are exactly
                50% Yes and 50% No, a heavily biased model can achieve 96% Recall by saying &quot;Yes&quot; 80% of the
                time — which looks tolerable on Random negatives if you only check Recall, until Adversarial Precision
                exposes the hallucination.
              </p>
            </>
          ),
        },
        {
          id: 'ocr-hallucination-triage-check',
          title: 'Staff Production Triage & Retrieval Check',
          subtitle: 'Stage 4 · Document VLM failure modes & Predict → Observe → Explain',
          tag: 'Check · Production Triage',
          fragments: 1,
          takeaway:
            'When OCR accuracy fails on tall receipts or POPE Adversarial Precision collapses, check aspect-ratio distortion, token compression ratio, and visual-vs-text attention entropy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Callout kind="pitfall" title="Aspect-Ratio Squashing & Seam Splitting">
                  Never force a <span className="mono">1:5</span> tall receipt into a <span className="mono">1:1</span>{' '}
                  square ViT, and beware naive grid slicing that cuts straight through a line of numbers! Add overlapping
                  tile margins or use native 2D-RoPE dynamic resolution.
                </Callout>
                <Callout kind="production" title="Mitigating Hallucinations in Prod">
                  Pair <strong>token-preserving connectors</strong> (Pixel Shuffle 2×2) with{' '}
                  <strong>Visual Contrastive Decoding</strong> or grounding DPO on hard negative pairs, and verify
                  on both <strong>POPE-Adversarial</strong> and <strong>MMVet</strong> before shipping.
                </Callout>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="A deployed document-parsing VLM achieves 91% F1 on POPE-Random, but drops to 64% F1 (with 81% Yes-Ratio) on POPE-Adversarial and misreads small decimal prices on tall invoices. Which root cause explains BOTH symptoms?"
                  options={[
                    {
                      id: 'a',
                      label: 'The LLM vocabulary is missing the token for numbers',
                    },
                    {
                      id: 'b',
                      label: 'SigLIP temperature τ is too low during CLIP evaluation',
                    },
                    {
                      id: 'c',
                      label: 'VideoMAE tube masking was accidentally enabled on static PDFs',
                    },
                    {
                      id: 'd',
                      label: 'Low-res squashing plus an aggressive connector bottleneck starves the LLM of fine visual evidence, forcing reliance on language priors',
                      detail: 'Without crisp visual tokens, small digits blur out and the LLM guesses co-occurring objects ("Yes")',
                    },
                  ]}
                  correctId="d"
                  explanation="Both dense OCR failure and Adversarial POPE Yes-bias trace to visual evidence starvation: resizing tall receipts into low-resolution squares and compressing patches aggressively forces the LLM to guess text and co-occurring objects from its language prior."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the three themes of Chapter 9 connect: <strong>VideoMAE</strong> teaches us how
                spatiotemporal redundancy works; <strong>CLIP / SigLIP</strong> aligns images and text onto a shared
                hypersphere; and <strong>VLM connectors + dynamic high-res tiling</strong> determine whether the
                downstream LLM actually sees crisp fine-grained pixels or hallucinates from text statistics.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
