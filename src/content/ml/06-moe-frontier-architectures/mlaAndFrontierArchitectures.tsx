import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

/* ============================================================================
   Custom SVGs for Topic 9.2 (MLA, MTP & Sub-Quadratic SSMs / Hybrids)
   ============================================================================ */

function MlaDecoupledRopeSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="DeepSeek Multi-Head Latent Attention Decoupled RoPE architecture splitting each head into an absorbed 512-dim NoPE content latent path and a separate 64-dim shared RoPE positional key path"
    >
      <defs>
        <marker id="mlaArrAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mlaArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mlaArrPurp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Input Hidden State */}
      <rect x="12" y="78" width="96" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="60" y="102" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Hidden h_t</text>
      <text x="60" y="118" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">d = 7,168</text>
      <text x="60" y="132" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">(DeepSeek-V3)</text>

      {/* Top Pathway: Content Path (NoPE — Weight Absorbed!) */}
      <rect x="148" y="14" width="490" height="90" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="162" y="32" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Path 1: Content Pathway (No RoPE ⇒ Full Weight Absorption Works!)
      </text>

      <rect x="162" y="42" width="132" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="228" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        c_t^KV = h_t·W^DKV
      </text>
      <text x="228" y="76" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        CACHED: d_c = 512
      </text>
      <text x="228" y="88" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        1 shared latent / layer
      </text>

      <path d="M 294 67 L 336 67" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#mlaArrOk)" />

      <rect x="340" y="42" width="284" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="482" y="60" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--text)">
        Absorbed Query Dot Product (Zero Decompression!)
      </text>
      <text x="482" y="77" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        Score_C(t,j) = (q_t^C · (W^UK)ᵀ) · (c_j^KV)ᵀ
      </text>

      {/* Bottom Pathway: Decoupled Positional RoPE Key */}
      <rect x="148" y="116" width="490" height="90" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="162" y="134" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        Path 2: Decoupled Positional Pathway (Tiny Shared RoPE Key)
      </text>

      <rect x="162" y="144" width="132" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="228" y="163" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        k_t^R = RoPE(h_t·W^KR)
      </text>
      <text x="228" y="178" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        CACHED: d_R = 64
      </text>
      <text x="228" y="190" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        1 shared key across heads
      </text>

      <path d="M 294 169 L 336 169" fill="none" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#mlaArrPurp)" />

      <rect x="340" y="144" width="284" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="482" y="162" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--text)">
        Position-Aware RoPE Dot Product (MQA-Style)
      </text>
      <text x="482" y="179" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--purple)">
        Score_R(t,j) = RoPE(q_t^R) · (k_j^R)ᵀ
      </text>

      {/* Split Arrows from h_t */}
      <path d="M 108 98 L 144 68" fill="none" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#mlaArrOk)" />
      <path d="M 108 122 L 144 166" fill="none" stroke="var(--purple)" strokeWidth="1.7" markerEnd="url(#mlaArrPurp)" />

      {/* Combine into Final Attention Logit */}
      <path d="M 638 67 L 678 102" fill="none" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#mlaArrAcc)" />
      <path d="M 638 169 L 678 122" fill="none" stroke="var(--purple)" strokeWidth="1.7" markerEnd="url(#mlaArrAcc)" />

      <rect x="682" y="68" width="126" height="86" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="745" y="90" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        Total Attention Logit
      </text>
      <text x="745" y="109" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Score_C + Score_R
      </text>
      <line x1="696" y1="120" x2="794" y2="120" stroke="var(--border)" />
      <text x="745" y="135" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Total KV Cache:
      </text>
      <text x="745" y="147" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        512 + 64 = 576/tok!
      </text>
    </svg>
  );
}

function MultiTokenPredictionSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Multi-Token Prediction architecture showing the Main Transformer predicting token t+1 while sequential MTP modules predict t+2 and double as speculative draft heads at inference"
    >
      <defs>
        <marker id="mtpArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mtpArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Main Model Column */}
      <rect x="16" y="20" width="236" height="166" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="134" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Main 671B Transformer Trunk
      </text>

      <rect x="34" y="132" width="200" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="134" y="149" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Input Tokens: x₁ … x_t
      </text>
      <text x="134" y="163" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        61 MoE + MLA layers → hidden h_t⁰
      </text>

      <rect x="34" y="56" width="200" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="134" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Shared LM Head → P(x_{'{t+1}'})
      </text>
      <text x="134" y="90" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Main Loss: L_main (t+1)
      </text>

      <path d="M 134 132 L 134 104" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#mtpArr)" />

      {/* Arrow Main Hidden -> MTP Module 1 */}
      <path d="M 234 120 L 296 120" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mtpArr)" />
      <text x="265" y="112" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        h_t⁰
      </text>

      {/* MTP Module 1 */}
      <rect x="300" y="20" width="256" height="166" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="428" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        MTP Module 1 (Lightweight Aux Head)
      </text>

      <rect x="318" y="110" width="220" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="428" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Concat[RMSNorm(h_t⁰), Emb(x_{'{t+1}'})]
      </text>
      <text x="428" y="144" textAnchor="middle" fontSize="8.1" fill="var(--purple)">
        → Linear Proj → 1 Transformer Block
      </text>
      <text x="428" y="159" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Shares Embedding &amp; Output Head weights!
      </text>

      <rect x="318" y="54" width="220" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="428" y="71" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Shared LM Head → P(x_{'{t+2}'})
      </text>
      <text x="428" y="85" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Aux Loss: λ · L_MTP (t+2)
      </text>

      <path d="M 428 110 L 428 96" fill="none" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#mtpArr)" />

      {/* Right Box: Dual Benefit */}
      <path d="M 556 102 L 588 102" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mtpArrOk)" />

      <rect x="592" y="20" width="214" height="166" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="699" y="40" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Two Production Wins
      </text>

      <rect x="606" y="52" width="186" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="699" y="69" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        1. Richer Pre-Training Signal
      </text>
      <text x="699" y="83" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Forces h_t⁰ to plan ahead 2+ tokens
      </text>
      <text x="699" y="96" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        instead of myopic 1-token greediness.
      </text>

      <rect x="606" y="118" width="186" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="699" y="135" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        2. Built-In Speculative Drafter!
      </text>
      <text x="699" y="149" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Keep MTP-1 at decode (Ch 11):
      </text>
      <text x="699" y="162" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        85–90% accept ⇒ ~1.8× TPS!
      </text>
    </svg>
  );
}

function AttentionKvVsSsmStateSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between Transformer Attention growing O of S KV-cache tape versus State Space Model constant O of 1 fixed-size recurrent state matrix"
    >
      {/* Left: Transformer Attention (Growing KV Cache) */}
      <rect x="12" y="12" width="388" height="188" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Transformer Attention: Growing O(S) Lossless Tape
      </text>

      {/* Growing KV blocks */}
      {['k₁v₁', 'k₂v₂', 'k₃v₃', 'k₄v₄', '…', 'k_S v_S'].map((lbl, idx) => (
        <g key={lbl}>
          <rect
            x={28 + idx * 58}
            y="50"
            width="50"
            height="34"
            rx="5"
            fill="var(--bg-elevated)"
            stroke="var(--warn)"
            strokeWidth="1.3"
          />
          <text
            x={53 + idx * 58}
            y="71"
            textAnchor="middle"
            fontSize="8.3"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {lbl}
          </text>
        </g>
      ))}
      <text x="206" y="102" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        New token q_t attends to ALL S past entries → scans entire growing KV cache!
      </text>

      <rect x="28" y="114" width="356" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="42" y="133" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        • Prefill FLOPs:   <tspan fontWeight="700" fill="var(--danger)">O(S²)</tspan>  (quadratic attention matrix)
      </text>
      <text x="42" y="151" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        • Decode / token:  <tspan fontWeight="700" fill="var(--danger)">O(S)</tspan>   (reads entire KV cache from HBM)
      </text>
      <text x="42" y="169" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        • Exact Recall:    <tspan fontWeight="700" fill="var(--ok)">PERFECT</tspan> (every past token kept verbatim!)
      </text>

      {/* Right: State Space Model (Fixed O(1) State) */}
      <rect x="416" y="12" width="392" height="188" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="432" y="34" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        State Space Model (SSM): Fixed O(1) Recurrent State
      </text>

      {/* Token -> State -> Output flow */}
      <rect x="432" y="50" width="66" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="465" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x_t
      </text>

      <text x="514" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">→</text>

      <rect x="530" y="46" width="154" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="607" y="64" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        h_t = Ā·h_{'{t-1}'} + B̄·x_t
      </text>
      <text x="607" y="80" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        FIXED size (e.g., 16–128 × D)
      </text>

      <text x="700" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">→</text>

      <rect x="716" y="50" width="76" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="754" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        y_t = C·h_t
      </text>

      <text x="612" y="102" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--teal)">
        State size at S = 1,000,000 tokens == State size at S = 10 tokens!
      </text>

      <rect x="432" y="114" width="360" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="446" y="133" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        • Prefill FLOPs:   <tspan fontWeight="700" fill="var(--ok)">O(S)</tspan>    (parallel scan / chunked SSD GEMM)
      </text>
      <text x="446" y="151" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        • Decode / token:  <tspan fontWeight="700" fill="var(--ok)">O(1)</tspan>    (constant memory &amp; constant FLOPs!)
      </text>
      <text x="446" y="169" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        • Exact Recall:    <tspan fontWeight="700" fill="var(--warn)">LOSSY</tspan>   (finite state compresses history)
      </text>
    </svg>
  );
}

function HybridTransformerSsmStackSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Hybrid Transformer-SSM block diagram interleaving 7 constant-memory Mamba layers per 1 full Attention layer as in Jamba and Nemotron-H"
    >
      <rect x="12" y="12" width="796" height="106" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="32" fontSize="10" fontWeight="700" fill="var(--text)">
        Hybrid 8-Layer Block Pattern (e.g., Jamba 7:1 Ratio · Nemotron-H · Qwen-Hybrid)
      </text>

      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
        const isAttn = idx === 3;
        const x = 26 + idx * 97;
        return (
          <g key={idx}>
            <rect
              x={x}
              y="46"
              width="86"
              height="56"
              rx="7"
              fill={isAttn ? 'var(--accent-soft)' : 'var(--teal-soft)'}
              stroke={isAttn ? 'var(--accent)' : 'var(--teal)'}
              strokeWidth={isAttn ? 2 : 1.4}
            />
            <text
              x={x + 43}
              y="66"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={isAttn ? 'var(--accent)' : 'var(--teal)'}
            >
              {isAttn ? 'Attention' : 'Mamba'}
            </text>
            <text
              x={x + 43}
              y="81"
              textAnchor="middle"
              fontSize="7.6"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              Layer {idx + 1}
            </text>
            <text
              x={x + 43}
              y="95"
              textAnchor="middle"
              fontSize="7.2"
              fontFamily="var(--font-mono)"
              fill={isAttn ? 'var(--accent)' : 'var(--text-muted)'}
            >
              {isAttn ? 'Exact KV' : 'O(1) State'}
            </text>
          </g>
        );
      })}

      {/* Bottom 3 Comparison Pills */}
      <rect x="12" y="130" width="254" height="60" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="26" y="150" fontSize="9.2" fontWeight="700" fill="var(--warn)">Pure Transformer (8/8 Attn)</text>
      <text x="26" y="167" fontSize="8" fill="var(--text-secondary)">✓ ~100% verbatim needle recall</text>
      <text x="26" y="181" fontSize="8" fill="var(--danger)">✗ 100% KV-cache VRAM (batch OOM)</text>

      <rect x="282" y="130" width="254" height="60" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="296" y="150" fontSize="9.2" fontWeight="700" fill="var(--teal)">Pure SSM / Mamba (8/8 SSM)</text>
      <text x="296" y="167" fontSize="8" fill="var(--ok)">✓ Constant O(1) state, 5× throughput</text>
      <text x="296" y="181" fontSize="8" fill="var(--danger)">✗ Drops on exact copy / multi-key lookup</text>

      <rect x="552" y="130" width="256" height="60" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="566" y="150" fontSize="9.2" fontWeight="700" fill="var(--ok)">Hybrid 7:1 (Jamba / Nemotron-H)</text>
      <text x="566" y="167" fontSize="8" fill="var(--ok)">✓ ~8× smaller KV cache + high batch TPS</text>
      <text x="566" y="181" fontSize="8" fill="var(--ok)">✓ Matches full Transformer recall!</text>
    </svg>
  );
}

/* ============================================================================
   Topic 9.2 Export: DeepSeek MLA, Multi-Token Prediction & Sub-Quadratic SSMs
   ============================================================================ */

export const mlaAndFrontierArchitecturesTopic: Topic = {
  id: 'mla-and-frontier-architectures',
  number: '9.2',
  title: 'DeepSeek MLA, Multi-Token Prediction & Sub-Quadratic SSMs',
  summary:
    'Compressing KV caches >93% without quality loss via Multi-Head Latent Attention (MLA), Weight Absorption, and Decoupled RoPE; Multi-Token Prediction (MTP); and constant-memory State Space Models (Mamba / Mamba-2) plus Hybrid Transformer–SSM stacks.',
  status: 'ready',
  sections: [
    /* ----------------------------------------------------------------------
       Section 9.2.1 — SOTA (5 Slides)
       ---------------------------------------------------------------------- */
    {
      id: 'deepseek-mla-and-mtp',
      number: '9.2.1',
      title: 'Multi-Head Latent Attention (MLA) & Multi-Token Prediction (MTP)',
      depth: 'sota',
      summary:
        'Why even GQA hits a KV-cache wall at 128K context, compressing K and V jointly into a 512-dim latent vector, the decode-time Weight-Absorption matrix trick, Decoupled RoPE, and Multi-Token Prediction for training quality + speculative drafting.',
      prerequisites: [
        'MHA, MQA, GQA, RoPE & KV-cache memory formula (Ch 4)',
        'Decode HBM bandwidth Roofline (Ch 4–5)',
      ],
      terms: [
        'Multi-Head Latent Attention (MLA)',
        'Low-Rank Joint KV Compression',
        'Weight Absorption',
        'Decoupled RoPE',
        'Multi-Token Prediction (MTP)',
      ],
      slides: [
        {
          id: 'ml-ch6-gqa-kv-wall-mla-idea',
          title: 'Multi-Head Latent Attention (MLA): Compressing KV Cache >93%',
          subtitle: 'Why even GQA hits a wall at 128K context—and how DeepSeek-V2/V3 compress K & V jointly into a tiny latent vector',
          tag: 'KV-Cache Compression',
          fragments: 2,
          takeaway:
            'MLA replaces per-head K/V caches with a single shared low-rank latent vector c_t^KV (d_c = 512), cutting KV-cache VRAM >93% vs. MHA and 3.5× vs. GQA-8 while matching full MHA quality!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="KV-Cache Elements Stored per Layer per Token (128 Query Heads, d_h = 128 — DeepSeek-V3 Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'MHA (128 KV heads)',
                    sublabel: '2 × 128 × 128 floats/layer/tok',
                    value: 32768,
                    displayValue: '32,768 (100%)',
                    tone: 'danger',
                  },
                  {
                    label: 'GQA-8 (8 KV heads)',
                    sublabel: '2 × 8 × 128 floats/layer/tok (Llama-3 style)',
                    value: 2048,
                    displayValue: '2,048 (6.25%)',
                    tone: 'warn',
                  },
                  {
                    label: 'MQA (1 KV head)',
                    sublabel: '2 × 1 × 128 floats — degrades quality!',
                    value: 256,
                    displayValue: '256 (0.78%)',
                    tone: 'purple',
                  },
                  {
                    label: 'DeepSeek MLA (d_c=512 + d_R=64)',
                    sublabel: 'Joint latent c_t^KV + shared RoPE key — MHA quality!',
                    value: 576,
                    displayValue: '576 (1.76%)',
                    tone: 'ok',
                  },
                ]}
                footnote="Per-layer at 128-head DeepSeek-V3 scale, 576 vs. 32,768 cuts MHA KV cache by 98.24% (and GQA-8 by 71.9%). Across a full model, DeepSeek-V2 (60 layers) cut total KV cache by 93.3% vs. DeepSeek-67B (GQA-8 across 95 layers) while improving perplexity."
              />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Why GQA Still Hits a Wall at 128K</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      With 61–80 layers, GQA-8 at 128K context still consumes{' '}
                      <strong className="mono">~32–40 GiB</strong> of BF16 KV cache <em>per single user</em>!
                      Squeezing GQA all the way down to MQA (1 KV head) saves VRAM but noticeably degrades
                      long-context accuracy.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">The MLA Joint Low-Rank Insight</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of throwing away heads like MQA, <strong>MLA</strong> projects{' '}
                      <MathFormula tex="h_t" /> down into a compact <strong>joint latent vector</strong>{' '}
                      <MathFormula tex="c_t^{KV} = h_t W^{DKV} \in \mathbb{R}^{512}" />—and recovers all{' '}
                      <strong className="mono">128 distinct heads</strong> via per-head up-projections{' '}
                      <MathFormula tex="W^{UK}, W^{UV}" />!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                From Chapter 4, recall that autoregressive decode is brutally <strong>HBM bandwidth-bound</strong>,
                and at long contexts (32K–128K) reading the KV cache dominates HBM traffic and caps maximum
                batch size.
              </p>
              <p>
                <strong>Multi-Head Latent Attention (MLA)</strong>, introduced in <em>DeepSeek-V2</em> (2024)
                and scaled in <em>DeepSeek-V3</em> (2024), asks a brilliant linear-algebra question: why
                cache separate, redundant <MathFormula tex="K_t" /> and <MathFormula tex="V_t" /> matrices for
                every head when all 128 heads are linear functions of the exact same token state{' '}
                <MathFormula tex="h_t" />?
              </p>
              <p>
                By caching <strong>only</strong> the compressed 512-dim latent vector{' '}
                <MathFormula tex="c_t^{KV}" /> (plus a 64-dim positional RoPE key, explained two slides ahead),
                MLA retains the expressive capacity of 128 full attention heads while using{' '}
                <strong>less KV cache than a 2.25-head GQA model</strong>!
              </p>
              <Callout kind="production" title="Direct Serving Throughput Multiplier">
                Note the two baselines clearly: per layer at 128-head scale, MLA&apos;s{' '}
                <code className="mono">576</code> floats/token is a <strong>98.24%</strong> cut vs. MHA (
                <code className="mono">32,768</code>) and a <strong>71.9%</strong> (3.55×) cut vs. GQA-8 (
                <code className="mono">2,048</code>). Across a full model, DeepSeek-V2 (60 layers) reduced
                total KV cache by <strong>93.3%</strong> relative to DeepSeek-67B (which used GQA-8 across 95
                layers). That frees HBM to serve <strong>3.5×–14× larger concurrent decode batches</strong>—pushing
                decode rightward on the Roofline curve!
              </Callout>
            </>
          ),
          terms: ['Multi-Head Latent Attention (MLA)', 'Low-Rank Joint KV Compression'],
          references: [
            {
              label: 'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2405.04434',
              year: 2024,
              note: 'Introduced Multi-Head Latent Attention (MLA), achieving 93.3% KV-cache reduction over MHA.',
            },
            {
              label: 'DeepSeek-V3 Technical Report',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-ch6-mla-weight-absorption',
          title: 'The Weight-Absorption Matrix Trick (Zero Decompression at Decode)',
          subtitle: 'Using matrix associativity to absorb W^UK into W^Q so K and V are NEVER materialized from HBM',
          tag: 'Linear Algebra Magic',
          takeaway:
            'Because matrix multiplication is associative, decode absorbs the up-projection W^UK into the query projection W^Q—dot-producting directly against the tiny 512-dim latent vector c_j^KV in HBM!',
          visual: (
            <Derivation
              title="MLA Decode Weight Absorption Derivation (Per Head i, Current Token t Attending to Past Token j)"
              steps={[
                {
                  label: 'Compress & Cache Only the 512-Dim Latent Vector c_j^KV',
                  tex: String.raw`c_j^{KV} = h_j W^{DKV} \in \mathbb{R}^{512}, \qquad k_j^C = c_j^{KV} W_i^{UK}, \quad v_j^C = c_j^{KV} W_i^{UV}`,
                  note: 'Naively reconstructing k_j^C and v_j^C for all 128K cached tokens every decode step would blow up HBM and FLOPs!',
                },
                {
                  label: 'Expand the Attention Dot-Product Score q_t · (k_j)^T',
                  tex: String.raw`q_{t,i}^C \cdot (k_{j,i}^C)^T = \left(h_t W_i^Q\right) \left(c_j^{KV} W_i^{UK}\right)^T = h_t W_i^Q \left(W_i^{UK}\right)^T \left(c_j^{KV}\right)^T`,
                  note: 'Apply (AB)^T = B^T A^T. Notice W_i^Q and (W_i^UK)^T are both static weight matrices sitting side by side!',
                },
                {
                  label: 'Absorb (W_i^UK)^T Directly Into the Query Side (Once Per Decode Token!)',
                  tex: String.raw`\tilde{q}_{t,i} = q_{t,i}^C \left(W_i^{UK}\right)^T \in \mathbb{R}^{512} \implies \text{Score}_C(t, j) = \tilde{q}_{t,i} \cdot \left(c_j^{KV}\right)^T`,
                  note: 'ZERO K decompression! Each head reads the exact same 512-dim c_j^KV directly from HBM (just like MQA, 1 vector shared by all 128 heads!).',
                },
                {
                  label: 'Absorb W_i^UV Into Output Projection W_i^O (Zero V Decompression!)',
                  tex: String.raw`o_{t,i} W_i^O = \left(\sum_{j \le t} p_{t,j} \, c_j^{KV} W_i^{UV}\right) W_i^O = \left(\sum_{j \le t} p_{t,j} \, c_j^{KV}\right) \left(W_i^{UV} W_i^O\right)`,
                  note: 'First compute the weighted sum of cached latents c_j^KV, then project ONCE at the end via fused (W_i^UV W_i^O)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This 4-line matrix associativity derivation is one of the cleanest systems-math tricks in
                modern AI. Without Weight Absorption, compressing <MathFormula tex="K" /> and{' '}
                <MathFormula tex="V" /> into <MathFormula tex="c_j^{KV}" /> would save VRAM capacity,{' '}
                <em>but</em> every single decode token would have to decompress 128K latent vectors back into
                128 full heads—erasing the speed win!
              </p>
              <p>
                With <strong>Weight Absorption</strong>, at decode time you transform the <em>single</em>{' '}
                incoming query vector <MathFormula tex="q_{t,i}^C" /> into the 512-dimensional latent space{' '}
                <MathFormula tex="\tilde{q}_{t,i} = q_{t,i}^C (W_i^{UK})^T" />, and then run FlashMLA
                directly against the compressed cache <MathFormula tex="c_1^{KV} \dots c_t^{KV}" />!
              </p>
              <Callout kind="production" title="Prefill vs. Decode Dual Mode (FlashMLA)">
                In practice, modern LLM serving engines (such as <strong>vLLM</strong> and{' '}
                <strong>SGLang</strong>, covered in Chapter 10) and DeepSeek&apos;s <code>FlashMLA</code>{' '}
                (a Hopper-optimized tiled decoding kernel built directly for compressed MLA latents) use{' '}
                <strong>two different execution paths</strong> for the exact same weights:
                <ul>
                  <li>
                    <strong>Prefill (compute-bound, large S):</strong> Standard unabsorbed projection
                    (<MathFormula tex="k = c W^{UK}" />, <MathFormula tex="v = c W^{UV}" />) inside tiled
                    FlashAttention—fewer FLOPs per token because head dim 128 is smaller than latent dim 512.
                  </li>
                  <li>
                    <strong>Decode (HBM bandwidth-bound):</strong> Weight-absorbed mode dot-producting
                    directly against <MathFormula tex="c_j^{KV}" />—cutting HBM cache reads by &gt;93%!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Weight Absorption'],
          references: [
            {
              label: 'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2405.04434',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-ch6-mla-decoupled-rope',
          title: 'Why RoPE Breaks Weight Absorption — & Decoupled RoPE',
          subtitle: 'Fixing the non-commuting rotation matrix trap with a tiny 64-dim shared positional key',
          tag: 'Critical Sub-Mechanism',
          fragments: 2,
          takeaway:
            'Because RoPE injects a position-dependent rotation R_{t−j} between W^Q and (W^UK)^T, MLA decouples position into a tiny shared 64-dim RoPE key—preserving full weight absorption on the 512-dim content latent!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MlaDecoupledRopeSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Broken Naive RoPE Trap
                    </div>
                    <MathFormula
                      tex={String.raw`(q_t R_t)(c_j W^{UK} R_j)^T = q_t \underbrace{R_{t-j}}_{\text{blocks merge!}} (W^{UK})^T c_j^T`}
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="R_{t-j}" /> depends on relative distance <MathFormula tex="t-j" />{' '}
                      and does <strong>not</strong> commute with <MathFormula tex="(W^{UK})^T" />! You
                      cannot pre-merge <MathFormula tex="W^Q" /> and <MathFormula tex="(W^{UK})^T" />!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Decoupled RoPE Fix (512 + 64 = 576)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Concatenate a <strong>NoPE (No Positional Encoding) content slice</strong> (full absorption on{' '}
                      <MathFormula tex="c_j^{KV} \in \mathbb{R}^{512}" />) with a tiny{' '}
                      <strong>shared RoPE positional key</strong>{' '}
                      <MathFormula tex="k_j^R \in \mathbb{R}^{64}" />! Dot products of concatenated vectors
                      simply add: <MathFormula tex="\text{Score}_C + \text{Score}_R" />.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                From Chapter 4, recall that <strong>RoPE (Rotary Positional Embeddings)</strong> encodes
                relative position by multiplying each query <MathFormula tex="q_t" /> by rotation matrix{' '}
                <MathFormula tex="R_t" /> and each key <MathFormula tex="k_j" /> by <MathFormula tex="R_j" />,
                so their dot product depends on <MathFormula tex="R_t R_j^T = R_{t-j}" />.
              </p>
              <p>
                When DeepSeek-V2 researchers tried combining RoPE with MLA weight absorption, they hit a
                hard linear-algebra snag: because <MathFormula tex="R_{t-j}" /> sits <em>between</em>{' '}
                <MathFormula tex="W^Q" /> and <MathFormula tex="(W^{UK})^T" /> and changes for every single
                past token <MathFormula tex="j" />, you can no longer fold <MathFormula tex="W^{UK}" /> into{' '}
                <MathFormula tex="W^Q" />!
              </p>
              <Callout kind="invariant" title="Decoupled RoPE: Concatenation Splits the Dot Product">
                For any two concatenated vectors <MathFormula tex="[a, b] \cdot [c, d] = a \cdot c + b \cdot d" />.
                By keeping the 512-dim content latent completely position-free (NoPE) and storing one tiny
                64-dim MQA-style rotated key <MathFormula tex="k_j^R" /> shared across all 128 heads, MLA
                gets both exact relative positional encoding AND zero-decompression decode—at a total cache
                budget of just <code className="mono">512 + 64 = 576</code> elements per layer per token!
              </Callout>
            </>
          ),
          terms: ['Decoupled RoPE'],
          references: [
            {
              label: 'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2405.04434',
              year: 2024,
              note: 'Section 2.1.2 derives the RoPE absorption incompatibility and introduces Decoupled RoPE.',
            },
          ],
        },
        {
          id: 'ml-ch6-mla-worked-trace',
          title: 'Worked MLA Trace: Matrix Shapes, FLOPs & HBM Bytes at 128K',
          subtitle: 'Tracing DeepSeek-V3 dimensions (d=7168 → d_c=512 + d_R=64) across Prefill vs. Absorbed Decode',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Unabsorbed prefill projects latents up to 128×128 heads to minimize compute FLOPs, whereas absorbed decode reads only 1,152 BF16 bytes per token per layer (vs. 65,536 B for MHA) directly into 128×512 latent dot products.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="DeepSeek-V3 MLA Shape & Memory Trace (128 Heads, d_h = 128, d_c = 512, d_R = 64, 61 Layers)"
                steps={[
                  {
                    label: '1. Cache Write Per Token (One Layer, BF16 = 2 Bytes)',
                    tex: String.raw`c_t^{KV} \in \mathbb{R}^{512},\; k_t^R \in \mathbb{R}^{64} \implies (512 + 64) \times 2\text{ B} = \mathbf{1{,}152\text{ B/tok/layer}}`,
                    note: 'Compare per-layer BF16 KV cache: MHA = 2×128×128×2 = 65,536 B (56.9× larger!); GQA-8 = 2×8×128×2 = 4,096 B (3.56× larger!).',
                  },
                  {
                    label: '2. Full 128K-Context Footprint (61 Layers × 131,072 Tokens)',
                    tex: String.raw`\text{MLA: } 61 \times 131{,}072 \times 1{,}152\text{ B} \approx \mathbf{8.58\text{ GiB}} \quad\text{vs.}\quad \text{MHA: } \mathbf{488\text{ GiB}} \;\;|\;\; \text{GQA-8: } \mathbf{30.5\text{ GiB}}`,
                    note: 'Fits an entire 128K-token session in <9 GiB BF16 (~4.3 GiB FP8)—freeing HBM for large concurrent batches.',
                  },
                  {
                    label: '3. Prefill (Unabsorbed) vs. Decode (Weight-Absorbed) Shapes',
                    tex: String.raw`\text{Prefill: } Q(S, 128, 192) \cdot K^T \text{ (less FLOPs)} \quad\text{vs.}\quad \text{Decode: } \tilde{Q}(1, 128, 512) \cdot (c_{1..S}^{KV})^T`,
                    note: 'Prefill pays 128+64=192 dim FLOPs on Tensor Cores; Decode reads c^{KV} once from HBM and shares it across all 128 heads!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Decode Absorbs Even Though 512 &gt; 128</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In absorbed mode, each attention dot product runs over <code className="mono">512</code>{' '}
                      dims instead of <code className="mono">128</code> (4× more MACs per head),{' '}
                      <em>but</em> HBM reads drop 56.9× vs. MHA and you avoid materializing{' '}
                      <MathFormula tex="128 \times 128" /> K/V tensors for every past token—a massive win
                      in memory-bound decode!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">Where Prefill Switches Back</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      During long-prompt prefill (compute-bound, large <MathFormula tex="S" />), expanding{' '}
                      <MathFormula tex="c_j^{KV} \to (K, V)" /> inside SRAM-tiled FlashAttention avoids the
                      4× extra inner-dimension MACs, cutting prefill attention FLOPs by ~3×!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk the three derivation steps in order—then compare the two panel cards below to see why
                MLA switches execution paths between prefill and decode:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Per-token cache write (one layer, BF16):</strong> Saving only{' '}
                  <MathFormula tex="c_t^{KV} \in \mathbb{R}^{512}" /> and{' '}
                  <MathFormula tex="k_t^R \in \mathbb{R}^{64}" /> writes{' '}
                  <code className="mono">(512 + 64) × 2 B = 1,152 B/tok/layer</code>. By contrast, full
                  128-head MHA writes <code className="mono">65,536 B</code> (56.9× larger) and GQA-8 writes{' '}
                  <code className="mono">4,096 B</code> (3.56× larger).
                </li>
                <li>
                  <strong>Step 2 — 128K-context HBM footprint (61 layers):</strong> Multiplying by{' '}
                  <code className="mono">61 × 131,072</code> blows up MHA to <strong>488 GiB</strong> for a
                  single user (six 80 GB GPUs!) and GQA-8 to <strong>30.5 GiB</strong>. MLA drops it to{' '}
                  <strong>8.58 GiB</strong> in BF16 (or ~4.3 GiB in FP8 KV cache) with full 128-head
                  representational rank.
                </li>
                <li>
                  <strong>Step 3 — Dual-mode panel contrast (Prefill vs. Decode):</strong> The{' '}
                  <em>left panel (Absorbed Decode)</em> explains why decode folds{' '}
                  <MathFormula tex="(W^{UK})^T" /> into <MathFormula tex="q" /> even though inner dim{' '}
                  <code className="mono">512</code> is 4× wider than <code className="mono">128</code>:
                  memory-bound decode saves 56.9× HBM reads vs. MHA and never materializes{' '}
                  <MathFormula tex="128 \times 128" /> K/V tensors. The <em>right panel (Unabsorbed Prefill)</em>{' '}
                  explains why compute-bound long prefill switches <em>back</em>—up-projecting{' '}
                  <MathFormula tex="c_j^{KV} \to (K, V)" /> inside SRAM-tiled FlashAttention to eliminate
                  those 4× extra MACs and cut prefill attention FLOPs by ~3×!
                </li>
              </ul>
            </>
          ),
          terms: ['Multi-Head Latent Attention (MLA)', 'Weight Absorption'],
        },
        {
          id: 'ml-ch6-multi-token-prediction',
          title: 'Multi-Token Prediction (MTP): Richer Gradients + Free Draft Head',
          subtitle: 'Training lightweight auxiliary heads for t+2…t+D to improve representation planning AND accelerate decode',
          tag: 'Training + Serving Synergy',
          fragments: 2,
          takeaway:
            'Multi-Token Prediction trains chained auxiliary heads to predict t+2 alongside t+1—densifying pre-training gradients AND handing inference engines a high-acceptance speculative draft head for free.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MultiTokenPredictionSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Sequential Chaining Beats Parallel Heads</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Meta&apos;s original MTP (Gloeckle et al., ICML 2024) predicted{' '}
                      <MathFormula tex="t+1 \dots t+4" /> independently in parallel. DeepSeek-V3{' '}
                      <strong>chains</strong> each MTP block sequentially—feeding the embedded{' '}
                      <MathFormula tex="x_{t+1}" /> into the <MathFormula tex="t+2" /> block to preserve
                      exact causal dependencies!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">Bridge to Chapter 11 (Speculative Decoding)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      During decode, the main model outputs <MathFormula tex="x_{t+1}" /> and the tiny
                      MTP-1 head drafts <MathFormula tex="x_{t+2}" /> in ~1% extra FLOPs. Because Ch 4&apos;s
                      decode step is HBM weight-bandwidth-bound, loading active weights once lets the GPU
                      verify BOTH tokens in parallel at almost identical latency—giving{' '}
                      <strong className="mono">85–90%</strong> acceptance (~1.8× TPS)!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Standard autoregressive LLMs extract only 1 cross-entropy supervision signal per token
                position (predicting <MathFormula tex="x_{t+1}" />). <strong>Multi-Token Prediction (MTP)</strong>{' '}
                attaches <MathFormula tex="D" /> lightweight auxiliary prediction heads (e.g.,{' '}
                <MathFormula tex="D = 1" /> extra head in DeepSeek-V3 predicting <MathFormula tex="x_{t+2}" />)
                trained jointly with total loss{' '}
                <MathFormula tex="\mathcal{L} = \mathcal{L}_{\text{main}} + \frac{\lambda}{D} \sum_{k=1}^{D} \mathcal{L}_{\text{MTP}}^{(k)}" />.
              </p>
              <ul>
                <li>
                  <strong>Shared Embeddings &amp; LM Head:</strong> The vocabulary embedding and final
                  unembedding matrices (often ~1–2B parameters!) are <em>shared</em> with the main trunk,
                  so each MTP module adds only a single tiny Transformer block.
                </li>
                <li>
                  <strong>Zero Mandatory Inference Tax:</strong> You can discard MTP heads completely after
                  pre-training (still keeping the higher benchmark scores from richer hidden representations!),
                  OR retain MTP-1 as a native self-drafting module for Speculative Decoding (Chapter 11).
                </li>
              </ul>
              <Callout kind="research" title="Why Coding & Math Benefit Most">
                Gloeckle et al. (ICML 2024) and DeepSeek-V3 both observed that MTP delivers its largest
                quality gains on <strong>multi-step code generation and mathematical reasoning</strong>—tasks
                where committing to the right syntactic or algebraic structure two tokens ahead prevents
                local dead ends.
              </Callout>
            </>
          ),
          terms: ['Multi-Token Prediction (MTP)'],
          references: [
            {
              label: 'Better & Faster Large Language Models via Multi-token Prediction',
              authors: 'Gloeckle, Idrissi, Rozière, Lopez-Paz, Synnaeve',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'DeepSeek-V3 Technical Report',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
              note: 'Uses sequential 1-depth MTP during training and reports 85–90% 2nd-token acceptance at inference.',
            },
          ],
        },
        {
          id: 'ml-ch6-mla-check',
          title: 'SOTA Check: Diagnosing MLA Absorption & Decoupled RoPE',
          subtitle: 'Predict → Observe → Explain on a subtle MLA implementation bug',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer implements DeepSeek-style MLA (128 heads, d_h = 128, latent d_c = 512) to save KV-cache VRAM. To simplify the code, they remove the separate 64-dim Decoupled RoPE branch and instead apply standard RoPE directly to the up-projected key k_j = c_j^KV · W^UK."
              prompt="What happens to decode-time performance in production when serving 128K-context requests?"
              options={[
                {
                  id: 'a',
                  label: 'Nothing changes: RoPE is an orthogonal matrix that commutes with W^UK, so decode still absorbs W^UK into W^Q',
                  detail: 'Pre-merging W^Q and (W^UK)^T remains algebraically exact for all past positions j.',
                },
                {
                  id: 'b',
                  label: 'Absorption breaks: R_{t−j} blocks merging W^Q and (W^UK)^T, forcing full 128-head decompression at decode',
                  detail: 'You keep the small HBM cache footprint, but lose the decode throughput speedup.',
                },
                {
                  id: 'c',
                  label: 'The model loses causal masking across heads and begins attending to future tokens during long prefill',
                  detail: 'Removing the 64-dim shared key eliminates the upper-triangular attention mask.',
                },
                {
                  id: 'd',
                  label: 'KV-cache VRAM drops further to 64 floats per token because c_j^KV is replaced by a single shared vector',
                  detail: 'Applying RoPE directly onto up-projected keys removes the 512-dim content latent.',
                },
              ]}
              correctId="b"
              explanation="Matrix multiplication is associative, NOT commutative! Applying RoPE to k_j = c_j^KV W^UK puts the relative rotation matrix R_{t−j} directly between W^Q and (W^UK)^T. Because R_{t−j} is different for every past token j and does not commute with W^UK, you can no longer pre-absorb W^UK into the query projection W^Q. Consequently, every single decode step must up-project all 128K cached latents back into full 128-head keys—annihilating MLA's decode throughput win! Decoupled RoPE fixes this by isolating position in a tiny 64-dim shared key while keeping the 512-dim content latent completely position-free (NoPE)."
            />
          ),
          notes: (
            <>
              <p>
                This is a classic Staff/Principal ML systems interview question because it tests whether
                you understand <em>why</em> MLA has two separate cached tensors (<code className="mono">512 + 64</code>)
                rather than just memorizing &quot;MLA compresses KV cache.&quot;
              </p>
              <ul>
                <li>
                  <strong>Why (b) is right:</strong> Applying RoPE to <MathFormula tex="k_j = c_j^{KV} W^{UK}" />{' '}
                  wedges the position-dependent rotation <MathFormula tex="R_{t-j}" /> between{' '}
                  <MathFormula tex="W^Q" /> and <MathFormula tex="(W^{UK})^T" />, breaking algebraic merge
                  and forcing full 128-head key decompression at every decode step.
                </li>
                <li>
                  <strong>Why distractors fail:</strong> <strong>(a)</strong> confuses orthogonality with
                  commutativity—<MathFormula tex="R_{t-j}" /> does <em>not</em> commute with{' '}
                  <MathFormula tex="(W^{UK})^T" />. <strong>(c)</strong> is unrelated to causal masking.{' '}
                  <strong>(d)</strong> misreads the bug: the 512-dim latent is still stored; it just cannot
                  be queried in absorbed mode.
                </li>
              </ul>
              <Callout kind="invariant" title="Summary of MLA's 3-Part Architecture">
                (1) <strong>Low-rank joint KV projection</strong> cuts VRAM capacity &gt;93%; (2){' '}
                <strong>Weight Absorption</strong> converts that capacity saving into a real decode HBM
                bandwidth speedup; (3) <strong>Decoupled RoPE</strong> keeps Weight Absorption algebraically
                valid in the presence of rotary positional embeddings!
              </Callout>
            </>
          ),
        },
      ],
    },

    /* ----------------------------------------------------------------------
       Section 9.2.2 — SOTA (4 Slides)
       ---------------------------------------------------------------------- */
    {
      id: 'sub-quadratic-ssms-and-hybrids',
      number: '9.2.2',
      title: 'Beyond Quadratic Attention: State Space Models (SSMs) & Hybrids',
      depth: 'sota',
      summary:
        'Why Attention KV-cache grows O(S) forever while State Space Models compress history into a fixed O(1) recurrent state, Mamba selective gating & Mamba-2 Structured State Space Duality (SSD), the honest recall-vs-throughput trade-off, and Hybrid Transformer–SSM architectures.',
      prerequisites: [
        'Self-Attention O(S²) prefill & O(S) KV-cache memory (Ch 4)',
        'GPU SRAM tiling & Tensor Core GEMM efficiency (Ch 5)',
      ],
      terms: [
        'State Space Model (SSM)',
        'Recurrent State (h_t)',
        'Selective SSM (Mamba)',
        'Structured State Space Duality (SSD / Mamba-2)',
        'Associative Recall',
        'Hybrid Transformer–SSM',
      ],
      slides: [
        {
          id: 'ml-ch6-attention-kv-vs-ssm-state',
          title: 'Beyond Quadratic Attention: O(S) KV-Cache vs. O(1) SSM State',
          subtitle: 'Compressing arbitrarily long sequence histories into a fixed-size recurrent state matrix',
          tag: 'Sub-Quadratic Foundations',
          fragments: 2,
          takeaway:
            'Even MLA still grows O(S) linearly with context length—State Space Models break that scaling completely by folding all history into a constant O(1) recurrent state h_t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <AttentionKvVsSsmStateSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.5rem 0.72rem',
                  borderColor: 'var(--teal-border)',
                  background: 'var(--teal-soft)',
                }}
              >
                <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.3rem' }}>
                  Worked 3-Token Scalar SSM Trace — Fixed 1-Slot State vs. Growing KV Cache
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.73rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '0.35rem',
                  }}
                >
                  Setup: h₀ = 0, Ā = 0.5, B̄ = 1.0, C = 1.0, input x = [2, 0, 4] · Rule: h_t = 0.5·h_(t−1) + 1.0·x_t, y_t = h_t
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.45rem',
                    fontSize: '0.73rem',
                  }}
                >
                  {[
                    {
                      step: 't = 1 (x₁ = 2)',
                      calc: 'h₁ = 0.5(0) + 1.0(2) = 2',
                      mem: 'SSM: 1 scalar (2) · Attn: 1 KV pair',
                    },
                    {
                      step: 't = 2 (x₂ = 0)',
                      calc: 'h₂ = 0.5(2) + 1.0(0) = 1',
                      mem: 'SSM: 1 scalar (1) · Attn: 2 KV pairs',
                    },
                    {
                      step: 't = 3 (x₃ = 4)',
                      calc: 'h₃ = 0.5(1) + 1.0(4) = 4.5',
                      mem: 'SSM: 1 scalar (4.5) · Attn: 3 KV pairs',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      style={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        borderRadius: '6px',
                        padding: '0.32rem 0.48rem',
                        lineHeight: 1.4,
                      }}
                    >
                      <div style={{ fontWeight: 700, color: 'var(--teal)' }}>{item.step}</div>
                      <div className="mono" style={{ color: 'var(--text)', fontWeight: 600 }}>
                        {item.calc}
                      </div>
                      <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>
                        {item.mem}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Plain-English Definition of an SSM</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A <strong>State Space Model (SSM)</strong> is a linear recurrence updated once per
                      token: decay the prior summary state <MathFormula tex="\bar{A} h_{t-1}" />, mix in
                      the new token <MathFormula tex="\bar{B} x_t" />, and read out{' '}
                      <MathFormula tex="y_t = C h_t" />. Think of <MathFormula tex="h_t" /> as a{' '}
                      <strong>fixed-size rolling scratchpad</strong> instead of an ever-growing transcript!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">Wait—Doesn&apos;t Recurrence Break GPU Training?</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Unlike non-linear RNNs (LSTM/GRU), an SSM recurrence is <strong>linear</strong> in{' '}
                      <MathFormula tex="h_{t-1}" />! Because linear transitions compose associatively—
                      <MathFormula tex="A_2(A_1 h_0 + B_1 x_1) + B_2 x_2 = (A_2 A_1)h_0 + \dots" />—a binary
                      tree reduction (<strong>parallel scan</strong>) computes all <MathFormula tex="S" />{' '}
                      states in <strong className="mono">O(S)</strong> work and{' '}
                      <strong className="mono">O(log S)</strong> depth, while decode runs in{' '}
                      <strong className="mono">O(1)</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk the comparison diagram (top):</strong>
              </p>
              <ul>
                <li>
                  <strong>Left (amber) — Transformer Attention:</strong> Appends a new{' '}
                  <code className="mono">k_t v_t</code> block onto an ever-growing tape{' '}
                  <code className="mono">k₁v₁ … k_S v_S</code>. Every new query{' '}
                  <MathFormula tex="q_t" /> scans the entire KV cache (<MathFormula tex="O(S^2)" /> prefill,{' '}
                  <MathFormula tex="O(S)" /> decode reads), buying <strong>PERFECT</strong> verbatim recall.
                </li>
                <li>
                  <strong>Right (teal) — State Space Model:</strong> Feeds token <MathFormula tex="x_t" />{' '}
                  into a single fixed-size state box <MathFormula tex="h_t = \bar{A} h_{t-1} + \bar{B} x_t" />{' '}
                  and reads out <MathFormula tex="y_t = C h_t" />. State footprint at{' '}
                  <code className="mono">S = 1,000,000</code> equals state footprint at{' '}
                  <code className="mono">S = 10</code> (<MathFormula tex="O(S)" /> prefill via parallel
                  scan / chunked SSD, <MathFormula tex="O(1)" /> decode)—at the cost of{' '}
                  <strong>LOSSY</strong> history compression.
                </li>
              </ul>
              <p>
                <strong>Walk the 3-token scalar trace step-by-step:</strong> Setting{' '}
                <MathFormula tex="h_0 = 0,\; \bar{A} = 0.5,\; \bar{B} = 1.0,\; C = 1.0" /> and input{' '}
                <code className="mono">x = [2, 0, 4]</code>:
              </p>
              <ul>
                <li>
                  <strong>t = 1 (x₁ = 2):</strong>{' '}
                  <MathFormula tex="h_1 = 0.5(0) + 1.0(2) = 2" />, <MathFormula tex="y_1 = 2" />. Memory:
                  1 scalar (SSM) vs. 1 KV pair (Attention).
                </li>
                <li>
                  <strong>t = 2 (x₂ = 0):</strong>{' '}
                  <MathFormula tex="h_2 = 0.5(2) + 1.0(0) = 1" />, <MathFormula tex="y_2 = 1" />. The old
                  token <code className="mono">x₁ = 2</code> is already decayed by half and blended into the
                  same single slot—while Attention now holds 2 verbatim pairs.
                </li>
                <li>
                  <strong>t = 3 (x₃ = 4):</strong>{' '}
                  <MathFormula tex="h_3 = 0.5(1) + 1.0(4) = 4.5" />, <MathFormula tex="y_3 = 4.5" />. Check
                  the unrolled sum: <MathFormula tex="0.5^2(2) + 0.5(0) + 1.0(4) = 0.5 + 0 + 4 = 4.5" />.
                  Notice how the SSM overwrote that <strong>1 scalar slot</strong> in place, whereas
                  Attention grew to 3 pairs (and keeps growing linearly to <MathFormula tex="S" />)!
                </li>
              </ul>
              <p>
                Notice the progression across Chapters 4–9:
              </p>
              <ul>
                <li>
                  <strong>Standard MHA (Ch 4):</strong> <MathFormula tex="O(S^2)" /> prefill,{' '}
                  <MathFormula tex="O(S)" /> KV cache (huge constant factor).
                </li>
                <li>
                  <strong>GQA (Ch 4) &amp; DeepSeek MLA (9.2.1):</strong> Shrink the KV-cache constant factor
                  by 8×–57×, <em>but memory still grows linearly <MathFormula tex="O(S)" /> forever</em>!
                </li>
                <li>
                  <strong>State Space Models (SSMs):</strong> Eliminate the KV cache completely. State size
                  per sequence is a tiny <strong>constant <MathFormula tex="O(1)" /></strong> (e.g., state
                  expansion <MathFormula tex="N = 16\text{–}128" /> per channel)—whether the user sends 1K
                  tokens or 1,000,000 tokens!
                </li>
              </ul>
              <Callout kind="invariant" title="From Control Theory to Discretized Sequence Recurrence">
                In continuous time, an SSM is the differential equation{' '}
                <MathFormula tex="h'(t) = A h(t) + B x(t),\; y(t) = C h(t)" />. To apply it to discrete
                tokens, we hold each input <MathFormula tex="x(t)" /> piecewise-constant across a step size{' '}
                <MathFormula tex="\Delta" /> (called <strong>Zero-Order Hold</strong>) and integrate the
                linear ODE analytically. That yields the matrix exponential{' '}
                <MathFormula tex="\bar{A} = \exp(\Delta A)" />—which turns continuous decay rate{' '}
                <MathFormula tex="A" /> into a discrete per-token retention multiplier between 0 and 1—and{' '}
                <MathFormula tex="\bar{B} \approx \Delta B" />, giving{' '}
                <MathFormula tex="h_t = \bar{A} h_{t-1} + \bar{B} x_t" />.
              </Callout>
            </>
          ),
          terms: ['State Space Model (SSM)', 'Recurrent State (h_t)'],
          references: [
            {
              label: 'Efficiently Modeling Long Sequences with Structured State Spaces (S4)',
              authors: 'Gu, Goel, Ré',
              venue: 'ICLR',
              year: 2022,
              note: 'Introduced S4 (HiPPO-initialized linear time-invariant SSMs) for O(S log S) long-range sequence modeling.',
            },
            {
              label: 'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
              authors: 'Gu, Dao',
              venue: 'arXiv:2312.00752 / COLM',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-ch6-mamba-selective-ssd',
          title: 'Mamba & Mamba-2: Selective Gating & Structured State Space Duality (SSD)',
          subtitle: 'Making SSM transitions input-dependent (Mamba-1) and unlocking Tensor Core GEMMs (Mamba-2)',
          tag: 'Mamba / Mamba-2',
          takeaway:
            'Mamba makes state retention input-dependent so tokens can selectively remember or forget; Mamba-2 proves duality with masked linear attention so training runs at peak Tensor Core GEMM speed!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="From Fixed LTI SSM (S4) → Selective SSM (Mamba-1) → Tensor-Core SSD (Mamba-2)"
                steps={[
                  {
                    label: 'Why Fixed LTI (Linear Time-Invariant) SSMs Failed Language',
                    tex: String.raw`h_t = \bar{A} h_{t-1} + \bar{B} x_t \quad (\bar{A}, \bar{B}, C \text{ identical for every token!})`,
                    note: 'Early S4 models used fixed transition weights: they could not distinguish a critical variable name from filler whitespace.',
                  },
                  {
                    label: 'Mamba-1 Selection: Input-Dependent Gates (Gu & Dao, 2023)',
                    tex: String.raw`\Delta_t = \text{softplus}(\text{Linear}(x_t)) > 0, \quad B_t = W_B x_t, \quad C_t = W_C x_t`,
                    note: 'softplus(z)=ln(1+e^z) ensures positive step Δ_t: small Δ_t ⇒ Ā_t≈I (ignore filler, keep state!); large Δ_t ⇒ write x_t strongly.',
                  },
                  {
                    label: 'Mamba-2 SSD Duality: Scalar Decay Unlocks Tensor Cores (ICML 2024)',
                    tex: String.raw`A_t = a_t I \implies y = M x, \;\; M_{t,j} = C_t^T \!\left(\prod_{k=j+1}^{t} a_k\right)\! B_j \equiv (L \odot Q K^T) V`,
                    note: 'Proves Selective SSMs and Masked Linear Attention (causal decay mask L) are dual factorizations of the same semiseparable matrix—running 2–8× faster on Tensor Cores!',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Worked 3-Token Selective SSM Trace (<MathFormula tex="N = 2" /> State: <MathFormula tex="h_t = a_t h_{t-1} + b_t x_t" />, start <MathFormula tex="h_0 = [0, 0]" />)
                </div>
                <div className="lab-grid-3" style={{ gap: '0.5rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <div className="mono" style={{ padding: '0.38rem 0.5rem', borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                    <strong style={{ color: 'var(--ok)' }}>t=1: &quot;KEY=7&quot;</strong> x₁=[1, 0]
                    <br />
                    a₁=0.90, b₁=0.90 (write!)
                    <br />
                    h₁ = [<strong>0.90</strong>, 0.00]
                  </div>
                  <div className="mono" style={{ padding: '0.38rem 0.5rem', borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                    <strong style={{ color: 'var(--accent)' }}>t=2: &quot;the&quot;</strong> x₂=[0, 1]
                    <br />
                    a₂=0.98, b₂=0.05 (ignore!)
                    <br />
                    h₂ = [<strong>0.88</strong>, 0.05] (KEY kept!)
                  </div>
                  <div className="mono" style={{ padding: '0.38rem 0.5rem', borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                    <strong style={{ color: 'var(--warn)' }}>t=3: &quot;RESET&quot;</strong> x₃=[0, 1]
                    <br />
                    a₃=0.10, b₃=0.95 (flush!)
                    <br />
                    h₃ = [0.09, <strong>0.96</strong>] (new ctx!)
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Glossary of Terms on This Slide:</strong>
              </p>
              <ul>
                <li>
                  <strong>S4 &amp; LTI:</strong> <em>Structured State Space</em> (Gu, Goel &amp; Ré, ICLR 2022)
                  is <strong>Linear Time-Invariant (LTI)</strong>—its <MathFormula tex="\bar{A}, \bar{B}, C" />{' '}
                  matrices never change with input tokens.
                </li>
                <li>
                  <strong>Softplus (<MathFormula tex="\ln(1+e^z)" />):</strong> Smooth strictly positive
                  activation ensuring discretization step <MathFormula tex="\Delta_t > 0" />.
                </li>
                <li>
                  <strong>Semiseparable Matrix &amp; Masked Linear Attention:</strong> A lower-triangular
                  matrix <MathFormula tex="M" /> whose sub-blocks have low rank <MathFormula tex="N" /> (matching
                  state dim <MathFormula tex="N" />). Writing <MathFormula tex="M = L \odot (Q K^T)" /> where{' '}
                  <MathFormula tex="L_{t,j} = \prod_{k=j+1}^t a_k" /> is a causal scalar decay mask turns the
                  recurrence into <strong>Masked Linear Attention</strong>!
                </li>
              </ul>
              <p>
                <strong>Hardware Shift (Mamba-1 → Mamba-2):</strong> Mamba-1&apos;s parallel scan ran on
                general-purpose <strong>CUDA vector/ALU units</strong> (~67 TFLOP/s FP32 on H100) instead of{' '}
                <strong>Tensor Cores</strong> (~989 TFLOP/s FP16/BF16 — ~15× higher!). By setting{' '}
                <MathFormula tex="A_t = a_t I" />, Mamba-2 runs intra-chunk computation as dense Tensor Core{' '}
                <code>GEMM</code>s and passes a fixed state (e.g., ~0.5–1 MiB/layer vs. hundreds of MiB KV
                cache at 128K!) across chunks.
              </p>
              <Callout kind="research" title="Unifying Attention and SSMs">
                Mamba-2&apos;s SSD theorem showed that Linear Attention (with causal decay mask) and
                Selective SSMs are mathematically dual factorizations of the exact same semiseparable matrix—differing
                only in whether you materialize the quadratic chunk matrix or the linear recurrent state!
              </Callout>
            </>
          ),
          terms: ['Selective SSM (Mamba)', 'Structured State Space Duality (SSD / Mamba-2)'],
          references: [
            {
              label: 'Efficiently Modeling Long Sequences with Structured State Spaces (S4)',
              authors: 'Gu, Goel, Ré',
              venue: 'ICLR',
              year: 2022,
            },
            {
              label: 'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
              authors: 'Gu, Dao',
              venue: 'arXiv:2312.00752 / COLM',
              year: 2024,
            },
            {
              label: 'Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality',
              authors: 'Dao, Gu',
              venue: 'ICML',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-ch6-recall-vs-throughput-hybrids',
          title: 'Honest Trade-Off: Recall vs. Throughput → Hybrid Architectures',
          subtitle: 'Why pure SSMs hit an information-theoretic recall ceiling—and why 7:1 Hybrid Transformer–SSMs win production',
          tag: 'Information Theory & Hybrids',
          fragments: 2,
          takeaway:
            'By the Pigeonhole Principle, a fixed O(1) SSM state cannot losslessly memorize arbitrary 100K-token verbatim lookups—interleaving ~7 Mamba layers per 1 Attention layer captures BOTH 8× smaller KV cache AND near-100% recall.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HybridTransformerSsmStackSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Pure SSMs Struggle on Exact Copying</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Jelassi et al. (ICML 2024) proved that copying or retrieving arbitrary{' '}
                      <MathFormula tex="n" />-bit key-value pairs (e.g., UUIDs or exact code symbols buried
                      80K tokens back) requires state size growing linearly with <MathFormula tex="n" />. A
                      fixed <MathFormula tex="O(1)" /> SSM state inevitably suffers{' '}
                      <strong>associative recall collisions</strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">Production Hybrid Fleet (2024–2026)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Jamba</strong> (AI21, 2024: 7 Mamba : 1 Attention + MoE),{' '}
                      <strong>Nemotron-H</strong> (NVIDIA, 2025: Mamba-2 + periodic full Attention GQA layers + FFN), and{' '}
                      <strong>Qwen3-Next</strong> (2025: 3:1 Gated DeltaNet linear-attn + MoE) slash KV memory{' '}
                      <strong className="mono">4–8×</strong> while keeping verbatim retrieval!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a paper promises &quot;constant <MathFormula tex="O(1)" /> memory and infinite
                context,&quot; apply first-principles information theory:
              </p>
              <Callout kind="invariant" title="The Pigeonhole Ceiling of Fixed-State Models">
                You cannot losslessly pack an arbitrary 128,000-token file of random function names, JSON
                IDs, or phonebook entries into a fixed 1 MiB recurrent state vector without losing bits.
                Attention solves verbatim <strong>Associative Recall</strong> (needle-in-a-haystack, copy,
                exact citation) precisely because its KV cache grows <MathFormula tex="O(S)" /> and keeps
                every past token directly addressable!
              </Callout>
              <p>
                <strong>The Pragmatic Frontier Convergence:</strong> You do <em>not</em> need Attention in
                all 64 layers to achieve exact retrieval! Empirically (<em>Jamba</em>, Lieber et al. 2024;{' '}
                <em>Nemotron-H</em>, 2025), placing full Attention in just <strong>1 out of every 8 layers</strong>{' '}
                (12.5% of layers) while running fast Mamba-2 SSMs in the other 7 layers—often combined with
                Sparse MoE FFNs—delivers:
              </p>
              <ul>
                <li>~8× reduction in KV-cache VRAM (enabling 256K context on a single 80 GB GPU!).</li>
                <li>Up to 3×–5× higher long-context decode throughput at large batch sizes.</li>
                <li>Full Transformer-level accuracy on Needle-in-a-Haystack, RAG, and multi-turn coding!</li>
              </ul>
            </>
          ),
          terms: ['Associative Recall', 'Hybrid Transformer–SSM'],
          references: [
            {
              label: 'Jamba: A Hybrid Transformer-Mamba Language Model',
              authors: 'Lieber et al. (AI21 Labs)',
              venue: 'arXiv:2403.19887 / ICLR',
              year: 2025,
              note: 'Interleaves Mamba, Transformer Attention (7:1 ratio), and MoE layers to cut KV cache 8× while preserving long-context recall.',
            },
            {
              label: 'Repeat After Me: Transformers are Better than State Space Models at Copying',
              authors: 'Jelassi, Brandfonbrener, Kakade, Malach',
              venue: 'ICML',
              year: 2024,
              note: 'Proves fundamental state-capacity separation between Transformers and fixed-state SSMs on verbatim string copying and retrieval.',
            },
          ],
        },
        {
          id: 'ml-ch6-frontier-decision-matrix',
          title: '2025–2026 Frontier Architecture & Sizing Decision Matrix',
          subtitle: 'Comparing Dense, Coarse MoE, Fine-Grained MoE + MLA, and Hybrid SSM/Linear-Attn MoE for Staff/Principal design',
          tag: 'Decision Matrix',
          takeaway:
            'No single architecture wins every regime: Fine-Grained MoE + MLA dominates general frontier serving with DP-Attention + Wide-EP, while Hybrid SSM/Linear-Attn + MoE wins ultra-long-context throughput—provided router precision stays FP32/BF16.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.75rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.74rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1.5px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.35rem 0.45rem' }}>Architecture Class</th>
                      <th style={{ padding: '0.35rem 0.45rem' }}>Params (Total / Active)</th>
                      <th style={{ padding: '0.35rem 0.45rem' }}>KV / State Bytes</th>
                      <th style={{ padding: '0.35rem 0.45rem' }}>Decode Roofline</th>
                      <th style={{ padding: '0.35rem 0.45rem' }}>Interconnect</th>
                      <th style={{ padding: '0.35rem 0.45rem' }}>Exact Recall</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.45rem', fontWeight: 700, color: 'var(--text)' }}>Dense Transformer<br /><span style={{ fontWeight: 400, fontSize: '0.68rem', color: 'var(--text-muted)' }}>Llama-3 70B / 405B</span></td>
                      <td className="mono" style={{ padding: '0.4rem 0.45rem' }}>100% / 100%</td>
                      <td className="mono" style={{ padding: '0.4rem 0.45rem' }}>O(S) GQA-8 (~4 KiB/lay)</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>Compute-bound at moderate B (~150+)</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>TP AllReduce (NVLink)</td>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)', fontWeight: 650 }}>Lossless</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.45rem', fontWeight: 700, color: 'var(--accent)' }}>Coarse MoE<br /><span style={{ fontWeight: 400, fontSize: '0.68rem', color: 'var(--text-muted)' }}>Mixtral 8×7B · Llama 4 iRoPE</span></td>
                      <td className="mono" style={{ padding: '0.4rem 0.45rem' }}>47B / 13B (~28%)</td>
                      <td className="mono" style={{ padding: '0.4rem 0.45rem' }}>O(S) GQA / iRoPE chunked</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>Needs ~4× larger B than Dense</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>TP + small EP (8–16)</td>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)', fontWeight: 650 }}>Lossless (Global layers)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.45rem', fontWeight: 700, color: 'var(--purple)' }}>Fine-Grained MoE + MLA<br /><span style={{ fontWeight: 400, fontSize: '0.68rem', color: 'var(--text-muted)' }}>DeepSeek-V3 / V3.2 (DSA)</span></td>
                      <td className="mono" style={{ padding: '0.4rem 0.45rem' }}>671B / 37B (~5.5%)</td>
                      <td className="mono" style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)' }}>O(S) MLA (1.15 KiB/lay)</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>Needs DP-Attn + Wide-EP (B &gt; 4.7K)</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>Wide-EP All-to-All + EPLB</td>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)', fontWeight: 650 }}>Lossless (full Attn)</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.4rem 0.45rem', fontWeight: 700, color: 'var(--teal)' }}>Hybrid SSM / DeltaNet + MoE<br /><span style={{ fontWeight: 400, fontSize: '0.68rem', color: 'var(--text-muted)' }}>Jamba · Nemotron-H · Qwen3-Next</span></td>
                      <td className="mono" style={{ padding: '0.4rem 0.45rem' }}>80B–397B / 3B–17B</td>
                      <td className="mono" style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)' }}>~75–88% O(1) State + O(S) periodic</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>High batch TPS at 128K–1M ctx</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>EP + light KV paging</td>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)', fontWeight: 650 }}>Near-Lossless (periodic Attn)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                <div className="panel-box" style={{ padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title">2025–2026 Frontier Extensions</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong>Llama 4</strong> interleaves chunked local + global RoPE-free attention (<strong>iRoPE</strong>) with MoE;{' '}
                    <strong>Qwen3-Next / Qwen3.5</strong> combine 3:1 <strong>Gated DeltaNet</strong> linear-attention + MoE;{' '}
                    <strong>DeepSeek Sparse Attention (DSA)</strong> adds a lightning indexer on top of MLA to skip irrelevant KV blocks at 128K+.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title">Numerics &amp; RL Post-Training Caveats</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Keep router <MathFormula tex="W_g" /> in <strong>FP32/BF16</strong> even when expert FFNs run in{' '}
                    <strong>FP8/NVFP4</strong>. During RL post-training (GRPO/PPO), rollout vs. learner kernel mismatches can flip Top-k choices—requiring routing replay or frozen router stabilization.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the matrix left-to-right when sizing a frontier model stack—every row trades{' '}
                <strong>active compute</strong>, <strong>KV/state bytes</strong>, and{' '}
                <strong>interconnect topology</strong> against concurrency and context length:
              </p>
              <ul>
                <li>
                  <strong>Low concurrency / single-node latency:</strong> Dense or moderate Coarse MoE wins
                  because Fine-Grained MoE (<MathFormula tex="E=256" />) stays HBM-bandwidth-bound until
                  batch size reaches thousands of tokens (note the Decode Roofline column: ~4× larger{' '}
                  <code className="mono">B</code> for Coarse MoE, <code className="mono">B &gt; 4.7K</code>{' '}
                  for DeepSeek-V3!).
                </li>
                <li>
                  <strong>High-concurrency cloud APIs:</strong> Fine-Grained MoE + MLA with DP-Attention and
                  Wide-EP (<code className="mono">EP=32..320</code>) + EPLB maximizes tokens/dollar while
                  preserving full lossless attention fidelity at just <code className="mono">1.15 KiB/lay</code>.
                </li>
                <li>
                  <strong>Ultra-long-context coding &amp; agentic workloads (128K–1M):</strong> Hybrid
                  Mamba-2 / Gated DeltaNet + periodic full Attention + MoE stacks shrink KV-cache pressure
                  4×–8× while retaining exact needle/code recall via periodic Attention layers.
                </li>
              </ul>
              <Callout kind="pitfall" title="Precision & Post-Training Trap">
                Even when expert FFNs are quantized to FP8 or NVFP4, keep router matrix{' '}
                <MathFormula tex="W_g" /> in FP32/BF16—tiny logit rounding shifts can flip discrete Top-k
                selections, causing train/inference mismatch and RL (GRPO/PPO) instability unless stabilized
                with routing replay or frozen routers.
              </Callout>
            </>
          ),
          terms: ['Hybrid Transformer–SSM', 'Multi-Head Latent Attention (MLA)'],
        },
        {
          id: 'ml-ch6-ssm-hybrid-check',
          title: 'SOTA Check: Choosing Between MLA, Pure SSM & Hybrid Architectures',
          subtitle: 'Predict → Observe → Explain on selecting a frontier architecture for 128K-context coding agents',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You are architecting a 128K-context production coding agent that must (1) reproduce exact variable names, SHA hashes, and line numbers verbatim from anywhere in a 100K-token repository, AND (2) support high concurrent user batch sizes without hitting KV-cache OOM on fixed GPU HBM."
              prompt="Which architecture choice best satisfies BOTH requirements—and why does a Pure SSM fall short?"
              options={[
                {
                  id: 'a',
                  label: 'Pure Mamba-2 SSM (0 Attention layers): O(1) state guarantees zero KV OOM and lossless verbatim SHA-hash recall',
                  detail: 'Fixed recurrent states never experience associative recall collisions at 128K.',
                },
                {
                  id: 'b',
                  label: 'Standard MHA Dense Transformer (no GQA/MLA): only unshared MHA retains exact verbatim symbol retrieval',
                  detail: 'Compressed latents and hybrid stacks cannot preserve exact symbol lookup.',
                },
                {
                  id: 'c',
                  label: 'DeepSeek MLA or a 7:1 Hybrid Transformer–SSM (periodic full Attention + Mamba-2 layers for ~8× KV savings)',
                  detail: 'Both slash KV memory while retaining direct token-indexed Attention for verbatim recall.',
                },
                {
                  id: 'd',
                  label: 'Sparse MoE with standard MHA: MoE sparsity eliminates the KV cache because only Top-k experts are active',
                  detail: 'Sparsifying the FFN removes per-token Attention KV-cache storage across layers.',
                },
              ]}
              correctId="c"
              explanation="Two frontier architectural paths solve the 128K VRAM + verbatim recall problem: (1) DeepSeek MLA compresses every layer's KV cache by >93% vs. MHA (576 floats/tok) while keeping exact per-token Attention lookup across all layers; (2) Hybrid Transformer–SSM stacks (Jamba / Nemotron-H) replace ~87.5% of layers with constant-memory Mamba-2 SSMs (~8× KV cache reduction) while keeping periodic full Attention layers specifically to preserve exact verbatim Associative Recall (SHA hashes, variable names, code lookups). Pure SSMs fail requirement (1) due to fixed-state compression collisions, while MoE only sparsifies the FFN—not the KV cache!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why distractors fail:</strong> <strong>(a)</strong> ignores the pigeonhole limit—a
                fixed-size SSM state cannot guarantee collision-free storage of arbitrary 100K-token SHA
                hashes; <strong>(b)</strong> keeps verbatim recall but fails requirement (2) because MHA
                KV cache explodes to hundreds of GiB per user; <strong>(d)</strong> confuses FFN sparsity
                with attention memory—Sparse MoE only skips inactive FFN experts, leaving the full MHA KV
                cache untouched!
              </p>
              <p>
                <strong>Chapter 9 Synthesis — How the Pieces Fit Together for Chapter 10:</strong>
              </p>
              <ul>
                <li>
                  <strong>Sparse MoE (Topic 9.1):</strong> Decouples total knowledge capacity (VRAM) from
                  per-token FFN compute (FLOPs).
                </li>
                <li>
                  <strong>DeepSeek MLA &amp; Hybrid SSMs (Topic 9.2):</strong> Slash the remaining KV-cache
                  VRAM &amp; HBM bandwidth wall by 8×–57× while preserving verbatim long-context recall.
                </li>
                <li>
                  <strong>What&apos;s next (Chapter 10 — LLM Inference Engines):</strong> Even with MoE + MLA,
                  how do serving systems like <em>vLLM</em> and <em>SGLang</em> schedule thousands of
                  variable-length prompts without memory fragmentation or Prefill-blocking-Decode stalls?
                  Enter <strong>Continuous Batching</strong>, <strong>PagedAttention</strong>, and{' '}
                  <strong>Disaggregated Prefill/Decode</strong>!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
