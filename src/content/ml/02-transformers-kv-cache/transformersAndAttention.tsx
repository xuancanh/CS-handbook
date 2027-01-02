import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function BpeMergeTraceSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Byte-Pair Encoding iterative merge trace from characters to subword IDs and embedding matrix lookup"
    >
      {/* Step 0: Raw text */}
      <rect x="12" y="14" width="236" height="178" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="130" y="34" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        1. BPE Merge Loop (Training Corpus)
      </text>
      <text x="130" y="56" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Init: l o w · l o w e r · n e w e s t
      </text>

      <rect x="24" y="68" width="212" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="32" y="85" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Merge #1: (e, s) → es (top pair)
      </text>

      <rect x="24" y="104" width="212" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="32" y="121" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        Merge #2: (es, t) → est
      </text>

      <rect x="24" y="140" width="212" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="32" y="156" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--ok)">
        Merge #3: (l, o) → lo → (lo, w) → low
      </text>
      <text x="32" y="170" fontSize="8.0" fill="var(--text-secondary)">
        Stop at target vocab V (e.g. 128,256)
      </text>

      {/* Arrow 1 */}
      <line x1="252" y1="103" x2="278" y2="103" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="278,98 288,103 278,108" fill="var(--accent)" />

      {/* Step 2: Runtime Tokenization */}
      <rect x="290" y="14" width="246" height="178" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="413" y="34" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        2. Subword Split (No &lt;UNK&gt; / OOV-Free)
      </text>

      <text x="304" y="56" fontSize="8.5" fill="var(--text-muted)">
        Common word = 1 token; rare word = pieces:
      </text>
      {[
        { x: 304, w: 66, txt: '"low"', id: 'ID 4821', col: 'var(--ok)', bg: 'var(--ok-soft)' },
        { x: 378, w: 72, txt: '"straw"', id: 'ID 3019', col: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 456, w: 68, txt: '"berry"', id: 'ID 1844', col: 'var(--purple)', bg: 'var(--purple-soft)' },
      ].map((tok) => (
        <g key={tok.txt}>
          <rect x={tok.x} y="66" width={tok.w} height="42" rx="6" fill={tok.bg} stroke={tok.col} strokeWidth="1.4" />
          <text x={tok.x + tok.w / 2} y="83" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={tok.col}>
            {tok.txt}
          </text>
          <text x={tok.x + tok.w / 2} y="99" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {tok.id}
          </text>
        </g>
      ))}

      <rect x="304" y="120" width="220" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="314" y="136" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Why LLMs miscount letters &amp; digits:
      </text>
      <text x="314" y="152" fontSize="8.1" fill="var(--text-secondary)">
        Model sees [3019, 1844], NOT 10 chars!
      </text>
      <text x="314" y="167" fontSize="8.1" fill="var(--text-secondary)">
        Non-English scripts pay 2–4× token tax.
      </text>

      {/* Arrow 2 */}
      <line x1="540" y1="103" x2="566" y2="103" stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="566,98 576,103 566,108" fill="var(--teal)" />

      {/* Step 3: Embedding Table Lookup */}
      <rect x="578" y="14" width="230" height="178" rx="9" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="693" y="34" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--teal)">
        3. Embedding Lookup Table E
      </text>
      <text x="693" y="51" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Shape: [V × d_model] (e.g. 128K × 4096)
      </text>

      {/* Matrix rows */}
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <rect
            x="596"
            y={64 + row * 24}
            width="194"
            height="18"
            rx="4"
            fill={row === 2 ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
            stroke={row === 2 ? 'var(--teal)' : 'var(--border)'}
            strokeWidth={row === 2 ? '1.6' : '1'}
          />
          <text x="693" y={76 + row * 24} textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill={row === 2 ? 'var(--teal)' : 'var(--text-muted)'}>
            {row === 0 && 'Row 0000: [ 0.02, -0.14, ...,  0.31]'}
            {row === 1 && 'Row 1844: [-0.41,  0.88, ..., -0.09]'}
            {row === 2 && 'Row 3019: [ 0.73,  0.19, ...,  0.52] ◀'}
            {row === 3 && 'Row V-1 : [-0.08, -0.55, ...,  0.11]'}
          </text>
        </g>
      ))}

      <text x="693" y="178" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--text)">
        Output Tensor X: [S × d_model]
      </text>
    </svg>
  );
}

function RnnVsTransformerSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between sequential Recurrent Neural Network hidden-state chain and parallel Transformer all-to-all self-attention"
    >
      {/* Left: RNN Sequential Chain */}
      <rect x="12" y="12" width="386" height="196" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="205" y="34" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--danger)">
        Before 2017: Recurrent Neural Network (RNN)
      </text>
      <text x="205" y="50" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        h_t = f(W_h · h_(t-1) + W_x · x_t) — Strict Serial Dependency
      </text>

      {[
        { x: 30, tok: 'x₁', h: 'h₁', t: 't=1' },
        { x: 118, tok: 'x₂', h: 'h₂', t: 't=2' },
        { x: 206, tok: 'x₃', h: 'h₃', t: 't=3' },
        { x: 294, tok: 'x₄', h: 'h₄', t: 't=4' },
      ].map((n, idx) => (
        <g key={n.h}>
          <rect x={n.x} y="74" width="58" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
          <text x={n.x + 29} y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {n.h}
          </text>
          <text x={n.x + 29} y="67" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.t}
          </text>
          <text x={n.x + 29} y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.tok}
          </text>
          <line x1={n.x + 29} y1="125" x2={n.x + 29} y2="112" stroke="var(--text-muted)" strokeWidth="1.4" />
          {idx < 3 && (
            <>
              <line x1={n.x + 58} y1="92" x2={n.x + 84} y2="92" stroke="var(--danger)" strokeWidth="2.2" />
              <polygon points={`${n.x + 82},88 ${n.x + 88},92 ${n.x + 82},96`} fill="var(--danger)" />
            </>
          )}
        </g>
      ))}

      <rect x="26" y="152" width="358" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="205" y="169" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        O(S) Sequential Depth · Zero Training Parallelism Across Tokens
      </text>
      <text x="205" y="185" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Info from x₁ must squeeze through fixed-size h_t across S steps (vanishing memory)
      </text>

      {/* Right: Transformer Parallel Self-Attention */}
      <rect x="422" y="12" width="386" height="196" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="615" y="34" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--ok)">
        2017+: Transformer Self-Attention (Parallel GEMM)
      </text>
      <text x="615" y="50" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All S tokens attend directly in O(1) sequential steps!
      </text>

      {/* Direct attention edges */}
      {[464, 554, 644, 734].map((x1, i) =>
        [464, 554, 644, 734].map((x2, j) => (
          <line
            key={`${i}-${j}`}
            x1={x1 + 24}
            y1="118"
            x2={x2 + 24}
            y2="86"
            stroke={i === j ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth={i === j ? '1.6' : '1.1'}
            opacity={i === j ? 0.75 : 0.45}
          />
        ))
      )}

      {[
        { x: 464, tok: 'x₁', z: 'z₁' },
        { x: 554, tok: 'x₂', z: 'z₂' },
        { x: 644, tok: 'x₃', z: 'z₃' },
        { x: 734, tok: 'x₄', z: 'z₄' },
      ].map((n) => (
        <g key={n.z}>
          <rect x={n.x} y="62" width="48" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={n.x + 24} y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {n.z}
          </text>
          <rect x={n.x} y="118" width="48" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x={n.x + 24} y="134" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {n.tok}
          </text>
        </g>
      ))}

      <rect x="436" y="152" width="358" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="615" y="169" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        O(1) Path Length · Saturates GPU Matrix Units (Tensor Cores)
      </text>
      <text x="615" y="185" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Tradeoff: O(S²) pairwise score matrix (tiled in on-chip SRAM in Ch 5)
      </text>
    </svg>
  );
}

function CausalMaskSvg() {
  const tokens = ['The', 'cat', 'sat', 'down'];
  const rawScores = [
    [1.4, 2.1, -0.5, 0.8],
    [0.9, 2.6, 1.3, -0.2],
    [0.5, 3.0, 1.0, 2.2],
    [0.2, 1.1, 2.8, 1.9],
  ];
  const probs = [
    ['1.00', '0', '0', '0'],
    ['0.15', '0.85', '0', '0'],
    ['0.07', '0.82', '0.11', '0'],
    ['0.04', '0.11', '0.60', '0.25'],
  ];

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Causal upper-triangular minus infinity mask applied to attention logits before softmax so future tokens get zero probability"
    >
      {/* Left: Masked Pre-Softmax Scores */}
      <rect x="14" y="10" width="360" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="194" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        1. Add Causal Mask M BEFORE Softmax
      </text>
      <text x="194" y="45" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Score[i, j] = (q_i · k_j)/√d_k + (j &gt; i ? −∞ : 0)
      </text>

      {/* Column headers */}
      {tokens.map((t, j) => (
        <text key={t} x={108 + j * 64} y="64" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          K:{t}
        </text>
      ))}

      {tokens.map((t, i) => (
        <g key={t}>
          <text x="68" y={89 + i * 28} textAnchor="end" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            Q:{t}
          </text>
          {tokens.map((_, j) => {
            const masked = j > i;
            return (
              <g key={j}>
                <rect
                  x={78 + j * 64}
                  y={72 + i * 28}
                  width="58"
                  height="23"
                  rx="4"
                  fill={masked ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                  stroke={masked ? 'var(--danger-border)' : 'var(--border-strong)'}
                  strokeWidth="1.1"
                />
                <text
                  x={107 + j * 64}
                  y={87 + i * 28}
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight={masked ? '700' : '500'}
                  fontFamily="var(--font-mono)"
                  fill={masked ? 'var(--danger)' : 'var(--text)'}
                >
                  {masked ? '−∞' : rawScores[i][j].toFixed(1)}
                </text>
              </g>
            );
          })}
        </g>
      ))}

      {/* Arrow */}
      <line x1="380" y1="108" x2="432" y2="108" stroke="var(--accent)" strokeWidth="2.4" />
      <polygon points="432,103 442,108 432,113" fill="var(--accent)" />
      <text x="408" y="96" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        softmax
      </text>
      <text x="408" y="124" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--danger)">
        e⁻∞ = 0
      </text>

      {/* Right: Post-Softmax Probabilities */}
      <rect x="446" y="10" width="360" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="626" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        2. Lower-Triangular Attention Weights (Row Sum = 1)
      </text>
      <text x="626" y="45" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero future leakage → all S targets trained in 1 parallel pass!
      </text>

      {tokens.map((t, j) => (
        <text key={t} x={540 + j * 64} y="64" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          V:{t}
        </text>
      ))}

      {tokens.map((t, i) => (
        <g key={t}>
          <text x="500" y={89 + i * 28} textAnchor="end" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            z:{t}
          </text>
          {tokens.map((_, j) => {
            const masked = j > i;
            return (
              <g key={j}>
                <rect
                  x={510 + j * 64}
                  y={72 + i * 28}
                  width="58"
                  height="23"
                  rx="4"
                  fill={masked ? 'var(--bg-subtle)' : 'var(--bg-elevated)'}
                  stroke={masked ? 'var(--border)' : 'var(--ok)'}
                  strokeWidth={masked ? '1' : '1.3'}
                  opacity={masked ? 0.55 : 1}
                />
                <text
                  x={539 + j * 64}
                  y={87 + i * 28}
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight={masked ? '500' : '700'}
                  fontFamily="var(--font-mono)"
                  fill={masked ? 'var(--text-faint)' : 'var(--ok)'}
                >
                  {probs[i][j]}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

function ModernTransformerBlockSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Modern Decoder-Only Transformer block: Input to Pre-RMSNorm, Causal Attention, Residual Add, Pre-RMSNorm, SwiGLU FFN, Residual Add"
    >
      {/* Main Residual Highway */}
      <line x1="26" y1="42" x2="790" y2="42" stroke="var(--ok)" strokeWidth="2.8" />
      <polygon points="788,37 798,42 788,47" fill="var(--ok)" />
      <text x="410" y="27" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--ok)">
        Unobstructed Residual Gradient Highway (x → x + Attn(Norm(x)) → + FFN(Norm(·)))
      </text>

      {/* Input pill */}
      <rect x="14" y="64" width="64" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="46" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Input
      </text>
      <text x="46" y="93" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [S × d]
      </text>
      <line x1="46" y1="64" x2="46" y2="42" stroke="var(--ok)" strokeWidth="2" />
      <line x1="78" y1="82" x2="98" y2="82" stroke="var(--accent)" strokeWidth="1.8" />

      {/* Sub-block 1: Pre-RMSNorm + Causal MHA/GQA */}
      <rect x="98" y="60" width="90" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="143" y="79" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--teal)">
        Pre-RMSNorm
      </text>
      <text x="143" y="94" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No mean shift
      </text>

      <line x1="188" y1="82" x2="206" y2="82" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="204,78 212,82 204,86" fill="var(--accent)" />

      <rect x="212" y="54" width="174" height="100" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="299" y="73" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--accent)">
        Causal Multi-Head Attn
      </text>
      <text x="299" y="90" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Q,K,V → h parallel heads (d_h)
      </text>
      <text x="299" y="106" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Head 1: syntax · Head 2: coref
      </text>
      <text x="299" y="122" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Concat(h₁..hₙ) · W_O
      </text>
      <text x="299" y="142" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--accent)">
        Token-to-Token Mixing
      </text>

      {/* Residual Add 1 */}
      <line x1="386" y1="82" x2="412" y2="82" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="412" y1="82" x2="412" y2="54" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="412" cy="42" r="11" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="412" y="46" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ok)">
        +
      </text>

      {/* Tap down to Sub-block 2 */}
      <line x1="436" y1="42" x2="436" y2="82" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="436" y1="82" x2="452" y2="82" stroke="var(--purple)" strokeWidth="1.8" />
      <polygon points="450,78 458,82 450,86" fill="var(--purple)" />

      {/* Sub-block 2: Pre-RMSNorm + SwiGLU FFN */}
      <rect x="458" y="60" width="90" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="503" y="79" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--teal)">
        Pre-RMSNorm
      </text>
      <text x="503" y="94" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Stabilizes depth
      </text>

      <line x1="548" y1="82" x2="566" y2="82" stroke="var(--purple)" strokeWidth="1.8" />
      <polygon points="564,78 572,82 564,86" fill="var(--purple)" />

      <rect x="572" y="54" width="166" height="100" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="655" y="73" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--purple)">
        SwiGLU FFN (3 GEMMs)
      </text>
      <text x="655" y="90" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        g = SiLU(x · W_gate)
      </text>
      <text x="655" y="106" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        u = x · W_up (dim ≈ 8/3 d)
      </text>
      <text x="655" y="122" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        out = (g ⊙ u) · W_down
      </text>
      <text x="655" y="142" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--purple)">
        Per-Token Feature Compute (~⅔ params)
      </text>

      {/* Residual Add 2 */}
      <line x1="738" y1="82" x2="764" y2="82" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="764" y1="82" x2="764" y2="54" stroke="var(--purple)" strokeWidth="1.8" />
      <circle cx="764" cy="42" r="11" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="764" y="46" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ok)">
        +
      </text>

      {/* Bottom Repeat Banner */}
      <rect x="98" y="170" width="640" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="418" y="186" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--text)">
        Repeat L identical layers (Llama-3 8B: L=32 · 70B: L=80 · 405B: L=126)
      </text>
      <text x="418" y="199" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Final RMSNorm → LM Head [d_model × V] logits → Softmax next-token probabilities
      </text>
    </svg>
  );
}

function RopeRotationSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="RoPE 2D rotation showing query at position m rotated by m theta and key at position n rotated by n theta so their inner product depends only on relative distance m minus n"
    >
      {/* Left: 2D Polar Rotation Plane */}
      <rect x="14" y="10" width="320" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="174" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--text)">
        RoPE: Rotate Each 2D Pair (x₂ᵢ, x₂ᵢ₊₁)
      </text>

      {/* Axes */}
      <line x1="74" y1="118" x2="274" y2="118" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="174" y1="44" x2="174" y2="184" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="174" cy="118" r="56" fill="none" stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1.2" />

      {/* k_n vector at angle n*theta (say 25 deg) */}
      <line x1="174" y1="118" x2="225" y2="94" stroke="var(--teal)" strokeWidth="2.5" />
      <circle cx="225" cy="94" r="3.5" fill="var(--teal)" />
      <text x="232" y="92" fontSize="9.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--teal)">
        R(nθ)·kₙ
      </text>

      {/* q_m vector at angle m*theta (say 78 deg) */}
      <line x1="174" y1="118" x2="186" y2="63" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx="186" cy="63" r="3.5" fill="var(--accent)" />
      <text x="192" y="59" fontSize="9.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
        R(mθ)·qₘ
      </text>

      {/* Relative angle arc */}
      <path d="M 205 104 A 34 34 0 0 0 181 85" fill="none" stroke="var(--purple)" strokeWidth="2.2" />
      <text x="206" y="76" fontSize="9.0" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--purple)">
        (m−n)θᵢ
      </text>

      <text x="174" y="179" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--text-secondary)">
        Applied to Q and K ONLY (never V!)
      </text>

      {/* Right: Algebraic Invariance & Multi-Frequency Clock */}
      <rect x="352" y="10" width="454" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="579" y="32" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--text)">
        Why Relative Distance Emerges Automatically
      </text>

      <rect x="368" y="44" width="422" height="52" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.3" />
      <text x="579" y="64" textAnchor="middle" fontSize="9.6" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--purple)">
        (R(mθ) qₘ)ᵀ (R(nθ) kₙ) = qₘᵀ R((n − m)θ) kₙ
      </text>
      <text x="579" y="84" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Rotation matrices satisfy R(a)ᵀ R(b) = R(b − a): dot product sees ONLY offset (m − n)!
      </text>

      {/* Multi-frequency geometric progression */}
      <text x="370" y="116" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Multi-Scale Clocks across d_h / 2 pairs (θᵢ = base^(−2i / d_h)):
      </text>
      {[
        { y: 126, label: 'Low i (i=0): Fast second-hand', desc: 'High freq θ₀ = 1.0 rad/tok → exact local neighbors', col: 'var(--accent)' },
        { y: 150, label: 'Mid i: Minute-hand', desc: 'Medium freq → paragraph & clause spans', col: 'var(--teal)' },
        { y: 174, label: 'High i (i=d_h/2−1): Hour-hand', desc: 'Ultra-slow θ ≈ 1/base → 128K+ long-range order', col: 'var(--ok)' },
      ].map((row) => (
        <g key={row.label}>
          <circle cx="378" cy={row.y + 4} r="3.5" fill={row.col} />
          <text x="388" y={row.y + 8} fontSize="8.4" fontWeight="700" fill={row.col}>
            {row.label}:
          </text>
          <text x="546" y={row.y + 8} fontSize="8.2" fill="var(--text-secondary)">
            {row.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function RopeWavelengthExtensionSvg() {
  return (
    <svg
      viewBox="0 0 820 144"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="RoPE pair wavelengths lambda_i = 2 pi b^(2i/d_h) compared to training context S_train showing why NTK and YaRN preserve fast local clocks while stretching slow global clocks"
    >
      <rect x="12" y="8" width="796" height="128" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="27" fontSize="10.0" fontWeight="750" fill="var(--text)">
        RoPE Wavelength Spectrum (d_h = 128, b = 10K): λᵢ = 2π · b^(2i / d_h) vs. S_train = 8K
      </text>
      <text x="794" y="27" textAnchor="end" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        S_train = 8K → S_new = 128K (s = 16)
      </text>

      {/* S_train vertical threshold line */}
      <line x1="560" y1="36" x2="560" y2="128" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="565" y="47" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        S_train = 8K boundary
      </text>

      {/* Band 1: High-freq short wavelength */}
      <text x="26" y="61" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        i = 0 (λ₀ = 2π ≈ 6.3 tok)
      </text>
      <rect x="210" y="51" width="90" height="14" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="308" y="61" fontSize="7.9" fill="var(--text-secondary)">
        λ₀ ≪ S_train (many cycles seen) → <tspan fontWeight="700" fill="var(--ok)">YaRN/NTK: keep sharp!</tspan> (PI blurs!)
      </text>

      {/* Band 2: Mid-freq */}
      <text x="26" y="86" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Mid i (λᵢ ≈ 1,000 tok)
      </text>
      <rect x="210" y="76" width="210" height="14" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="428" y="86" fontSize="7.9" fill="var(--text-secondary)">
        Transition band → <tspan fontWeight="700" fill="var(--accent)">YaRN smooth ramp</tspan>
      </text>

      {/* Band 3: Low-freq long wavelength */}
      <text x="26" y="111" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        i = 63 (λ₆₃ ≈ 54.4K &gt; 8K)
      </text>
      <rect x="210" y="101" width="350" height="14" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <rect x="560" y="101" width="160" height="14" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="640" y="111" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">
        Unseen phase! → Interpolate
      </text>
    </svg>
  );
}

function MhaMqaGqaSvg() {
  const cols = [
    {
      x: 12,
      title: 'MHA (Multi-Head)',
      sub: 'Vaswani et al., 2017',
      ratio: '1 : 1 (8 Q → 8 KV)',
      kvGroups: [
        [0],
        [1],
        [2],
        [3],
        [4],
        [5],
        [6],
        [7],
      ],
      kvMem: '1.0× (Baseline — HUGE)',
      tone: 'var(--danger)',
      bg: 'var(--danger-soft)',
      bd: 'var(--danger-border)',
    },
    {
      x: 282,
      title: 'GQA (Grouped-Query)',
      sub: 'Ainslie et al., EMNLP 2023',
      ratio: '4 : 1 shown (Llama-3 70B = 8:1)',
      kvGroups: [
        [0, 1, 2, 3],
        [4, 5, 6, 7],
      ],
      kvMem: '4×–8× smaller KV · Near-MHA quality',
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
      bd: 'var(--ok-border)',
    },
    {
      x: 552,
      title: 'MQA (Multi-Query)',
      sub: 'Shazeer, 2019',
      ratio: '8 : 1 shown (All Q → 1 KV)',
      kvGroups: [[0, 1, 2, 3, 4, 5, 6, 7]],
      kvMem: 'n_q× smaller KV · Slight quality drop',
      tone: 'var(--warn)',
      bg: 'var(--warn-soft)',
      bd: 'var(--warn-border)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Multi-Head Attention, Grouped-Query Attention, and Multi-Query Attention head sharing topologies"
    >
      {cols.map((col) => {
        const w = 256;
        const qStart = col.x + 14;
        const qStep = 29;
        const kvCount = col.kvGroups.length;
        const kvSpacing = (w - 28) / kvCount;

        return (
          <g key={col.title}>
            <rect x={col.x} y="10" width={w} height="198" rx="10" fill={col.bg} stroke={col.bd} strokeWidth="1.5" />
            <text x={col.x + w / 2} y="30" textAnchor="middle" fontSize="10.6" fontWeight="750" fill={col.tone}>
              {col.title}
            </text>
            <text x={col.x + w / 2} y="44" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {col.sub}
            </text>

            {/* Query Heads Row */}
            <text x={col.x + 14} y="62" fontSize="7.8" fontWeight="700" fill="var(--text-secondary)">
              Query Heads (Q):
            </text>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((q) => (
              <g key={q}>
                <rect
                  x={qStart + q * qStep}
                  y="68"
                  width="23"
                  height="22"
                  rx="4"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="1.2"
                />
                <text
                  x={qStart + q * qStep + 11.5}
                  y="82"
                  textAnchor="middle"
                  fontSize="7.8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--accent)"
                >
                  Q{q + 1}
                </text>
              </g>
            ))}

            {/* Connecting wires & KV Heads */}
            {col.kvGroups.map((group, gIdx) => {
              const kvCenterX = col.x + 14 + gIdx * kvSpacing + kvSpacing / 2;
              const kvBoxW = kvCount === 8 ? 23 : kvCount === 2 ? 78 : 112;
              return (
                <g key={gIdx}>
                  {group.map((qIdx) => {
                    const qCenterX = qStart + qIdx * qStep + 11.5;
                    return (
                      <line
                        key={qIdx}
                        x1={qCenterX}
                        y1="90"
                        x2={kvCenterX}
                        y2="128"
                        stroke={col.tone}
                        strokeWidth="1.25"
                        opacity="0.72"
                      />
                    );
                  })}
                  <rect
                    x={kvCenterX - kvBoxW / 2}
                    y="128"
                    width={kvBoxW}
                    height="24"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke={col.tone}
                    strokeWidth="1.5"
                  />
                  <text
                    x={kvCenterX}
                    y="143"
                    textAnchor="middle"
                    fontSize="8.1"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={col.tone}
                  >
                    {kvCount === 8 ? `KV${gIdx + 1}` : kvCount === 2 ? `Shared KV ${gIdx + 1}` : '1 Shared K/V Head'}
                  </text>
                </g>
              );
            })}

            {/* Bottom Summary */}
            <rect x={col.x + 12} y="164" width={w - 24} height="34" rx="6" fill="var(--bg-elevated)" stroke={col.bd} strokeWidth="1.1" />
            <text x={col.x + w / 2} y="179" textAnchor="middle" fontSize="8.1" fontWeight="700" fill={col.tone}>
              {col.kvMem}
            </text>
            <text x={col.x + w / 2} y="192" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {col.ratio}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const transformersAndAttentionTopic: Topic = {
  id: 'tokenization-self-attention',
  number: '4.1',
  title: 'Tokenization, Self-Attention & Modern Transformer Blocks',
  summary:
    'From raw text to BPE subword IDs, why Transformers replaced sequential RNNs, Scaled Dot-Product Attention worked by hand, Causal Masking, Multi-Head Attention, RoPE, Grouped-Query Attention (GQA), and Chinchilla vs. Inference-Optimal Scaling.',
  status: 'ready',
  sections: [
    {
      id: 'tokenization-self-attention-foundations',
      number: '4.1.1',
      title: 'Subword Tokenization, Self-Attention & Transformer Blocks',
      depth: 'concept',
      summary:
        'Build the complete forward pass of a modern Decoder-Only Transformer from first principles: BPE tokenization, why RNNs stalled GPUs, exact Scaled Dot-Product Attention arithmetic, causal masking, Multi-Head Attention, and the Pre-RMSNorm + SwiGLU block.',
      prerequisites: [
        'ML Chapter 3: Tensors, GEMM (2MNK FLOPs), Softmax, Cross-Entropy, Residual Connections, RMSNorm',
      ],
      terms: [
        'Token',
        'Byte-Pair Encoding (BPE)',
        'Vocabulary (V)',
        'Embedding Matrix',
        'Recurrent Neural Network (RNN)',
        'Self-Attention',
        'Query / Key / Value (Q, K, V)',
        'Scaled Dot-Product Attention',
        'Causal Mask',
        'Multi-Head Attention (MHA)',
        'Pre-RMSNorm',
        'SwiGLU FFN',
      ],
      slides: [
        {
          id: 'bpe-subword-tokenization',
          title: 'Subword Tokenization (BPE): Turning Text into Integer IDs',
          subtitle: 'Why character-level explodes sequence length, word-level explodes vocabulary, and BPE splits the difference',
          tag: 'Input Pipeline',
          fragments: 3,
          takeaway:
            'Byte-Pair Encoding (BPE) greedily merges frequent byte pairs into a fixed subword vocabulary V (e.g. 128K), keeping sequences compact while eliminating out-of-vocabulary words.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                      Character-Level (V ≈ 256)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Tiny embedding table, but a 1,000-word page becomes <strong>~5,500 tokens</strong> — making sequence-length <code className="mono">S</code> pairwise attention (<code className="mono">O(S²)</code>) <strong>~25× slower</strong>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      Word-Level (V &gt; 1,000,000)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Embedding matrix explodes in RAM, and any typo, URL, or code identifier hits <code className="mono">&lt;UNK&gt;</code> (a catch-all &ldquo;unknown token&rdquo; ID that erases the actual text).
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.25rem' }}>
                      Subword BPE (V ≈ 32K–128K)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Frequent words stay 1 token (~4 chars/tok in English); rare words fall back cleanly to known pieces or raw <strong>UTF-8</strong> bytes (the standard 8-bit text encoding covering every script &amp; emoji).
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <BpeMergeTraceSvg />
              </Fragment>

              <Fragment index={3}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.81rem' }}>
                  <span>
                    <strong>Tokenizer Quirks Matter in Production:</strong> An LLM never sees characters directly — only integer IDs. Splitting <code className="mono">"123456"</code> differently than <code className="mono">"123" + "456"</code> hurts arithmetic, and non-Latin languages can consume <strong>2–4× more tokens</strong> per sentence — directly multiplying API cost and <strong>KV-cache RAM</strong> (a saved per-token memory buffer so generation doesn&rsquo;t recompute past tokens, sized in Topic 4.2).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Neural networks operate exclusively on floating-point tensors, not UTF-8 strings. A{' '}
                <strong>tokenizer</strong> maps raw text into a sequence of integer{' '}
                <strong>token IDs</strong> in <code className="mono">[0, V − 1]</code>, where{' '}
                <code className="mono">V</code> is the <strong>vocabulary size</strong> (e.g.,{' '}
                <code className="mono">50,257</code> in GPT-2, <code className="mono">100,277</code> in
                GPT-4 <code className="mono">cl100k_base</code>, and <code className="mono">128,256</code>{' '}
                in Llama 3). Each integer ID then indexes one row of a learned{' '}
                <strong>Embedding Matrix</strong> <MathFormula tex="E \in \mathbb{R}^{V \times d_{\text{model}}}" />,
                converting an <MathFormula tex="S" />-token prompt into an input tensor{' '}
                <MathFormula tex="X \in \mathbb{R}^{S \times d_{\text{model}}}" />.
              </p>
              <p>
                <strong>Byte-Pair Encoding (BPE)</strong> (originally a 1994 data compression algorithm,
                adapted for neural NLP by Sennrich et al., ACL 2016) starts from the 256 raw UTF-8 bytes
                (guaranteeing zero out-of-vocabulary <code className="mono">&lt;UNK&gt;</code> failures on
                any Unicode emoji or binary snippet). Walk through the concrete corpus trace in the diagram
                above: starting from separated characters <code className="mono">l o w · l o w e r · n e w e s t</code>,
                Merge #1 combines the most frequent adjacent pair <code className="mono">(e, s) → es</code>;
                Merge #2 joins <code className="mono">(es, t) → est</code>; Merge #3 folds{' '}
                <code className="mono">(l, o) → lo</code> and then <code className="mono">(lo, w) → low</code>.
                Repeating this greedy loop until hitting target vocabulary <code className="mono">V</code>{' '}
                (e.g., <code className="mono">128,256</code>) keeps common words like{' '}
                <code className="mono">&quot;low&quot;</code> as a single token (<code className="mono">ID 4821</code>),
                while rarer words like <code className="mono">&quot;strawberry&quot;</code> split into{' '}
                <code className="mono">&quot;straw&quot; + &quot;berry&quot; → [3019, 1844]</code> — which
                explains why LLMs often miscount letters inside words! Modern byte-level BPE engines (e.g.,{' '}
                <code className="mono">tiktoken</code> / <code className="mono">o200k_base</code> at 200K vocab)
                first apply a regex pre-tokenizer (splitting whitespace, punctuation, and 3-digit integer
                chunks in Llama 3 vs. 1-digit in Llama 2) plus reserved chat/tool control tokens (
                <code className="mono">&lt;|eot_id|&gt;</code>) before running merges.
              </p>
              <Callout kind="production" title="Vocabulary Size Trade-Off (Llama 2 → Llama 3)">
                Llama 2 used <code className="mono">V = 32,000</code>, while Llama 3 jumped to{' '}
                <code className="mono">V = 128,256</code>. A 4× larger vocabulary increases the input
                embedding table <MathFormula tex="E" /> and final LM-head output projection matrix (mapping{' '}
                <code className="mono">d_model → V</code> logits, kept <em>untied</em> in Llama 3 vs.
                weight-tied in GPT-2: for Llama-3 8B with <code className="mono">d_model = 4096</code>,
                those two matrices hold <code className="mono">2 × 128,256 × 4096 ≈ 1.05B</code> parameters!),
                but cuts token count by ~15% on English and dramatically reduces token inflation on code and
                multilingual text — lowering both training compute and inference memory.
              </Callout>
              <Callout kind="invariant" title="Cross-Entropy Perplexity (PPL) vs. Bits-Per-Byte (BPB)">
                Raw perplexity (<MathFormula tex="\exp(\text{mean NLL per token})" />) is{' '}
                <strong>tokenizer-dependent</strong>: merging common words into a larger vocabulary{' '}
                <code className="mono">V</code> packs more bits into each token, raising per-token PPL
                even at equal text compression. To compare models across different tokenizers fairly,
                evaluate <strong>Bits-Per-Byte (BPB)</strong>:{' '}
                <MathFormula tex="\text{BPB} = (\sum \text{NLL}_{\text{nats}} / \ln 2) / \text{UTF-8 bytes}" />.
              </Callout>
              <Callout kind="pitfall" title="Trailing Spaces &amp; Prompt-Boundary Tokenization Bugs">
                Because BPE merges leading spaces into words (<code className="mono">" cat"</code> is a
                different token ID than <code className="mono">"cat"</code>), appending a trailing space at
                the end of a prompt forces the model to generate a rare spaceless continuation token,
                degrading output quality. Production serving frameworks also guard against{' '}
                <em>SolidGoldMagikarp</em>-style glitch tokens — strings (such as Reddit usernames) scraped
                into the tokenizer vocabulary but filtered from pre-training corpora, leaving their
                embedding rows nearly un-updated at random initialization.
              </Callout>
            </>
          ),
          terms: ['Token', 'Byte-Pair Encoding (BPE)', 'Vocabulary (V)', 'Embedding Matrix'],
          references: [
            {
              label: 'Neural Machine Translation of Rare Words with Subword Units',
              authors: 'Sennrich, Haddow, Birch',
              venue: 'ACL',
              year: 2016,
              note: 'Introduced subword BPE tokenization for neural sequence models.',
            },
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'Dubey et al. (Meta AI)',
              venue: 'arXiv:2407.21783',
              year: 2024,
              note: 'Documents the 128K tiktoken-based BPE vocabulary and compression gains.',
            },
          ],
        },
        {
          id: 'rnn-bottleneck-to-transformers',
          title: 'The Bottleneck Before Transformers: Why RNNs Hit a Wall',
          subtitle: 'Why sequential recurrence starved GPUs and forgot long-range context — and how Self-Attention broke both walls',
          tag: 'Motivation',
          fragments: 2,
          takeaway:
            'RNNs serialize computation across sequence length S (O(S) depth), starving parallel GPU Tensor Cores; Transformers replace recurrence with all-to-all matrix multiplication (O(1) path length).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <RnnVsTransformerSvg />
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    <em>Inline glossary:</em> <strong style={{ color: 'var(--text-secondary)' }}>on-chip SRAM</strong> = fast tiny scratchpad inside the GPU chip (Ch 5; contrasted with large off-chip HBM in Topic 4.2).
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why RNNs Failed to Scale to Trillions of Tokens
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      1. <strong>Hardware mismatch:</strong> Computing <code className="mono">h_1000</code> must wait for <code className="mono">h_999</code> — you cannot parallelize across tokens during training.<br />
                      2. <strong>Information bottleneck:</strong> The entire past document is crushed into one fixed-size vector <code className="mono">h_t</code>, causing vanishing gradients over long spans.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      What Self-Attention Unlocked (Vaswani et al., 2017)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      1. <strong>Full sequence parallelism:</strong> Every token interacts with every other token via dense <code className="mono">GEMM</code> ops that saturate GPU Tensor Cores (dedicated hardware tile matrix-multiply units).<br />
                      2. <strong>O(1) gradient hop:</strong> Token 1 and token 10,000 communicate directly in a single dot product — no 9,999-step telephone game.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before 2017, sequence modeling was dominated by{' '}
                <strong>Recurrent Neural Networks (RNNs)</strong> and gated variants (LSTMs, GRUs). Follow
                the left panel of the diagram: an RNN reads one token <MathFormula tex="x_t" /> at a time
                and updates a fixed-size <strong>hidden state</strong> vector{' '}
                <MathFormula tex="h_t = f(W_h h_{t-1} + W_x x_t)" />. That forces a strict serial chain{' '}
                <code className="mono">h₁ → h₂ → h₃ → h₄</code>: <code className="mono">h₄</code> cannot
                begin until <code className="mono">h₃</code> finishes, which waits on <code className="mono">h₂</code>,
                which waits on <code className="mono">h₁</code>. Over a 4,096-token document, training must
                execute 4,096 sequential kernel steps — starving GPUs built for massive parallel matrix
                multiplications (<code className="mono">GEMM</code>) — while squeezing everything from{' '}
                <code className="mono">x₁</code> through the same fixed-size state vector across every hop.
              </p>
              <p>
                <strong>Self-Attention</strong> (introduced as the sole sequence mixer in Vaswani et al.,
                NeurIPS 2017, <em>&ldquo;Attention Is All You Need&rdquo;</em>) replaces that serial chain
                with the right panel: <code className="mono">x₁..x₄ → z₁..z₄</code> all run simultaneously!
                Every output token <code className="mono">zᵢ</code> draws a direct edge to every input token{' '}
                <code className="mono">xⱼ</code> in a single parallel matrix multiply (<MathFormula tex="O(1)" />{' '}
                sequential depth and <MathFormula tex="O(1)" /> gradient path length). The price is the{' '}
                <MathFormula tex="O(S^2)" /> pairwise score matrix across sequence length{' '}
                <MathFormula tex="S" /> — a tradeoff that unlocked internet-scale pre-training on GPUs and
                TPUs, and directly motivates the KV-cache and on-chip SRAM FlashAttention tiling in
                Chapters 4 and 5.
              </p>
              <Callout kind="invariant" title="Hardware Lottery Principle">
                Transformers won not only because of modeling accuracy, but because their core operation —
                batched dense <code className="mono">GEMM</code> — maps directly onto GPU Tensor Cores
                (dedicated matrix-multiply execution units) and TPU systolic arrays (2D grids of streaming
                multiply-accumulate ALUs) at &gt;50% hardware utilization during training. Notice that modern
                State Space Models (SSMs like Mamba in Chapter 9) try to reclaim RNN-like{' '}
                <MathFormula tex="O(S)" /> inference cost while using parallel prefix-scans during training.
              </Callout>
            </>
          ),
          terms: ['Recurrent Neural Network (RNN)', 'Hidden State', 'Self-Attention'],
          references: [
            {
              label: 'Attention Is All You Need',
              authors: 'Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin',
              venue: 'NeurIPS',
              year: 2017,
              note: 'Replaced recurrent sequence processing with parallel multi-head self-attention.',
            },
          ],
        },
        {
          id: 'scaled-dot-product-attention',
          title: 'Scaled Dot-Product Attention: Concrete 3-Token Walkthrough',
          subtitle: 'Queries, Keys, Values worked by hand — and why dividing by √d_k prevents gradient death',
          tag: 'Core Equation',
          fragments: 5,
          takeaway:
            'Each token projects into Query (what I seek), Key (what I advertise), and Value (what I pass); dividing QKᵀ by √d_k keeps logit variance at 1 so softmax does not saturate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.58rem 0.9rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                  <div>
                    <MathFormula tex="\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{Q K^T}{\sqrt{d_k}}\right) V" display />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    <span><strong style={{ color: 'var(--accent)' }}>Q = XW_Q</strong> (Query: <em>&ldquo;What context do I need?&rdquo;</em>)</span>
                    <span><strong style={{ color: 'var(--teal)' }}>K = XW_K</strong> (Key: <em>&ldquo;What content do I match?&rdquo;</em>)</span>
                    <span><strong style={{ color: 'var(--purple)' }}>V = XW_V</strong> (Value: <em>&ldquo;Payload I contribute if matched&rdquo;</em>)</span>
                  </div>
                </div>
              </Fragment>

              <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.45rem' }}>
                  Worked Example: Query &ldquo;sat&rdquo; (q_sat = [1, 2, 0, 1]) Attending Over [&ldquo;The&rdquo;, &ldquo;cat&rdquo;, &ldquo;sat&rdquo;] (d_k = 4 → √d_k = 2)
                </div>
                <div className="lab-grid-3" style={{ gap: '0.55rem' }}>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ padding: '0.52rem 0.68rem', background: 'var(--bg-subtle)' }}>
                      <div className="panel-box-title" style={{ fontSize: '0.74rem', color: 'var(--accent)', marginBottom: '0.32rem' }}>
                        Beat 1: Raw Dot (q · k_j)
                      </div>
                      <div className="mono" style={{ fontSize: '0.75rem', lineHeight: 1.62, color: 'var(--text-secondary)' }}>
                        <div>&ldquo;The&rdquo; [1,0,1,0]: <strong>1.0</strong></div>
                        <div style={{ color: 'var(--ok)' }}><strong>&ldquo;cat&rdquo; [2,2,0,0]: 6.0</strong></div>
                        <div>&ldquo;sat&rdquo; [0,1,1,0]: <strong>2.0</strong></div>
                      </div>
                    </div>
                  </Fragment>

                  <Fragment index={3}>
                    <div className="panel-box" style={{ padding: '0.52rem 0.68rem', background: 'var(--bg-subtle)' }}>
                      <div className="panel-box-title" style={{ fontSize: '0.74rem', color: 'var(--purple)', marginBottom: '0.32rem' }}>
                        Beat 2: Scaled (÷ √4 = 2)
                      </div>
                      <div className="mono" style={{ fontSize: '0.75rem', lineHeight: 1.62, color: 'var(--text-secondary)' }}>
                        <div>&ldquo;The&rdquo;: 1.0 ÷ 2 = <strong>0.50</strong></div>
                        <div style={{ color: 'var(--ok)' }}><strong>&ldquo;cat&rdquo;: 6.0 ÷ 2 = 3.00</strong></div>
                        <div>&ldquo;sat&rdquo;: 2.0 ÷ 2 = <strong>1.00</strong></div>
                      </div>
                    </div>
                  </Fragment>

                  <Fragment index={4}>
                    <div className="panel-box" style={{ padding: '0.52rem 0.68rem', background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ fontSize: '0.74rem', color: 'var(--ok)', marginBottom: '0.32rem' }}>
                        Beat 3: Softmax <span style={{ textTransform: 'none' }}>α</span> &amp; Output
                      </div>
                      <div className="mono" style={{ fontSize: '0.75rem', lineHeight: 1.62, color: 'var(--text-secondary)' }}>
                        <div>α = [<strong>6.7%</strong>, <strong style={{ color: 'var(--ok)' }}>82.1%</strong>, <strong>11.1%</strong>]</div>
                        <div>z_sat = 0.067·v_The + <strong style={{ color: 'var(--ok)' }}>0.821·v_cat</strong> + 0.111·v_sat</div>
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>

              <Fragment index={5}>
                <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.8rem', padding: '0.52rem 0.8rem' }}>
                  <span>
                    <strong>Why Divide by √d_k?</strong> If entries of <code className="mono">q, k</code> have mean 0 and variance 1, then <MathFormula tex="\text{Var}(q \cdot k) = d_k" />. At realistic <code className="mono">d_k = 128</code>, unscaled logits swing by <code className="mono">±25</code>, saturating softmax to a hard one-hot <code className="mono">[0, 1, 0]</code> where softmax gradients vanish to <code className="mono">≈ 0</code>!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of attention as a <strong>differentiable soft hash-table lookup</strong>. For every
                token embedding row <MathFormula tex="x_i \in \mathbb{R}^{d_{\text{model}}}" />, three
                learned linear projections create its Query, Key, and Value vectors:{' '}
                <MathFormula tex="Q = X W_Q" />, <MathFormula tex="K = X W_K" />,{' '}
                <MathFormula tex="V = X W_V" />, each of shape <MathFormula tex="[S \times d_k]" />.
              </p>
              <p>
                <strong>Exact Variance Proof for <MathFormula tex="1/\sqrt{d_k}" />:</strong> Suppose the
                coordinates <MathFormula tex="q_r, k_r" /> are independent random variables with mean{' '}
                <MathFormula tex="0" /> and variance <MathFormula tex="1" />. Then each product{' '}
                <MathFormula tex="q_r k_r" /> has mean <MathFormula tex="0" /> and variance{' '}
                <MathFormula tex="1" />. Summing <MathFormula tex="d_k" /> independent terms yields:
                <MathFormula tex="\text{Var}\!\left(\sum_{r=1}^{d_k} q_r k_r\right) = d_k \implies \text{Std}(q \cdot k) = \sqrt{d_k}" display />
                Dividing by <MathFormula tex="\sqrt{d_k}" /> restores unit variance (<MathFormula tex="\text{Var} = 1" />)
                regardless of head dimension! Without it, large dot products push{' '}
                <MathFormula tex="\text{softmax}(z)_j" /> to either <code className="mono">0</code> or{' '}
                <code className="mono">1</code>. Because the Jacobian of softmax is{' '}
                <MathFormula tex="\frac{\partial p_i}{\partial z_j} = p_i(\delta_{ij} - p_j)" /> (where the Kronecker delta{' '}
                <MathFormula tex="\delta_{ij} = \mathbf{1}[i=j]" /> is 1 if <MathFormula tex="i=j" /> else 0), whenever{' '}
                <MathFormula tex="p \to \{0, 1\}" /> every partial derivative collapses to{' '}
                <code className="mono">0</code> and attention stops learning.
              </p>
              <Callout kind="invariant" title="Matrix Dimensions Check (Staff Sanity Rule)">
                With batch size <code className="mono">B</code>, parallel attention heads <code className="mono">h</code>{' '}
                (defined on Slide 5), sequence length <code className="mono">S</code>, and head dim <code className="mono">d_k</code>:
                <br />
                • <code className="mono">Q · Kᵀ</code>: <code className="mono">[B, h, S, d_k] × [B, h, d_k, S] → [B, h, S, S]</code> (the quadratic score matrix!)
                <br />
                • <code className="mono">P · V</code>: <code className="mono">[B, h, S, S] × [B, h, S, d_k] → [B, h, S, d_k]</code>
              </Callout>
            </>
          ),
          terms: ['Query / Key / Value (Q, K, V)', 'Scaled Dot-Product Attention', 'Softmax Saturation'],
          references: [
            {
              label: 'Attention Is All You Need',
              authors: 'Vaswani et al.',
              venue: 'NeurIPS',
              year: 2017,
              note: 'Section 3.2.1 derives the 1/√d_k scaling factor.',
            },
          ],
        },
        {
          id: 'causal-masking',
          title: 'Causal Masking: Training All Tokens in Parallel Without Cheating',
          subtitle: 'Upper-triangular −∞ masking lets a decoder train on all S next-token targets in one parallel pass',
          tag: 'Autoregressive Invariant',
          fragments: 2,
          takeaway:
            'Adding an upper-triangular −∞ mask BEFORE softmax forces e^(−∞) = 0 on future positions, preserving causality while letting training compute all S tokens in parallel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <CausalMaskSvg />
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why −∞ Before Softmax (Never 0 After)?
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      If you zeroed scores <em>before</em> softmax, <code className="mono">e⁰ = 1</code> would still assign positive probability to future tokens! Adding <code className="mono">−∞</code> guarantees <code className="mono">e⁻∞ = 0</code> AND cleanly renormalizes the remaining past weights to sum to 1.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Parallel Training Bonus (Teacher Forcing)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      One forward pass on <code className="mono">[The, cat, sat, down]</code> simultaneously trains 4 next-token predictions: <code className="mono">The→cat</code>, <code className="mono">The cat→sat</code>, <code className="mono">The cat sat→down</code>, and <code className="mono">...→&lt;EOS&gt;</code>!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A language model’s objective is autoregressive next-token prediction:{' '}
                <MathFormula tex="P(x_1, \dots, x_S) = \prod_{t=1}^{S} P(x_t \mid x_1, \dots, x_{t-1})" />.
                At inference time, future tokens do not exist yet. During training, however, we already
                have the full document <code className="mono">[x₁, x₂, ..., x_S]</code> in memory. If
                token <code className="mono">x₂</code> (&ldquo;cat&rdquo;) could peek at{' '}
                <code className="mono">x₃</code> (&ldquo;sat&rdquo;) inside self-attention, the network
                would trivially copy the answer and achieve zero training loss while learning nothing.
              </p>
              <p>
                The <strong>Causal Mask</strong> solves this cleanly without giving up parallelism: we add
                a strictly upper-triangular matrix <MathFormula tex="M" /> where{' '}
                <MathFormula tex="M_{ij} = 0" /> for <MathFormula tex="j \le i" /> and{' '}
                <MathFormula tex="M_{ij} = -\infty" /> for <MathFormula tex="j > i" /> immediately prior to{' '}
                <code className="mono">softmax</code>. Because every row is independent, all{' '}
                <MathFormula tex="S" /> cross-entropy losses are computed in one parallel forward/backward
                pass.
              </p>
              <Callout kind="pitfall" title="NaN Bugs with BF16/FP16 Masking & Padding">
                In production kernels, masking with literal <code className="mono">-inf</code> on a fully
                masked row (such as a padded sequence row with no valid keys) produces{' '}
                <code className="mono">0 / 0 = NaN</code> inside softmax, poisoning the entire batch’s
                gradients. Frameworks either use a large finite negative sentinel (e.g.,{' '}
                <code className="mono">-1e9</code> in FP32 or <code className="mono">torch.finfo(dtype).min</code>)
                or pack variable-length sequences without padding using FlashAttention{' '}
                <code className="mono">varlen</code> cumulative sequence-length offsets (Chapter 5).
              </Callout>
              <Callout kind="invariant" title="Causal Mask Enables KV-Caching!">
                Look closely at row 1 (<code className="mono">The</code>) and row 2 (<code className="mono">cat</code>)
                in the causal matrix: because they can NEVER attend to tokens arriving after them, their
                Key and Value vectors are <strong>100% immutable</strong> once computed. That exact
                invariance is what makes KV-caching mathematically lossless in Topic 4.2!
              </Callout>
            </>
          ),
          terms: ['Causal Mask', 'Teacher Forcing', 'Autoregressive Modeling'],
          references: [
            {
              label: 'Attention Is All You Need',
              authors: 'Vaswani et al.',
              venue: 'NeurIPS',
              year: 2017,
              note: 'Defines masked self-attention in decoder stacks to preserve autoregressive ordering.',
            },
          ],
        },
        {
          id: 'multi-head-and-modern-block',
          title: 'Multi-Head Attention & The Modern Decoder-Only Block',
          subtitle: 'Parallel attention subspaces + Pre-RMSNorm + SwiGLU FFN — the exact blueprint of Llama 3, GPT-4 & Claude',
          tag: 'Architecture Blueprint',
          fragments: 3,
          takeaway:
            'Multi-Head Attention lets h heads specialize in parallel subspaces; modern LLMs stack L Pre-RMSNorm + Causal Attention + SwiGLU FFN blocks along a clean residual highway.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <ModernTransformerBlockSvg />
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Multi-Head Attention (MHA)?
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      One softmax distribution focuses on one pattern at a time. Splitting <code className="mono">d_model = 4096</code> into <code className="mono">h = 32</code> heads of <code className="mono">d_h = 128</code> costs the <strong>same total FLOPs</strong> while letting heads track syntax, pronouns, brackets, and induction patterns (e.g. copying <code className="mono">[A][B]…[A]→[B]</code>), then mixing via <code className="mono">W_O</code>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2017 vs. 2024–2026 Modern Upgrades
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      • <strong>Pre-RMSNorm</strong> (<code className="mono">x + F(RMSNorm(x))</code> vs. 2017 Post-Norm <code className="mono">Norm(x + F(x))</code>) preserves clean residual gradients; <strong>QK-Norm</strong> (<code className="mono">RMSNorm(Q), RMSNorm(K)</code> in Gemma 2/3, Qwen3, Llama 4) caps logit spikes.<br />
                      • <strong>SwiGLU FFN</strong>: <code className="mono">(SiLU(xW_gate) ⊙ xW_up)W_down</code>, where <code className="mono">SiLU(z)=z·σ(z)</code> (<code className="mono">σ</code> = sigmoid), <code className="mono">⊙</code> = element-wise multiply; final <strong>LM Head</strong> <code className="mono">[d_model × V]</code> outputs logits.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem', padding: '0.5rem 0.8rem' }}>
                  <span>
                    <strong>Parameter Accounting (Quick Staff Check):</strong> In a standard layer with width <code className="mono">d</code>, Attention weights (<code className="mono">W_Q, W_K, W_V, W_O</code>) take <code className="mono">4d²</code> params (or <code className="mono">&lt; 4d²</code> when K/V heads are shared in Topic 4.1.2), while SwiGLU FFN (3 matrices of <code className="mono">d × 8d/3</code>) takes <code className="mono">8d²</code> params → <strong className="mono">≈ 12 L d²</strong> total non-embedding parameters!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Multi-Head Attention (MHA)</strong> slices the hidden dimension{' '}
                <MathFormula tex="d_{\text{model}}" /> into <MathFormula tex="h" /> independent heads of
                dimension <MathFormula tex="d_h = d_{\text{model}} / h" /> (universally{' '}
                <code className="mono">d_h = 128</code> across Llama-3 8B/70B/405B, Mistral, Qwen, and
                most frontier models because 128 aligns cleanly with GPU Tensor Core tiles):
                <MathFormula tex="\text{MHA}(X) = \text{Concat}(\text{head}_1, \dots, \text{head}_h)\,W_O, \quad \text{head}_i = \text{Attention}(X W_Q^{(i)}, X W_K^{(i)}, X W_V^{(i)})" display />
              </p>
              <p>
                <strong>Modern Decoder-Only Block Evolution:</strong> The original 2017 Transformer was an
                Encoder–Decoder machine-translation model using <em>Post-LayerNorm</em> (normalizing{' '}
                <em>after</em> the residual addition) and a 2-layer ReLU FFN. Virtually every modern LLM
                (GPT-3/4, Llama 2/3, Claude, Gemini, Qwen, DeepSeek) uses a{' '}
                <strong>Decoder-Only</strong> stack with two key upgrades:
              </p>
              <ul>
                <li>
                  <strong>Pre-RMSNorm:</strong> Places RMSNorm (Chapter 3) on the branch input rather than
                  the main residual path, preserving a direct identity gradient path from layer{' '}
                  <MathFormula tex="L" /> back to layer <MathFormula tex="1" />.
                </li>
                <li>
                  <strong>SwiGLU Feed-Forward Network</strong> (Shazeer, 2020): Uses three projections
                  instead of two — <MathFormula tex="\text{SwiGLU}(x) = (\text{SiLU}(x W_{\text{gate}}) \odot x W_{\text{up}}) W_{\text{down}}" />{' '}
                  where <MathFormula tex="\text{SiLU}(z) = z \cdot \sigma(z)" /> and inner width is{' '}
                  <MathFormula tex="d_{\text{ff}} \approx \frac{8}{3} d_{\text{model}}" /> (rounded to a
                  multiple of 256 for Tensor Core alignment), keeping total FFN parameter count equal to a
                  classical <MathFormula tex="4 d_{\text{model}}" /> 2-matrix FFN (<MathFormula tex="3 \times \frac{8}{3} d^2 = 8 d^2" />)
                  while consistently lowering perplexity.
                </li>
              </ul>
              <Callout kind="production" title="Rule of Thumb: 12 L d²">
                For quick back-of-the-envelope capacity estimates: a dense Transformer has roughly{' '}
                <MathFormula tex="4 d^2" /> parameters in Attention and <MathFormula tex="8 d^2" /> in FFN
                per layer (<MathFormula tex="\approx 12 L d^2" /> total, slightly less when GQA shrinks{' '}
                <MathFormula tex="W_K, W_V" />). Example: Llama-3 70B has{' '}
                <code className="mono">L = 80, d = 8192</code> →{' '}
                <code className="mono">12 × 80 × 8192² ≈ 64.4B</code> + slightly wider FFN{' '}
                (<code className="mono">d_ff = 28,672</code>) + embeddings = <code className="mono">70.6B</code>!
              </Callout>
            </>
          ),
          terms: ['Multi-Head Attention (MHA)', 'Pre-RMSNorm', 'SwiGLU FFN', 'Decoder-Only Transformer'],
          references: [
            {
              label: 'GLU Variants Improve Transformer',
              authors: 'Noam Shazeer',
              venue: 'arXiv:2002.05202',
              year: 2020,
              note: 'Introduced SwiGLU, now standard in Llama, PaLM, Qwen, and Mistral FFN blocks.',
            },
            {
              label: 'Attention Is All You Need',
              authors: 'Vaswani et al.',
              venue: 'NeurIPS',
              year: 2017,
              note: 'Defined Multi-Head Attention and the residual Transformer architecture.',
            },
          ],
        },
        {
          id: 'check-tokenization-attention',
          title: 'Retrieval Check: Debugging a Broken Self-Attention Kernel',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check 4.1.1',
          takeaway:
            'Omitting 1/√d_k leaves dot-product variance at d_k, driving softmax into saturated one-hot corners where gradients vanish to ~0.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes a custom Transformer with head dimension d_k = 256 (Q, K initialized to unit variance) and accidentally omits dividing by √d_k = 16 inside attention. Training loss plateaus immediately after step 50 with near-zero gradients on W_Q and W_K."
              prompt="What exact mathematical failure happened inside Scaled Dot-Product Attention?"
              options={[
                {
                  id: 'a',
                  label: 'Causal masking failed because dividing −∞ by 16 is required to produce exact zeros',
                  detail: 'Future tokens leaked through the upper triangle without the 1/16 scalar divisor.',
                },
                {
                  id: 'b',
                  label: 'Matrix multiplication shapes [S × d_k] × [d_k × S] became incompatible on Tensor Cores',
                  detail: 'Removing the scalar divisor changes the output tensor layout of the QKᵀ product.',
                },
                {
                  id: 'c',
                  label: 'Dot-product variance grew 256×, saturating softmax to one-hot spikes with ~0 gradients',
                  detail: 'Std(q·k) = 16 pushes logits to ±30, collapsing softmax Jacobian p_i(δ_ij − p_j) ≈ 0.',
                },
                {
                  id: 'd',
                  label: 'BPE token embeddings overflowed BF16 exponent limits (±3.4 × 10³⁸) inside QKᵀ',
                  detail: 'Multiplying raw logits by 16× exceeds BF16 dynamic range and emits NaN weights.',
                },
              ]}
              correctId="c"
              explanation="When Q and K entries have unit variance, Var(q·k) = d_k = 256 (standard deviation = 16). Raw dot products routinely hit ±30, so exp(30) overwhelms every other key and forces softmax into a near-one-hot distribution [0, ..., 1, ..., 0]. In the saturated tails of softmax, every partial derivative p_i(δ_ij − p_j) vanishes to ~0, starving W_Q and W_K of gradient signal. Dividing by √d_k restores unit variance before softmax."
            />
          ),
          notes: (
            <>
              <p>
                This bug is one of the most common mistakes when implementing attention from scratch. When{' '}
                <MathFormula tex="q, k" /> entries start with mean 0 and variance 1, their dot product has{' '}
                <MathFormula tex="\text{Var}(q \cdot k) = d_k = 256" /> (standard deviation{' '}
                <MathFormula tex="\sqrt{256} = 16" />). Without dividing by 16, pre-softmax logits jump to{' '}
                <code className="mono">±30</code>, pushing softmax to a near one-hot spike where every
                partial derivative <MathFormula tex="p_i(\delta_{ij} - p_j) \approx 0" /> — freezing{' '}
                <MathFormula tex="W_Q" /> and <MathFormula tex="W_K" /> immediately after step 50.
              </p>
              <p>
                Why each distractor fails: <strong>(A)</strong> causal masking adds <code className="mono">−∞</code>{' '}
                (and <code className="mono">−∞ / 16 = −∞</code>, so scaling does not affect masking);{' '}
                <strong>(B)</strong> dividing by a scalar never alters tensor shapes{' '}
                <code className="mono">[S × d_k] × [d_k × S]</code>; and <strong>(D)</strong> BF16 shares
                FP32’s 8-bit exponent (range up to <code className="mono">3.4 × 10³⁸</code>), so a 16×
                logit factor does not overflow BF16 — it saturates <strong>softmax’s exponential contrast</strong>,
                which saturates on logit gaps of just <code className="mono">10–20</code>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'positional-gqa-scaling',
      number: '4.1.2',
      title: 'RoPE, Grouped-Query Attention (GQA) & Scaling Laws',
      depth: 'mechanism',
      summary:
        'How modern Transformers encode relative token order with RoPE and extend context to 128K+, how GQA slashes KV-cache memory 8× without losing accuracy, and why modern LLMs intentionally violate Chinchilla compute-optimal ratios.',
      prerequisites: [
        'Section 4.1.1: Scaled Dot-Product Attention, Multi-Head Attention, Decoder-Only Block',
      ],
      terms: [
        'Permutation Equivariance',
        'Sinusoidal Positional Encoding',
        'RoPE (Rotary Positional Embeddings)',
        'NTK-Aware Scaling',
        'YaRN',
        'Multi-Query Attention (MQA)',
        'Grouped-Query Attention (GQA)',
        'Chinchilla Scaling Laws',
        'Inference-Optimal Over-Training',
        'Nadaraya–Watson Kernel View',
        'TC⁰ vs. P (CoT Expressivity)',
      ],
      slides: [
        {
          id: 'positional-encodings-sinusoidal-to-rope',
          title: 'Positional Encodings: From Sinusoids to RoPE',
          subtitle: 'Self-Attention is a bag-of-tokens without position — RoPE injects exact relative distance (m − n) via 2D rotation',
          tag: 'Relative Position',
          fragments: 3,
          takeaway:
            'RoPE rotates 2D coordinate pairs of Q and K by angle mθᵢ so their dot product depends strictly on relative distance (m − n), with zero extra parameters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.81rem', padding: '0.5rem 0.8rem' }}>
                  <span>
                    <strong>Why Position Must Be Injected Explicitly:</strong> Self-attention computes pairwise dot products over a <em>set</em> — without positional info, <code className="mono">&ldquo;dog bites man&rdquo;</code> and <code className="mono">&ldquo;man bites dog&rdquo;</code> produce identical attention outputs (<strong>permutation equivariance</strong>)!
                  </span>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <RopeRotationSvg />
                  <div className="panel-box" style={{ padding: '0.46rem 0.78rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', background: 'var(--bg-subtle)' }}>
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--purple)', fontWeight: 700 }}>
                      R(mθᵢ) = [[cos mθᵢ, −sin mθᵢ], [sin mθᵢ, cos mθᵢ]], &nbsp;θᵢ = b^(−2i/d_h)
                    </span>
                    <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      Mini check (θ=π/4, q=[1,0] at m=1, k=[1,0] at n=3): R(π/4)q·R(3π/4)k = (√2/2, √2/2)·(−√2/2, √2/2) = 0 = cos((3−1)π/4)
                    </span>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--text-muted)' }}>
                      2017 Additive Sinusoids (Vaswani et al.)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Added fixed sine/cosine vectors to input embeddings <code className="mono">X + PE</code> once at layer 0. Position signal dilutes across deep layers and degrades sharply past training context length.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Modern Standard: RoPE (Su et al., 2021)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Re-injected at <strong>every attention layer</strong> by rotating <code className="mono">Q, K</code> pairs directly. Preserves vector norms, encodes exact relative offset <code className="mono">(m − n)</code>, and integrates cleanly with cached past keys (Topic 4.2) and tiled attention kernels (Ch 5)!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>RoPE (Rotary Positional Embeddings)</strong> (Su et al., 2021, <em>RoFormer</em>)
                splits every <MathFormula tex="d_h" />-dimensional Query or Key vector into{' '}
                <MathFormula tex="d_h / 2" /> adjacent 2D pairs <MathFormula tex="(x_{2i}, x_{2i+1})" /> and
                rotates pair <MathFormula tex="i" /> at sequence position <MathFormula tex="m" /> by angle{' '}
                <MathFormula tex="m \theta_i" /> using a standard 2×2 rotation matrix:
                <MathFormula tex="\begin{pmatrix} x'_{2i} \\ x'_{2i+1} \end{pmatrix} = \begin{pmatrix} \cos m\theta_i & -\sin m\theta_i \\ \sin m\theta_i & \cos m\theta_i \end{pmatrix} \begin{pmatrix} x_{2i} \\ x_{2i+1} \end{pmatrix}, \quad \theta_i = b^{-2i / d_h}" display />
                where the frequency base <MathFormula tex="b" /> was originally{' '}
                <code className="mono">10,000</code> and was raised to <code className="mono">500,000</code>{' '}
                in Llama 3 to support 128K context windows.
              </p>
              <p>
                Because orthogonal rotation matrices satisfy{' '}
                <MathFormula tex="R(m\theta)^T R(n\theta) = R((n-m)\theta)" />, the inner product between
                rotated query <MathFormula tex="q_m" /> and rotated key <MathFormula tex="k_n" /> depends
                ONLY on the content vectors and their relative distance <MathFormula tex="(m - n)" /> —
                never on absolute positions <MathFormula tex="m" /> or <MathFormula tex="n" /> alone.
              </p>
              <Callout kind="invariant" title="RoPE Is Baked Into Cached Keys!">
                In a KV-cache, each cached key vector <MathFormula tex="k_n" /> is stored{' '}
                <strong>after</strong> applying <MathFormula tex="R(n\theta)" />. When a new token arrives
                at step <MathFormula tex="m" />, we rotate only <MathFormula tex="q_m" /> by{' '}
                <MathFormula tex="R(m\theta)" /> and immediately take dot products with all cached keys —
                zero re-rotation of past tokens! (Notice in Chapter 9 how DeepSeek MLA must carefully
                decouple RoPE dimensions to compress KV caches via low-rank projection.)
              </Callout>
            </>
          ),
          terms: ['Permutation Equivariance', 'Sinusoidal Positional Encoding', 'RoPE (Rotary Positional Embeddings)'],
          references: [
            {
              label: 'RoFormer: Enhanced Transformer with Rotary Position Embedding',
              authors: 'Su, Lu, Pan, Murtadha, Wen, Liu',
              venue: 'arXiv:2104.09864 (Neurocomputing 2024)',
              year: 2021,
              note: 'Introduced RoPE, now universal across Llama, Mistral, Gemma, Qwen, and PaLM.',
            },
          ],
        },
        {
          id: 'rope-context-extension',
          title: 'Extending Context Length: Position Interpolation, NTK & YaRN',
          subtitle: 'Why naive extrapolation collapses past S_train — and how Llama 3 scaled from 8K to 128K context',
          tag: 'Long-Context Mechanics',
          fragments: 3,
          takeaway:
            'Each RoPE pair has wavelength λᵢ = 2π·b^(2i/d_h); NTK-Aware & YaRN preserve short high-frequency clocks while stretching slow low-frequency clocks past S_train.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <RopeWavelengthExtensionSvg />
                  <div className="panel-box" style={{ padding: '0.5rem 0.8rem', borderColor: 'var(--danger-border)' }}>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong style={{ color: 'var(--danger)' }}>Why Naive Extrapolation Fails Past S_train (8K → 32K):</strong> Slow dimensions (<code className="mono">λᵢ = 2π·b^(2i/d_h) &gt; S_train</code>) never completed one rotation in training. Feeding <code className="mono">m = 20,000</code> hits unseen phase angles, spiking perplexity from ~5 to &gt;1,000!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Linear Interpolation (PI)
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      m′ = m / s &nbsp;(s = S_new / S_train)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Compresses ALL frequencies uniformly by <code className="mono">s</code>. Avoids unseen phases, but blurs high-frequency local spacing — adjacent tokens look alike at large <code className="mono">s</code>.
                    </div>
                  </div>

                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. NTK-Aware (Neural Tangent Kernel)
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      base b: 10,000 → 500,000
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Applies Neural Tangent Kernel Fourier scaling to raise base <code className="mono">b</code> (Llama 3 / CodeLlama): stretches slow dimensions to 128K while preserving local sharpness (at <code className="mono">i = 0</code>, <code className="mono">θ₀ = b⁰ = 1</code> never changes!).
                    </div>
                  </div>

                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. YaRN (Peng et al., ICLR 2024)
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--ok)', marginBottom: '0.25rem' }}>
                      Band ramp + 1/t logit temp (√(1/t) on Q,K)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <em>Yet another RoPE extensioN</em>: splits pairs into 3 wavelength bands (no scaling if <code className="mono">λᵢ ≪ S_train</code>, linear if <code className="mono">λᵢ &gt; S_train</code>, ramp between) + attention temperature — 16× extension in &lt;0.1% tokens!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.79rem', padding: '0.48rem 0.8rem' }}>
                  <span>
                    <strong>Production Recipe (Llama 3.1 128K):</strong> Pre-train cheaply at <code className="mono">S_train = 8K</code> (avoiding quadratic attention cost across 15T tokens), then run an 800B-token <strong>continued pre-training stage</strong> ramping 8K → 16K → 32K → 128K with RoPE <code className="mono">b = 500,000</code> and frequency-band scaling!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Training a 70B or 405B LLM natively at 128K context from step 0 would waste enormous compute
                on <MathFormula tex="O(S^2)" /> attention while the model is still learning basic grammar
                and facts. Instead, frontier labs train 95%+ of tokens at 4K–8K context and extend the
                context window at the very end using RoPE frequency scaling.
              </p>
              <p>
                <strong>Why YaRN (Yet another RoPE extensioN) works so well</strong> (Peng et al., ICLR
                2024): every RoPE dimension pair <MathFormula tex="i" /> has a wavelength{' '}
                <MathFormula tex="\lambda_i = 2\pi / \theta_i = 2\pi b^{2i/d_h}" />. Dimensions where{' '}
                <MathFormula tex="\lambda_i \ll S_{\text{train}}" /> have already completed thousands of
                full rotations during pre-training — interpolating them destroys fine-grained local token
                order! Dimensions where <MathFormula tex="\lambda_i > S_{\text{train}}" /> have never
                completed one cycle — extrapolating them creates out-of-distribution phase angles. YaRN
                interpolates only the long-wavelength dimensions, leaves short-wavelength dimensions intact,
                and scales pre-softmax logits by a small temperature factor{' '}
                <MathFormula tex="1/t" /> (<MathFormula tex="\sqrt{1/t} \approx 0.1 \ln(s) + 1" />) to
                counteract attention entropy dilution over longer sequences.
              </p>
              <Callout kind="production" title="Effective Context ≠ Advertised Context">
                Passing a synthetic <em>Needle-in-a-Haystack</em> retrieval check at 128K does not mean a
                model reasons uniformly across all 128K tokens (the &ldquo;Lost-in-the-Middle&rdquo; /
                context-rot phenomenon examined in Chapter 14). Furthermore, extending context to 128K
                immediately triggers the <strong>KV-cache memory explosion</strong> analyzed in Topic 4.2!
              </Callout>
            </>
          ),
          terms: ['Position Interpolation', 'NTK-Aware Scaling', 'YaRN'],
          references: [
            {
              label: 'YaRN: Efficient Context Window Extension of Large Language Models',
              authors: 'Peng, Quesnelle, Fan, Shippole',
              venue: 'ICLR',
              year: 2024,
              note: 'Frequency-band RoPE scaling + attention temperature adjustment for 16×+ context extension.',
            },
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'Dubey et al. (Meta AI)',
              venue: 'arXiv:2407.21783',
              year: 2024,
              note: 'Details staged 8K → 128K context extension with RoPE base 500,000.',
            },
          ],
        },
        {
          id: 'mha-mqa-gqa-evolution',
          title: 'MHA → MQA → Grouped-Query Attention (GQA)',
          subtitle: 'Sharing Key/Value heads across 8 Query heads slashes KV-cache memory & bandwidth 8× with near-zero quality loss',
          tag: 'Memory Compression',
          fragments: 2,
          takeaway:
            'Grouped-Query Attention (GQA) pairs G query heads with 1 shared K/V head — cutting KV-cache RAM and decode HBM traffic by G× (8× on Llama-3 70B) while preserving MHA quality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <MhaMqaGqaSvg />
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      How GQA Works Under the Hood
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                      Keep all <code className="mono">n_q</code> Query heads (e.g. 64 on Llama-3 70B), but project only <code className="mono">n_kv = 8</code> Key and Value heads. Each group of <code className="mono">g = n_q / n_kv = 8</code> query heads reads the <strong>same cached K/V pair</strong> — reusing every HBM byte loaded for K/V across 8 independent dot products!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Production Sweet Spot (2023–2026)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                      • <strong>Llama-3 8B:</strong> 32 Q / 8 KV (<code className="mono">4:1</code> → 4× smaller KV)<br />
                      • <strong>Llama-3 70B:</strong> 64 Q / 8 KV (<code className="mono">8:1</code> → 8× smaller KV)<br />
                      • <strong>Llama-3 405B:</strong> 128 Q / 8 KV (<code className="mono">16:1</code> → 16× smaller KV)
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In standard <strong>Multi-Head Attention (MHA)</strong>, every query head has its own
                private Key and Value projection (<MathFormula tex="n_{\text{kv}} = n_q" />). During
                autoregressive inference, the serving engine must store all past Key and Value vectors for
                every layer and every head in GPU HBM — and stream them across the memory bus on every
                generated token.
              </p>
              <p>
                Noam Shazeer (2019) proposed <strong>Multi-Query Attention (MQA)</strong>:{' '}
                <MathFormula tex="n_{\text{kv}} = 1" />, forcing every query head to share a single Key and
                Value head. MQA dramatically accelerated decoding (used in PaLM and Falcon), but aggressive
                compression caused noticeable quality drops and occasional training instability at scale.
              </p>
              <p>
                Ainslie et al. (EMNLP 2023) introduced <strong>Grouped-Query Attention (GQA)</strong> as a
                clean interpolation between MHA and MQA: partition the <MathFormula tex="n_q" /> query heads
                into <MathFormula tex="n_{\text{kv}}" /> groups of size{' '}
                <MathFormula tex="g = n_q / n_{\text{kv}}" />. Remarkably, they also showed you can{' '}
                <strong>uptrain</strong> an existing MHA checkpoint into GQA by mean-pooling each group’s K
                and V projection matrices and continuing training for just ~5% of pre-training steps!
              </p>
              <Callout kind="production" title="Why Llama-3 Chose n_kv = 8 (8-GPU HGX/DGX Example vs. Rack-Scale Pods)">
                Choosing <code className="mono">n_kv = 8</code> is a deliberate systems co-design example
                tailored to 8-GPU HGX/DGX nodes: under 8-way Tensor Parallelism (<code className="mono">TP ≤ 8</code>,
                Chapter 7), <code className="mono">n_kv = 8</code> assigns exactly <strong>1 full KV head per GPU</strong>{' '}
                with zero redundant KV replication across NVLink (whereas MQA with <code className="mono">n_kv = 1</code>{' '}
                forces every TP rank to replicate the single KV head). Larger rack-scale domains like
                NVIDIA GB200 NVL72 or TPU pods exceed <code className="mono">TP = 8</code> by pairing
                Context Parallelism or replicated KV heads with higher TP degrees.
              </Callout>
            </>
          ),
          terms: ['Multi-Query Attention (MQA)', 'Grouped-Query Attention (GQA)', 'KV Head Ratio'],
          references: [
            {
              label: 'Fast Transformer Decoding: One Write-Head is All You Need',
              authors: 'Noam Shazeer',
              venue: 'arXiv:1911.02150',
              year: 2019,
              note: 'Introduced Multi-Query Attention (MQA) to relieve KV-cache memory bandwidth.',
            },
            {
              label: 'GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints',
              authors: 'Ainslie, Lee-Thorp, de Jong, Zemlyanskiy, Lebrón, Sanghai',
              venue: 'EMNLP',
              year: 2023,
              note: 'Established GQA as the default attention architecture for modern LLMs.',
            },
          ],
        },
        {
          id: 'bounded-kv-swa-sinks-irope',
          title: '2024–2026 Frontier KV Bounds: Sliding Window, Attention Sinks & iRoPE',
          subtitle: 'Beyond GQA: bounding KV-cache memory in local layers and stabilizing 1M–10M context lengths',
          tag: 'Frontier Patterns',
          fragments: 2,
          takeaway:
            'Modern frontier models bound KV-cache growth by mixing fixed-window Sliding Window Attention (plus Attention Sinks) with periodic global NoPE/RoPE layers and QK-Norm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Sliding Window Attention (SWA)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Each token attends only to the last <code className="mono">W</code> tokens (e.g. <code className="mono">W = 4096</code> in Mistral/Gemma), capping KV-cache at <code className="mono">O(W)</code> bytes per local layer instead of <code className="mono">O(S)</code>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Attention Sinks (StreamingLLM)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Xiao et al. (ICLR 2024) showed softmax dumps spare probability mass onto the first ~4 tokens. Keeping those <strong>sink tokens + recent window W</strong> prevents perplexity collapse in infinite streaming!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Hybrid Local/Global &amp; iRoPE
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Interleave frequent local/chunked RoPE layers with sparse global layers (e.g. Gemma 2/3 5:1 local:global, or Llama 4 <strong>iRoPE</strong> mixing chunked RoPE + un-rotated <strong>NoPE</strong> global layers).
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem', padding: '0.52rem 0.82rem' }}>
                  <span>
                    <strong>Long-Context Logit Stability (QK-Norm):</strong> Normalizing <code className="mono">Q</code> and <code className="mono">K</code> with RMSNorm prior to dot products (<code className="mono">RMSNorm(Q) · RMSNorm(K)ᵀ</code>, standard in Gemma 2/3, Qwen3, OLMo 2, and Llama 4) prevents attention logit explosion in FP8/BF16 at 128K–10M contexts!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                GQA cuts KV-cache size by a constant factor <MathFormula tex="g" />, yet KV-cache still
                grows linearly with <MathFormula tex="S" />. Three 2024–2026 architectural patterns bound
                or amortize that linear <MathFormula tex="O(S)" /> growth across layers:
              </p>
              <ul>
                <li>
                  <strong>Sliding Window / Hybrid Local-Global Attention:</strong> Models like Gemma 2/3
                  restrict 4 out of 5 or 5 out of 6 layers to a local sliding window <MathFormula tex="W" />{' '}
                  (e.g., <code className="mono">W = 1024–4096</code>), so only the sparse global layers
                  allocate full <MathFormula tex="S" />-token KV caches.
                </li>
                <li>
                  <strong>Attention Sinks (StreamingLLM, Xiao et al., ICLR 2024):</strong> Because softmax
                  outputs must always sum to 1 even when a query finds no strong match in the recent
                  window, models learn to park excess probability mass on the initial tokens (token 0–3).
                  Evicting token 0 from a sliding KV ring buffer breaks the softmax &ldquo;dumping
                  ground&rdquo;; pinning those 4 sink KV vectors restores stable streaming!
                </li>
                <li>
                  <strong>Interleaved RoPE / NoPE (iRoPE):</strong> Alternating local RoPE layers with
                  NoPE (no positional encoding) global layers lets global layers retrieve across extreme
                  contexts without RoPE phase decay.
                </li>
              </ul>
            </>
          ),
          terms: ['Sliding Window Attention', 'Attention Sinks', 'Hybrid Local/Global Attention', 'QK-Norm'],
          references: [
            {
              label: 'Efficient Streaming Language Models with Attention Sinks',
              authors: 'Xiao, Tian, Chen, Han, Lewis',
              venue: 'ICLR',
              year: 2024,
              note: 'Demonstrated why pinning ~4 initial sink tokens stabilizes fixed-memory sliding-window KV caches.',
            },
          ],
        },
        {
          id: 'chinchilla-vs-inference-optimal',
          title: 'Chinchilla Scaling Laws vs. Inference-Optimal Over-Training',
          subtitle: 'Training compute C ≈ 6ND — and why Meta trained Llama-3 8B on 94× more tokens than Chinchilla recommends',
          tag: 'Compute Economics',
          fragments: 2,
          takeaway:
            'Chinchilla minimizes training loss per FLOP at ~20 tokens/param, but production labs intentionally over-train small models ~100× past Chinchilla to slash serving costs forever.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="Lagrange-Multiplier Scaling Law Derivation (Kaplan 2020 · Chinchilla 2022 · Sardana 2024)"
                  steps={[
                    {
                      label: '1. Parametric Loss & Training FLOP Constraint (C ≈ 6ND)',
                      tex: 'L(N, D) = E + \\frac{A}{N^\\alpha} + \\frac{B}{D^\\beta} \\quad\\text{subject to}\\quad 6 N D = C \\;\\;(\\approx 2N\\text{ fwd} + 4N\\text{ bwd})',
                      note: 'E is irreducible text entropy; N = non-embedding params, D = tokens. Hoffmann et al. (2022) fit α ≈ 0.34, β ≈ 0.28.',
                    },
                    {
                      label: '2. Lagrange Multiplier Solution (∂_N L = 0, ∂_D L = 0)',
                      tex: '\\mathcal{L} = L(N,D) + \\lambda(6ND - C) \\;\\Longrightarrow\\; \\alpha A N^{-\\alpha} = \\beta B D^{-\\beta} \\;\\Longrightarrow\\; N_{\\text{opt}} \\propto C^{\\frac{\\beta}{\\alpha+\\beta}},\\; D_{\\text{opt}} \\propto C^{\\frac{\\alpha}{\\alpha+\\beta}}',
                      note: 'Chinchilla (α≈0.34, β≈0.28) yields N_opt ∝ C^0.45, D_opt ∝ C^0.55 ⇒ D_opt ≈ 20N (vs. Kaplan et al. 2020 fixed-schedule fit N_opt ∝ C^0.73!).',
                    },
                    {
                      label: '3. Sardana et al. (2024) Inference-Amortized Lifecycle Optimum',
                      tex: '\\min_{N, D}\\; C_{\\text{total}} = 6 N D + c_{\\text{inf}} \\cdot N \\cdot R_{\\text{serve}} \\quad\\Longrightarrow\\; D \\gg 20 N \\;\\;(\\text{e.g. Llama-3 8B @ 15T tokens!})',
                      note: 'When serving R_serve inference tokens (10¹⁴+), minimizing training+inference cost shifts optimum sharply toward smaller N and over-trained D.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <MetricChart
                  title="Training Tokens per Parameter (D / N) — Compute-Optimal vs. Inference-Optimal"
                  defaultScale="log"
                  items={[
                    {
                      label: 'GPT-3 175B (2020)',
                      sublabel: '300B tokens — under-trained',
                      value: 1.7,
                      displayValue: '1.7 tok/p',
                      tone: 'danger',
                    },
                    {
                      label: 'Chinchilla 70B (2022)',
                      sublabel: '1.4T tokens — training-optimal',
                      value: 20,
                      displayValue: '20 tok/p',
                      tone: 'accent',
                    },
                    {
                      label: 'Llama-3 70B (2024)',
                      sublabel: '15T tokens — 10.7× Chinchilla',
                      value: 214,
                      displayValue: '214 tok/p',
                      tone: 'purple',
                    },
                    {
                      label: 'Llama-3 8B (2024)',
                      sublabel: '15T tokens — 94× Chinchilla!',
                      value: 1875,
                      displayValue: '1,875 tok/p',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Log₁₀ scale reveals the paradigm shift: once a model serves billions of inference queries, paying extra one-time training FLOPs to shrink N pays back 100× in serving GPUs and latency."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Where does <MathFormula tex="C \approx 6ND" /> come from?</strong> Every dense
                matrix multiplication <MathFormula tex="Y = X W" /> uses <code className="mono">2</code>{' '}
                FLOPs per weight per token in the forward pass (1 multiply + 1 add). In the backward pass
                (Chapter 3), each linear layer executes two GEMMs of equal cost: one to compute input
                activation gradients (<MathFormula tex="\nabla_X = \nabla_Y W^T" />,{' '}
                <code className="mono">2</code> FLOPs/param) and one to compute weight gradients (
                <MathFormula tex="\nabla_W = X^T \nabla_Y" />, <code className="mono">2</code>{' '}
                FLOPs/param). Summing forward + backward gives <code className="mono">2 + 4 = 6</code> FLOPs
                per parameter per training token (assuming sequence length <MathFormula tex="S" /> is not so
                huge that <MathFormula tex="O(S^2)" /> attention dominates).
              </p>
              <p>
                <strong>Why Chinchilla Is NOT Optimal for Production Serving:</strong> Hoffmann et al.
                (NeurIPS 2022) minimized <em>pre-training</em> loss for a fixed training FLOP budget{' '}
                <MathFormula tex="C" />, finding <MathFormula tex="D \approx 20 N" />. However, training is
                a <strong>one-time fixed cost</strong>, while inference is paid on{' '}
                <strong>every single user query forever</strong>! An 8B model trained on 15T tokens
                (Llama-3 8B, ~94× Chinchilla) continues improving smoothly on benchmarks and fits on a
                single consumer or edge GPU at ~9× lower serving cost than a Chinchilla-optimal 70B model.
              </p>
              <Callout kind="research" title="When Does Over-Training Finally Saturate?">
                Llama 3’s technical report confirmed that even at 15 trillion tokens (~1,875 tokens/param),
                Llama-3 8B’s validation loss was still decreasing log-linearly without hard saturation —
                though higher-order effects like quantization degradation (Chapter 6) eventually worsen in
                heavily over-trained small models because every weight bit packs higher information density.
              </Callout>
            </>
          ),
          terms: ['Chinchilla Scaling Laws', '6ND Training FLOPs', 'Inference-Optimal Over-Training'],
          references: [
            {
              label: 'Training Compute-Optimal Large Language Models',
              authors: 'Hoffmann et al. (DeepMind)',
              venue: 'NeurIPS',
              year: 2022,
              note: 'Derived the Chinchilla ~20 tokens/parameter compute-optimal scaling law.',
            },
            {
              label: 'Scaling Laws for Neural Language Models',
              authors: 'Kaplan, J., McCandlish, S., Henighan, T., Brown, T. B., Chess, B., Child, R., Gray, S., Radford, A., Wu, J., & Amodei, D.',
              venue: 'arXiv:2001.08361',
              year: 2020,
              note: 'First power-law scaling study (predicted N_opt ∝ C^0.73 prior to Hoffmann et al. cosine-horizon correction).',
            },
            {
              label: 'Beyond Chinchilla-Optimal: Accounting for Inference in Language Model Scaling Laws',
              authors: 'Sardana, N., Portes, J., Doubov, S., & Frankle, J.',
              venue: 'ICML',
              year: 2024,
              note: 'Formalizes total training + inference FLOPs over R served tokens, proving over-training small models is optimal.',
            },
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'Dubey et al. (Meta AI)',
              venue: 'arXiv:2407.21783',
              year: 2024,
              note: 'Demonstrated 15T-token inference-optimal over-training of 8B and 70B models.',
            },
          ],
        },
        {
          id: 'transformer-expressivity-circuit-complexity',
          title: 'Graduate Theory: Nadaraya–Watson Kernel View & Circuit Complexity',
          subtitle: 'Self-attention as non-parametric kernel regression — and Merrill & Sabharwal’s TC⁰ vs. P CoT separation',
          tag: 'Graduate Theory · Expressivity',
          fragments: 2,
          takeaway:
            'Attention is a Nadaraya–Watson kernel smoother over context keys; fixed-depth log-precision Transformers sit inside uniform TC⁰ (failing deep sequential state tracking) until poly(n) Chain-of-Thought steps unlock P.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Nadaraya–Watson Kernel Regression View
                    </div>
                    <MathFormula
                      tex="\hat{f}(q_i) = \sum_{j=1}^{S} \frac{\kappa(q_i, k_j)}{\sum_{\ell=1}^{S} \kappa(q_i, k_\ell)} v_j, \qquad \kappa(q, k) = \exp\!\left(\frac{q^\top k}{\sqrt{d_k}}\right)"
                      display
                    />
                    <p style={{ margin: '0.28rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Self-attention is literally non-parametric <strong>Nadaraya–Watson kernel smoothing</strong> with an
                      asymmetric exponential kernel! Query <MathFormula tex="q_i" /> interpolates values{' '}
                      <MathFormula tex="v_j" /> weighted by exponentiated key similarity—explaining in-context retrieval
                      and why swapping softmax for alternative kernels <MathFormula tex="\phi(q)^\top \phi(k)" /> yields linear
                      attention (Ch 9).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Circuit Complexity: TC⁰ Without CoT vs. P With CoT
                    </div>
                    <MathFormula
                      tex="\text{Transformer}_{\text{no-CoT}} \subseteq \text{Uniform }\mathsf{TC}^0 \;\subsetneq?\; \mathsf{NC}^1 \subseteq \mathsf{P} = \text{Transformer}_{\text{poly-CoT}}"
                      display
                    />
                    <p style={{ margin: '0.28rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>Merrill &amp; Sabharwal (TACL 2023; ICLR 2024):</strong> Because a fixed-<MathFormula tex="L" />{' '}
                      log-precision Transformer executes constant parallel depth, it lies strictly inside{' '}
                      <strong><MathFormula tex="\mathsf{TC}^0" /></strong> (cannot solve sequential{' '}
                      <MathFormula tex="\mathsf{NC}^1" />-hard state tracking, parity chains, or arbitrary boolean formulas
                      unless <MathFormula tex="\mathsf{TC}^0 = \mathsf{NC}^1" />). Emitting{' '}
                      <MathFormula tex="O(\text{poly}(n))" /> <strong>Chain-of-Thought (CoT)</strong> tokens turns depth into
                      sequential Turing-tape time—boosting expressivity to all of <strong><MathFormula tex="\mathsf{P}" /></strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.79rem', padding: '0.48rem 0.8rem' }}>
                <span>
                  <strong>Systems Bridge to Ch 13:</strong> This <MathFormula tex="\mathsf{TC}^0 \to \mathsf{P}" /> theorem
                  explains mathematically why single-pass forward inference hits a hard reasoning wall on multi-step
                  algebra/code verification—and why RLVR reasoning models (Ch 13) must generate long CoT scratchpads at
                  inference time!
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Nadaraya–Watson Perspective:</strong> Viewing attention as kernel regression clarifies two empirical
                behaviors: (1) temperature scaling <MathFormula tex="1/\sqrt{d_k}" /> acts as kernel bandwidth, controlling
                bias–variance smoothing over keys; (2) attention has no built-in state transition recurrence—every layer
                performs one parallel global weighted average.
              </p>
              <p>
                <strong>Why Constant Depth Caps Single-Pass Reasoning (<MathFormula tex="\mathsf{TC}^0" />):</strong> A
                threshold gate computes a weighted sum and compares to a threshold—exactly simulating floating-point
                additions and layer normalizations in log precision. With <MathFormula tex="L" /> constant layers, total
                circuit depth is <MathFormula tex="O(1)" /> regardless of prompt length <MathFormula tex="n" />, placing
                zero-CoT Transformers in uniform <MathFormula tex="\mathsf{TC}^0" />. Writing intermediate tokens back
                into the context window acts as an external read/write scratchpad, allowing <MathFormula tex="T(n)" />{' '}
                autoregressive steps to compose <MathFormula tex="T(n)" /> sequential circuit layers and solve any{' '}
                <MathFormula tex="\mathsf{P}" />-complete problem (assuming sufficient width/steps).
              </p>
            </>
          ),
          terms: ['Nadaraya–Watson Kernel View', 'TC⁰ vs. P (CoT Expressivity)'],
          references: [
            {
              label: 'The Parallelism Tradeoff: Limitations of Log-Precision Transformers',
              authors: 'Merrill, W., & Sabharwal, A.',
              venue: 'Transactions of the Association for Computational Linguistics (TACL)',
              year: 2023,
            },
            {
              label: 'The Expressive Power of Transformers with Chain of Thought',
              authors: 'Merrill, W., & Sabharwal, A.',
              venue: 'ICLR',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-rope-gqa-chinchilla',
          title: 'Retrieval Check: Architecting a High-Volume Production LLM',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check 4.1.2',
          takeaway:
            'Inference-optimal over-training shrinks N to cut serving weight costs, while GQA cuts KV-cache RAM and decode HBM traffic by n_q / n_kv.',
          visual: (
            <CheckQuestion
              scenario="Your team needs an internal coding model that will handle 500M queries/day at low latency and 64K context. One engineer proposes training a 70B MHA model on 1.4T tokens (strictly Chinchilla-optimal). Another proposes training an 8B GQA (4:1, n_kv=8) model on 15T tokens."
              prompt="Which architectural & training decision directly slashes recurring serving cost AND enables 64K context on a single GPU?"
              options={[
                {
                  id: 'a',
                  label: '70B MHA on 1.4T tokens — Chinchilla-optimal training FLOPs always minimize serving cost',
                  detail: 'Minimizing pre-training FLOPs guarantees lowest GPU serving cost per million tokens.',
                },
                {
                  id: 'b',
                  label: 'Both models use identical KV-cache RAM because 64K memory depends only on sequence length S',
                  detail: 'Layer count L and KV heads n_kv do not affect the 64K KV-cache memory footprint.',
                },
                {
                  id: 'c',
                  label: 'Swapping RoPE for additive sinusoids prevents KV-cache growth across 64K context windows',
                  detail: 'RoPE stores an extra rotation matrix per token inside the 64K KV-cache tensor.',
                },
                {
                  id: 'd',
                  label: '8B GQA (4:1) on 15T tokens — trades one-time training FLOPs for ~9× smaller weights & 4× less KV',
                  detail: 'Over-training shrinks N for serving, while GQA cuts KV-cache RAM and HBM traffic 4×.',
                },
              ]}
              correctId="d"
              explanation="Chinchilla (~20 tok/param) optimizes one-time pre-training FLOPs, NOT total serving cost across 500M queries/day! Over-training an 8B model on 15T tokens packs high coding quality into 15.0 GiB of BF16 weights (vs. 131.5 GiB for 70B), and native 4:1 GQA (n_kv=8) cuts its KV-cache footprint and decode HBM traffic by 4× compared to MHA. (RoPE adds zero bytes to the KV-cache because rotations are applied in-place to K before caching.)"
            />
          ),
          notes: (
            <>
              <p>
                This scenario mirrors the exact strategic shift across Meta (Llama 3 8B), Google (Gemma 2/3),
                and Alibaba (Qwen 2.5/3): spending extra <strong>one-time pre-training FLOPs</strong> to
                over-train compact GQA models so they run cheaply across billions of recurring queries.
              </p>
              <p>
                Compare the two proposals directly: <strong>(A)</strong> Chinchilla (~20 tokens/param)
                minimizes pre-training loss per FLOP, NOT lifecycle serving cost over 500M queries/day —
                a 70B BF16 model needs <code className="mono">~131.5 GiB</code> of weights alone (missing
                a single 80 GiB GPU!), whereas 8B needs only <code className="mono">~15.0 GiB</code>.{' '}
                <strong>(B)</strong> is false because KV-cache scales with{' '}
                <code className="mono">L × n_kv × d_h × S</code>, so 4:1 GQA cuts KV-cache RAM and decode
                HBM reads by <strong>4×</strong> versus MHA at the same <code className="mono">S = 64K</code>.{' '}
                <strong>(C)</strong> is false because RoPE rotates <code className="mono">K</code> in-place{' '}
                <em>before</em> writing to cache, adding <strong>zero extra bytes</strong> per token.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
