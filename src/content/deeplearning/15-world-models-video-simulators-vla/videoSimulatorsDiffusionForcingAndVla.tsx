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
import { WorldModelRolloutLab } from './labs/WorldModelRolloutLab';

/* ------------------------------------------------------------------ */
/* SVG 1: Genie Latent Action Model (LAM) Unsupervised Pipeline       */
/* ------------------------------------------------------------------ */
function GenieLamSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Genie Latent Action Model discovering discrete controllable actions from unlabelled video frames"
    >
      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Genie (Bruce et al., 2024): Unsupervised Latent Action Discovery from Raw Internet Video
      </text>

      {/* Video frames */}
      <rect x="28" y="48" width="136" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="67" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Unlabelled Frames
      </text>
      <text x="40" y="84" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x₁, ..., x_t, x<tspan baselineShift="sub" fontSize="5.5">t+1</tspan>
      </text>

      {/* LAM */}
      <line x1="164" y1="74" x2="196" y2="74" stroke="var(--purple)" strokeWidth="1.6" />
      <rect x="196" y="44" width="194" height="60" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="208" y="63" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Latent Action Model (LAM)
      </text>
      <text x="208" y="79" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VQ Bottleneck |A| = 8 codes
      </text>
      <text x="208" y="94" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (x<tspan baselineShift="sub" fontSize="5.5">≤t</tspan>, x<tspan baselineShift="sub" fontSize="5.5">t+1</tspan>) → ã_t ∈ {'{1..8}'}
      </text>

      {/* Dynamics */}
      <line x1="390" y1="74" x2="424" y2="74" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="424" y="44" width="184" height="60" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="436" y="63" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        MaskGIT Dynamics Model
      </text>
      <text x="436" y="79" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        p(z<tspan baselineShift="sub" fontSize="5.5">t+1</tspan> | z<tspan baselineShift="sub" fontSize="5.5">≤t</tspan>, ã<tspan baselineShift="sub" fontSize="5.5">≤t</tspan>)
      </text>
      <text x="436" y="94" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ST-Transformer + Video VQ
      </text>

      {/* Interactive Inference */}
      <line x1="608" y1="74" x2="636" y2="74" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="636" y="44" width="154" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="648" y="63" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Playable Inference
      </text>
      <text x="648" y="79" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Drop LAM! User injects
      </text>
      <text x="648" y="94" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        a_t ∈ {'{1..8}'} live
      </text>

      {/* Bottom explanation */}
      <rect x="28" y="120" width="762" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="140" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Why the tiny |A|=8 VQ bottleneck prevents trivial copying of x<tspan baselineShift="sub" fontSize="5.8">t+1</tspan>:
      </text>
      <text x="42" y="158" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • 3 bits/frame cannot encode pixel textures; it must encode the single global control factor (jump/left/right)
      </text>
      <text x="42" y="173" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Genie 2 (Dec 2024) switches to AR latent diffusion conditioned on explicit keyboard/mouse actions for 3D worlds
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 2: Diffusion Forcing vs Standard AR vs Full-Sequence Diffusion */
/* ------------------------------------------------------------------ */
function DiffusionForcingSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of noise levels per frame across full-sequence diffusion, standard autoregressive, and Diffusion Forcing pyramid"
    >
      {/* Panel A */}
      <rect x="14" y="10" width="254" height="188" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="30" fontSize="9.0" fontWeight="700" fill="var(--text)">
        A. Full-Seq Diffusion (DiT)
      </text>
      <text x="26" y="45" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shared scalar k for all frames
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={28 + i * 56} y="62" width="48" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
          <text x={42 + i * 56} y="81" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            x<tspan baselineShift="sub" fontSize="5.5">{i + 1}</tspan>
          </text>
          <text x={36 + i * 56} y="97" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            k=0.6
          </text>
        </g>
      ))}
      <text x="28" y="132" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Non-causal bidirectional attn
      </text>
      <text x="28" y="149" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Fixed horizon T (cannot stream)
      </text>
      <text x="28" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • High latency before frame 1
      </text>

      {/* Panel B */}
      <rect x="282" y="10" width="254" height="188" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="294" y="30" fontSize="9.0" fontWeight="700" fill="var(--danger)">
        B. Standard Causal AR
      </text>
      <text x="294" y="45" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Assumes history is clean k=0
      </text>
      {[0, 0, 0, 1].map((k, i) => (
        <g key={i}>
          <rect
            x={296 + i * 56}
            y="62"
            width="48"
            height="44"
            rx="5"
            fill={k === 0 ? 'var(--bg-subtle)' : 'var(--danger-soft)'}
            stroke={k === 0 ? 'var(--border-strong)' : 'var(--danger-border)'}
          />
          <text x={310 + i * 56} y="81" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            x<tspan baselineShift="sub" fontSize="5.5">{i + 1}</tspan>
          </text>
          <text x={304 + i * 56} y="97" fontSize="7.2" fontFamily="var(--font-mono)" fill={k === 0 ? 'var(--text-muted)' : 'var(--danger)'}>
            k={k}.0
          </text>
        </g>
      ))}
      <text x="296" y="132" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Exposure bias: errors in x̂<tspan baselineShift="sub" fontSize="5.5">&lt;t</tspan>
      </text>
      <text x="296" y="149" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Sit outside k=0 train manifold
      </text>
      <text x="296" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Compounding O(T²) drift
      </text>

      {/* Panel C */}
      <rect x="550" y="10" width="256" height="188" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="562" y="30" fontSize="9.0" fontWeight="700" fill="var(--ok)">
        C. Diffusion Forcing (Pyramid)
      </text>
      <text x="562" y="45" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Independent k_t ~ U{'{0..K}'} per frame
      </text>
      {[0.0, 0.3, 0.6, 0.9].map((k, i) => (
        <g key={i}>
          <rect
            x={564 + i * 56}
            y="62"
            width="48"
            height="44"
            rx="5"
            fill={k === 0 ? 'var(--ok-soft)' : 'var(--accent-soft)'}
            stroke={k === 0 ? 'var(--ok-border)' : 'var(--accent-border)'}
          />
          <text x={578 + i * 56} y="81" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            x<tspan baselineShift="sub" fontSize="5.5">{i + 1}</tspan>
          </text>
          <text x={571 + i * 56} y="97" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--accent)">
            k={k.toFixed(1)}
          </text>
        </g>
      ))}
      <text x="564" y="132" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Trained to handle noisy past k_t
      </text>
      <text x="564" y="149" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Streaming + zero-shot horizon
      </text>
      <text x="564" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Causal attn + rolling KV window
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 3: pi0 VLA Architecture (PaliGemma VLM + Flow Action Expert)   */
/* ------------------------------------------------------------------ */
function Pi0VlaSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pi-zero Vision-Language-Action architecture combining PaliGemma VLM prefix KV cache with Flow-Matching Action Expert"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        π0 Architecture (Black et al., 2024): Pre-Trained VLM Prefix + Block-Causal Flow-Matching Action Expert
      </text>

      {/* Block 1: VLM Prefix */}
      <rect x="28" y="46" width="236" height="86" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="42" y="65" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Block 1: VLM Prefix (Cached 1×/chunk)
      </text>
      <text x="42" y="83" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Multi-view RGB → SigLIP tokens
      </text>
      <text x="42" y="99" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Task Prompt ℓ → Gemma 2B tokens
      </text>
      <text x="42" y="116" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        Bidirectional prefix mask (no action leak)
      </text>

      {/* Block 2: Proprioception */}
      <line x1="264" y1="89" x2="292" y2="89" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="292" y="46" width="160" height="86" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="304" y="65" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Block 2: Robot State q_t
      </text>
      <text x="304" y="84" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Joint angles + gripper
      </text>
      <text x="304" y="100" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Attends to VLM prefix
      </text>
      <text x="304" y="116" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Separated from noisy A^τ
      </text>

      {/* Block 3: Action Expert */}
      <line x1="452" y1="89" x2="480" y2="89" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="480" y="46" width="310" height="86" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="494" y="65" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Block 3: Action Expert (Separate Weights)
      </text>
      <text x="494" y="83" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Noisy chunk A_t^τ ∈ ℝ<tspan baselineShift="super" fontSize="5.5">50 × d_a</tspan> + τ_emb
      </text>
      <text x="494" y="99" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Bidirectional within chunk; attends to B1+B2
      </text>
      <text x="494" y="116" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        10 Euler steps → 50 Hz continuous control!
      </text>

      {/* Footer note */}
      <rect x="28" y="144" width="762" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="162" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Loss: 𝔼<tspan baselineShift="sub" fontSize="5.5">τ, ε</tspan> ‖ v_θ(A_t^τ, o_t, ℓ, q_t, τ) − (A_t − ε) ‖₂²   where A_t^τ = τ A_t + (1−τ)ε
      </text>
      <text x="42" y="178" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        VLM weights preserve semantic reasoning without discrete tokenization bottlenecks; Action Expert runs fast ODE steps.
      </text>
    </svg>
  );
}

const PI0_DF_CODE = `import torch

@torch.no_grad()
def pi0_action_chunk_sample(vlm_backbone, action_expert, obs_imgs, prompt_ids, q_state,
                            horizon: int = 50, action_dim: int = 7, n_euler: int = 10):
    # 1. Run heavy VLM once per chunk and cache its prefix K/V tensors
    prefix_kv = vlm_backbone.encode_prefix_kv(obs_imgs, prompt_ids)  # cached across ODE steps!
    dt = 1.0 / n_euler
    a_tau = torch.randn(obs_imgs.shape[0], horizon, action_dim, device=obs_imgs.device)

    # 2. Integrate learned conditional flow field from noise (tau=0) -> action chunk (tau=1)
    for step in range(n_euler):
        tau = torch.full((obs_imgs.shape[0],), step * dt, device=obs_imgs.device)
        v_pred = action_expert(a_tau, q_state, tau, past_key_values=prefix_kv)
        a_tau = a_tau + dt * v_pred
    return a_tau  # [B, 50, 7] executed smoothly at 50 Hz

def diffusion_forcing_pyramid_step(causal_dit, latents_window, noise_levels, actions):
    # latents_window: [B, T_w, C, H, W] with per-frame noise k_t = [0.0, 0.0, 0.2, 0.5, 0.8]
    # Causal mask allows frame t to denoise using imperfectly denoised history k_{<t} >= 0
    v_or_x0 = causal_dit(latents_window, timesteps=noise_levels, actions=actions, causal=True)
    return v_or_x0`;

export const videoSimulatorsDiffusionForcingAndVlaTopic: Topic = {
  id: '15.2',
  number: '15.2',
  title: 'Interactive Video Simulators, Diffusion Forcing, Failure Modes & Vision-Language-Action (VLA) Models',
  summary:
    'Unsupervised Latent Action Models (Genie / Genie 2), real-time game-engine diffusion (DIAMOND, Oasis), Diffusion Forcing per-token noise schedules, CausVid distillation & 3DGS camera-pose grounding, rollout failure pathologies, and Vision-Language-Action models (RT-2, OpenVLA, π0 Flow-Matching Action Chunking) with WorldModelRolloutLab.',
  status: 'ready',
  sections: [
    /* ============================================================== */
    /* SECTION 15.2.1: Interactive Simulators & Diffusion Forcing     */
    /* ============================================================== */
    {
      id: 'interactive-simulators-diffusion-forcing',
      number: '15.2.1',
      title: 'Interactive Playable World Models & Diffusion Forcing',
      depth: 'internals',
      summary:
        'Latent Action Models (Genie / Genie 2) without action labels, action-conditioned diffusion game engines (DIAMOND / Oasis), Diffusion Forcing independent per-token noise schedules, CausVid causal distillation, and 3DGS/camera-pose spatial memory.',
      prerequisites: ['Section 15.1.3 (3D Causal VAE + DiT)', 'Chapter 10 (Flow Matching & DMD2)'],
      terms: [
        'Latent Action Model (LAM)',
        'Genie / Genie 2',
        'DIAMOND',
        'Oasis',
        'Diffusion Forcing',
        'CausVid',
        '3D Gaussian Splatting (3DGS)',
      ],
      slides: [
        {
          id: 'genie-latent-actions',
          title: 'Unsupervised Action Discovery: Latent Action Models (Genie & Genie 2)',
          subtitle: 'Stage 2/3/5 · Learning controllable world physics from unlabelled video alone',
          tag: 'Architecture · Genie LAM',
          fragments: 1,
          takeaway:
            'Genie discovers discrete controllable actions from unlabelled video by compressing transitions (x_{≤t}, x_{t+1}) through a tight |A|=8 VQ bottleneck so the Dynamics Model becomes interactively playable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GenieLamSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Genie 1 (VQ LAM + MaskGIT) vs. Genie 2 (AR Latent Diffusion)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>On-canvas terms:</strong> <strong>VQ</strong> (<em>Vector Quantization</em>) maps continuous
                    embeddings to the nearest entry in a finite codebook; <strong>MaskGIT</strong> (<em>Masked Generative
                    Image Transformer</em>) decodes discrete video tokens iteratively in parallel;{' '}
                    <strong>ST-Transformer</strong> alternates spatial and temporal attention. In{' '}
                    <strong>Genie 1</strong>, a tiny <MathFormula tex="|A|=8" /> codebook (
                    <MathFormula tex="3\text{ bits/frame}" />) forces the <strong>Latent Action Model (LAM)</strong> to
                    capture global agent motion instead of copying pixel textures—then at inference we discard the LAM
                    and map keyboard keys onto those 8 codes. By contrast, <strong>Genie 2</strong> (Dec 2024) switches
                    from discrete MaskGIT tokens to an <strong>autoregressive latent diffusion</strong> Transformer
                    conditioned directly on explicit <strong>keyboard and mouse actions</strong>, generating persistent
                    3D worlds from a single prompt image for up to ~1 minute.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four boxes in the diagram above left to right. Raw unlabelled internet video frames enter the{' '}
                <strong>Latent Action Model (LAM)</strong>, which squeezes the transition between{' '}
                <MathFormula tex="x_{\le t}" /> and <MathFormula tex="x_{t+1}" /> through a tiny 8-code{' '}
                <strong>VQ bottleneck</strong>—only 3 bits per frame, far too small to cheat by copying textures, so it
                must encode the agent’s action <MathFormula tex="\tilde{a}_t" />. The <strong>MaskGIT Dynamics
                Model</strong> then predicts future discrete video tokens conditioned on that code.
              </p>
              <p>
                During playable inference (green box), you delete the LAM encoder entirely and plug in live user inputs!
                Reveal the panel below to note the key architectural jump between <strong>Genie 1</strong> (unsupervised
                VQ <MathFormula tex="|A|=8" /> + MaskGIT) and <strong>Genie 2</strong> (autoregressive latent diffusion
                conditioned directly on keyboard and mouse actions for rich 3D gameplay).
              </p>
            </>
          ),
          references: [
            {
              label: 'Genie: Generative Interactive Environments',
              authors: 'Bruce, Dennis, Edwards, Parker-Holder, Shi, Hughes, Lai, Mavalankar, Steigerwald, Apps, Aytar, Bechtle, Behbahani, Chan, Heess, Hendricks, Hadsell, Leibo, Osindero, Rocktäschel, ... & Singh',
              venue: 'ICML (arXiv:2402.15391)',
              year: 2024,
            },
            {
              label: 'Genie 2: A Large-Scale Foundation World Model',
              authors: 'Parker-Holder, Fruchter, Adams, Bruce, ... & Google DeepMind World Models Team',
              venue: 'Google DeepMind Technical Report',
              year: 2024,
            },
          ],
        },
        {
          id: 'diamond-oasis-game-diffusion',
          title: 'Action-Conditioned Game-Engine Diffusion: DIAMOND & Oasis',
          subtitle: 'Stage 3/5 · Real-time pixel/latent neural game engines via short-horizon EDM & causal ViTs',
          tag: 'Simulators · DIAMOND & Oasis',
          fragments: 1,
          takeaway:
            'DIAMOND proves pixel-space EDM diffusion preserves small game-critical sprites better than discrete VQ-VAEs, while Oasis scales action-conditioned causal ViT diffusion to real-time 20 fps Minecraft.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    DIAMOND (Alonso et al., NeurIPS 2024)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Why Pixel EDM Beats Discrete Tokens in Atari:</strong> VQ-VAE tokenizers (like IRIS/TWM)
                      smear 2-pixel bullets or coins, breaking RL rewards. <strong>DIAMOND</strong> runs{' '}
                      <strong>EDM</strong> (<em>Elucidated Diffusion Model</em>) directly in pixel space conditioned on
                      the past 4 frames + actions via <strong>AdaGN</strong> (<em>Adaptive Group Normalization</em>).
                    </li>
                    <li>
                      <strong>Real-Time CS:GO Playable Engine:</strong> Conditioning a lightweight U-Net on a short buffer
                      of 4 frames + mouse/WASD actions with 3 denoising steps achieves interactive ~10 Hz Counter-Strike
                      gameplay.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Oasis (Decart &amp; Etched, 2024)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Causal ViT Diffusion in Latent Space:</strong> Uses a spatial ViT autoencoder + causal
                      diffusion Transformer conditioned per frame on keyboard/mouse actions at 20 fps on specialized
                      inference hardware.
                    </li>
                    <li>
                      <strong>Short-Memory Trade-Off:</strong> Conditioning on a finite sliding context window keeps
                      per-frame compute constant <MathFormula tex="O(1)" />, but looking away from a built wall for 10
                      seconds causes the world to hallucinate a different wall upon turning back!
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Markov Window Paradox in Neural Game Engines">
                  If a neural world model conditions only on the last <MathFormula tex="K=4\text{–}32" /> frames to run
                  in real time, any object that leaves the viewport for more than <MathFormula tex="K" /> frames vanishes
                  from its conditioning buffer. Resolving this requires <em>either</em> hierarchical KV/Diffusion-Forcing
                  memory or explicit 3D scene representations.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two cards side by side: they show the live design trade-off between pixel precision and
                throughput in neural game engines. On the left, <strong>DIAMOND</strong> skips discrete tokenization
                altogether—using pixel-space EDM diffusion with AdaGN action conditioning—because Atari bullets and coins
                are only a couple of pixels wide, and losing them wrecks RL reward signals. Even with a compact 4-frame
                buffer, 3 denoising steps yield ~10 Hz interactive Counter-Strike.
              </p>
              <p>
                On the right, <strong>Oasis</strong> moves into latent ViT space with a causal diffusion Transformer to
                hit 20 fps Minecraft gameplay. Reveal the callout to spot the shared catch: a fixed sliding window gives
                constant <MathFormula tex="O(1)" /> step latency, yet causes “spatial amnesia” whenever objects leave
                view—setting up Diffusion Forcing and 3D scene memory next.
              </p>
            </>
          ),
          references: [
            {
              label: 'Diffusion for World Modeling: Visual Details Matter in Atari (DIAMOND)',
              authors: 'Alonso, Jelley, Micheli, Kanervisto, Storkey, Pearce & Fleuret',
              venue: 'NeurIPS (Spotlight, arXiv:2405.12399)',
              year: 2024,
            },
            {
              label: 'Oasis: A Universe in a Transformer',
              authors: 'Decart & Etched',
              venue: 'Technical Report',
              year: 2024,
            },
          ],
        },
        {
          id: 'diffusion-forcing-theory',
          title: 'Diffusion Forcing: Independent Per-Token Noise Unifies AR & Diffusion',
          subtitle: 'Stage 2/3/5 · Chen et al. (NeurIPS 2024): eliminating exposure bias via vector noise k_{1:T}',
          tag: 'Core Mechanism · Diffusion Forcing',
          fragments: 1,
          takeaway:
            'Diffusion Forcing assigns each sequence frame its own independent noise level k_t ~ U{0..K} under causal masking, enabling streaming rollouts that stabilize noisy histories instead of diverging.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DiffusionForcingSvg />
              <Fragment index={1}>
                <Derivation
                  title="Diffusion Forcing Formulation (Vector Noise Schedule k_{1:T})"
                  steps={[
                    {
                      label: 'Independent per-frame forward corruption',
                      tex: 'q(x_{1:T}^{\\mathbf{k}} \\mid x_{1:T}^0) = \\prod_{t=1}^T q(x_t^{k_t} \\mid x_t^0), \\qquad \\mathbf{k} = (k_1, \\dots, k_T) \\sim U\\{0, \\dots, K\\}^T',
                      note: 'Unlike standard video diffusion (scalar k shared across all T frames), every frame t receives an independent noise level k_t during training.',
                    },
                    {
                      label: 'Causal denoising objective',
                      tex: '\\mathcal{L}_{\\text{DF}}(\\theta) = \\mathbb{E}_{\\mathbf{k}, x_{1:T}^0, \\boldsymbol{\\epsilon}}\\left[\\sum_{t=1}^T w(k_t)\\,\\big\\|\\hat{\\epsilon}_\\theta\\big(x_{\\le t}^{\\mathbf{k}_{\\le t}},\\, \\mathbf{k}_{\\le t},\\, a_{\\le t}\\big)_t - \\epsilon_t\\big\\|_2^2\\right]',
                      note: 'Causal masking ensures frame t only sees noisy history x_{≤t}^{k_{≤t}} and its noise levels k_{≤t}. That cures exposure bias (train on clean history vs. test on imperfect self-generated frames)!',
                    },
                    {
                      label: 'Flexible inference schedules (Pyramid / Monte-Carlo Tree / Rolling)',
                      tex: '\\text{Pyramid at step } s:\\quad \\mathbf{k}_{s:s+W} = [0,\\; 0,\\; 0.25K,\\; 0.50K,\\; 0.75K,\\; K]',
                      note: 'At test time, oldest frames stay nearly clean while newer frames sit on a rolling denoising ramp—streaming out frame s+0 every step while pre-planning uncertain future frames simultaneously.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Scan the three panels in the SVG above: they differ only in the noise level <MathFormula tex="k" />{' '}
                attached to each frame! <strong>Panel A (Full-Sequence Diffusion)</strong> forces all frames to share one
                scalar <MathFormula tex="k=0.6" /> with bidirectional attention—great for quality, awful for streaming
                latency. <strong>Panel B (Standard Causal AR)</strong> trains only on spotless history{' '}
                <MathFormula tex="k=0" /> to predict <MathFormula tex="k=1" />, creating <strong>exposure bias</strong>:
                tiny rollout glitches sit outside the training manifold and snowball into drift.
              </p>
              <p>
                <strong>Panel C (Diffusion Forcing)</strong> gives every frame its own independent noise level{' '}
                <MathFormula tex="k_t \sim U\{0\dots K\}" /> under a causal mask. Reveal the derivation to see how it
                unifies both extremes—setting <MathFormula tex="\mathbf{k}=(0,\dots,0,K)" /> recovers AR, while{' '}
                <MathFormula tex="\mathbf{k}=(k,\dots,k)" /> recovers full diffusion. At test time, the rolling pyramid{' '}
                <MathFormula tex="[0, 0.3, 0.6, 0.9]" /> emits clean frames while keeping uncertain futures soft until
                more evidence arrives.
              </p>
            </>
          ),
          references: [
            {
              label: 'Diffusion Forcing: Next-token Prediction Meets Full-Sequence Diffusion',
              authors: 'Chen, Martí Monsó, Du, Simchowitz, Tedrake & Sitzmann',
              venue: 'NeurIPS (arXiv:2407.01392)',
              year: 2024,
            },
          ],
        },
        {
          id: 'causvid-and-3dgs-grounding',
          title: 'Causal Distillation (CausVid) & 3D Spatial-Memory Grounding (3DGS / Pose)',
          subtitle: 'Stage 4/5 · Real-time 10+ fps streaming video DiTs + persistent 3D geometry',
          tag: 'SOTA 2025 · CausVid & 3DGS',
          fragments: 1,
          takeaway:
            'CausVid distills a slow 50-step bidirectional DiT teacher into a 4-step causal KV-cached student via Asymmetric DMD, while Plücker camera rays & 3DGS anchor persistent 3D scene memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    CausVid: Bidirectional Teacher → Causal KV Student
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Problem:</strong> Bidirectional DiTs (CogVideoX / Wan / Sora) need 50 ODE steps over the
                      whole video (<MathFormula tex="&gt;30\text{s}" /> latency).
                    </li>
                    <li>
                      <strong>Asymmetric DMD (Yin et al., 2025):</strong> In <em>Distribution Matching Distillation</em>{' '}
                      (<strong>DMD</strong>), a causal block-wise student (bidirectional within chunk, causal across
                      chunks with rolling KV cache) matches a slow bidirectional teacher’s score difference{' '}
                      <MathFormula tex="\nabla \log p_{\text{real}} - \nabla \log p_{\text{fake}}" /> down to{' '}
                      <strong>4 denoising steps</strong> (~9–15 fps streaming!).
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    3D Spatial-Memory Grounding (Pose &amp; 3DGS)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Plücker Ray Conditioning:</strong> Inject per-pixel 6D ray coordinates{' '}
                      <MathFormula tex="(\mathbf{o} \times \mathbf{d}, \mathbf{d})" /> (camera origin{' '}
                      <MathFormula tex="\mathbf{o}" />, unit direction <MathFormula tex="\mathbf{d}" />) from
                      extrinsics <MathFormula tex="[R \mid t]" /> into spacetime DiT tokens for exact{' '}
                      <strong>6-DoF</strong> (3D translation + 3D rotation) viewpoint control.
                    </li>
                    <li>
                      <strong>Persistent 3DGS / Spatiotemporal Cache:</strong> Lift generated frames into{' '}
                      <strong>3DGS</strong> (<em>3D Gaussian Splatting</em>: explicit colored 3D ellipsoids rendered by
                      splatting, or 3D point/voxel memory as in <code>GEN3C</code> / <code>WonderWorld</code>) and
                      render geometric reprojections when returning to visited viewpoints.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Attention Sinks & Rolling KV Eviction in Streaming Video">
                  Just as StreamingLLM keeps initial anchor tokens to prevent attention entropy explosion, streaming
                  causal video DiTs (CausVid / Self-Forcing) pin frame-0 sink tokens alongside a rolling window of recent
                  clean chunk KV pairs, avoiding <MathFormula tex="O(T^2)" /> KV growth during minute-long interactive
                  sessions.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                These two cards attack the remaining two production headaches: speed and 3D memory. On the left,{' '}
                <strong>CausVid</strong> cures the 30-second latency of bidirectional DiTs via{' '}
                <strong>Asymmetric DMD</strong>—distilling a slow 50-step bidirectional teacher into a 4-step causal
                student with a rolling KV cache (asymmetric because teacher and student use different attention masks!).
              </p>
              <p>
                On the right, <strong>Plücker rays</strong> encode exact camera origin and direction per pixel so 6-DoF
                joystick pans stay geometrically faithful, while lifting generated views into a{' '}
                <strong>3D Gaussian Splatting (3DGS)</strong> or point-cloud cache lets the model re-project rooms it
                already built instead of hallucinating fresh furniture when you turn 360°. Reveal the callout to note
                how pinned frame-0 attention sinks keep KV memory bounded over minute-long streams.
              </p>
            </>
          ),
          references: [
            {
              label: 'From Slow Bidirectional to Fast Autoregressive Video Diffusion Models (CausVid)',
              authors: 'Yin, Zhang, Zhang, Freeman, Durand & Shechtman',
              venue: 'CVPR (arXiv:2412.07772)',
              year: 2025,
            },
            {
              label: 'GEN3C: 3D-Informed World-Consistent Video Generation with Precise Camera Control',
              authors: 'Ren, Shen, Huang, Ling, Lu, Nimier-David, Müller, Keller, Fidler & Gao',
              venue: 'CVPR (arXiv:2503.03751)',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-df-genie',
          title: 'Retrieval Check: Latent Action Models & Diffusion Forcing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 15.2.1',
          fragments: 0,
          takeaway:
            'Genie’s tiny VQ bottleneck forces latent actions to capture controllable transitions, while Diffusion Forcing trains causal models across independent per-frame noise levels.',
          visual: (
            <CheckQuestion
              scenario="A team trains a causal video diffusion model exclusively with clean teacher-forced history frames (k_{<t} = 0) and full noise on frame t (k_t = K). When rolled out autoregressively for 60 frames, minor texture artifacts at frame 5 cause the video to saturate into high-contrast pink/green gibberish by frame 25."
              prompt="Which training and inference protocol directly eliminates this exposure-bias divergence while preserving streaming causality?"
              options={[
                {
                  id: 'a',
                  label: 'Expand the Genie LAM codebook from |A|=8 to |A|=1,048,576 entries so latent actions encode finer per-frame textures',
                  detail: 'An oversized LAM codebook lets the latent action memorize raw pixel frames rather than discovering compact actions, and does not fix AR exposure bias.',
                },
                {
                  id: 'b',
                  label: 'Replace causal masking with full bidirectional clip attention across all T=60 frames so future context stabilizes drift',
                  detail: 'Full bidirectional attention breaks streaming interactivity because frame t=1 depends on frame t=60.',
                },
                {
                  id: 'c',
                  label: 'Train with Diffusion Forcing (independent k_t ~ U{0..K} under causal masking) and decode via a rolling pyramid schedule',
                  detail:
                    'Correct: independent k_t exposes the causal denoiser to noisy histories during training, and a rolling pyramid schedule stabilizes streaming inference.',
                },
                {
                  id: 'd',
                  label: 'Drop the 3D Causal VAE latent bottleneck and regress raw 1080p RGB pixels directly with deterministic L1 frame loss',
                  detail: 'Deterministic pixel L1 causes severe mode-averaging blur and costs orders of magnitude more compute.',
                },
              ]}
              correctId="c"
              explanation="Teacher-forcing assumes history k_{<t}=0, so any small rollout error puts past frames off-manifold. Diffusion Forcing trains over random independent k_t per frame under causal attention, teaching the model to denoise cleanly even from noisy past context."
            />
          ),
          notes: (
            <p>
              Ask yourself why frame 5’s tiny artifact spirals out of control: what history noise distribution did the
              denoiser actually see during training, and which option keeps streaming causality intact?
            </p>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* SECTION 15.2.2: Failure Modes & Vision-Language-Action (VLA)   */
    /* ============================================================== */
    {
      id: 'rollout-failure-modes-and-vlas',
      number: '15.2.2',
      title: 'World-Model Failure Modes & Vision-Language-Action (VLA) Architectures',
      depth: 'sota',
      summary:
        'Compounding exposure bias, 3D object-permanence forgetting, and contact/momentum physics violations; grounding actions in VLMs (RT-2, OpenVLA) and π0 Flow-Matching Action Chunking over PaliGemma.',
      prerequisites: ['Section 15.2.1 (Diffusion Forcing)', 'Chapter 10 (Flow Matching)'],
      terms: [
        'Exposure Bias',
        'Object Permanence Forgetting',
        'Contact / Momentum Violation',
        'RT-2',
        'OpenVLA',
        'π0 (Pi-Zero)',
        'Action Chunking',
      ],
      slides: [
        {
          id: 'world-model-failure-taxonomy',
          title: 'Four Structural Failure Modes of Generative World-Model Rollouts',
          subtitle: 'Stage 4 · Why realistic per-frame FID still fails closed-loop physical control & evaluation',
          tag: 'Failure Modes · Diagnostics',
          fragments: 0,
          takeaway:
            'Even strong Fréchet Video Distance (FVD) video simulators break down under compounding exposure drift, finite-window 3D forgetting, non-physical contact/momentum violations, and causal action confusion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-canvas metric glossary:</strong> <strong>FID</strong> (<em>Fréchet Inception Distance</em>)
                  scores per-frame image realism; <strong>FVD</strong> (<em>Fréchet Video Distance</em>) compares
                  distributions of short video clips inside a pretrained I3D video-classifier feature space. Both reward
                  sharp textures while largely missing physical errors, forgotten objects, or ignored actions.
                </p>
              </div>
              <StateTrace
                title="Forensic Taxonomy of World-Model Rollout Failures"
                columns={['Failure Mode', 'Root Mechanism', 'Mitigation / Architectural Fix']}
                steps={[
                  {
                    label: '1. Compounding Drift',
                    status: 'fault',
                    summary: 'Exposure bias: O(ε) per-step error leaves the clean training manifold and compounds O(T²) or exponentially.',
                    state: {
                      symptom: 'Color saturation, texture smear, or freeze after 15–30 frames',
                      root_cause: 'Train on ground-truth x_{<t} vs. rollout on noisy x̂_{<t}',
                      fix_1: 'Diffusion Forcing (independent k_t) / History Noise Aug',
                      fix_2: 'Multi-step rollout loss (V-JEPA 2-AC / Self-Forcing)',
                    },
                  },
                  {
                    label: '2. 3D Permanence Loss',
                    status: 'fault',
                    summary: 'Occluded or out-of-FOV objects disappear or mutate once they exit the finite temporal KV window.',
                    state: {
                      symptom: 'Camera pans 180° left then right → mug on table vanished',
                      root_cause: 'Sliding 2D frame window has no persistent 3D world state',
                      fix_1: 'Plücker camera-ray conditioning + 3DGS / point-cloud cache',
                      fix_2: 'Long-context spatial memory / explicit scene graph',
                    },
                  },
                  {
                    label: '3. Physics Violations',
                    status: 'fault',
                    summary: 'Objects pass through walls, float without gravity, or change momentum without impulse conservation.',
                    state: {
                      symptom: 'Robot hand clips through cup; ball bounces higher than drop',
                      root_cause: 'Pixel MSE / flow loss lacks hard contact & conservation priors',
                      fix_1: 'Physics-aligned post-training / synthetic sim grounding (Cosmos)',
                      fix_2: 'Latent JEPA energy + real tactile/proprioceptive fusion',
                    },
                  },
                  {
                    label: '4. Causal Confusion',
                    status: 'fault',
                    summary: 'Model predicts brake lights cause braking or background parallax drives robot motion.',
                    state: {
                      symptom: 'Action intervention do(a_t) ignored when visual cues conflict',
                      root_cause: 'Spurious observational correlation dominates weak action signal',
                      fix_1: 'Counterfactual action-dropout / CFG on action conditioning',
                      fix_2: 'Interventional exploration data & proprioceptive bottlenecks',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Click through all four rows of the forensic trace to map each visible symptom to its exact fix.{' '}
                <strong>Row 1 (Compounding Drift)</strong> comes from exposure bias and is cured by Diffusion Forcing or
                multi-step rollout losses. <strong>Row 2 (3D Permanence Loss)</strong> occurs whenever a sliding 2D
                window forgets an occluded mug—fixed with Plücker rays and a persistent 3DGS cache.
              </p>
              <p>
                <strong>Row 3 (Physics Violations)</strong> reflects pixel losses having no hard contact or momentum
                constraints, while <strong>Row 4 (Causal Confusion)</strong> happens when spurious cues overpower weak
                action conditioning. That is why shipping on short-clip <strong>FID/FVD</strong> alone is dangerous:
                crisp frames hide broken physics and dead action inputs. Always add counterfactual action-swap tests
                and closed-loop reward checks.
              </p>
            </>
          ),
        },
        {
          id: 'vla-rt2-openvla',
          title: 'Vision-Language-Action (VLA) Models: RT-2 & OpenVLA Action Tokenization',
          subtitle: 'Stage 3/5 · Turning pre-trained internet VLMs into generalist robot policies',
          tag: 'Embodied AI · RT-2 & OpenVLA',
          fragments: 1,
          takeaway:
            'RT-2 and OpenVLA formulate robot control as multimodal sequence prediction by discretizing each continuous 7-DoF action coordinate into 256 quantile/uniform bins mapped onto unused VLM vocabulary tokens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    RT-2 (Brohan et al., 2023) &amp; OpenVLA (Kim et al., 2024)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Visual Backbone (OpenVLA):</strong> Fuses <code>DINOv2</code> (fine spatial geometry) +{' '}
                      <code>SigLIP</code> (semantic grounding) patch embeddings projected into <code>Llama-2 7B</code>.
                    </li>
                    <li>
                      <strong>256-Bin Action Discretization:</strong> Continuous 7-DoF end-effector delta{' '}
                      <MathFormula tex="\mathbf{a}_t = (\Delta x, \Delta y, \Delta z, \Delta\text{roll}, \Delta\text{pitch}, \Delta\text{yaw}, g) \in \mathbb{R}^7" />{' '}
                      (gripper <MathFormula tex="g" />) is clipped to the <MathFormula tex="[1\%, 99\%]" /> quantile range
                      per DoF and quantized into 256 bins mapped to the 256 least-used LLM token IDs.
                    </li>
                    <li>
                      <strong>Training Objective:</strong> A <strong>VLA</strong> (<em>Vision-Language-Action</em>)
                      adapts a VLM into a robot policy via standard autoregressive next-token cross-entropy over the 7
                      action tokens, co-trained on 970k trajectories from the open multi-robot <em>Open X-Embodiment</em>{' '}
                      dataset!
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Where Discrete Tokenization Bottlenecks Dexterous Control
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Sequential Decoding Latency:</strong> Generating 7 tokens autoregressively on a 7B LLM
                      caps closed-loop control at ~<strong>3–5 Hz</strong>—far too slow for dynamic balancing, cloth
                      folding, or force-sensitive insertion (<MathFormula tex="20\text{–}50\text{ Hz}" />).
                    </li>
                    <li>
                      <strong>Quantization &amp; Temporal Jitter:</strong> Predicting one step at a time without{' '}
                      <em>action chunking</em> induces compounding jerky oscillations, and 256-bin cross-entropy treats
                      bin 128 vs. 129 identically to bin 128 vs. 250 unless smoothed.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Co-Training on Web VQA Preserves Generalization">
                  If you fine-tune a VLM exclusively on robot trajectories, catastrophic forgetting erases object
                  recognition for unseen categories ("pick up the Taylor Swift mug"). Retaining web{' '}
                  <strong>VQA</strong> (<em>Visual Question Answering</em>) data in the training mixture keeps zero-shot
                  semantic reasoning intact while grounding actions.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two cards to see both the breakthrough and the ceiling of first-generation{' '}
                <strong>VLAs</strong>. On the left, <strong>RT-2</strong> and <strong>OpenVLA</strong> treat robot
                control as plain next-token language modeling: fuse <code>DINOv2</code> geometry and <code>SigLIP</code>{' '}
                semantics into a 7B LLM, clip each of the 7 continuous motion coordinates to the 1%–99% quantile range,
                and map them onto 256 unused vocabulary token IDs.
              </p>
              <p>
                On the right lies the catch for agile manipulation: generating 7 tokens sequentially from a 7B LLM caps
                control at ~3–5 Hz, while discrete cross-entropy treats nearby bins just as harshly as distant ones.
                Reveal the invariant callout to remember why mixing web VQA data protects open-world object knowledge
                from catastrophic forgetting—before we upgrade the action head to continuous Flow Matching in π0.
              </p>
            </>
          ),
          references: [
            {
              label: 'RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control',
              authors: 'Brohan, Brown, Carbajal, Chebotar, Chen, Choromanski, Ding, Driess, Dubey, Finn, ... & Zitkovich',
              venue: 'CoRL (arXiv:2307.15818)',
              year: 2023,
            },
            {
              label: 'OpenVLA: An Open-Source Vision-Language-Action Model',
              authors: 'Kim, Pertsch, Karamcheti, Xiao, Balakrishna, Nair, Rafailov, Foster, Lam, Sanketi, ... & Finn',
              venue: 'CoRL (arXiv:2406.09246)',
              year: 2024,
            },
          ],
        },
        {
          id: 'pi0-flow-matching-vla',
          title: 'π0: Flow-Matching Action Chunking Over a Pre-Trained VLM Backbone',
          subtitle: 'Stage 3/5 · Black et al. (2024): PaliGemma prefix + Action Expert + 50 Hz continuous chunks',
          tag: 'SOTA VLA · π0 Flow Matching',
          fragments: 1,
          takeaway:
            'π0 attaches a dedicated Flow-Matching Action Expert to a PaliGemma VLM via block-wise attention masking, reusing the VLM KV cache to sample smooth 50-step continuous action chunks at 50 Hz.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Pi0VlaSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Action Chunking + Flow Matching?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Predicting a whole horizon <MathFormula tex="\mathbf{A}_t = [\mathbf{a}_t, \dots, \mathbf{a}_{t+49}]" />{' '}
                      at once (inspired by <strong>ACT</strong>, <em>Action Chunking with Transformers</em>, and Diffusion
                      Policy) enforces temporal smoothness across consecutive motor commands (50 Hz = 20 ms/step) and
                      amortizes VLM encoding over 50 steps. Unlike L2 regression (which averages a left-hand vs.
                      right-hand grasp into a collision), Flow Matching samples one coherent mode along velocity field{' '}
                      <MathFormula tex="v_\theta" /> via explicit Euler integration.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Mixture-of-Experts Block-Wise Attention Mask
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In <strong>π0</strong>, <strong>PaliGemma</strong> (SigLIP vision + Gemma 2B language VLM, ~2.6B)
                      and the Action Expert (~300M) use separate QKV/MLP weights inside a shared Transformer stack. A
                      3-block causal mask prevents noisy action chunk tokens <MathFormula tex="\mathbf{A}_t^\tau" />{' '}
                      from polluting the VLM image-text <strong>KV cache</strong> (<em>Key-Value attention cache</em>)—so
                      the heavy VLM runs <strong>once</strong>, while the lightweight Action Expert runs 10 Euler steps!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the three blocks in the <strong>π0</strong> diagram left to right. <strong>Block 1</strong> runs
                the heavy PaliGemma VLM (SigLIP camera tokens + Gemma 2B language prompt) once per chunk and caches its
                keys and values. <strong>Block 2</strong> injects robot proprioception{' '}
                <MathFormula tex="q_t" /> (joint angles and gripper state), cleanly isolated from noisy actions.{' '}
                <strong>Block 3</strong> is a compact 300M Action Expert that iteratively denoises a 50-step chunk{' '}
                <MathFormula tex="\mathbf{A}_t^\tau" /> over 10 Euler steps via the flow-matching loss shown in the
                footer bar.
              </p>
              <p>
                Reveal the two cards below to anchor the dual win: smooth, multimodal 50 Hz chunks plus a cached prefix
                KV that keeps compute practical on robot GPUs. Later 2025 upgrades (<code>FAST</code> DCT tokenization,{' '}
                <code>π0-FAST</code>, and <code>π0.5</code>) pair discrete pretraining tokens with continuous flow
                decoding for strong open-world generalization.
              </p>
            </>
          ),
          references: [
            {
              label: 'π0: A Vision-Language-Action Flow Model for General Robot Control',
              authors: 'Black, Brown, Driess, Esmail, Equi, Finn, Fusai, Groom, Hausman, Ichter, Jakubczak, Jones, Ke, Levine, ... & Zhilinsky',
              venue: 'Physical Intelligence (arXiv:2410.24164)',
              year: 2024,
            },
            {
              label: 'FAST: Efficient Action Tokenization for Vision-Language-Action Models',
              authors: 'Pertsch, Stachowicz, Ichter, Driess, Nair, Vuong, Mees, Finn & Levine',
              venue: 'RSS (arXiv:2501.09747)',
              year: 2025,
            },
          ],
        },
        {
          id: 'vla-df-code-walkthrough',
          title: 'Code Walkthrough: π0 KV-Cached Flow Chunk & Diffusion Forcing Step',
          subtitle: 'Stage 3 · Exact inference loops for continuous VLA control and causal world-model rollout',
          tag: 'Code · π0 & Diffusion Forcing',
          fragments: 0,
          takeaway:
            'Caching the VLM prefix KV tensors once per 50-step chunk keeps π0 flow integration fast, while per-token noise schedules let causal DiTs stream without exposure bias.',
          visual: (
            <CodeWalkthrough
              title="π0 Euler Flow Action Chunking + Diffusion Forcing Pyramid Step"
              filename="vla_and_df_inference.py"
              language="python"
              code={PI0_DF_CODE}
              steps={[
                {
                  title: 'Amortized VLM Prefix KV Cache',
                  lines: [6, 7],
                  tag: 'π0 Efficiency',
                  explanation:
                    'Because the block-wise attention mask forbids Action Expert tokens from altering VLM keys/values, PaliGemma encodes RGB cameras + language prompt only ONCE per 50-step chunk.',
                },
                {
                  title: '10-Step Euler Flow Integration',
                  lines: [8, 9, 12, 13, 14, 15, 16],
                  tag: 'Flow Matching ODE',
                  explanation:
                    'Starts from Gaussian chunk noise a_0 ~ N(0, I) of shape [B, 50, 7] and integrates dx/dτ = v_θ(a_τ, q_t, τ, prefix_kv) from τ=0 to 1 in 10 fast forward passes of the 300M Action Expert.',
                },
                {
                  title: 'Diffusion Forcing Per-Frame Noise Inference',
                  lines: [18, 19, 20, 21, 22],
                  tag: 'Streaming World Model',
                  explanation:
                    'Unlike standard DiTs that take a single scalar timestep, Diffusion Forcing passes a vector of per-frame noise levels k_t (e.g. [0.0, 0.0, 0.2, 0.5, 0.8]) under a causal attention mask.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Read the two functions in <code>vla_and_df_inference.py</code> as halves of the same real-time control
                stack. In <code>pi0_action_chunk_sample</code>, line 7 encodes multi-view images and the language prompt
                once into <code>prefix_kv</code>. Lines 8–16 then sample random noise of shape{' '}
                <code>[B, 50, 7]</code> and take 10 tiny Euler steps of size <code>dt = 0.1</code>—reusing the frozen
                prefix cache on every pass so the heavy VLM never re-runs during ODE integration!
              </p>
              <p>
                Right below it, <code>diffusion_forcing_pyramid_step</code> shows the matching streaming world-model
                interface: instead of a single scalar timestep, <code>timesteps=noise_levels</code> hands the causal DiT
                a separate noise index per frame along the rolling window <code>[B, T_w, C, H, W]</code>, letting a
                world model score those proposed 50-step action chunks smoothly.
              </p>
            </>
          ),
        },
        {
          id: 'check-vla-pi0',
          title: 'Retrieval Check: Discrete VLM Tokens vs. π0 Flow-Matching Chunks',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 15.2.2',
          fragments: 0,
          takeaway:
            'π0 decouples slow semantic VLM encoding (cached once per chunk) from fast continuous Flow Matching in a separate Action Expert, avoiding discrete quantization and single-step L2 mode averaging.',
          visual: (
            <CheckQuestion
              scenario="A robotics team evaluates three policies on a bimanual shirt-folding robot operating at 50 Hz where the arms can grasp either the left collar first or the right collar first: (1) OpenVLA 256-bin AR decoding, (2) PaliGemma + deterministic L2 action-chunk regression, and (3) π0 PaliGemma + Flow-Matching Action Expert."
              prompt="Why does π0 outperform BOTH OpenVLA and deterministic L2 chunk regression on this 50 Hz multimodal task?"
              options={[
                {
                  id: 'a',
                  label: 'π0 drops the SigLIP vision encoder at deployment and predicts 50-step chunks solely from joint-torque proprioception',
                  detail: 'π0 relies on PaliGemma (SigLIP + Gemma) multi-view RGB images.',
                },
                {
                  id: 'b',
                  label:
                    'π0 caches the VLM prefix KV once per chunk and uses Flow Matching to sample one sharp, continuous mode at 50 Hz',
                  detail:
                    'Correct: OpenVLA is bottlenecked by 7-token AR latency and discretization, while deterministic L2 averages left-first and right-first demonstrations into an invalid midpoint.',
                },
                {
                  id: 'c',
                  label: 'Deterministic L2 chunk regression generates sharper multimodal grasps than flow matching but runs slower than 5 Hz',
                  detail: 'Deterministic L2 predicts the conditional expectation E[A|o], averaging incompatible modes.',
                },
                {
                  id: 'd',
                  label: 'Block-wise causal masking lets noisy action tokens overwrite VLM image keys and refine visual perception mid-step',
                  detail: 'The block-wise mask specifically PREVENTS noisy action tokens from attending into or altering the VLM prefix.',
                },
              ]}
              correctId="b"
              explanation="OpenVLA's sequential 7-token AR decoding bottlenecks control frequency (~3–5 Hz) and discretizes trajectories; deterministic L2 regression averages multimodal left-vs-right demonstrations. π0 caches the VLM prefix KV once per 50-step chunk and integrates a continuous Flow-Matching Action Expert in ~10 Euler steps."
            />
          ),
          notes: (
            <p>
              Check both requirements at once: the task demands 50 Hz speed <em>and</em> cleanly picking one of two
              symmetric collar-grasp modes rather than averaging straight between them.
            </p>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* SECTION 15.2.3: WorldModelRolloutLab & Staff Forensics         */
    /* ============================================================== */
    {
      id: 'world-model-rollout-lab',
      number: '15.2.3',
      title: 'Interactive Lab & Staff Architecture Forensics',
      depth: 'sota',
      summary:
        'Hands-on exploration of DreamerV3 symlog/KL balancing, V-JEPA 2 vs. Pixel DiT stochastic clutter, Diffusion Forcing pyramid schedules, and π0 VLA trajectories inside WorldModelRolloutLab, plus staff evaluation harnesses.',
      prerequisites: ['Sections 15.1.1–15.2.2'],
      terms: [
        'WorldModelRolloutLab',
        'Counterfactual Action Fidelity',
        'Closed-Loop Policy Correlation',
        'Production Eval Harness',
      ],
      slides: [
        {
          id: 'world-model-rollout-lab-slide',
          title: 'Interactive Simulator: WorldModelRolloutLab',
          subtitle: 'Stage 6 · Sweep DreamerV3 scales, JEPA nuisance entropy, Diffusion Forcing schedules & π0 chunks',
          tag: 'Interactive Lab · WorldModelRolloutLab',
          fragments: 0,
          takeaway:
            'Explore all four mechanisms hands-on: symlog+KL balancing stabilizes 10^4 returns, V-JEPA 2 ignores stochastic leaf clutter, Diffusion Forcing cuts O(T²) drift, and π0 yields smooth 50 Hz chunks.',
          visual: <WorldModelRolloutLab />,
          notes: (
            <>
              <p>
                Take your time playing with all four presets in <code>WorldModelRolloutLab</code>—each one follows a{' '}
                <em>Predict → Inspect → Trace → Verify</em> rhythm so you can build visceral intuition for the math we
                just derived.
              </p>
              <p>
                In <strong>Preset 1 (RSSM &amp; Symlog)</strong>, crank return scale to{' '}
                <MathFormula tex="10^4" /> and flip Symlog OFF to watch critic gradients explode, then toggle KL
                Balancing OFF to see latent information collapse. In <strong>Preset 2 (V-JEPA 2 vs. DiT)</strong>, push
                background clutter to 90% and compare latency and nuisance waste. In <strong>Preset 3</strong>, toggle
                3D Pose Memory OFF past frame 10 and watch object permanence drop. Finally, in <strong>Preset 4</strong>,
                contrast OpenVLA’s stair-stepped jitter with π0’s smooth curve as Euler steps climb from 1 to 10.
              </p>
            </>
          ),
        },
        {
          id: 'staff-eval-and-architecture-harness',
          title: 'Staff Production Playbook: World-Model Eval Harnesses & System Partitioning',
          subtitle: 'Stage 6 · Evaluating physical simulators beyond FVD and choosing the right backbone',
          tag: 'Production Playbook · Staff Forensics',
          fragments: 1,
          takeaway:
            'Never ship a world model on FVD/PSNR alone: gate deployments on counterfactual action sensitivity, 3D reprojection consistency, contact conservation, and real-world policy reward correlation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Production World-Model Eval Signal Reliability (Illustrative Correlation with Real Robot Success)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Single-Frame FID / PSNR', sublabel: 'Blind to dynamics, action causality & 3D drift', value: 18, displayValue: 'r ≈ 0.18 (weak)', tone: 'danger' },
                  { label: 'Short-Clip FVD (16 frames)', sublabel: 'Rewards texture sharpness; misses physics errors', value: 36, displayValue: 'r ≈ 0.36 (insufficient)', tone: 'warn' },
                  { label: 'Counterfactual Action Sensitivity (Δa)', sublabel: 'Do swapped actions yield distinct trajectories?', value: 78, displayValue: 'r ≈ 0.78 (strong)', tone: 'accent' },
                  { label: 'Closed-Loop Policy Return Correlation', sublabel: 'Sim eval score vs. real-hardware rollout rank', value: 91, displayValue: 'r ≈ 0.91 (gold standard)', tone: 'ok' },
                ]}
                footnote="Illustrative conceptual correlation values (not from a single unified benchmark dataset), reflecting published empirical findings that perceptual metrics (FID/PSNR/FVD) correlate weakly with downstream closed-loop robot control compared to counterfactual action sensitivity and policy ranking correlation."
              />
              <Fragment index={1}>
                <Callout kind="production" title="Staff Architecture & Forensics Checklist">
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                    <li>
                      <strong>Policy Planning vs. Visual Sim:</strong> If you only need action selection (MPC/RL), deploy
                      compact latent dynamics (<code>DreamerV3 RSSM</code> or <code>V-JEPA 2-AC</code>) instead of
                      paying 100× inference FLOPs to decode RGB pixels.
                    </li>
                    <li>
                      <strong>Streaming Video Simulators:</strong> Enforce strict causality in 3D VAEs, train with{' '}
                      <code>Diffusion Forcing</code> (or history noise), distill via <code>CausVid</code> + attention
                      sinks, and ground 360° memory with Plücker camera rays / <code>3DGS</code>.
                    </li>
                    <li>
                      <strong>Embodied VLA Control:</strong> Pair a VLM prefix KV cache with a continuous Flow-Matching
                      Action Expert (<code>π0</code>-style chunking) whenever control frequency exceeds ~10 Hz or
                      demonstrations are multimodal.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the steep jump across the four bars in the chart above: single-frame <strong>FID/PSNR</strong>{' '}
                (top, red) and short-clip <strong>FVD</strong> (amber) measure pretty pixels, not causal physics, so they
                give weak correlation with whether a policy actually succeeds on hardware. By contrast, swapping
                actions in a <strong>counterfactual sensitivity test</strong> (blue) checks whether your simulator obeys
                interventions, and <strong>closed-loop policy return correlation</strong> (green) asks the north-star
                question: if Checkpoint A beats B in simulation, does A also beat B on the physical robot?
              </p>
              <p>
                Reveal the checklist callout as your compact cheat sheet—matching each task (planning, streaming video
                sim, or agile robotic control) to the exact minimal architecture that solves it without wasted compute.
              </p>
            </>
          ),
        },
        {
          id: 'check-chapter15-synthesis',
          title: 'End-of-Chapter Synthesis: Diagnosing World-Model & VLA Production Failures',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Chapter 15 Synthesis',
          fragments: 0,
          takeaway:
            'Effective world-model debugging isolates representation collapse/drift (RSSM/JEPA), causal exposure bias (Diffusion Forcing), 3D amnesia (pose/3DGS), and action-head bottlenecks (VLA flow chunks).',
          visual: (
            <CheckQuestion
              scenario="A physical-AI team builds a closed-loop simulator to evaluate a 50 Hz VLA manipulation policy. The simulator uses a non-causal 3D VAE + 50-step bidirectional DiT conditioned on a 12-frame sliding window without camera pose or Diffusion Forcing. On deployment: (1) simulation runs at 0.4 fps, (2) turning the wrist camera away for 2 seconds erases the target bowl when looking back, and (3) long rollouts saturate into pink noise."
              prompt="Which unified remediation stack directly resolves ALL THREE production failures?"
              options={[
                {
                  id: 'a',
                  label: 'Quantize the π0 VLA policy down to 1 Hz discrete 8-bin tokens and drop the 3D VAE to encode raw 1080p frames directly',
                  detail: 'Slowing the VLA does not fix simulator fps, 3D bowl erasure, or DiT saturation drift.',
                },
                {
                  id: 'b',
                  label: 'Replace the DiT flow-matching objective with pixel-space L2 regression and remove robot action conditioning entirely',
                  detail: 'Removing action conditioning destroys policy evaluation, and pixel L2 produces blurry mode averages.',
                },
                {
                  id: 'c',
                  label: 'Optimize the bidirectional DiT directly against short-clip FID with larger p=16 spatial patches to boost inference fps',
                  detail: 'FID neither fixes causal drift nor restores 3D object permanence.',
                },
                {
                  id: 'd',
                  label:
                    'Use 3D Causal VAE + Diffusion Forcing, distill to a 4-step KV-cached student (CausVid), and add Plücker pose / 3DGS',
                  detail:
                    'Correct: CausVid cuts latency to real-time causal streaming, Diffusion Forcing stops exposure-bias noise saturation, and pose/3DGS preserves the occluded bowl.',
                },
              ]}
              correctId="d"
              explanation="Each symptom maps directly to a core Chapter 15 mechanism: (1) 0.4 fps bidirectional generation → 3D Causal VAE + CausVid 4-step KV-cached causal distillation; (2) forgotten bowl when looking away → Plücker camera-pose conditioning + persistent 3DGS spatial memory; (3) pink-noise saturation over long rollouts → Diffusion Forcing independent per-frame noise training + pyramid inference."
            />
          ),
          notes: (
            <p>
              Match each of the three symptoms—(1) 0.4 fps latency, (2) vanishing bowl when looking away, and (3)
              pink-noise saturation—to its dedicated fix from Topic 15.2 before locking in your final answer.
            </p>
          ),
        },
      ],
    },
  ],
};
