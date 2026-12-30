import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const SFT_MASKING_CODE = `def sft_assistant_only_loss(logits, input_ids, assistant_mask):
    # logits: (B, T, V), input_ids: (B, T), assistant_mask: (B, T) in {0, 1}
    # Shift for next-token causal prediction: token t predicts token t+1
    shift_logits = logits[:, :-1, :].contiguous()
    shift_labels = input_ids[:, 1:].contiguous()
    shift_mask   = assistant_mask[:, 1:].contiguous()

    # Mask out prompt/system tokens with ignore_index = -100
    masked_labels = torch.where(
        shift_mask.bool(),
        shift_labels,
        torch.full_like(shift_labels, -100),
    )

    # Cross-entropy averaged ONLY over assistant response tokens (plus <|im_end|>)
    loss = F.cross_entropy(
        shift_logits.view(-1, shift_logits.size(-1)),
        masked_labels.view(-1),
        ignore_index=-100,
    )
    return loss`;

const DPO_LOSS_CODE = `def dpo_loss(policy_logps_w, policy_logps_l, ref_logps_w, ref_logps_l, beta=0.1, label_smoothing=0.0):
    # Each logp is sum_{t} log P(y_t | x, y_<t) over response tokens ONLY
    # 1. Implicit log-ratio rewards (Z(x) cancels identically in the difference!)
    pi_logratios  = policy_logps_w - policy_logps_l
    ref_logratios = ref_logps_w    - ref_logps_l

    # 2. Scaled Bradley-Terry logit: beta * (r_hat(y_w) - r_hat(y_l))
    logits = beta * (pi_logratios - ref_logratios)

    # 3. Conservative DPO (cDPO) with optional label smoothing eps in [0, 0.5)
    loss = (
        (1.0 - label_smoothing) * (-F.logsigmoid(logits))
        + label_smoothing       * (-F.logsigmoid(-logits))
    )
    # Diagnostic implicit rewards (detached for telemetry)
    reward_w = beta * (policy_logps_w - ref_logps_w).detach()
    reward_l = beta * (policy_logps_l - ref_logps_l).detach()
    return loss.mean(), reward_w.mean(), reward_l.mean()`;

function BaseVsSftSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Base pretrained next-token completion versus SFT assistant-format elicitation over the same underlying parametric knowledge"
    >
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        A. Base Pretrained Model (Document Completion Prior)
      </text>
      <rect x="28" y="44" width="358" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="61" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Prompt x: &quot;Explain why the sky is blue.&quot;
      </text>
      <text x="42" y="77" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Base assigns high mass to quiz/forum continuations:
      </text>
      <rect x="28" y="98" width="358" height="90" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="42" y="116" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        P(&quot;\nExplain why sunsets are red.&quot; | x) = 0.41
      </text>
      <text x="42" y="135" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--warn)">
        P(&quot;\nA) Rayleigh  B) Mie  C) Raman&quot; | x) = 0.28
      </text>
      <text x="42" y="154" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(&quot;Rayleigh scattering scatters...&quot; | x) = 0.12
      </text>
      <text x="42" y="175" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Knowledge exists, but distribution matches raw web docs.
      </text>

      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="434" y="30" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        B. After SFT (Superficial Format &amp; Persona Elicitation)
      </text>
      <rect x="434" y="44" width="358" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="448" y="61" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        &lt;|user|&gt; Explain why the sky is blue. &lt;|assistant|&gt;
      </text>
      <text x="448" y="77" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Loss masked on prompt; gradient updates assistant span only:
      </text>
      <rect x="434" y="98" width="358" height="90" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="116" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        P(&quot;Sunlight enters Earth&apos;s atmosphere...&quot;) = 0.89
      </text>
      <text x="448" y="135" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Stop token &lt;|im_end|&gt; learned cleanly at turn boundary
      </text>
      <text x="448" y="154" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        LIMA (2023): 1,000 curated pairs suffice to unlock style
      </text>
      <text x="448" y="175" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ~99% of compute &amp; facts stay anchored in pretraining weights.
      </text>
    </svg>
  );
}

function BradleyTerryTraceSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable Bradley-Terry pairwise preference probability and shift-invariance under KL regularization"
    >
      <rect x="14" y="10" width="446" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        A. Worked Bradley–Terry Preference Pair
      </text>
      <rect x="28" y="46" width="200" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="40" y="64" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Chosen y_w (concise + right)
      </text>
      <text x="40" y="82" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        r_φ(x, y_w) = +2.40
      </text>
      <text x="40" y="96" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        logits before sigmoid
      </text>

      <rect x="242" y="46" width="204" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="254" y="64" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Rejected y_l (fluff + vague)
      </text>
      <text x="254" y="82" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        r_φ(x, y_l) = +1.30
      </text>
      <text x="254" y="96" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Δr = 2.40 − 1.30 = +1.10
      </text>

      <rect x="28" y="116" width="418" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="135" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P(y_w ≻ y_l | x) = σ(2.40 − 1.30) = 1 / (1 + e^−1.10) = 0.750
      </text>
      <text x="42" y="153" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        L_BT = −log(0.750) = 0.2877 nats  (if human chose y_w)
      </text>
      <text x="42" y="170" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        Shift invariance: r(x, y) + c(x) gives identical Δr &amp; P!
      </text>

      <rect x="476" y="10" width="330" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="490" y="30" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        B. Why KL Anchoring β·D_KL(π_θ ‖ π_ref) Is Mandatory
      </text>
      <rect x="490" y="46" width="302" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="504" y="64" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        If β = 0 (Unregularized Max Reward):
      </text>
      <text x="504" y="81" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        π_θ collapses to a single argmax string y*
      </text>
      <text x="504" y="96" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Entropy → 0, exploits RM blind spots, forgets language
      </text>

      <rect x="490" y="116" width="302" height="66" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="504" y="135" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        With β &gt; 0 (KL Trust Region):
      </text>
      <text x="504" y="153" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        π*_β(y|x) ∝ π_ref(y|x) · exp(r(x,y) / β)
      </text>
      <text x="504" y="170" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Smooth Gibbs re-weighting; preserves support &amp; diversity
      </text>
    </svg>
  );
}

function GoodhartCurveSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gao et al. 2023 reward model over-optimization curve: proxy reward rises linearly with sqrt KL while gold reward peaks and declines"
    >
      <rect x="14" y="10" width="510" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Gao et al. (2023) Goodhart Divergence vs. d = √KL(π_θ ‖ π_ref)
      </text>
      <line x1="60" y1="150" x2="496" y2="150" stroke="var(--border-strong)" />
      <line x1="60" y1="46" x2="60" y2="178" stroke="var(--border-strong)" />
      <text x="32" y="54" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">+R</text>
      <text x="36" y="153" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="32" y="178" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">−R</text>

      {/* Proxy line */}
      <polyline
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.2"
        strokeDasharray="5 3"
        points="60,150 140,126 220,102 300,78 380,54 460,36"
      />
      {/* Gold curve */}
      <polyline
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.5"
        points="60,150 120,118 180,92 230,82 280,88 340,108 400,138 460,172"
      />
      <line x1="230" y1="46" x2="230" y2="178" stroke="var(--accent)" strokeDasharray="3 3" />
      <circle cx="230" cy="82" r="4.5" fill="var(--accent)" />
      <text x="238" y="64" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Peak Gold d*
      </text>
      <text x="406" y="68" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        R_proxy(d)
      </text>
      <text x="372" y="164" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        R_gold(d) collapses!
      </text>
      <text x="60" y="190" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        d = √KL = 0  →  increasing RL optimization budget / smaller β  →  d large
      </text>

      <rect x="538" y="10" width="268" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="552" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Goodhart Scaling Laws (Gao et al.)
      </text>
      <text x="552" y="52" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        RL (PPO): R_RL(d) = d(α_RL − β_RL log d)
      </text>
      <text x="552" y="69" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Best-of-N: R_BoN(d) = d(α_BoN − β_BoN d)
      </text>
      <text x="552" y="90" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Proxy RM has finite params/data
      </text>
      <text x="552" y="109" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Larger RM pushes β down (later d*)
      </text>
      <text x="552" y="128" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        3. BoN KL ≈ log N − (N−1)/N
      </text>
      <text x="552" y="147" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4. RL reaches higher d faster,
      </text>
      <text x="552" y="162" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        hacking length/style before gold.
      </text>
      <text x="552" y="182" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fix: KL penalty + RM ensembles
      </text>
    </svg>
  );
}

function LikelihoodDisplacementSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DPO likelihood displacement: pushing down rejected response y_l also pulls down chosen response y_w while widening margin"
    >
      <rect x="14" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        A. DPO Likelihood Displacement Pathology
      </text>
      <line x1="56" y1="152" x2="378" y2="152" stroke="var(--border-strong)" />
      <line x1="56" y1="48" x2="56" y2="152" stroke="var(--border-strong)" />
      <text x="24" y="56" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">logπ</text>
      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.3" points="56,64 130,68 200,80 280,96 360,112" />
      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.3" points="56,74 130,96 200,120 280,140 360,148" />
      <text x="260" y="88" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">log π(y_w) drops!</text>
      <text x="250" y="134" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">log π(y_l) drops faster</text>
      <text x="56" y="172" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Margin Δr̂ grows, yet probability mass leaks to OOD tokens!
      </text>

      <rect x="418" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="432" y="30" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        B. Why It Happens &amp; How Modern Variants Fix It
      </text>
      <rect x="432" y="44" width="360" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="444" y="60" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        1. y_w and y_l share prefix/style tokens → negative
      </text>
      <text x="444" y="75" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        gradient on y_l suppresses shared tokens in y_w too.
      </text>
      <rect x="432" y="92" width="360" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="444" y="108" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. Fix A (RPO / DPO+NLL): add α · (−log π_θ(y_w | x))
      </text>
      <text x="444" y="123" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Explicit SFT anchor pins chosen log-likelihood up.
      </text>
      <rect x="432" y="140" width="360" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="444" y="162" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Fix B (IPO / Iterative Online DPO): bound margin or resample.
      </text>
    </svg>
  );
}

export const sftRlhfDpoAlignmentTopic: Topic = {
  id: 'dl-13-1-sft-rlhf-dpo',
  number: '13.1',
  title: 'Post-Training Foundations: SFT, RLHF/PPO & Direct Preference Optimization',
  summary:
    'From next-token base pretraining to aligned assistant policies: the Superficial Alignment Hypothesis (LIMA), assistant-only loss masking, Bradley–Terry preference models, exact closed-form KL-regularized RLHF, PPO internals, Goodhart over-optimization laws, exact analytical DPO derivation, and IPO/SimPO/KTO/Constitutional AI.',
  status: 'ready',
  sections: [
    {
      id: 'dl-13-1-1-sft-lima',
      number: '13.1.1',
      title: 'Instruction Tuning, SFT & the Superficial Alignment Hypothesis (LIMA)',
      depth: 'concept',
      summary:
        'Why pretraining learns factual and reasoning capabilities while supervised fine-tuning (SFT) elicits conversational format, stop boundaries, and persona—plus assistant-turn masking and capacity vs. memorization trade-offs.',
      prerequisites: ['Autoregressive Cross-Entropy (Ch 11)', 'In-Context Formatting (Ch 12)'],
      terms: ['SFT', 'Instruction Tuning', 'Superficial Alignment Hypothesis', 'Loss Masking', 'Chat Template'],
      slides: [
        {
          id: 'base-to-assistant-intuition',
          title: 'From Document Completion to Assistant Policy: What SFT Actually Changes',
          subtitle: 'Stage 1 · Intuition & worked token-probability shift',
          tag: 'Stage 1 · Intuition',
          fragments: 1,
          takeaway:
            'A base LLM already holds factual knowledge in its MLP/attention weights, but its conditional prior predicts web documents (quizzes, follow-up questions); SFT concentrates that mass onto direct assistant turns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BaseVsSftSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Capabilities vs. Elicitation">
                  Pretraining consumes <MathFormula tex="10^{12}\text{--}10^{13}" /> tokens to build representations and world knowledge.
                  SFT typically consumes <MathFormula tex="10^4\text{--}10^7" /> tokens (<MathFormula tex="< 0.01\%" /> of pretraining FLOPs)—far too little
                  to inject deep new domains, yet plenty to re-route formatting and response priors.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                When you prompt a raw pretrained base model with <code>&quot;Explain why the sky is blue.&quot;</code>,
                the highest-likelihood continuation in web text is often another exam question or a multiple-choice list,
                not a helpful answer. Supervised Fine-Tuning (SFT) optimizes standard causal cross-entropy on
                curated <MathFormula tex="(x, y)" /> instruction–response pairs wrapped in explicit role tokens such as{' '}
                <code>&lt;|user|&gt;</code> and <code>&lt;|assistant|&gt;</code>.
              </p>
              <p>
                Notice that the model architecture and next-token cross-entropy objective do not change at all during SFT;
                what changes is the training distribution and which token positions contribute to the gradient.
              </p>
            </>
          ),
          references: [
            {
              label: 'Training language models to follow instructions with human feedback',
              authors: 'Ouyang et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 'superficial-alignment-hypothesis',
          title: 'The Superficial Alignment Hypothesis (LIMA)',
          subtitle: 'Stage 2 · Formal theory of format/style elicitation vs. pretraining knowledge',
          tag: 'Stage 2 · Theory',
          fragments: 2,
          takeaway:
            'Zhou et al. (LIMA, 2023) hypothesize that almost all knowledge and reasoning live in pretraining, and alignment merely teaches which sub-distribution of formats and personas to select.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MathFormula
                tex="\min_{\theta}\; \mathcal{L}_{\text{SFT}}(\theta) = -\mathbb{E}_{(x, y) \sim \mathcal{D}_{\text{SFT}}}\!\left[\sum_{t=1}^{|y|} \log \pi_\theta(y_t \mid x, y_{<t})\right], \qquad \text{KL}\!\left(\pi_{\text{SFT}}(\cdot\mid x)\,\|\,\pi_{\text{base}}(\cdot\mid x)\right) \ll H(\pi_{\text{base}})"
                display
              />
              <Fragment index={1}>
                <MetricChart
                  title="LIMA (65B LLaMA) Findings: Quality & Diversity Dominate Raw SFT Volume"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'LIMA (1,000 curated examples)',
                      sublabel: 'Diverse human prompts + clean formatting',
                      value: 88,
                      displayValue: 'matches/beats 52K Alpaca',
                      tone: 'ok',
                    },
                    {
                      label: 'Alpaca (52,000 synthetic)',
                      sublabel: '52× more tokens, uniform template',
                      value: 62,
                      displayValue: 'weaker diversity/style',
                      tone: 'warn',
                    },
                    {
                      label: 'Unfiltered noisy web Q&A',
                      sublabel: 'Degrades style consistency',
                      value: 35,
                      displayValue: 'persona drift',
                      tone: 'danger',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Boundaries of the Hypothesis (2024–2026 Nuance)">
                  While LIMA holds strongly for conversational style, safety tone, and general instructions,
                  subsequent work (e.g., TÜLU 3, reasoning distillation) shows that <em>new capability surfaces</em>—like
                  long-horizon tool schemas, multi-step verification formats, and coding conventions—do require
                  larger, verifiable SFT mixtures (<MathFormula tex="10^5\text{--}10^6" /> traces) or RL.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In <em>LIMA: Less Is More for Alignment</em> (NeurIPS 2023), Zhou et al. fine-tuned a 65B LLaMA base
                model on just 1,000 carefully selected prompt–response pairs (750 from community forums, 250 authored
                for style uniformity) without RLHF. Despite the tiny dataset, LIMA achieved strong human-preference
                win rates against models trained on 50× more SFT data.
              </p>
              <p>
                The theoretical implication is sharp: SFT does not teach the model physics or Python syntax from
                scratch—if you fine-tune on 1,000 examples containing factual errors or out-of-scope entities,
                you incentivize the model to fabricate fluent responses in that style (a root cause of post-training
                hallucinations explored in Topic 13.2).
              </p>
            </>
          ),
          references: [
            {
              label: 'LIMA: Less Is More for Alignment',
              authors: 'Zhou et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
            {
              label: 'TÜLU 3: Pushing Frontiers in Open Language Model Post-Training',
              authors: 'Lambert et al.',
              venue: 'arXiv:2411.15124',
              year: 2024,
            },
          ],
        },
        {
          id: 'sft-loss-masking-internals',
          title: 'SFT Internals: Assistant-Turn Loss Masking, Chat Templates & EOS Calibration',
          subtitle: 'Stage 3 · Exact PyTorch loss mask & sequence packing rules',
          tag: 'Stage 3 · Mechanism',
          fragments: 1,
          takeaway:
            'Mask prompt/system tokens with ignore_index = -100 while preserving the assistant end-of-turn token (<|im_end|>) inside the loss; otherwise the model wastes capacity imitating user prompts or loops past turn end.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Assistant-Only Masked Cross-Entropy for Multi-Turn SFT"
                filename="sft_loss.py"
                language="python"
                code={SFT_MASKING_CODE}
                steps={[
                  {
                    title: 'Shift logits & labels by 1 token',
                    lines: [4, 5, 6],
                    explanation: 'Autoregressive position t predicts token t+1; the assistant mask must shift identically.',
                    tag: 'Shift',
                  },
                  {
                    title: 'Mask prompt tokens to -100',
                    lines: [9, 10, 11, 12, 13],
                    explanation: 'Setting user/system prompt tokens to -100 excludes them from both cross-entropy loss and gradient norm.',
                    tag: 'Mask',
                  },
                  {
                    title: 'Average over assistant + EOS tokens',
                    lines: [16, 17, 18, 19, 20],
                    explanation: 'Crucially, keep the trailing <|im_end|> / EOS token unmasked so the policy learns exactly when to stop.',
                    tag: 'EOS',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Two Classic SFT Bugs in Production">
                  (1) <strong>Accidental EOS masking:</strong> stripping or masking the final <code>&lt;|im_end|&gt;</code> causes
                  runaway generation until <code>max_tokens</code>. (2) <strong>Cross-conversation attention leakage</strong> in
                  packed sequences: packing multiple short dialogs into one 8K context without block-diagonal attention
                  masks leaks gradient across unrelated conversations.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Whether to mask prompt tokens is a critical hyperparameter choice. On long-context RAG or few-shot
                prompts (where <MathFormula tex="|x| \gg |y|" />), unmasked prompt loss dominates the gradient norm and
                overfits the model to phrasing in synthetic user queries. On very short prompts, some pipelines
                occasionally retain a small prompt-loss weight to prevent representation drift, though assistant-only
                masking is the standard default for multi-turn chat.
              </p>
            </>
          ),
        },
        {
          id: 'sft-exposure-bias-forgetting',
          title: 'SFT Limits: Exposure Bias, Catastrophic Forgetting & Knowledge Contamination',
          subtitle: 'Stage 4 · Advanced trade-offs when SFT goes wrong',
          tag: 'Stage 4 · Trade-Offs',
          fragments: 1,
          takeaway:
            'Teacher-forced SFT suffers from exposure bias at inference and cannot tell "near-miss" from "catastrophic" errors; worse, training SFT on facts the base model does not know teaches the model to guess.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Four SFT Failure Regimes & Empirical Signatures"
                columns={['Regime', 'Mechanism', 'Observed Diagnostic']}
                steps={[
                  {
                    label: 'Healthy Curated SFT',
                    status: 'ok',
                    summary: 'Small LR (5e-6 to 2e-5), 2–3 epochs, high diversity, verified facts.',
                    state: {
                      'Format & EOS accuracy': '> 99.5% clean turn termination',
                      'Pretraining evals (MMLU/GSM)': 'Maintained or slightly improved (+1–3%)',
                      'Hallucination shift': 'Minimal (style matches known facts)',
                    },
                  },
                  {
                    label: 'Over-Epoching (>5 epochs)',
                    status: 'fault',
                    summary: 'Repeated passes over small SFT data memorize exact answers and crush base reasoning.',
                    state: {
                      'Format & EOS accuracy': 'Rigid boilerplate templates',
                      'Pretraining evals (MMLU/GSM)': 'Drops 3–8% (catastrophic forgetting)',
                      'Hallucination shift': 'Mode collapse on phrasing',
                    },
                  },
                  {
                    label: 'Knowledge-Unaligned SFT',
                    status: 'fault',
                    summary: 'Training SFT on obscure trivia or synthetic answers unknown to the base model.',
                    state: {
                      'Format & EOS accuracy': 'High fluency',
                      'Pretraining evals (MMLU/GSM)': 'Train loss drops slowly on unknown tokens',
                      'Hallucination shift': 'Severe: teaches confident fabrication (Gekhman et al. 2024)',
                    },
                  },
                  {
                    label: 'Exposure Bias (Teacher Forcing)',
                    status: 'normal',
                    summary: 'SFT only conditions on gold prefixes y_<t; at test time, one bad token derails y_>=t.',
                    state: {
                      'Format & EOS accuracy': 'Sensitive to early-token mistakes',
                      'Pretraining evals (MMLU/GSM)': 'Lack of negative contrast between y_w and y_l',
                      'Hallucination shift': 'Motivates on-policy RL / preference optimization',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why SFT Alone Cannot Align Boundaries">
                  Cross-entropy only increases <MathFormula tex="\log \pi_\theta(y^+ \mid x)" />; it never explicitly
                  penalizes dangerous, sycophantic, or subtle wrong completions <MathFormula tex="y^-" /> that sit high
                  in the base distribution. Contrastive preference or RL objectives are required to push{' '}
                  <MathFormula tex="y^-" /> down.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                SFT also lacks a negative signal: if a base model gives probability 0.35 to a plausible bug in Python
                code and 0.40 to the bug-free implementation, SFT nudges the correct trajectory up slightly but never
                sees the buggy trajectory directly as an error to suppress. Preference learning (RLHF, DPO) and
                verifiable RL (GRPO) supply that missing negative gradient.
              </p>
            </>
          ),
        },
        {
          id: 'check-sft-lima',
          title: 'Diagnostic Check: Diagnosing SFT vs. Pretraining Bottlenecks',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 13.1.1',
          fragments: 0,
          takeaway:
            'SFT unlocks formatting and instruction adherence over knowledge already present in pretraining; pushing SFT on unknown facts induces hallucinations rather than reliable new knowledge.',
          visual: (
            <CheckQuestion
              scenario="You take an 8B base model and train SFT for 6 epochs on 200,000 synthetically generated QA pairs covering obscure biomedical entities absent from pretraining. Prompt-masking is enabled. Validation perplexity on chat formatting drops cleanly, yet factual hallucination rate on held-out biomedical questions spikes sharply and general coding accuracy drops 4%."
              prompt="Which diagnosis best explains both the hallucination spike and the coding regression?"
              options={[
                {
                  id: 'a',
                  label: 'SFT over-epoched on unknown facts elicits confident guessing while drifting coding weights',
                  detail: 'Correct: under the Superficial Alignment Hypothesis, SFT cannot reliably inject large volumes of ungrounded factual knowledge; forcing the model to imitate confident answers for unknown entities trains it to guess fluently, while 6 epochs erode base capabilities.',
                },
                {
                  id: 'b',
                  label: 'Assistant-only loss masking caused the bug; unmasked user prompts are needed to store facts',
                  detail: 'Prompt masking prevents wasting capacity on user query phrasing; unmasking prompts would not resolve factual memorization or forgetting.',
                },
                {
                  id: 'c',
                  label: 'LIMA proved SFT requires at least 10M preference pairs before behavior or format stabilizes',
                  detail: 'LIMA demonstrated the opposite: 1,000 high-quality curated SFT pairs suffice for style/format elicitation when knowledge is already in the base model.',
                },
                {
                  id: 'd',
                  label: 'Raising the SFT learning rate by 10× and training to 15 epochs will prevent both regressions',
                  detail: 'Higher LR and more epochs worsen catastrophic forgetting and memorization of fabricated completions.',
                },
              ]}
              correctId="a"
              explanation="SFT is an elicitation mechanism, not a reliable factual database update. Training across multiple epochs on facts absent from pretraining forces the model to imitate confident answers without underlying evidence, elevating hallucination rates while eroding unrelated capabilities like coding."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Superficial Alignment Hypothesis predicts this exact production symptom: style and
                format metrics look great (low validation loss on template tokens), while factual reliability collapses.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-13-1-2-rlhf-ppo',
      number: '13.1.2',
      title: 'Bradley–Terry Preferences, KL-Regularized RLHF (PPO) & Goodhart Over-Optimization',
      depth: 'mechanism',
      summary:
        'Pairwise preference modeling via Bradley–Terry, exact analytical derivation of the KL-regularized optimal policy π*_β, the four-model PPO training loop, and Gao et al. reward-overoptimization scaling laws.',
      prerequisites: ['SFT Policy π_ref (13.1.1)', 'Log-Likelihood Gradients & Expectations (Ch 1, 9, 11)'],
      terms: ['Bradley–Terry Model', 'RLHF', 'PPO', 'KL Regularization', 'Goodhart Law', 'Reward Hacking'],
      slides: [
        {
          id: 'bradley-terry-preference-model',
          title: 'Bradley–Terry Pairwise Preferences & Reward Model Training',
          subtitle: 'Stage 1 · Hand-traceable pairwise logits & shift invariance',
          tag: 'Stage 1 · Intuition',
          fragments: 1,
          takeaway:
            'Human annotators are noisy at assigning absolute 1–10 scores, so RLHF trains a reward model r_φ(x,y) via the Bradley–Terry pairwise probability σ(r_φ(x,y_w) − r_φ(x,y_l)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BradleyTerryTraceSvg />
              <Fragment index={1}>
                <MathFormula
                  tex="\mathcal{L}_{\text{RM}}(\phi) = -\mathbb{E}_{(x, y_w, y_l) \sim \mathcal{D}_{\text{pref}}}\!\left[\log \sigma\!\left(r_\phi(x, y_w) - r_\phi(x, y_l)\right)\right]"
                  display
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Architecture-wise, the Reward Model <MathFormula tex="r_\phi(x, y) \in \mathbb{R}" /> is typically
                initialized from the SFT model with its unembedding LM head replaced by a scalar linear projection
                <MathFormula tex="w^\top h_T" /> on the final EOS token representation.
              </p>
              <p>
                Because <MathFormula tex="\sigma(r(y_w) - r(y_l))" /> only depends on score differences, adding any
                prompt-dependent constant <MathFormula tex="c(x)" /> leaves the preference loss completely unchanged.
                Consequently, RLHF practitioners often center or normalize rewards per batch before running PPO.
              </p>
            </>
          ),
          references: [
            {
              label: 'Rank Analysis of Incomplete Block Designs: I. The Method of Paired Comparisons',
              authors: 'Bradley & Terry',
              venue: 'Biometrika',
              year: 1952,
            },
          ],
        },
        {
          id: 'kl-regularized-rlhf-derivation',
          title: 'Exact Closed-Form Solution of the KL-Regularized RLHF Objective',
          subtitle: 'Stage 2 · Variational derivation of the Gibbs optimal policy π*_β',
          tag: 'Stage 2 · Formal Derivation',
          fragments: 0,
          takeaway:
            'Maximizing expected reward minus β·KL(π ‖ π_ref) yields a unique analytical optimum: π*_β(y|x) = (1/Z(x))·π_ref(y|x)·exp(r(x,y)/β), which turns RLHF into an energy-based reweighting.',
          visual: (
            <Derivation
              title="Closed-Form Optimum of KL-Regularized RLHF"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'KL-regularized RLHF objective',
                  tex: '\\max_{\\pi} \\; \\mathbb{E}_{x \\sim \\mathcal{D},\\, y \\sim \\pi(\\cdot\\mid x)}\\!\\left[r(x,y) - \\beta \\log \\frac{\\pi(y\\mid x)}{\\pi_{\\text{ref}}(y\\mid x)}\\right]',
                  note: 'Maximize reward while penalizing reverse-KL divergence from the SFT reference policy π_ref.',
                },
                {
                  label: 'Rewrite as reverse-KL to a Gibbs distribution',
                  tex: '= \\min_{\\pi} \\; \\beta\\,\\mathbb{E}_{x}\\!\\left[\\sum_y \\pi(y\\mid x) \\log \\frac{\\pi(y\\mid x)}{\\frac{1}{Z(x)}\\pi_{\\text{ref}}(y\\mid x)\\exp\\!\\left(\\frac{1}{\\beta}r(x,y)\\right)} - \\log Z(x)\\right]',
                  note: 'Factor out −β and introduce partition function Z(x) = ∑_y π_ref(y|x)·exp(r(x,y)/β), which is independent of π.',
                },
                {
                  label: 'Identify non-negative KL term',
                  tex: '= \\min_{\\pi} \\; \\beta\\,\\mathbb{E}_x\\!\\left[D_{\\text{KL}}\\!\\left(\\pi(\\cdot\\mid x)\\,\\|\\,\\pi^*_\\beta(\\cdot\\mid x)\\right) - \\log Z(x)\\right]',
                  note: 'By Gibbs inequality, D_KL(π ‖ π*_β) ≥ 0 with equality if and only if π = π*_β almost everywhere.',
                },
                {
                  label: 'Unique optimal RLHF policy',
                  tex: '\\pi^*_\\beta(y\\mid x) = \\frac{1}{Z(x)}\\,\\pi_{\\text{ref}}(y\\mid x)\\,\\exp\\!\\left(\\frac{1}{\\beta}r(x,y)\\right), \\qquad Z(x) = \\sum_{y} \\pi_{\\text{ref}}(y\\mid x)\\exp\\!\\left(\\frac{1}{\\beta}r(x,y)\\right)',
                  note: 'This exact bijection between reward r and optimal policy π*_β is the mathematical backbone of DPO!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Pause and admire Step 4: for any reward function <MathFormula tex="r(x, y)" />, the exact global
                maximizer of the KL-regularized RLHF objective is a Boltzmann/Gibbs reweighting of{' '}
                <MathFormula tex="\pi_{\text{ref}}" />. Notice the role of <MathFormula tex="\beta" />: as{' '}
                <MathFormula tex="\beta \to 0" />, <MathFormula tex="\pi^*_\beta" /> concentrates on{' '}
                <MathFormula tex="\arg\max_y r(x, y)" />; as <MathFormula tex="\beta \to \infty" />, it stays at{' '}
                <MathFormula tex="\pi_{\text{ref}}" />.
              </p>
            </>
          ),
        },
        {
          id: 'ppo-four-model-internals',
          title: 'PPO-RLHF Internals: Policy Gradients, GAE, Four-Model Memory & Clipped Surrogate',
          subtitle: 'Stage 3 · Policy-gradient baseline, GAE (Generalized Advantage Estimation) & Actor–Critic loop',
          tag: 'Stage 3 · Internals',
          fragments: 1,
          takeaway:
            'Standard PPO-RLHF keeps four LLM-sized networks resident (Actor, Critic, frozen Reference, frozen Reward), using Generalized Advantage Estimation (GAE) and per-token −β·log(π_θ/π_ref) shaping with clipped policy ratios in [1−ε, 1+ε].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Callout kind="invariant" title="Policy Gradient & GAE (Generalized Advantage Estimation) Warmup">
                <strong>1. Policy Gradient &amp; Baseline:</strong> Optimizing expected return via the score-function identity
                gives <MathFormula tex="\nabla_\theta J(\theta) = \mathbb{E}[\sum_t \nabla_\theta \log \pi_\theta(y_t\mid s_t)\,\hat{A}_t]" />,
                where subtracting a learned state-value baseline <MathFormula tex="V_\psi(s_t)" /> cuts gradient variance without bias.{' '}
                <strong>2. Generalized Advantage Estimation (GAE):</strong> Compute 1-step TD residuals{' '}
                <MathFormula tex="\delta_t = r_t + \gamma V_\psi(s_{t+1}) - V_\psi(s_t)" /> and blend horizons via{' '}
                <MathFormula tex="\hat{A}_t = \sum_{k \ge 0} (\gamma\lambda)^k \delta_{t+k}" /> (trading bias at{' '}
                <MathFormula tex="\lambda = 0" /> against Monte Carlo variance at <MathFormula tex="\lambda = 1" />), then clip{' '}
                <MathFormula tex="\rho_t = \pi_\theta/\pi_{\theta_{\text{old}}}" /> inside <MathFormula tex="[1-\varepsilon, 1+\varepsilon]" />.
              </Callout>
              <SequenceDiagram
                title="One PPO-RLHF Rollout & Optimization Step"
                actors={[
                  { id: 'actor', label: 'Actor π_θ', sublabel: 'trainable (B,T,V)' },
                  { id: 'ref', label: 'Ref π_ref', sublabel: 'frozen SFT' },
                  { id: 'rm', label: 'Reward r_φ', sublabel: 'frozen RM' },
                  { id: 'critic', label: 'Critic V_ψ', sublabel: 'trainable value' },
                ]}
                steps={[
                  {
                    from: 'actor',
                    to: 'ref',
                    label: '1. Sample rollout y ~ π_old(·|x) & score ref logprobs',
                    detail: 'Autoregressive generation yields (B, T) tokens; both π_old and frozen π_ref compute per-token log P(y_t|x,y_<t).',
                    cost: 'Gen bottleneck',
                  },
                  {
                    from: 'actor',
                    to: 'rm',
                    label: '2. Compute sequence outcome reward r_φ(x, y) at EOS',
                    detail: 'Terminal reward is placed on the final token T; all intermediate tokens receive KL penalty −β·(log π_old − log π_ref).',
                    cost: 'r_t shape (B,T)',
                  },
                  {
                    from: 'rm',
                    to: 'critic',
                    label: '3. Compute GAE advantages Â_t via Critic V_ψ(s_t)',
                    detail: 'δ_t = r_t + γ V_ψ(s_{t+1}) − V_ψ(s_t),  Â_t = ∑ (γλ)^l δ_{t+l}. Critic absorbs variance across sequence tokens.',
                    cost: 'GAE O(T)',
                  },
                  {
                    from: 'critic',
                    to: 'actor',
                    label: '4. Update Actor (PPO clip ε=0.2) & Critic (MSE loss)',
                    detail: 'L_CLIP = min(ρ_t Â_t, clip(ρ_t, 1−ε, 1+ε) Â_t) where ρ_t = π_θ(y_t)/π_old(y_t).',
                    kind: 'return',
                    cost: '2× train VRAM',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Why PPO-RLHF Is Operationally Heavy">
                  For a 70B policy, storing FP16 weights + optimizer states for Actor (70B) and Critic (70B), plus
                  weights for frozen Reference (70B) and Reward (70B), multiplies memory footprint and stalls GPUs
                  between autoregressive rollout generation (memory-bandwidth bound) and backward passes (compute bound).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle engineering detail from InstructGPT and OpenRLHF: the KL penalty{' '}
                <MathFormula tex="-\beta(\log \pi_{\theta_{\text{old}}}(y_t\mid\cdot) - \log \pi_{\text{ref}}(y_t\mid\cdot))" />{' '}
                is typically folded directly into the per-token reward <MathFormula tex="r_t" /> at every token{' '}
                <MathFormula tex="t < T" />, while the scalar RM score <MathFormula tex="r_\phi(x, y)" /> is added at{' '}
                <MathFormula tex="t = T" />. This prevents the policy from drifting into gibberish early in a response
                before reaching EOS.
              </p>
            </>
          ),
          references: [
            {
              label: 'Proximal Policy Optimization Algorithms',
              authors: 'Schulman et al.',
              venue: 'arXiv:1707.06347',
              year: 2017,
            },
          ],
        },
        {
          id: 'goodhart-reward-overoptimization',
          title: 'Goodhart’s Law in RLHF: Reward Over-Optimization Scaling Laws',
          subtitle: 'Stage 4 · Proxy vs. Gold divergence under Gao, Schulman & Hilton (2023)',
          tag: 'Stage 4 · Optimization Pathology',
          fragments: 1,
          takeaway:
            'Because a learned reward model r_φ is an imperfect proxy for true human utility R_gold, optimizing RLHF beyond a KL threshold d* drives proxy reward up linearly while gold quality collapses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GoodhartCurveSvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Classic RM Exploit Signatures in Production">
                  (1) <strong>Verbosity hacking:</strong> annotators slightly prefer longer structured lists, so the RM
                  learns <code>length ∝ reward</code> and RL bloats every answer. (2) <strong>Formatting &amp; sycophancy exploits:</strong>{' '}
                  excessive markdown bullets, fake caveats, or flattering agreement with false user premises. (3)
                  <strong>KL-tracker failure:</strong> measuring KL only on the training prompt split misses out-of-distribution drift.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In <em>Scaling Laws for Reward Model Overoptimization</em> (ICML 2023), Gao, Schulman, and Hilton
                trained synthetic gold reward models (up to 3B parameters) to label preferences and measured how proxy
                RMs (3M–3B) behaved under both Best-of-N sampling and PPO RL. They discovered distinct empirical
                functional forms parameterized by <MathFormula tex="d = \sqrt{D_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}})}" />:
                RL (PPO) follows{' '}
                <MathFormula tex="R_{\text{RL}}(d) = d(\alpha_{\text{RL}} - \beta_{\text{RL}}\log d)" />, whereas
                Best-of-N sampling is linear inside the parentheses,{' '}
                <MathFormula tex="R_{\text{BoN}}(d) = d(\alpha_{\text{BoN}} - \beta_{\text{BoN}} d)" />.
              </p>
              <p>
                Crucially, larger proxy RMs shift the Goodhart cliff rightward (higher <MathFormula tex="d^*" />),
                whereas RL reaches large <MathFormula tex="d" /> far faster and with lower KL efficiency than simple
                Best-of-N at small sample budgets—making KL penalties, RM ensembles, and held-out gold evaluation
                mandatory safeguards.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling Laws for Reward Model Overoptimization',
              authors: 'Gao, Schulman & Hilton',
              venue: 'ICML',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-rlhf-ppo-goodhart',
          title: 'Diagnostic Check: Interpreting PPO-RLHF Telemetry Curves',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 13.1.2',
          fragments: 0,
          takeaway:
            'Rising proxy reward paired with skyrocketing KL divergence and degrading human win-rate is the textbook signature of Goodhart reward over-optimization.',
          visual: (
            <CheckQuestion
              scenario="During a PPO-RLHF run with β = 0.005, proxy RM score climbs from +0.2 to +3.8 over 2,000 steps, average response length triples from 180 to 560 tokens, and KL(π_θ ‖ π_ref) reaches 42 nats. On a blind human evaluation set, win-rate against SFT peaked at step 400 (64%) and fell to 41% by step 2,000."
              prompt="Which intervention directly addresses the root mathematical cause of the post-step-400 regression?"
              options={[
                {
                  id: 'a',
                  label: 'Set KL penalty β = 0 so the actor maximizes the proxy reward without trust-region constraints',
                  detail: 'Setting β = 0 eliminates the trust region altogether and accelerates collapse onto RM blind spots.',
                },
                {
                  id: 'b',
                  label: 'Raise β (e.g., 0.05–0.15) or use adaptive KL + length-debiased RM ensemble, stopping before d*',
                  detail: 'Correct: KL = 42 nats means d = √42 ≈ 6.5 is well past the Goodhart peak d*. Strengthening β restores the Gibbs trust region, while RM ensembling and length debiasing reduce proxy exploitation.',
                },
                {
                  id: 'c',
                  label: 'Reset the frozen reference π_ref to the current actor π_θ every 50 steps during PPO training',
                  detail: 'Resetting π_ref to the drifting actor allows unbounded cumulative drift away from the SFT prior.',
                },
                {
                  id: 'd',
                  label: 'Replace Bradley–Terry pairwise loss with unnormalized MSE on scalar RM outputs during PPO',
                  detail: 'The RM is already frozen during PPO; the failure is over-optimizing an imperfect proxy at excessive KL.',
                },
              ]}
              correctId="b"
              explanation="Gao et al. (2023) show that gold utility peaks at a finite KL distance d* = √KL and collapses afterward as the policy exploits proxy imperfections (here, verbosity bias). Raising β, ensembling RMs, debiasing length, and stopping near the gold-eval peak prevents over-optimization."
            />
          ),
          notes: (
            <>
              <p>
                In production RLHF stacks, tracking <code>KL(π_θ ‖ π_ref)</code> alongside response length and held-out
                validation win-rate catches Goodhart divergence immediately—usually within the first few hundred RL steps.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-13-1-3-dpo-variants',
      number: '13.1.3',
      title: 'Direct Preference Optimization (DPO), IPO, SimPO, KTO & Constitutional AI / RLAIF',
      depth: 'internals',
      summary:
        'Exact analytical derivation eliminating the explicit reward model, DPO gradient mechanics, likelihood displacement and offline drift pathologies, modern variants (IPO, SimPO, KTO), and Constitutional AI / RLAIF.',
      prerequisites: ['Closed-form RLHF π*_β (13.1.2)', 'Bradley–Terry Loss (13.1.2)'],
      terms: ['DPO', 'Likelihood Displacement', 'IPO', 'SimPO', 'KTO', 'Constitutional AI', 'RLAIF'],
      slides: [
        {
          id: 'dpo-analytical-derivation',
          title: 'Exact Analytical Derivation of Direct Preference Optimization (DPO)',
          subtitle: 'Stage 2 · Inverting π*_β to eliminate both the Reward Model and RL loop',
          tag: 'Stage 2 · Exact Derivation',
          fragments: 0,
          takeaway:
            'Because π*_β(y|x) ∝ π_ref(y|x)·exp(r(x,y)/β), solving for r(x,y) expresses any reward in terms of the policy itself, and the intractable partition function Z(x) cancels identically in Bradley–Terry differences.',
          visual: (
            <Derivation
              title="Deriving DPO from the KL-Regularized Optimum (Rafailov et al., 2023)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Start from the exact RLHF policy optimum',
                  tex: '\\pi^*_\\beta(y\\mid x) = \\frac{1}{Z(x)}\\,\\pi_{\\text{ref}}(y\\mid x)\\,\\exp\\!\\left(\\frac{1}{\\beta}r(x,y)\\right)',
                  note: 'Proven in 13.1.2: every reward r induces a unique optimal KL-regularized policy π*_β.',
                },
                {
                  label: 'Invert to express r(x, y) via policy log-ratio',
                  tex: 'r(x, y) = \\beta \\log \\frac{\\pi^*_\\beta(y\\mid x)}{\\pi_{\\text{ref}}(y\\mid x)} + \\beta \\log Z(x)',
                  note: 'Take logs on both sides and multiply by β. Note that β·log Z(x) depends ONLY on prompt x, not y!',
                },
                {
                  label: 'Substitute into Bradley–Terry preference probability',
                  tex: 'P^*(y_w \\succ y_l \\mid x) = \\sigma\\!\\Big(\\big(\\beta\\log\\tfrac{\\pi^*_\\beta(y_w\\mid x)}{\\pi_{\\text{ref}}(y_w\\mid x)} + \\cancel{\\beta\\log Z(x)}\\big) - \\big(\\beta\\log\\tfrac{\\pi^*_\\beta(y_l\\mid x)}{\\pi_{\\text{ref}}(y_l\\mid x)} + \\cancel{\\beta\\log Z(x)}\\big)\\Big)',
                  note: 'The intractable partition function Z(x) cancels out identically! Policy π_θ directly parameterizes the reward difference.',
                },
                {
                  label: 'Exact DPO supervised binary cross-entropy loss',
                  tex: '\\mathcal{L}_{\\text{DPO}}(\\pi_\\theta; \\pi_{\\text{ref}}) = -\\mathbb{E}_{(x, y_w, y_l)}\\!\\left[\\log \\sigma\\!\\left(\\beta \\log \\frac{\\pi_\\theta(y_w\\mid x)}{\\pi_{\\text{ref}}(y_w\\mid x)} - \\beta \\log \\frac{\\pi_\\theta(y_l\\mid x)}{\\pi_{\\text{ref}}(y_l\\mid x)}\\right)\\right]',
                  note: 'Zero explicit reward model, zero PPO critic, zero RL rollouts—just two forward passes (π_θ and frozen π_ref) on static pairs!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This cancellation is one of the cleanest algebraic results in modern LLM post-training (Rafailov et al.,
                NeurIPS 2023). Every language model policy <MathFormula tex="\pi_\theta" /> implicitly defines an
                equivalence class of reward functions{' '}
                <MathFormula tex="\hat{r}_\theta(x, y) = \beta \log \frac{\pi_\theta(y\mid x)}{\pi_{\text{ref}}(y\mid x)}" />.
              </p>
              <p>
                Wait—does DPO solve the exact same problem as PPO? Not quite in practice! PPO optimizes over{' '}
                <em>on-policy</em> samples <MathFormula tex="y \sim \pi_\theta" />, whereas vanilla DPO optimizes over{' '}
                <em>offline</em> pre-collected pairs <MathFormula tex="(y_w, y_l)" />, creating subtle distribution
                differences we examine next.
              </p>
            </>
          ),
          references: [
            {
              label: 'Direct Preference Optimization: Your Language Model is Secretly a Reward Model',
              authors: 'Rafailov et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
          ],
        },
        {
          id: 'dpo-gradient-anatomy',
          title: 'DPO Gradient Anatomy & Implementation Details',
          subtitle: 'Stage 3 · Adaptive margin weighting σ(r̂_θ(y_l) − r̂_θ(y_w)) & PyTorch trace',
          tag: 'Stage 3 · Mechanism',
          fragments: 1,
          takeaway:
            'The DPO gradient weights each pair by σ(r̂_l − r̂_w), focusing updates on pairs where the implicit reward model currently ranks the rejected answer above the chosen one.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MathFormula
                tex="\nabla_\theta \mathcal{L}_{\text{DPO}} = -\beta\,\mathbb{E}_{(x,y_w,y_l)}\!\Big[\underbrace{\sigma\!\big(\hat{r}_\theta(x, y_l) - \hat{r}_\theta(x, y_w)\big)}_{\text{adaptive difficulty weight } \in (0, 1)}\cdot\big(\nabla_\theta \log \pi_\theta(y_w\mid x) - \nabla_\theta \log \pi_\theta(y_l\mid x)\big)\Big]"
                display
              />
              <Fragment index={1}>
                <CodeWalkthrough
                  title="Production DPO & Conservative DPO (cDPO) Loss"
                  filename="dpo_loss.py"
                  language="python"
                  code={DPO_LOSS_CODE}
                  steps={[
                    {
                      title: 'Compute sequence log-prob differences',
                      lines: [4, 5],
                      explanation: 'Sum token log-probabilities over assistant response tokens ONLY (never include prompt tokens).',
                      tag: 'Log-Ratio',
                    },
                    {
                      title: 'Scale by KL temperature β',
                      lines: [8],
                      explanation: 'Smaller β (0.05–0.1) allows larger policy divergence from π_ref; larger β (0.2–0.5) acts as stronger regularization.',
                      tag: 'Beta',
                    },
                    {
                      title: 'Apply label-smoothed cDPO loss',
                      lines: [11, 12, 13, 14],
                      explanation: 'Real preference datasets have 15–25% label noise; label smoothing ε ∈ [0.05, 0.1] prevents pushing logits to ±∞.',
                      tag: 'cDPO',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why the adaptive weight <MathFormula tex="\sigma(\hat{r}_\theta(y_l) - \hat{r}_\theta(y_w))" /> is
                essential: naive unlikelihood training (<MathFormula tex="-\nabla \log \pi(y_w) + \nabla \log \pi(y_l)" />{' '}
                without the sigmoid weight) pushes <MathFormula tex="\log \pi(y_l)" /> down without bound even after{' '}
                <MathFormula tex="y_l" /> is already far below <MathFormula tex="y_w" />, causing rapid language
                degeneration.
              </p>
            </>
          ),
        },
        {
          id: 'dpo-pathologies-likelihood-displacement',
          title: 'DPO Pathologies: Likelihood Displacement, Margin Overfitting & Offline Drift',
          subtitle: 'Stage 4 · Why both log π(y_w) and log π(y_l) can fall simultaneously',
          tag: 'Stage 4 · Deep Trade-Offs',
          fragments: 1,
          takeaway:
            'Because DPO only constrains the difference Δr̂ = r̂(y_w) − r̂(y_l), gradient interference between shared prefix tokens can drive BOTH log π(y_w) and log π(y_l) downward, leaking probability mass to unmodeled OOD responses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LikelihoodDisplacementSvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Three Failure Modes of Naive Offline DPO">
                  (1) <strong>Likelihood displacement:</strong> even though <MathFormula tex="\Delta \hat{r}" /> rises,
                  absolute <MathFormula tex="\log \pi_\theta(y_w)" /> drops below <MathFormula tex="\log \pi_{\text{ref}}(y_w)" />{' '}
                  (diagnosed by monitoring <code>reward_w &lt; 0</code>!). (2) <strong>Deterministic preference overfitting:</strong>{' '}
                  if <MathFormula tex="P(y_w \succ y_l) = 1" />, minimizing <MathFormula tex="-\log\sigma(\beta\Delta\hat{r})" />{' '}
                  drives <MathFormula tex="\Delta\hat{r} \to +\infty" />, ignoring the KL constraint! (3) <strong>Off-policy OOD drift:</strong>{' '}
                  fixed pairs cannot penalize new bad responses generated by <MathFormula tex="\pi_\theta" /> itself—motivating{' '}
                  <em>Iterative / Online DPO</em>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Always log <code>reward_w = β·(log π_θ(y_w) − log π_ref(y_w))</code> and <code>reward_l</code> separately
                rather than only their difference. Healthy DPO keeps <code>reward_w &ge; 0</code> (or gently positive)
                and <code>reward_l &lt; 0</code>; if both turn sharply negative, your policy is bleeding probability mass
                into unrelated tokens—add an SFT NLL term (<MathFormula tex="\lambda_{\text{NLL}}(-\log \pi_\theta(y_w\mid x))" />)
                or switch to IPO/online rollouts.
              </p>
            </>
          ),
        },
        {
          id: 'ipo-simpo-kto-constitutional-ai',
          title: '2024–2025 Objective Zoo: IPO, SimPO, KTO & Constitutional AI / RLAIF',
          subtitle: 'Stage 5 · Fixing DPO pathologies & scaling feedback beyond human labels',
          tag: 'Stage 5 · SOTA Methods',
          fragments: 2,
          takeaway:
            'IPO bounds the target margin to prevent deterministic overfitting, SimPO eliminates π_ref via length-normalized log-probs, KTO learns from unpaired binary feedback, and Constitutional AI replaces human red-teaming with principle-guided RLAIF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MathFormula
                tex="\begin{aligned} \mathcal{L}_{\text{IPO}} &= \mathbb{E}\!\left[\left(\log\frac{\pi_\theta(y_w)\pi_{\text{ref}}(y_l)}{\pi_\theta(y_l)\pi_{\text{ref}}(y_w)} - \frac{1}{2\beta}\right)^2\right] \quad\text{(Azar et al., AISTATS 2024)} \\ \mathcal{L}_{\text{SimPO}} &= -\mathbb{E}\!\left[\log\sigma\!\left(\frac{\beta}{|y_w|}\log\pi_\theta(y_w\mid x) - \frac{\beta}{|y_l|}\log\pi_\theta(y_l\mid x) - \gamma\right)\right] \quad\text{(Meng et al., NeurIPS 2024)} \end{aligned}"
                display
              />
              <Fragment index={1}>
                <Callout kind="research" title="KTO (ICML 2024) & Constitutional AI / RLAIF (Bai et al., 2022)">
                  <strong>KTO (Ethayarajh et al., 2024):</strong> Models human utility via Kahneman–Tversky prospect
                  theory (<MathFormula tex="\lambda_L > \lambda_W" /> loss aversion relative to a KL baseline{' '}
                  <MathFormula tex="z_0" />), allowing training on abundant <em>unpaired</em> thumbs-up/thumbs-down logs!{' '}
                  <strong>Constitutional AI (CAI):</strong> (1) Supervised phase: model critiques and revises its own
                  harmful drafts against an explicit written constitution; (2) RL phase (RLAIF): an AI evaluator picks
                  between response pairs using constitutional principles to train a preference RM, cutting human safety labeling.
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Why SimPO Normalizes by 1/|y|">
                  Sequence sum <MathFormula tex="\sum_{t=1}^{|y|} \log\pi_\theta(y_t)" /> shrinks linearly with length
                  <MathFormula tex="|y|" />, creating a length–probability mismatch at inference (beam/greedy decoding
                  depends on average per-token log-prob). Dividing by <MathFormula tex="|y|" /> aligns training reward
                  with generation likelihood and drops <MathFormula tex="\pi_{\text{ref}}" /> memory altogether.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Each variant targets a specific mathematical flaw in vanilla DPO:
              </p>
              <ul>
                <li><strong>IPO:</strong> Replaces the unbounded <MathFormula tex="-\log\sigma(\cdot)" /> with squared regression onto finite margin <MathFormula tex="1/(2\beta)" />, guaranteeing a finite KL divergence even when preferences are 100% deterministic.</li>
                <li><strong>SimPO:</strong> Removes the frozen <MathFormula tex="\pi_{\text{ref}}" /> forward pass (saving ~30–50% memory/compute) and normalizes by response length <MathFormula tex="|y|" /> plus target margin <MathFormula tex="\gamma" />.</li>
                <li><strong>KTO:</strong> Works directly from unpaired binary labels (<code>good=1</code> / <code>bad=0</code>), ideal for real product telemetry where paired comparisons are unavailable.</li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A General Theoretical Paradigm to Understand Learning from Human Preferences (IPO)',
              authors: 'Azar et al.',
              venue: 'AISTATS',
              year: 2024,
            },
            {
              label: 'SimPO: Simple Preference Optimization with a Reference-Free Reward',
              authors: 'Meng, Xia & Chen',
              venue: 'NeurIPS',
              year: 2024,
            },
            {
              label: 'KTO: Model Alignment as Prospect Theoretic Optimization',
              authors: 'Ethayarajh et al.',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'Constitutional AI: Harmlessness from AI Feedback',
              authors: 'Bai et al.',
              venue: 'arXiv:2212.08073',
              year: 2022,
            },
          ],
        },
        {
          id: 'alignment-objectives-comparison-trace',
          title: 'Side-by-Side Architecture & Memory Matrix: PPO vs. DPO vs. IPO vs. SimPO vs. KTO',
          subtitle: 'Stage 3–5 synthesis · Trade-offs across VRAM, data structure & on-policy support',
          tag: 'Comparison Matrix',
          fragments: 0,
          takeaway:
            'Preference-optimization losses trade PPO’s 4-model on-policy loop for 1–2 model supervised efficiency; choosing among them depends on whether you have online rollouts, paired comparisons, or unpaired logs.',
          visual: (
            <StateTrace
              title="Alignment Objective Trade-Off Matrix"
              columns={['Objective', 'Spec / Data / Memory', 'Strength & Failure Watchout']}
              steps={[
                {
                  label: 'PPO-RLHF',
                  status: 'normal',
                  summary: '4 models (Actor, Critic, Ref, RM); on-policy rollouts; explicit KL shaping.',
                  state: {
                    'Data Format': 'Prompts + trained Bradley–Terry RM',
                    'Active Models in VRAM': '4 models (2 trainable, 2 frozen)',
                    'Primary Strength': 'True on-policy exploration catches actor-generated errors',
                    'Primary Failure Mode': 'Goodhart RM hacking, critic instability, complex systems orchestration',
                  },
                },
                {
                  label: 'DPO / cDPO',
                  status: 'normal',
                  summary: '2 models (Policy + frozen Ref); offline or iterative pairs (y_w, y_l).',
                  state: {
                    'Data Format': 'Paired preferences (y_w ≻ y_l)',
                    'Active Models in VRAM': '2 models (1 trainable, 1 frozen)',
                    'Primary Strength': 'Simple supervised BCE loss, stable optimization',
                    'Primary Failure Mode': 'Likelihood displacement & deterministic margin overfitting',
                  },
                },
                {
                  label: 'IPO',
                  status: 'ok',
                  summary: '2 models; bounded squared margin (Δr̂ − 1/2β)² prevents infinite logit drift.',
                  state: {
                    'Data Format': 'Paired preferences (y_w ≻ y_l)',
                    'Active Models in VRAM': '2 models (1 trainable, 1 frozen)',
                    'Primary Strength': 'Strictly bounded KL even on deterministic preferences',
                    'Primary Failure Mode': 'Requires tuning target margin 1/(2β) per dataset',
                  },
                },
                {
                  label: 'SimPO',
                  status: 'ok',
                  summary: '1 model (no π_ref!); length-normalized average log-prob + margin γ.',
                  state: {
                    'Data Format': 'Paired preferences (y_w ≻ y_l)',
                    'Active Models in VRAM': '1 trainable model only (zero ref forward pass)',
                    'Primary Strength': 'Matches inference length-normalized likelihood; minimal VRAM',
                    'Primary Failure Mode': 'Needs careful LR/margin γ to prevent drifting far from SFT',
                  },
                },
                {
                  label: 'KTO',
                  status: 'ok',
                  summary: '2 models; unpaired binary thumbs-up/down with prospect loss aversion.',
                  state: {
                    'Data Format': 'Unpaired binary feedback (y, desirable ∈ {0,1})',
                    'Active Models in VRAM': '2 models (Policy + frozen Ref)',
                    'Primary Strength': 'Works directly on production user logs without pairwise labeling',
                    'Primary Failure Mode': 'Requires batch KL baseline estimation z₀',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how modern open post-training recipes (e.g., Llama-3 instruct, TÜLU 3) often combine SFT with
                on-policy / iterative DPO (sampling fresh pairs from the current checkpoint and scoring with an RM or
                verifier), capturing much of PPO&apos;s on-policy benefit without maintaining a Value Critic—until
                reasoning RL arrives in Topic 13.2 with GRPO!
              </p>
            </>
          ),
        },
        {
          id: 'check-dpo-variants',
          title: 'Diagnostic Check: Fixing DPO Likelihood Displacement & Selecting Variants',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 13.1.3',
          fragments: 0,
          takeaway:
            'When both log π(y_w) and log π(y_l) drop under DPO, adding an SFT NLL anchor or switching to bounded/on-policy objectives halts probability leakage.',
          visual: (
            <CheckQuestion
              scenario="You run offline DPO (β = 0.05) on a 7B coding model using pairs where y_w and y_l share identical boilerplate imports and differ only in a 4-line bug fix. By step 400, margin r̂_w − r̂_l reaches +4.2, yet both reward_w and reward_l have become negative (−1.8 and −6.0), and pass@1 coding drops."
              prompt="What happened mathematically, and which change most directly fixes it?"
              options={[
                {
                  id: 'a',
                  label: 'The partition function Z(x) failed to cancel in PyTorch and must be estimated over the vocab',
                  detail: 'Z(x) cancels identically in the log-ratio difference and never needs explicit estimation.',
                },
                {
                  id: 'b',
                  label: 'DPO lacks a learned Value Critic V_ψ to center token-level advantages across shared prefixes',
                  detail: 'DPO is critic-free by design; adding a critic turns it into PPO rather than explaining the negative log-prob drift.',
                },
                {
                  id: 'c',
                  label: 'Likelihood displacement pulled shared tokens down; add an SFT NLL anchor or IPO and raise β',
                  detail: 'Correct: shared prefix tokens cause negative gradients on y_l to depress y_w too while still widening Δr̂. Adding an NLL term −λ·log π(y_w|x), bounding margin (IPO), or using online pairs stops OOD mass leakage.',
                },
                {
                  id: 'd',
                  label: 'Set label_smoothing = 0.5 in cDPO so chosen and rejected completions receive equal gradients',
                  detail: 'Setting ε = 0.5 zeroes out the preference signal completely: 0.5·(−log σ(z)) + 0.5·(−log σ(−z)) is symmetric.',
                },
              ]}
              correctId="c"
              explanation="DPO optimizes only the relative difference Δr̂ = β·log(π(y_w)/π_ref(y_w)) − β·log(π(y_l)/π_ref(y_l)). When y_w and y_l share most tokens, pushing y_l down often depresses y_w as well (both implicit rewards negative), shifting probability onto unmodeled tokens. Anchoring with an SFT NLL loss on y_w, bounding the margin via IPO, or generating on-policy pairs resolves this displacement."
            />
          ),
          notes: (
            <>
              <p>
                This concludes Topic 13.1. Next, Topic 13.2 shifts from subjective human preferences to verifiable
                reasoning RL (GRPO/RLVR), the mathematical limits of factual hallucinations, and staff-level
                post-training forensics.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
