import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { PagedAttentionSchedulerLab } from './labs/PagedAttentionSchedulerLab';

function VllmV1ArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="vLLM V1 2025 multiprocess architecture with async EngineCore lookahead scheduling, unified chunked scheduler, piecewise CUDA graphs, and zero-copy NIXL/IPC"
    >
      {/* Left: API Server Process */}
      <rect x="12" y="16" width="176" height="174" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="100" y="37" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--text)">
        Proc 0: API Frontend
      </text>
      <text x="100" y="51" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        FastAPI · Tokenizer · Detok
      </text>
      <rect x="24" y="64" width="152" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="100" y="82" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--text)">
        Async Tokenization
      </text>
      <text x="100" y="96" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Isolated off GPU critical path
      </text>
      <rect x="24" y="118" width="152" height="58" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="100" y="137" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">
        Zero-Copy ZMQ / SHM IPC
      </text>
      <text x="100" y="151" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Streams sampled token IDs
      </text>
      <text x="100" y="164" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        without GIL contention
      </text>

      {/* Arrow Proc 0 -> Proc 1 */}
      <line x1="188" y1="103" x2="216" y2="103" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="212,98 222,103 212,108" fill="var(--accent)" />

      {/* Center: EngineCore */}
      <rect x="224" y="16" width="276" height="174" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="362" y="37" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--purple)">
        Proc 1: EngineCore (Zero-Overhead Loop)
      </text>
      <text x="362" y="51" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Prepares step t+1 on CPU WHILE GPU runs step t!
      </text>

      <rect x="238" y="64" width="248" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="362" y="80" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--purple)">
        Unified Chunked Scheduler + Default APC
      </text>
      <text x="362" y="93" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Treats Prefill &amp; Decode identically as token budgets; O(1) prefix reuse
      </text>

      <rect x="238" y="108" width="248" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="362" y="123" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--ok)">
        Persistent Input Batch Buffers
      </text>
      <text x="362" y="136" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        In-place diff updates (eliminates per-step Python tensor rebuilds)
      </text>

      <rect x="238" y="150" width="248" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="362" y="168" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--warn)">
        Async Lookahead hides 2–4 ms CPU time under 5–15 ms FP8 GPU steps
      </text>

      {/* Arrow Proc 1 -> GPU Worker */}
      <line x1="500" y1="103" x2="528" y2="103" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="524,98 534,103 524,108" fill="var(--ok)" />

      {/* Right: GPU Worker */}
      <rect x="536" y="16" width="272" height="174" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="672" y="37" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--ok)">
        GPU Worker: Piecewise CUDA Graphs
      </text>
      <text x="672" y="51" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero Python launch tax · Zero static padding waste
      </text>

      <rect x="550" y="64" width="244" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="672" y="80" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--ok)">
        Piecewise Graph Capture: QKV / MLP / Norms
      </text>
      <text x="672" y="93" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Replays packed [Σ tokens, d] GEMMs in 1 GPU launch per segment
      </text>

      <rect x="550" y="108" width="244" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="672" y="123" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--accent)">
        Eager Attention Cutpoints: FlashInfer / FA-3
      </text>
      <text x="672" y="136" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Runs ragged Chunked Prefill + Paged Decode natively (no padding!)
      </text>

      <rect x="550" y="150" width="244" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="672" y="168" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--purple)">
        NIXL Connector: Zero-Copy RDMA KV Handoff
      </text>
    </svg>
  );
}

function PrefillDecodeTugOfWarSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Prefill-First versus Decode-First scheduling on a colocated GPU showing the TTFT versus TPOT tug-of-war"
    >
      {/* Top Lane: Prefill-First (vLLM v0 default) */}
      <rect x="12" y="10" width="796" height="94" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="9.8" fontWeight="750" fill="var(--danger)">
        Policy A: Prefill-First (Colocated GPU) → Fast TTFT, Catastrophic TPOT / ITL Spike!
      </text>

      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={26 + i * 38} y="40" width="32" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
          <text x={42 + i * 38} y="59" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            D{i + 1}
          </text>
        </g>
      ))}
      <rect x="180" y="38" width="445" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="402" y="54" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--danger)">
        1 Incoming 8,192-Token Prefill GEMM (~450 ms)
      </text>
      <text x="402" y="68" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All 32 active Decode users freeze for 450 ms → p99 ITL explodes 15× over 30 ms SLO!
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={`post-${i}`}>
          <rect x={632 + i * 38} y="40" width="32" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
          <text x={648 + i * 38} y="59" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            D{i + 5}
          </text>
        </g>
      ))}
      <text x="26" y="92" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Generation Stall: users watching streamed tokens see a jarring 0.5-second freeze every time a long RAG prompt arrives.
      </text>

      {/* Bottom Lane: Decode-First */}
      <rect x="12" y="114" width="796" height="94" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="26" y="133" fontSize="9.8" fontWeight="750" fill="var(--warn)">
        Policy B: Decode-First (Colocated GPU) → Smooth TPOT, Severe TTFT Queue Starvation!
      </text>

      {Array.from({ length: 14 }, (_, i) => (
        <g key={i}>
          <rect x={26 + i * 38} y="144" width="32" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
          <text x={42 + i * 38} y="163" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            D{i + 1}
          </text>
        </g>
      ))}
      <rect x="562" y="144" width="232" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="678" y="164" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--warn)">
        New Prefill finally starts (TTFT &gt; 3 s!)
      </text>
      <text x="26" y="196" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        Queue Starvation: while existing decode slots drain, newly arriving prompts wait seconds for their first token (TTFT SLO violated!).
      </text>
    </svg>
  );
}

function SarathiChunkedPrefillSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Sarathi-Serve Chunked Prefill slicing an 8,192-token prompt into 512-token chunks piggybacked onto memory-bound decode batches"
    >
      {/* Left: Roofline Insight */}
      <rect x="12" y="10" width="328" height="198" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="176" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        The Hardware Free Ride (Roofline)
      </text>
      <text x="176" y="45" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        H100 Ridge Point ≈ 295 FLOPs / Byte
      </text>

      {/* Bar 1: Pure Decode */}
      <text x="26" y="72" fontSize="8.2" fontWeight="700" fill="var(--text)">Pure Decode (32 tokens):</text>
      <rect x="26" y="79" width="300" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="26" y="79" width="36" height="24" rx="4" fill="var(--ok)" />
      <text x="180" y="95" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ~11% Tensor Cores used · 89% IDLE!
      </text>

      {/* Bar 2: Hybrid Chunked Batch */}
      <text x="26" y="124" fontSize="8.2" fontWeight="700" fill="var(--text)">Hybrid Batch (32 Decode + 512 Prefill):</text>
      <rect x="26" y="131" width="300" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <rect x="26" y="131" width="36" height="24" rx="4" fill="var(--ok)" />
      <rect x="64" y="131" width="234" height="24" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="181" y="147" textAnchor="middle" fontSize="7.8" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--warn)">
        512-tok Chunk saturates idle FLOPs!
      </text>

      <rect x="26" y="166" width="300" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="176" y="180" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">
        Weights are ALREADY loaded from HBM for Decode —
      </text>
      <text x="176" y="191" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        piggybacked Prefill tokens reuse them nearly for free!
      </text>

      {/* Right: Stall-Free Hybrid Batches */}
      <rect x="356" y="10" width="452" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="582" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--ok)">
        Sarathi-Serve (OSDI 2024): Stall-Free Hybrid Batches
      </text>
      <text x="582" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Slice 4,096-tok prompt → 8 × 512-tok chunks · Token budget = 544 tok/step
      </text>

      {[0, 1, 2, 3, 4, 5].map((idx) => {
        const x = 370 + idx * 71;
        return (
          <g key={idx}>
            <rect x={x} y="60" width="63" height="92" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x={x + 31.5} y="74" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Iter {idx + 1}
            </text>
            {/* Decode slice */}
            <rect x={x + 5} y="80" width="53" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
            <text x={x + 31.5} y="95" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              32 Dec
            </text>
            {/* Prefill chunk slice */}
            <rect x={x + 5} y="109" width="53" height="36" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
            <text x={x + 31.5} y="124" textAnchor="middle" fontSize="7.3" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--warn)">
              Chunk {idx + 1}
            </text>
            <text x={x + 31.5} y="137" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              (512 tok)
            </text>
          </g>
        );
      })}

      <rect x="370" y="164" width="424" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="582" y="179" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--ok)">
        Result: Every active Decode user gets a token EVERY iteration (~32 ms TPOT)
      </text>
      <text x="582" y="191" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero 400 ms freezes · Bounded tail ITL · Used by default in vLLM &amp; TensorRT-LLM!
      </text>
    </svg>
  );
}

function DisaggregatedArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Disaggregated Prefill and Decode serving architecture splitting compute-bound Prefill GPUs and bandwidth-bound Decode GPUs connected via RDMA KV transfer"
    >
      {/* Router */}
      <rect x="12" y="64" width="112" height="92" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="68" y="88" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--text)">
        Smart Router
      </text>
      <text x="68" y="104" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Prefix-Aware
      </text>
      <text x="68" y="118" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Load Balancer
      </text>
      <text x="68" y="142" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--accent)">
        P:D Pool Orchestrator
      </text>

      {/* Arrow Router -> Prefill Pool */}
      <line x1="124" y1="100" x2="154" y2="100" stroke="var(--accent)" strokeWidth="2.0" />
      <polygon points="150,95 160,100 150,105" fill="var(--accent)" />

      {/* Prefill Pool */}
      <rect x="162" y="14" width="224" height="192" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="274" y="34" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--accent)">
        Prefill GPU Pool (P)
      </text>
      <text x="274" y="48" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Compute-Bound · Tuned strictly for TTFT
      </text>

      {[
        { y: 60, name: 'Prefill Node P0', spec: 'Low TP (TP=2/4) · No Decode' },
        { y: 102, name: 'Prefill Node P1', spec: 'Context Parallel for 128K+' },
      ].map((n) => (
        <g key={n.name}>
          <rect x="176" y={n.y} width="196" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.3" />
          <text x="274" y={n.y + 15} textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">{n.name}</text>
          <text x="274" y={n.y + 28} textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">{n.spec}</text>
        </g>
      ))}
      <rect x="176" y="146" width="196" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeDasharray="3 2" />
      <text x="274" y="164" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">
        Output: Token #1 + KV-Cache
      </text>
      <text x="274" y="178" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        No idle decode memory pinned!
      </text>
      <text x="274" y="189" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        90%+ Tensor Core utilization
      </text>

      {/* Center Fabric: RDMA / NVLink KV Transfer */}
      <rect x="406" y="48" width="144" height="124" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="478" y="69" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--purple)">
        KV Transfer Fabric
      </text>
      <text x="478" y="84" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        NVLink (900 GB/s)
      </text>
      <text x="478" y="98" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        400G IB / RoCEv2 RDMA
      </text>
      <rect x="418" y="108" width="120" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="478" y="122" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="var(--purple)">
        NIXL / Mooncake
      </text>
      <text x="478" y="134" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="var(--purple)">
        Transfer Engine (TE)
      </text>
      <text x="478" y="146" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Layer-by-layer async
      </text>
      <text x="478" y="156" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~2.6 ms for 128 MB!
      </text>

      {/* Arrows P -> Fabric -> D */}
      <line x1="386" y1="110" x2="404" y2="110" stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="400,105 409,110 400,115" fill="var(--purple)" />
      <line x1="550" y1="110" x2="568" y2="110" stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="564,105 573,110 564,115" fill="var(--purple)" />

      {/* Decode Pool */}
      <rect x="574" y="14" width="234" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="691" y="34" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--ok)">
        Decode GPU Pool (D)
      </text>
      <text x="691" y="48" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        HBM BW-Bound · Tuned strictly for TPOT
      </text>

      {[
        { y: 60, name: 'Decode Node D0', spec: 'High Batch B=256 · FP8 Weights' },
        { y: 102, name: 'Decode Node D1', spec: 'Wide Expert Parallelism (MoE)' },
      ].map((n) => (
        <g key={n.name}>
          <rect x="588" y={n.y} width="206" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.3" />
          <text x="691" y={n.y + 15} textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">{n.name}</text>
          <text x="691" y={n.y + 28} textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">{n.spec}</text>
        </g>
      ))}
      <rect x="588" y="146" width="206" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeDasharray="3 2" />
      <text x="691" y="164" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--ok)">
        Flat p99 TPOT · Zero Prefill Stalls
      </text>
      <text x="691" y="178" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Streams tokens directly to client
      </text>
      <text x="691" y="189" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Independent parallelism from P!
      </text>
    </svg>
  );
}

function ElasticPdRatioSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Elastic Prefill to Decode GPU pool ratio shifting between 3P:1D for RAG long-input workloads and 1P:4D for Reasoning long-output workloads"
    >
      {/* Left: RAG / Document Summarization */}
      <rect x="12" y="10" width="388" height="194" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        Workload A: RAG &amp; Doc Analysis (Long Input / Short Output)
      </text>
      <text x="206" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Avg Prompt: 16,384 tok · Avg Output: 200 tok (80:1 I/O ratio)
      </text>

      {/* 8-node fleet visual: 6P : 2D (3:1) */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={`rag-p-${i}`}>
          <rect x={26 + (i % 3) * 80} y={58 + Math.floor(i / 3) * 44} width="72" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={62 + (i % 3) * 80} y={76 + Math.floor(i / 3) * 44} textAnchor="middle" fontSize="8.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
            P{i}
          </text>
          <text x={62 + (i % 3) * 80} y={88 + Math.floor(i / 3) * 44} textAnchor="middle" fontSize="7.0" fill="var(--text-muted)">
            Prefill
          </text>
        </g>
      ))}
      {[0, 1].map((i) => (
        <g key={`rag-d-${i}`}>
          <rect x={294} y={58 + i * 44} width="90" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={339} y={76 + i * 44} textAnchor="middle" fontSize="8.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
            D{i}
          </text>
          <text x={339} y={88 + i * 44} textAnchor="middle" fontSize="7.0" fill="var(--text-muted)">
            Decode
          </text>
        </g>
      ))}

      <rect x="26" y="154" width="358" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="205" y="170" textAnchor="middle" fontSize="8.5" fontWeight="750" fill="var(--accent)">
        Optimal Pool Ratio: 3P : 1D (6 Prefill, 2 Decode Nodes)
      </text>
      <text x="205" y="184" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Compute-heavy ingest dominates; Mooncake DRAM/SSD cache reuses RAG chunks!
      </text>

      {/* Right: Reasoning / Agentic Code Gen */}
      <rect x="420" y="10" width="388" height="194" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        Workload B: Reasoning &amp; Code Gen (Short Input / Long Output)
      </text>
      <text x="614" y="45" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Avg Prompt: 1,024 tok · Avg Output: 8,192 tok (1:8 I/O ratio)
      </text>

      {/* 8-node fleet visual: 2P : 6D (1:3 or 1:4) */}
      {[0, 1].map((i) => (
        <g key={`res-p-${i}`}>
          <rect x={434} y={58 + i * 44} width="86" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={477} y={76 + i * 44} textAnchor="middle" fontSize="8.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">
            P{i}
          </text>
          <text x={477} y={88 + i * 44} textAnchor="middle" fontSize="7.0" fill="var(--text-muted)">
            Prefill
          </text>
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={`res-d-${i}`}>
          <rect x={542 + (i % 3) * 86} y={58 + Math.floor(i / 3) * 44} width="78" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={581 + (i % 3) * 86} y={76 + Math.floor(i / 3) * 44} textAnchor="middle" fontSize="8.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
            D{i}
          </text>
          <text x={581 + (i % 3) * 86} y={88 + Math.floor(i / 3) * 44} textAnchor="middle" fontSize="7.0" fill="var(--text-muted)">
            Decode
          </text>
        </g>
      ))}

      <rect x="434" y="154" width="358" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="613" y="170" textAnchor="middle" fontSize="8.5" fontWeight="750" fill="var(--ok)">
        Optimal Pool Ratio: 1P : 3D (or 1P : 4D for Deep CoT!)
      </text>
      <text x="613" y="184" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Elastic autoscaler flips idle P nodes → D nodes in seconds (weights already resident!)
      </text>
    </svg>
  );
}

export const chunkedPrefillAndDisaggregationTopic: Topic = {
  id: '7-2-chunked-prefill-disaggregation',
  number: '10.2',
  title: 'Prefill–Decode Interference, Chunked Prefill & Disaggregated Serving',
  summary:
    'Analyzes why colocating compute-bound Prefill and bandwidth-bound Decode creates a fundamental TTFT-vs-TPOT tug-of-war, how Sarathi-Serve Chunked Prefill piggybacks 512-token chunks onto Decode batches, why Goodput replaces raw tokens/sec, and how 2024–2026 Disaggregated Serving (DistServe, Splitwise, Mooncake, NVIDIA Dynamo) achieves zero-interference serving over RDMA.',
  status: 'ready',
  sections: [
    /* =========================================================================
       SECTION 7.2.1 — INTERNALS (5 SLIDES)
       ========================================================================= */
    {
      id: '7-2-1-prefill-decode-interference-chunked-prefill',
      number: '10.2.1',
      title: 'Prefill–Decode Interference, Chunked Prefill & Goodput',
      depth: 'internals',
      summary:
        'Explains the TTFT vs. TPOT (ITL) interference dilemma on colocated GPUs, dissects Sarathi-Serve Chunked Prefill and its long-context KV re-read tax, and formalizes SLO-bound Goodput vs. raw tokens/sec.',
      prerequisites: [
        'Continuous Batching & PagedAttention (Topic 10.1)',
        'Prefill GEMM vs. Decode GEMV & TTFT/TPOT definitions (ML Ch 4)',
      ],
      terms: [
        'SLO (Service Level Objective)',
        'Generation Stall',
        'Prefill–Decode Interference',
        'Chunked Prefill',
        'Stall-Free Batching',
        'KV Re-Read Tax',
        'Goodput',
      ],
      slides: [
        {
          id: 'ml-7-2-1-ttft-tpot-tug-of-war',
          title: 'The TTFT vs. TPOT (ITL) Tug-of-War on Colocated GPUs',
          subtitle:
            'Even with Continuous Batching and PagedAttention, running Prefill and Decode on the same GPU pits two opposing latency metrics against each other',
          tag: 'Interference',
          fragments: 2,
          takeaway:
            'Because Prefill is a massive compute-bound GEMM and Decode is a tiny latency-sensitive GEMV, colocating them forces an impossible choice: stall active users (blowing p99 ITL) or starve new prompts (blowing TTFT).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
              <PrefillDecodeTugOfWarSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.66rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Recap: Two Competing Latency SLOs
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.82rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <li><strong>TTFT (Time to First Token):</strong> Wait queue + Prefill compute time. Users perceive &gt;1–2 s as sluggish.</li>
                      <li><strong>TPOT / ITL (Inter-Token Latency):</strong> Gap between consecutive streamed tokens. Humans read ~5–8 tok/s (~125 ms/tok), so interactive SLOs target <strong>20–50 ms p99 ITL</strong>.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.66rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Colocation Breaks Both Hardware Regimes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Admitting a single <code className="mono">8,192</code>-token prompt executes <code className="mono">~1.1 PFLOPs</code> on Llama-3 70B (~300–600 ms on 4× H100). Every active Decode user sharing that GPU suffers a <strong>Generation Stall</strong> — blowing an interactive 30 ms ITL SLO by 15×!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Service Level Objective (SLO)</strong> is a quantitative latency target agreed upon for a production service — for LLM APIs, SLOs are always specified as a <em>pair</em>: a p95/p99 ceiling on <strong>TTFT</strong> (e.g., ≤ 500 ms) and a p95/p99 ceiling on <strong>TPOT / ITL</strong> (e.g., ≤ 30–50 ms per token).
              </p>
              <p>
                Early continuous batching engines (Orca, vLLM v0) scheduled batches with a <strong>Prefill-First</strong> policy: whenever a new request waited in the queue and free KV blocks existed, the scheduler paused all ongoing Decode sequences for one iteration and ran the incoming prompt&apos;s full Prefill. For short 200-token prompts (~15 ms), nobody noticed. Once RAG pipelines, coding assistants, and agent loops began sending 8K–64K-token prompts, a single Prefill froze all 64 concurrent Decode users for half a second or more — a phenomenon Agrawal et al. formally named <strong>Generation Stalls</strong>.
              </p>
              <Callout kind="pitfall" title="Why 'Decode-First' Isn't a Free Fix">
                <p>
                  Flipping priority to Decode-First protects active streaming users from stalls, but causes newly arriving prompts to pile up in the waiting queue behind long-running decodes — blowing p99 TTFT and wasting GPU Tensor Cores that sit idle during pure decode batches!
                </p>
              </Callout>
            </>
          ),
          terms: ['SLO (Service Level Objective)', 'Generation Stall', 'Prefill–Decode Interference'],
        },
        {
          id: 'ml-7-2-1-sarathi-chunked-prefill',
          title: 'Sarathi-Serve: Chunked Prefill & Stall-Free Batching',
          subtitle:
            'Agrawal et al. (USENIX OSDI 2024) slice long prompts into fixed 512-token chunks and piggyback them onto memory-bound Decode batches',
          tag: 'Scheduling Mechanism',
          fragments: 2,
          takeaway:
            'Chunked Prefill turns memory-bound Decode iterations into compute-balanced hybrid batches — giving 512 Prefill tokens a "free ride" on already-loaded model weights while capping ITL jitter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
              <SarathiChunkedPrefillSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Piggybacking Works Mathematically
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Streaming 70B FP8 weights (<code className="mono">17.5 GB/GPU</code> at <code className="mono">TP=4</code>, <code className="mono">~5.2 ms/GPU</code> at 3.35 TB/s; <code className="mono">~21 ms</code> single-GPU equivalent for 70 GB) happens whether you process <strong>32</strong> decode tokens or <strong>32 decode + 256 prefill tokens</strong>! Up to H100&apos;s Roofline ridge point (<strong>295 FLOPs/byte</strong> BF16 · <strong>591 FLOPs/byte</strong> FP8), prefill FLOPs fit inside the weight-load window; pushing to 512+32 tokens crosses the BF16 ridge slightly, explaining the modest ~22→32 ms step bump.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Unified Token Budget Scheduler
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Every iteration enforces a strict ceiling <code className="mono">max_num_batched_tokens</code> (e.g., <code className="mono">512</code> or <code className="mono">1,024</code>): admit <strong>all</strong> active Decode tokens first (1 tok/req), then fill the remaining budget with the next slice of a waiting Prefill!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Sarathi-Serve</strong> (Agrawal et al., USENIX OSDI 2024) solved colocated Generation Stalls with a remarkably elegant two-part algorithm: <strong>Chunked Prefill</strong> + <strong>Decode-Maximal Stall-Free Batching</strong>.
              </p>
              <p>
                Because Transformers apply a strictly causal attention mask (Ch 4: token <code>i</code> only attends to tokens <code>≤ i</code>), computing an 8,192-token Prefill in sixteen sequential 512-token chunks produces the <em>bit-for-bit identical</em> KV-cache and first output logits as computing all 8,192 tokens in one monolithic pass!
              </p>
              <Callout kind="production" title="Default in Modern Colocated Engines">
                <p>
                  Chunked Prefill is now enabled by default in <strong>vLLM v1</strong> (<code>enable_chunked_prefill=True</code>), <strong>SGLang</strong>, and <strong>NVIDIA TensorRT-LLM</strong> for single-node / colocated deployments. In Sarathi-Serve&apos;s OSDI 2024 benchmarks, it lifted serving capacity by up to <strong>2.6× on Mistral-7B</strong> and <strong>5.6× on Falcon-180B</strong> under strict p99 ITL SLOs!
                </p>
              </Callout>
            </>
          ),
          terms: ['Chunked Prefill', 'Stall-Free Batching'],
          references: [
            {
              label: 'Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve',
              authors: 'Amey Agrawal, Nitin Kedia, Ashish Panwar, Jayashree Mohan, Nipun Kwatra, Bhargav S. Gulavani, Alexey Tumanov, Ramachandran Ramjee',
              venue: 'USENIX OSDI',
              year: 2024,
              note: 'Introduced Chunked Prefill and Stall-Free Batching to eliminate generation stalls.',
            },
          ],
        },
        {
          id: 'ml-7-2-1-chunk-budget-kv-reread-tax',
          title: 'Chunk Budget Sizing & The Long-Context KV Re-Read Tax',
          subtitle:
            'Chunked Prefill tames stalls — but reveals repeated weight streaming, decode budget sharing, and HBM KV re-read limits on 64K–128K prompts',
          tag: 'Hardware Limit',
          takeaway:
            'Splitting an S-token prompt into C chunks shares the token budget with active decodes, reloads weights C×, and re-reads O(C·S) prefix KV from HBM — turning severe at 64K–128K+, MHA, or tiny chunks.',
          visual: (
            <StateTrace
              title="Chunked Prefill Trace (Llama-3 70B BF16 GQA-8 @ TP=4 · 64K prompt · max_num_batched_tokens = 512)"
              columns={['Chunk Metric (per GPU @ TP=4)', 'Current Value', 'Attribution']}
              steps={[
                {
                  label: 'Chunk 1 (tok 0..511)',
                  summary: 'Active Decode sequences take e.g. 64 tokens of the 512-tok budget → 448 prefill tok/step (C ≈ 146 chunks). Reads 0 prior KV.',
                  state: {
                    'Effective Budget Split': '448 prefill + 64 decode tokens',
                    'Prior KV Re-Read / GPU (TP=4)': '0 MiB (0.00 ms @ 3.35 TB/s)',
                    'Weights Streamed / GPU (TP=4)': '35 GB (~10.4 ms/step in BF16)',
                    'Step Latency Driver': 'Weight load + small-M GEMM MFU',
                  },
                },
                {
                  label: 'Chunk 16 (tok ~7.2K)',
                  summary: 'Re-reads 7,168 prior KV tokens (~560 MiB/GPU at TP=4 GQA-8 → ~0.17 ms HBM). Repeated weight loads still dominate step cost.',
                  state: {
                    'Effective Budget Split': '448 prefill + 64 decode tokens',
                    'Prior KV Re-Read / GPU (TP=4)': '560 MiB (~0.17 ms @ 3.35 TB/s)',
                    'Cumulative Weight Reads': '16 × 35 GB (vs. 1× unchunked!)',
                    'Step Latency Driver': '16× weight reads + shared budget',
                  },
                },
                {
                  label: 'Chunk 64 (tok ~28.7K)',
                  summary: 'Re-reads 2.24 GiB/GPU of prefix KV (~0.67 ms). Across 64 steps, decode budget sharing + weight reloads + lower MFU noticeably stretch TTFT.',
                  state: {
                    'Effective Budget Split': '448 prefill + 64 decode tokens',
                    'Prior KV Re-Read / GPU (TP=4)': '2.24 GiB (~0.67 ms @ 3.35 TB/s)',
                    'Cumulative KV Re-Reads / GPU': '~72 GiB (~22 ms cumulative)',
                    'Step Latency Driver': 'Budget split + 64× weights + KV tax',
                  },
                },
                {
                  label: 'Chunk 146 (tok 65K — Final)',
                  summary: 'Re-reads ~5.0 GiB/GPU (~1.5 ms on GQA-8; ~12 ms/step on MHA!). Cumulative weight reloads + decode-shared budget + O(C·S) KV re-reads compound into 2–3× TTFT inflation!',
                  status: 'fault',
                  state: {
                    'Effective Budget Split': 'Final slice → emits Token #1',
                    'Prior KV Re-Read / GPU (TP=4)': '5.0 GiB (~1.5 ms GQA-8 · ~12 ms MHA)',
                    'Cumulative KV Re-Reads / GPU': '~370 GiB (~0.11 s GQA-8 · ~0.9 s MHA)',
                    'Combined TTFT Slowdown': '2–3× slower (weights + budget + KV)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Chunked Prefill introduces a subtle, critical systems trade-off when tuning <code>max_num_batched_tokens</code> (the token budget <code>B_budget</code>):
              </p>
              <ul>
                <li><strong>Three coupled TTFT taxes at small budgets (e.g., 256–512 tokens):</strong> (1) <em>Decode-shared budget</em> — active Decode tokens subtract directly from <code>B_budget</code>, shrinking prefill tokens/step and multiplying total chunks <code>C</code>; (2) <em>Repeated weight reads &amp; lower GEMM MFU</em> — reloading 35 GB/GPU of BF16 weights <code>C</code> times (~10.4 ms/step) instead of once for a monolithic prefill; and (3) <em>The O(C·S) KV Re-Read Tax</em> — chunk <code>k</code> re-reads chunks <code>1..k−1</code> from HBM. On GQA-8 70B at 64K/512 chunks, pure KV re-read is ~0.11–0.13 s/GPU, while at 128K+, on MHA models (8× larger KV), or with tiny <code>B_chunk ≤ 128</code>, KV re-read bandwidth itself escalates to seconds!</li>
                <li><strong>Large budget (e.g., 2,048–4,096 tokens):</strong> Minimizes chunks <code>C</code>, weight reloads, and KV re-reads to speed up TTFT, but pushes step latency back up toward 80–150 ms, re-introducing Decode ITL jitter!</li>
              </ul>
              <Callout kind="invariant" title="Why Colocated GPUs Still Hit a Fundamental Wall">
                <p>
                  Even with perfect Chunked Prefill, a colocated GPU is forced to use a <em>single</em> parallelism strategy (e.g., TP=4) and a <em>single</em> hardware profile for both Prefill and Decode — and still suffers residual TTFT/TPOT coupling on long contexts. Breaking that coupling completely requires <strong>Disaggregated Prefill &amp; Decode Serving</strong> (Section 10.2.2)!
                </p>
              </Callout>
            </>
          ),
          terms: ['KV Re-Read Tax'],
        },
        {
          id: 'ml-7-2-1-vllm-v1-architecture',
          title: 'vLLM V1 Architecture (2025): Zero-Overhead Loop & Piecewise CUDA Graphs',
          subtitle:
            'How vLLM V1 (and SGLang) eliminate 2–4 ms Python CPU scheduling stalls and static CUDA Graph padding waste on fast FP8/FP4 GPUs',
          tag: 'Engine Runtime',
          fragments: 2,
          takeaway:
            'When FP8/FP4 decode steps drop to 5–15 ms, Python scheduling and kernel launches become the bottleneck — solved by async multiprocess EngineCore lookahead and Piecewise CUDA Graphs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <VllmV1ArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Multiprocess EngineCore &amp; Async Lookahead
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Running Python tokenization, HTTP JSON, and scheduler prep sequentially before each GPU launch stalls 5–15 ms FP8/FP4 steps by 20–40%. <strong>vLLM V1</strong> (and <strong>SGLang</strong>&apos;s zero-overhead scheduler) isolates <code className="mono">EngineCore</code> in a separate process with zero-copy ZMQ/SHM IPC, preparing batch <code className="mono">t+1</code> on CPU <em>while</em> the GPU executes step <code className="mono">t</code>, with unified chunked scheduling and default <strong>APC (Automatic Prefix Caching)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Piecewise CUDA Graphs (Zero Padding Waste)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Capturing one monolithic CUDA Graph forces static tensor shapes and padding up to <code className="mono">max_num_seqs</code>, breaking ragged chunked-prefill batches. <strong>Piecewise CUDA Graphs</strong> split the model at Attention boundaries: static graphs replay all linear GEMMs/RMSNorm/RoPE across bucketed token counts, while dynamic PagedAttention / FlashInfer runs eagerly between segments!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2024–2025, moving from FP16 on A100s to <strong>FP8/FP4 on H100/B200</strong> shrank per-step decode compute to <strong>5–15 ms</strong> — suddenly exposing CPU overhead! In vLLM v0, rebuilding Python metadata dicts, checking block tables, tokenizing inputs, and launching ~300 individual PyTorch kernels added <strong>2–5 ms of pure CPU bubble</strong> on every single decode token.
              </p>
              <Callout kind="production" title="What Changed Architecturally in vLLM V1">
                <p>
                  (1) <strong>Symmetric Unified Scheduler:</strong> Treats prefill chunks and decode tokens identically as a flat token budget — removing separate prefill/decode code paths; (2) <strong>Persistent Batch State:</strong> Diff-updates GPU input tensors instead of reconstructing them from scratch every step; (3) <strong>Piecewise CUDA Graphs + Padded Decode Graph Buckets:</strong> Captures graphs for discrete token counts (e.g., 1, 2, 4, 8, ..., 512) while keeping Attention eager; (4) <strong>Zero-Copy IPC &amp; NIXL Connector</strong> for disaggregated serving.
                </p>
              </Callout>
            </>
          ),
          terms: ['EngineCore Async Scheduling', 'Piecewise CUDA Graphs', 'Automatic Prefix Caching (APC)'],
        },
        {
          id: 'ml-7-2-1-goodput-vs-throughput',
          title: 'Goodput vs. Raw Tokens/Sec: The Only Metric That Pays the Bills',
          subtitle:
            'A server blasting 5,000 raw tok/s while missing 40% of TTFT/TPOT SLOs has worse usable capacity than a disciplined 3,600 tok/s server',
          tag: 'Production Metric',
          fragments: 2,
          takeaway:
            'Optimize LLM fleets for Goodput (requests/sec meeting BOTH TTFT and TPOT SLOs) — raw tokens/sec hides tail-latency collapses that trigger client timeouts and retries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Raw Throughput vs. SLO-Compliant Goodput (8× H100 Cluster · SLO: TTFT ≤ 500 ms, p99 TPOT ≤ 30 ms)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Naive Colocated (Raw Output tok/s)',
                    sublabel: 'Huge batch, Prefill-First — ignores 400 ms stalls',
                    value: 5000,
                    displayValue: '5,000 tok/s',
                    tone: 'warn',
                  },
                  {
                    label: 'Naive Colocated (Effective Goodput)',
                    sublabel: '42% of requests violate TPOT/TTFT SLOs → dropped!',
                    value: 2900,
                    displayValue: '2,900 good/s',
                    tone: 'danger',
                  },
                  {
                    label: 'Sarathi Chunked Prefill (Goodput)',
                    sublabel: 'Stall-free 512-tok chunks · ~93% SLO attainment',
                    value: 4150,
                    displayValue: '4,150 good/s',
                    tone: 'accent',
                  },
                  {
                    label: 'Disaggregated P/D Serving (Goodput)',
                    sublabel: 'Zero interference + tailored P/D parallelism · 99% SLO',
                    value: 6200,
                    displayValue: '6,200 good/s',
                    tone: 'ok',
                  },
                ]}
                footnote="Goodput counts ONLY requests/tokens satisfying BOTH TTFT ≤ SLO_TTFT and TPOT ≤ SLO_TPOT (Zhong et al., DistServe OSDI 2024)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      How Raw tok/s Tricks Benchmarkers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      You can always inflate raw <code className="mono">tokens/sec</code> by letting the batch grow to <code className="mono">B = 512</code> — pushing Decode TPOT to 120 ms (unusable for interactive chat/IDE autocomplete) and queuing new requests for 8 seconds!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Formal Goodput Definition (DistServe, OSDI 2024)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Goodput</strong> = maximum request arrival rate (QPS or tokens/s/GPU) at which at least <code className="mono">90–99%</code> of requests satisfy <strong>both</strong> <code className="mono">TTFT ≤ SLO_TTFT</code> AND <code className="mono">TPOT ≤ SLO_TPOT</code> — directly setting your true <strong>$/million-tokens</strong> hardware cost!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In offline batch evaluation (e.g., synthetic dataset generation or nightly document classification), raw <code>tokens/sec/GPU</code> is the right metric. In <strong>interactive production serving</strong> (chatbots, coding copilots, real-time voice agents, multi-step tool-calling agents), raw throughput is a vanity metric.
              </p>
              <Callout kind="production" title="Retry Storms from Missed SLOs">
                <p>
                  When a colocated server prioritizes raw throughput and lets p99 TTFT or ITL exceed upstream gateway timeouts, clients automatically retry the exact same 8K-token prompt — creating a self-amplifying <strong>retry storm</strong> that collapses effective Goodput toward zero! Always autoscale and benchmark on <strong>SLO-compliant Goodput per GPU</strong>.
                </p>
              </Callout>
            </>
          ),
          terms: ['Goodput'],
        },
        {
          id: 'ml-7-2-1-check',
          title: 'Diagnostic Check: Chunked Prefill on 64K-Token RAG Prompts',
          subtitle: 'Diagnose why small chunk budgets degrade TTFT on ultra-long contexts',
          tag: 'Retrieval Check',
          takeaway:
            'Small chunk sizes bound Decode TPOT smoothly, but force repeated HBM re-reads of the growing prefix KV-cache across C = S/B_chunk iterations on 64K+ prompts.',
          visual: (
            <CheckQuestion
              scenario="A colocated vLLM server runs Llama-3 70B (BF16, TP=4) with Chunked Prefill enabled (max_num_batched_tokens = 512) alongside 128 active Decode users (TPOT SLO = 30 ms). Product launches a 64K-token RAG feature, and p95 TTFT degrades 2.8× slower than isolated monolithic Prefill FLOP math predicts."
              prompt="What is the primary systems root cause of this unexpected 2.8× TTFT slowdown?"
              options={[
                {
                  id: 'a',
                  label: 'Active decodes shrink the prefill budget per step, forcing 160+ weight reloads, lower MFU, and O(C·S) KV re-reads',
                  detail: '128 active decodes leave ≤384 tokens/step for prefill, compounding repeated weight streaming, small-M GEMMs, and prefix KV re-reads.',
                },
                {
                  id: 'b',
                  label: 'Chunked Prefill breaks causal attention math and must recompute all MLP projections from scratch per chunk',
                  detail: 'MLP projections are strictly token-wise and execute only once per prompt token.',
                },
                {
                  id: 'c',
                  label: 'PagedAttention disables Copy-on-Write sharing and forces contiguous HBM copies whenever budget < 1,024',
                  detail: 'CoW and Chunked Prefill are orthogonal mechanisms and never trigger contiguous copies.',
                },
                {
                  id: 'd',
                  label: 'H100 Tensor Cores cannot execute BF16 GEMMs smaller than 2,048 rows without falling back to FP32 CUDA cores',
                  detail: '512 tokens already exceeds H100’s 295 FLOPs/byte BF16 Roofline ridge point.',
                },
              ]}
              correctId="a"
              explanation="Each chunk computes its own QKV/MLP projections only once. However, with 128 active decode users consuming 128 tokens out of the 512-token budget, the 64K prompt only gets ≤384 tokens per step (C ≈ 171 chunks!). That forces 171× repeated HBM model weight streams (~10.4 ms/step at TP=4), lower GEMM MFU than a monolithic 64K pass, AND O(C·S) HBM re-reads of the growing prefix KV-cache (~0.15 s/GPU on GQA-8, or >1 s at 128K+/MHA). Disaggregating Prefill onto dedicated GPUs eliminates both decode budget contention and chunked weight/KV re-reads!"
            />
          ),
          notes: (
            <>
              <p>
                Trace the budget math first: with <code>max_num_batched_tokens = 512</code> and 128 active Decode users each consuming 1 token slot per step, the incoming 64K RAG prompt only receives <code>512 − 128 = 384</code> prefill tokens per step — slicing it into <code>⌈65,536 / 384⌉ = 171</code> sequential chunks! Because QKV and MLP projections are strictly token-wise, they are still computed only once per token (ruling out Option B), CoW remains orthogonal (Option C), and 512 tokens already clears H100&apos;s BF16 ridge point (Option D).
              </p>
              <p>
                The real 2.8× TTFT penalty comes from <strong>repeated state reads</strong>: every single chunk must re-stream all model weights from HBM (~10.4 ms/step at TP=4) <em>and</em> re-read the growing prefix KV-cache across <code>O(C · S)</code> total HBM traffic, while executing smaller-M GEMMs with lower MFU than one monolithic 64K pass. That cleanly motivates Section 10.2.2: <strong>physical Prefill/Decode disaggregation</strong> eliminates both decode budget contention and the chunked KV re-read tax!
              </p>
            </>
          ),
        },
      ],
    },

    /* =========================================================================
       SECTION 7.2.2 — STATE OF THE ART (5 SLIDES)
       ========================================================================= */
    {
      id: '7-2-2-disaggregated-prefill-decode-serving',
      number: '10.2.2',
      title: 'Disaggregated Prefill & Decode Serving (2024–2026 Industry Standard)',
      depth: 'sota',
      summary:
        'Covers the 2024–2026 production standard (DistServe, Splitwise, Mooncake, NVIDIA Dynamo, SGLang/vLLM Disaggregated): physically isolating compute-tuned Prefill pools from bandwidth-tuned Decode pools, layer-by-layer async RDMA KV transfer, exact transfer bandwidth math, and elastic P:D autoscaling.',
      prerequisites: [
        'Prefill–Decode Interference & Goodput (Section 10.2.1)',
        'KV-cache memory formula & GQA (ML Ch 4)',
        'Tensor Parallelism, Expert Parallelism & DeepSeek MLA (ML Ch 7 & 9)',
      ],
      terms: [
        'Disaggregated Serving',
        'DistServe',
        'Splitwise',
        'Mooncake',
        'GPUDirect RDMA',
        'InfiniBand / RoCEv2',
        'NIXL / Mooncake Transfer Engine',
        'Elastic P:D Ratio Autoscaling',
      ],
      slides: [
        {
          id: 'ml-7-2-2-disaggregated-architecture',
          title: 'Disaggregated Prefill & Decode Serving (2024–2026 Standard)',
          subtitle:
            'DistServe (OSDI 2024), Splitwise (ISCA 2024), Mooncake (FAST 2025), and NVIDIA Dynamo / SGLang / vLLM physically decouple P and D onto separate GPU pools',
          tag: 'Frontier Architecture',
          fragments: 2,
          takeaway:
            'Disaggregation gives Prefill and Decode completely separate GPU pools, parallelism layouts, and batching policies — eliminating interference and unlocking up to 2–4× higher Goodput per GPU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DisaggregatedArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Separate Parallelism Matters So Much
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.8rem', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                      <li><strong>Prefill Pool:</strong> Compute-saturated at batch 1–4! Uses <strong>lower TP</strong>, <strong>Context Parallelism</strong>, or <strong>DeepSeek/Native Sparse Attention (DSA/NSA)</strong> for 128K–1M+ prompts.</li>
                      <li><strong>Decode Pool:</strong> HBM-BW starved! Uses <strong>huge batches (B=128–512)</strong>, <strong>FP8/NVFP4 weights</strong>, and <strong>EP=72 on NVL72</strong> or <strong>wide EP=320</strong> for MoE (Ch 9)!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Heterogeneous GPUs (Splitwise) &amp; Multimodal VLM EPD
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Operators mix <strong>H100/B200</strong> (Prefill) with high-HBM <strong>H200</strong> (Decode). For <strong>Multimodal VLMs</strong>, <strong>Encode–Prefill–Decode (EPD)</strong> disaggregation adds an <strong>Encode (E)</strong> pool for ViT/image patches so video frames never stall LLM text Decode.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ padding: '0.45rem 0.75rem' }}>
                <span style={{ fontSize: '0.78rem' }}>
                  <strong>Cross-Module Links:</strong> GPU partitioning &amp; scheduling (MIG vs. MPS vs. Kubernetes DRA) → <strong>OS Ch 10</strong> (<code className="mono">os/10</code>) · Lossless InfiniBand / RoCEv2 GPUDirect RDMA fabric → <strong>Net Ch 7</strong> (<code className="mono">net/07</code>).
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2024–2025, three landmark systems papers independently proved that colocating Prefill and Decode on the same GPU is fundamentally suboptimal at cluster scale:
              </p>
              <ul>
                <li><strong>DistServe</strong> (Zhong et al., USENIX OSDI 2024): Showed that independent P/D parallelism + zero interference boosts Goodput per GPU by <strong>up to 4.48×</strong> (or sustains <strong>10.2× tighter SLOs</strong>) compared to colocated engines.</li>
                <li><strong>Splitwise</strong> (Patel et al., ACM/IEEE ISCA 2024): Demonstrated phase splitting across heterogeneous GPU SKUs (compute-heavy vs. memory-heavy GPUs) over InfiniBand/NVLink, cutting fleet power and cost significantly.</li>
                <li><strong>Mooncake</strong> (Qin et al., USENIX FAST 2025 — Kimi / Moonshot AI production system): Extended disaggregation into a <strong>KVCache-centric architecture</strong> backed by a cluster-wide pool of underutilized CPU DRAM and NVMe SSDs storing reusable KV-caches, achieving <strong>525% higher throughput</strong> in simulated long-context scenarios and serving 100B+ tokens/day in production.</li>
              </ul>
              <Callout kind="production" title="2025–2026 Adoption: NIXL, Mooncake TE & DP+EP MoE Disaggregation">
                <p>
                  Disaggregated serving is first-class across <strong>NVIDIA Dynamo</strong> (via <strong>NIXL</strong> — NVIDIA Inference Xfer Library), <strong>SGLang Disaggregated</strong> (via <strong>Mooncake Transfer Engine (TE)</strong> or NIXL), <strong>vLLM Disaggregated</strong>, and DeepSeek&apos;s V3/R1 serving stack (<strong>DP+EP Prefill</strong> with <strong>EP320 Decode</strong>, or <strong>EP=72 inside Blackwell GB200 NVL72</strong> racks). Why <strong>DP+EP</strong> instead of TP for MoE? Replicating Attention via <strong>Data Parallelism (DP)</strong> keeps each node&apos;s Attention KV local with zero cross-node Attention AllReduce, while <strong>Expert Parallelism (EP)</strong> shards sparse MoE FFNs across 32–320 GPUs — raising tokens-per-expert batch size during Prefill and multiplying aggregate HBM bandwidth during Decode! For 1M+ contexts, hardware-aligned sparse block attention such as <strong>Native Sparse Attention (NSA, Yuan et al., ACL 2025)</strong> and <strong>DeepSeek Sparse Attention (DSA)</strong> skips irrelevant KV blocks during both prefill and decode without sacrificing recall.
                </p>
              </Callout>
            </>
          ),
          terms: ['Disaggregated Serving', 'DistServe', 'Splitwise', 'Mooncake'],
          references: [
            {
              label: 'DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving',
              authors: 'Yinmin Zhong, Shengyu Liu, Junda Chen, Jianbo Hu, Yibo Zhu, Xuanzhe Liu, Xin Jin, Hao Zhang',
              venue: 'USENIX OSDI',
              year: 2024,
            },
            {
              label: 'Splitwise: Efficient Generative LLM Inference Using Phase Splitting',
              authors: 'Pratyush Patel, Esha Choukse, Chaojie Zhang, Aashaka Shah, Íñigo Goiri, Saeed Maleki, Ricardo Bianchini',
              venue: 'ACM/IEEE ISCA',
              year: 2024,
            },
            {
              label: 'Mooncake: Trading More Storage for Less Computation — A KVCache-centric Architecture for Serving LLM Chatbot',
              authors: 'Ruoyu Qin, Zheming Li, Weiran He, Mingxing Zhang, Yongwei Wu, Weimin Zheng, Xinran Xu',
              venue: 'USENIX FAST',
              year: 2025,
            },
          ],
        },
        {
          id: 'ml-7-2-2-kv-transfer-pipeline',
          title: 'Async Layer-by-Layer KV Transfer over NVLink & RDMA',
          subtitle:
            'How GPUDirect RDMA (NIXL / Mooncake Transfer Engine) streams KV-cache blocks out of Prefill HBM while later layers are still computing',
          tag: 'Wire Protocol',
          takeaway:
            'Pipelining layer l KV-cache transfers asynchronously over GPUDirect RDMA while Prefill computes layer l+1 hides nearly 100% of network transfer time behind Prefill compute!',
          visual: (
            <SequenceDiagram
              title="Zero-Copy Layer-by-Layer Disaggregated Request Lifecycle"
              actors={[
                { id: 'router', label: 'Smart Router', sublabel: 'Ingress / LB' },
                { id: 'prefill', label: 'Prefill Node', sublabel: 'Compute GPU' },
                { id: 'rdma', label: 'RDMA NIC', sublabel: '400G IB / RoCEv2' },
                { id: 'decode', label: 'Decode Node', sublabel: 'HBM BW GPU' },
              ]}
              steps={[
                {
                  from: 'router',
                  to: 'decode',
                  label: 'Reserve Paged KV Blocks (Metadata Only)',
                  cost: '~0.1 ms',
                  detail:
                    'Before Prefill finishes, the Decode node allocates physical PagedAttention block addresses in its HBM and returns remote RDMA memory registration keys (rkeys — hardware authorization tokens granting the remote NIC direct write access to those registered GPU HBM buffers).',
                },
                {
                  from: 'router',
                  to: 'prefill',
                  label: 'Dispatch Prompt (4,096 tokens)',
                  cost: '~0.2 ms',
                  detail:
                    'Router sends the tokenized prompt to an available Prefill worker (preferring nodes/caches that already hold the prompt prefix).',
                },
                {
                  from: 'prefill',
                  to: 'prefill',
                  label: 'Compute Layer 0 Prefill GEMM → K₀, V₀',
                  cost: '~2.3 ms',
                  detail:
                    'Prefill GPU saturates Tensor Cores computing Layer 0 attention & MLP, materializing K₀ and V₀ blocks in local HBM.',
                },
                {
                  from: 'prefill',
                  to: 'rdma',
                  label: 'Async RDMA Write (Layer 0 KV) while Computing Layer 1!',
                  cost: '~0.03 ms/layer',
                  detail:
                    'GPUDirect RDMA (via NIXL or Mooncake Transfer Engine) reads K₀, V₀ directly from Prefill GPU HBM — bypassing CPU & OS kernel completely — while Tensor Cores simultaneously compute Layer 1!',
                },
                {
                  from: 'rdma',
                  to: 'decode',
                  label: 'Direct HBM Placement into Reserved Decode Blocks',
                  cost: 'Overlapped!',
                  detail:
                    'NIC writes incoming KV blocks straight into the pre-allocated non-contiguous PagedAttention blocks inside Decode GPU HBM (zero extra copy!).',
                },
                {
                  from: 'prefill',
                  to: 'decode',
                  label: 'Layer L−1 Done + Token #1 → Handoff Complete',
                  cost: '0.03 ms tail',
                  kind: 'return',
                  detail:
                    'When the final Transformer layer finishes, layers 0..L−2 are ALREADY sitting in Decode HBM! Decode waits only ~0.03 ms for the last layer, streams Token #1 to the user, and seamlessly begins flat 18 ms Decode.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>RDMA (Remote Direct Memory Access)</strong> over <strong>InfiniBand</strong> or <strong>RoCEv2</strong> (RDMA over Converged Ethernet) allows a network interface card (NIC) on Server A to write bytes directly into the memory of Server B without waking up either machine&apos;s CPU or copying through OS TCP/IP sockets. With <strong>GPUDirect RDMA</strong>, the NIC reads directly out of Prefill GPU HBM and lands bytes straight into Decode GPU HBM!
              </p>
              <p>
                Modern serving engines use specialized transfer libraries — such as NVIDIA&apos;s <strong>NIXL (NVIDIA Inference Xfer Library)</strong> in Dynamo and Moonshot AI&apos;s <strong>Mooncake Transfer Engine</strong> — that understand non-contiguous <strong>PagedAttention block layouts</strong> natively using RDMA <strong>scatter-gather lists (SGLs)</strong>: arrays of non-contiguous <code>(gpu_addr, length, local_key)</code> descriptors that let a single NIC transfer gather scattered physical blocks without copying them into a temporary contiguous buffer. When Prefill and Decode use <strong>asymmetric parallelism</strong> (e.g., <code>TP=2</code> Prefill → <code>TP=4</code> or <code>DP+EP</code> Decode), NIXL maps each KV head slice directly to the target Decode rank&apos;s corresponding head partition!
              </p>
              <Callout kind="invariant" title="Layer-Wise Pipelining Hides Transfer Latency">
                <p>
                  Because Transformer layers execute sequentially (<code>Layer 0 → Layer 1 → ... → Layer 79</code>), once Layer 0 finishes computing, its <code>K₀, V₀</code> tensors are 100% immutable! Launching an asynchronous RDMA Write on a separate CUDA/RDMA stream overlaps <code>79/80</code> of total KV transfer behind Prefill compute — leaving only a single-layer tail (~0.03 ms) exposed on the critical TTFT path!
                </p>
              </Callout>
            </>
          ),
          terms: ['GPUDirect RDMA', 'InfiniBand / RoCEv2', 'NIXL / Mooncake Transfer Engine'],
        },
        {
          id: 'ml-7-2-2-kv-bandwidth-derivation',
          title: 'KV Transfer Bandwidth Math: Why Disaggregation Works',
          subtitle:
            'Deriving exact transfer latency from Ch 4’s KV-cache formula and modern 400 Gbps RDMA fabrics',
          tag: 'Derivation',
          takeaway:
            'Shipping 128 MB of GQA KV-cache over a 400 Gbps (50 GB/s) RDMA NIC takes just ~2.56 ms — less than 1.5% of a 200 ms Prefill and completely hidden by layer-wise pipelining.',
          visual: (
            <Derivation
              title="Disaggregated KV-Cache Transfer Latency Derivation"
              steps={[
                {
                  label: 'Recall Ch 4 KV-Cache Size Formula (Per Sequence)',
                  tex: '\\text{KV}_{\\text{bytes}} = 2 \\cdot L \\cdot n_{\\text{kv}} \\cdot d_h \\cdot S \\cdot b_{\\text{dtype}}',
                  note: 'Example A (Llama-3 8B GQA, BF16): L=32, n_kv=8, d_h=128, b=2 B → 131,072 B/tok (128 KB/tok). At S=1,024 tok: 128 MB! (Or 4,096 tok on 70B FP8 with TP=4 → 160 MB per GPU/NIC shard!)',
                },
                {
                  label: 'Convert Network Link Speed (400 Gbps InfiniBand / RoCEv2) to GB/s',
                  tex: '\\text{BW}_{\\text{NIC}} = \\frac{400\\text{ Gbps}}{8\\text{ bits/byte}} = 50\\text{ GB/s} \\quad (\\approx 45\\text{ GB/s effective payload})',
                  note: 'Every modern 8× H100/B200 AI node has 8 dedicated 400 Gbps (or 800 Gbps on Blackwell) RDMA NICs — one rail-aligned NIC per GPU!',
                },
                {
                  label: 'Compute Wire Time for a 128 MB Per-NIC KV-Cache Shard',
                  tex: 'T_{\\text{transfer}} = \\frac{128\\text{ MB}}{50\\text{ GB/s}} = \\mathbf{2.56\\text{ ms}} \\quad (\\approx 2.84\\text{ ms @ 45 GB/s})',
                  note: 'Even for a full Llama-3 70B BF16 4,096-token prompt (1.28 GB total) sharded across 8 rail-aligned GPUs/NICs (400 GB/s aggregate): 1.28 GB / 400 GB/s = 3.2 ms!',
                },
                {
                  label: 'Bonus Synergy with Ch 9 DeepSeek MLA (90%+ KV Compression)',
                  tex: '\\text{61-layer DeepSeek-V3 MLA (BF16: } 61 \\times 576 \\times 2\\text{ B} = 70.3\\text{ KB/tok)} \\times 4{,}096 = 288\\text{ MB} \\implies \\frac{288\\text{ MB}}{50\\text{ GB/s}} = \\mathbf{5.8\\text{ ms}}',
                  note: '61 layers × 576 latent+RoPE dims (Ch 9) × 2 B BF16 = 70.3 KB/tok (35.1 KB/tok in FP8!). Combined with Ch 6 FP8 KV-cache, cross-node RDMA disaggregation becomes virtually free!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why Disaggregated Serving was <em>impractical</em> in 2021 on MHA GPT-3 over 10 Gbps Ethernet, yet became the <strong>gold standard in 2024–2026</strong>: three breakthroughs from earlier chapters converged simultaneously!
              </p>
              <ol>
                <li><strong>GQA (Ch 4) &amp; DeepSeek MLA (Ch 9)</strong> shrank KV-cache size per token by <strong>8× to 14×</strong> compared to classic Multi-Head Attention.</li>
                <li><strong>FP8 KV-Cache Quantization (Ch 6)</strong> cut KV transfer bytes in half again (2 B → 1 B) with negligible accuracy loss.</li>
                <li><strong>400 Gbps / 800 Gbps Rail-Optimized RDMA Fabrics</strong> (1 dedicated NIC per GPU, 400–800 GB/s per 8-GPU node) turned gigabyte KV transfers into single-digit milliseconds!</li>
              </ol>
              <Callout kind="pitfall" title="When Disaggregation Does NOT Pay Off">
                <p>
                  If your cluster lacks high-speed RDMA / NVLink (e.g., older cloud instances limited to 25 Gbps TCP Ethernet = ~3 GB/s), shipping a 1.28 GB KV-cache takes <strong>426 ms</strong> — wiping out the latency benefit! On slow-network or single-node deployments, stay with colocated <strong>Sarathi Chunked Prefill</strong>.
                </p>
              </Callout>
            </>
          ),
        },
        {
          id: 'ml-7-2-2-elastic-pd-autoscaling',
          title: 'Elastic P:D Ratio Autoscaling & KVCache-Centric Clusters',
          subtitle:
            'Traffic shapes shift dramatically across workloads and hours of the day — static P:D splits waste GPUs unless nodes switch roles elastically',
          tag: 'Fleet Operations',
          fragments: 2,
          takeaway:
            'Optimal Prefill-to-Decode ratios swing from 3P:1D (RAG long-input) to 1P:4D (Reasoning long-output) — modern disaggregated fleets autoscale P:D ratios live while pooling prefix KV-caches in cluster DRAM/SSD.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ElasticPdRatioSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.66rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      How Live Role Switching Works (Zero Cold Start!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Both Prefill and Decode nodes hold the <strong>exact same model weights</strong> in HBM! Switching a Prefill node → Decode node does <em>not</em> reload weights from disk: drain active prefills (~200 ms), register its KV pool with the Decode scheduler, and start serving decode batches in <strong>&lt;1 second</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.66rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      First-Principles P:D Ratio Formula &amp; Mooncake Store
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Match stage GPU-seconds/req:{' '}
                      <code className="mono">N_P / N_D = (S_in / TPS_P) / (S_out / TPS_D)</code> (plus Decode KV residency{' '}
                      <code className="mono">N_D ≥ λ·W·S_tot/KV_cap</code>). RAG flips <code className="mono">3P:1D</code>; CoT flips <code className="mono">1P:4D</code>; <strong>Mooncake</strong> pools cluster DRAM/SSD KV to skip Prefill on cache hits.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A single AI platform often serves completely different traffic mixes over 24 hours: daytime enterprise RAG/document-ingestion bursts (16K input / 200 output → Prefill-bottlenecked) followed by evening coding agents and chain-of-thought reasoning traffic (1K input / 8K output → Decode-bottlenecked).
              </p>
              <p>
                If you hard-code a fixed <code>1P : 1D</code> split, one pool saturates and violates SLOs while the other pool sits 70% idle. Production control planes (NVIDIA Dynamo Planner, SGLang Router, Mooncake Conductor) monitor real-time <strong>Prefill queue TTFT</strong> vs. <strong>Decode KV-pool utilization &amp; TPOT</strong>, dynamically adjusting the <code>P : D</code> ratio by draining and flipping roles across nodes (or switching a hybrid fallback node between P and D).
              </p>
              <Callout kind="research" title="Backpressure & Mooncake Early Rejection Under Saturation">
                <p>
                  What happens if Decode KV pools saturate mid-flight? Before Prefill computes a prompt, it requests KV reservation <code>rkeys</code> from Decode. If Decode KV occupancy exceeds its safety threshold (e.g., 90%), Decode denies reservations (applying <strong>backpressure</strong>), and <strong>Mooncake</strong> (USENIX FAST 2025 Best Paper) applies <strong>prediction-based early rejection</strong> — shedding bursty requests before wasting Prefill compute on unplaceable KV-caches!
                </p>
              </Callout>
            </>
          ),
          terms: ['Elastic P:D Ratio Autoscaling'],
          references: [
            {
              label: 'Mooncake: Trading More Storage for Less Computation — A KVCache-centric Architecture for Serving LLM Chatbot',
              authors: 'Ruoyu Qin, Zheming Li, Weiran He, Mingxing Zhang, Yongwei Wu, Weimin Zheng, Xinran Xu',
              venue: 'USENIX FAST',
              year: 2025,
            },
          ],
        },
        {
          id: 'ml-7-2-2-reference-engine-matrix',
          title: 'Reference Mode Architecture & 2025–2026 Engine Decision Matrix',
          subtitle:
            'Choosing cleanly between Static, Continuous, Paged, Chunked Prefill, and Disaggregated P/D — and across vLLM V1, SGLang, TRT-LLM, and Dynamo',
          tag: 'Decision Matrix',
          takeaway:
            'Use Colocated Chunked Prefill + PagedAttention (vLLM V1 / SGLang) inside a single node or slow TCP networks; graduate to Disaggregated P/D over RDMA when long prompts and strict p99 TPOT collide at cluster scale.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.62rem 0.78rem', overflowX: 'auto' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.38rem' }}>
                  Serving Mode Reference Matrix (Evolution Across Chapter 10)
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem', lineHeight: 1.4 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.32rem 0.4rem' }}>Architecture Mode</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>p99 TTFT</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>p99 TPOT Jitter</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>KV HBM Waste</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>Interconnect / Parallelism</th>
                    </tr>
                  </thead>
                  <tbody className="mono" style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.32rem 0.4rem', fontWeight: 700, color: 'var(--danger)' }}>Static Batching</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Severe (HoL)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>High (bubbles)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>60–80%</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Single node · Coupled</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.32rem 0.4rem', fontWeight: 700, color: 'var(--warn)' }}>Orca Continuous</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Better (no HoL)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>High (P stalls)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>60–80%</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Single node · Coupled</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.32rem 0.4rem', fontWeight: 700, color: 'var(--accent)' }}>vLLM Paged (v0)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Moderate</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>High (P stalls)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>&lt;4%</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>NVLink/PCIe · Coupled TP</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.32rem 0.4rem', fontWeight: 700, color: 'var(--purple)' }}>Sarathi Chunked (V1)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Good (&lt;64K)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Bounded (~30 ms)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>&lt;4% (+APC)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Single/multi-GPU · Coupled TP</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.32rem 0.4rem', fontWeight: 700, color: 'var(--ok)' }}>Disaggregated P/D + Mooncake</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Optimal</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>Flat (zero P stalls)</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>&lt;4% + DRAM/SSD</td>
                      <td style={{ padding: '0.32rem 0.4rem' }}>400G+ RDMA · Independent P/D!</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    vLLM V1 vs. SGLang
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>vLLM V1:</strong> Broadest model coverage, async <code className="mono">EngineCore</code>, Piecewise CUDA Graphs, default APC, NIXL P/D.{' '}
                    <strong>SGLang:</strong> RadixAttention tree-KV reuse (Ch 11), ultra-low CPU overhead, strong structured JSON FSM &amp; DP+EP DeepSeek MoE support.
                  </p>
                </div>
                <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    TensorRT-LLM vs. NVIDIA Dynamo
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>TRT-LLM:</strong> Ahead-of-time C++/CUTLASS fused FP8/FP4 kernels for peak per-GPU efficiency.{' '}
                    <strong>NVIDIA Dynamo:</strong> Multi-node control plane orchestrating vLLM/TRT-LLM/SGLang workers with NIXL RDMA KV transfer and elastic P:D Planner.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the top table from top to bottom as the exact five-step evolution of Chapter 10: <strong>Static Batching</strong> suffers Head-of-Line stalls, bubble jitter, and 60–80% KV waste; <strong>Orca Continuous</strong> removes HoL stalls but keeps the KV waste and Prefill-induced Decode stalls; <strong>vLLM Paged (v0)</strong> crushes KV waste below 4% without solving Prefill stalls; <strong>Sarathi Chunked (V1)</strong> bounds TPOT jitter inside a single coupled TP pool; and <strong>Disaggregated P/D + Mooncake</strong> decouples TTFT, TPOT, and parallelism independently across 400G+ RDMA.
              </p>
              <p>
                Do not over-engineer: if your workload fits on 1–8 GPUs inside one node without 64K+ prompts or strict heterogeneous P/D SLOs, <strong>vLLM V1</strong> (broadest model coverage + async <code>EngineCore</code> + Piecewise CUDA Graphs + APC) or <strong>SGLang</strong> (RadixAttention prefix reuse + minimal CPU overhead + strong MoE DP+EP) captures 90%+ of optimal Goodput with zero RDMA orchestration. Choose <strong>TRT-LLM</strong> for maximum single-GPU fused FP8/FP4 kernel efficiency, and graduate to <strong>NVIDIA Dynamo</strong> (or Mooncake / SGLang-P/D) when long RAG prompts collide with strict 20–30 ms p99 TPOT SLOs at cluster scale.
              </p>
            </>
          ),
        },
        {
          id: 'ml-7-2-2-production-vllm-ops',
          title: 'Production vLLM Ops: Flags, Capacity Sizing, K8s Traps & Alerts',
          subtitle:
            'Concrete vllm serve tuning knobs, the CUDA Graph OOM trap, /dev/shm & probe pitfalls, and the 4 alerts every on-call engineer needs',
          tag: 'Production Runbook',
          fragments: 2,
          takeaway:
            'Reserve 8–12% HBM headroom under --gpu-memory-utilization for CUDA Graphs and peak activations, configure /dev/shm + startupProbe on Kubernetes, and alert on preemptions and KV saturation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core <code className="mono">vllm serve</code> Production Flags
                    </div>
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        fontSize: '0.71rem',
                        lineHeight: 1.45,
                        color: 'var(--text)',
                        background: 'var(--bg-subtle)',
                        padding: '0.45rem 0.55rem',
                        borderRadius: '6px',
                        overflowX: 'auto',
                      }}
                    >{`vllm serve meta-llama/Llama-3.3-70B-Instruct \\
  --tensor-parallel-size 4 --quantization fp8 \\
  --gpu-memory-utilization 0.90 \\
  --enable-chunked-prefill \\
  --max-num-batched-tokens 2048 \\
  --max-num-seqs 256 \\
  --kv-transfer-config '{"kv_connector":"NixlConnector","kv_role":"kv_both"}'`}</pre>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      <strong>Capacity Worksheet (4× H100 80 GiB, 70B FP8):</strong>{' '}
                      <code className="mono">M_avail = 80×0.90 = 72 GiB/GPU</code> − <code className="mono">17.5 GiB</code> weights − <code className="mono">~6 GiB</code> activations/graphs = <code className="mono">48.5 GiB</code> KV/GPU (<code className="mono">194 GiB</code> total ÷ <code className="mono">160 KiB/tok</code> FP8 ≈ <strong>1.27M concurrent KV tokens</strong>, or ~310 reqs @ 4K avg).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Three Classic Production Outages (OOM &amp; K8s Traps)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.0rem', fontSize: '0.76rem', lineHeight: 1.44, color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>CUDA Graph Activation OOM Trap:</strong> Setting <code className="mono">--gpu-memory-utilization 0.96</code> locks almost all HBM into the KV pool at boot, leaving &lt;3 GiB for peak prefill activations + CUDA Graph capture → instant CUDA OOM under burst load! Keep <code className="mono">0.88–0.92</code>.
                      </li>
                      <li>
                        <strong>K8s <code className="mono">/dev/shm</code> (64 MiB default) Crash:</strong> NCCL Tensor Parallel &amp; ZMQ/SHM IPC die with <code className="mono">Bus error</code> unless you mount <code className="mono">emptyDir: medium: Memory, sizeLimit: 16Gi</code>.
                      </li>
                      <li>
                        <strong><code className="mono">readinessProbe</code> Boot Kill Loop:</strong> Downloading 70 GB weights + compiling CUDA Graphs takes 2–5 min; use a generous <code className="mono">startupProbe</code> before <code className="mono">readinessProbe</code> on <code className="mono">/health</code>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.28rem' }}>
                  4 Mandatory Prometheus Alerts for LLM Serving On-Call
                </div>
                <div className="lab-grid-4" style={{ gap: '0.45rem', fontSize: '0.73rem' }}>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.38rem 0.5rem', borderRadius: '5px' }}>
                    <div className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>vllm:num_preemptions_total</div>
                    <div style={{ color: 'var(--text-muted)' }}>Rate &gt; 0 → KV thrashing; lower max-num-seqs or scale out</div>
                  </div>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.38rem 0.5rem', borderRadius: '5px' }}>
                    <div className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>vllm:gpu_cache_usage_perc</div>
                    <div style={{ color: 'var(--text-muted)' }}>&gt; 0.85 sustained → imminent preemption cliff</div>
                  </div>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.38rem 0.5rem', borderRadius: '5px' }}>
                    <div className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>vllm:num_requests_waiting</div>
                    <div style={{ color: 'var(--text-muted)' }}>Rising backlog → TTFT SLO breach; trigger HPA</div>
                  </div>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.38rem 0.5rem', borderRadius: '5px' }}>
                    <div className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>vllm:time_per_output_token_seconds</div>
                    <div style={{ color: 'var(--text-muted)' }}>p99 &gt; SLO → tune max-num-batched-tokens down</div>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk the Capacity Worksheet step-by-step (4× H100 80 GiB, Llama-3.3 70B FP8):</strong> Multiply per-GPU HBM by <code>--gpu-memory-utilization 0.90</code> to reserve <code>72 GiB/GPU</code> for vLLM (keeping 8 GiB headroom). Subtract one TP=4 weight shard (<code>~70 GB ÷ 4 = 17.5 GiB/GPU</code>) and peak prefill activations plus CUDA Graph buffers (<code>~6 GiB/GPU</code>). That leaves <code>48.5 GiB/GPU</code> — or <code>194 GiB</code> across the 4-GPU node — for PagedAttention blocks. Dividing by Llama-3 70B&apos;s FP8 KV footprint (<code>160 KiB/tok</code>) yields <strong>~1.27M concurrent KV tokens</strong>, roughly 310 concurrent 4K-token requests before hitting preemption.
              </p>
              <p>
                <strong>Walk the 3 classic K8s/OOM outages:</strong> (1) Setting <code>--gpu-memory-utilization 0.96</code> locks almost every free byte into the KV pool at boot, leaving &lt;3 GiB for peak prefill activations and CUDA Graph capture so traffic bursts trigger instant CUDA OOMs — always hold <code>0.88–0.92</code>. (2) Kubernetes defaults <code>/dev/shm</code> to 64 MiB, which crashes NCCL Tensor Parallel and ZMQ/SHM IPC with <code>Bus error</code>; mount a <code>16Gi</code> memory-backed <code>emptyDir</code>. (3) Downloading 70 GB of weights plus capturing CUDA Graphs takes 2–5 minutes, so wrap <code>/health</code> in a generous <code>startupProbe</code> before <code>readinessProbe</code> kicks in or kubelet will kill-loop every pod at boot.
              </p>
              <p>
                Finally, notice how the four Prometheus metrics map directly to every mechanism in this chapter: <code>gpu_cache_usage_perc</code> + <code>num_preemptions_total</code> track PagedAttention HBM pool pressure (Sec 10.1.2), <code>num_requests_waiting</code> tracks Little&apos;s Law / M/G/1 queue buildup (Sec 10.1.1), and <code>time_per_output_token_seconds</code> tracks Prefill–Decode interference and chunk budget tuning (Sec 10.2.1).
              </p>
            </>
          ),
        },
        {
          id: 'ml-7-2-2-interactive-scheduler-lab',
          title: 'Interactive Lab: Colocated vs. Chunked vs. Disaggregated Scheduler',
          subtitle:
            'Simulate an 8K-token prompt hitting active Decode users under Naive Colocated, Sarathi Chunked Prefill, and Disaggregated P→RDMA→D',
          tag: 'Interactive Lab',
          takeaway:
            'Observe directly how Chunked Prefill bounds p99 TPOT inside a single pool while Disaggregated P/D over RDMA holds a completely flat 18 ms Decode trace with 99% SLO Goodput.',
          visual: <PagedAttentionSchedulerLab allowedTabs={['scheduler']} defaultTab="scheduler" />,
          notes: (
            <>
              <p>
                <strong>Guided Experiment (3 checkpoints):</strong> First, keep <em>Naive Colocated</em> selected and test prompt lengths of <code>2,048</code>, <code>4,096</code>, and <code>8,192</code> tokens — watch active Decode users freeze completely for hundreds of milliseconds (up to ~800 ms at 8K), spiking p99 TPOT and tanking SLO Goodput even while average throughput looks healthy. Second, switch to <em>Chunked Prefill (512 tok)</em> to see that same 8,192-token prompt sliced into 16 stall-free iterations interleaved with active decodes, capping TPOT around ~32 ms inside one pool.
              </p>
              <p>
                Third, switch to <em>Disaggregated (P→RDMA→D)</em> and compare the Decode timeline: isolating Prefill onto dedicated GPUs while shipping the KV blocks one-way over 400 Gbps RDMA (~1.3–5.2 ms) keeps the Decode trace completely flat (~18 ms TPOT) and pushes SLO-compliant Goodput toward ~99%. Watch both TTFT and TPOT side-by-side so you see the exact latency trade-off each scheduler buys.
              </p>
            </>
          ),
        },
        {
          id: 'ml-7-2-2-check',
          title: 'Diagnostic Check: Designing & Scaling a Disaggregated Fleet',
          subtitle: 'Synthesize RDMA transfer math, parallelism asymmetry, and elastic P:D ratios',
          tag: 'Retrieval Check',
          takeaway:
            'Shifting from long-input RAG to long-output Reasoning flips the fleet bottleneck from Prefill compute to Decode HBM bandwidth & KV capacity, requiring dynamic rebalancing from P-heavy to D-heavy ratios.',
          visual: (
            <CheckQuestion
              scenario="You operate a 32-node H100 cluster (8× 400 Gbps RDMA NICs/node) serving a 70B FP8-KV model with Disaggregated P/D Serving. At 10:00 AM, traffic is RAG summarization (8K input / 150 output) running smoothly at 3P:1D. At 2:00 PM, a viral Reasoning product shifts traffic to 1K input / 6K output tokens."
              prompt="Which operational adaptation maximizes SLO-compliant Goodput at 2:00 PM, and why doesn't RDMA KV transfer become the bottleneck?"
              options={[
                {
                  id: 'a',
                  label: 'Disable disaggregation because RDMA must send every newly generated output token back to Prefill',
                  detail: 'KV transfer is strictly one-way (Prefill → Decode) once per request; generated KV stays locally in Decode HBM.',
                },
                {
                  id: 'b',
                  label: 'Shift toward 7P:1D because generating 6K reasoning tokens requires 6× more Prefill GPU compute',
                  detail: 'Generated output tokens run on the Decode pool, NOT the Prefill pool.',
                },
                {
                  id: 'c',
                  label: 'Flip nodes from 3P:1D → ~1P:3D/1P:4D for Decode capacity; RDMA ships just ~160 MB (1K KV) in <1 ms',
                  detail: 'Long reasoning outputs consume Decode HBM bandwidth & KV capacity, while short 1K prompts keep Prefill + RDMA load tiny.',
                },
                {
                  id: 'd',
                  label: 'Switch Decode nodes to TP=1 and Prefill nodes to EP=64 to reduce per-node HBM bandwidth pressure',
                  detail: 'A 70B FP8 model (~70 GB weights) leaves almost zero KV HBM at TP=1 on an 80 GB H100!',
                },
              ]}
              correctId="c"
              explanation="When traffic shifts to 1K input / 6K output, Prefill work per request drops 8× while Decode work (and active Decode KV-cache residency!) explodes 40×! Because KV transfer is strictly ONE-WAY (Prefill → Decode once at handoff, shipping just ~160 MB for the 1K FP8 prompt in <0.5 ms across rail-aligned 400G NICs), the cluster simply drains surplus Prefill nodes and flips them into Decode nodes (e.g., 1P:3D or 1P:4D) in seconds — restoring massive Decode batching & KV capacity without reloading weights!"
            />
          ),
          notes: (
            <>
              <p>
                Compute the traffic-shape flip directly: moving from <code>8K in / 150 out</code> (RAG) to <code>1K in / 6K out</code> (Reasoning) cuts per-request Prefill compute <strong>8×</strong> while inflating Decode steps and active KV-cache residency <strong>40×</strong>! That immediately rules out Option B (shifting to <code>7P:1D</code> starves the wrong pool). Option A fails because KV transfer is strictly one-way (Prefill → Decode once at handoff; newly decoded KV stays in Decode HBM), and for a 1K FP8 prompt (~160 MB) rail-aligned 400 Gbps NICs move it in &lt;0.5 ms. Option D crashes with OOM: 70 GB of FP8 weights at <code>TP = 1</code> leaves almost zero KV room on an 80 GB H100.
              </p>
              <p>
                Draining surplus Prefill nodes into Decode nodes (<code>3P:1D → 1P:3D/1P:4D</code>) matches the fleet to the new bottleneck in seconds. With Continuous Batching, PagedAttention, Chunked Prefill, and Disaggregated P/D Serving mastered, one giant question remains for <strong>Chapter 11</strong>: how do we break the 1-token-per-weight-load barrier mathematically without losing quality? Answer: <strong>Speculative Decoding</strong> + <strong>Radix Prefix Caching</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
