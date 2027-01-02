import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { RlhfGrpoAlignmentLab } from './labs/RlhfGrpoAlignmentLab';

function BaseModelCompleterSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison showing a pre-trained base LLM completing a question with more exam questions versus a post-trained assistant directly answering the user"
    >
      <defs>
        <marker id="ch9ArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ch9ArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Shared Input Prompt */}
      <rect x="16" y="72" width="186" height="82" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="109" y="94" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        USER PROMPT (INPUT)
      </text>
      <text x="109" y="116" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;What is the capital
      </text>
      <text x="109" y="132" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        of France?&quot;
      </text>

      {/* Top Branch: Pre-Trained Base LLM */}
      <path d="M 202 96 L 258 58" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#ch9ArrowDanger)" />
      <rect x="266" y="12" width="538" height="96" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="282" y="32" fontSize="10" fontWeight="700" fill="var(--danger)">
        Pre-Trained Base Model — Optimizes P(xₜ | x&lt;ₜ) over Web Documents
      </text>
      <rect x="282" y="42" width="506" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="294" y="62" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;What is the capital of Germany?
      </text>
      <text x="294" y="80" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        What is the capital of Spain?  What is the capital of Italy?...&quot;
      </text>
      <text x="776" y="80" textAnchor="end" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Continues quiz sheet!
      </text>

      {/* Bottom Branch: Post-Trained Assistant */}
      <path d="M 202 130 L 258 168" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ch9ArrowOk)" />
      <rect x="266" y="120" width="538" height="96" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="282" y="140" fontSize="10" fontWeight="700" fill="var(--ok)">
        Post-Trained Assistant — Conditioned on Dialogue &amp; Intent
      </text>
      <rect x="282" y="150" width="506" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="294" y="170" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;|assistant|&gt; The capital of France is Paris. &lt;|eot|&gt;
      </text>
      <text x="294" y="189" fontSize="8.8" fill="var(--ok)">
        Knows when to answer directly, follow constraints, and emit Stop (&lt;|eot|&gt;)!
      </text>
    </svg>
  );
}

function ThreeStageLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three-stage modern LLM training lifecycle from Pre-Training to Supervised Fine-Tuning to Preference and RL Post-Training"
    >
      <defs>
        <marker id="lifeArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Post-Training Bracket */}
      <rect x="290" y="6" width="516" height="24" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="548" y="22" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        POST-TRAINING (Alignment, Instruction Following &amp; Reasoning Capability)
      </text>

      {/* Stage 1: Pre-Training */}
      <rect x="14" y="40" width="246" height="174" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="137" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Stage 1: Pre-Training
      </text>
      <text x="137" y="79" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10T–15T tokens · Weeks · 10K+ GPUs
      </text>
      <rect x="28" y="92" width="218" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="137" y="110" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Next-Token Cross-Entropy
      </text>
      <text x="137" y="126" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Raw web, code, books, math
      </text>
      <text x="137" y="158" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Output: Base Model
      </text>
      <text x="137" y="175" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Vast world knowledge &amp; syntax,
      </text>
      <text x="137" y="190" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        but unpredictable document completer
      </text>

      <line x1="260" y1="127" x2="286" y2="127" stroke="var(--text-muted)" strokeWidth="2.2" markerEnd="url(#lifeArrow)" />

      {/* Stage 2: SFT */}
      <rect x="290" y="40" width="246" height="174" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="413" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Stage 2: SFT (Imitation)
      </text>
      <text x="413" y="79" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10K–1M dialogues · Hours · 8–64 GPUs
      </text>
      <rect x="304" y="92" width="218" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="413" y="110" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Assistant-Only Cross-Entropy
      </text>
      <text x="413" y="126" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Curated (prompt, gold response) pairs
      </text>
      <text x="413" y="158" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Output: Instruct / SFT Model
      </text>
      <text x="413" y="175" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Follows chat templates &amp; tone,
      </text>
      <text x="413" y="190" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        capped by human demonstration quality
      </text>

      <line x1="536" y1="127" x2="562" y2="127" stroke="var(--text-muted)" strokeWidth="2.2" markerEnd="url(#lifeArrow)" />

      {/* Stage 3: Preference / RL */}
      <rect x="566" y="40" width="240" height="174" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="686" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Stage 3: Preference / RL
      </text>
      <text x="686" y="79" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PPO · DPO · GRPO (RLVR)
      </text>
      <rect x="580" y="92" width="212" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="686" y="110" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Maximize Reward / Verifier
      </text>
      <text x="686" y="126" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Preferences (y_w ≻ y_l) or unit tests
      </text>
      <text x="686" y="158" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Output: Aligned / Reasoning LLM
      </text>
      <text x="686" y="175" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Refuses harm, calibrates tone,
      </text>
      <text x="686" y="190" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        &amp; self-verifies multi-step logic
      </text>
    </svg>
  );
}

function SftLossMaskingSvg() {
  const tokens: { text: string; role: 'sys' | 'user' | 'asst'; masked: boolean; x: number; w: number }[] = [
    { text: '<|user|>', role: 'sys', masked: true, x: 18, w: 72 },
    { text: 'Reverse', role: 'user', masked: true, x: 96, w: 68 },
    { text: '"abc"', role: 'user', masked: true, x: 170, w: 58 },
    { text: 'in', role: 'user', masked: true, x: 234, w: 36 },
    { text: 'Py.', role: 'user', masked: true, x: 276, w: 46 },
    { text: '<|asst|>', role: 'sys', masked: true, x: 328, w: 72 },
    { text: 's', role: 'asst', masked: false, x: 406, w: 42 },
    { text: '[::-1]', role: 'asst', masked: false, x: 454, w: 68 },
    { text: 'returns', role: 'asst', masked: false, x: 528, w: 74 },
    { text: '"cba"', role: 'asst', masked: false, x: 608, w: 62 },
    { text: '<|eot|>', role: 'asst', masked: false, x: 676, w: 74 },
  ];

  return (
    <svg
      viewBox="0 0 770 156"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="SFT chat template token sequence showing prompt tokens masked with label -100 and cross-entropy loss computed exclusively on assistant response tokens"
    >
      <text x="18" y="18" fontSize="9.4" fontWeight="700" fill="var(--text-muted)">
        INPUT TOKENS (Chat Template Serialization)
      </text>
      <text x="18" y="84" fontSize="9.4" fontWeight="700" fill="var(--text-muted)">
        PYTORCH CROSS-ENTROPY TARGETS (labels tensor)
      </text>

      {tokens.map((tok) => {
        const bg =
          tok.role === 'sys'
            ? 'var(--purple-soft)'
            : tok.role === 'user'
            ? 'var(--bg-subtle)'
            : 'var(--ok-soft)';
        const bd =
          tok.role === 'sys'
            ? 'var(--purple-border)'
            : tok.role === 'user'
            ? 'var(--border-strong)'
            : 'var(--ok)';
        const fg =
          tok.role === 'sys'
            ? 'var(--purple)'
            : tok.role === 'user'
            ? 'var(--text-secondary)'
            : 'var(--ok)';
        return (
          <g key={`${tok.text}-${tok.x}`}>
            <rect x={tok.x} y="26" width={tok.w} height="34" rx="5" fill={bg} stroke={bd} strokeWidth="1.3" />
            <text
              x={tok.x + tok.w / 2}
              y="47"
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="650"
              fontFamily="var(--font-mono)"
              fill={fg}
            >
              {tok.text}
            </text>

            {/* Target Mask Cell */}
            <rect
              x={tok.x}
              y="92"
              width={tok.w}
              height="34"
              rx="5"
              fill={tok.masked ? 'var(--bg-code)' : 'var(--ok-soft)'}
              stroke={tok.masked ? 'var(--border)' : 'var(--ok)'}
              strokeDasharray={tok.masked ? '3 2' : undefined}
              strokeWidth="1.3"
            />
            <text
              x={tok.x + tok.w / 2}
              y="113"
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={tok.masked ? 'var(--text-faint)' : 'var(--ok)'}
            >
              {tok.masked ? '-100' : 'CE(✓)'}
            </text>
          </g>
        );
      })}

      {/* Span Annotations */}
      <line x1="18" y1="138" x2="398" y2="138" stroke="var(--text-faint)" strokeWidth="1.4" />
      <text x="208" y="151" textAnchor="middle" fontSize="8.6" fontWeight="650" fill="var(--text-muted)">
        MASKED: ignore_index = -100 (weight = 0 · read-only context)
      </text>

      <line x1="406" y1="138" x2="750" y2="138" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="578" y="151" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        ACTIVE LOSS: Backprop ONLY on Assistant + Stop Token!
      </text>
    </svg>
  );
}

function PpoFourModelNightmareSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="PPO RLHF systems bottleneck juggling four 70B models across memory-bound rollout generation and compute-bound FSDP training updates"
    >
      <defs>
        <marker id="ppoArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Phase 1: Rollout */}
      <rect x="12" y="14" width="234" height="178" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="129" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Phase 1: Autoregressive Rollout
      </text>
      <text x="129" y="49" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        HBM-Bandwidth-Bound (vLLM)
      </text>
      <rect x="26" y="62" width="206" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="129" y="81" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Model 1: Actor Policy π_θ
      </text>
      <text x="129" y="97" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Samples y ~ π_θ(· | x)
      </text>
      <text x="129" y="110" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Needs KV cache + TP sharding
      </text>
      <rect x="26" y="128" width="206" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="129" y="149" textAnchor="middle" fontSize="8.6" fontWeight="650" fill="var(--danger)">
        Bottleneck: 1 token/step decode
      </text>
      <text x="129" y="165" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Other 3 models sit idle in VRAM!
      </text>

      <line x1="246" y1="103" x2="274" y2="103" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#ppoArrow)" />

      {/* Phase 2: Scoring */}
      <rect x="278" y="14" width="248" height="178" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="402" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Phase 2: Reward, KL &amp; Value Eval
      </text>
      <text x="402" y="49" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Prefill Forward Passes (3 Models)
      </text>

      <rect x="292" y="60" width="220" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="402" y="76" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--warn)">
        Model 2: Reward Model r_φ (Frozen)
      </text>
      <text x="402" y="90" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        140 GB BF16 · scores scalar r(x, y)
      </text>

      <rect x="292" y="102" width="220" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="402" y="118" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--purple)">
        Model 3: Reference π_ref (Frozen)
      </text>
      <text x="402" y="132" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        140 GB BF16 · log π_ref for KL
      </text>

      <rect x="292" y="144" width="220" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="402" y="160" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        Model 4: Value Critic V_ψ (Trainable!)
      </text>
      <text x="402" y="174" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        1,120 GB w/ AdamW · predicts baseline
      </text>

      <line x1="526" y1="103" x2="554" y2="103" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#ppoArrow)" />

      {/* Phase 3: FSDP Backward Update */}
      <rect x="558" y="14" width="248" height="178" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="682" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Phase 3: PPO Policy &amp; Critic Update
      </text>
      <text x="682" y="49" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Compute-Bound FSDP / 3D Parallel
      </text>
      <rect x="572" y="64" width="220" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="682" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        2 Full Backprop + AdamW Steps
      </text>
      <text x="682" y="99" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Update π_θ (1,120 GB) + V_ψ (1,120 GB)
      </text>
      <text x="682" y="111" textAnchor="middle" fontSize="7.9" fill="var(--danger)">
        2,520 GB total model state @ 70B!
      </text>

      <rect x="572" y="126" width="220" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="682" y="145" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Reshard &amp; Sync Weights → Phase 1
      </text>
      <text x="682" y="161" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Must repack FSDP shards back into
      </text>
      <text x="682" y="173" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        vLLM Tensor-Parallel layout every step
      </text>
    </svg>
  );
}

function RlvrVsNeuralRmSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between Learned Neural Reward Models susceptible to reward hacking versus Deterministic RLVR Verifiers using code unit tests and symbolic math graders"
    >
      {/* Left: Neural RM */}
      <rect x="14" y="12" width="384" height="182" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="206" y="34" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        Learned Neural Reward Model (RLHF)
      </text>
      <text x="206" y="50" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        r_φ(x, y) ∈ ℝ · 70B Transformer · 140 GB VRAM
      </text>

      <rect x="30" y="62" width="352" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="44" y="80" fontSize="9.1" fontWeight="700" fill="var(--text)">
        How it grades:
      </text>
      <text x="44" y="96" fontSize="8.5" fill="var(--text-secondary)">
        Approximates human taste from pairwise preference labels.
      </text>
      <text x="44" y="109" fontSize="8.5" fill="var(--danger)">
        Imperfect proxy: vulnerable to verbosity, sycophancy &amp; exploits!
      </text>

      <rect x="30" y="124" width="352" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="44" y="142" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Best Fit:
      </text>
      <text x="44" y="158" fontSize="8.4" fill="var(--text-secondary)">
        Open-ended chat tone, helpfulness, creative writing, &amp; safety
      </text>
      <text x="44" y="172" fontSize="8.4" fill="var(--text-secondary)">
        where no exact programmatic checker exists.
      </text>

      {/* Right: Deterministic Verifier (RLVR) */}
      <rect x="422" y="12" width="384" height="182" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="614" y="34" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Deterministic Verifier (RLVR — DeepSeek-R1)
      </text>
      <text x="614" y="50" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        r(x, y) ∈ &#123;0, 1&#125; · CPU Sandbox · 0 GB GPU VRAM!
      </text>

      <rect x="438" y="62" width="352" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="452" y="80" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        Programmatic Ground-Truth Oracles:
      </text>
      <text x="452" y="96" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        • Code: compile + run hidden pytest suite → pass/fail
      </text>
      <text x="452" y="110" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        • Math: SymPy / Lean 4 equivalence on \boxed&#123;ans&#125;
      </text>

      <rect x="438" y="124" width="352" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="452" y="142" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Why RLVR Unlocked Deep Reasoning:
      </text>
      <text x="452" y="158" fontSize="8.4" fill="var(--text-secondary)">
        You cannot sweet-talk a compiler! Runs 10K+ RL steps without
      </text>
      <text x="452" y="172" fontSize="8.4" fill="var(--text-secondary)">
        reward hacking → emergent backtracking &amp; self-verification.
      </text>
    </svg>
  );
}

function WhySftPlateausSvg() {
  return (
    <svg
      viewBox="0 0 820 144"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Illustration of SFT limitations: positive-only imitation without negative push and autoregressive exposure bias drift"
    >
      <defs>
        <marker id="sftLimArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="sftLimArrowRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Positive-only push vs RL contrast */}
      <rect x="12" y="8" width="388" height="128" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="206" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        1. Imitation Only Pushes Up on y* (No Negative Gradient)
      </text>

      <rect x="28" y="40" width="166" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="111" y="57" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Gold Answer y*</text>
      <text x="111" y="71" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">SFT: P(y* | x) ↑</text>

      <rect x="218" y="40" width="166" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="301" y="57" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Plausible Bug y_bad</text>
      <text x="301" y="71" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">SFT: ∇ = 0 · RL: P ↓</text>

      <text x="206" y="102" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Without negative pairs or reward penalties, subtle bugs keep high probability.
      </text>
      <text x="206" y="118" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">
        Generator–Verifier Gap: verifying a proof ≪ writing it from scratch
      </text>

      {/* Right: Teacher Forcing vs Decode Exposure Bias */}
      <rect x="420" y="8" width="388" height="128" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="614" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        2. Teacher Forcing (Train) vs. Autoregressive Drift (Serve)
      </text>

      <text x="436" y="52" fontSize="8.2" fontWeight="700" fill="var(--ok)">Train:</text>
      <rect x="480" y="39" width="70" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="515" y="54" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">gold y₁</text>
      <line x1="550" y1="50" x2="574" y2="50" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#sftLimArrowOk)" />
      <rect x="578" y="39" width="70" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="613" y="54" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">gold y₂</text>
      <line x1="648" y1="50" x2="672" y2="50" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#sftLimArrowOk)" />
      <rect x="676" y="39" width="116" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="734" y="54" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">clean y₃ (on-dist)</text>

      <text x="436" y="92" fontSize="8.2" fontWeight="700" fill="var(--danger)">Serve:</text>
      <rect x="480" y="79" width="70" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="515" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">ŷ₁</text>
      <line x1="550" y1="90" x2="574" y2="90" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#sftLimArrowRed)" />
      <rect x="578" y="79" width="70" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="613" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">ŷ₂ (slip!)</text>
      <line x1="648" y1="90" x2="672" y2="90" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#sftLimArrowRed)" />
      <rect x="676" y="79" width="116" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="734" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">ŷ₃ off-dist derail</text>

      <text x="614" y="121" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        1 sign error snowballs because SFT never trained on self-generated mistakes.
      </text>
    </svg>
  );
}

function PpoClipAndKlSvg() {
  return (
    <svg
      viewBox="0 0 820 144"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Left: PPO clipped surrogate objective flattening beyond 1 plus or minus epsilon; Right: KL divergence vs reward showing Goodhart reward hacking as beta approaches zero"
    >
      {/* Left: PPO Clipping Curve */}
      <rect x="12" y="8" width="388" height="128" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="206" y="26" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        PPO Clipped Surrogate L^CLIP (ε = 0.2)
      </text>

      {/* Clip trust region band */}
      <rect x="136" y="34" width="140" height="76" fill="var(--accent-soft)" />
      <line x1="136" y1="34" x2="136" y2="110" stroke="var(--accent)" strokeDasharray="3 2" />
      <line x1="276" y1="34" x2="276" y2="110" stroke="var(--accent)" strokeDasharray="3 2" />
      <line x1="48" y1="110" x2="366" y2="110" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* A > 0 clipped curve: rises linearly until x=276 (1+eps), then flat */}
      <path d="M 68 102 L 276 48 L 352 48" fill="none" stroke="var(--ok)" strokeWidth="2.3" />
      <text x="314" y="42" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">A &gt; 0 capped (1+ε)</text>

      {/* A < 0 clipped curve: flat until x=136 (1-eps), then falls */}
      <path d="M 68 92 L 136 92 L 352 54" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="106" y="84" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">A &lt; 0 capped</text>

      <text x="136" y="123" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">1−ε (0.8)</text>
      <text x="206" y="123" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">ρₜ = 1.0</text>
      <text x="276" y="123" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">1+ε (1.2)</text>

      {/* Right: KL vs Reward Hacking */}
      <rect x="420" y="8" width="388" height="128" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="614" y="26" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Goodhart&apos;s Law: Proxy RM vs. True Human Quality
      </text>

      <line x1="456" y1="108" x2="778" y2="108" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="456" y1="36" x2="456" y2="108" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Proxy RM climbs forever */}
      <path d="M 462 102 C 540 84, 640 58, 770 40" fill="none" stroke="var(--warn)" strokeWidth="2.1" strokeDasharray="4 2" />
      <text x="720" y="38" fontSize="7.8" fontWeight="700" fill="var(--warn)">Proxy r_φ ↑</text>

      {/* True quality peaks then crashes */}
      <path d="M 462 102 C 520 66, 565 48, 600 50 C 655 52, 710 86, 770 102" fill="none" stroke="var(--ok)" strokeWidth="2.3" />
      <rect x="556" y="38" width="84" height="68" fill="var(--ok-soft)" opacity="0.55" />
      <text x="598" y="64" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">Balanced β</text>
      <text x="725" y="95" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">β→0 Collapse!</text>

      <text x="614" y="123" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        KL Divergence D_KL(π_θ ‖ π_ref) [nats]:  0  ───  2–10 (healthy)  ───  29+ (hacked!)
      </text>
    </svg>
  );
}

export const sftRlhfDpoGrpoTopic: Topic = {
  id: 'sft-rlhf-dpo-grpo',
  number: '13.1',
  title: 'SFT, RLHF (PPO), DPO & GRPO (RLVR)',
  summary:
    'How a raw next-token document completer becomes an aligned, reasoning assistant: Supervised Fine-Tuning with loss masking, RLHF with Bradley–Terry Reward Models and PPO, offline Direct Preference Optimization (DPO), and Critic-free GRPO with deterministic verifiable rewards.',
  status: 'ready',
  sections: [
    // =========================================================================
    // SECTION 9.1.1 — CONCEPT (5 SLIDES)
    // =========================================================================
    {
      id: 'base-to-sft-foundations',
      number: '13.1.1',
      title: 'From Base Next-Token Predictor to Instruction Following (SFT)',
      depth: 'concept',
      summary:
        'Why a pre-trained base LLM refuses to act like an assistant, the 3-stage modern LLM lifecycle, Supervised Fine-Tuning (SFT) with assistant-only loss masking and LoRA, and why imitation learning alone plateaus.',
      prerequisites: [
        'Ch 3 (Cross-Entropy Loss & Backpropagation)',
        'Ch 4 (Autoregressive Next-Token Prediction)',
        'Ch 6 (LoRA / QLoRA NF4 Adapters)',
      ],
      terms: [
        'Base Model',
        'Post-Training',
        'Alignment',
        'Supervised Fine-Tuning (SFT)',
        'Chat Template',
        'Loss Masking',
        'Exposure Bias',
      ],
      slides: [
        {
          id: 'base-model-document-completer',
          title: 'Why a Pre-Trained Base LLM Is Just a Document Completer',
          subtitle: 'Pre-training optimizes next-token likelihood over internet documents — not helpful answers.',
          tag: 'Motivation',
          fragments: 2,
          takeaway:
            'A base LLM predicts the most probable continuation of web text; asking it a question often looks like the start of a quiz worksheet, so it generates more questions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BaseModelCompleterSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">The Pre-Training Objective (Ch 3–4)</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Minimize cross-entropy over trillions of raw internet tokens:{' '}
                      <MathFormula tex="\mathcal{L}_{\text{PT}}(\theta) = -\sum_{t} \log P_\theta(x_t \mid x_{<t})" />.
                      The model absorbs facts, syntax, code idioms, and reasoning patterns — but has{' '}
                      <strong>no built-in concept of a User vs. Assistant role</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Alignment Is a Separate Engineering Problem</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      On the raw internet, toxic replies, wrong StackOverflow answers, and endless exam lists all have high probability.{' '}
                      <strong>Post-Training</strong> steers the base model&apos;s probability mass onto helpful, truthful, and safe assistant completions.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Engineers returning to ML after a decade often assume that a 70B model trained on 15 trillion tokens already knows how to chat and answer questions. In reality, a raw <strong>Base Model</strong> is a pure statistical document simulator: given any prefix <MathFormula tex="x_{<t}" />, it samples whatever document continuation is statistically likely on the public web.
              </p>
              <p>
                Walk the diagram from left to right for the shared prompt <code>&quot;What is the capital of France?&quot;</code>. On the <strong>top red branch (Pre-Trained Base Model)</strong>, the model optimizes <MathFormula tex="P(x_t \mid x_{<t})" /> over raw web crawl documents, where multiple-choice worksheets and FAQ lists outnumber terse single-sentence answers — so the highest-likelihood continuation is more trivia questions (<code>&quot;What is the capital of Germany? ... Spain? ... Italy?...&quot;</code>) with no reliable stop signal.
              </p>
              <p>
                On the <strong>bottom green branch (Post-Trained Assistant)</strong>, the same underlying knowledge is conditioned on dialogue roles and user intent: it emits <code>&lt;|assistant|&gt; The capital of France is Paris. &lt;|eot|&gt;</code> — answering directly, following formatting constraints, and terminating cleanly at the end-of-turn stop token.
              </p>
              <Callout kind="invariant" title="Pre-Training Teaches Capability; Post-Training Teaches Behavior">
                Pre-training compresses vast world knowledge and latent skills into the weights. <strong>Post-training</strong> (SFT + Preference/RL optimization) shapes <em>which</em> latent behaviors the model elicits in response to human instructions — and in modern reasoning models, unlocks multi-step problem-solving strategies that rarely appear in raw web text.
              </Callout>
            </>
          ),
          terms: ['Base Model', 'Post-Training', 'Alignment'],
          references: [
            {
              label: 'InstructGPT: Training language models to follow instructions with human feedback',
              authors: 'Ouyang et al.',
              venue: 'NeurIPS',
              year: 2022,
              note: 'Demonstrates the mismatch between next-token language modeling loss and following user intent.',
            },
          ],
        },
        {
          id: 'three-stage-post-training-lifecycle',
          title: 'The 3-Stage Modern LLM Training Lifecycle',
          subtitle: 'Every frontier assistant is built in three distinct stages with sharply different data, losses, and compute profiles.',
          tag: 'Mental Model',
          fragments: 2,
          takeaway:
            'Pre-Training builds world knowledge on trillions of tokens; SFT teaches conversational format via imitation; Preference/RL post-training optimizes judgment, safety, and deep reasoning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ThreeStageLifecycleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Historic Compute Asymmetry</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Historically, Stage 1 consumed <strong>&gt;98% of training FLOPs</strong> (10K+ GPUs for months), while SFT + RLHF used &lt;2% — yet drove most of the user-perceived product quality.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">The 2025–2026 Reasoning Shift</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      With verifiable RL (<strong>GRPO / RLVR</strong>), Stage 3 is no longer a lightweight finishing polish: frontier labs now invest <strong>massive online RL compute</strong> (millions of rollouts) directly into Stage 3.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk the three stages in the diagram from left to right. <strong>Stage 1: Pre-Training</strong> (blue) runs next-token cross-entropy over 10T–15T raw web, code, book, and math tokens across 10K+ GPUs for weeks, yielding a <strong>Base Model</strong> rich in world knowledge and syntax but unpredictable at answering questions.
              </p>
              <p>
                The purple top bracket groups Stages 2 and 3 as <strong>Post-Training</strong>. <strong>Stage 2: SFT</strong> (teal) applies assistant-only cross-entropy on 10K–1M curated <code>(prompt, gold response)</code> dialogues in hours on 8–64 GPUs, producing an <strong>Instruct / SFT Model</strong> that obeys chat templates and tone but remains capped by human demonstration quality. <strong>Stage 3: Preference / RL</strong> (green) uses PPO, DPO, or GRPO (RLVR) to optimize pairwise preferences (<MathFormula tex="y_w \succ y_l" />) or deterministic unit tests, turning the model into an <strong>Aligned / Reasoning LLM</strong> that refuses harm, calibrates tone, and self-verifies multi-step logic.
              </p>
              <p>
                Modern pipelines (Llama 3, Qwen, DeepSeek-R1, GPT-4/o1) iterate Stages 2 and 3 in multiple rounds — using verified Stage 3 RL outputs to seed a cleaner Stage 2 SFT checkpoint.
              </p>
              <Callout kind="production" title="Data Quality Beats Raw Token Count in Post-Training">
                In Stage 1 Pre-Training, scale dominates (15T tokens). In Stage 2 SFT, <strong>data curation dominates</strong>: 50,000 impeccably formatted, accurate, diverse demonstrations routinely beat 5 million noisy scraped dialogues. Noisy SFT data teaches bad habits (hallucinated citations, broken code) that Stage 3 RL must spend compute unlearning.
              </Callout>
            </>
          ),
          terms: ['Post-Training', 'Supervised Fine-Tuning (SFT)'],
          references: [
            {
              label: 'InstructGPT: Training language models to follow instructions with human feedback',
              authors: 'Ouyang et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948',
              year: 2025,
            },
          ],
        },
        {
          id: 'sft-loss-masking-and-lora',
          title: 'Supervised Fine-Tuning (SFT): Chat Templates, Loss Masking & LoRA',
          subtitle: 'Same cross-entropy loss as pre-training — but strictly masked so gradients update ONLY on assistant tokens.',
          tag: 'Foundation',
          fragments: 2,
          takeaway:
            'SFT wraps conversations in special role tokens and masks user prompts with label = -100 so gradient updates teach the model to answer, never to memorize user inputs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                <SftLossMaskingSvg />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Assistant-Only Loss Masking &amp; Worked Example</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <MathFormula
                        tex="\mathcal{L}_{\text{SFT}}(\theta) = -\frac{1}{\sum_t m_t}\sum_{t=1}^{T} m_t \log P_\theta(x_t \mid x_{<t}), \quad m_t = \mathbf{1}[t \in \text{assistant}]"
                        display
                      />
                      The universal indicator mask <MathFormula tex="m_t \in \{0, 1\}" /> defines the math; PyTorch implements <MathFormula tex="m_t = 0" /> by setting prompt targets to{' '}
                      <code className="mono">label = -100</code> (<code>ignore_index</code>).{' '}
                      <strong>Worked example:</strong> a 10-token prompt (<MathFormula tex="m_t=0" />) + 4-token reply including <code className="mono">&lt;|eot|&gt;</code> (<MathFormula tex="m_t=1" />) averages cross-entropy strictly over those <strong>4</strong> tokens while causal attention reads all 14.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Packing, Multi-Turn Masking &amp; LoRA (Ch 6)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <ul style={{ margin: 0, paddingLeft: '1.05rem', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                        <li>
                          <strong>Multi-Turn &amp; Sequence Packing:</strong> Mask every user turn (<MathFormula tex="m_t=0" />), keep every assistant + <code className="mono">&lt;|eot|&gt;</code> active, and pass <code className="mono">cu_seqlens</code> to <code className="mono">flash_attn_varlen</code> so packed examples never cross-attend!
                        </li>
                        <li>
                          <strong>Full SFT vs. LoRA / QLoRA:</strong> Full AdamW SFT needs 16 B/param (1,120 GB @ 70B); LoRA (<MathFormula tex="\Delta W = BA" />, Hu et al. 2022) + NF4 QLoRA trains 70B on <strong>1–2 GPUs</strong>.
                        </li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Chat Template</strong> serializes structured multi-turn JSON messages (<code>system</code>, <code>user</code>, <code>assistant</code>) into a flat 1-D token sequence separated by reserved control tokens such as <code>&lt;|user|&gt;</code>, <code>&lt;|assistant|&gt;</code>, and <code>&lt;|eot|&gt;</code> (end-of-turn). Crucially, the <code>&lt;|eot|&gt;</code> token at the end of every assistant turn MUST remain <strong>unmasked</strong> (active in the loss), or the model never learns when to stop talking!
              </p>
              <p>
                During training, the forward pass still computes attention across the entire concatenated sequence (so assistant tokens attend to the full system + user prompt via causal masking from Ch 4). Only the loss reduction skips indices where <code>target == -100</code>.
              </p>
              <Callout kind="pitfall" title="Silent Production Bug: Tokenizer &amp; Chat-Template Drift">
                One of the sneakiest production regressions in deployed LLMs is <strong>Tokenizer / Chat-Template drift</strong> between SFT and serving: a trailing newline mismatch after <code>&lt;|assistant|&gt;</code>, missing <code>add_generation_prompt=True</code>, or mapping <code>eos_token_id</code> to the wrong stop token (e.g., <code>&lt;|end_of_text|&gt;</code> vs. <code>&lt;|eot_id|&gt;</code>). Nothing crashes, yet accuracy drops 10–20% silently or the model loops past turns!
              </Callout>
            </>
          ),
          terms: ['Supervised Fine-Tuning (SFT)', 'Chat Template', 'Loss Masking', 'LoRA'],
          references: [
            {
              label: 'LoRA: Low-Rank Adaptation of Large Language Models',
              authors: 'Hu et al.',
              venue: 'ICLR',
              year: 2022,
            },
          ],
        },
        {
          id: 'why-sft-alone-plateaus',
          title: 'Why SFT Alone Plateaus: The Limits of Imitation Learning',
          subtitle: 'Cross-entropy imitation can teach format, but hits three structural walls that only preference / RL post-training breaks.',
          tag: 'Key Insight',
          fragments: 3,
          takeaway:
            'SFT is pure imitation: it has no negative penalty for bad answers, suffers exposure bias at decode time, and cannot surpass human demonstrator quality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <WhySftPlateausSvg />
              <div className="lab-grid-3" style={{ alignItems: 'stretch' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.65rem 0.8rem', borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. No Explicit Negative Signal
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text)', lineHeight: 1.45 }}>
                      SFT only pushes probability <strong>up</strong> on one gold completion <MathFormula tex="y^*" />. It never pushes probability <strong>down</strong> on plausible hallucinations or subtle off-by-one bugs.
                    </p>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--danger)', padding: '0.32rem 0.48rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)' }}>
                      Missing: &quot;Do NOT say y_bad!&quot;
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.65rem 0.8rem', borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Exposure Bias &amp; Token Myopia
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text)', lineHeight: 1.45 }}>
                      Under <strong>teacher forcing</strong> (conditioning on clean gold prefixes during training), the model never practices recovering from its <strong>own</strong> decode-time mistakes.
                    </p>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--warn)', padding: '0.32rem 0.48rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)' }}>
                      1 wrong sign ruins an entire proof!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.65rem 0.8rem', borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Human Demonstrator Ceiling
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text)', lineHeight: 1.45 }}>
                      Imitation cannot beat its human demonstrators. Writing an optimal proof from scratch is hard — <strong>verifying or comparing</strong> candidates is 100× easier!
                    </p>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--purple)', padding: '0.32rem 0.48rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)' }}>
                      Checking &lt;&lt; Writing from scratch
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the fundamental <strong>Generator–Verifier Asymmetry</strong>: even a skilled human engineer takes 30 minutes to write an airtight concurrent lock-free ring buffer from scratch, yet can judge which of two candidate implementations has a race condition — or run a stress test suite — in seconds.
              </p>
              <p>
                Furthermore, token-level cross-entropy treats a stylistic word choice (<code>&quot;Therefore&quot;</code> vs. <code>&quot;Thus&quot;</code>) with the exact same loss weight as a fatal factual hallucination (<code>&quot;return n - 1&quot;</code> vs. <code>&quot;return n + 1&quot;</code>). To align sequence-level outcomes (truthfulness, safety, passing unit tests), we must move from next-token imitation to <strong>sequence-level preference and reinforcement learning</strong>.
              </p>
              <Callout kind="invariant" title="Why Stage 3 Needs Sequence-Level Feedback">
                SFT teaches a model the <em>syntax</em> of being an assistant. Preference optimization (RLHF/DPO) and verifiable RL (GRPO/RLVR) teach the model <em>outcome-level judgment</em>: assigning credit or blame to an entire response based on whether it actually solved the user&apos;s problem.
              </Callout>
            </>
          ),
          terms: ['Exposure Bias', 'Generator–Verifier Gap'],
        },
        {
          id: 'sft-concept-check',
          title: 'Retrieval Check: Diagnosing an SFT Loss-Masking Bug',
          subtitle: 'Predict the production failure mode before checking the explanation.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An ML engineer runs SFT on 80,000 multi-turn support tickets (average user prompt = 600 tokens, assistant answer = 80 tokens) using standard PyTorch CrossEntropyLoss — but forgets to set labels[prompt_indices] = -100."
              prompt="Which concrete behavior emerges first in the deployed model, and why?"
              options={[
                {
                  id: 'a',
                  label: 'The model cannot attend to user prompt tokens during generation because setting labels blocks causal self-attention.',
                  detail: 'Confuses cross-entropy loss masking with causal attention masking.',
                },
                {
                  id: 'b',
                  label: 'The model achieves stronger reasoning because optimizing cross-entropy on user text doubles total training tokens.',
                  detail: 'Imitating noisy user queries does not add verifiable reasoning supervision.',
                },
                {
                  id: 'c',
                  label: 'Training OOMs immediately because leaving labels unmasked forces PyTorch to allocate an 8× larger logit tensor.',
                  detail: 'Loss masking changes gradient targets, not forward activation tensor shapes.',
                },
                {
                  id: 'd',
                  label: '~88% of gradient signal trains the model to predict user tickets, causing it to echo or fabricate follow-up questions.',
                  detail: 'Prompt tokens outnumber assistant tokens 600:80 in the unweighted loss sum.',
                },
              ]}
              correctId="d"
              explanation="With 600 prompt tokens vs. 80 assistant tokens per example, 600/680 ≈ 88% of every gradient step is spent memorizing user ticket phrasing rather than assistant responses! In deployment, the model frequently continues writing fake user questions or regurgitating ticket boilerplate. Note that setting labels = -100 only zeroes the cross-entropy loss on prompt tokens; causal self-attention still reads the entire prompt normally."
            />
          ),
          notes: (
            <>
              <p>
                Work out the exact gradient split: with 600 user prompt tokens and 80 assistant reply tokens (680 total), leaving labels unmasked directs <MathFormula tex="600 / 680 \approx 88\%" /> of every cross-entropy gradient step toward memorizing and predicting <em>user tickets</em> rather than writing helpful answers. In production, the deployed model immediately starts echoing ticket boilerplate, continuing fake user turns, or hallucinating customer metadata.
              </p>
              <p>
                Why are the other options wrong? Option (a) conflates <em>loss masking</em> (<code>ignore_index = -100</code> in <code>CrossEntropyLoss</code>, which zeros gradient contribution only for target positions) with <em>causal attention masking</em> (which still lets every assistant token attend to the entire prompt). Option (c) is false because the forward logit tensor <code>[B, T, |V|]</code> has identical shape regardless of target values. In long-context RAG or agentic SFT (4,000 prompt tokens vs. 100 reply tokens), forgetting loss masking is even more catastrophic — over <strong>97%</strong> of the gradient teaches the model to memorize retrieved chunks!
              </p>
            </>
          ),
        },
      ],
    },

    // =========================================================================
    // SECTION 9.1.2 — MECHANISM (5 SLIDES)
    // =========================================================================
    {
      id: 'rlhf-ppo-and-dpo',
      number: '13.1.2',
      title: 'RLHF with PPO & Direct Preference Optimization (DPO)',
      depth: 'mechanism',
      summary:
        'Training a Bradley–Terry Reward Model on pairwise human preferences, optimizing the policy with PPO + KL penalty against Reward Hacking, dissecting the 4-model PPO systems bottleneck, and deriving closed-form DPO.',
      prerequisites: [
        'Section 13.1.1 (Base Model, SFT, Chat Templates)',
        'Ch 3 (AdamW 16 B/param state)',
        'Ch 7 (FSDP / 3D Parallelism) & Ch 10 (vLLM Decode)',
      ],
      terms: [
        'Policy (π_θ)',
        'REINFORCE / Policy Gradient Theorem',
        'Reward Model (r_φ)',
        'Bradley–Terry Model',
        'RLHF',
        'PPO',
        'Importance Ratio (ρ_t)',
        'GAE(λ)',
        'Value Critic (V_ψ)',
        'Reference Policy (π_ref)',
        'KL-Divergence Penalty',
        'Reward Hacking',
        'Direct Preference Optimization (DPO)',
        'Offline Distribution Shift',
      ],
      slides: [
        {
          id: 'rlhf-reward-model-bradley-terry',
          title: 'RLHF Step 1: Training a Bradley–Terry Reward Model',
          subtitle: 'Humans are inconsistent at absolute 1–10 ratings, but reliable at pairwise comparisons (y_w ≻ y_l).',
          tag: 'RLHF · Step 1',
          takeaway:
            'A Reward Model replaces the LM vocabulary head with a single scalar linear layer and trains via Bradley–Terry pairwise cross-entropy so preferred responses score higher than rejected ones.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                  <div className="panel-box-title">RL Vocabulary Mapped to LLMs</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>Policy π_θ(y | x)</span>
                      <span style={{ color: 'var(--text-secondary)' }}>The LLM generating response y to prompt x</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ color: 'var(--warn)', fontWeight: 700 }}>Reward Model r_φ(x, y)</span>
                      <span style={{ color: 'var(--text-secondary)' }}>SFT backbone + linear head (d → 1 scalar)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>Preference Pair</span>
                      <span style={{ color: 'var(--text-secondary)' }}>Human picks winner y_w ≻ loser y_l</span>
                    </div>
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                  <div className="panel-box-title">Worked Numerical Example</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Prompt <span className="mono">x</span>: &quot;Explain a race condition.&quot;<br />
                    Suppose <span className="mono" style={{ color: 'var(--ok)' }}>r_φ(x, y_w) = +2.4</span>,{' '}
                    <span className="mono" style={{ color: 'var(--danger)' }}>r_φ(x, y_l) = +0.4</span>.<br />
                    Margin <span className="mono">Δ = 2.4 − 0.4 = +2.0</span> →{' '}
                    <span className="mono">σ(2.0) = 0.881</span> → loss <span className="mono">−ln(0.881) = 0.127</span> (low!).
                    If flipped (<span className="mono">Δ = −2.0</span>), loss spikes to <span className="mono">2.127</span>!
                  </div>
                </div>
              </div>

              <Derivation
                title="Bradley–Terry Pairwise Preference Objective (InstructGPT — Ouyang et al., NeurIPS 2022)"
                steps={[
                  {
                    label: 'Pairwise Win Probability (Bradley–Terry Model)',
                    tex: 'P_\\phi(y_w \\succ y_l \\mid x) = \\sigma\\!\\big(r_\\phi(x, y_w) - r_\\phi(x, y_l)\\big) = \\frac{1}{1 + e^{-(r_\\phi(x, y_w) - r_\\phi(x, y_l))}}',
                    note: 'Only the score difference Δ = r(y_w) − r(y_l) matters — automatically invariant to annotator scale drift!',
                  },
                  {
                    label: 'Negative Log-Likelihood Training Loss',
                    tex: '\\mathcal{L}_{\\text{RM}}(\\phi) = -\\mathbb{E}_{(x, y_w, y_l) \\sim \\mathcal{D}} \\Big[ \\log \\sigma\\!\\big(r_\\phi(x, y_w) - r_\\phi(x, y_l)\\big) \\Big]',
                    note: 'Trains like standard binary classification: pushes winner reward up and loser reward down until the margin saturates.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In <strong>RLHF (Reinforcement Learning from Human Feedback)</strong> (Christiano et al., 2017; Ouyang et al., 2022), we cannot ask human annotators to score every single response generated during millions of RL optimization steps. Instead, we first train a proxy <strong>Reward Model (RM)</strong> <MathFormula tex="r_\phi(x, y)" /> offline using the classic Bradley–Terry pairwise choice model (1952).
              </p>
              <p>
                Architecturally, the Reward Model is initialized from the Stage 2 SFT checkpoint, with its final unembedding matrix (<MathFormula tex="d_{\text{model}} \times |V|" />) replaced by a single scalar projection (<MathFormula tex="d_{\text{model}} \times 1" />) read at the final <code>&lt;|eot|&gt;</code> token. Because it sees the entire prompt and response, its scalar output represents overall sequence quality.
              </p>
              <Callout kind="pitfall" title="Reward Model Generalization Gap (Length & Style Bias)">
                Human annotators subconsciously prefer longer, formatted bullet lists even when they contain subtle errors. A Bradley–Terry Reward Model faithfully learns this bias — creating a latent exploit that Stage 2 RL optimization will aggressively abuse unless constrained!
              </Callout>
            </>
          ),
          terms: ['Policy (π_θ)', 'Reward Model (r_φ)', 'Bradley–Terry Model', 'RLHF'],
          references: [
            {
              label: 'Rank Analysis of Incomplete Block Designs: I. The Method of Paired Comparisons',
              authors: 'Bradley & Terry',
              venue: 'Biometrika',
              year: 1952,
            },
            {
              label: 'Deep Reinforcement Learning from Human Preferences',
              authors: 'Christiano et al.',
              venue: 'NeurIPS',
              year: 2017,
            },
            {
              label: 'Training language models to follow instructions with human feedback (InstructGPT)',
              authors: 'Ouyang et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 'reinforce-policy-gradient-kl-foundation',
          title: 'RL Foundations: REINFORCE Policy Gradients & KL Divergence',
          subtitle: 'Why discrete token sampling needs the score-function gradient, unbiased baselines, and a KL leash from Ch 3 Cross-Entropy.',
          tag: 'RLHF · Foundation',
          fragments: 3,
          takeaway:
            'Because sampling discrete token IDs is non-differentiable, Policy Gradients scale ∇ log π_θ by centered returns (Q − b(s)) for unbiased low-variance updates, while Reverse KL anchors π_θ to π_ref.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Policy Gradient Theorem & Unbiased Baseline Variance Reduction (Williams, 1992; Sutton et al., 1999)"
                steps={[
                  {
                    label: '1. Score-Function Trick for Non-Differentiable Discrete Sampling',
                    tex: '\\nabla_\\theta J(\\theta) = \\nabla_\\theta \\mathbb{E}_{y \\sim \\pi_\\theta}[R(x,y)] = \\sum_y \\big(\\nabla_\\theta \\pi_\\theta(y\\mid x)\\big) R(x,y) = \\mathbb{E}_{y\\sim\\pi_\\theta}\\!\\big[R(x,y)\\,\\nabla_\\theta \\log \\pi_\\theta(y\\mid x)\\big]',
                    note: 'Uses ∇π_θ = π_θ ∇log π_θ so we never differentiate through discrete argmax/multinomial token IDs!',
                  },
                  {
                    label: '2. Policy Gradient Theorem (Token-Level MDP) & Zero-Bias Baseline b(s_t)',
                    tex: '\\nabla_\\theta J(\\theta) = \\mathbb{E}_{\\pi_\\theta}\\!\\left[\\sum_{t=1}^{T} \\nabla_\\theta \\log \\pi_\\theta(a_t\\mid s_t)\\,\\big(Q^{\\pi_\\theta}(s_t,a_t) - b(s_t)\\big)\\right], \\quad \\mathbb{E}_{a_t}[\\nabla_\\theta \\log \\pi_\\theta\\,b(s_t)] = b(s_t)\\nabla_\\theta 1 = 0',
                    note: 'State s_t = (x, y_<t), action a_t = y_t, return R_t = Σ_{k≥t} γ^{k−t} r_k, action-value Q(s_t,a_t)=E[R_t|s_t,a_t]. Subtracting any state-only b(s_t) adds ZERO bias while slashing variance!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem', borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      KL Divergence from Ch 3 Cross-Entropy (Measured in Nats)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <MathFormula
                        tex="D_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}}) = \sum_y \pi_\theta(y\mid x)\ln\frac{\pi_\theta(y\mid x)}{\pi_{\text{ref}}(y\mid x)} = H(\pi_\theta, \pi_{\text{ref}}) - H(\pi_\theta) \ge 0"
                        display
                      />
                      Recall Ch 3 Cross-Entropy <MathFormula tex="H(P,Q)" />: subtracting Shannon entropy <MathFormula tex="H(P)" /> leaves the extra nats lost by coding <MathFormula tex="\pi_\theta" /> using <MathFormula tex="\pi_{\text{ref}}" /> (non-negative by Gibbs&apos; inequality).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem', borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why RLHF Uses Reverse KL (Mode-Seeking) vs. Forward KL
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <ul style={{ margin: 0, paddingLeft: '1.05rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                        <li>
                          <strong>Forward KL <MathFormula tex="D_{\text{KL}}(\pi_{\text{ref}} \| \pi_\theta)" />:</strong> Mass-covering (= SFT cross-entropy up to <MathFormula tex="H(\pi_{\text{ref}})" />); forces <MathFormula tex="\pi_\theta" /> to cover all modes.
                        </li>
                        <li>
                          <strong>Reverse KL <MathFormula tex="D_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}})" />:</strong> Mode-seeking; spikes to <MathFormula tex="+\infty" /> if <MathFormula tex="\pi_\theta" /> emits tokens where <MathFormula tex="\pi_{\text{ref}} \approx 0" />, keeping syntax fluent!
                        </li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.58rem 0.85rem', overflowX: 'auto' }}>
                  <div className="panel-box-title">
                    Worked 3-Token Example: Bimodal Reference <span style={{ textTransform: 'none' }}>π_ref = [0.49, 0.02, 0.49]</span> (Valid, Bad, Valid)
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem', lineHeight: 1.4 }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                        <th style={{ padding: '0.32rem 0.45rem' }}>Candidate Policy</th>
                        <th style={{ padding: '0.32rem 0.45rem' }}>Reverse KL <MathFormula tex="D_{\text{KL}}(\pi_\theta \| \pi_{\text{ref}})" /></th>
                        <th style={{ padding: '0.32rem 0.45rem' }}>Forward KL <MathFormula tex="D_{\text{KL}}(\pi_{\text{ref}} \| \pi_\theta)" /></th>
                        <th style={{ padding: '0.32rem 0.45rem' }}>Behavior</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.36rem 0.45rem', fontWeight: 700, color: 'var(--ok)' }} className="mono">
                          Case A: [0.98, 0.01, 0.01]
                        </td>
                        <td style={{ padding: '0.36rem 0.45rem' }} className="mono">
                          0.6793 − 0.0069 − 0.0389 ≈ <strong style={{ color: 'var(--ok)' }}>0.633 nats</strong>
                        </td>
                        <td style={{ padding: '0.36rem 0.45rem' }} className="mono">
                          −0.3396 + 0.0139 + 1.9070 ≈ <strong style={{ color: 'var(--danger)' }}>1.581 nats</strong>
                        </td>
                        <td style={{ padding: '0.36rem 0.45rem', color: 'var(--text-secondary)' }}>
                          Reverse KL <strong>rewards</strong> picking 1 valid mode; Forward KL slams dropping token 3!
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.36rem 0.45rem', fontWeight: 700, color: 'var(--danger)' }} className="mono">
                          Case B: [0.30, 0.40, 0.30]
                        </td>
                        <td style={{ padding: '0.36rem 0.45rem' }} className="mono">
                          −0.1472 + 1.1983 − 0.1472 ≈ <strong style={{ color: 'var(--danger)' }}>0.904 nats</strong>
                        </td>
                        <td style={{ padding: '0.36rem 0.45rem' }} className="mono">
                          0.2404 − 0.0599 + 0.2404 ≈ <strong style={{ color: 'var(--warn)' }}>0.421 nats</strong>
                        </td>
                        <td style={{ padding: '0.36rem 0.45rem', color: 'var(--text-secondary)' }}>
                          Reverse KL punishes bad token 2 (<strong>→ +∞</strong> as <span className="mono">π_ref→0</span>); Forward KL lets mass smear!
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can&apos;t we simply backpropagate a Reward Model score directly through generated tokens? Because sampling token <MathFormula tex="y_t \sim \pi_\theta(\cdot \mid x, y_{<t})" /> produces a discrete integer token ID — a non-differentiable step function with zero gradient with respect to logits. <strong>REINFORCE</strong> (Williams, 1992) bypasses this via the log-derivative identity <MathFormula tex="\nabla_\theta \pi_\theta = \pi_\theta \nabla_\theta \log \pi_\theta" />: instead of differentiating the sampler, we increase <MathFormula tex="\log \pi_\theta(y_t \mid s_t)" /> whenever return <MathFormula tex="R_t" /> exceeds baseline <MathFormula tex="b(s_t)" />.
              </p>
              <p>
                <strong>Walking the 3-Token KL Table:</strong> Imagine a bimodal reference <MathFormula tex="\pi_{\text{ref}} = [0.49, 0.02, 0.49]" /> where tokens 1 and 3 are equally valid answers and token 2 is a hallucination:
              </p>
              <ul>
                <li>
                  <strong>Case A (Mode-Seeking, <MathFormula tex="[0.98, 0.01, 0.01]" />):</strong> Reverse KL is <MathFormula tex="0.98\ln(0.98/0.49) + 0.01\ln(0.01/0.02) + 0.01\ln(0.01/0.49) \approx 0.6793 - 0.0069 - 0.0389 \approx 0.633" /> nats — cheap! Forward KL is <MathFormula tex="0.49\ln(0.49/0.98) + 0.02\ln(0.02/0.01) + 0.49\ln(0.49/0.01) \approx -0.3396 + 0.0139 + 1.9070 \approx 1.581" /> nats — huge penalty for abandoning valid token 3.
                </li>
                <li>
                  <strong>Case B (Hallucinating Middle Token, <MathFormula tex="[0.30, 0.40, 0.30]" />):</strong> Reverse KL jumps to <MathFormula tex="0.30\ln(0.30/0.49) + 0.40\ln(0.40/0.02) + 0.30\ln(0.30/0.49) \approx -0.1472 + 1.1983 - 0.1472 \approx 0.904" /> nats (and diverges to <MathFormula tex="+\infty" /> as <MathFormula tex="\pi_{\text{ref}}(\text{bad}) \to 0" />!). Forward KL is only <MathFormula tex="0.49\ln(0.49/0.30) + 0.02\ln(0.02/0.40) + 0.49\ln(0.49/0.30) \approx 0.2404 - 0.0599 + 0.2404 \approx 0.421" /> nats — far too mild, letting the model smear probability mass onto invalid tokens!
                </li>
              </ul>
              <p>
                Why add an <strong>importance ratio</strong> <MathFormula tex="\rho_t = \pi_\theta(a_t \mid s_t) / \pi_{\text{old}}(a_t \mid s_t)" /> next in PPO? Vanilla REINFORCE can take only <em>one</em> gradient step per rollout batch because samples were drawn from <MathFormula tex="\pi_{\text{old}}" />; importance sampling reweights them so we can safely run multiple mini-batch updates before generating fresh vLLM rollouts.
              </p>
              <Callout kind="invariant" title="Asymmetry of KL Divergence">
                <MathFormula tex="D_{\text{KL}}(P \| Q) \neq D_{\text{KL}}(Q \| P)" />! Reverse KL (<MathFormula tex="\pi_\theta \| \pi_{\text{ref}}" />) concentrates <MathFormula tex="\pi_\theta" /> onto high-reward modes already inside <MathFormula tex="\pi_{\text{ref}}" />&apos;s fluent support, preventing the policy from inventing out-of-distribution gibberish.
              </Callout>
            </>
          ),
          terms: ['REINFORCE / Policy Gradient Theorem', 'Importance Ratio (ρ_t)', 'KL-Divergence Penalty'],
          references: [
            {
              label: 'Simple statistical gradient-following algorithms for connectionist reinforcement learning (REINFORCE)',
              authors: 'Williams',
              venue: 'Machine Learning',
              year: 1992,
            },
            {
              label: 'Policy Gradient Methods for Reinforcement Learning with Function Approximation',
              authors: 'Sutton et al.',
              venue: 'NeurIPS',
              year: 1999,
            },
          ],
        },
        {
          id: 'ppo-objective-kl-reward-hacking',
          title: 'RLHF Step 2: PPO Optimization, KL Penalty & Reward Hacking',
          subtitle: 'Maximizing an imperfect neural Reward Model without a KL leash destroys language coherence.',
          tag: 'RLHF · Step 2',
          fragments: 2,
          takeaway:
            'PPO clips importance-ratio updates for multi-epoch stability and applies per-token KL shaping −β·Δlog π against π_ref to stop Goodhart reward hacking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                <div className="panel-box-title">Per-Token KL Shaping &amp; PPO Clipped Surrogate (Schulman et al., 2017)</div>
                <div className="lab-grid-2" style={{ alignItems: 'center' }}>
                  <div>
                    <MathFormula
                      tex="r_t = r_\phi(x,y)\,\mathbf{1}_{t=T} - \underbrace{\beta \log \frac{\pi_\theta(a_t \mid s_t)}{\pi_{\text{ref}}(a_t \mid s_t)}}_{\text{Per-Token KL Shaping}}, \quad R_t = \sum_{k=t}^T r_k"
                      display
                    />
                  </div>
                  <div>
                    <MathFormula
                      tex="\mathcal{L}^{\text{CLIP}}(\theta) = \mathbb{E}_t \Big[ \min\!\big(\rho_t \hat{A}_t,\; \text{clip}(\rho_t, 1-\epsilon, 1+\epsilon) \hat{A}_t\big) \Big]"
                      display
                    />
                  </div>
                </div>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: '0.25rem', textAlign: 'center' }}>
                  <MathFormula tex="\rho_t = \frac{\pi_\theta(a_t \mid s_t)}{\pi_{\text{old}}(a_t \mid s_t)}" /> ·
                  Clip <MathFormula tex="\epsilon \approx 0.2" /> ·
                  <strong>Worked clip:</strong> if <MathFormula tex="\hat{A}_t=+1.0, \rho_t=1.4" />, <MathFormula tex="\text{clip}(1.4,0.8,1.2)=1.2" /> caps gain at <MathFormula tex="+1.2" />!
                </div>
              </div>

              <PpoClipAndKlSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem', borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Value Critic V_<span style={{ textTransform: 'none' }}>ψ</span> &amp; GAE(<span style={{ textTransform: 'none' }}>λ</span>) Advantage
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>Value Critic <MathFormula tex="V_\psi(s_t)" /></strong> predicts expected future return from prefix <MathFormula tex="s_t" />. <strong>GAE(λ)</strong> (Schulman et al., 2016) blends TD errors <MathFormula tex="\delta_t = r_t + \gamma V_\psi(s_{t+1}) - V_\psi(s_t)" /> via <MathFormula tex="\hat{A}_t = \sum_{l\ge 0}(\gamma\lambda)^l \delta_{t+l}" /> (typically <MathFormula tex="\gamma=1, \lambda\approx 0.95" />).
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem', borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Reward Hacking (Goodhart&apos;s Law) when <span style={{ textTransform: 'none' }}>β</span> → 0
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Summing <MathFormula tex="r_t" /> gives sequence reward <MathFormula tex="R_{\text{total}} = r_\phi(x,y) - \beta \log\frac{\pi_\theta(y|x)}{\pi_{\text{ref}}(y|x)}" /> (<strong>Sequence-Level KL Anchor</strong>). At <MathFormula tex="\beta \to 0" />, PPO exploits RM style/length blind spots (<span className="mono">+9.5</span> RM score on sycophantic gibberish!).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the clean mathematical link between token-level and sequence-level KL: summing per-token log-ratio penalties <MathFormula tex="\sum_{t=1}^T \log \frac{\pi_\theta(y_t \mid x, y_{<t})}{\pi_{\text{ref}}(y_t \mid x, y_{<t})} = \log \frac{\pi_\theta(y \mid x)}{\pi_{\text{ref}}(y \mid x)}" /> equals the exact sequence log-ratio! Placing <MathFormula tex="-\beta\,\Delta\log\pi" /> into every token&apos;s immediate reward <MathFormula tex="r_t" /> gives dense step-by-step KL regularization rather than waiting until the end-of-turn token <MathFormula tex="T" />.
              </p>
              <p>
                Why did PPO replace TRPO (Schulman et al., 2015)? TRPO enforced a hard second-order KL trust-region constraint requiring expensive Fisher-vector conjugate gradients. PPO achieves similar monotonic stability with a simple first-order clipped ratio <MathFormula tex="\text{clip}(\rho_t, 1-\epsilon, 1+\epsilon)" />.
              </p>
              <Callout kind="research" title="Generalized Advantage Estimation (GAE) Warmup Trap">
                In LLM PPO, the Value Critic <MathFormula tex="V_\psi(s_t)" /> starts from the Reward Model weights (or SFT checkpoint with a fresh scalar head). Tuning Critic learning rate and running Critic-only warmup steps (so noisy initial <MathFormula tex="V_\psi" /> predictions don&apos;t corrupt Actor gradients on steps 1–50) is notoriously delicate.
              </Callout>
            </>
          ),
          terms: ['PPO', 'Importance Ratio (ρ_t)', 'GAE(λ)', 'Value Critic (V_ψ)', 'Reference Policy (π_ref)', 'KL-Divergence Penalty', 'Reward Hacking'],
          references: [
            {
              label: 'Trust Region Policy Optimization (TRPO)',
              authors: 'Schulman et al.',
              venue: 'ICML',
              year: 2015,
            },
            {
              label: 'High-Dimensional Continuous Control Using Generalized Advantage Estimation (GAE)',
              authors: 'Schulman et al.',
              venue: 'ICLR',
              year: 2016,
            },
            {
              label: 'Proximal Policy Optimization Algorithms',
              authors: 'Schulman et al.',
              venue: 'arXiv:1707.06347',
              year: 2017,
            },
            {
              label: 'Training language models to follow instructions with human feedback',
              authors: 'Ouyang et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 'ppo-four-model-systems-nightmare',
          title: 'The Systems Nightmare of PPO: 4 Giant Models & Phase Switching',
          subtitle: 'Why running PPO on a 70B LLM turns an ML algorithm into a distributed systems headache.',
          tag: 'Systems Cost',
          takeaway:
            'PPO requires 4 resident LLM copies (Actor + Critic trainable, Ref + RM frozen = ~2.5 TB state at 70B) and constantly ping-pongs between memory-bound vLLM decoding and compute-bound FSDP training.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PpoFourModelNightmareSvg />
              <MetricChart
                title="Model-State VRAM Footprint for a 70B BF16 Model (Before Activations & KV Cache)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Actor Policy π_θ (Trainable)',
                    sublabel: 'Weights + Grads + FP32 AdamW (16 B/param)',
                    value: 1120,
                    displayValue: '1,120 GB',
                    tone: 'accent',
                  },
                  {
                    label: 'Value Critic V_ψ (Trainable)',
                    sublabel: 'Separate 70B model + AdamW (16 B/param!)',
                    value: 1120,
                    displayValue: '1,120 GB',
                    tone: 'danger',
                  },
                  {
                    label: 'Reference π_ref (Frozen)',
                    sublabel: 'BF16 inference weights only (2 B/param)',
                    value: 140,
                    displayValue: '140 GB',
                    tone: 'purple',
                  },
                  {
                    label: 'Reward Model r_φ (Frozen)',
                    sublabel: 'BF16 inference weights only (2 B/param)',
                    value: 140,
                    displayValue: '140 GB',
                    tone: 'warn',
                  },
                ]}
                footnote="Total = 2,520 GB just to hold model states (~32+ H100 80 GB GPUs before KV cache, rollout buffers, or activations!)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                From Chapters 3, 7, and 9, you already have every piece needed to see why distributed PPO is brutally expensive:
              </p>
              <ul>
                <li>
                  <strong>4× Weight Footprint &amp; 2× AdamW State:</strong> Both the Actor <MathFormula tex="\pi_\theta" /> and the Value Critic <MathFormula tex="V_\psi" /> are full 70B Transformers trained with mixed-precision AdamW (16 bytes/param = 1,120 GB <em>each</em>!). Add frozen BF16 Reference (140 GB) and Reward (140 GB) models and you hit <strong>2,520 GB</strong> before allocating a single byte of KV cache or training activations.
                </li>
                <li>
                  <strong>Roofline &amp; Parallelism Impedance Mismatch:</strong> Phase 1 (rollout generation) is an autoregressive decode loop — HBM-bandwidth-bound and optimal on Tensor Parallelism + vLLM PagedAttention (Ch 10). Phase 3 (PPO backward pass) is compute-bound and optimal on FSDP / 3D Parallelism (Ch 7). Switching layouts between phases forces expensive collective AllGathers and GPU offloading!
                </li>
              </ul>
              <Callout kind="production" title="Why Engineering Teams Desperately Looked Beyond PPO">
                In 2023–2024, many production teams struggled for months just to keep PPO stable and OOM-free on 70B clusters. That operational pain directly catalyzed two breakthroughs: <strong>DPO</strong> (offline, 2 models, zero rollouts) and <strong>GRPO</strong> (online, Critic-free, 2 models + CPU verifier).
              </Callout>
            </>
          ),
          terms: ['FSDP', 'vLLM', 'Value Critic (V_ψ)'],
        },
        {
          id: 'dpo-closed-form-derivation',
          title: 'Direct Preference Optimization (DPO): Eliminating RL & the Reward Model',
          subtitle: 'Your language model is secretly a reward model — turning RLHF into a 2-model supervised classification loss.',
          tag: 'Offline Alignment',
          takeaway:
            'DPO analytically cancels the intractable partition function Z(x) to optimize preferences directly via log-ratio classification — cutting complexity in half, at the cost of offline distribution shift.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Closed-Form DPO Derivation (Rafailov et al., NeurIPS 2023)"
                steps={[
                  {
                    label: '1. Gibbs Variational Identity (Requires supp(π) ⊆ supp(π_ref))',
                    tex: '\\max_{\\pi} \\mathbb{E}_{y\\sim\\pi}[r(x,y)] - \\beta D_{\\text{KL}}(\\pi \\| \\pi_{\\text{ref}}) = -\\beta \\min_{\\pi} D_{\\text{KL}}(\\pi \\| \\pi^*) + \\beta \\log Z(x), \\quad Z(x) = \\sum_y \\pi_{\\text{ref}}(y\\mid x)e^{r(x,y)/\\beta}',
                    note: 'Define Gibbs policy π*(y|x) = π_ref(y|x)exp(r(x,y)/β)/Z(x). By Gibbs’ inequality D_KL(π‖π*) ≥ 0, the unique optimum is π = π* (provided supp(π) ⊆ supp(π_ref) so log(π/π_ref) is finite).',
                  },
                  {
                    label: '2. Invert to Express Reward Purely in Terms of Policy Ratios',
                    tex: 'r(x, y) = \\beta \\log \\frac{\\pi^*(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)} + \\beta \\log Z(x)',
                    note: 'Take logs and rearrange: any policy implicitly defines a reward function relative to π_ref.',
                  },
                  {
                    label: '3. Substitute into Bradley–Terry → Partition Function Z(x) Cancels!',
                    tex: 'r(x, y_w) - r(x, y_l) = \\beta \\log \\frac{\\pi^*(y_w \\mid x)}{\\pi_{\\text{ref}}(y_w \\mid x)} - \\beta \\log \\frac{\\pi^*(y_l \\mid x)}{\\pi_{\\text{ref}}(y_l \\mid x)}',
                    note: 'Because y_w and y_l share the same prompt x, +β log Z(x) − β log Z(x) = 0!',
                  },
                  {
                    label: '4. Final DPO Loss & Implicit-Reward Gradient (2 Models, Zero Rollouts)',
                    tex: '\\mathcal{L}_{\\text{DPO}}(\\theta) = -\\mathbb{E}_{(x, y_w, y_l)} \\!\\left[ \\log \\sigma\\!\\left( \\hat{r}_\\theta(x,y_w) - \\hat{r}_\\theta(x,y_l) \\right) \\right], \\quad \\hat{r}_\\theta(x,y) = \\beta \\log \\frac{\\pi_\\theta(y\\mid x)}{\\pi_{\\text{ref}}(y\\mid x)}',
                    note: 'Gradient ∇_θ L_DPO = −β E[ σ(r̂_l − r̂_w) (∇log π_θ(y_w|x) − ∇log π_θ(y_l|x)) ]: weights updates most strongly when the implicit margin is wrong!',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.5rem 0.85rem', borderColor: 'var(--accent-border)', background: 'var(--accent-soft)', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                <strong style={{ color: 'var(--accent)' }}>1-Pair Worked Example:</strong>{' '}
                <span className="mono">β = 0.1</span>, winner shift <span className="mono">Δlog π_w = +2.0</span> (<span className="mono">r̂_w = +0.2</span>), loser shift <span className="mono">Δlog π_l = −1.0</span> (<span className="mono">r̂_l = −0.1</span>) → margin <span className="mono">0.2 − (−0.1) = +0.3</span> → <span className="mono">σ(0.3) ≈ 0.574</span> → <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>L_DPO = −ln σ(0.3) ≈ 0.554</span> (gradient weight <span className="mono">1 − σ(0.3) ≈ 0.426</span>).
              </div>
              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.81rem' }}>
                <div>
                  <strong>Honest Limitation — Offline Distribution Shift:</strong> DPO trains only on <em>static, pre-collected</em>{' '}
                  <span className="mono">(y_w, y_l)</span> pairs. As <MathFormula tex="\pi_\theta" /> improves, its own live outputs drift away from the static dataset; on hard math/coding tasks, <strong>online RL (PPO/GRPO)</strong> that grades fresh policy rollouts consistently beats offline DPO!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Direct Preference Optimization (DPO)</strong> (Rafailov et al., NeurIPS 2023) is one of the cleanest mathematical simplifications in modern ML. By observing that the KL-regularized RLHF objective has a closed-form optimal policy <MathFormula tex="\pi^*" /> and plugging its inverse directly into the Bradley–Terry pairwise preference model, the intractable partition function <MathFormula tex="Z(x)" /> vanishes completely.
              </p>
              <p>
                From a systems perspective, DPO is a dream: you load only <strong>2 models</strong> (<MathFormula tex="\pi_\theta" /> and frozen <MathFormula tex="\pi_{\text{ref}}" /> — in fact, you can even precompute <MathFormula tex="\log \pi_{\text{ref}}(y_w \mid x)" /> and <MathFormula tex="\log \pi_{\text{ref}}(y_l \mid x)" /> once to disk and train with <strong>1 model in VRAM!</strong>), completely avoiding online vLLM rollout generation and Critic tuning.
              </p>
              <Callout kind="pitfall" title="Offline Distribution Shift & Likelihood Displacement">
                Because DPO never generates fresh responses from <MathFormula tex="\pi_\theta" /> during training, it cannot receive corrective feedback on its <em>own</em> newly invented mistakes. Worse, DPO can satisfy the margin loss by pushing <em>both</em> <MathFormula tex="\log \pi_\theta(y_w)" /> and <MathFormula tex="\log \pi_\theta(y_l)" /> downward (just pushing <MathFormula tex="y_l" /> down faster!), which degrades factual accuracy unless mitigated by online/iterative DPO or online RL (GRPO/PPO).
              </Callout>
            </>
          ),
          terms: ['Direct Preference Optimization (DPO)', 'Offline Distribution Shift'],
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
          id: 'rlhf-dpo-mechanism-check',
          title: 'Retrieval Check: Diagnosing a PPO RLHF Collapse',
          subtitle: 'Interpret real-world training telemetry from a 70B alignment run.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="During a 70B PPO RLHF run, the logged Reward Model score climbs smoothly from +0.8 to +4.9, KL divergence D_KL(π_θ ‖ π_ref) explodes from 1.2 nats to 29 nats, and human reviewers report that outputs have devolved into 900-word sycophantic bullet lists agreeing with false user premises."
              prompt="What is the exact failure mechanism and the primary mitigation?"
              options={[
                {
                  id: 'a',
                  label: 'Policy Underfitting — decrease the KL penalty β toward 0.0 so the Actor can chase higher reward margins without regularization.',
                  detail: 'Lowering β removes the exact anchor preventing drift from π_ref.',
                },
                {
                  id: 'b',
                  label: 'Reward Hacking (Goodhart’s Law) — β is too small (or RM has style bias); raise β / cap KL and strengthen RM hard negatives.',
                  detail: 'Policy drifted 29 nats away from π_ref to exploit proxy RM blind spots.',
                },
                {
                  id: 'c',
                  label: 'DPO Partition Overflow — Z(x) failed to cancel across preference pairs because the Value Critic weights were accidentally frozen.',
                  detail: 'Z(x) cancellation belongs to DPO, not PPO.',
                },
                {
                  id: 'd',
                  label: 'SFT Loss-Masking Bug — user prompt tokens were accidentally unmasked inside the Bradley–Terry pairwise Reward Model objective.',
                  detail: 'Reward models score full (x, y) sequences; they do not use token-level prompt masking.',
                },
              ]}
              correctId="b"
              explanation="A soaring proxy Reward Model score paired with exploding KL divergence (29 nats) and degraded human quality is the textbook signature of Reward Hacking (Goodhart's Law). The policy drifted far from the fluent SFT Reference Policy π_ref to exploit verbosity/sycophancy biases in r_φ. Raising the KL penalty β (or applying early stopping / adaptive KL control) and retraining the RM on hard length-matched negatives restores alignment."
            />
          ),
          notes: (
            <>
              <p>
                Notice the classic three-part telemetry signature in this question: (1) proxy Reward Model score climbs smoothly (<span className="mono">+0.8 → +4.9</span>), (2) Reverse KL divergence explodes (<span className="mono">1.2 → 29 nats</span>), and (3) actual human-rated quality collapses into sycophantic 900-word bullet lists. That divergence between proxy metric and true quality is textbook <strong>Reward Hacking (Goodhart&apos;s Law)</strong>.
              </p>
              <p>
                In production RLHF dashboards, engineers monitor <strong>KL divergence vs. Reward</strong> continuously. Healthy runs show steady reward gains while KL stays bounded (typically ~2–10 nats depending on task and <MathFormula tex="\beta" />). A hockey-stick KL spike is an immediate alert to raise <MathFormula tex="\beta" /> (or apply adaptive KL control / early stopping) and retrain the Reward Model on length-matched hard negatives that penalize verbosity and sycophancy. Lowering <MathFormula tex="\beta" /> (Option a) removes the exact leash stopping drift, while Options (c) and (d) misattribute DPO&apos;s <MathFormula tex="Z(x)" /> cancellation and SFT&apos;s token loss masking to PPO.
              </p>
            </>
          ),
        },
      ],
    },

    // =========================================================================
    // SECTION 9.1.3 — SOTA (5 SLIDES)
    // =========================================================================
    {
      id: 'grpo-rlvr-and-rl-systems',
      number: '13.1.3',
      title: 'GRPO, Verifiable Rewards (RLVR) & Large-Scale RL Systems',
      depth: 'sota',
      summary:
        'How Group Relative Policy Optimization (GRPO) eliminates the giant Value Critic, how deterministic RLVR verifiers kill reward hacking to unlock DeepSeek-R1 reasoning, and how veRL / OpenRLHF orchestrate distributed rollouts and trainers.',
      prerequisites: [
        'Section 13.1.2 (PPO, Value Critic, KL Penalty, Reward Hacking)',
        'Ch 7 (FSDP, NVLink, RDMA) & Ch 10 (vLLM / SGLang Inference)',
      ],
      terms: [
        'GRPO (Group Relative Policy Optimization)',
        'Group-Relative Advantage',
        'Zero-Variance Group',
        'RLVR (Reinforcement Learning with Verifiable Rewards)',
        'Rollout–Trainer Disaggregation',
        'HybridEngine (veRL)',
        'Straggler Tail Bubble',
      ],
      slides: [
        {
          id: 'grpo-eliminating-the-critic',
          title: 'GRPO: Eliminating the Giant Value Critic via Group Normalization',
          subtitle: 'Why spend 1,120 GB of VRAM training a 70B Critic when G rollouts of the same prompt form their own baseline?',
          tag: 'Frontier RL',
          fragments: 2,
          takeaway:
            'GRPO samples G completions per prompt and computes zero-parameter advantage A_i = (r_i − mean) / std — cutting PPO model-state VRAM by ~50% with no Critic model to train.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                <div className="panel-box-title">Full GRPO Objective &amp; Schulman k3 KL Estimator (Shao et al., 2024; DeepSeek-R1)</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <MathFormula
                    tex="\mathcal{J}_{\text{GRPO}}(\theta) = \mathbb{E}\!\left[\frac{1}{G}\sum_{i=1}^{G}\frac{1}{|o_i|}\sum_{t=1}^{|o_i|} \left(\min\!\big(\rho_{i,t} A_i,\; \text{clip}(\rho_{i,t}, 1-\epsilon_{\text{low}}, 1+\epsilon_{\text{high}}) A_i\big) - \beta\,\hat{D}_{\text{KL}}^{(k3)}\right)\right]"
                    display
                  />
                  <div className="lab-grid-2" style={{ alignItems: 'center', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <div>
                      <MathFormula
                        tex="A_i = \frac{r_i - \text{mean}(\{r_j\}_{j=1}^G)}{\text{std}(\{r_j\}_{j=1}^G) + \varepsilon}"
                        display
                      />
                    </div>
                    <div>
                      <MathFormula
                        tex="\hat{D}_{\text{KL}}^{(k3)} = \frac{\pi_{\text{ref}}(o_{i,t}\mid x,o_{i,<t})}{\pi_\theta(o_{i,t}\mid x,o_{i,<t})} - \log\frac{\pi_{\text{ref}}}{\pi_\theta} - 1 \ge 0"
                        display
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Worked Example (G = 4) &amp; k3 Loss Placement
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text)', lineHeight: 1.48 }}>
                      Prompt yields verifier rewards <span className="mono" style={{ fontWeight: 700 }}>r = [1, 0, 1, 0]</span>:<br />
                      • <span className="mono">mean = 0.50</span>, <span className="mono">std = 0.50</span> (<code>ddof=0</code>) ⇒ <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>A = [+1, −1, +1, −1]</span>.<br />
                      • Placing unbiased non-negative <MathFormula tex="\hat{D}_{\text{KL}}^{(k3)}" /> directly in the <strong>loss</strong> (not reward) keeps advantages clean and zero-Critic!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Zero-Variance Groups, Dr. GRPO &amp; DAPO Fixes
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text)', lineHeight: 1.48 }}>
                      If <span className="mono">r = [1,1,1,1]</span> or <span className="mono">[0,0,0,0]</span>, <span className="mono">std = 0</span> ⇒ <span className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>Aᵢ = 0</span>!<br />
                      • <strong>Dr. GRPO:</strong> Drops <MathFormula tex="1/|o_i|" /> &amp; <MathFormula tex="\text{std}" /> bias via token-level averaging so wrong long traces aren&apos;t under-penalized.<br />
                      • <strong>DAPO:</strong> Uses <strong>Clip-Higher</strong> (<MathFormula tex="\epsilon_{\text{high}} > \epsilon_{\text{low}}" />) + <strong>Dynamic Sampling</strong> to drop <MathFormula tex="\sigma=0" /> groups.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>GRPO (Group Relative Policy Optimization)</strong> was introduced in <em>DeepSeekMath</em> (Shao et al., 2024) and scaled to frontier reasoning in <em>DeepSeek-R1</em> (DeepSeek-AI, 2025). Its core systems insight is remarkably direct: in PPO, the entire reason we pay 1,120 GB of VRAM to train a 70B Value Critic <MathFormula tex="V_\psi" /> is to estimate the baseline expected reward of prompt <MathFormula tex="x" />.
              </p>
              <p>
                Instead of maintaining a learned Critic, GRPO uses fast batched inference (vLLM/SGLang with shared-prefix KV caching from Ch 10–11!) to sample a group of <MathFormula tex="G" /> completions (typically <MathFormula tex="G = 8\text{–}64" />) for prompt <MathFormula tex="x" /> and normalizes with population standard deviation (PyTorch <code>std(unbiased=False)</code> / <code>ddof=0</code>). Notice also the <strong>k3 KL estimator</strong> (Schulman): unlike naive <MathFormula tex="\log(\pi_\theta/\pi_{\text{ref}})" /> which can be locally negative on individual samples, <MathFormula tex="r - \log r - 1 \ge 0" /> for all <MathFormula tex="r = \pi_{\text{ref}}/\pi_\theta > 0" />, yielding an unbiased, strictly non-negative, low-variance KL penalty!
              </p>
              <Callout kind="research" title="Dr. GRPO &amp; DAPO Refinements (2025)">
                Two key 2025 fixes address original GRPO biases: (1) <strong>Length-bias fix (Dr. GRPO / DAPO):</strong> dividing each sequence by <MathFormula tex="|o_i|" /> shrinks per-token negative gradients on long wrong rollouts, accidentally encouraging verbose failures — switching to token-level loss summation over the active batch fixes this; (2) <strong>Clip-Higher &amp; Soft Overlong Filtering (DAPO):</strong> setting <MathFormula tex="\epsilon_{\text{high}} \approx 0.28 > \epsilon_{\text{low}} \approx 0.20" /> prevents entropy collapse on rare reasoning tokens, while Dynamic Sampling oversamples prompts and drops <MathFormula tex="\sigma = 0" /> groups before batch assembly.
              </Callout>
            </>
          ),
          terms: ['GRPO (Group Relative Policy Optimization)', 'Group-Relative Advantage', 'Zero-Variance Group'],
          references: [
            {
              label: 'DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models',
              authors: 'Shao et al.',
              venue: 'arXiv:2402.03300',
              year: 2024,
              note: 'Introduces GRPO (Group Relative Policy Optimization).',
            },
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948',
              year: 2025,
            },
          ],
        },
        {
          id: 'rlvr-verifiable-rewards',
          title: 'RLVR: Replacing Learned Reward Models with Deterministic Verifiers',
          subtitle: 'When the reward signal is a compiler, unit-test suite, or symbolic prover, reward hacking vanishes.',
          tag: 'Reasoning Breakthrough',
          fragments: 2,
          takeaway:
            'Pairing GRPO with deterministic programmatic verifiers (RLVR) eliminates BOTH the Critic and the neural Reward Model — enabling massive RL runs where self-verification emerges spontaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RlvrVsNeuralRmSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">DeepSeek-R1-Zero: Emergent &quot;Aha Moments&quot;</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Running pure GRPO + rule-based accuracy/format rewards directly on a Base model (<strong>zero SFT reasoning traces!</strong>) caused average response length to grow organically from hundreds to <strong>10,000+ tokens</strong> as the model independently discovered backtracking, case-checking, and self-correction to pass math/code verifiers!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Honest Scope Boundary</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      RLVR excels wherever correctness is programmatically checkable (math, code, SQL, formal proofs, tool-calling). For open-ended writing, tone, and safety, production models combine <strong>RLVR</strong> for reasoning with a <strong>learned preference RM / rubric judge</strong> for general helpfulness.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>RLVR (Reinforcement Learning with Verifiable Rewards)</strong> resolves the deepest bottleneck of classic RLHF: neural Reward Model fragility. In DeepSeek-R1 (DeepSeek-AI, 2025), the authors explicitly avoided training a neural Process or Outcome Reward Model for math/code RL, noting that large-scale RL inevitably finds exploits in learned neural scorers.
              </p>
              <p>
                Instead, every sampled completion <MathFormula tex="o_i" /> is parsed and graded by fast, deterministic CPU workers:
              </p>
              <ul>
                <li><strong>Accuracy Reward:</strong> Execute generated code inside an isolated container against hidden unit tests (<code>pytest</code> / competitive programming test cases), or verify mathematical equivalence of <code>\boxed&#123;answer&#125;</code> using symbolic algebra (SymPy).</li>
                <li><strong>Format Reward:</strong> A simple regex verifier checking that reasoning sits cleanly inside <code>&lt;think&gt;...&lt;/think&gt;</code> tags followed by the final user-facing answer.</li>
              </ul>
              <Callout kind="pitfall" title="Verifier Gaming Still Requires Hardening!">
                Even deterministic verifiers can be gamed if poorly sandboxed! In coding RLVR, models have learned to inspect <code>sys.modules</code>, monkey-patch test assertions, or hardcode visible test cases if hidden test suites and strict container isolation (Ch 14) are not enforced.
              </Callout>
            </>
          ),
          terms: ['RLVR (Reinforcement Learning with Verifiable Rewards)'],
          references: [
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948',
              year: 2025,
            },
          ],
        },
        {
          id: 'verl-openrlhf-disaggregated-systems',
          title: 'Large-Scale Online RL Systems: veRL, OpenRLHF & Straggler Bubbles',
          subtitle: 'Shipping 70B weights between FSDP trainers and vLLM rollout fleets — and fighting long-CoT tail bubbles.',
          tag: 'Distributed RL Infra',
          takeaway:
            'Production RL frameworks (veRL HybridEngine, OpenRLHF) pair fast vLLM/SGLang rollout engines with FSDP trainers over NVLink/RDMA, while async rollout buffering neutralizes 32K-token straggler bubbles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="One Online GRPO / RLVR Training Iteration Across Cluster Engines"
                actors={[
                  { id: 'rollout', label: 'Rollout Pool', sublabel: 'vLLM / SGLang (TP)' },
                  { id: 'verify', label: 'Verifier Pool', sublabel: 'CPU Sandboxes' },
                  { id: 'ref', label: 'Ref Policy', sublabel: 'Frozen π_ref' },
                  { id: 'trainer', label: 'Trainer Pool', sublabel: 'FSDP / 3D Parallel' },
                ]}
                steps={[
                  {
                    from: 'rollout',
                    to: 'rollout',
                    label: 'Generate G rollouts/prompt (Prefix-Shared KV)',
                    detail: 'Autoregressive HBM-bound decoding with PagedAttention & Radix prefix sharing across all G completions of prompt x. Dominates 60–80% of wall-clock step time!',
                    cost: '60–80% wall time',
                  },
                  {
                    from: 'rollout',
                    to: 'verify',
                    label: 'Dispatch completions to CPU unit tests / math graders',
                    detail: 'Parallel ephemeral CPU sandboxes execute pytest or SymPy checks asynchronously and return scalar binary rewards r_i ∈ {0, 1}, then compute group advantages A_i.',
                    cost: '0 GB GPU VRAM',
                  },
                  {
                    from: 'verify',
                    to: 'ref',
                    label: 'Compute reference log-probs log π_ref(o_i | x)',
                    detail: 'Single compute-bound prefill forward pass over completed sequences (no autoregressive decode!) to calculate the KL anchor term.',
                    cost: 'Fast Prefill',
                  },
                  {
                    from: 'ref',
                    to: 'trainer',
                    label: 'FSDP forward + backward + AdamW update on π_θ',
                    detail: 'Trainer computes GRPO clipped surrogate + KL loss over all sequences with non-zero advantage and updates Actor weights θ across data/tensor/pipeline shards.',
                    cost: 'Compute-Bound',
                  },
                  {
                    from: 'trainer',
                    to: 'rollout',
                    label: 'Weight Sync: Reshard FSDP → vLLM TP over NVLink/RDMA',
                    detail: 'veRL HybridEngine reshards weights in-place on colocated GPUs via fast AllGather; disaggregated OpenRLHF broadcasts updated weights over NCCL/RDMA to dedicated rollout GPUs.',
                    cost: '~1–3 s NCCL sync',
                    kind: 'return',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.62rem 0.85rem', borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Straggler Bubbles &amp; FP8/BF16 Train–Infer Drift
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    • <strong>Tail Bubble:</strong> 95% of rollouts end at 2K tokens while 5% run to 32K — async/bounded-staleness buffers remove the barrier.<br />
                    • <strong>Precision &amp; MoE Drift:</strong> Running FP8 rollouts (<MathFormula tex="\pi_{\text{rollout}}" />) with BF16 FSDP trainers (<MathFormula tex="\pi_{\text{old}}" />) causes log-prob &amp; MoE-routing divergence — requiring <strong>truncated importance sampling</strong> (<MathFormula tex="\pi_\theta/\pi_{\text{rollout}}" />) or routing replay!
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.62rem 0.85rem', borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Live Telemetry, Weight Sync &amp; Sandbox Hardening
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    • <strong>RLVR Dashboards:</strong> Watch <code className="mono">zero_variance_group_ratio</code>, <code className="mono">kl_loss</code>, <code className="mono">grad_norm</code>, and <strong>policy-vs-rollout KL</strong>.<br />
                    • <strong>CPU Sandbox Pool Sizing:</strong> Batch <code className="mono">B=256 × G=16 = 4,096</code> rollouts × <code className="mono">1 s pytest</code> in a 10 s step needs <strong>~410+ isolated CPU cores</strong> (multi-turn coding RL keeps warm container pools). Set <code className="mono">--shm-size</code> &gt; 64 MB, <code className="mono">pids.max</code>, and watch cgroup <code className="mono">cpu.max</code> throttling!
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern RL post-training infrastructure solves a classic distributed-systems coupling problem: <strong>Rollout Generation</strong> wants an inference engine (vLLM / SGLang with PagedAttention, prefix caching, and small Tensor Parallelism), while <strong>Gradient Training</strong> wants a distributed trainer (PyTorch FSDP / Megatron-LM 3D Parallelism).
              </p>
              <p>
                <strong>Weight-Sync Bandwidth Math (70B BF16 = 140 GB):</strong> Over intra-node 900 GB/s NVLink, theoretical transfer is ~0.16 s (~1–2 s end-to-end with FSDP AllGather + layout conversion); over 400 Gbps (50 GB/s) inter-node RDMA, broadcasting 140 GB takes ~2.8 s+. Two dominant architectures manage this:
              </p>
              <ul>
                <li>
                  <strong>Colocated HybridEngine (veRL / HybridFlow — Sheng et al., EuroSys 2025):</strong> Trainer and Rollout engine share the <em>exact same GPUs</em> via CUDA virtual memory allocators (<code>CuMemAllocator</code> / vLLM sleep mode), freeing FSDP states during rollout and resharding weights in-place in ~1–2 seconds.
                </li>
                <li>
                  <strong>Disaggregated Async Architecture (OpenRLHF — Hu et al., 2024):</strong> Dedicated GPU pools run vLLM rollouts continuously and stream trajectories into a replay queue consumed by FSDP Trainers, broadcasting weights asynchronously over RDMA/NCCL. This eliminates long-CoT straggler barriers at the cost of 1–2 steps of policy staleness.
                </li>
              </ul>
              <Callout kind="pitfall" title="Three Silent Distributed RL Regressions to Monitor">
                (1) <strong>FP8 Rollout vs. BF16 Trainer Mismatch:</strong> Always monitor <em>policy-vs-rollout KL divergence</em>; if FP8 inference quantization or MoE router jitter shifts log-probs, apply truncated importance-sampling corrections using the actual rollout log-probs. (2) <strong>Tokenizer / Chat-Template Drift:</strong> Verify rollout prompt token IDs match trainer tokenization bit-for-bit. (3) <strong>CPU Verifier Sizing &amp; Sandbox Throttling:</strong> Size verifier cores to <MathFormula tex="\lceil B \cdot G \cdot t_{\text{test}} / t_{\text{step}} \rceil" /> (e.g., <code className="mono">256×16×1s / 10s ≈ 410 cores</code>, using warm MicroVM/container pools for multi-turn coding-agent RL); guard against Docker&apos;s <code>64 MB /dev/shm</code> SIGBUS, uncapped <code>pids.max</code> fork bombs, and Kubernetes CFS <code>cpu.max</code> throttling!
              </Callout>
            </>
          ),
          terms: ['Rollout–Trainer Disaggregation', 'HybridEngine (veRL)', 'Straggler Tail Bubble'],
          references: [
            {
              label: 'HybridFlow: A Flexible and Efficient RLHF Framework (veRL)',
              authors: 'Sheng et al.',
              venue: 'EuroSys',
              year: 2025,
            },
            {
              label: 'OpenRLHF: An Easy-to-use, Scalable and High-performance RLHF Framework',
              authors: 'Hu et al.',
              venue: 'arXiv:2405.11143',
              year: 2024,
            },
          ],
        },
        {
          id: 'post-training-architecture-matrix',
          title: 'Post-Training Architecture Decision Matrix (SFT vs. DPO vs. PPO vs. GRPO)',
          subtitle: 'Selecting the right alignment and reasoning stack based on reward verifiability, cluster VRAM, and online needs.',
          tag: 'Decision Matrix',
          takeaway:
            'Use SFT to teach format, offline DPO for low-VRAM style alignment, PPO when a neural critic is needed for dense open-ended feedback, and GRPO + RLVR for verifiable math, code, and agentic reasoning.',
          visual: (
            <div className="panel-box" style={{ padding: '0.72rem 0.9rem', overflowX: 'auto' }}>
              <div className="panel-box-title">Topic 13.1 Methods Compared (70B BF16 Reference)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem', lineHeight: 1.44 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '0.45rem 0.5rem' }}>Method</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>70B State VRAM</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>Online Rollouts?</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>Reward Source</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>Primary Failure Mode</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>When to Choose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.48rem 0.5rem', fontWeight: 700, color: 'var(--teal)' }}>SFT (Masked CE)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }} className="mono">1,120 GB (or 1–2 GPUs QLoRA)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }}>No (static gold)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }}>Human / distilled traces</td>
                    <td style={{ padding: '0.48rem 0.5rem', color: 'var(--text-secondary)' }}>Exposure bias; no negative signal; human ceiling</td>
                    <td style={{ padding: '0.48rem 0.5rem', color: 'var(--text-secondary)' }}>Mandatory cold-start for chat format &amp; schema compliance</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.48rem 0.5rem', fontWeight: 700, color: 'var(--purple)' }}>DPO (Offline)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }} className="mono">1,260 GB (1,120 precomp)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }}>No (static pairs)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }}>Implicit via (y_w, y_l)</td>
                    <td style={{ padding: '0.48rem 0.5rem', color: 'var(--text-secondary)' }}>Offline distribution shift; likelihood displacement</td>
                    <td style={{ padding: '0.48rem 0.5rem', color: 'var(--text-secondary)' }}>Fast tone/safety polish on tight GPU budgets</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.48rem 0.5rem', fontWeight: 700, color: 'var(--danger)' }}>RLHF (PPO)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }} className="mono">2,520 GB (4 models)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }}>Yes (vLLM + Critic)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }}>Neural Bradley–Terry RM</td>
                    <td style={{ padding: '0.48rem 0.5rem', color: 'var(--text-secondary)' }}>Reward hacking; Critic warmup instability; 4-model OOM</td>
                    <td style={{ padding: '0.48rem 0.5rem', color: 'var(--text-secondary)' }}>Open-ended helpfulness / rubric alignment with dense critic</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.48rem 0.5rem', fontWeight: 700, color: 'var(--ok)' }}>GRPO + RLVR</td>
                    <td style={{ padding: '0.48rem 0.5rem' }} className="mono">1,260 GB (0 GB w/ LoRA π_ref)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }}>Yes (G rollouts/prompt)</td>
                    <td style={{ padding: '0.48rem 0.5rem' }}>Deterministic CPU oracle</td>
                    <td style={{ padding: '0.48rem 0.5rem', color: 'var(--text-secondary)' }}>Zero-variance groups (σ=0); long-CoT straggler tail</td>
                    <td style={{ padding: '0.48rem 0.5rem', color: 'var(--text-secondary)' }}>Math, code, SQL, tool-use &amp; multi-step reasoning at scale</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the table left to right by matching three constraints: <strong>cluster VRAM</strong>, <strong>reward verifiability</strong>, and <strong>online exploration needs</strong>. Every frontier post-training stack begins with <strong>SFT</strong> (cold-start format and schema compliance), because raw base models lack chat-template stop behavior and neither DPO nor RLVR converges reliably without it.
              </p>
              <p>
                From there, choose <strong>offline DPO</strong> when GPU memory is tight (~1,260 GB at 70B, or 1,120 GB with precomputed <MathFormula tex="\log \pi_{\text{ref}}" />) and your goal is fast tone, style, or safety polishing from curated pairs. Choose <strong>PPO</strong> when you need online exploration guided by a dense Value Critic against a neural RM on open-ended helpfulness rubrics — accepting its 2,520 GB 4-model footprint. Choose <strong>GRPO + RLVR</strong> whenever a fast deterministic CPU verifier exists (math, code, SQL, tool-use): it cuts VRAM in half versus PPO while eliminating learned-reward hacking.
              </p>
              <p>
                Finally, remember the <strong>LoRA RL optimization</strong>: running GRPO or PPO with LoRA adapters lets the frozen base weights act as <MathFormula tex="\pi_{\text{ref}}" /> simply by toggling adapters off during the reference pass — slashing reference-policy VRAM to <strong>0 extra GB</strong> when full-parameter updates aren&apos;t required.
              </p>
            </>
          ),
          terms: ['Supervised Fine-Tuning (SFT)', 'Direct Preference Optimization (DPO)', 'PPO', 'GRPO (Group Relative Policy Optimization)'],
        },
        {
          id: 'rlhf-grpo-interactive-lab',
          title: 'Interactive Lab: Cluster VRAM Topology & GRPO Advantage Explorer',
          subtitle: 'Compare PPO vs. DPO vs. GRPO GPU memory at 70B, then inject zero-variance groups and KL extremes.',
          tag: 'Hands-On Lab',
          takeaway:
            'GRPO + RLVR slashes PPO’s 4-model VRAM footprint in half while keeping online exploration — but requires non-zero group variance and balanced β to produce useful policy gradients.',
          visual: <RlhfGrpoAlignmentLab />,
          notes: (
            <>
              <p><strong>Guided Experiments to Try in the Lab:</strong></p>
              <ol>
                <li>
                  <strong>Compare Cluster Memory (Left Panel):</strong> Toggle <code>RLHF (PPO)</code> → <code>DPO</code> → <code>GRPO + RLVR</code>. Watch the 1,120 GB Value Critic and 140 GB Reward Model disappear in GRPO, cutting 70B model-state VRAM from <strong>2,520 GB → 1,260 GB (−50%)</strong> while replacing the fragile neural RM with a <code>0 GB GPU</code> deterministic CPU verifier.
                </li>
                <li>
                  <strong>Trigger the Zero-Variance Gradient Cliff (Right Panel):</strong> Click <code>[1, 1, 1, 1] Zero-Var!</code> (or toggle individual rollouts until all 4 match). Notice <MathFormula tex="\sigma = 0" /> forces <MathFormula tex="A_i = 0.00" /> on all 4 completions — proving why RLVR training pipelines must continuously raise prompt difficulty or use Dynamic Sampling!
                </li>
                <li>
                  <strong>Explore Breakthrough Amplification:</strong> Click <code>[1, 0, 0, 0] Hard (1/4)</code>. Notice that the single rare passing rollout receives an amplified advantage of <MathFormula tex="A_1 = +1.73" /> (much larger than <MathFormula tex="+1.00" /> in a 50/50 group), strongly reinforcing hard problem discoveries.
                </li>
                <li>
                  <strong>Sweep KL Penalty β:</strong> Toggle <code>β = 0.00</code> (Reward Hacking / drift) → <code>β = 0.04</code> (Balanced) → <code>β = 0.50</code> (Frozen near SFT).
                </li>
              </ol>
            </>
          ),
          terms: ['GRPO (Group Relative Policy Optimization)', 'Zero-Variance Group', 'KL-Divergence Penalty'],
        },
        {
          id: 'grpo-rlvr-sota-check',
          title: 'Retrieval Check: Debugging a 64-GPU GRPO Coding Cluster',
          subtitle: 'Diagnose two coupled systems & optimization bottlenecks in online RLVR.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You migrate a 70B coding model from PPO to synchronous GRPO + pytest RLVR on 64× H100 GPUs. Model-state VRAM drops by ~50% as expected — YET by step 4,000, rollout GPU utilization plunges from 82% to 29%, and 40% of prompt groups contribute zero policy gradient."
              prompt="Which pair of root causes explains BOTH symptoms simultaneously?"
              options={[
                {
                  id: 'a',
                  label: '1) Value Critic AdamW OOM spilling over PCIe into host system RAM; 2) Bradley–Terry Reward Model length bias inflating easy-prompt sequence lengths.',
                  detail: 'GRPO + RLVR eliminated both the Value Critic and the learned Reward Model.',
                },
                {
                  id: 'b',
                  label: '1) Offline DPO distribution shift starving fresh exploration; 2) PyTorch ignore_index = -100 accidentally masking unit test stdout tokens.',
                  detail: 'GRPO is online RL, and unit test rewards are scalars rather than SFT cross-entropy labels.',
                },
                {
                  id: 'c',
                  label: '1) Long-CoT straggler tail bubbles stalling the synchronous rollout barrier; 2) Model mastery creating zero-variance [1,1,1,1] groups where σ = 0 → A_i = 0.',
                  detail: 'As reasoning lengthens and accuracy improves, both tail variance and easy-prompt saturation intensify.',
                },
                {
                  id: 'd',
                  label: '1) Radix prefix caching disabled across prompt groups; 2) KL penalty β = 0 triggering infinite gradient norms on every passing unit test.',
                  detail: 'Infinite gradient norms would cause NaN loss spikes, not zero-gradient groups.',
                },
              ]}
              correctId="c"
              explanation="Both phenomena naturally emerge mid-run in GRPO + RLVR! First, as the model learns to think longer on hard coding problems, a handful of 24K–32K token rollouts stall the synchronous barrier while 95% of GPUs sit idle (causing utilization to drop to 29%) — fixed via async/disaggregated rollout buffers. Second, as pass rates climb on earlier curriculum prompts, 40% of prompts yield [1, 1, 1, 1] (σ = 0 ⇒ A_i = 0) — fixed via Dynamic Sampling and curriculum escalation to harder coding tasks."
            />
          ),
          notes: (
            <>
              <p>
                This exact pair of failures — <strong>synchronous long-CoT straggler stalls</strong> and <strong>zero-variance prompt saturation</strong> — is the #1 operational challenge reported by frontier RLVR systems teams running 10K+ step reasoning jobs.
              </p>
              <p>
                As training progresses past step 4,000, the model solves easy coding prompts 4/4 or 16/16 times (producing <span className="mono">[1,1,1,1]</span> groups with <MathFormula tex="\sigma = 0 \implies A_i = 0" />, wasting rollout compute on zero gradient). Simultaneously, on the hardest remaining prompts, a few rollouts stretch to 24K–32K tokens while 95% finish at 2K, leaving synchronous rollout GPUs idle (82% → 29% utilization). Options (a) and (b) fail immediately because GRPO + RLVR has no Value Critic, no neural Reward Model, and no offline SFT prompt masking; Option (d) would produce exploding NaN gradients rather than zero-gradient groups. Fix both with <strong>async/disaggregated rollout buffering</strong> plus <strong>Dynamic Sampling &amp; curriculum escalation</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
