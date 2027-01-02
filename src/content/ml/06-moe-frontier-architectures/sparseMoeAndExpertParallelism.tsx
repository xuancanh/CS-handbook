import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { MoeRoutingLoadLab } from './labs/MoeRoutingLoadLab';

/* ============================================================================
   Custom SVGs for Topic 9.1 (Sparse MoE & Expert Parallelism)
   ============================================================================ */

function DenseVsSparseScalingSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between a Dense 671B FFN activating 100 percent of weights on every token versus a Sparse MoE activating only 37B active parameters per token"
    >
      {/* Left: Dense Transformer FFN */}
      <rect x="14" y="14" width="378" height="192" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="30" y="36" fontSize="11" fontWeight="700" fill="var(--danger)">
        Dense Transformer (e.g., 671B Dense FFN)
      </text>
      <text x="30" y="52" fontSize="8.8" fill="var(--text-secondary)">
        100% of FFN weights loaded &amp; multiplied on EVERY token (even &quot;the&quot; or &quot;,&quot;)
      </text>

      {/* Monolithic Dense Matrix Block */}
      <rect x="34" y="68" width="216" height="84" rx="7" fill="var(--danger)" opacity="0.18" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="142" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Monolithic SwiGLU FFN
      </text>
      <text x="142" y="120" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        100% Active Weights
      </text>
      <text x="142" y="136" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~1,342 GFLOPs / token!
      </text>

      {/* Dense Cost Badges */}
      <rect x="266" y="68" width="112" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="322" y="84" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Knowledge Capacity</text>
      <text x="322" y="99" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">671B params</text>

      <rect x="266" y="114" width="112" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="322" y="130" textAnchor="middle" fontSize="8.2" fill="var(--danger)">Compute / Token</text>
      <text x="322" y="145" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">671B (100%)</text>

      <text x="30" y="180" fontSize="8.8" fontWeight="600" fill="var(--danger)">
        Wall: 10× more knowledge ⇒ 10× FLOPs &amp; 10× HBM read traffic per token.
      </text>

      {/* Right: Sparse MoE FFN */}
      <rect x="412" y="14" width="394" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="428" y="36" fontSize="11" fontWeight="700" fill="var(--ok)">
        Sparse MoE (e.g., DeepSeek-V3: 671B Total / 37B Active)
      </text>
      <text x="428" y="52" fontSize="8.8" fill="var(--text-secondary)">
        Router wakes only Top-k specialist FFNs per token; all others stay idle (0 FLOPs)
      </text>

      {/* 8 Small Expert Slices (only 2 lit) */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const active = i === 1 || i === 5;
        const x = 428 + (i % 4) * 58;
        const y = 68 + Math.floor(i / 4) * 44;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width="50"
              height="36"
              rx="5"
              fill={active ? 'var(--ok)' : 'var(--bg-elevated)'}
              opacity={active ? 0.92 : 0.6}
              stroke={active ? 'var(--ok)' : 'var(--border-strong)'}
              strokeDasharray={active ? undefined : '3 2'}
              strokeWidth={active ? 1.8 : 1.1}
            />
            <text
              x={x + 25}
              y={y + 16}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={active ? '#ffffff' : 'var(--text-muted)'}
            >
              E{i}
            </text>
            <text
              x={x + 25}
              y={y + 29}
              textAnchor="middle"
              fontSize="7.4"
              fontFamily="var(--font-mono)"
              fill={active ? '#ffffff' : 'var(--text-faint)'}
            >
              {active ? 'RUN' : 'idle'}
            </text>
          </g>
        );
      })}

      {/* Sparse Cost Badges */}
      <rect x="674" y="68" width="118" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="733" y="84" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Total VRAM Params</text>
      <text x="733" y="99" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">671B (100%)</text>

      <rect x="674" y="114" width="118" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="733" y="130" textAnchor="middle" fontSize="8.2" fill="var(--ok)">Active FLOPs/Token</text>
      <text x="733" y="145" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">37B (~5.5%)</text>

      <text x="428" y="180" fontSize="8.8" fontWeight="600" fill="var(--ok)">
        Breakthrough: Decouples model capacity (VRAM) from per-token compute (FLOPs)!
      </text>
    </svg>
  );
}

function SparseMoeLayerArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Sparse Mixture of Experts Transformer layer diagram showing token hidden state entering a lightweight Router that selects Top-2 of 4 Expert FFNs and combines their outputs"
    >
      <defs>
        <marker id="moeArrAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="moeArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="moeArrMuted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-faint)" />
        </marker>
      </defs>

      {/* Input Token Hidden State */}
      <rect x="14" y="80" width="112" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="70" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Token State x</text>
      <text x="70" y="120" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">x ∈ ℝ^(d_model)</text>
      <text x="70" y="135" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Post-Attention</text>

      {/* Router / Gate Box */}
      <rect x="170" y="20" width="160" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="250" y="40" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Learned Router (Gate)
      </text>
      <text x="250" y="57" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        g(x) = TopK(softmax(x·W_g))
      </text>
      <text x="250" y="74" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Tiny linear layer (&lt;0.1% FLOPs)
      </text>

      {/* Arrow x -> Router */}
      <path d="M 126 96 L 166 64" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#moeArrAccent)" />

      {/* 4 Experts Stack */}
      {[
        { id: 0, label: 'Expert E₀ (Systems)', active: true, weight: 'g₀ = 0.80', y: 18 },
        { id: 1, label: 'Expert E₁ (Math)', active: false, weight: 'masked (0)', y: 70 },
        { id: 2, label: 'Expert E₂ (Prose)', active: true, weight: 'g₂ = 0.20', y: 122 },
        { id: 3, label: 'Expert E₃ (SQL)', active: false, weight: 'masked (0)', y: 174 },
      ].map((exp) => (
        <g key={exp.id}>
          <rect
            x="408"
            y={exp.y}
            width="172"
            height="42"
            rx="7"
            fill={exp.active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={exp.active ? 'var(--ok)' : 'var(--border-strong)'}
            strokeDasharray={exp.active ? undefined : '4 3'}
            strokeWidth={exp.active ? 1.8 : 1.2}
          />
          <text
            x="494"
            y={exp.y + 18}
            textAnchor="middle"
            fontSize="9.6"
            fontWeight="700"
            fill={exp.active ? 'var(--ok)' : 'var(--text-muted)'}
          >
            {exp.label}
          </text>
          <text
            x="494"
            y={exp.y + 33}
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="var(--font-mono)"
            fill={exp.active ? 'var(--text)' : 'var(--text-faint)'}
          >
            {exp.active ? `SwiGLU FFN · ${exp.weight}` : 'Skipped (0 FLOPs)'}
          </text>

          {/* Route line from x/Router to Expert */}
          <path
            d={`M 330 ${exp.active ? 56 : 68} C 365 ${exp.active ? 56 : 110}, 372 ${exp.y + 21}, 404 ${exp.y + 21}`}
            fill="none"
            stroke={exp.active ? 'var(--ok)' : 'var(--text-faint)'}
            strokeWidth={exp.active ? 1.9 : 1}
            strokeDasharray={exp.active ? undefined : '3 3'}
            markerEnd={exp.active ? 'url(#moeArrOk)' : 'url(#moeArrMuted)'}
          />

          {/* Output line from active experts to weighted sum */}
          {exp.active && (
            <path
              d={`M 580 ${exp.y + 21} C 618 ${exp.y + 21}, 624 113, 654 113`}
              fill="none"
              stroke="var(--ok)"
              strokeWidth="1.9"
              markerEnd="url(#moeArrOk)"
            />
          )}
        </g>
      ))}

      {/* Direct token feed indicator into dispatch */}
      <path d="M 126 118 L 352 118 L 352 143 L 404 143" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 2" markerEnd="url(#moeArrAccent)" />
      <text x="242" y="132" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Token vector x dispatched ONLY to selected Top-k experts
      </text>

      {/* Weighted Combine Box */}
      <rect x="658" y="76" width="148" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="732" y="99" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Weighted Combine
      </text>
      <text x="732" y="117" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        y = 0.80·E₀ + 0.20·E₂
      </text>
      <text x="732" y="136" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        + Residual skip (+ x)
      </text>
    </svg>
  );
}

function AuxLossVsBiasControlSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between Auxiliary Loss load balancing causing gradient interference versus DeepSeek-V3 Auxiliary-Loss-Free Dynamic Bias Routing"
    >
      {/* Left: Aux Loss */}
      <rect x="12" y="12" width="386" height="180" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        Classic Approach: Auxiliary Loss (L_total = L_CE + α·L_aux)
      </text>

      <rect x="28" y="48" width="154" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="105" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">Language Loss ∇L_CE</text>
      <text x="105" y="82" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">&quot;Route token to best expert&quot;</text>

      <rect x="226" y="48" width="156" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="304" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">Balance Loss α·∇L_aux</text>
      <text x="304" y="82" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">&quot;Force uniform expert counts&quot;</text>

      <text x="204" y="75" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">⚔</text>

      <rect x="52" y="112" width="304" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="204" y="130" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Router Weights W_g Receive Conflicting Gradients!
      </text>
      <text x="204" y="144" textAnchor="middle" fontSize="8" fill="var(--warn)">
        High α ⇒ balanced GPUs, worse perplexity · Low α ⇒ routing collapse
      </text>

      <text x="28" y="176" fontSize="8.3" fill="var(--text-secondary)">
        Couples hardware load balancing directly into the backpropagation objective.
      </text>

      {/* Right: DeepSeek-V3 Aux-Loss-Free Bias */}
      <rect x="416" y="12" width="392" height="180" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="432" y="34" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        DeepSeek-V3: Aux-Loss-Free Dynamic Bias Routing
      </text>

      <rect x="432" y="48" width="170" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="517" y="66" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--ok)">1. Selection Score (Biased)</text>
      <text x="517" y="83" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        TopK( s_i,t + b_i )
      </text>

      <rect x="622" y="48" width="170" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="707" y="66" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--accent)">2. Combine Weight (Pure!)</text>
      <text x="707" y="83" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        g_i,t = s_i,t / Σ s_j,t
      </text>

      <rect x="432" y="110" width="360" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="612" y="128" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--purple)">
        3. Post-Step Controller (Outside Autodiff Graph — Zero Gradient!)
      </text>
      <text x="612" y="144" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        if overload(E_i): b_i ← b_i − γ   |   if underload(E_i): b_i ← b_i + γ
      </text>

      <text x="432" y="176" fontSize="8.3" fontWeight="600" fill="var(--ok)">
        Pure ∇L_CE gradients + smooth load balance = better perplexity AND balanced GPUs!
      </text>
    </svg>
  );
}

function CapacityDroppingVsMegaBlocksSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between fixed capacity factor padded buffers that drop overflow tokens versus MegaBlocks dropless block-sparse grouped GEMM"
    >
      {/* Left: Static Fixed Capacity Buffer */}
      <rect x="12" y="12" width="388" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="34" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Static Fixed-Capacity Buffers (CF = 1.25 ⇒ C = 5 slots)
      </text>

      {[
        { name: 'E0', load: 7, y: 50 },
        { name: 'E1', load: 2, y: 86 },
        { name: 'E2', load: 5, y: 122 },
      ].map((row) => (
        <g key={row.name}>
          <text x="28" y={row.y + 18} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.name}
          </text>
          {[0, 1, 2, 3, 4, 5, 6].map((slot) => {
            const x = 60 + slot * 44;
            const isOverCap = slot >= 5;
            const isFilled = slot < row.load;
            if (isOverCap && !isFilled) return null;

            const fill = isOverCap
              ? 'var(--danger-soft)'
              : isFilled
              ? 'var(--accent-soft)'
              : 'var(--bg-elevated)';
            const stroke = isOverCap
              ? 'var(--danger)'
              : isFilled
              ? 'var(--accent)'
              : 'var(--warn)';

            return (
              <g key={slot}>
                <rect
                  x={x}
                  y={row.y}
                  width="38"
                  height="26"
                  rx="4"
                  fill={fill}
                  stroke={stroke}
                  strokeDasharray={!isFilled || isOverCap ? '3 2' : undefined}
                  strokeWidth="1.4"
                />
                <text
                  x={x + 19}
                  y={row.y + 16}
                  textAnchor="middle"
                  fontSize="7.6"
                  fontFamily="var(--font-mono)"
                  fontWeight="650"
                  fill={isOverCap ? 'var(--danger)' : isFilled ? 'var(--accent)' : 'var(--warn)'}
                >
                  {isOverCap ? 'DROP' : isFilled ? `tok` : 'PAD 0'}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      {/* Capacity cap vertical divider */}
      <line x1="278" y1="44" x2="278" y2="154" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" />
      <text x="284" y="152" fontSize="7.8" fontWeight="700" fill="var(--danger)">Cap C=5</text>
      <text x="28" y="178" fontSize="8.3" fill="var(--text-secondary)">
        Lose-lose: Overloaded experts DROP tokens; underloaded experts waste FLOPs on PAD 0.
      </text>

      {/* Right: MegaBlocks Block-Sparse / Grouped GEMM */}
      <rect x="416" y="12" width="392" height="182" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="432" y="34" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Dropless MoE (MegaBlocks / Grouped GEMM — MLSys 2023)
      </text>

      {[
        { name: 'E0 (7 tok)', tiles: 2, y: 50, w: 280 },
        { name: 'E1 (2 tok)', tiles: 1, y: 86, w: 96 },
        { name: 'E2 (5 tok)', tiles: 2, y: 122, w: 204 },
      ].map((row) => (
        <g key={row.name}>
          <text x="432" y={row.y + 17} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.name}
          </text>
          <rect
            x="512"
            y={row.y}
            width={row.w}
            height="26"
            rx="5"
            fill="var(--bg-elevated)"
            stroke="var(--ok)"
            strokeWidth="1.6"
          />
          <text
            x={512 + row.w / 2}
            y={row.y + 16}
            textAnchor="middle"
            fontSize="8.1"
            fontFamily="var(--font-mono)"
            fontWeight="650"
            fill="var(--ok)"
          >
            Packed Tensor Core Block-Sparse Tile ({row.tiles}×)
          </text>
        </g>
      ))}

      <text x="432" y="168" fontSize="8.3" fontWeight="600" fill="var(--ok)">
        Variable-length ragged buckets → 0 Dropped Tokens · ~0 Wasted Padding FLOPs!
      </text>
      <text x="432" y="182" fontSize="7.9" fill="var(--text-secondary)">
        Single fused Grouped GEMM kernel launches across all local experts simultaneously.
      </text>
    </svg>
  );
}

function FineGrainedSharedExpertsSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between Coarse MoE with 8 large experts and DeepSeekMoE Fine-Grained plus Always-On Shared Experts"
    >
      {/* Left: Coarse MoE */}
      <rect x="12" y="12" width="350" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="34" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Coarse MoE (e.g., 8 Experts, Top-2)
      </text>
      <text x="28" y="50" fontSize="8.3" fill="var(--text-muted)">
        Only C(8,2) = 28 combinations · Every expert duplicates common syntax!
      </text>

      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={28 + i * 80}
            y="66"
            width="70"
            height="52"
            rx="6"
            fill={i === 0 || i === 2 ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
            stroke={i === 0 || i === 2 ? 'var(--accent)' : 'var(--border-strong)'}
          />
          <text x={63 + i * 80} y="85" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            E{i}
          </text>
          <text x={63 + i * 80} y="100" textAnchor="middle" fontSize="7.3" fill="var(--warn)">
            Syntax +
          </text>
          <text x={63 + i * 80} y="111" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
            Mixed topics
          </text>
        </g>
      ))}
      <text x="28" y="144" fontSize="8.3" fill="var(--warn)" fontWeight="600">
        1. Knowledge Redundancy: All 8 experts re-learn basic English/syntax.
      </text>
      <text x="28" y="162" fontSize="8.3" fill="var(--warn)" fontWeight="600">
        2. Knowledge Hybridity: Each huge expert mixes unrelated skills.
      </text>
      <text x="28" y="180" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Same parameter budget as Fine-Grained, weaker specialization.
      </text>

      {/* Right: DeepSeekMoE Fine-Grained + Shared */}
      <rect x="382" y="12" width="426" height="182" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="398" y="34" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        DeepSeekMoE: Always-On Shared + Fine-Grained Routed Experts
      </text>
      <text x="398" y="50" fontSize="8.3" fill="var(--text-secondary)">
        DeepSeek-V3: 1 Shared Expert + 256 Fine-Grained Routed (Top-8 active)
      </text>

      {/* Shared Expert Box */}
      <rect x="398" y="64" width="118" height="84" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="457" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Shared Expert(s)
      </text>
      <text x="457" y="100" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        ALWAYS ON (100%)
      </text>
      <text x="457" y="117" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Captures universal
      </text>
      <text x="457" y="130" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        grammar &amp; common facts
      </text>

      {/* Plus symbol */}
      <text x="530" y="112" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--purple)">+</text>

      {/* Fine-grained grid (32 mini cells representing 256 experts, 8 highlighted) */}
      <rect x="544" y="64" width="248" height="84" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="668" y="79" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        256 Fine-Grained Routed Experts (Top-8 Active)
      </text>
      {Array.from({ length: 24 }, (_, idx) => {
        const active = [1, 5, 7, 11, 14, 18, 20, 23].includes(idx);
        const col = idx % 8;
        const row = Math.floor(idx / 8);
        return (
          <rect
            key={idx}
            x={556 + col * 28}
            y={86 + row * 19}
            width="23"
            height="14"
            rx="3"
            fill={active ? 'var(--purple)' : 'var(--bg-subtle)'}
            stroke={active ? 'var(--purple)' : 'var(--border)'}
          />
        );
      })}

      <text x="398" y="168" fontSize="8.4" fontWeight="650" fill="var(--purple)">
        Combinatorial Flexibility: C(256, 8) ≈ 4.1 × 10¹⁴ distinct specialist teams!
      </text>
      <text x="398" y="183" fontSize="7.9" fill="var(--text-secondary)">
        Routed experts drop redundant syntax and focus cleanly on narrow domain skills.
      </text>
    </svg>
  );
}

function DualPipeDeepEpTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Timeline comparing unoverlapped Expert Parallelism with exposed InfiniBand All-to-All stalls versus DeepSeek-V3 DualPipe and DeepEP overlapping Forward and Backward micro-batch stages so Attention precedes Dispatch, Experts, and Combine causally"
    >
      {/* Top: Unoverlapped Naive EP */}
      <rect x="12" y="12" width="796" height="82" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="26" y="30" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Naive Unoverlapped Expert Parallelism (EP=64 across 8 Nodes — InfiniBand 50 GB/s Bottleneck)
      </text>

      <rect x="26" y="42" width="128" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="90" y="64" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--accent)">Attention GEMM</text>

      <rect x="160" y="42" width="186" height="36" rx="5" fill="var(--danger)" opacity="0.2" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="253" y="58" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">IB All-to-All Dispatch</text>
      <text x="253" y="71" textAnchor="middle" fontSize="7.5" fill="var(--danger)">Tensor Cores IDLE!</text>

      <rect x="352" y="42" width="150" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="427" y="64" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--ok)">Expert Grouped GEMM</text>

      <rect x="508" y="42" width="186" height="36" rx="5" fill="var(--danger)" opacity="0.2" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="601" y="58" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">IB All-to-All Combine</text>
      <text x="601" y="71" textAnchor="middle" fontSize="7.5" fill="var(--danger)">Tensor Cores IDLE!</text>

      <text x="748" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~50% Stall!
      </text>

      {/* Bottom: DeepSeek-V3 DualPipe + DeepEP Causal Bidirectional Overlap */}
      <rect x="12" y="108" width="796" height="102" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="26" y="126" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        DeepSeek-V3 DualPipe + DeepEP (Paired Fwd Chunk F &amp; Bwd Chunk B — Causal Order Preserved)
      </text>

      {/* Compute Stream (112 SMs) */}
      <text x="26" y="152" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        112 SMs (Compute)
      </text>
      <rect x="148" y="136" width="132" height="25" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="214" y="152" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">1. Fwd Attn (F)</text>

      <rect x="286" y="136" width="132" height="25" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="352" y="152" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">2. Bwd Experts (B)</text>

      <rect x="424" y="136" width="132" height="25" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="490" y="152" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">3. Fwd Experts (F)</text>

      <rect x="562" y="136" width="132" height="25" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="628" y="152" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">4. Bwd Attn (B)</text>

      {/* Comm Stream (20 SMs DeepEP) */}
      <text x="26" y="186" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        20 SMs (DeepEP)
      </text>
      <rect x="148" y="170" width="132" height="25" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="214" y="186" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)">1. Bwd Dispatch (B) ∥</text>

      <rect x="286" y="170" width="132" height="25" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="352" y="186" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)">2. Fwd Dispatch (F) ∥</text>

      <rect x="424" y="170" width="132" height="25" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="490" y="186" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)">3. Bwd Combine (B) ∥</text>

      <rect x="562" y="170" width="132" height="25" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="628" y="186" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)">4. Fwd Combine (F) ∥</text>

      <text x="752" y="164" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~0% Exposed
      </text>
      <text x="752" y="178" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        F: Attn→Disp→Exp→Comb
      </text>
      <text x="752" y="190" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        B: Disp→Exp→Comb→Attn
      </text>
    </svg>
  );
}

/* ============================================================================
   Topic 9.1 Export: Sparse Mixture-of-Experts & Expert Parallelism
   ============================================================================ */

export const sparseMoeAndExpertParallelismTopic: Topic = {
  id: 'sparse-moe-and-expert-parallelism',
  number: '9.1',
  title: 'Sparse Mixture-of-Experts & Expert Parallelism',
  summary:
    'Decoupling total parameter capacity from per-token compute via conditional routing, solving routing collapse without perplexity penalties, dropless block-sparse GEMMs, and hiding cross-node All-to-All stragglers.',
  status: 'ready',
  sections: [
    /* ----------------------------------------------------------------------
       Section 9.1.1 — Concept (5 Slides)
       ---------------------------------------------------------------------- */
    {
      id: 'sparse-moe-foundations',
      number: '9.1.1',
      title: 'Sparse Mixture-of-Experts Foundations & Routing Collapse',
      depth: 'concept',
      summary:
        'Why dense scaling hits an economic compute wall, how Sparse MoE replaces a monolithic FFN with Top-k routed experts, a worked Top-2 gating calculation, and why naive routers suffer rich-get-richer collapse.',
      prerequisites: [
        'Transformer SwiGLU FFN & Attention blocks (Ch 4)',
        'GEMM FLOPs & HBM bandwidth Roofline (Ch 3–4)',
      ],
      terms: [
        'Sparse Mixture-of-Experts (MoE)',
        'Conditional Computation',
        'Router / Gating Network',
        'Top-k Routing',
        'Active Parameters vs. Total Parameters',
        'Routing Collapse',
      ],
      slides: [
        {
          id: 'ml-ch6-dense-scaling-wall',
          title: 'The Dense Scaling Wall: Coupling Capacity to Compute',
          subtitle: 'Why 10× more factual knowledge forces 10× more FLOPs on every single token in dense LLMs',
          tag: 'Motivation',
          fragments: 2,
          takeaway:
            'In a dense Transformer, parameter capacity and per-token compute are locked 1:1—Sparse MoE breaks that lock by executing only a tiny subset of FFN weights per token.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DenseVsSparseScalingSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Target the FFN (Not Attention)?</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      In modern SwiGLU Transformers (Ch 4), the Feed-Forward Network holds{' '}
                      <strong className="mono">~67%</strong> of all parameters and acts as a massive
                      factual key-value memory—yet operates independently on each token with zero
                      cross-token dependency.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">The Production Economic Reality</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A dense 671B model costs <strong className="mono">~18× more training &amp; prefill FLOPs</strong>{' '}
                      per token than DeepSeek-V3 (671B total / 37B active)—while paying identical FLOPs
                      on trivial punctuation tokens like <code className="mono">&quot;,&quot;</code> as on graduate physics proofs.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk the diagram left-to-right:</strong>
              </p>
              <ul>
                <li>
                  <strong>Left (red) — Dense Transformer monolith:</strong> One giant{' '}
                  <code>Monolithic SwiGLU FFN</code> block lights up <strong>100% of weights</strong> on
                  every single token—burning <code className="mono">~1,342 GFLOPs / token</code> even on{' '}
                  <code>&quot;the&quot;</code> or <code>&quot;,&quot;</code>. The two badges on the right
                  of that panel are locked 1:1: <code className="mono">671B</code> Knowledge Capacity forces{' '}
                  <code className="mono">671B (100%)</code> Compute/Token.
                </li>
                <li>
                  <strong>Right (green) — Sparse MoE:</strong> Splits that monolith into{' '}
                  <strong>8 specialist slices (E0–E7)</strong>. For this token, only{' '}
                  <strong>2 of 8 slices light up</strong> (<code>E1</code> and <code>E5</code> marked{' '}
                  <code>RUN</code>), while the other 6 dashed slices sit <code>idle</code> at 0 FLOPs. The
                  two badges now decouple: Total VRAM Params stays at <code className="mono">671B (100%)</code>,
                  while Active FLOPs/Token drops to <code className="mono">37B (~5.5%)</code>!
                </li>
              </ul>
              <p>
                From Chapters 3 and 4, remember that a dense Transformer applies every weight matrix in every
                layer to every single token. Training compute scales roughly as{' '}
                <MathFormula tex="C \approx 6 N D" /> (Chinchilla law), and inference prefill scales as{' '}
                <MathFormula tex="2 N" /> FLOPs per token, where <MathFormula tex="N" /> is total parameter
                count.
              </p>
              <p>
                That 1:1 coupling creates the <strong>Dense Scaling Wall</strong>: if you want a model to
                memorize 10× more code libraries, rare languages, and scientific facts, you must grow{' '}
                <MathFormula tex="N" /> by 10×—which simultaneously explodes training GPU-hours, serving
                latency, and energy cost per token by 10×.
              </p>
              <Callout kind="invariant" title="Conditional Computation Principle">
                <strong>Conditional Computation</strong> activates only a small, input-dependent fraction of
                a neural network&apos;s parameters for each token. Total model capacity (stored in GPU VRAM)
                scales independently from active FLOPs per token.
              </Callout>
              <Callout kind="production" title="You Still Pay for VRAM!">
                Sparse MoE reduces <em>FLOPs per token</em> dramatically, NOT total model VRAM footprint. All
                671B parameters of DeepSeek-V3 (≈ 671 GB in FP8) must still stay resident across cluster HBM
                because any token in the next micro-batch can route to any expert.
              </Callout>
            </>
          ),
          terms: ['Conditional Computation', 'Active Parameters vs. Total Parameters'],
          references: [
            {
              label: 'Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer',
              authors: 'Shazeer, Mirhoseini, Maziarz, Davis, Le, Hinton, Dean',
              venue: 'ICLR',
              year: 2017,
              note: 'Introduced sparse Top-k gating to scale neural capacity by >1000× with minimal FLOP increase.',
            },
          ],
        },
        {
          id: 'ml-ch6-sparse-moe-architecture',
          title: 'Sparse Mixture-of-Experts (MoE) Defined',
          subtitle: 'Replacing a single monolithic FFN with E specialist FFNs and a lightweight learned Router',
          tag: 'Core Abstraction',
          fragments: 3,
          takeaway:
            'An MoE layer replaces one giant FFN with E parallel Expert FFNs plus a tiny linear Router W_g that activates only the Top-k experts per token.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SparseMoeLayerArchitectureSvg />
              <div className="lab-grid-3">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">1. Expert FFNs (E₀ … Eₑ₋₁)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong className="mono">E</strong> independent SwiGLU feed-forward sub-networks with
                      separate weight matrices. Only the chosen <strong className="mono">k</strong> run.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">2. Router / Gate (W_g)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A single learned projection <MathFormula tex="W_g \in \mathbb{R}^{d_{\text{model}} \times E}" />{' '}
                      scoring how well each expert matches token <MathFormula tex="x" />.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3}>
                  <div className="panel-box">
                    <div className="panel-box-title">3. Frontier Ratios</div>
                    <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Mixtral 8×7B: 46.7B / 12.9B (28%)
                      <br />
                      DeepSeek-V3: 671B / 37B (5.5%)
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This diagram zooms into <em>how</em> the 2-of-8 lit slices from the previous slide
                (<code>DenseVsSparseScalingSvg</code>) actually execute for a single post-Attention token
                vector <MathFormula tex="x \in \mathbb{R}^{d_{\text{model}}}" />:
              </p>
              <ul>
                <li>
                  <strong>Input &amp; Router (left):</strong> Token <MathFormula tex="x" /> feeds into the
                  purple <code>Learned Router (Gate)</code> box, which computes{' '}
                  <MathFormula tex="g(x) = \text{TopK}(\text{softmax}(x W_g))" /> in{' '}
                  <code className="mono">&lt;0.1%</code> of one FFN&apos;s FLOPs.
                </li>
                <li>
                  <strong>Sparse Expert Execution (center):</strong> Only the green selected boxes run—here{' '}
                  <code>E₀ (Systems)</code> (<code className="mono">g₀ = 0.80</code>) and{' '}
                  <code>E₂ (Prose)</code> (<code className="mono">g₂ = 0.20</code>). Notice the dashed arrow
                  showing <MathFormula tex="x" /> is dispatched <em>only</em> to those Top-k experts, while
                  dashed gray boxes <code>E₁ (Math)</code> and <code>E₃ (SQL)</code> are skipped at{' '}
                  <code className="mono">0 FLOPs</code>.
                </li>
                <li>
                  <strong>Weighted Combine (right):</strong> The two active outputs merge into{' '}
                  <MathFormula tex="y = 0.80 \cdot E_0 + 0.20 \cdot E_2" />, then rejoin the Transformer
                  residual stream (<code className="mono">+ x</code>).
                </li>
              </ul>
              <p>
                A <strong>Sparse Mixture-of-Experts (MoE)</strong> Transformer keeps the Multi-Head /
                Grouped-Query / Latent Attention sub-layer identical to Chapter 4, and replaces the dense
                Feed-Forward Network (FFN) in some or all layers with two components:
              </p>
              <ul>
                <li>
                  <strong>Experts (<MathFormula tex="E_0, \dots, E_{E-1}" />):</strong> Independent FFN
                  blocks (e.g., SwiGLU MLPs). Note that &quot;experts&quot; are <em>not</em> hand-labeled
                  as &quot;Python&quot; or &quot;Physics&quot;—their specialization emerges automatically from
                  end-to-end gradient descent (and often corresponds to syntactic roles, token prefixes, or
                  sub-domains).
                </li>
                <li>
                  <strong>Router / Gating Network (<MathFormula tex="W_g" />):</strong> A tiny linear matrix
                  multiplying token hidden state <MathFormula tex="x \in \mathbb{R}^{d}" /> into{' '}
                  <MathFormula tex="E" /> scalar logits, followed by <code>Top-k</code> selection and
                  normalization.
                </li>
              </ul>
              <Callout kind="research" title="Switch Transformer (k=1) vs. Top-2 / Top-8">
                Shazeer et al. (ICLR 2017) used Top-2 routing to guarantee non-zero gradients comparing at
                least two experts per token. Fedus et al. (JMLR 2022, <em>Switch Transformers</em>) showed
                that even <strong>Top-1 routing</strong> trains stably while halving router compute and
                communication volume, whereas modern frontier models (Mixtral Top-2, DeepSeek-V3 Top-8 of
                256) favor higher <MathFormula tex="k" /> with smaller fine-grained experts.
              </Callout>
            </>
          ),
          terms: ['Sparse Mixture-of-Experts (MoE)', 'Router / Gating Network', 'Top-k Routing'],
          references: [
            {
              label: 'Adaptive Mixtures of Local Experts',
              authors: 'Jacobs, Jordan, Nowlan, Hinton',
              venue: 'Neural Computation',
              year: 1991,
              note: 'Original Mixture-of-Experts formulation combining gating networks with specialized sub-networks.',
            },
            {
              label: 'Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity',
              authors: 'Fedus, Zoph, Shazeer',
              venue: 'JMLR',
              year: 2022,
            },
            {
              label: 'Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer',
              authors: 'Shazeer et al.',
              venue: 'ICLR',
              year: 2017,
            },
          ],
        },
        {
          id: 'ml-ch6-worked-top2-gating',
          title: 'Worked Top-2 Gating Calculation (By Hand)',
          subtitle: 'Tracing exact router logits, Top-2 masking, softmax weights, and sparse combine for one token',
          tag: 'Worked Example',
          takeaway:
            'Only the Top-k experts are evaluated; unselected experts are masked to −∞ before softmax so they incur zero FFN FLOPs and receive zero gradient for that token.',
          visual: (
            <Derivation
              title="Top-2 MoE Forward Pass for Token x = &quot;malloc&quot; (E = 4 Experts, k = 2)"
              steps={[
                {
                  label: 'Router Linear Projection (Compute Raw Affinity Logits)',
                  tex: String.raw`z = x W_g = \begin{bmatrix} 2.4 & -0.6 & 1.0 & 0.2 \end{bmatrix} \in \mathbb{R}^{4}`,
                  note: 'Costs only 2·d_model·E FLOPs (for d=4096, E=8: 65K FLOPs—less than 0.01% of one FFN pass).',
                },
                {
                  label: 'Sparse Top-2 Masking (Pick Largest k = 2 Indices)',
                  tex: String.raw`\text{TopK}(z, 2) = \{0, 2\} \implies \tilde{z} = \begin{bmatrix} 2.4 & -\infty & 1.0 & -\infty \end{bmatrix}`,
                  note: 'Experts E₁ (−0.6) and E₃ (0.2) are dropped completely: they are never invoked and execute 0 FLOPs.',
                },
                {
                  label: 'Renormalized Gating Weights (Softmax over Active Top-2)',
                  tex: String.raw`g_0 = \frac{e^{2.4}}{e^{2.4}+e^{1.0}} = \frac{11.023}{13.741} \approx 0.802, \quad g_2 = \frac{e^{1.0}}{e^{2.4}+e^{1.0}} \approx 0.198`,
                  note: 'Gate weights sum to 1.0 across active experts, keeping activation variance stable into the residual stream.',
                },
                {
                  label: 'Sparse Expert Execution & Weighted Combine',
                  tex: String.raw`y = \sum_{i \in \text{TopK}(z, 2)} g_i(x) \cdot E_i(x) = 0.802 \cdot E_0(x) + 0.198 \cdot E_2(x)`,
                  note: 'Notice g_i(x) multiplies E_i(x): during backprop, ∂L/∂g_i flows directly through the router weights W_g!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four lines above carefully—this entire equation{' '}
                <MathFormula tex="y = \sum_{i \in \text{TopK}} g_i(x) E_i(x)" /> is the heart of every
                production MoE model.
              </p>
              <p>
                <strong>How does the router learn if Top-k is discrete?</strong> Because the continuous gate
                value <MathFormula tex="g_i(x)" /> scales expert <MathFormula tex="E_i(x)" />&apos;s output,
                backpropagation computes <MathFormula tex="\frac{\partial L}{\partial g_i} = \frac{\partial L}{\partial y} \cdot E_i(x)" />.
                If expert <MathFormula tex="E_0" /> produces a vector aligned with decreasing the loss,{' '}
                <MathFormula tex="W_g" /> gets nudged to give <MathFormula tex="E_0" /> an even higher score
                on similar tokens!
              </p>
              <Callout kind="production" title="Softmax vs. Sigmoid + L1 Normalization (DeepSeek-V3)">
                Classic MoE (Mixtral, Switch) normalizes logits via <strong>Softmax</strong>. DeepSeek-V3
                instead scores each expert independently using a <strong>Sigmoid</strong>{' '}
                (<MathFormula tex="\sigma(z) = \frac{1}{1+e^{-z}} \in (0,1)" />) over the dot product between
                token <MathFormula tex="x_t" /> and expert centroid vector <MathFormula tex="e_i" /> (column{' '}
                <MathFormula tex="i" /> of router matrix <MathFormula tex="W_g" />):{' '}
                <MathFormula tex="s_{i,t} = \sigma(x_t \cdot e_i)" />. It then applies{' '}
                <strong>L1 normalization</strong> across only the Top-8 winners (dividing each selected{' '}
                <MathFormula tex="s_{i,t}" /> by their sum <MathFormula tex="\sum_{j \in \text{TopK}} s_{j,t}" />{' '}
                so weights sum to 1), avoiding winner-take-all Softmax competition when multiple experts apply.
              </Callout>
            </>
          ),
          terms: ['Top-k Routing', 'Router / Gating Network'],
        },
        {
          id: 'ml-ch6-routing-collapse',
          title: 'The Routing Collapse Failure Mode (Rich-Get-Richer)',
          subtitle: 'Why naive Top-k training spontaneously kills E − 1 experts and collapses into a dense model',
          tag: 'Failure Mode',
          takeaway:
            'Without explicit load balancing, positive gradient feedback drives 90%+ of tokens to a single "winner" expert while leaving the remaining experts untrained and dead.',
          visual: (
            <StateTrace
              title="Naive Top-1 / Top-2 MoE Training Without Load Balancing (E = 8 Experts)"
              columns={['Training State / Metric', 'Observed Value', 'Feedback Transition']}
              steps={[
                {
                  label: 'Step 0 (Random Init)',
                  summary:
                    'All 8 experts start with random weights. Random router noise gives Expert E1 a tiny accidental edge (15% of tokens vs. 12.5% average).',
                  status: 'normal',
                  state: {
                    'E1 Token Share': '15.0% (slightly above 12.5% mean)',
                    'E2..E7 Avg Share': '12.1% each',
                    'E1 Gradient Steps': '1.2× faster weight convergence',
                    'Effective Capacity': '8 / 8 experts alive',
                  },
                },
                {
                  label: 'Step 50 (Early Advantage)',
                  summary:
                    'Because E1 saw more tokens, E1 learns lower-loss representations faster. The router notices E1 lowers cross-entropy and routes even more tokens to E1.',
                  status: 'normal',
                  state: {
                    'E1 Token Share': '34.0% (pulling ahead)',
                    'E2..E7 Avg Share': '9.4% each',
                    'E1 Gradient Steps': '3.6× more updates than siblings',
                    'Effective Capacity': '6 / 8 experts learning',
                  },
                },
                {
                  label: 'Step 500 (Snowball Loop)',
                  summary:
                    'Unselected experts receive almost zero gradients and stay near-random noise. Routing a token to a random expert spikes loss—so the router avoids them completely!',
                  status: 'fault',
                  state: {
                    'E1 Token Share': '76.0% (runaway winner)',
                    'E2..E7 Avg Share': '3.4% each (starving)',
                    'E1 Gradient Steps': '22× more updates',
                    'Effective Capacity': '2 / 8 experts alive',
                  },
                },
                {
                  label: 'Step 5,000 (Total Collapse)',
                  summary:
                    'Routing Collapse complete: 92% of tokens pile onto E1. You pay 8× VRAM for 8 experts, get 1-expert dense quality, and trigger a catastrophic straggler stall on E1’s GPU!',
                  status: 'fault',
                  state: {
                    'E1 Token Share': '92.0% (MONOPOLY)',
                    'E2..E7 Avg Share': '1.1% each (DEAD EXPERTS)',
                    'E1 Gradient Steps': '80×+ skew',
                    'Effective Capacity': '1 / 8 experts (87.5% VRAM wasted!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Routing Collapse</strong> is the #1 training failure mode of Sparse MoE. It is a
                classic <em>self-reinforcing rich-get-richer feedback loop</em>:
              </p>
              <ol>
                <li>Random initialization makes one expert <MathFormula tex="E_1" /> slightly better on step 1.</li>
                <li>The router sends <MathFormula tex="E_1" /> slightly more tokens.</li>
                <li>More tokens ⇒ more gradient updates ⇒ <MathFormula tex="E_1" /> improves faster than its siblings.</li>
                <li>Better loss on <MathFormula tex="E_1" /> ⇒ router sends even more tokens to <MathFormula tex="E_1" />.</li>
                <li>Starved experts never receive gradients, remain random noise forever, and become permanently dead.</li>
              </ol>
              <Callout kind="pitfall" title="Double Catastrophe: Quality Collapse + Hardware Collapse">
                Routing collapse ruins <strong>both</strong> model quality (wasting 87.5% of your parameter
                capacity) and distributed systems performance (in Expert Parallelism, every GPU waits at a
                synchronous barrier for the single GPU hosting <MathFormula tex="E_1" />!). Section 9.1.2
                covers how modern systems break this loop.
              </Callout>
            </>
          ),
          terms: ['Routing Collapse'],
          references: [
            {
              label: 'Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer',
              authors: 'Shazeer et al.',
              venue: 'ICLR',
              year: 2017,
              note: 'First documented routing collapse and proposed noisy Top-k gating + importance/load losses.',
            },
          ],
        },
        {
          id: 'ml-ch6-concept-check',
          title: 'Concept Check: Active FLOPs vs. Total VRAM',
          subtitle: 'Predict → Observe → Explain on deploying a 671B-total / 37B-active MoE vs. a 70B Dense model',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Model A: 671B-total / 37B-active FP8 MoE (DeepSeek-V3 scale, 256 experts, Top-8). Model B: 70B Dense FP8 LLM. Both run on 80 GiB H100 GPUs."
              prompt="Which hardware resource statement is TRUE when comparing Model A (MoE) against Model B (70B Dense)?"
              options={[
                {
                  id: 'a',
                  label: 'Model A fits on one 80 GiB H100 GPU because only 37B active parameters need to stay resident in HBM',
                  detail: 'Inactive experts can stay on CPU RAM and stream over PCIe per token with zero stall.',
                },
                {
                  id: 'b',
                  label: 'Model A runs ~10× MORE FLOPs per token because the router evaluates all 256 experts before masking',
                  detail: 'Every expert runs forward on every token, and outputs are zeroed after FFN execution.',
                },
                {
                  id: 'c',
                  label: 'At batch B = 1, Model A reads all 671B weights from HBM per step even though only 8 experts run',
                  detail: 'GPU kernels always fetch every unchosen expert weight matrix from HBM for uniformity.',
                },
                {
                  id: 'd',
                  label: 'Model A needs ~10× more total HBM VRAM for weights, yet executes ~1.9× FEWER FLOPs per token',
                  detail: 'All 671B weights reside in cluster HBM, while each token activates only 37B weights.',
                },
              ]}
              correctId="d"
              explanation="Sparse MoE decouples total VRAM footprint from per-token FLOPs. All 671B FP8 weights (~671 GB) must stay resident across cluster GPUs (~10× Model B's ~70 GB) because any token can route to any expert. Yet per token, the router selects Top-k experts BEFORE running expert FFNs, so each token executes only 37B active weights (~1.9× fewer FLOPs than 70B dense). Caution on Roofline arithmetic intensity: AI_MoE(B) ≈ 2·B·(k/E) vs. AI_Dense(B) ≈ 2·B. With E=256 and Top-8 (32:1 sparsity), even B=256 yields only 256×8/256 = 8 tokens per expert (AI ≈ 8–16 FLOPs/Byte)—still ~20× below H100's ~295 FLOPs/Byte Ridge Point! Escaping the HBM bandwidth wall during MoE decode requires B > ~4,700 tokens or DP-Attention + Wide-EP (Section 9.1.3)."
            />
          ),
          notes: (
            <>
              <p>
                This distinction—<strong>Total VRAM (671B)</strong> vs. <strong>Per-Token Compute (37B)</strong>
                —explains every major MoE deployment decision you will see in Chapters 9–11:
              </p>
              <ul>
                <li>
                  <strong>Why you cannot shrink GPU count to 1 GPU:</strong> 671B FP8 weights alone require
                  ~671 GB of HBM before KV cache or activations (minimum 1×8-GPU H200 node or 2×8-GPU H100
                  nodes).
                </li>
                <li>
                  <strong>Why MoE beats 70B Dense on cost/token at scale:</strong> Across a large batch,
                  each token consumes only 37B FLOPs instead of 70B (or 671B dense!), slashing $/million
                  tokens dramatically.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },

    /* ----------------------------------------------------------------------
       Section 9.1.2 — Mechanism (5 Slides)
       ---------------------------------------------------------------------- */
    {
      id: 'moe-load-balancing-and-granularity',
      number: '9.1.2',
      title: 'Load Balancing, Dropless MegaBlocks & Fine-Grained Experts',
      depth: 'mechanism',
      summary:
        'Preventing routing collapse with Auxiliary Load-Balancing Loss vs. Auxiliary-Loss-Free Dynamic Bias Routing (DeepSeek-V3), eliminating token dropping via MegaBlocks block-sparse GEMM, and specializing experts with Fine-Grained + Shared design.',
      prerequisites: [
        'Sparse MoE Top-k routing & Routing Collapse (Section 9.1.1)',
        'Tensor Core tiled GEMM efficiency (Ch 5)',
      ],
      terms: [
        'Auxiliary Load-Balancing Loss',
        'Auxiliary-Loss-Free Bias Routing',
        'Capacity Factor (CF)',
        'Token Dropping',
        'Dropless MoE (MegaBlocks)',
        'Grouped GEMM',
        'Fine-Grained Experts',
        'Shared Experts',
      ],
      slides: [
        {
          id: 'ml-ch6-aux-loss-balancing',
          title: 'Fixing Collapse (1): Auxiliary Load-Balancing Loss',
          subtitle: 'The Switch Transformer differentiable penalty—and its unavoidable quality vs. balance trade-off',
          tag: 'Load Balancing',
          takeaway:
            'Auxiliary loss L_aux penalizes uneven expert utilization inside backpropagation, preventing collapse—but tuning α forces a painful trade-off between balanced GPUs and clean language-modeling gradients.',
          visual: (
            <Derivation
              title="Switch Transformer / GShard Auxiliary Load-Balancing Loss (E Experts, Batch of T Tokens)"
              steps={[
                {
                  label: 'Actual Dispatch Fraction fᵢ (Non-Differentiable Count)',
                  tex: String.raw`f_i = \frac{1}{T} \sum_{t=1}^{T} \mathbf{1}\!\left\{\text{token } t \text{ routed to expert } i\right\}`,
                  note: 'Measures what fraction of tokens ACTUALLY landed on expert i. Hard step indicator ⇒ zero gradient directly.',
                },
                {
                  label: 'Mean Router Probability Pᵢ (Differentiable Proxy)',
                  tex: String.raw`P_i = \frac{1}{T} \sum_{t=1}^{T} p_i(x_t), \quad \text{where } p(x_t) = \text{softmax}(x_t W_g)`,
                  note: 'Measures the router’s average probability mass assigned to expert i—smooth and differentiable w.r.t. W_g!',
                },
                {
                  label: 'Combined Auxiliary Penalty (Aligned Lower Bound via Cauchy–Schwarz)',
                  tex: String.raw`\mathcal{L}_{\text{aux}} = \alpha \cdot E \sum_{i=1}^{E} f_i \cdot P_i, \qquad \mathcal{L}_{\text{total}} = \mathcal{L}_{\text{CE}} + \mathcal{L}_{\text{aux}}`,
                  note: 'Since fᵢ counts Top-k hits of P, fᵢ aligns with Pᵢ (fᵢ ≈ Pᵢ) with Σfᵢ = ΣPᵢ = 1. Along fᵢ = Pᵢ, Cauchy–Schwarz gives E·ΣPᵢ² ≥ (ΣPᵢ)² = 1 (equality iff uniform 1/E)!',
                },
                {
                  label: 'Worked E = 4 Numerical Check (Uniform vs. Imbalanced)',
                  tex: String.raw`\text{Uniform: } 4\!\sum (0.25)(0.25) = \mathbf{1.00} \;\text{ vs. }\; f=[0.70,0.20,0.05,0.05],\; P=[0.65,0.20,0.10,0.05] \implies 4(0.5025) = \mathbf{2.01}`,
                  note: 'Imbalanced routing doubles L_aux from 1.00α to 2.01α, pushing gradients down on E₀ (f₀=0.70) and up on starved E₂, E₃.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                For five years (2020–2024), the standard cure for Routing Collapse was adding the{' '}
                <strong>Auxiliary Load-Balancing Loss</strong> (introduced in GShard and simplified in Switch
                Transformer) directly to the cross-entropy training objective:{' '}
                <MathFormula tex="\mathcal{L}_{\text{total}} = \mathcal{L}_{\text{CE}} + \mathcal{L}_{\text{aux}}" />.
              </p>
              <p>
                Why multiply non-differentiable <MathFormula tex="f_i" /> by differentiable{' '}
                <MathFormula tex="P_i" />? Carefully note the exact math: for <em>arbitrary</em> simplex vectors,
                Cauchy–Schwarz gives an <strong>upper</strong> bound{' '}
                <MathFormula tex="(\sum f_i P_i)^2 \le (\sum f_i^2)(\sum P_i^2)" /> (and orthogonal vectors like{' '}
                <MathFormula tex="f=(1,0), P=(0,1)" /> give 0). Why does <MathFormula tex="\mathcal{L}_{\text{aux}}" />{' '}
                still achieve its minimum <MathFormula tex="\alpha" /> at uniform routing? Because{' '}
                <MathFormula tex="f_i" /> counts Top-k winners of <MathFormula tex="p(x_t)" />, forcing positive
                alignment (<MathFormula tex="f_i \approx P_i" />). Under <MathFormula tex="f_i = P_i" /> and{' '}
                <MathFormula tex="\sum_{i=1}^E P_i = 1" />, applying Cauchy–Schwarz to{' '}
                <MathFormula tex="\mathbf{1} \cdot P" /> yields{' '}
                <MathFormula tex="1 = (\sum_{i=1}^E 1 \cdot P_i)^2 \le E \sum_{i=1}^E P_i^2 \implies \sum f_i P_i \ge \frac{1}{E}" />,
                with equality <strong>if and only if</strong> <MathFormula tex="f_i = P_i = 1/E" />!
              </p>
              <p>
                In the <MathFormula tex="E=4" /> worked example above, uniform routing gives{' '}
                <MathFormula tex="\mathcal{L}_{\text{aux}} = 1.00\alpha" />, whereas skewed routing (
                <MathFormula tex="f=[0.70,0.20,0.05,0.05],\; P=[0.65,0.20,0.10,0.05]" />) doubles the penalty
                to <MathFormula tex="4(0.455 + 0.040 + 0.005 + 0.0025)\alpha = 2.01\alpha" />. During backprop,{' '}
                <MathFormula tex="f_i" /> acts as a scalar coefficient telling <MathFormula tex="\nabla P_i" /> to
                push down router probability on whichever expert currently has a large <MathFormula tex="f_i" />.
              </p>
              <Callout kind="pitfall" title="The α Gradient-Interference Dilemma">
                Because <MathFormula tex="\nabla \mathcal{L}_{\text{aux}}" /> updates the exact same router
                weights <MathFormula tex="W_g" /> as <MathFormula tex="\nabla \mathcal{L}_{\text{CE}}" />,
                the two gradients constantly fight each other! If <MathFormula tex="\alpha" /> is too small
                (e.g., <code className="mono">1e-4</code>), experts collapse; if <MathFormula tex="\alpha" />{' '}
                is large enough to keep GPUs balanced (e.g., <code className="mono">1e-2</code>), the loss
                forces tokens onto semantically worse experts—measurably hurting validation perplexity!
              </Callout>
            </>
          ),
          terms: ['Auxiliary Load-Balancing Loss'],
          references: [
            {
              label: 'Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity',
              authors: 'Fedus, Zoph, Shazeer',
              venue: 'JMLR',
              year: 2022,
            },
            {
              label: 'GShard: Scaling Giant Models with Conditional Computation and Automatic Sharding',
              authors: 'Lepikhin et al.',
              venue: 'ICLR',
              year: 2021,
            },
          ],
        },
        {
          id: 'ml-ch6-aux-loss-free-bias',
          title: 'Fixing Collapse (2): Auxiliary-Loss-Free Bias Routing (DeepSeek-V3)',
          subtitle: 'Decoupling hardware load balancing from backpropagation using a dynamic per-expert bias controller',
          tag: '2024 Breakthrough',
          fragments: 2,
          takeaway:
            'DeepSeek-V3 keeps backpropagation 100% pure cross-entropy by balancing load with a tiny per-expert bias b_i updated outside autodiff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AuxLossVsBiasControlSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Separating Selection vs. Weighting Matters</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Bias <MathFormula tex="b_i" /> ONLY shifts which experts win{' '}
                      <code className="mono">TopK(s + b)</code>. The actual gating weight{' '}
                      <MathFormula tex="g_{i,t}" /> uses the <strong>unbiased</strong> score{' '}
                      <MathFormula tex="s_{i,t}" />—so confident specialist matches are unaffected, while
                      borderline tokens glide smoothly onto underloaded GPUs!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">Production Update Schedule (DeepSeek-V3)</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Update rate <MathFormula tex="\gamma = 0.001" /> during the first 14.3T tokens, then
                      frozen to <MathFormula tex="\gamma = 0" /> for the final 500B tokens to lock exact
                      routing equilibrium. Beats aux-loss baselines on BOTH balance AND perplexity!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Introduced by Wang et al. (2024) and scaled to 671B parameters in <strong>DeepSeek-V3</strong>,{' '}
                <strong>Auxiliary-Loss-Free Load Balancing</strong> treats expert load balance as a classic
                systems control problem rather than a loss-function penalty:
              </p>
              <ol>
                <li>
                  Compute unbiased token-to-expert affinity scores{' '}
                  <MathFormula tex="s_{i,t} = \sigma(x_t \cdot e_i)" />.
                </li>
                <li>
                  Select Top-<MathFormula tex="k" /> experts using the <em>biased</em> score{' '}
                  <MathFormula tex="s'_{i,t} = s_{i,t} + b_i" />.
                </li>
                <li>
                  Compute the output combine weights <MathFormula tex="g_{i,t}" /> from the{' '}
                  <em>original unbiased</em> scores <MathFormula tex="s_{i,t}" /> (so <MathFormula tex="b_i" />{' '}
                  never distorts the forward magnitude or backward gradient!).
                </li>
                <li>
                  After each training step, monitor expert load across the global batch: decrement{' '}
                  <MathFormula tex="b_i \leftarrow b_i - \gamma" /> on overloaded experts and increment{' '}
                  <MathFormula tex="b_i \leftarrow b_i + \gamma" /> on underloaded experts.
                </li>
              </ol>
              <Callout kind="research" title="Tiny Complementary Sequence-Wise Guardrail">
                In DeepSeek-V3, the authors still include a minuscule sequence-wise auxiliary loss (
                <MathFormula tex="\alpha = 0.0001" />, 100× smaller than classic Switch loss) solely to
                prevent extreme imbalance <em>within</em> any single sequence while keeping global
                batch-level balancing 100% bias-driven.
              </Callout>
            </>
          ),
          terms: ['Auxiliary-Loss-Free Bias Routing'],
          references: [
            {
              label: 'Auxiliary-Loss-Free Load Balancing Strategy for Mixture-of-Experts',
              authors: 'Wang, Gao, Zhao, Sun, Dai',
              venue: 'arXiv:2408.15664',
              year: 2024,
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
          id: 'ml-ch6-capacity-dropping-megablocks',
          title: 'Capacity Factors, Token Dropping vs. Dropless MoE (MegaBlocks)',
          subtitle: 'Escaping the static-buffer trade-off between dropped tokens and zero-padding waste',
          tag: 'Kernels & Memory',
          fragments: 2,
          takeaway:
            'Fixed capacity buffers force an ugly choice between dropping tokens (low CF) or wasting FLOPs on padding (high CF)—MegaBlocks eliminates both via block-sparse Grouped GEMM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CapacityDroppingVsMegaBlocksSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Expert Capacity Formula (Static Buffers)</div>
                    <MathFormula
                      tex={String.raw`C = \left\lceil \text{CF} \cdot \frac{N_{\text{tokens}} \cdot k}{E} \right\rceil`}
                      display
                    />
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At <code className="mono">CF = 1.0</code>, even tiny skew drops tokens (bypassing FFN
                      via residual skip!). At <code className="mono">CF = 2.0</code>, 50% of tensor slots
                      and GEMM FLOPs are wasted on zeros.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">Dropless MoE (MegaBlocks &amp; Grouped GEMM)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Permutes tokens into contiguous per-expert slices (<MathFormula tex="M_i" /> rows each).
                      <strong> MegaBlocks</strong> pads slices to 128-row Tensor Core tiles in one block-sparse
                      launch; <strong>Grouped GEMM</strong> packs per-expert{' '}
                      <code className="mono">(ptr_i, M_i)</code> descriptors into one persistent kernel—giving{' '}
                      <strong>0 drops</strong> and up to <strong className="mono">40% faster</strong> training!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Early MoE frameworks (GShard, Switch Transformer on TPUs using <strong>XLA</strong>—Google&apos;s
                Accelerated Linear Algebra compiler requiring fixed compile-time tensor shapes) could not
                allocate dynamic tensor shapes per step. Instead, every expert received a pre-allocated
                static buffer of capacity <MathFormula tex="C = \lceil \text{CF} \cdot (N \cdot k / E) \rceil" />.
              </p>
              <ul>
                <li>
                  <strong>Overflow ⇒ Token Dropping:</strong> Once expert <MathFormula tex="i" />&apos;s
                  buffer fills to <MathFormula tex="C" /> tokens, any additional token routed to expert{' '}
                  <MathFormula tex="i" /> is <em>dropped</em>—its FFN contribution becomes zero and it passes
                  straight through the residual connection untouched!
                </li>
                <li>
                  <strong>Underflow ⇒ Padding Waste:</strong> Empty slots in underloaded experts are filled
                  with zeros, yet the dense batched GEMM still multiplies those zeros on Tensor Cores.
                </li>
              </ul>
              <Callout kind="production" title="Block-Sparse dMoE vs. Grouped GEMM (DeepGEMM)">
                Gale et al. (MLSys 2023, <strong>MegaBlocks</strong>) introduced block-sparse{' '}
                <code>dMoE</code>, padding each ragged expert slice only to a 128-row Tensor Core tile.
                Modern GPU stacks generalize this with <strong>Grouped GEMM</strong> kernels (e.g., CUTLASS,
                Triton, and DeepSeek&apos;s FP8 <strong>DeepGEMM</strong> library): instead of launching{' '}
                <MathFormula tex="E" /> tiny kernels or padding to a fixed <MathFormula tex="C" />, the host
                passes an array of <code className="mono">(weight_ptr_i, act_ptr_i, M_i)</code> descriptors
                so one persistent kernel loops over variable-height <MathFormula tex="M_i" /> experts with{' '}
                <strong>zero dropped tokens</strong>!
              </Callout>
            </>
          ),
          terms: ['Capacity Factor (CF)', 'Token Dropping', 'Dropless MoE (MegaBlocks)', 'Grouped GEMM'],
          references: [
            {
              label: 'MegaBlocks: Efficient Sparse Training with Mixture-of-Experts',
              authors: 'Gale, Narayanan, Young, Zaharia',
              venue: 'MLSys',
              year: 2023,
            },
          ],
        },
        {
          id: 'ml-ch6-fine-grained-shared-experts',
          title: 'Fine-Grained + Shared Experts (DeepSeekMoE)',
          subtitle: 'Eliminating syntax redundancy and unlocking 10¹⁴+ specialist combinations at identical FLOPs',
          tag: 'Architecture Design',
          fragments: 2,
          takeaway:
            'Splitting coarse experts into many fine-grained experts plus always-on Shared Experts removes redundant grammar weights and multiplies routing expressivity by orders of magnitude.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FineGrainedSharedExpertsSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Shared Experts Matter</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Every token needs common linguistic &amp; structural operations. Isolating 1–2{' '}
                      <strong>always-on Shared Experts</strong> gives those universal skills a single home—so
                      the 256 routed experts stop wasting parameters duplicating common knowledge.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">Constant Parameter &amp; FLOP Budget!</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Cutting each expert&apos;s intermediate hidden width by <code className="mono">4×</code>{' '}
                      while multiplying both <code className="mono">E</code> and <code className="mono">k</code>{' '}
                      by <code className="mono">4×</code> keeps <strong>total VRAM and active FLOPs identical</strong>{' '}
                      while boosting validation loss substantially!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Early open MoE models like Mixtral 8×7B used <strong>coarse</strong> experts: 8 large FFNs
                with Top-2 routing. While simple, coarse MoE suffers from two structural inefficiencies
                identified by Dai et al. (ACL 2024, <em>DeepSeekMoE</em>):
              </p>
              <ul>
                <li>
                  <strong>Knowledge Hybridity:</strong> With only 8 buckets for all of human knowledge, a
                  single expert must simultaneously handle Python, French history, and biochemistry.
                </li>
                <li>
                  <strong>Knowledge Redundancy:</strong> Because different tokens route to different pairs
                  of experts, all 8 experts independently store duplicate copies of common syntax and
                  punctuation logic.
                </li>
              </ul>
              <p>
                <strong>DeepSeekMoE</strong> fixes both without increasing FLOPs or parameter count: shrink
                each expert&apos;s hidden dimension by factor <MathFormula tex="m" />, create{' '}
                <MathFormula tex="mE" /> fine-grained experts (activating <MathFormula tex="mk" />), and
                dedicate <MathFormula tex="K_s" /> always-on <strong>Shared Experts</strong>. Notice the
                combinatorial explosion: <MathFormula tex="\binom{8}{2} = 28" /> vs.{' '}
                <MathFormula tex="\binom{256}{8} \approx 4.1 \times 10^{14}" />!
              </p>
              <Callout kind="production" title="Systems Cost of Fine-Grained Experts">
                The catch is systems overhead: activating Top-8 instead of Top-2 increases cross-GPU{' '}
                <code>All-to-All</code> fan-out and shrinks per-expert GEMM tile height—requiring fused
                Grouped GEMM kernels and Node-Limited Routing (Section 9.1.3) to keep Tensor Cores saturated!
              </Callout>
            </>
          ),
          terms: ['Fine-Grained Experts', 'Shared Experts'],
          references: [
            {
              label: 'DeepSeekMoE: Towards Ultimate Expert Specialization in Mixture-of-Experts Language Models',
              authors: 'Dai, Deng, Zhao, Xu, Gao, Chen, Li, Zeng, Yu, Wu, Xie, Li, Huang, Luo, Ruan, Sui, Liang',
              venue: 'ACL',
              year: 2024,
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
          id: 'ml-ch6-mechanism-check',
          title: 'Mechanism Check: Fixing Token Drops Without Hurting Perplexity',
          subtitle: 'Predict → Observe → Explain on diagnosing an MoE training run',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your team's 128-expert MoE run uses static buffers (CF = 1.0) and Switch auxiliary loss (α = 0.05). Telemetry shows 0% routing collapse, 8% dropped token slots, and validation perplexity 0.25 WORSE than a compute-matched baseline."
              prompt="Which combination of architectural changes directly fixes BOTH the 8% token drop AND the 0.25 perplexity degradation without wasting 50% of FLOPs on zero-padding?"
              options={[
                {
                  id: 'a',
                  label: 'Increase α to 0.50 while keeping static CF = 1.0 to force uniform expert assignments',
                  detail: 'Stronger auxiliary loss gradients force stricter uniformity across all static slots.',
                },
                {
                  id: 'b',
                  label: 'Raise static Capacity Factor to CF = 3.0 and remove all load-balancing penalties',
                  detail: 'Pre-allocate 3× larger static buffers so no expert ever overflows its capacity cap.',
                },
                {
                  id: 'c',
                  label: 'Switch to MegaBlocks Grouped GEMM + Auxiliary-Loss-Free Dynamic Bias Routing',
                  detail: 'Eliminate static drops via ragged Grouped GEMM and remove ∇L_aux interference.',
                },
                {
                  id: 'd',
                  label: 'Reduce Top-k from k = 2 to k = 1 while keeping static CF = 1.0 across experts',
                  detail: 'Fewer active experts automatically eliminate token dropping and gradient conflict.',
                },
              ]}
              correctId="c"
              explanation="Two separate bugs are hurting your run: (1) Static CF = 1.0 drops 8% of routed token slots whenever micro-batch variance slightly exceeds the mean, while raising static CF to 3.0 would waste 67% of compute/VRAM on zero-padding; MegaBlocks Dropless Grouped GEMM processes variable-length expert buckets with 0 drops and ~0 padding waste. (2) α = 0.05 is overly aggressive, injecting strong ∇L_aux gradient interference against cross-entropy; Auxiliary-Loss-Free Dynamic Bias Routing balances load outside the autodiff graph, recovering full language-modeling perplexity!"
            />
          ),
          notes: (
            <>
              <p>
                Diagnose the two independent symptoms in the telemetry first:
              </p>
              <ul>
                <li>
                  <strong>Why static <code className="mono">CF = 1.0</code> drops 8% of slots:</strong> Even
                  when mean load across 128 experts is balanced, random micro-batch variance pushes hot
                  experts slightly above their mean cap—and static rectangular buffers truncate every
                  overflowing token.
                </li>
                <li>
                  <strong>Why the distractors fail:</strong> <strong>(a)</strong> cranking{' '}
                  <MathFormula tex="\alpha = 0.50" /> amplifies <MathFormula tex="\nabla \mathcal{L}_{\text{aux}}" />{' '}
                  interference against cross-entropy, making validation perplexity <em>much worse</em> while
                  still leaving discrete overflow possible at <code className="mono">CF = 1.0</code>.{' '}
                  <strong>(b)</strong> raising static <code className="mono">CF = 3.0</code> allocates 3×
                  buffers, wasting <strong>67% of FLOPs/VRAM</strong> on zero-padding—and removing all load
                  balancing invites rich-get-richer collapse. <strong>(d)</strong> cutting{' '}
                  <code className="mono">k = 2 → 1</code> does not eliminate micro-batch skew at{' '}
                  <code className="mono">CF = 1.0</code> and still leaves the damaging{' '}
                  <MathFormula tex="\alpha = 0.05" /> auxiliary gradient in place.
                </li>
              </ul>
              <p>
                Notice how cleanly the winning pair <strong>(c)</strong> separates concerns in modern
                2024–2026 MoE stacks (DeepSeek-V3, Qwen3-MoE, Llama 4 MoE):
              </p>
              <ul>
                <li>
                  <strong>Compute kernel layer (MegaBlocks / Grouped GEMM):</strong> Executes ragged
                  variable-length expert buckets with <strong>0 dropped tokens</strong> and{' '}
                  <strong>~0 zero-padding waste</strong>.
                </li>
                <li>
                  <strong>Routing control layer (Aux-Loss-Free Dynamic Bias):</strong> Adjusts per-expert
                  selection biases <em>outside</em> the autodiff graph to keep load balanced across GPUs
                  without polluting backpropagation gradients—recovering the 0.25 perplexity loss!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },

    /* ----------------------------------------------------------------------
       Section 9.1.3 — Internals (4 Slides)
       ---------------------------------------------------------------------- */
    {
      id: 'expert-parallelism-and-deepep',
      number: '9.1.3',
      title: 'Expert Parallelism (EP), All-to-All Stragglers & DualPipe / DeepEP',
      depth: 'internals',
      summary:
        'Sharding distinct experts across GPUs via Dispatch/Combine All-to-All collectives, why a single hot expert stalls the entire cluster, hiding inter-node InfiniBand traffic with Node-Limited Routing & DualPipe/DeepEP, and hands-on simulation.',
      prerequisites: [
        'All-to-All collectives, NVLink vs. InfiniBand RDMA, 3D Parallelism (Ch 7)',
        'MoE routing, load balancing & Grouped GEMM (Sections 9.1.1–9.1.2)',
      ],
      terms: [
        'Expert Parallelism (EP)',
        'Dispatch / Combine All-to-All',
        'Incast Congestion',
        'Straggler Barrier Stall',
        'Node-Limited Routing',
        'DualPipe',
        'DeepEP',
        'MoE Decode Roofline',
        'DP-Attention + Wide-EP',
        'EPLB (Redundant Experts)',
      ],
      slides: [
        {
          id: 'ml-ch6-ep-all-to-all-physics',
          title: 'Expert Parallelism (EP) & The All-to-All Straggler Barrier',
          subtitle: 'Why sharding distinct experts across GPUs turns a single hot expert into a cluster-wide stall',
          tag: 'Distributed Internals',
          takeaway:
            'Expert Parallelism avoids slicing weights via Tensor Parallelism, but relies on two synchronous All-to-All collectives per layer—where the single hottest GPU dictates step latency for the entire cluster.',
          visual: (
            <SequenceDiagram
              title="One MoE Layer Under Expert Parallelism (EP = 4 GPUs · GPU 3 Hosts a Hot Expert!)"
              actors={[
                { id: 'gpu0', label: 'GPU 0', sublabel: 'Owns E0, E1' },
                { id: 'fabric', label: 'NVLink / IB Fabric', sublabel: 'All-to-All Collective' },
                { id: 'gpu2', label: 'GPU 2', sublabel: 'Owns E4, E5' },
                { id: 'gpu3', label: 'GPU 3 (HOT!)', sublabel: 'Owns E6, E7' },
              ]}
              steps={[
                {
                  from: 'gpu0',
                  to: 'gpu0',
                  label: 'Local Router Top-k',
                  detail:
                    'Each GPU runs the tiny linear router on its own local tokens (from Data/Context Parallelism) and computes destination GPU indices.',
                  cost: '<0.02 ms',
                },
                {
                  from: 'gpu0',
                  to: 'fabric',
                  label: 'Dispatch All-to-All (Scatter Tokens)',
                  detail:
                    'Every GPU sends token vectors x (8 KiB BF16) to GPUs owning their Top-k experts. Many-to-one traffic onto GPU 3 causes incast congestion (NIC/NVLink ingress queue saturation)!',
                  cost: 'Incast on GPU 3',
                },
                {
                  from: 'fabric',
                  to: 'gpu3',
                  label: 'Skewed Delivery (GPU 3 Gets 3× Load)',
                  detail:
                    'GPU 0 and GPU 2 receive only 4 token-slots each, whereas hot expert E7 causes GPU 3 to receive 16 token-slots across the interconnect.',
                  cost: '3×–4× Payload',
                  kind: 'fault',
                },
                {
                  from: 'gpu2',
                  to: 'gpu2',
                  label: 'GPU 0 & GPU 2 Finish Early → IDLE',
                  detail:
                    'GPU 0 and GPU 2 finish their local Grouped GEMMs quickly, then sit completely idle at the Combine All-to-All barrier waiting for GPU 3!',
                  cost: '75% Idle Stall',
                  kind: 'fault',
                },
                {
                  from: 'gpu3',
                  to: 'gpu3',
                  label: 'GPU 3 Straggler Grouped GEMM',
                  detail:
                    'Cluster step time = max_g(T_comm(g) + T_gemm(g)). One hot expert on 1 GPU out of 64 cuts cluster-wide MFU proportionally to Avg / Max GPU load!',
                  cost: 'Straggler Bound',
                  kind: 'fault',
                },
                {
                  from: 'gpu3',
                  to: 'gpu0',
                  label: 'Combine All-to-All (Gather & Sum)',
                  detail:
                    'Once GPU 3 finishes, outputs return across the fabric to each token’s originating GPU and are weighted-summed: y = Σ g_i · E_i(x).',
                  cost: 'Sync Barrier',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In Chapter 7, <strong>Tensor Parallelism (TP)</strong> sliced every single weight matrix
                across GPUs using <code>AllReduce</code>. For MoE, slicing tiny fine-grained experts across
                8 GPUs shrinks each GEMM tile so much that Tensor Cores starve! Instead,{' '}
                <strong>Expert Parallelism (EP)</strong> places <em>whole distinct experts</em> on different
                GPUs (e.g., 256 experts across <code className="mono">EP = 64</code> GPUs = 4 full experts
                per GPU).
              </p>
              <p>
                Every MoE layer executes two <code>All-to-All</code> collectives (recall Ch 7):
              </p>
              <ul>
                <li>
                  <strong>Dispatch All-to-All:</strong> Permute and send token activations from their
                  originating GPU to the GPU hosting their chosen expert(s).
                </li>
                <li>
                  <strong>Combine All-to-All:</strong> Return the computed expert outputs back to each
                  token&apos;s home GPU for weighted summation and the next Attention layer.
                </li>
              </ul>
              <p>
                <strong>Incast congestion</strong> occurs when many sender GPUs transmit bursts simultaneously
                into a single receiver GPU&apos;s NIC or NVLink ingress queue—saturating that one link and
                inducing packet/credit backpressure across the fabric.
              </p>
              <Callout kind="invariant" title="The EP Straggler Law">
                Because <code>Combine All-to-All</code> is a synchronous collective barrier, cluster compute
                utilization is capped by <MathFormula tex="\text{Avg GPU Load} / \text{Max GPU Load}" />.
                One overloaded rank drags the entire cluster&apos;s Model FLOPs Utilization (MFU) down to its
                own worst-case step time.
              </Callout>
              <Callout kind="production" title="Production Observability: Pinpointing Skew vs. Network Congestion">
                On a real cluster, diagnose EP stalls with three telemetry signals before tuning:
                <ul>
                  <li>
                    <strong>Nsight Systems (<code className="mono">nsys</code>) multi-rank alignment:</strong>{' '}
                    Line up GPU timelines across ranks—a straggler shows a long Grouped GEMM on 1 rank while
                    the other 31 ranks sit in <code className="mono">ncclKernel_AllToAll</code> wait.
                  </li>
                  <li>
                    <strong>RoCEv2 ECN / PFC counters (<code className="mono">ethtool -S</code>):</strong>{' '}
                    Inspect NIC Explicit Congestion Notification (ECN) marks and Priority Flow Control (PFC)
                    pause frames (or IB port congestion counters) to separate fabric incast from compute skew.
                  </li>
                  <li>
                    <strong>Per-expert routing skew ratio:</strong> Track{' '}
                    <code className="mono">max_gpu(slots) / mean_gpu(slots)</code> and per-expert hit
                    histograms continuously to trigger EPLB expert rebalancing.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Expert Parallelism (EP)', 'Dispatch / Combine All-to-All', 'Straggler Barrier Stall'],
          references: [
            {
              label: 'DeepSeek-V3 Technical Report',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
              note: 'Details EP=64 training, redundant expert load balancing (EPLB) for serving, and All-to-All bottlenecks.',
            },
          ],
        },
        {
          id: 'ml-ch6-dualpipe-deepep-node-limited',
          title: 'Hiding Inter-Node All-to-All: Node-Limited Routing, DualPipe & DeepEP',
          subtitle: 'Surviving the 18× NVLink-to-InfiniBand bandwidth cliff across multi-node GPU clusters',
          tag: 'Production Systems',
          fragments: 3,
          takeaway:
            'DeepSeek-V3 achieves near-zero exposed inter-node communication across 2,048 GPUs by bounding cross-node fan-out (M=4), dedicating 20 SMs to async DeepEP forwarding, and overlapping via DualPipe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DualPipeDeepEpTimelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">1. Node-Limited Routing (M = 4)</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      With 256 experts across 8 nodes, unconstrained Top-8 could send 1 token to all 8 nodes
                      over slow InfiniBand (<strong className="mono">50 GB/s</strong>). Capping each token to
                      at most <strong className="mono">M = 4 nodes</strong> cuts IB traffic by 2×, letting
                      fast NVLink (<strong className="mono">400–900 GB/s</strong>) fan out intra-node!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">2. DeepEP (20 SMs Async RDMA)</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of stalling all 132 SMs in NCCL, DeepSeek-V3 reserves{' '}
                      <strong className="mono">20 SMs</strong> running custom PTX/RDMA kernels (
                      <code className="mono">DeepEP</code>) that stream IB packets directly into NVLink
                      destinations while the other <strong className="mono">112 SMs</strong> run FP8 GEMMs!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3}>
                  <div className="panel-box">
                    <div className="panel-box-title">3. DualPipe Bidirectional Overlap</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Pairs a <strong>Forward chunk (F)</strong> with a <strong>Backward chunk (B)</strong> so
                      F&apos;s Dispatch/Combine hides behind B&apos;s Experts/Attn (and vice versa), preserving
                      strict causal order with ~0% exposed stall!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why is cross-node Expert Parallelism so hard? Recall the hardware interconnect hierarchy from
                Chapter 7:
              </p>
              <ul>
                <li>
                  <strong>Intra-node NVLink:</strong> ~900 GB/s bidirectional on H100 SXM (~400 GB/s on H800).
                </li>
                <li>
                  <strong>Inter-node InfiniBand (IB) RDMA:</strong> ~50 GB/s per GPU (400 Gbps ConnectX-7 NIC).
                </li>
              </ul>
              <p>
                That is an <strong>8×–18× bandwidth cliff</strong>! If a token&apos;s Top-8 experts scatter
                across 8 different nodes, every GPU must push 8 copies across its 50 GB/s IB NIC.
              </p>
              <Callout kind="production" title="How DeepSeek-V3 Trained 671B for $5.58M on H800s">
                By combining <strong>Node-Limited Routing</strong> (<MathFormula tex="M = 4" /> nodes max,
                dispatching in FP8 to halve payload bytes!), <strong>DeepEP</strong> (custom warp-specialized
                SM kernels forwarding IB → NVLink asynchronously), and <strong>DualPipe</strong> (overlapping
                forward/backward compute with All-to-All), DeepSeek-V3 achieved nearly 100% communication-compute
                overlap across 2,048 H800 GPUs—without even needing intra-node Tensor Parallelism!
              </Callout>
            </>
          ),
          terms: ['Node-Limited Routing', 'DualPipe', 'DeepEP'],
          references: [
            {
              label: 'DeepSeek-V3 Technical Report',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
              note: 'Introduces DualPipe bidirectional overlap, Node-Limited Routing (M=4), and 20-SM communication kernels.',
            },
          ],
        },
        {
          id: 'ml-ch6-wide-ep-eplb-roofline',
          title: 'Serving MoE at Scale: Decode Roofline, DP-Attention, Wide-EP & EPLB',
          subtitle: 'Why MoE decode needs massive effective batch sizes—and how Wide-EP + EPLB eliminate inference stragglers',
          tag: 'Inference Systems',
          fragments: 3,
          takeaway:
            'Because MoE decode arithmetic intensity scales as 2·B·(k/E), production stacks combine DP-Attention + Wide-EP (EP=32..320) to aggregate huge batches onto each expert and EPLB redundant replicas to erase prompt-driven skew.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="MoE Decode Roofline Arithmetic Intensity (Why Small Batches Stay HBM-Bound)"
                steps={[
                  {
                    label: 'Dense vs. MoE Decode Arithmetic Intensity (BF16/FP8 Weight Load)',
                    tex: String.raw`\text{AI}_{\text{Dense}}(B) \approx 2 B \quad \text{vs.} \quad \text{AI}_{\text{MoE}}(B) \approx 2 B \cdot \frac{k}{E}`,
                    note: 'With E = 256, k = 8 (32:1 sparsity), B = 256 routes only 256×8/256 = 8 tokens/expert (AI ≈ 8–16 FLOPs/Byte — still ~20× below H100’s ~295 FLOPs/Byte ridge point!).',
                  },
                  {
                    label: 'Batch Requirement to Saturate Tensor Cores During MoE Decode',
                    tex: String.raw`B_{\text{ridge}} \approx \frac{E}{k} \cdot \frac{\text{Ridge}_{\text{H100}}}{2} \approx 32 \times 148 \approx 4{,}700 \text{ tokens (per EP group!)}`,
                    note: 'Only aggregating thousands of concurrent decode tokens across many Data-Parallel Attention replicas pushes expert Grouped GEMMs compute-bound.',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">1. DP-Attention + Wide-EP</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Run <strong>Data-Parallel Attention</strong> (zero KV duplication across TP ranks)
                      while sharding experts across <strong>Wide EP</strong> (<code className="mono">EP=32..320</code>).
                      All DP ranks funnel tokens into shared experts, multiplying per-expert batch size!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box">
                    <div className="panel-box-title">2. EPLB (Redundant Experts)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Serving batches skew by domain (e.g., all-Python traffic). <strong>EPLB</strong>{' '}
                      (Expert Parallelism Load Balancer) profiles live hit counts and clones hot experts onto
                      spare GPU slots (e.g., <code className="mono">320</code> slots for{' '}
                      <code className="mono">256</code> experts).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3}>
                  <div className="panel-box">
                    <div className="panel-box-title">3. Ping-Pong &amp; Precision</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Two-Batch Ping-Pong</strong> overlaps Batch A&apos;s Dispatch/Combine behind
                      Batch B&apos;s Attention/GEMM. Keep router <MathFormula tex="W_g" /> in{' '}
                      <strong className="mono">FP32/BF16</strong> while experts run{' '}
                      <strong className="mono">FP8/NVFP4</strong>—on <strong>Blackwell NVL72</strong>, run{' '}
                      <strong className="mono">EP=72</strong> inside 1,800 GB/s NVLink!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that <MathFormula tex="B=256" /> makes a 256-expert MoE decode
                step compute-bound. In fact, splitting 256 tokens across 256 experts (Top-8) gives each
                expert an expected GEMM height of only <MathFormula tex="M_i = 256 \times 8 / 256 = 8" />{' '}
                rows! Reading a full expert weight matrix from HBM for just 8 rows yields{' '}
                <MathFormula tex="\text{AI} \approx 8\text{–}16" /> FLOPs/Byte (depending on FP8 vs. BF16
                and activation reads)—roughly 20× below H100&apos;s ~295 FLOPs/Byte FP8/BF16 ridge point.
              </p>
              <Callout kind="production" title="DeepSeek-V3 Inference Architecture (EP=320 + EPLB)">
                In DeepSeek-V3&apos;s production decode cluster (40 nodes × 8 GPUs ={' '}
                <code className="mono">EP = 320</code>):
                <ul>
                  <li>
                    <strong>DP-Attention + Wide-EP:</strong> Each GPU runs an independent DP Attention
                    replica (maximizing local KV-cache batch capacity via MLA) and owns 1 routed expert slot,
                    pooling all 320 ranks&apos; tokens into Wide-EP Dispatch/Combine.
                  </li>
                  <li>
                    <strong>EPLB (Expert Parallelism Load Balancer):</strong> Reserves 64 extra slots (320
                    physical slots for 256 logical experts) for <strong>redundant replicas</strong> of the
                    hottest experts, dynamically refreshed ~every 10 minutes from live routing statistics.
                  </li>
                  <li>
                    <strong>Two-Batch Ping-Pong Overlap &amp; Blackwell NVL72 EP=72:</strong> Splits the decode
                    micro-batch into two halves so Dispatch/Combine for half A runs concurrently with Attention/GEMM for
                    half B. On <strong>Blackwell GB200 NVL72</strong>, disaggregated decode racks run{' '}
                    <strong>EP=72</strong> (plus DP-Attention and NVFP4 experts) entirely inside one 72-GPU,
                    1,800 GB/s NVLink domain—eliminating inter-node InfiniBand All-to-All from the decode critical path!
                  </li>
                </ul>
              </Callout>
              <Callout kind="invariant" title="Router Precision Invariant">
                Even when expert FFNs and DeepEP dispatch activations run in <strong>FP8</strong> or{' '}
                <strong>NVFP4</strong>, keep router weights <MathFormula tex="W_g" /> and gating logits in{' '}
                <strong>FP32/BF16</strong>: tiny quantization noise near Top-k boundaries causes chaotic
                routing flips, inflating token-drop/load skew and destabilizing RL post-training!
              </Callout>
            </>
          ),
          terms: ['MoE Decode Roofline', 'DP-Attention + Wide-EP', 'EPLB (Redundant Experts)'],
          references: [
            {
              label: 'DeepSeek-V3 Technical Report',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
              note: 'Section 3.4 details Wide-EP (EP=320), DP-Attention, EPLB redundant expert replication, and Two-Batch Overlap.',
            },
          ],
        },
        {
          id: 'ml-ch6-moe-routing-lab',
          title: 'Interactive Lab: MoE Router, Load Imbalance & EP All-to-All Simulator',
          subtitle: 'Toggle routing collapse, Aux-Loss, Aux-Loss-Free Bias, and Capacity Factors across 4 GPUs / 8 Experts',
          tag: 'Interactive Lab',
          takeaway:
            'Observe firsthand how routing collapse triggers both >50% token dropping (tight CF) and 4× GPU barrier stalls (loose/dropless CF), whereas Aux-Loss-Free Bias achieves 0% drops and 1.00× ideal latency.',
          visual: <MoeRoutingLoadLab />,
          notes: (
            <>
              <p>
                <strong>Guided Experiments in this Simulator:</strong>
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Observe the Collapse Trap:</strong> Start in{' '}
                  <em>Unbalanced Collapse</em> at <code className="mono">CF = 1.0</code>. Notice that 18 of
                  32 token-slots (56.3%) are dropped because E1 (16 slots) and E0 (10 slots) overflow the{' '}
                  <code className="mono">C = 4</code> cap! Now switch to{' '}
                  <code className="mono">Dropless</code>: drops hit 0%, but GPU 0 must execute 26 slots (7
                  local slots on E0/E1 + 19 remote incast slots)—stalling GPUs 1–3 behind a massive
                  synchronous barrier!
                </li>
                <li>
                  <strong>Experiment 2 — Inspect Aux-Loss Trade-Offs:</strong> Switch to{' '}
                  <em>Aux Loss (L_aux)</em>. Load balances to 3–5 slots/expert, eliminating severe stragglers,
                  but <code className="mono">CF = 1.0</code> still drops 2 slots (6.3%) and{' '}
                  <code className="mono">∇L_aux</code> costs +0.18 PPL.
                </li>
                <li>
                  <strong>Experiment 3 — Verify Aux-Loss-Free Bias (DeepSeek-V3):</strong> Switch to{' '}
                  <em>Aux-Free Bias (V3)</em>. Inspect the negative biases (<code className="mono">b=-0.04, -0.06</code>)
                  on previously hot E0/E1 and positive biases on E2–E7. Even at{' '}
                  <code className="mono">CF = 1.0</code>: 0% dropped tokens, 1.00× ideal latency, 0% barrier
                  stall, and 0.00 PPL gradient interference!
                </li>
                <li>
                  <strong>Experiment 4 — Inspect Per-GPU Traffic:</strong> Click any GPU card and toggle to
                  the <em>16 Tokens</em> tab in the left panel to filter per-token{' '}
                  <code>All-to-All</code> transfers (note: real EP engines like DeepEP deduplicate tokens
                  whose Top-k experts share the same remote GPU).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ml-ch6-internals-check',
          title: 'Internals Check: MoE Decode Roofline & Wide Expert Parallelism',
          subtitle: 'Predict → Observe → Explain on serving a 256-expert MoE model in production',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You deploy a 256-expert (Top-8 active) FP8 MoE across 32 H100 GPUs using Expert Parallelism (EP = 32, 8 experts/GPU). During peak serving, one specific coding prompt causes 65% of all tokens in the batch to route to Expert E42 on GPU 5."
              prompt="What happens to cluster-wide decode latency and GPU utilization during that step, and what is the production systems fix?"
              options={[
                {
                  id: 'a',
                  label: 'All 31 sibling GPUs stall at the Combine All-to-All barrier waiting for GPU 5; fix via EPLB cloning hot E42 across GPUs',
                  detail: 'Synchronous All-to-All ties cluster step time to the straggler, which Redundant Expert Replication mitigates.',
                },
                {
                  id: 'b',
                  label: 'Only requests hitting E42 slow down; the other 31 GPUs skip the barrier and advance immediately to the next layer',
                  detail: 'Expert Parallelism executes asynchronously per token across independent layers without synchronization.',
                },
                {
                  id: 'c',
                  label: 'The runtime raises Capacity Factor to 4.0 during decode so GPU 5 doubles its local HBM bandwidth for Grouped GEMM',
                  detail: 'Increasing static capacity buffers speeds up local tensor core throughput on overloaded GPUs.',
                },
                {
                  id: 'd',
                  label: 'Replacing Expert Parallelism with 32-way Tensor Parallelism removes all cross-GPU collectives on every layer',
                  detail: 'Tensor Parallelism slices weights locally and requires zero cross-GPU AllReduce communication.',
                },
              ]}
              correctId="a"
              explanation="In Expert Parallelism, every GPU must complete its local Grouped GEMM and participate in the synchronous Combine All-to-All before ANY GPU can advance to the next layer. Thus 1 hot expert on GPU 5 stalls all 31 sibling GPUs! Unlike training (where you can adjust bias b_i over steps), at inference time router weights are frozen and traffic skew is prompt-dependent. Production MoE serving engines (e.g., DeepSeek-V3's EPLB — Expert Parallelism Load Balancer) periodically measure live expert hit counts and deploy redundant replicas of the hottest experts across multiple GPUs, spreading incoming traffic evenly across HBM and compute!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Training vs. Inference Load Skew:</strong> Even if a model trained with perfect
                global load balance across 14.8T diverse tokens, <em>real-time inference batches are domain-skewed</em>{' '}
                (e.g., 80% of your enterprise traffic at 2 PM is TypeScript coding!).
              </p>
              <Callout kind="production" title="EPLB (Redundant Experts) in DeepSeek-V3 Serving">
                In DeepSeek-V3&apos;s production decode deployment (e.g., <code className="mono">EP = 320</code>{' '}
                across 40 nodes), each GPU hosts 1 expert plus extra VRAM reserved for{' '}
                <strong>redundant copies of hot experts</strong> (e.g., 320 physical slots for 256 logical
                experts = 64 redundant replicas dynamically refreshed every ~10 minutes based on telemetry!).
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
