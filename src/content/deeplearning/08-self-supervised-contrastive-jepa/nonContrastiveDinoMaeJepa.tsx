import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { ContrastiveJepaLab } from './labs/ContrastiveJepaLab';

const BARLOW_VICREG_CODE = `def barlow_twins_and_vicreg_losses(z1, z2, lambd=5e-3, sim_w=25.0, std_w=25.0, cov_w=1.0):
    # z1, z2: (B, D) projected representations of two augmented views
    B, D = z1.shape

    # --- A. Barlow Twins: push cross-correlation C -> I_D ---
    z1_n = (z1 - z1.mean(dim=0)) / torch.sqrt(z1.var(dim=0, unbiased=False) + 1e-6)  # (B, D)
    z2_n = (z2 - z2.mean(dim=0)) / torch.sqrt(z2.var(dim=0, unbiased=False) + 1e-6)  # (B, D)
    c = (z1_n.T @ z2_n) / B                                # (D, D) cross-corr
    on_diag = (torch.diagonal(c) - 1.0).pow(2).sum()      # invariance (C_ii -> 1)
    off_mask = ~torch.eye(D, dtype=torch.bool, device=z1.device)
    off_diag = c[off_mask].pow(2).sum()                    # redundancy (C_ij -> 0)
    loss_barlow = on_diag + lambd * off_diag

    # --- B. VICReg: NO stop-grad, NO EMA, NO BN required ---
    sim_loss = F.mse_loss(z1, z2)                          # Invariance term s(Z1, Z2)
    def var_cov(z):
        z_c = z - z.mean(dim=0)
        # eps=1e-4 INSIDE sqrt prevents NaN grad d/dx sqrt(0) = inf!
        std = torch.sqrt(z_c.var(dim=0, unbiased=False) + 1e-4)
        var_loss = F.relu(1.0 - std).mean()                # Variance hinge >= 1
        cov = (z_c.T @ z_c) / (B - 1)                      # (D, D) sample cov
        cov_loss = cov[off_mask].pow(2).sum() / D          # Decorrelate axes
        return var_loss, cov_loss
    v1, c1 = var_cov(z1); v2, c2 = var_cov(z2)
    loss_vicreg = sim_w * sim_loss + std_w * (v1 + v2) + cov_w * (c1 + c2)
    return loss_barlow, loss_vicreg`;

function CollapseTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Taxonomy of three representation collapse modes: complete constant collapse, dimensional subspace collapse, and isotropic full-rank geometry"
    >
      {/* 1. Complete collapse */}
      <rect x="14" y="10" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="140" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        1. Complete Collapse (erank = 1)
      </text>
      <circle cx="140" cy="100" r="46" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 3" />
      <circle cx="140" cy="100" r="7" fill="var(--danger)" />
      <circle cx="143" cy="98" r="4" fill="var(--danger)" opacity="0.6" />
      <circle cx="138" cy="102" r="4" fill="var(--danger)" opacity="0.6" />
      <text x="140" y="164" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        f(x) ≡ c · Var(z) = 0
      </text>
      <text x="140" y="179" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        eig(Σ) = [4, 0, 0, 0]
      </text>

      {/* 2. Dimensional collapse */}
      <rect x="284" y="10" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        2. Dimensional Collapse (low rank)
      </text>
      <circle cx="410" cy="100" r="46" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 3" />
      <line x1="366" y1="120" x2="454" y2="80" stroke="var(--warn)" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="384" cy="112" r="3.5" fill="var(--warn)" />
      <circle cx="404" cy="103" r="3.5" fill="var(--warn)" />
      <circle cx="424" cy="94" r="3.5" fill="var(--warn)" />
      <circle cx="442" cy="85" r="3.5" fill="var(--warn)" />
      <text x="410" y="164" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        rank(Σ) ≪ D (flat pancake)
      </text>
      <text x="410" y="179" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        eig(Σ) = [2, 2, 0, 0] → erank 2.0
      </text>

      {/* 3. Healthy isotropic */}
      <rect x="554" y="10" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="680" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        3. Healthy Full-Rank Space
      </text>
      <circle cx="680" cy="100" r="46" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 3" />
      {[
        [650, 78], [678, 62], [708, 76], [716, 108],
        [698, 134], [662, 134], [644, 104], [680, 100],
      ].map(([cx, cy], i) => (
        <circle key={`ok-pt-${i}`} cx={cx} cy={cy} r="4" fill="var(--ok)" />
      ))}
      <text x="680" y="164" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        C → I_D · full covariance
      </text>
      <text x="680" y="179" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        eig(Σ) = [1, 1, 1, 1] → erank 4.0
      </text>
    </svg>
  );
}

function DinoEquilibriumSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DINO self-distillation architecture with centering and sharpening preventing dominant and uniform collapse, with worked 3-prototype example"
    >
      {/* Left: Architecture */}
      <rect x="14" y="10" width="404" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        A. DINO Local-to-Global Self-Distillation (ICCV 2021)
      </text>

      <rect x="28" y="48" width="96" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="76" y="67" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">All Crops</text>
      <text x="76" y="81" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">2 global + 6 local</text>

      <rect x="28" y="114" width="96" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="76" y="133" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Global Only</text>
      <text x="76" y="147" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">2 large views</text>

      <line x1="124" y1="70" x2="146" y2="70" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="124" y1="136" x2="146" y2="136" stroke="var(--ok)" strokeWidth="1.4" />

      <rect x="146" y="48" width="92" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="192" y="67" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Student g_s</text>
      <text x="192" y="81" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--accent)">τ_s = 0.10</text>

      <rect x="146" y="114" width="92" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--purple)" />
      <text x="192" y="133" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Teacher g_t</text>
      <text x="192" y="147" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--purple)">EMA + sg()</text>

      <line x1="192" y1="92" x2="192" y2="114" stroke="var(--purple)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="238" y1="136" x2="258" y2="136" stroke="var(--purple)" strokeWidth="1.4" />

      <rect x="258" y="110" width="144" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="330" y="129" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Center (−c) &amp; Sharpen</text>
      <text x="330" y="143" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">softmax((g_t − c) / τ_t)</text>
      <text x="330" y="155" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">τ_t = 0.04 &lt; τ_s = 0.10</text>

      <line x1="238" y1="70" x2="288" y2="70" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="330" y1="110" x2="330" y2="88" stroke="var(--purple)" strokeWidth="1.4" />
      <rect x="288" y="50" width="114" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="345" y="73" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">min H(p_t, p_s)</text>

      <text x="216" y="186" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        c ← m·c + (1−m)·mean(g_t) · K = 65,536 prototypes
      </text>

      {/* Right: Worked 3-prototype table */}
      <rect x="434" y="10" width="372" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="448" y="30" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        B. Worked 3-Prototype Check (g = [2.00, 1.00, 0.50])
      </text>
      <text x="448" y="47" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Center c = [1.90, 0.92, 0.48] → g − c = [0.10, 0.08, 0.02]
      </text>

      {[
        ['No Center, τ_t=0.04', '[1.000, 0.000, 0.000]', 'Dominant collapse!', 'var(--danger)'],
        ['Centered, τ_t=0.25', '[0.378, 0.348, 0.274]', 'Uniform collapse!', 'var(--warn)'],
        ['Centered, τ_t=0.04', '[0.574, 0.348, 0.078]', 'Balanced sharp!', 'var(--ok)'],
      ].map((row, idx) => {
        const y = 70 + idx * 38;
        return (
          <g key={row[0]}>
            <rect x="448" y={y} width="344" height="30" rx="5" fill="var(--bg-subtle)" stroke={row[3]} strokeWidth="1" />
            <text x="456" y={y + 18} fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {row[0]}
            </text>
            <text x="578" y={y + 18} fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {row[1]}
            </text>
            <text x="784" y={y + 18} textAnchor="end" fontSize="7.1" fontWeight="700" fontFamily="var(--font-mono)" fill={row[3]}>
              {row[2]}
            </text>
          </g>
        );
      })}

      <text x="620" y="188" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Centering fights dominance · Sharpening fights uniformity
      </text>
    </svg>
  );
}

function BertVsMaeSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Architectural comparison between BERT 15 percent discrete masked language modeling and MAE 75 percent asymmetric patch-dropping autoencoder"
    >
      {/* Left: BERT */}
      <rect x="14" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        A. BERT MLM (NAACL 2019) — Low Redundancy Text
      </text>
      <rect x="28" y="48" width="360" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="208" y="67" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ["The", "[MASK]", "sat", "on", "the", "mat", "."]
      </text>
      <text x="208" y="82" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        15% masked · [MASK] stays inside encoder (100% seq len!)
      </text>
      <rect x="28" y="108" width="224" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="140" y="128" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Full Encoder (100% tokens)
      </text>
      <text x="140" y="142" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        pretrain / finetune mismatch
      </text>
      <line x1="252" y1="130" x2="274" y2="130" stroke="var(--accent)" strokeWidth="1.4" />
      <rect x="274" y="108" width="114" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="331" y="128" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Linear Vocab CE
      </text>
      <text x="331" y="142" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1-token semantic
      </text>
      <text x="208" y="176" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Discrete words carry high information density → small mask
      </text>

      {/* Right: MAE */}
      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="432" y="30" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        B. MAE (CVPR 2022) — High Redundancy Images
      </text>
      <rect x="432" y="48" width="360" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="612" y="67" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        196 patches → drop 75% (147) · keep 25% (49 visible!)
      </text>
      <text x="612" y="82" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        No [MASK] token in encoder → (0.25)² = 16× fewer attn FLOPs
      </text>
      <rect x="432" y="108" width="144" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="504" y="128" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ViT-L Encoder (25%)
      </text>
      <text x="504" y="142" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        49 tokens (~3.3× faster)
      </text>
      <line x1="576" y1="130" x2="598" y2="130" stroke="var(--teal)" strokeWidth="1.4" />
      <rect x="598" y="108" width="194" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="695" y="128" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Tiny Decoder (100% + [M])
      </text>
      <text x="695" y="142" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MSE on norm RGB (drop @eval)
      </text>
      <text x="612" y="176" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        VideoMAE uses 90% tubelet masking → 100× attn reduction!
      </text>
    </svg>
  );
}

function JepaVsGenerativeSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Generative Pixel Prediction, Invariant Contrastive Learning, and JEPA latent-space predictive architecture"
    >
      {/* 1. Generative */}
      <rect x="14" y="10" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="140" y="30" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        1. Generative (Pixel Loss)
      </text>
      <rect x="44" y="48" width="192" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="140" y="67" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        x → Enc(x) + z → Dec → ŷ
      </text>
      <rect x="44" y="96" width="192" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="140" y="115" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        D(ŷ, y) in raw pixel space
      </text>
      <text x="140" y="152" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Must predict every texture bit
      </text>
      <text x="140" y="168" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        High-entropy waste!
      </text>

      {/* 2. Invariant */}
      <rect x="284" y="10" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="30" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        2. Joint-Embed Invariant
      </text>
      <rect x="314" y="48" width="192" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="67" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        s_x = E(x),  s_y = E(y)
      </text>
      <rect x="314" y="96" width="192" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="115" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        D(s_x, s_y) (no predictor!)
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Assumes x, y are same concept
      </text>
      <text x="410" y="168" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Relies on hand-made augments
      </text>

      {/* 3. JEPA */}
      <rect x="554" y="10" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="680" y="30" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        3. JEPA (Latent Prediction)
      </text>
      <rect x="572" y="48" width="216" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="67" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ŝ_y = Pred(E_θ(x), z / mask)
      </text>
      <rect x="572" y="96" width="216" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="680" y="115" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        D(ŝ_y, sg(E_EMA(y))) in R^d
      </text>
      <text x="680" y="152" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Predicts abstract semantics +
      </text>
      <text x="680" y="168" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        handles motion/actions via z!
      </text>
    </svg>
  );
}

export const nonContrastiveDinoMaeJepaTopic: Topic = {
  id: 'dl-08-noncontrastive-dino-mae-jepa',
  number: '8.2',
  title: 'Non-Contrastive Collapse Prevention, DINOv2/v3, MAE & JEPA World Models',
  summary:
    'Representation collapse taxonomy and symmetry breaking without negatives (BYOL, SimSiam, Barlow Twins, VICReg); self-distillation centering/sharpening equilibrium (DINO, DINOv2 + Registers, DINOv3 Gram anchoring); Masked Autoencoders (BERT vs. MAE); and I-JEPA / V-JEPA 2 / V-JEPA 2.1 latent-space predictive world models with ContrastiveJepaLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-08-noncontrastive-collapse-prevention',
      number: '8.2.1',
      title: 'Representation Collapse Modes & Non-Contrastive Symmetry Breaking',
      depth: 'mechanism',
      summary:
        'Classify complete vs. dimensional collapse, step through BYOL/SimSiam asymmetric stop-gradient dynamics, derive Barlow Twins cross-correlation and VICReg triple regularization, and trace exact PyTorch code including the sqrt(0) NaN gradient trap.',
      prerequisites: ['Topic 8.1 (Contrastive SSL & erank)', 'Stop-gradient / EMA'],
      terms: ['BYOL', 'SimSiam', 'Stop-Gradient', 'Barlow Twins', 'VICReg', 'Effective Rank'],
      slides: [
        {
          id: 'collapse-taxonomy-overview',
          title: 'Taxonomy of Representation Collapse: Complete vs. Dimensional',
          subtitle: 'Stage 1–4 · Why removing negative pairs opens trivial zero-loss shortcuts',
          tag: 'First Principles · Collapse Modes',
          fragments: 1,
          takeaway:
            'Without negatives, invariance loss alone admits the zero-loss constant solution f(x) ≡ c; even partial fixes can leave embeddings squashed into a low-rank pancake (dimensional collapse).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CollapseTaxonomySvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Effective Rank Diagnostic (Roy & Vetterli, 2007)">
                  Let <MathFormula tex="\lambda_1 \ge \dots \ge \lambda_D" /> be eigenvalues of the centered batch
                  covariance <MathFormula tex="\Sigma" /> with normalized spectrum{' '}
                  <MathFormula tex="p_i = \lambda_i / \sum_j \lambda_j" />. Then{' '}
                  <MathFormula tex="\mathrm{erank}(\Sigma) = \exp\!\left(-\sum_{i=1}^D p_i \log p_i\right) \in [1, D]" />.
                  Check our 4D examples: <MathFormula tex="[4,0,0,0] \Rightarrow 1.0" /> (complete collapse),{' '}
                  <MathFormula tex="[2,2,0,0] \Rightarrow 2.0" /> (dimensional collapse),{' '}
                  <MathFormula tex="[1,1,1,1] \Rightarrow 4.0" /> (perfect isotropic spread).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three SVG panels left to right as a spectrum of embedding health. In Panel 1 (<strong>complete
                collapse</strong>), every input collapses onto one single vector <MathFormula tex="f(x) \equiv c" /> —
                invariance loss hits zero instantly, covariance has only one nonzero eigenvalue{' '}
                <MathFormula tex="[4, 0, 0, 0]" />, and effective rank drops to <MathFormula tex="1.0" />. In Panel 2
                (<strong>dimensional collapse</strong>), embeddings spread along a line or flat pancake (<MathFormula tex="[2, 2, 0, 0]" />,{' '}
                <MathFormula tex="\mathrm{erank} = 2.0" />), wasting half the capacity. Panel 3 shows the goal: isotropic
                full-rank spread (<MathFormula tex="[1, 1, 1, 1]" />, <MathFormula tex="\mathrm{erank} = 4.0" />).
              </p>
              <p>
                The rest of Section 8.2.1 covers the two negative-free ways to stay in Panel 3: (1) architectural
                symmetry breaking (<strong>BYOL, SimSiam, DINO</strong>) using an asymmetric predictor plus{' '}
                <code>stop_gradient</code>, and (2) explicit spectral regularization (<strong>Barlow Twins, VICReg</strong>)
                that pushes covariance straight toward the identity matrix <MathFormula tex="I_D" />.
              </p>
            </>
          ),
        },
        {
          id: 'byol-simsiam-symmetry-breaking',
          title: 'Asymmetric Symmetry Breaking: BYOL & SimSiam Dynamics',
          subtitle: 'Stage 2–3 · Predictor eigenspace alignment, alternating EM intuition & stop-grad ablation',
          tag: 'Mechanism · Stop-Gradient',
          fragments: 1,
          takeaway:
            'SimSiam proves EMA is unnecessary to avoid collapse — stop-gradient + a trainable asymmetric predictor h acts like alternating expectation-maximization (EM) optimizing representations while freezing targets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Symmetrized SimSiam / BYOL Objective</div>
                <MathFormula
                  tex="\mathcal{L}_{\text{SimSiam}} = \frac{1}{2} \mathcal{D}\!\left(h_\psi(f_\theta(x_1)),\; \mathrm{sg}\big(f_\theta(x_2)\big)\right) + \frac{1}{2} \mathcal{D}\!\left(h_\psi(f_\theta(x_2)),\; \mathrm{sg}\big(f_\theta(x_1)\big)\right)"
                  display
                />
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  where <MathFormula tex="\mathcal{D}(p, z) = -\frac{\langle p, z \rangle}{\|p\|_2 \|z\|_2}" /> is
                  negative cosine similarity. In <strong>BYOL</strong> (Bootstrap Your Own Latent, NeurIPS 2020), the
                  target branch uses a momentum EMA encoder <MathFormula tex="f_\xi" /> (
                  <MathFormula tex="\xi \leftarrow \tau \xi + (1-\tau)\theta" />); <strong>SimSiam</strong> (Simple
                  Siamese, CVPR 2021) shares weights <MathFormula tex="\theta" /> directly. Both add an{' '}
                  <strong>asymmetric predictor MLP</strong> <MathFormula tex="h_\psi" /> solely on the online branch.
                  (<strong>EM</strong> = Expectation-Maximization: alternatingly updating targets and representations.)
                </div>
              </div>
              <Fragment index={1}>
                <StateTrace
                  title="SimSiam Ablation Trace (ImageNet-100 Linear Probe Dynamics)"
                  columns={['Configuration', 'Observed Behavior', 'Transition']}
                  steps={[
                    {
                      label: 'Symmetric (No sg, No h)',
                      status: 'fault',
                      summary: 'Both views pull toward each other directly; constant vector z = c is a global attractor.',
                      state: {
                        'stop_gradient': 'OFF',
                        'Predictor MLP h': 'Removed',
                        'Embedding Std / √D': '0.000 (collapsed!)',
                        'Loss Trajectory': 'Hits −1.000 instantaneously',
                      },
                    },
                    {
                      label: 'Stop-Grad Only (No h)',
                      status: 'fault',
                      summary: 'Removing the predictor forces f(x₁) = sg(f(x₂)) directly — still collapses to constant!',
                      state: {
                        'stop_gradient': 'ON',
                        'Predictor MLP h': 'Removed (identity)',
                        'Embedding Std / √D': '0.000 (collapsed!)',
                        'Loss Trajectory': 'Decays straight to −1.000',
                      },
                    },
                    {
                      label: 'Predictor Only (No sg)',
                      status: 'fault',
                      summary: 'Backpropagating into both target and predictor lets h learn identity and z collapse jointly.',
                      state: {
                        'stop_gradient': 'OFF',
                        'Predictor MLP h': '2-layer BN MLP',
                        'Embedding Std / √D': '0.000 (collapsed!)',
                        'Loss Trajectory': 'Rapidly hits −1.000',
                      },
                    },
                    {
                      label: 'SimSiam (sg + Predictor h)',
                      status: 'ok',
                      summary: 'Only BOTH together break symmetry: h aligns to the correlation eigenspace (DirectPred, Tian et al. 2021).',
                      state: {
                        'stop_gradient': 'ON (target frozen per step)',
                        'Predictor MLP h': '2-layer BN bottleneck MLP',
                        'Embedding Std / √D': '≈ 1/√D (stable non-zero!)',
                        'Loss Trajectory': 'Smoothly descends to ~−0.91',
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
                Step through all four rows of the <code>StateTrace</code> ablation — this is one of the cleanest
                experimental proofs in modern SSL. Removing both stop-gradient and predictor (row 1) collapses straight
                to <MathFormula tex="-1.000" /> cosine loss with zero variance. Keeping only stop-gradient (row 2) still
                collapses because the network can simply map every input to the constant vector it was given last step.
                Keeping only the predictor without stop-gradient (row 3) lets both branches chase each other to zero
                variance.
              </p>
              <p>
                Only row 4 (<strong>both</strong> <code>stop_gradient</code> and asymmetric predictor{' '}
                <MathFormula tex="h_\psi" />) succeeds. Intuitively, freezing the target mimics alternating
                Expectation-Maximization (EM). Tian et al. (ICML 2021, <em>DirectPred</em>) formalized the mechanism:
                when <MathFormula tex="h_\psi" /> updates faster than the encoder, its linear eigenspace aligns with
                high-variance directions of the feature correlation matrix, amplifying semantic spread instead of
                shrinking features to a constant point.
              </p>
            </>
          ),
          references: [
            {
              label: 'Bootstrap Your Own Latent (BYOL)',
              authors: 'J.-B. Grill, F. Strub, F. Altché, et al.',
              venue: 'NeurIPS',
              year: 2020,
            },
            {
              label: 'Exploring Simple Siamese Representation Learning (SimSiam)',
              authors: 'X. Chen, K. He',
              venue: 'CVPR',
              year: 2021,
            },
            {
              label: 'Understanding Self-Supervised Learning Dynamics without Contrastive Pairs (DirectPred)',
              authors: 'Y. Tian, X. Chen, S. Ganguli',
              venue: 'ICML',
              year: 2021,
            },
          ],
        },
        {
          id: 'barlow-twins-and-vicreg',
          title: 'Redundancy Reduction: Barlow Twins & VICReg Equations',
          subtitle: 'Stage 2–3 · Explicitly enforcing C → I_D and isotropic covariance without stop-grad or EMA',
          tag: 'Formal Theory · Spectral SSL',
          fragments: 1,
          takeaway:
            'Barlow Twins pushes the batch cross-correlation matrix C toward identity I_D, while VICReg decouples Variance, Invariance, and Covariance terms — removing every architectural asymmetry trick.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Barlow Twins (Zbontar et al., ICML 2021)
                  </div>
                  <MathFormula
                    tex="\mathcal{L}_{\text{BT}} = \underbrace{\sum_i (1 - \mathcal{C}_{ii})^2}_{\text{Invariance}} + \lambda \underbrace{\sum_i \sum_{j \neq i} \mathcal{C}_{ij}^2}_{\text{Redundancy Reduction}}"
                    display
                  />
                  <MathFormula
                    tex="\mathcal{C}_{ij} = \frac{\sum_{b=1}^B z_{b,i}^A\, z_{b,j}^B}{\sqrt{\sum_b (z_{b,i}^A)^2}\sqrt{\sum_b (z_{b,j}^B)^2}}"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Inspired by Horace Barlow's efficient-coding hypothesis (1961): neurons should fire invariantly to
                    nuisance transforms while staying statistically independent. Needs <em>huge</em> projector width (e.g.,
                    8192D) to shine!
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    VICReg (Bardes et al., ICLR 2022)
                  </div>
                  <MathFormula
                    tex="\mathcal{L}_{\text{VIC}} = \lambda\, s(Z, Z') + \mu\,[v(Z) + v(Z')] + \nu\,[c(Z) + c(Z')]"
                    display
                  />
                  <MathFormula
                    tex="v(Z) = \frac{1}{D}\sum_{j=1}^D \max\!\left(0,\, \gamma - \sqrt{\mathrm{Var}(z_{\cdot,j}) + \epsilon}\right)"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Variance-Invariance-Covariance Regularization.</strong> With{' '}
                    <MathFormula tex="s = \mathrm{MSE}(Z, Z')" />,{' '}
                    <MathFormula tex="c(Z) = \frac{1}{D}\sum_{i\neq j} [\mathrm{Cov}(Z)]_{ij}^2" />, hinge target{' '}
                    <MathFormula tex="\gamma = 1" />, stabilizer <MathFormula tex="\epsilon = 10^{-4}" />, and defaults{' '}
                    <MathFormula tex="\lambda = 25, \mu = 25, \nu = 1" />. Works even for{' '}
                    <strong>non-shared heterogeneous backbones</strong> (e.g., multimodal)!
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Notice the Fundamental Duality (Garrido et al., ICLR 2023)">
                  Both contrastive (InfoNCE) and covariance-based non-contrastive objectives (VICReg/Barlow) enforce
                  the exact same mathematical contract: <strong>invariance across positive views</strong> +{' '}
                  <strong>high-rank isotropic dispersion across dimensions</strong>. One prevents collapse across{' '}
                  <em>samples</em> (rows of <MathFormula tex="Z" />); the other prevents collapse across{' '}
                  <em>features</em> (columns of <MathFormula tex="Z" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two cards side by side: both eliminate stop-gradient, EMA, and negative pairs by explicitly
                regularizing batch feature statistics. On the left, <strong>Barlow Twins</strong> computes the{' '}
                <MathFormula tex="D \times D" /> cross-correlation matrix <MathFormula tex="\mathcal{C}" /> between
                normalized views <MathFormula tex="Z^A" /> and <MathFormula tex="Z^B" />: the diagonal term pulls each
                feature to agree with itself across views (<MathFormula tex="\mathcal{C}_{ii} \to 1" />), while the
                off-diagonal term pushes distinct features to stay uncorrelated (<MathFormula tex="\mathcal{C}_{ij} \to 0" />).
              </p>
              <p>
                On the right, <strong>VICReg</strong> separates those jobs cleanly into three interpretable terms —
                <strong>V</strong>ariance (hinge keeps std <MathFormula tex="\ge 1" /> so axes cannot die),{' '}
                <strong>I</strong>nvariance (MSE pulls positive views together), and <strong>C</strong>ovariance
                (decorrelates pairs of axes). Watch out for one practical limit: when projector width{' '}
                <MathFormula tex="D \gg B" />, empirical covariance estimates become rank-deficient and noisy, so
                small batches need smaller <MathFormula tex="D" /> or careful tuning.
              </p>
            </>
          ),
          references: [
            {
              label: 'Barlow Twins: Self-Supervised Learning via Redundancy Reduction',
              authors: 'J. Zbontar, L. Jing, I. Misra, Y. LeCun, S. Deny',
              venue: 'ICML',
              year: 2021,
            },
            {
              label: 'VICReg: Variance-Invariance-Covariance Regularization for Self-Supervised Learning',
              authors: 'A. Bardes, J. Ponce, Y. LeCun',
              venue: 'ICLR',
              year: 2022,
            },
          ],
        },
        {
          id: 'barlow-vicreg-code-and-bn-myth',
          title: 'PyTorch Implementation & The BatchNorm Implicit-Negatives Myth',
          subtitle: 'Stage 3–4 · Exact tensor ops, sqrt(0) NaN trap & what BatchNorm actually did in BYOL',
          tag: 'Internals · Code Walkthrough',
          fragments: 0,
          takeaway:
            'Always add ε = 1e−4 inside sqrt(var + ε) in VICReg to avoid NaN gradients; and remember BYOL does NOT secretly depend on BatchNorm implicit negatives (proven with GroupNorm + Weight Standardization).',
          visual: (
            <CodeWalkthrough
              title="Barlow Twins & VICReg Losses (No Negatives, No Stop-Grad)"
              filename="non_contrastive_losses.py"
              language="python"
              code={BARLOW_VICREG_CODE}
              steps={[
                {
                  title: 'Batch-Normalized Cross-Correlation Matrix (D × D)',
                  lines: [6, 7, 8],
                  tag: 'Shape: (D, D)',
                  explanation:
                    'Unlike SimCLR which computes a (B, B) sample Gram matrix, Barlow Twins transposes to compute a (D, D) feature cross-correlation matrix across the batch dimension. When D = 8192, c stores 67M floats regardless of B!',
                },
                {
                  title: 'On-Diagonal Invariance vs. Off-Diagonal Redundancy',
                  lines: [9, 10, 11, 12],
                  tag: 'λ ≈ 5e-3',
                  explanation:
                    'Notice why λ ≈ 0.005 is tiny: there are only D diagonal terms (C_ii − 1)² but D(D−1) off-diagonal terms C_ij²! Without λ scaling down off-diagonal mass, decorrelation completely dwarfs invariance.',
                },
                {
                  title: 'The VICReg sqrt(var + ε) Numerical Trap',
                  lines: [18, 19, 20],
                  tag: 'Critical Guard',
                  explanation:
                    'd/dx sqrt(x) = 1 / (2 sqrt(x)) explodes to +∞ if any feature dimension momentarily collapses to var = 0! Putting eps = 1e-4 strictly INSIDE sqrt() caps the derivative safely while clamping Hinge ReLU(1 − std).',
                },
                {
                  title: 'Sample Covariance Decorrelation',
                  lines: [21, 22, 23, 24, 25],
                  tag: 'Symmetric, No EMA',
                  explanation:
                    'VICReg penalizes squared off-diagonal covariance entries divided by D independently on Z1 and Z2 — allowing completely different encoder architectures for multimodal branches without sharing weights.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four highlighted steps carefully. First (lines 6–8), Barlow Twins transposes the
                features to form a <MathFormula tex="(D, D)" /> cross-correlation matrix instead of SimCLR's{' '}
                <MathFormula tex="(B, B)" /> sample matrix — and notice we use{' '}
                <code>torch.sqrt(z.var(dim=0, unbiased=False) + 1e-6)</code> instead of raw <code>std()</code> so even
                a dead constant feature cannot trigger an infinite gradient, while matching the <code>/ B</code> norm!
                Lines 9–12 apply out-of-place <code>.pow(2)</code> (avoiding PyTorch autograd in-place version errors)
                and weight off-diagonal terms by tiny <MathFormula tex="\lambda = 5\times 10^{-3}" /> because{' '}
                <MathFormula tex="D(D-1)" /> swamps <MathFormula tex="D" />.
              </p>
              <p>
                In VICReg (lines 18–25), the critical numerical guard is placing <code>1e-4</code> strictly{' '}
                <em>inside</em> <code>torch.sqrt()</code> since <MathFormula tex="\frac{d}{dx}\sqrt{0} = \infty" />.
                Finally, remember the famous 2020 BatchNorm debate: Richemond et al. refuted the claim that BYOL
                needed BN's implicit negatives, hitting <strong>73.9% ImageNet top-1</strong> using{' '}
                <strong>GroupNorm + Weight Standardization</strong> with zero cross-sample communication.
              </p>
            </>
          ),
        },
        {
          id: 'check-noncontrastive-collapse',
          title: 'Diagnostic Check: Non-Contrastive Symmetry & VICReg Stability',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Barlow Twins scales off-diagonal redundancy by λ ≈ 5e−3 because D(D−1) dwarfs D; VICReg breaks without ε inside sqrt(var + ε) and never requires stop-gradient or BatchNorm.',
          visual: (
            <CheckQuestion
              scenario="A team replaces SimCLR with VICReg (D = 2048, B = 256) and hits sudden NaN gradients after 400 steps; simultaneously, a colleague claims their SimSiam ablation stayed stable without stop-gradient as long as they kept the 2-layer predictor MLP."
              prompt="Which diagnosis identifies BOTH bugs accurately?"
              options={[
                {
                  id: 'a',
                  label: 'VICReg requires stop-gradient on the second branch z2 to prevent variance NaNs; SimSiam stays stable without stop-gradient whenever BatchNorm remains in the backbone',
                  detail: 'Wrong: VICReg is explicitly symmetric (no stop-grad needed), and SimSiam collapses to constant z = c immediately whenever stop-grad is turned off.',
                },
                {
                  id: 'b',
                  label: 'VICReg NaNs arise from applying MSE loss to unnormalized embeddings; SimSiam avoids collapse without stop-gradient because predictor h acts as a negative-sample queue',
                  detail: 'Wrong: VICReg intentionally uses unnormalized MSE (variance hinge controls scale), and predictors do not store queued negative samples.',
                },
                {
                  id: 'c',
                  label: 'VICReg NaNs arise because d/dx √(var) → ∞ at zero variance (put ε = 1e−4 inside sqrt(var + ε)); SimSiam needs BOTH stop-gradient and predictor h or erank → 1',
                  detail: 'Correct: sqrt(0) has infinite gradient even before ReLU kills it, and Chen & He (CVPR 2021) proved SimSiam collapses whenever either sg() or predictor h is removed.',
                },
                {
                  id: 'd',
                  label: 'VICReg NaNs occur when covariance regularization is too small; both Barlow Twins and VICReg collapse unless you set λ = 100 on off-diagonal cross-correlation terms',
                  detail: 'Wrong: setting λ = 100 with D(D−1) off-diagonal terms overwhelms invariance completely — Barlow Twins uses λ ≈ 5e−3.',
                },
              ]}
              correctId="c"
              explanation="In VICReg, placing ε = 1e−4 strictly inside torch.sqrt(var + 1e−4) prevents infinite backward gradients if a single feature axis momentarily reaches zero variance (remember PyTorch evaluates 1/(2√0) before masking!). Meanwhile, SimSiam requires the combination of stop-gradient (freezing target) AND the asymmetric predictor MLP h (eigenspace alignment) to avoid trivial constant collapse."
            />
          ),
          notes: (
            <>
              <p>
                Now let's move from vector-space covariance methods to <strong>prototype self-distillation</strong> —
                the DINO lineage that dominates frozen dense computer vision today!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-08-dino-registers-mae',
      number: '8.2.2',
      title: 'Self-Distillation (DINO, DINOv2, DINOv3) & Masked Autoencoders (MAE)',
      depth: 'sota',
      summary:
        'Derive DINO centering-vs-sharpening equilibrium with a worked 3-prototype trace, track DINOv2 (KoLeo + iBOT) → ViT Registers (ICLR 2024) → DINOv3 Gram anchoring (2025), and contrast BERT 15% MLM with MAE 75% asymmetric patch-dropping autoencoders.',
      prerequisites: ['Section 8.2.1 (Collapse prevention)', 'Vision Transformers (Ch 6)'],
      terms: ['DINO', 'Centering vs. Sharpening', 'DINOv2', 'ViT Registers', 'DINOv3 Gram Anchoring', 'MAE'],
      slides: [
        {
          id: 'dino-centering-sharpening',
          title: 'DINO Self-Distillation: Centering vs. Sharpening Equilibrium',
          subtitle: 'Stage 2–3 · Two opposing forces over K = 65,536 softmax prototypes with zero negatives',
          tag: 'Mechanism · Self-Distillation',
          fragments: 1,
          takeaway:
            'Centering prevents dominant single-prototype collapse; sharpening (τ_t < τ_s) prevents uniform collapse — and local-to-global multi-crop training forces ViT attention heads to emerge as object segmenters!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>DINO</strong> (self-<strong>DI</strong>stillation with <strong>NO</strong> labels) trains a student
                to match its own EMA teacher across <MathFormula tex="K = 65{,}536" /> softmax <strong>prototypes</strong>{' '}
                (learned output dimensions). <strong>Centering</strong> subtracts the running batch mean logit{' '}
                <MathFormula tex="c" />; <strong>sharpening</strong> divides teacher logits by a lower temperature{' '}
                <MathFormula tex="\tau_t &lt; \tau_s" /> so outputs stay peaked.
              </div>
              <DinoEquilibriumSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Local-to-Global Multi-Crop Produces Emergent Segmentation">
                  The EMA teacher sees only <strong>large global crops</strong> (covering &gt;50% of the object), while
                  the student sees both global crops and <strong>small local crops</strong> (e.g., just a dog's ear or
                  wheel). Matching student cross-entropy <MathFormula tex="H(p_t, p_s)" /> across views forces the
                  student to infer the whole scene context from any part — causing self-attention maps of ViT{' '}
                  <code>[CLS]</code> tokens to snap tightly onto foreground object silhouettes without a single mask
                  label!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace Panel A first: both student and EMA teacher share the same ViT architecture, yet see asymmetric
                views. The teacher sees only two large global crops (the whole object); the student sees those global
                crops <em>plus</em> six small local crops (ears, wheels, textures). Minimizing cross-entropy{' '}
                <MathFormula tex="H(p_t, p_s)" /> teaches the student to infer the entire object from a tiny part —
                which is why DINO's <code>[CLS]</code> attention maps spontaneously segment objects with zero masks!
              </p>
              <p>
                Now check the 3-prototype numbers in Panel B starting from raw logits{' '}
                <MathFormula tex="[2.00, 1.00, 0.50]" />. Row 1 (no centering, <MathFormula tex="\tau_t = 0.04" />):
                dividing by 0.04 inflates logits to <MathFormula tex="[50, 25, 12.5]" />, collapsing softmax onto{' '}
                <MathFormula tex="[1.000, 0.000, 0.000]" /> (dominant collapse). Row 2 (centering on, gentle{' '}
                <MathFormula tex="\tau_t = 0.25" />): subtracting <MathFormula tex="c = [1.90, 0.92, 0.48]" /> gives{' '}
                <MathFormula tex="[0.10, 0.08, 0.02]" />, flattening into near-uniform{' '}
                <MathFormula tex="[0.377, 0.348, 0.274]" />. Row 3 balances both — crisp, informative probabilities{' '}
                <MathFormula tex="[0.574, 0.348, 0.078]" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'Emerging Properties in Self-Supervised Vision Transformers (DINO)',
              authors: 'M. Caron, H. Touvron, I. Misra, H. Jégou, J. Mairal, P. Bojanowski, A. Joulin',
              venue: 'ICCV',
              year: 2021,
            },
          ],
        },
        {
          id: 'dinov2-registers-dinov3-gram',
          title: 'DINOv2 (2023), ViT Registers (ICLR 2024) & DINOv3 Gram Anchoring (2025)',
          subtitle: 'Stage 5 · The modern recipe for universal frozen dense visual backbones',
          tag: 'SOTA 2024–2025 · DINO Lineage',
          fragments: 1,
          takeaway:
            'DINOv2 fuses image-level DINO + patch-level iBOT + KoLeo entropy; Registers stop high-norm artifact tokens; DINOv3 (ViT-7B) adds Gram anchoring to prevent long-schedule dense feature degradation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    DINOv2 (Oquab et al., TMLR 2023)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <p><strong>Data:</strong> LVD-142M curated deduplicated image corpus (retrieval-balanced).</p>
                    <p><strong>Dual Loss:</strong> Global <code>[CLS]</code> DINO + masked patch-level <strong>iBOT</strong> (image BERT-style patch self-distillation) with dual heads.</p>
                    <p><strong>Uniformity:</strong> <strong>KoLeo</strong> (Kozachenko–Leonenko entropy) regularizer <MathFormula tex="-\frac{1}{n}\sum \log d_i" /> maximizes nearest-neighbor spacing on <MathFormula tex="\mathcal{S}^{d-1}" />.</p>
                    <p><strong>Efficiency:</strong> <strong>Sinkhorn-Knopp</strong> (iterative row/col balancing) replaces EMA mean for faster stability.</p>
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    ViT Registers (Darcet et al., ICLR 2024)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <p><strong>Artifact Bug:</strong> Large ViTs (DINOv2, OpenCLIP, DeiT-III) grow massive <strong>high-norm outlier tokens</strong> in flat, low-info background patches (sky/wall).</p>
                    <p><strong>Root Cause:</strong> The network repurposes redundant background patch tokens as <em>internal scratchpad memory</em> to store global image summaries during self-attention!</p>
                    <p><strong>Fix:</strong> Append <strong>4 learnable register tokens</strong> after patch embeddings and discard them at output → crisp, artifact-free dense attention maps!</p>
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    DINOv3 (Siméoni et al., arXiv 2025)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <p><strong>Scale:</strong> ViT-7B teacher trained on <strong>1.7 billion</strong> unlabeled images (natural + aerial).</p>
                    <p><strong>Failure at Scale:</strong> Over very long schedules, global <code>[CLS]</code> objectives make patch tokens echo the whole scene — degrading dense segmentation/depth!</p>
                    <p><strong>Gram Anchoring:</strong> Regularizes the student's pairwise patch <strong>Gram matrix</strong> <MathFormula tex="X_S X_S^\top" /> to match an earlier EMA teacher snapshot <MathFormula tex="X_G X_G^\top" />, preserving fine-grained locality without freezing semantics!</p>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Why Gram Anchoring Beats Direct Feature Matching">
                  Matching raw vectors <MathFormula tex="\|X_S - X_G\|_F^2" /> freezes the representation coordinate
                  frame, stopping continued global semantic improvement. Matching normalized pairwise similarities{' '}
                  <MathFormula tex="\| \hat{X}_S \hat{X}_S^\top - \hat{X}_G \hat{X}_G^\top \|_F^2" /> is{' '}
                  <strong>rotation/orthogonal-transform invariant</strong> — the space stays free to rotate and grow
                  sharper semantics while locking local patch-to-patch neighborhood geometry!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three cards from left to right as one cohesive recipe solving successive scaling bugs.
                <strong>DINOv2</strong> (left) added patch-level <strong>iBOT</strong> distillation and{' '}
                <strong>KoLeo</strong> nearest-neighbor spreading so patch tokens carry sharp local geometry, plus
                Sinkhorn-Knopp balancing for faster distributed convergence. <strong>ViT Registers</strong> (center)
                fixed a bizarre artifact: large ViTs hijack low-information sky/wall patches as scratchpad memory for
                global summaries, spiking their norms; four discardable register tokens cleanly absorb that job.
              </p>
              <p>
                <strong>DINOv3</strong> (right, ViT-7B on 1.7B images) solved a subtler long-horizon bug: after enough
                training steps, the global <code>[CLS]</code> loss leaks scene-wide averages into every patch token,
                hurting dense benchmarks like ADE20K segmentation. <strong>Gram anchoring</strong> matches the
                normalized pairwise patch similarity matrix <MathFormula tex="\hat{X}_S \hat{X}_S^\top" /> to an
                earlier teacher snapshot — rotation-invariant, so semantics keep improving while local patch geometry
                stays locked. That makes frozen DINOv2/v3 the default backbone for robotics, depth, and 3D pipelines.
              </p>
            </>
          ),
          references: [
            {
              label: 'DINOv2: Learning Robust Visual Features without Supervision',
              authors: 'M. Oquab, T. Darcet, T. Moutakanni, et al.',
              venue: 'TMLR',
              year: 2023,
            },
            {
              label: 'Vision Transformers Need Registers',
              authors: 'T. Darcet, M. Oquab, J. Mairal, P. Bojanowski',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'DINOv3',
              authors: 'O. Siméoni, H. V. Vo, M. Seitzer, et al.',
              venue: 'arXiv:2508.10104',
              year: 2025,
            },
          ],
        },
        {
          id: 'bert-vs-mae-asymmetric',
          title: 'Masked Autoencoders: BERT (15% MLM) vs. MAE (75% Asymmetric)',
          subtitle: 'Stage 1–3 · Information density dictates optimal masking ratio & encoder FLOPs',
          tag: 'Architecture · Masked Modeling',
          fragments: 1,
          takeaway:
            'Text is information-dense (15% mask); images are spatially redundant (75% mask) and videos even more so (90%). Dropping masked tokens cuts ViT self-attention FLOPs by (1 − m)² — 16× at m = 75%!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>Acronyms:</strong> <strong>BERT MLM</strong> = Bidirectional Encoder Representations from
                Transformers, Masked Language Modeling (predicting hidden discrete words). <strong>MAE</strong> = Masked
                Autoencoder — <em>asymmetric</em> because a heavy encoder processes only 25% visible patches while a
                tiny decoder reconstructs all 100% (then is discarded). A <strong>tubelet</strong> is a 3D video patch
                spanning space and time (e.g., <MathFormula tex="2 \times 16 \times 16" />).
              </div>
              <BertVsMaeSvg />
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                  <MetricChart
                    title="Exact Encoder Self-Attention FLOPs Ratio: (1 − m)²"
                    defaultScale="linear"
                    allowScaleToggle={false}
                    items={[
                      { label: 'm = 15% (BERT style)', sublabel: '85% visible tokens', value: 72.25, displayValue: '72.3% (1.38× faster)', tone: 'danger' },
                      { label: 'm = 50% (moderate)', sublabel: '50% visible tokens', value: 25.0, displayValue: '25.0% (4.0× faster)', tone: 'warn' },
                      { label: 'm = 75% (MAE image)', sublabel: '25% visible tokens', value: 6.25, displayValue: '6.25% (16.0× faster)', tone: 'teal' },
                      { label: 'm = 90% (VideoMAE)', sublabel: '10% visible tubelets', value: 1.0, displayValue: '1.0% (100× faster)', tone: 'ok' },
                    ]}
                    footnote="Recall BERT keeps [MASK] tokens inside the encoder (100% FLOPs); MAE drops them entirely until the lightweight decoder!"
                  />
                  <div className="panel-box">
                    <div className="panel-box-title">Why Per-Patch Normalization Matters in MAE</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <p>
                        He et al. (CVPR 2022) showed MSE computed over raw RGB values focuses excessively on global patch
                        brightness. Normalizing each target patch to <strong>zero mean and unit variance</strong>{' '}
                        individually emphasizes local contrast and object structure (+~0.5% ImageNet fine-tune gain!).
                      </p>
                      <p>
                        Notice the loss is computed <strong>strictly on masked patches</strong> — predicting visible
                        tokens teaches trivial identity copying.
                      </p>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of the SVG to see why modality redundancy changes everything. Words in text are
                compressed symbols, so hiding even 15% forces deep syntactic reasoning — and BERT still feeds every{' '}
                <code>[MASK]</code> token through the full encoder, creating both 100% attention cost and a
                pretrain/finetune mismatch. Natural images are heavily redundant spatially, so hiding only 15% lets a
                model copy neighboring pixels trivially; MAE jumps all the way to <strong>75% masking</strong> and
                physically <em>drops</em> those 147 masked tokens from the ViT encoder.
              </p>
              <p>
                Check the <code>MetricChart</code> below: self-attention scales quadratically with visible sequence
                length, so keeping 25% of patches cuts attention FLOPs to <MathFormula tex="0.25^2 = 6.25\%" /> (a 16×
                drop), and VideoMAE's 90% tubelet masking hits 100×! Remember that MLP/FFN layers scale linearly as{' '}
                <MathFormula tex="(1 - m)" /> (4× at 75%) and the small decoder still sees 100% of tokens — giving a
                net <strong>3×–4× end-to-end training speedup</strong> plus substantial VRAM savings.
              </p>
            </>
          ),
          references: [
            {
              label: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
              authors: 'J. Devlin, M.-W. Chang, K. Lee, K. Toutanova',
              venue: 'NAACL',
              year: 2019,
            },
            {
              label: 'Masked Autoencoders Are Scalable Vision Learners (MAE)',
              authors: 'K. He, X. Chen, S. Xie, Y. Li, P. Dollár, R. Girshick',
              venue: 'CVPR',
              year: 2022,
            },
          ],
        },
        {
          id: 'mae-vs-dino-spectral-tradeoff',
          title: 'MAE vs. DINO / Contrastive: Linear Probe vs. Fine-Tuning Gap',
          subtitle: 'Stage 4 · Why MAE dominates fine-tuning efficiency yet lags badly on frozen k-NN / linear probe',
          tag: 'Trade-Off · Objective Geometry',
          fragments: 1,
          takeaway:
            'MAE reconstructs low-level high-frequency pixel textures, forcing deep layers to memorize detail (great initialization for full fine-tuning, weak frozen linear/k-NN features vs. DINOv2/v3).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Evaluation Regime Gap: Pixel Reconstruction (MAE) vs. Joint-Embedding (DINOv2)"
                columns={['Evaluation Protocol', 'Typical ViT-L Behavior', 'Reason']}
                steps={[
                  {
                    label: 'Frozen k-NN / Zero-Shot',
                    status: 'fault',
                    summary: 'MAE performs very poorly when frozen — semantically similar objects sit far apart in raw MSE feature space.',
                    state: {
                      'MAE (Pixel L2)': 'Weak (~40–55% ImageNet k-NN)',
                      'DINOv2 / DINOv3': 'Exceptional (~82%+ k-NN)',
                      'CLIP / SigLIP 2': 'Strong Zero-Shot (text-aligned)',
                    },
                  },
                  {
                    label: 'Frozen Linear Probe',
                    status: 'normal',
                    summary: 'Single linear layer atop frozen backbone still struggles on MAE because class info sits entangled in late texture layers.',
                    state: {
                      'MAE (Pixel L2)': 'Moderate (~73–76% ViT-L)',
                      'DINOv2 / DINOv3': 'SOTA (~84–86%+ ViT-L/g)',
                      'CLIP / SigLIP 2': 'High (strong global class axes)',
                    },
                  },
                  {
                    label: 'End-to-End Fine-Tuning',
                    status: 'ok',
                    summary: 'When all weights adapt to labeled data, MAE catches up and often excels thanks to rich spatial inductive bias & fast pre-training!',
                    state: {
                      'MAE (Pixel L2)': 'Strong (~85.9% ViT-L, fast pretrain!)',
                      'DINOv2 / DINOv3': 'Very Strong (best low-label transfer)',
                      'CLIP / SigLIP 2': 'Strong (best open-vocab transfer)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Attention Entropy Diagnostic (Park et al., ICLR 2023)">
                  Spectral analysis of ViT layers reveals the root cause: <strong>contrastive/DINO</strong> models act
                  like <em>low-pass semantic filters</em> (global shape, object-level attention in deep layers), whereas{' '}
                  <strong>MAE</strong> preserves <em>high-frequency local texture</em> (sharp local attention patterns)
                  — ideal as a spatial initialization when you can afford full fine-tuning, suboptimal as a frozen
                  feature extractor!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the three rows of the <code>StateTrace</code> table to diagnose the classic MAE paradox.
                On row 1 (<strong>frozen k-NN</strong>), MAE lags badly around 40–55% while DINOv2/v3 surges past 82%.
                On row 2 (<strong>frozen linear probe</strong>), MAE still trails because semantic object identity
                remains entangled with low-level pixel texture features in late layers. Flip to row 3 (<strong>end-to-end
                fine-tuning</strong>) and the story reverses: MAE rockets to ~85.9% on ViT-Large at a fraction of the
                pre-training GPU cost!
              </p>
              <p>
                The spectral callout explains why: Park et al. (ICLR 2023) showed contrastive and DINO objectives act
                like <em>low-pass semantic filters</em> (global shape), while MAE acts as a <em>high-frequency local
                texture builder</em>. That exact split sets up our finale: <strong>JEPA</strong> keeps MAE's fast
                token-dropping encoder while swapping the prediction target from raw pixels to abstract EMA latents.
              </p>
            </>
          ),
        },
        {
          id: 'check-dino-mae-gram',
          title: 'Diagnostic Check: DINO Collapse, Registers, Gram Anchoring & MAE',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Centering blocks dominant collapse, sharpening blocks uniform collapse, registers offload global scratchpad artifacts, and Gram anchoring locks patch similarity structure across long schedules.',
          visual: (
            <CheckQuestion
              scenario="A research team scales a DINO-style ViT-g backbone to 1M training steps and notices two issues: (1) bright high-norm outlier patches appear on plain sky backgrounds in attention maps, and (2) late in training, global ImageNet linear probe keeps climbing while dense ADE20K segmentation steadily drops."
              prompt="Which pair of verified techniques directly solves (1) and (2)?"
              options={[
                {
                  id: 'a',
                  label: '(1) Append 4 learnable register tokens to absorb global scratchpad summaries off background patches; (2) Add DINOv3 Gram anchoring matching X_S X_Sᵀ to an earlier EMA teacher',
                  detail: 'Correct: register tokens (Darcet et al., ICLR 2024) remove background artifact spikes without harming global accuracy, and Gram anchoring (Siméoni et al., 2025) preserves patch locality rotation-invariantly across long schedules.',
                },
                {
                  id: 'b',
                  label: '(1) Turn off teacher centering so one prototype absorbs background norm; (2) Replace EMA self-distillation with BERT-style 15% [MASK] reconstruction directly in pixel space',
                  detail: 'Wrong: disabling centering causes dominant-dimension collapse, and 15% pixel masking leaves local patch shortcuts unsolved.',
                },
                {
                  id: 'c',
                  label: '(1) Raise teacher temperature τ_t above student temperature τ_s to smooth maps; (2) Regress student patch tokens directly onto raw RGB teacher patches using L2 pixel MSE',
                  detail: 'Wrong: τ_t > τ_s induces uniform collapse, and raw pixel MSE pulls global features toward blurry texture averaging.',
                },
                {
                  id: 'd',
                  label: '(1) Freeze the linear patch-embedding projection and strip positional encodings; (2) Prune 90% of register tokens at test time and replace prototypes with batch InfoNCE',
                  detail: 'Freezing patch projection helped MoCo-v3 instability (not sky artifact scratchpad tokens), and removing positional encodings destroys spatial segmentation.',
                },
              ]}
              correctId="a"
              explanation="Darcet et al. (ICLR 2024) diagnosed that large ViTs hijack low-information background patches as scratchpad memory, creating high-norm outlier tokens; adding 4 discardable register tokens cleanly absorbs those global summaries. Later, Siméoni et al. (2025, DINOv3) showed long global-objective schedules cause patches to echo the whole scene, degrading dense tasks; Gram anchoring regularizes the normalized patch Gram matrix X_S X_Sᵀ against an earlier EMA snapshot, preserving local geometry while allowing semantics to keep improving."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly every chapter piece fits together: contrastive hypersphere geometry → collapse
                diagnostics → DINOv2/v3 dense geometry → MAE asymmetric speed. Now we synthesize all of them into{' '}
                <strong>JEPA world models</strong>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-08-jepa-world-models-lab',
      number: '8.2.3',
      title: 'JEPA World Models (I-JEPA, V-JEPA 2 / 2.1) & Interactive Lab',
      depth: 'sota',
      summary:
        'Move from pixel generation to abstract latent world models: I-JEPA multi-block target prediction, V-JEPA spatio-temporal tubelets, 2025–2026 frontier V-JEPA 2 / V-JEPA 2-AC robotic planning & V-JEPA 2.1 dense deep self-supervision, Staff/Principal objective selection forensics, and ContrastiveJepaLab.',
      prerequisites: ['Sections 8.2.1–8.2.2 (EMA targets, ViT masking)', 'Chapters 4 & 6 (ViT / Patch Tokens)'],
      terms: ['I-JEPA', 'V-JEPA', 'V-JEPA 2-AC', 'V-JEPA 2.1', 'Multi-Block Masking', 'World Model'],
      slides: [
        {
          id: 'lecun-jepa-world-model-paradigm',
          title: 'From Generative Pixels to Latent Predictive World Models (JEPA)',
          subtitle: 'Stage 1–2 · Avoiding both pixel-level entropy waste AND brittle hand-made augmentations',
          tag: 'First Principles · World Models',
          fragments: 1,
          takeaway:
            'JEPA predicts abstract EMA teacher embeddings of masked/future target regions from visible context — capturing controllable scene dynamics while completely ignoring uninformative stochastic pixels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <JepaVsGenerativeSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why JEPA Needs Neither Negative Pairs Nor Color Jitter
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Joint-embedding invariant SSL (SimCLR, BYOL, DINO) forces{' '}
                    <MathFormula tex="E(x_1) \approx E(x_2)" /> — requiring hand-crafted image augmentations that can
                    destroy task-critical signals (e.g., flipping left/right breaks driving steering; color jitter breaks
                    traffic lights!). <strong>JEPA</strong> instead conditions a lightweight predictor{' '}
                    <MathFormula tex="g_\phi(s_x, z)" /> on <em>positional mask tokens</em> or{' '}
                    <em>robot actions</em> <MathFormula tex="z = a_t" />, predicting how the world changes strictly in
                    latent space without synthesizing a single pixel!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three columns of the SVG as the synthesis of all of Chapter 8. Column 1
                (<strong>Generative pixel models</strong>) wastes capacity predicting high-frequency unpredictable
                texture bits. Column 2 (<strong>Invariant joint-embedding SSL</strong> like SimCLR, BYOL, DINO) drops
                pixels, yet demands hand-crafted augmentations — dangerous in domains like driving (flipping left/right
                reverses steering!) or traffic lights (color jitter swaps red and green!).
              </p>
              <p>
                Column 3 introduces <strong>JEPA (Joint-Embedding Predictive Architecture)</strong>. Instead of forcing
                two distorted views to have identical embeddings, JEPA feeds context <MathFormula tex="x" /> plus a
                latent conditioning variable <MathFormula tex="z" /> (either masked spatial coordinates or a robot
                action <MathFormula tex="a_t" />) into a predictor that forecasts the abstract target embedding{' '}
                <MathFormula tex="s_y" />. Constant collapse is prevented using the exact EMA target encoder +{' '}
                <code>stop_gradient</code> + LayerNorm pattern you already learned in BYOL and DINO!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Path Towards Autonomous Machine Intelligence',
              authors: 'Y. LeCun',
              venue: 'OpenReview',
              year: 2022,
            },
          ],
        },
        {
          id: 'ijepa-and-vjepa-mechanics',
          title: 'I-JEPA (CVPR 2023) & V-JEPA (2024): Multi-Block Masking Internals',
          subtitle: 'Stage 3 · Exact context/target/predictor tensor flow and why block scale beats random patches',
          tag: 'Architecture · I-JEPA / V-JEPA',
          fragments: 1,
          takeaway:
            'I-JEPA predicts 4 large semantic target blocks (15–20% area each) in EMA latent space from a single visible context block; V-JEPA extends this to 3D spatio-temporal video tubelets using L1 latent loss.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>Family Definitions:</strong> <strong>I-JEPA</strong> (Image-JEPA) predicts masked 2D semantic
                image blocks in latent space. <strong>V-JEPA</strong> (Video-JEPA) extends this to 3D spatio-temporal
                video tubelets. <strong>LN</strong> (LayerNorm) normalizes each teacher token across its channel
                dimension, stabilizing target scale and preventing variance drift.
              </div>
              <div className="panel-box">
                <div className="panel-box-title">I-JEPA &amp; V-JEPA Forward Pass &amp; Objective</div>
                <MathFormula
                  tex="\hat{s}_{y}(m) = g_\phi\!\left(\underbrace{f_\theta(x_{\text{ctx}})}_{s_x \in \mathbb{R}^{N_{\text{ctx}} \times D}},\; \underbrace{\{[\text{MASK}] + \mathrm{pos}_i\}_{i \in B_m}}_{\text{target coordinates}}\right), \qquad \mathcal{L}_{\text{JEPA}} = \frac{1}{M}\sum_{m=1}^M \left\|\hat{s}_y(m) - \mathrm{sg}\!\left(\mathrm{LN}\big(f_{\bar{\theta}}(x)\big)_{B_m}\right)\right\|_p^p"
                  display
                />
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>I-JEPA:</strong> <MathFormula tex="p = 2" /> (L2 over LayerNormed teacher patches).{' '}
                  <strong>V-JEPA:</strong> <MathFormula tex="p = 1" /> (L1 loss over 3D video tubelet latents — found more
                  robust to heavy motion uncertainty than L2!).
                </div>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Critical Choice: Multi-Block vs. Random Masking
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If you mask small random 16×16 patches (like MAE), the narrow predictor easily interpolates teacher
                      latents from adjacent visible patches using local texture statistics! Masking{' '}
                      <strong>large contiguous blocks</strong> (4 target blocks covering 15–20% area each in I-JEPA;
                      large 3D short-/long-range tubelet blocks ~90% masked in V-JEPA) forces global object-level
                      reasoning.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Target Encoder Processes the FULL Input
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      During training, <MathFormula tex="f_{\bar{\theta}}" /> encodes the <em>entire unmasked</em> image
                      or clip under <code>torch.no_grad()</code> — supplying clean, globally contextualized target
                      embeddings — and only the target-block indices <MathFormula tex="B_m" /> are sliced out for the
                      loss! Meanwhile, the student context encoder <MathFormula tex="f_\theta" /> sees only visible
                      context tokens (fast!).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the dataflow in the top equation piece by piece. The student context encoder{' '}
                <MathFormula tex="f_\theta" /> reads only visible context patches <MathFormula tex="x_{\text{ctx}}" />{' '}
                (fast, token-dropped!). A narrow predictor <MathFormula tex="g_\phi" /> takes those context latents
                plus learned <code>[MASK]</code> tokens tagged with target block coordinates{' '}
                <MathFormula tex="\mathrm{pos}_i" /> and forecasts each target patch's representation. Meanwhile, the
                EMA teacher <MathFormula tex="f_{\bar{\theta}}" /> encodes the <em>entire unmasked</em> image or video
                under <code>torch.no_grad()</code>, and we slice out indices <MathFormula tex="B_m" /> for the loss.
              </p>
              <p>
                Two subtle design choices make this work (cards below). First, <strong>large contiguous multi-block
                masking</strong> defeats local neighbor interpolation, forcing genuine object-level prediction;{' '}
                <strong>V-JEPA</strong> also swaps L2 for L1 (<MathFormula tex="p = 1" />) to stay robust under noisy
                motion. Second, keeping <MathFormula tex="g_\phi" /> narrow (dim 384 vs. backbone 1024/1280) prevents
                the predictor from memorizing shortcuts — pushing abstract semantics straight into{' '}
                <MathFormula tex="f_\theta" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture (I-JEPA)',
              authors: 'M. Assran, Q. Duval, I. Misra, P. Bojanowski, P. Vincent, M. Rabbat, Y. LeCun, N. Ballas',
              venue: 'CVPR',
              year: 2023,
            },
            {
              label: 'Revisiting Feature Prediction for Learning Visual Representations from Video (V-JEPA)',
              authors: 'A. Bardes, Q. Garrido, J. Ponce, X. Chen, M. Rabbat, Y. LeCun, M. Assran, N. Ballas',
              venue: 'arXiv:2404.08471',
              year: 2024,
            },
          ],
        },
        {
          id: 'vjepa2-and-vjepa21-frontier',
          title: '2025–2026 Frontier: V-JEPA 2, V-JEPA 2-AC & V-JEPA 2.1',
          subtitle: 'Stage 5 · Action-free internet video scaling → zero-shot robot planning & dense deep supervision',
          tag: 'SOTA 2025–2026 · Video World Models',
          fragments: 1,
          takeaway:
            'V-JEPA 2 (2025) pre-trains on >1M hours of video and post-trains V-JEPA 2-AC for real-robot MPC planning; V-JEPA 2.1 (2026) adds dense visible+masked loss and deep hierarchical layer supervision.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45, padding: '0.45rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong>Planning Terms:</strong> A <strong>world model</strong> predicts how environment state evolves
                under actions. <strong>MPC</strong> (Model-Predictive Control) plans ahead by scoring candidate action
                sequences and executing the best first step, then re-planning. <strong>CEM</strong> (Cross-Entropy
                Method) iteratively samples and refines candidate action sequences minimizing latent goal distance.
              </div>
              <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    V-JEPA 2 &amp; V-JEPA 2-AC (Assran et al., arXiv:2506.09985, 2025)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <p><strong>Stage 1 (Action-Free):</strong> Self-supervised pre-training on <strong>&gt;1 million hours</strong> of internet video builds an intuitive physics perception backbone (gravity, occlusion, momentum).</p>
                    <p><strong>Stage 2 (Action-Conditioned):</strong> Post-trains a compact autoregressive predictor <strong>V-JEPA 2-AC</strong> on a small robot-interaction dataset (e.g., Droid) while keeping the V-JEPA 2 encoder <em>frozen</em>.</p>
                    <p><strong>Zero-Shot Planning:</strong> Given a goal image <MathFormula tex="x_{\text{goal}}" />, sample candidate action sequences and pick the sequence minimizing latent energy <MathFormula tex="\|\hat{s}_{t+H} - E(x_{\text{goal}})\|_1" /> via model-predictive control (CEM) — zero pixel generation during rollout!</p>
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    V-JEPA 2.1 (Mur-Labadia et al., arXiv:2603.14482, 2026)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <p><strong>1. Dense Predictive Loss:</strong> Both <em>visible</em> and <em>masked</em> tokens contribute to the training signal — sharpening explicit spatial &amp; temporal grounding instead of only masked slots.</p>
                    <p><strong>2. Deep Self-Supervision:</strong> Applies the JEPA objective hierarchically across <em>multiple intermediate encoder layers</em> rather than only the final block.</p>
                    <p><strong>3. Multimodal Tokenizer:</strong> Unified training across both static images and videos.</p>
                    <p><strong>Verified Gains:</strong> 77.7 Something-Something-V2 · 0.307 RMSE NYUv2 depth (linear probe) · <strong>+20-pt</strong> real-robot grasping gain over V-JEPA 2-AC!</p>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="World-Model Contrast: Sora/Video Diffusion vs. V-JEPA 2">
                  Generative video diffusion simulators (Chapter 15) excel at photorealistic visual synthesis and
                  creative rollouts, yet spend huge inference FLOPs denoising every pixel. Latent world models like{' '}
                  <strong>V-JEPA 2-AC</strong> plan trajectories <em>directly in abstract latent space</em> — trading
                  pixel photorealism for speed, physical invariance, and closed-loop robotic control!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the left card as a clean two-stage pipeline. <strong>V-JEPA 2</strong> first trains action-free on
                over a million hours of internet video, acquiring intuitive physics (gravity, occlusion, momentum) at
                scale. Then <strong>V-JEPA 2-AC</strong> (Action-Conditioned) freezes that backbone and post-trains a
                compact autoregressive predictor on a small robot dataset (like Droid). At test time, given a goal image,
                MPC with CEM samples candidate action sequences and picks whichever minimizes L1 distance to{' '}
                <MathFormula tex="E(x_{\text{goal}})" /> — planning entirely in latent space without rendering pixels!
              </p>
              <p>
                The right card covers <strong>V-JEPA 2.1</strong> (arXiv:2603.14482, 2026), which closes the dense
                feature gap via three upgrades: supervising both visible and masked tokens, adding deep hierarchical
                self-supervision across intermediate layers, and unifying image+video tokenization. Cited benchmark gains
                include 77.7 on Something-Something-V2, 0.307 RMSE NYUv2 linear-probe depth, 7.71 mAP Ego4D, 40.8
                Recall@5 EPIC-KITCHENS, 5.687 ATE TartanDrive, and a <strong>+20-pt real-robot grasping gain</strong>{' '}
                over V-JEPA 2-AC — complementing photorealistic video diffusion simulators in <strong>Chapter 15</strong>.
              </p>
            </>
          ),
          references: [
            {
              label: 'V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning',
              authors: 'M. Assran, A. Bardes, et al.',
              venue: 'arXiv:2506.09985',
              year: 2025,
            },
            {
              label: 'V-JEPA 2.1: Unlocking Dense Features in Video Self-Supervised Learning',
              authors: 'L. Mur-Labadia, M. Muckley, A. Bar, M. Assran, et al.',
              venue: 'arXiv:2603.14482',
              year: 2026,
            },
          ],
        },
        {
          id: 'staff-ssl-architecture-selection',
          title: 'Staff/Principal Forensics: Selecting & Debugging SSL Architectures',
          subtitle: 'Stage 6 · Production decision pipeline & live collapse/health monitoring checklist',
          tag: 'Production · Architecture Selection',
          fragments: 1,
          takeaway:
            'Match SSL objective strictly to the downstream contract: SigLIP 2 for open-vocab/VLM vision, DINOv2/v3+Registers for frozen dense geometry, MAE for fast fine-tuning, and V-JEPA 2/2.1 for action-conditioned world modeling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Production SSL Objective Selection & Diagnostic Pipeline"
                actors={[
                  { id: 'task', label: 'Task Contract', sublabel: 'Frozen vs. Tuned' },
                  { id: 'obj', label: 'SSL Family', sublabel: 'SigLIP2/DINO/JEPA' },
                  { id: 'diag', label: 'Live Telemetry', sublabel: 'Collapse Probes' },
                  { id: 'eval', label: 'Downstream Eval', sublabel: 'Probe / Dense / MPC' },
                ]}
                steps={[
                  {
                    from: 'task',
                    to: 'obj',
                    label: 'Open-Vocab / VLM Tower?',
                    detail: 'Select SigLIP 2 (NaFlex aspect ratio + LocCa captioning + self-distillation) for zero-shot retrieval and multimodal VLM grounding without global softmax sync bottlenecks.',
                    cost: 'Image-Text',
                  },
                  {
                    from: 'task',
                    to: 'obj',
                    label: 'Frozen Dense Depth / Seg?',
                    detail: 'Select DINOv2 + Registers or DINOv3 (Gram anchoring) — unmatched patch-level correspondence, segmentation, and depth out of the box without fine-tuning.',
                    cost: 'Label-Free',
                  },
                  {
                    from: 'task',
                    to: 'obj',
                    label: 'Physical Dynamics / Robotics?',
                    detail: 'Select V-JEPA 2 / 2.1 (+ AC predictor): learns intuitive physics from internet video and supports zero-shot MPC planning in latent space without pixel rollouts.',
                    cost: 'Video+Action',
                  },
                  {
                    from: 'obj',
                    to: 'diag',
                    label: 'Stream erank(Σ) & Entropies',
                    detail: 'Log effective rank erank(Σ), L_align vs L_uniform jointly, teacher/student entropy H(p_t)/H(p_s), dead prototype %, max |logit| (1/τ clamp), and patch-norm outliers.',
                    cost: 'Every 100 steps',
                  },
                  {
                    from: 'diag',
                    to: 'eval',
                    label: 'Gate on Dense + k-NN!',
                    detail: 'Global ImageNet linear probe can rise even while dense ADE20K segmentation collapses (DINOv3 pathology!) — always track both global and dense evals.',
                    kind: 'return',
                    cost: 'Pre-launch gate',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Loss Forensics Cheat Sheet</div>
                    <div className="mono" style={{ fontSize: '0.74rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      <div>• erank(Σ) plummeting → dimensional collapse (fix: VICReg / lower aug)</div>
                      <div>• DINO H(p_t) → 0 → centering off or m too slow</div>
                      <div>• DINO H(p_t) → log K → τ_t too high (sharpen!)</div>
                      <div>• Sky patch norms &gt; 10× → missing ViT Registers</div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>When MAE Still Wins</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Under tight pre-training GPU budgets where you <em>know</em> you will run supervised full
                      fine-tuning on domain data (e.g., X-rays, satellite SAR, microscopy where color jitter or DINO
                      crops are unsafe), MAE's 3×–4× token-dropping speedup remains a rock-solid, zero-collapse baseline!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left to right across the <code>SequenceDiagram</code> as a practical pre-launch checklist. Start
                from your <strong>task contract</strong>: choose <strong>SigLIP 2</strong> when you need open-vocabulary
                text alignment or a VLM vision tower; choose <strong>DINOv2/v3 + Registers</strong> for unmatched frozen
                dense segmentation, depth, or 3D correspondence; choose <strong>V-JEPA 2 / 2.1</strong> for physical
                dynamics and robot control. (And check the bottom-right card: when you have tight GPU budgets and safe
                full fine-tuning in specialized domains like X-rays or radar, <strong>MAE</strong> still shines!)
              </p>
              <p>
                Finally, memorize the <strong>monitoring rule</strong> from the last two diagram arrows and the loss
                forensics card: never gate a multi-million-dollar SSL run on a single scalar loss or ImageNet top-1
                probe alone. Stream <MathFormula tex="\mathrm{erank}(\Sigma)" />, teacher/student entropy,{' '}
                <MathFormula tex="1/\tau" /> logit max, outlier patch norms, and dense patch evals together — catching
                DINOv3-style dense degradation long before launch.
              </p>
            </>
          ),
        },
        {
          id: 'interactive-contrastive-jepa-lab',
          title: 'Interactive Simulator: InfoNCE, Collapse, DINO & JEPA Lab',
          subtitle: 'Stage 6 · Predict → Observe → Explain across all four Chapter 8 mechanisms',
          tag: 'Lab · Interactive Simulation',
          fragments: 0,
          takeaway:
            'Interactively sweeping τ and K (InfoNCE vs. SigLIP), scrubbing covariance rank (Barlow/VICReg), breaking DINO centering/sharpening, and switching MAE vs. JEPA masking turns theory into live verifiable dynamics.',
          visual: <ContrastiveJepaLab />,
          notes: (
            <>
              <p>Use all four presets in <code>ContrastiveJepaLab</code> to confirm Chapter 8 invariants live:</p>
              <ol>
                <li>
                  <strong>InfoNCE τ &amp; SigLIP:</strong> Lower <MathFormula tex="\tau" /> from 0.40 to 0.05 to watch
                  hard-negative repulsion spike toward 100%, then toggle <strong>SigLIP Sigmoid</strong> to inspect
                  bias <MathFormula tex="b" /> decoupling.
                </li>
                <li>
                  <strong>Collapse &amp; Barlow/VICReg:</strong> Compare <em>Naive Siamese</em> (off-diagonals saturate
                  to 1.0, <code>erank → 1.0</code>) against <em>SimSiam</em>, <em>Barlow Twins</em>, and{' '}
                  <em>VICReg</em> (<code>C → I₄</code>, <code>erank → 4.0</code>).
                </li>
                <li>
                  <strong>DINO Center &amp; Sharpen:</strong> Toggle centering OFF (dominant collapse), raise{' '}
                  <MathFormula tex="\tau_t = 0.20" /> (uniform collapse), then hit <em>Balanced Preset</em>.
                </li>
                <li>
                  <strong>MAE vs. I-JEPA / V-JEPA 2.1:</strong> Compare scattered random vs. multi-block semantic
                  masking, sweep high-frequency entropy to 100%, and check exact{' '}
                  <MathFormula tex="(1 - m)^2" /> attention FLOP speedups!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-jepa-production-selection',
          title: 'Diagnostic Check: JEPA Masking, World Models & Objective Selection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'I-JEPA/V-JEPA pair contiguous multi-block semantic masking with EMA latent targets to discard unpredictable pixel entropy, enabling zero-shot MPC robotic planning (V-JEPA 2-AC) without pixel rollouts.',
          visual: (
            <CheckQuestion
              scenario="A robotics team wants to train a label-free visual world model from raw warehouse videos for closed-loop robotic grasping using model-predictive control (MPC). One engineer proposes pixel-level VideoMAE with random 1×16×16 scattered patches; another proposes V-JEPA 2 / 2.1 with multi-block latent targets + action-conditioned predictor."
              prompt="Why does V-JEPA 2 / 2.1 outperform pixel-level scattered VideoMAE for latent-space physical planning?"
              options={[
                {
                  id: 'a',
                  label: 'V-JEPA trains an autoregressive pixel decoder that synthesizes sharper 4K RGB rollouts at every MPC step so the planner scores candidate trajectories in image space',
                  detail: 'Wrong: V-JEPA has NO pixel decoder — it plans directly by minimizing L1 distance in abstract latent space, avoiding pixel rollouts entirely.',
                },
                {
                  id: 'b',
                  label: 'Scattered tiny patches force deeper physical reasoning than large blocks, so V-JEPA masks 1% of individual pixels randomly and avoids contiguous spatio-temporal tubes',
                  detail: 'Wrong: scattered small patches allow trivial local neighbor interpolation; I-JEPA and V-JEPA deliberately mask large contiguous spatio-temporal blocks!',
                },
                {
                  id: 'c',
                  label: 'V-JEPA replaces ViT self-attention blocks with un-normalized Barlow cross-correlation matrices supervised purely by ImageNet class labels rather than EMA targets',
                  detail: 'Wrong: V-JEPA uses ViT encoders + narrow predictor trained self-supervised on unlabeled video with an EMA target encoder.',
                },
                {
                  id: 'd',
                  label: 'Predicting contiguous multi-block EMA latents defeats local interpolation and drops unpredictable pixel entropy, letting V-JEPA 2-AC plan via latent energy without pixels',
                  detail: 'Correct: multi-block masking + EMA latent targets capture intuitive physics cleanly so capacity focuses on physical dynamics, while V-JEPA 2.1 adds visible+masked dense loss and deep hierarchical supervision (+20-pt grasping gain).',
                },
              ]}
              correctId="d"
              explanation="Pixel-level reconstruction wastes capacity on unpredictable high-frequency clutter (reflections, sensor grain) and averages multimodal futures into blurry pixels, while small scattered masks invite local interpolation shortcuts. I-JEPA and V-JEPA 2/2.1 combine large contiguous multi-block masking with stop-gradient EMA latent targets (plus visible+masked dense loss and deep layer self-supervision in V-JEPA 2.1), enabling action-conditioned zero-shot MPC planning directly in latent space."
            />
          ),
          notes: (
            <>
              <p>
                That completes Chapter 8 — from Shannon entropy and InfoNCE bounds through DINOv3, MAE, and V-JEPA 2.1
                world models. Next up, <strong>Chapters 9–10</strong> (Normalizing Flows, VAEs, GANs, Diffusion &amp;
                Flow Matching) flip the goal from discarding nuisance bits to sampling full multimodal data
                distributions!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
