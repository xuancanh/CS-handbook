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

/* ------------------------------------------------------------------ */
/* SVG 1: Passive Video Prediction vs V-M-C Action World Model        */
/* ------------------------------------------------------------------ */
function PassiveVsVmcSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of passive next-frame video prediction versus Ha and Schmidhuber V-M-C action-conditioned world model"
    >
      {/* Left: Passive Video Prediction */}
      <rect x="14" y="10" width="384" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        A. Passive Prediction: p(x<tspan baselineShift="sub" fontSize="7.2">t+1</tspan> | x<tspan baselineShift="sub" fontSize="7.2">≤t</tspan>)
      </text>

      <rect x="28" y="44" width="110" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="38" y="61" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Frames x<tspan baselineShift="sub" fontSize="5.5">1</tspan>..x<tspan baselineShift="sub" fontSize="5.5">t</tspan>
      </text>
      <text x="38" y="76" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        pos = 0.0, v = ?
      </text>

      <line x1="138" y1="65" x2="168" y2="65" stroke="var(--danger)" strokeWidth="1.6" />
      <rect x="168" y="44" width="214" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="178" y="61" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        No Action Conditioning (a<tspan baselineShift="sub" fontSize="5.5">t</tspan> hidden)
      </text>
      <text x="180" y="76" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        50% left (-1) + 50% right (+1) → 0.0!
      </text>

      <rect x="28" y="102" width="354" height="90" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="122" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Why passive predictors cannot plan counterfactuals:
      </text>
      <text x="42" y="140" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • L2 loss averages branching futures into blurry ghost states
      </text>
      <text x="42" y="157" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Cannot answer do(a_t = left) vs do(a_t = right)
      </text>
      <text x="42" y="174" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Allocates capacity to camera noise &amp; un-actuated clutter
      </text>

      {/* Right: V-M-C Action World Model */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="432" y="30" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        B. V-M-C World Model (Ha &amp; Schmidhuber, 2018)
      </text>

      <rect x="432" y="44" width="102" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="444" y="62" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        V: Vision VAE
      </text>
      <text x="444" y="77" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x_t → z_t ∈ ℝ³²
      </text>

      <line x1="534" y1="66" x2="554" y2="66" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="554" y="44" width="132" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="566" y="62" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        M: MDN-RNN Memory
      </text>
      <text x="566" y="77" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        p(z<tspan baselineShift="sub" fontSize="5.5">t+1</tspan> | z_t, a_t, h_t)
      </text>

      <line x1="686" y1="66" x2="704" y2="66" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="704" y="44" width="88" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="716" y="62" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        C: Policy
      </text>
      <text x="716" y="77" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        a_t=W[z_t,h_t]
      </text>

      <rect x="432" y="102" width="360" height="90" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="446" y="122" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Mental simulation loop (learning inside the dream):
      </text>
      <text x="446" y="140" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Given a_t = +1, z<tspan baselineShift="sub" fontSize="5.5">t+1</tspan> = +1.0 cleanly (zero mode blur!)
      </text>
      <text x="446" y="157" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • C has tiny footprint (~867 params in CarRacing) trained in M
      </text>
      <text x="446" y="174" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Action-conditioned transitions separate agent effect from noise
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 2: DreamerV3 RSSM Architecture                                 */
/* ------------------------------------------------------------------ */
function RssmArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DreamerV3 Recurrent State-Space Model splitting deterministic GRU state h_t and categorical stochastic latent z_t"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="30" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        RSSM Split State s_t = (h_t, z_t): Deterministic GRU Memory + Stochastic 32×32 Categorical Latents
      </text>

      {/* Inputs */}
      <rect x="30" y="50" width="134" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="68" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Prev State &amp; Act
      </text>
      <text x="42" y="83" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (h<tspan baselineShift="sub" fontSize="5.5">t−1</tspan>, z<tspan baselineShift="sub" fontSize="5.5">t−1</tspan>, a<tspan baselineShift="sub" fontSize="5.5">t−1</tspan>)
      </text>

      <line x1="164" y1="72" x2="192" y2="72" stroke="var(--accent)" strokeWidth="1.6" />

      {/* Deterministic GRU */}
      <rect x="192" y="46" width="174" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="206" y="65" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        GRU Recurrent Path
      </text>
      <text x="206" y="82" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        h_t = f_θ(h<tspan baselineShift="sub" fontSize="5.5">t−1</tspan>, z<tspan baselineShift="sub" fontSize="5.5">t−1</tspan>, a<tspan baselineShift="sub" fontSize="5.5">t−1</tspan>)
      </text>

      {/* Prior branch */}
      <line x1="366" y1="72" x2="398" y2="72" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="398" y="46" width="172" height="52" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="410" y="65" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Dynamics Prior p_θ(ẑ_t|h_t)
      </text>
      <text x="410" y="82" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        32×32 Cat + 1% Unimix
      </text>

      {/* Posterior branch */}
      <rect x="192" y="122" width="174" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="142" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Real Obs x_t (Encoder)
      </text>
      <text x="206" y="159" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CNN/MLP emb e_t = enc_φ(x_t)
      </text>

      <line x1="366" y1="149" x2="398" y2="149" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="320" y1="98" x2="398" y2="138" stroke="var(--accent)" strokeDasharray="3 3" strokeWidth="1.3" />

      <rect x="398" y="122" width="172" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="142" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Posterior q<tspan baselineShift="sub" fontSize="5.5">φ</tspan>(z<tspan baselineShift="sub" fontSize="5.5">t</tspan> | h<tspan baselineShift="sub" fontSize="5.5">t</tspan>, e<tspan baselineShift="sub" fontSize="5.5">t</tspan>)
      </text>
      <text x="410" y="159" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ST sample: z + p − sg(p)
      </text>

      {/* KL balance arrow */}
      <line x1="484" y1="98" x2="484" y2="122" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="494" y="113" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        0.8 dyn / 0.2 rep KL
      </text>

      {/* Heads */}
      <line x1="570" y1="72" x2="602" y2="72" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="570" y1="149" x2="602" y2="149" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="602" y="46" width="188" height="130" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="614" y="66" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Heads over s_t = [h_t, z_t]:
      </text>
      <text x="614" y="88" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Decoder: x̂_t = dec(s_t)
      </text>
      <text x="614" y="108" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        • Reward: symlog two-hot
      </text>
      <text x="614" y="128" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Continue: Bern(c_t | s_t)
      </text>
      <text x="614" y="148" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        • Imagine: use p_θ(ẑ|h) only!
      </text>
      <text x="614" y="166" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (zero pixel decoding in AC)
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 3: V-JEPA 2 Invariant Latent vs 3D Causal VAE + DiT            */
/* ------------------------------------------------------------------ */
function JepaVsCausalDitSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of V-JEPA 2 latent invariant energy prediction versus 3D Causal VAE plus Spacetime DiT video simulation"
    >
      {/* Top: V-JEPA 2 */}
      <rect x="14" y="10" width="792" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="28" y="29" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        1. Invariant Latent World Model (V-JEPA 2 / V-JEPA 2-AC): Predict Feature Embeddings, Drop Unpredictable Pixels
      </text>

      <rect x="28" y="42" width="136" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="60" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Video Clip x_t
      </text>
      <text x="40" y="75" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [T, H, W, 3]
      </text>

      <line x1="164" y1="64" x2="190" y2="64" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="190" y="42" width="144" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="202" y="60" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ViT-g + 3D RoPE
      </text>
      <text x="202" y="75" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        z_t ∈ ℝ<tspan baselineShift="super" fontSize="5.5">N_p × d</tspan>
      </text>

      <line x1="334" y1="64" x2="360" y2="64" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="360" y="42" width="184" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="372" y="60" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Action Predictor P_ψ(z_t, a_t)
      </text>
      <text x="372" y="75" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ‖ẑ<tspan baselineShift="sub" fontSize="5.5">t+1</tspan> − sg(E_EMA(x<tspan baselineShift="sub" fontSize="5.5">t+1</tspan>))‖₁
      </text>

      <line x1="544" y1="64" x2="570" y2="64" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="570" y="42" width="222" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="582" y="60" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        MPC / CEM Zero-Shot Planning
      </text>
      <text x="582" y="75" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        arg min_a ‖ẑ<tspan baselineShift="sub" fontSize="5.5">t+H</tspan> − z_goal‖₁
      </text>

      {/* Bottom: 3D Causal VAE + Spacetime DiT */}
      <rect x="14" y="112" width="792" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="28" y="131" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        2. Generative Pixel Simulator (Sora / Cosmos): 3D Causal VAE Compression + Spacetime-Patch DiT Flow Matching
      </text>

      <rect x="28" y="144" width="136" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="162" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Causal 3D Conv VAE
      </text>
      <text x="40" y="177" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1+(T−1)/4 × H/8 × W/8
      </text>

      <line x1="164" y1="166" x2="190" y2="166" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="190" y="144" width="166" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="202" y="162" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Spacetime Patchify
      </text>
      <text x="202" y="177" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        3D tokens + 3D RoPE + a_t
      </text>

      <line x1="356" y1="166" x2="382" y2="166" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="382" y="144" width="176" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="394" y="162" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        DiT Flow / Score ODE
      </text>
      <text x="394" y="177" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        v_θ(z_τ, τ, cond) → z₁
      </text>

      <line x1="558" y1="166" x2="584" y2="166" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="584" y="144" width="208" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="596" y="162" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3D Causal VAE Decoder
      </text>
      <text x="596" y="177" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        Multimodal HD RGB rollout
      </text>
    </svg>
  );
}

const RSSM_CODE = `import torch
import torch.nn.functional as F

def symlog(x: torch.Tensor) -> torch.Tensor:
    return torch.sign(x) * torch.log1p(torch.abs(x))

def unimix_probs(logits: torch.Tensor, mix: float = 0.01) -> torch.Tensor:
    # logits: [B, 32, 32] -> 32 categorical distributions of 32 classes
    probs = F.softmax(logits, dim=-1)
    uniform = torch.full_like(probs, 1.0 / probs.shape[-1])
    return (1.0 - mix) * probs + mix * uniform

def sample_st_categorical(probs: torch.Tensor) -> torch.Tensor:
    # Straight-through one-hot sample: exact discrete sample, smooth gradient
    dist = torch.distributions.OneHotCategorical(probs=probs)
    sample = dist.sample()
    return sample + (probs - probs.detach())

def dreamerv3_kl_loss(post_logits: torch.Tensor, prior_logits: torch.Tensor) -> torch.Tensor:
    p_post = unimix_probs(post_logits)
    p_prior = unimix_probs(prior_logits)
    kl_dyn = (p_post.detach() * (p_post.detach().log() - p_prior.log())).sum(dim=-1).sum(dim=-1)
    kl_rep = (p_post * (p_post.log() - p_prior.detach().log())).sum(dim=-1).sum(dim=-1)
    # 1.0 nat free-bits clip prevents posterior collapse; 0.8/0.2 balances dynamics vs encoder
    loss_dyn = torch.clamp(kl_dyn, min=1.0).mean()
    loss_rep = torch.clamp(kl_rep, min=1.0).mean()
    return 0.8 * loss_dyn + 0.2 * loss_rep`;

export const latentDynamicsAndJepaWorldModelsTopic: Topic = {
  id: '15.1',
  number: '15.1',
  title: 'Latent World Models, RSSM/DreamerV3 & Energy-Based vs. Spacetime Video Dynamics',
  summary:
    'From passive next-frame prediction to action-conditioned mental simulation (V-M-C, POMDPs), DreamerV3 RSSM stability (symlog two-hot targets, KL balancing, free bits, unimix), and the architectural divide between invariant latent world models (I-JEPA / V-JEPA 2) and generative spacetime simulators (3D Causal VAE + DiT).',
  status: 'ready',
  sections: [
    /* ============================================================== */
    /* SECTION 15.1.1: World Models vs. Passive Video Prediction       */
    /* ============================================================== */
    {
      id: 'world-models-vs-passive-prediction',
      number: '15.1.1',
      title: 'World Models vs. Passive Video Prediction (V-M-C & POMDPs)',
      depth: 'concept',
      summary:
        'Why passive p(x_{t+1}|x_{≤t}) cannot support planning or counterfactual intervention, Ha & Schmidhuber’s V-M-C loop, POMDP belief-state ELBO factorization, and Dyna-style latent imagination rollouts.',
      prerequisites: ['Chapter 5 (RNNs/SSMs)', 'Chapter 9 (VAEs & ELBO)'],
      terms: [
        'World Model',
        'V-M-C Architecture',
        'POMDP Belief State',
        'Action-Conditioned Dynamics',
        'Latent Imagination Rollout',
      ],
      slides: [
        {
          id: 'vmc-vs-passive',
          title: 'From Passive Next-Frame Prediction to Mental Simulation (V-M-C)',
          subtitle: 'Stage 1 · Why predicting pixels without actions averages counterfactual futures',
          tag: 'First Principles · V-M-C',
          fragments: 1,
          takeaway:
            'A passive video predictor models observational correlation p(x_{t+1}|x_{≤t}), blurring incompatible futures; a world model conditions on actions p(z_{t+1}|z_t, a_t) to simulate counterfactual interventions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PassiveVsVmcSvg />
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-canvas definitions:</strong> A <strong>world model</strong> learns an{' '}
                  <em>action-conditioned</em> transition distribution <MathFormula tex="p(z_{t+1} \mid z_t, a_t)" /> for
                  counterfactual simulation (what happens if I intervene with <MathFormula tex="\mathrm{do}(a_t)" />?),
                  unlike passive video prediction <MathFormula tex="p(x_{t+1} \mid x_{\le t})" />. In{' '}
                  <strong>V-M-C</strong>, <strong>V</strong> (Vision) is a <em>Variational Autoencoder</em> (VAE)
                  compressing frames into <MathFormula tex="z_t" />; <strong>M</strong> (Memory) is a{' '}
                  <em>Mixture Density Network RNN</em> (MDN-RNN) predicting future latents given action{' '}
                  <MathFormula tex="a_t" /> and hidden state <MathFormula tex="h_t" />; <strong>C</strong> (Controller)
                  is a tiny linear policy trained inside M’s rollouts.
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Hand-Traceable Counterfactual Example (1D Sliding Puck)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Suppose a puck sits at <MathFormula tex="x_0 = 0.0" /> and the agent uniformly chooses{' '}
                    <MathFormula tex="a_0 \in \{-1, +1\}" />. A passive predictor trained with L2 pixel loss on{' '}
                    <MathFormula tex="(x_0) \to x_1" /> predicts the conditional mean{' '}
                    <MathFormula tex="\mathbb{E}[x_1 \mid x_0] = 0.5(-1) + 0.5(+1) = 0.0" /> — a blurry ghost at the origin
                    that never actually occurs! Conditioning the transition on the intervention{' '}
                    <MathFormula tex="a_0 = +1" /> collapses the ambiguity to a sharp, actionable trajectory{' '}
                    <MathFormula tex="\hat{z}_1 = +1.0" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start by comparing the two boxes in the diagram above. On the <strong>left (Panel A)</strong>, a passive
                video predictor sees only past frames <MathFormula tex="x_{\le t}" /> with the action hidden, so it
                merges incompatible futures into an average—just like the 1D puck example below that predicts{' '}
                <MathFormula tex="0.0" /> when left (<MathFormula tex="-1" />) and right (<MathFormula tex="+1" />) are
                equally likely.
              </p>
              <p>
                On the <strong>right (Panel B)</strong>, Ha &amp; Schmidhuber’s 2018 <strong>V-M-C</strong> split
                decouples perception from control: the <strong>Vision VAE</strong> compresses{' '}
                <MathFormula tex="64\times 64\times 3" /> frames to <MathFormula tex="z_t \in \mathbb{R}^{32}" />,{' '}
                <strong>Memory (MDN-RNN)</strong> models action-conditioned transitions{' '}
                <MathFormula tex="p(z_{t+1} \mid z_t, a_t, h_t)" />, and the tiny <strong>Controller</strong> (~867
                parameters in CarRacing) learns purely inside M’s imagined rollouts via evolution strategies (CMA-ES).
                Once you reveal the puck panel, notice how naming <MathFormula tex="a_0 = +1" /> snaps the prediction to
                a sharp <MathFormula tex="+1.0" /> instead of a nonexistent ghost.
              </p>
            </>
          ),
          references: [
            {
              label: 'World Models',
              authors: 'Ha & Schmidhuber',
              venue: 'NeurIPS (arXiv:1803.10122)',
              year: 2018,
            },
          ],
        },
        {
          id: 'pomdp-elbo-derivation',
          title: 'POMDPs, Belief-State Sufficiency & Generative World-Model ELBO',
          subtitle: 'Stage 2 · Formalizing partial observability into Markovian latent transitions',
          tag: 'Formal Theory · POMDP ELBO',
          fragments: 0,
          takeaway:
            'Because raw camera frames o_t are non-Markovian (velocity and occluded objects are hidden), a world model infers a compact latent belief s_t whose ELBO decomposes into reconstruction + KL dynamics consistency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-canvas definitions:</strong> A <strong>POMDP</strong> (<em>Partially Observable Markov Decision
                  Process</em>) is a control problem where the agent receives noisy, incomplete observations{' '}
                  <MathFormula tex="o_t" /> (like camera pixels) rather than the true underlying state. A{' '}
                  <strong>belief state</strong> <MathFormula tex="b_t = p(s_t \mid o_{\le t}, a_{<t})" /> summarizes past
                  observations and actions so future transitions become Markovian again; we maximize the{' '}
                  <strong>ELBO</strong> (<em>Evidence Lower Bound</em>) to train an approximate posterior{' '}
                  <MathFormula tex="q_\phi" /> alongside a generative transition prior <MathFormula tex="p_\theta" />.
                </p>
              </div>
              <Derivation
                title="Variational State-Space ELBO for Partially Observable World Models"
                steps={[
                  {
                    label: 'POMDP observation non-Markovianity',
                    tex: 'p(o_{t+1} \\mid o_t, a_t) \\neq p(o_{t+1} \\mid o_{\\le t}, a_{\\le t})',
                    note: 'A single RGB frame omits instantaneous velocity, hidden objects behind obstacles, and contact forces—making raw pixel transitions non-Markovian.',
                  },
                  {
                    label: 'Markovian latent state-space generative model',
                    tex: 'p_\\theta(o_{1:T}, r_{1:T}, z_{1:T} \\mid a_{1:T}) = \\prod_{t=1}^T p_\\theta(z_t \\mid z_{t-1}, a_{t-1})\\, p_\\theta(o_t \\mid z_t)\\, p_\\theta(r_t \\mid z_t)',
                    note: 'Introduce a latent state z_t (or split (h_t, z_t)) that renders o_t and reward r_t conditionally independent of past history.',
                  },
                  {
                    label: 'Filtering variational posterior (belief state)',
                    tex: 'q_\\phi(z_{1:T} \\mid o_{1:T}, a_{1:T}) = \\prod_{t=1}^T q_\\phi(z_t \\mid z_{t-1}, a_{t-1}, o_t)',
                    note: 'At step t, the encoder fuses the prior prediction (from z_{t-1}, a_{t-1}) with the incoming observation o_t to form the filtering belief.',
                  },
                  {
                    label: 'World-model ELBO objective',
                    tex: '\\mathcal{L}_{\\text{WM}} = \\sum_{t=1}^T \\mathbb{E}_{q_\\phi}\\Big[ \\underbrace{\\ln p_\\theta(o_t \\mid z_t) + \\ln p_\\theta(r_t \\mid z_t)}_{\\text{observation \\& reward grounding}} - \\underbrace{\\mathrm{KL}\\big(q_\\phi(z_t \\mid z_{t-1}, a_{t-1}, o_t) \\,\\|\\, p_\\theta(z_t \\mid z_{t-1}, a_{t-1})\\big)}_{\\text{action-conditioned dynamics consistency}} \\Big]',
                    note: 'Maximizing ELBO forces z_t to retain enough information to decode observations & rewards while keeping the filtering posterior predictable by the action-conditioned transition prior.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps in order. <strong>Step 1</strong> exposes why a single camera
                frame <MathFormula tex="o_t" /> fails the Markov property: a still photograph cannot tell you which way a
                ball is moving or what sits behind an obstacle. <strong>Step 2</strong> posits a compact latent world
                state <MathFormula tex="z_t" /> that renders both the observation <MathFormula tex="o_t" /> and scalar
                reward <MathFormula tex="r_t" />. <strong>Step 3</strong> introduces the filtering posterior{' '}
                <MathFormula tex="q_\phi" />, which acts as our learned <strong>belief state</strong> by fusing the
                previous step with the new frame <MathFormula tex="o_t" />.
              </p>
              <p>
                Finally, notice the tug-of-war in <strong>Step 4</strong>’s{' '}
                <MathFormula tex="\mathrm{KL}(q_\phi \| p_\theta)" /> term (Kullback–Leibler divergence): forward in time,
                it pulls the action-conditioned prior <MathFormula tex="p_\theta" /> to match reality; backward, it
                regularizes the encoder <MathFormula tex="q_\phi" /> so latents stay predictable instead of memorizing
                unstructured pixel noise.
              </p>
            </>
          ),
        },
        {
          id: 'imagination-vs-model-free',
          title: 'Model-Based Latent Imagination vs. Model-Free RL Sample Efficiency',
          subtitle: 'Stage 3 · Amortizing real-world interactions inside H-step latent actor-critic rollouts',
          tag: 'Mechanism · Dyna Imagination',
          fragments: 1,
          takeaway:
            'By unrolling actor-critic trajectories solely inside the compact latent state s_t without decoding pixels, world models achieve 10×–100× better real-environment sample efficiency than model-free PPO.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="One Dyna-Style Latent Imagination Cycle (Real Step → Dreamed λ-Returns)"
                columns={['Phase / Buffer', 'Active Tensor State', 'Step Effect']}
                steps={[
                  {
                    label: '1. Real Env Step',
                    status: 'normal',
                    summary: 'Agent executes a_t in the real environment and stores (o_t, a_t, r_t, c_t) in Replay Buffer.',
                    state: {
                      env_frames: '100,000 real frames',
                      state_s_t: '(h_t ∈ ℝ^512, z_t ∈ {0,1}^{32×32})',
                      decoder_needed: 'YES (during replay WM update only)',
                      policy_grad: '0 (actor frozen on real step)',
                    },
                  },
                  {
                    label: '2. Posterior Anchor',
                    status: 'normal',
                    summary: 'Sample batch B=16 of length T=64 from replay; infer filtering states s_t via q_φ(z_t|h_t, o_t).',
                    state: {
                      env_frames: '100,000 real frames',
                      state_s_t: 's_{0:64} shape [16, 64, 1536]',
                      decoder_needed: 'YES (reconstruct o_t for WM ELBO)',
                      policy_grad: '0 (anchor start states for imagination)',
                    },
                  },
                  {
                    label: '3. Latent Rollout (H=15)',
                    status: 'ok',
                    summary: 'Roll forward H=15 steps using ONLY transition prior p_θ(ẑ_{τ+1}|h_τ) and policy π_ψ(a_τ|s_τ).',
                    state: {
                      env_frames: '0 new real frames consumed!',
                      state_s_t: 'ŝ_{t:t+15} shape [1024, 15, 1536]',
                      decoder_needed: 'NO — pixel decoder bypassed (~20× faster)',
                      policy_grad: 'Accumulating rewards r̂_τ & continues ĉ_τ',
                    },
                  },
                  {
                    label: '4. λ-Return Actor-Critic',
                    status: 'ok',
                    summary: 'Compute TD(λ) targets V_λ(ŝ_τ) backward from τ=t+15 to t and update Actor π_ψ & Critic v_ξ.',
                    state: {
                      env_frames: '100,000 real frames',
                      state_s_t: 'V_λ = r̂_τ + γ ĉ_τ [(1−λ)v_ξ + λ V_λ^{τ+1}]',
                      decoder_needed: 'NO',
                      policy_grad: 'Updated via Reinforce / straight-through dynamics',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <MetricChart
                  title="Illustrative Atari 100k Sample Efficiency (Mean Human-Normalized Score @ 100k Frames)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    { label: 'Model-Free PPO (400k–10M frames equiv)', sublabel: 'No learned transition model', value: 24, displayValue: '~0.24 human-norm', tone: 'warn' },
                    { label: 'SimPLe (Pixel Video Model)', sublabel: 'Rollouts decoded in pixel space', value: 44, displayValue: '~0.44 human-norm', tone: 'purple' },
                    { label: 'DreamerV3 (RSSM Latent Imagination)', sublabel: 'H=15 latent rollouts, 0 pixel decoding', value: 112, displayValue: '~1.12 human-norm', tone: 'ok' },
                  ]}
                  footnote="Illustrative order-of-magnitude comparison of mean human-normalized scores at 100k environment frames (approx. 1.85 hours of Atari gameplay) across model-free, pixel-world-model, and latent-imagination RL paradigms."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all four rows of the <code>StateTrace</code> above. In <strong>Row 1</strong>, real
                interactions accumulate transitions in an off-policy replay buffer. In <strong>Row 2</strong>, a batch
                of <MathFormula tex="B=16" /> length-<MathFormula tex="T=64" /> chunks is encoded into anchor states{' '}
                <MathFormula tex="s_t = (h_t, z_t)" /> (dimension <MathFormula tex="512 + 32\times 32 = 1536" />).
              </p>
              <p>
                <strong>Row 3</strong> is where the massive speedup happens: starting from all{' '}
                <MathFormula tex="16 \times 64 = 1024" /> anchors in parallel, the policy rolls forward{' '}
                <MathFormula tex="H=15" /> imagined steps using only the transition prior{' '}
                <MathFormula tex="p_\theta(\hat{z}_{\tau+1} \mid h_\tau)" />—consuming <strong>zero</strong> real
                environment frames and bypassing the pixel decoder entirely (rendering 15,360 images per update would
                dominate GPU time). In <strong>Row 4</strong>, backward TD(<MathFormula tex="\lambda" />) returns update
                the Actor and Critic on those compact dreams. Reveal the chart to see how latent imagination outpaces
                both model-free PPO and pixel-decoded SimPLe at 100k frames.
              </p>
            </>
          ),
        },
        {
          id: 'check-passive-vs-vmc',
          title: 'Retrieval Check: Passive Video Prediction vs. Action World Models',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 15.1.1',
          fragments: 0,
          takeaway:
            'Action-conditioned world models isolate causal policy effects from background stochasticity and amortize RL inside compact latent trajectories.',
          visual: (
            <CheckQuestion
              scenario="An autonomous robot learns from 50,000 video trajectories of random exploration. Team A trains an unconditional next-frame predictor p(x_{t+1}|x_{≤t}) with pixel L2 loss and tries to score candidate robot motions. Team B trains an action-conditioned latent transition model p(z_{t+1}|z_t, a_t) with a filtering posterior."
              prompt="Why does Team A's model fail during closed-loop planning even when its one-step validation PSNR looks high?"
              options={[
                {
                  id: 'a',
                  label: 'Unconditional pixel predictors degrade past 32×32 resolution and lose spatial alignment across multi-step rollouts',
                  detail: 'Resolution is not the structural flaw; the missing variable is the action intervention do(a_t).',
                },
                {
                  id: 'b',
                  label:
                    'Without action conditioning, p(x_{t+1}|x_{≤t}) averages over past policy actions and cannot score do(a_t) counterfactuals',
                  detail:
                    'Correct: observational prediction marginalizes over the behavior policy p(a_t|x_t), blurring incompatible futures and preventing counterfactual planning.',
                },
                {
                  id: 'c',
                  label: 'Minimizing pixel L2 reconstruction loss drives decoder latent variance to infinity and causes posterior mode collapse',
                  detail: 'Pixel L2 encourages predicting the conditional expectation (mode averaging), not variance explosion.',
                },
                {
                  id: 'd',
                  label: 'Filtering posteriors require strictly on-policy rollouts and forbid sampling transition chunks from a replay buffer',
                  detail: 'World models explicitly sample sequence chunks from an off-policy replay buffer.',
                },
              ]}
              correctId="b"
              explanation="Planning requires evaluating counterfactual interventions p(z_{t+1}|z_t, do(a_t)). Unconditional next-frame prediction marginalizes over the training policy's actions, so L2 reconstruction outputs a blurry average of possible next frames and provides zero lever for comparing candidate actions."
            />
          ),
          notes: (
            <p>
              Before picking an option, ask yourself which causal variable separates observational forecasting from
              planning: when two candidate robot motions are tested from the same camera frame, what input lets the
              model tell their outcomes apart?
            </p>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* SECTION 15.1.2: RSSM & DreamerV3                               */
    /* ============================================================== */
    {
      id: 'rssm-dreamerv3-imagination',
      number: '15.1.2',
      title: 'Recurrent State-Space Models (RSSM) & DreamerV3 Stability',
      depth: 'mechanism',
      summary:
        'Splitting deterministic GRU memory h_t from 32×32 categorical stochastic latents z_t, straight-through unimix sampling, and DreamerV3’s scaling invariants (symlog two-hot targets, 0.8/0.2 KL balancing, and 1-nat free bits).',
      prerequisites: ['Section 15.1.1 (POMDP ELBO)', 'Chapter 5 (GRU/SSMs)'],
      terms: [
        'RSSM',
        'DreamerV3',
        'KL Balancing',
        'Free Bits',
        'Symlog Two-Hot Regression',
        'Unimix Categoricals',
      ],
      slides: [
        {
          id: 'rssm-deterministic-stochastic',
          title: 'The RSSM Split: Deterministic GRU Path + 32×32 Categorical Latents',
          subtitle: 'Stage 2/3 · Why neither purely deterministic RNNs nor purely stochastic SSMs suffice',
          tag: 'Architecture · RSSM',
          fragments: 1,
          takeaway:
            'RSSM combines a deterministic GRU state h_t for exact multi-step memory with 32 independent 32-way categorical latents z_t for sharp multimodal uncertainty and straight-through gradient flow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RssmArchitectureSvg />
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-canvas glossary:</strong> <strong>RSSM</strong> (<em>Recurrent State-Space Model</em>)
                  splits state into deterministic <strong>GRU</strong> (<em>Gated Recurrent Unit</em>) memory{' '}
                  <MathFormula tex="h_t" /> plus stochastic latent <MathFormula tex="z_t" /> (32 independent 32-way
                  categoricals). <strong>ST</strong> = <em>straight-through</em> gradient estimator;{' '}
                  <strong>sg(·)</strong> = <em>stop-gradient</em>; <strong>unimix</strong> = 1% uniform mixture floor;{' '}
                  <strong>symlog</strong> = <MathFormula tex="\mathrm{sign}(x)\ln(|x|+1)" /> compression for the reward
                  head; <strong>Bern(<MathFormula tex="c_t \mid s_t" />)</strong> = Bernoulli episode-continuation head.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Categorical Latents Beat Gaussians in RL
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Continuous diagonal Gaussians <MathFormula tex="\mathcal{N}(\mu, \sigma^2)" /> enforce unimodal
                      bell curves and struggle when an enemy spawns in one of 4 discrete lanes or a box falls left vs.
                      right. Factorizing <MathFormula tex="z_t \in \{0,1\}^{32 \times 32}" /> as 32 softmax categoricals
                      represents <MathFormula tex="32^{32}" /> discrete multi-modal configurations, avoids variance
                      blow-up, and matches sparse discrete game/robot transitions cleanly.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Straight-Through + 1% Unimix Gradient Flow
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Discrete sampling <MathFormula tex="z_t \sim \mathrm{Cat}(p)" /> has zero derivative. DreamerV3
                      uses the straight-through trick <MathFormula tex="z_t = \text{sample}(p) + p - \mathrm{sg}(p)" />{' '}
                      and mixes <MathFormula tex="1\%" /> uniform probability{' '}
                      <MathFormula tex="p = 0.99\,\mathrm{softmax}(\ell) + 0.01 \cdot \tfrac{1}{32}" /> so{' '}
                      <MathFormula tex="\ln p_{\text{prior}}" /> can never diverge to <MathFormula tex="-\infty" />{' '}
                      during KL computation.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the diagram left to right. A previous state and action{' '}
                <MathFormula tex="(h_{t-1}, z_{t-1}, a_{t-1})" /> enter the <strong>GRU Recurrent Path</strong> to
                produce deterministic memory <MathFormula tex="h_t" />. From <MathFormula tex="h_t" />, the model
                branches: the top <strong>Dynamics Prior</strong> <MathFormula tex="p_\theta(\hat{z}_t \mid h_t)" />{' '}
                guesses the stochastic state <em>without</em> seeing frame <MathFormula tex="x_t" />, while the bottom{' '}
                <strong>Posterior</strong> <MathFormula tex="q_\phi(z_t \mid h_t, e_t)" /> combines{' '}
                <MathFormula tex="h_t" /> with the real frame’s embedding <MathFormula tex="e_t" />.
              </p>
              <p>
                The vertical arrow labeled <strong>0.8 dyn / 0.2 rep KL</strong> keeps both branches aligned during
                training. Then, on the far right, the concatenated state <MathFormula tex="s_t = [h_t, z_t]" /> drives
                reconstruction, reward, and continuation heads—and during actor-critic imagination, we drop the bottom
                encoder completely and roll forward using only the prior <MathFormula tex="p_\theta" />. Reveal the two
                cards below to see why 32×32 unimix categoricals beat Gaussians and keep gradients finite.
              </p>
            </>
          ),
          references: [
            {
              label: 'Mastering Diverse Domains through World Models (DreamerV3)',
              authors: 'Hafner, Pasukonis, Ba & Lillicrap',
              venue: 'Nature (arXiv:2301.04104)',
              year: 2025,
            },
          ],
        },
        {
          id: 'dreamerv3-kl-symlog-derivation',
          title: 'DreamerV3 Stabilization: KL Balancing, Free Bits & Symlog Two-Hot Targets',
          subtitle: 'Stage 3/4 · Single-hyperparameter world modeling across 10 orders of reward magnitude',
          tag: 'Derivation · DreamerV3 Losses',
          fragments: 0,
          takeaway:
            'DreamerV3 prevents posterior collapse with 0.8/0.2 stop-gradient KL balancing + 1-nat free bits, and eliminates reward-scale hyperparameter tuning via symlog two-hot categorical regression.',
          visual: (
            <Derivation
              title="DreamerV3 Representation, Dynamics & Scale-Invariant Value Objectives"
              steps={[
                {
                  label: 'Asymmetric KL Balancing (dynamics vs. representation)',
                  tex: '\\mathcal{L}_{\\text{dyn}} = \\max\\big(1,\\; \\mathrm{KL}[\\mathrm{sg}(q_\\phi) \\,\\|\\, p_\\theta]\\big), \\quad \\mathcal{L}_{\\text{rep}} = \\max\\big(1,\\; \\mathrm{KL}[q_\\phi \\,\\|\\, \\mathrm{sg}(p_\\theta)]\\big)',
                  note: 'Combined as 0.8·L_dyn + 0.2·L_rep (β_dyn=0.5/1.0, β_rep=0.1 in DreamerV3). Stronger weight on L_dyn forces the transition prior to chase the posterior rather than letting the encoder collapse to an uninformative prior.',
                },
                {
                  label: '1-nat Free-Bits Floor',
                  tex: '\\max\\big(1.0\\text{ nat},\\; \\mathrm{KL}(\\cdot \\,\\|\\, \\cdot)\\big)',
                  note: '1 nat = 1/ln(2) ≈ 1.44 bits (natural-log information unit). Once KL drops below 1.0 nat across the 32 categoricals, gradients on the KL term zero out—allowing the RSSM to freely encode fine dynamics without fighting ELBO compression.',
                },
                {
                  label: 'Symlog Bijection for Multi-Scale Rewards & Returns',
                  tex: '\\mathrm{symlog}(x) = \\mathrm{sign}(x)\\ln(|x| + 1), \\qquad \\mathrm{symexp}(y) = \\mathrm{sign}(y)\\big(\\exp(|y|) - 1\\big)',
                  note: 'Smooth at x=0 with derivative 1, compresses 10^4 → 9.21 and 10^6 → 13.82 while preserving sign and small-reward resolution.',
                },
                {
                  label: 'Two-Hot Categorical Critic / Reward Loss',
                  tex: 'y = \\mathrm{symlog}(R_t), \\quad w_k = \\frac{|b_{k+1} - y|}{b_{k+1} - b_k}, \\quad \\mathcal{L}_{\\text{val}} = -\\sum_{j=1}^B \\text{twohot}(y)_j \\ln p_\\xi(j \\mid s_t)',
                  note: 'A two-hot vector splits probability mass 1.0 linearly across the two adjacent bins [b_k, b_{k+1}] bracketing y (zero elsewhere). Projecting symlog(R_t) onto 255 bins in [-20..20] turns unbounded L2 regression into cross-entropy—bounding gradients cleanly across all domains.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through these four equations carefully because they explain how one fixed set of DreamerV3
                hyperparameters handles both CartPole (reward ~1) and Minecraft diamonds (sparse huge returns). In{' '}
                <strong>Step 1</strong>, asymmetric <strong>KL balancing</strong> (0.8/0.2 ratio from DreamerV2;
                DreamerV3 scales this to <MathFormula tex="\beta_{\text{dyn}}=0.5\text{–}1.0, \beta_{\text{rep}}=0.1" />)
                pushes the transition prior <MathFormula tex="p_\theta" /> harder to match the posterior{' '}
                <MathFormula tex="q_\phi" /> rather than letting the encoder collapse to an uninformative dummy.
              </p>
              <p>
                <strong>Step 2</strong> adds a <strong>1-nat free-bits floor</strong> so KL pressure turns off entirely
                once the latent stays within 1 nat of the prior. <strong>Step 3</strong> compresses wild return scales
                smoothly via <MathFormula tex="\mathrm{symlog}" /> (<MathFormula tex="10^4 \to 9.21" />), and{' '}
                <strong>Step 4</strong> turns scalar regression into bounded softmax cross-entropy over two-hot bins—so
                outlier rewards can never trigger exploding MSE gradients.
              </p>
            </>
          ),
        },
        {
          id: 'dreamerv3-code-walkthrough',
          title: 'RSSM Update & Straight-Through Unimix Categorical Walkthrough',
          subtitle: 'Stage 3 · Exact PyTorch tensor mechanics for DreamerV3 world-model training',
          tag: 'Code · RSSM Step & KL',
          fragments: 0,
          takeaway:
            'Every RSSM latent step blends 1% uniform mass before sampling, propagates policy gradients via straight-through subtraction, and clamps KL at 1.0 nat.',
          visual: (
            <CodeWalkthrough
              title="DreamerV3 Symlog, Unimix ST Categorical & Balanced KL"
              filename="dreamerv3_rssm.py"
              language="python"
              code={RSSM_CODE}
              steps={[
                {
                  title: 'Scale-Compressing Symlog',
                  lines: [4, 5],
                  tag: 'Transform',
                  explanation:
                    'symlog(x) maps arbitrarily large returns (e.g. +10,000 → +9.21) onto a tight range while remaining linear near 0 (d/dx symlog(0) = 1).',
                },
                {
                  title: '1% Uniform Mixture Floor (Unimix)',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Numerical Stability',
                  explanation:
                    'Mixing 1% uniform probability into the 32×32 categorical softmax guarantees p_prior(k) ≥ 0.01/32 ≈ 3.1e-4, preventing log(0) NaNs in the KL term.',
                },
                {
                  title: 'Straight-Through One-Hot Sample',
                  lines: [13, 14, 15, 16, 17],
                  tag: 'Differentiable Discrete',
                  explanation:
                    'Forward pass outputs an exact discrete one-hot sample [B, 32, 32]; backward pass routes ∂L/∂z directly through probs.',
                },
                {
                  title: 'Asymmetric KL Balancing + 1-Nat Free Bits',
                  lines: [19, 20, 21, 22, 23, 24, 25, 26, 27],
                  tag: 'World-Model Loss',
                  explanation:
                    'Detaching p_post in kl_dyn trains the transition prior strongly (0.8); detaching p_prior in kl_rep prevents the encoder from collapsing while free-bits ≥ 1.0 nat preserves expressivity.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Read through the four highlighted blocks of <code>dreamerv3_rssm.py</code> from top to bottom. Lines 4–5
                implement <code>symlog</code> using <code>torch.log1p</code> for numerical precision near zero. Lines
                7–11 apply the <strong>1% unimix floor</strong> across the final dimension of the{' '}
                <code>[B, 32, 32]</code> logits so no class probability ever drops below{' '}
                <MathFormula tex="0.01/32 \approx 3.1\times 10^{-4}" />—preventing <code>log(0)</code> NaNs inside KL.
              </p>
              <p>
                Lines 13–17 show the exact <strong>straight-through</strong> trick: the forward pass returns a crisp
                one-hot sample, while <code>probs - probs.detach()</code> evaluates to zero forward and carries the
                exact softmax gradient backward. Finally, lines 19–27 detach opposite sides in <code>kl_dyn</code> and{' '}
                <code>kl_rep</code>, sum over both the 32 heads and 32 classes, clamp at <code>1.0</code> nat, and weight
                0.8/0.2. Note that during imagination rollouts you sample from <code>prior_logits</code>, and an EMA
                “slow critic” stabilizes TD(<MathFormula tex="\lambda" />) targets.
              </p>
            </>
          ),
        },
        {
          id: 'rssm-failure-forensics',
          title: 'Optimization Forensics: Diagnosing Collapse, Prior Drift & Return Explosion',
          subtitle: 'Stage 4/6 · Reading training telemetry when RSSM dynamics go wrong',
          tag: 'Forensics · Training Curves',
          fragments: 0,
          takeaway:
            'Inspecting kl_dyn, kl_rep, and latent entropy H(q) immediately separates posterior collapse (KL→0, H→uniform max 110.9 nats), ungrounded prior drift (kl_dyn diverging), and value gradient blow-up.',
          visual: (
            <StateTrace
              title="RSSM World-Model Diagnostic Signatures"
              columns={['Diagnostic Metric', 'Observed Value', 'Failure / Healthy Diagnosis']}
              steps={[
                {
                  label: 'Healthy DreamerV3',
                  status: 'ok',
                  summary: 'Balanced dynamics learning: prior tracks posterior, latent entropy stays rich, critic norms O(1).',
                  state: {
                    'kl_dyn [sg(q) || p]': '2.4 nats (smoothly falling)',
                    'kl_rep [q || sg(p)]': '2.4 nats (clamped ≥ 1.0)',
                    'Posterior Entropy H(q)': '42.0 nats across 32 heads',
                    'Critic Grad Norm': '1.15 (symlog two-hot)',
                  },
                },
                {
                  label: 'Posterior Collapse',
                  status: 'fault',
                  summary: 'Unbalanced KL + no free bits: encoder drops observation information to satisfy KL=0.',
                  state: {
                    'kl_dyn [sg(q) || p]': '0.02 nats (collapsed!)',
                    'kl_rep [q || sg(p)]': '0.02 nats (zero info)',
                    'Posterior Entropy H(q)': '110.9 nats (uniform dummy)',
                    'Critic Grad Norm': '0.90 (blind policy!)',
                  },
                },
                {
                  label: 'Prior Drift (Imagination Blind)',
                  status: 'fault',
                  summary: 'Decoder reconstructs well from q(z|o,h), but prior p(z|h) ignores actions and diverges during rollout.',
                  state: {
                    'kl_dyn [sg(q) || p]': '18.7 nats (diverging!)',
                    'kl_rep [q || sg(p)]': '18.7 nats (prior fails)',
                    'Posterior Entropy H(q)': '28.5 nats (memorizing o_t)',
                    'Critic Grad Norm': '3.40 (hallucinated returns)',
                  },
                },
                {
                  label: 'Raw MSE Return Explosion',
                  status: 'fault',
                  summary: 'Removing symlog two-hot on sparse +10,000 rewards overwhelms shared trunk gradients.',
                  state: {
                    'kl_dyn [sg(q) || p]': '9.4 nats (trunk corrupted)',
                    'kl_rep [q || sg(p)]': '9.4 nats',
                    'Posterior Entropy H(q)': '14.2 nats',
                    'Critic Grad Norm': '4.8e5 (gradient spike!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Click through all four rows to practice reading RSSM training logs like a researcher. In{' '}
                <strong>Row 1 (Healthy)</strong>, both KL terms settle smoothly above the 1.0-nat floor, posterior
                entropy sits in a healthy mid-range (42 nats out of the maximum{' '}
                <MathFormula tex="32 \ln 32 \approx 110.9" /> nats), and the critic gradient norm stays near{' '}
                <MathFormula tex="1.15" />.
              </p>
              <p>
                In <strong>Row 2 (Posterior Collapse)</strong>, KL plunges to <code>0.02</code> nats while{' '}
                <MathFormula tex="H(q)" /> shoots up to the uniform ceiling (<code>110.9</code> nats)—the encoder is
                outputting pure random noise that ignores <MathFormula tex="o_t" />. In <strong>Row 3 (Prior Drift)</strong>,
                single-frame reconstructions look crisp because <MathFormula tex="q_\phi" /> cheats by reading{' '}
                <MathFormula tex="o_t" />, yet <code>kl_dyn</code> explodes to <code>18.7</code> nats, guaranteeing
                garbage 15-step dreams. Finally, <strong>Row 4</strong> shows what happens when raw MSE meets +10,000
                rewards: a <MathFormula tex="4.8\times 10^5" /> gradient spike corrupts the shared trunk.
              </p>
            </>
          ),
        },
        {
          id: 'check-dreamerv3-stability',
          title: 'Retrieval Check: KL Balancing, Free Bits & Symlog Two-Hot',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 15.1.2',
          fragments: 0,
          takeaway:
            'KL balancing trains the prior harder than the encoder; free bits prevent KL collapse; symlog two-hot bounds critic gradients across huge reward scales.',
          visual: (
            <CheckQuestion
              scenario="You train an RSSM world model on a multi-task benchmark where Task A gives rewards in [0, 0.1] and Task B gives sparse +50,000 rewards. After 50k steps, reconstruction is blurry on Task B, critic loss NaNs, and in Task A the stochastic latent z_t ignores new observations completely (KL ≈ 0.01)."
              prompt="Which pair of DreamerV3 mechanisms fixes BOTH the Task A latent collapse and the Task B critic gradient explosion?"
              options={[
                {
                  id: 'a',
                  label: 'Replace categorical latents z_t with unbounded deterministic GRU hidden states and unclipped squared TD critic targets',
                  detail: 'Removing stochastic latents removes multimodal branching and unclipped squared TD targets still explode at +50,000 returns.',
                },
                {
                  id: 'b',
                  label: 'Drop the observation decoder and train the actor via behavioral cloning while normalizing rewards with running batch variance',
                  detail: 'Behavioral cloning abandons world-model RL, and running variance normalization fails under sparse +50,000 reward spikes.',
                },
                {
                  id: 'c',
                  label: 'Increase KL penalty weight β to 100.0 for sharper posteriors and replace critic symlog regression with raw MSE loss',
                  detail: 'Raising β worsens posterior collapse, and raw MSE on +50,000 causes 10^9 gradient explosions.',
                },
                {
                  id: 'd',
                  label:
                    'Apply 1-nat free bits with 0.8/0.2 KL balancing for Task A collapse, plus symlog two-hot regression for Task B scale',
                  detail:
                    'Correct: free bits + KL balancing stop the posterior from collapsing to the prior, while symlog two-hot keeps gradients O(1) at +50,000.',
                },
              ]}
              correctId="d"
              explanation="1-nat free bits zeros out KL pressure once mutual information is below the floor, and 0.8/0.2 KL balancing makes the transition prior adapt faster than the encoder collapses. Meanwhile, symlog compresses +50,000 to ~10.82 and two-hot cross-entropy bounds value gradients regardless of return scale."
            />
          ),
          notes: (
            <p>
              Treat the two symptoms separately: one mechanism controls whether the encoder gives up on low-reward
              observations (KL → 0), and another bounds critic gradients when rare rewards spike to +50,000.
            </p>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* SECTION 15.1.3: JEPA vs. Pixel/Spacetime Diffusion             */
    /* ============================================================== */
    {
      id: 'jepa-vs-spacetime-diffusion',
      number: '15.1.3',
      title: 'Energy-Based Latent World Models (V-JEPA 2) vs. Spacetime Simulators (Sora / Cosmos)',
      depth: 'internals',
      summary:
        'Why pixel prediction wastes capacity on stochastic nuisance (I-JEPA → V-JEPA 2 & V-JEPA 2-AC MPC planning), versus when 3D Causal VAEs + Spacetime-Patch DiTs (Sora, Cosmos) are mandatory for visual world simulation.',
      prerequisites: ['Chapter 8 (I-JEPA & Collapse Prevention)', 'Chapter 10 (Flow Matching & DiT)'],
      terms: [
        'V-JEPA 2',
        'V-JEPA 2-AC',
        '3D Causal Video VAE',
        'Spacetime-Patch DiT',
        'Sora',
        'NVIDIA Cosmos',
      ],
      slides: [
        {
          id: 'stochastic-pixel-waste',
          title: 'Invariant Latent World Models vs. Pixel Generative Simulators',
          subtitle: 'Stage 1/2 · Building on Ch 8 (I-JEPA) & Ch 10 (DiT): where bits should and should not go',
          tag: 'Contrast · JEPA vs. Pixel DiT',
          fragments: 1,
          takeaway:
            'JEPA discards unpredictable pixel entropy (wind, water ripples, texture) via an EMA target encoder so planning operates on controllable state; 3D Causal VAE + DiT models the full multimodal pixel distribution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <JepaVsCausalDitSvg />
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-canvas abbreviations:</strong> <strong>V-JEPA 2</strong> (<em>Video Joint-Embedding
                  Predictive Architecture 2</em>; <strong>-AC</strong> = <em>Action-Conditioned</em>);{' '}
                  <strong>ViT-g</strong> = Vision Transformer-Giant (~1B params); <strong>3D RoPE</strong> = 3D Rotary
                  Position Embedding; <strong>EMA</strong> = Exponential Moving Average target encoder;{' '}
                  <strong>MPC / CEM</strong> = Model Predictive Control / Cross-Entropy Method planner;{' '}
                  <strong>VAE / DiT</strong> = Variational Autoencoder / Diffusion Transformer (e.g. OpenAI{' '}
                  <strong>Sora</strong>, NVIDIA <strong>Cosmos</strong>).
                </p>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="LeCun’s Core JEPA Principle (Bridging Ch 8 → Ch 15)">
                  A generative pixel model <em>must</em> allocate model capacity and latent variables to every detail
                  needed to render RGB frames—even inherently unpredictable stochastic nuisance (exact leaf flutter,
                  rain drops, fabric micro-folds). An Energy-Based <strong>Joint-Embedding Predictive Architecture</strong>{' '}
                  only predicts abstract representations <MathFormula tex="s_y = \bar{E}_\theta(y)" />, allowing the
                  target encoder to become invariant to uninformative pixel randomness while preserving actionable scene
                  semantics.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two horizontal pipelines in the diagram above. In the <strong>top row (V-JEPA 2 /
                V-JEPA 2-AC)</strong>, a video clip passes through a <strong>ViT-g + 3D RoPE</strong> encoder into
                patch embeddings <MathFormula tex="z_t" />. The action-conditioned predictor{' '}
                <MathFormula tex="P_\psi(z_t, a_t)" /> is trained solely with an L1 distance against a stop-gradient{' '}
                <strong>EMA target encoder</strong> <MathFormula tex="\bar{E}_{\text{EMA}}(x_{t+1})" />—no pixel
                decoder ever runs! At test time, planning searches for actions minimizing feature distance to{' '}
                <MathFormula tex="z_{\text{goal}}" />.
              </p>
              <p>
                In the <strong>bottom row (Sora / Cosmos)</strong>, a <strong>3D Causal VAE</strong> compresses video
                before spacetime patchifying it for a <strong>DiT Flow/Score ODE</strong>, then decodes back to full HD
                RGB. Reveal the callout to anchor LeCun’s rule: use JEPA when unpredictable pixels are nuisance, and
                pay for DiT only when photorealistic synthesis is the goal.
              </p>
            </>
          ),
          references: [
            {
              label: 'Revisiting Feature Prediction for Learning Visual Representations from Video (V-JEPA)',
              authors: 'Bardes, Garrido, Ponce, Chen, Rabbat, LeCun, Assran & Ballas',
              venue: 'TMLR (arXiv:2404.08471)',
              year: 2024,
            },
            {
              label: 'V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning',
              authors: 'Assran, Bardes, Fan, Garrido, Howes, Muckley, Rizvi, Roberts, Sinha, Zholus, Arnaud, Gejji, Martin, Yan, Baevski, Borges, Dong, Du, ... & LeCun',
              venue: 'arXiv:2506.09985',
              year: 2025,
            },
          ],
        },
        {
          id: 'vjepa2-ac-planning',
          title: 'V-JEPA 2 & V-JEPA 2-AC: Zero-Shot Robot Planning via MPC in Latent Space',
          subtitle: 'Stage 3/5 · Freezing 1M-hour self-supervised video representations for physical control',
          tag: 'SOTA 2025 · V-JEPA 2-AC',
          fragments: 1,
          takeaway:
            'V-JEPA 2-AC freezes a ViT-g encoder pretrained on 1M+ hours of internet video and trains a lightweight block-causal action predictor on ~62 hours of robot data for zero-shot CEM goal-reaching.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Stage 1: Internet-Scale Video Pretraining (V-JEPA 2)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      Trained on <strong>1M+ hours</strong> of unlabelled video (VideoMix22M) with a{' '}
                      <strong>ViT-g (1B params)</strong> backbone and <strong>3D RoPE</strong> across space &amp; time.
                    </li>
                    <li>
                      Predicts masked 3D feature tubes at multiple spatiotemporal scales, learning intuitive physics
                      (gravity, occlusion, object permanence) without action labels.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Stage 2: Action-Conditioned Post-Training (V-JEPA 2-AC)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Freeze</strong> the 1B visual encoder <MathFormula tex="E_\theta" />; train a ~300M
                      block-causal Transformer predictor <MathFormula tex="P_\psi(z_{\le t}, a_{\le t}, s_{\le t})" />{' '}
                      on just ~62h of unlabelled Droid robot video + end-effector actions.
                    </li>
                    <li>
                      <strong>Inference Planning (MPC + CEM):</strong> Using <strong>MPC</strong> (<em>Model Predictive
                      Control</em>: plan horizon <MathFormula tex="H" />, execute first action, re-observe) and{' '}
                      <strong>CEM</strong> (<em>Cross-Entropy Method</em>: sample candidate action sequences, keep
                      top-<MathFormula tex="K" /> elites, refit Gaussian), optimize <MathFormula tex="a_{t:t+H}" /> to
                      minimize <MathFormula tex="\|P_\psi(z_t, a_{t:t+H}) - E_\theta(x_{\text{goal}})\|_1" />!
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Block-Causal Attention &amp; Multi-Step Rollout Loss Matter</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Within each frame <MathFormula tex="t" />, the <MathFormula tex="16 \times 16" /> spatial patch
                    tokens attend bidirectionally to each other alongside the robot action token{' '}
                    <MathFormula tex="a_t" /> and proprioceptive state token <MathFormula tex="s_t" />; across frames,
                    attention is strictly causal (<MathFormula tex="t' \le t" />). Training combines a teacher-forced
                    1-step L1 loss with an <em>autoregressive multi-step rollout loss</em>{' '}
                    <MathFormula tex="\|P_\psi(\hat{z}_{t+1}, a_{t+1}) - z_{t+2}\|_1" /> so latent errors do not compound
                    during MPC planning.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge data-efficiency lever shown in the two cards above. <strong>Stage 1</strong> burns
                internet-scale compute once—training a 1B-parameter <strong>ViT-g</strong> on 1M+ hours of unlabelled
                video so it absorbs intuitive physics like occlusion and gravity. <strong>Stage 2</strong> freezes all
                1B encoder weights and trains only a 300M block-causal action predictor on roughly 62 hours of robot
                footage from the Droid dataset.
              </p>
              <p>
                At deployment, there is no reward model and no pixel decoder: you hand the robot a goal photo{' '}
                <MathFormula tex="x_{\text{goal}}" />, and <strong>CEM inside MPC</strong> repeatedly rolls out
                candidate action sequences to pick the one that lands closest in frozen feature space. Reveal the lower
                card to see why the autoregressive multi-step loss keeps those rolled-out latents from drifting apart
                over the planning horizon.
              </p>
            </>
          ),
        },
        {
          id: 'causal-vae-spacetime-dit',
          title: 'When Pixels Are Required: 3D Causal VAE + Spacetime-Patch DiT (Sora & Cosmos)',
          subtitle: 'Stage 3/4/5 · Compression geometry, causal temporal padding & Flow-Matching world simulation',
          tag: 'Internals · 3D Causal VAE & DiT',
          fragments: 1,
          takeaway:
            'To generate photorealistic closed-loop video without future leakage, Sora/Cosmos-class simulators compress RGB video via a 3D Causal VAE (1+(T−1)/c_t temporal chunks) and model multimodal dynamics with a Spacetime-Patch DiT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Tensor Geometry of a 3D Causal Video VAE + Spacetime DiT"
                steps={[
                  {
                    label: 'Raw HD video tensor',
                    tex: 'X \\in \\mathbb{R}^{B \\times 3 \\times T \\times H \\times W}, \\quad \\text{e.g. } [B, 3, 121, 720, 1280]',
                    note: 'Raw pixels at 24 fps × 5s = 121 frames ≈ 334M floats per clip—far too large for quadratic DiT attention directly.',
                  },
                  {
                    label: 'Causal 3D Temporal-Spatial Compression (c_t × c_s × c_s = 4×8×8 or 8×8×8)',
                    tex: 'Z = \\mathcal{E}_{\\text{3D-causal}}(X) \\in \\mathbb{R}^{B \\times d_z \\times (1 + \\lfloor (T-1)/c_t \\rfloor) \\times (H/8) \\times (W/8)}',
                    note: 'Every temporal conv pads strictly on the LEFT (past), never the right (future). Frame 0 sits in its own 1-frame slice so single-image conditioning works identically: e.g. T=121, c_t=4 → 1 + ⌊120/4⌋ = 31 latent slices!',
                  },
                  {
                    label: 'Spacetime Patchification → DiT Sequence',
                    tex: 'N_{\\text{tok}} = T_{\\text{lat}} \\cdot \\frac{H_{\\text{lat}}}{p_h} \\cdot \\frac{W_{\\text{lat}}}{p_w}, \\quad e.g.\\; 31 \\times 45 \\times 80 = 111{,}600\\text{ tokens (for }p=2\\text{)}',
                    note: 'Sora (OpenAI video simulator) & Cosmos (NVIDIA Physical-AI world platform) flatten spacetime patches into 1D token sequences with 3D RoPE (time, y, x) and adaLN-Zero (adaptive LayerNorm-Zero) conditioning on flow time τ, text/action embeddings, and camera pose.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Why Causality in the 3D VAE Is Non-Negotiable">
                  A standard symmetric 3D convolution (like early video VAEs) blends frames{' '}
                  <MathFormula tex="[t-1, t, t+1]" /> inside latent slice <MathFormula tex="t" />. For an interactive
                  world simulator or image-to-video conditioning, future frames <MathFormula tex="t+1" /> do not exist
                  yet! Causal replicate-left padding ensures latent slice <MathFormula tex="k" /> depends only on frames{' '}
                  <MathFormula tex="\le k \cdot c_t" />, enabling streaming chunked decoding and joint image+video
                  training (as in <strong>NVIDIA Cosmos</strong> and modern DiT video models).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the tensor shapes through the three derivation steps. A 5-second 720p clip at 24 fps holds{' '}
                <MathFormula tex="121 \times 720 \times 1280 \times 3 \approx 334\text{M}" /> values—hopeless for
                self-attention directly. <strong>Step 2</strong> shrinks it with a <strong>3D Causal VAE</strong>:
                padding strictly on the left keeps frame 0 isolated in its own slice, yielding{' '}
                <MathFormula tex="1 + \lfloor(121-1)/4\rfloor = 31" /> temporal slices at{' '}
                <MathFormula tex="90 \times 160" /> spatial latent size.
              </p>
              <p>
                <strong>Step 3</strong> groups <MathFormula tex="2\times 2" /> spatial patches into{' '}
                <MathFormula tex="111{,}600" /> tokens for a <strong>Sora-</strong> or <strong>Cosmos-style DiT</strong>{' '}
                trained with rectified-flow velocity matching{' '}
                <MathFormula tex="\mathbb{E}\|v_\theta(z_\tau, \tau, c) - (z_1 - z_0)\|_2^2" />. Unlike pixel L2,
                integrating the ODE from noise draws one crisp multimodal future instead of blurring modes. Reveal the
                callout to see why symmetric 3D padding breaks interactive streaming.
              </p>
            </>
          ),
          references: [
            {
              label: 'Video generation models as world simulators (Sora)',
              authors: 'Brooks, Peebles, Holmes, DePue, Guo, Jing, Schnurr, Taylor, Luhman, Luhman, Ng, Wang & Ramesh',
              venue: 'OpenAI Technical Report',
              year: 2024,
            },
            {
              label: 'Cosmos World Foundation Model Platform for Physical AI',
              authors: 'NVIDIA (Agarwal, Ali, Bala, Balaji, Barker, Cai, Chattopadhyay, Chen, Cui, Ding, ... & Liu)',
              venue: 'arXiv:2501.03575',
              year: 2025,
            },
          ],
        },
        {
          id: 'world-model-paradigm-tradeoffs',
          title: 'Architectural Selection Matrix: RSSM vs. V-JEPA 2 vs. Causal VAE + DiT',
          subtitle: 'Stage 4/6 · Matching world-model geometry to latency, branching, and pixel requirements',
          tag: 'Trade-Offs · Architecture Selection',
          fragments: 1,
          takeaway:
            'Use RSSM for fast online RL imagination, V-JEPA 2 for zero-shot MPC planning under heavy visual clutter, and 3D Causal VAE + DiT when photorealistic multimodal video simulation is required.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Inference Rollout Speed (Higher = Faster Closed-Loop Control Steps/sec, Log₁₀ Scale)"
                defaultScale="log"
                allowScaleToggle
                items={[
                  { label: 'DreamerV3 RSSM (latent only)', sublabel: 'GRU + 32×32 cat MLP, ~0.2 ms/step', value: 5000, displayValue: '~5,000 steps/s', tone: 'ok' },
                  { label: 'V-JEPA 2-AC (ViT-g + Predictor)', sublabel: 'Latent MPC rollout (~8 ms/step)', value: 125, displayValue: '~125 steps/s', tone: 'accent' },
                  { label: 'CausVid Distilled Causal DiT', sublabel: '4-step DMD + KV cache (~65 ms/frame)', value: 15, displayValue: '~15–24 fps', tone: 'teal' },
                  { label: 'Full Bidirectional Video DiT (50-step ODE)', sublabel: 'Sora/Cosmos full clip gen (~3–10 s/frame eq)', value: 0.3, displayValue: '~0.3 fps', tone: 'warn' },
                ]}
                footnote="Illustrative single-GPU throughput orders of magnitude showing why raw bidirectional video DiTs require causal distillation (CausVid) or latent JEPA surrogates for real-time control."
              />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>RSSM (DreamerV3)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Best for online reinforcement learning &amp; sparse/multi-scale rewards when low-res frames suffice
                      and fast imagination rollouts (<MathFormula tex="H=15" />) dominate.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>V-JEPA 2-AC</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Best for goal-conditioned robotic planning in cluttered real-world scenes where background nuisance
                      must be ignored and pixel rendering is unnecessary.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Causal VAE + DiT</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Required for synthetic sim data generation, autonomous-driving closed-loop sensor sim, and
                      playable interactive visual worlds.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Toggle the chart between <strong>Log</strong> and <strong>Linear</strong> scale to feel the four-order-of-magnitude
                spread in throughput: a compact <strong>DreamerV3 RSSM</strong> imagines roughly{' '}
                <MathFormula tex="5{,}000" /> steps/sec, <strong>V-JEPA 2-AC</strong> plans at ~125 steps/sec, a
                distilled causal DiT (<strong>CausVid</strong>, covered in Topic 15.2) streams at ~15–24 fps, and a full
                50-step bidirectional DiT crawls below 1 fps.
              </p>
              <p>
                Reveal the three cards below to see the division of labor used in real physical-AI stacks: you do not
                have to pick just one! Teams often run a slow, photorealistic <strong>Causal VAE + DiT</strong> in the
                cloud to generate synthetic rollouts and regression-test checkpoints, while deploying a fast{' '}
                <strong>RSSM</strong>, <strong>V-JEPA 2-AC</strong>, or VLA policy directly on the robot at real-time
                control rates.
              </p>
            </>
          ),
        },
        {
          id: 'check-jepa-vs-causal-dit',
          title: 'Retrieval Check: 3D Causal VAEs & JEPA Invariance',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 15.1.3',
          fragments: 0,
          takeaway:
            'Causal 3D VAEs prevent future-frame leakage via left-only temporal padding and isolate frame 0; JEPA predictors ignore pixel entropy for fast latent MPC.',
          visual: (
            <CheckQuestion
              scenario="An engineering team builds a 3D video VAE with symmetric temporal convolutions (padding=1 on both past and future frames) at 4× temporal compression, and feeds its latents into an interactive causal world simulator conditioned on real-time joystick actions."
              prompt="What critical failure occurs at inference time when the user presses a joystick button at frame t=5?"
              options={[
                {
                  id: 'a',
                  label:
                    'Symmetric temporal kernels mix frame t=5 with unseen future frames t=6..8, causing causal leakage and streaming artifacts',
                  detail:
                    'Correct: non-causal 3D VAEs require future frames to encode the current latent slice and cannot encode frame 0 independently without temporal artifacts.',
                },
                {
                  id: 'b',
                  label: 'Symmetric 3D convolutions downsample spatial resolution by 8× on odd frames only, misaligning even-frame feature maps',
                  detail: 'Spatial downsampling is uniform across all frames.',
                },
                {
                  id: 'c',
                  label: 'Joystick conditioning forces the V-JEPA EMA target encoder to decode raw RGB pixels instead of invariant patch latents',
                  detail: 'V-JEPA does not use a pixel VAE decoder at all.',
                },
                {
                  id: 'd',
                  label: 'Flow matching cannot integrate velocity fields when a causal 3D VAE latent tensor uses channel dimension d_z > 4',
                  detail: 'Modern 3D Causal VAEs routinely use d_z = 16 or 32 latent channels for sharp reconstruction.',
                },
              ]}
              correctId="a"
              explanation="A symmetric 3D temporal kernel mixes frame t with t+1 during encoding, violating causality. Production simulators (Sora-class, Cosmos, CausVid) use strictly left-padded causal 3D convolutions with an ungrouped initial frame (1 + (T-1)/c_t) so past latents never depend on future frames."
            />
          ),
          notes: (
            <p>
              Focus on which raw RGB frames a symmetric <code>padding=1</code> temporal kernel reads when encoding
              latent slice <MathFormula tex="t=5" />—and ask whether those frames exist yet during live joystick play.
            </p>
          ),
        },
      ],
    },
  ],
};
