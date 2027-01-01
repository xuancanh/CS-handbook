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
import { GpuCollectiveRooflineLab } from './labs/GpuCollectiveRooflineLab';

function RooflineHbmVsPcieSvg() {
  const w = 820;
  const h = 244;
  const padL = 62;
  const padR = 26;
  const padT = 34;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const minLogX = Math.log10(0.25);
  const maxLogX = Math.log10(2048);
  const minLogY = Math.log10(0.5);
  const maxLogY = Math.log10(2048);

  const xOf = (ai: number) =>
    padL + ((Math.log10(ai) - minLogX) / (maxLogX - minLogX)) * plotW;
  const yOf = (tflops: number) =>
    padT + plotH - ((Math.log10(tflops) - minLogY) / (maxLogY - minLogY)) * plotH;

  const peak = 989;
  const hbmBw = 3.35; // TB/s
  const pcieBw = 0.064; // TB/s (64 GB/s)
  const hbmRidge = peak / hbmBw; // 295.2

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: w, margin: '0 auto' }}
      role="img"
      aria-label="Log-log Roofline model for NVIDIA H100 comparing High Bandwidth Memory Generation 3 (HBM3, 3.35 TB/s, ridge 295.2 FLOP/B) against Peripheral Component Interconnect Express Gen5 (PCIe Gen5, 64 GB/s)"
    >
      <rect x="10" y="8" width={w - 20} height={h - 16} rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="26" fontSize="10.4" fontWeight="700" fill="var(--text)">
        NVIDIA H100 Roofline (16-bit FP16 Peak π = 989 TFLOPS): HBM3 (3.35 TB/s) vs. PCIe Gen5 (64 GB/s)
      </text>

      {/* Grid lines */}
      {[1, 10, 100, 989].map((yv) => (
        <g key={yv}>
          <line x1={padL} y1={yOf(yv)} x2={w - padR} y2={yOf(yv)} stroke="var(--border)" strokeDasharray="3 3" />
          <text x={padL - 8} y={yOf(yv) + 3.5} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {yv === 989 ? '989T' : `${yv}T`}
          </text>
        </g>
      ))}
      {[0.25, 1, 4, 16, 64, 295.2, 1024].map((xv) => (
        <g key={xv}>
          <line x1={xOf(xv)} y1={padT} x2={xOf(xv)} y2={padT + plotH} stroke="var(--border)" strokeDasharray="2 4" />
          <text x={xOf(xv)} y={h - 15} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {xv === 295.2 ? '295*' : xv}
          </text>
        </g>
      ))}

      {/* HBM3 Roofline */}
      <path
        d={`M ${xOf(0.25).toFixed(1)} ${yOf(0.25 * hbmBw).toFixed(1)} L ${xOf(hbmRidge).toFixed(1)} ${yOf(peak).toFixed(1)} L ${xOf(2048).toFixed(1)} ${yOf(peak).toFixed(1)}`}
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
      />
      {/* PCIe Gen5 Roofline */}
      <path
        d={`M ${xOf(0.25).toFixed(1)} ${yOf(0.5).toFixed(1)} L ${xOf(0.5 / pcieBw).toFixed(1)} ${yOf(0.5).toFixed(1)} L ${xOf(2048).toFixed(1)} ${yOf(2048 * pcieBw).toFixed(1)}`}
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
        strokeDasharray="5 3"
      />

      {/* Ridge vertical */}
      <line x1={xOf(hbmRidge)} y1={yOf(peak)} x2={xOf(hbmRidge)} y2={padT + plotH} stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx={xOf(hbmRidge)} cy={yOf(peak)} r="5" fill="var(--warn)" stroke="#ffffff" strokeWidth="1.5" />
      <rect x={xOf(hbmRidge) - 74} y={yOf(peak) + 12} width="148" height="20" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x={xOf(hbmRidge)} y={yOf(peak) + 25} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        HBM3 Ridge I* = 295.2
      </text>

      {/* Kernel markers */}
      <circle cx={xOf(0.25)} cy={yOf(0.84)} r="4.5" fill="var(--accent)" stroke="#ffffff" strokeWidth="1.2" />
      <text x={xOf(0.25) + 10} y={yOf(0.84) - 4} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        VecAdd (0.25)
      </text>

      <circle cx={xOf(16)} cy={yOf(53.6)} r="4.8" fill="var(--accent)" stroke="#ffffff" strokeWidth="1.2" />
      <text x={xOf(16) - 8} y={yOf(53.6) - 10} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Unfused (16 → 53.6T)
      </text>

      <circle cx={xOf(380)} cy={yOf(989)} r="5" fill="var(--ok)" stroke="#ffffff" strokeWidth="1.3" />
      <text x={xOf(380) + 12} y={yOf(989) + 16} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tiled GEMM (380+)
      </text>

      <text x={xOf(512)} y={yOf(512 * pcieBw) - 10} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        PCIe Gen5 (64 GB/s) → Ridge 15,453 FLOP/B!
      </text>
    </svg>
  );
}

function RingAllReduceSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="4-GPU Ring AllReduce executing N minus 1 Reduce-Scatter steps followed by N minus 1 AllGather steps"
    >
      {/* Left: Phase 1 Reduce-Scatter */}
      <rect x="14" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        Phase 1: Reduce-Scatter (N − 1 = 3 Ring Steps)
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Split M bytes into N chunks; each step sends M/N and sums in-flight
      </text>

      {/* 4 GPU nodes */}
      {[
        { id: 'GPU 0', x: 96, y: 88, chunk: 'Σ0' },
        { id: 'GPU 1', x: 320, y: 88, chunk: 'Σ1' },
        { id: 'GPU 2', x: 320, y: 162, chunk: 'Σ2' },
        { id: 'GPU 3', x: 96, y: 162, chunk: 'Σ3' },
      ].map((g) => (
        <g key={g.id}>
          <rect x={g.x - 46} y={g.y - 18} width="92" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={g.x} y={g.y - 2} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {g.id}
          </text>
          <text x={g.x} y={g.y + 11} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            owns {g.chunk} (M/4)
          </text>
        </g>
      ))}
      <line x1="142" y1="88" x2="274" y2="88" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="320" y1="106" x2="320" y2="144" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="274" y1="162" x2="142" y2="162" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="96" y1="144" x2="96" y2="106" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="208" y="81" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        M/4 + sum →
      </text>
      <text x="208" y="196" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-secondary)">
        Sent per GPU: (N − 1)/N · M bytes (3/4 M)
      </text>

      {/* Right: Phase 2 AllGather */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        Phase 2: AllGather (N − 1 = 3 Ring Steps)
      </text>
      <text x="434" y="48" fontSize="9.4" fill="var(--text-muted)">
        Broadcast each GPU’s finalized M/N chunk around the ring (no adds)
      </text>

      {[
        { id: 'GPU 0', x: 500, y: 88, chunk: '[Σ0,Σ1,Σ2,Σ3]' },
        { id: 'GPU 1', x: 724, y: 88, chunk: '[Σ0,Σ1,Σ2,Σ3]' },
        { id: 'GPU 2', x: 724, y: 162, chunk: '[Σ0,Σ1,Σ2,Σ3]' },
        { id: 'GPU 3', x: 500, y: 162, chunk: '[Σ0,Σ1,Σ2,Σ3]' },
      ].map((g) => (
        <g key={g.id}>
          <rect x={g.x - 50} y={g.y - 18} width="100" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={g.x} y={g.y - 2} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {g.id}
          </text>
          <text x={g.x} y={g.y + 11} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {g.chunk}
          </text>
        </g>
      ))}
      <line x1="550" y1="88" x2="674" y2="88" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="724" y1="106" x2="724" y2="144" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="674" y1="162" x2="550" y2="162" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="500" y1="144" x2="500" y2="106" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="612" y="81" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        copy M/4 →
      </text>
      <text x="612" y="196" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-secondary)">
        Total per GPU = 2(N − 1)/N · M (Bandwidth-Optimal!)
      </text>
    </svg>
  );
}

function SotaFabricsSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Double Binary Tree AllReduce, NVSwitch NVLS in-network reduction, and All-to-All Mixture of Experts token dispatch"
    >
      {/* Panel 1: Double Binary Tree */}
      <rect x="12" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="140" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        A. Double Binary Tree
      </text>
      <text x="140" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Cuts hops from O(N) to O(log N)
      </text>
      <line x1="140" y1="74" x2="90" y2="110" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="140" y1="74" x2="190" y2="110" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="90" y1="110" x2="64" y2="144" stroke="var(--purple)" strokeWidth="1.3" />
      <line x1="90" y1="110" x2="116" y2="144" stroke="var(--purple)" strokeWidth="1.3" />
      <line x1="190" y1="110" x2="164" y2="144" stroke="var(--purple)" strokeWidth="1.3" />
      <line x1="190" y1="110" x2="216" y2="144" stroke="var(--purple)" strokeWidth="1.3" />
      {[
        { x: 140, y: 74, t: 'G0' },
        { x: 90, y: 110, t: 'G1' },
        { x: 190, y: 110, t: 'G2' },
        { x: 64, y: 144, t: 'G3' },
        { x: 116, y: 144, t: 'G4' },
        { x: 164, y: 144, t: 'G5' },
        { x: 216, y: 144, t: 'G6' },
      ].map((n) => (
        <g key={n.t}>
          <circle cx={n.x} cy={n.y} r="10.5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.t}
          </text>
        </g>
      ))}
      <text x="140" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">
        2 half-trees saturate duplex links
      </text>
      <text x="140" y="191" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Default collective library tree
      </text>

      {/* Panel 2: NVSwitch NVLS */}
      <rect x="282" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. NVLink SHARP (NVLS)
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        In-network reduction inside NVSwitch
      </text>
      <rect x="330" y="68" width="160" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="89" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        NVSwitch Reduction ALU
      </text>
      {[322, 366, 410, 454, 498].map((gx, i) => (
        <g key={i}>
          <line x1={gx} y1="138" x2="410" y2="102" stroke="var(--ok)" strokeWidth="1.5" />
          <rect x={gx - 15} y="138" width="30" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
          <text x={gx} y="151" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            G{i}
          </text>
        </g>
      ))}
      <text x="410" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        1·M send + 1·M multicast (1 hop)
      </text>
      <text x="410" y="191" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Nearly 2× less NVLink traffic vs. Ring
      </text>

      {/* Panel 3: All-to-All MoE */}
      <rect x="552" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="680" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        C. All-to-All (MoE Routing)
      </text>
      <text x="680" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Personalized token dispatch per expert
      </text>
      {[0, 1, 2, 3].map((i) => {
        const y = 70 + i * 24;
        return (
          <g key={i}>
            <rect x="574" y={y} width="46" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="597" y={y + 12} textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Tok G{i}
            </text>
            <rect x="740" y={y} width="46" height="18" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
            <text x="763" y={y + 12} textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Exp {i}
            </text>
            {[0, 1, 2, 3].map((j) => (
              <line
                key={j}
                x1="620"
                y1={y + 9}
                x2="740"
                y2={79 + j * 24}
                stroke={i === j ? 'var(--ok)' : 'var(--warn)'}
                strokeWidth={i === j ? 1.4 : 0.9}
                strokeOpacity={0.75}
              />
            ))}
          </g>
        );
      })}
      <text x="680" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        Bypasses ring; stresses bisection BW
      </text>
      <text x="680" y="191" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Skewed hot expert → straggler tail
      </text>
    </svg>
  );
}

const NCCL_OVERLAP_CODE = `import torch
import torch.distributed as dist

# 1. Distributed Data Parallel (DDP): Overlap backward pass with Ring AllReduce
def ddp_bucketed_step(buckets, stream_comm):
    handles = []
    # Launch asynchronous AllReduce as each 25 MB gradient bucket finishes backward()
    for grad_bucket in buckets:
        with torch.cuda.stream(stream_comm):
            h = dist.all_reduce(grad_bucket, op=dist.ReduceOp.SUM, async_op=True)
            handles.append(h)
    # Wait only right before optimizer.step() so compute & NVLink overlap
    for h in handles:
        h.wait()

# 2. FSDP / Tensor Parallelism (TP): Decompose AllReduce into ReduceScatter + AllGather
def fsdp_layer_step(local_param_shard, full_param_buf, grad_buf, local_grad_shard):
    # Gather full layer weights right before forward/backward compute
    dist.all_gather_into_tensor(full_param_buf, local_param_shard)
    # ... forward() & backward() compute ...
    # Sum and shard gradients back to owning GPUs (1/N memory per GPU!)
    dist.reduce_scatter_tensor(local_grad_shard, grad_buf, op=dist.ReduceOp.SUM)`;

export const rooflineAndMultiGpuCollectivesTopic: Topic = {
  id: 'roofline-and-multi-gpu-collectives',
  number: '8.2',
  title: 'The Roofline Model & Multi-GPU Collectives',
  summary:
    'Quantify compute-bound vs. memory-bound kernels with the Roofline Model across High Bandwidth Memory (HBM3) and PCIe Gen5, climb the slope via SRAM tiling and operator fusion, and scale multi-GPU training with bandwidth-optimal Ring AllReduce, Double Binary Trees, NVLink SHARP (NVLS), and All-to-All Mixture of Experts (MoE) routing.',
  status: 'ready',
  sections: [
    {
      id: 'roofline-model-and-fusion',
      number: '8.2.1',
      title: 'The Roofline Model: Arithmetic Intensity & HBM3 vs. PCIe Ridge Points',
      depth: 'mechanism',
      summary:
        'Connect Floating-Point Operations per Byte (FLOP/B) Arithmetic Intensity to hardware compute ceilings and memory-bandwidth slopes, contrasting HBM3 (3.35 TB/s) against PCIe Gen5 (64 GB/s) and deriving how SRAM tiling eliminates memory walls.',
      prerequisites: [
        'Topic 8.1 (GPU SIMT Execution & 32-Bank Shared Memory)',
        'Chapter 5 (parallel-05-openmp-stencils): CPU Stencil Operational Intensity (FLOP/B)',
      ],
      terms: [
        'Arithmetic Intensity (FLOP/B)',
        'Roofline Ridge Point (I*)',
        'High Bandwidth Memory (HBM3)',
        'Peripheral Component Interconnect Express (PCIe)',
        'Operator Fusion & SRAM Tiling',
      ],
      slides: [
        {
          id: 'arithmetic-intensity-worked-examples',
          title: 'Primer: What Is Arithmetic Intensity (FLOP/B) & Small Worked Examples',
          subtitle: 'Counting floating-point operations vs. off-chip memory bytes by hand before plotting the Roofline',
          tag: 'Concept · Intuition & Worked Trace',
          fragments: 2,
          takeaway:
            'Arithmetic Intensity I = W / Q measures how many math operations (FLOPs) a kernel performs per byte moved across a memory boundary; elementwise loops sit near 0.17 FLOP/B while B×B matrix tiling multiplies reuse linearly to B/2 FLOP/B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">
                  Plain-English Meaning: Compute Operations Divided by Memory Traffic
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  When a GPU runs a kernel, two subsystems race: the <strong>compute cores</strong> (measured in{' '}
                  <code>TFLOPS</code>, trillions of floating-point ops/sec) and the{' '}
                  <strong>memory bus</strong> (e.g., HBM3 at <code>3.35 TB/s</code> or PCIe Gen5 at{' '}
                  <code>64 GB/s</code>). <strong>Arithmetic Intensity</strong>{' '}
                  <MathFormula tex="I = W / Q" /> tells you how much math (<MathFormula tex="W" /> FLOPs) gets squeezed
                  out of every byte (<MathFormula tex="Q" />) fetched from slow memory:
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Worked Example A: FP16 Vector Add (c[i] = a[i] + b[i])
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For each element <MathFormula tex="i" /> in 16-bit floating point (<strong>2 bytes</strong>): read{' '}
                      <code>a[i]</code> (2 B), read <code>b[i]</code> (2 B), perform <strong>1 addition</strong> (1
                      FLOP), and write <code>c[i]</code> (2 B).
                      <br />
                      <MathFormula tex="W = 1\text{ FLOP}, \quad Q = 2 + 2 + 2 = 6\text{ B} \implies I = \frac{1}{6} \approx 0.17\text{ FLOP/B}" />
                      <br />
                      On H100 (3.35 TB/s HBM3), peak speed is capped at{' '}
                      <MathFormula tex="3.35 \times 0.17 \approx \mathbf{0.56\text{ TFLOPS}}" />—only{' '}
                      <strong>0.06%</strong> of Tensor Core peak!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Worked Example B: Tiled Matrix Multiply (4×4 vs. 128×128 FP16)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose a square <MathFormula tex="B \times B" /> tile of <MathFormula tex="A" /> and{' '}
                      <MathFormula tex="B" /> stays in fast on-chip SRAM to compute <MathFormula tex="2B^3" /> FLOPs (a
                      multiply + add at each step):
                      <br />
                      • Tiny <MathFormula tex="4 \times 4" /> tile: <MathFormula tex="W = 2(4^3) = 128" /> FLOPs,{' '}
                      <MathFormula tex="Q = 2(16)(2\text{ B}) = 64\text{ B} \implies I = \mathbf{2.0\text{ FLOP/B}}" />.
                      <br />
                      • Deep <MathFormula tex="128 \times 128" /> tile:{' '}
                      <MathFormula tex="I = \frac{2B^3}{4B^2} = \frac{B}{2} = \mathbf{64\text{ FLOP/B}}" /> per HBM step
                      (and <MathFormula tex="&gt; 320" /> with register tiling!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before reading any log–log Roofline chart, practice computing <MathFormula tex="I = W / Q" /> on these
                two contrasting kernels side by side:
              </p>
              <ul>
                <li>
                  <strong>Example A (Vector Add):</strong> Every element loaded from High Bandwidth Memory (HBM3) participates
                  in just one addition and is never touched again. Total traffic per output element is 6 bytes, giving{' '}
                  <code>0.17 FLOP/B</code>. Even with an infinitely fast GPU core, throughput cannot exceed{' '}
                  <code>3.35 TB/s × 0.17 FLOP/B = 0.56 TFLOPS</code>.
                </li>
                <li>
                  <strong>Example B (Tiled GEMM):</strong> A <MathFormula tex="4 \times 4" /> square tile multiplies{' '}
                  <code>4×4×4 = 64</code> multiply-adds (<code>128 FLOPs</code>) after loading only 32 FP16 inputs (
                  <code>64 bytes</code>) into on-chip SRAM, immediately jumping to <code>2.0 FLOP/B</code>. Scaling
                  tile size <MathFormula tex="B" /> scales reuse linearly as <MathFormula tex="B/2" /> FLOP/B!
                </li>
              </ul>
            </>
          ),
          terms: ['Arithmetic Intensity (FLOP/B)'],
        },
        {
          id: 'roofline-model-ridge-point',
          title: 'The Roofline Model & Ridge Point (HBM3 vs. PCIe Gen5)',
          subtitle: 'Predicting whether a General Matrix Multiply (GEMM) hits High Bandwidth Memory (HBM3) / Peripheral Component Interconnect Express (PCIe) limits or Floating-Point Operations per Second (TeraFLOPS) peak at its FLOP/Byte ratio',
          tag: 'Mechanism · Performance Bound',
          fragments: 2,
          takeaway:
            'Attainable performance obeys P(I) = min(π_peak, β_mem · I), intersecting at Ridge Point I* = π_peak / β_mem; on H100 FP16 Tensor Cores (989 TFLOPS), HBM3 sets I* = 295.2 FLOP/B while PCIe Gen5 pushes I* past 15,450 FLOP/B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RooflineHbmVsPcieSvg />
              <Derivation
                title="Deriving Attainable Performance P(I) and Ridge Point I*"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define Arithmetic Intensity (AI) in FLOP/B',
                    tex: 'I = \\frac{W}{Q} \\quad [\\text{FLOP} / \\text{Byte}]',
                    note: 'W is total floating-point operations; Q is total bytes read/written across the chosen memory boundary (e.g., High Bandwidth Memory Generation 3, HBM3, or PCIe Gen5).',
                  },
                  {
                    label: 'Bound runtime by the slower of compute and memory',
                    tex: 'T_{\\text{kernel}} \\ge \\max\\!\\left(\\frac{W}{\\pi_{\\text{peak}}},\\; \\frac{Q}{\\beta_{\\text{mem}}}\\right)',
                    note: 'Even with perfect compute/memory overlap, execution cannot finish faster than peak FLOPS rate π_peak or peak memory bandwidth β_mem.',
                  },
                  {
                    label: 'Invert to obtain the Roofline envelope P(I)',
                    tex: 'P(I) = \\frac{W}{T_{\\text{kernel}}} \\le \\min\\!\\left(\\pi_{\\text{peak}},\\; \\beta_{\\text{mem}} \\cdot I\\right)',
                    note: 'On a log–log plot, β_mem · I is a 45° slope (Memory-Bound) and π_peak is a horizontal ceiling (Compute-Bound).',
                  },
                  {
                    label: 'Solve for the Ridge Point I* on NVIDIA H100 SXM5 (FP16)',
                    tex: 'I^*_{\\text{HBM3}} = \\frac{989\\text{ TFLOPS}}{3.35\\text{ TB/s}} = 295.2\\;\\frac{\\text{FLOP}}{\\text{B}}, \\qquad I^*_{\\text{PCIe5}} = \\frac{989\\text{ TFLOPS}}{0.064\\text{ TB/s}} = 15{,}453\\;\\frac{\\text{FLOP}}{\\text{B}}',
                    note: 'Any kernel below I* is strictly memory-bound; streaming across PCIe Gen5 x16 (64 GB/s) widens the memory-bound desert by 52.3×!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Modern Tensor Cores Raised I*</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On H100, FP32 CUDA cores peak at 67 TFLOPS (<MathFormula tex="I^* = 20\text{ FLOP/B}" />), whereas
                      16-bit Floating Point (FP16) Tensor Cores jump 14.8× to 989 TFLOPS while HBM3 grew only ~3× over
                      earlier generations—driving <MathFormula tex="I^*" /> up to <strong>295.2 FLOP/B</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. The PCIe Gen5 Offload Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Moving a 100 FLOP/B General Matrix Multiply (GEMM) from HBM3 (3.35 TB/s) across Peripheral
                      Component Interconnect Express Gen5 (PCIe Gen5, 64 GB/s) slashes peak throughput from{' '}
                      <strong>335 TFLOPS</strong> down to <strong>6.4 TFLOPS</strong>—leaving 99.3% of Tensor Cores idle!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the log–log Roofline plot above from left to right. The horizontal axis plots{' '}
                <strong>Arithmetic Intensity</strong> (<MathFormula tex="I" /> in FLOP/B) and the vertical axis plots{' '}
                <strong>Attainable Performance</strong> (in TFLOPS). Two physical ceilings clamp any kernel:
              </p>
              <ul>
                <li>
                  <strong>The 45° Memory Slope (Green HBM3 Line):</strong> Below the intersection point, performance rises
                  linearly with reuse as <MathFormula tex="3.35\text{ TB/s} \times I" />. Any kernel on this slope is{' '}
                  <em>memory-bandwidth bound</em>.
                </li>
                <li>
                  <strong>The Orange Ridge Point (<MathFormula tex="I^* = 295.2\text{ FLOP/B}" />):</strong> Where the
                  HBM3 slope meets the horizontal <strong>989 TFLOPS</strong> Tensor Core ceiling. Notice the contrast
                  with the dashed red <strong>PCIe Gen5</strong> line (64 GB/s): its ridge shifts all the way to{' '}
                  <code>15,453 FLOP/B</code>, slashing a 100 FLOP/B GEMM from <code>335 TFLOPS</code> down to{' '}
                  <code>6.4 TFLOPS</code>!
                </li>
              </ul>
            </>
          ),
          terms: [
            'Arithmetic Intensity (FLOP/B)',
            'Roofline Ridge Point (I*)',
            'High Bandwidth Memory (HBM3)',
            'Peripheral Component Interconnect Express (PCIe)',
          ],
          references: [
            {
              label: 'Roofline: An Insightful Visual Performance Model for Multicore Architectures',
              authors: 'Williams, S., Waterman, A., & Patterson, D.',
              venue: 'Communications of the ACM, 52(4), pp. 65–76',
              year: 2009,
            },
            {
              label: 'NVIDIA Hopper H100 GPU: Scaling Performance',
              authors: 'Choquette, J.',
              venue: 'IEEE Micro, 43(3), pp. 9–17',
              year: 2023,
            },
          ],
        },
        {
          id: 'sram-tiling-and-kernel-fusion',
          title: 'Climbing the Roofline: Kernel Fusion & SRAM Tiling',
          subtitle: 'Replacing repeated High Bandwidth Memory (HBM3) round-trips with on-chip Static Random-Access Memory (SRAM) reuse',
          tag: 'Mechanism · IO-Aware Kernels',
          fragments: 2,
          takeaway:
            'Unfused elementwise chains and naive attention sit around 0.25–8 FLOP/B; Operator Fusion eliminates intermediate HBM round-trips, and B×B SRAM tiling multiplies GEMM Arithmetic Intensity by B/2 to cross the 295.2 FLOP/B ridge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Attainable NVIDIA H100 FP16 Performance by Kernel Arithmetic Intensity (FLOP/B)"
                defaultScale="log"
                items={[
                  {
                    label: 'Vector Add (c = a + b)',
                    sublabel: 'I = 1 FLOP / 6 B (FP16) ≈ 0.17 FLOP/B',
                    value: 0.56,
                    displayValue: '0.56 TFLOPS (0.06% peak)',
                    tone: 'danger',
                  },
                  {
                    label: 'Unfused Attention (QK^T → HBM → Softmax)',
                    sublabel: 'I ≈ 8 FLOP/B (O(N²) matrix materialized to HBM3)',
                    value: 26.8,
                    displayValue: '26.8 TFLOPS (2.7% peak)',
                    tone: 'warn',
                  },
                  {
                    label: 'Small-Tile GEMM (32×32 SRAM Tile)',
                    sublabel: 'I ≈ 16 FLOP/B (reuses each operand 32× in SRAM)',
                    value: 53.6,
                    displayValue: '53.6 TFLOPS (5.4% peak)',
                    tone: 'accent',
                  },
                  {
                    label: 'FlashAttention / 128×128 Tiled GEMM',
                    sublabel: 'I ≥ 320 FLOP/B (exceeds 295.2 FLOP/B ridge)',
                    value: 989,
                    displayValue: '989 TFLOPS (100% compute roof)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Log10 scale highlights the ~1,760× gap between memory-bound vector streaming (0.56 TFLOPS) and SRAM-tiled Tensor Core execution (989 TFLOPS)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. How B×B SRAM Tiling Scales FLOP/B</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Multiplying two <MathFormula tex="B \times B" /> FP16 tiles in Shared Memory performs{' '}
                      <MathFormula tex="2B^3" /> FLOPs while loading only <MathFormula tex="2B^2" /> elements (
                      <MathFormula tex="4B^2" /> bytes) from HBM3: Arithmetic Intensity scales linearly as{' '}
                      <MathFormula tex="I = \frac{2B^3}{4B^2} = \frac{B}{2}" /> FLOP/B!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Operator Fusion (FlashAttention &amp; torch.compile)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Standard attention writes the <MathFormula tex="N \times N" /> score matrix to HBM3 and reads it
                      back for Softmax. <strong>FlashAttention</strong> keeps tiles resident in on-chip SRAM with online
                      softmax rescaling—turning IO-bound attention into compute-bound Tensor Core execution with{' '}
                      <MathFormula tex="O(N)" /> HBM footprint!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the logarithmic bar chart above from top to bottom to watch a kernel climb the Roofline:
              </p>
              <ul>
                <li>
                  <strong>Vector Add (0.56 TFLOPS):</strong> At 0.17 FLOP/B, H100 uses only 0.06% of its Tensor Cores.
                </li>
                <li>
                  <strong>Unfused Attention (26.8 TFLOPS):</strong> Writing the giant <MathFormula tex="N \times N" />{' '}
                  attention matrix out to HBM3 between <MathFormula tex="QK^T" /> and Softmax pins intensity near 8
                  FLOP/B.
                </li>
                <li>
                  <strong>FlashAttention / 128×128 Tiled GEMM (989 TFLOPS):</strong> Operator Fusion keeps scores inside
                  on-chip SRAM and updates Softmax online, lifting intensity past <strong>295.2 FLOP/B</strong> so the
                  GPU hits 100% compute peak—a <strong>1,760× span</strong> from top to bottom bar!
                </li>
              </ul>
              <Callout kind="production" title="LLM Prefill vs. Decode Through the Roofline Lens">
                In Large Language Model (LLM) serving, <strong>Prefill</strong> processes hundreds of prompt tokens in
                parallel as a large GEMM (<MathFormula tex="I \gg 300" /> FLOP/B → <em>compute-bound</em>), whereas{' '}
                <strong>Autoregressive Decode</strong> at batch size 1 multiplies a vector against the entire weight
                matrix and KV-cache (<MathFormula tex="I \approx 1\text{–}2" /> FLOP/B → strictly{' '}
                <em>HBM3 memory-bound</em>)!
              </Callout>
            </>
          ),
          terms: ['Operator Fusion & SRAM Tiling'],
          references: [
            {
              label: 'Roofline: An Insightful Visual Performance Model for Multicore Architectures',
              authors: 'Williams, S., Waterman, A., & Patterson, D.',
              venue: 'Communications of the ACM, 52(4), pp. 65–76',
              year: 2009,
            },
            {
              label: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
              authors: 'Dao, T., Fu, D. Y., Ermon, S., Rudra, A., & Ré, C.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS), 35',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-roofline-hbm-vs-pcie',
          title: 'Diagnostic Check: Roofline Ceiling & Optimization Choice',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'When Arithmetic Intensity I < I* = π_peak / β_mem, performance is capped at β_mem · I regardless of Tensor Core FLOPS; only raising FLOP/B (tiling/fusion) or memory bandwidth improves speed.',
          visual: (
            <CheckQuestion
              scenario="You profile a custom FP16 kernel on an NVIDIA H100 SXM5 (π_peak = 989 TFLOPS, HBM3 β_mem = 3.35 TB/s, Ridge I* = 295.2 FLOP/B). Nsight Compute reports Arithmetic Intensity I = 100 FLOP/B."
              prompt="What is the kernel’s Roofline upper bound, and which optimization raises its attainable TFLOPS?"
              options={[
                {
                  id: 'a',
                  label: '989 TFLOPS; enable 2:4 Tensor Core sparsity to double π_peak',
                  detail: 'Raising π_peak has zero effect when sitting below the Ridge Point.',
                },
                {
                  id: 'b',
                  label: '100 TFLOPS; stream weights directly from host RAM over PCIe Gen5',
                  detail: 'PCIe Gen5 is ~52× slower than HBM3 (0.064 TB/s vs. 3.35 TB/s).',
                },
                {
                  id: 'c',
                  label: '335 TFLOPS (HBM3 memory-bound); fuse operators or enlarge SRAM tiles toward ≥ 295 FLOP/B',
                  detail: 'P(100) = min(989, 3.35 × 100) = 335 TFLOPS; only higher FLOP/B or bandwidth helps.',
                },
                {
                  id: 'd',
                  label: '640 TFLOPS; reduce warp occupancy to free register space',
                  detail: 'Lower occupancy cannot bypass the 3.35 TB/s HBM3 ceiling.',
                },
              ]}
              correctId="c"
              explanation="Because I = 100 FLOP/B < I* = 295.2 FLOP/B, the kernel sits on the HBM3 memory-bandwidth slope: P(100) = 3.35 TB/s × 100 FLOP/B = 335 TFLOPS (33.9% of Tensor Core peak). Increasing π_peak leaves performance stuck at 335 TFLOPS; only SRAM tiling/operator fusion (raising FLOP/B toward 295.2) or higher memory bandwidth lifts the ceiling."
            />
          ),
          notes: (
            <>
              <p>
                Always run this two-line diagnostic check on any GPU kernel profile before writing optimization code:
              </p>
              <p>
                First, compare <MathFormula tex="I = 100" /> against the Ridge Point{' '}
                <MathFormula tex="I^* = 989 / 3.35 = 295.2" />. Since <MathFormula tex="100 &lt; 295.2" />, the kernel
                lives on the slanted HBM3 memory ceiling: <MathFormula tex="3.35 \times 100 = 335\text{ TFLOPS}" />. That
                immediately rules out compute-only tricks (like Tensor Core sparsity) and points straight to enlarging SRAM
                tiles or fusing adjacent kernels.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'multi-gpu-collectives-and-lab',
      number: '8.2.2',
      title: 'Multi-GPU Collectives: Ring AllReduce, Tree/NVLS & All-to-All MoE',
      depth: 'sota',
      summary:
        'Scale across N GPUs using bandwidth-optimal Ring AllReduce (2(N−1)/N · M), break O(N) latency walls with Double Binary Trees and NVSwitch NVLink SHARP (NVLS) in-network reduction, route Mixture of Experts (MoE) tokens via All-to-All, and verify every model in the interactive POE Lab.',
      prerequisites: ['Section 8.2.1 (The Roofline Model)'],
      terms: [
        'Ring AllReduce (Reduce-Scatter + AllGather)',
        'Bandwidth Optimality (2(N−1)/N · M)',
        'Double Binary Tree AllReduce',
        'NVLink SHARP (NVLS)',
        'All-to-All Mixture of Experts (MoE) Dispatch',
      ],
      slides: [
        {
          id: 'ring-allreduce-bandwidth-optimality',
          title: 'Ring AllReduce: Achieving 2(N − 1)/N Bandwidth Optimality',
          subtitle: 'Replacing the O(N)-bottlenecked Parameter Server with Reduce-Scatter + AllGather over NVIDIA High-Speed Interconnect (NVLink)',
          tag: 'SOTA · Collective Bandwidth',
          fragments: 2,
          takeaway:
            'Ring AllReduce splits an M-byte tensor into N chunks and runs N−1 Reduce-Scatter steps plus N−1 AllGather steps, transferring 2(N−1)/N · M bytes per GPU—bandwidth-optimal and asymptotically independent of N (→ 2M/B).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RingAllReduceSvg />
              <Derivation
                title="Deriving Ring AllReduce Time & Bandwidth Optimality"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Contrast against a naive Parameter Server (PS)',
                    tex: 'T_{\\text{PS}}(N, M) = (N - 1)\\left(\\alpha_{\\text{lat}} + \\frac{M}{B_{\\text{root}}}\\right) \\cdot 2 = \\Theta\\!\\left(\\frac{N \\cdot M}{B_{\\text{root}}}\\right)',
                    note: 'The root GPU ingests and broadcasts M bytes from/to N−1 workers, degrading linearly with N.',
                  },
                  {
                    label: 'Split M bytes into N shards (M/N) across an N-GPU ring',
                    tex: '\\text{Phase 1 (Reduce-Scatter): } (N-1) \\text{ steps} \\times \\frac{M}{N} \\text{ bytes/GPU} = \\frac{N-1}{N}M',
                    note: 'Each GPU sends one M/N shard clockwise while receiving and summing another M/N shard until each GPU owns 1/N of the final sum.',
                  },
                  {
                    label: 'Circulate finalized shards via AllGather',
                    tex: '\\text{Phase 2 (AllGather): } (N-1) \\text{ steps} \\times \\frac{M}{N} \\text{ bytes/GPU} = \\frac{N-1}{N}M',
                    note: 'Each GPU forwards finalized shards around the ring for N−1 steps until every GPU holds all N summed shards.',
                  },
                  {
                    label: 'Total Ring AllReduce time (α_lat latency + B link bandwidth)',
                    tex: 'T_{\\text{ring}}(N, M) = 2(N - 1)\\alpha_{\\text{lat}} + \\frac{2(N - 1)}{N} \\cdot \\frac{M}{B} \\xrightarrow{\\text{large } M} \\frac{2M}{B}',
                    note: 'Matches the information-theoretic lower bound: each GPU must send (N−1)M/N bytes of distinct partial data and receive (N−1)M/N bytes of reduced shards!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Large-Tensor Throughput Stays Flat in N</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="N = 8" /> GPUs, <MathFormula tex="2(7)/8 = 1.75M" />; for{' '}
                      <MathFormula tex="N = 64" /> GPUs, <MathFormula tex="2(63)/64 = 1.97M" />. Every GPU uses its full
                      outbound NVLink bandwidth concurrently, so bus utilization stays ~100% as <MathFormula tex="N" />{' '}
                      grows!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The Hidden Weak Spot: 2(N − 1)α_lat Latency
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Look closely at the first term: <MathFormula tex="2(N - 1)\alpha_{\text{lat}}" /> grows{' '}
                      <strong>linearly with N</strong>! At <MathFormula tex="N = 256" /> GPUs with small 1 MB tensors,
                      510 sequential ring hops spend far more time in link latency than payload transfer.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the 4-GPU Ring AllReduce diagram above from top to bottom. Rather than funnelling all gradients into
                one central Parameter Server, every GPU sends to its right neighbor and receives from its left neighbor in
                lockstep:
              </p>
              <ul>
                <li>
                  <strong>Phase 1 (Reduce-Scatter, <MathFormula tex="N - 1" /> steps):</strong> The gradient vector{' '}
                  <MathFormula tex="M" /> is split into <MathFormula tex="N" /> chunks of size{' '}
                  <MathFormula tex="M/N" />. In step 1, GPU 0 sends chunk 0 to GPU 1, which adds its own chunk 0; after{' '}
                  <MathFormula tex="N - 1" /> hops, every GPU holds the complete reduced sum for <em>one distinct shard</em>.
                </li>
                <li>
                  <strong>Phase 2 (AllGather, <MathFormula tex="N - 1" /> steps):</strong> GPUs pass those finalized
                  chunks around the ring one more time so every GPU receives all <MathFormula tex="N" /> chunks. Total
                  traffic per GPU is <MathFormula tex="2(N-1)/N \cdot M" />—approaching <MathFormula tex="2M" /> no matter
                  how many GPUs join! (Popularized in deep learning by Baidu / Horovod / NCCL in 2017.)
                </li>
              </ul>
            </>
          ),
          terms: [
            'Ring AllReduce (Reduce-Scatter + AllGather)',
            'Bandwidth Optimality (2(N−1)/N · M)',
          ],
          references: [
            {
              label: 'Bandwidth Optimal All-Reduce Algorithms for Clusters of Workstations',
              authors: 'Patarasuk, P., & Yuan, X.',
              venue: 'Journal of Parallel and Distributed Computing (JPDC), 69(2), pp. 117–124',
              year: 2009,
            },
          ],
        },
        {
          id: 'tree-nvls-and-moe-alltoall',
          title: 'Double Binary Tree, NVLink SHARP (NVLS) & All-to-All MoE Dispatch',
          subtitle: 'Breaking the O(N) ring latency wall and routing dynamic Mixture of Experts (MoE) tokens across Expert Parallelism (EP)',
          tag: 'SOTA · Switch & MoE Fabrics',
          fragments: 2,
          takeaway:
            'Double Binary Trees cut latency to O(log N) while keeping full bandwidth; NVSwitch NVLink SHARP (NVLS) performs in-switch reduction to cut host-link traffic nearly 2×; All-to-All routes personalized MoE tokens across bisection links.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SotaFabricsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Double Binary Tree &amp; NVLS In-Switch Reduction</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a single binary tree, leaves sit idle as senders/receivers only; pairing two complementary trees
                      (internal nodes of tree 1 are leaves of tree 2) achieves <MathFormula tex="O(\log N)" /> latency
                      at full bandwidth. On Hopper/Blackwell NVSwitch nodes,{' '}
                      <strong>NVLink Scalable Hierarchical Aggregation and Reduction Protocol (NVLS)</strong> sums
                      vectors inside the switch silicon—each GPU sends <MathFormula tex="1 \cdot M" /> once and receives
                      a hardware multicast <MathFormula tex="1 \cdot M" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. All-to-All for Mixture of Experts (MoE) &amp; Expert Parallelism (EP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike AllReduce (every GPU computes the same sum), <strong>Mixture of Experts (MoE)</strong>{' '}
                      layers under <strong>Expert Parallelism (EP)</strong> route each token embedding to its top-
                      <MathFormula tex="k" /> assigned experts on remote GPUs via two <code>AllToAll</code> barriers
                      (dispatch + combine). Token imbalance creates stragglers unless regularized by auxiliary load
                      balancing or capacity factors!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three modern fabrics drawn above side by side:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Double Binary Tree):</strong> Cuts synchronization hops from <MathFormula tex="2(N-1)" />{' '}
                  in a ring down to <MathFormula tex="O(\log N)" /> while pairing two complementary trees so leaves of
                  Tree 1 act as internal aggregators in Tree 2—keeping 100% link utilization.
                </li>
                <li>
                  <strong>Panel B (NVLink SHARP / NVLS):</strong> Instead of bouncing shards twice between GPUs, each
                  GPU writes <MathFormula tex="1 \cdot M" /> directly to the NVSwitch ASIC, which sums vectors inside the
                  switch and hardware-multicasts <MathFormula tex="1 \cdot M" /> back—cutting host-link traffic nearly{' '}
                  <MathFormula tex="2\times" />.
                </li>
                <li>
                  <strong>Panel C (MoE All-to-All):</strong> Sends personalized token batches to remote Expert GPUs and
                  collects them back after expert feed-forward layers.
                </li>
              </ul>
              <Callout kind="research" title="NVIDIA Collective Communications Library (NCCL) Protocol Selection">
                NCCL dynamically selects between <strong>Simple</strong> (bulk bandwidth), <strong>LL / LL128</strong>{' '}
                (Low-Latency 8-byte / 128-byte inline flag protocols avoiding extra memory barriers),{' '}
                <strong>Ring</strong>, <strong>Double Binary Tree</strong>, and <strong>NVLS</strong> based on GPU
                topology, tensor size <MathFormula tex="M" />, and node count <MathFormula tex="N" />.
              </Callout>
            </>
          ),
          terms: [
            'Double Binary Tree AllReduce',
            'NVLink SHARP (NVLS)',
            'All-to-All Mixture of Experts (MoE) Dispatch',
          ],
          references: [
            {
              label: 'Two-Tree Algorithms for Full Bandwidth Broadcast, Reduction and Scan',
              authors: 'Sanders, P., Speck, J., & Träff, J. L.',
              venue: 'Parallel Computing, 35(12), pp. 581–594',
              year: 2009,
            },
            {
              label: 'GShard: Scaling Giant Models with Conditional Computation and Automatic Sharding',
              authors: 'Lepikhin, D., Lee, H., Xu, Y., Chen, D., Firat, O., Huang, Y., et al.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2021,
            },
            {
              label: 'NVIDIA Hopper H100 GPU: Scaling Performance',
              authors: 'Choquette, J.',
              venue: 'IEEE Micro, 43(3), pp. 9–17',
              year: 2023,
            },
          ],
        },
        {
          id: 'code-nccl-overlap-collectives',
          title: 'Code Walkthrough: Overlapping Distributed Data Parallel (DDP) & FSDP Collectives',
          subtitle: 'Hiding collective communication behind backward compute via gradient bucketing and ReduceScatter / AllGather decomposition',
          tag: 'SOTA · PyTorch & NCCL',
          fragments: 2,
          takeaway:
            'Production frameworks overlap communication with compute: Distributed Data Parallel (DDP) fires async Ring AllReduce per 25 MB gradient bucket, while Fully Sharded Data Parallel (FSDP) / Tensor Parallelism (TP) decompose AllReduce into AllGather + ReduceScatter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="PyTorch / NCCL Collective Overlap & FSDP Decomposition"
                filename="distributed_collectives.py"
                language="python"
                code={NCCL_OVERLAP_CODE}
                steps={[
                  {
                    title: 'Asynchronous bucketed AllReduce (DDP)',
                    lines: [5, 8, 9, 10, 11],
                    tag: 'Compute–Comm Overlap',
                    explanation:
                      'Instead of waiting for the entire backward pass to finish before calling one giant AllReduce, Distributed Data Parallel (DDP) groups parameters into ~25 MB buckets and launches async_op=True on a dedicated CUDA communication stream as soon as each layer finishes.',
                  },
                  {
                    title: 'Synchronize handles only before optimizer.step()',
                    lines: [13, 14],
                    tag: 'Barrier',
                    explanation:
                      'Backward math for earlier layers runs concurrently with Ring AllReduce of deeper layers over NVLink; only the final wait() exposes non-overlapped tail latency.',
                  },
                  {
                    title: 'AllGather weights on demand (FSDP)',
                    lines: [17, 19],
                    tag: 'Memory Sharding',
                    explanation:
                      'Fully Sharded Data Parallel (FSDP) stores only 1/N of model weights per GPU, running AllGather right before a layer’s forward/backward step and freeing full_param_buf immediately afterward.',
                  },
                  {
                    title: 'ReduceScatter gradients back to owning shards',
                    lines: [21, 22],
                    tag: '1/N Grad State',
                    explanation:
                      'Instead of a full AllReduce (where every GPU keeps all gradients), ReduceScatter sums and partitions gradients so each GPU keeps only its 1/N shard—the exact Phase 1 of Ring AllReduce!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Bucket Size Matters</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Tiny buckets (e.g., 10 KB per layer) multiply <MathFormula tex="2(N - 1)\alpha_{\text{lat}}" />{' '}
                      startup overhead; huge buckets (1 GB) kill backward overlap. Default ~25 MB buckets balance link
                      saturation against pipeline overlap.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. FSDP + Tensor Parallelism (TP) Hierarchy
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Keep latency-critical <strong>Tensor Parallelism (TP)</strong> AllReduce inside the 8-GPU NVSwitch
                      node (<MathFormula tex="450\text{–}900\text{ GB/s}" />), and place bandwidth-tolerant{' '}
                      <strong>Fully Sharded Data Parallel (FSDP)</strong> / DDP across slower inter-node InfiniBand/RoCE
                      links!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the execution timeline inside the PyTorch DDP/FSDP snippet above: backprop computes gradients
                starting from the <em>last</em> transformer layer (<code>L</code>) backwards to layer 0. Instead of
                waiting for every layer to finish before calling <code>ncclAllReduce</code> once, gradient hooks bucketing
                25 MB tensors launch non-blocking collectives on a dedicated CUDA communication stream so{' '}
                <code>comm_stream</code> transmits Layer <MathFormula tex="k+1" />’s gradients while{' '}
                <code>compute_stream</code> computes Layer <MathFormula tex="k" />!
              </p>
              <p>
                Compare data volume too: <strong>FSDP</strong> (Zero Redundancy Stage 3) runs forward{' '}
                <code>AllGather</code> + backward <code>AllGather</code> + backward <code>ReduceScatter</code>, moving{' '}
                <MathFormula tex="1.5\times" /> the bytes of DDP’s single <code>AllReduce</code> (
                <MathFormula tex="3 \cdot \frac{N-1}{N}M" /> vs. <MathFormula tex="2 \cdot \frac{N-1}{N}M" />)—a clean
                trade of 50% more link traffic to cut parameter, gradient, and optimizer memory by{' '}
                <MathFormula tex="N\times" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'PyTorch Distributed: Experiences on Accelerating Data Parallel Training',
              authors: 'Li, S., Zhao, Y., Varma, R., Salpekar, O., Noordhuis, P., et al.',
              venue: 'Proceedings of the VLDB Endowment (PVLDB), 13(12), pp. 3005–3018',
              year: 2020,
            },
          ],
        },
        {
          id: 'gpu-collective-roofline-lab',
          title: 'Interactive Lab: GPU SIMT Banking, Roofline & Multi-GPU Collectives',
          subtitle: 'Predict → Observe → Explain (POE): explore 32-bank SRAM padding, HBM3 vs. PCIe Gen5 Roofline ridges, and Ring vs. Tree vs. NVLS collectives',
          tag: 'Interactive Lab · Step-0 POE',
          fragments: 0,
          takeaway:
            'Stride-33 padding eliminates 32-way shared-memory bank conflicts, Roofline I* separates memory-bound vs. compute-bound regimes across HBM3/PCIe, and NVLS halves host-link AllReduce traffic relative to Ring.',
          visual: <GpuCollectiveRooflineLab />,
          notes: (
            <>
              <p>
                Step through all five presets in <strong>Predict–Observe–Explain (POE)</strong> order:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (SIMT &amp; 32-Bank Swizzle):</strong> Compare stride-32 column access (32 replays on
                  Bank 0) against <code>+1</code> padding (1 conflict-free cycle).
                </li>
                <li>
                  <strong>Preset 2 (Roofline: Fusion vs. HBM3):</strong> Contrast an unfused 16 FLOP/B kernel (53.6
                  TFLOPS) with a fused/tiled 320 FLOP/B kernel clearing the 295.2 FLOP/B HBM3 ridge.
                </li>
                <li>
                  <strong>Preset 3 (HBM3 vs. PCIe Gen5 Cliff):</strong> Watch a 100 FLOP/B GEMM collapse 52× from 335
                  TFLOPS to 6.4 TFLOPS when forced over 64 GB/s PCIe Gen5.
                </li>
                <li>
                  <strong>Preset 4 (Ring vs. Tree vs. NVLS):</strong> Compare 448 MB/GPU over 14 Ring hops against 6
                  Double-Tree hops and 256 MB/GPU NVSwitch NVLS in-fabric reduction.
                </li>
                <li>
                  <strong>Preset 5 (Custom Sandbox):</strong> Sweep Arithmetic Intensity, HBM3 vs. PCIe Gen5, GPU count{' '}
                  <MathFormula tex="N" />, and tensor size <MathFormula tex="M" /> live.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-ring-allreduce-scaling',
          title: 'Diagnostic Check: Ring AllReduce vs. Parameter Server Scaling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Ring AllReduce sends 2(N−1)/N · M bytes per GPU—asymptotically independent of N (bounded by 2M/B)—whereas a single Parameter Server root must transfer 2(N−1) · M bytes.',
          visual: (
            <CheckQuestion
              scenario="An N = 8 GPU training job runs Ring AllReduce on an M = 160 MB gradient tensor over unidirectional B = 400 GB/s NVLink channels (neglect link startup latency α_lat)."
              prompt="How many megabytes does EACH GPU transmit in Ring AllReduce, and what is the payload transfer time versus a naive Parameter Server root?"
              options={[
                {
                  id: 'a',
                  label: '160 MB per GPU (400 µs); identical to Parameter Server',
                  detail: 'AllReduce requires both Reduce-Scatter and AllGather phases, not 1× M.',
                },
                {
                  id: 'b',
                  label: '20 MB per GPU (50 µs); scales down as M/N',
                  detail: 'M/N is the size of a single step chunk, repeated 2(N−1) times.',
                },
                {
                  id: 'c',
                  label: '1,120 MB per GPU (2,800 µs); Ring scales linearly with N',
                  detail: '1,120 MB = (N−1)·M is the Parameter Server root bottleneck, not Ring AllReduce.',
                },
                {
                  id: 'd',
                  label: '280 MB per GPU (700 µs) via 2(N−1)/N · M; Parameter Server root pushes 1,120 MB each way (4× slower)',
                  detail: 'Ring sends 2(7/8)·160 = 280 MB concurrently on every GPU → 0.28 GB / 400 GB/s = 700 µs.',
                },
              ]}
              correctId="d"
              explanation="Ring AllReduce splits M = 160 MB into N = 8 shards of 20 MB. Across N − 1 = 7 Reduce-Scatter steps and N − 1 = 7 AllGather steps (14 steps total), each GPU sends 14 × 20 MB = 280 MB = 2(7)/8 · 160 MB. At 400 GB/s, 0.28 GB / 400 GB/s = 700 µs—and even at N = 64 GPUs, per-GPU traffic never exceeds 2M = 320 MB! By contrast, a Parameter Server root ingests 7 × 160 = 1,120 MB and broadcasts 1,120 MB sequentially."
            />
          ),
          notes: (
            <>
              <p>
                Verify both formulas with the exact numbers in the scenario (<MathFormula tex="N = 8, M = 160\text{ MB}" />):
              </p>
              <ul>
                <li>
                  <strong>Ring AllReduce:</strong> Each GPU splits 160 MB into <MathFormula tex="8" /> shards of{' '}
                  <code>20 MB</code>. Across <code>7</code> Reduce-Scatter hops plus <code>7</code> AllGather hops (14
                  steps total), every GPU sends <MathFormula tex="14 \times 20 = 280\text{ MB}" />, taking{' '}
                  <code>0.28 GB / 400 GB/s = 700 µs</code>.
                </li>
                <li>
                  <strong>Parameter Server vs. NVLS:</strong> A single root ingests <code>7 × 160 = 1,120 MB</code>{' '}
                  sequentially (4× slower!). Conversely, switching to NVLink SHARP (<strong>NVLS</strong>) on NVSwitch
                  cuts each GPU’s outbound traffic to <MathFormula tex="1 \cdot M = 160\text{ MB}" /> (plus{' '}
                  <code>160 MB</code> hardware-multicast inbound).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
