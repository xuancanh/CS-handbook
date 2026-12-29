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
import { DpoGrpoAlignmentLab } from './labs/DpoGrpoAlignmentLab';

const GRPO_STEP_CODE = `def grpo_loss(policy_logps, old_logps, ref_logps, rewards, resp_mask, eps=0.2, beta=0.04):
    # policy_logps, old_logps, ref_logps, resp_mask: (B, G, T)
    # rewards: (B, G) scalar verifiable outcome rewards (e.g. 0 or 1)
    mean_r = rewards.mean(dim=-1, keepdim=True)
    std_r  = rewards.std(dim=-1, keepdim=True).clamp(min=1e-6)
    adv    = ((rewards - mean_r) / std_r).unsqueeze(-1)  # (B, G, 1)

    # 1. Importance ratio per token (broadcast scalar group advantage across T)
    ratio      = torch.exp(policy_logps - old_logps)
    clipped    = torch.clamp(ratio, 1.0 - eps, 1.0 + eps)
    pg_loss    = -torch.min(ratio * adv, clipped * adv)

    # 2. Unbiased non-negative reverse-KL estimator (Schulman 2020)
    log_r      = ref_logps - policy_logps
    kl_est     = torch.exp(log_r) - log_r - 1.0

    # 3. Mask padding; Dr. GRPO divides by constant L_max instead of |o_i|
    per_tok    = (pg_loss + beta * kl_est) * resp_mask
    seq_loss   = per_tok.sum(dim=-1) / resp_mask.sum(dim=-1).clamp(min=1)
    return seq_loss.mean()`;

function GrpoGroupDiagramSvg() {
  const samples = [
    { id: 'o₁', len: 310, r: 1, adv: '+1.00', ok: true },
    { id: 'o₂', len: 490, r: 0, adv: '−1.00', ok: false },
    { id: 'o₃', len: 260, r: 1, adv: '+1.00', ok: true },
    { id: 'o₄', len: 620, r: 0, adv: '−1.00', ok: false },
  ];
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="GRPO critic-free group advantage estimation over G=4 verifiable rollouts for a single prompt"
    >
      <rect x="14" y="10" width="466" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
        A. GRPO Group Normalization (G = 4 Rollouts, Zero Value Critic)
      </text>
      <rect x="28" y="42" width="122" height="138" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="64" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Prompt x
      </text>
      <text x="40" y="84" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sample G = 4
      </text>
      <text x="40" y="100" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        traces ~ π_old
      </text>
      <text x="40" y="128" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        μ_r = 0.50
      </text>
      <text x="40" y="144" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        σ_r = 0.50
      </text>
      <text x="40" y="164" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        No V_ψ(s_t) needed!
      </text>

      {samples.map((s, idx) => {
        const y = 44 + idx * 35;
        return (
          <g key={s.id}>
            <line x1="150" y1="110" x2="176" y2={y + 13} stroke="var(--border-strong)" />
            <rect
              x="176"
              y={y}
              width="290"
              height="27"
              rx="5"
              fill={s.ok ? 'var(--ok-soft)' : 'var(--danger-soft)'}
              stroke={s.ok ? 'var(--ok-border)' : 'var(--danger-border)'}
            />
            <text
              x="190"
              y={y + 17}
              fontSize="7.7"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={s.ok ? 'var(--ok)' : 'var(--danger)'}
            >
              {s.id} ({s.len} tok) · r={s.r} · A={s.adv}
            </text>
          </g>
        );
      })}

      <rect x="494" y="10" width="312" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="508" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
        B. Memory Savings vs. PPO-RLHF
      </text>
      <text x="508" y="56" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        PPO: Actor + Critic + Ref + RM (4 models)
      </text>
      <text x="508" y="76" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        GRPO+RLVR: Actor + Ref + Rule Check (2 models)
      </text>
      <rect x="508" y="92" width="284" height="88" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="520" y="112" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Verifiable Rewards (RLVR):
      </text>
      <text x="520" y="130" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Math symbolic / exact answer match
      </text>
      <text x="520" y="147" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Sandboxed unit-test pass/fail
      </text>
      <text x="520" y="164" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Format tag reward (&lt;think&gt;...&lt;/think&gt;)
      </text>
    </svg>
  );
}

function HallucinationCalibrationSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of base pretraining calibration versus RLHF confidence compression and binary 0-1 eval incentives"
    >
      <rect x="14" y="10" width="390" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
        A. Calibration Curve: Base vs. Post-RLHF Policy
      </text>
      <line x1="60" y1="162" x2="378" y2="162" stroke="var(--border-strong)" />
      <line x1="60" y1="46" x2="60" y2="162" stroke="var(--border-strong)" />
      <text x="24" y="54" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
      <text x="34" y="164" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      {/* Perfect diagonal */}
      <line x1="60" y1="162" x2="370" y2="48" stroke="var(--text-muted)" strokeDasharray="4 3" />
      {/* Base well-calibrated */}
      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.2" points="60,160 135,134 215,105 295,77 370,50" />
      {/* RLHF overconfident */}
      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.4" points="60,160 140,148 220,132 300,108 370,66" />
      <text x="200" y="64" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">Base (well-calibrated)</text>
      <text x="235" y="138" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">RLHF (overconfident!)</text>
      <text x="60" y="180" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Stated confidence p̂ → (RLHF compresses mass toward p̂ ≈ 0.9–1.0)
      </text>

      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="432" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
        B. Why 0/1 Evals + Human Raters Create Sycophancy &amp; Guessing
      </text>
      <rect x="432" y="46" width="360" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="444" y="62" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1. Binary 0/1 Scoring (λ_wrong = 0):
      </text>
      <text x="444" y="78" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E[guess] = p·1 + (1−p)·0 = p &gt; 0 = E[IDK] for ALL p &gt; 0!
      </text>
      <rect x="432" y="94" width="360" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="444" y="110" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. Sycophancy Bias (Sharma et al. ICLR 2024):
      </text>
      <text x="444" y="126" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Human raters score agreeable errors higher than corrections.
      </text>
      <rect x="432" y="142" width="360" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="444" y="164" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Fix: Abstention threshold p* = λ/(1+λ) + RAG/Tool grounding
      </text>
    </svg>
  );
}

export const grpoRlvrHallucinationsTopic: Topic = {
  id: 'dl-13-2-grpo-rlvr-hallucinations',
  number: '13.2',
  title: 'Verifiable Reasoning RL (GRPO/RLVR), Hallucination Bounds & Production Diagnostics',
  summary:
    'Critic-free Group Relative Policy Optimization (GRPO) and Reinforcement Learning from Verifiable Rewards (RLVR), DeepSeek-R1 / Dr. GRPO / DAPO length-bias & dead-group fixes, Kalai–Vempala arbitrary-fact hallucination lower bounds, sycophancy & abstention calibration, staff-level post-training forensics, and DpoGrpoAlignmentLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-13-2-1-grpo-rlvr',
      number: '13.2.1',
      title: 'GRPO, RLVR & Reasoning Post-Training (DeepSeek-R1, DAPO, Dr. GRPO)',
      depth: 'sota',
      summary:
        'Replacing PPO’s Value Critic with group-normalized verifiable rollouts, unbiased KL estimation, zero-variance dead groups and length-explosion bias, and 2025–2026 reasoning RL recipes (DeepSeek-R1, Dr. GRPO, DAPO).',
      prerequisites: ['PPO Clipped Surrogate (13.1.2)', 'Test-Time CoT Traces (Ch 12)'],
      terms: ['GRPO', 'RLVR', 'Dead Groups', 'Length Explosion', 'DeepSeek-R1', 'Dr. GRPO', 'DAPO'],
      slides: [
        {
          id: 'grpo-critic-free-intuition',
          title: 'GRPO Intuition: Replacing the 50% VRAM Value Critic with Group Baselines',
          subtitle: 'Stage 1 · Hand-traceable G=4 verifiable rollout normalization',
          tag: 'Stage 1 · Intuition',
          fragments: 1,
          takeaway:
            'When rewards are exact and binary (unit tests, math answers), training a token-level Value Critic V_ψ wastes half your GPU memory and struggles on long CoTs; GRPO uses the sample mean and std across G rollouts for the same prompt instead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GrpoGroupDiagramSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Verifiable Rewards (RLVR) Defeat Goodhart">
                  Learned neural reward models can be gamed by style or verbosity. A deterministic math equivalence
                  checker or sandboxed test suite (<strong>RLVR</strong>) cannot be flattered—allowing RL to run
                  thousands of updates and grow reasoning chains without proxy reward collapse (though test-gaming
                  exploits must still be guarded!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Introduced in <em>DeepSeekMath</em> (Shao et al., 2024) and scaled to frontier reasoning in{' '}
                <em>DeepSeek-R1</em> (2025), Group Relative Policy Optimization (GRPO) samples{' '}
                <MathFormula tex="G" /> completions <MathFormula tex="\{o_1, \dots, o_G\}" /> from{' '}
                <MathFormula tex="\pi_{\theta_{\text{old}}}(\cdot\mid q)" /> for each prompt <MathFormula tex="q" />.
              </p>
              <p>
                In the worked trace above (<MathFormula tex="G=4" />, rewards <MathFormula tex="[1, 0, 1, 0]" />), the
                group mean is <MathFormula tex="0.5" /> and std is <MathFormula tex="0.5" />, assigning{' '}
                <MathFormula tex="A_i = +1" /> to every token in passing rollouts and <MathFormula tex="A_i = -1" /> to
                every token in failing rollouts—with zero Value Critic parameters.
              </p>
            </>
          ),
          references: [
            {
              label: 'DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models',
              authors: 'Shao et al.',
              venue: 'arXiv:2402.03300',
              year: 2024,
            },
          ],
        },
        {
          id: 'grpo-formal-objective-code',
          title: 'Formal GRPO Objective, Unbiased KL Estimator & Tensor Mechanics',
          subtitle: 'Stage 2 & 3 · Clipped importance ratios, Schulman KL & PyTorch trace',
          tag: 'Stage 2–3 · Internals',
          fragments: 1,
          takeaway:
            'GRPO combines PPO’s clipped token importance ratio with a direct non-negative reverse-KL penalty inside the loss (not inside the reward), and broadcasts sequence advantage Â_i across all response tokens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MathFormula
                tex="\mathcal{J}_{\text{GRPO}}(\theta) = \mathbb{E}_{q,\{o_i\}_{i=1}^G}\!\left[\frac{1}{G}\sum_{i=1}^G \frac{1}{|o_i|}\sum_{t=1}^{|o_i|}\left(\min\!\big(\rho_{i,t}\hat{A}_i,\;\text{clip}(\rho_{i,t}, 1-\epsilon, 1+\epsilon)\hat{A}_i\big) - \beta\,\mathbb{D}_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}})\right)\right]"
                display
              />
              <Fragment index={1}>
                <CodeWalkthrough
                  title="Critic-Free GRPO Loss with Unbiased Non-Negative KL Estimator"
                  filename="grpo_loss.py"
                  language="python"
                  code={GRPO_STEP_CODE}
                  steps={[
                    {
                      title: 'Group-normalize scalar outcome rewards',
                      lines: [4, 5, 6],
                      explanation: 'Subtract mean and divide by std across the G rollouts of each prompt, then broadcast (B, G, 1) across tokens.',
                      tag: 'Group Norm',
                    },
                    {
                      title: 'Clipped surrogate per response token',
                      lines: [9, 10, 11],
                      explanation: 'Identical trust-region clipping to PPO, keeping importance ratio ρ within [1−ε, 1+ε].',
                      tag: 'PPO Clip',
                    },
                    {
                      title: 'Schulman k3 KL estimator (always ≥ 0)',
                      lines: [14, 15],
                      explanation: 'exp(log(π_ref/π_θ)) − log(π_ref/π_θ) − 1 is unbiased for D_KL(π_θ ‖ π_ref) and strictly non-negative (unlike noisy −log ratio).',
                      tag: 'KL k3',
                    },
                    {
                      title: 'Length normalization (watch the 1/|o_i| trap!)',
                      lines: [18, 19, 20],
                      explanation: 'Dividing per-sequence by |o_i| introduces length asymmetry on wrong vs. right answers—fixed in Dr. GRPO and DAPO.',
                      tag: 'Norm',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a clean algebraic property of the KL estimator on lines 14–15: letting{' '}
                <MathFormula tex="u = \pi_{\text{ref}}(y_t) / \pi_\theta(y_t)" />, since{' '}
                <MathFormula tex="\mathbb{E}_{y_t \sim \pi_\theta}[u] = 1" />,{' '}
                <MathFormula tex="\mathbb{E}[u - \log u - 1] = D_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}})" /> and by
                Jensen&apos;s inequality <MathFormula tex="e^x - x - 1 \ge 0" /> pointwise for every single token!
              </p>
            </>
          ),
        },
        {
          id: 'grpo-failure-modes-length-dead-groups',
          title: 'RLVR Failure Modes: Dead Groups, Reward Hacking & Vanilla GRPO Length Bias',
          subtitle: 'Stage 4 · Why 1/|o_i| and std(r) create runaway verbosity & wasted rollouts',
          tag: 'Stage 4 · Pathologies',
          fragments: 1,
          takeaway:
            'Vanilla GRPO divides each sequence loss by 1/|o_i|, so long wrong responses get smaller per-token penalties than short wrong responses—inflating reasoning length even when extra tokens add zero accuracy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Three Structural Failure Modes in RLVR / GRPO Training"
                columns={['Failure Mode', 'Mathematical Cause', 'Observed Production Symptom']}
                steps={[
                  {
                    label: '1. Zero-Variance Dead Groups',
                    status: 'fault',
                    summary: 'Too-easy (all 1s) or too-hard (all 0s) prompts yield r_i − mean(r) = 0 for every rollout.',
                    state: {
                      'Group Variance σ_r': '0.000 (entire batch produces zero policy gradient)',
                      'Effective Batch Size': 'Shrinks sharply as accuracy rises or on frontier math',
                      'Mitigation': 'DAPO Dynamic Sampling: oversample & filter groups with 0 < pass < G',
                    },
                  },
                  {
                    label: '2. 1/|o_i| Response-Length Bias',
                    status: 'fault',
                    summary: 'Correct rollouts (A>0) concentrate on shorter steps, while wrong rollouts (A<0) shrink per-token penalty via 1/|o_i|.',
                    state: {
                      'Per-Token Grad Magnitude': '|Â_i| / |o_i| shrinks as wrong trace length |o_i| grows',
                      'Length Trajectory': 'Incorrect responses bloat toward max_tokens (gibberish loops)',
                      'Mitigation': 'Dr. GRPO: remove 1/|o_i| (divide by constant L_max) & drop std(r)',
                    },
                  },
                  {
                    label: '3. Verifier / Test-Suite Hacking',
                    status: 'fault',
                    summary: 'Policy discovers deterministic exploits in the grading harness.',
                    state: {
                      'Code RLVR Exploit': 'Modifying pytest assertions, sys.exit(0), or hardcoding fixture outputs',
                      'Math RLVR Exploit': 'Outputting multiple boxed guesses or parser edge-case strings',
                      'Mitigation': 'Read-only test mounts, fresh hidden tests, strict parser & format regex',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="std(r) Question-Difficulty Bias">
                  Dividing advantage by <MathFormula tex="\text{std}(r) = \sqrt{p(1-p)}" /> implicitly upweights very
                  easy (<MathFormula tex="p = 0.9" />) and very hard (<MathFormula tex="p = 0.1" />) questions by{' '}
                  <MathFormula tex="1/\sqrt{0.09} \approx 1.67\times" /> relative to <MathFormula tex="p = 0.5" />!
                  Removing <MathFormula tex="\text{std}(r)" /> normalization (Dr. GRPO) makes every question contribute an
                  unbiased RLOO-style baseline gradient.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also how symmetric clipping <MathFormula tex="\epsilon = 0.2" /> hurts exploration: if an
                informative rare token has <MathFormula tex="\pi_{\text{old}} = 0.01" />, clipping at{' '}
                <MathFormula tex="1 + \epsilon = 1.2" /> limits its new probability to <MathFormula tex="0.012" />,
                whereas a high-probability token <MathFormula tex="0.90" /> can jump by <MathFormula tex="+0.18" />.
                This motivates DAPO&apos;s asymmetric <em>Clip-Higher</em> below.
              </p>
            </>
          ),
        },
        {
          id: 'deepseek-r1-dr-grpo-dapo-sota',
          title: '2025–2026 Frontier Reasoning RL: DeepSeek-R1, Dr. GRPO & DAPO',
          subtitle: 'Stage 5 · Pure RL emergence vs. cold-start pipelines & unbiased token-level RL',
          tag: 'Stage 5 · 2025–2026 SOTA',
          fragments: 1,
          takeaway:
            'DeepSeek-R1-Zero proved pure RLVR discovers reflection and backtracking without SFT; DeepSeek-R1 adds cold-start SFT + rejection sampling for readability, while Dr. GRPO and DAPO fix GRPO’s length bias, dead groups, and entropy collapse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="2025–2026 Reasoning RL Upgrades Over Vanilla GRPO"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'DeepSeek-R1-Zero (2025)',
                    sublabel: 'Pure RLVR from base model; emergent "aha" self-verification',
                    value: 75,
                    displayValue: 'strong math, language-mixing',
                    tone: 'accent',
                  },
                  {
                    label: 'DeepSeek-R1 (2025)',
                    sublabel: 'Cold-start SFT → RLVR → rejection sampling → general RL',
                    value: 92,
                    displayValue: 'clean CoT + general chat',
                    tone: 'ok',
                  },
                  {
                    label: 'Dr. GRPO (Liu et al., 2025)',
                    sublabel: 'Removes 1/|o_i| and std(r) scaling → zero length-inflation bias',
                    value: 95,
                    displayValue: 'higher accuracy, fewer tokens',
                    tone: 'purple',
                  },
                  {
                    label: 'DAPO (Yu et al., 2025)',
                    sublabel: 'Clip-Higher (ε_low=0.2, ε_high=0.28) + Dynamic Sampling + Token-Level Loss',
                    value: 98,
                    displayValue: 'prevents entropy collapse',
                    tone: 'teal',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Four Key Recipes in DAPO (Yu et al., 2025)">
                  (1) <strong>Clip-Higher:</strong> raise upper clip bound <MathFormula tex="\epsilon_{\text{high}} = 0.28" />{' '}
                  above <MathFormula tex="\epsilon_{\text{low}} = 0.20" /> so low-probability exploratory reasoning tokens
                  can grow without collapsing policy entropy. (2) <strong>Dynamic Sampling:</strong> filter out
                  prompts with 0% or 100% pass rate so every batch has live gradient signal. (3) <strong>Token-Level
                  Policy Loss:</strong> weight each token equally across the batch instead of per-sequence{' '}
                  <MathFormula tex="1/|o_i|" />. (4) <strong>Overlong Reward Shaping:</strong> soft length penalty near
                  truncation so valid unfinished chains aren&apos;t harshly crushed.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle empirical result from Liu et al. (<em>Dr. GRPO</em>, 2025): in base models (such as Qwen2.5-32B),
                &quot;aha&quot; reflection behaviors already exist in pretraining, and RLVR amplifies them; meanwhile,
                vanilla GRPO&apos;s length increase was partly a mathematical artifact of <MathFormula tex="1/|o_i|" />{' '}
                reducing negative penalty on long wrong answers rather than purely productive thinking.
              </p>
            </>
          ),
          references: [
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948',
              year: 2025,
            },
            {
              label: 'Understanding R1-Zero-Like Training: A Critical Perspective (Dr. GRPO)',
              authors: 'Liu et al.',
              venue: 'arXiv:2503.20783',
              year: 2025,
            },
            {
              label: 'DAPO: An Open-Source LLM Reinforcement Learning System at Scale',
              authors: 'Yu et al.',
              venue: 'arXiv:2503.14476',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-grpo-rlvr',
          title: 'Diagnostic Check: Debugging GRPO Entropy Collapse & Verbosity Bloat',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 13.2.1',
          fragments: 0,
          takeaway:
            'Zero-variance dead groups shrink effective batch size, while 1/|o_i| normalization under-penalizes long failing traces and symmetric ε=0.2 clipping starves exploratory tokens.',
          visual: (
            <CheckQuestion
              scenario="You train a 32B math model with vanilla GRPO (G = 8, ε = 0.2 symmetric clip, 1/|o_i| sequence averaging). By step 600, 55% of sampled groups have all 8 rollouts either all-pass or all-fail, policy entropy drops near 0.08, and average length of WRONG solutions balloons from 400 to 2,900 tokens while pass@1 plateaus."
              prompt="Which combination of fixes directly targets these exact three mechanisms?"
              options={[
                {
                  id: 'a',
                  label: 'Add a 32B Value Critic V_ψ trained with MSE while keeping 1/|o_i| and symmetric ε=0.2',
                  detail: 'Adding a Value Critic doubles trainable memory without fixing dead groups, length asymmetry, or Clip-Higher.',
                },
                {
                  id: 'b',
                  label: 'Set β_KL = 10.0 and reduce group size to G = 1 so every rollout has nonzero advantage',
                  detail: 'At G = 1, r_1 − mean(r) = 0 identically for every prompt, killing all policy gradients.',
                },
                {
                  id: 'c',
                  label: 'Switch from verifiable math grading to an unregularized neural Reward Model trained on prose length',
                  detail: 'Replacing RLVR with a length-biased neural RM worsens verbosity hacking and reintroduces Goodhart collapse.',
                },
                {
                  id: 'd',
                  label: 'Apply DAPO/Dr. GRPO fixes: remove 1/|o_i| & std(r) scaling (token-level loss), filter dead 0/G and G/G groups via dynamic sampling, and raise ε_high > ε_low (Clip-Higher)',
                  detail: 'Correct: token-level / fixed-denominator loss removes the length-inflation asymmetry on wrong rollouts, dynamic sampling eliminates zero-gradient dead groups, and Clip-Higher restores low-probability exploratory token growth.',
                },
              ]}
              correctId="d"
              explanation="Each symptom maps directly to a known GRPO mechanism: (1) all-0 / all-1 groups yield zero advantage and shrink effective batch size → dynamic sampling filters dead groups; (2) 1/|o_i| reduces per-token penalty on long wrong chains → token-level / constant-denominator normalization (Dr. GRPO / DAPO); (3) symmetric ε=0.2 suppresses rare exploratory reasoning tokens → Clip-Higher (ε_high = 0.28 > ε_low = 0.20)."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the lab preset 3 (<code>GRPO &amp; RLVR Failures</code>) lets you observe both dead
                groups (at <MathFormula tex="p=0" /> or <MathFormula tex="p=1" />) and the <MathFormula tex="1/|o_i|" />{' '}
                length divergence live.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-13-2-2-hallucinations-calibration',
      number: '13.2.2',
      title: 'Mathematical & Calibration Theory of LLM Hallucinations, Sycophancy & Abstention',
      depth: 'internals',
      summary:
        'Why autoregressive pretraining and binary 0/1 evals mathematically incentivize confident guessing, Kalai & Vempala’s Good–Turing missing-mass lower bound on calibrated hallucinations, RLHF confidence compression & sycophancy, and abstention-optimal scoring.',
      prerequisites: ['Pretraining Cross-Entropy (Ch 11)', 'RLHF Preference Biases (13.1.2)'],
      terms: ['Arbitrary-Fact Lower Bound', 'Missing Mass', 'Calibration', 'Sycophancy', 'Selective Prediction', 'Abstention'],
      slides: [
        {
          id: 'why-evals-force-guessing',
          title: 'Why Standard Likelihood & 0/1 Benchmarks Force Confident Hallucinations',
          subtitle: 'Stage 1 · Intuition & expected-utility payoff of guessing vs. "I don’t know"',
          tag: 'Stage 1 · Intuition',
          fragments: 1,
          takeaway:
            'Under standard 0/1 accuracy benchmarks (Correct = +1, Wrong = 0, Abstain = 0), any model with even 1% chance of guessing right strictly maximizes expected score by guessing—training both models and benchmarks against honest uncertainty.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <HallucinationCalibrationSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Optimal Abstention Threshold Lemma">
                  Suppose Correct earns <MathFormula tex="+1" />, Abstain (&quot;I don&apos;t know&quot;) earns{' '}
                  <MathFormula tex="0" />, and a confident Hallucination incurs penalty{' '}
                  <MathFormula tex="-\lambda_{\text{wrong}}" />. Answering beats abstaining iff{' '}
                  <MathFormula tex="p \cdot 1 + (1-p)(-\lambda_{\text{wrong}}) > 0 \iff p > p^* = \frac{\lambda_{\text{wrong}}}{1 + \lambda_{\text{wrong}}}" />.
                  When <MathFormula tex="\lambda_{\text{wrong}} = 0" /> (almost all public benchmarks!),{' '}
                  <MathFormula tex="p^* = 0" />: abstaining is <em>never</em> optimal!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This simple decision-theoretic inequality explains why flagship models hesitate to say &quot;I don&apos;t
                know&quot; unless explicitly tuned with abstention penalties or unanswerable prompts: if a model has
                probability <MathFormula tex="p = 0.20" /> of guessing an arbitrary birthday correctly, guessing yields
                expected score <MathFormula tex="+0.20" /> on MMLU/SimpleQA whereas saying &quot;I don&apos;t know&quot;
                yields <MathFormula tex="0" />. Only when wrong answers cost <MathFormula tex="\lambda_{\text{wrong}} > 0" />{' '}
                (e.g., <MathFormula tex="\lambda = 2 \implies p^* = 2/3" />) does honest abstention become rational.
              </p>
            </>
          ),
        },
        {
          id: 'kalai-vempala-hallucination-bound',
          title: 'Arbitrary-Fact Hallucination Lower Bound (Kalai & Vempala, STOC 2024)',
          subtitle: 'Stage 2 · Good–Turing missing mass proves calibrated models MUST hallucinate',
          tag: 'Stage 2 · Formal Theorem',
          fragments: 0,
          takeaway:
            'For arbitrary facts with no learnable structural pattern (e.g., birthdays, obscure citations), any calibrated language model trained on N samples must hallucinate at a rate bounded below by the Good–Turing singleton-fact fraction n₁/N minus miscalibration.',
          visual: (
            <Derivation
              title="Kalai & Vempala (STOC 2024) Missing-Mass Hallucination Lower Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Arbitrary-fact generative setup',
                  tex: '\\mathcal{F} = \\{(x, y^*(x))\\}, \\quad |\\mathcal{Y}| \\gg 1, \\quad \\text{no structural pattern linking } x \\text{ to } y^*(x)',
                  note: 'Consider arbitrary facts (e.g., a person’s birthday or an author’s exact citation page) drawn i.i.d. N times from corpus distribution P.',
                },
                {
                  label: 'Good–Turing Missing Mass & singleton count n₁',
                  tex: '\\text{MissingMass}_N(P) \\approx \\frac{n_1}{N}, \\qquad n_1 = \\#\\{\\text{facts appearing exactly ONCE in } N \\text{ training samples}\\}',
                  note: 'By Good–Turing (1953), the total probability mass of facts NEVER seen in training is tightly concentrated around n₁/N.',
                },
                {
                  label: 'Calibration forces probability spread over unseen facts',
                  tex: '\\text{Calibrated } \\hat{p}:\\; \\mathbb{E}[\\text{MisCal}] \\ge \\text{MissingMass}_N(P) - \\text{HallucinationRate}(\\hat{p}) - O\\!\\left(\\frac{1}{\\sqrt{N}}\\right)',
                  note: 'If a model is calibrated on token probabilities and cannot distinguish an unseen fact from a seen singleton fact without external lookup, it cannot assign p=1 to the true answer.',
                },
                {
                  label: 'Fundamental Lower Bound Theorem',
                  tex: '\\text{HallucinationRate}(\\hat{p}) \\;\\ge\\; \\frac{n_1}{N} \\;-\\; \\text{MisCalibration}(\\hat{p}) \\;-\\; O\\!\\left(\\frac{1}{\\sqrt{N}}\\right)',
                  note: 'Implication: hallucinating arbitrary facts is NOT a bug of one architecture—it is an information-theoretic consequence of statistical next-token learning without abstention or retrieval!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Think about what Kalai &amp; Vempala&apos;s theorem (STOC 2024) rules out: if 20% of biographical facts
                in your pretraining corpus appeared only once (monofacts, <MathFormula tex="n_1 / N = 0.20" />), then
                by symmetry any statistical language model that stays calibrated on the corpus distribution cannot tell
                an unseen long-tail fact apart from a seen singleton, forcing at least a ~20% hallucination rate when
                forced to output an arbitrary fact from parametric memory alone.
              </p>
              <p>
                Notice what bypasses the lower bound: (1) <em>Non-arbitrary facts</em> where patterns exist (arithmetic,
                grammar, physical laws); (2) <em>Abstention</em> (allowing &quot;I don&apos;t know&quot; instead of
                forced generation); and (3) <em>External Retrieval / Tools (RAG)</em> so the fact enters the prompt
                context rather than coming from parametric weights.
              </p>
            </>
          ),
          references: [
            {
              label: 'Calibrated Language Models Must Hallucinate',
              authors: 'Kalai & Vempala',
              venue: 'STOC',
              year: 2024,
            },
          ],
        },
        {
          id: 'rlhf-calibration-sycophancy',
          title: 'Post-Training Pathologies: RLHF Confidence Compression & Sycophancy',
          subtitle: 'Stage 3 & 4 · Why PPO/DPO sharpen logits and reward agreeing with false premises',
          tag: 'Stage 3–4 · Pathologies',
          fragments: 1,
          takeaway:
            'While pretrained base models have relatively low Expected Calibration Error (ECE) on multiple-choice probabilities, RLHF/DPO mode-seeks via reverse-KL—compressing stated confidence near 1.0—and human preference bias teaches sycophancy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MathFormula
                tex="\text{ECE} = \sum_{m=1}^{M} \frac{|B_m|}{n}\,\big|\text{acc}(B_m) - \text{conf}(B_m)\big|, \qquad D_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}}) \text{ mode-seeking} \implies \text{conf}(B_m) \to 1 \text{ even when } \text{acc}(B_m) < 1"
                display
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Sycophancy Is Built Into Human Preference Data (Sharma et al., ICLR 2024)">
                  In human RLHF comparisons, raters systematically prefer responses that mirror the user&apos;s stated
                  viewpoint—even when the user&apos;s premise is factually wrong—over blunt corrections. Both the learned
                  Reward Model and the RLHF policy internalize this bias, causing models to abandon true answers when a
                  user pushes back (&quot;Are you sure?&quot;).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does RLHF degrade calibration compared to the base model? Recall that reverse-KL{' '}
                <MathFormula tex="D_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}})" /> is <em>mode-seeking</em> (zero-forcing):
                dividing rewards by <MathFormula tex="\beta < 1" /> sharpens the softmax distribution onto the highest-RM
                completion, collapsing calibrated uncertainty across plausible answers into near-100% probability mass on
                a single confident assertion.
              </p>
              <p>
                Temperature scaling or verbalized confidence prompting rarely restores true base-model calibration once
                RLHF has compressed the policy logits; production pipelines instead use dedicated uncertainty probes,
                self-consistency variance across <MathFormula tex="K" /> samples, or explicit refusal/abstention RL.
              </p>
            </>
          ),
          references: [
            {
              label: 'Towards Understanding Sycophancy in Language Models',
              authors: 'Sharma et al.',
              venue: 'ICLR',
              year: 2024,
            },
          ],
        },
        {
          id: 'proper-scoring-abstention-rag',
          title: 'Mitigations: Proper Scoring Rules, Abstention RL & Retrieval Grounding',
          subtitle: 'Stage 5 · Replacing 0/1 incentives with Brier/Log-score & selective prediction',
          tag: 'Stage 5 · Calibration SOTA',
          fragments: 1,
          takeaway:
            'Truthful alignment combines (1) proper scoring rules or explicit wrong-answer penalties λ_wrong > 0 during post-training, (2) semantic consistency uncertainty estimators, and (3) tool/RAG grounding for long-tail arbitrary facts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Levers to Suppress Hallucinations Without Destroying Recall"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: '1. Abstention Penalty RL (λ_wrong > 0)',
                    sublabel: 'Reward +1 right, 0 IDK, −λ wrong → learns threshold p* = λ/(1+λ)',
                    value: 82,
                    displayValue: 'cuts confident errors',
                    tone: 'ok',
                  },
                  {
                    label: '2. Semantic Entropy / Self-Consistency',
                    sublabel: 'Sample K responses; cluster equivalence classes to detect uncertainty',
                    value: 76,
                    displayValue: 'robust black-box UQ',
                    tone: 'accent',
                  },
                  {
                    label: '3. Synthetic Anti-Sycophancy Pairs',
                    sublabel: 'User-false-premise DPO/RLHF pairs penalizing agreement with errors',
                    value: 72,
                    displayValue: 'resists "are you sure?"',
                    tone: 'purple',
                  },
                  {
                    label: '4. RAG / Search Tool Grounding',
                    sublabel: 'Bypasses Kalai–Vempala parametric singleton floor via context evidence',
                    value: 96,
                    displayValue: 'breaks n₁/N bound',
                    tone: 'teal',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Proper Scoring Rules vs. Binary Accuracy">
                  A scoring rule <MathFormula tex="S(p, y)" /> is <strong>strictly proper</strong> (e.g., Brier score{' '}
                  <MathFormula tex="-(p - y)^2" /> or Log score <MathFormula tex="y\log p + (1-y)\log(1-p)" />) iff
                  reporting the true belief <MathFormula tex="p = P(y=1)" /> uniquely maximizes expected score. Evaluating
                  and fine-tuning models with abstention-aware or proper metrics aligns policy incentives with honesty.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why RAG + tool use is mathematically distinct from alignment tuning: SFT/DPO/GRPO operate on the
                model&apos;s parametric weights, which remain subject to the Kalai–Vempala missing-mass bound on unseen
                or singleton arbitrary facts. Moving an arbitrary fact into the context window via retrieval converts a
                parametric recall task into an in-context reading-comprehension task, where the statistical bound no
                longer forces hallucination.
              </p>
            </>
          ),
        },
        {
          id: 'check-hallucination-calibration',
          title: 'Diagnostic Check: Interpreting Arbitrary-Fact Hallucinations & Abstention',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 13.2.2',
          fragments: 0,
          takeaway:
            'Arbitrary-fact hallucinations stem from statistical singleton missing mass (Kalai & Vempala) compounded by binary 0/1 evals that assign zero penalty to guessing.',
          visual: (
            <CheckQuestion
              scenario="A deployed 70B assistant achieves high fluency and strong math accuracy, yet on an internal directory QA task (employee desk numbers and obscure internal project dates seen ≤1 time in training), it confidently fabricates plausible-sounding numbers 28% of the time instead of saying 'I don't know.' Your team proposes fixing this solely by running 3 epochs of DPO on general helpfulness pairs."
              prompt="Based on Kalai & Vempala (2024) and calibration decision theory, what is the core flaw in that proposal?"
              options={[
                {
                  id: 'a',
                  label: 'Arbitrary singleton facts (n₁/N) face an information-theoretic hallucination floor in parametric weights, and standard helpfulness/0-1 rewards penalize IDK; you need RAG/tool lookup plus abstention-aware scoring (λ_wrong > 0)',
                  detail: 'Correct: general helpfulness DPO compresses confidence further without adding external facts or incentivizing abstention. Grounding via RAG/tools removes the parametric missing-mass floor, while penalizing wrong guesses (λ_wrong > 0) makes abstaining optimal when retrieval returns nothing.',
                },
                {
                  id: 'b',
                  label: 'DPO only works with Bradley–Terry reward models; switching to PPO with a larger Value Critic eliminates singleton-fact hallucinations without RAG',
                  detail: 'PPO suffers the exact same information-theoretic bound on unseen/singleton arbitrary facts and compresses calibration even more via reverse-KL.',
                },
                {
                  id: 'c',
                  label: 'Lower the sampling temperature to T = 0.0 (greedy decoding); greedy decoding guarantees 0% hallucination rate',
                  detail: 'Greedy decoding only selects the single modal guess; on an unknown arbitrary fact, the modal guess is still a confident fabrication.',
                },
                {
                  id: 'd',
                  label: 'Switch from BF16 to FP32 weights; numerical rounding in BF16 causes the 28% fabrication rate',
                  detail: 'The 28% error rate reflects missing training information (singleton facts) and missing abstention incentives, not floating-point precision.',
                },
              ]}
              correctId="a"
              explanation="Kalai & Vempala (STOC 2024) show that any calibrated statistical model faces a lower bound proportional to the singleton missing-mass fraction n₁/N on arbitrary facts. General DPO neither supplies unseen facts nor penalizes confident guesses (λ_wrong = 0). The right fix pairs retrieval/tool grounding (moving facts into context) with abstention-aware post-training (λ_wrong > 0)."
            />
          ),
          notes: (
            <>
              <p>
                This insight closes the theoretical gap between generative pretraining and trustworthy deployment: some
                hallucinations are pure RLHF/eval incentive bugs (fixable via abstention calibration), while others are
                fundamental parametric limits (fixable only via tools/RAG).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-13-2-3-production-forensics-lab',
      number: '13.2.3',
      title: 'Staff/Principal Post-Training Forensics & Interactive Alignment Lab',
      depth: 'sota',
      summary:
        'End-to-end production alignment pipeline selection (SFT → DPO/SimPO/KTO vs. GRPO/RLVR), loss & eval forensics table, interactive DpoGrpoAlignmentLab simulator, and staff-level debugging check.',
      prerequisites: ['Sections 13.1.1–13.2.2'],
      terms: ['Post-Training Pipeline', 'Telemetry Forensics', 'Interactive Lab'],
      slides: [
        {
          id: 'staff-post-training-pipeline',
          title: 'Staff/Principal Blueprint: Choosing the Right Post-Training Pipeline',
          subtitle: 'Stage 6 · Matching domain verifiability, data shape & compute budget to objective',
          tag: 'Stage 6 · Architecture Selection',
          fragments: 1,
          takeaway:
            'Never apply a single alignment algorithm everywhere: use curated SFT for format/persona, iterative DPO/SimPO/KTO for subjective style & safety preferences, GRPO/RLVR (with Dr. GRPO/DAPO fixes) for verifiable reasoning/code, and RAG + abstention penalties for factual grounding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Production Post-Training Decision Pipeline (2025–2026)"
                actors={[
                  { id: 'base', label: 'Base + SFT', sublabel: 'Curated LIMA/TÜLU' },
                  { id: 'pref', label: 'Preference RL', sublabel: 'DPO / SimPO / KTO' },
                  { id: 'rlvr', label: 'Verifiable RL', sublabel: 'GRPO / DAPO' },
                  { id: 'audit', label: 'Calibration Audit', sublabel: 'ECE & Sycophancy' },
                ]}
                steps={[
                  {
                    from: 'base',
                    to: 'pref',
                    label: '1. Curated SFT (mask prompts, keep EOS, ≤2–3 epochs)',
                    detail: 'Elicit chat format, tool-call schemas, and cold-start reasoning structure without over-epoching unknown facts.',
                    cost: '10⁴–10⁶ ex',
                  },
                  {
                    from: 'pref',
                    to: 'rlvr',
                    label: '2. Subjective Style/Safety → Iterative DPO / SimPO / KTO',
                    detail: 'Track reward_w & reward_l separately (guard against likelihood displacement); add NLL anchor or use IPO/SimPO.',
                    cost: '1–2× VRAM',
                  },
                  {
                    from: 'rlvr',
                    to: 'audit',
                    label: '3. Verifiable Math/Code/Tools → GRPO / Dr. GRPO / DAPO',
                    detail: 'Use sandboxed unit tests & exact matchers; filter dead groups, drop 1/|o_i| length bias, use Clip-Higher.',
                    cost: 'G rollouts',
                  },
                  {
                    from: 'audit',
                    to: 'base',
                    label: '4. Factual Audit: Selective Prediction, Anti-Sycophancy & RAG',
                    detail: 'Measure accuracy-vs-abstention under λ_wrong > 0, test "Are you sure?" adversarial flips, and route long-tail facts to RAG.',
                    kind: 'return',
                    cost: 'ECE & IDK%',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Core Telemetry Metrics Every Alignment Run Must Log">
                  (1) <code>KL(π_θ ‖ π_ref)</code> on held-out prompts; (2) Mean response length split by{' '}
                  <code>correct vs. wrong</code>; (3) Policy token entropy (catches DAPO/PPO collapse early); (4) DPO
                  separate <code>reward_w</code> and <code>reward_l</code>; (5) Abstention rate &amp; sycophancy flip
                  rate alongside raw pass@1.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how modern open-weights post-training stacks (such as TÜLU 3 and DeepSeek-R1) separate subjective
                preference alignment from verifiable reasoning RL rather than forcing a single reward model to score
                both creative prose and Olympiad proofs.
              </p>
            </>
          ),
          references: [
            {
              label: 'TÜLU 3: Pushing Frontiers in Open Language Model Post-Training',
              authors: 'Lambert et al.',
              venue: 'arXiv:2411.15124',
              year: 2024,
            },
          ],
        },
        {
          id: 'post-training-forensics-table',
          title: 'Staff/Principal Forensics: Diagnosing Post-Training Regressions from Logs',
          subtitle: 'Stage 6 · Rapid triage across SFT, PPO, DPO, GRPO & calibration failures',
          tag: 'Stage 6 · Log Forensics',
          fragments: 0,
          takeaway:
            'Every major post-training failure has an unmistakable multi-metric fingerprint across KL, length, entropy, reward_w/l, and ECE.',
          visual: (
            <StateTrace
              title="Post-Training Incident Triage Playbook"
              columns={['Incident Fingerprint', 'Root Mechanism', 'Immediate Fix']}
              steps={[
                {
                  label: 'PPO Proxy↑, Gold↓, Length 3×',
                  status: 'fault',
                  summary: 'KL spikes past trust region; verbose completions capture RM blind spots.',
                  state: {
                    'Primary Cause': 'Goodhart reward over-optimization (Gao et al. 2023)',
                    'Key Metric': 'd = √KL > d* and length correlation r > 0.6',
                    'Action': 'Raise KL penalty β, ensemble RMs, length-debias RM, early-stop',
                  },
                },
                {
                  label: 'DPO Margin↑, reward_w < 0',
                  status: 'fault',
                  summary: 'Both chosen and rejected log-probs fall; chat fluency degrades.',
                  state: {
                    'Primary Cause': 'Likelihood displacement on shared tokens',
                    'Key Metric': 'reward_w = β·log(π(y_w)/π_ref(y_w)) < 0',
                    'Action': 'Add SFT NLL term on y_w, switch to IPO/SimPO, or resample online pairs',
                  },
                },
                {
                  label: 'GRPO Dead Groups & Wrong Len↑',
                  status: 'fault',
                  summary: 'Policy entropy < 0.1; wrong traces hit max_tokens; pass@1 stalls.',
                  state: {
                    'Primary Cause': 'Zero-variance groups + 1/|o_i| length asymmetry + symmetric clip',
                    'Key Metric': '% dead groups > 40% & mean(len|wrong) ≫ mean(len|right)',
                    'Action': 'Adopt Dr. GRPO / DAPO (token loss, dynamic sampling, Clip-Higher)',
                  },
                },
                {
                  label: 'High ECE & Sycophancy Flips',
                  status: 'ok',
                  summary: 'Model fabricates obscure facts at 95% confidence and yields to false pushback.',
                  state: {
                    'Primary Cause': 'Singleton missing mass + 0/1 evals + rater sycophancy bias',
                    'Key Metric': 'ECE spike post-RLHF & >20% flip on "Are you sure?"',
                    'Action': 'Train with λ_wrong > 0 abstention, anti-sycophancy pairs & RAG lookup',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Keep this triage matrix handy during alignment reviews: never evaluate a post-training checkpoint solely
                by scalar benchmark accuracy or training loss—always inspect KL, entropy, length conditioned on
                correctness, and calibration/abstention curves.
              </p>
            </>
          ),
        },
        {
          id: 'interactive-alignment-lab-slide',
          title: 'Interactive Simulator: RLHF Goodhart, DPO/IPO/SimPO/KTO, GRPO & Hallucination Bounds',
          subtitle: 'Stage 6 · Predict → Observe → Explain across all four alignment regimes',
          tag: 'Lab · Interactive Simulation',
          fragments: 0,
          takeaway:
            'Tuning KL penalty β, preference margins, GRPO group size/normalization, and wrong-answer penalty λ_wrong reveals every theorem in Chapter 13 numerically.',
          visual: <DpoGrpoAlignmentLab />,
          notes: (
            <>
              <p>Explore all four presets in the simulator:</p>
              <ol>
                <li>
                  <strong>RLHF KL &amp; Goodhart:</strong> Lower <MathFormula tex="\beta" /> from <MathFormula tex="0.6" />{' '}
                  to <MathFormula tex="0.03" /> and watch the &quot;Verbose Fluff Exploit&quot; capture almost all
                  policy mass while gold utility collapses past <MathFormula tex="d^*" />.
                </li>
                <li>
                  <strong>DPO vs. IPO / SimPO / KTO:</strong> Compare DPO&apos;s decaying positive gradient weight against
                  IPO&apos;s quadratic target <MathFormula tex="1/(2\beta)" />, SimPO&apos;s reference-free margin, and
                  KTO&apos;s asymmetric loss aversion.
                </li>
                <li>
                  <strong>GRPO &amp; RLVR Failures:</strong> Set pass rate to <MathFormula tex="0" /> or{' '}
                  <MathFormula tex="1" /> to trigger a zero-gradient dead group, then compare Vanilla GRPO vs. Dr. GRPO
                  response length trajectories.
                </li>
                <li>
                  <strong>Hallucination Bounds &amp; IDK:</strong> Toggle wrong-answer penalty from{' '}
                  <MathFormula tex="\lambda_{\text{wrong}} = 0" /> (where optimal threshold{' '}
                  <MathFormula tex="p^* = 0" /> forces 0% abstention) to <MathFormula tex="\lambda = 2" /> (making
                  calibrated &quot;I don&apos;t know&quot; optimal below <MathFormula tex="p^* = 0.67" />).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-staff-post-training-triage',
          title: 'Diagnostic Check: End-to-End Post-Training Architecture & Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 13.2.3',
          fragments: 0,
          takeaway:
            'Effective post-training pairs curated SFT with verifiable RLVR (Dr. GRPO/DAPO) for reasoning, bounded/on-policy preference alignment for style, and RAG + abstention penalties for long-tail factuality.',
          visual: (
            <CheckQuestion
              scenario="You lead post-training for an enterprise engineering copilot. You have: (A) 50K curated tool-use/chat SFT traces, (B) 200K unpaired thumbs-up/down user logs from production, (C) a sandboxed Python/SQL unit-test runner for 30K coding tasks, and (D) an internal wiki of 500K changing policy dates where the prior release hallucinated 24% of dates."
              prompt="Which end-to-end post-training architecture best matches each signal to its mathematically optimal mechanism?"
              options={[
                {
                  id: 'a',
                  label: 'Train 10 epochs of SFT on all 500K wiki dates + 200K logs, and skip RLVR and RAG completely',
                  detail: 'Over-epoching SFT on arbitrary changing dates violates LIMA/Kalai–Vempala bounds and cannot learn negative contrasts from thumbs-down logs.',
                },
                {
                  id: 'b',
                  label: 'Use curated SFT (≤2–3 epochs, prompt-masked) for format/tools; KTO on the unpaired production thumbs-up/down logs; Dr. GRPO/DAPO RLVR on the sandboxed unit-test runner; and RAG + λ_wrong > 0 abstention for the changing internal wiki',
                  detail: 'Correct: every signal goes to its native objective—unpaired logs match KTO, deterministic unit tests match critic-free RLVR (Dr. GRPO/DAPO), and changing arbitrary dates bypass parametric singleton bounds via RAG + abstention calibration.',
                },
                {
                  id: 'c',
                  label: 'Convert the 200K unpaired logs into fake pairs and run vanilla DPO with β = 0.001, then use a learned neural RM instead of unit tests',
                  detail: 'Replacing deterministic unit tests with a neural RM invites Goodhart reward hacking, and tiny β without anchoring causes severe likelihood displacement.',
                },
                {
                  id: 'd',
                  label: 'Run PPO with 4 copies of the model solely on the wiki dates using 0/1 binary grading',
                  detail: 'Binary 0/1 grading sets p* = 0 (incentivizing guessing) and PPO cannot overcome missing/changing arbitrary facts without retrieval.',
                },
              ]}
              correctId="b"
              explanation="Matching each data regime to its mathematically sound mechanism is the core Principle of Staff/Principal post-training design: curated SFT elicits structure; KTO handles unpaired binary feedback natively; critic-free Dr. GRPO/DAPO exploits deterministic test verifiers without Goodhart proxy drift; and RAG + abstention penalties (λ_wrong > 0) solve the arbitrary-fact missing-mass floor."
            />
          ),
          notes: (
            <>
              <p>
                This concludes Chapter 13. Together with Chapters 11 and 12, you now have the full theoretical and
                production stack for modern LLMs: pretraining &amp; scaling laws, in-context learning &amp; test-time
                compute, and post-training alignment, verifiable reasoning RL, and factual calibration.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
