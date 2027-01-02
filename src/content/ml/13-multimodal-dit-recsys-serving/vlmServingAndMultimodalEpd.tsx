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
import { MultimodalEpdDitLab } from './labs/MultimodalEpdDitLab';

function FourWorkloadsProfileSvg() {
  const cards = [
    {
      x: 12,
      title: '1. Text LLM Decode',
      badge: 'GEMV · BW-Bound',
      color: 'var(--accent)',
      soft: 'var(--accent-soft)',
      border: 'var(--accent-border)',
      row1: 'B=1: read 140 GB -> 1 tok',
      row2: 'AI ~ 1 FLOP/B (HBM wall)',
      row3: 'SLO: 15-25 ms P99 ITL',
    },
    {
      x: 214,
      title: '2. VLM Encode+Prefill',
      badge: 'ViT Burst · Compute',
      color: 'var(--purple)',
      soft: 'var(--purple-soft)',
      border: 'var(--purple-border)',
      row1: 'AnyRes img -> 2,880 tok',
      row2: 'AI ~ 180 FLOP/B (O(N^2))',
      row3: 'SLO: 250-500 ms TTFT',
    },
    {
      x: 416,
      title: '3. DiT Video Diffusion',
      badge: 'T-Step Loop · Compute',
      color: 'var(--teal)',
      soft: 'var(--teal-soft)',
      border: 'var(--teal-border)',
      row1: '50 steps x 32K latents',
      row2: 'AI ~ 220 FLOP/B + 3D VAE',
      row3: 'SLO: 5-15 s clip latency',
    },
    {
      x: 618,
      title: '4. DLRM Sparse RecSys',
      badge: 'Gather + All-to-All',
      color: 'var(--warn)',
      soft: 'var(--warn-soft)',
      border: 'var(--warn-border)',
      row1: '1-10 TB sparse tables',
      row2: 'AI ~ 0.2 FLOP/B (Net wall)',
      row3: 'SLO: 10-30 ms P99 CTR',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 158"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Four AI serving workload profiles: Text LLM Decode (HBM bandwidth bound), VLM Encode plus Prefill (compute burst), DiT Video Diffusion (T-step compute loop), and DLRM Sparse RecSys (memory capacity and All-to-All network bound)"
    >
      {cards.map((c) => (
        <g key={c.title}>
          <rect
            x={c.x}
            y={10}
            width={190}
            height={138}
            rx={9}
            fill={c.soft}
            stroke={c.border}
            strokeWidth={1.4}
          />
          <text
            x={c.x + 95}
            y={31}
            textAnchor="middle"
            fontSize="9.6"
            fontWeight="750"
            fill={c.color}
          >
            {c.title}
          </text>
          <rect
            x={c.x + 22}
            y={40}
            width={146}
            height={20}
            rx={4}
            fill="var(--bg-elevated)"
            stroke={c.border}
            strokeWidth={1}
          />
          <text
            x={c.x + 95}
            y={53}
            textAnchor="middle"
            fontSize="7.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={c.color}
          >
            {c.badge}
          </text>
          <text
            x={c.x + 95}
            y={82}
            textAnchor="middle"
            fontSize="7.7"
            fontFamily="var(--font-mono)"
            fill="var(--text-secondary)"
          >
            {c.row1}
          </text>
          <text
            x={c.x + 95}
            y={104}
            textAnchor="middle"
            fontSize="7.7"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
            fontWeight="700"
          >
            {c.row2}
          </text>
          <text
            x={c.x + 95}
            y={128}
            textAnchor="middle"
            fontSize="7.6"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            {c.row3}
          </text>
        </g>
      ))}
    </svg>
  );
}

function AnyResNavitTokenSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of naive 336x336 resize (576 tokens, blurry OCR) versus AnyRes 2x2 plus 1 global tile (2,880 tokens) versus NaViT sequence packing with zero pad waste"
    >
      {/* Left: Fixed 336x336 */}
      <rect x="12" y="10" width="248" height="178" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="136" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--danger)">
        Naive Resize (336×336)
      </text>
      <text x="136" y="45" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 tile · 24×24 = 576 tokens
      </text>
      <rect x="76" y="58" width="120" height="72" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="136" y="90" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        1344×672 → 336×336
      </text>
      <text x="136" y="107" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        16× pixels crushed!
      </text>
      <text x="136" y="152" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Small OCR text unreadable
      </text>
      <text x="136" y="169" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fixed 4.5 MiB embed · Fast
      </text>

      {/* Center: AnyRes 2x2 + Global */}
      <rect x="280" y="10" width="260" height="178" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="410" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--purple)">
        AnyRes Dynamic Tiling (LLaVA-NeXT)
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        4 local crops + 1 global = 5 tiles
      </text>
      {/* 2x2 tiles */}
      <rect x="314" y="60" width="46" height="30" rx="3" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.2" />
      <rect x="364" y="60" width="46" height="30" rx="3" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.2" />
      <rect x="314" y="94" width="46" height="30" rx="3" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.2" />
      <rect x="364" y="94" width="46" height="30" rx="3" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.2" />
      <text x="337" y="79" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">T1</text>
      <text x="387" y="79" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">T2</text>
      <text x="337" y="113" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">T3</text>
      <text x="387" y="113" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">T4</text>
      {/* Global thumbnail */}
      <rect x="434" y="70" width="68" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="468" y="96" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Global
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="8.0" fontWeight="750" fill="var(--purple)">
        5 × 576 = 2,880 tokens (5× burst!)
      </text>
      <text x="410" y="169" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        22.5 MiB embed · Sharp OCR
      </text>

      {/* Right: NaViT Patch n Pack */}
      <rect x="560" y="10" width="248" height="178" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="684" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        NaViT / Qwen2-VL Patch Packing
      </text>
      <text x="684" y="45" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Native aspect + cu_seqlens pack
      </text>
      <rect x="578" y="60" width="212" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
      <rect x="582" y="64" width="68" height="20" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1" />
      <text x="616" y="77" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--teal)">ImgA: 340</text>
      <rect x="654" y="64" width="88" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
      <text x="698" y="77" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--accent)">ImgB: 912</text>
      <rect x="746" y="64" width="40" height="20" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1" />
      <text x="766" y="77" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--purple)">C:192</text>

      <rect x="578" y="96" width="212" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="684" y="114" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2×2 Spatial Merge → 4× fewer LLM tok
      </text>

      <text x="684" y="152" textAnchor="middle" fontSize="7.8" fontWeight="750" fill="var(--ok)">
        0% pad waste via FA-3 varlen
      </text>
      <text x="684" y="169" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2D-RoPE preserves native ratio
      </text>
    </svg>
  );
}

const VARLEN_PACKING_CODE = `import torch
from flash_attn import flash_attn_varlen_func

# Problem: 3 images/docs with native patch counts [340, 912, 192]
# Naive padding to [B=3, S_max=912] wastes 1 - 1444/2736 = 47.2% Tensor Core FLOPs!
# Solution: Pack into 1D ragged tensor + cu_seqlens (cumulative sequence lengths).

q_packed = torch.cat([q_img0, q_img1, q_img2], dim=0)  # shape: [1444, n_heads, d_head]
k_packed = torch.cat([k_img0, k_img1, k_img2], dim=0)
v_packed = torch.cat([v_img0, v_img1, v_img2], dim=0)

cu_seqlens = torch.tensor([0, 340, 1252, 1444], dtype=torch.int32, device="cuda")
max_seqlen = 912

# FlashAttention-3 / FA-2 varlen enforces strict block-diagonal isolation:
# Img 0 attends ONLY to [0..340), Img 1 ONLY to [340..1252), zero cross-leakage!
out_packed = flash_attn_varlen_func(
    q_packed, k_packed, v_packed,
    cu_seqlens_q=cu_seqlens,
    cu_seqlens_k=cu_seqlens,
    max_seqlen_q=max_seqlen,
    max_seqlen_k=max_seqlen,
    causal=False,  # bidirectional ViT / BGE reranker (causal=True for LLM prefill)
)`;

export const vlmServingAndMultimodalEpdTopic: Topic = {
  id: 'vlm-serving-and-multimodal-epd',
  number: '12.1',
  title: 'Multimodal Serving Taxonomy, VLM Token Explosion & EPD Disaggregation',
  summary:
    'Contrasting Text LLM, VLM, DiT Video, and DLRM RecSys hardware profiles; M/G/1 queueing interference bounds; AnyRes/NaViT patch token explosion; 3-Tier Encode–Prefill–Decode (EPD) disaggregation over RDMA; FlashAttention-3 varlen unpadding; and Multimodal Radix image-hash caching.',
  status: 'ready',
  sections: [
    {
      id: 'workload-profiles-and-interference-bounds',
      number: '12.1.1',
      title: 'Serving Workload Profiles & Queueing Interference Bounds',
      depth: 'concept',
      summary:
        'Why non-text AI serving (Vision-Language, Diffusion/Video, Sparse RecSys) breaks LLM-only schedulers, plus formal arithmetic intensity and M/G/1 Pollaczek–Khinchine latency interference bounds.',
      prerequisites: [
        'ML Ch 4 (Prefill GEMM vs. Decode GEMV Roofline & KV-Cache Math)',
        'ML Ch 10 (Continuous Batching, PagedAttention & Prefill-Decode Disaggregation)',
      ],
      terms: [
        'Arithmetic Intensity (FLOP/Byte)',
        'Multimodal Vision Encoder (ViT)',
        'Diffusion Transformer (DiT)',
        'Deep Learning Recommendation Model (DLRM)',
        'Pollaczek–Khinchine M/G/1 Bound',
        'Head-of-Line (HoL) Blocking',
      ],
      slides: [
        {
          id: 'ml-11-four-workloads-intuition',
          title: 'Four AI Serving Archetypes: Why One Scheduler Cannot Fit All',
          subtitle:
            'Stage 1 — Hand-traceable compute, memory, and network profiles across Text, VLM, DiT, and RecSys',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'Text decode is HBM-bandwidth bound, VLM/DiT bursts are compute-bound at 180–220 FLOP/B, and DLRM RecSys is memory-capacity and All-to-All network bound at ~0.2 FLOP/B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <FourWorkloadsProfileSvg />
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem 0.9rem',
                  padding: '0.45rem 0.7rem',
                  borderRadius: '8px',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.4,
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Term Primer:</strong>
                <span>
                  <strong>VAE</strong> (Variational Autoencoder compressing pixels &harr; latents)
                </span>
                <span>
                  <strong>CFG</strong> (Classifier-Free Guidance combining conditional + unconditional passes)
                </span>
                <span>
                  <strong>All-to-All</strong> (every GPU sends a personalized slice to every other GPU)
                </span>
                <span>
                  <strong>FLOP/Byte</strong> (arithmetic intensity: compute ops per byte moved from memory)
                </span>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <MetricChart
                    title="Arithmetic Intensity (FLOP / Byte) Across Serving Workloads (H100 Ridge ≈ 295 FLOP/B)"
                    defaultScale="log"
                    items={[
                      {
                        label: 'DLRM Embedding Gather',
                        sublabel: '64 sparse lookups × 128-dim FP16 (256 B read, ~50 FLOPs)',
                        value: 0.2,
                        displayValue: '0.2 FLOP/B',
                        tone: 'danger',
                      },
                      {
                        label: 'Text LLM Decode (B=1)',
                        sublabel: '140 GB 70B weights read -> 140 GFLOPs for 1 token',
                        value: 1.0,
                        displayValue: '1.0 FLOP/B',
                        tone: 'warn',
                      },
                      {
                        label: 'VLM ViT + Prefill Burst',
                        sublabel: 'AnyRes 2,880 tokens packed GEMM + O(N^2) spatial attn',
                        value: 180,
                        displayValue: '180 FLOP/B',
                        tone: 'purple',
                      },
                      {
                        label: 'DiT Video Step (32K tok)',
                        sublabel: '3D spatiotemporal attention + 2× CFG batched GEMM',
                        value: 220,
                        displayValue: '220 FLOP/B',
                        tone: 'ok',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Concrete 1-Request Trace (Why Hardware Choices Diverge)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Text Decode (B=1):</strong> Reads 140 GB from HBM (<code>41.8 ms</code>), Tensor Cores work <code>0.3 ms</code>. Needs HBM bandwidth (H100/B200).
                      </li>
                      <li>
                        <strong>VLM Burst:</strong> A 5-tile image produces <code>2,880</code> tokens &rarr; <code>~1.5 TFLOPs</code> ViT + <code>~400 TFLOPs</code> 70B prefill in one <code>100 ms</code> spike!
                      </li>
                      <li>
                        <strong>DiT Video:</strong> Runs <code>50</code> non-autoregressive steps over <code>32K</code> latent tokens (<code>0</code> KV cache across steps, huge 3D VAE VRAM at the end).
                      </li>
                      <li>
                        <strong>DLRM RecSys:</strong> Looks up <code>100</code> table IDs inside a <code>4 TB</code> embedding table &rarr; tiny FLOPs, massive DRAM/HBM + cross-GPU <code>All-to-All</code>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Chapters 10 and 11 solved pure text LLM serving. In production, however, frontier AI infrastructure serves four radically different model families whose bottlenecks sit on opposite sides of the hardware roofline:
              </p>
              <ul>
                <li>
                  <strong>Reading the 4-Card Profile Diagram (<code>FourWorkloadsProfileSvg</code>):</strong> Scan left to right across hardware walls. Card 1 (<strong>Text LLM Decode</strong>) streams ~140 GB of 70B weights per step for 1 token, pinned to HBM bandwidth under a 15–25 ms P99 ITL SLO. Card 2 (<strong>VLM Encode+Prefill</strong>) injects an AnyRes 2,880-token ViT burst with <MathFormula tex="O(N^2)" /> spatial attention before token #1 under a 250–500 ms TTFT SLO. Card 3 (<strong>DiT Video Diffusion</strong>) executes 50 non-autoregressive denoising steps over 32K latent tokens plus a 3D VAE decode under a 5–15 s clip SLO. Card 4 (<strong>DLRM Sparse RecSys</strong>) gathers from 1–10 TB embedding tables across GPUs via <code>All-to-All</code> under a strict 10–30 ms CTR SLO.
                </li>
                <li>
                  <strong>Reading the Log-Scale <code>MetricChart</code>:</strong> The chart plots <strong>arithmetic intensity (FLOP/Byte)</strong> on a log scale against the H100 ridge point (<code>~295 FLOP/B</code>). <strong>DLRM Gather</strong> sits three orders of magnitude below the ridge at <code>0.2 FLOP/B</code> (pure memory/network wall), and <strong>Text Decode (B=1)</strong> sits at <code>1.0 FLOP/B</code> (HBM-bandwidth wall). By contrast, <strong>VLM ViT+Prefill</strong> (<code>180 FLOP/B</code>) and <strong>DiT Video Steps</strong> (<code>220 FLOP/B</code>) sit close to the ridge — compute-dense bursts where Tensor Cores dominate.
                </li>
              </ul>
            </>
          ),
          terms: ['Arithmetic Intensity (FLOP/Byte)', 'Multimodal Vision Encoder (ViT)', 'Diffusion Transformer (DiT)', 'Deep Learning Recommendation Model (DLRM)'],
        },
        {
          id: 'ml-11-mg1-interference-derivation',
          title: 'Formal Queueing Bound: Why Mixing ViT Bursts Destroys Decode P99',
          subtitle:
            'Stage 2 — Deriving the M/G/1 Pollaczek–Khinchine variance blow-up when multimodal bursts share a GPU',
          tag: 'Theory & Bound',
          fragments: 1,
          takeaway:
            'Even at moderate 55% average GPU utilization, adding just 5% multimodal ViT/Prefill bursts inflates service-time variance σ² by >9×, blowing up P99 text decode latency via M/G/1 Head-of-Line blocking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.52rem 0.78rem' }}>
                <div className="panel-box-title">
                  Symbol Legend (M/G/1 vs. M/M/1 &amp; Variance Terms)
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.35rem 1.0rem',
                    fontSize: '0.77rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.45,
                  }}
                >
                  <span>
                    <strong>M/G/1 vs. M/M/1</strong> (Kendall notation: Poisson arrivals <em>M</em>, <em>1</em> server; <em>G</em> = arbitrary/heavy-tailed service time vs. <em>M</em> = exponential)
                  </span>
                  <span>
                    <MathFormula tex="\rho = \lambda \mu_S" /> = utilization
                  </span>
                  <span>
                    <MathFormula tex="\mu_S = \mathbb{E}[S]" /> = mean service time
                  </span>
                  <span>
                    <MathFormula tex="\sigma_S^2 = \mathbb{E}[S^2] - \mu_S^2" /> = service-time variance
                  </span>
                  <span>
                    <MathFormula tex="\text{CV}_S^2 = \sigma_S^2 / \mu_S^2" /> = squared coeff. of variation
                  </span>
                </div>
              </div>
              <Derivation
                title="Pollaczek–Khinchine M/G/1 Queueing Interference Bound (Mixed Text + VLM Pool)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Define the Mixed Service Time Distribution S',
                    tex: String.raw`S = \begin{cases} S_{\text{dec}} = 14\text{ ms} & \text{w.p. } 0.95 \text{ (text decode step)} \\ S_{\text{vlm}} = 210\text{ ms} & \text{w.p. } 0.05 \text{ (ViT + 2.8K prefill burst)} \end{cases}`,
                    note: 'Even 1 multimodal burst in 20 scheduling steps creates extreme heavy-tailed variance.',
                  },
                  {
                    label: '2. Compute Mean Service Time vs. Second Moment E[S²]',
                    tex: String.raw`\mathbb{E}[S] = 0.95(14) + 0.05(210) = 23.8\text{ ms}, \quad \mathbb{E}[S^2] = 0.95(14^2) + 0.05(210^2) = 186.2 + 2205 = 2391.2\text{ ms}^2`,
                    note: 'Pure text had E[S²] = 196 ms². Just 5% VLM bursts multiply E[S²] by 12.2×! Before Step 3: ρ = λ·μ_S, σ_S² = E[S²] − μ_S² = 1824.8 ms², CV_S² = σ_S²/μ_S² (M/G/1 arbitrary service vs. M/M/1 where CV² = 1).',
                  },
                  {
                    label: '3. Apply the Pollaczek–Khinchine Mean Waiting Time Formula',
                    tex: String.raw`W_q = \frac{\lambda \, \mathbb{E}[S^2]}{2(1 - \rho)} = \frac{\rho \, (\mu_S^2 + \sigma_S^2)}{2 \, \mu_S \, (1 - \rho)} = \frac{\rho \, \mathbb{E}[S]}{2(1-\rho)}\left(1 + \text{CV}_S^2\right), \quad \text{CV}_S^2 = \frac{\sigma_S^2}{\mu_S^2}`,
                    note: 'Unlike M/M/1 (CV² = 1) or deterministic M/D/1 (CV² = 0), wait time scales linearly with (1 + CV²)! Here CV² = (2391.2 − 566.4)/566.4 = 3.22.',
                  },
                  {
                    label: '4. Compare Expected Wait at Same Utilization ρ = 0.55',
                    tex: String.raw`W_q^{\text{pure text}} = \frac{0.55 \times 14}{2(0.45)} \approx 8.6\text{ ms} \quad \text{vs.} \quad W_q^{\text{mixed}} = \frac{0.55 \times 23.8}{2(0.45)}(1 + 3.22) \approx \mathbf{61.4\text{ ms}} \; (\text{P99 } > 220\text{ ms!})`,
                    note: 'Even at 55% GPU utilization, strict 25 ms P99 ITL SLOs collapse unless ViT + Prefill are disaggregated!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Hardware & Queueing Asymmetry">
                  Text decode needs <strong>HBM bandwidth</strong> and low service-time variance (<MathFormula tex="\text{CV}_S^2 \approx 0" />). ViT encoders are <strong>compute-bound</strong> with zero KV cache, massive dynamic <MathFormula tex="O(N^2)" /> spatial bursts, and tolerate <code>FP16/BF16</code> Tensor Cores on cheaper GPUs (L40S / A10G) without needing 80–192 GB HBM3e!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 steps of the Pollaczek–Khinchine derivation to see why a colocated continuous-batching scheduler collapses long before 80% GPU utilization:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Distribution):</strong> Only 1 in 20 scheduling steps is a <code>210 ms</code> ViT+Prefill burst; 95% are fast <code>14 ms</code> decode steps. That looks benign on a naive mean latency chart.
                </li>
                <li>
                  <strong>Step 2 (First vs. Second Moment):</strong> The mean <MathFormula tex="\mu_S = \mathbb{E}[S]" /> shifts modestly from <code>14 ms</code> to <code>23.8 ms</code> (<code>1.7×</code>), because the burst only happens 5% of the time. Squaring it in <MathFormula tex="\mathbb{E}[S^2]" />, however, makes <code>0.05 × 210² = 2,205 ms²</code> completely dwarf <code>0.95 × 14² = 186.2 ms²</code> — inflating the second moment by <strong>12.2×</strong>!
                </li>
                <li>
                  <strong>Step 3 (Pollaczek–Khinchine Formula):</strong> In Kendall notation, <strong>M/G/1</strong> models Poisson arrivals (<em>M</em>), arbitrary/heavy-tailed service times (<em>G</em>), and 1 server. Waiting time scales with <MathFormula tex="(1 + \text{CV}_S^2)" />, where <MathFormula tex="\text{CV}_S^2 = \sigma_S^2/\mu_S^2 = 3.22" /> (versus <code>0</code> for deterministic M/D/1 and <code>1</code> for memoryless exponential M/M/1).
                </li>
                <li>
                  <strong>Step 4 (At ρ = 0.55):</strong> At the exact same 55% utilization, mean queue wait jumps over <strong>7×</strong> from <code>8.6 ms</code> (deterministic pure text) to <code>61.4 ms</code> (mixed), pushing P99 past <code>220 ms</code>! Even with Chunked Prefill (Ch 10), an un-chunked ViT forward pass on a 5-tile image or 16-frame clip blocks every concurrent streaming user until explicitly disaggregated.
                </li>
              </ul>
            </>
          ),
          terms: ['Pollaczek–Khinchine M/G/1 Bound', 'Head-of-Line (HoL) Blocking'],
          references: [
            {
              label: 'DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving',
              authors: 'Zhong et al.',
              venue: 'OSDI 2024',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-11-stage2-check',
          title: 'Retrieval Check: Mixed-Workload Queueing Collapse',
          subtitle: 'Predict why a 55%-utilized colocated cluster misses a 25 ms P99 ITL SLO',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`A colocated H100 cluster serves 95% text decode steps (14 ms each) and 5% VLM image+prefill bursts (210 ms each). Average GPU utilization is only ρ = 0.55.`}
              prompt="According to the Pollaczek–Khinchine M/G/1 bound, what drives the P99 decode ITL breach despite 45% idle headroom?"
              options={[
                {
                  id: 'a',
                  label: 'Text decode arithmetic intensity rises above the H100 ridge point at 55% utilization',
                  detail: 'Higher batch arithmetic intensity saturates Tensor Cores instead of HBM.',
                },
                {
                  id: 'b',
                  label: 'The 5% heavy-tailed VLM bursts inflate E[S²] and CV² = σ²/μ², causing multi-100 ms Head-of-Line queueing stalls',
                  detail: 'Waiting time scales with E[S²]/(2(1-ρ)), so rare 210 ms bursts dominate variance and stall co-scheduled 14 ms decodes.',
                },
                {
                  id: 'c',
                  label: 'L40S GPUs have faster HBM3e bandwidth than H100 GPUs for autoregressive text decode',
                  detail: 'GDDR6 on L40S outperforms HBM3 on H100 for GEMV steps.',
                },
                {
                  id: 'd',
                  label: 'NCCL All-to-All barriers block single-node ViT inference even when TP=1',
                  detail: 'Single-GPU ViT encoders always invoke cross-node All-to-All collectives.',
                },
              ]}
              correctId="b"
              explanation="In M/G/1 queueing, mean wait scales with (1 + CV²) where CV² = σ²/μ². Mixing 5% 210 ms ViT+Prefill bursts with 14 ms decode steps multiplies E[S²] by >12×, creating Head-of-Line stalls that breach 25 ms ITL even at 55% utilization."
            />
          ),
          notes: (
            <p>
              <strong>Why (b) is right and the distractors fail:</strong> Always inspect second moments (<MathFormula tex="\sigma_S^2" />) and tail service times, not just mean utilization <MathFormula tex="\rho" />, whenever heterogeneous modalities share a queue. Because M/G/1 wait time scales with <MathFormula tex="1 + \text{CV}_S^2" />, the rare 210 ms bursts inflate <MathFormula tex="\mathbb{E}[S^2]" /> by 12.2× and stall co-scheduled 14 ms decode steps via Head-of-Line blocking. Distractor <strong>(a)</strong> is false because small-batch text decode stays HBM-bandwidth bound around ~1 FLOP/B far below the H100 ridge; <strong>(c)</strong> reverses hardware reality (L40S GDDR6 is 864 GB/s vs. H100 HBM3 3.35 TB/s); and <strong>(d)</strong> invents a nonexistent All-to-All barrier on single-GPU <code>TP=1</code> ViT inference.
            </p>
          ),
        },
      ],
    },
    {
      id: 'vlm-epd-and-varlen-packing',
      number: '12.1.2',
      title: 'VLM Token Explosion, 3-Tier EPD Disaggregation & varlen Packing',
      depth: 'mechanism',
      summary:
        'How AnyRes/NaViT dynamic tiling expands one image into 2,880+ tokens; 3-Tier Encode–Prefill–Decode (EPD) pools with RDMA embedding transfer; FlashAttention-3 varlen unpadding; and Multimodal Radix image-hash caching.',
      prerequisites: [
        'Section 12.1.1 (Workload Profiles & M/G/1 Interference)',
        'ML Ch 5 (FlashAttention-3) & Ch 11 (RadixAttention Prefix Caching)',
      ],
      terms: [
        'AnyRes Dynamic Tiling',
        'NaViT Sequence Packing',
        'Encode–Prefill–Decode (EPD)',
        'varlen Ragged Unpadding (cu_seqlens)',
        'Multimodal Radix Image-Hash Cache',
      ],
      slides: [
        {
          id: 'ml-11-anyres-navit-explosion',
          title: 'AnyRes & NaViT: Why One Image Costs 2,880+ Tokens',
          subtitle:
            'Stage 3 — High-res tiling preserves small text/UI details but multiplies ViT FLOPs and LLM KV-cache',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'Dynamic resolution schemes like AnyRes and NaViT stop blurry 336² downscaling by emitting 2,000–5,000 visual tokens per image/video—turning a single prompt into a long-context prefill burst.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <AnyResNavitTokenSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Worked KV-Cache &amp; Compute Impact (Llama-3 70B GQA)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      At <code>320 KiB/token</code> (Ch 4: 80 layers, 8 KV heads, <code>d_h=128</code>, BF16):
                      <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.05rem' }}>
                        <li>1 fixed 336² tile (<code>576 tok</code>): <code>180 MiB</code> KV cache.</li>
                        <li>1 <code>AnyRes 2×2+1</code> screenshot (<code>2,880 tok</code>): <strong><code>900 MiB</code></strong> KV cache!</li>
                        <li>16-frame 720p video (<code>4,608 tok</code>): <strong><code>1.44 GiB</code></strong> per single video request!</li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Pixel-Shuffle / Spatial 2×2 Merging (Qwen2-VL / InternVL)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      ViT runs on fine <code>14×14</code> patches so OCR stays crisp, then an MLP projector merges adjacent <code>2×2</code> patch embeddings (<MathFormula tex="4\times" /> channel concat → linear projection), cutting LLM sequence length by <strong>4×</strong> while keeping <code>E</code>-stage ViT compute quadratic in raw patch count!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Early VLMs resized every image to a fixed square (e.g., <code>336×336</code> → <MathFormula tex="24 \times 24 = 576" /> patches). That crushed wide documents, code screenshots, and multi-panel charts into unreadable smudges.
              </p>
              <p>
                Modern VLMs use two approaches: (1) <strong>AnyRes</strong> (LLaVA-NeXT) slices high-resolution images into up to <MathFormula tex="2 \times 2" /> or <MathFormula tex="3 \times 3" /> local 336² tiles plus 1 downsampled global thumbnail; (2) <strong>NaViT</strong> (Dehghani et al., NeurIPS 2023) / <strong>Qwen2-VL</strong> pack variable aspect-ratio patches directly with 2D-RoPE and 2×2 spatial token merging. Both solve OCR accuracy—at the cost of exploding token counts and variable ViT shapes!
              </p>
            </>
          ),
          terms: ['AnyRes Dynamic Tiling', 'NaViT Sequence Packing'],
          references: [
            {
              label: "Patch n' Pack: NaViT, a Vision Transformer for any Aspect Ratio and Resolution",
              authors: 'Dehghani et al.',
              venue: 'NeurIPS 2023',
              year: 2023,
            },
          ],
        },
        {
          id: 'ml-11-epd-3tier-disaggregation',
          title: 'Encode–Prefill–Decode (EPD) 3-Tier Disaggregation',
          subtitle:
            'Stage 3 — Shipping compact vision embeddings over RDMA instead of stranding ViT bursts inside LLM pools',
          tag: 'Architecture',
          takeaway:
            '3-Tier EPD isolates ViT encoding on compute-dense L40S/A10G pools and streams compact [S_img, d] embeddings (<36 MiB) over RDMA to Prefill H100s—protecting Decode ITL while cutting ViT cost.',
          visual: (
            <SequenceDiagram
              title="3-Tier EPD Request Lifecycle (AnyRes 2,880-Token Screenshot on Llama-3 70B)"
              actors={[
                { id: 'router', label: 'Multimodal Router', sublabel: 'mm_hash + sticky route' },
                { id: 'encode', label: 'E-Pool (L40S)', sublabel: 'ViT-L/NaViT · FP16' },
                { id: 'prefill', label: 'P-Pool (H100)', sublabel: 'Compute-heavy GEMM' },
                { id: 'decode', label: 'D-Pool (H100/B200)', sublabel: 'BW-heavy · P99 ≤ 25 ms' },
              ]}
              steps={[
                {
                  from: 'router',
                  to: 'encode',
                  label: '1. Dispatch raw image bytes / tiles on mm_hash miss',
                  cost: '~1–3 ms HTTP/gRPC',
                  detail:
                    'Router computes SHA-256 / perceptual mm_hash. On cache miss, sends JPEG/PNG tiles ONLY to the E-Pool (cheaper L40S/A10G GPUs with zero LLM weights resident!).',
                },
                {
                  from: 'encode',
                  to: 'encode',
                  label: '2. Run ViT + Spatial Merge Projector',
                  cost: '~34 ms on L40S',
                  detail:
                    'Produces vision embedding tensor E_vis of shape [2880, 4096] in BF16 = 22.5 MiB. Notice this requires ZERO KV cache and ZERO LLM HBM!',
                },
                {
                  from: 'encode',
                  to: 'prefill',
                  label: '3. RDMA / NIXL Transfer of E_vis embedding tensor',
                  cost: '22.5 MiB -> ~0.5 ms!',
                  detail:
                    'Over 400 Gbps RoCEv2/InfiniBand (~45 GB/s), shipping 22.5 MiB of vision embeddings takes 0.5 ms — ~40× smaller than the 900 MiB KV cache shipped later!',
                },
                {
                  from: 'prefill',
                  to: 'decode',
                  label: '4. Prefill text+vision tokens -> RDMA KV-Cache handoff',
                  cost: '900 MiB -> ~20 ms',
                  kind: 'return',
                  detail:
                    'P-Pool runs Chunked Prefill across [text + E_vis], writes 900 MiB KV blocks via NIXL/Mooncake RDMA into D-Pool PagedAttention slots, and D-Pool streams tokens at 14 ms ITL!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why split <strong>Encode (E)</strong> out from <strong>Prefill (P)</strong> instead of keeping E+P coupled? Three systems facts make 3-Tier <strong>EPD</strong> strictly superior at scale (implemented via vLLM V1 <code>ECConnector</code> / SGLang multimodal disaggregation):
              </p>
              <ul>
                <li>
                  <strong>Silicon Cost Match:</strong> A ViT encoder is ~0.3B–2B parameters — it does not need 80–192 GB HBM3e or NVLink TP=8! Running ViT on L40S (<code>48 GB, ~362 TFLOPS FP16, ~$1.10/hr</code>) instead of tying up an H100 (<code>~$3.50/hr</code>) cuts encoder $/FLOP dramatically.
                </li>
                <li>
                  <strong>Tiny RDMA Payload:</strong> Shipping vision embeddings <MathFormula tex="[S_{\text{vis}}, d_{\text{model}}]" /> transfers <code>2 bytes/dim</code> once, whereas Prefill→Decode KV transfer ships <MathFormula tex="2 \cdot L \cdot n_{\text{kv}} \cdot d_h" /> bytes per token (<code>320 KiB</code> vs. <code>8 KiB</code> = <strong>40× smaller</strong> for <code>E → P</code>!).
                </li>
                <li>
                  <strong>Independent Elasticity &amp; Fault Isolation:</strong> Video-heavy bursts scale the E-pool independently without triggering OOMs or HoL stalls on P/D pools.
                </li>
              </ul>
            </>
          ),
          terms: ['Encode–Prefill–Decode (EPD)'],
        },
        {
          id: 'ml-11-varlen-unpadding',
          title: 'varlen Unpadding: Zero-Waste Ragged Packing for ViTs & Rerankers',
          subtitle:
            'Stage 3 & 5 — FlashAttention-3 cu_seqlens packing eliminates 50–80% padding FLOPs on mixed-res batches',
          tag: 'Code Walkthrough',
          takeaway:
            'Padding variable-length images or RAG cross-encoder reranker pairs to S_max wastes massive compute; packing into 1D tensors with cumulative offsets (cu_seqlens) via flash_attn_varlen_func hits 100% useful token density.',
          visual: (
            <CodeWalkthrough
              title="Unpadded Ragged Packing with FlashAttention varlen (ViT / Cross-Encoder Rerankers)"
              filename="varlen_encoder_pack.py"
              language="python"
              code={VARLEN_PACKING_CODE}
              steps={[
                {
                  title: 'The Mixed-Resolution / Reranker Padding Waste',
                  lines: [4, 5, 6],
                  tag: 'Bottleneck',
                  explanation:
                    'Suppose a batch has 3 items of lengths [340, 912, 192] (e.g., native-aspect NaViT images or Ch 14 Cross-Encoder RAG reranker passages). Naive [3, 912] padding executes 2,736 token slots when only 1,444 are real — wasting 47.2% of Tensor Core FLOPs and SRAM bandwidth!',
                },
                {
                  title: 'Concatenate into 1D Packed Sequence',
                  lines: [8, 9, 10],
                  tag: 'Unpadding',
                  explanation:
                    'Strip all PAD tokens and concatenate valid tokens back-to-back along dim=0 into shape [total_tokens=1444, n_heads, d_head]. Linear QKV/MLP projections immediately run as a single dense [1444, d] GEMM with 0% padding waste!',
                },
                {
                  title: 'Build Cumulative Sequence Offsets (cu_seqlens)',
                  lines: [12, 13],
                  tag: 'Metadata',
                  explanation:
                    'cu_seqlens = [0, 340, 1252, 1444] tells the kernel the exact start/end offset of every request in the 1D buffer without copying or masking tensors in Python.',
                },
                {
                  title: 'Block-Diagonal Isolation Inside FlashAttention-3',
                  lines: [17, 18, 19, 20, 21, 22, 23],
                  tag: 'FA-3 Kernel',
                  explanation:
                    'Inside SRAM, each thread block reads cu_seqlens[b]..cu_seqlens[b+1] so Image 0 never attends to Image 1. FlashAttention-3 (Hopper TMA/WGMMA async + FP8) runs full bidirectional (causal=False) or causal attention at peak utilization across ragged shapes!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This exact <code>varlen</code> unpadding pattern powers both <strong>NaViT/Qwen2-VL encoders</strong> and high-throughput <strong>BERT/BGE Cross-Encoder Rerankers &amp; Embedding servers</strong> (such as Text Embeddings Inference, Infinity, and vLLM pooling runners). Without <code>varlen</code> packing, a single 8,192-token document inside a batch of 128-token queries forces every short query to pad out to <code>S_max = 8,192</code> — burning 64× wasted attention and FFN FLOPs. Concatenating valid tokens along <code>dim=0</code> turns QKV and MLP projections into a single zero-waste dense GEMM, while passing <code>cu_seqlens</code> into <code>flash_attn_varlen_func</code> lets each SRAM thread block enforce exact block-diagonal isolation with zero cross-request leakage and zero materialization of a giant <code>[B, S, S]</code> mask.
            </p>
          ),
          terms: ['varlen Ragged Unpadding (cu_seqlens)'],
          references: [
            {
              label: 'FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision',
              authors: 'Shah et al.',
              venue: 'NeurIPS 2024',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-11-hol-blocking-and-radix-mm',
          title: 'Mixed HoL Blocking vs. Multimodal Radix Image-Hash Caching',
          subtitle:
            'Stage 4 & 5 — Step-by-step state trace comparing colocated failure against mm_hash KV reuse',
          tag: 'Failure & SOTA',
          takeaway:
            'Hashing image pixel tiles into a deterministic mm_hash lets RadixAttention cache both ViT embeddings and vision KV blocks across multi-turn chats and multi-question document agents.',
          visual: (
            <StateTrace
              title="Multimodal Serving Trace: Colocated HoL Stall vs. EPD + Radix mm_hash Cache"
              columns={['Pipeline Component', 'Colocated (Naive)', 'EPD + Radix mm_hash']}
              steps={[
                {
                  label: 'T=0: Text Batch Active',
                  summary:
                    '32 text users are streaming decode at 14.0 ms ITL. Everything meets the 25 ms P99 SLO.',
                  status: 'ok',
                  state: {
                    'Decode P99 ITL': '14.0 ms (OK)',
                    'ViT / E-Pool Load': 'Idle (shared H100)',
                    'Radix KV Pool': 'Text prefixes warm',
                  },
                },
                {
                  label: 'T=1: 16-Frame Video Arrives',
                  summary:
                    'User uploads a 720p 16-frame clip (4,608 vision tokens). Colocated scheduler triggers a 58 ms ViT burst + 152 ms prefill on the SAME H100!',
                  status: 'fault',
                  state: {
                    'Decode P99 ITL': '224.0 ms (9× SLO BREACH!)',
                    'ViT / E-Pool Load': 'Blocks all 32 decode streams; spikes HBM activations',
                    'Radix KV Pool': '4,608 vision blocks force text preemption',
                  },
                },
                {
                  label: 'T=2: EPD Offloads ViT + Prefill',
                  summary:
                    'Under 3-Tier EPD, L40S E-Pool computes [4608, 4096] (36 MiB), ships via RDMA (0.8 ms) to P-Pool, while D-Pool keeps decoding at 14.2 ms!',
                  status: 'ok',
                  state: {
                    'Decode P99 ITL': '14.2 ms (ZERO HoL spike!)',
                    'ViT / E-Pool Load': '118 ms isolated on $1.10/hr L40S',
                    'Radix KV Pool': 'P-Pool inserts mm_hash(clip) -> 4,608 KV blocks',
                  },
                },
                {
                  label: 'T=3: Follow-Up Question on Same Clip',
                  summary:
                    'User asks a 2nd question about the same video clip. Router matches mm_hash in E-cache & Radix tree!',
                  status: 'ok',
                  state: {
                    'Decode P99 ITL': '14.1 ms (SLO met)',
                    'ViT / E-Pool Load': '0 ms (SKIPPED via mm_hash cache!)',
                    'Radix KV Pool': '4,608 vision KV blocks reused -> TTFT drops 271 ms -> 15 ms!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In text-only RadixAttention (Ch 11), tree edges are keyed by integer token IDs. For multimodal requests, SGLang and vLLM assign a deterministic content hash (<code>mm_hash</code>, e.g., SHA-256 of raw image bytes or per-tile pixel tensor) to the placeholder vision token span inside the Radix Tree!
              </p>
              <Callout kind="pitfall" title="Watch Out for Multi-Turn Image Position Shifts">
                Exact KV-cache reuse in a causal Transformer requires the prefix <em>before</em> the image to match too (because RoPE position indices shift if prior text length changes). Therefore, place static system prompts + uploaded images <strong>first</strong> in the prompt, and append dynamic per-turn questions <strong>after</strong> the image tokens so <code>mm_hash</code> prefixes hit cleanly!
              </Callout>
            </>
          ),
          terms: ['Multimodal Radix Image-Hash Cache', 'Head-of-Line (HoL) Blocking'],
          references: [
            {
              label: 'SGLang: Efficient Execution of Structured Language Model Programs',
              authors: 'Zheng et al.',
              venue: 'NeurIPS 2024',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-11-epd-lab-slide',
          title: 'Interactive Lab: VLM Token Explosion & 3-Tier EPD Simulator',
          subtitle:
            'Explore how AnyRes/Video bursts stall colocated decode vs. L40S→H100 EPD + mm_hash caching',
          tag: 'Interactive Lab',
          visual: <MultimodalEpdDitLab allowedTabs={['epd']} defaultTab="epd" />,
          notes: (
            <p>
              Run three quick self-study experiments in this lab: <strong>(1)</strong> Keep <em>Colocated ViT+LLM</em> selected and step from <strong>Single Tile 336²</strong> to <strong>AnyRes 2×2+1</strong> to <strong>16-Frame Video NaViT</strong> — watch Decode P99 ITL spike past the 25 ms SLO line as ViT burst duration inflates <MathFormula tex="\text{CV}_S^2" />. <strong>(2)</strong> Flip to <strong>3-Tier EPD</strong> and compare the RDMA embedding payload (<code>4.5–36 MiB</code>, under <code>1 ms</code> at 400 Gbps) against the <code>180–1,440 MiB</code> KV cache — notice Decode P99 ITL snaps back to ~14 ms! <strong>(3)</strong> Toggle a <strong>Turn-2 follow-up</strong> to see <code>mm_hash</code> skip ViT encoding completely (<code>0 ms</code> E-Pool cost) and collapse TTFT.
            </p>
          ),
        },
        {
          id: 'ml-11-epd-check',
          title: 'Retrieval Check: Designing a Cost-Optimal VLM EPD Cluster',
          subtitle: 'Verify the payload asymmetry and GPU pool specialization of 3-Tier EPD',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`You serve a 70B VLM receiving 1,000 req/s of 5-tile AnyRes screenshots (2,880 vision tokens each, d_model=4096, BF16) plus 15,000 concurrent text-only decode streams requiring P99 ITL ≤ 25 ms.`}
              prompt="Why is 3-Tier EPD (L40S Encode → H100 Prefill → H100 Decode) superior to colocating ViT on the Decode pool or shipping KV cache from Encode?"
              options={[
                {
                  id: 'a',
                  label: 'The Encode pool generates the full 900 MiB KV cache so Prefill can be skipped completely',
                  detail: 'ViT encoders natively compute all 80 LLM layers of KV tensors.',
                },
                {
                  id: 'b',
                  label: 'L40S GPUs run FP8 Tensor Cores exclusively for autoregressive Decode at higher HBM bandwidth than H100',
                  detail: 'Decode should be placed on L40S while ViT runs on B200.',
                },
                {
                  id: 'c',
                  label: 'AnyRes guarantees every image produces exactly 576 tokens, eliminating variable sequence lengths',
                  detail: 'Dynamic tiling pads all screenshots to a constant 576-token span.',
                },
                {
                  id: 'd',
                  label: 'ViT needs zero KV cache and fits on cheaper L40S GPUs, shipping only a 22.5 MiB embedding over RDMA (~0.5 ms) while keeping Decode P99 ITL isolated',
                  detail: 'Separating Encode onto L40S avoids H100 HoL stalls and transfers 40× less data than KV caches.',
                },
              ]}
              correctId="d"
              explanation="In 3-Tier EPD, ViT encoding has no KV cache and thrives on cost-efficient L40S compute GPUs. Shipping the [2880, 4096] BF16 embedding tensor costs only 22.5 MiB (~0.5 ms over 400G RDMA), whereas the downstream 70B KV cache is 900 MiB (40× larger)—and Decode GPUs remain 100% shielded from ViT HoL stalls!"
            />
          ),
          notes: (
            <p>
              <strong>Payload ratio &amp; distractor check:</strong> Keep this Staff design rule handy: <MathFormula tex="\text{Embed} = 2 d_{\text{model}}" /> bytes/token (<code>8 KiB</code> for <code>d=4096</code> BF16) vs. <MathFormula tex="\text{KV} = 4 L n_{\text{kv}} d_h" /> bytes/token (<code>320 KiB</code> for Llama-3 70B GQA) — a <strong>40× smaller</strong> transfer across <code>E → P</code>! For the wrong options: <strong>(a)</strong> ViT never computes LLM KV layers; <strong>(b)</strong> L40S GDDR6 bandwidth loses badly to H100 HBM3 on decode; and <strong>(c)</strong> AnyRes dynamically multiplies tiles (5 × 576 = 2,880 tokens), it does not cap at 576.
            </p>
          ),
        },
      ],
    },
  ],
};
