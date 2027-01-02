import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function QuantDecisionFlowSvg() {
  return (
    <svg
      viewBox="0 0 820 96"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Production quantization decision flow: Low-batch decode selects W4A16 AWQ Marlin, high-batch Hopper selects W8A8 FP8, Blackwell selects NVFP4, and grading or routers stay BF16"
    >
      <rect x="12" y="10" width="190" height="76" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="107" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">Low-Batch Decode (B=1..32)</text>
      <text x="107" y="48" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">W4A16 (AWQ + Marlin)</text>
      <text x="107" y="66" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">HBM-bound → 3.8× weight cut</text>

      <rect x="214" y="10" width="190" height="76" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="309" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">High-Batch H100 (B≥64)</text>
      <text x="309" y="48" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">W8A8 FP8 + FP8 KV</text>
      <text x="309" y="66" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">2× TFLOPS + 2× KV capacity</text>

      <rect x="416" y="10" width="190" height="76" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="511" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">Blackwell B200 / GB200</text>
      <text x="511" y="48" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">NVFP4 (k=16 E4M3)</text>
      <text x="511" y="66" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">9 PFLOPS FP4 + RHT/SR train</text>

      <rect x="618" y="10" width="190" height="76" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="713" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">Keep BF16/FP32 (&lt;2% FLOP)</text>
      <text x="713" y="48" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">Emb, Head, Norm, Router</text>
      <text x="713" y="66" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">+ RL graders (Ch 13)</text>
    </svg>
  );
}

function MarlinFusedDequantSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive unfused INT4 dequantization writing 140 GB back to HBM versus a Marlin fused W4A16 kernel that streams 35 GB INT4 from HBM and unpacks to FP16 inside GPU registers"
    >
      <defs>
        <marker id="marlin-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="marlin-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Lane: Naive Unfused (Broken!) */}
      <rect x="14" y="8" width="792" height="86" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="28" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Naive Unfused W4A16 (0× Speedup — Actually SLOWER than BF16!)
      </text>

      <rect x="28" y="40" width="128" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="92" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">HBM: W (INT4)</text>
      <text x="92" y="71" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">35 GB read</text>

      <line x1="156" y1="60" x2="196" y2="60" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#marlin-arr-red)" />

      <rect x="200" y="40" width="136" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="268" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">Kernel 1: Dequant</text>
      <text x="268" y="71" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">Writes 140 GB HBM!</text>

      <line x1="336" y1="60" x2="376" y2="60" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#marlin-arr-red)" />

      <rect x="380" y="40" width="144" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="452" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">HBM: W_fp16</text>
      <text x="452" y="71" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">Reads 140 GB AGAIN!</text>

      <line x1="524" y1="60" x2="564" y2="60" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#marlin-arr-red)" />

      <rect x="568" y="40" width="222" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="679" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">Total HBM: 315 GB / tok!</text>
      <text x="679" y="71" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">2.25× WORSE traffic than BF16</text>

      {/* Bottom Lane: Marlin Fused Register Dequant */}
      <rect x="14" y="106" width="792" height="92" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="28" y="126" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Marlin / Fused W4A16 Kernel — Unpack INT4 → FP16 Inside GPU Registers (~3.2× Decode Speedup!)
      </text>

      <rect x="28" y="138" width="136" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="96" y="157" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">HBM: Packed INT4</text>
      <text x="96" y="173" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">Only 36 GB streamed!</text>

      <line x1="164" y1="161" x2="206" y2="161" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#marlin-arr-ok)" />

      <rect x="210" y="138" width="218" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="319" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">On-Chip Registers (LOP3 Bitwise)</text>
      <text x="319" y="172" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Unpack 8×INT4→FP16 + ×scale_g</text>

      <line x1="428" y1="161" x2="466" y2="161" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#marlin-arr-ok)" />

      <rect x="470" y="138" width="154" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="547" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">FP16 Tensor Core</text>
      <text x="547" y="172" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">W_fp16 × X_fp16 → Y</text>

      <line x1="624" y1="161" x2="656" y2="161" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#marlin-arr-ok)" />

      <rect x="660" y="138" width="132" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="726" y="156" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">3.8× Less HBM</text>
      <text x="726" y="172" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">~3.2× real speedup!</text>
    </svg>
  );
}

function AwqScalingSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked AWQ salient channel scaling example showing how multiplying weight w by s=4 before INT4 quantization and dividing activation x=40 by 4 cuts output error by 4x while keeping uniform INT4 weights"
    >
      {/* Left: Naive INT4 */}
      <rect x="14" y="8" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Naive INT4 (Group step Δ = 0.10, Salient Input x = 40.0)
      </text>
      <rect x="30" y="44" width="354" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="44" y="64" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        True weight w = 0.44   ·   Salient activation x = 40.0
      </text>
      <text x="44" y="83" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        True product: w · x = 0.44 × 40.0 = <tspan fontWeight="700" fill="var(--text)">17.60</tspan>
      </text>

      <rect x="30" y="106" width="354" height="74" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="44" y="126" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        Round to INT4 grid (Δ = 0.10):  ŵ = 0.40  (err = −0.04)
      </text>
      <text x="44" y="146" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Quantized output: ŵ · x = 0.40 × 40.0 = 16.00
      </text>
      <text x="44" y="167" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Output Error = |17.60 − 16.00| = 1.60  (HUGE!)
      </text>

      {/* Right: AWQ Salient Scaling */}
      <rect x="420" y="8" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="436" y="30" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. AWQ Trick: Scale Salient Channel by s = 4.0 Before Quant!
      </text>
      <rect x="436" y="44" width="354" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="450" y="64" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Scaled weight: w′ = w·4 = 1.76  ·  Scaled x′ = x/4 = 10.0
      </text>
      <text x="450" y="83" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Exact algebra: (w·4)·(x/4) = <tspan fontWeight="700" fill="var(--ok)">17.60 (unchanged!)</tspan>
      </text>

      <rect x="436" y="106" width="354" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="450" y="126" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Round w′ on SAME grid (Δ ≈ 0.10): ŵ′ = 1.80 (err = +0.04)
      </text>
      <text x="450" y="146" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Quantized output: ŵ′ · x′ = 1.80 × 10.0 = 18.00
      </text>
      <text x="450" y="167" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Output Error = |17.60 − 18.00| = 0.40  (4× SMALLER ✓)
      </text>
    </svg>
  );
}

function SmoothQuantSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="SmoothQuant mathematically migrates quantization difficulty from spiky activation channel 64.0 into smooth weight channel 0.5 via s=11.31 so both matrices become easy 5.66 max values for W8A8 INT8 GEMM"
    >
      <defs>
        <marker id="sq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Before SmoothQuant */}
      <rect x="14" y="8" width="346" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="29" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        BEFORE: Hard Activations X × Easy Weights W
      </text>

      {/* X bars */}
      <text x="28" y="48" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">Activation X = [0.5, 64.0] (128× spike!)</text>
      <rect x="28" y="56" width="144" height="58" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="46" y="102" width="32" height="8" rx="2" fill="var(--accent)" />
      <text x="62" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0.5</text>
      <rect x="108" y="62" width="32" height="48" rx="2" fill="var(--danger)" />
      <text x="124" y="75" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="#fff">64</text>

      {/* W bars */}
      <text x="190" y="48" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">Weight W = [0.5, 0.5] (Flat!)</text>
      <rect x="190" y="56" width="154" height="58" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="214" y="94" width="36" height="16" rx="2" fill="var(--ok)" />
      <text x="232" y="90" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0.5</text>
      <rect x="278" y="94" width="36" height="16" rx="2" fill="var(--ok)" />
      <text x="296" y="90" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0.5</text>

      <rect x="28" y="124" width="316" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="42" y="143" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Per-token INT8 on X: s_X = 64.0/127 = 0.504
      </text>
      <text x="42" y="160" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Channel 0 (0.5) collapses to q = 1 (~0-bit precision!)
      </text>
      <text x="42" y="175" fontSize="8.8" fill="var(--danger)">
        Meanwhile W wastes 99% of its INT8 headroom!
      </text>

      {/* Middle Arrow: diag(s) migration */}
      <line x1="364" y1="100" x2="444" y2="100" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#sq-arr)" />
      <rect x="366" y="54" width="76" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="404" y="70" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        α = 0.5
      </text>
      <text x="404" y="84" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        s₁ = √(64/0.5)
      </text>
      <text x="404" y="118" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        s = [1, 11.31]
      </text>

      {/* After SmoothQuant */}
      <rect x="454" y="8" width="352" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="468" y="29" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        AFTER: Smoothed X̂ = X·diag(s)⁻¹  ×  Ŵ = diag(s)·W
      </text>

      {/* X_hat bars */}
      <text x="468" y="48" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">X̂ = [0.5, 5.66] (Only 11.3×!)</text>
      <rect x="468" y="56" width="152" height="58" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="488" y="100" width="34" height="10" rx="2" fill="var(--accent)" />
      <text x="505" y="96" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0.5</text>
      <rect x="552" y="82" width="34" height="28" rx="2" fill="var(--teal)" />
      <text x="569" y="77" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">5.66</text>

      {/* W_hat bars */}
      <text x="634" y="48" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">Ŵ = [0.5, 5.66] (Absorbed!)</text>
      <rect x="634" y="56" width="158" height="58" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="656" y="100" width="34" height="10" rx="2" fill="var(--ok)" />
      <text x="673" y="96" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0.5</text>
      <rect x="720" y="82" width="34" height="28" rx="2" fill="var(--teal)" />
      <text x="737" y="77" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">5.66</text>

      <rect x="468" y="124" width="324" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="482" y="143" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        s_X̂ = s_Ŵ = 5.66 / 127 = 0.0446  (11.3× SHARPER!)
      </text>
      <text x="482" y="160" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Channel 0 encodes as q = +11 (clean!) · Exact Y = X̂Ŵ ✓
      </text>
      <text x="482" y="175" fontSize="8.6" fill="var(--ok)">
        diag(s)⁻¹ folds into RMSNorm γ (QKV/FFN) or W_V / W_up!
      </text>
    </svg>
  );
}

function DeepSeekFp8PipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DeepSeek-V3 fine-grained block-wise FP8 GEMM pipeline showing 1x128 activation tiles and 128x128 weight blocks feeding Hopper WGMMA with periodic FP32 CUDA Core promotion every 128 elements"
    >
      <defs>
        <marker id="ds-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ds-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        DeepSeek-V3 Fine-Grained Block-Wise FP8 GEMM (Defeating Both Outliers &amp; Hopper WGMMA 14-Bit Truncation!)
      </text>

      {/* Step 1: Fine-Grained Online Tiles */}
      <rect x="26" y="42" width="194" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="123" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Activations X (E4M3)
      </text>
      <text x="123" y="77" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        1 × 128 Tile-Wise Scale s_X
      </text>
      <text x="123" y="93" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Online max/448 per 128-ch tile
      </text>

      <rect x="26" y="114" width="194" height="62" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="123" y="133" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Weights W (E4M3)
      </text>
      <text x="123" y="149" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        128 × 128 Block-Wise Scale s_W
      </text>
      <text x="123" y="165" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Isolates local weight spikes!
      </text>

      {/* Arrows into WGMMA */}
      <line x1="220" y1="73" x2="262" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ds-arr)" />
      <line x1="220" y1="145" x2="262" y2="123" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ds-arr)" />

      {/* Step 2: Hopper WGMMA (The Silicon Trap) */}
      <rect x="268" y="54" width="218" height="108" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="377" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Hopper H100 Tensor Core (WGMMA)
      </text>
      <text x="377" y="94" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        4 × WGMMA(K=32) = 128 elems
      </text>
      <rect x="282" y="106" width="190" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="377" y="123" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        SILICON TRAP: Internal accum
      </text>
      <text x="377" y="139" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        only ~14-bit mantissa (not 23b!)
      </text>

      {/* Arrow to CUDA Core FP32 Promotion */}
      <line x1="486" y1="108" x2="530" y2="108" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#ds-arr-ok)" />
      <text x="508" y="99" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        N_C=128
      </text>

      {/* Step 3: CUDA Core Full FP32 Accumulation */}
      <rect x="536" y="48" width="256" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="664" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        CUDA Core FP32 Promotion (Full 23b!)
      </text>
      <rect x="550" y="82" width="228" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="664" y="104" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Acc_fp32 += (s_X · s_W) · Partial_128
      </text>
      <text x="664" y="136" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1. Eliminates long-K 14-bit drift!
      </text>
      <text x="664" y="153" textAnchor="middle" fontSize="8.8" fill="var(--ok)" fontWeight="700">
        2. Applies exact block scales for FREE!
      </text>
    </svg>
  );
}

function KvAsymmetrySvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="KIVI asymmetric KV-cache quantization showing vertical persistent channel outlier stripes in Keys requiring per-channel quantization versus smooth horizontal token rows in Values allowing per-token quantization"
    >
      {/* Left: Key Cache (Per-Channel!) */}
      <rect x="14" y="8" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="30" y="29" fontSize="10" fontWeight="700" fill="var(--purple)">
        KEY Cache (K): Column Outliers → PER-CHANNEL
      </text>
      <text x="30" y="45" fontSize="8.8" fill="var(--text-muted)">
        Rows = Tokens (t=1..S) · Columns = Head Channels (d_h)
      </text>

      {/* Matrix grid for K with vertical red outlier columns */}
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((c) => {
          const isOutlierCol = c === 2 || c === 6;
          return (
            <rect
              key={`k-${r}-${c}`}
              x={30 + c * 42}
              y={56 + r * 18}
              width="36"
              height="14"
              rx="2.5"
              fill={isOutlierCol ? 'var(--danger-soft)' : 'var(--purple-soft)'}
              stroke={isOutlierCol ? 'var(--danger)' : 'var(--purple-border)'}
              strokeWidth={isOutlierCol ? '1.3' : '0.8'}
            />
          );
        })
      )}
      <text x="132" y="158" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        ↑ outlier ch 2
      </text>
      <text x="300" y="158" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        ↑ outlier ch 6
      </text>
      <text x="208" y="177" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Group along <tspan fontWeight="700" fill="var(--purple)">column axis</tspan> (buffer R recent tokens in FP16!)
      </text>

      {/* Right: Value Cache (Per-Token!) */}
      <rect x="418" y="8" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="434" y="29" fontSize="10" fontWeight="700" fill="var(--teal)">
        VALUE Cache (V): Smooth Channels → PER-TOKEN
      </text>
      <text x="434" y="45" fontSize="8.8" fill="var(--text-muted)">
        Rows = Tokens (t=1..S) · Columns = Head Channels (d_h)
      </text>

      {/* Matrix grid for V with horizontal grouped rows */}
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={`v-row-${r}`}>
          <rect
            x="434"
            y={54 + r * 18}
            width="318"
            height="15"
            rx="3"
            fill="var(--teal-soft)"
            stroke="var(--teal-border)"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <rect
              key={`v-${r}-${c}`}
              x={438 + c * 39}
              y={56 + r * 18}
              width="33"
              height="11"
              rx="2"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
              strokeWidth="0.6"
            />
          ))}
          <text x="760" y={65 + r * 18} fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
            s_t{r}
          </text>
        </g>
      ))}
      <text x="612" y="158" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)" fontWeight="700">
        Quantize each token row IMMEDIATELY upon generation!
      </text>
      <text x="612" y="177" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Zero cross-token dependency · Fits streaming decode naturally ✓
      </text>
    </svg>
  );
}

function Nf4QuantileSvg() {
  // Exact 16 NF4 quantiles (normalized to [-1, 1]) from Dettmers et al. NeurIPS 2023
  const nf4Levels = [-1.0, -0.696, -0.525, -0.395, -0.284, -0.185, -0.091, 0.0, 0.080, 0.161, 0.246, 0.338, 0.441, 0.563, 0.723, 1.0];
  const mapX = (v: number) => 205 + v * 170;

  return (
    <svg
      viewBox="0 0 410 180"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="NormalFloat4 NF4 quantile grid placing dense quantization bins near zero where Gaussian weights cluster versus wasted sparse tail bins in uniform INT4"
    >
      <rect x="4" y="4" width="402" height="172" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="16" y="23" fontSize="10.2" fontWeight="700" fill="var(--text)">
        NF4 (Gaussian Quantiles) vs. Uniform INT4
      </text>

      {/* Gaussian Bell Curve */}
      <path
        d="M 35 104 C 85 103, 125 94, 152 68 C 174 46, 190 34, 205 34 C 220 34, 236 46, 258 68 C 285 94, 325 103, 375 104"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="2"
      />
      <line x1="30" y1="104" x2="380" y2="104" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* NF4 tick marks */}
      <text x="16" y="122" fontSize="8.4" fontWeight="700" fill="var(--ok)">NF4 (Equal Prob!)</text>
      <line x1="35" y1="130" x2="375" y2="130" stroke="var(--ok)" strokeWidth="1.2" />
      {nf4Levels.map((lv, idx) => (
        <line
          key={`nf4-${idx}`}
          x1={mapX(lv)}
          y1="124"
          x2={mapX(lv)}
          y2="136"
          stroke="var(--ok)"
          strokeWidth="2"
        />
      ))}

      {/* Uniform INT4 tick marks */}
      <text x="16" y="152" fontSize="8.4" fontWeight="700" fill="var(--text-muted)">Uniform INT4</text>
      <line x1="35" y1="160" x2="375" y2="160" stroke="var(--text-faint)" strokeWidth="1.2" />
      {Array.from({ length: 16 }, (_, i) => -1 + (2 * i) / 15).map((lv, idx) => (
        <line
          key={`u4-${idx}`}
          x1={mapX(lv)}
          y1="154"
          x2={mapX(lv)}
          y2="166"
          stroke="var(--text-faint)"
          strokeWidth="1.8"
        />
      ))}

      <text x="205" y="92" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        Dense bins near 0 where weights live!
      </text>
    </svg>
  );
}

export const productionLlmQuantizationTopic: Topic = {
  id: 'production-llm-quantization',
  number: '6.2',
  title: 'Production Weight, Activation, KV Quantization & QLoRA',
  summary:
    'Weight-only W4A16 (GPTQ, AWQ, Marlin fused kernels), W8A8 SmoothQuant outlier migration, DeepSeek-V3 fine-grained block-wise FP8 training defeating Hopper WGMMA truncation, KV-cache quantization (FP8 & KIVI), QLoRA NF4 fine-tuning, and Blackwell native NVFP4.',
  status: 'ready',
  sections: [
    {
      id: 'w4a16-and-smoothquant',
      number: '6.2.1',
      title: 'Weight-Only W4A16 (GPTQ, AWQ, Marlin) & W8A8 SmoothQuant',
      depth: 'internals',
      summary:
        'Dissect the production quantization algorithms powering vLLM, SGLang, and TensorRT-LLM: fused register-level INT4 dequantization, Hessian error compensation (GPTQ), activation-aware channel scaling (AWQ), and outlier migration (SmoothQuant).',
      prerequisites: [
        'Topic 6.1 (Affine quantization, per-group g=128, emergent activation outliers)',
        'ML Chapter 4 & 5 (HBM bandwidth-bound decode Roofline, on-chip GPU registers/SRAM, Tensor Cores)',
      ],
      terms: [
        'WxAy Notation (W4A16 / W8A8 / W4A4)',
        'Marlin Fused Dequant-GEMM',
        'GPTQ (Hessian Error Compensation)',
        'AWQ (Activation-Aware Weight Quantization)',
        'SmoothQuant (Outlier Migration)',
      ],
      slides: [
        {
          id: 'w4a16-rooflines-and-marlin',
          title: 'Weight-Only W4A16 & Fused Register Dequantization (Marlin)',
          subtitle: 'Why low-batch decode only needs 4-bit weights—and why unfused dequantization makes it SLOWER',
          tag: 'Internals · W4A16 Kernels',
          fragments: 2,
          takeaway:
            'W4A16 cuts decode HBM traffic ~3.8× without touching outlier activations X, but ONLY delivers real speedup when INT4→FP16 unpacking is fused inside GPU registers (Marlin) rather than round-tripping through HBM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <MarlinFusedDequantSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">The WxAy Notation &amp; Decode Roofline</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>W4A16</strong> = 4-bit stored weights <code>W</code>, 16-bit FP16/BF16 activations{' '}
                      <code>X</code> &amp; Tensor Core math. At batch sizes <code>B = 1..32</code>, decode is strictly
                      HBM-bandwidth-bound on streaming <code>W</code>—so leaving outlier-heavy <code>X</code> in FP16
                      costs almost zero extra traffic!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Marlin’s Bitwise Register Unpacking</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Marlin (Frantar et al., 2024) pre-permutes packed INT4 tiles offline so warps coalesce HBM loads
                      at near-peak bandwidth, unpacks <code>INT4 → FP16</code> in ~3 bitwise PTX{' '}
                      <code>LOP3</code> ops (direct bit-twiddling into FP16 mantissa/exponent bits, avoiding integer-to-float
                      pipeline stalls!), and overlaps async HBM copies with FP16 Tensor Core math!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Quantization schemes are universally labeled using <strong><code>WxAy</code></strong> shorthand:
              </p>
              <ul>
                <li>
                  <strong><code>W4A16</code> (Weight-Only):</strong> Weights stored in 4-bit (INT4/FP4); activations stay
                  in FP16/BF16; matrix multiplies execute on FP16/BF16 Tensor Cores after on-the-fly dequantization.
                  Shines in <strong>memory-bandwidth-bound</strong> decode (<code>B = 1..32</code>).
                </li>
                <li>
                  <strong><code>W8A8</code> (Weight + Activation):</strong> Both weights and activations quantized to
                  8-bit (<code>INT8</code> or <code>FP8</code>), executing on <code>2×</code> faster 8-bit Tensor Cores.
                  Shines in <strong>compute-bound</strong> prefill and high-batch serving (<code>B = 64..512+</code>).
                </li>
                <li>
                  <strong><code>W4A4</code>:</strong> Both weights and activations in 4-bit (requires native Blackwell{' '}
                  <code>NVFP4</code> hardware or QAT/rotation to preserve accuracy).
                </li>
              </ul>
              <p>
                <strong>Why Unfused W4A16 Fails Catastrophically:</strong> A naive PyTorch implementation that calls{' '}
                <code>W_fp16 = dequantize(W_int4)</code> followed by <code>X @ W_fp16</code> reads 35 GB of INT4, writes{' '}
                <strong>140 GB</strong> of FP16 back out to HBM, and reads <strong>140 GB</strong> again in cuBLAS (NVIDIA’s
                dense GEMM library)—moving <code>315 GB</code> across HBM (2.25× <em>more</em> traffic than pure BF16!).
                Production kernels like <strong>Marlin</strong> (enabled in vLLM/SGLang via{' '}
                <code>--quantization awq_marlin</code> or <code>gptq_marlin</code>) fuse asynchronous global-to-shared
                loads, fast IEEE-754 exponent-bias register unpacking (using 3-input PTX <code>LOP3</code> bitwise logic
                + exponent-bias subtraction instead of slow hardware <code>I2F</code> integer-to-float instructions), and
                Tensor Core <code>mma</code> (matrix multiply-accumulate) instructions in one kernel, hitting ~3.2–3.8×
                real speedup up to batch sizes ~16–32!
              </p>
              <Callout kind="pitfall" title="Silent BF16 Fallback & High-Batch Ceiling">
                Verify your kernel dispatch with <code>ncu</code> (NVIDIA Nsight Compute): if layer shapes misalign with
                Marlin’s tile constraints (e.g., <code>K % 16 != 0</code> or unsupported group sizes), serving engines can
                silently fall back to eager BF16 dequantization + cuBLAS! Also, once batch size exceeds ~64–128 tokens,{' '}
                <code>W4A16</code> hits the FP16 Tensor Core compute roof; switch to <code>W8A8 FP8</code> (
                <code>--quantization fp8</code>) or <code>NVFP4</code> for 2×–4× higher peak TFLOPS.
              </Callout>
            </>
          ),
          terms: ['WxAy Notation', 'W4A16 (Weight-Only)', 'Marlin Fused Dequant-GEMM', 'Register-Level LOP3 Unpacking'],
          references: [
            {
              label: 'MARLIN: Mixed-Precision Auto-Regressive Parallel Inference on Large Language Models',
              authors: 'Frantar, E., Castro, R. L., Chen, J., Hoefler, T., & Alistarh, D.',
              venue: 'PPoPP 2025 (arXiv:2408.11743)',
              year: 2024,
            },
          ],
        },
        {
          id: 'gptq-hessian-compensation',
          title: 'GPTQ: Second-Order Hessian Error Compensation',
          subtitle: 'When rounding one weight creates output error, update the remaining unquantized weights to cancel it out!',
          tag: 'Internals · Second-Order PTQ',
          takeaway:
            'GPTQ minimizes layer output error ‖WX − ŴX‖₂² using the inverse input Hessian H⁻¹ = (2XXᵀ)⁻¹ to mathematically compensate each rounded weight across remaining columns—compressing 175B models to 4-bit in ~4 GPU-hours.',
          visual: (
            <Derivation
              title="GPTQ Algorithm (Frantar et al., ICLR 2023): Layer-Wise Output Error Cancellation"
              steps={[
                {
                  label: 'Layer Reconstruction Objective (Hessian of Output Squared Error)',
                  tex: '\\min_{\\hat{W}} \\; \\| W X - \\hat{W} X \\|_2^2 \\qquad \\text{with Hessian } \\; H = 2 X X^T',
                  note: 'Minimize how much layer output Y = WX shifts on calibration inputs X. Second-derivative matrix H = 2XXᵀ captures feature correlation: e.g., if x₁ ≈ x₂ and rounding w₁ shifts −0.04, nudging w₂ by +0.04 cancels the output error!',
                },
                {
                  label: 'Quantize Column q Using the Active Submatrix Inverse (H_F)⁻¹',
                  tex: 'F = \\{q, \\dots, d-1\\}, \\qquad \\hat{w}_q = \\operatorname{quant}(w_q), \\qquad \\Delta_q = \\frac{w_q - \\hat{w}_q}{\\bigl[(H_F)^{-1}\\bigr]_{qq}}',
                  note: 'F is the active set of still-unquantized columns, so (H_F)⁻¹ is the Schur-eliminated inverse Hessian over F—not static full H⁻¹! Smaller [(H_F)⁻¹]_qq means higher curvature sensitivity.',
                },
                {
                  label: 'Compensate Remaining Unquantized Columns & Schur-Update Inverse',
                  tex: 'w_{>q} \\;\\leftarrow\\; w_{>q} - \\Delta_q \\cdot \\bigl[(H_F)^{-1}\\bigr]_{q,\\, >q} \\;=\\; w_{>q} - \\frac{w_q - \\hat{w}_q}{U_{qq}}\\, U_{q,\\, >q}',
                  note: 'Exact algebraic equivalence (OBQ / GPTQ Alg. 1): sequentially Schur-eliminating column q from (H_F)⁻¹ matches row q of the upper-triangular Cholesky factor U = chol(H⁻¹)ᵀ (where H⁻¹ = UᵀU)!',
                },
                {
                  label: '175B Scale Speedup: Precompute U Once + Lazy Batch-128 Tensor Core Flushes',
                  tex: 'U = \\operatorname{chol}(H^{-1})^T \\;\\;+\\;\\; \\text{buffer } B=128 \\text{ columns, flush via BLAS-3 GEMM}',
                  note: 'Fixed column order lets all rows share one Cholesky factor U (tri-factorization of damped H⁻¹), and lazy 128-column SRAM blocks flush via dense matrix-multiply (BLAS-3 GEMM) — cutting 175B quantization to ~4 A100 hours!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Naive <strong>Round-To-Nearest (RTN)</strong> quantization rounds every weight independently, ignoring
                how weights interact inside a dot product. Suppose two input features <code>x₁</code> and{' '}
                <code>x₂</code> are strongly correlated (<code>x₁ ≈ x₂</code>), and rounding <code>w₁</code> drops it by{' '}
                <code>−0.04</code>. If you simply nudge the still-unquantized weight <code>w₂</code> up by{' '}
                <code>+0.04</code> before quantizing column 2, the combined layer output <code>w₁x₁ + w₂x₂</code> stays{' '}
                <strong>virtually identical!</strong>
              </p>
              <p>
                <strong>GPTQ</strong> (Frantar et al., ICLR 2023) scales this classic second-order pruning/quantization
                idea (Optimal Brain Quantization) to 175B+ Transformers via three key systems breakthroughs:
              </p>
              <ol>
                <li>
                  <strong>Arbitrary (Fixed) Column Order:</strong> At 10B+ parameter width, quantizing columns in a
                  fixed order (or activation-order <code>desc_act</code>) matches greedy optimal order while letting all
                  rows share the <em>exact same</em> inverse Hessian <code>H⁻¹</code>!
                </li>
                <li>
                  <strong>Cholesky Reformulation of Sequential Schur Elimination:</strong> In Optimal Brain Quantization
                  (Hassibi &amp; Stork, 1992), removing column <code>q</code> updates the active inverse Hessian{' '}
                  <code>(H_F)⁻¹</code> via a rank-1 Schur complement. Rather than recomputing unstable rank-1 updates,
                  GPTQ adds mild diagonal damping <code>λ = 1%</code> of the mean diagonal (ensuring <code>H + λI</code>{' '}
                  is strictly <em>positive definite</em>—all eigenvalues &gt; 0 so inversion never divides by zero) and
                  precomputes the upper-triangular Cholesky factor <code>U = chol(H⁻¹)ᵀ</code> (<code>H⁻¹ = UᵀU</code>),
                  whose rows <code>U_(q, &gt;q) / U_qq</code> give the exact same compensation steps!
                </li>
                <li>
                  <strong>Lazy Batch-128 Updates:</strong> Updating the entire remaining matrix after every single column
                  is severely memory-bandwidth-bound on GPUs. GPTQ buffers updates inside a 128-column SRAM tile and
                  flushes them to the rest of the matrix in one dense matrix-matrix multiply (<strong>BLAS-3 GEMM</strong>)!
                </li>
              </ol>
              <Callout kind="pitfall" title="GPTQ Calibration Overfitting Risk">
                Because GPTQ actively modifies weights to minimize reconstruction error <code>‖WX − ŴX‖₂²</code> on a
                small calibration set (e.g., 128 WikiText snippets), it can slightly overfit to the calibration domain—
                hurting out-of-distribution tasks like coding or multi-turn instruction following compared to AWQ.
              </Callout>
            </>
          ),
          terms: ['GPTQ', 'Input Hessian (H = 2XXᵀ)', 'Second-Order Error Compensation', 'Cholesky Lazy Batch Update'],
          references: [
            {
              label: 'GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers',
              authors: 'Frantar, E., Ashkboos, S., Hoefler, T., & Alistarh, D.',
              venue: 'ICLR 2023',
              year: 2023,
            },
          ],
        },
        {
          id: 'awq-activation-aware-scaling',
          title: 'AWQ: Activation-Aware Weight Quantization (Zero Backprop)',
          subtitle: 'Protecting the salient 1% of weight channels by scaling them UP before rounding—with 100% uniform INT4 layout',
          tag: 'Internals · Salient Channel Protection',
          fragments: 2,
          takeaway:
            'AWQ observes that 1% of weight channels (spotted via large input activations |X_j|, not |W_j|) dominate output error—scaling them by s_j > 1 cuts their rounding error by 1/s_j without mixed-precision hardware overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <AwqScalingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Activation Magnitude Spots Salient Weights</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Lin et al. (MLSys 2024): keeping just <strong>1% of weights</strong> in FP16 cuts INT4 perplexity
                      drop dramatically—ONLY when you pick them by largest average <strong>activation</strong>{' '}
                      <code>mean(|X_j|)</code>! Picking by largest weight <code>|W_j|</code> performs no better than
                      random selection.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">AWQ vs. GPTQ in Production</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      AWQ finds optimal per-channel scales <MathFormula tex="s = s_X^{\alpha^*}" /> via a tiny 20-point
                      grid search (<strong>no Hessian inversion, no weight fitting!</strong>). Result: faster
                      quantization, zero calibration overfitting on code/multimodal tasks, and pure uniform INT4 Marlin
                      kernels!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>AWQ (Activation-aware Weight Quantization, Lin et al., MLSys 2024)</strong> starts from a
                striking empirical discovery: not all weights in an LLM matter equally. Skipping quantization on just{' '}
                <strong>0.1%–1% of weight channels</strong> preserves almost full BF16 perplexity—<em>provided</em> you
                choose those channels using the <strong>input activation distribution</strong> (<code>|X_j|</code>),
                because any rounding error <code>Δw</code> on channel <code>j</code> gets magnified by{' '}
                <code>x_j</code> in the output product <code>Δw · x_j</code>!
              </p>
              <p>
                <strong>The Hardware Problem:</strong> Storing 1% of scattered columns in FP16 and 99% in INT4 creates
                irregular memory layouts that destroy GPU coalescing (the exact trap <code>LLM.int8()</code> hit).
              </p>
              <p>
                <strong>AWQ’s Algebraic Scaling Proof:</strong> Consider quantizing a group of weights with group step
                size <code>Δ</code>. Scale salient weight <code>w</code> up by <code>s &gt; 1</code> before rounding,
                and divide activation <code>x</code> by <code>s</code>:
              </p>
              <MathFormula
                tex="\text{Err}\!\left(Q(w \cdot s) \cdot \frac{x}{s}\right) = \Delta' \cdot \text{RoundErr} \cdot \frac{x}{s} \;\approx\; \frac{1}{s} \cdot \text{Err}\bigl(Q(w) \cdot x\bigr)"
                display
              />
              <p>
                As long as scaling up the 1% salient channel does not enlarge the group’s overall maximum{' '}
                <code>Δ' ≈ Δ</code> too much, the salient channel’s output error drops by a factor of{' '}
                <strong><code>1 / s</code></strong>—while every weight stays packed in uniform 4-bit integers! Like
                SmoothQuant, <code>1 / s</code> folds offline into the preceding LayerNorm/RMSNorm <code>γ</code> for{' '}
                <code>QKV</code> and <code>gate/up</code> projections, into <code>W_up</code> for <code>W_down</code>, and
                into <code>W_V</code> for <code>W_O</code> (when compatible with GQA head sharing; otherwise applied via an
                explicit scale).
              </p>
              <Callout kind="production" title="Why AWQ Became the W4A16 Industry Default">
                Because AWQ never runs second-order regression on the weights themselves, it preserves out-of-distribution
                generalization (instruction-tuned chat, coding, vision-language models) noticeably better than GPTQ and
                quantizes a 70B model in ~20–30 minutes—making <code>AWQ + Marlin</code> the default 4-bit serving
                choice in vLLM and TensorRT-LLM.
              </Callout>
            </>
          ),
          terms: ['AWQ (Activation-Aware Weight Quantization)', 'Salient Weight Channels (1%)', 'Per-Channel Scaling Search'],
          references: [
            {
              label: 'AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration',
              authors: 'Lin, J., Tang, J., Tang, H., Yang, S., Chen, W.-M., Wang, W.-C., Xiao, G., Dang, X., Gan, C., & Han, S.',
              venue: 'MLSys 2024 (Best Paper Award)',
              year: 2024,
            },
          ],
        },
        {
          id: 'smoothquant-w8a8-migration',
          title: 'W8A8 SmoothQuant: Migrating Outliers From Activations Into Weights',
          subtitle: 'Exact algebraic equivalence that unlocks 2×-faster INT8 Tensor Core GEMMs for high-batch serving',
          tag: 'Internals · W8A8 Activation Quantization',
          fragments: 2,
          takeaway:
            'SmoothQuant divides spiky activation columns by s_j and multiplies matching weight rows by s_j—sharing dynamic range equally so BOTH X̂ and Ŵ quantize cleanly to INT8 for true W8A8 Tensor Core speedup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <SmoothQuantSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Migration Strength Formula (<span style={{ textTransform: 'none' }}>α</span> = 0.5)</div>
                    <MathFormula
                      tex="s_j = \frac{\max(|X_j|)^{\alpha}}{\max(|W_j|)^{1-\alpha}}, \quad Y = \underbrace{(X \operatorname{diag}(s)^{-1})}_{\hat{X}}\underbrace{(\operatorname{diag}(s) W)}_{\hat{W}}"
                      display
                    />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Offline Scale Fusion Rules (Zero-Overhead Layers)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>diag(s)</code> multiplies offline into <code>W</code>; <code>diag(s)⁻¹</code> folds into
                      preceding RMSNorm/LayerNorm <code>γ</code> for <code>QKV</code> &amp; <code>gate/up</code>, into{' '}
                      <code>W_up</code> for <code>W_down</code>, and into <code>W_V</code> (or explicit scale under GQA)
                      for <code>W_O</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Weight-only <code>W4A16</code> accelerates bandwidth-bound decode (<code>B = 1..32</code>), but at high
                batch sizes (<code>B = 128+</code>) or long prefill prompts, the GPU becomes{' '}
                <strong>compute-bound</strong>—where FP16 Tensor Cores hit their ceiling. To unlock <code>2×</code> peak
                compute on INT8 Tensor Cores (<code>W8A8</code>), we must quantize <em>activations</em> <code>X</code>{' '}
                too—which Topic 6.1 proved breaks on emergent <code>68×</code> channel outliers!
              </p>
              <p>
                <strong>SmoothQuant</strong> (Xiao et al., ICML 2023) noticed an extraordinary asymmetry: activations{' '}
                <code>X</code> are painfully hard to quantize (<code>100×</code> column spikes), while weights{' '}
                <code>W</code> are super smooth and easy to quantize (having huge unused INT8 headroom!). By inserting
                an identity pair <code>diag(s)⁻¹ · diag(s) = I</code> between <code>X</code> and <code>W</code>, we
                mathematically <strong>migrate quantization difficulty from <code>X</code> into <code>W</code></strong>:
              </p>
              <ul>
                <li>
                  For channel <code>j</code>, set <code>s_j = max(|X_j|)^α / max(|W_j|)^(1 − α)</code>.
                </li>
                <li>
                  <code>α = 0.5</code> splits difficulty 50/50 (works for most OPT/Llama layers). For models with even
                  stronger activation outliers (e.g., GLM-130B), raising <code>α = 0.75</code> migrates more burden into{' '}
                  <code>W</code>.
                </li>
                <li>
                  <strong>Where <code>diag(s)⁻¹</code> Folds Offline:</strong> <code>Ŵ = diag(s) · W</code> is always
                  pre-baked into the saved checkpoint. For <code>QKV</code> and <code>gate/up</code> projections,{' '}
                  <code>diag(s)⁻¹</code> folds directly into the preceding LayerNorm/RMSNorm gain{' '}
                  <code>γ ← γ / s</code>; for <code>W_down</code> (after SwiGLU) there is no preceding RMSNorm so it
                  folds into <code>W_up</code>; and for <code>W_O</code> (after Attention) it folds into <code>W_V</code>{' '}
                  only when compatible with GQA head sharing (otherwise requiring an explicit runtime scale).
                </li>
              </ul>
              <Callout kind="research" title="Evolution Beyond SmoothQuant: Online Hadamard Rotations (QuaRot / SpinQuant)">
                SmoothQuant handles fixed-channel outliers well at 8-bit, but at <strong>4-bit activations (W4A4)</strong>{' '}
                even smoothed channels still carry spikes. Modern 2024–2025 frontier methods like <strong>QuaRot</strong>{' '}
                (Ashkboos et al., NeurIPS 2024) and <strong>SpinQuant</strong> apply orthogonal{' '}
                <strong>Hadamard rotations</strong> <code>Q</code> (<code>QᵀQ = I</code>) across activations and weights,
                spreading outlier energy evenly across all 4,096 channels so every element looks strictly Gaussian!
              </Callout>
            </>
          ),
          terms: ['SmoothQuant', 'Migration Strength (α)', 'W8A8 INT8 GEMM', 'RMSNorm Scale Fusion'],
          references: [
            {
              label: 'SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models',
              authors: 'Xiao, G., Lin, J., Seznec, M., Wu, H., Demouth, J., & Han, S.',
              venue: 'ICML 2023',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-4-2-1',
          title: 'Retrieval Check: W4A16 (AWQ/Marlin) vs. W8A8 (SmoothQuant)',
          subtitle: 'Predict → Observe → Explain Staff-level serving architecture diagnostic',
          tag: 'Internals · Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer quantizes Llama-3 70B to W4A16 (AWQ) for a low-latency single-user coding assistant (B = 1). They test two setups: (1) PyTorch dequantize_to_fp16() + torch.matmul(), and (2) vLLM’s fused Marlin W4A16 kernel. Setup 1 is 1.9× SLOWER than BF16, while Setup 2 is 3.1× FASTER."
              prompt="Why did Setup 1 run slower than BF16, and why did AWQ pick which 1% of weights to scale up using input activations X rather than weight magnitudes W?"
              options={[
                {
                  id: 'a',
                  label: 'Setup 1 writes & re-reads 140 GB FP16 in HBM (315 GB total traffic); AWQ inspects |X_j| because error Δw·x_j scales with x_j.',
                  detail: 'Marlin unpacks INT4→FP16 inside registers; salient channels are defined by activation magnitude.',
                },
                {
                  id: 'b',
                  label: 'Setup 1 failed because INT4 weights cannot run on FP16 Tensor Cores; AWQ inspects |X_j| to compute the Hessian inverse H⁻¹.',
                  detail: 'Hessian inversion belongs to GPTQ, not AWQ.',
                },
                {
                  id: 'c',
                  label: 'Setup 1 slowed down because AWQ runs SmoothQuant’s diag(s) at runtime; AWQ deletes the smallest weight channels.',
                  detail: 'Both AWQ and SmoothQuant fold scaling offline without pruning weights.',
                },
                {
                  id: 'd',
                  label: 'Setup 1 hit a Tensor Core compute bottleneck at B = 1; AWQ inspects |X_j| because W4A16 quantizes activations to 4-bit.',
                  detail: 'B = 1 decode is strictly HBM bandwidth-bound, and W4A16 keeps activations in 16-bit.',
                },
              ]}
              correctId="a"
              explanation="At B = 1, decode latency is strictly determined by HBM bytes transferred. Unfused dequantization reads 35 GB INT4, writes 140 GB FP16 back to HBM, and reads 140 GB FP16 again into cuBLAS (315 GB total—2.25× worse than BF16!). Marlin avoids HBM round-trips by unpacking INT4→FP16 inside GPU registers directly feeding FP16 Tensor Cores. And AWQ identifies the 1% salient weight channels using mean(|X_j|) because output perturbation equals Δw_j · x_j—a tiny rounding error multiplied by a 40× activation causes massive output distortion!"
            />
          ),
          notes: (
            <>
              <p>
                This diagnostic captures two timeless Staff-level systems rules: (1) <strong>memory-bound compression
                only saves latency if decompression happens on-chip inside registers/SRAM</strong> (never materialize
                decompressed tensors in HBM!), and (2) <strong>quantization sensitivity is always an input-weighted
                output metric</strong> (<code>‖WX − ŴX‖</code>), never an isolated weight-only metric (
                <code>‖W − Ŵ‖</code>).
              </p>
              <p>
                <strong>Why each distractor fails:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option (b) fails on both halves:</strong> Weight-only W4A16 does not run Tensor Cores on raw
                  INT4—Marlin unpacks INT4 to FP16 in registers specifically to feed FP16 Tensor Cores (just like a fused
                  version of Setup 1’s arithmetic). Meanwhile, inverting the Hessian <code>H⁻¹</code> to compensate
                  remaining weights is <strong>GPTQ</strong>; AWQ uses activation magnitudes{' '}
                  <code>mean(|X_j|)</code> to scale salient channels before rounding without any Hessian inversion.
                </li>
                <li>
                  <strong>Option (c) fails on runtime &amp; pruning:</strong> Neither AWQ nor SmoothQuant runs{' '}
                  <code>diag(s)</code> as an extra runtime pass—AWQ folds scales offline into weights and preceding
                  norms/projections (zero extra kernel cost), and AWQ never deletes or prunes small weight channels.
                </li>
                <li>
                  <strong>Option (d) fails on bottleneck &amp; precision:</strong> Single-user decode (<code>B = 1</code>)
                  is strictly HBM memory-bandwidth bound, not compute-bound on Tensor Cores. Moreover, W4A16 keeps
                  activations in 16-bit (<code>A16</code>); it only quantizes weights to 4-bit (<code>W4</code>).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-fp8-kv-qlora-nvfp4',
      number: '6.2.2',
      title: 'DeepSeek-V3 FP8, KV-Cache Quantization, QLoRA & Blackwell NVFP4',
      depth: 'sota',
      summary:
        'Explore the 2024–2026 frontier: DeepSeek-V3’s fine-grained block-wise FP8 training defeating Hopper WGMMA truncation, KV-cache FP8 & KIVI asymmetric quantization, QLoRA NF4 fine-tuning, and Blackwell native NVFP4.',
      prerequisites: [
        'Section 6.2.1 (W4A16, W8A8, SmoothQuant, emergent channel outliers)',
        'ML Chapter 4 & 5 (KV-cache 128K memory cliff, Hopper WGMMA Tensor Cores)',
      ],
      terms: [
        'DeepSeek-V3 Fine-Grained Block-Wise FP8',
        'Hopper WGMMA 14-Bit Accumulation Truncation',
        'FP8 KV-Cache',
        'KIVI Asymmetric KV Quantization (Per-Channel K / Per-Token V)',
        'LoRA & QLoRA (NF4 / Double Quantization / Paged Optimizers)',
        'Blackwell Native NVFP4',
      ],
      slides: [
        {
          id: 'deepseek-v3-fp8-blockwise',
          title: 'DeepSeek-V3: Fine-Grained Block-Wise FP8 Training at 671B Scale',
          subtitle: 'How 1×128 / 128×128 online block scaling + periodic FP32 promotion defeated Hopper’s hidden WGMMA precision trap',
          tag: 'SOTA · FP8 Training Frontier',
          fragments: 2,
          takeaway:
            'DeepSeek-V3 trained a 671B model natively in FP8 (<0.25% loss gap vs. BF16) by pairing 1×128 / 128×128 block scaling with CUDA-Core FP32 promotion every 128 elements to defeat Hopper WGMMA’s 14-bit accumulator truncation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DeepSeekFp8PipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Hopper WGMMA Needed FP32 Promotion</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      DeepSeek-AI (2024) microbenchmarked NVIDIA H800/H100 FP8 Tensor Cores (<code>WGMMA</code>) and
                      found their internal accumulator keeps only <strong>~14 mantissa bits</strong> (not 23-bit FP32!),
                      causing up to ~2% drift on long <code>K = 4096</code> dot products. Promoting partial sums to CUDA
                      Cores every <code>N_C = 128</code> elements restores full 23-bit accuracy AND applies block scales
                      in one step!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Online vs. Delayed Scaling + FP4 Training</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Online</strong> per-tile <code>max(|x|)/448</code> avoids <strong>Delayed Scaling</strong>{' '}
                      <code>amax_history</code> lag spikes; sensitive ops (<strong>Embeddings, Output Head, MoE Routers
                      [Ch 9], Norms, Attn</strong>) stay BF16/FP32 (&lt;5% FLOPs), paired with 8-bit/FP8 optimizer states
                      (<code>bitsandbytes</code>/TorchAO). Blackwell <strong>FP4 training</strong> adds{' '}
                      <strong>stochastic rounding</strong> + <strong>Random Hadamard Transforms (RHT)</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Until late 2024, frontier pre-training at 100B+ scale largely stuck to <code>BF16</code> because
                standard per-tensor <strong>delayed-scaling FP8</strong> (NVIDIA Transformer Engine’s original recipe,
                which guesses step <code>t</code>’s scale from step <code>t−1</code>’s max) suffered loss spikes on
                emergent activation outliers.
              </p>
              <p>
                <strong>DeepSeek-V3</strong> (DeepSeek-AI, Dec 2024) proved that a <strong>671B-parameter MoE</strong>{' '}
                model could be pre-trained natively in <code>FP8 E4M3</code> for <code>14.8 trillion tokens</code> with
                a relative training loss gap under <strong>0.25%</strong> vs. BF16—by solving two hardware-level
                bottlenecks simultaneously:
              </p>
              <ol>
                <li>
                  <strong>Fine-Grained Tile/Block Scaling:</strong> Activations scale per <code>1 × 128</code> tile
                  (token × 128 channels) and weights scale per <code>128 × 128</code> block—using <code>E4M3</code> for
                  <em>all</em> GEMMs (even backward activations/gradients, because fine-grained block scaling removes the
                  need for E5M2’s wider exponent!).
                </li>
                <li>
                  <strong>Periodic FP32 Promotion (<code>N_C = 128</code>):</strong> Because Hopper’s FP8{' '}
                  <code>WGMMA</code> aligns mantissas by right-shifting into a ~14-bit fixed-width internal accumulator,
                  accumulating 4,096 products inside WGMMA loses low-order bits. Copying the WGMMA accumulator into CUDA
                  Core FP32 registers every 4 instructions (<code>4 × 32 = 128</code> elements) eliminates drift AND
                  naturally provides the exact boundary to multiply by <code>s_X · s_W</code>!
                </li>
              </ol>
              <Callout kind="research" title="Hardware Follow-Through on Blackwell: FP4 Training (SR + RHT)">
                NVIDIA’s Blackwell architecture directly responded to fine-grained scaling lessons by building native
                hardware block-scale multiplication into Tensor Cores (<code>MXFP8 / NVFP4</code>) and improving FP8
                accumulation precision. For <strong>NVFP4 pre-training</strong>, recipes pair 16-element{' '}
                <code>E4M3</code> block scales with <strong>Random Hadamard Transforms (RHT)</strong> to smear activation
                outliers and <strong>Stochastic Rounding (SR)</strong> on gradients/updates so sub-LSB updates accumulate
                unbiasedly instead of swamping!
              </Callout>
            </>
          ),
          terms: ['DeepSeek-V3 Block-Wise FP8', 'Tile-Wise 1×128 / Block-Wise 128×128', 'Hopper WGMMA 14-Bit Truncation', 'FP32 Promotion Interval (N_C = 128)'],
          references: [
            {
              label: 'DeepSeek-V3 Technical Report',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
            },
          ],
        },
        {
          id: 'kv-cache-quantization-fp8-kivi',
          title: 'KV-Cache Quantization: FP8 Default & KIVI’s K/V Axis Asymmetry',
          subtitle: 'Cutting 128K-context HBM footprint by 2–4× by quantizing Keys Per-Channel and Values Per-Token',
          tag: 'SOTA · Long-Context Serving',
          fragments: 2,
          takeaway:
            'FP8 KV-cache halves long-context HBM & bandwidth with <0.1% perplexity drop; pushing KV to INT4/INT2 requires KIVI’s asymmetric rule—Per-Channel for Keys (column outliers!) and Per-Token for Values.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <KvAsymmetrySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Production Default: FP8 E4M3 KV-Cache</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Recall Ch 4’s KV formula: for Llama-3 70B (GQA 8:1) at <code>S = 128K</code>, BF16 KV takes{' '}
                      <strong>40 GiB per request</strong>. Passing <code>--kv-cache-dtype fp8</code> in vLLM / SGLang
                      cuts it to <strong>20 GiB</strong>—doubling concurrency &amp; decode attention speed with{' '}
                      <strong>&lt;0.1% PPL hit</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">KIVI (ICML 2024): Why K &amp; V Need Opposite Axes at INT4/2</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Just like hidden activations, <strong>Keys (K)</strong> contain persistent channel-wise outlier
                      stripes across tokens—quantizing K per-token wrecks attention scores! <strong>KIVI</strong> keeps
                      the newest <code>R</code> tokens (e.g., <code>R = 32–128</code>) in an FP16 residual buffer, then
                      quantizes K <strong>per-channel</strong> and V <strong>per-token</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 4, we proved that at long contexts (<code>32K–128K</code> tokens) or large serving batches,
                the <strong>KV-cache</strong>—not the model weights—dominates both GPU HBM capacity and decode memory
                bandwidth. Quantizing the KV-cache shrinks <em>both</em> capacity and per-token attention bandwidth
                linearly!
              </p>
              <ul>
                <li>
                  <strong>FP8 KV-Cache (Production Standard):</strong> Because <code>FP8 E4M3</code> handles wide dynamic
                  ranges via its 4-bit exponent, even simple per-tensor or per-head FP8 scaling (enabled via{' '}
                  <code>--kv-cache-dtype fp8</code> in vLLM/SGLang) retains virtually lossless accuracy (
                  <code>&lt;0.1%</code> perplexity difference) while giving an instant <code>2×</code> KV memory
                  reduction and fused FlashAttention-3 / FlashInfer (high-throughput attention kernel library) FP8 decode
                  speedup.
                </li>
                <li>
                  <strong>INT4 / INT2 KV-Cache (KIVI, Liu et al., ICML 2024):</strong> Pushing KV down to 4-bit or 2-bit
                  integers immediately hits the emergent outlier wall in the <code>Key</code> tensor! Why? Because{' '}
                  <code>K = X W_K</code> inherits <code>X</code>’s fixed-channel outliers (plus RoPE pairs them across
                  channels). Grouping <code>K</code> along the <strong>channel axis</strong> (every <code>g</code> tokens
                  for a single channel) isolates outlier channels cleanly. Meanwhile, <code>V</code> has uniform
                  magnitudes across channels and gets multiplied row-by-row against softmax weights, so{' '}
                  <code>Per-Token</code> quantization of <code>V</code> is both accurate and zero-buffer streaming!
                </li>
              </ul>
              <Callout kind="production" title="Watch RoPE + Per-Channel Key Quantization">
                Because Rotary Positional Embeddings (RoPE, Ch 4) rotate pairs of Key channels by token-position angle{' '}
                <code>θ_t</code>, applying KIVI-style per-channel Key quantization works best when grouped cleanly in
                small token chunks (e.g., <code>g = 32–64</code>) or quantized <em>before</em> RoPE rotation in custom
                kernels, keeping recent local window tokens (<code>R</code>) in FP16 so local syntax stays sharp.
              </Callout>
            </>
          ),
          terms: ['FP8 KV-Cache', 'KIVI Asymmetric KV Quantization', 'Per-Channel Key Quantization', 'FP16 Residual KV Buffer'],
          references: [
            {
              label: 'KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache',
              authors: 'Liu, Z., Yuan, J., Jin, H., Zhong, S., Xu, Z., Braverman, V., Chen, B., & Hu, X.',
              venue: 'ICML 2024',
              year: 2024,
            },
          ],
        },
        {
          id: 'qlora-nf4-double-quant',
          title: 'QLoRA: Fine-Tuning a 65B LLM on a Single 48 GB GPU',
          subtitle: 'Combining frozen NormalFloat4 (NF4) base weights, Double Quantization, Paged Optimizers & BF16 LoRA adapters',
          tag: 'SOTA · Memory-Efficient Fine-Tuning',
          fragments: 3,
          takeaway:
            'QLoRA freezes base weights in Gaussian-optimal NF4 (~0.127 b/param scale overhead via Double Quantization) and trains tiny BF16 LoRA adapters—slashing 65B fine-tuning VRAM from 780 GB down to ~41 GB!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'center' }}>
                <Nf4QuantileSvg />
                <MetricChart
                  title="65B LLM Fine-Tuning Peak VRAM"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    { label: 'Full BF16 + AdamW', sublabel: '16 B/param (Ch 3)', value: 780, displayValue: '>780 GB', tone: 'danger' },
                    { label: 'BF16 Base + LoRA', sublabel: 'Frozen 16-bit W + adapters', value: 145, displayValue: '~145 GB', tone: 'warn' },
                    { label: 'QLoRA (NF4 + DQ)', sublabel: '4-bit base + BF16 LoRA!', value: 41, displayValue: '~41 GB', tone: 'ok' },
                  ]}
                  footnote="Dettmers et al., NeurIPS 2023: matches 16-bit full fine-tuning quality on a single 48 GB GPU."
                />
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. LoRA + NF4 (NormalFloat4)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>LoRA</strong> freezes base <code>W</code> and trains tiny rank-<code>r</code> adapters{' '}
                      <code>y = Wx + (BA)x</code> in BF16. <strong>NF4</strong> stores frozen <code>W</code> using 16
                      equal-probability Gaussian quantiles—optimal for <MathFormula tex="\mathcal{N}(0, \sigma^2)" />{' '}
                      weights!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Double Quantization (DQ)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Block-64 FP32 scales cost <code>32/64 = 0.50 b/param</code>. Quantizing those FP32 scales
                      themselves into FP8 (block 256) cuts overhead to <code>8/64 + 32/(64×256) = 0.127 b/param</code>—saving{' '}
                      <strong>~3 GB</strong> on 65B!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Paged Optimizers (OS Ch 10 HMM)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Uses NVIDIA Unified Memory (HMM page migration, <strong>OS Ch 10</strong>) to page LoRA AdamW
                      states to CPU RAM during sequence spikes—preventing OOMs, though continuous spikes cause PCIe UVM
                      thrashing!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                From Chapter 3’s <strong>16 bytes/param rule</strong>, full fine-tuning a 65B model with AdamW requires{' '}
                <code>&gt;780 GB</code> of GPU memory (at least two 8×80 GB H100 nodes!). First,{' '}
                <strong>LoRA (Low-Rank Adaptation, Hu et al., ICLR 2022)</strong> eliminates &gt;99% of AdamW optimizer
                state by freezing the huge pretrained matrix <code>W ∈ ℝ^(d×k)</code> and injecting two tiny trainable
                low-rank matrices <code>B ∈ ℝ^(d×r), A ∈ ℝ^(r×k)</code> (with rank <code>r = 8..64 ≪ d</code>) so{' '}
                <code>y = Wx + (BA)x</code>. However, storing frozen <code>W</code> in BF16 still takes{' '}
                <code>~130 GB</code>—too big for a single GPU!
              </p>
              <p>
                <strong>QLoRA</strong> (Dettmers et al., NeurIPS 2023) unlocks single-GPU 65B fine-tuning by keeping one
                <strong>4-bit storage data type (NF4)</strong> for frozen base weights and one{' '}
                <strong>16-bit compute data type (BF16)</strong>: during forward and backward passes, NF4 weights are
                dequantized on-the-fly to BF16 to compute activations and gradients <em>only with respect to the tiny BF16
                LoRA adapters</em>!
              </p>
              <ul>
                <li>
                  <strong>Why NF4 beats INT4 &amp; FP4 for weights:</strong> Pretrained LLM weights closely follow a
                  zero-centered Normal distribution <code>N(0, σ²)</code>. By placing the 16 representable levels at the
                  exact quantiles of <code>N(0, 1)</code> (with exact <code>0.0</code> included via asymmetric 7 negative
                  / 8 positive splits), every 4-bit code carries maximum <strong>Shannon entropy</strong> (equal expected
                  number of weights per bin, maximizing information bits per code).
                </li>
                <li>
                  <strong>Double Quantization math:</strong> <code>8 / 64 + 32 / (64 × 256) = 0.125 + 0.002 = 0.127 bits/param</code>{' '}
                  — cutting 65B metadata from <code>4.06 GB</code> down to <code>1.03 GB</code>!
                </li>
                <li>
                  <strong>Paged Optimizers &amp; PCIe UVM Thrashing (OS Ch 10):</strong> Built on NVIDIA Unified Virtual
                  Memory (UVM) and Linux Heterogeneous Memory Management (HMM, <strong>OS Chapter 10</strong>), Paged
                  Optimizers evict LoRA AdamW state pages to host RAM on demand. Occasional long-sequence spikes are
                  saved cleanly, but if every batch exceeds GPU VRAM, continuous PCIe page-fault thrashing stalls step
                  time sharply!
                </li>
              </ul>
              <Callout kind="pitfall" title="QLoRA Throughput Trade-Off">
                QLoRA is a <strong>memory</strong> miracle, not a training-speed miracle: on-the-fly NF4 → BF16
                dequantization on every forward and backward step makes QLoRA roughly ~20–40% slower per step than native
                BF16 LoRA when you already have enough VRAM. Use QLoRA whenever memory capacity is your bottleneck!
              </Callout>
            </>
          ),
          terms: ['LoRA (Low-Rank Adaptation)', 'QLoRA', 'NormalFloat4 (NF4)', 'Double Quantization', 'Paged Optimizers'],
          references: [
            {
              label: 'QLoRA: Efficient Finetuning of Quantized LLMs',
              authors: 'Dettmers, T., Pagnoni, A., Holtzman, A., & Zettlemoyer, L.',
              venue: 'NeurIPS 2023',
              year: 2023,
            },
            {
              label: 'LoRA: Low-Rank Adaptation of Large Language Models',
              authors: 'Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S., Wang, L., & Chen, W.',
              venue: 'ICLR 2022',
              year: 2022,
            },
          ],
        },
        {
          id: 'blackwell-nvfp4-production-playbook',
          title: 'Blackwell Native NVFP4 & The Production Quantization Playbook',
          subtitle: 'Matching quantization format to GPU silicon, batch regime, and quality SLO—plus 3 production guardrails',
          tag: 'SOTA · Production Playbook',
          fragments: 3,
          takeaway:
            'Match quantization to your Roofline regime: W4A16 (AWQ/Marlin) for low-batch memory-bound decode, W8A8 FP8 for high-batch Hopper serving, and native NVFP4 (W4A4) on Blackwell—always gating deploys on reasoning evals, never perplexity alone.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <QuantDecisionFlowSvg />
              <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
                <thead>
                  <tr>
                    <th>Format / Method</th>
                    <th>Eff. b/w</th>
                    <th>Calibration</th>
                    <th>Silicon &amp; Kernels</th>
                    <th>Primary Use &amp; Pitfall</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>BF16</td>
                    <td className="mono">16.0</td>
                    <td>None</td>
                    <td className="mono">All GPUs</td>
                    <td>RL reward/evals; baseline (140 GB 70B)</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>FP8 (E4M3/E5M2)</td>
                    <td className="mono">8.0–8.25</td>
                    <td>Dynamic / Tile</td>
                    <td className="mono">H100+ (<code>--quantization fp8</code>)</td>
                    <td>High-batch serving + FP8 KV; 14-bit WGMMA trap</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>INT8 SmoothQuant</td>
                    <td className="mono">8.0</td>
                    <td>128–512 samples</td>
                    <td className="mono">Ampere/Ada INT8 TC</td>
                    <td>W8A8 on A100; α tuning on extreme outliers</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>W4A16 (AWQ/GPTQ)</td>
                    <td className="mono">4.12–4.16</td>
                    <td>128–512 samples</td>
                    <td className="mono">Marlin (<code>awq_marlin</code>)</td>
                    <td>Low-batch decode (4-bit 70B &gt; BF16 14B!)</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>QLoRA (NF4 + DQ)</td>
                    <td className="mono">4.13</td>
                    <td>None (Quantiles)</td>
                    <td className="mono">bitsandbytes (Dequant→BF16)</td>
                    <td>Single-GPU fine-tuning; ~30% slower step</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>MXFP4 (OCP)</td>
                    <td className="mono">4.25</td>
                    <td>Online block</td>
                    <td className="mono">Blackwell / MI350 (k=32 E8M0)</td>
                    <td>Power-of-2 scale wastes up to 2× top bin</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>NVFP4 (W4A4)</td>
                    <td className="mono">4.50</td>
                    <td>Dynamic/QAT+RHT</td>
                    <td className="mono">Blackwell B200 (k=16 E4M3)</td>
                    <td>9 PFLOPS FP4; check <code>ncu</code> for silent BF16 fallback</td>
                  </tr>
                </tbody>
              </table>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title">1. Keep Sensitive Layers BF16</div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Keep <strong>Embeddings, <code>lm_head</code>, Norms, MoE Routers</strong> in BF16/FP32 (&lt;2% FLOPs);
                      recall uniform MSE <MathFormula tex="\approx s^2/12" /> and <strong>4-bit 70B (~36 GB) beats BF16 14B (~28 GB)</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title">2. Evals &amp; Formats (Server vs. Local)</div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      Gate on <code>pass@1</code> (share of prompts solved on 1 sampled attempt) + <strong>KL divergence</strong>,
                      not PPL alone. Servers use <code>AWQ</code>/<code>FP8</code>/<code>compressed-tensors</code>{' '}
                      (vLLM/Neural Magic packed-quant format); local CPU/Mac uses <code>GGUF</code> (<code>Q4_K_M</code>,
                      llama.cpp mixed-bit container format).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title">3. Verify Dispatch With <code>ncu</code></div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Misaligned dims (<code>K % 16 != 0</code>) silently fall back from Marlin/FP8/NVFP4 to slow BF16
                      dequant—verify Tensor Core kernels live via <code>ncu</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div
                className="panel-box"
                style={{
                  padding: '0.5rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--accent-border)',
                  fontSize: '0.74rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.42,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.35rem 0.8rem', marginBottom: '0.2rem' }}>
                  <span>
                    <strong style={{ color: 'var(--accent)' }}>KL Divergence (Quantization Quality Metric):</strong>{' '}
                    <MathFormula tex="D_{\mathrm{KL}}(P \parallel Q) = \sum_i P(i)\,\ln\!\frac{P(i)}{Q(i)}" />
                  </span>
                  <span style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                    <strong>P</strong> = BF16 reference · <strong>Q</strong> = quantized · asymmetric · <em>nats</em> · <strong>0</strong> iff identical
                  </span>
                </div>
                <div>
                  <strong>3-token trace:</strong>{' '}
                  <span className="mono">P=[0.70, 0.20, 0.10]</span>, <span className="mono">Q=[0.55, 0.30, 0.15]</span> →{' '}
                  <span className="mono">0.70·ln(0.70/0.55) + 0.20·ln(0.20/0.30) + 0.10·ln(0.10/0.15)</span> ={' '}
                  <span className="mono">0.70(0.2412) + 0.20(−0.4055) + 0.10(−0.4055)</span> ≈{' '}
                  <span className="mono">0.1688 − 0.0811 − 0.0405 = <strong>0.0472 nats</strong></span>.{' '}
                  Because <strong>P</strong> puts 0.70 mass on token 1, shrinking it dominates the penalty—so average PPL
                  can barely budge while top-token KL spikes! <em>(Forward vs. Reverse KL deep-dive: Ch 13 RLHF.)</em>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                With NVIDIA <strong>Blackwell (B200 / GB200)</strong>, quantization transitions from a software
                bandwidth-compression hack into first-class native 4-bit silicon execution. Whereas Hopper (H100) could
                only accelerate <code>INT4</code> by software-unpacking it into <code>FP16</code> Tensor Cores (hitting
                the FP16 compute ceiling at high batch sizes), Blackwell executes microscaled <strong>NVFP4</strong>{' '}
                (<code>k = 16</code> E2M1 elements sharing an <code>FP8 E4M3</code> block scale, wrapped by a per-tensor{' '}
                <code>FP32</code> global scale) directly inside hardware Tensor Cores—delivering{' '}
                <strong>9,000 TFLOPS (9.0 PFLOPS) dense FP4</strong>, which is <strong>2× Blackwell dense FP8</strong>{' '}
                (<code>4,500 TFLOPS</code>) and <strong>~9.1× H100 dense BF16</strong> (<code>989 TFLOPS</code>)!
              </p>
              <p>
                <strong>Production Deployment Checklist for Staff Engineers:</strong>
              </p>
              <ol>
                <li>
                  Match vLLM/SGLang CLI flags to your p50/p99 batch size &amp; prompt length: low-batch interactive decode
                  favors <code>--quantization awq_marlin</code> (W4A16); high-batch Hopper serving favors{' '}
                  <code>--quantization fp8 --kv-cache-dtype fp8</code> (W8A8 FP8 + FP8 KV); Blackwell fleets favor{' '}
                  <code>NVFP4 + --kv-cache-dtype fp8</code>. Always profile with <code>ncu</code> (NVIDIA Nsight
                  Compute) to catch silent BF16-dequant fallbacks when tensor dimensions misalign (e.g.,{' '}
                  <code>K % 16 != 0</code>).
                </li>
                <li>
                  Keep sensitive layers (Embeddings, <code>lm_head</code>, RMSNorm, and Sparse MoE Gating Routers from Ch
                  9) in BF16/FP32 (&lt;2% FLOPs), and keep grading/RL reward models (Ch 13) in BF16. Calibrate on
                  production-representative prompts (code, JSON schemas, long contexts), never Wikipedia prose alone.
                </li>
                <li>
                  Verify <strong>KL divergence</strong> (distance between BF16 and quantized output token distributions)
                  and exact <code>pass@1</code> (single-sample success rate) on reasoning/code benchmarks (HumanEval,
                  GSM8K)—not just WikiText perplexity, where a <code>+0.05</code> PPL shift can hide a 4–8% reasoning
                  drop, especially on smaller 7B–8B models!
                </li>
              </ol>
              <Callout kind="invariant" title="Scale & Quantization Robustness Law">
                Larger models (70B–671B) have higher parameter redundancy and generally tolerate 4-bit quantization with
                far smaller relative quality loss than tiny 1B–8B models—which is why a <strong>4-bit 70B</strong> model
                (<code>~36 GB</code>) almost always crushes a <strong>BF16 14B</strong> model (<code>~28 GB</code>) at
                comparable VRAM and latency!
              </Callout>
            </>
          ),
          terms: ['Blackwell Native NVFP4', 'Two-Level Microscaling', 'Sensitive Keep-Out Layers', 'Perplexity vs. Reasoning Eval Gap'],
        },
        {
          id: 'check-4-2-2',
          title: 'Retrieval Check: DeepSeek-V3 FP8, KIVI KV-Cache & Production Selection',
          subtitle: 'Predict → Observe → Explain Staff-level architecture synthesis',
          tag: 'SOTA · Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Two production incidents happen in the same week: (1) A team replicates FP8 training on H100s with 1×128 / 128×128 block scaling, but skips periodic FP32 promotion and accumulates all K=7168 elements inside WGMMA—training diverges silently. (2) Another team deploys 4-bit INT4 KV-cache using simple PER-TOKEN scaling on BOTH Keys and Values—long-context retrieval collapses."
              prompt="What is the exact root cause of BOTH incidents?"
              options={[
                {
                  id: 'a',
                  label: '(1) H100 WGMMA lacks native FP8 hardware and falls back to INT8; (2) Values carry channel outliers while Keys stay uniform.',
                  detail: 'H100 has native FP8 WGMMA, and K vs. V outlier geometry is the exact opposite.',
                },
                {
                  id: 'b',
                  label: '(1) WGMMA truncates accumulation to ~14 mantissa bits (fixed by FP32 CUDA-Core promotion); (2) Keys need Per-Channel INT4, V Per-Token.',
                  detail: 'Both failures trace directly to silicon accumulation width and feature-channel outlier geometry.',
                },
                {
                  id: 'c',
                  label: '(1) 1×128 block scaling requires E5M2 weights instead of E4M3; (2) KV-cache needs QLoRA Paged Optimizers below BF16.',
                  detail: 'DeepSeek-V3 uses E4M3 with fine-grained scaling; Paged Optimizers are for training optimizer states.',
                },
                {
                  id: 'd',
                  label: '(1) Periodic FP32 promotion only matters for Embeddings; (2) Per-token Key scaling fails solely because RoPE rejects INT4.',
                  detail: 'WGMMA truncation affects all large-K GEMMs; KIVI’s core issue is channel-wise Key outliers.',
                },
              ]}
              correctId="b"
              explanation="Both incidents reflect hard hardware & tensor geometry invariants: (1) On NVIDIA Hopper (H100/H800), FP8 WGMMA Tensor Cores internally accumulate partial products with ~14-bit mantissa precision; accumulating across K = 7,168 causes severe rounding drift unless you promote partial sums out to CUDA Core FP32 registers every N_C = 128 elements (DeepSeek-V3). (2) In Transformer KV-caches, Keys inherit persistent channel-wise activation outliers across tokens, so sub-byte INT4/INT2 Keys must be quantized Per-Channel (with a small FP16 residual buffer for recent tokens), while smooth Values quantize cleanly Per-Token (KIVI, ICML 2024)!"
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 6! You now command the entire low-precision AI stack—from IEEE/OCP
                bitfields (<code>BF16</code>, <code>FP8 E4M3/E5M2</code>, <code>MXFP4/NVFP4</code>) and affine math, to
                emergent outlier physics (<code>LLM.int8()</code>, <code>SmoothQuant</code>), weight-only compression (
                <code>GPTQ</code>, <code>AWQ</code>, <code>Marlin</code>), <code>DeepSeek-V3</code> FP8 training,{' '}
                <code>KIVI</code> KV-cache quantization, and <code>QLoRA NF4</code> fine-tuning. Next in{' '}
                <strong>Chapter 7</strong>, we tackle what happens when even quantized weights and states exceed a single
                GPU: <strong>Distributed Training &amp; 3D/4D Parallelism</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
