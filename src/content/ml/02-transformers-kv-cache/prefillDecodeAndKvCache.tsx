import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { KvCacheRooflineLab } from './labs/KvCacheRooflineLab';

function NaiveVsKvCacheSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of naive autoregressive decoding recomputing all past K and V vectors versus KV-caching storing immutable past K and V in HBM"
    >
      {/* Left: Naive Re-Computation */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Without KV-Cache: Naive Re-Computation (Step t)
      </text>
      <text x="206" y="46" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Re-projects ALL tokens [x₁..xₜ] every single step!
      </text>

      {/* Token boxes */}
      {['x₁', 'x₂', 'x₃', 'x₄ (new)'].map((tok, idx) => (
        <g key={tok}>
          <rect
            x={26 + idx * 90}
            y="60"
            width="80"
            height="28"
            rx="5"
            fill={idx === 3 ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
            stroke={idx === 3 ? 'var(--accent)' : 'var(--danger)'}
            strokeWidth="1.4"
          />
          <text
            x={66 + idx * 90}
            y="78"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={idx === 3 ? 'var(--accent)' : 'var(--danger)'}
          >
            {tok}
          </text>
          <line x1={66 + idx * 90} y1="88" x2={66 + idx * 90} y2="108" stroke="var(--danger)" strokeWidth="1.5" />
          <polygon points={`${62 + idx * 90},106 ${66 + idx * 90},113 ${70 + idx * 90},106`} fill="var(--danger)" />
        </g>
      ))}

      {/* Recomputed Q, K, V block */}
      <rect x="26" y="114" width="360" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="206" y="131" textAnchor="middle" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Recompute Q[1..t], K[1..t], V[1..t] + Full [t × t] Attn
      </text>
      <text x="206" y="145" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        Wasteful: K₁..K_(t-1) and V₁..V_(t-1) are IDENTICAL to step t−1!
      </text>

      <rect x="26" y="162" width="360" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="206" y="177" textAnchor="middle" fontSize="8.7" fontWeight="750" fill="var(--danger)">
        Cost: O(t²) per token → Σ t² = O(S³) total FLOPs!
      </text>
      <text x="206" y="191" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1,000-token reply wastes ~500× redundant compute
      </text>

      {/* Right: With KV-Cache */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        With KV-Cache: Append-Only HBM State (Step t)
      </text>
      <text x="614" y="46" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Causal mask guarantees past K, V NEVER change!
      </text>

      {/* Cached HBM Block */}
      <rect x="434" y="60" width="248" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="558" y="78" textAnchor="middle" fontSize="9.0" fontWeight="750" fill="var(--purple)">
        HBM KV-Cache (Read-Only Past)
      </text>
      <text x="558" y="94" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cached: [K₁, K₂, K₃] &amp; [V₁, V₂, V₃]
      </text>

      {/* Single New Token */}
      <rect x="698" y="60" width="96" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="746" y="78" textAnchor="middle" fontSize="9.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₄ ONLY
      </text>
      <text x="746" y="94" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        → q₄, k₄, v₄
      </text>

      {/* Append arrow */}
      <line x1="698" y1="82" x2="684" y2="82" stroke="var(--ok)" strokeWidth="2.0" />
      <polygon points="686,78 679,82 686,86" fill="var(--ok)" />

      {/* Down arrows into 1-row attention */}
      <line x1="558" y1="104" x2="558" y2="118" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="746" y1="104" x2="746" y2="118" stroke="var(--accent)" strokeWidth="1.6" />

      <rect x="434" y="118" width="360" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="614" y="135" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Single-Row Attn: softmax(q₄ · K[1..4]ᵀ / √d_k) · V[1..4]
      </text>
      <text x="614" y="148" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Shape: [1 × d_h] × [d_h × t] → [1 × t] (vector × matrix!)
      </text>

      <rect x="434" y="162" width="360" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="614" y="177" textAnchor="middle" fontSize="8.7" fontWeight="750" fill="var(--ok)">
        Cost: O(t) per token → O(S²) total · Trade Compute for HBM RAM!
      </text>
      <text x="614" y="191" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        New bottleneck: storing &amp; reading the growing KV-cache in HBM
      </text>
    </svg>
  );
}

function PrefillVsDecodeGemmSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Matrix multiplication shapes showing Prefill as compute-bound GEMM and Batch=1 Decode as HBM bandwidth-bound GEMV"
    >
      {/* Left: Prefill GEMM */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Phase 1: PREFILL (Prompt Processing = GEMM)
      </text>
      <text x="206" y="45" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All S prompt tokens processed in ONE parallel matrix multiply
      </text>

      {/* Matrix X [S x d] */}
      <rect x="34" y="62" width="72" height="72" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="70" y="94" textAnchor="middle" fontSize="10.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        X
      </text>
      <text x="70" y="110" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [S × d]
      </text>

      <text x="122" y="102" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">
        ×
      </text>

      {/* Matrix W [d x d] */}
      <rect x="138" y="62" width="88" height="72" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="182" y="94" textAnchor="middle" fontSize="10.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
        Weights W
      </text>
      <text x="182" y="110" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [d × d] (1 read!)
      </text>

      <text x="242" y="102" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">
        =
      </text>

      {/* Output Y [S x d] */}
      <rect x="258" y="62" width="72" height="72" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="294" y="94" textAnchor="middle" fontSize="10.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        Y
      </text>
      <text x="294" y="110" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [S × d]
      </text>

      {/* Summary Box */}
      <rect x="26" y="148" width="360" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="206" y="166" textAnchor="middle" fontSize="8.9" fontWeight="750" fill="var(--ok)">
        AI ≈ S FLOPs/Byte (e.g. 2,000+ ≫ 295 H100 Ridge Point)
      </text>
      <text x="206" y="183" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Weights loaded ONCE from HBM, reused across S tokens → <tspan fontWeight="700">Compute-Bound!</tspan>
      </text>

      {/* Right: Decode GEMV */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Phase 2: DECODE (B=1 Token Generation = GEMV)
      </text>
      <text x="614" y="45" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Must stream ALL weights from HBM just to compute 1 token!
      </text>

      {/* Thin Vector x [1 x d] */}
      <rect x="442" y="90" width="72" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="478" y="102" textAnchor="middle" fontSize="8.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">
        x [1 × d]
      </text>

      <text x="530" y="102" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">
        ×
      </text>

      {/* Huge Weight Matrix W [d x d] */}
      <rect x="546" y="62" width="88" height="72" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="590" y="94" textAnchor="middle" fontSize="10.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
        Weights W
      </text>
      <text x="590" y="110" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--danger)">
        ALL 2N Bytes!
      </text>

      <text x="650" y="102" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">
        =
      </text>

      {/* Thin Output Vector y [1 x d] */}
      <rect x="666" y="90" width="72" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="702" y="102" textAnchor="middle" fontSize="8.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">
        y [1 × d]
      </text>

      {/* Summary Box */}
      <rect x="434" y="148" width="360" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="614" y="166" textAnchor="middle" fontSize="8.9" fontWeight="750" fill="var(--danger)">
        AI = 2N FLOPs / 2N Bytes ≈ 1.0 FLOP/Byte (&lt;0.5% H100 Util!)
      </text>
      <text x="614" y="183" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Tensor Cores idle 99.6% of the time waiting on HBM3 → <tspan fontWeight="700">Bandwidth-Bound!</tspan>
      </text>
    </svg>
  );
}

function ServingTelemetryTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="LLM inference request timeline distinguishing TTFT (Queue plus Prefill), TPOT or ITL per output token during Decode, and end-to-end latency"
    >
      {/* Main Time Axis */}
      <line x1="28" y1="96" x2="792" y2="96" stroke="var(--border-strong)" strokeWidth="2.2" />
      <polygon points="790,91 800,96 790,101" fill="var(--border-strong)" />
      <text x="794" y="114" textAnchor="end" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Wall-clock Time (ms) →
      </text>

      {/* Segment 1: Queue Wait */}
      <rect x="36" y="66" width="76" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="74" y="85" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-secondary)">
        Queue
      </text>

      {/* Segment 2: Prefill */}
      <rect x="116" y="66" width="168" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="200" y="85" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--ok)">
        PREFILL (Compute-Bound)
      </text>

      {/* Token 1 Marker */}
      <line x1="286" y1="42" x2="286" y2="132" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="286" cy="96" r="5" fill="var(--accent)" />
      <text x="286" y="148" textAnchor="middle" fontSize="8.5" fontWeight="750" fill="var(--accent)">
        Token 1 emitted
      </text>

      {/* TTFT Bracket */}
      <line x1="36" y1="44" x2="284" y2="44" stroke="var(--ok)" strokeWidth="2" />
      <line x1="36" y1="39" x2="36" y2="49" stroke="var(--ok)" strokeWidth="2" />
      <line x1="284" y1="39" x2="284" y2="49" stroke="var(--ok)" strokeWidth="2" />
      <text x="160" y="34" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--ok)">
        TTFT (Time to First Token)
      </text>

      {/* Decode Tokens */}
      {[
        { x: 292, label: 'Tok 2' },
        { x: 374, label: 'Tok 3' },
        { x: 456, label: 'Tok 4' },
        { x: 538, label: 'Tok 5' },
        { x: 620, label: '… EOS' },
      ].map((tok, i) => (
        <g key={tok.label}>
          <rect
            x={tok.x}
            y="66"
            width="76"
            height="30"
            rx="5"
            fill={i === 4 ? 'var(--purple-soft)' : 'var(--warn-soft)'}
            stroke={i === 4 ? 'var(--purple)' : 'var(--warn)'}
            strokeWidth="1.4"
          />
          <text
            x={tok.x + 38}
            y="85"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={i === 4 ? 'var(--purple)' : 'var(--warn)'}
          >
            {tok.label}
          </text>
        </g>
      ))}

      {/* ITL / TPOT Bracket */}
      <line x1="374" y1="44" x2="450" y2="44" stroke="var(--warn)" strokeWidth="2" />
      <line x1="374" y1="39" x2="374" y2="49" stroke="var(--warn)" strokeWidth="2" />
      <line x1="450" y1="39" x2="450" y2="49" stroke="var(--warn)" strokeWidth="2" />
      <text x="412" y="34" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--warn)">
        ITL / TPOT
      </text>

      {/* Total E2E Bracket */}
      <line x1="36" y1="168" x2="696" y2="168" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="36" y1="163" x2="36" y2="173" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="696" y1="163" x2="696" y2="173" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="366" y="186" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        E2E Latency = TTFT + (Output_Tokens − 1) × TPOT
      </text>

      {/* Throughput box */}
      <rect x="706" y="56" width="96" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="754" y="75" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--accent)">
        Throughput
      </text>
      <text x="754" y="90" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        B / TPOT
      </text>
      <text x="754" y="102" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        (all users/GPU)
      </text>
    </svg>
  );
}

function DualScalingCliffSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Dual scaling cliff showing short-context decode dominated by weight reads versus long-context decode dominated by KV-cache reads and causal bridge to Chapters 5 through 9"
    >
      {/* Top Row: Two Scaling Cliffs */}
      <rect x="12" y="10" width="388" height="108" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="206" y="29" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        Cliff 1: Short Context (S ≤ 4K) → Weight-Bandwidth Bound
      </text>
      <text x="206" y="47" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Streaming 2N bytes of weights dominates HBM reads (~90%+ of traffic).
      </text>
      <text x="206" y="65" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Fix: Batch users (B↑) to amortize weights + Quantize weights (Ch 6)
      </text>
      <rect x="34" y="76" width="344" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <rect x="38" y="80" width="302" height="18" rx="3" fill="var(--accent)" />
      <rect x="342" y="80" width="32" height="18" rx="3" fill="var(--warn)" />
      <text x="188" y="93" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#ffffff">
        Model Weights (~90% HBM reads)
      </text>

      <rect x="420" y="10" width="388" height="108" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="614" y="29" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--danger)">
        Cliff 2: Long Context (S = 128K) → KV-Cache Bound!
      </text>
      <text x="614" y="47" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Reading per-user KV-caches overtakes weights AND exhausts HBM RAM!
      </text>
      <text x="614" y="65" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Asymptotic AI caps at GQA ratio g = n_q / n_kv (batching can&apos;t fix!)
      </text>
      <rect x="442" y="76" width="344" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <rect x="446" y="80" width="96" height="18" rx="3" fill="var(--accent)" />
      <rect x="544" y="80" width="238" height="18" rx="3" fill="var(--danger)" />
      <text x="494" y="93" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#ffffff">
        Weights (28%)
      </text>
      <text x="663" y="93" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#ffffff">
        KV-Cache HBM Reads (72%+)
      </text>

      {/* Bottom Row: Direct Causal Roadmap to Chapters 5-9 */}
      <text x="410" y="138" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--text)">
        Every Bottleneck Proven in Chapter 4 Directly Motivates the Rest of the AI Systems Stack:
      </text>
      {[
        { x: 12, ch: 'Chapter 5', title: 'FlashAttention', l1: 'Avoids S×S HBM writes', l2: 'in Prefill via SRAM tiling', col: 'var(--teal)', bg: 'var(--teal-soft)' },
        { x: 215, ch: 'Chapter 6', title: 'FP8 / INT4 Quant', l1: 'Cuts weight & KV HBM', l2: 'bytes 2×–4× directly', col: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 418, ch: 'Chapter 9', title: 'DeepSeek MLA', l1: 'Low-rank KV compression', l2: 'cuts KV RAM by >90%', col: 'var(--purple)', bg: 'var(--purple-soft)' },
        { x: 621, ch: 'Chapter 10', title: 'PagedAttention', l1: 'Virtual KV blocks +', l2: 'Disaggregated Prefill/Decode', col: 'var(--ok)', bg: 'var(--ok-soft)' },
      ].map((card) => (
        <g key={card.ch}>
          <rect x={card.x} y="148" width="187" height="58" rx="7" fill={card.bg} stroke={card.col} strokeWidth="1.4" />
          <text x={card.x + 93} y="165" textAnchor="middle" fontSize="8.2" fontWeight="750" fontFamily="var(--font-mono)" fill={card.col}>
            {card.ch} · {card.title}
          </text>
          <text x={card.x + 93} y="182" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
            {card.l1}
          </text>
          <text x={card.x + 93} y="195" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
            {card.l2}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const prefillDecodeAndKvCacheTopic: Topic = {
  id: 'prefill-decode-kv-cache',
  number: '4.2',
  title: 'Prefill vs. Decode & KV-Cache Memory Physics',
  summary:
    'Why autoregressive decoding requires KV-caching, the exact KV-cache memory formula on Llama-3 70B, why Prefill is Compute-Bound while Decode is HBM Bandwidth-Bound (<0.5% GPU util at B=1), interactive H100 Roofline calculator, and the Dual Scaling Cliff.',
  status: 'ready',
  sections: [
    {
      id: 'kv-cache-and-regimes',
      number: '4.2.1',
      title: 'KV-Cache Mechanics & The Two Inference Hardware Regimes',
      depth: 'mechanism',
      summary:
        'Derive why caching past K/V tensors drops autoregressive generation from O(S³) to O(S²), compute exact multi-gigabyte KV-cache footprints, and prove via the Roofline model why Prefill and Decode behave like two completely different workloads.',
      prerequisites: [
        'Topic 4.1: Causal Masking, Multi-Head Attention, GQA (n_kv), BF16 (2 bytes)',
      ],
      terms: [
        'Autoregressive Decoding',
        'KV-Cache',
        'High-Bandwidth Memory (HBM)',
        'Roofline Model',
        'Arithmetic Intensity (FLOPs/Byte)',
        'Ridge Point',
        'Prefill Phase (GEMM)',
        'Decode Phase (GEMV)',
      ],
      slides: [
        {
          id: 'autoregressive-without-vs-with-kv',
          title: 'Autoregressive Generation: Naive O(S³) vs. KV-Cache O(S²)',
          subtitle: 'Caching immutable past Keys and Values trades massive redundant compute for HBM memory capacity',
          tag: 'Core Mechanism',
          fragments: 2,
          takeaway:
            'Because causal masking makes past K and V vectors immutable, caching them in GPU HBM reduces each generated token from O(t²) recomputation to O(t) attention — dropping total FLOPs from O(S³) to O(S²).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <NaiveVsKvCacheSvg />
              </Fragment>

              <Fragment index={2}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="lab-grid-2">
                    <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                        Why Inference Cannot Parallelize Like Training
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        During training, all <code className="mono">S</code> ground-truth tokens are already known. During generation (<strong>autoregressive decoding</strong>), token <code className="mono">t+1</code> cannot even begin until we sample token <code className="mono">t</code> from the output probability distribution!
                      </div>
                    </div>
                    <div className="panel-box" style={{ padding: '0.62rem 0.85rem', borderColor: 'var(--purple-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                        The Fundamental Systems Bargain
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        We store the <strong>KV-Cache</strong> in off-chip GPU DRAM — <strong>HBM (High-Bandwidth Memory)</strong>, e.g. 80 GiB @ 3.35 TB/s on an NVIDIA H100. We never cache <code className="mono">Q</code> (past queries are never needed again!), only <code className="mono">K</code> and <code className="mono">V</code> across all <code className="mono">L</code> layers.
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.46rem 0.82rem', background: 'var(--bg-subtle)' }}>
                    <div className="panel-box-title" style={{ fontSize: '0.72rem', color: 'var(--teal)', marginBottom: '0.2rem' }}>
                      Quick Hardware Primer: On-Chip SRAM vs. Off-Chip HBM (H100 SXM5)
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44, display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.25rem' }}>
                      <span><strong style={{ color: 'var(--teal)' }}>On-chip SRAM:</strong> tiny (~33 MB), ultra-fast (~33 TB/s) scratchpad right inside the GPU die.</span>
                      <span><strong style={{ color: 'var(--purple)' }}>Off-chip HBM3:</strong> large (~80 GB / 80 GiB), ~10× slower (3.35 TB/s) memory stack holding weights &amp; KV-cache.</span>
                      <span style={{ color: 'var(--text-muted)' }}>Full SRAM-tiling mechanics → <strong>Chapter 5 (FlashAttention)</strong>.</span>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle but critical distinction between training and serving: during training we
                feed the entire sequence <code className="mono">[x₁, ..., x_S]</code> at once using a
                causal mask. During inference, we only know the user’s prompt at first; every generated
                output token must be sampled sequentially one at a time, fed back into the model, and used
                to sample the next token until an <code className="mono">&lt;EOS&gt;</code> (end-of-sequence)
                token appears.
              </p>
              <p>
                Without caching, generating token <MathFormula tex="t" /> would re-run the entire
                Transformer over all <MathFormula tex="t" /> tokens, burning{' '}
                <MathFormula tex="O(t^2)" /> attention FLOPs and <MathFormula tex="O(t)" /> linear
                projection FLOPs on every step — summing to{' '}
                <MathFormula tex="\sum_{t=1}^{S} O(t^2) = O(S^3)" /> FLOPs! Because the causal mask
                ensures token <MathFormula tex="j < t" /> never attends to token <MathFormula tex="t" />,
                its hidden representations and projected <MathFormula tex="k_j, v_j" /> vectors at every
                layer are mathematically invariant across future steps. Storing them in an append-only{' '}
                <strong>KV-Cache</strong> eliminates all redundant projections and cuts attention at step{' '}
                <MathFormula tex="t" /> to a single vector-matrix product <MathFormula tex="q_t K_{1:t}^T" />.
              </p>
              <Callout kind="invariant" title="Never Cache Queries (Q) — Only K and V">
                At decode step <MathFormula tex="t" />, we only need the output vector for the{' '}
                <em>newest</em> position <MathFormula tex="t" /> to predict token{' '}
                <MathFormula tex="t+1" />. Past queries <MathFormula tex="q_1, \dots, q_{t-1}" /> are
                discarded immediately after they produce their layer outputs — saving ⅓ of potential cache
                memory automatically.
              </Callout>
            </>
          ),
          terms: ['Autoregressive Decoding', 'KV-Cache', 'High-Bandwidth Memory (HBM)'],
          references: [
            {
              label: 'Efficiently Scaling Transformer Inference',
              authors: 'Pope, Douglas, Chowdhery, Devlin, Bradbury, Heek, Xiao, Agrawal, Dean',
              venue: 'MLSys',
              year: 2023,
              note: 'Formalizes KV-cache memory/bandwidth trade-offs across large Transformer serving.',
            },
          ],
        },
        {
          id: 'kv-cache-memory-derivation',
          title: 'Exact KV-Cache Memory Formula: Worked Llama-3 70B Calculation',
          subtitle: 'Every factor accounted for — proving how ONE 128K prompt burns 40 GiB of HBM (or 320 GiB without GQA!)',
          tag: 'Memory Math',
          fragments: 2,
          takeaway:
            'KV_bytes = 2 · L · n_kv · d_h · S · B · bytes — scaling linearly with sequence length S and batch size B until KV-cache eclipses model weights.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="Exact KV-Cache HBM Footprint (BF16 = 2 Bytes)"
                  steps={[
                    {
                      label: 'One Token, One Transformer Layer (Both K and V Tensors)',
                      tex: '\\text{KV}_{\\text{layer, tok}} = \\underbrace{2}_{\\text{K and V}} \\cdot n_{\\text{kv}} \\cdot d_h \\cdot \\text{bytes}',
                      note: 'Each token appends one Key vector and one Value vector of width d_h for each of the n_kv KV heads.',
                    },
                    {
                      label: 'Full Model Across L Layers, Sequence Length S, and Batch Size B',
                      tex: '\\text{KV}_{\\text{total}} = 2 \\cdot L \\cdot n_{\\text{kv}} \\cdot d_h \\cdot S \\cdot B \\cdot \\text{bytes}',
                      note: 'Unlike model weights (fixed size), KV-cache grows dynamically with EVERY user (B) and EVERY token (S)!',
                    },
                    {
                      label: 'Worked Example — Llama-3 70B (GQA 8:1, BF16, B=1, S=128K = 131,072)',
                      tex: '2 \\times 80 \\times 8 \\times 128 \\times 131{,}072 \\times 2\\text{ B} = 42.95\\text{ GB} = \\mathbf{40.0\\text{ GiB}}',
                      note: '320 KiB per token × 131,072 tokens = 40.0 GiB for ONE single user! (Half an 80 GiB H100 just for 1 prompt!)',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div className="panel-box" style={{ padding: '0.46rem 0.78rem', background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ fontSize: '0.72rem', color: 'var(--ok)', marginBottom: '0.18rem' }}>
                      Hand-Traceable 1-Token Breakdown: 2 (K+V) × n_layers × n_kv_heads × d_head × bytes_per_elem
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text)', lineHeight: 1.5 }}>
                      Llama-3 8B (BF16): 2 × 32 × 8 × 128 × 2 B = <strong>131,072 B</strong> = <strong>128 KiB/token</strong> → at 128K (131,072 tok): <strong>16.0 GiB/request</strong> (17.2 GB)
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.5rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.28rem', color: 'var(--accent)' }}>
                      Llama-3 Family Block &amp; KV-Cache Comparison (BF16 = 2 B · 1 GiB = 2³⁰ B vs. 1 GB = 10⁹ B)
                    </div>
                    <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
                      <thead>
                        <tr>
                          <th>Model</th>
                          <th><MathFormula tex="L" /> · <MathFormula tex="d_{\text{model}}" /></th>
                          <th><MathFormula tex="n_q" /> / <MathFormula tex="n_{\text{kv}}" /> (<MathFormula tex="d_h" />)</th>
                          <th>KV / Token</th>
                          <th>128K KV (B=1)</th>
                        </tr>
                      </thead>
                      <tbody className="mono">
                        <tr>
                          <td><strong>Llama-3 8B</strong></td>
                          <td>32 · 4,096</td>
                          <td>32 / 8 (128 · 4:1 GQA)</td>
                          <td>128 KiB/tok</td>
                          <td>16.0 GiB (17.2 GB)</td>
                        </tr>
                        <tr className="state-trace-row changed">
                          <td><strong>Llama-3 70B</strong></td>
                          <td>80 · 8,192</td>
                          <td>64 / 8 (128 · 8:1 GQA)</td>
                          <td>320 KiB/tok</td>
                          <td><strong>40.0 GiB</strong> (42.9 GB)</td>
                        </tr>
                        <tr>
                          <td><strong>Llama-3.1 405B</strong></td>
                          <td>126 · 16,384</td>
                          <td>128 / 8 (128 · 16:1 GQA)</td>
                          <td>504 KiB/tok</td>
                          <td>63.0 GiB (67.6 GB)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.8rem', padding: '0.48rem 0.85rem' }}>
                    <span>
                      <strong>Counterfactual Without GQA (MHA, n_kv = 64):</strong> That exact same single Llama-3 70B 128K request would consume <strong className="mono">320.0 GiB</strong> — requiring <strong>4 entire 80 GiB H100 GPUs</strong> just to hold ONE user’s KV-cache before even loading the 131.5 GiB weights!
                    </span>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Memorize this formula — every Staff/Principal ML systems engineer uses it weekly for cluster
                capacity planning:
                <MathFormula tex="\text{KV}_{\text{bytes}} = 2 \cdot L \cdot n_{\text{kv}} \cdot d_h \cdot S \cdot B \cdot \text{bytes}" display />
              </p>
              <p>
                Let’s check the exact bytes per token across the Llama-3 family in BF16 (<code className="mono">bytes = 2</code>), noting that HBM capacity uses binary GiB (<code className="mono">1 GiB = 2³⁰ B = 1.074 GB</code>):
              </p>
              <ul>
                <li>
                  <strong>Llama-3 8B</strong> (<code className="mono">L=32, n_kv=8, d_h=128</code>, native 4:1 GQA):{' '}
                  <code className="mono">2 × 32 × 8 × 128 × 2 = 131,072 B = 128 KiB/tok</code> →{' '}
                  <code className="mono">16.0 GiB</code> (17.18 GB) at 128K!
                </li>
                <li>
                  <strong>Llama-3 70B</strong> (<code className="mono">L=80, n_kv=8, d_h=128</code>, native 8:1 GQA):{' '}
                  <code className="mono">2 × 80 × 8 × 128 × 2 = 327,680 B = 320 KiB/tok</code> →{' '}
                  <code className="mono">40.0 GiB</code> (42.95 GB) at 128K!
                </li>
                <li>
                  <strong>Llama-3.1 405B</strong> (<code className="mono">L=126, n_kv=8, d_h=128</code>, native 16:1 GQA):{' '}
                  <code className="mono">2 × 126 × 8 × 128 × 2 = 516,096 B = 504 KiB/tok</code> →{' '}
                  <code className="mono">63.0 GiB</code> (67.65 GB) at 128K!
                </li>
              </ul>
              <Callout kind="pitfall" title="Static Pre-Allocation Fragmentation (Why Ch 10 Exists)">
                In naive serving engines prior to 2023, each request pre-allocated a contiguous buffer for{' '}
                <code className="mono">max_seq_len</code> (e.g., 128K tokens = 40 GiB) up front — even if
                the user only asked a 500-token question! That wasted 60%–80% of GPU HBM in internal
                fragmentation, directly motivating <strong>vLLM PagedAttention</strong> (Chapter 10).
              </Callout>
            </>
          ),
          terms: ['KV-Cache Memory Formula', 'Bytes per Token', 'HBM Capacity Limit'],
          references: [
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'Dubey et al. (Meta AI)',
              venue: 'arXiv:2407.21783',
              year: 2024,
              note: 'Publishes exact L, n_q, n_kv, and d_h dimensions for Llama-3 8B, 70B, and 405B.',
            },
          ],
        },
        {
          id: 'prefill-vs-decode-regimes',
          title: 'Two Completely Different Hardware Regimes: Prefill vs. Decode',
          subtitle: 'Roofline Model physics — why Prefill saturates Tensor Cores while B=1 Decode leaves 99.6% of the GPU idle',
          tag: 'Roofline Physics',
          fragments: 3,
          takeaway:
            'Prefill runs parallel GEMMs (AI ≫ 295 FLOPs/B, Compute-Bound), whereas B=1 Decode runs GEMVs reading all 2N weight bytes for 2N FLOPs (AI ≈ 1 FLOP/B, 100% HBM Bandwidth-Bound).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.58rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Roofline Model (Williams et al., 2009):</strong> Every kernel’s speed is capped by <code className="mono">min(P_peak, I · BW_HBM)</code>, separated by the hardware <strong>Ridge Point</strong>:
                    </div>
                    <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 750, color: 'var(--purple)' }}>
                      I_ridge = P_peak / BW_HBM &nbsp;(H100 BF16: 989 / 3.35 ≈ 295 F/B)
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.2rem', fontSize: '0.75rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border)', paddingTop: '0.32rem' }}>
                    <span><code className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>P_peak</code> = peak GPU matrix FLOP/s (compute ceiling; H100 BF16: <strong>989 TFLOPS</strong>)</span>
                    <span><code className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>BW_HBM</code> = HBM memory bus bandwidth in TB/s (memory ceiling; H100: <strong>3.35 TB/s</strong>)</span>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <PrefillVsDecodeGemmSvg />
              </Fragment>

              <Fragment index={3}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.8rem', padding: '0.5rem 0.8rem' }}>
                  <span>
                    <strong>Arithmetic Intensity (I = FLOPs / Bytes):</strong> If <code className="mono">I &lt; I_ridge</code> (295 on H100 BF16), the kernel is <strong>HBM Bandwidth-Bound</strong> (faster Tensor Cores give 0% speedup!). If <code className="mono">I ≥ I_ridge</code>, it is <strong>Compute-Bound</strong>!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The <strong>Roofline Model</strong> (Williams, Waterman &amp; Patterson, CACM 2009) plots
                attainable hardware performance (<MathFormula tex="\text{FLOP/s}" />) against a kernel’s{' '}
                <strong>Arithmetic Intensity</strong> (<MathFormula tex="I = \text{FLOPs} / \text{Bytes transferred from HBM}" />):
                <MathFormula tex="\text{Attainable FLOP/s} = \min\!\big(P_{\text{peak}},\; I \times BW_{\text{HBM}}\big), \qquad I_{\text{ridge}} = \frac{P_{\text{peak}}}{BW_{\text{HBM}}}" display />
                The symbolic law <MathFormula tex="I_{\text{ridge}} = P_{\text{peak}} / BW_{\text{HBM}}" /> holds for every accelerator; for the specific <strong>NVIDIA H100 SXM5 BF16</strong> instance (<code className="mono">P_peak = 989 TFLOPS</code>{' '}
                dense BF16, <code className="mono">BW_HBM = 3.35 TB/s</code>),{' '}
                <MathFormula tex="I_{\text{ridge}} = 989 / 3.35 \approx 295.2" /> FLOPs/byte! (Switching to FP8 doubles <MathFormula tex="P_{\text{peak}}" /> to 1,979 TFLOPS and pushes H100’s ridge point to ~591 FLOPs/byte.)
              </p>
              <p>
                Now compare the two phases of LLM inference on a single request (<code className="mono">B = 1</code>):
              </p>
              <ul>
                <li>
                  <strong>Prefill (processing an <MathFormula tex="S" />-token prompt):</strong> Every
                  linear layer multiplies an <MathFormula tex="[S \times d]" /> activation matrix by a{' '}
                  <MathFormula tex="[d \times d]" /> weight matrix (<code className="mono">GEMM</code>). We
                  read the BF16 weights (<MathFormula tex="2N" /> bytes) <strong>once</strong> and reuse
                  them across all <MathFormula tex="S" /> tokens (<MathFormula tex="2NS" /> FLOPs) →{' '}
                  <MathFormula tex="I_{\text{prefill}} \approx S" /> (e.g., <code className="mono">2,000+</code>{' '}
                  FLOPs/Byte ≫ 295). Tensor Cores run near peak!
                </li>
                <li>
                  <strong>Decode (generating 1 new token):</strong> Every linear layer multiplies a{' '}
                  <MathFormula tex="[1 \times d]" /> vector by a <MathFormula tex="[d \times d]" /> weight
                  matrix (<code className="mono">GEMV</code>). We must stream ALL <MathFormula tex="2N" />{' '}
                  bytes of BF16 weights across HBM3 just to perform <MathFormula tex="2N" /> FLOPs (1
                  multiply + 1 add per weight) →{' '}
                  <MathFormula tex="I_{\text{decode}} \approx \frac{2N}{2N} = 1.0\text{ FLOP/Byte}" />!
                  At 1 FLOP/Byte, an H100 executes only <code className="mono">3.35 TFLOPS</code> out of{' '}
                  <code className="mono">989 TFLOPS</code> — <strong>0.34% compute utilization!</strong>
                </li>
              </ul>
              <Callout kind="production" title="Instant Decode Speed Upper Bound (Back-of-the-Envelope)">
                At <code className="mono">B = 1</code> and short context, maximum possible decode speed is
                simply <MathFormula tex="\text{tok/s} \le \frac{BW_{\text{HBM}}}{\text{Model Weight Bytes}}" />.
                For Llama-3 8B in BF16 (16.1 GB / 15.0 GiB) on 1× H100 (3.35 TB/s):{' '}
                <code className="mono">3,350 / 16.1 ≈ 208 tok/s</code> theoretical ceiling (~150–170 tok/s
                in practice). Quantizing weights to INT4 (Chapter 6) cuts weight bytes 4× to ~4.5 GB —
                instantly quadrupling single-user decode speed!
              </Callout>
            </>
          ),
          terms: ['Roofline Model', 'Arithmetic Intensity (FLOPs/Byte)', 'Ridge Point', 'Prefill Phase (GEMM)', 'Decode Phase (GEMV)'],
          references: [
            {
              label: 'Roofline: An Insightful Visual Performance Model for Multicore Architectures',
              authors: 'Williams, Waterman, Patterson',
              venue: 'Communications of the ACM (CACM)',
              year: 2009,
              note: 'Establishes the Roofline compute-vs-bandwidth ceiling and operational intensity framework.',
            },
          ],
        },
        {
          id: 'batching-up-the-roofline',
          title: 'Batching to Climb the Roofline (And Where KV-Cache Takes Over)',
          subtitle: 'Amortizing weight loads across B concurrent users turns GEMV back into GEMM — until per-user KV reads dominate',
          tag: 'Throughput Scaling',
          fragments: 3,
          takeaway:
            'Batching B concurrent decode requests reuses one HBM weight pass across B tokens (turning GEMV into GEMM), multiplying throughput — until unshared KV-cache bandwidth caps intensity at g = n_q / n_kv.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <Fragment index={1}>
                <MetricChart
                  title="Llama-3 8B (Native 4:1 GQA, n_kv=8, S=2K, H100 BF16) — Decode Arithmetic Intensity vs. B"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Decode B = 1 (GEMV)',
                      sublabel: '0.33% GPU compute util (weights: 98% of HBM)',
                      value: 0.98,
                      displayValue: '0.98 F/B',
                      tone: 'danger',
                    },
                    {
                      label: 'Decode B = 8',
                      sublabel: '2.4% GPU compute util (weights: 88% · KV: 12%)',
                      value: 7.07,
                      displayValue: '7.07 F/B',
                      tone: 'warn',
                    },
                    {
                      label: 'Decode B = 64',
                      sublabel: '10.5% GPU compute util (weights: 48% · KV: 52%)',
                      value: 31.0,
                      displayValue: '31.0 F/B',
                      tone: 'accent',
                    },
                    {
                      label: 'Decode B = 256',
                      sublabel: '16.5% util — KV-cache (81%) dominates weights!',
                      value: 48.6,
                      displayValue: '48.6 F/B',
                      tone: 'purple',
                    },
                    {
                      label: 'H100 BF16 Ridge Point',
                      sublabel: 'I_ridge = P_peak / BW_HBM (989 ÷ 3.35)',
                      value: 295,
                      displayValue: '295 F/B',
                      tone: 'teal',
                    },
                    {
                      label: 'Prefill B = 1, S = 2K',
                      sublabel: '100% Compute-Bound Plateau (989 TFLOPS)',
                      value: 2082,
                      displayValue: '2,082 F/B',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Notice B=256 reaches only 48.6 FLOPs/B (7.50B GEMM params; 8.03B total weights = 15.0 GiB / 16.1 GB). Each user has an unshared KV-cache: at B=256, KV reads (64.0 GiB / 68.7 GB) exceed 4× the weight reads!"
                />
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Batching Feels &ldquo;Free&rdquo; at Low B (Until KV Takes Over)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Moving <code className="mono">B = 1 → 8</code> adds ~13% HBM bytes (2.0 GiB KV vs. 15.0 GiB weights), multiplying throughput ~7×. Beyond that, each user’s unique KV-cache scales as <code className="mono">O(B · S)</code>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Asymptotic GQA Intensity Limit (SB ≫ N)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      When KV reads dwarf weights, <code className="mono">S</code> and <code className="mono">B</code> cancel completely:{' '}
                      <code className="mono">lim I_attn = n_q / n_kv = g</code> (e.g. <code className="mono">4</code> on 8B, <code className="mono">8</code> on 70B — batching alone cannot break it!).
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <div className="panel-box" style={{ padding: '0.5rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.3rem', color: 'var(--purple)' }}>
                    2024–2026 GPU Roofline Reference Matrix (I_ridge = P_peak / BW_HBM)
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.74rem' }}>
                    <thead>
                      <tr>
                        <th>Accelerator</th>
                        <th>HBM Capacity &amp; BW</th>
                        <th>Dense BF16 / FP8 P_peak</th>
                        <th>BF16 Ridge (F/B)</th>
                        <th>FP8 Ridge (F/B)</th>
                      </tr>
                    </thead>
                    <tbody className="mono">
                      <tr>
                        <td>A100 SXM4</td>
                        <td>80 GiB · 2.04 TB/s</td>
                        <td>312 / — TFLOPS</td>
                        <td>153</td>
                        <td>— (no FP8)</td>
                      </tr>
                      <tr className="state-trace-row changed">
                        <td><strong>H100 SXM5</strong></td>
                        <td>80 GiB · 3.35 TB/s</td>
                        <td>989 / 1,979 TFLOPS</td>
                        <td><strong>295</strong></td>
                        <td><strong>591</strong></td>
                      </tr>
                      <tr>
                        <td>H200 SXM</td>
                        <td>141 GiB · 4.80 TB/s</td>
                        <td>989 / 1,979 TFLOPS</td>
                        <td>206</td>
                        <td>412</td>
                      </tr>
                      <tr>
                        <td>B200 SXM</td>
                        <td>180+ GiB · ~8.0 TB/s</td>
                        <td>~2,250 / ~4,500 TFLOPS</td>
                        <td>~281</td>
                        <td>~563</td>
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
                Look at the decode arithmetic intensity equation as batch size <MathFormula tex="B" />{' '}
                grows:
                <MathFormula tex="I_{\text{decode}}(B, S) = \frac{2 N B + 4 L d_{\text{model}} S B}{2 N + 4 L n_{\text{kv}} d_h S B}" display />
                When <MathFormula tex="B" /> is small and <MathFormula tex="S" /> is short,{' '}
                <MathFormula tex="2N" /> dominates the denominator, so{' '}
                <MathFormula tex="I_{\text{decode}} \approx B" /> — doubling batch size nearly doubles
                GPU efficiency at almost zero extra latency!
              </p>
              <p>
                <strong>The Asymptotic Ceiling:</strong> As <MathFormula tex="B \cdot S" /> becomes large
                enough that KV-cache bytes dwarf model weights, the <MathFormula tex="2N" /> terms drop out
                and <MathFormula tex="B" /> and <MathFormula tex="S" /> cancel completely:
                <MathFormula tex="\lim_{S B \gg N} I_{\text{decode}} = \frac{4 L (n_q d_h) S B}{4 L n_{\text{kv}} d_h S B} = \frac{n_q}{n_{\text{kv}}} = g" display />
                That is a profound architectural invariant: in the long-context / high-batch limit,
                attention arithmetic intensity is capped strictly by the <strong>GQA group ratio</strong>{' '}
                <MathFormula tex="g" /> (<code className="mono">1</code> for MHA, <code className="mono">8</code>{' '}
                for 8:1 GQA, <code className="mono">n_q</code> for MQA)! Even an infinite batch size can
                NEVER push long-context MHA attention past <code className="mono">1 FLOP/Byte</code>!
              </p>
              <Callout kind="invariant" title="Why GQA Accelerates Decode Even When Weights Fit Easily">
                Many engineers think GQA only saves HBM capacity. The asymptotic formula above proves GQA
                also multiplies long-context decode <strong>bandwidth efficiency</strong> by{' '}
                <MathFormula tex="g\times" /> because each K/V byte fetched from HBM serves{' '}
                <MathFormula tex="g" /> query heads inside SRAM before being discarded!
              </Callout>
            </>
          ),
          terms: ['Decode Batching', 'Weight Amortization', 'GQA Asymptotic Intensity'],
          references: [
            {
              label: 'Efficiently Scaling Transformer Inference',
              authors: 'Pope et al. (Google)',
              venue: 'MLSys',
              year: 2023,
              note: 'Analyzes batch-size scaling vs. KV-cache HBM limits in LLM serving.',
            },
          ],
        },
        {
          id: 'check-prefill-decode-physics',
          title: 'Retrieval Check: Upgrading Silicon for an LLM Serving Cluster',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check 4.2.1',
          takeaway:
            'Doubling Tensor Core TFLOPS speeds up Compute-Bound Prefill ~2×, but leaves HBM Bandwidth-Bound B=1 Decode virtually unchanged until HBM bandwidth increases.',
          visual: (
            <CheckQuestion
              scenario="You serve Llama-3 70B (BF16, ~141 GB weights) across 2× H100 GPUs (combined 1,978 TFLOPS BF16, 6.7 TB/s HBM3) at Batch Size B = 1 and S = 1K. A hardware vendor offers a next-gen drop-in GPU with 2× higher Tensor Core TFLOPS (3,956 TFLOPS) but the EXACT SAME HBM3 bandwidth (6.7 TB/s)."
              prompt="What happens to Prefill latency (prompt processing) vs. Decode latency (streaming tokens/sec) at B = 1?"
              options={[
                {
                  id: 'a',
                  label: 'Both Prefill and Decode speed up ~2× because both run Transformer matrix multiplications',
                  detail: 'Double TFLOPS cuts every GEMM and GEMV latency in half.',
                },
                {
                  id: 'b',
                  label: 'Prefill speeds up ~2×, while B=1 Decode latency barely changes (~0% speedup)',
                  detail: 'Prefill is compute-bound (AI ≫ 295); B=1 Decode sits at ~1 FLOP/B and is 100% HBM bandwidth-bound.',
                },
                {
                  id: 'c',
                  label: 'Decode speeds up ~2× while Prefill stays unchanged because Prefill writes the KV-cache',
                  detail: 'Writing 1K tokens of KV-cache saturates HBM bandwidth during Prefill.',
                },
                {
                  id: 'd',
                  label: 'Neither speeds up because 70B models are always bottlenecked by PCIe host-to-GPU transfers',
                  detail: 'Weights are streamed over PCIe on every token generation step.',
                },
              ]}
              correctId="b"
              explanation="At B=1, Prefill multiplies [1024 × d] activations by weights (AI ≫ 295 FLOPs/B, squarely on the Compute-Bound plateau), so 2× TFLOPS cuts Prefill time roughly in half! Decode, however, multiplies a [1 × d] vector by 141 GB of weights (AI ≈ 1 FLOP/B). Streaming 141 GB at 6.7 TB/s takes ~21 ms/token (~47 tok/s max) regardless of how fast the Tensor Cores are — doubling TFLOPS without raising HBM bandwidth gives ~0% speedup on low-batch decode!"
            />
          ),
          notes: (
            <>
              <p>
                This exact Roofline split explains why doubling compute alone does nothing for low-batch
                chat latency: on this 2× H100 pair, <strong>Prefill</strong> sits far right of the ridge
                point (compute-bound <code className="mono">GEMM</code>), so 2× higher{' '}
                <code className="mono">P_peak</code> cuts prompt latency nearly in half.{' '}
                <strong>B = 1 Decode</strong>, however, sits at <code className="mono">I ≈ 1 FLOP/Byte</code>{' '}
                and must read all <code className="mono">141 GB</code> of weights across{' '}
                <code className="mono">6.7 TB/s</code> HBM3 — taking{' '}
                <code className="mono">141 / 6,700 ≈ 21 ms/tok (~47 tok/s)</code> regardless of how fast
                the Tensor Cores run. In fact, doubling TFLOPS at constant HBM bandwidth doubles the ridge
                point from <code className="mono">295 → 590 FLOPs/B</code>, making decode even more
                bandwidth-starved!
              </p>
              <p>
                Why the distractors fail: <strong>(A)</strong> misses the bandwidth ceiling completely;{' '}
                <strong>(C)</strong> reverses the physics (Prefill writing 1K tokens of KV-cache takes
                only 320 MB, &lt;0.05 ms on HBM3); and <strong>(D)</strong> is false because model weights
                live permanently inside GPU HBM, never streamed over PCIe per token. This is why NVIDIA’s
                H200 upgraded HBM3 (3.35 TB/s, 80 GB) to HBM3e (4.8 TB/s, 141 GB) on the <em>exact same</em>{' '}
                Hopper compute die, immediately boosting decode throughput ~1.4×–1.9×!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'roofline-telemetry-scaling-cliff',
      number: '4.2.2',
      title: 'Interactive Roofline Lab, Serving Telemetry & The Dual Scaling Cliff',
      depth: 'internals',
      summary:
        'Explore the exact NVIDIA H100 KV-cache and Roofline calculator interactively, connect hardware regimes to production serving SLOs (TTFT, TPOT/ITL, Throughput), and map the Dual Scaling Cliff directly to Chapters 5–9.',
      prerequisites: [
        'Section 4.2.1: KV-Cache Formula, Roofline Model, Prefill GEMM vs. Decode GEMV',
      ],
      terms: [
        'TTFT (Time to First Token)',
        'TPOT (Time Per Output Token)',
        'ITL (Inter-Token Latency)',
        'Serving Throughput',
        'Latency–Throughput Pareto Frontier',
        'Dual Scaling Cliff',
      ],
      slides: [
        {
          id: 'kv-cache-roofline-lab',
          title: 'Interactive Lab: H100 KV-Cache & Prefill-vs-Decode Roofline',
          subtitle: 'Dial Model, Attention (MHA / GQA / MQA), Sequence Length S, and Batch Size B to watch OOMs and Roofline regimes live',
          tag: 'Interactive Lab',
          takeaway:
            'Run the 4 presets to witness: (1) <0.5% GPU utilization at B=1 Decode, (2) 128K MHA OOMing an 80 GiB H100 vs. GQA 8× relief, (3) B=256 climbing the Roofline, and (4) the 128K KV bandwidth wall.',
          visual: <KvCacheRooflineLab />,
          notes: (
            <>
              <p>
                Use the four quick-jump presets (or toggle individual selectors) to verify the exact
                hardware physics from Section 4.2.1:
              </p>
              <ol>
                <li>
                  <strong>B=1 Starved Decode (Llama-3 8B, Native GQA 4:1, 2K, B=1):</strong> Decode sits at{' '}
                  <code className="mono">0.98 FLOPs/Byte</code> — just{' '}
                  <code className="mono">0.33%</code> of H100 Tensor Core compute — while Prefill sits
                  comfortably on the <code className="mono">989 TFLOPS</code> plateau.
                </li>
                <li>
                  <strong>128K MHA OOM (Llama-3 8B, MHA, 128K, B=1):</strong> Full MHA consumes{' '}
                  <code className="mono">64.0 GiB</code> of KV-cache for ONE user (+ 15.0 GiB weights +
                  3.5 GiB reserve → <strong>OOMs 80 GiB H100!</strong>). Now click{' '}
                  <code className="mono">Native GQA</code> (4:1, <code className="mono">n_kv=8</code>) and
                  watch KV-cache collapse <strong>4×</strong> down to <code className="mono">16.0 GiB</code>!
                </li>
                <li>
                  <strong>B=256 Roofline Climb (Llama-3 8B, Native GQA 4:1, 2K, B=1 → 8 → 64 → 256):</strong>{' '}
                  Watch the Decode marker glide up the HBM bandwidth ramp from{' '}
                  <code className="mono">0.98 → 7.07 → 31.0 → 48.6 FLOPs/B</code> as throughput jumps from
                  ~200 to &gt;12,000 tok/s per GPU — AND watch the Decode HBM Bandwidth Split bar flip from
                  98% Weights to <strong>81% KV-Cache</strong> (pushing total HBM to 82.5 GiB at B=256)!
                </li>
                <li>
                  <strong>70B 128K Cliff (Llama-3 70B, Native GQA 8:1, 128K, B=8):</strong> KV-cache explodes to{' '}
                  <code className="mono">320.0 GiB</code> (71% of decode HBM traffic;{' '}
                  <code className="mono">457.5 GiB</code> total with 131.5 GiB weights + 6.0 GiB reserve),
                  forcing <strong>≥7× 80 GiB H100s</strong> (8× in practice on an 8-GPU HGX/DGX node so
                  TP=8 maps 1 KV head per GPU cleanly without replication) and pulling decode intensity toward
                  the GQA asymptotic cap (<code className="mono">8 FLOPs/B</code>)!
                </li>
              </ol>
              <Callout kind="production" title="Note on Multi-GPU Tensor Parallelism Scaling">
                When a model like Llama-3 70B (131.5 GiB weights) or 405B (754.4 GiB weights) spans{' '}
                <code className="mono">K</code> accelerators via Tensor Parallelism (splitting layers across
                GPUs, Chapter 7 — e.g., <code className="mono">TP ≤ 8</code> on an 8-GPU HGX/DGX node or
                larger domains on NVL72 / TPU pods), both cluster <MathFormula tex="P_{\text{peak}}" /> and
                cluster <MathFormula tex="BW_{\text{HBM}}" /> scale by <code className="mono">K×</code>, so
                the Roofline Ridge Point <MathFormula tex="I_{\text{ridge}} = P_{\text{peak}} / BW_{\text{HBM}}" />{' '}
                (<code className="mono">~295 FLOPs/B</code> on H100 BF16) remains invariant (ignoring minor
                inter-GPU NVLink AllReduce communication overhead).
              </Callout>
            </>
          ),
          terms: ['H100 Roofline', 'KV-Cache Footprint', 'Bandwidth-Bound Decode'],
        },
        {
          id: 'serving-telemetry-ttft-tpot',
          title: 'Production Serving Telemetry: TTFT, TPOT/ITL & Throughput',
          subtitle: 'Mapping Prefill and Decode hardware bottlenecks directly onto user-facing SLOs',
          tag: 'Production SLOs',
          fragments: 2,
          takeaway:
            'TTFT measures compute-bound Prefill latency, TPOT/ITL measures bandwidth-bound Decode speed per token, and batch size B trades higher TPOT for higher cluster Throughput.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <ServingTelemetryTimelineSvg />
              </Fragment>

              <Fragment index={2}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="lab-grid-3">
                    <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        TTFT (Time to First Token)
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                        <code className="mono">Queue + Prefill</code>. Dominated by <strong>Compute (TFLOPS)</strong> and prompt length <code className="mono">S</code>. Interactive chat SLOs target <code className="mono">p99 &lt; 0.5–2 s</code>; 100K RAG prompts can spike TTFT to 10+ s!
                      </div>
                    </div>
                    <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--warn-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                        TPOT / ITL (Inter-Token Latency)
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                        Mean (<strong>TPOT</strong>) or per-step (<strong>ITL</strong>) decode time between tokens. Dominated by <strong>HBM Bandwidth</strong>. Human reading ≈ 6 tok/s (<code className="mono">~160 ms</code>); coding SLOs target <code className="mono">10–40 ms/tok</code>.
                      </div>
                    </div>
                    <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--accent-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                        Throughput &amp; Goodput ($/1M tok)
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                        Aggregate <code className="mono">tok/s/GPU</code> across batch <code className="mono">B</code>. Raising <code className="mono">B</code> boosts Throughput (lowering $/1M tokens) but eventually increases both TTFT and TPOT!
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.48rem 0.8rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--purple)' }}>
                      Live Telemetry Tooling:
                    </span>
                    <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      <code>nvidia-smi dmon -s mu</code> (SM/HBM util) · <code>dcgmi dmon</code> (Tensor/DRAM active) · <code>vllm:time_to_first_token_seconds</code> · <code>vllm:time_per_output_token_seconds</code>
                    </span>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In production LLM APIs, raw average latency is a misleading vanity metric because a
                streaming user perceives two completely separate latencies governed by two different hardware
                subsystems:
              </p>
              <ul>
                <li>
                  <strong>TTFT (Time to First Token):</strong> Time from HTTP request arrival until the
                  first streamed token leaves the server. Governed by queuing delay +{' '}
                  <strong>Prefill compute</strong>.
                </li>
                <li>
                  <strong>TPOT (Time Per Output Token) &amp; ITL (Inter-Token Latency):</strong> TPOT is
                  the mean decode latency across a response, while ITL tracks the distribution (p50/p95/p99)
                  of individual gaps between consecutive tokens. Governed by{' '}
                  <strong>Decode HBM bandwidth</strong> — AND vulnerable to <em>prefill interference</em>!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why ITL p99 Spikes Out of Nowhere (Prefill–Decode Interference)">
                Suppose 32 users are smoothly streaming decode tokens at 25 ms/tok on one GPU, and suddenly
                a 33rd user submits a 32K-token prompt. If the engine runs that compute-heavy Prefill on
                the same GPU, all 32 decoding users stall for 1,200 ms waiting for Prefill to finish —
                destroying ITL p99! That exact interference is why Chapter 10 introduces{' '}
                <strong>Chunked Prefill</strong> (Sarathi-Serve) and{' '}
                <strong>Disaggregated Prefill–Decode Serving</strong> (DistServe / Splitwise / Dynamo).
              </Callout>
            </>
          ),
          terms: ['TTFT (Time to First Token)', 'TPOT (Time Per Output Token)', 'ITL (Inter-Token Latency)', 'Serving Throughput'],
          references: [
            {
              label: 'Efficiently Scaling Transformer Inference',
              authors: 'Pope et al.',
              venue: 'MLSys',
              year: 2023,
              note: 'Maps the latency–throughput Pareto frontier across batch sizes and parallelism strategies.',
            },
          ],
        },
        {
          id: 'the-dual-scaling-cliff',
          title: 'The Dual Scaling Cliff & Roadmap to Chapters 5–9',
          subtitle: 'Short context is weight-bandwidth bound; 128K long context flips to KV-cache bound — launching every modern AI system',
          tag: 'System Synthesis',
          fragments: 2,
          takeaway:
            'At short context, reading weights limits decode; at long context (32K–128K+), reading & storing KV-caches overtakes weights — directly motivating FlashAttention, Quantization, MLA, and PagedAttention.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <DualScalingCliffSvg />
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem', padding: '0.52rem 0.85rem' }}>
                  <span>
                    <strong>Crossover Rule of Thumb:</strong> KV-cache HBM traffic overtakes weight traffic whenever <strong className="mono">KV_bytes &gt; 2N</strong> — i.e., for Llama-3 70B (131.5 GiB weights, 320 KiB/tok KV), as soon as aggregate active context across the batch exceeds <strong className="mono">B · S ≈ 430,000 tokens</strong> (just 4 users at 128K, or 54 users at 8K)!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every major ML systems breakthrough of 2022–2026 is a direct engineering attack on one of
                the exact hardware walls we just derived in Chapter 4:
              </p>
              <ul>
                <li>
                  <strong>Wall 1 — Quadratic <MathFormula tex="S \times S" /> HBM reads/writes during Training &amp; Prefill:</strong>{' '}
                  Solved in <strong>Chapter 5</strong> by <strong>FlashAttention-1/2/3</strong>, which tiles{' '}
                  <MathFormula tex="Q, K, V" /> into on-chip GPU SRAM (e.g., ~20 MB @ ~19 TB/s on A100; ~33 MB @ ~33 TB/s on H100) using Online
                  Softmax so the <MathFormula tex="S \times S" /> score matrix never touches HBM!
                </li>
                <li>
                  <strong>Wall 2 — Streaming 2 bytes/param of Weights &amp; KV-cache from HBM:</strong>{' '}
                  Attacked in <strong>Chapter 6</strong> by <strong>FP8, INT4 (AWQ/GPTQ), FP4, and KV-cache quantization</strong>,
                  shrinking HBM bytes transferred per decode step by 2×–4× directly!
                </li>
                <li>
                  <strong>Wall 3 — Model weights + KV-cache exceeding 1 GPU’s 80 GiB HBM:</strong> Solved in{' '}
                  <strong>Chapter 7</strong> via <strong>Tensor, Pipeline, and Context Parallelism</strong>.
                </li>
                <li>
                  <strong>Wall 4 — GQA’s 8× KV compression still isn’t enough at 128K–1M context:</strong>{' '}
                  Solved in <strong>Chapter 9</strong> by <strong>DeepSeek Multi-Head Latent Attention (MLA)</strong>,
                  which projects K and V into a shared low-rank latent vector — cutting KV-cache &gt;90%
                  below standard MHA while keeping high expressive capacity!
                </li>
                <li>
                  <strong>Wall 5 — Fragmented KV-cache allocation &amp; Prefill–Decode interference:</strong>{' '}
                  Solved in <strong>Chapter 10</strong> by <strong>vLLM PagedAttention</strong> (OS-style
                  virtual memory blocks for KV-cache) and <strong>Disaggregated Prefill–Decode serving</strong>!
                </li>
              </ul>
              <Callout kind="invariant" title="Chapter 4 Takeaway for Principal Design Reviews">
                Whenever anyone proposes a new Transformer architecture or serving optimization, ask two
                questions first: (1) <em>Does it reduce HBM bytes read/stored per token (weights or KV-cache)?</em>{' '}
                (2) <em>Which side of the Roofline Ridge Point (Prefill Compute vs. Decode Bandwidth) does it move?</em>
              </Callout>
            </>
          ),
          terms: ['Dual Scaling Cliff', 'Weight-to-KV Crossover', 'AI Systems Causal Roadmap'],
        },
        {
          id: 'check-dual-scaling-cliff',
          title: 'Retrieval Check: Diagnosing a 128K Context Rollout Incident',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check 4.2.2',
          takeaway:
            'Scaling context S from 4K to 128K increases KV-cache 32× linearly — causing both HBM capacity OOMs and a ~3× decode TPOT slowdown as KV reads overtake weights.',
          visual: (
            <CheckQuestion
              scenario="Your coding assistant serves Llama-3 70B (GQA 8:1, BF16, 131.5 GiB weights) on a 4× H100 node (320 GiB total HBM) at steady Batch Size B = 8. Previously at S = 4K context, everything ran smoothly (~141 GiB total HBM). You launch 128K full-repo context — immediately triggering HBM OOMs, and even after scaling to 8× H100s, decode TPOT degrades ~3.2×."
              prompt="Why did raising context length S from 4K to 128K (at the same model size and B = 8) cause BOTH an OOM crash AND a ~3.2× slower decode TPOT?"
              options={[
                {
                  id: 'a',
                  label: 'KV-cache grew 32× to 320 GiB — OOMing 320 GiB HBM and hitting 71% of decode traffic',
                  detail: '40 GiB/user × 8 = 320 GiB KV + 131.5 GiB weights = 451.5 GiB total (~3.2× more HBM bytes/step).',
                },
                {
                  id: 'b',
                  label: 'Model weight size grew 32× because RoPE allocates one rotation matrix per context token',
                  detail: 'Extending sequence length S from 4K to 128K multiplies RoPE weight parameters linearly with S.',
                },
                {
                  id: 'c',
                  label: 'Decode crossed the 295 FLOPs/B ridge point onto the Compute-Bound Tensor Core plateau',
                  detail: 'At S = 128K, attention FLOPs push decode intensity well above the H100 compute-bound threshold.',
                },
                {
                  id: 'd',
                  label: 'BPE detokenization stalled 32× on CPU host threads while scanning 128K input tokens',
                  detail: 'Streaming one new output token requires re-tokenizing all 128K characters on the host CPU.',
                },
              ]}
              correctId="a"
              explanation="At S = 4K and B = 8, Llama-3 70B GQA (320 KiB/tok) uses only 10 GiB of KV-cache (total HBM = 141.5 GiB, 93% weights). At S = 128K and B = 8, KV-cache explodes 32× to 320 GiB! Together with 131.5 GiB of weights, total footprint hits 451.5 GiB — crashing the 320 GiB 4× H100 node with OOM, and even on 8 GPUs forcing every decode step to stream ~3.2× more bytes from HBM (flipping from weight-bound to KV-cache-bound, with intensity capped near the GQA 8:1 limit!)."
            />
          ),
          notes: (
            <>
              <p>
                This incident is the textbook <strong>Dual Scaling Cliff</strong> hit by engineering teams
                rolling out 128K+ coding or document agents in production. Check the exact before/after
                arithmetic for Llama-3 70B (<code className="mono">320 KiB/tok</code> KV,{' '}
                <code className="mono">131.5 GiB</code> weights, <code className="mono">B = 8</code>): at{' '}
                <code className="mono">S = 4K</code>, KV-cache is{' '}
                <code className="mono">8 × 4,096 × 320 KiB = 10.0 GiB</code> →{' '}
                <code className="mono">141.5 GiB</code> total HBM (93% weights). Extending{' '}
                <code className="mono">S</code> by 32× to <code className="mono">128K</code> multiplies
                KV-cache 32× to <code className="mono">320.0 GiB</code> →{' '}
                <code className="mono">451.5 GiB</code> total HBM! That instantly OOMs a 320 GiB 4× H100
                node AND forces every decode step on 8 GPUs to stream{' '}
                <code className="mono">451.5 / 141.5 ≈ 3.19×</code> more bytes from HBM.
              </p>
              <p>
                Why the distractors fail: <strong>(B)</strong> RoPE applies rotations in-place with zero
                extra weight parameters; <strong>(C)</strong> long-context GQA (8:1) decode caps
                arithmetic intensity near <code className="mono">8 FLOPs/B</code>, nowhere near the 295
                ridge point; and <strong>(D)</strong> detokenization only decodes the single new output
                token on CPU. Real mitigations combine FP8/INT4 KV-cache quantization (Chapter 6),
                PagedAttention + Prefix Caching for shared repo prompts (Chapters 10–11), and low-rank KV
                architectures like DeepSeek MLA (Chapter 9).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
