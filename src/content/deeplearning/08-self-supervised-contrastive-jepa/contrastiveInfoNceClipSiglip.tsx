import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

const INFONCE_CLIP_CODE = `def symmetric_clip_infonce(img_feats, txt_feats, logit_scale, max_scale=100.0):
    # img_feats, txt_feats: (B, D) raw encoder outputs from vision & text towers
    # 1. Project onto unit hypersphere S^{D-1} so dot product == cosine similarity
    z_img = F.normalize(img_feats, dim=-1)                # (B, D), ||z_i||_2 = 1
    z_txt = F.normalize(txt_feats, dim=-1)                # (B, D), ||z_j||_2 = 1

    # 2. Learnable inverse temperature scale = 1/tau, clamped to prevent logit explosion
    scale = logit_scale.exp().clamp(max=max_scale)        # scalar in (0, 100]

    # 3. Pairwise similarity matrix (requires all-gather across GPUs in DDP!)
    logits_i2t = scale * (z_img @ z_txt.transpose(-2, -1))  # (B, B)
    logits_t2i = logits_i2t.transpose(-2, -1)               # (B, B)

    # 4. Matched pairs sit strictly on the diagonal: y = [0, 1, ..., B-1]
    labels = torch.arange(z_img.shape[0], device=z_img.device)
    loss_i2t = F.cross_entropy(logits_i2t, labels)
    loss_t2i = F.cross_entropy(logits_t2i, labels)
    return 0.5 * (loss_i2t + loss_t2i)`;

function PixelVsLatentEntropySvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of pixel-level reconstruction wasting capacity on high-frequency entropy versus joint-embedding latent prediction"
    >
      {/* Left panel: Pixel-Space Reconstruction */}
      <rect x="14" y="10" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        A. Pixel-Space MSE / L2 Reconstruction
      </text>

      <rect x="28" y="46" width="106" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="81" y="68" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Input Frame x
      </text>
      <text x="81" y="84" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        car + tree leaves
      </text>
      <text x="81" y="96" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + water ripples
      </text>

      <line x1="134" y1="75" x2="156" y2="75" stroke="var(--danger)" strokeWidth="1.5" />
      <rect x="156" y="46" width="96" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="204" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Decoder D(z)
      </text>
      <text x="204" y="86" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        must guess RGB
      </text>

      <line x1="252" y1="75" x2="274" y2="75" stroke="var(--danger)" strokeWidth="1.5" />
      <rect x="274" y="46" width="114" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="331" y="68" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        E[y | x] (blur!)
      </text>
      <text x="331" y="84" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        averages modes
      </text>
      <text x="331" y="96" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        loss = ||ŷ − y||₂²
      </text>

      <rect x="28" y="120" width="360" height="70" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="139" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Information Budget Breakdown (100% pixels):
      </text>
      <rect x="42" y="148" width="68" height="16" rx="3" fill="var(--ok)" />
      <rect x="110" y="148" width="264" height="16" rx="3" fill="var(--danger)" />
      <text x="76" y="159" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        ~20%
      </text>
      <text x="242" y="159" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        ~80% unpredictable texture / noise
      </text>
      <text x="42" y="179" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        High-freq bits dominate gradients over object geometry
      </text>

      {/* Right panel: Joint-Embedding Latent Space */}
      <rect x="418" y="10" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="432" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Joint-Embedding Latent Space (SSL / JEPA)
      </text>

      <rect x="432" y="46" width="112" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="488" y="68" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Two Views x, y
      </text>
      <text x="488" y="84" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        same car, shifted
      </text>
      <text x="488" y="96" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        leaves &amp; lighting
      </text>

      <line x1="544" y1="75" x2="566" y2="75" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="566" y="46" width="96" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Encoder f_θ
      </text>
      <text x="614" y="86" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        drops noise z
      </text>

      <line x1="662" y1="75" x2="684" y2="75" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="684" y="46" width="108" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="738" y="68" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Abstract s_x, s_y
      </text>
      <text x="738" y="84" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        in S^(d−1) or R^d
      </text>
      <text x="738" y="96" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        no pixel decoder!
      </text>

      <rect x="432" y="120" width="360" height="70" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="446" y="139" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Invariant Representation Property:
      </text>
      <text x="446" y="157" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        H(x | semantics) ≈ huge  →  discarded by encoder f_θ
      </text>
      <text x="446" y="176" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Trade-off: must prevent collapse f_θ(x) ≡ constant!
      </text>
    </svg>
  );
}

function HypersphereContrastiveSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable unit hypersphere InfoNCE geometry comparing tau=0.50 and tau=0.07 gradient concentration"
    >
      {/* Left: Unit circle */}
      <rect x="14" y="10" width="268" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        A. Unit Circle S¹ (||z||₂ = 1)
      </text>
      <circle cx="148" cy="112" r="62" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="76" y1="112" x2="220" y2="112" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="148" y1="42" x2="148" y2="182" stroke="var(--border)" strokeDasharray="3 3" />

      {/* Anchor at 0 deg */}
      <circle cx="210" cy="112" r="5.5" fill="var(--accent)" />
      <text x="220" y="115" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        q (anchor)
      </text>

      {/* Positive at cos=0.80 -> sin=0.60 */}
      <circle cx={148 + 62 * 0.8} cy={112 - 62 * 0.6} r="5.5" fill="var(--ok)" />
      <text x="190" y="65" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        k⁺ (0.80)
      </text>

      {/* Hard neg cos=0.60 -> sin=-0.80 */}
      <circle cx={148 + 62 * 0.6} cy={112 + 62 * 0.8} r="5.5" fill="var(--danger)" />
      <text x="176" y="176" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        k₁⁻ (0.60)
      </text>

      {/* Orth neg cos=0.00 */}
      <circle cx="148" cy="50" r="4.5" fill="var(--warn)" />
      <text x="116" y="45" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        k₂⁻ (0.00)
      </text>

      {/* Far neg cos=-0.50 -> sin=-0.866 */}
      <circle cx={148 - 62 * 0.5} cy={112 + 62 * 0.866} r="4.5" fill="var(--text-muted)" />
      <text x="48" y="174" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        k₃⁻ (−0.50)
      </text>

      <text x="148" y="194" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        s = [0.80, 0.60, 0.00, −0.50]
      </text>

      {/* Right: Worked Table τ=0.50 vs τ=0.07 */}
      <rect x="298" y="10" width="508" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="314" y="30" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        B. Worked Softmax &amp; Gradient Comparison (τ = 0.50 vs. τ = 0.07)
      </text>

      <rect x="312" y="44" width="480" height="22" rx="4" fill="var(--bg-subtle)" />
      <text x="324" y="58" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Key</text>
      <text x="400" y="58" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">τ=0.50 z=s/τ</text>
      <text x="498" y="58" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">p_k (∇s_k)</text>
      <text x="606" y="58" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">τ=0.07 z=s/τ</text>
      <text x="704" y="58" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">p_k (∇s_k)</text>

      {[
        ['k⁺ (0.80)', '1.60', '0.514 (−0.973)', '11.43', '0.946 (−0.776)', 'var(--ok)'],
        ['k₁⁻ (0.60)', '1.20', '0.344 (+0.689)', '8.57', '0.054 (+0.776)', 'var(--danger)'],
        ['k₂⁻ (0.00)', '0.00', '0.104 (+0.207)', '0.00', '0.000 (+0.000)', 'var(--warn)'],
        ['k₃⁻ (−0.5)', '−1.00', '0.038 (+0.076)', '−7.14', '0.000 (+0.000)', 'var(--text-muted)'],
      ].map((r, i) => {
        const y = 84 + i * 24;
        return (
          <g key={r[0]}>
            <line x1="312" y1={y + 8} x2="792" y2={y + 8} stroke="var(--border)" strokeWidth="0.8" />
            <text x="324" y={y} fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill={r[5]}>
              {r[0]}
            </text>
            <text x="400" y={y} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">{r[1]}</text>
            <text x="498" y={y} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">{r[2]}</text>
            <text x="606" y={y} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">{r[3]}</text>
            <text x="704" y={y} fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill={i === 1 ? 'var(--danger)' : 'var(--text-secondary)'}>
              {r[4]}
            </text>
          </g>
        );
      })}

      <rect x="312" y="170" width="480" height="22" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="552" y="184" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        At τ = 0.07: L = 0.056 nats — 100% of negative repulsion hits k₁⁻ (hard negative)!
      </text>
    </svg>
  );
}

function SimclrVsMocoSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Architecture comparison between SimCLR in-batch contrastive learning and MoCo momentum encoder with FIFO queue"
    >
      {/* Left: SimCLR */}
      <rect x="14" y="10" width="388" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10" fontWeight="700" fill="var(--accent)">
        A. SimCLR (ICML 2020) — Large-Batch End-to-End
      </text>

      <rect x="30" y="52" width="76" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="68" y="70" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x_i → view1</text>
      <text x="68" y="83" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">crop+jitter</text>

      <rect x="30" y="114" width="76" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="68" y="132" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x_i → view2</text>
      <text x="68" y="145" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">blur+color</text>

      <line x1="106" y1="72" x2="128" y2="72" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="106" y1="134" x2="128" y2="134" stroke="var(--accent)" strokeWidth="1.4" />

      <rect x="128" y="52" width="74" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="165" y="70" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">f_θ (ViT)</text>
      <text x="165" y="83" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">shared h₁</text>

      <rect x="128" y="114" width="74" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="165" y="132" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">f_θ (ViT)</text>
      <text x="165" y="145" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">shared h₂</text>

      <line x1="202" y1="72" x2="222" y2="72" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="202" y1="134" x2="222" y2="134" stroke="var(--accent)" strokeWidth="1.4" />

      <rect x="222" y="52" width="68" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="256" y="70" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">MLP g(h)</text>
      <text x="256" y="83" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">drop @eval</text>

      <rect x="222" y="114" width="68" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="256" y="132" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">MLP g(h)</text>
      <text x="256" y="145" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">drop @eval</text>

      <line x1="290" y1="72" x2="310" y2="96" stroke="var(--ok)" strokeWidth="1.4" />
      <line x1="290" y1="134" x2="310" y2="110" stroke="var(--ok)" strokeWidth="1.4" />

      <rect x="310" y="76" width="76" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="348" y="99" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">NT-Xent</text>
      <text x="348" y="112" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">2N−2 negs</text>
      <text x="348" y="123" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">in-batch</text>

      <text x="208" y="182" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Needs large N (4096–8192) &amp; global SyncBN / all-gather
      </text>

      {/* Right: MoCo */}
      <rect x="418" y="10" width="388" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="432" y="30" fontSize="10" fontWeight="700" fill="var(--teal)">
        B. MoCo (CVPR 2020) — Momentum Dictionary Queue
      </text>

      <rect x="434" y="52" width="84" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="476" y="70" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">f_θq (SGD)</text>
      <text x="476" y="83" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">query q (grad)</text>

      <rect x="434" y="114" width="84" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="476" y="132" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">f_θk (EMA)</text>
      <text x="476" y="145" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">stop-grad k⁺</text>

      <line x1="476" y1="92" x2="476" y2="114" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="3 2" />
      <text x="484" y="106" fontSize="6.7" fontFamily="var(--font-mono)" fill="var(--warn)">m=0.999</text>

      <line x1="518" y1="72" x2="560" y2="72" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="518" y1="134" x2="560" y2="134" stroke="var(--warn)" strokeWidth="1.4" />

      <rect x="560" y="52" width="102" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="611" y="70" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">q · k⁺ (pos)</text>
      <text x="611" y="83" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">B pairs</text>

      <rect x="560" y="114" width="102" height="40" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="611" y="132" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">FIFO Queue</text>
      <text x="611" y="145" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">K = 65,536 keys</text>

      <line x1="662" y1="72" x2="684" y2="96" stroke="var(--ok)" strokeWidth="1.4" />
      <line x1="662" y1="134" x2="684" y2="110" stroke="var(--teal)" strokeWidth="1.4" />

      <rect x="684" y="76" width="104" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="736" y="99" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">InfoNCE</text>
      <text x="736" y="112" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">decouples K</text>
      <text x="736" y="123" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">from batch B!</text>

      <text x="612" y="182" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Consistent keys via θ_k ← m·θ_k + (1−m)·θ_q (enqueue/dequeue)
      </text>
    </svg>
  );
}

function ClipVsSiglipSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of CLIP global softmax cross-entropy all-gather bottleneck versus SigLIP independent pairwise sigmoid loss and SigLIP 2 recipe"
    >
      {/* CLIP */}
      <rect x="14" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="142" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        CLIP (ICML 2021)
      </text>
      <rect x="30" y="44" width="224" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="142" y="64" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Global Row/Col Softmax
      </text>
      <text x="142" y="80" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        all-gather N×N across nodes
      </text>
      <text x="142" y="93" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        τ learnable, clamped ≥ 0.01
      </text>
      <text x="142" y="126" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Comm: 2× all-gather + sync Z
      </text>
      <text x="142" y="144" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Weak at small B &amp; dense tasks
      </text>
      <text x="142" y="168" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        400M image-text pairs (WIT)
      </text>

      {/* SigLIP */}
      <rect x="284" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="410" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--teal)">
        SigLIP (ICCV 2023)
      </text>
      <rect x="300" y="44" width="220" height="58" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="410" y="64" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Pairwise Sigmoid Loss
      </text>
      <text x="410" y="80" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        −log σ(y_ij·(t·x_iᵀy_j + b))
      </text>
      <text x="410" y="93" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        init t = 10 (t′=log 10), b = −10
      </text>
      <text x="410" y="126" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Comm: chunked ring exchange
      </text>
      <text x="410" y="144" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        No global Z; strong @ small B
      </text>
      <text x="410" y="168" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Scales effortlessly to B = 32k+
      </text>

      {/* SigLIP 2 */}
      <rect x="550" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="678" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        SigLIP 2 (arXiv 2025)
      </text>
      <rect x="566" y="44" width="224" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="678" y="64" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unified Multimodal Recipe
      </text>
      <text x="678" y="80" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sigmoid + Captioning (LocCa)
      </text>
      <text x="678" y="93" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + Self-Distill + Masked Pred
      </text>
      <text x="678" y="126" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        NaFlex: native aspect ratio
      </text>
      <text x="678" y="144" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fixes dense + localization gap
      </text>
      <text x="678" y="168" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ViT-B (86M) → So400m → g (1B)
      </text>
    </svg>
  );
}

export const contrastiveInfoNceClipSiglipTopic: Topic = {
  id: 'dl-08-contrastive-infonce-clip-siglip',
  number: '8.1',
  title: 'Contrastive Learning, InfoNCE Bounds & Multimodal Hypersphere Alignment',
  summary:
    'Why pixel-space reconstruction wastes bits on stochastic high-frequency entropy; InfoNCE objective, density-ratio derivation, log(K) mutual information bounds, and temperature gradients; SimCLR vs. MoCo architectures, Wang & Isola alignment/uniformity on S^{d-1}, dimensional collapse & modality gaps; and multimodal dual encoders from CLIP to SigLIP and SigLIP 2 (2025).',
  status: 'ready',
  sections: [
    {
      id: 'dl-08-pixel-entropy-infonce-bounds',
      number: '8.1.1',
      title: 'Why Pixel Reconstruction Wastes Bits & InfoNCE First Principles',
      depth: 'concept',
      summary:
        'Start from raw RGB Shannon entropy vs. invariant semantics, hand-trace a 4-sample InfoNCE cosine example at τ = 0.50 vs. τ = 0.07, prove the log(K) mutual information lower bound, and derive exact temperature-scaled hard-negative gradients.',
      prerequisites: ['Cross-entropy loss', 'Shannon entropy & mutual information', 'L2 normalization'],
      terms: ['Self-Supervised Learning (SSL)', 'InfoNCE', 'Mutual Information Bound', 'Temperature τ', 'Hard-Negative Mining'],
      slides: [
        {
          id: 'pixel-reconstruction-entropy-waste',
          title: 'Why Pixel Reconstruction Wastes Bits on High-Frequency Entropy',
          subtitle: 'Stage 1 · Intuition before equations — generative pixels vs. abstract representations',
          tag: 'First Principles · Information Bottleneck',
          fragments: 1,
          takeaway:
            'In natural images and video, high-frequency unpredictable detail dominates pixel entropy H(X); L2 pixel loss averages multimodal futures into blur and starves semantic gradients.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>Quick Definitions:</strong>{' '}
                <strong>SSL</strong> (Self-Supervised Learning) derives training targets directly from unlabeled data rather than human labels.{' '}
                <strong>JEPA</strong> (Joint-Embedding Predictive Architecture) predicts abstract latent embeddings rather than raw RGB pixels.{' '}
                <strong>MSE / L₂</strong> is squared pixel error; <MathFormula tex="H(y \mid x)" /> is conditional Shannon entropy (unpredictable bits remaining).
              </div>
              <PixelVsLatentEntropySvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Core SSL Insight: Representation ≠ Generation">
                  If your goal is <em>understanding</em> ("is a car approaching?"), forcing a decoder to predict every
                  blade of grass, sensor noise grain, and wave ripple wastes the majority of model capacity on
                  unpredictable residual entropy <MathFormula tex="H(y \mid \text{semantics})" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panel A of the diagram first. Imagine predicting the next frame of a rainy street scene:
                the car follows crisp Newtonian motion (roughly 20% of the information budget, high semantic value),
                while ten thousand swaying tree leaves, sensor noise, and wet-asphalt ripples behave stochastically
                (roughly 80%). Under Mean Squared Error (<MathFormula tex="\text{MSE} / L_2" />), the Bayes-optimal
                prediction is the conditional mean <MathFormula tex="\hat{y} = \mathbb{E}[y \mid x]" /> — a blurry
                superposition of plausible leaf positions whose gradients drown out object identity.
              </p>
              <p>
                Now look at Panel B. Joint-embedding SSL and JEPA skip the pixel decoder completely: an encoder{' '}
                <MathFormula tex="f_\theta" /> maps two views <MathFormula tex="x, y" /> straight into an abstract
                representation space where unpredictable nuisance detail <MathFormula tex="z" /> can be safely
                discarded. The fundamental catch is <strong>representation collapse</strong>: without a pixel decoder
                anchoring outputs to input variation, nothing stops <MathFormula tex="f_\theta(x) \equiv \mathbf{c}" />.
                Every family in this chapter — contrastive, non-contrastive, self-distilled, and JEPA — is defined by
                how it defeats that trivial shortcut.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Path Towards Autonomous Machine Intelligence',
              authors: 'Y. LeCun',
              venue: 'OpenReview Position Paper',
              year: 2022,
              note: 'Motivated energy-based JEPA architectures over pixel-level generative modeling.',
            },
          ],
        },
        {
          id: 'infonce-worked-hypersphere-example',
          title: 'Contrastive Intuition: Hand-Traceable 4-Sample Unit Circle',
          subtitle: 'Stage 1 · Exact cosine similarities, softmax probabilities & InfoNCE loss in nats',
          tag: 'First Principles · Worked Example',
          fragments: 1,
          takeaway:
            'InfoNCE turns representation learning into (K+1)-way classification on the unit hypersphere S^{d-1}, pulling the positive pair together while pushing K negatives apart.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>Geometry Setup:</strong> Embeddings live on the <strong>unit hypersphere</strong>{' '}
                <MathFormula tex="\mathcal{S}^{d-1} = \{z \in \mathbb{R}^d : \|z\|_2 = 1\}" /> (drawn in 2D as{' '}
                <MathFormula tex="\mathcal{S}^1" />), so dot product equals <strong>cosine similarity</strong>{' '}
                <MathFormula tex="s = \langle q, k\rangle \in [-1, 1]" />. A <strong>positive pair</strong>{' '}
                <MathFormula tex="(q, k^+)" /> comes from two augmented views of the same image;{' '}
                <strong>negative pairs</strong> <MathFormula tex="(q, k_j^-)" /> come from other images.{' '}
                <strong>Temperature</strong> <MathFormula tex="\tau &gt; 0" /> divides logits to control softmax sharpness;{' '}
                <strong>nats</strong> are natural-log loss units (<MathFormula tex="1\text{ nat} \approx 1.443\text{ bits}" />).
              </div>
              <HypersphereContrastiveSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    InfoNCE (Information Noise-Contrastive Estimation) Loss
                  </div>
                  <MathFormula
                    tex="\mathcal{L}_{\text{InfoNCE}}(q, k^+, \{k_j^-\}_{j=1}^K) = -\log \frac{\exp\!\left(\langle q, k^+ \rangle / \tau\right)}{\exp\!\left(\langle q, k^+ \rangle / \tau\right) + \sum_{j=1}^K \exp\!\left(\langle q, k_j^- \rangle / \tau\right)}"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    With <MathFormula tex="\|q\|_2 = \|k\|_2 = 1" />, dot product equals cosine similarity{' '}
                    <MathFormula tex="s \in [-1, 1]" />. Lowering <MathFormula tex="\tau" /> from{' '}
                    <strong>0.50 → 0.07</strong> drops loss from <strong>0.666 nats → 0.056 nats</strong> and shifts
                    100% of negative repulsion onto the hardest negative <MathFormula tex="k_1^-" />!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start on the left in Panel A: place anchor <MathFormula tex="q" /> at cosine 1.0 on the unit circle{' '}
                <MathFormula tex="\mathcal{S}^1" />. Its positive twin <MathFormula tex="k^+" /> sits nearby at cosine
                0.80, while three negatives sit progressively farther away at 0.60 (<MathFormula tex="k_1^-" />), 0.00
                (<MathFormula tex="k_2^-" />), and −0.50 (<MathFormula tex="k_3^-" />). Because every vector has unit
                norm, dot products read straight off as angular similarity.
              </p>
              <p>
                Now read Panel B column by column. At gentle <MathFormula tex="\tau = 0.50" />, logits{' '}
                <MathFormula tex="z = s/\tau" /> are <MathFormula tex="[1.60, 1.20, 0.00, -1.00]" />. Exponentiating
                gives <MathFormula tex="[4.953, 3.320, 1.000, 0.368]" /> (sum <MathFormula tex="9.641" />), so{' '}
                <MathFormula tex="p^+ = 0.514" /> and <MathFormula tex="\mathcal{L} = -\ln(0.514) = 0.666" /> nats;
                notice all three negatives share repulsion gradient (<MathFormula tex="+0.689, +0.207, +0.076" />). Drop{' '}
                <MathFormula tex="\tau" /> to 0.07 (CLIP/SimCLR territory) and logits stretch to{' '}
                <MathFormula tex="[11.43, 8.57, 0.00, -7.14]" />. Relative to the max,{' '}
                <MathFormula tex="k_2^-" /> and <MathFormula tex="k_3^-" /> shrink below <MathFormula tex="10^{-5}" />,
                so loss falls to 0.056 nats and effectively 100% of negative repulsion hits the single hardest neighbor{' '}
                <MathFormula tex="k_1^-" /> (<MathFormula tex="+0.776" />).
              </p>
            </>
          ),
        },
        {
          id: 'infonce-mi-bound-derivation',
          title: 'Formal Theory: InfoNCE Density Ratio & log(K) MI Lower Bound',
          subtitle: 'Stage 2 · Proving I(X; Y) ≥ log(K + 1) − L_InfoNCE and its bias-variance ceiling',
          tag: 'Formal Theory · Derivation',
          fragments: 0,
          takeaway:
            'Optimal InfoNCE recovers the density ratio p(y|x)/p(y) up to a constant, bounding mutual information from below — yet saturates rigidly at log(K + 1) nats.',
          visual: (
            <Derivation
              title="CPC / InfoNCE Mutual Information Lower Bound (Oord et al., 2018)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Bayes-Optimal Multi-Class Softmax Classifier',
                  tex: 'P(d = 0 \\mid x, \\{y_0, \\dots, y_K\\}) = \\frac{p(y_0 \\mid x) \\prod_{j\\neq 0} p(y_j)}{\\sum_{i=0}^K p(y_i \\mid x) \\prod_{j\\neq i} p(y_j)} = \\frac{p(y_0 \\mid x)/p(y_0)}{\\sum_{i=0}^K p(y_i \\mid x)/p(y_i)}',
                  note: 'Given 1 true positive y₀ ~ p(y|x) and K i.i.d. negatives y₁..y_K ~ p(y), the exact posterior probability cancels every marginal product and exposes the pointwise density ratio.',
                },
                {
                  label: 'Optimal Critic Score f*(x, y)',
                  tex: 'f^*(x, y) = \\exp(s^*(x, y)/\\tau) \\propto \\frac{p(y \\mid x)}{p(y)}',
                  note: 'Minimizing cross-entropy over the (K+1) candidates drives the unnormalized critic exp(s/τ) strictly proportional to the mutual information density ratio.',
                },
                {
                  label: 'Substitute Optimal Critic into InfoNCE Loss',
                  tex: '\\mathcal{L}_{\\text{InfoNCE}}^* = -\\mathbb{E}\\!\\left[\\log \\frac{\\frac{p(y_0 \\mid x)}{p(y_0)}}{\\frac{p(y_0 \\mid x)}{p(y_0)} + \\sum_{j=1}^K \\frac{p(y_j \\mid x)}{p(y_j)}}\\right] = \\mathbb{E}\\!\\left[\\log\\!\\left(1 + \\frac{p(y_0)}{p(y_0 \\mid x)} \\sum_{j=1}^K \\frac{p(y_j \\mid x)}{p(y_j)}\\right)\\right]',
                  note: 'Pull the numerator inside the denominator so the positive term becomes 1 and the remaining K terms average over independent marginal draws.',
                },
                {
                  label: 'Apply Law of Large Numbers (K → large) & Rearrange',
                  tex: '\\sum_{j=1}^K \\frac{p(y_j \\mid x)}{p(y_j)} \\approx K \\cdot \\mathbb{E}_{y \\sim p(y)}\\!\\left[\\frac{p(y \\mid x)}{p(y)}\\right] = K \\implies \\mathcal{L}_{\\text{InfoNCE}}^* \\gtrsim \\log(K) - I(X; Y)',
                  note: 'Wait — replacing the finite sum strictly (Jensen inequality on log requires care; exact finite-sample proof in Poole et al. 2019 gives I(X;Y) ≥ log(K+1) − L_InfoNCE).',
                },
                {
                  label: 'Hard Bias Ceiling (Poole et al., ICML 2019)',
                  tex: 'I_{\\text{NCE}}(X; Y) = \\log(K+1) - \\mathcal{L}_{\\text{InfoNCE}} \\le \\min\\!\\big(I(X;Y),\\, \\log(K+1)\\big)',
                  note: 'Because L_InfoNCE ≥ 0, InfoNCE CANNOT estimate more than log(K+1) nats! To track 16 bits (11.09 nats) of MI you need K ≥ 65,535 negatives — explaining high-variance tradeoffs vs. MINE.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle mathematical trap often glossed over in blog posts: in Step 4, Oord et al. (2018)
                sketched an approximate inequality; Poole et al. (ICML 2019, <em>On Variational Bounds of Mutual
                Information</em>) proved the exact, rigorous finite-sample lower bound{' '}
                <MathFormula tex="I(X; Y) \ge \log(K+1) - \mathcal{L}_{\text{InfoNCE}}" /> without any asymptotic
                assumption (by using the <MathFormula tex="1 + \sum" /> normalization).
              </p>
              <p>
                Equally important: Tschannen et al. (ICLR 2020) showed that <strong>tighter MI bounds do not
                automatically produce better linear-probe features</strong>! Encoder inductive bias and negative
                sampling geometry matter just as much as maximizing bits of MI (which can be trivially boosted by
                memorizing random noise pixels via invertible layers).
              </p>
            </>
          ),
          references: [
            {
              label: 'Representation Learning with Contrastive Predictive Coding (CPC)',
              authors: 'A. van den Oord, Y. Li, O. Vinyals',
              venue: 'arXiv:1807.03748',
              year: 2018,
            },
            {
              label: 'On Variational Bounds of Mutual Information',
              authors: 'B. Poole, S. Ozair, A. van den Oord, A. Alemi, G. Tucker',
              venue: 'ICML',
              year: 2019,
            },
          ],
        },
        {
          id: 'temperature-gradient-hard-negatives',
          title: 'Temperature τ Scaling & Implicit Hard-Negative Mining',
          subtitle: 'Stage 2–3 · Exact logit gradient, log(K+1) table & the Uniformity–Tolerance dilemma',
          tag: 'Mechanism · Optimization Dynamics',
          fragments: 1,
          takeaway:
            'Temperature τ controls gradient sharpness directly: small τ magnifies hard-negative repulsion (risking false-negative collisions), while large τ wastes updates on trivial negatives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>Hard-Negative Mining:</strong> Emphasizing negative samples <MathFormula tex="k_j^-" /> that lie
                closest to the anchor (largest cosine similarity <MathFormula tex="s_j^-" />) — the ones most easily
                confused with the positive. InfoNCE performs this <em>implicitly</em> via <MathFormula tex="\tau" /> without
                a separate sampler.
              </div>
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <div className="panel-box">
                  <div className="panel-box-title">Exact InfoNCE Similarity Gradients</div>
                  <MathFormula
                    tex="\frac{\partial \mathcal{L}}{\partial s^+} = -\frac{1 - p^+}{\tau} = -\frac{1}{\tau}\sum_{j=1}^K p_j^-"
                    display
                  />
                  <MathFormula
                    tex="\frac{\partial \mathcal{L}}{\partial s_j^-} = +\frac{p_j^-}{\tau}, \qquad p_j^- = \frac{\exp(s_j^-/\tau)}{\sum_{\text{all}} \exp(s/\tau)}"
                    display
                  />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                    Push and pull <strong>always balance exactly</strong>:{' '}
                    <MathFormula tex="\sum_j \frac{\partial \mathcal{L}}{\partial s_j^-} = \left|\frac{\partial \mathcal{L}}{\partial s^+}\right|" />.
                    Relative weight on negative <MathFormula tex="j" /> scales exponentially as{' '}
                    <MathFormula tex="\exp(s_j^- / \tau)" />!
                  </div>
                </div>
                <MetricChart
                  title="InfoNCE MI Ceiling: log₂(K + 1) Bits vs. Negative Count K"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    { label: 'K = 3 (tiny batch)', value: 2.0, displayValue: '2.00 bits (1.39 nats)', tone: 'danger' },
                    { label: 'K = 255 (B = 128)', value: 8.0, displayValue: '8.00 bits (5.55 nats)', tone: 'warn' },
                    { label: 'K = 4,095 (SimCLR)', value: 12.0, displayValue: '12.00 bits (8.32 nats)', tone: 'accent' },
                    { label: 'K = 32,767 (CLIP)', value: 15.0, displayValue: '15.00 bits (10.40 nats)', tone: 'teal' },
                    { label: 'K = 65,535 (MoCo)', value: 16.0, displayValue: '16.00 bits (11.09 nats)', tone: 'ok' },
                  ]}
                  footnote="Doubling K yields only +1 bit of additional mutual-information headroom — hence hard-negative sharpness (τ) and curation matter hugely."
                />
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Uniformity–Tolerance Dilemma (Wang & Liu, CVPR 2021)">
                  Because InfoNCE treats <em>every</em> other sample in the batch as a negative, semantically identical
                  images (e.g., two different photos of golden retrievers) become <strong>false negatives</strong>. Too
                  small a <MathFormula tex="\tau" /> (e.g., <MathFormula tex="0.02" />) blasts true class neighbors
                  apart, creating sharp hypersphere uniformity at the cost of semantic tolerance.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two equations on the left card together. Every unit of positive pull{' '}
                <MathFormula tex="(1 - p^+)/\tau" /> equals the exact sum of negative pushes{' '}
                <MathFormula tex="\sum_j p_j^- / \tau" />. Because <MathFormula tex="p_j^-" /> contains{' '}
                <MathFormula tex="\exp(s_j^-/\tau)" />, shrinking <MathFormula tex="\tau" /> does <em>two</em> things at
                once: it focuses almost all negative weight onto the nearest neighbor (implicit hard-negative mining),
                and it amplifies overall gradient magnitude by <MathFormula tex="1/\tau" />.
              </p>
              <p>
                Now read the bar chart on the right: jumping from a tiny batch (<MathFormula tex="K=3" />, 2 bits) to
                MoCo's huge queue (<MathFormula tex="K=65{,}535" />, 16 bits) buys logarithmic headroom — doubling{' '}
                <MathFormula tex="K" /> adds only +1 bit of MI ceiling. That explains why choosing{' '}
                <MathFormula tex="\tau" /> carefully matters as much as raw batch size: too large wastes updates on
                easy negatives, while too small (e.g., 0.02) explodes gradients and tears apart true same-class
                neighbors (false negatives). In practice, SimCLR relies on LARS warmup, and CLIP clamps its learnable{' '}
                <MathFormula tex="1/\tau \le 100" /> (<MathFormula tex="\tau \ge 0.01" />).
              </p>
            </>
          ),
        },
        {
          id: 'check-infonce-mi-and-tau',
          title: 'Diagnostic Check: InfoNCE MI Ceiling & Temperature Gradients',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'InfoNCE bounds MI from below up to log(K+1) nats, and shrinking τ concentrates negative repulsion gradients exponentially on the hardest negative — risking false-negative collisions.',
          visual: (
            <CheckQuestion
              scenario="A team trains an image encoder with InfoNCE using batch size B = 64 (so K = 126 in-batch negatives per anchor) and drops temperature τ from 0.20 to 0.02 hoping to push mutual information far beyond 12 nats."
              prompt="Which pair of effects will actually happen mathematically?"
              options={[
                {
                  id: 'a',
                  label: 'The InfoNCE lower bound climbs smoothly past ~20 nats at τ = 0.02 because 1/τ rescales logit margins while repulsion stays uniform across all 126 negatives',
                  detail: 'Wrong: the bound log(K+1) depends strictly on K (here log(127) ≈ 4.84 nats ≈ 7 bits), not τ, and lower τ sharpens gradients rather than flattening them.',
                },
                {
                  id: 'b',
                  label: 'The bound stays capped at log(127) ≈ 4.84 nats regardless of τ, while ∂L/∂s_j⁻ = p_j⁻/τ concentrates repulsion on the hardest negative (false-negative collisions)',
                  detail: 'Correct: Poole et al. (2019) proved I_NCE ≤ log(K+1), completely independent of τ; τ = 0.02 exponentially spikes p_j⁻/τ on the closest negative in cosine space.',
                },
                {
                  id: 'c',
                  label: 'Lowering τ permanently zeroes out the positive gradient ∂L/∂s⁺ because softmax is shift-invariant and saturates all normalized dot products identically',
                  detail: 'Softmax is shift-invariant, NOT scale-invariant; when s⁺ is not already dominating at τ = 0.02, 1/τ actually amplifies the gradient spike sharply.',
                },
                {
                  id: 'd',
                  label: 'Adding an auxiliary pixel MSE decoder breaks through the log(K+1) ceiling because RGB reconstruction directly enforces semantic invariance across negatives',
                  detail: 'Pixel MSE wastes capacity on unpredictable high-frequency entropy and does not alter the negative-sample partition function log(K+1) inside InfoNCE.',
                },
              ]}
              correctId="b"
              explanation="InfoNCE is a (K+1)-way cross-entropy loss, so I_NCE(X; Y) = log(K+1) − L_InfoNCE ≤ log(K+1) ≈ 4.84 nats for K = 126 regardless of τ. Meanwhile, the negative gradient ∂L/∂s_j⁻ = p_j⁻/τ puts exponentially higher weight on the largest negative cosine similarity s_j⁻ as τ → 0.02, turning near-duplicate same-class images into destructive false-negative collisions."
            />
          ),
          notes: (
            <>
              <p>
                In practice, doubling <MathFormula tex="K" /> helps up to a point, while tuning{' '}
                <MathFormula tex="\tau" /> (or learning clamped <MathFormula tex="1/\tau" /> as in CLIP) balances
                hard-negative mining against semantic class tolerance. Next, we compare how SimCLR and MoCo supply large{' '}
                <MathFormula tex="K" /> efficiently.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-08-simclr-moco-hypersphere',
      number: '8.1.2',
      title: 'Contrastive Architectures: SimCLR, MoCo & Hypersphere Geometry',
      depth: 'mechanism',
      summary:
        'Compare SimCLR in-batch NT-Xent vs. MoCo momentum queues, trace exact symmetric PyTorch InfoNCE tensor shapes and the projection head discard trick, prove Wang & Isola alignment/uniformity, and diagnose dimensional collapse + dual-encoder modality gaps.',
      prerequisites: ['Section 8.1.1 (InfoNCE & temperature)', 'EMA updates', 'SVD & covariance spectrum'],
      terms: ['SimCLR', 'MoCo', 'Projection Head', 'Alignment & Uniformity', 'Dimensional Collapse', 'Modality Gap'],
      slides: [
        {
          id: 'simclr-vs-moco-architectures',
          title: 'SimCLR vs. MoCo: Batch Size, Momentum Queues & Stop-Gradient',
          subtitle: 'Stage 3 · Two competing systems designs for supplying massive negative counts K',
          tag: 'Architecture · Contrastive SSL',
          fragments: 1,
          takeaway:
            'SimCLR needs massive synchronized batches (4K–8K) for end-to-end negatives; MoCo decouples K = 65,536 from mini-batch size B via a FIFO queue updated by a slow EMA key encoder.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>Key Terms:</strong> <strong>NT-Xent</strong> (Normalized Temperature-Scaled Cross-Entropy) is
                symmetric InfoNCE over in-batch views. <strong>EMA</strong> (Exponential Moving Average) smoothly blends
                slow target weights <MathFormula tex="\theta_k \leftarrow m\theta_k + (1-m)\theta_q" />.{' '}
                <strong>Stop-gradient</strong> (<MathFormula tex="\mathrm{sg}(u)" />, PyTorch <code>.detach()</code>)
                passes values forward while blocking gradients (<MathFormula tex="\partial \mathrm{sg}(u)/\partial\theta = 0" />).{' '}
                <strong>FIFO queue</strong> is a First-In, First-Out ring buffer caching past keys.
              </div>
              <SimclrVsMocoSvg />
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Throw Away the MLP Projector <span style={{ textTransform: 'none' }}>g(h)</span>?
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In SimCLR (Chen et al., ICML 2020), the loss enforces invariance to heavy augmentations (color
                      jitter, random crop, Gaussian blur) on <MathFormula tex="z = g(h)" />, <strong>destroying</strong>{' '}
                      color/pose information inside <MathFormula tex="z" />. Discarding <MathFormula tex="g" /> and
                      keeping the pre-projector representation <MathFormula tex="h = f_\theta(x)" /> boosts linear-probe
                      ImageNet accuracy by <strong>&gt;10%</strong> because <MathFormula tex="h" /> retains task-useful
                      variation!
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why MoCo Needs Slow EMA (<span style={{ textTransform: 'none' }}>m = 0.999</span>)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A FIFO queue mixes keys encoded across hundreds of past SGD steps. If{' '}
                      <MathFormula tex="\theta_k" /> jumped as fast as <MathFormula tex="\theta_q" />, old queue keys
                      would live in a stale coordinate frame — letting the query trivially spot the fresh positive key
                      by drift alone! Updating <MathFormula tex="\theta_k \leftarrow m\theta_k + (1-m)\theta_q" /> keeps
                      the dictionary geometrically consistent (and MoCo v3 later replaced queues with large-batch ViT
                      stability tricks like freezing patch projection!).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two pipelines before revealing the cards. Look at Panel A: SimCLR generates two augmented
                views of each image, runs both through one shared encoder <MathFormula tex="f_\theta" /> and MLP head{' '}
                <MathFormula tex="g" />, and treats every other augmented image in the mini-batch as a negative (
                <MathFormula tex="2N - 2" /> negatives). Its catch is memory: getting thousands of negatives requires
                huge synchronized batches (4K–8K) with global SyncBN or all-gather.
              </p>
              <p>
                Panel B shows MoCo's clever decoupling: keep a small mini-batch <MathFormula tex="B" /> while reading
                <MathFormula tex="K = 65{,}536" /> past keys from a FIFO ring queue. Crucially, the key encoder{' '}
                <MathFormula tex="f_{\theta_k}" /> uses stop-gradient plus a slow Exponential Moving Average (
                <MathFormula tex="m = 0.999" />) so older queued keys stay in nearly the same coordinate frame as the
                query. Also remember SimCLR's augmentation lesson: dropping color jitter crashes accuracy by over 20%
                because random crops from the same photo share identical color histograms!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Simple Framework for Contrastive Learning of Visual Representations (SimCLR)',
              authors: 'T. Chen, S. Kornblith, M. Norouzi, G. Hinton',
              venue: 'ICML',
              year: 2020,
            },
            {
              label: 'Momentum Contrast for Unsupervised Visual Representation Learning (MoCo)',
              authors: 'K. He, H. Fan, Y. Wu, S. Xie, R. Girshick',
              venue: 'CVPR',
              year: 2020,
            },
          ],
        },
        {
          id: 'pytorch-infonce-code-walkthrough',
          title: 'Symmetric InfoNCE Tensor Trace & Temperature Clamping',
          subtitle: 'Stage 3 · Exact matrix shapes, L2 hypersphere projection & numerical stability',
          tag: 'Internals · Code Walkthrough',
          fragments: 0,
          takeaway:
            'Symmetric InfoNCE computes a single (B, B) similarity matrix via matrix multiply on L2-normalized vectors, clamping exp(logit_scale) ≤ 100 to prevent exploding gradients.',
          visual: (
            <CodeWalkthrough
              title="Symmetric Dual-Encoder InfoNCE (CLIP / SimCLR Pattern)"
              filename="contrastive_loss.py"
              language="python"
              code={INFONCE_CLIP_CODE}
              steps={[
                {
                  title: 'Hypersphere L2 Normalization',
                  lines: [4, 5],
                  tag: 'Shape: (B, D)',
                  explanation:
                    'Projecting both towers onto S^{D−1} forces every embedding to unit norm ||z||₂ = 1. Without this, the encoder could trivially shrink loss by inflating embedding norms instead of learning angular semantics.',
                },
                {
                  title: 'Clamped Learnable Inverse Temperature',
                  lines: [8],
                  tag: 'Stability',
                  explanation:
                    'logit_scale is parameterized as log(1/τ) (initialized to log(1/0.07) ≈ 2.66 in CLIP). Clamping exp(logit_scale) at max = 100 (τ ≥ 0.01) stops sharp logit growth from blowing up BF16/FP16 softmax backward passes.',
                },
                {
                  title: 'Global Similarity Matrix (B × B)',
                  lines: [11, 12],
                  tag: 'O(B²D) + All-Gather',
                  explanation:
                    'Multiplying (B, D) @ (D, B) forms all B² pairwise cosine logits. In multi-node training, z_img and z_txt must be all-gathered across workers so each anchor sees the full global batch of negatives (creating CLIP’s distributed comm bottleneck!).',
                },
                {
                  title: 'Symmetric Diagonal Cross-Entropy',
                  lines: [15, 16, 17, 18],
                  tag: 'Bidirectional',
                  explanation:
                    'Matched pairs occupy diagonal entries (i, i). Averaging row-wise (image→text) and column-wise (text→image) cross-entropy ensures neither modality dominates the gradient budget.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through all four highlighted blocks slowly. First (lines 4–5), <code>F.normalize</code> pins both
                <code>(B, D)</code> feature batches onto the unit hypersphere so the matrix multiply produces pure
                cosine similarities — blocking the shortcut of inflating norms to shrink cross-entropy. Next (line 8),{' '}
                <code>logit_scale.exp().clamp(max=100.0)</code> enforces <MathFormula tex="\tau \ge 0.01" /> so mixed-precision
                softmax never overflows.
              </p>
              <p>
                Lines 11–12 form the full <code>(B, B)</code> pairwise similarity matrix, and lines 15–18 treat the
                diagonal <code>[0, 1, ..., B-1]</code> as ground-truth targets in both directions (image→text and
                text→image) so neither tower hogs the gradient. One classic multi-GPU pitfall in DDP (Distributed Data
                Parallel): plain <code>dist.all_gather</code> severs the autograd graph! Use{' '}
                <code>torch.distributed.nn.functional.all_gather</code> or overwrite the local rank's slice in the
                gathered list so gradients actually flow back to your local encoder.
              </p>
            </>
          ),
        },
        {
          id: 'wang-isola-alignment-uniformity',
          title: 'Wang & Isola (ICML 2020): Alignment vs. Uniformity on S^{d-1}',
          subtitle: 'Stage 2 · Asymptotic geometry decomposition of contrastive representations',
          tag: 'Formal Theory · Hypersphere Geometry',
          fragments: 1,
          takeaway:
            'As K → ∞, InfoNCE asymptotically optimizes two orthogonal hypersphere objectives: pulling positive pairs together (Alignment) and spreading all features uniformly via a Gaussian RBF kernel (Uniformity).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Exact Hypersphere Objectives (Wang &amp; Isola, ICML 2020)</div>
                <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                  <div>
                    <MathFormula
                      tex="\mathcal{L}_{\text{align}}(f; \alpha) = \mathbb{E}_{(x, x^+) \sim p_{\text{pos}}}\!\left[\|f(x) - f(x^+)\|_2^\alpha\right]"
                      display
                    />
                  </div>
                  <div>
                    <MathFormula
                      tex="\mathcal{L}_{\text{uniform}}(f; t) = \log \mathbb{E}_{x, y \stackrel{\text{i.i.d.}}{\sim} p_{\text{data}}}\!\left[e^{-t \|f(x) - f(y)\|_2^2}\right]"
                      display
                    />
                  </div>
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Typical defaults: <MathFormula tex="\alpha = 2, t = 2" />. Minimizing{' '}
                  <MathFormula tex="\mathcal{L}_{\text{uniform}}" /> is minimized uniquely by the{' '}
                  <strong>uniform distribution on <MathFormula tex="\mathcal{S}^{d-1}" /></strong> (maximum entropy /
                  minimal Gaussian potential energy)!
                </div>
              </div>
              <Fragment index={1}>
                <StateTrace
                  title="Hypersphere Geometry Regime Trace (S^{d-1}, α = 2, t = 2)"
                  columns={['Metric / Property', 'Value', 'Transition']}
                  steps={[
                    {
                      label: '1. Complete Point Collapse',
                      status: 'fault',
                      summary: 'All inputs map to the same vector z = c. Perfect alignment, zero information!',
                      state: {
                        'L_align (pull, ↓ better)': '0.000 (trivially perfect)',
                        'L_uniform (spread, ↓ better)': '0.000 (worst possible! exp(0)=1)',
                        'Effective Rank': '1.0 (rank-1 spike)',
                        'Linear Probe Accuracy': 'Chance level (collapsed)',
                      },
                    },
                    {
                      label: '2. Uniform Random Sphere',
                      status: 'normal',
                      summary: 'Features scattered isotropically across S^{d-1} with zero positive attraction.',
                      state: {
                        'L_align (pull, ↓ better)': '2.000 (E[||z_1 − z_2||²] = 2)',
                        'L_uniform (spread, ↓ better)': '−3.85 (near maximal entropy)',
                        'Effective Rank': '≈ D (full sphere)',
                        'Linear Probe Accuracy': 'Poor (no semantic grouping)',
                      },
                    },
                    {
                      label: '3. Optimal Contrastive Balance',
                      status: 'ok',
                      summary: 'Positive views tightly clustered (cos ≈ 0.85) while classes tile the hypersphere uniformly.',
                      state: {
                        'L_align (pull, ↓ better)': '0.300 (tight view invariance)',
                        'L_uniform (spread, ↓ better)': '−3.50 (well-spread clusters)',
                        'Effective Rank': 'High (rich subspace)',
                        'Linear Probe Accuracy': 'Peak SSL transfer',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two equations at the top side by side: <strong>Alignment</strong> measures mean squared
                distance between positive views (smaller means tighter invariance), while <strong>Uniformity</strong>{' '}
                takes the log average Gaussian RBF potential between random data pairs (more negative means features
                spread evenly across <MathFormula tex="\mathcal{S}^{d-1}" />). Because{' '}
                <MathFormula tex="\|u - v\|_2^2 = 2 - 2\langle u, v\rangle" /> on the unit sphere, expanding InfoNCE
                splits directly into Alignment plus Uniformity (with <MathFormula tex="t = 1/(2\tau)" />) as{' '}
                <MathFormula tex="K \to \infty" />!
              </p>
              <p>
                Now step through the three <code>StateTrace</code> regimes. In Step 1 (complete collapse), alignment
                looks deceptively perfect (0.000), yet uniformity hits its worst value (0.000) because{' '}
                <MathFormula tex="\exp(0) = 1" />. Step 2 (random uniform sphere) flips that trade-off: great spread
                (−3.85), awful grouping (2.000). Only Step 3 balances both — tight positive clusters tiling the sphere
                evenly — which is why you must <em>always</em> monitor both curves together.
              </p>
            </>
          ),
          references: [
            {
              label: 'Understanding Contrastive Representation Learning through Alignment and Uniformity',
              authors: 'T. Wang, P. Isola',
              venue: 'ICML',
              year: 2020,
            },
          ],
        },
        {
          id: 'dimensional-collapse-modality-gap',
          title: 'Dimensional Collapse & Dual-Encoder Modality Gap',
          subtitle: 'Stage 4 · Even with negatives, embeddings collapse to low-rank cones!',
          tag: 'Advanced Pathology · Failure Modes',
          fragments: 1,
          takeaway:
            'Jing et al. (ICLR 2022) proved InfoNCE still suffers dimensional collapse (low-rank spectrum) from strong augmentations + implicit regularization, while CLIP towers live in separated cones.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Contrastive Dimensional Collapse (Jing et al., 2022)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <p>
                      Even with explicit negative pairs preventing constant collapse, embedding covariance{' '}
                      <MathFormula tex="\Sigma = \frac{1}{N} Z^\top Z" /> exhibits <strong>dead zero-variance
                      directions</strong> — spanning a lower-dimensional subspace instead of all <MathFormula tex="D" />{' '}
                      axes!
                    </p>
                    <p>
                      <strong>Two proven causes:</strong> (a) <em>strong augmentations</em> force variance along
                      augmented axes to zero whenever augmentation amplitude exceeds inter-sample signal; (b){' '}
                      <em>implicit regularization</em> in multi-layer linear/MLP projectors shrinks smaller singular
                      values exponentially faster than top singular values.
                    </p>
                    <p>
                      <strong>Fix (DirectCLR):</strong> remove the trainable projector matrix and apply contrastive loss
                      directly to a subvector of <MathFormula tex="h" /> (e.g., first 360 of 2048 dims).
                    </p>
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Modality Gap &amp; Cone Effect (Liang et al., 2022)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <p>
                      In CLIP, image embeddings and text embeddings do <strong>not</strong> overlap uniformly on{' '}
                      <MathFormula tex="\mathcal{S}^{d-1}" /> — they occupy two narrow, separated cones offset by a
                      constant vector <MathFormula tex="\Delta = \bar{z}_{\text{img}} - \bar{z}_{\text{txt}}" />!
                    </p>
                    <p>
                      <strong>Why it persists:</strong> random initialization induces an initial narrow cone per deep
                      tower (the <em>cone effect</em>), and InfoNCE only depends on <em>relative</em> dot-product
                      rankings — so shifting both cones closer produces negligible gradient once paired cosines beat
                      mismatched cosines.
                    </p>
                    <p>
                      <strong>Production impact:</strong> naive cross-modal arithmetic or zero-shot cosine thresholding
                      breaks unless you account for <MathFormula tex="\Delta" /> (or subtract per-modality mean).
                    </p>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Forensic Diagnostic: Monitor Effective Rank (erank) Live">
                  Track <MathFormula tex="\mathrm{erank}(\Sigma) = \exp\!\left(-\sum_i \hat{\sigma}_i \log \hat{\sigma}_i\right)" />{' '}
                  where <MathFormula tex="\hat{\sigma}_i = \sigma_i / \sum_j \sigma_j" /> are normalized singular values
                  of batch embeddings. Sudden drops in <MathFormula tex="\mathrm{erank}" /> warn of dimensional collapse
                  long before downstream linear-probe evals finish!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels as two separate ways contrastive embeddings fail to fill the sphere. On the
                left, <strong>dimensional collapse</strong> happens even with thousands of negatives: strong
                augmentations crush variance along augmented axes, while deep projectors implicitly shrink smaller
                singular values of the covariance matrix <MathFormula tex="\Sigma" /> to zero. Dropping the linear
                projector and applying InfoNCE directly to a feature slice (DirectCLR) restores lost rank.
              </p>
              <p>
                On the right, the <strong>modality gap</strong> explains a surprising production quirk in CLIP: a
                matched (image, caption) pair might score cosine <strong>0.28</strong>, while two completely unrelated
                images score <strong>0.62</strong> because each tower starts inside its own narrow cone! Cross-modal
                ranking still works because softmax cancels the shared cone offset within each row, but absolute cosine
                thresholds fail unless you subtract per-modality means. Streaming effective rank{' '}
                <MathFormula tex="\mathrm{erank}(\Sigma)" /> (revealed in the callout) catches collapse early.
              </p>
            </>
          ),
          references: [
            {
              label: 'Understanding Dimensional Collapse in Contrastive Self-supervised Learning',
              authors: 'L. Jing, P. Vincent, Y. LeCun, Y. Tian',
              venue: 'ICLR',
              year: 2022,
            },
            {
              label: 'Mind the Gap: Understanding the Modality Gap in Multi-modal Contrastive Representation Learning',
              authors: 'V. W. Liang, Y. Zhang, Y. Kwon, S. Yeung, J. Y. Zou',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-alignment-uniformity-simclr',
          title: 'Diagnostic Check: Hypersphere Geometry & Projection Head',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Keeping the pre-projector representation h avoids losing augmentation-sensitive semantics, and MoCo decouples negative count K from batch size via an EMA key encoder.',
          visual: (
            <CheckQuestion
              scenario="An engineer deploys a SimCLR-trained ViT encoder for fine-grained bird color classification and also monitors (L_align, L_uniform) during a second run where all embeddings collapse to a single constant vector z = c."
              prompt="Which diagnostic statement is fully accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Evaluate z = g(h) rather than h because the MLP projector concentrates color features, while complete constant collapse drives L_uniform toward −∞',
                  detail: 'Wrong: g(h) explicitly discards color/pose to satisfy color-jitter invariance, and complete collapse sets ||z_i − z_j|| = 0 so L_uniform = log(exp(0)) = 0 (worst possible!).',
                },
                {
                  id: 'b',
                  label: 'Complete collapse drives L_align → 2.0 and L_uniform → −4.0, and MoCo prevents it by updating the key encoder θ_k with exact SGD gradients at every step',
                  detail: 'Wrong: complete collapse drives L_align → 0 and L_uniform → 0, and MoCo updates θ_k via slow stop-gradient EMA (m = 0.999) so past queue keys remain consistent.',
                },
                {
                  id: 'c',
                  label: 'Matched CLIP image-text pairs always exhibit higher absolute cosine similarity than two unrelated images, confirming zero modality gap between encoders',
                  detail: 'Wrong: the cone effect separates image and text cones (Liang et al., 2022), so two unrelated images often share higher cosine similarity (~0.6) than a matched image-text pair (~0.28).',
                },
                {
                  id: 'd',
                  label: 'Discard g(h) and evaluate h = f_θ(x) so color cues stripped by projector invariance survive; constant collapse gives L_align = 0 and worst L_uniform = 0',
                  detail: 'Correct: SimCLR’s nonlinear projector absorbs augmentation invariance, preserving richer features in h, while constant collapse minimizes alignment trivially (0) and maximizes Gaussian RBF energy (log 1 = 0).',
                },
              ]}
              correctId="d"
              explanation="SimCLR's MLP projector g(h) maps features to an invariant subspace where color-jitter/crop information is stripped away — discarding g(h) leaves richer semantic features in h (+10% linear probe). Under complete constant collapse z = c, ||z_i − z_j||₂ = 0 for all pairs, so L_align = 0 (deceptively optimal!) while L_uniform = log(e^0) = 0 (worst possible, vs. ≈ −3.5 when spread on S^{d-1})."
            />
          ),
          notes: (
            <>
              <p>
                Always read <MathFormula tex="\mathcal{L}_{\text{align}}" /> and{' '}
                <MathFormula tex="\mathcal{L}_{\text{uniform}}" /> <em>together</em> — plotting alignment alone hides
                catastrophic collapse!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-08-clip-siglip-multimodal',
      number: '8.1.3',
      title: 'Multimodal Contrastive Alignment: CLIP, SigLIP & SigLIP 2 (2024–2026)',
      depth: 'sota',
      summary:
        'Scale contrastive learning to web-scale vision-language dual encoders: CLIP zero-shot prompt geometry, SigLIP pairwise sigmoid decoupling of batch size and all-gather communication, SigLIP 2 (2025) unified dense + multilingual recipe, and CLIP attribute-binding blind spots.',
      prerequisites: ['Sections 8.1.1–8.1.2 (Symmetric InfoNCE)', 'ViT patch tokenization (Ch 6)'],
      terms: ['CLIP', 'Zero-Shot Transfer', 'SigLIP', 'Pairwise Sigmoid Loss', 'SigLIP 2', 'NaFlex', 'Attribute Binding'],
      slides: [
        {
          id: 'clip-dual-encoder-zero-shot',
          title: 'CLIP Symmetric Dual-Encoder & Zero-Shot Classification Geometry',
          subtitle: 'Stage 3 · Natural language supervision turns classification into nearest-neighbor text retrieval',
          tag: 'Multimodal · Foundation Encoders',
          fragments: 1,
          takeaway:
            'CLIP aligns vision and text towers on S^{d-1} using symmetric InfoNCE over N×N web-scale image-text pairs — turning arbitrary class labels into zero-shot linear classifier weights.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>CLIP</strong> (Contrastive Language-Image Pre-training) uses a <strong>dual encoder</strong>:
                separate vision tower <MathFormula tex="v(\cdot)" /> and text tower <MathFormula tex="t(\cdot)" />{' '}
                projecting both modalities into one shared unit hypersphere. <strong>Zero-shot classification</strong>{' '}
                scores an image directly against embedded class-name prompts — no labeled training on those classes.
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Symmetric Vision–Language Loss &amp; Zero-Shot Linear Head</div>
                <MathFormula
                  tex="\mathcal{L}_{\text{CLIP}} = \frac{1}{2}\!\left[\underbrace{-\frac{1}{N}\sum_{i=1}^N \log \frac{e^{\langle v_i, t_i \rangle/\tau}}{\sum_{j=1}^N e^{\langle v_i, t_j \rangle/\tau}}}_{\mathcal{L}_{I \to T}} + \underbrace{-\frac{1}{N}\sum_{i=1}^N \log \frac{e^{\langle t_i, v_i \rangle/\tau}}{\sum_{j=1}^N e^{\langle t_i, v_j \rangle/\tau}}}_{\mathcal{L}_{T \to I}}\right]"
                  display
                />
                <MathFormula
                  tex="\hat{y}(x) = \arg\max_{c \in \{1,\dots,C\}} \left\langle v(x),\; \mathrm{norm}\!\left(\frac{1}{M}\sum_{m=1}^M t(\text{prompt}_m(c))\right) \right\rangle"
                  display
                />
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Language Beats Fixed 1-Hot Labels
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Supervised ImageNet learns <MathFormula tex="W \in \mathbb{R}^{1000 \times D}" /> over rigid IDs:
                      predicting a novel class requires retraining. In CLIP (Radford et al., ICML 2021), the text
                      encoder <MathFormula tex="t(\cdot)" /> synthesizes dynamic classifier weights{' '}
                      <MathFormula tex="w_c" /> from free-form text (e.g., <em>"a photo of a red panda"</em>), with
                      prompt ensembling reducing polysemy ambiguity.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Batch-Size Coupling &amp; Memory Wall
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      To make the <MathFormula tex="\log(N)" /> bound tight and supply hard negatives, CLIP trains at{' '}
                      <MathFormula tex="N = 32{,}768" />. Every step requires materializing the{' '}
                      <MathFormula tex="N \times N" /> logit matrix (~<strong>1.07 billion</strong> entries = 4.3 GB in
                      FP32 per direction!) and synchronizing row/column softmax denominators globally across hundreds
                      of accelerators.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the top equation generalizes SimCLR to two modalities: instead of matching two
                augmented crops of one image, <MathFormula tex="\mathcal{L}_{I \to T}" /> retrieves the right caption
                among <MathFormula tex="N" /> texts and <MathFormula tex="\mathcal{L}_{T \to I}" /> retrieves the right
                image among <MathFormula tex="N" /> images. Averaging both directions keeps vision and language
                representations moving in lockstep.
              </p>
              <p>
                The second equation shows zero-shot inference as a linear head constructed on the fly: CLIP averages
                80 prompt templates per class (e.g., "a photo of a…", "a close-up of a…") to form rows of an effective
                classifier matrix <MathFormula tex="W_{\text{zs}} \in \mathbb{R}^{C \times D}" />. The catch (right
                card) is systems scale: at <MathFormula tex="N = 32{,}768" />, the logit matrix holds ~1.07 billion
                entries (4.3 GB in FP32 per direction!) with global softmax sync across nodes — motivating SigLIP next.
              </p>
            </>
          ),
          references: [
            {
              label: 'Learning Transferable Visual Models From Natural Language Supervision (CLIP)',
              authors: 'A. Radford, J. W. Kim, C. Hallacy, A. Ramesh, et al.',
              venue: 'ICML',
              year: 2021,
            },
          ],
        },
        {
          id: 'siglip-pairwise-sigmoid-derivation',
          title: 'SigLIP (ICCV 2023): Replacing Softmax with Pairwise Sigmoid',
          subtitle: 'Stage 3–4 · Exact binary logistic loss, b = −10 initialization & chunked ring scaling',
          tag: 'Mechanism · Distributed Scaling',
          fragments: 1,
          takeaway:
            'SigLIP converts global N-way softmax into independent binary classification over every (image_i, text_j) pair, decoupling loss normalization from batch size and eliminating all-gather bottlenecks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">SigLIP Loss Formula (Zhai et al., ICCV 2023)</div>
                <MathFormula
                  tex="\mathcal{L}_{\text{SigLIP}} = -\frac{1}{|\mathcal{B}|} \sum_{i=1}^{|\mathcal{B}|} \sum_{j=1}^{|\mathcal{B}|} \log \frac{1}{1 + \exp\!\left(-y_{ij}\,\big(t\,\langle x_i, y_j \rangle + b\big)\right)}, \qquad y_{ij} = \begin{cases}+1 & i = j \\ -1 & i \neq j\end{cases}"
                  display
                />
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  Learnable inverse temperature <MathFormula tex="t = \exp(t') = 10" /> and scalar bias{' '}
                  <MathFormula tex="b = -10" /> at initialization (no clamp hack needed like CLIP!).
                </div>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Worked Init Trace (<span style={{ textTransform: 'none' }}>t = 10, b = −10</span>)
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <div style={{ color: 'var(--text-muted)' }}>logit z = t·s + b,  σ(u) = 1/(1 + e⁻ᵘ)</div>
                      <div>pos (s = 0.90): z = −1.0 → σ(z) = 0.269, L = 1.313</div>
                      <div>pos (s = 0.50): z = −5.0 → σ(z) = 0.007, L = 5.007</div>
                      <div>neg (s = 0.60): z = −4.0 → σ(−z) = 0.982, L = 0.018</div>
                      <div>neg (s = 0.00): z = −10.0 → σ(−z) = 1.000, L ≈ 0.000</div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Initialize <span style={{ textTransform: 'none' }}>b = −10</span>?
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In a batch of <MathFormula tex="N = 32{,}768" />, there are{' '}
                      <MathFormula tex="32{,}767" /> negatives per single positive! With <MathFormula tex="b = 0" />,
                      step-0 gradients are overwhelmed by easy negatives pushing embeddings apart. Starting at{' '}
                      <MathFormula tex="b = -10" /> immediately suppresses easy negatives (<MathFormula tex="L \approx 0" />)
                      while concentrating early updates on pulling true positives up.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast the equation here with CLIP's softmax: every pair <MathFormula tex="(i, j)" /> is now an
                independent binary classification problem — positive diagonal pairs carry label{' '}
                <MathFormula tex="y_{ij} = +1" /> and off-diagonal negatives carry <MathFormula tex="y_{ij} = -1" />.
                Check the worked init trace on the left card: with <MathFormula tex="t = 10" /> and{' '}
                <MathFormula tex="b = -10" />, an orthogonal negative (<MathFormula tex="s = 0" />) starts at{' '}
                <MathFormula tex="z = -10" />, giving <MathFormula tex="\sigma(-z) = 1.000" /> and near-zero loss!
                That stops 32,767 easy negatives from swamping step-0 gradients.
              </p>
              <p>
                Because there is no global row or column denominator linking pair <MathFormula tex="(i, j)" /> to pair{' '}
                <MathFormula tex="(i, k)" />, distributed training unlocks <em>chunked ring exchange</em>: devices
                pass small text-embedding shards around a ring, compute local sigmoid loss and gradients on the fly,
                and discard the tile immediately — avoiding ever materializing the full{' '}
                <MathFormula tex="N \times N" /> logit matrix.
              </p>
            </>
          ),
          references: [
            {
              label: 'Sigmoid Loss for Language Image Pre-Training (SigLIP)',
              authors: 'X. Zhai, B. Mustafa, A. Kolesnikov, L. Beyer',
              venue: 'ICCV (Oral)',
              year: 2023,
            },
          ],
        },
        {
          id: 'clip-siglip-siglip2-comparison',
          title: '2025 Frontier: SigLIP 2 Unified Recipe & Multimodal Trade-Offs',
          subtitle: 'Stage 5 · Combining sigmoid contrastive alignment, captioning, self-distillation & masked prediction',
          tag: 'SOTA 2025 · SigLIP 2',
          fragments: 1,
          takeaway:
            'SigLIP 2 (Tschannen et al., 2025) unifies SigLIP with captioning (LocCa), self-distillation, masked prediction, and NaFlex aspect-ratio preservation to fix CLIP/SigLIP’s dense localization weakness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ClipVsSiglipSvg />
              <Fragment index={1}>
                <Callout kind="research" title="SigLIP 2 (Tschannen et al., arXiv:2502.14786, Feb 2025)">
                  Pure image-level contrastive encoders excel at global classification and retrieval but underperform on
                  <strong> localization, OCR, and dense pixel tasks</strong>. SigLIP 2 adds three complementary
                  objectives during pre-training: (1) <strong>LocCa captioning &amp; referring-box decoding</strong>{' '}
                  (dense localization), (2) <strong>self-distillation + masked patch prediction</strong> (adapted from
                  DINO/iBOT for local geometric consistency), and (3) <strong>online data curation + multilingual
                  de-biasing</strong> across ViT-B (86M), L (303M), So400m (400M), and g (1B). Its{' '}
                  <strong>NaFlex</strong> variant preserves native aspect ratios and variable resolutions instead of
                  squashing images into square 224×224 crops.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three SVG cards left to right to trace the architectural evolution of multimodal encoders.
                CLIP (left) proved web-scale symmetric InfoNCE works, yet pays for global all-gather synchronization and
                stays weak at small batch sizes and dense localization. SigLIP (center) swaps softmax for pairwise
                sigmoid loss, slashing communication overhead and scaling smoothly to <MathFormula tex="B = 32\text{k}+" />.
              </p>
              <p>
                SigLIP 2 (right, 2025) closes the remaining gap between global semantics and fine spatial geometry.
                Notice how frontier vision encoders are converging: SigLIP 2 fuses sigmoid contrastive alignment with{' '}
                <strong>LocCa</strong> (Localized Captioning for boxes and OCR), DINO/iBOT-style self-distillation, and
                masked patch prediction — while its <strong>NaFlex</strong> mode keeps images at their native aspect
                ratio instead of distorting wide screenshots or documents into 224×224 squares.
              </p>
            </>
          ),
          references: [
            {
              label: 'SigLIP 2: Multilingual Vision-Language Encoders with Improved Semantic Understanding, Localization, and Dense Features',
              authors: 'M. Tschannen, A. Gritsenko, X. Wang, et al.',
              venue: 'arXiv:2502.14786',
              year: 2025,
            },
          ],
        },
        {
          id: 'clip-blind-spots-forensics',
          title: 'CLIP & Dual-Encoder Blind Spots: Why Bag-of-Words Fails',
          subtitle: 'Stage 4–5 · Compositional shortcuts, counting failure, texture bias & curation leverage',
          tag: 'Limitations · Eval Forensics',
          fragments: 1,
          takeaway:
            'Because web captions are underspecified, contrastive dual encoders learn bag-of-words shortcuts — failing attribute binding ("red cube on blue sphere"), counting, and fine-grained OCR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Why Pure Contrastive Pre-Training Fails Compositional Reasoning (Qualitative Profile)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Global Zero-Shot Object Class',
                    sublabel: 'e.g., ImageNet / coarse scene recognition',
                    value: 92,
                    displayValue: 'Very Strong',
                    tone: 'ok',
                  },
                  {
                    label: 'Cross-Modal Image-Text Retrieval',
                    sublabel: 'Ranking coarse captions across gallery',
                    value: 88,
                    displayValue: 'Strong',
                    tone: 'teal',
                  },
                  {
                    label: 'Dense Depth / Part Segmentation',
                    sublabel: 'No patch-level objective in vanilla CLIP',
                    value: 42,
                    displayValue: 'Weak (fix: SigLIP 2 / DINOv3)',
                    tone: 'warn',
                  },
                  {
                    label: 'Attribute Binding & Relations',
                    sublabel: '"horse riding astronaut" vs. "astronaut riding horse"',
                    value: 26,
                    displayValue: 'Near Chance (BoW shortcut)',
                    tone: 'danger',
                  },
                  {
                    label: 'Exact Object Counting & Negation',
                    sublabel: '"3 apples, no banana" (negation invisible)',
                    value: 20,
                    displayValue: 'Poor (needs generative/VLM head)',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative capability profile summarizing benchmark gaps motivating captioning/dense SSL hybrids (e.g., SigLIP 2) and VLM cross-attention."
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Data Quality > Raw Web Scale (Shortcut Learning)">
                  If two concepts ("red" and "ball") uniquely distinguish an image from all 32K in-batch negatives, the
                  encoder achieves zero contrastive loss <em>without binding which attribute belongs to which object</em>.
                  Fixing this requires hard-negative synthetic captions (NegCLIP / SugarCrepe-style perturbations),
                  generative captioning loss (LocCa / CoCa / SigLIP 2), and aggressive data filtering (DFN / DataComp).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Scan the capability chart from top to bottom. Pure image-level contrastive encoders ace the top two
                bars (global zero-shot classes and coarse cross-modal retrieval) because caption-level bag-of-words
                signals suffice to tell a dog from a sailboat. Drop down to the bottom three bars and scores plummet:
                without patch-level objectives, CLIP struggles on dense depth/segmentation, fails attribute binding
                ("red cube on blue sphere" vs. "blue cube on red sphere"), and cannot reliably count or process negation.
              </p>
              <p>
                This connects directly forward to <strong>Chapters 15–16 (Video/World Models &amp; Omni-Modal VLMs)</strong>:
                many spatial hallucinations blamed on the LLM actually originate inside a frozen vanilla CLIP vision
                encoder! Upgrading to SigLIP 2 — or concatenating DINOv2/v3 dense patch tokens alongside SigLIP —
                eliminates a huge fraction of those visual blind spots at the source.
              </p>
            </>
          ),
        },
        {
          id: 'check-siglip-vs-clip',
          title: 'Diagnostic Check: SigLIP Pairwise Sigmoid & Distributed Scaling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.3',
          fragments: 0,
          takeaway:
            'SigLIP eliminates global softmax normalization via independent pairwise binary logistic loss initialized with negative bias b ≈ −10 to tame the 1:(N−1) positive-to-negative imbalance.',
          visual: (
            <CheckQuestion
              scenario="A team switches a 32K-batch distributed vision-language training job from CLIP to SigLIP, sets learnable bias b = 0.0 at initialization, and wonders why training collapses/diverges on the first few hundred steps."
              prompt="Why does b = 0 break early SigLIP training, and what core systems advantage does proper SigLIP (b ≈ −10, t = 10) unlock over CLIP?"
              options={[
                {
                  id: 'a',
                  label: 'With 32,767 negatives per positive, b = 0 lets easy negatives dominate step-0 gradients; b ≈ −10 silences them early, and pairwise sigmoid enables chunked ring exchange',
                  detail: 'Correct: at b = −10 and s = 0, σ(−z) ≈ 1.0000 (loss ≈ 0), focusing initial updates on pulling positives up; removing the row/col softmax denominator eliminates cross-node normalization sync so workers use chunked ring exchange.',
                },
                {
                  id: 'b',
                  label: 'Setting b = 0 forces sigmoid outputs to become strictly negative probabilities on step 0, while SigLIP scales faster mainly by dropping the separate text encoder',
                  detail: 'Sigmoid outputs lie in (0, 1), never negative, and SigLIP retains both image and text dual encoders.',
                },
                {
                  id: 'c',
                  label: 'SigLIP requires a larger cross-GPU all-gather than CLIP because each pair score must be normalized by the global partition sum across all N² batch pairs',
                  detail: 'That describes global softmax normalization; SigLIP explicitly removes inter-pair normalization so every pair (i, j) is completely independent.',
                },
                {
                  id: 'd',
                  label: 'Initializing b = +10 forces all 32,767 negative logits into zero-loss saturation and automatically resolves CLIP’s bag-of-words attribute-binding failure',
                  detail: 'b = +10 would mark every pair as positive (y = +1), maximizing negative loss! And attribute binding requires dense/captioning objectives (like SigLIP 2).',
                },
              ]}
              correctId="a"
              explanation="In a 32,768-image batch, there is 1 positive pair and 32,767 negative pairs per row. At t = 10, b = −10, an orthogonal negative (cos = 0) gets logit z = −10 → loss ≈ 0.000045, stopping the massive negative flood from destabilizing early training. Because SigLIP computes independent binary logistic losses per pair, there is no global softmax partition function across devices — enabling chunked ring-exchange memory scaling and strong performance even at smaller batch sizes."
            />
          ),
          notes: (
            <>
              <p>
                Topic 8.1 mastered contrastive methods that rely on explicit negative pairs. In Topic 8.2, we drop
                negative pairs completely — exploring non-contrastive symmetry breaking, DINO/DINOv2/DINOv3
                self-distillation, Masked Autoencoders, and JEPA latent world models!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
