import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { SpeculativeDecodingLab } from './labs/SpeculativeDecodingLab';

function AutoregressiveLatencyWallSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison showing loading 140 GB of 70B weights from HBM takes ~42 ms for 1 token or 8 parallel tokens because small-batch decode is 99% HBM bandwidth bound"
    >
      {/* Left: 1-Token Decode (GEMV) */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Standard Autoregressive Decode (B=1, K=1 Token)
      </text>
      <text x="206" y="46" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        140 GB weights / 3.35 TB/s HBM3 = 41.8 ms just to emit 1 token!
      </text>

      {/* HBM Pipe */}
      <rect x="28" y="60" width="356" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <rect x="32" y="64" width="340" height="32" rx="4" fill="var(--danger)" opacity="0.88" />
      <text x="202" y="84" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        HBM Weight Streaming: 140 GB → 41.8 ms (99.2% of step)
      </text>

      {/* Tensor Core bar */}
      <rect x="28" y="108" width="356" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <rect x="32" y="112" width="6" height="26" rx="2" fill="var(--ok)" />
      <text x="52" y="129" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tensor Cores: 0.3 ms active · <tspan fontWeight="700" fill="var(--danger)">99%+ IDLE waiting on HBM!</tspan>
      </text>

      {/* Result box */}
      <rect x="28" y="152" width="356" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="206" y="170" textAnchor="middle" fontSize="9.0" fontWeight="750" fill="var(--danger)">
        Sequential Dependency Trap: xₜ₊₂ needs xₜ₊₁ first
      </text>
      <text x="206" y="187" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        8 sequential tokens = 8 × 42 ms = 336 ms (8× 140 GB = 1.12 TB read!)
      </text>

      {/* Right: 8-Token Parallel Scoring */}
      <rect x="420" y="10" width="388" height="200" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Parallel Verification Pass (B=1, K=8 Tokens Together)
      </text>
      <text x="614" y="46" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Load 140 GB ONCE → score 8 tokens in the EXACT same 42 ms!
      </text>

      {/* HBM Pipe */}
      <rect x="436" y="60" width="356" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <rect x="440" y="64" width="340" height="32" rx="4" fill="var(--accent)" opacity="0.9" />
      <text x="610" y="84" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        SAME 140 GB Weight Read → 41.8 ms (amortized 8×!)
      </text>

      {/* Tensor Core bar */}
      <rect x="436" y="108" width="356" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
      <rect x="440" y="112" width="34" height="26" rx="3" fill="var(--ok)" />
      <text x="484" y="129" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Tensor Cores: 2.6 ms · <tspan fontWeight="700" fill="var(--ok)">still hidden under 41.8 ms HBM!</tspan>
      </text>

      {/* Result box */}
      <rect x="436" y="152" width="356" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="614" y="170" textAnchor="middle" fontSize="9.0" fontWeight="750" fill="var(--ok)">
        Core Opportunity: Scoring K Tokens Is Nearly FREE
      </text>
      <text x="614" y="187" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        If we can guess K candidate tokens cheaply, Target verifies all K in 42 ms!
      </text>
    </svg>
  );
}

function NaiveSamplingSkewSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked 3-token example proving why naive independent match skews output distribution toward p(x)q(x) instead of preserving target distribution p(x)"
    >
      {/* Left: True Target & Draft Distributions */}
      <rect x="12" y="10" width="386" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="205" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--text)">
        Worked 3-Token Vocabulary (Temperature T = 1.0)
      </text>
      <text x="205" y="45" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Target 70B p(x) vs. Draft 1B q(x) at next-token position
      </text>

      {[
        { tok: '"cat"', p: 0.5, q: 0.2, y: 66 },
        { tok: '"dog"', p: 0.3, q: 0.7, y: 114 },
        { tok: '"fox"', p: 0.2, q: 0.1, y: 162 },
      ].map((row) => (
        <g key={row.tok}>
          <text x="30" y={row.y + 18} fontSize="9.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.tok}
          </text>
          {/* Target p bar */}
          <rect x="86" y={row.y} width="220" height="14" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
          <rect x="86" y={row.y} width={220 * row.p} height="14" rx="3" fill="var(--accent)" />
          <text x="314" y={row.y + 11} fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            p = {(row.p * 100).toFixed(0)}%
          </text>
          {/* Draft q bar */}
          <rect x="86" y={row.y + 18} width="220" height="14" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
          <rect x="86" y={row.y + 18} width={220 * row.q} height="14" rx="3" fill="var(--warn)" />
          <text x="314" y={row.y + 29} fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            q = {(row.q * 100).toFixed(0)}%
          </text>
        </g>
      ))}

      {/* Right: Why Naive Methods Fail */}
      <rect x="414" y="10" width="394" height="96" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="611" y="29" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--warn)">
        Naive Attempt 1: Greedy Argmax Match (accept iff x == argmax(p))
      </text>
      <text x="430" y="50" fontSize="8.4" fill="var(--text-secondary)">
        • Only ever accepts <tspan fontFamily="var(--font-mono)" fontWeight="700">&quot;cat&quot;</tspan> (50% target mass) — collapses to T = 0!
      </text>
      <text x="430" y="68" fontSize="8.4" fill="var(--text-secondary)">
        • Destroys temperature sampling, Top-p diversity, &amp; reasoning exploration.
      </text>
      <text x="430" y="88" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Verdict: Lossless ONLY for deterministic greedy decoding (T = 0).
      </text>

      <rect x="414" y="116" width="394" height="102" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="611" y="135" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--danger)">
        Naive Attempt 2: Independent Match (x~q, y~p, accept iff x == y)
      </text>
      <text x="430" y="155" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(accept &quot;cat&quot;) = 0.5×0.2 = 0.10 · &quot;dog&quot; = 0.3×0.7 = 0.21 · &quot;fox&quot; = 0.02
      </text>
      <text x="430" y="174" fontSize="8.4" fill="var(--text-secondary)">
        • Total accept rate crashes to <tspan fontWeight="700" fill="var(--danger)">33%</tspan>, AND accepted output dist skews to:
      </text>
      <text x="430" y="193" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">
        [30% &quot;cat&quot;, 64% &quot;dog&quot;, 6% &quot;fox&quot;] ≠ Target [50%, 30%, 20%]!
      </text>
      <text x="430" y="209" fontSize="8.0" fill="var(--text-muted)">
        Biased toward Draft&apos;s favorite token (&quot;dog&quot; 64% vs. true 30%)!
      </text>
    </svg>
  );
}

function BatchSizeCrossoverSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Chart of speculative decoding speedup versus batch size showing 2.8x speedup at B=1 dropping below 1.0x slowdown past B=64 when verification FLOPs saturate GPU Tensor Cores"
    >
      {/* Left Plot: Speedup vs Batch Size */}
      <rect x="12" y="10" width="490" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="257" y="29" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--text)">
        Speculative Decoding Net Speedup vs. Batch Size B (70B, γ=5)
      </text>

      {/* Shaded Regimes */}
      <rect x="58" y="42" width="218" height="136" fill="var(--ok-soft)" opacity="0.55" />
      <rect x="276" y="42" width="208" height="136" fill="var(--danger-soft)" opacity="0.55" />
      <text x="167" y="57" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--ok)">
        HBM-Bound Sweet Spot (B = 1..16)
      </text>
      <text x="380" y="57" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--danger)">
        Compute-Bound Cliff (B ≥ 64)
      </text>

      {/* Axes */}
      <line x1="58" y1="178" x2="484" y2="178" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="58" y1="42" x2="58" y2="178" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* 1.0x Breakeven dashed line */}
      <line x1="58" y1="142" x2="484" y2="142" stroke="var(--text)" strokeWidth="1.3" strokeDasharray="5 4" opacity="0.7" />
      <text x="52" y="145" textAnchor="end" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1.0×
      </text>
      <text x="52" y="106" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2.0×
      </text>
      <text x="52" y="68" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        3.0×
      </text>

      {/* X labels */}
      {[
        { x: 76, label: 'B=1' },
        { x: 160, label: 'B=8' },
        { x: 256, label: 'B=32' },
        { x: 356, label: 'B=64' },
        { x: 458, label: 'B=128' },
      ].map((tick) => (
        <text key={tick.label} x={tick.x} y="193" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {tick.label}
        </text>
      ))}

      {/* Code curve (alpha=0.90) */}
      <path d="M 76 74 L 160 79 L 256 100 L 356 134 L 458 156" fill="none" stroke="var(--ok)" strokeWidth="2.6" />
      <circle cx="76" cy="74" r="4" fill="var(--ok)" />
      <circle cx="356" cy="134" r="4" fill="var(--ok)" />
      <circle cx="458" cy="156" r="4" fill="var(--ok)" />
      <text x="86" y="71" fontSize="8.0" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        Code α=0.90 (2.8×)
      </text>

      {/* Chat curve (alpha=0.72) */}
      <path d="M 76 110 L 160 115 L 256 132 L 356 151 L 458 166" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <circle cx="76" cy="110" r="3.8" fill="var(--accent)" />
      <circle cx="356" cy="151" r="3.8" fill="var(--danger)" />
      <text x="86" y="107" fontSize="8.0" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
        Chat α=0.72 (1.9×)
      </text>
      <text x="358" y="167" fontSize="7.6" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.79× SLOWDOWN!
      </text>

      {/* Right Callout Box: Physics Explanation */}
      <rect x="514" y="10" width="294" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="661" y="31" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--text)">
        Why Does Batch Size Flip the Sign?
      </text>

      <rect x="528" y="44" width="266" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="538" y="61" fontSize="8.2" fontWeight="750" fill="var(--ok)">
        At B = 1, γ = 5 → 6 tokens verified
      </text>
      <text x="538" y="77" fontSize="7.8" fill="var(--text-secondary)">
        6 ≪ 160-token H100 compute knee → wasted FLOPs are FREE!
      </text>

      <rect x="528" y="99" width="266" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="538" y="116" fontSize="8.2" fontWeight="750" fill="var(--danger)">
        At B = 64, γ = 5 → 384 tokens verified!
      </text>
      <text x="538" y="131" fontSize="7.8" fill="var(--text-secondary)">
        384 &gt; 160 knee → Tensor Cores saturate! Every rejected
      </text>
      <text x="538" y="144" fontSize="7.8" fill="var(--text-secondary)">
        token burns REAL compute FLOPs and throws them away.
      </text>

      <rect x="528" y="162" width="266" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="538" y="179" fontSize="8.2" fontWeight="750" fill="var(--accent)">
        Production Fix: Dynamic γ(B) Scheduler
      </text>
      <text x="538" y="195" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        B≤8: γ=5..8 · B=32: γ=2 · B≥64: γ=0 (off!)
      </text>
    </svg>
  );
}

function TreeSpeculationSvg() {
  const maskRows = [
    { tok: 'x₀', bits: [1, 0, 0, 0, 0, 0] },
    { tok: 'a₁', bits: [1, 1, 0, 0, 0, 0] },
    { tok: 'b₁', bits: [1, 0, 1, 0, 0, 0] },
    { tok: 'a₂', bits: [1, 1, 0, 1, 0, 0] },
    { tok: 'a₃', bits: [1, 1, 0, 1, 1, 0] },
    { tok: 'b₂', bits: [1, 0, 1, 0, 0, 1] },
  ];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="SpecInfer tree-structured speculation comparing a linear chain versus a branching candidate tree verified in one forward pass using an ancestor-only tree attention mask"
    >
      {/* Left: Candidate Token Tree */}
      <rect x="12" y="10" width="440" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="232" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--text)">
        Tree-Structured Drafting (SpecInfer, ASPLOS 2024)
      </text>
      <text x="232" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Verify multiple top-k branches simultaneously in ONE Target pass!
      </text>

      {/* Root x0 */}
      <rect x="194" y="56" width="76" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="232" y="73" textAnchor="middle" fontSize="8.8" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₀ (pos t)
      </text>

      {/* Branches from x0 to a1 and b1 */}
      <line x1="214" y1="82" x2="128" y2="108" stroke="var(--ok)" strokeWidth="2.0" />
      <line x1="250" y1="82" x2="338" y2="108" stroke="var(--purple)" strokeWidth="2.0" />

      {/* Level 1: a1 and b1 */}
      <rect x="76" y="108" width="104" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="128" y="125" textAnchor="middle" fontSize="8.6" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        a₁ &quot;is&quot; (t+1)
      </text>
      <rect x="286" y="108" width="104" height="26" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="338" y="125" textAnchor="middle" fontSize="8.6" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--purple)">
        b₁ &quot;has&quot; (t+1)
      </text>

      {/* Level 2: a2, b2 */}
      <line x1="128" y1="134" x2="128" y2="152" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="76" y="152" width="104" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="128" y="168" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        a₂ &quot;fast&quot; (t+2)
      </text>

      <line x1="128" y1="176" x2="128" y2="190" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="76" y="188" width="104" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="128" y="203" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        a₃ &quot;.&quot; (t+3)
      </text>

      <line x1="338" y1="134" x2="338" y2="152" stroke="var(--purple)" strokeWidth="1.8" />
      <rect x="286" y="152" width="104" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="338" y="168" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        b₂ &quot;zero&quot; (t+2)
      </text>

      <text x="338" y="196" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        If Target picks &quot;has&quot; instead of &quot;is&quot;,
      </text>
      <text x="338" y="208" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--purple)">
        branch b₁→b₂ is ALREADY verified!
      </text>

      {/* Right: Custom Tree Attention Mask Matrix */}
      <rect x="466" y="10" width="342" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="637" y="29" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--accent)">
        Flattened Sequence + Ancestor-Only Tree Mask
      </text>
      <text x="637" y="43" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Flattened input: [x₀, a₁, b₁, a₂, a₃, b₂] · Shared RoPE depth!
      </text>

      {/* Column headers */}
      {maskRows.map((col, cIdx) => (
        <text
          key={`col-${col.tok}`}
          x={550 + cIdx * 36}
          y="63"
          textAnchor="middle"
          fontSize="8.2"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text-secondary)"
        >
          {col.tok}
        </text>
      ))}

      {/* 6x6 Matrix */}
      {maskRows.map((row, rIdx) => (
        <g key={`row-${row.tok}`}>
          <text
            x="522"
            y={82 + rIdx * 21}
            textAnchor="end"
            fontSize="8.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text-secondary)"
          >
            {row.tok}
          </text>
          {row.bits.map((bit, cIdx) => {
            const isSiblingZero = bit === 0 && cIdx < rIdx;
            return (
              <g key={`${rIdx}-${cIdx}`}>
                <rect
                  x={534 + cIdx * 36}
                  y={69 + rIdx * 21}
                  width="32"
                  height="18"
                  rx="3"
                  fill={
                    bit === 1
                      ? 'var(--ok-soft)'
                      : isSiblingZero
                      ? 'var(--danger-soft)'
                      : 'var(--bg-subtle)'
                  }
                  stroke={
                    bit === 1
                      ? 'var(--ok-border)'
                      : isSiblingZero
                      ? 'var(--danger-border)'
                      : 'var(--border)'
                  }
                  strokeWidth="1"
                />
                <text
                  x={550 + cIdx * 36}
                  y={81 + rIdx * 21}
                  textAnchor="middle"
                  fontSize="8.0"
                  fontWeight={bit === 1 || isSiblingZero ? '750' : '500'}
                  fontFamily="var(--font-mono)"
                  fill={
                    bit === 1
                      ? 'var(--ok)'
                      : isSiblingZero
                      ? 'var(--danger)'
                      : 'var(--text-faint)'
                  }
                >
                  {bit === 1 ? '1' : isSiblingZero ? '0*' : '0'}
                </text>
              </g>
            );
          })}
        </g>
      ))}

      <text x="637" y="209" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        0* = Sibling branch masked (−∞) so b₁ never sees a₁!
      </text>
    </svg>
  );
}

function DraftEvolutionSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of operational friction in separate draft models versus self-drafting heads that attach directly to target hidden states"
    >
      {/* Left: Separate Draft Model Pain */}
      <rect x="12" y="10" width="388" height="182" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--danger)">
        Gen 1: Separate Draft Model (e.g., 1B + 70B)
      </text>
      {[
        { y: 46, title: 'Tokenizer Lock-In', desc: 'Draft & Target MUST share identical BPE vocabulary IDs.' },
        { y: 82, title: 'Dual KV-Cache & Memory Pool', desc: 'PagedAttention must allocate, page & rollback TWO separate caches.' },
        { y: 118, title: 'Checkpoint Maintenance Tax', desc: 'Every fine-tune (SFT/RLHF, Ch 13) of 70B drifts from 1B → α drops!' },
        { y: 154, title: 'High Sequential Draft Cost', desc: 'Full 16–24 layer draft forward passes cost 5–8 ms/step.' },
      ].map((item) => (
        <g key={item.title}>
          <rect x="26" y={item.y} width="360" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1" />
          <text x="36" y={item.y + 13} fontSize="8.3" fontWeight="750" fill="var(--danger)">
            ✕ {item.title}:
          </text>
          <text x="36" y={item.y + 25} fontSize="7.8" fill="var(--text-secondary)">
            {item.desc}
          </text>
        </g>
      ))}

      {/* Right: Self-Drafting / Native Heads */}
      <rect x="420" y="10" width="388" height="182" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        Gen 2–3: Self-Drafting &amp; Native Feature Heads
      </text>
      {[
        { y: 46, badge: 'Medusa', col: 'var(--accent)', desc: 'Parallel MLP heads atop Target hidden state hₜ (no separate model!).' },
        { y: 82, badge: 'EAGLE-1/2/3', col: 'var(--purple)', desc: '1-layer autoregressive Transformer in Target feature space (<5% VRAM).' },
        { y: 118, badge: 'DeepSeek MTP', col: 'var(--teal)', desc: 'Multi-Token Prediction heads trained natively during pre-training.' },
        { y: 154, badge: 'Prompt-Lookup', col: 'var(--ok)', desc: 'Zero-parameter N-gram matching against prompt text (0 MB VRAM!).' },
      ].map((item) => (
        <g key={item.badge}>
          <rect x="434" y={item.y} width="360" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1" />
          <text x="444" y={item.y + 13} fontSize="8.3" fontWeight="750" fontFamily="var(--font-mono)" fill={item.col}>
            ✓ {item.badge}
          </text>
          <text x="444" y={item.y + 25} fontSize="7.8" fill="var(--text-secondary)">
            {item.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MedusaVsEagleSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Architecture diagram comparing Medusa independent parallel MLP heads versus EAGLE autoregressive feature-space drafting with dynamic confidence trees"
    >
      {/* Left: Medusa */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--accent)">
        Medusa (Cai et al., ICML 2024): Parallel MLP Heads
      </text>
      <text x="206" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        K independent heads read Target hidden state hₜ simultaneously
      </text>

      {/* Target hidden state */}
      <rect x="118" y="140" width="176" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="206" y="159" textAnchor="middle" fontSize="8.8" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
        Target 70B Feature hₜ
      </text>

      {/* 3 Independent Heads */}
      {[
        { x: 34, label: 'LM Head', pred: 'xₜ₊₁' },
        { x: 150, label: 'MLP Head 1', pred: 'xₜ₊₂' },
        { x: 266, label: 'MLP Head 2', pred: 'xₜ₊₃' },
      ].map((h) => (
        <g key={h.label}>
          <line x1="206" y1="140" x2={h.x + 54} y2="108" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x={h.x} y="64" width="108" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x={h.x + 54} y="82" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--text)">
            {h.label}
          </text>
          <text x={h.x + 54} y="98" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            → {h.pred}
          </text>
        </g>
      ))}

      <rect x="26" y="178" width="360" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="206" y="191" textAnchor="middle" fontSize="8.0" fontWeight="750" fill="var(--warn)">
        Limitation: Head 2 CANNOT see what Head 1 sampled!
      </text>
      <text x="206" y="203" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Forces combinatorial tree guesses (~2.2–2.8× typical speedup)
      </text>

      {/* Right: EAGLE / EAGLE-2 / EAGLE-3 */}
      <rect x="420" y="10" width="388" height="206" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--purple)">
        EAGLE / EAGLE-2 / 3 (Li et al., ICML/EMNLP 2024)
      </text>
      <text x="614" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1-Layer Autoregressive Drafting in Feature Space (&lt;5% VRAM!)
      </text>

      {/* Step 1: Feature + Shifted Token -> Draft Layer -> Next Feature */}
      <rect x="436" y="64" width="112" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="492" y="81" textAnchor="middle" fontSize="8.0" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--purple)">
        Concat [fₜ, Emb(xₜ₊₁)]
      </text>
      <text x="492" y="96" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Resolves sampling choice!
      </text>

      <line x1="548" y1="86" x2="574" y2="86" stroke="var(--purple)" strokeWidth="2.0" />
      <polygon points="571,82 579,86 571,90" fill="var(--purple)" />

      <rect x="580" y="64" width="102" height="44" rx="6" fill="var(--purple)" opacity="0.9" />
      <text x="631" y="83" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="#ffffff">
        1-Layer Draft
      </text>
      <text x="631" y="97" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="#ffffff">
        ~0.5 ms/step
      </text>

      <line x1="682" y1="86" x2="704" y2="86" stroke="var(--purple)" strokeWidth="2.0" />
      <polygon points="701,82 709,86 701,90" fill="var(--purple)" />

      <rect x="710" y="64" width="84" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="752" y="81" textAnchor="middle" fontSize="8.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        f̂ₜ₊₁ → xₜ₊₂
      </text>
      <text x="752" y="96" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Frozen LM Head
      </text>

      {/* Autoregressive feedback arrow */}
      <path d="M 752 108 L 752 126 L 492 126 L 492 112" fill="none" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 3" />
      <polygon points="488,114 492,107 496,114" fill="var(--purple)" />
      <text x="622" y="122" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Feed [f̂ₜ₊₁, Emb(xₜ₊₂)] back → deep confidence-pruned tree!
      </text>

      {/* EAGLE-2 & EAGLE-3 enhancements */}
      <rect x="436" y="134" width="358" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="448" y="148" fontSize="7.9" fontWeight="750" fill="var(--ok)">
        • EAGLE-2 (EMNLP 2024): Dynamic confidence-aware draft trees
      </text>
      <text x="456" y="159" fontSize="7.6" fontWeight="600" fill="var(--text-secondary)">
        (expand high-prob paths, prune low-prob branches).
      </text>
      <text x="448" y="173" fontSize="7.9" fontWeight="750" fill="var(--purple)">
        • EAGLE-3 (2025): Fuses low/mid/high Target layer features
      </text>
      <text x="456" y="184" fontSize="7.6" fontWeight="600" fill="var(--text-secondary)">
        directly into token prediction.
      </text>
      <text x="448" y="199" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--text)">
        Result: 3.0×–5.0× 100% lossless speedup · &lt;5% VRAM overhead!
      </text>
    </svg>
  );
}

export const speculativeDecodingTopic: Topic = {
  id: 'speculative-decoding',
  number: '11.1',
  title: 'Speculative Decoding (Exact Lossless Speedup)',
  summary:
    'Turning HBM-bandwidth-bound 1-token autoregressive decode into parallel multi-token verification with mathematically exact Modified Rejection Sampling, batch-size Roofline economics, tree attention masks, and SOTA Medusa/EAGLE/MTP/Prompt-Lookup architectures.',
  status: 'ready',
  sections: [
    {
      id: 'speculative-foundations',
      number: '11.1.1',
      title: 'The Autoregressive Wall, Draft-Then-Verify & Exact Rejection Sampling',
      depth: 'concept',
      summary:
        'Why small-batch decode strands >95% of GPU Tensor Cores, how Draft-Then-Verify turns HBM reads into parallel verification, why naive matching breaks temperature sampling, and the 4-line proof that Modified Rejection Sampling is 100% lossless.',
      prerequisites: [
        'Autoregressive decode loop (Ch 4)',
        'HBM bandwidth-bound GEMV vs. compute-bound GEMM Roofline (Ch 4)',
        'KV-cache causal invariance (Ch 4)',
      ],
      terms: [
        'Speculative Decoding',
        'Draft Model',
        'Target Model',
        'Lookahead (γ)',
        'Modified Rejection Sampling',
        'Residual Distribution',
      ],
      slides: [
        {
          id: 'ml-08-latency-wall',
          title: 'The Autoregressive Latency Wall: Paying 140 GB for 1 Token',
          subtitle: 'Why small-batch decode wastes >95% of Tensor Core compute waiting on HBM',
          tag: 'Motivation',
          fragments: 2,
          takeaway:
            'At small batch sizes, loading 140 GB of 70B weights from HBM takes ~42 ms whether the GPU evaluates 1 token or 8 tokens in parallel—leaving Tensor Cores 99% idle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AutoregressiveLatencyWallSvg />
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. The Sequential Dependency Trap
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In Chapter 4 we proved <span className="mono">B=1</span> decode is a <strong>GEMV</strong> (arithmetic intensity ≈ 1 FLOP/Byte). You must stream all 140 GB of a 70B BF16 model across HBM just to emit <strong>one token</strong>—because you don&apos;t know token <span className="mono">t+2</span> until <span className="mono">t+1</span> finishes.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Seven Free Compute Slots Every 42 ms
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Because H100&apos;s BF16 compute knee sits above ~150 tokens, scoring <strong>8 tokens in parallel</strong> takes the <strong>exact same ~42 ms</strong> as scoring 1 token! The entire game of speculative decoding is finding a cheap way to fill those free parallel verification slots.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Recall the Roofline law from Chapter 4: an NVIDIA H100 SXM5 delivers <strong>989 TFLOPS</strong> of dense BF16 peak compute and <strong>3.35 TB/s</strong> of HBM3 memory bandwidth, giving a theoretical ridge point of <strong>~295 FLOPs/Byte</strong>. In real LLM serving, sustained Tensor Core GEMM utilization sits at <strong>~420–500 TFLOPS</strong> (~42–50% of peak, alongside KV-cache HBM reads), which pulls the empirical BF16 compute knee down to <strong>~150–160 active tokens</strong>. Streaming a 70B-parameter BF16 model (<code>140 GB</code> of weights) from HBM takes a hard physical floor of <code>140 GB / 3.35 TB/s = 41.8 ms</code> per forward pass (or ~21 ms split across 2× H100s via Tensor Parallelism).
              </p>
              <p>
                Crucially, computing the matrix multiplies for <strong>1 token</strong> requires only <code>140 GFLOPs</code> (~0.14–0.33 ms on H100 Tensor Cores), while computing <strong>8 tokens simultaneously</strong> requires <code>1.12 TFLOPs</code> (~1.1–2.6 ms). Both are completely hidden inside the 41.8 ms HBM transfer! Compare the top and bottom bars in the diagram above: across both left (<code>K=1</code>) and right (<code>K=8</code>) panels, the <strong>top row</strong> (HBM weight streaming) holds flat at <strong>41.8 ms</strong> for one 140 GB read, while the <strong>bottom row</strong> (Tensor Core compute) grows only from <strong>0.3 ms</strong> to <strong>2.6 ms</strong>. That lets parallel verification replace eight sequential 42 ms reads (<strong>336 ms</strong>, 1.12 TB read) with one single <strong>41.8 ms</strong> pass whenever cheap candidate tokens are available.
              </p>
              <Callout kind="invariant" title="Hardware Invariant: Verification Is Free Below the Ridge Point">
                Whenever total active tokens <code>B · (γ + 1)</code> stays well below the GPU&apos;s Roofline ridge point, evaluating <code>γ + 1</code> tokens in parallel costs virtually the same wall-clock latency as evaluating 1 token.
              </Callout>
              <p>
                In Chapter 10 we filled those idle Tensor Core slots horizontally across <em>different users</em> (Continuous Batching). Speculative decoding fills them <em>vertically along time</em> for the <strong>same user</strong>, slashing per-user TPOT (Time Per Output Token) even at <code>B = 1</code>!
              </p>
            </>
          ),
          terms: ['Autoregressive Latency Wall', 'HBM Bandwidth Floor'],
          references: [
            {
              label: 'Fast Inference from Transformers via Speculative Decoding',
              authors: 'Y. Leviathan, M. Kalman, Y. Matias',
              venue: 'ICML',
              year: 2023,
            },
          ],
        },
        {
          id: 'ml-08-draft-then-verify',
          title: 'The Draft-Then-Verify Insight (Speculative Execution for LLMs)',
          subtitle: 'Guess γ tokens with a tiny fast model; verify all γ+1 positions in 1 Target pass',
          tag: 'Core Abstraction',
          takeaway:
            'Speculative decoding lets a tiny Draft model propose γ tokens sequentially, then lets the giant Target model score all γ+1 positions in one single parallel forward pass—emitting 1 to γ+1 exact tokens per pass.',
          visual: (
            <SequenceDiagram
              title="1 Speculative Decoding Cycle (Draft 1B + Target 70B, Lookahead γ = 5)"
              actors={[
                { id: 'draft', label: 'Draft Model (1B)', sublabel: '2 GB weights · ~5 ms/tok' },
                { id: 'target', label: 'Target Model (70B)', sublabel: '140 GB weights · ~42 ms/pass' },
                { id: 'kv', label: 'KV-Cache & Verifier', sublabel: 'PagedAttention blocks' },
              ]}
              steps={[
                {
                  from: 'draft',
                  to: 'draft',
                  label: 'Propose γ=5 tokens sequentially',
                  cost: '5 × ~5 ms = 25 ms',
                  detail:
                    'Starting from current prefix x₁..xₜ, the tiny 1B Draft model runs 5 fast autoregressive steps to guess ["def", " fib", "(n", "):", "\\n"] and records its probabilities q₁..q₅.',
                },
                {
                  from: 'draft',
                  to: 'target',
                  label: 'Send prefix tip + 5 draft tokens [xₜ, d₁..d₅]',
                  cost: '6 parallel tokens',
                  detail:
                    'Instead of running Target 5 separate times (210 ms), we feed all γ+1 = 6 positions into Target as a single mini-prefill batch with causal masking.',
                },
                {
                  from: 'target',
                  to: 'target',
                  label: 'ONE parallel forward pass (scores all 6 positions)',
                  cost: '~42 ms (1× HBM read!)',
                  detail:
                    'Target streams its 140 GB weights ONCE and simultaneously outputs exact next-token probability distributions p₁, p₂, p₃, p₄, p₅, AND the bonus distribution p₆!',
                },
                {
                  from: 'target',
                  to: 'kv',
                  label: 'Left-to-right verification (Modified Rejection Sampling)',
                  cost: '<0.1 ms',
                  detail:
                    'For i = 1..5, compare Target pᵢ(dᵢ) against Draft qᵢ(dᵢ). Accept the longest valid prefix up to the first rejection k, then sample 1 corrected token (or bonus token p₆ if all 5 accept!).',
                },
                {
                  from: 'kv',
                  to: 'draft',
                  label: 'Commit accepted tokens & roll back rejected KV slots',
                  cost: 'O(1) block trim',
                  kind: 'return',
                  detail:
                    'Accepted KV vectors stay in PagedAttention blocks; any rejected tail positions k+1..5 are simply truncated from both Target and Draft KV-caches before the next cycle begins.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the direct analogy to <strong>Speculative Execution (Branch Prediction)</strong> in modern CPUs: when a high-latency pipeline stalls on a dependency, a cheap predictor guesses the next several steps, the main unit executes/verifies them in parallel, and on a misprediction we simply squash the speculative tail and continue cleanly from the exact architectural state.
              </p>
              <p>
                <strong>Definitions (from first principles):</strong>
              </p>
              <ul>
                <li>
                  <strong>Target Model (<span className="mono">M_p</span>):</strong> The large, high-quality LLM whose exact output distribution <span className="mono">p(x)</span> we want to sample from (e.g., Llama-3 70B).
                </li>
                <li>
                  <strong>Draft Model (<span className="mono">M_q</span>):</strong> A much smaller, faster approximation (e.g., 1B sibling model, quantized head, or feature predictor) with distribution <span className="mono">q(x)</span>.
                </li>
                <li>
                  <strong>Lookahead (<span className="mono">γ</span>):</strong> The number of candidate tokens Draft proposes per verification cycle (commonly <span className="mono">γ ∈ [3, 8]</span>).
                </li>
              </ul>
              <Callout kind="invariant" title="Guaranteed Forward Progress (1 to γ+1 Tokens)">
                Even in the worst case where Draft&apos;s very first token <code>d₁</code> is rejected, Target&apos;s forward pass already computed the exact distribution <code>p₁</code>—so we ALWAYS emit at least <strong>1</strong> exact token per cycle, and up to <strong>γ + 1</strong> tokens when all γ drafts succeed!
              </Callout>
            </>
          ),
          terms: ['Draft Model', 'Target Model', 'Lookahead (γ)', 'Bonus Token'],
          references: [
            {
              label: 'Blockwise Parallel Decoding for Deep Autoregressive Models',
              authors: 'M. Stern, N. Shazeer, J. Uszkoreit',
              venue: 'NeurIPS',
              year: 2018,
              note: 'Greedy multi-head parallel draft-and-verify precursor to stochastic speculative sampling.',
            },
            {
              label: 'Fast Inference from Transformers via Speculative Decoding',
              authors: 'Y. Leviathan, M. Kalman, Y. Matias',
              venue: 'ICML',
              year: 2023,
            },
            {
              label: 'Accelerating Large Language Model Decoding with Speculative Sampling',
              authors: 'C. Chen, S. Borgeaud, G. Irving, J.-B. Lespiau, L. Sifre, J. Jumper',
              venue: 'arXiv:2302.01318 (DeepMind)',
              year: 2023,
            },
          ],
        },
        {
          id: 'ml-08-naive-matching-fails',
          title: 'Why Naive Verification Breaks Sampling (Temperature T > 0)',
          subtitle: 'Worked 3-token example showing why independent matching biases the output distribution',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'Greedy argmax matching collapses sampling to T = 0, while naive independent matching skews outputs toward p(x)·q(x)—we need Modified Rejection Sampling to stay 100% lossless at T > 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45,
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Decoding Prerequisites:</strong>{' '}
                <strong>Temperature (<span className="mono">T</span>)</strong> scales raw logits before softmax via{' '}
                <span className="mono">p_i = softmax(z_i / T)</span> (<span className="mono">T = 0</span> collapses to deterministic greedy <span className="mono">argmax</span>; <span className="mono">T &gt; 0</span> preserves stochastic variety).{' '}
                <strong>Top-p (Nucleus) Sampling</strong> keeps only the smallest set of top tokens whose cumulative probability reaches <span className="mono">p</span> (e.g., 0.90) and zeroes the long tail.
              </div>
              <NaiveSamplingSkewSvg />
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Easy Tokens vs. Ambiguous Tokens Differ
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Tokens like <span className="mono">&quot;):&quot;</span> or <span className="mono">&quot;return&quot;</span> have <span className="mono">p ≈ 0.98</span>—Draft and Target agree easily. At creative branch points (<span className="mono">T &gt; 0</span>), Target assigns spread probabilities like <span className="mono">[50%, 30%, 20%]</span> while Draft over-estimates <span className="mono">&quot;dog&quot;</span> at 70%.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      The Exactness Requirement
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If Draft over-proposes <span className="mono">&quot;dog&quot;</span> (70% vs. Target&apos;s 30%), we MUST reject <span className="mono">&quot;dog&quot;</span> with probability <span className="mono">1 − 30/70 = 57.1%</span>—and redistribute that rejected mass ONLY onto tokens Draft <em>under-proposed</em> (<span className="mono">&quot;cat&quot;</span> and <span className="mono">&quot;fox&quot;</span>)!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A rusty engineer&apos;s first instinct is often: <em>&quot;Just run greedy decoding and accept if Draft&apos;s token equals Target&apos;s argmax!&quot;</em> That works for <code>T = 0</code>, because argmax is deterministic. However, modern LLM APIs, chain-of-thought reasoning samplers, and chat systems run with stochastic sampling (<code>T = 0.6–1.0</code>, Top-p).
              </p>
              <p>
                The second instinct—sampling <code>x ~ q</code> and <code>y ~ p</code> independently and accepting if <code>x == y</code>—fails catastrophically for two reasons:
              </p>
              <ol>
                <li>
                  <strong>Distribution Corruption:</strong> Even if we rejected and resampled from <code>p</code>, wait—if you accept on <code>x == y</code> (probability <code>p(x)q(x)</code>) and resample from <code>p(x)</code> on mismatch (total mismatch probability <code>1 − Σ p·q</code>), the resulting distribution is <code>p(x)q(x) + (1 − Σ p·q)p(x)</code>, which is STILL biased toward high-<code>q(x)</code> tokens!
                </li>
                <li>
                  <strong>Abysmal Acceptance Rate:</strong> Even if Draft were <em>identical</em> to Target (<code>q ≡ p = [0.5, 0.3, 0.2]</code>), independent matching only agrees <code>0.5² + 0.3² + 0.2² = 38%</code> of the time—throwing away 62% of perfect guesses! With Modified Rejection Sampling, <code>q ≡ p</code> achieves a <strong>100% acceptance rate</strong>!
                </li>
              </ol>
              <Callout kind="pitfall" title="Silent Quality Degradation Bug">
                Never approximate rejection sampling with heuristic thresholds (like &quot;accept if Target probability &gt; 0.1&quot;) unless you explicitly opt into <em>lossy</em> speculative decoding—any heuristic shortcut silently alters <strong>perplexity</strong> (<code>exp(cross-entropy loss)</code>, measuring next-token prediction uncertainty), tool-call accuracy, and benchmark scores.
              </Callout>
            </>
          ),
          terms: ['Temperature Sampling', 'Distribution Skew'],
        },
        {
          id: 'ml-08-rejection-sampling-proof',
          title: 'Modified Rejection Sampling: Proof of 100% Lossless Equivalence',
          subtitle: 'Leviathan et al. (ICML 2023) & Chen et al. (2023) — 4-step exact distribution proof',
          tag: 'Mathematical Proof',
          takeaway:
            'Because min(p(x), q(x)) + max(0, p(x) − q(x)) ≡ p(x) identically for every token x, Modified Rejection Sampling produces outputs mathematically indistinguishable from the Target model alone.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <Derivation
                title="Exact Marginal Distribution Proof: P_out(x) ≡ p(x)"
                steps={[
                  {
                    label: 'Accept Rule (Never Reject Under-Proposed Tokens)',
                    tex: '\\text{Sample } x \\sim q(x),\\; u \\sim U(0,1).\\quad \\text{Accept } x \\text{ iff } u \\le \\min\\!\\left(1,\\, \\frac{p(x)}{q(x)}\\right)',
                    note: 'If Target likes token x at least as much as Draft (p(x) ≥ q(x)), accept with probability 1. If Draft over-proposed x (q(x) > p(x)), accept only a p(x)/q(x) fraction so we emit x at most p(x) often!',
                  },
                  {
                    label: 'Total Acceptance & Total Variation Rejection Mass (β = D_TV(p, q))',
                    tex: '\\alpha = \\sum_{y \\in V} \\min(p(y), q(y)) = 1 - D_{\\text{TV}}(p,q), \\qquad \\beta = 1 - \\alpha = \\sum_{y \\in V} \\max(0,\\, p(y) - q(y)) = \\tfrac{1}{2}\\|p - q\\|_1',
                    note: 'Total acceptance α is the overlap area between p and q; the rejection mass β equals the Total Variation Distance D_TV(p, q), summing all probability deficits max(0, p(y) − q(y)).',
                  },
                  {
                    label: 'Residual Resampling on Rejection',
                    tex: '\\text{If rejected, discard } d_{k+1..\\gamma} \\text{ and sample } x\' \\sim p\'(x) = \\frac{\\max(0,\\, p(x) - q(x))}{\\beta}',
                    note: 'Sample ONLY from tokens where Target exceeds Draft (p > q). Tokens Draft over-proposed have max(0, p − q) = 0 so they are NEVER resampled; if q(x)=0 and p(x)>0, full mass p(x) sits in p\'(x).',
                  },
                  {
                    label: 'Law of Total Probability → Exact Cancellation!',
                    tex: 'P_{\\text{out}}(x) = \\underbrace{\\min(p(x), q(x))}_{\\text{Accepted directly}} + \\underbrace{\\beta \\cdot \\frac{\\max(0,\\, p(x) - q(x))}{\\beta}}_{\\text{Resampled after rejection}} = \\min(p(x), q(x)) + \\max(0,\\, p(x) - q(x)) \\equiv p(x)',
                    note: 'Q.E.D.! The β factors cancel identically for every token x (both p ≥ q and p < q) — 100% lossless at EVERY temperature T and Top-p.',
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{
                  padding: '0.52rem 0.85rem',
                  background: 'var(--ok-soft)',
                  borderColor: 'var(--ok-border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45,
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Worked 3-Token Verification (Canvas Check):</strong>{' '}
                Let <span className="mono">p = [0.50, 0.30, 0.20]</span> and <span className="mono">q = [0.20, 0.70, 0.10]</span> for [&quot;cat&quot;, &quot;dog&quot;, &quot;fox&quot;].{' '}
                Direct accept <span className="mono">min(p,q) = [0.20, 0.30, 0.10]</span> ⇒ <strong className="mono">α = 0.60</strong>, <span className="mono">β = D_TV(p,q) = 0.40</span>.{' '}
                Residual <span className="mono">max(0, p−q) = [0.30, 0, 0.10]</span> ⇒ <strong className="mono">p&apos; = [0.75, 0, 0.25]</strong>.{' '}
                Total output: <span className="mono">P_out = [0.20+0.40·0.75, 0.30+0, 0.10+0.40·0.25] = [0.50, 0.30, 0.20] ≡ p!</span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Zero-Probability &amp; Sampling-Parameter Edge Case:</strong> Draft and Target must share the <em>exact same</em> Temperature <code>T</code> and Top-p / Top-k filter (or apply Top-p only after verification). Even if <code>q(x) = 0</code> on a token where <code>p(x) &gt; 0</code> (e.g., mismatched Top-k truncation), the math still holds: <code>min(p(x), 0) = 0</code> and <code>max(0, p(x) − 0) = p(x)</code>, so the token receives its full <code>p(x)</code> mass via residual resampling <code>p&apos;(x)</code>—though mismatched filters needlessly inflate <code>β</code> and waste draft steps.
              </p>
              <Callout kind="production" title="Batch-Invariant Floating-Point Nondeterminism (He et al., 2025)">
                Mathematically, Modified Rejection Sampling is 100% lossless. In real GPU kernels, however, cuBLAS GEMMs and FlashAttention vary their parallel floating-point reduction order with batch size <code>B</code> and sequence chunk length <code>γ+1</code> vs. <code>K=1</code> GEMV. That produces tiny BF16 ULP (<em>Unit in the Last Place</em>, ~10⁻³) logit jitter—flipping near-ties at greedy <code>T=0</code> or nudging <code>p(x)/q(x)</code> acceptance boundaries unless batch-invariant reduction kernels (He et al., 2025) are enabled.
              </Callout>
            </>
          ),
          terms: ['Modified Rejection Sampling', 'Residual Distribution', 'Total Variation Distance'],
          references: [
            {
              label: 'Fast Inference from Transformers via Speculative Decoding',
              authors: 'Y. Leviathan, M. Kalman, Y. Matias',
              venue: 'ICML',
              year: 2023,
              note: 'Theorem 1 proves exact equivalence for arbitrary target/draft distributions.',
            },
            {
              label: 'Accelerating Large Language Model Decoding with Speculative Sampling',
              authors: 'C. Chen et al.',
              venue: 'arXiv:2302.01318',
              year: 2023,
            },
            {
              label: 'Defeating Nondeterminism in LLM Inference',
              authors: 'H. He & Thinking Machines Lab',
              venue: 'Technical Report',
              year: 2025,
              note: 'Analyzes how batch-size-dependent reduction order breaks greedy determinism and speculative match rates.',
            },
          ],
        },
        {
          id: 'ml-08-concept-check',
          title: 'Retrieval Check: Tracing Modified Rejection Sampling',
          subtitle: 'Predict → Observe → Explain on a concrete rejection step',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`Draft proposes γ=4 tokens: [d₁="if", d₂=" x", d₃=" == ", d₄="0"].
d₁="if" is accepted. At position 2 (d₂=" x"): Target p(" x") = 0.30, Draft q(" x") = 0.60, and uniform draw u = 0.75.`}
              prompt="What happens to d₂, d₃, d₄, and how is the token at position 2 emitted so the output distribution stays 100% lossless?"
              options={[
                {
                  id: 'a',
                  label: 'Reject d₂, discard d₃ & d₄, and resample position 2 from Target’s full distribution p(x)',
                  detail: 'Fall back directly to standard sampling from Target p(x) whenever a mismatch occurs.',
                },
                {
                  id: 'b',
                  label: 'Reject d₂, keep checking d₃ & d₄ in parallel to salvage matches, and emit argmax(p) at pos 2',
                  detail: 'Reuse Target’s verification logits for d₃ and d₄ to avoid wasting compute.',
                },
                {
                  id: 'c',
                  label: 'Reject d₂, discard d₃ & d₄, and resample position 2 from norm(max(0, p(x) − q(x)))',
                  detail: 'Only tokens where Target exceeds Draft (p > q) can be sampled as the replacement.',
                },
                {
                  id: 'd',
                  label: 'Accept d₂ because Target probability 0.30 is still reasonably high, and continue to d₃',
                  detail: 'Avoid discarding d₃ and d₄ unless Target probability drops near zero.',
                },
              ]}
              correctId="c"
              explanation="At position 2, acceptance probability is min(1, p/q) = 0.30/0.60 = 0.50. Because u = 0.75 > 0.50, d₂ is REJECTED. Tokens d₃ and d₄ were conditioned on d₂=' x' in the KV-cache, so they are invalid and MUST be discarded. Crucially, resampling from full p(x) (Option A) would double-count ' x' (which already got its full 0.30 probability mass via direct acceptance!). Resampling from the residual norm(max(0, p − q)) gives ' x' zero residual probability and restores exact equivalence P_out(x) ≡ p(x)."
            />
          ),
          notes: (
            <>
              <p>
                Walk the concrete numbers at position 2: the acceptance threshold is <code>min(1, p/q) = min(1, 0.30/0.60) = 0.50</code>, so drawing <code>u = 0.75 &gt; 0.50</code> rejects <code>d₂ = &quot; x&quot;</code>. Because draft tokens <code>d₃</code> and <code>d₄</code> were computed causally conditioned on <code>d₂</code>, their KV entries are invalid and must be rolled back rather than salvaged (ruling out Option B).
              </p>
              <p>
                Remember the double-counting trap in Option A: because <code>&quot; x&quot;</code> was already accepted directly with probability <code>q(&quot; x&quot;) · (p/q) = 0.60 · 0.50 = 0.30</code> (its entire Target probability!), resampling from full <code>p(x)</code> on rejection would grant <code>&quot; x&quot;</code> an illegal <em>extra</em> <code>β · 0.30</code> probability mass. Subtracting <code>q</code> inside <code>max(0, p − q)</code> zeroes out <code>&quot; x&quot;</code> (<code>max(0, 0.30 − 0.60) = 0</code>) and restores exact equivalence to Target <code>p(x)</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'speculative-mechanism',
      number: '11.1.2',
      title: 'Expected Speedup Math, Batch-Size Crossover & Tree Verification',
      depth: 'mechanism',
      summary:
        'Deriving expected tokens per step, diagnosing why speculative decoding helps at B=1..8 yet hurts throughput at B=64..128, verifying branching token trees via SpecInfer tree attention masks, and experimenting live in the SpeculativeDecodingLab.',
      prerequisites: [
        'Modified Rejection Sampling (10.1.1)',
        'H100 Roofline ridge point & batch arithmetic intensity (Ch 4)',
        'Causal attention mask & RoPE positions (Ch 4)',
      ],
      terms: [
        'Acceptance Rate (α)',
        'Cost Ratio (c)',
        'Batch-Size Crossover',
        'Tree-Structured Speculation',
        'Tree Attention Mask',
      ],
      slides: [
        {
          id: 'ml-08-expected-speedup-math',
          title: 'Expected Accepted Tokens & Wall-Clock Speedup Formula',
          subtitle: 'Modeling speculative throughput from acceptance rate α, lookahead γ, and draft cost c',
          tag: 'Cost Model',
          takeaway:
            'Expected tokens per verification pass equal the truncated geometric series (1 − α^(γ+1)) / (1 − α); net speedup peaks when α is high and draft cost ratio c is tiny.',
          visual: (
            <Derivation
              title="Speculative Decoding Speedup Derivation (HBM-Bound Regime)"
              steps={[
                {
                  label: 'Expected Emitted Tokens per Verification Cycle',
                  tex: '\\mathbb{E}[\\text{tokens}] = \\sum_{k=0}^{\\gamma} \\alpha^k = \\frac{1 - \\alpha^{\\gamma + 1}}{1 - \\alpha} \\qquad (\\text{range: } 1 \\le \\mathbb{E}[\\text{tokens}] \\le \\gamma + 1)',
                  note: 'Each position survives with mean acceptance probability α = E_{x~q}[min(1, p(x)/q(x))] = E[Σ_{y∈V} min(p(y), q(y))] = 1 − E[D_TV(p, q)]. Pos 1 always emits (α⁰=1), up to the free bonus token iff all γ drafts accept (α^γ).',
                },
                {
                  label: 'Wall-Clock Cost per Speculative Cycle (Cost Ratio c)',
                  tex: 'c = \\frac{T_{\\text{draft}}}{T_{\\text{target}}}, \\qquad T_{\\text{cycle}} = \\gamma \\cdot T_{\\text{draft}} + T_{\\text{target}} = (\\gamma c + 1)\\, T_{\\text{target}}',
                  note: 'In the HBM-bound regime (small B), Target verification takes ~1.0× a normal Target step regardless of γ, while Draft runs γ sequential steps costing c each (typically c ≈ 0.04–0.12).',
                },
                {
                  label: 'Net Wall-Clock Speedup Equation',
                  tex: '\\text{Speedup}(\\alpha, \\gamma, c) = \\frac{\\mathbb{E}[\\text{tokens}]}{\\gamma c + 1} = \\frac{1 - \\alpha^{\\gamma + 1}}{(1 - \\alpha)(\\gamma c + 1)}',
                  note: 'Diminishing returns: increasing γ adds linear draft latency (γc) in the denominator while numerator gains shrink geometrically as α^γ → 0!',
                },
                {
                  label: 'Worked Numbers (γ = 5, c = 0.08 → Denominator = 1.40)',
                  tex: '\\text{Code }(\\alpha=0.90): \\frac{4.69}{1.40} = \\mathbf{3.35\\times} \\quad|\\quad \\text{Chat }(\\alpha=0.72): \\frac{3.07}{1.40} = \\mathbf{2.19\\times} \\quad|\\quad \\text{Creative }(\\alpha=0.40): \\frac{1.66}{1.40} = \\mathbf{1.19\\times}',
                  note: 'On Creative text (α=0.40), raising γ from 5 to 8 barely raises E[tokens] (1.66 → 1.67) while raising cost (1.40 → 1.64), dropping speedup to 1.02×!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This closed-form bound from Leviathan et al. (ICML 2023) relies on two explicit simplifying assumptions alongside an HBM-bandwidth-bound Target (<code>T_verify(γ+1) ≈ T_target(1)</code>):
              </p>
              <ul>
                <li>
                  <strong>(1) i.i.d. Per-Position Acceptance (<code>α</code>):</strong> Assumes each draft step accepts independently with identical probability <code>α</code>. In reality, acceptance is correlated across spans (boilerplate code accepts 10+ tokens straight, while reasoning transitions reject early), though the geometric mean predicts empirical speedups within ~5–10%.
                </li>
                <li>
                  <strong>(2) No-EOS-Truncation (Unbounded Horizon):</strong> Assumes the sequence does not terminate early at an <code>EOS</code> token before position <code>γ+1</code>; near the end of short replies, remaining tokens cap realized length below <code>(1 − α^(γ+1))/(1 − α)</code>.
                </li>
              </ul>
              <Callout kind="production" title="Choosing Optimal Lookahead γ">
                Never hardcode a huge lookahead like <code>γ = 12</code>! If <code>α = 0.70</code>, the probability of even reaching token 12 is <code>0.7¹¹ = 1.9%</code>—you pay 12× draft latency almost every step for negligible extra accepted tokens. Production engines tune <code>γ ∈ [3, 6]</code> or dynamically adapt <code>γ</code> using a sliding window of observed <code>α</code> (stopping drafting early when Draft&apos;s own confidence <code>max(q)</code> drops below a threshold!).
              </Callout>
            </>
          ),
          terms: ['Acceptance Rate (α)', 'Cost Ratio (c)', 'Optimal Lookahead'],
          references: [
            {
              label: 'Fast Inference from Transformers via Speculative Decoding',
              authors: 'Y. Leviathan, M. Kalman, Y. Matias',
              venue: 'ICML',
              year: 2023,
              note: 'Section 3 derives the geometric expected token and wall-clock improvement bounds.',
            },
          ],
        },
        {
          id: 'ml-08-batch-size-crossover',
          title: 'The Batch-Size Crossover: Why Speculation Hurts at High Batch',
          subtitle: 'Speculative decoding trades idle FLOPs for lower latency—once batching consumes those FLOPs, speculation backfires',
          tag: 'Roofline Trap',
          fragments: 2,
          takeaway:
            'Speculative decoding yields 2.5–3.5× speedups at small batch (B=1..8) but degrades throughput below 1.0× at high batch (B=64..128) once verification FLOPs saturate Tensor Cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <BatchSizeCrossoverSvg />
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Total Compute Actually INCREASES!
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Speculative decoding NEVER reduces total GPU FLOPs—it <strong>increases</strong> FLOPs by <span className="mono">(γ+1) / E[tok]</span> (e.g., <span className="mono">6 / 3.07 = 1.95×</span> more FLOPs on Chat!). At <span className="mono">B=1</span> those extra FLOPs are free; at <span className="mono">B=64</span> they steal real Tensor Core time from active users!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Adaptive Production Rule: Throttle <span style={{ textTransform: 'none' }}>γ(B)</span>
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Modern engines (vLLM, SGLang, TensorRT-LLM) treat speculation as an <strong>elastic latency accelerator</strong>: run <span className="mono">γ=5..8</span> during low-concurrency or strict-SLO traffic (<span className="mono">B ≤ 16</span>), shrink <span className="mono">γ</span> as queue depth climbs, and bypass drafting entirely once <span className="mono">B</span> saturates compute.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This is one of the most common production surprises when deploying speculative decoding: an engineer benchmarks <code>B = 1</code> in staging, sees a thrilling <strong>3× latency drop</strong>, ships it to a high-utilization production cluster running <code>B = 64–128</code>, and watches both throughput and P99 latency <em>regress</em>!
              </p>
              <p>
                Why? Because <strong>Batching</strong> and <strong>Speculative Decoding</strong> compete for the exact same resource: the GPU&apos;s idle Tensor Core headroom below the Roofline knee. While H100&apos;s theoretical BF16 ridge point is <code>295 FLOPs/Byte</code> (989 TFLOPS / 3.35 TB/s), sustained serving GEMM throughput (~420–500 TFLOPS) plus KV-cache reads puts the empirical BF16 compute knee near <strong>~150–160 active tokens</strong> (<code>B · (γ+1)</code>).
              </p>
              <ul>
                <li>
                  <strong>FP8 / Blackwell Crossover Shift:</strong> Quantizing weights to FP8 (70 GB instead of 140 GB) paired with 2×–4× higher FP8/FP4 Tensor Core TFLOPS on H100/B200 shifts the compute knee ~2× higher—keeping speculation profitable up to larger batches (<code>B = 32–64</code>).
                </li>
                <li>
                  <strong>Sparse MoE Verification Penalty (2025–2026 Frontier):</strong> On sparse Mixture-of-Experts models (e.g., DeepSeek-V3 671B), verifying <code>γ+1 = 8</code> tokens per request activates up to <code>8×</code> more distinct routed experts per layer, inflating HBM expert-weight reads and collapsing &quot;free parallel verification&quot; much earlier!
                </li>
                <li>
                  <strong>Continuous-Batching Heterogeneous Acceptance:</strong> Inside one CUDA-Graph-bucketed batch, Req 1 may accept 5 tokens while Req 2 accepts 1 token; engines handle this via ragged per-request KV sequence offsets and padded verification slots.
                </li>
              </ul>
              <Callout kind="pitfall" title="Offline Batch Jobs Should Almost Never Enable Speculation">
                If you are running offline dataset generation, synthetic data synthesis, or bulk evaluation where you can freely pack <code>B = 256</code> requests onto a GPU, standard dense batching delivers strictly higher tokens/sec/dollar than speculative decoding. Reserve speculation for <strong>interactive latency-bound SLOs</strong> (coding copilots, voice agents, real-time reasoning) where <code>B</code> is capped by TPOT budgets!
              </Callout>
            </>
          ),
          terms: ['Batch-Size Crossover', 'FLOP Amplification', 'Adaptive Lookahead'],
        },
        {
          id: 'ml-08-tree-speculation',
          title: 'Tree-Structured Speculation (SpecInfer): Branching Beyond Chains',
          subtitle: 'Verify multiple top-k candidate branches in ONE Target pass using an ancestor-only tree attention mask',
          tag: 'Mechanism',
          takeaway:
            'Tree-structured speculation packs a branching tree of draft continuations into one flat forward pass—using a custom ancestor-only attention mask and shared RoPE depth IDs so sibling branches never leak into each other.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <TreeSpeculationSvg />
              <div className="lab-banner lab-banner--ok" style={{ padding: '0.52rem 0.85rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--ok)' }}>Why Tree Verification Wins:</strong> At 50/50 branch points (e.g., <span className="mono">&quot;is&quot;</span> vs. <span className="mono">&quot;has&quot;</span>), a single linear chain fails 50% of the time—discarding its entire tail. A small 16–64 node candidate tree covers the top branches simultaneously at the <strong>exact same 1× Target HBM weight read</strong>, raising expected accepted length by 20–40%!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In standard linear speculation, Draft commits to a single path of <code>γ</code> tokens. Even if Draft knows two continuations are nearly tied (45% <code>&quot;is&quot;</code> vs. 40% <code>&quot;has&quot;</code>), guessing the wrong one immediately invalidates every downstream token.
              </p>
              <p>
                <strong>SpecInfer (Miao et al., ASPLOS 2024)</strong> introduced <strong>Tree-Based Parallel Decoding</strong> with three clean hardware tricks:
              </p>
              <ol>
                <li>
                  <strong>Token Tree Flattening:</strong> Pack all <code>M</code> nodes of the candidate tree (e.g., 16–64 tokens across depth 4–6) into a single flat token sequence fed into Target.
                </li>
                <li>
                  <strong>Custom Tree Attention Mask:</strong> Replace the standard lower-triangular causal mask with an <em>ancestor bitmask</em>: token <code>i</code> can attend to token <code>j</code> if and only if <code>j</code> is a prefix token or an ancestor of <code>i</code> in the tree. Siblings mask each other with <code>−∞</code>!
                </li>
                <li>
                  <strong>Depth-Aligned RoPE Position IDs:</strong> Assign each tree node its <em>tree depth</em> (<code>t+1, t+2, …</code>), NOT its flat array index! Thus both <code>a₁</code> and <code>b₁</code> receive RoPE position <code>t+1</code>, ensuring identical attention geometry to running each branch independently.
                </li>
              </ol>
              <Callout kind="research" title="Lossless Tree Rejection Sampling">
                SpecInfer generalized Modified Rejection Sampling to trees: at each node, test children sequentially against the target distribution, subtracting each rejected child&apos;s draft mass from Target&apos;s residual distribution before testing the next sibling—preserving 100% exact Target distribution equivalence!
              </Callout>
            </>
          ),
          terms: ['SpecInfer', 'Tree-Structured Speculation', 'Tree Attention Mask', 'Depth-Aligned RoPE'],
          references: [
            {
              label: 'SpecInfer: Accelerating Large Language Model Serving with Tree-based Speculative Inference and Verification',
              authors: 'X. Miao, G. Oliaro, Z. Zhang, X. Cheng, Z. Wang, Z. Zhang, R. Y. Y. Wong, A. Zhu, L. Yang, X. Shi, C. Shi, Z. Chen, D. Arfeen, R. Abhyankar, Z. Jia',
              venue: 'ASPLOS',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-08-speculative-lab',
          title: 'Interactive Lab: Speculative Decoding Acceptance & Batch-Crossover Simulator',
          subtitle: 'Step through exact p(x)/q(x) rejection sampling and watch B=1 speedups invert at B=64',
          tag: 'Interactive Lab',
          takeaway:
            'Run live speculative steps to see exact residual resampling in action, then flip B=1 to B=64 to observe Tensor Core saturation driving speedup below 1.0×.',
          visual: <SpeculativeDecodingLab />,
          notes: (
            <>
              <p>
                <strong>Three Guided Experiments to Run in This Lab:</strong>
              </p>
              <ol>
                <li>
                  <strong>Code / JSON Sweet Spot (<code>α = 0.90, γ = 5, B = 1</code>):</strong> Click <em>Run 1 Speculative Step</em> 5–6 times. Watch how most steps accept 4–5 draft tokens (plus frequent free bonus tokens!), yielding <code>E[tokens] = 4.69</code> and <strong>~2.84×</strong> lossless speedup! (The lab models a conservative <code>5.1 ms/step</code> draft + <code>1.2 ms</code> sync [<code>c ≈ 0.12</code>], vs. the idealized <code>c = 0.08</code> [<code>3.35×</code>] formula.)
                </li>
                <li>
                  <strong>Lookahead Diminishing Returns (<code>α = 0.40, B = 1</code>):</strong> Switch to Creative / High-Temp and toggle <code>γ = 3 → 5 → 8</code>. Notice <code>E[tokens]</code> saturates at <code>~1.66</code> while Draft latency climbs linearly—making <code>γ = 8</code> actually <em>slower</em> than <code>γ = 3</code>!
                </li>
                <li>
                  <strong>The Compute-Saturation Cliff (<code>B = 64</code>):</strong> Keep Chat (<code>α = 0.72, γ = 5</code>) and flip from <code>B = 1</code> to <code>B = 64</code>. Target must now verify <code>64 × 6 = 384</code> tokens per pass—crashing past the H100 compute knee so wasted rejected-token FLOPs drive Net Speedup down to <strong>0.79×</strong> (21% slower than turning speculation OFF!).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ml-08-mechanism-check',
          title: 'Retrieval Check: Diagnosing a Production Speculation Regression',
          subtitle: 'Predict → Observe → Explain on a peak-traffic TPOT incident',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`Staging test (Llama-3 70B + 1B Draft, γ=6, B=2, Code): TPOT dropped from 42 ms → 14.5 ms (2.9× speedup!).
Peak Production rollout (same config, B=96 concurrent users, mixed Chat α=0.72): GPU SM compute utilization jumps to 98% and P99 TPOT WORSENS by +35%!`}
              prompt="What caused P99 TPOT to regress in peak production, and what is the right systems fix?"
              options={[
                {
                  id: 'a',
                  label: 'Modified Rejection Sampling became lossy under high concurrency, forcing expensive verification retries',
                  detail: 'Concurrent requests interfere with each other’s rejection sampling ratios and force repeated passes.',
                },
                {
                  id: 'b',
                  label: 'Lookahead γ=6 is too small for B=96 → increase γ to 12 to amortize Target weight reads further',
                  detail: 'Longer draft lookahead improves tokens emitted per Target pass and beats high-concurrency compute limits.',
                },
                {
                  id: 'c',
                  label: 'The 1B Draft model’s HBM weight reads (2 GB) exceeded the 70B Target model’s HBM reads (140 GB)',
                  detail: 'Draft weight streaming dominates total memory bandwidth once active batch size exceeds 64.',
                },
                {
                  id: 'd',
                  label: 'Verifying B·(γ+1) = 672 tokens saturated Tensor Cores and burned compute on rejected drafts → shrink γ toward 0',
                  detail: 'Speculation only wins when idle compute headroom exists below the GPU Roofline compute knee.',
                },
              ]}
              correctId="d"
              explanation="At B=96 and γ=6, Target verifies 96 × 7 = 672 tokens per pass—far past H100's empirical BF16 compute knee (~150–160 tokens). Tensor Cores saturate at 98%, and because Chat accepts ~3.2 of 7 slots, over half of the GPU's compute FLOPs are wasted on rejected tokens (plus 6 sequential draft steps at B=96!). Increasing γ (Option B) makes compute saturation even worse. The production fix is dynamic batch-aware throttling: run γ=5..6 at low B, shrink γ as B rises, and disable speculation completely when B saturates compute."
            />
          ),
          notes: (
            <>
              <p>
                Plug the production numbers into the Roofline knee: at <code>B = 96</code> and <code>γ = 6</code>, Target must verify <code>96 × 7 = 672</code> tokens per forward pass—over <strong>4× past</strong> the H100&apos;s empirical BF16 compute knee (~150–160 active tokens). Tensor Cores pin at 98% utilization, and because Chat accepts only ~3.2 of 7 candidate slots, more than half of those expensive compute FLOPs are thrown away on rejected drafts (plus 6 sequential 1B draft steps at <code>B = 96</code>). Increasing <code>γ</code> to 12 (Option B) doubles wasted verification work to 1,248 tokens/step and worsens TPOT further.
              </p>
              <p>
                In vLLM and SGLang deployments, engineers configure an empirical batch-size cutoff (e.g., <code>disable_by_batch_size</code> inside <code>--speculative-config</code>) profiled per GPU SKU and quantization format (FP8 vs. BF16), throttling <code>γ → 0</code> automatically whenever active batch exceeds the crossover point.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'speculative-sota',
      number: '11.1.3',
      title: 'SOTA Drafting: Medusa, EAGLE-1/2/3, DeepSeek MTP & Prompt-Lookup',
      depth: 'sota',
      summary:
        'Moving beyond brittle separate draft models to parallel MLP heads (Medusa), autoregressive feature-space dynamic trees (EAGLE-1/2/3), native pre-trained Multi-Token Prediction (DeepSeek-V3 MTP), and zero-VRAM Prompt-Lookup N-gram speculation.',
      prerequisites: [
        'Draft-Then-Verify & Tree Attention Masks (10.1.1–10.1.2)',
        'Transformer hidden states & LM head projection (Ch 4)',
      ],
      terms: [
        'Medusa',
        'EAGLE / EAGLE-2 / EAGLE-3',
        'Feature-Space Drafting',
        'Multi-Token Prediction (MTP)',
        'Prompt-Lookup Decoding',
      ],
      slides: [
        {
          id: 'ml-08-draft-model-pain',
          title: 'Why Separate Draft Models Are Painful to Operate in Production',
          subtitle: 'Tokenizer coupling, dual KV-caches, and RLHF checkpoint drift motivate self-drafting architectures',
          tag: 'Production Reality',
          fragments: 3,
          takeaway:
            'Separate 1B draft models suffer from tokenizer lock-in, dual PagedAttention KV-caches, and fine-tuning drift—driving the industry toward self-drafting heads attached directly to Target features.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <DraftEvolutionSvg />
              <div className="lab-grid-3" style={{ gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
                      Leap 1: Parallel Heads (Medusa)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Eliminate the separate draft model by attaching tiny MLP heads directly onto Target&apos;s final hidden layer <span className="mono">hₜ</span>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.72rem' }}>
                      Leap 2: Feature-Space Trees (EAGLE)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Draft <em>autoregressively</em> inside Target&apos;s rich second-to-top feature space with 1 lightweight Transformer layer (&lt;5% VRAM).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.72rem' }}>
                      Leap 3: Native MTP &amp; Zero-Model N-Gram
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Train Multi-Token Prediction heads natively (DeepSeek-V3) or copy verbatim spans from the prompt (0 MB VRAM!).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose your ML team ships a fine-tuned 70B reasoning model (or a 671B MoE like DeepSeek-V3). Often <strong>no compatible 1B sibling model exists</strong> with the exact same 128K BPE tokenizer! Even when one exists (e.g., Llama-3.2 1B drafting for Llama-3.1 70B), post-training Supervised Fine-Tuning (SFT) and Reinforcement Learning from Human Feedback (RLHF, covered in Chapter 13) shift the 70B model&apos;s phrasing, causing Draft&apos;s acceptance rate <code>α</code> to decay unless you continually re-distill the draft model.
              </p>
              <Callout kind="production" title="Hidden Engine Complexity of Dual Models">
                Running two separate Transformers inside vLLM/SGLang requires coordinating two distinct KV-cache page tables, two Tensor-Parallel sharding plans (a 1B model has too few heads to shard across TP=8 efficiently!), and two sets of CUDA Graphs. Lightweight single-layer heads sidestep nearly all of that complexity.
              </Callout>
            </>
          ),
          terms: ['Tokenizer Coupling', 'Self-Drafting'],
        },
        {
          id: 'ml-08-medusa-vs-eagle',
          title: 'Medusa vs. EAGLE-1/2/3: Parallel Heads vs. Feature-Space Trees',
          subtitle: 'Why drafting in Target’s second-to-top feature space with shifted token embeddings unlocks 3–5× lossless speedups',
          tag: 'SOTA Architecture',
          takeaway:
            'Medusa predicts future positions independently via parallel MLP heads (~2.2–2.8×), whereas EAGLE drafts autoregressively in Target’s rich feature space with dynamic confidence trees—hitting 3–5× lossless speedup at <5% VRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MedusaVsEagleSvg />
              <div className="lab-banner" style={{ padding: '0.5rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--purple)' }}>Why Feature-Space Beats Token-Space:</strong> Target&apos;s second-to-top hidden vector <span className="mono">fₜ</span> encodes rich syntactic &amp; semantic plans—far more predictable than discrete token IDs. Concatenating <span className="mono">fₜ</span> with the actually sampled token embedding <span className="mono">Emb(xₜ₊₁)</span> resolves sampling randomness cleanly, letting a single 1-layer head achieve <strong>α &gt; 0.80</strong>!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Medusa (Cai et al., ICML 2024)</strong> built on Stern et al. (NeurIPS 2018) to prove you don&apos;t need a separate draft model: freeze the 70B Target weights and train 3–4 lightweight residual skip-connection (ResNet-style) MLP heads (~1% parameters) on top of the last hidden state <code>hₜ</code> to predict <code>t+2, t+3, t+4</code> in parallel, then form a Cartesian-product candidate tree verified by Target in 1 pass. Its ceiling comes from <em>independence</em>: Head 2 predicts <code>t+3</code> without knowing whether Head 1 chose <code>&quot;is&quot;</code> or <code>&quot;was&quot;</code>.
              </p>
              <p>
                <strong>EAGLE (Li et al., ICML 2024)</strong> solved that exact uncertainty flaw! Instead of predicting tokens directly from frozen <code>hₜ</code>, EAGLE trains a single ultra-fast autoregressive Transformer decoder layer that takes the <strong>concatenation of Target&apos;s previous feature vector <code>fₜ</code> and the shifted token embedding <code>Emb(xₜ₊₁)</code></strong> to predict the next feature vector <code>f̂ₜ₊₁</code>, then reuses Target&apos;s frozen LM Head to emit token logits!
              </p>
              <ul>
                <li>
                  <strong>EAGLE-2 (EMNLP 2024):</strong> Replaces static heuristic trees with <strong>context-aware dynamic draft trees</strong>—using the draft head&apos;s own confidence probabilities to expand deep narrow chains on predictable code and wide shallow trees on uncertain prose.
                </li>
                <li>
                  <strong>EAGLE-3 (2025):</strong> Drops the feature-regression bottleneck and fuses multi-layer Target hidden states (low + mid + high layers) directly into token prediction with training-time test rollouts, pushing lossless speedups to <strong>3×–5×+</strong> across Llama-3, Qwen, and DeepSeek models.
                </li>
              </ul>
              <Callout kind="research" title="Industry Standard in 2025–2026 Engines">
                EAGLE-2/3 has rapidly become the default low-latency speculative engine in SGLang, vLLM, and NVIDIA TensorRT-LLM because a single lightweight draft head (&lt;5% VRAM) trains in ~1 day on 8 GPUs and requires zero modifications to the Target model&apos;s weights or output distribution.
              </Callout>
            </>
          ),
          terms: ['Medusa', 'EAGLE', 'EAGLE-2', 'EAGLE-3', 'Dynamic Draft Tree'],
          references: [
            {
              label: 'Medusa: Simple LLM Inference Acceleration Framework with Multiple Decoding Heads',
              authors: 'T. Cai, Y. Li, Z. Geng, H. Peng, J. D. Lee, D. Chen, T. Dao',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'EAGLE: Speculative Sampling Requires Rethinking Feature Uncertainty',
              authors: 'Y. Li, F. Wei, C. Zhang, H. Zhang',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'EAGLE-2: Faster Inference of Language Models with Dynamic Draft Trees',
              authors: 'Y. Li, F. Wei, C. Zhang, H. Zhang',
              venue: 'EMNLP',
              year: 2024,
            },
            {
              label: 'EAGLE-3: Scaling up Inference Acceleration of Large Language Models via Training-Time Test',
              authors: 'Y. Li, F. Wei, C. Zhang, H. Zhang',
              venue: 'arXiv:2503.01840',
              year: 2025,
            },
          ],
        },
        {
          id: 'ml-08-mtp-and-prompt-lookup',
          title: 'Native Multi-Token Prediction (DeepSeek-V3 MTP) & Prompt-Lookup',
          subtitle: 'Built-in pre-trained draft heads and zero-parameter N-gram matching for code edits & RAG (Ch 14)',
          tag: 'Frontier Systems',
          fragments: 2,
          takeaway:
            'DeepSeek-V3 bakes Multi-Token Prediction heads directly into pre-training for built-in speculation, while Prompt-Lookup N-gram matching hits 3–5× lossless speedup on code editing and retrieval-grounded prompts with 0 MB VRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <MetricChart
                title="Typical Lossless Wall-Clock Speedup at B=1 (70B–671B Target Models)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Standard Autoregressive',
                    sublabel: 'Baseline K=1 decode',
                    value: 1.0,
                    displayValue: '1.0×',
                    tone: 'warn',
                  },
                  {
                    label: 'DeepSeek-V3 Native MTP (1 head)',
                    sublabel: 'Built-in pre-trained head · ~85% α',
                    value: 1.8,
                    displayValue: '~1.8×',
                    tone: 'teal',
                  },
                  {
                    label: 'Separate 1B Draft Model',
                    sublabel: 'Dual KV-cache · tokenizer locked',
                    value: 2.3,
                    displayValue: '2.0–2.5×',
                    tone: 'accent',
                  },
                  {
                    label: 'Medusa (Parallel MLP Heads)',
                    sublabel: 'No separate model · independent heads',
                    value: 2.5,
                    displayValue: '2.2–2.8×',
                    tone: 'accent',
                  },
                  {
                    label: 'EAGLE-2 / EAGLE-3 Dynamic Tree',
                    sublabel: 'Feature-space 1-layer head · <5% VRAM',
                    value: 4.1,
                    displayValue: '3.5–5.0×',
                    tone: 'purple',
                  },
                  {
                    label: 'Prompt-Lookup / N-Gram (Code/RAG)',
                    sublabel: '0 MB VRAM · <0.05 ms CPU string match!',
                    value: 4.3,
                    displayValue: '3.0–5.0×*',
                    tone: 'ok',
                  },
                ]}
                footnote="*Prompt-Lookup achieves 3–5× specifically when output reuses spans from the prompt (file edits, diffing, RAG quotes), falling back gracefully to 1.0× on open-ended creative prompts."
              />
              <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', fontSize: '0.73rem' }}>
                      DeepSeek-V3 Multi-Token Prediction (MTP)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Trained natively during pre-training (densifying training signal!) by chaining lightweight sequential prediction modules sharing the main embedding &amp; output head. At inference, MTP modules act as <strong>first-class native draft heads</strong> with ~85–90% acceptance rate and zero third-party training!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.73rem' }}>
                      Prompt-Lookup / N-Gram Speculation (Zero-Model!)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Take the last <span className="mono">n=3</span> generated tokens, search the input prompt on CPU (<span className="mono">&lt;50 µs</span> via hash map or suffix automaton, a linear-time substring matcher), and propose the next <span className="mono">γ=8</span> verbatim tokens! Target verifies them in 1 pass — <strong>0 MB VRAM, 100% lossless</strong> on code diffs &amp; document quotes!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>DeepSeek-V3 MTP (2024):</strong> As introduced in Chapter 9, DeepSeek-V3 adds a sequential Multi-Token Prediction module during pre-training so the model plans further ahead (improving base benchmark accuracy). At serving time, instead of discarding the MTP module, engines like SGLang and vLLM repurpose it directly as a built-in EAGLE-like draft head—delivering ~1.8× TPOT speedup out of the box with 85–90% acceptance on 1 step (and higher when chaining MTP steps!).
              </p>
              <p>
                <strong>Prompt-Lookup Decoding (Saxena 2023) &amp; Suffix-Tree N-Gram Drafting:</strong> Think about what happens in an IDE coding agent (&quot;refactor this 300-line file to add error handling&quot;) or an enterprise <strong>RAG</strong> pipeline (<em>Retrieval-Augmented Generation</em>, Ch 14—injecting retrieved documents into the prompt and asking &quot;extract all invoice dates as JSON&quot;). <strong>70–90% of the output tokens literally already exist in the prompt!</strong>
              </p>
              <Callout kind="production" title="Fast Apply / Speculative Edits in Coding IDEs">
                Production IDE copilots (like Cursor&apos;s Fast Apply) combine Prompt-Lookup / N-gram speculation with verbatim file context to stream entire 500-line code edits at <strong>500–1,000+ tokens/sec</strong> on large models—because Target accepts 8–16 unchanged lines in a single 40 ms verification pass, slowing down ONLY at the few modified lines!
              </Callout>
            </>
          ),
          terms: ['Multi-Token Prediction (MTP)', 'Prompt-Lookup Decoding', 'N-Gram Speculation'],
          references: [
            {
              label: 'DeepSeek-V3 Technical Report (Section 2.2: Multi-Token Prediction)',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
            },
            {
              label: 'Prompt Lookup Decoding',
              authors: 'A. Saxena',
              venue: 'Open-Source Technical Report',
              year: 2023,
            },
          ],
        },
        {
          id: 'ml-08-speculative-decision-matrix',
          title: 'Reference Matrix: Choosing a Speculative Drafting Architecture',
          subtitle: 'Side-by-side production trade-offs across VRAM, speedup, batch sensitivity & training cost',
          tag: 'Decision Matrix',
          takeaway:
            'Default to EAGLE-2/3 for general low-latency serving, DeepSeek MTP when natively pre-trained, and Prompt-Lookup when outputs copy prompt spans under zero spare VRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', lineHeight: 1.4 }}>
                  <thead>
                    <tr style={{ borderBottom: '1.5px solid var(--border-strong)', color: 'var(--text)' }}>
                      <th style={{ textAlign: 'left', padding: '0.4rem 0.5rem' }}>Architecture</th>
                      <th style={{ textAlign: 'left', padding: '0.4rem 0.5rem' }}>Extra VRAM</th>
                      <th style={{ textAlign: 'left', padding: '0.4rem 0.5rem' }}>B=1 Speedup</th>
                      <th style={{ textAlign: 'left', padding: '0.4rem 0.5rem' }}>Batch Sensitivity</th>
                      <th style={{ textAlign: 'left', padding: '0.4rem 0.5rem' }}>Training / Ops Cost</th>
                      <th style={{ textAlign: 'left', padding: '0.4rem 0.5rem' }}>Best Workload Fit</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.42rem 0.5rem', fontWeight: 700, color: 'var(--text)' }}>Separate Draft (1B)</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem' }}>2–4 GB + 2nd KV</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem' }}>2.0–2.5×</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>High (cutoff ~B=16)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>High (tokenizer lock, SFT drift)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Off-the-shelf base pairs</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.42rem 0.5rem', fontWeight: 700, color: 'var(--accent)' }}>Medusa (MLP Heads)</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem' }}>~1–2% Target</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem' }}>2.2–2.8×</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Med-High (wide trees)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Low (train heads on frozen 70B)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Greedy / low-T structured gen</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--purple-soft)' }}>
                      <td style={{ padding: '0.42rem 0.5rem', fontWeight: 750, color: 'var(--purple)' }}>EAGLE-2 / EAGLE-3</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem' }}>&lt;5% Target</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem', fontWeight: 700, color: 'var(--ok)' }}>3.5–5.0×</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Medium (adaptive tree)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Low (~1 day on 8 GPUs)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Default low-latency chat &amp; code</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.42rem 0.5rem', fontWeight: 700, color: 'var(--teal)' }}>DeepSeek-V3 MTP</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem' }}>Native (~2%)</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem' }}>~1.8×+</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Low-Med (MoE penalty!)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Zero (pre-trained natively)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>DeepSeek-V3/R1 deployments</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.42rem 0.5rem', fontWeight: 750, color: 'var(--ok)' }}>Prompt-Lookup / N-Gram</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem', fontWeight: 700, color: 'var(--ok)' }}>0 MB (CPU)</td>
                      <td className="mono" style={{ padding: '0.42rem 0.5rem' }}>3.0–5.0×*</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Low (0 draft GPU cost)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Zero (drop-in heuristic)</td>
                      <td style={{ padding: '0.42rem 0.5rem' }}>Code edits, diffs, RAG quotes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="lab-banner" style={{ padding: '0.48rem 0.85rem' }}>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>vLLM Production CLI Pattern:</strong>{' '}
                  Enable with <span className="mono">--speculative-config &apos;&#123;&quot;method&quot;:&quot;eagle3&quot;,&quot;model&quot;:&quot;…&quot;,&quot;num_speculative_tokens&quot;:5&#125;&apos;</span> (or <span className="mono">&quot;method&quot;:&quot;ngram&quot;</span>) and profile <span className="mono">disable_by_batch_size</span> for your SKU.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Use this matrix from the constraints columns inward: start with <strong>Extra VRAM</strong> and <strong>Training / Ops Cost</strong>. If spare HBM is near zero, choose <strong>Prompt-Lookup</strong> (0 MB CPU lookup); if your checkpoint ships native pre-trained heads (DeepSeek-V3/R1), turn on <strong>MTP</strong> first before training anything extra; and for general low-latency chat or code on dense 70B models, invest ~1 day on 8 GPUs for <strong>EAGLE-2/3</strong> (&lt;5% VRAM, 3.5–5.0× lossless speedup).
              </p>
              <p>
                Three production caveats to remember: never deploy a separate 1B draft model onto a fine-tuned Target without re-measuring post-SFT/RLHF acceptance drift; watch out for Sparse MoE verification penalties on DeepSeek-V3 when raising <code>γ</code> (more tokens activate more routed experts); and hybridize EAGLE-3 with Prompt-Lookup whenever traffic mixes open-ended reasoning with verbatim file edits.
              </p>
            </>
          ),
          terms: ['Speculative Decision Matrix', 'disable_by_batch_size'],
        },
        {
          id: 'ml-08-sota-check',
          title: 'Retrieval Check: Choosing the Right Speculative Architecture',
          subtitle: 'Predict → Observe → Explain for an IDE code-editing copilot under strict VRAM limits',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`Workload: IDE "Apply Edit" agent taking a 4,000-token TypeScript file and emitting the updated file (~80% verbatim unchanged lines, ~20% edited lines).
Constraint: GPUs are packed at 96% HBM utilization (zero spare VRAM for a draft model or extra KV-cache), and output must remain 100% lossless.`}
              prompt="Which speculative decoding technique delivers the highest speedup while respecting the zero-spare-VRAM constraint?"
              options={[
                {
                  id: 'a',
                  label: 'Separate 7B Draft Model offloaded to CPU RAM and streamed token-by-token over PCIe',
                  detail: 'Run the 7B draft model on host CPU memory and stream candidate tokens to the GPU for verification.',
                },
                {
                  id: 'b',
                  label: 'Prompt-Lookup / N-Gram Speculation matching verbatim spans in the 4,000-token file',
                  detail: 'Matches recent n-grams in the prompt on CPU (<0.05 ms) and proposes continuations for Target verification.',
                },
                {
                  id: 'c',
                  label: 'Medusa with 8 parallel MLP heads and a 128-node static verification tree in HBM',
                  detail: 'Attach 8 extra heads onto Target hidden states and verify 128 candidate nodes per forward pass.',
                },
                {
                  id: 'd',
                  label: 'Speculation is impossible with zero spare VRAM; only FP8 weight quantization can help',
                  detail: 'All speculative decoding methods require storing extra draft model weights and KV blocks in HBM.',
                },
              ]}
              correctId="b"
              explanation="Prompt-Lookup / N-Gram speculation requires ZERO GPU VRAM (it runs a lightweight CPU hash/suffix lookup on the prompt token IDs in <50 µs), adds zero draft KV-cache, and achieves huge acceptance rates (8–16+ tokens per verification pass!) on code-editing workloads where 80% of the output reproduces existing file spans verbatim—while remaining 100% lossless via standard Target verification!"
            />
          ),
          notes: (
            <>
              <p>
                The hard <strong>96% HBM utilization (zero spare VRAM)</strong> constraint immediately eliminates both a separate 7B draft model (Option A—which also suffers severe token-by-token PCIe streaming latency from CPU RAM) and Medusa with 8 extra MLP heads plus a 128-node verification tree buffer (Option C). Prompt-Lookup / N-gram speculation thrives precisely here: a lightweight CPU hash/suffix lookup scans the 4,000-token TypeScript file in <code>&lt;50 µs</code> with <strong>0 MB</strong> extra GPU VRAM, proposing 8–16 verbatim tokens that Target verifies losslessly in a single pass.
              </p>
              <p>
                When spare VRAM <em>is</em> available on later hardware, modern serving stacks can <em>hybridize</em> both approaches—checking zero-cost Prompt-Lookup first (instant win on edits and RAG quotes) and falling back to an EAGLE-2/3 head whenever no n-gram match exists in the prompt!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
