import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { MultimodalEpdDitLab } from './labs/MultimodalEpdDitLab';

function DitSequenceParallelSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of DeepSpeed-Ulysses Sequence Parallelism (All-to-All sequence-to-head transpose) versus Ring Attention Sequence Parallelism (P2P KV rotation) versus DistriFusion (async stale-KV overlap)"
    >
      {/* Left: Ulysses */}
      <rect x="12" y="10" width="256" height="182" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="140" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--accent)">
        DeepSpeed-Ulysses SP (All-to-All)
      </text>
      <text x="140" y="45" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Norm/MLP: [S/N, H] → Attn: [S, H/N]
      </text>

      <rect x="28" y="58" width="224" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.1" />
      <text x="140" y="77" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        GPU0..3 hold S/4 tokens, ALL H heads
      </text>

      <rect x="28" y="96" width="224" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.2" />
      <text x="140" y="111" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        All-to-All (Q,K,V) ↔ All-to-All (Out)
      </text>

      <rect x="28" y="128" width="224" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.1" />
      <text x="140" y="145" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        FlashAttention on FULL S, H/4 heads!
      </text>

      <text x="140" y="176" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Lowest comm O(Sd/N); requires N | H
      </text>

      {/* Center: Ring SP */}
      <rect x="282" y="10" width="256" height="182" rx="9" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="410" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--teal)">
        Ring Attention SP (P2P KV Ring)
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Keeps [S/N, H] sharded at every step
      </text>

      <rect x="298" y="58" width="224" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.1" />
      <text x="410" y="77" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Local Q_i attends to local K_i, V_i
      </text>

      <rect x="298" y="96" width="224" height="24" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.2" />
      <text x="410" y="111" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Async P2P Send/Recv K,V Ring (N-1 hops)
      </text>

      <rect x="298" y="128" width="224" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.1" />
      <text x="410" y="145" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Online Softmax merges ring chunks
      </text>

      <text x="410" y="176" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Works for any H; xDiT pairs Ulysses×Ring
      </text>

      {/* Right: DistriFusion */}
      <rect x="552" y="10" width="256" height="182" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="680" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        DistriFusion (Stale-KV Async)
      </text>
      <text x="680" y="45" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Exploits tiny step-to-step Δx_t
      </text>

      <rect x="568" y="58" width="224" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.1" />
      <text x="680" y="77" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Compute step t using K,V from step t+1!
      </text>

      <rect x="568" y="96" width="224" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="680" y="111" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        AllGather(K_t, V_t) hidden behind compute
      </text>

      <rect x="568" y="128" width="224" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.1" />
      <text x="680" y="145" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fresh K_t arrives ready for step t-1
      </text>

      <text x="680" y="176" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero exposed sync wait (step 1 warm-up)
      </text>
    </svg>
  );
}

function DlrmAllToAllArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="DLRM Hybrid Parallelism: Model-Parallel sharded terabyte sparse embedding tables feed an All-to-All collective into Data-Parallel interaction and top MLP layers, with Zipfian hot-key skew stalling Rank 2"
    >
      {/* Left: Model-Parallel Sparse Tables */}
      <rect x="12" y="10" width="268" height="186" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="146" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--purple)">
        1. Model-Parallel Sparse Tables (TB)
      </text>
      <text x="146" y="45" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sharded across GPUs (HBM + DRAM)
      </text>

      {[
        { y: 58, rank: 'Rank 0', tables: 'Tables A, B · 0.78 ms', hot: false },
        { y: 92, rank: 'Rank 1', tables: 'Tables C, D · 0.82 ms', hot: false },
        { y: 126, rank: 'Rank 2', tables: 'Table E (#4291 HOT!) · 5.40 ms', hot: true },
        { y: 160, rank: 'Rank 3', tables: 'Tables F, G · 0.75 ms', hot: false },
      ].map((r) => (
        <g key={r.rank}>
          <rect
            x="26"
            y={r.y}
            width="240"
            height="26"
            rx="4"
            fill={r.hot ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
            stroke={r.hot ? 'var(--danger)' : 'var(--border)'}
            strokeWidth={r.hot ? 1.5 : 1}
          />
          <text
            x="38"
            y={r.y + 16}
            fontSize="7.6"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={r.hot ? 'var(--danger)' : 'var(--text)'}
          >
            {r.rank}: {r.tables}
          </text>
        </g>
      ))}

      {/* Arrow into All-to-All */}
      <line x1="280" y1="103" x2="310" y2="103" stroke="var(--warn)" strokeWidth="2.2" />
      <polygon points="306,98 316,103 306,108" fill="var(--warn)" />

      {/* Center: All-to-All Barrier */}
      <rect x="318" y="28" width="184" height="150" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="410" y="50" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--warn)">
        2. NCCL All-to-All
      </text>
      <text x="410" y="66" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        MP Shards → DP Batch
      </text>

      <rect x="334" y="80" width="152" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="410" y="99" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--danger)">
        Synchronous Barrier!
      </text>
      <text x="410" y="114" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Ranks 0,1,3 idle 4.6 ms
      </text>

      <text x="410" y="146" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fix: Col-Wise + Dedupe
      </text>
      <text x="410" y="162" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        + Hot-ID L1 GPU Cache
      </text>

      {/* Arrow into DP MLP */}
      <line x1="502" y1="103" x2="532" y2="103" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="528,98 538,103 528,108" fill="var(--ok)" />

      {/* Right: Data-Parallel MLP */}
      <rect x="540" y="10" width="268" height="186" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="674" y="30" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        3. Data-Parallel Dense MLP (B/N)
      </text>
      <text x="674" y="45" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Weights replicated on every GPU
      </text>

      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect
            x="556"
            y={58 + r * 34}
            width="236"
            height="26"
            rx="4"
            fill="var(--bg-elevated)"
            stroke="var(--ok-border)"
            strokeWidth="1"
          />
          <text
            x="674"
            y={75 + r * 34}
            textAnchor="middle"
            fontSize="7.0"
            fontFamily="var(--font-mono)"
            fill="var(--text-secondary)"
          >
            Rank {r}: Batch[{r * 512}..{(r + 1) * 512 - 1}] × All Tables → CTR
          </text>
        </g>
      ))}
    </svg>
  );
}

const NCCL_FORENSICS_CODE = `# 1. Live GPU SM vs. Memory vs. PCIe/NVLink telemetry (catch L40S/H100 pool saturation)
nvidia-smi dmon -s umt -d 1 -c 30
# Look for: low SM% (<25%) + high Rx/Tx PCIe or NVLink stall -> communication/RDMA bound!

# 2. Isolate physical NIC/NVLink health vs. DLRM Zipfian hot-key skew via NCCL collective benchmark
NCCL_DEBUG=INFO NCCL_DEBUG_SUBSYS=NET,COLL \\
  ./build/alltoall_perf -b 8M -e 256M -f 2 -g 8
# If synthetic alltoall_perf achieves >90% busbw (~45 GB/s/NIC) yet production DLRM stalls:
# -> Network is HEALTHY; bug is application Zipfian key skew or missing unique() coalescing!

# 3. Inspect PyTorch Profiler / Nsight Systems trace for VLM TTFT SLA breakdown
# Check 3 timestamps per request ID:
#   t_e_queue   = E-Pool queueing + ViT execute (target < 45 ms on L40S)
#   t_rdma_xfer = NIXL/UCX embedding handoff E -> P (target < 2 ms for 22.5 MiB)
#   t_p_prefill = P-Pool Chunked Prefill + KV RDMA P -> D (check Radix mm_hash hit rate!)`;

export const ditVideoRecsysAndProdServingTopic: Topic = {
  id: 'dit-video-recsys-and-prod-serving',
  number: '12.2',
  title: 'Diffusion/Video (DiT), Sparse RecSys (DLRM) & Staff Fleet Production',
  summary:
    'DiT / Flow Matching 2× CFG batching, Ulysses & Ring Sequence Parallelism (xDiT / DistriFusion), 3D VAE spatial-tiling memory cliffs and quantized temporal flicker, TeaCache & FBCache step-skipping SOTA, DLRM hybrid Table-Sharded + Data-Parallel All-to-All stragglers, heterogeneous L40S→H100/B200 fleet sizing, and NCCL straggler forensics.',
  status: 'ready',
  sections: [
    {
      id: 'dit-video-and-dlrm-internals',
      number: '12.2.1',
      title: 'DiT Video Parallelism, TeaCache, 3D VAE Cliffs & DLRM All-to-All',
      depth: 'internals',
      summary:
        'Sequence parallelism (Ulysses, Ring, xDiT, DistriFusion), 2× CFG batching, 3D VAE tiling & temporal flicker, TeaCache/FBCache SOTA, and DLRM hybrid MP+DP All-to-All straggler skew.',
      prerequisites: [
        'Topic 12.1 (Multimodal Workloads & EPD)',
        'ML Ch 5 (FlashAttention Online Softmax) & Ch 7 (All-to-All & Ring Context Parallelism)',
      ],
      terms: [
        'Classifier-Free Guidance (CFG)',
        'Ulysses Sequence Parallelism',
        'Ring Sequence Parallelism',
        'DistriFusion (Stale-KV Async)',
        '3D VAE Spatial Tiling',
        'TeaCache (Timestep Embedding Aware Cache)',
        'FBCache (First-Block Cache)',
        'DLRM Hybrid MP+DP All-to-All',
      ],
      slides: [
        {
          id: 'ml-11-dit-cfg-and-3d-vae',
          title: 'DiT / Flow Matching: 2× CFG Batching & 3D VAE Memory Cliffs',
          subtitle:
            'Stage 3 — Why diffusion transformers need zero KV cache across steps yet hit a sudden 42 GiB OOM at the very end',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'Batching conditional and unconditional CFG branches doubles Tensor Core efficiency per denoising step, while spatial/temporal 3D VAE tiling prevents late-stage 40+ GiB activation OOM cliffs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '8px',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.48,
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English Setup:</strong>{' '}
                A <strong>Diffusion / Flow Matching</strong> model starts from random Gaussian noise inside a compressed <strong>latent space</strong> (much smaller than raw RGB pixels) and runs <MathFormula tex="T" /> iterative <strong>denoising steps</strong>. At each step <MathFormula tex="t" />, the DiT outputs a predicted velocity <MathFormula tex="v_\theta" /> showing how to move the noisy latent <MathFormula tex="x_t" /> toward a clean video/image. Only at the very end does a <strong>3D VAE</strong> (Variational Autoencoder compressing both space and time) expand that latent back into RGB video pixels.
              </div>

              <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                <div className="panel-box-title">Classifier-Free Guidance (CFG) &amp; 2× Batching Fusion</div>
                <div style={{ fontSize: '0.84rem', marginBottom: '0.35rem' }}>
                  <MathFormula tex="\hat{v}_\theta(x_t, c) = v_\theta(x_t, \varnothing) + w \cdot \bigl(v_\theta(x_t, c) - v_\theta(x_t, \varnothing)\bigr)" />
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Every denoising step <MathFormula tex="t" /> evaluates the DiT twice: once with text condition <MathFormula tex="c" /> and once with null prompt <MathFormula tex="\varnothing" />. Concatenating them along batch dim (<code>[2, S, d]</code>) streams weights from HBM <strong>once instead of twice</strong>, saturating Tensor Cores cleanly! (Flow Matching models using CFG-distillation like Flux-schnell fuse <MathFormula tex="w" /> into one pass.)
                </div>
                <div
                  style={{
                    marginTop: '0.42rem',
                    padding: '0.36rem 0.6rem',
                    borderRadius: '6px',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                    fontSize: '0.77rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text)',
                  }}
                >
                  Worked CFG trace: v_∅ = 1.0, v_c = 2.5, w = 3.0 &rarr; v̂ = 1.0 + 3.0(2.5 &minus; 1.0) = 1.0 + 4.5 = <strong>5.5</strong> (extrapolates past v_c toward prompt c!)
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The 3D VAE Activation Memory Cliff
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      During 50 DiT steps, a 720p×49f video sits compressed as a tiny <code>[16, 13, 90, 160]</code> latent (<code>~32K</code> tokens, <code>&lt;6 GiB</code> activations). At step 0, the <strong>3D Causal ConvNet VAE Decoder</strong> upsamples <code>4×</code> in time and <code>8×8</code> in space into <code>[49, 720, 1280, 128ch]</code>:
                      <div
                        style={{
                          marginTop: '0.32rem',
                          fontSize: '0.74rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--danger)',
                        }}
                      >
                        1 buffer: 49×720×1280×128 × 2 B (BF16) = 10.77 GiB &rarr; ~4 live buffers = <strong>~43 GiB peak!</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Fix: Spatial &amp; Temporal VAE Tiling
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Slice the latent grid into overlapping spatial tiles (e.g. <code>2×2</code> quadrants with 16-pixel feathered overlap) and temporal chunks (e.g. 17-frame windows), decoding them sequentially in <code>11.4 GiB</code> peak VRAM — trading <code>~20%</code> extra VAE compute for <strong>3.7× lower activation memory</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Unlike LLM serving where memory pressure comes from growing autoregressive KV caches, <strong>DiT generation memory is constant during all denoising steps</strong> (weights + fixed latent activations) and then spikes violently in the final second inside the 3D VAE decoder. Production video engines (CogVideoX, Wan2.1, xDiT) always enable spatial+temporal VAE tiling—and even offload DiT weights to CPU RAM before running the 3D VAE when serving on 24–48 GB GPUs!
            </p>
          ),
          terms: ['Classifier-Free Guidance (CFG)', '3D VAE Spatial Tiling'],
        },
        {
          id: 'ml-11-dit-sequence-parallelism',
          title: 'Ulysses, Ring SP & DistriFusion: Scaling 32K+ Video Tokens Across GPUs',
          subtitle:
            'Stage 3 — How xDiT and DistriFusion parallelize non-autoregressive spatiotemporal attention',
          tag: 'Parallelism',
          takeaway:
            'xDiT combines Ulysses All-to-All with Ring P2P Attention into a 2D mesh, while DistriFusion overlaps AllGather communication with 1-step-stale KV tensors to achieve near-linear multi-GPU video speedup.',
          visual: <DitSequenceParallelSvg />,
          notes: (
            <>
              <p>
                A 720p, 5-second video clip (121 frames, 3D patchified) produces <code>40,000–75,000</code> DiT tokens! Even with FlashAttention-3, a single H100 takes 25–60 seconds per clip. Because every DiT token attends bidirectionally across the whole video, we split the sequence across <MathFormula tex="N" /> GPUs:
              </p>
              <ul>
                <li>
                  <strong>DeepSpeed-Ulysses (Jacobs et al., 2023):</strong> Splits sequence <MathFormula tex="S/N" /> for LayerNorm/MLP, runs an <code>All-to-All</code> collective to transpose into <code>[S, H/N]</code> (head-parallel), computes full-sequence FlashAttention locally, and transposes back. Comm volume is minimal (<MathFormula tex="O(Sd/N)" />), ideal inside an 8× NVLink node—but breaks if <MathFormula tex="N > H" /> (number of attention heads).
                </li>
                <li>
                  <strong>Ring Sequence Parallelism (Liu et al., ICLR 2024):</strong> Keeps <code>[S/N, H]</code> sharded and circulates <MathFormula tex="K, V" /> chunks around an <MathFormula tex="N" />-GPU ring while merging partial Online Softmax outputs. Works for any <MathFormula tex="H" /> and across nodes—combined with Ulysses in <strong>xDiT Unified Sequence Parallelism (USP)</strong> (Fang et al., 2024).
                </li>
                <li>
                  <strong>DistriFusion (Li et al., CVPR 2024):</strong> Recognizes that adjacent diffusion steps (<MathFormula tex="x_{t+1} \approx x_t" />) change slowly! Each GPU computes step <MathFormula tex="t" /> using locally fresh <MathFormula tex="Q_t, K_t, V_t" /> for its own spatial patch and <strong>1-step-stale <MathFormula tex="K_{t+1}, V_{t+1}" /></strong> for remote patches, while asynchronously running <code>AllGather</code> in the background!
                </li>
              </ul>
            </>
          ),
          terms: ['Ulysses Sequence Parallelism', 'Ring Sequence Parallelism', 'DistriFusion (Stale-KV Async)'],
          references: [
            {
              label: 'xDiT: an Inference Engine for Diffusion Transformers (DiTs) with Massive Parallelism',
              authors: 'Fang et al.',
              venue: 'arXiv:2411.01738',
              year: 2024,
            },
            {
              label: 'DistriFusion: Distributed Parallel Inference for High-Resolution Diffusion Models',
              authors: 'Li et al.',
              venue: 'CVPR 2024',
              year: 2024,
            },
          ],
        },
        {
          id: 'ml-11-teacache-fbcache-and-flicker',
          title: 'SOTA Diffusion Caching (TeaCache / FBCache) & Quantized VAE Flicker',
          subtitle:
            'Stage 4 & 5 — Cutting DiT steps 2.2× without retraining, and why INT8/FP8 3D VAE causes temporal shimmer',
          tag: 'SOTA & Pitfall',
          fragments: 2,
          takeaway:
            'TeaCache skips >55% of redundant DiT denoising steps by tracking timestep-modulated input differences, while aggressive quantization inside the 3D VAE decoder induces temporal flicker across frames.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <MetricChart
                title="720p×49f Video Generation Latency on H100 (50 Steps, Lower = Better)"
                items={[
                  {
                    label: '1× H100 Sequential CFG (Baseline)',
                    sublabel: '50 steps × 562 ms + 1.15 s VAE',
                    value: 29.25,
                    displayValue: '29.25 s (1.0×)',
                    tone: 'danger',
                  },
                  {
                    label: '4× H100 Ulysses SP + 2× CFG Batch',
                    sublabel: '50 steps × (124 ms + 7.5 ms All-to-All) + 1.45 s tiled VAE',
                    value: 8.03,
                    displayValue: '8.03 s (3.6×)',
                    tone: 'accent',
                  },
                  {
                    label: '4× Ulysses + FBCache (First-Block)',
                    sublabel: '28 full steps + 22 Block-0 checks (~10 ms)',
                    value: 5.36,
                    displayValue: '5.36 s (5.5×)',
                    tone: 'teal',
                  },
                  {
                    label: '4× Ulysses + TeaCache (CVPR 2025)',
                    sublabel: '22 full steps (28 skipped via Δt̂_mod) + tiled VAE',
                    value: 4.34,
                    displayValue: '4.34 s (6.7×)',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">How TeaCache &amp; FBCache Work (Zero Retraining)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>TeaCache (Liu et al., CVPR 2025):</strong> Uses a rescaled polynomial of the <em>timestep-modulated input</em> <MathFormula tex="\hat{\delta}_t" /> (available <em>before</em> running any DiT block!) to accumulate drift; if cumulative drift <MathFormula tex="< \tau" />, it reuses the cached DiT residual completely (0 blocks run!).
                      </li>
                      <li>
                        <strong>FBCache (First-Block Cache):</strong> Evaluates only Transformer Block 0; if <MathFormula tex="\|B_0(x_t) - B_0(x_{t+1})\|_1" /> is below threshold, it skips Blocks <MathFormula tex="1..L-1" /> (~92% compute saved on cached steps).
                      </li>
                    </ul>
                    <div
                      style={{
                        marginTop: '0.42rem',
                        padding: '0.35rem 0.55rem',
                        borderRadius: '6px',
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        fontSize: '0.73rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text)',
                        lineHeight: 1.45,
                      }}
                    >
                      <strong>4-Step TeaCache Trace (τ = 0.15, δ̂ = [0.04, 0.05, 0.08, 0.12]):</strong>
                      <br />
                      s1: cum=0.04 &lt; 0.15 (<strong>reuse</strong>) · s2: 0.04+0.05=0.09 (<strong>reuse</strong>)
                      <br />
                      s3: 0.09+0.08=<strong>0.17 ≥ 0.15 (recompute &amp; reset → 0.00)</strong> · s4: cum=0.12 (<strong>reuse</strong>)
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Stage 4 Failure: Quantized Video VAE Temporal Flicker
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Quantizing the DiT backbone to <code>FP8 / INT8</code> is safe (multi-step noise averaging absorbs small rounding errors). However, aggressively quantizing the <strong>3D VAE decoder</strong> (<code>INT8/FP8</code> per-tensor or low-bit) corrupts subtle continuous color gradients across adjacent causal-conv temporal slices — producing visible <strong>high-frequency flicker/shimmer</strong> across frames! Keep the 3D VAE (and DiT input/output projections) in <code>BF16/FP16</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Read the <code>MetricChart</code> top to bottom to see how orthogonal optimizations stack: <strong>4× Ulysses SP + 2× CFG batching</strong> cuts 720p×49f latency from <code>29.25 s → 8.03 s</code> (<code>3.6×</code>) via multi-GPU parallelism; adding <strong>FBCache</strong> drops it to <code>5.36 s</code> (<code>5.5×</code>) by gating Blocks <code>1..L-1</code> behind Block 0; and <strong>TeaCache</strong> reaches <code>4.34 s</code> (<code>6.7×</code>) by skipping 28 of 50 steps completely whenever accumulated drift stays below <MathFormula tex="\tau" />. Middle denoising steps (<MathFormula tex="t \in [0.25, 0.75]" />) evolve slowly and hit cache frequently, while early layout and late fine-detail steps (<MathFormula tex="t \to 0" />) trigger fresh recomputes. Finally, keep the 3D VAE decoder in <code>BF16/FP16</code> — unlike the DiT backbone, low-bit VAE quantization injects high-frequency temporal shimmer across frames!
            </p>
          ),
          terms: ['TeaCache (Timestep Embedding Aware Cache)', 'FBCache (First-Block Cache)'],
          references: [
            {
              label: 'Timestep Embedding Tells: It\'s Time to Cache for Video Diffusion Model (TeaCache)',
              authors: 'Liu et al.',
              venue: 'CVPR 2025 (arXiv:2411.19108)',
              year: 2025,
            },
          ],
        },
        {
          id: 'ml-11-dlrm-alltoall-stragglers',
          title: 'DLRM Sparse RecSys: Hybrid MP+DP & All-to-All Tail Stragglers',
          subtitle:
            'Stage 3 & 4 — Terabyte embedding tables, TorchRec sharding, and Zipfian hot-key barrier stalls',
          tag: 'RecSys Internals',
          fragments: 1,
          takeaway:
            'DLRM combines Model-Parallel sparse embedding tables with Data-Parallel MLPs linked by a synchronous NCCL All-to-All—making a single Zipfian hot item on one GPU stall the entire serving batch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <DlrmAllToAllArchitectureSvg />
              <div
                style={{
                  padding: '0.46rem 0.72rem',
                  borderRadius: '8px',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  fontSize: '0.76rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.48,
                }}
              >
                <strong style={{ color: 'var(--text)' }}>4-Rank All-to-All Payload Example:</strong>{' '}
                Uniform: <code>[4 MB, 4 MB, 4 MB, 4 MB]</code> (balanced <code>4 MB/rank</code>) &nbsp;vs.&nbsp; Zipfian Hot Key (no <code>unique()</code> dedupe): <code>[2 MB, 2 MB, </code>
                <strong style={{ color: 'var(--danger)' }}>18 MB</strong>
                <code>, 2 MB]</code> &rarr; Rank 2 carries <strong style={{ color: 'var(--danger)' }}>4.5×</strong> the uniform load (<code>9×</code> its idle peers!), pinning the synchronous barrier!
              </div>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Why All-to-All Amplifies Zipfian Key Skew (Even at Small Latency)">
                  In production feeds/ads, item popularity follows a steep Zipf distribution: the top 0.1% of viral items appear in <strong>30–50%</strong> of batch rows! Under naive Table-Wise sharding, the GPU holding that hot table performs 10× more HBM gathers and serializes a huge <code>All-to-All</code> slice while every other GPU idles at the synchronous barrier. Mitigations: (1) <strong>Input ID Deduplication</strong> (<code>torch.unique</code> before gather, scatter after), (2) <strong>Column-Wise / Grid Sharding</strong> (split wide embedding vectors across GPUs), and (3) <strong>Data-Parallel Replication / Hot-ID L1 Cache</strong> for the hottest tables!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can&apos;t DLRM use pure Data Parallelism like a ResNet or pure Tensor Parallelism like a 70B LLM? Because production recommendation models store <strong>1–10 TB of sparse embedding tables</strong> (hundreds of millions of user/ad IDs × 64–256 dims) while dense interaction/MLP layers are only tens of megabytes!
              </p>
              <p>
                Meta&apos;s <strong>TorchRec</strong> and NVIDIA <strong>Merlin HugeCTR</strong> therefore run <strong>Hybrid Parallelism</strong>: sparse tables are sharded (Table-Wise, Row-Wise, Column-Wise, or Table-Wise-Row-Wise) across GPUs (+ tiered CPU DRAM/NVMe cache), while dense MLPs are replicated Data-Parallel. An <code>All-to-All</code> collective bridges the two domains on every forward pass.
              </p>
            </>
          ),
          terms: ['DLRM Hybrid MP+DP All-to-All'],
          references: [
            {
              label: 'Deep Learning Recommendation Model for Personalization and Recommendation Systems',
              authors: 'Naumov et al.',
              venue: 'arXiv:1906.00091',
              year: 2019,
            },
          ],
        },
        {
          id: 'ml-11-dit-dlrm-lab-slide',
          title: 'Interactive Lab: DiT Sequence Parallelism, TeaCache & DLRM All-to-All',
          subtitle:
            'Explore Ulysses vs. Ring vs. DistriFusion, TeaCache step skipping, 3D VAE OOM cliffs, and DLRM Zipfian skew',
          tag: 'Interactive Lab',
          visual: <MultimodalEpdDitLab allowedTabs={['dit', 'dlrm']} defaultTab="dit" />,
          notes: (
            <p>
              Use Tab 2 (<strong>DiT &amp; TeaCache</strong>) to watch how 4× Sequence Parallelism + 2× CFG batching + TeaCache collapses 720p×49f video latency from <code>29.25 s</code> down to <code>4.34 s</code>, and toggle <strong>VAE Un-tiled</strong> to see the <code>42.6 GiB</code> OOM cliff. Then switch to Tab 3 (<strong>DLRM All-to-All</strong>) to inspect how a single Zipfian hot key pins Rank 2 and stalls the whole collective barrier!
            </p>
          ),
        },
        {
          id: 'ml-11-dit-dlrm-check',
          title: 'Retrieval Check: Diagnosing DiT & DLRM Scaling Walls',
          subtitle: 'Identify the root cause of 3D VAE OOMs and Ulysses head constraints',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`You deploy a 4-GPU video DiT service (12 attention heads, 720p×49f) and notice:
1) During steps 50→1, peak VRAM is stable at 26 GiB/GPU, then the service OOMs at 43 GiB right at the end.
2) Moving to 16 GPUs with pure DeepSpeed-Ulysses Sequence Parallelism fails at startup.`}
              prompt="What explains BOTH observations accurately?"
              options={[
                {
                  id: 'a',
                  label: '1) Un-tiled 3D VAE decoding spikes activations when upsampling latents 8×8×4; 2) Pure Ulysses requires GPU count N to divide head count H (16 > 12 heads)',
                  detail: 'Switch to spatial+temporal 3D VAE tiling and use xDiT 2D hybrid Ulysses×Ring SP (e.g., 4×Ulysses × 4×Ring).',
                },
                {
                  id: 'b',
                  label: '1) DiT accumulates an autoregressive KV cache across all 50 steps; 2) Ring Attention requires N to divide sequence length evenly',
                  detail: 'Diffusion transformers store a growing causal KV cache across denoising iterations.',
                },
                {
                  id: 'c',
                  label: '1) TeaCache caches 50 full 3D pixel frames in HBM; 2) CFG batching allocates 16× weight replicas per GPU',
                  detail: 'TeaCache stores uncompressed RGB frames rather than Transformer residuals.',
                },
                {
                  id: 'd',
                  label: '1) INT8 quantization increases 3D VAE VRAM by 4×; 2) DistriFusion cannot run across more than 8 GPUs',
                  detail: 'Quantization expands activation tensors in HBM.',
                },
              ]}
              correctId="a"
              explanation="DiT steps hold compact compressed latents with no growing KV cache, then the 3D Causal VAE decoder upsamples 4× temporally and 8×8 spatially—spiking activation VRAM unless spatial/temporal tiling is enabled. Meanwhile, pure Ulysses transposes [S/N, H] → [S, H/N], which cannot shard 12 heads across 16 GPUs; xDiT solves this via 2D hybrid Ulysses × Ring Sequence Parallelism!"
            />
          ),
          notes: (
            <p>
              <strong>Both bugs hit different layers of the DiT stack:</strong> During denoising, DiT keeps compact compressed latents with zero growing KV cache; peak VRAM explodes only at the end inside the un-tiled 3D Causal VAE upsampler (<code>4×8×8</code>). For parallelism, pure Ulysses transposes <code>[S/N, H] → [S, H/N]</code> and fails whenever GPU count <MathFormula tex="N" /> does not divide head count <MathFormula tex="H" /> (<code>16 &gt; 12</code>). Pairing <strong>Ulysses inside the NVLink node</strong> (<MathFormula tex="N_{\text{ul}} \mid H" />) with <strong>Ring Attention across nodes</strong> solves this cleanly in xDiT. Distractors fail because <strong>(b)</strong> DiT has no causal KV cache across steps, <strong>(c)</strong> TeaCache caches Transformer residuals rather than RGB frames, and <strong>(d)</strong> INT8 shrinks rather than expands activation bytes.
            </p>
          ),
        },
      ],
    },
    {
      id: 'heterogeneous-fleet-sizing-and-forensics',
      number: '12.2.2',
      title: 'Staff Production: Heterogeneous Fleet Sizing & NCCL Forensics',
      depth: 'sota',
      summary:
        'End-to-end heterogeneous GPU pool sizing (L40S/A10G Encoders -> H100/B200 Prefill/Decode), nvidia-smi & NCCL All-to-All straggler attribution, and VLM P99 TTFT SLA enforcement.',
      prerequisites: [
        'Sections 12.1.1–12.2.1 (EPD, AnyRes, TeaCache, DLRM All-to-All)',
        'ML Ch 10 & 11 (Goodput, Prefill/Decode Sizing & Serving Economics)',
      ],
      terms: [
        'Heterogeneous GPU Pool Sizing',
        'NCCL All-to-All Straggler Attribution',
        'VLM P99 TTFT SLA Budget',
      ],
      slides: [
        {
          id: 'ml-11-heterogeneous-fleet-sizing',
          title: 'Staff Fleet Sizing: Heterogeneous L40S Encode + H100 Prefill/Decode',
          subtitle:
            'Stage 6 — Worked capacity & cost derivation for a 400 req/s AnyRes VLM + 1,200 req/s text cluster',
          tag: 'Fleet Sizing',
          fragments: 1,
          takeaway:
            'Sizing E, P, and D pools independently on L40S and H100/B200 matches silicon to workload bottleneck—cutting multimodal cluster cost ~25.6% ($410.50/hr saved) while hitting VLM P99 TTFT ≤ 450 ms and Decode P99 ITL ≤ 25 ms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Derivation
                title="Worked Production Fleet Sizing (70B VLM + Text, FP8 Prefill/Decode, 70% Target Headroom)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Traffic & Token Arrival Budget (Peak Hour)',
                    tex: String.raw`\lambda_{\text{vlm}} = 400\text{ req/s} \; (2{,}880\text{ vis} + 220\text{ text in},\; 180\text{ out}), \quad \lambda_{\text{txt}} = 1{,}200\text{ req/s} \; (1{,}000\text{ in},\; 200\text{ out})`,
                    note: 'Raw prefill demand = 400×3,100 + 1,200×1,000 = 2.44M input tok/s; Decode demand = 400×180 + 1,200×200 = 312K output tok/s.',
                  },
                  {
                    label: '2. Size Encode Pool (E-Pool on L40S 48 GB @ $1.10/hr)',
                    tex: String.raw`T_{\text{ViT}}^{\text{L40S}} = 34\text{ ms/img} \Rightarrow 29.4\text{ img/s/GPU} \implies N_E = \left\lceil \frac{400 \times (1 - 0.25\text{ mm\_hash hit})}{29.4 \times 0.70} \right\rceil = \mathbf{15 \text{ L40S GPUs}}`,
                    note: '25% multi-turn mm_hash cache hit + 70% utilization target for P99 ViT queue < 15 ms -> only $16.50/hr total for E-Pool!',
                  },
                  {
                    label: '3. Size Prefill Pool (P-Pool on H100 FP8 @ $3.50/hr, 15K tok/s/GPU)',
                    tex: String.raw`\text{With 50\% Radix hit: } R_{\text{prefill}} = 1.22\text{M tok/s} \implies N_P = \left\lceil \frac{1{,}220{,}000}{15{,}000 \times 0.70} \right\rceil = \mathbf{117 \text{ H100 GPUs}} \; (\text{TP=2/4})`,
                    note: 'At TP=2/4, 3,100-token AnyRes prefill finishes in ~84 ms; total P99 VLM TTFT = 49 ms (E) + 1 ms (RDMA) + 105 ms (P+KV) ≈ 155–280 ms (<< 450 ms SLA!).',
                  },
                  {
                    label: '4. Size Decode Pool (D-Pool on H100 TP=2 @ B=64/replica, 1,900 tok/s/GPU)',
                    tex: String.raw`N_D = \left\lceil \frac{312{,}000}{1{,}900 \times 0.75} \right\rceil = \mathbf{219 \text{ H100 GPUs}} \; \text{(or } \sim \mathbf{96 \text{ B200s}} \text{ at 2.3× HBM3e BW!)}`,
                    note: 'Result: 15 L40S + 117 P-H100 + 219 D-H100 = 15 L40S + 336 H100. Compare against a colocated all-H100 baseline below!',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.52rem 0.78rem' }}>
                <div className="panel-box-title">
                  Worked $/hr Cost Comparison (Heterogeneous EPD vs. Colocated All-H100 Baseline)
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontSize: '0.77rem',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '0.28rem 0.45rem' }}>Fleet Architecture</th>
                        <th style={{ padding: '0.28rem 0.45rem' }}>GPU Allocation</th>
                        <th style={{ padding: '0.28rem 0.45rem' }}>Hourly Cost Breakdown</th>
                        <th style={{ padding: '0.28rem 0.45rem', textAlign: 'right' }}>Total $/hr</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--danger)' }}>
                        <td style={{ padding: '0.3rem 0.45rem', fontWeight: 700 }}>All-H100 Colocated (55% util cap*)</td>
                        <td style={{ padding: '0.3rem 0.45rem' }}>11 ViT + 148 P + 299 D = 458 H100</td>
                        <td style={{ padding: '0.3rem 0.45rem' }}>458 × $3.50/hr</td>
                        <td style={{ padding: '0.3rem 0.45rem', textAlign: 'right', fontWeight: 700 }}>$1,603.00/hr</td>
                      </tr>
                      <tr style={{ color: 'var(--ok)' }}>
                        <td style={{ padding: '0.3rem 0.45rem', fontWeight: 700 }}>Heterogeneous EPD (70–75% util)</td>
                        <td style={{ padding: '0.3rem 0.45rem' }}>15 L40S + 117 P + 219 D = 15 L40S + 336 H100</td>
                        <td style={{ padding: '0.3rem 0.45rem' }}>15 × $1.10 + 336 × $3.50 ($16.50 + $1,176.00)</td>
                        <td style={{ padding: '0.3rem 0.45rem', textAlign: 'right', fontWeight: 700 }}>$1,192.50/hr (&minus;25.6%)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ marginTop: '0.3rem', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  *Colocated all-H100 de-rates to 55% utilization to survive M/G/1 mixed-burst variance (Section 12.1.1); ViT assumed at 50 img/s/H100 (25% mm_hash hit). Savings: <strong>$410.50/hr</strong> (&approx;<strong>$295.6K/month</strong>)!
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="VLM P99 TTFT SLA Budget Breakdown">
                  Treat VLM TTFT as an explicit millisecond budget: <code>TTFT_P99 = T_router + T_ViT_queue + T_ViT_exec + T_RDMA_embed + T_Prefill_queue + T_Prefill_exec + T_RDMA_KV</code>. Always enforce an edge pixel/tile cap (e.g., max <code>6 tiles = 3,456 tok</code>) at the API gateway so one adversarial 8K image cannot blow the <code>T_ViT</code> budget!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Walk the two-part savings story behind the <strong>$1,192.50/hr vs. $1,603.00/hr</strong> table (<strong>25.6% saved</strong>, <code>$410.50/hr</code>): first, the <strong>E-Pool</strong> offloads ViT bursts onto cheap <code>$1.10/hr</code> L40S GPUs (only <code>$16.50/hr</code> total for all 400 req/s!); second, and even bigger, isolating those bursts lets the <strong>P-Pool</strong> and <strong>D-Pool</strong> run safely at <strong>70–75% utilization</strong> instead of de-rating to the <strong>55%</strong> M/G/1 survival ceiling required on colocated all-H100s (<code>458</code> vs. <code>336</code> H100s). Remember to pair this sizing with an API-gateway tile cap (e.g., max 6 tiles) so adversarial high-res uploads cannot spike <code>T_ViT</code>.
            </p>
          ),
          terms: ['Heterogeneous GPU Pool Sizing', 'VLM P99 TTFT SLA Budget'],
        },
        {
          id: 'ml-11-nccl-forensics-walkthrough',
          title: 'Production Forensics: nvidia-smi & NCCL All-to-All Straggler Attribution',
          subtitle:
            'Stage 6 — Separating physical NIC/PFC fabric faults from Zipfian key skew and VLM stage stalls',
          tag: 'SRE Forensics',
          takeaway:
            'Comparing synthetic nccl-tests alltoall_perf bus bandwidth against production step time immediately distinguishes broken RDMA links from Zipfian hot-key skew in DLRM or stage-level queues in EPD.',
          visual: (
            <CodeWalkthrough
              title="Staff SRE Diagnostic Playbook: Multimodal EPD & DLRM All-to-All Triage"
              filename="forensics_epd_nccl.sh"
              language="bash"
              code={NCCL_FORENSICS_CODE}
              steps={[
                {
                  title: '1. Telemetry First: SM% vs. HBM/PCIe/NVLink Stalls',
                  lines: [1, 2, 3],
                  tag: 'nvidia-smi',
                  explanation:
                    'nvidia-smi dmon prints per-second SM utilization (sm), memory controller (mem), and PCIe/NVLink traffic. In DLRM or EPD, low SM% (<25%) paired with idle memory bandwidth means GPUs are stalled waiting on CPU input prep, RDMA, or a collective barrier.',
                },
                {
                  title: '2. Isolate Physical Network vs. Application Data Skew',
                  lines: [5, 6, 7, 8, 9],
                  tag: 'NCCL Attribution',
                  explanation:
                    'Run NCCL alltoall_perf with uniform synthetic buffers. If alltoall_perf hits >90% line rate (~45 GB/s per 400G NIC) while production DLRM lags 5×, the RDMA/NVLink fabric is healthy—your straggler is Zipfian hot-key imbalance on one rank! If alltoall_perf itself degrades, inspect RoCEv2 (RDMA over Converged Ethernet) PFC (Priority Flow Control pause frames), ECN (Explicit Congestion Notification) marks/drops, or down optical lanes.',
                },
                {
                  title: '3. Attribute VLM P99 TTFT Spikes Across E / RDMA / P',
                  lines: [11, 12, 13, 14, 15],
                  tag: 'EPD Tracing',
                  explanation:
                    'Attach OpenTelemetry span timestamps per request across Router → E-Pool → NIXL RDMA → P-Pool. A spike in t_e_queue signals video-burst saturation on L40S; a spike in t_rdma_xfer signals RoCE congestion; a spike in t_p_prefill signals Radix mm_hash cache eviction thrashing.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In real incident response, engineers routinely misblame &quot;slow NCCL&quot; when the true culprit is a <strong>Zipfian hot-ID straggler</strong> in DLRM or an overloaded shard in EPD. Treat this 3-step playbook as a fast binary search: <strong>(1)</strong> <code>nvidia-smi dmon</code> confirms GPUs are stalled on communication rather than compute; <strong>(2)</strong> a 5-second uniform <code>alltoall_perf</code> cleanly separates <em>fabric faults</em> — <strong>RoCEv2</strong> (RDMA over Converged Ethernet), <strong>PFC</strong> (Priority Flow Control pause frames), and <strong>ECN</strong> (Explicit Congestion Notification) — from <em>application data skew</em>; and <strong>(3)</strong> OpenTelemetry spans isolate VLM TTFT spikes to E-Pool queueing, RDMA transfer, or P-Pool Radix thrashing.
            </p>
          ),
          terms: ['NCCL All-to-All Straggler Attribution'],
        },
        {
          id: 'ml-11-prod-check',
          title: 'Retrieval Check: Production Incident Triage Across EPD & DLRM',
          subtitle: 'Apply Staff forensics to a simultaneous P99 latency alert',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`Two production alerts fire at peak hour:
• Alert A (DLRM RecSys): P99 inference latency jumped from 14 ms to 52 ms. nvidia-smi dmon shows Rank 3 at 82% mem% while Ranks 0–2 sit at 9% SM%. Synthetic alltoall_perf hits 94% of 400G RoCEv2 line rate.
• Alert B (VLM EPD): VLM P99 TTFT jumped from 210 ms to 940 ms, while Text Decode P99 ITL stayed steady at 14.3 ms. OpenTelemetry shows t_e_queue jumped to 720 ms on L40S.`}
              prompt="What is the exact root cause and immediate remediation for Alert A and Alert B?"
              options={[
                {
                  id: 'a',
                  label: 'Alert A is a broken RoCEv2 NIC on Rank 3; Alert B is Decode pool HBM exhaustion',
                  detail: 'Replace the Rank 3 optical transceiver and scale Decode H100s.',
                },
                {
                  id: 'b',
                  label: 'Alert A is dense MLP Data-Parallel imbalance; Alert B is NIXL RDMA embedding bandwidth saturation',
                  detail: 'Reduce dense MLP width and switch L40S embeddings to INT4.',
                },
                {
                  id: 'c',
                  label: 'Alert A is Zipfian hot-ID skew pinning Rank 3 (network is healthy per alltoall_perf -> enable unique() dedupe + hot-ID L1 cache/col-sharding); Alert B is E-Pool saturation on L40S (Decode pool stayed isolated! -> autoscale L40S E-Pool + enforce max tile cap)',
                  detail: 'Synthetic alltoall_perf clears the NICs; Rank 3 hot keys stall the barrier. Meanwhile EPD protected Decode ITL completely, isolating Alert B strictly to E-Pool capacity.',
                },
                {
                  id: 'd',
                  label: 'Both alerts require colocating ViT encoders and DLRM tables onto the Decode H100 pool',
                  detail: 'Merging all models onto H100 eliminates cross-node collectives.',
                },
              ]}
              correctId="c"
              explanation="For Alert A, alltoall_perf hitting 94% line rate proves the network is healthy, while Rank 3's 82% mem% vs. 9% SM% on Ranks 0–2 is the textbook signature of a Zipfian hot embedding key stalling the All-to-All barrier. For Alert B, steady 14.3 ms Decode P99 ITL proves 3-Tier EPD fault isolation worked—only the L40S E-Pool queue saturated (e.g., from high-res video bursts), fixed cleanly by scaling L40S replicas and enforcing gateway tile caps!"
            />
          ),
          notes: (
            <p>
              <strong>Walk both alerts &amp; eliminate distractors:</strong> In <strong>Alert A</strong>, synthetic <code>alltoall_perf</code> hitting 94% line rate immediately clears the RoCEv2 NICs (refuting <strong>a</strong>), and the asymmetric <code>82% mem%</code> on Rank 3 vs. <code>9% SM%</code> on Ranks 0–2 points straight to a Zipfian hot embedding key — not dense Data-Parallel MLP imbalance (refuting <strong>b</strong>). In <strong>Alert B</strong>, steady <code>14.3 ms</code> Decode P99 ITL proves 3-Tier EPD isolation protected the H100 Decode pool (refuting <strong>a</strong>, <strong>b</strong>, and <strong>d</strong>, since colocating would collapse Decode ITL); OpenTelemetry pinpoints the saturated L40S E-Pool queue (<code>t_e_queue = 720 ms</code>). Next, Chapter 13 moves up the stack to <strong>Post-Training, Alignment &amp; Reasoning Scaling</strong> (SFT, RLHF/PPO, DPO, GRPO, and Test-Time Compute), where Chapters 10–12&apos;s inference engines power massive RL rollout fleets!
            </p>
          ),
        },
      ],
    },
  ],
};
