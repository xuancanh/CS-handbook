import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { FlashAttentionTilingLab } from './labs/FlashAttentionTilingLab';

function GpuMemoryHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 312"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="NVIDIA H100 GPU memory hierarchy pyramid comparing Registers at ~1 cycle, On-Chip SRAM at ~20-30 cycles and 33 TB/s, L2 Cache at ~200 cycles, and 80 GB HBM3 at ~400+ cycles and 3.35 TB/s, with a worked 16 KB SRAM-vs-HBM byte-cost comparison"
    >
      <defs>
        <marker id="memArrowUp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="memArrowDown" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left Side: Layered Pyramid */}
      {/* Tier 1: Registers + Tensor Cores */}
      <rect x="175" y="12" width="300" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="325" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Registers + Tensor Cores (132 SMs)
      </text>
      <text x="325" y="46" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        33 MB · &gt;100 TB/s · ~1 cycle · 989 TF BF16
      </text>

      {/* Tier 2: On-Chip SRAM (Shared Memory / L1) */}
      <rect x="125" y="68" width="400" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="325" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        On-Chip SRAM (Shared Memory / L1 per SM)
      </text>
      <text x="325" y="105" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~33 MB H100 (228 KB/SM) · ~19–33 TB/s · ~20–30 cycles
      </text>

      {/* Tier 3: On-Chip L2 Cache */}
      <rect x="75" y="128" width="500" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="325" y="146" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--teal)">
        On-Chip L2 Cache (Shared Across All 132 SMs)
      </text>
      <text x="325" y="162" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        50 MB Capacity · ~12 TB/s · ~200 cycle latency
      </text>

      {/* Tier 4: Off-Chip HBM3 */}
      <rect x="20" y="184" width="610" height="54" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="325" y="205" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Off-Chip HBM3 (High Bandwidth Memory — GPU Main RAM)
      </text>
      <text x="325" y="224" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        80 GB (~2,500× larger) · 3.35 TB/s (~10× slower) · ~400+ cycles
      </text>

      {/* Right Callout Column: The 10x Bandwidth Cliff */}
      <rect x="648" y="12" width="160" height="226" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="728" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        The Hardware Cliff
      </text>

      <line x1="668" y1="50" x2="668" y2="110" stroke="var(--ok)" strokeWidth="2.2" markerStart="url(#memArrowUp)" />
      <text x="680" y="68" fontSize="9.2" fontWeight="700" fill="var(--ok)">~10× Faster</text>
      <text x="680" y="82" fontSize="8.4" fill="var(--text-secondary)">On-Chip SRAM</text>
      <text x="680" y="96" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Ridge ≈ 30 FLOP/B</text>

      <line x1="660" y1="122" x2="796" y2="122" stroke="var(--border)" strokeDasharray="3 3" />

      <line x1="668" y1="138" x2="668" y2="218" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#memArrowDown)" />
      <text x="680" y="154" fontSize="9.2" fontWeight="700" fill="var(--danger)">~2,500× Bigger</text>
      <text x="680" y="168" fontSize="8.4" fill="var(--text-secondary)">Off-Chip HBM3</text>
      <text x="680" y="183" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">Ridge ≈ 295 FLOP/B</text>
      <text x="680" y="201" fontSize="8" fill="var(--text-muted)">Weights, KV cache,</text>
      <text x="680" y="214" fontSize="8" fill="var(--text-muted)">&amp; activations live here</text>

      {/* Bottom Worked Byte-Cost Strip: SRAM-Resident vs. Unfused HBM Spills */}
      <rect x="20" y="250" width="788" height="50" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="34" y="267" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Worked Byte Cost (16 KB tile, e.g. 128×64 BF16):
      </text>

      <rect x="34" y="274" width="290" height="19" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="179" y="287" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fused in SRAM (10 ops): 16 KB HBM read (0 spills)
      </text>

      <text x="340" y="287" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text-muted)">
        vs.
      </text>

      <rect x="356" y="274" width="318" height="19" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="515" y="287" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        3 unfused kernels (R+W): 3 × 32 KB = 96 KB HBM
      </text>

      <rect x="686" y="262" width="108" height="27" rx="5" fill="var(--ok)" />
      <text x="740" y="275" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        6× Less HBM
      </text>
      <text x="740" y="285" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="#ffffff">
        (3× w/ 16 KB write)
      </text>
    </svg>
  );
}

function StandardAttentionHbmWallSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Standard PyTorch attention launching three separate kernels that repeatedly spill N by N matrices S and P back to HBM"
    >
      <defs>
        <marker id="saArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="saArrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Row: GPU Compute Kernels (SRAM) */}
      <rect x="14" y="12" width="792" height="72" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="28" y="30" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        GPU SMs (3 Separate Kernel Launches — SRAM Wiped Between Launches!)
      </text>

      <rect x="34" y="38" width="210" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="139" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Kernel 1: S = Q · Kᵀ / √d
      </text>
      <text x="139" y="68" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        GEMM (fast compute, huge write!)
      </text>

      <rect x="304" y="38" width="212" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="410" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Kernel 2: P = softmax(mask(S))
      </text>
      <text x="410" y="68" textAnchor="middle" fontSize="8.3" fill="var(--danger)">
        Memory-bound (~1 FLOP/byte!)
      </text>

      <rect x="576" y="38" width="210" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="681" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Kernel 3: O = P · V
      </text>
      <text x="681" y="68" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        GEMM (must reload full N×N P!)
      </text>

      {/* Bottom Row: HBM3 Memory */}
      <rect x="14" y="138" width="792" height="72" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="28" y="156" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Off-Chip HBM3 (3.35 TB/s Bottleneck — Materializes Giant O(N²) Intermediates!)
      </text>

      <rect x="30" y="164" width="110" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="85" y="180" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Q, K (N×d)</text>
      <text x="85" y="193" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Read once</text>

      <rect x="196" y="164" width="164" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="278" y="180" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">S (N×N) in HBM</text>
      <text x="278" y="193" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">256 GiB @ 64K, 32H!</text>

      <rect x="462" y="164" width="164" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="544" y="180" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">P (N×N) in HBM</text>
      <text x="544" y="193" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">256 GiB @ 64K, 32H!</text>

      <rect x="682" y="164" width="108" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="736" y="180" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">V → O (N×d)</text>
      <text x="736" y="193" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Final output</text>

      {/* Round-Trip Arrows */}
      <line x1="85" y1="164" x2="105" y2="76" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#saArrowBlue)" />
      <line x1="175" y1="74" x2="245" y2="162" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#saArrow)" />
      <text x="190" y="116" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Write N²</text>

      <line x1="305" y1="164" x2="365" y2="76" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#saArrow)" />
      <text x="315" y="116" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Read N²</text>

      <line x1="455" y1="74" x2="515" y2="162" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#saArrow)" />
      <text x="456" y="116" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Write N²</text>

      <line x1="575" y1="164" x2="645" y2="76" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#saArrow)" />
      <text x="588" y="116" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Read N²</text>

      <line x1="715" y1="74" x2="736" y2="162" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#saArrowBlue)" />
    </svg>
  );
}

function WhyNaiveTilingFailsSoftmaxSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison showing why matrix multiply tiles cleanly via associative addition whereas softmax couples every tile through the global row maximum and denominator"
    >
      {/* Left: Matmul Tiling Works */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="206" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        GEMM Tiling Works: Addition Is Associative
      </text>
      <text x="206" y="49" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        C[i,j] = (Tile 1 dot) + (Tile 2 dot) + ...
      </text>

      <rect x="28" y="64" width="106" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="81" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Tile 1</text>
      <text x="81" y="100" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Partial sum A₁</text>

      <text x="150" y="93" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ok)">+</text>

      <rect x="166" y="64" width="106" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="219" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Tile 2</text>
      <text x="219" y="100" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Partial sum A₂</text>

      <text x="288" y="93" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ok)">=</text>

      <rect x="304" y="64" width="80" height="48" rx="6" fill="var(--ok)" />
      <text x="344" y="85" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#ffffff">Exact!</text>
      <text x="344" y="100" textAnchor="middle" fontSize="8" fill="#ffffff">Zero revisit</text>

      <rect x="28" y="128" width="356" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="40" y="147" fontSize="8.9" fontWeight="700" fill="var(--ok)">Why GEMM never needs to look back:</text>
      <text x="40" y="165" fontSize="8.4" fill="var(--text-secondary)">
        Future columns never change the weight of earlier dot products.
      </text>
      <text x="40" y="182" fontSize="8.4" fill="var(--text-secondary)">
        You simply add each tile into an on-chip accumulator register.
      </text>

      {/* Right: Naive Softmax Tiling Fails */}
      <rect x="420" y="10" width="388" height="206" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="614" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Naive Softmax Tiling Breaks: Global Row Coupling!
      </text>
      <text x="614" y="49" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        pⱼ = exp(sⱼ − m_global) / Σₖ₌₁ᴺ exp(sₖ − m_global)
      </text>

      <rect x="436" y="64" width="110" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="491" y="82" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Tile 1: [2, 4]</text>
      <text x="491" y="99" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">local max = 4</text>

      <rect x="558" y="64" width="110" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="613" y="82" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Tile 2: [6, 2]</text>
      <text x="613" y="99" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">surprise max = 6!</text>

      <rect x="680" y="64" width="112" height="48" rx="6" fill="var(--danger)" />
      <text x="736" y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">Tile 1 Invalid!</text>
      <text x="736" y="100" textAnchor="middle" fontSize="7.9" fill="#ffffff">Wrong max &amp; sum</text>

      <rect x="436" y="128" width="356" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="448" y="146" fontSize="8.9" fontWeight="700" fill="var(--danger)">Two blocking dependencies across all N columns:</text>
      <text x="448" y="162" fontSize="8.3" fill="var(--text-secondary)">
        1. Stability needs global max m = max(s₁..sₙ) first
      </text>
      <text x="460" y="175" fontSize="8.1" fill="var(--text-secondary)">
        (else e¹² overflows FP16; e⁸⁹ overflows FP32!).
      </text>
      <text x="448" y="191" fontSize="8.3" fill="var(--text-secondary)">
        2. Denominator ℓ couples all cols → full S hits HBM.
      </text>
    </svg>
  );
}

function FlashAttentionTilingFlowSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="FlashAttention fused SRAM tiling algorithm streaming Q_i, K_j, V_j blocks and rescaling output O_i in registers without writing S or P to HBM"
    >
      <defs>
        <marker id="faArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="faArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: HBM */}
      <rect x="12" y="12" width="186" height="202" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="105" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">HBM3 (80 GB)</text>
      <text x="105" y="46" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">3.35 TB/s</text>

      <rect x="26" y="56" width="158" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="105" y="75" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Q → Tᵣ blocks Qᵢ (Bᵣ×d)</text>

      <rect x="26" y="94" width="158" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="105" y="113" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">K, V → T_c tiles (B_c×d)</text>

      <rect x="26" y="132" width="158" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="105" y="151" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Write Oᵢ + Lᵢ (once!)</text>

      <rect x="26" y="170" width="158" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="105" y="190" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">S &amp; P in HBM: 0 BYTES</text>

      {/* Arrows HBM <-> SRAM */}
      <line x1="198" y1="71" x2="240" y2="71" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#faArrow)" />
      <line x1="198" y1="109" x2="240" y2="109" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#faArrow)" />
      <line x1="242" y1="147" x2="200" y2="147" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#faArrowOk)" />

      {/* Right: Single Fused SRAM Kernel */}
      <rect x="246" y="12" width="562" height="202" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="262" y="33" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Single Fused GPU Kernel Inside On-Chip SRAM (~33 TB/s)
      </text>
      <text x="794" y="33" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        for j in 0..T_c−1 (inner loop):
      </text>

      {/* Step 1 */}
      <rect x="262" y="48" width="154" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="339" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">1. Tile Score GEMM</text>
      <text x="339" y="84" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">Sᵢⱼ = Qᵢ Kⱼᵀ / √d</text>
      <text x="339" y="102" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Lives in SRAM (Bᵣ×B_c)</text>
      <text x="339" y="113" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">+ on-the-fly causal mask</text>

      <line x1="416" y1="84" x2="438" y2="84" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#faArrow)" />

      {/* Step 2 */}
      <rect x="442" y="48" width="166" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="525" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">2. Online Softmax Update</text>
      <text x="525" y="83" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">m_new = max(m, rowmax(Sᵢⱼ))</text>
      <text x="525" y="98" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">P̃ᵢⱼ = exp(Sᵢⱼ − m_new)</text>
      <text x="525" y="112" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--purple)">α = exp(m_old − m_new)</text>

      <line x1="608" y1="84" x2="630" y2="84" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#faArrow)" />

      {/* Step 3 */}
      <rect x="634" y="48" width="160" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="714" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">3. Rescale &amp; Accumulate</text>
      <text x="714" y="83" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">ℓ ← α·ℓ + rowsum(P̃ᵢⱼ)</text>
      <text x="714" y="99" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">Õᵢ ← α·Õᵢ + P̃ᵢⱼ Vⱼ</text>
      <text x="714" y="113" textAnchor="middle" fontSize="7.9" fill="var(--ok)">Stays in FP32 registers!</text>

      {/* Bottom Bar: Loop End Epilogue */}
      <rect x="262" y="134" width="532" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="276" y="154" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        4. Epilogue (Once After All Causal j Tiles Complete):
      </text>
      <text x="276" y="173" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Oᵢ = Õᵢ / ℓᵢ  and  Lᵢ = mᵢ + ln(ℓᵢ)  →  Store Oᵢ, Lᵢ to HBM (0 O(N²) writes)
      </text>
      <text x="276" y="190" fontSize="8.3" fill="var(--text-secondary)">
        Exact mathematical equivalence to Standard Attention (up to FP rounding), O(N) extra memory.
      </text>
    </svg>
  );
}

function Fa1VsFa2LoopSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of FlashAttention-1 KV-outer loop, FlashAttention-2 Q-outer loop, and FlashDecoding Split-K parallelism for batch size 1 decode"
    >
      {/* Left: FA-1 */}
      <rect x="10" y="10" width="256" height="200" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="138" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        FlashAttention-1 (2022)
      </text>
      <text x="138" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Outer: Kⱼ,Vⱼ  |  Inner: Qᵢ
      </text>
      <rect x="22" y="56" width="232" height="64" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="32" y="73" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">for j in KV_blocks:</text>
      <text x="42" y="88" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">for i in Q_blocks:</text>
      <text x="52" y="103" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">load Oᵢ, rescale, WRITE Oᵢ!</text>
      <text x="138" y="138" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • Extra HBM R/W of Oᵢ every KV step
      </text>
      <text x="138" y="155" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • Parallelizes only over Batch × Heads
      </text>
      <text x="138" y="172" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • Split-K warps communicate via SMEM
      </text>
      <text x="138" y="196" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ~25–40% Peak GPU FLOP/s
      </text>

      {/* Center: FA-2 */}
      <rect x="282" y="10" width="256" height="200" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="410" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        FlashAttention-2 (ICLR 2024)
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Outer: Qᵢ  |  Inner: Kⱼ,Vⱼ
      </text>
      <rect x="294" y="56" width="232" height="64" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="304" y="73" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">parallel over (B, H, Q_blocks):</text>
      <text x="314" y="88" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">for j in KV_blocks:</text>
      <text x="324" y="103" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">accumulate Õᵢ in registers!</text>
      <text x="410" y="138" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • Oᵢ written to HBM ONCE at end
      </text>
      <text x="410" y="155" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • Parallelizes across Sequence Len N!
      </text>
      <text x="410" y="172" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • Split-Q warps → zero SMEM sync!
      </text>
      <text x="410" y="196" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ~2× Faster (~50–73% A100 Peak)
      </text>

      {/* Right: FlashDecoding (Split-K) */}
      <rect x="554" y="10" width="256" height="200" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="682" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        FlashDecoding (Decode Split-K)
      </text>
      <text x="682" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        When Q has 1 token (N_q = 1, N_kv = 128K)
      </text>
      <rect x="566" y="56" width="232" height="64" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="576" y="73" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">Split KV into P chunks across SMs</text>
      <text x="576" y="88" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">SM p → partial (Oₚ, Lₚ) in parallel</text>
      <text x="576" y="103" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--purple)">Combine via exact log-sum-exp!</text>
      <text x="682" y="138" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • Fixes FA-2 SM under-utilization
      </text>
      <text x="682" y="155" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • All 132 H100 SMs stream KV cache
      </text>
      <text x="682" y="172" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        • Saturates 3.35 TB/s HBM3 in decode
      </text>
      <text x="682" y="196" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Up to 8× Faster Long-Context Decode
      </text>
    </svg>
  );
}

function FlashAttention3PipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="FlashAttention-3 Hopper Warp Specialization overlapping Producer TMA asynchronous memory loads with Consumer WGMMA Tensor Core GEMMs and ping-pong softmax"
    >
      {/* Header */}
      <rect x="12" y="10" width="796" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="410" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        NVIDIA H100 Hopper: Asynchronous Hardware Units Overlapped Across Specialized Warpgroups
      </text>

      {/* Time axis label */}
      <text x="150" y="58" fontSize="8.6" fontWeight="700" fill="var(--text-muted)">TIME → (Single SM Execution Timeline)</text>

      {/* Lane 1: Producer Warpgroup (TMA) */}
      <rect x="12" y="66" width="128" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="76" y="84" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--teal)">Producer WG</text>
      <text x="76" y="100" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Async TMA DMA</text>

      <rect x="150" y="68" width="136" height="40" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="218" y="86" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">TMA Load K₀,V₀</text>
      <text x="218" y="100" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">HBM → SMEM ring</text>

      <rect x="296" y="68" width="136" height="40" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="364" y="86" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">TMA Load K₁,V₁</text>
      <text x="364" y="100" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Overlaps WGMMA!</text>

      <rect x="442" y="68" width="136" height="40" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="510" y="86" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">TMA Load K₂,V₂</text>
      <text x="510" y="100" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Zero thread stalls</text>

      <rect x="588" y="68" width="136" height="40" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="656" y="86" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">TMA Load K₃,V₃</text>
      <text x="656" y="100" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Multi-stage buffer</text>

      {/* Lane 2: Consumer Warpgroup 1 */}
      <rect x="12" y="118" width="128" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="76" y="136" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">Consumer WG 1</text>
      <text x="76" y="152" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Qᵢ Block A</text>

      <rect x="296" y="120" width="110" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="351" y="137" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">WGMMA QK₀ᵀ</text>
      <text x="351" y="151" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Tensor Core</text>

      <rect x="412" y="120" width="96" height="40" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="460" y="137" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Softmax(S₀)</text>
      <text x="460" y="151" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">SFU exp()</text>

      <rect x="514" y="120" width="112" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="570" y="137" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">WGMMA: P₀V₀, QK₁ᵀ</text>
      <text x="570" y="151" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">2 seq Tensor Core ops</text>

      <rect x="632" y="120" width="96" height="40" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="680" y="137" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Softmax(S₁)</text>
      <text x="680" y="151" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">SFU exp()</text>

      {/* Lane 3: Consumer Warpgroup 2 (Ping-Pong!) */}
      <rect x="12" y="170" width="128" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="76" y="188" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">Consumer WG 2</text>
      <text x="76" y="204" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Qᵢ₊₁ Ping-Pong</text>

      <rect x="412" y="172" width="96" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="460" y="189" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">WGMMA QK₀ᵀ</text>
      <text x="460" y="203" textAnchor="middle" fontSize="7.7" fill="var(--ok)">Fills TC Gap!</text>

      <rect x="514" y="172" width="112" height="40" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="570" y="189" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Softmax(S₀)</text>
      <text x="570" y="203" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">SFU overlaps WG1!</text>

      <rect x="632" y="172" width="112" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="688" y="189" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">WGMMA: P₀V₀, QK₁ᵀ</text>
      <text x="688" y="203" textAnchor="middle" fontSize="7.7" fill="var(--ok)">Fills TC Gap!</text>

      {/* Right Summary Badge */}
      <rect x="748" y="68" width="60" height="144" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="778" y="128" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">~75%</text>
      <text x="778" y="144" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">H100</text>
      <text x="778" y="158" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Peak TC</text>
      <text x="778" y="174" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">vs ~35%</text>
      <text x="778" y="186" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">on FA-2</text>
    </svg>
  );
}

function Fp8IncoherentHadamardSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Incoherent processing using orthogonal Hadamard rotation to spread outlier channels before FP8 quantization while preserving QK transpose exact dot product"
    >
      <defs>
        <marker id="hadArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Naive FP8 Fails on Outliers */}
      <rect x="12" y="10" width="320" height="188" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="172" y="30" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        Naive FP8 Attention: Outliers Crush Precision
      </text>
      <text x="172" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Raw Q/K channels: [0.2, 0.3, 42.0, −0.1, 0.2, 0.4]
      </text>

      {/* Bar chart with giant spike */}
      <rect x="34" y="60" width="276" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <rect x="52" y="122" width="26" height="6" rx="2" fill="var(--text-muted)" />
      <rect x="92" y="120" width="26" height="8" rx="2" fill="var(--text-muted)" />
      <rect x="132" y="68" width="26" height="60" rx="2" fill="var(--danger)" />
      <text x="145" y="64" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">42.0!</text>
      <rect x="172" y="124" width="26" height="4" rx="2" fill="var(--text-muted)" />
      <rect x="212" y="122" width="26" height="6" rx="2" fill="var(--text-muted)" />
      <rect x="252" y="118" width="26" height="10" rx="2" fill="var(--text-muted)" />

      <text x="172" y="154" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">
        1 outlier forces large FP8 block scale!
      </text>
      <text x="172" y="170" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Small channels quantize to coarse steps → high error
      </text>
      <text x="172" y="185" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        RMSE explodes on long sequences
      </text>

      {/* Center Transform */}
      <rect x="348" y="42" width="124" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="410" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Orthogonal
      </text>
      <text x="410" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Hadamard H
      </text>
      <text x="410" y="102" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Q′ = Q · H
      </text>
      <text x="410" y="117" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        K′ = K · H
      </text>
      <text x="410" y="138" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Q′K′ᵀ = Q(HHᵀ)Kᵀ
      </text>
      <text x="410" y="153" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        = QKᵀ (EXACT!)
      </text>

      <line x1="332" y1="104" x2="346" y2="104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hadArrow)" />
      <line x1="472" y1="104" x2="486" y2="104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hadArrow)" />

      {/* Right: Incoherent FP8 */}
      <rect x="488" y="10" width="320" height="188" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="648" y="30" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        FA-3 Incoherent FP8: Uniform Energy Spread
      </text>
      <text x="648" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Rotated channels: similar magnitudes (~±17.1)
      </text>

      {/* Even bars */}
      <rect x="510" y="60" width="276" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <rect x="528" y="92" width="26" height="36" rx="2" fill="var(--ok)" />
      <rect x="568" y="96" width="26" height="32" rx="2" fill="var(--ok)" />
      <rect x="608" y="90" width="26" height="38" rx="2" fill="var(--ok)" />
      <rect x="648" y="94" width="26" height="34" rx="2" fill="var(--ok)" />
      <rect x="688" y="91" width="26" height="37" rx="2" fill="var(--ok)" />
      <rect x="728" y="95" width="26" height="33" rx="2" fill="var(--ok)" />

      <text x="648" y="154" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--ok)">
        2.6× Lower FP8 Quantization Error (RMSE)!
      </text>
      <text x="648" y="170" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Fast O(d log d) add/sub transform fused in SRAM
      </text>
      <text x="648" y="185" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unlocks ~1.2 PFLOP/s FP8 Attention on H100!
      </text>
    </svg>
  );
}

function FlexAttentionPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="PyTorch FlexAttention compiling high-level Python score_mod functions and sparse BlockMasks into fused block-sparse FlashAttention Triton kernels"
    >
      <defs>
        <marker id="flexArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: User Python Functions */}
      <rect x="12" y="14" width="264" height="176" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="24" y="33" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. Python mask_mod + score_mod
      </text>
      <rect x="22" y="42" width="244" height="82" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="30" y="57" fontSize="8" fontFamily="var(--font-mono)" fill="var(--syn-keyword)">def mask_mod(b, h, q, kv): # → BlockMask</text>
      <text x="38" y="71" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">return (q &gt;= kv) &amp; (q - kv &lt;= 4096)</text>
      <text x="30" y="89" fontSize="8" fontFamily="var(--font-mono)" fill="var(--syn-keyword)">def score_mod(score, b, h, q, kv):</text>
      <text x="38" y="103" fontSize="8" fontFamily="var(--font-mono)" fill="var(--syn-string)">return cap * tanh(score / cap) # SRAM</text>
      <text x="30" y="117" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)"># mask_mod skips tiles; score_mod edits logits</text>

      <text x="24" y="139" fontSize="8.3" fontWeight="700" fill="var(--text)">Replaces N custom CUDA forks:</text>
      <text x="24" y="154" fontSize="7.9" fill="var(--text-secondary)">• Sliding Window · ALiBi (distance slope)</text>
      <text x="24" y="168" fontSize="7.9" fill="var(--text-secondary)">• Packed Docs · Prefix-LM (bidir prompt)</text>
      <text x="24" y="182" fontSize="7.9" fill="var(--text-secondary)">• Tanh Logit Soft-Capping (Gemma 2)</text>

      <line x1="276" y1="102" x2="306" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#flexArrow)" />

      {/* Middle: BlockMask Sparsity */}
      <rect x="310" y="14" width="218" height="176" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="419" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        2. Sparse BlockMask (128×128)
      </text>
      {/* 4x4 grid of blocks */}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const isSkipped = c > r || r - c > 1;
          const isPartial = r === c || r - c === 1;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={347 + c * 36}
                y={46 + r * 24}
                width="32"
                height="20"
                rx="3"
                fill={isSkipped ? 'var(--bg-subtle)' : isPartial ? 'var(--ok-soft)' : 'var(--accent-soft)'}
                stroke={isSkipped ? 'var(--border)' : 'var(--ok)'}
                strokeDasharray={isSkipped ? '2 2' : undefined}
              />
              <text
                x={363 + c * 36}
                y={59 + r * 24}
                textAnchor="middle"
                fontSize="7.4"
                fontFamily="var(--font-mono)"
                fill={isSkipped ? 'var(--text-faint)' : 'var(--ok)'}
              >
                {isSkipped ? 'SKIP' : 'RUN'}
              </text>
            </g>
          );
        })
      )}
      <text x="419" y="160" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        Empty tiles skipped in O(1)
      </text>
      <text x="419" y="176" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Zero wasted HBM reads or FLOPs
      </text>

      <line x1="528" y1="102" x2="558" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#flexArrow)" />

      {/* Right: Compiled Fused Kernel */}
      <rect x="562" y="14" width="246" height="176" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="685" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        3. torch.compile Fused Kernel
      </text>
      <rect x="576" y="48" width="218" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="685" y="66" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Single Fused Triton Kernel
      </text>
      <text x="685" y="82" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        score_mod inlined inside SRAM loop!
      </text>
      <rect x="576" y="102" width="218" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="685" y="120" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Auto-Generated Backward!
      </text>
      <text x="685" y="136" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        AOTAutograd recomputes S,P in SRAM
      </text>
      <text x="685" y="168" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        ~85–95% of hand-tuned FA-2 speed
      </text>
      <text x="685" y="182" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Without materializing N×N mask in HBM!
      </text>
    </svg>
  );
}

export const flashAttentionAndOnlineSoftmaxTopic: Topic = {
  id: 'flashattention-online-softmax',
  number: '5.1',
  title: 'GPU Memory Wall, Online Softmax & FlashAttention-1/2/3',
  summary:
    'Why GPUs have a 10× on-chip SRAM vs. off-chip HBM bandwidth cliff, why Standard Attention OOMs and starves Tensor Cores, how Online Softmax enables exact single-pass SRAM tiling, and how FlashAttention-1/2/3 and FlexAttention saturate modern H100 silicon.',
  status: 'ready',
  sections: [
    {
      id: 'memory-wall-online-softmax',
      number: '5.1.1',
      title: 'GPU Memory Wall & Online Softmax Intuition',
      depth: 'concept',
      summary:
        'A self-contained GPU memory hierarchy primer, the exact O(N²) HBM blowup of Standard Attention, why naive tiling breaks Softmax, and Milakov & Gimelshein’s exact single-pass Online Softmax worked step-by-step.',
      prerequisites: [
        'Chapter 3 (Tensors, BF16/FP32 bytes, Softmax)',
        'Chapter 4 (Scaled Dot-Product Attention QKᵀ/√d, Roofline & Arithmetic Intensity)',
      ],
      terms: [
        'HBM3 (High Bandwidth Memory)',
        'On-Chip SRAM (Shared Memory)',
        'Streaming Multiprocessor (SM)',
        'GPU Kernel',
        'Safe Softmax',
        'Online Softmax',
      ],
      slides: [
        {
          id: 'gpu-memory-hierarchy-primer',
          title: 'Self-Contained GPU Memory Hierarchy Primer',
          subtitle: 'HBM3 (80 GB @ 3.35 TB/s) vs. On-Chip SRAM (~33 MB @ ~33 TB/s): the 10× bandwidth cliff',
          tag: 'Hardware First Principles',
          fragments: 3,
          takeaway:
            'A GPU is a 989 TFLOP/s compute engine fed by a tiny, ultra-fast on-chip SRAM scratchpad (~19–33 TB/s) and a huge, 10× slower off-chip HBM pool (3.35 TB/s) — every unnecessary trip to HBM starves Tensor Cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GpuMemoryHierarchySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Streaming Multiprocessor (SM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      H100 packs <strong>132 SMs</strong> (A100: 108). Each SM pairs <strong>Tensor Cores</strong> (matrix math, 989 TFLOP/s BF16), <strong>vector ALUs / CUDA Cores</strong> (FP32/INT32, ~67 TFLOP/s), <strong>SFUs</strong> (<code>exp/rsqrt</code>), registers, and <strong>228 KB SMEM</strong> (Shared Memory / L1 SRAM).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. The 10× Bandwidth Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Weights, activations, and KV caches live in <strong>80 GB HBM3</strong> (3.35 TB/s). Aggregate on-chip SRAM is ~2,500× smaller (~20–33 MB) but <strong>~10× faster</strong> (~19 TB/s A100, ~33 TB/s H100).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Symbolic Roofline Ridge (Ch 4)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      By definition, <MathFormula tex="I_{\text{ridge}} = P_{\text{peak}} / \text{BW}_{\text{mem}}" />. On H100 HBM3, <MathFormula tex="989 / 3.35 \approx 295" /> FLOPs/byte; inside SRAM, <MathFormula tex="I_{\text{ridge}}" /> drops 10× to <strong>~30 FLOPs/byte</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                You do not need a full GPU microarchitecture background to master AI systems kernels — you need one core physical invariant: <strong>compute FLOPs have scaled far faster than off-chip memory bandwidth</strong>. Inside every SM, three distinct compute engines compete for data: <strong>Tensor Cores</strong> (specialized 4×4 / WGMMA matrix multipliers), <strong>vector ALUs / CUDA Cores</strong> (general-purpose FP32/INT32 ops), and <strong>SFUs</strong> (Special Function Units handling transcendentals like <code>exp2</code> and <code>rsqrt</code>).
              </p>
              <p>
                <strong>Walk the 4-tier pyramid from top (fastest/smallest) to bottom (slowest/largest):</strong>
              </p>
              <ol>
                <li><strong>Registers + Tensor Cores (inside 132 SMs):</strong> 33 MB aggregate register file, <strong>&gt;100 TB/s</strong>, <strong>~1 cycle</strong> latency, feeding 989 TFLOP/s BF16 Tensor Cores. Every operand must land here before an instruction executes.</li>
                <li><strong>On-Chip SRAM (Shared Memory / L1 per SM):</strong> ~33 MB aggregate on H100 (228 KB/SM; ~20 MB on A100), <strong>~19–33 TB/s</strong>, <strong>~20–30 cycle</strong> latency. FlashAttention and Triton kernels explicitly stage tiles here so data is reused across many ops without leaving the SM.</li>
                <li><strong>On-Chip L2 Cache (shared across all 132 SMs):</strong> 50 MB, <strong>~12 TB/s</strong>, <strong>~200 cycle</strong> latency. Hardware-managed cache that cushions cross-SM reuse.</li>
                <li><strong>Off-Chip HBM3 (GPU main RAM):</strong> 80 GB (~2,500× larger than SRAM), <strong>3.35 TB/s</strong> (~10× slower than SRAM), <strong>~400+ cycle</strong> latency. Model weights, activations, and KV caches reside here.</li>
              </ol>
              <p>
                <strong>The right callout column (“The Hardware Cliff”)</strong> turns this hierarchy into the Roofline ridge point <MathFormula tex="I_{\text{ridge}} = P_{\text{peak}} / \text{BW}_{\text{mem}}" />. In the upper on-chip SRAM zone (~10× faster), <MathFormula tex="I_{\text{ridge}}" /> falls to <strong>~30 FLOP/B</strong>, so fused kernels easily stay compute-bound. In the lower off-chip HBM3 zone (~2,500× bigger), <MathFormula tex="I_{\text{ridge}} = 989 / 3.35 \approx 295\text{ FLOP/B}" /> — any op that streams from HBM for only 1–5 math ops per element leaves <strong>&gt;98% of Tensor Cores idle</strong>.
              </p>
              <p>
                <strong>Reading the bottom byte-cost bar:</strong> A single <code>16 KB</code> tile (e.g., 128×64 BF16) kept in SRAM for 10 chained ops costs only <strong>16 KB</strong> of HBM read traffic (0 intermediate spills). By contrast, 3 separate unfused kernels that each read and write that 16 KB tile back to HBM move <code>3 × 32 KB = 96 KB</code> — <strong>6× more HBM traffic</strong> (or <strong>3× more</strong> even if the fused kernel writes a 16 KB final output back to HBM).
              </p>
              <Callout kind="invariant" title="IO-Awareness Beats FLOP-Counting">
                In modern LLM systems, an algorithm that does <strong>more FLOPs</strong> inside on-chip SRAM while reading/writing <strong>fewer bytes</strong> to HBM almost always runs dramatically faster than an algorithm that minimizes FLOPs but spills large intermediates to HBM.
              </Callout>
              <Callout kind="production" title="GPU Roofline Reference Matrix (A100 vs. H100 vs. H200 vs. B200)">
                <table className="state-trace-table" style={{ marginTop: '0.35rem', fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>GPU (SXM)</th>
                      <th>SMs · SMEM/SM</th>
                      <th>BF16 Peak</th>
                      <th>HBM Capacity &amp; BW</th>
                      <th>HBM Ridge (<MathFormula tex="I_{\text{ridge}}" />)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">A100 (80 GB)</td>
                      <td className="mono">108 · 164 KB</td>
                      <td className="mono">312 TFLOP/s</td>
                      <td className="mono">80 GB HBM2e · 2.0 TB/s</td>
                      <td className="mono">~156 FLOP/B</td>
                    </tr>
                    <tr>
                      <td className="mono">H100 (SXM5)</td>
                      <td className="mono">132 · 228 KB</td>
                      <td className="mono">989 TFLOP/s</td>
                      <td className="mono">80 GB HBM3 · 3.35 TB/s</td>
                      <td className="mono">~295 FLOP/B</td>
                    </tr>
                    <tr>
                      <td className="mono">H200 (SXM)</td>
                      <td className="mono">132 · 228 KB</td>
                      <td className="mono">989 TFLOP/s</td>
                      <td className="mono">141 GB HBM3e · 4.8 TB/s</td>
                      <td className="mono">~206 FLOP/B</td>
                    </tr>
                    <tr>
                      <td className="mono">B200 (SXM)</td>
                      <td className="mono">148 · 228 KB (+256 KB TMEM)</td>
                      <td className="mono">~2,250 TFLOP/s</td>
                      <td className="mono">192 GB HBM3e · 8.0 TB/s</td>
                      <td className="mono">~281 FLOP/B</td>
                    </tr>
                  </tbody>
                </table>
              </Callout>
            </>
          ),
          terms: ['HBM3', 'On-Chip SRAM', 'Shared Memory', 'Streaming Multiprocessor (SM)', 'Ridge Point'],
        },
        {
          id: 'standard-attention-hbm-wall',
          title: 'Why Standard Attention Starves on HBM',
          subtitle: 'Three unfused PyTorch kernels materialize O(N²) intermediates S and P in slow HBM3',
          tag: 'The O(N²) Bottleneck',
          takeaway:
            'Standard Attention materializes the entire N×N matrices S and P in off-chip HBM: at N = 64K with 32 heads in BF16, S alone consumes 256 GiB — instant OOM and >1 TiB of memory traffic!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StandardAttentionHbmWallSvg />
              <MetricChart
                title="Size of ONE N×N Attention Matrix S (H = 32 Heads, Batch = 1, BF16 = 2 B)"
                defaultScale="log"
                items={[
                  {
                    label: 'N = 2,048 (2K)',
                    sublabel: '32 × 2,048² × 2 B',
                    value: 0.25,
                    displayValue: '256 MiB',
                    tone: 'ok',
                  },
                  {
                    label: 'N = 8,192 (8K)',
                    sublabel: '32 × 8,192² × 2 B',
                    value: 4,
                    displayValue: '4.0 GiB',
                    tone: 'accent',
                  },
                  {
                    label: 'N = 32,768 (32K)',
                    sublabel: 'S + P = 128 GiB > 80 GB H100!',
                    value: 64,
                    displayValue: '64.0 GiB (OOM)',
                    tone: 'warn',
                  },
                  {
                    label: 'N = 65,536 (64K)',
                    sublabel: '3.2× an entire 80 GB H100 just for S!',
                    value: 256,
                    displayValue: '256 GiB (OOM)',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: A GPU 'kernel' is a function launched by the CPU host across GPU SMs. Between separate PyTorch kernels, on-chip SRAM is discarded — outputs MUST be written to HBM and re-read by the next kernel."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>GPU kernel</strong> is a compiled parallel function launched by the CPU onto the GPU’s SMs. Because PyTorch executes operations eagerly one-by-one by default, standard Scaled Dot-Product Attention launches at least 3–5 separate GPU kernels:
              </p>
              <ol>
                <li><code>S = (Q @ K.transpose(-2, -1)) * scale</code> — reads <MathFormula tex="Q, K" /> from HBM, writes <MathFormula tex="S \in \mathbb{R}^{N \times N}" /> to HBM.</li>
                <li><code>S = S.masked_fill(causal_mask, -inf)</code> — reads <MathFormula tex="N^2" /> from HBM, writes <MathFormula tex="N^2" /> back to HBM.</li>
                <li><code>P = torch.softmax(S, dim=-1)</code> — reads <MathFormula tex="S" /> from HBM (often upcast to FP32 for stability), writes <MathFormula tex="P \in \mathbb{R}^{N \times N}" /> to HBM.</li>
                <li><code>O = P @ V</code> — reads <MathFormula tex="P" /> (<MathFormula tex="N^2" />) and <MathFormula tex="V" /> from HBM, writes <MathFormula tex="O" /> to HBM.</li>
              </ol>
              <p>
                Check the math at <MathFormula tex="N = 65{,}536" /> (64K context), <MathFormula tex="H = 32" /> heads, batch size 1, BF16 (2 bytes):
              </p>
              <MathFormula
                tex="\text{Bytes}(S) = 32 \times (65{,}536)^2 \times 2\text{ B} = 274{,}877{,}906{,}944\text{ B} = 256\text{ GiB}"
                display
              />
              <p>
                That is <strong>256 GiB for a single layer’s score matrix <MathFormula tex="S" /> alone</strong> — before storing <MathFormula tex="P" />, model weights, or gradients! And across writing <MathFormula tex="S" />, masking, softmaxing, and reading <MathFormula tex="P" />, HBM moves <strong>over 1 TiB</strong> of temporary data just to produce an output tensor <MathFormula tex="O" /> that is only <MathFormula tex="32 \times 65{,}536 \times 128 \times 2\text{ B} = 512\text{ MiB}" />.
              </p>
              <Callout kind="pitfall" title="The Quadratic Wall Is Memory I/O, Not Just FLOPs">
                Even at moderate sequence lengths like <MathFormula tex="N = 4{,}096" /> where <MathFormula tex="S" /> fits inside 80 GB HBM, profiling eager PyTorch attention reveals that the memory-bound mask + softmax + dropout kernels consume the majority of wall-clock time while Tensor Cores sit idle waiting on HBM3.
              </Callout>
            </>
          ),
          terms: ['GPU Kernel', 'Standard Attention', 'O(N²) HBM Traffic', 'OOM (Out of Memory)'],
          references: [
            {
              label: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
              authors: 'Tri Dao, Daniel Y. Fu, Stefano Ermon, Atri Rudra, Christopher Ré',
              venue: 'NeurIPS',
              year: 2022,
              note: 'Section 2: HBM access analysis of Standard Attention.',
            },
          ],
        },
        {
          id: 'why-naive-tiling-fails-softmax',
          title: 'Why Naive Tiling Fails for Softmax',
          subtitle: 'GEMM tiles cleanly via associative addition — Softmax couples every column through the global row max and sum',
          tag: 'The Algorithmic Obstacle',
          fragments: 2,
          takeaway:
            'To avoid writing S and P to HBM we must fuse QKᵀ, Softmax, and PV inside tiny SRAM tiles — but Softmax’s global max m and denominator Σ exp(sⱼ − m) appear to require seeing the entire row first.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <WhyNaiveTilingFailsSoftmaxSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Obstacle 1: Numerical Overflow (Why Safe Softmax Exists)
                    </div>
                    <div style={{ margin: '0.2rem 0' }}>
                      <MathFormula tex="\text{softmax}(s)_j = \frac{e^{s_j - m}}{\sum_{k=1}^{N} e^{s_k - m}}, \quad m = \max_{1 \le k \le N} s_k" />
                    </div>
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Without subtracting row max <MathFormula tex="m" />, even <MathFormula tex="s_j = 89" /> overflows FP32 (<MathFormula tex="e^{89} > 3.4 \times 10^{38}" />) and <MathFormula tex="s_j = 12" /> overflows FP16 (<MathFormula tex="e^{12} > 65{,}504" />), producing <code>NaN</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Obstacle 2: 3-Pass Standard Safe Softmax
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Naive safe softmax makes <strong>three passes</strong> over every row of <MathFormula tex="S" />: (1) scan all <MathFormula tex="N" /> logits to find <MathFormula tex="m" />, (2) scan again to sum <MathFormula tex="\ell = \sum e^{s_k - m}" />, (3) divide each entry by <MathFormula tex="\ell" />. When <MathFormula tex="N = 64\text{K}" />, a block of <MathFormula tex="B_r" /> query rows (<MathFormula tex="B_r \times N" /> scores) — or even a single full row — does not fit in 228 KB SMEM!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Anyone who has written a tiled matrix multiply asks the obvious question: <em>“Why not just compute a 128×128 tile of <MathFormula tex="S_{ij} = Q_i K_j^T" />, apply softmax to that tile, multiply by <MathFormula tex="V_j" />, and add it into <MathFormula tex="O_i" />?”</em>
              </p>
              <p>
                Because <strong>softmax is not linear across column blocks</strong>! If Tile 1 contains logits <code>[2, 4]</code> and Tile 2 later reveals <code>[6, 2]</code>, then every probability you computed in Tile 1 was shifted by the wrong maximum (4 instead of 6) and divided by an incomplete denominator (missing Tile 2’s contribution).
              </p>
              <Callout kind="invariant" title="The Key Insight We Need">
                To fuse all of attention into one single-pass SRAM kernel, we need a way to <strong>retroactively fix</strong> our earlier partial sum <MathFormula tex="\ell" /> and earlier output accumulator <MathFormula tex="\tilde{O}" /> whenever a later tile reveals a larger maximum — <em>without ever re-reading the earlier tile!</em>
              </Callout>
            </>
          ),
          terms: ['Safe Softmax', 'Global Row Maximum', 'Softmax Normalization Coupling'],
        },
        {
          id: 'online-softmax-worked-example',
          title: 'Online Softmax: Exact Single-Pass Rescaling',
          subtitle: 'Milakov & Gimelshein (2018) — worked 2-block numerical proof on [2, 4] followed by [6, 2]',
          tag: 'Exact Mathematical Identity',
          takeaway:
            'Multiplying the previous running sum ℓ_old by exp(m_old − m_new) retroactively re-centers every earlier exponential to the new global max in O(1) — zero second pass, zero approximation error.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Online Softmax Recurrence (Exact One-Pass Update)"
                steps={[
                  {
                    label: 'Track running max & rescaled denominator across blocks',
                    tex: 'm_{\\text{new}} = \\max(m_{\\text{old}},\\; m_{\\text{tile}}), \\qquad \\ell_{\\text{new}} = \\ell_{\\text{old}} \\cdot e^{m_{\\text{old}} - m_{\\text{new}}} + \\sum_{j \\in \\text{tile}} e^{s_j - m_{\\text{new}}}',
                    note: 'Because e^(s_j − m_old) · e^(m_old − m_new) = e^(s_j − m_new), every previous term is shifted to the exact new max automatically!',
                  },
                ]}
              />
              <StateTrace
                title="Worked 2-Block Trace: Full Row s = [2, 4 | 6, 2] (Ground Truth: m = 6, ℓ = e⁻⁴ + e⁻² + 1 + e⁻⁴ = 1.171967)"
                columns={['Online Softmax Variable', 'Current Value', 'Update Rule']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Start before streaming any tiles: running max is −∞ and running normalizer is 0.',
                    state: {
                      'Active Tile': 'none',
                      'Running max (m)': '−∞',
                      'Rescale α = exp(m_old − m_new)': '—',
                      'Tile sum Σ exp(sⱼ − m_new)': '0',
                      'Running sum (ℓ)': '0.000000',
                    },
                  },
                  {
                    label: 'Tile 1: [2, 4]',
                    summary: 'Stream Tile 1 = [2, 4]. Local max is 4, so m₁ = 4. Compute e^(2−4) + e^(4−4) = e⁻² + 1 = 1.135335.',
                    state: {
                      'Active Tile': '[2, 4]  (tile max = 4)',
                      'Running max (m)': '4',
                      'Rescale α = exp(m_old − m_new)': 'exp(−∞ − 4) = 0',
                      'Tile sum Σ exp(sⱼ − m_new)': 'e⁻² + e⁰ = 1.135335',
                      'Running sum (ℓ)': '1.135335',
                    },
                  },
                  {
                    label: 'Tile 2: [6, 2] (New Max!)',
                    summary: 'Surprise! Tile 2 contains 6 > 4. Rescale ℓ₁ by α = e^(4−6) = e⁻² ≈ 0.135335, then add Tile 2’s sum (1 + e⁻⁴).',
                    status: 'ok',
                    state: {
                      'Active Tile': '[6, 2]  (tile max = 6)',
                      'Running max (m)': '6',
                      'Rescale α = exp(m_old − m_new)': 'e^(4−6) = e⁻² = 0.135335',
                      'Tile sum Σ exp(sⱼ − m_new)': 'e⁰ + e⁻⁴ = 1.018316',
                      'Running sum (ℓ)': '1.135335 × 0.135335 + 1.018316 = 1.171967 (EXACT!)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the algebra by expanding Step 3 symbolically:
              </p>
              <MathFormula
                tex="\ell_2 = \underbrace{(e^{2-4} + e^{4-4})}_{\ell_1} \cdot e^{4-6} + (e^{6-6} + e^{2-6}) = e^{2-6} + e^{4-6} + e^{6-6} + e^{2-6} = e^{-4} + e^{-2} + 1 + e^{-4} \approx 1.171967"
                display
              />
              <p>
                It is an <strong>exact algebraic identity</strong>! Notice two crucial properties:
              </p>
              <ul>
                <li>Because <MathFormula tex="m_{\text{new}} \ge m_{\text{old}}" />, the exponent <MathFormula tex="m_{\text{old}} - m_{\text{new}} \le 0" />, so the rescale factor <MathFormula tex="\alpha = e^{m_{\text{old}} - m_{\text{new}}} \in (0, 1]" /> <strong>never overflows</strong>!</li>
                <li>The exact same rescaling applies to the weighted value sum <MathFormula tex="\tilde{O} = \sum_j e^{s_j - m} v_j" />! Whenever <MathFormula tex="m" /> increases, we multiply the entire accumulated output vector <MathFormula tex="\tilde{O}_i" /> by the exact same scalar <MathFormula tex="\alpha = e^{m_{\text{old}} - m_{\text{new}}}" /> and add <MathFormula tex="\tilde{P}_{ij} V_j" />. That is the entire mathematical engine of FlashAttention!</li>
              </ul>
              <Callout kind="research" title="Origin of Online Softmax (2018)">
                Maxim Milakov &amp; Natalia Gimelshein (NVIDIA, 2018) originally introduced Online Softmax to reduce standalone softmax from 3 memory passes to 2 passes (and fuse max+sum into 1 pass). Four years later, Tri Dao et al. (NeurIPS 2022) extended this exact rescaling trick to fuse <MathFormula tex="QK^T" />, softmax, and <MathFormula tex="PV" /> inside SRAM in a single pass.
              </Callout>
            </>
          ),
          terms: ['Online Softmax', 'Running Max', 'Rescaling Factor'],
          references: [
            {
              label: 'Online normalizer calculation for softmax',
              authors: 'Maxim Milakov, Natalia Gimelshein',
              venue: 'arXiv:1805.02867',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-online-softmax',
          title: 'Retrieval Check: HBM Wall & Online Softmax',
          subtitle: 'Verify your mental model before diving into FlashAttention’s tiled loop',
          tag: 'Predict → Observe → Explain',
          visual: (
            <CheckQuestion
              scenario="A row of attention logits is streamed in two SRAM tiles: Tile 1 = [3, 5] followed by Tile 2 = [5, 1]. After Tile 1, the kernel holds m₁ = 5, ℓ₁ = e⁻² + 1 ≈ 1.135, and unnormalized output Õ₁ = e⁻²v₁ + v₂."
              prompt="When Tile 2 = [5, 1] arrives in SRAM, what happens to the rescaling factor α = exp(m₁ − m₂) and to the previously accumulated Õ₁?"
              options={[
                {
                  id: 'a',
                  label: 'We must reload Tile 1 from HBM because Tile 2 contains a smaller logit (1) than Tile 1',
                  detail: 'Smaller values invalidate the earlier running denominator.',
                },
                {
                  id: 'b',
                  label: 'α = 1.0 — Õ₁ stays unchanged, and we add e⁰v₃ + e⁻⁴v₄ directly into Õ₁',
                  detail: 'Since m₂ = max(5, 5) = 5, α = exp(5 − 5) = 1.0.',
                },
                {
                  id: 'c',
                  label: 'α = exp(5 − 1) = e⁴ ≈ 54.6 — we scale Õ₁ up by e⁴ before accumulating Tile 2',
                  detail: 'Rescaling uses the difference against the minimum logit.',
                },
                {
                  id: 'd',
                  label: 'Online Softmax introduces ~2% approximation error whenever adjacent tiles share the same max',
                  detail: 'Equal maxima cause double-counting in the denominator ℓ.',
                },
              ]}
              correctId="b"
              explanation="Because Tile 2’s local max is 5, the new running max stays m₂ = max(5, 5) = 5. Therefore α = exp(5 − 5) = exp(0) = 1.0! Õ₁ and ℓ₁ are already centered at m = 5, so we simply add Tile 2’s shifted contributions (e^(5−5)v₃ + e^(1−5)v₄ = v₃ + e⁻⁴v₄) with zero HBM reloads and zero approximation error."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (b) is correct:</strong> The update rule is <MathFormula tex="m_2 = \max(m_1, m_{\text{tile}}) = \max(5, 5) = 5" />, so <MathFormula tex="\alpha = e^{m_1 - m_2} = e^{5 - 5} = 1.0" />. Because the running max did not increase, <MathFormula tex="\tilde{O}_1" /> and <MathFormula tex="\ell_1" /> are already centered at the true max 5; we simply add Tile 2’s contributions <MathFormula tex="e^{5-5}v_3 + e^{1-5}v_4" /> with zero rescaling and zero HBM reload.
              </p>
              <p>
                <strong>Why the distractors fail:</strong>
              </p>
              <ul>
                <li><strong>(a)</strong> confuses smaller logits with larger ones: a smaller logit (1 &lt; 5) cannot shift the running maximum, so earlier exponentials remain exact.</li>
                <li><strong>(c)</strong> subtracts the tile minimum (1) instead of the new running max (5), giving <MathFormula tex="e^{4}" /> — which violates the invariant <MathFormula tex="m_1 - m_2 \le 0 \implies \alpha \in (0, 1]" /> and risks FP overflow.</li>
                <li><strong>(d)</strong> is false: Online Softmax is an exact algebraic identity whether consecutive tiles share a max or not; equal maxima just simplify <MathFormula tex="\alpha" /> to 1.</li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'flashattention-mechanism',
      number: '5.1.2',
      title: 'FlashAttention-1, Backward Recomputation & FlashAttention-2',
      depth: 'mechanism',
      summary:
        'How FlashAttention fuses QKᵀ, Online Softmax, and PV inside on-chip SRAM, why recomputing S and P during backpropagation is both faster and 10×+ more memory efficient, how FlashAttention-2 doubles utilization, and how FlashDecoding unlocks long-context decode.',
      prerequisites: [
        'Section 5.1.1 (HBM vs. SRAM bandwidth cliff, Online Softmax rescaling)',
        'Chapter 3 (Reverse-mode autodiff & activation checkpointing)',
      ],
      terms: [
        'FlashAttention',
        'SRAM Tiling',
        'Log-Sum-Exp (Lᵢ)',
        'Backward Recomputation',
        'Thread Block & Warp',
        'FlashAttention-2',
        'FlashDecoding (Split-K)',
      ],
      slides: [
        {
          id: 'flashattention-tiling-algorithm',
          title: 'FlashAttention Tiling: Keeping S & P Inside SRAM',
          subtitle: 'Bᵣ query rows × B_c key/value rows (Tᵣ = ⌈N/Bᵣ⌉, T_c = ⌈N/B_c⌉); tilde (P̃, Õ) denotes unnormalized values before ÷ ℓᵢ',
          tag: 'Fused SRAM Tiling',
          fragments: 2,
          takeaway:
            'FlashAttention streams Bᵣ×d blocks of Q and B_c×d blocks of K, V into on-chip SRAM, computes Sᵢⱼ and online-rescaled Õᵢ entirely on-chip, and writes ONLY Oᵢ and scalar Lᵢ back to HBM — achieving the Hong–Kung Ω(N²d²/M) I/O lower bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FlashAttentionTilingFlowSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      IO Complexity &amp; Optimality (Theorems 2 &amp; 3)
                    </div>
                    <div style={{ margin: '0.15rem 0' }}>
                      <MathFormula tex="\text{Standard: } \Theta(Nd + N^2) \;\longrightarrow\; \text{FlashAttn: } \Theta\!\left(\frac{N^2 d^2}{M}\right) \;\;(d \le M \le Nd)" />
                    </div>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="M" /> is SMEM capacity in <strong>elements</strong> (<MathFormula tex="M \approx 114\text{K}" /> BF16 elements on 228 KB H100; if <MathFormula tex="M \ge Nd" />, I/O collapses to <MathFormula tex="\Theta(Nd)" />). For <MathFormula tex="d = 64" />, <MathFormula tex="d^2/M \ll 1" />, matching the Hong–Kung <MathFormula tex="\Omega(N^2 d^2 / M)" /> lower bound!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Exact Output — Zero Approximation!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Tile sizes <MathFormula tex="B_r, B_c" /> split <MathFormula tex="Q" /> into <MathFormula tex="T_r = \lceil N/B_r \rceil" /> query blocks and <MathFormula tex="K,V" /> into <MathFormula tex="T_c = \lceil N/B_c \rceil" /> key/value blocks. Unnormalized <MathFormula tex="\tilde{P}_{ij}, \tilde{O}_i" /> stay exact in registers until final <MathFormula tex="O_i = \tilde{O}_i / \ell_i" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Symbol Glossary:</strong> <MathFormula tex="B_r" /> = query-row block height, <MathFormula tex="B_c" /> = key/value-column block width, <MathFormula tex="T_r = \lceil N / B_r \rceil" /> and <MathFormula tex="T_c = \lceil N / B_c \rceil" /> are the block counts, and the tilde (<MathFormula tex="\tilde{P}_{ij}, \tilde{O}_i" />) marks unnormalized values prior to dividing by <MathFormula tex="\ell_i" />.
              </p>
              <p>
                Check the SMEM budget on an H100 SM (228 KB Shared Memory per block, <MathFormula tex="M \approx 114{,}000" /> BF16 elements):
              </p>
              <ul>
                <li>Tile <MathFormula tex="Q_i" /> (<MathFormula tex="128 \times 64" /> BF16): <strong>16 KB</strong></li>
                <li>Tile <MathFormula tex="K_j" /> (<MathFormula tex="128 \times 64" /> BF16): <strong>16 KB</strong></li>
                <li>Tile <MathFormula tex="V_j" /> (<MathFormula tex="128 \times 64" /> BF16): <strong>16 KB</strong></li>
                <li>Tile <MathFormula tex="S_{ij}" /> (<MathFormula tex="128 \times 128" /> FP32): <strong>64 KB</strong> (or kept directly in on-chip registers!)</li>
                <li>Output accumulator <MathFormula tex="\tilde{O}_i" /> (<MathFormula tex="128 \times 64" /> FP32): <strong>32 KB</strong> in on-chip registers!</li>
              </ul>
              <p>
                <strong>Extending our worked 2-block trace to 2D output <MathFormula tex="\tilde{O}_i" />:</strong> Using the exact logits <MathFormula tex="s = [2, 4 \mid 6, 2]" /> from Section 5.1.1, suppose <MathFormula tex="V_0 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}" /> and <MathFormula tex="V_1 = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}" />:
              </p>
              <ul>
                <li>After Tile 1 (<MathFormula tex="m_1 = 4, \ell_1 = e^{-2} + 1" />): <MathFormula tex="\tilde{O}^{(1)} = e^{-2}[1,0] + 1[0,1] = [0.135335,\; 1.000000]" />.</li>
                <li>Tile 2 arrives (<MathFormula tex="m_2 = 6, \alpha = e^{4-6} = e^{-2} \approx 0.135335" />): rescale <MathFormula tex="\tilde{O}^{(1)}" /> by <MathFormula tex="\alpha" /> and add <MathFormula tex="\tilde{P}_2 V_1 = 1[1,1] + e^{-4}[0,2]" /> → <MathFormula tex="\tilde{O}^{(2)} = [0.018316 + 1,\; 0.135335 + 1 + 0.036631] = [1.018316,\; 1.171967]" />.</li>
                <li>Epilogue division: <MathFormula tex="O = \tilde{O}^{(2)} / \ell_2 = [1.018316 / 1.171967,\; 1.171967 / 1.171967] = [0.8689,\; 1.0000]" /> — identical to full-row softmax!</li>
              </ul>
              <Callout kind="research" title="Theorem 3: Asymptotic I/O Optimality (Hong–Kung 1981)">
                Using the Hong–Kung (STOC 1981) red-blue pebble game lower bound on matrix multiplication / exact attention under fast memory size <MathFormula tex="M" /> (<MathFormula tex="d \le M \le Nd" />), Dao et al. (Theorem 3) prove that <strong>no exact attention algorithm</strong> can achieve fewer than <MathFormula tex="\Omega(N^2 d^2 / M)" /> HBM accesses asymptotically! (And when <MathFormula tex="M \ge Nd" />, the entire head fits on-chip so I/O reduces to <MathFormula tex="\Theta(Nd)" />.)
              </Callout>
              <Callout kind="production" title="Causal Masking Gives Another Free 2× Speedup">
                In autoregressive LLMs (GPT, Llama, Claude), token <MathFormula tex="i" /> cannot attend to future token <MathFormula tex="j > i" />. For any block where all keys are strictly in the future (<MathFormula tex="j_{\min} > i_{\max}" />), FlashAttention skips loading <MathFormula tex="K_j, V_j" /> and computing <MathFormula tex="S_{ij}" /> completely — instantly cutting both FLOPs and HBM traffic in half!
              </Callout>
            </>
          ),
          terms: ['FlashAttention', 'IO Complexity', 'SRAM Tiling', 'Causal Block Skipping'],
          references: [
            {
              label: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
              authors: 'Tri Dao, Daniel Y. Fu, Stefano Ermon, Atri Rudra, Christopher Ré',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 'backward-recomputation-trick',
          title: 'The Backward Pass Paradox: Recomputing Is Faster Than Saving',
          subtitle: 'Saving only O and scalar log-sum-exp Lᵢ (O(N) bytes) beats storing N×N matrices in BOTH memory and speed',
          tag: 'Activation Checkpointing On-Chip',
          fragments: 3,
          takeaway:
            'By storing only the O(N) log-sum-exp vector Lᵢ = mᵢ + ln(ℓᵢ) and recomputing Sᵢⱼ and Pᵢⱼ inside SRAM during backprop, FlashAttention uses 10×–100× less HBM AND runs faster than reading saved P from HBM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Saved Training Activations for Backward Pass (N = 32,768, H = 32 Heads, d = 64)"
                defaultScale="log"
                items={[
                  {
                    label: 'Standard Attention (Save S & P)',
                    sublabel: '2 × 32 × 32,768² × 2 B (BF16)',
                    value: 131072,
                    displayValue: '128.0 GiB (OOM!)',
                    tone: 'danger',
                  },
                  {
                    label: 'FlashAttention (Save Q, K, V, O)',
                    sublabel: '4 × 32 × 32,768 × 64 × 2 B',
                    value: 512,
                    displayValue: '512 MiB',
                    tone: 'accent',
                  },
                  {
                    label: 'FlashAttention Extra State (L vector)',
                    sublabel: '32 × 32,768 × 4 B (FP32 log-sum-exp)',
                    value: 4,
                    displayValue: '4.0 MiB (32,768× smaller!)',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. What Is Log-Sum-Exp Lᵢ?
                    </div>
                    <div style={{ margin: '0.15rem 0' }}>
                      <MathFormula tex="L_i = m_i + \ln(\ell_i)" />
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      One single FP32 scalar per query row! It collapses both <MathFormula tex="m_i" /> and <MathFormula tex="\ell_i" /> into one number: <MathFormula tex="P_{ij} = \exp(S_{ij} - L_i)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Recompute Pᵢⱼ in SRAM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      During backprop, the kernel streams <MathFormula tex="Q_i, K_j, V_j, dO_i" /> into SRAM, recomputes <MathFormula tex="S_{ij} = Q_i K_j^T / \sqrt{d}" />, and recovers exact <MathFormula tex="P_{ij} = \exp(S_{ij} - L_i)" /> in <strong>one line</strong> — zero <MathFormula tex="N^2" /> HBM reads!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Why More FLOPs = Faster!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Recall Ch 3 activation checkpointing normally trades <em>speed for memory</em>. Here, recomputing <MathFormula tex="S_{ij}" /> on 989 TFLOP/s Tensor Cores is <strong>faster than reading saved <MathFormula tex="P" /> over 3.35 TB/s HBM3</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the log-sum-exp identity <MathFormula tex="P_{ij} = \exp(S_{ij} - L_i)" />:
              </p>
              <MathFormula
                tex="\exp(S_{ij} - L_i) = \exp\!\big(S_{ij} - m_i - \ln \ell_i\big) = \frac{e^{S_{ij} - m_i}}{e^{\ln \ell_i}} = \frac{e^{S_{ij} - m_i}}{\ell_i} = P_{ij}"
                display
              />
              <p>
                This means the backward pass does not even need to save <MathFormula tex="m_i" /> and <MathFormula tex="\ell_i" /> separately — storing one FP32 vector <MathFormula tex="L \in \mathbb{R}^{N}" /> per head is sufficient to reconstruct exact probabilities <MathFormula tex="P_{ij}" /> inside SRAM on demand!
              </p>
              <p>
                Writing <MathFormula tex="dX \equiv \partial \mathcal{L} / \partial X" /> for gradients (matching Chapter 3’s <MathFormula tex="\partial \mathcal{L} / \partial x" /> notation), the backward softmax gradient uses the <MathFormula tex="O(N)" /> row dot product <MathFormula tex="D_i = \text{rowsum}(dO_i \odot O_i)" /> to compute <MathFormula tex="dS_{ij} = P_{ij} \odot (dP_{ij} - D_i)" /> inside SRAM tiles.
              </p>
              <p>
                <strong>Why Backward Runs ~2.5–3× Slower &amp; Flips Loop Order:</strong> Forward FlashAttention executes 2 Tensor Core GEMMs (<MathFormula tex="QK^T" /> and <MathFormula tex="PV" />). Backward executes <strong>5 GEMMs</strong>: recomputing <MathFormula tex="S = QK^T" />, then computing <MathFormula tex="dV = P^T dO" />, <MathFormula tex="dP = dO \cdot V^T" />, <MathFormula tex="dQ = dS \cdot K" />, and <MathFormula tex="dK = dS^T \cdot Q" />. Moreover, while FA-2 forward uses a Q-outer loop, backward flips back to a <strong>KV-outer loop</strong> (<MathFormula tex="K_j, V_j" /> outer, <MathFormula tex="Q_i" /> inner): pinning <MathFormula tex="dK_j, dV_j" /> in registers avoids slow global HBM <code>atomicAdd</code> write contention on <MathFormula tex="dK, dV" /> (requiring only one atomic reduction on <MathFormula tex="dQ" />).
              </p>
              <Callout kind="invariant" title="Breaking the Classic Memory-vs-Compute Tradeoff">
                Normally, gradient checkpointing (Ch 3) costs ~33% extra runtime to save memory. FlashAttention’s backward recomputation is a rare <strong>strict Pareto improvement</strong>: it simultaneously eliminates <MathFormula tex="O(N^2)" /> HBM activation storage AND speeds up the backward pass by 2–4×!
              </Callout>
            </>
          ),
          terms: ['Log-Sum-Exp (Lᵢ)', 'Backward Recomputation', 'Activation Memory'],
          references: [
            {
              label: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
              authors: 'Tri Dao, Daniel Y. Fu, Stefano Ermon, Atri Rudra, Christopher Ré',
              venue: 'NeurIPS',
              year: 2022,
              note: 'Section 3.1 & Appendix B: Selective recomputation using Lᵢ.',
            },
          ],
        },
        {
          id: 'flashattention-2-and-flashdecoding',
          title: 'FlashAttention-2 & FlashDecoding: Loop Order & Split-K',
          subtitle: 'Dao (ICLR 2024) — fixing FA-1’s loop order, warp sync, and single-token decode SM starvation',
          tag: 'Parallelism & Work Partitioning',
          fragments: 2,
          takeaway:
            'FlashAttention-2 swaps to Q-outer / KV-inner to keep Õᵢ in registers and parallelize across sequence length N; FlashDecoding adds Split-K across KV blocks so batch=1 long-context decode saturates all 132 SMs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fa1VsFa2LoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Quick GPU Primer: Thread Blocks &amp; Warps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A GPU schedules work in <strong>Thread Blocks</strong> (one per SM tile). Inside a block, threads run in lockstep groups of 32 called <strong>Warps</strong>. FA-1 split <MathFormula tex="K,V" /> across 4 warps (requiring slow SMEM sync to sum partial <MathFormula tex="O_i" />); FA-2 splits <MathFormula tex="Q_i" /> rows across warps so each warp owns independent output rows with <strong>zero inter-warp communication</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why FlashDecoding Exists (Autoregressive Decode)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At batch=1 decode with <MathFormula tex="N_q = 1" />, GQA-grouped FA-2 launches only <strong>8 KV-head blocks</strong> (ungrouped launches 32 Q-head blocks, reading KV 4× redundantly) — both starve a 132-SM H100! <strong>FlashDecoding</strong> splits the 128K KV cache across SMs (<em>Split-K</em>) and merges <MathFormula tex="(O_p, L_p)" /> via log-sum-exp (extended by <strong>FlashInfer</strong> in Ch 10).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Tri Dao’s <strong>FlashAttention-2 (ICLR 2024)</strong> identified three concrete hardware inefficiencies in FlashAttention-1 and achieved an immediate ~2× speedup (reaching 50–73% of theoretical peak Tensor Core FLOP/s on A100):
              </p>
              <ol>
                <li><strong>Fewer non-matmul FLOPs:</strong> Tensor Cores are 16× faster than regular FP32 vector ALUs (e.g., 989 TFLOP/s BF16 vs. 67 TFLOP/s FP32 on H100). FA-1 divided by <MathFormula tex="\ell_i" /> inside every inner loop iteration; FA-2 keeps <MathFormula tex="\tilde{O}_i" /> unnormalized throughout the inner loop and divides by <MathFormula tex="\ell_i" /> only once at the very end.</li>
                <li><strong>Swapped loop order (Q-outer, KV-inner) &amp; Sequence-Length Parallelism:</strong> In FA-1, each thread block iterated over all <MathFormula tex="Q" /> blocks (reading and rewriting <MathFormula tex="O_i" /> to HBM repeatedly) and parallelized only across <code>batch × heads</code>. At long sequence lengths (small batch size, e.g., <code>B=1, H=32</code>), only 32 thread blocks ran on 108–132 SMs! FA-2 assigns each <MathFormula tex="Q_i" /> block its own independent thread block, keeping <MathFormula tex="\tilde{O}_i" /> pinned in registers and saturating every SM.</li>
                <li><strong>Better intra-block warp partitioning (Split-Q vs. Split-K):</strong> Giving each warp its own slice of <MathFormula tex="Q_i" /> eliminates shared-memory synchronization and atomic/reduction overhead between warps.</li>
              </ol>
              <Callout kind="production" title="FlashDecoding &amp; FlashInfer (Ch 10 Bridge)">
                In production LLM serving, decode has <MathFormula tex="N_q = 1" /> (one new token per request) attending to a long KV cache (<MathFormula tex="N_{kv} = 32\text{K}\text{–}128\text{K}" />). With Llama-3-8B GQA (32 Q heads, 8 KV heads), ungrouped FA-2 launches <MathFormula tex="B \times H_q = 32" /> blocks (4× redundant KV reads), while GQA-grouped decode launches only <MathFormula tex="B \times H_{kv} = 8" /> blocks — both leave most of H100’s 132 SMs idle! FlashDecoding (Split-K across <MathFormula tex="N_{kv}" />) combines <MathFormula tex="L_{\text{total}} = \text{logsumexp}(L_1, \dots, L_P)" /> and <MathFormula tex="O = \sum_p e^{L_p - L_{\text{total}}} O_p" /> to saturate HBM3; Chapter 10 shows how <strong>FlashInfer</strong> generalizes this over non-contiguous PagedAttention KV blocks.
              </Callout>
            </>
          ),
          terms: ['Thread Block', 'Warp', 'FlashAttention-2', 'Split-Q Partitioning', 'FlashDecoding (Split-K)'],
          references: [
            {
              label: 'FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning',
              authors: 'Tri Dao',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'Flash-Decoding for long-context inference',
              authors: 'Tri Dao, Daniel Haziza, Francisco Massa, Grigory Sizov',
              venue: 'Stanford CRFM / PyTorch Blog',
              year: 2023,
            },
          ],
        },
        {
          id: 'lab-flashattention-tiling',
          title: 'Interactive Lab: Standard Attention vs. FlashAttention-2 Tiling',
          subtitle: 'Sweep sequence length N (2K → 128K) and tile size Bᵣ×B_c to watch HBM spills vanish',
          tag: 'Interactive Simulator',
          takeaway:
            'Test N = 131,072 (128K) under Standard vs. FlashAttention-2: O(N²) HBM storage collapses from 32 GiB/head (1,024 GiB OOM!) to 0 bytes, and doubling tile size 64×64 → 128×128 cuts KV HBM traffic in half.',
          visual: <FlashAttentionTilingLab />,
          notes: (
            <>
              <p>
                <strong>Experiments to try in the lab:</strong>
              </p>
              <ol>
                <li>Select <strong>Standard HBM Attention</strong> and step <MathFormula tex="N" /> from <code>2,048</code> to <code>131,072</code>. Watch <MathFormula tex="S" /> grow quadratically until a single head alone hits <strong>32.0 GiB</strong> (and a 32-head layer explodes past 1,000 GiB — 12.8× an 80 GB H100!).</li>
                <li>Switch to <strong>FlashAttention-2 SRAM Tiling</strong> and step through all 4 tile stages. Notice how <code>S</code> and <code>P</code> occupy <strong>0 bytes</strong> in HBM, while the Online Softmax registers rescale <code>[2, 4]</code> → <code>[6, 2]</code> in-place via <MathFormula tex="\alpha = e^{-2} \approx 0.1353" />.</li>
                <li>Toggle <strong>Tile Size</strong> from <code>64×64</code> to <code>128×128</code>. Because doubling <MathFormula tex="B_r" /> halves the number of outer query blocks <MathFormula tex="T_r = N / B_r" />, each <MathFormula tex="K, V" /> tile is read from HBM half as many times — cutting total HBM I/O by <strong>2×</strong> (from ~12× to ~24× reduction vs. Standard) while staying comfortably inside H100’s 228 KB SM SRAM!</li>
              </ol>
            </>
          ),
          terms: ['FlashAttention-2', 'SRAM Tile Size', 'Online Softmax', 'HBM I/O Reduction'],
        },
        {
          id: 'check-flashattention-mechanism',
          title: 'Retrieval Check: Recomputation & Decode Parallelism',
          subtitle: 'Diagnose a real-world inference latency bottleneck on a 132-SM NVIDIA H100',
          tag: 'Predict → Observe → Explain',
          visual: (
            <CheckQuestion
              scenario="You deploy Llama-3-8B (32 query heads, 8 KV heads via GQA) on a single 132-SM H100 serving a batch=1 user with a 64K-token prompt. Prefill hits 70% GPU utilization with FlashAttention-2, but autoregressive decode runs 6× slower than HBM3 bandwidth predicts."
              prompt="Why is vanilla FlashAttention-2 under-utilizing the H100 during batch=1 64K decode, and what fixes it?"
              options={[
                {
                  id: 'a',
                  label: 'During decode, S = QKᵀ becomes 64K × 64K and overflows 80 GB HBM3 across all 132 SMs',
                  detail: 'Decode materializes a quadratic matrix at every generation step.',
                },
                {
                  id: 'b',
                  label: 'Backward recomputation of log-sum-exp Lᵢ accidentally runs during inference and stalls HBM3',
                  detail: 'Lᵢ vector allocation consumes 64 GB of HBM memory.',
                },
                {
                  id: 'c',
                  label: 'Q-outer FA-2 launches only 8 KV-grouped (or 32 ungrouped) blocks, starving 132 SMs until Split-K fixes it',
                  detail: 'FlashDecoding partitions the 64K KV cache across SMs and merges (Oₚ, Lₚ) via log-sum-exp.',
                },
                {
                  id: 'd',
                  label: 'Tile height Bᵣ = 128 overflows H100’s 228 KB SMEM, forcing slow register spills into off-chip HBM3',
                  detail: 'Shrinking Bᵣ to 16 immediately doubles HBM3 bandwidth.',
                },
              ]}
              correctId="c"
              explanation="During decode, only 1 query token is processed per sequence (N_q = 1), so S is just 1 × 64K (tiny!). However, FlashAttention-2’s Q-outer parallelism spawns only B × H_kv = 8 blocks when GQA-grouped (or 32 blocks ungrouped, reading each KV head 4× redundantly) — leaving >75–94% of H100’s 132 SMs idle and unable to saturate the 3.35 TB/s HBM3 bus. FlashDecoding splits the 64K KV cache across many SMs (Split-K) and combines partial outputs via exact log-sum-exp."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (c) is correct:</strong> In single-token decode (<MathFormula tex="N_q = 1, N_{kv} = 64\text{K}" />), FA-2’s Q-outer grid only launches <MathFormula tex="B \times H_{kv} = 8" /> KV-grouped blocks (or <MathFormula tex="B \times H_q = 32" /> ungrouped blocks, reading each KV head 4× redundantly). Either way, most of the H100’s 132 SMs sit idle and cannot saturate 3.35 TB/s HBM3. <strong>FlashDecoding (Split-K)</strong> slices the 64K KV cache across many SMs and merges partial <MathFormula tex="(O_p, L_p)" /> via log-sum-exp — which is why engines like vLLM and SGLang dispatch Split-Q for prefill and Split-K for decode.
              </p>
              <p>
                <strong>Why the distractors fail:</strong>
              </p>
              <ul>
                <li><strong>(a)</strong> confuses prefill with decode: with <MathFormula tex="N_q = 1" />, <MathFormula tex="S" /> is only <MathFormula tex="1 \times 64\text{K}" />, not <MathFormula tex="64\text{K} \times 64\text{K}" />.</li>
                <li><strong>(b)</strong> misunderstands inference vs. training: backward recomputation never runs during inference, and even in training <MathFormula tex="L_i" /> is <MathFormula tex="O(N)" /> (a few MB), not 64 GB.</li>
                <li><strong>(d)</strong> is wrong on SMEM sizing: a <MathFormula tex="128 \times 64" /> or <MathFormula tex="128 \times 128" /> BF16 tile fits comfortably inside H100’s 228 KB SMEM, and shrinking <MathFormula tex="B_r" /> to 16 actually increases HBM KV traffic.</li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'flashattention3-and-flexattention',
      number: '5.1.3',
      title: 'FlashAttention-3 (Hopper Async & FP8) & FlexAttention',
      depth: 'internals',
      summary:
        'How FlashAttention-3 exploits NVIDIA H100 Hopper asynchronous TMA/WGMMA hardware via Warp Specialization and FP8 Hadamard Incoherent Processing, plus how PyTorch FlexAttention compiles arbitrary masks into fused block-sparse kernels.',
      prerequisites: [
        'Section 5.1.2 (FlashAttention-2, Thread Blocks & Warps, SRAM Tiling)',
      ],
      terms: [
        'FlashAttention-3',
        'Warp Specialization',
        'TMA (Tensor Memory Accelerator)',
        'WGMMA',
        'Incoherent Processing (Hadamard Transform)',
        'FlexAttention',
        'BlockMask',
      ],
      slides: [
        {
          id: 'flashattention-3-warp-specialization',
          title: 'FlashAttention-3 on Hopper: Async TMA & Warp Specialization',
          subtitle: 'Shah et al. (NeurIPS 2024) — overlapping data movement, Tensor Core GEMMs, and softmax exp()',
          tag: 'Hopper Silicon Internals',
          fragments: 3,
          takeaway:
            'FlashAttention-2 reaches only ~35% of H100 peak FLOP/s because synchronous loads and softmax stall Tensor Cores; FlashAttention-3 overlaps async TMA loads, async WGMMA matmuls, and ping-pong softmax to reach ~75% peak!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FlashAttention3PipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. TMA (Tensor Memory Accelerator)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Dedicated Hopper hardware DMA engine that copies 2D/3D tensor tiles asynchronously from HBM → SMEM with a single instruction, freeing threads from address arithmetic!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Async WGMMA + Warp Specialization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A 4-warp <em>Warpgroup</em> (128 threads) issues asynchronous <strong>WGMMA</strong> Tensor Core matmuls directly from SMEM. <strong>Producer</strong> warps solely issue TMA loads while <strong>Consumer</strong> warps strictly compute!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Ping-Pong Softmax Overlap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Computing <MathFormula tex="\exp()" /> uses slow Special Function Units (SFUs). Two Consumer warpgroups alternate via hardware barriers: while WG1 runs SFU softmax, WG2 runs WGMMA Tensor Cores!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                When FlashAttention-2 (designed for NVIDIA Ampere A100) was run on Hopper H100, utilization dropped to only <strong>~35% of H100’s 989 TFLOP/s BF16 peak</strong> (~340 TFLOP/s). Why? Because Hopper tripled Tensor Core throughput relative to the SFU’s <code>exp2</code> pipeline (a hardware base-2 exponential instruction scaled by <MathFormula tex="\log_2 e" />) and introduced asynchronous primitives that Ampere-style synchronous kernels could not exploit.
              </p>
              <p>
                <strong>FlashAttention-3 (Shah et al., NeurIPS 2024)</strong> redesigned the kernel around Hopper’s asynchronous execution model:
              </p>
              <ul>
                <li><strong>Producer–Consumer Warp Specialization:</strong> Instead of every warp doing both memory loads and math, Producer warpgroups relinquish unused registers via Hopper’s <code>setmaxnreg</code> PTX instruction (dynamically reallocating register file quota from Producer to Consumer warpgroups) and solely drive TMA loads into a circular SMEM ring buffer, giving Consumer warpgroups larger accumulator tiles.</li>
                <li><strong>Intra- &amp; Inter-Warpgroup Pipelining:</strong> While one Consumer warpgroup executes non-matmul softmax/rescaling on SFUs, the sibling Consumer warpgroup fires async WGMMA on the Tensor Cores — hiding softmax latency almost completely and pushing H100 BF16 attention to <strong>~740 TFLOP/s (~75% peak)</strong>!</li>
              </ul>
              <Callout kind="research" title="Why Hardware-Software Co-Design Matters">
                On H100, a single BF16 WGMMA instruction produces 16× more FLOPs/cycle than the SFU’s <code>exp2</code> pipeline. Without overlapping SFU softmax with WGMMA matmul, Tensor Cores spend over half their time waiting for <code>exp()</code> to finish.
              </Callout>
            </>
          ),
          terms: ['FlashAttention-3', 'Warp Specialization', 'TMA (Tensor Memory Accelerator)', 'WGMMA', 'Ping-Pong Scheduling'],
          references: [
            {
              label: 'FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision',
              authors: 'Jay Shah, Ganesh Bikshandi, Ying Zhang, Vijay Thakkar, Pradeep Ramani, Tri Dao',
              venue: 'NeurIPS',
              year: 2024,
            },
          ],
        },
        {
          id: 'flashattention-3-fp8-incoherent',
          title: 'FP8 Attention & Incoherent Processing (Hadamard Transform)',
          subtitle: 'Unlocking ~1.2 PFLOP/s FP8 attention on H100 while cutting quantization RMSE by 2.6×',
          tag: 'Low-Precision Numerics',
          fragments: 2,
          takeaway:
            'Outlier channels destroy naive FP8 attention accuracy; multiplying Q and K by an orthogonal Hadamard matrix H preserves (QH)(KH)ᵀ = QKᵀ exactly while spreading outlier energy uniformly across channels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fp8IncoherentHadamardSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Block Quantization + Orthogonal Invariance
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      H100 FP8 Tensor Cores double peak throughput to <strong>1,979 TFLOP/s</strong>, but FP8 (E4M3: 1 sign, 4 exponent, 3 mantissa bits, max ±448 — dissected in Ch 6) has coarse precision. Applying a random sign-flipped <strong>Hadamard matrix</strong> <MathFormula tex="H" /> (<MathFormula tex="H H^T = I" />, entries <MathFormula tex="\pm 1/\sqrt{d}" />) spreads giant outlier spikes evenly across all <MathFormula tex="d" /> dimensions before casting to FP8!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Fused O(d log d) Overhead → 2.6× Less Error
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A Walsh–Hadamard transform requires <strong>zero multiplications</strong> — only butterfly additions/subtractions (<MathFormula tex="O(d \log d)" />) fused right inside the SRAM kernel! Combined with per-block scaling, FA-3 cuts FP8 RMSE by <strong>2.6×</strong> and sustains <strong>~1.2 PFLOP/s</strong> on H100.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In large language models (e.g., Llama, GPT, DeepSeek), specific hidden channels develop persistent <strong>activation outliers</strong> with magnitudes 10×–100× larger than neighboring channels (a phenomenon we dissect in depth in Chapter 6: Quantization). When quantizing a <MathFormula tex="Q" /> or <MathFormula tex="K" /> block to 8-bit floating point (FP8 E4M3), the single largest outlier dictates the block’s quantization scale factor, collapsing normal values into just a handful of discrete levels.
              </p>
              <p>
                <strong>Incoherent Processing</strong> (adapted from <strong>QuIP / QuIP#</strong>, post-training weight quantization via incoherence transforms, and fused into FlashAttention-3 by Shah et al., 2024) multiplies both <MathFormula tex="Q" /> and <MathFormula tex="K" /> on the right by a randomized orthogonal matrix <MathFormula tex="M = D H" /> (where <MathFormula tex="D" /> is a random diagonal <MathFormula tex="\pm 1" /> matrix and <MathFormula tex="H" /> is the normalized Hadamard matrix):
              </p>
              <MathFormula
                tex="(Q M)(K M)^T = Q (M M^T) K^T = Q I K^T = Q K^T"
                display
              />
              <p>
                Because <MathFormula tex="M" /> is orthogonal, the inner products in <MathFormula tex="QK^T" /> are <strong>mathematically invariant</strong>, while every outlier’s energy is smeared evenly across all <MathFormula tex="d" /> entries (<MathFormula tex="\ell_\infty" /> norm shrinks by up to <MathFormula tex="\sqrt{d}" />)!
              </p>
              <Callout kind="production" title="FP8 Hardware Layout &amp; Accumulator Quirk on H100">
                Hopper’s FP8 <code>WGMMA</code> instruction expects operand <MathFormula tex="V" /> contiguous along the token/M dimension (<code>MN-major</code>) rather than head-dim contiguous (<code>K-major</code>), and Hopper FP8 <code>WGMMA</code> uses reduced ~22-bit internal accumulation precision (13 mantissa bits vs. IEEE FP32’s 23 bits). FA-3 transposes <MathFormula tex="V" /> in-register using warp matrix load/store instructions (<code>LDSM/STSM</code> — <code>ldmatrix</code>/<code>stmatrix</code>) and promotes accumulators periodically across blocks to preserve long-context accuracy.
              </Callout>
            </>
          ),
          terms: ['FP8 Attention', 'Incoherent Processing', 'Hadamard Transform', 'Outlier Channels'],
          references: [
            {
              label: 'FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision',
              authors: 'Jay Shah, Ganesh Bikshandi, Ying Zhang, Vijay Thakkar, Pradeep Ramani, Tri Dao',
              venue: 'NeurIPS',
              year: 2024,
              note: 'Section 3.3: Block quantization & incoherent processing with Hadamard transforms.',
            },
          ],
        },
        {
          id: 'flexattention-programmable-masks',
          title: 'FlexAttention: Compiling Custom Masks to Fused Kernels',
          subtitle: 'PyTorch 2.5+ (Dong et al., 2024) — ending the combinatorial explosion of custom CUDA attention forks',
          tag: 'Compiler-Generated FlashAttention',
          fragments: 2,
          takeaway:
            'Instead of maintaining 15 brittle CUDA forks for Sliding Window, ALiBi, Soft-Capping, and Packed Documents, FlexAttention compiles a 3-line Python score_mod + sparse BlockMask directly into a fused FlashAttention kernel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FlexAttentionPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Before FlexAttention: The Software Engineering Crisis
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Need <em>Sliding Window + Document Packing + Gemma-2 Logit Soft-Capping</em> together? Either fall back to slow eager PyTorch (OOMing on <MathFormula tex="N^2" /> masks!) or hand-write and maintain a bespoke 2,000-line CUDA forward + backward kernel!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How BlockMask Eliminates O(N²) Mask Memory
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>create_block_mask</code> classifies every 128×128 tile as <strong>EMPTY</strong> (skipped in <MathFormula tex="O(1)" />), <strong>FULL</strong> (fast path with zero per-element mask checks!), or <strong>PARTIAL</strong> (runs your inlined <code>score_mod</code> inside SRAM).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern frontier models rarely use plain causal attention alone. Production training packs multiple variable-length documents into one 128K sequence (requiring a <strong>Document Mask</strong> so Document B never attends to Document A), while models like Mistral/Gemma/Qwen combine <strong>Sliding Window Attention</strong>, <strong>ALiBi</strong> (Attention with Linear Biases — per-head distance penalty added to logits), <strong>Prefix-LM</strong> (bidirectional attention on prompt tokens + causal on generation), and <strong>Gemma-2 logit soft-capping</strong> (<MathFormula tex="\text{cap} \cdot \tanh(\text{score} / \text{cap})" />).
              </p>
              <p>
                <strong>FlexAttention</strong> (introduced in PyTorch 2.5 by Dong et al., 2024) exposes a single composable abstraction:
              </p>
              <ul>
                <li><code>score_mod(score, b, h, q_idx, kv_idx)</code>: Arbitrary pointwise math applied to each tile’s <MathFormula tex="S_{ij}" /> <em>after</em> <MathFormula tex="Q_i K_j^T" /> and <em>before</em> Online Softmax — entirely inside SRAM registers!</li>
                <li><code>mask_mod(b, h, q_idx, kv_idx)</code> compiled into a compressed <code>BlockMask</code>: Exploits block-level sparsity so packed document attention on 100 short documents inside a 128K sequence runs in <strong>linear time</strong> instead of quadratic time!</li>
                <li><strong>Automatic Backward Pass:</strong> PyTorch’s <code>AOTAutograd</code> automatically differentiates your <code>score_mod</code> and fuses it into the recomputing FlashAttention backward kernel — eliminating months of error-prone CUDA gradient engineering.</li>
              </ul>
              <Callout kind="production" title="Bridge to Topic 5.2">
                FlexAttention works because PyTorch’s compiler stack (<code>torch.compile</code> + TorchInductor + OpenAI Triton) can fuse arbitrary Python tensor math directly into generated GPU tile kernels — the exact compiler machinery we dissect next in Topic 5.2!
              </Callout>
            </>
          ),
          terms: ['FlexAttention', 'score_mod', 'BlockMask', 'Document Packing Mask'],
          references: [
            {
              label: 'Flex Attention: A Programming Model for Generating Optimized Attention Kernels',
              authors: 'Juechu Dong, Boyuan Feng, Driss Guessous, Yanbo Liang, Horace He',
              venue: 'arXiv:2412.05496 (PyTorch 2.5+)',
              year: 2024,
            },
          ],
        },
        {
          id: 'blackwell-fa4-and-attention-matrix',
          title: '2025–2026 Frontier: Blackwell Asymmetric Scaling & FlashAttention-4',
          subtitle: 'arXiv:2603.05451 (March 2026) — tcgen05.mma, Tensor Memory (TMEM), polynomial exp(), and Attention Kernel Matrix',
          tag: 'Blackwell & Variant Selection',
          fragments: 2,
          takeaway:
            'Blackwell B200 doubles Tensor Core TFLOPS (~2,250 BF16) while SFU exp() stays flat; FlashAttention-4 solves this bottleneck via TMEM, 2-CTA MMA, software polynomial exp(), and CuTe-DSL to hit ~1,613 TFLOP/s BF16.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Blackwell Asymmetric Scaling → FlashAttention-4
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      B200 Tensor Cores double to <strong>~2,250 TFLOP/s</strong> BF16 while SFU <code>exp()</code> &amp; SMEM bandwidth stay flat. <strong>FA-4</strong> uses <code>tcgen05.mma</code> + dedicated <strong>Tensor Memory (TMEM)</strong>, <strong>2-CTA MMA</strong>, and software-emulated polynomial <code>exp</code> + conditional rescaling in <strong>CuTe-DSL</strong> → <strong>~1,613 TFLOP/s BF16</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Conditional Rescaling &amp; CuTe-DSL?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Skipping vector rescaling when a tile’s max changes negligibly saves non-matmul ALU cycles, while <strong>CuTe-DSL</strong> (Python-embedded CUTLASS layout DSL) replaces 3,000 lines of C++ template boilerplate with rapid Python kernel iteration!
                    </p>
                  </div>
                </Fragment>
              </div>

              <table className="state-trace-table" style={{ fontSize: '0.77rem' }}>
                <thead>
                  <tr>
                    <th>Attention Kernel</th>
                    <th>Target Silicon / Regime</th>
                    <th>Core Mechanism</th>
                    <th>When to Use in Production</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>FA-2</td>
                    <td className="mono">Ampere A100 / Prefill</td>
                    <td>Q-outer loop, Split-Q warps</td>
                    <td>Universal baseline across A100/Ada/ROCm prefill &amp; training</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>FA-3</td>
                    <td className="mono">Hopper H100/H200</td>
                    <td>Async TMA + WGMMA + FP8 Hadamard</td>
                    <td>H100 training &amp; prefill (~740 TF BF16 / ~1.2 PF FP8)</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>FA-4</td>
                    <td className="mono">Blackwell B200/GB200</td>
                    <td><code>tcgen05</code> + TMEM + poly <code>exp</code> (CuTe-DSL)</td>
                    <td>Blackwell peak training &amp; long prefill (~1,613 TF BF16)</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>FlashDecoding / FlashInfer</td>
                    <td className="mono">Decode (<MathFormula tex="N_q=1" />)</td>
                    <td>Split-K + Paged KV block-tables</td>
                    <td>Autoregressive serving (vLLM / SGLang → Ch 10)</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>FlexAttention</td>
                    <td className="mono">Custom Masks</td>
                    <td><code>mask_mod</code> BlockMask + <code>score_mod</code></td>
                    <td>Sliding window, ALiBi, packed docs, soft-capping</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>Ring Attention</td>
                    <td className="mono">Multi-GPU Context</td>
                    <td>KV ring P2P overlap across GPUs</td>
                    <td>1M+ context sharded across Context Parallel GPUs (Ch 7)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                On NVIDIA Blackwell (B200/GB200), dense BF16 Tensor Core throughput doubled from Hopper’s 989 TFLOP/s to ~2,250 TFLOP/s, while SFU exponential units and SMEM bandwidth remained nearly flat. Simply porting FA-3’s Hopper kernel leaves Blackwell severely bottlenecked on softmax <code>exp2()</code> and SMEM traffic!
              </p>
              <p>
                <strong>FlashAttention-4 (March 2026, arXiv:2603.05451)</strong> attacks this asymmetric hardware scaling directly:
              </p>
              <ul>
                <li><strong>Tensor Memory (TMEM) &amp; 2-CTA MMA:</strong> Blackwell adds a dedicated 256 KB on-chip <code>TMEM</code> per SM for 5th-gen <code>tcgen05.mma</code> accumulators, freeing registers and SMEM. Pairwise 2-CTA MMA shares <MathFormula tex="K,V" /> tiles across two neighboring SMs in a cluster, halving redundant SMEM/HBM traffic.</li>
                <li><strong>Software Polynomial <code>exp()</code> Emulation + Conditional Rescaling:</strong> Instead of stalling behind saturated SFUs, FA-4 emulates <MathFormula tex="2^x" /> using FMA (Fused Multiply-Add) vector ALU polynomials on CUDA Cores in parallel with SFUs, and skips output rescaling <MathFormula tex="\alpha \cdot \tilde{O}_i" /> whenever the running max shift is below threshold.</li>
                <li><strong>CuTe-DSL Authoring:</strong> Built in Python-embedded CuTe-DSL instead of slow-compiling C++ templates, cutting compile times dramatically while sustaining ~1,613 TFLOP/s BF16 on B200.</li>
              </ul>
            </>
          ),
          terms: ['Blackwell (B200)', 'FlashAttention-4', 'Tensor Memory (TMEM)', 'tcgen05.mma', 'CuTe-DSL'],
          references: [
            {
              label: 'FlashAttention-4: Algorithm and Kernel Pipelining Co-Design for Asymmetric Hardware Scaling',
              authors: 'Tri Dao et al.',
              venue: 'arXiv:2603.05451',
              year: 2026,
            },
          ],
        },
        {
          id: 'check-fa3-and-flexattention',
          title: 'Retrieval Check: Hopper Asynchrony & FP8 Invariance',
          subtitle: 'Verify how FlashAttention-3 achieves both 2× higher H100 utilization and accurate FP8 math',
          tag: 'Predict → Observe → Explain',
          visual: (
            <CheckQuestion
              scenario="An engineer proposes replacing FlashAttention-3’s orthogonal Hadamard transform H (where HHᵀ = I) with a simple diagonal per-channel rescaling matrix S (where Sᵢᵢ ≠ 1) applied equally to both Q and K before FP8 quantization."
              prompt="Why does applying the SAME diagonal scaling S to both Q and K break attention math, whereas multiplying both by an orthogonal Hadamard matrix H leaves QKᵀ exact?"
              options={[
                {
                  id: 'a',
                  label: 'Because diagonal scaling requires O(N²) HBM storage while Hadamard runs inside SMEM registers',
                  detail: 'Per-channel scaling cannot be fused inside an SRAM kernel.',
                },
                {
                  id: 'b',
                  label: 'Because Hopper TMA hardware rejects diagonal scaling tensors and only accelerates Hadamard layouts',
                  detail: 'TMA hardware DMA checks orthogonality before loading tiles.',
                },
                {
                  id: 'c',
                  label: 'Neither breaks attention math — any invertible matrix M applied to both Q and K leaves QKᵀ identical',
                  detail: 'Matrix multiplication cancels any invertible transform in (QM)(KM)ᵀ.',
                },
                {
                  id: 'd',
                  label: 'Because (QS)(KS)ᵀ = Q S² Kᵀ ≠ QKᵀ unless S² = I, whereas (QH)(KH)ᵀ = Q(HHᵀ)Kᵀ = QKᵀ exactly',
                  detail: 'Using S on Q and S⁻¹ on K merely amplifies outliers in K whenever it shrinks them in Q!',
                },
              ]}
              correctId="d"
              explanation="In (QM)(KM)ᵀ = Q(MMᵀ)Kᵀ, the dot product stays mathematically exact if and only if MMᵀ = I — i.e., M is orthogonal! A Hadamard matrix satisfies HHᵀ = I while mixing every channel with every other channel (±1/√d), smearing outlier energy across all d coordinates in both Q and K simultaneously. Applying diagonal S to both alters the inner product to QS²Kᵀ (and using S on Q and S⁻¹ on K merely shifts the outlier from Q into K!)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (d) is correct:</strong> For any matrix <MathFormula tex="M" />, <MathFormula tex="(QM)(KM)^T = Q(MM^T)K^T" />, which equals <MathFormula tex="QK^T" /> if and only if <MathFormula tex="MM^T = I" /> (orthogonal). A normalized Hadamard matrix satisfies <MathFormula tex="HH^T = I" /> while mixing every coordinate with signs <MathFormula tex="\pm 1/\sqrt{d}" />, flattening outliers in both <MathFormula tex="Q" /> and <MathFormula tex="K" /> simultaneously. A diagonal matrix <MathFormula tex="S" /> with <MathFormula tex="S_{ii} \neq 1" /> yields <MathFormula tex="QS^2K^T \neq QK^T" /> (and putting <MathFormula tex="S^{-1}" /> on <MathFormula tex="K" /> simply magnifies the outlier in <MathFormula tex="K" />).
              </p>
              <p>
                <strong>Why the distractors fail:</strong>
              </p>
              <ul>
                <li><strong>(a)</strong> is false: per-channel scaling is <MathFormula tex="O(d)" /> and easily fuses in registers — it fails on math, not HBM capacity.</li>
                <li><strong>(b)</strong> invents a hardware constraint: Hopper TMA is a blind byte-copy DMA engine and does not check orthogonality.</li>
                <li><strong>(c)</strong> forgets the transpose: <MathFormula tex="(QM)(KM)^T = QMM^TK^T" />, which only cancels when <MathFormula tex="M^T = M^{-1}" />, not for arbitrary invertible matrices.</li>
              </ul>
              <p>
                This orthogonal invariance (<MathFormula tex="MM^T = I" />) also underpins rotation-based quantization methods like QuaRot and SpinQuant (Chapter 6).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
