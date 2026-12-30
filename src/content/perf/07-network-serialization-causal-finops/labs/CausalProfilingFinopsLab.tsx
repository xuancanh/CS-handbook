import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'nagle-delack' | 'json-gc-storm' | 'coz-critical-path' | 'finops-cross-az';
type PredictionChoice =
  | 'nagle-delack-40ms'
  | 'json-dom-alloc'
  | 'coz-barrier-thread'
  | 'cross-az-payload';

interface TelemetryRow {
  label: string;
  value: string;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  questionStem: string;
  truth: PredictionChoice;
  symptoms: {
    hostMetrics: string;
    latencyImpact: string;
    allocOrBytes: string;
    workloadSignal: string;
  };
  toggleLabel: string;
  defaultModeLabel: string;
  altModeLabel: string;
  telemetryDefault: TelemetryRow[];
  telemetryAlt: TelemetryRow[];
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  fixAction: string;
  cliCommand: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'nagle-delack-40ms': 'Nagle + Delayed-ACK 40 ms Socket Stall',
  'json-dom-alloc': 'DOM JSON Parse Allocation & GC Storm',
  'coz-barrier-thread': 'Non-Critical Hot Thread vs. coz Critical Path',
  'cross-az-payload': 'Cross-AZ Uncompressed Payload & Headroom Cost',
};

const PRESETS: Record<PresetId, LabPreset> = {
  'nagle-delack': {
    id: 'nagle-delack',
    shortLabel: '1. Nagle + Delayed-ACK 40 ms',
    title: 'Small Split-Write RPC Pinned to 40 ms Floor (Green CPU/Disk USE)',
    questionStem:
      'An internal Remote Procedure Call (RPC) client shows 18% CPU utilization, 0% memory Pressure Stall Information (PSI), and 0.1 ms NVMe I/O, yet P50 and P99 latency sit flat at 41.2 ms. Predict the bottleneck:',
    truth: 'nagle-delack-40ms',
    symptoms: {
      hostMetrics: 'CPU 18% · Mem PSI 0% · NVMe 0.1 ms',
      latencyImpact: 'P50 = 41.0 ms · P99 = 41.8 ms (modal 40 ms)',
      allocOrBytes: 'write(8 B header) + write(120 B body)',
      workloadSignal: 'ss -ti shows nodelay=off · delack=40ms',
    },
    toggleLabel: 'Socket Flag',
    defaultModeLabel: 'Default Nagle (TCP_NODELAY=0)',
    altModeLabel: 'TCP_NODELAY=1 + writev()',
    telemetryDefault: [
      { label: 'Client packet #1 (8 B header)', value: 'Sent immediately (1 byte in flight)', tone: 'ok' },
      { label: 'Client packet #2 (120 B body)', value: 'Held by Nagle awaiting ACK for #1', tone: 'danger' },
      { label: 'Server TCP Delayed-ACK timer', value: 'Waits 40 ms (TCP_DELACK_MIN) for reply', tone: 'danger' },
      { label: 'Observed RPC RTT floor', value: '41.2 ms (38× network RTT of 1.1 ms!)', tone: 'danger' },
    ],
    telemetryAlt: [
      { label: 'Coalesced writev() + TCP_NODELAY=1', value: 'Single 128 B segment emitted in 0.01 ms', tone: 'ok' },
      { label: 'Delayed-ACK deadlock window', value: '0 ms (server receives full RPC immediately)', tone: 'ok' },
      { label: 'Socket ring & retransmissions', value: '0 retransmits · cwnd=10 unused', tone: 'ok' },
      { label: 'Observed RPC P99 latency', value: '1.15 ms (35.8× faster than default)', tone: 'ok' },
    ],
    stepSummaries: [
      'CPU, memory, and NVMe Utilization Saturation Errors (USE) metrics are all green, yet every RPC takes ~41 ms. Select your prediction above before inspecting the Transmission Control Protocol (TCP) packet timeline.',
      'When an application issues two consecutive small write() calls (header then body), Nagle holds the second chunk until the first is ACKed—while the server’s Delayed-ACK timer waits 40 ms for more data. Toggle TCP_NODELAY=1 + writev() to break the deadlock.',
      'Packet-level socket telemetry proves 38× overhead: 40 ms of pure kernel timer silence per RPC while the CPU sits 82% idle!',
      'Nagle + Delayed-ACK 40 ms Socket Stall confirmed! Enable TCP_NODELAY=1 on latency-sensitive RPC sockets and batch header+body frames with writev() or buffered user-space framing.',
    ],
    verdictSummary:
      'Split small writes without TCP_NODELAY interact with Linux 40 ms Delayed-ACK timers to inject deterministic 40 ms stalls invisible to CPU/disk USE metrics.',
    fixAction:
      'Set setsockopt(fd, IPPROTO_TCP, TCP_NODELAY, 1) on RPC sockets and coalesce header + payload via writev() or a user-space buffer.',
    cliCommand: 'ss -tinp dst :8080 | grep -E "rto|ato|nodelay|bytes_acked"',
  },
  'json-gc-storm': {
    id: 'json-gc-storm',
    shortLabel: '2. JSON Parse GC Storm',
    title: 'Recursive DOM JSON Deserialization vs. simdjson On-Demand',
    questionStem:
      'A Go/Java API ingests 64 KiB JSON payloads at 3,200 req/s. Flame graphs show 52% CPU inside Garbage Collection (GC) and allocator locks, and P99 latency spikes to 94 ms. Predict the driver:',
    truth: 'json-dom-alloc',
    symptoms: {
      hostMetrics: 'CPU 84% (52% in GC + malloc)',
      latencyImpact: 'P50 = 11 ms · P99 = 94 ms',
      allocOrBytes: '64 KiB JSON → 2,400 heap objects/req',
      workloadSignal: 'Alloc rate 420 MiB/s · parse 185 MB/s',
    },
    toggleLabel: 'Parser Engine',
    defaultModeLabel: 'Standard DOM JSON (Heap Tree)',
    altModeLabel: 'simdjson On-Demand (Two-Stage SIMD)',
    telemetryDefault: [
      { label: 'Parse throughput (branchy scalar loop)', value: '185 MB/s (15–20 cyc branch misses)', tone: 'danger' },
      { label: 'Heap allocations per 64 KiB payload', value: '2,400 nodes/strings (~132 KiB heap)', tone: 'danger' },
      { label: 'Fleet allocation & GC CPU tax', value: '420 MiB/s → 52% CPU in GC Mark Assist', tone: 'danger' },
      { label: 'API P99 latency', value: '94 ms (GC tail amplification)', tone: 'warn' },
    ],
    telemetryAlt: [
      { label: 'Stage 1 AVX2/NEON structural index', value: '3.6 GB/s (0 branch mispredictions)', tone: 'ok' },
      { label: 'Stage 2 On-Demand tape traversal', value: '3 fields extracted · 0 DOM nodes alloc’d', tone: 'ok' },
      { label: 'Allocation rate reduction', value: '420 MiB/s → 14 MiB/s (-96.7%)', tone: 'ok' },
      { label: 'API P99 latency', value: '6.8 ms (13.8× lower tail latency)', tone: 'ok' },
    ],
    stepSummaries: [
      'Ingesting 64 KiB JSON at 3,200 req/s triggers a 52% GC CPU storm even though business logic only reads 3 fields per document. Predict the primary fix.',
      'Standard Document Object Model (DOM) parsers branch on every character and heap-allocate maps/slices for all 2,400 JSON tokens. Toggle simdjson On-Demand to inspect two-stage Single Instruction Multiple Data (SIMD) indexing.',
      'simdjson Stage 1 runs branchless 64-byte SIMD bitmasks + carryless-multiply string masks to emit a flat tape of uint32_t offsets; Stage 2 skips unread fields with zero heap allocations.',
      'DOM JSON Parse Allocation & GC Storm confirmed! Switching hot paths to simdjson On-Demand (or binary FlatBuffers/Protobuf) eliminates the 420 MiB/s allocation storm and restores 6.8 ms P99.',
    ],
    verdictSummary:
      'Scalar DOM JSON parsing burns CPU on branch mispredictions and builds thousands of throwaway heap nodes that trigger GC tail cliffs.',
    fixAction:
      'Adopt simdjson On-Demand (or zero-copy FlatBuffers/Cap’n Proto for internal RPCs) to skip unused fields with zero per-token heap allocations.',
    cliCommand: 'perf stat -e cycles,instructions,branches,branch-misses ./json_worker',
  },
  'coz-critical-path': {
    id: 'coz-critical-path',
    shortLabel: '3. coz Critical-Path Trap',
    title: 'Standard CPU Profiler Chasing Non-Critical Thread vs. coz Virtual Speedup',
    questionStem:
      'A multi-threaded ingestion pipeline has a 2-thread bottleneck. Standard `perf` shows `compress_audit_log` (Thread A) using 74% total CPU while `seq_tx_commit` (Thread B) uses only 21% CPU. Optimizing Thread A yields 0% throughput gain. Predict why:',
    truth: 'coz-barrier-thread',
    symptoms: {
      hostMetrics: 'Thread A 74% CPU · Thread B 21% CPU',
      latencyImpact: 'Throughput flat at 12,000 tx/s',
      allocOrBytes: 'Thread A runs async off critical path',
      workloadSignal: 'coz slope: A = 0.00 · B = +0.49',
    },
    toggleLabel: 'Optimization Target',
    defaultModeLabel: 'Optimize perf Top Frame (Thread A)',
    altModeLabel: 'Optimize coz Causal Target (Thread B)',
    telemetryDefault: [
      { label: 'perf CPU share of compress_audit_log (A)', value: '74% total CPU (looks hottest)', tone: 'warn' },
      { label: 'coz virtual speedup slope for A (s = 30%)', value: '0.0% throughput lift (flat curve)', tone: 'danger' },
      { label: 'Wait time behind Thread B barrier', value: 'Workers idle 41% waiting on seq_tx_commit', tone: 'danger' },
      { label: 'End-to-end throughput after 2× faster A', value: '12,050 tx/s (+0.4% — wasted sprint!)', tone: 'danger' },
    ],
    telemetryAlt: [
      { label: 'perf CPU share of seq_tx_commit (B)', value: '21% CPU (hidden in flat profile)', tone: 'accent' },
      { label: 'coz virtual speedup slope for B (s = 30%)', value: '+14.8% throughput lift (slope = +0.49)', tone: 'ok' },
      { label: 'Why coz found it (peer delay injection)', value: 'Slowing Thread A/peers while B runs proves B gates barrier', tone: 'ok' },
      { label: 'End-to-end throughput after optimizing B', value: '16,560 tx/s (+38.0% real speedup!)', tone: 'ok' },
    ],
    stepSummaries: [
      'Optimizing a function consuming 74% of fleet CPU produced zero end-to-end throughput improvement. Select your prediction above before running the coz causal experiment.',
      'Thread A runs asynchronously on a non-critical background queue, whereas Thread B holds a critical serialization lock/barrier that blocks all downstream workers. Toggle Optimize coz Causal Target (Thread B) to compare.',
      'coz injects controlled virtual delays into peer threads whenever Thread B executes, proving mathematically that speeding up B by 30% lifts global COZ_PROGRESS throughput by +14.8% (while speeding up A gives 0%).',
      'Non-Critical Hot Thread vs. coz Critical Path confirmed! Use causal profiling (coz + PEBS) on concurrent pipelines so engineering effort targets true critical-path bottlenecks.',
    ],
    verdictSummary:
      'CPU flame graphs measure where cycles are spent, not which cycles lie on the critical path; coz virtual speedup measures actual end-to-end throughput sensitivity.',
    fixAction:
      'Instrument COZ_PROGRESS at transaction completion, run coz to rank functions by causal throughput slope, and shard/lock-free Thread B.',
    cliCommand: 'coz run --- ./ingest_pipeline --threads 16',
  },
  'finops-cross-az': {
    id: 'finops-cross-az',
    shortLabel: '4. Cross-AZ FinOps Cliff',
    title: 'Unit Economics ($/M-req): Uncompressed Cross-AZ RPCs + Tail Headroom',
    questionStem:
      'A 2,500 req/s service generates a $93,100/month cloud bill ($1.18/M-req) despite using only 35% average CPU. Network transfer telemetry shows 18 KiB uncompressed JSON payloads crossing Availability Zone (AZ) boundaries 2× per request. Predict the main cost driver:',
    truth: 'cross-az-payload',
    symptoms: {
      hostMetrics: 'CPU 35% safe cap (GC tail headroom)',
      latencyImpact: 'P99 = 38 ms (cross-AZ + JSON allocs)',
      allocOrBytes: '36 KiB/req cross-AZ ($0.02/GB round-trip)',
      workloadSignal: '$1.18/M-req ($93.1k/mo total spend)',
    },
    toggleLabel: 'FinOps Architecture',
    defaultModeLabel: 'Baseline (Cross-AZ JSON + 35% ρ)',
    altModeLabel: 'Protobuf + zstd + AZ-Local (65% ρ)',
    telemetryDefault: [
      { label: 'Cross-AZ data transfer cost ($0.01/GB × 2)', value: '$46,650/mo (50.1% of entire bill!)', tone: 'danger' },
      { label: 'Compute cost at 35% tail-safe utilization', value: '$32,450/mo (2.85× overprovisioned)', tone: 'danger' },
      { label: 'Oversized RAM nodes for JSON GC bloat', value: '$14,000/mo (r7i memory premium)', tone: 'warn' },
      { label: 'Total Unit Cost ($/M-req)', value: '$1.18 / 1M req ($93,100/mo)', tone: 'danger' },
    ],
    telemetryAlt: [
      { label: 'Protobuf + zstd + AZ-local routing (85% local)', value: '$4,200/mo cross-AZ (-91% network $)', tone: 'ok' },
      { label: 'Compute right-sized at 65% safe ρ', value: '$17,470/mo (-46% vCPU count)', tone: 'ok' },
      { label: 'Right-sized c7i/m7i RAM footprint', value: '$8,900/mo (no JSON DOM GC bloat)', tone: 'ok' },
      { label: 'Total Unit Cost ($/M-req)', value: '$0.39 / 1M req (-67% · saves $62.5k/mo!)', tone: 'ok' },
    ],
    stepSummaries: [
      'Even at 35% CPU, this microservice costs $1.18 per million requests ($93.1k/mo). Predict where the money is actually leaking before inspecting the unit-cost breakdown.',
      'Two silent FinOps multipliers stack: (1) 36 KiB/req of uncompressed cross-AZ JSON burns $46.6k/mo in inter-AZ transfer fees alone, and (2) JSON GC tail spikes force running pods at 35% CPU instead of 65%, nearly doubling compute spend! Toggle to the optimized mode.',
      'Switching to Protobuf + zstd + Topology-Aware AZ-local routing slashes cross-AZ bytes by 91%, while low-allocation parsing lets pods run safely at 65% CPU—cutting total unit cost from $1.18 to $0.39 per million requests.',
      'Cross-AZ Uncompressed Payload & Headroom Cost confirmed! Track $/M-req and $/GB in CI alongside P99 latency so serialization bloat and cross-AZ chatter fail PR checks before billing shocks hit.',
    ],
    verdictSummary:
      'Cloud performance engineering is FinOps: cross-AZ payload bytes ($0.02/GB round-trip) and tail-driven low CPU utilization caps often dominate raw compute cost.',
    fixAction:
      'Enable Kubernetes Topology-Aware Routing, switch internal chatty JSON to compressed Protobuf/zstd, and add a $/M-req regression gate to CI.',
    cliCommand: 'python3 finops_ci_gate.py --baseline main_metrics.json --pr cand_metrics.json',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism View',
  '3. Telemetry & Cost',
  '4. Verdict & Runbook',
] as const;

const TONE_COLOR: Record<TelemetryRow['tone'], string> = {
  ok: 'var(--ok)',
  warn: 'var(--warn)',
  danger: 'var(--danger)',
  accent: 'var(--accent)',
};

function LabDiagramSvg({
  presetId,
  step,
  altMode,
}: {
  presetId: PresetId;
  step: number;
  altMode: boolean;
}) {
  const revealed = step >= 1;
  const svgW = 820;
  const svgH = 224;

  if (!revealed) {
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Locked diagnostic visualization awaiting prediction"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="208"
          rx="10"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
        />
        <rect
          x="44"
          y="46"
          width="732"
          height="132"
          rx="8"
          fill="var(--bg-subtle)"
          stroke="var(--accent-border)"
          strokeDasharray="6 4"
        />
        <text x="410" y="98" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
          Step 1 (Predict): Read the telemetry symptoms above and pick your hypothesis
        </text>
        <text x="410" y="124" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
          Click &quot;Predict:&quot; above, then advance to Step 2 (Mechanism View) to inspect TCP timers, SIMD tape, coz slope, or $/M-req
        </text>
      </svg>
    );
  }

  if (presetId === 'nagle-delack') {
    const fixed = altMode;
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Timeline comparing 40 ms Nagle plus Delayed-ACK stall against TCP_NODELAY with coalesced writev"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="208"
          rx="10"
          fill="var(--bg-elevated)"
          stroke={fixed ? 'var(--ok)' : 'var(--danger)'}
          strokeWidth="1.5"
        />
        <text x="26" y="30" fontSize="11.2" fontWeight="700" fill={fixed ? 'var(--ok)' : 'var(--danger)'}>
          {fixed
            ? 'TCP_NODELAY=1 + writev(): Single 128 B Packet → 1.15 ms RPC'
            : 'Nagle (TCP_NODELAY=0) + Server Delayed-ACK: 40 ms Kernel Deadlock'}
        </text>
        <text x="794" y="30" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {fixed ? 'P99 = 1.15 ms · CPU 18%' : 'P99 = 41.2 ms · CPU 18% (idle wait)'}
        </text>

        <rect x="28" y="48" width="180" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="118" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
          {fixed ? 'writev(8B + 120B)' : '1. write(8 B header)'}
        </text>
        <text x="118" y="88" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {fixed ? '128 B sent at t = 0 ms' : 'Sent at t = 0 ms (unACKed)'}
        </text>

        <line x1="208" y1="77" x2="274" y2="77" stroke="var(--accent)" strokeWidth="2" />
        <polygon points="274,72 282,77 274,82" fill="var(--accent)" />

        <rect
          x="284"
          y="48"
          width="246"
          height="58"
          rx="6"
          fill={fixed ? 'var(--ok-soft)' : 'var(--danger-soft)'}
          stroke={fixed ? 'var(--ok)' : 'var(--danger)'}
        />
        <text x="407" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={fixed ? 'var(--ok)' : 'var(--danger)'}>
          {fixed ? 'Immediate Server Decode & Reply' : '2. Nagle Holds 120 B Body'}
        </text>
        <text x="407" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {fixed ? 'Zero Delayed-ACK wait (1.1 ms RTT)' : 'Server holds ACK 40 ms waiting for body!'}
        </text>

        <line x1="530" y1="77" x2="588" y2="77" stroke={fixed ? 'var(--ok)' : 'var(--danger)'} strokeWidth="2" />
        <polygon points="588,72 596,77 588,82" fill={fixed ? 'var(--ok)' : 'var(--danger)'} />

        <rect
          x="598"
          y="48"
          width="194"
          height="58"
          rx="6"
          fill={fixed ? 'var(--ok-soft)' : 'var(--warn-soft)'}
          stroke={fixed ? 'var(--ok)' : 'var(--warn)'}
        />
        <text x="695" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={fixed ? 'var(--ok)' : 'var(--warn)'}>
          {fixed ? 'RPC Complete (1.15 ms)' : '3. 40 ms Timer Fires'}
        </text>
        <text x="695" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {fixed ? '35.8× latency improvement' : 'ACK releases 120 B → +40 ms'}
        </text>

        <rect x="28" y="124" width="764" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="410" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
          {fixed
            ? 'Why USE Metrics Missed It Earlier: Neither CPU (18%), RAM (0% PSI), nor NVMe (0.1 ms) was saturated—the thread simply slept on TCP timers.'
            : 'Deadlock Physics: Client waits for Server ACK (Nagle); Server waits for Client data or 40 ms TCP_DELACK_MIN timeout.'}
        </text>
        <text x="410" y="172" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {fixed
            ? 'Fix: setsockopt(TCP_NODELAY=1) + writev() coalescing (Note: TCP_QUICKACK resets after every recv() on Linux!)'
            : '40 ms stall repeats on every un-coalesced request/response cycle, pinning P50 and P99 at ~41 ms.'}
        </text>
      </svg>
    );
  }

  if (presetId === 'json-gc-storm') {
    const isSimd = altMode;
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Comparison of scalar DOM JSON parsing causing GC storm versus simdjson two-stage SIMD structural indexing"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="208"
          rx="10"
          fill="var(--bg-elevated)"
          stroke={isSimd ? 'var(--ok)' : 'var(--danger)'}
          strokeWidth="1.5"
        />
        <text x="26" y="30" fontSize="11.2" fontWeight="700" fill={isSimd ? 'var(--ok)' : 'var(--danger)'}>
          {isSimd
            ? 'simdjson On-Demand: 64-Byte Branchless SIMD Bitmasks + Zero DOM Heap Nodes'
            : 'Standard DOM JSON: Branchy Byte Loop + 2,400 Heap Allocations Per 64 KiB Doc'}
        </text>
        <text x="794" y="30" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {isSimd ? '3.6 GB/s · P99 6.8 ms' : '185 MB/s · P99 94 ms'}
        </text>

        <rect x="28" y="48" width="218" height="82" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="137" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
          {isSimd ? 'Stage 1: 64 B SIMD Index' : '1. Byte-by-Byte Lexer'}
        </text>
        <text x="137" y="90" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {isSimd ? 'AVX2 VPCMPEQB + PCLMULQDQ' : 'if/switch on every char'}
        </text>
        <text x="137" y="109" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
          {isSimd ? '0 branch misses · flat uint32 tape' : '15–20 cyc branch mispredicts'}
        </text>

        <line x1="246" y1="89" x2="294" y2="89" stroke="var(--accent)" strokeWidth="2" />
        <polygon points="294,84 302,89 294,94" fill="var(--accent)" />

        <rect
          x="304"
          y="48"
          width="234"
          height="82"
          rx="7"
          fill={isSimd ? 'var(--ok-soft)' : 'var(--danger-soft)'}
          stroke={isSimd ? 'var(--ok)' : 'var(--danger)'}
        />
        <text x="421" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill={isSimd ? 'var(--ok)' : 'var(--danger)'}>
          {isSimd ? 'Stage 2: On-Demand Cursor' : '2. Full DOM Tree Build'}
        </text>
        <text x="421" y="90" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {isSimd ? 'Reads only 3 needed keys' : 'Allocates 2,400 nodes/maps'}
        </text>
        <text x="421" y="109" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
          {isSimd ? 'Skips 98% of doc in O(1) tape' : '132 KiB heap churn / 64 KiB doc'}
        </text>

        <line x1="538" y1="89" x2="586" y2="89" stroke={isSimd ? 'var(--ok)' : 'var(--danger)'} strokeWidth="2" />
        <polygon points="586,84 594,89 586,94" fill={isSimd ? 'var(--ok)' : 'var(--danger)'} />

        <rect
          x="596"
          y="48"
          width="196"
          height="82"
          rx="7"
          fill={isSimd ? 'var(--ok-soft)' : 'var(--warn-soft)'}
          stroke={isSimd ? 'var(--ok)' : 'var(--warn)'}
        />
        <text x="694" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill={isSimd ? 'var(--ok)' : 'var(--warn)'}>
          Allocator &amp; GC Impact
        </text>
        <text x="694" y="90" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          {isSimd ? '14 MiB/s alloc · 3% GC' : '420 MiB/s · 52% GC CPU'}
        </text>
        <text x="694" y="109" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
          {isSimd ? 'P99 drops 13.8× to 6.8 ms' : 'Mark Assist stalls mutators'}
        </text>

        <rect x="28" y="146" width="764" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="410" y="175" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {isSimd
            ? 'Invariant: Zero-copy / tape decoders bound work to fields actually consumed, not total wire payload size.'
            : 'Lower Bound: 2,400 malloc/GC allocations × ~30 ns = 72 μs pure allocator overhead per 64 KiB payload.'}
        </text>
      </svg>
    );
  }

  if (presetId === 'coz-critical-path') {
    const targetB = altMode;
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Causal profiling virtual speedup curves comparing hot non-critical Thread A against critical barrier Thread B"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="208"
          rx="10"
          fill="var(--bg-elevated)"
          stroke={targetB ? 'var(--ok)' : 'var(--warn)'}
          strokeWidth="1.5"
        />
        <text x="26" y="30" fontSize="11.2" fontWeight="700" fill={targetB ? 'var(--ok)' : 'var(--warn)'}>
          {targetB
            ? 'coz Causal Target: Speeding Up Critical Barrier Thread B (21% CPU) Lifts Throughput +38%'
            : 'perf Trap: Optimizing Hot Background Thread A (74% CPU) Gives +0.4% Throughput'}
        </text>
        <text x="794" y="30" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {targetB ? '16,560 tx/s (+38%)' : '12,050 tx/s (+0.4%)'}
        </text>

        {/* Left: Pipeline DAG */}
        <rect x="28" y="48" width="380" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="218" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
          Concurrent Pipeline Critical Path
        </text>

        <rect
          x="44"
          y="82"
          width="160"
          height="46"
          rx="6"
          fill={!targetB ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
          stroke={!targetB ? 'var(--danger)' : 'var(--border)'}
        />
        <text x="124" y="101" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
          Thread A (74% CPU)
        </text>
        <text x="124" y="117" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          async audit compress
        </text>

        <rect
          x="44"
          y="138"
          width="160"
          height="46"
          rx="6"
          fill={targetB ? 'var(--ok-soft)' : 'var(--warn-soft)'}
          stroke={targetB ? 'var(--ok)' : 'var(--warn)'}
          strokeWidth="1.6"
        />
        <text x="124" y="157" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={targetB ? 'var(--ok)' : 'var(--warn)'}>
          Thread B (21% CPU)
        </text>
        <text x="124" y="173" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          seq_tx_commit (barrier!)
        </text>

        <line x1="204" y1="161" x2="248" y2="136" stroke={targetB ? 'var(--ok)' : 'var(--warn)'} strokeWidth="2.2" />
        <polygon points="246,131 255,132 250,140" fill={targetB ? 'var(--ok)' : 'var(--warn)'} />

        <rect x="256" y="104" width="136" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="324" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
          COZ_PROGRESS
        </text>
        <text x="324" y="143" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          blocked ONLY by B
        </text>

        {/* Right: Causal Curve */}
        <rect x="424" y="48" width="368" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="608" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
          coz Virtual Speedup vs. Throughput Lift
        </text>
        <line x1="464" y1="168" x2="764" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
        <line x1="464" y1="84" x2="464" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />

        {/* Thread A flat line */}
        <line x1="464" y1="154" x2="754" y2="152" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="5 3" />
        <text x="752" y="145" textAnchor="end" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
          Thread A: slope = 0.00
        </text>

        {/* Thread B rising line */}
        <line x1="464" y1="154" x2="754" y2="94" stroke="var(--ok)" strokeWidth="2.8" />
        <text x="752" y="89" textAnchor="end" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          Thread B: slope = +0.49
        </text>

        <text x="614" y="186" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Virtual Speedup s (0% → 50% peer delay)
        </text>
      </svg>
    );
  }

  // finops-cross-az
  const opt = altMode;
  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
      role="img"
      aria-label="Monthly cloud cost breakdown comparing baseline cross-AZ uncompressed JSON against Protobuf plus zstd plus AZ-local routing"
    >
      <rect
        x="10"
        y="8"
        width="800"
        height="208"
        rx="10"
        fill="var(--bg-elevated)"
        stroke={opt ? 'var(--ok)' : 'var(--danger)'}
        strokeWidth="1.5"
      />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill={opt ? 'var(--ok)' : 'var(--danger)'}>
        {opt
          ? 'Optimized FinOps: Protobuf + zstd + AZ-Local Routing (65% Safe ρ) → $0.39 / M-req'
          : 'Baseline FinOps Bleed: Uncompressed Cross-AZ JSON + 35% Tail Headroom → $1.18 / M-req'}
      </text>
      <text x="794" y="30" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {opt ? '$30,570/mo (-67%)' : '$93,100/mo'}
      </text>

      {/* Stacked monthly spend bars */}
      {[
        {
          label: 'Cross-AZ Network ($0.02/GB RT)',
          baseW: 360,
          optW: 34,
          baseTxt: '$46,650/mo (50%)',
          optTxt: '$4,200/mo (-91%)',
          y: 54,
          color: 'var(--danger)',
        },
        {
          label: 'vCPU Compute (ρ_safe headroom)',
          baseW: 250,
          optW: 135,
          baseTxt: '$32,450/mo (35% ρ)',
          optTxt: '$17,470/mo (65% ρ)',
          y: 102,
          color: 'var(--warn)',
        },
        {
          label: 'RAM Instance Tier (JSON GC tax)',
          baseW: 110,
          optW: 70,
          baseTxt: '$14,000/mo (r7i)',
          optTxt: '$8,900/mo (c7i)',
          y: 150,
          color: 'var(--accent)',
        },
      ].map((row) => {
        const w = opt ? row.optW : row.baseW;
        return (
          <g key={row.label}>
            <text x="28" y={row.y + 18} fontSize="9.5" fontWeight="700" fill="var(--text)">
              {row.label}
            </text>
            <rect x="260" y={row.y + 2} width="380" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect
              x="260"
              y={row.y + 2}
              width={w}
              height="24"
              rx="5"
              fill={opt ? 'var(--ok-soft)' : 'var(--danger-soft)'}
              stroke={opt ? 'var(--ok)' : row.color}
              strokeWidth="1.5"
            />
            <text
              x="654"
              y={row.y + 18}
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={opt ? 'var(--ok)' : 'var(--text)'}
            >
              {opt ? row.optTxt : row.baseTxt}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function CausalProfilingFinopsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('nagle-delack');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [altMode, setAltMode] = useState(false);
  const labRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showTelemetry = step >= 2;
  const showVerdict = step >= 3;
  const activeTelemetry = altMode ? preset.telemetryAlt : preset.telemetryDefault;
  const predictionMatched = prediction === preset.truth;

  useGSAP(
    () => {
      if (reducedMotion || !labRef.current) return;
      gsap.fromTo(
        '.causal-finops-anim',
        { opacity: 0.72, y: 6 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { scope: labRef, dependencies: [presetId, step, altMode] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setAltMode(false);
  };

  return (
    <CustomLab
      title="Causal Profiling, Socket/SIMD & FinOps Unit-Cost Lab"
      badge="Staff Lab · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setAltMode(false);
            }}
            title="Reset to Step 1"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={labRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>

        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: '0.45rem',
            fontSize: '0.76rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Host USE: </span>
            <strong className="mono">{preset.symptoms.hostMetrics}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Latency / Thrpt: </span>
            <strong className="mono" style={{ color: 'var(--danger)' }}>
              {preset.symptoms.latencyImpact}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Bytes / Allocs: </span>
            <strong className="mono" style={{ color: 'var(--warn)' }}>
              {preset.symptoms.allocOrBytes}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Signal: </span>
            <strong className="mono">{preset.symptoms.workloadSignal}</strong>
          </div>
        </div>

        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: prediction === null ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 600, marginBottom: '0.4rem' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(Object.keys(PREDICTION_LABELS) as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {PREDICTION_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box causal-finops-anim" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.77rem',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Activity size={14} style={{ color: 'var(--accent)' }} />
              <strong className="mono">{preset.title}</strong>
            </div>
            {step >= 1 && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {preset.toggleLabel}:
                </span>
                <button
                  type="button"
                  className={`step-btn ${!altMode ? 'active' : ''}`}
                  onClick={() => setAltMode(false)}
                >
                  {preset.defaultModeLabel}
                </button>
                <button
                  type="button"
                  className={`step-btn ${altMode ? 'active' : ''}`}
                  onClick={() => setAltMode(true)}
                >
                  {preset.altModeLabel}
                </button>
              </div>
            )}
          </div>
          <LabDiagramSvg presetId={presetId} step={step} altMode={altMode} />
        </div>

        <div className="panel-box causal-finops-anim" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.77rem' }}>
              Socket, Serialization, coz &amp; Unit-Cost Telemetry
            </strong>
            <span className="status-pill">{showTelemetry ? 'Live Telemetry' : 'Hidden until Step 3'}</span>
          </div>
          {showTelemetry ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '0.4rem',
              }}
            >
              {activeTelemetry.map((row) => (
                <div
                  key={row.label}
                  style={{
                    padding: '0.4rem 0.55rem',
                    borderRadius: 6,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    fontSize: '0.74rem',
                  }}
                >
                  <div style={{ color: 'var(--text-muted)', marginBottom: '0.12rem' }}>{row.label}</div>
                  <div className="mono" style={{ fontWeight: 700, color: TONE_COLOR[row.tone] }}>
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              Advance to <strong>Step 3 (Telemetry &amp; Cost)</strong> to inspect exact socket delays, allocation rates, coz slopes, and $/M-req attribution.
            </div>
          )}
        </div>

        <div className={`lab-banner ${showVerdict ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                style={{
                  paddingTop: '0.35rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.28rem',
                  fontSize: '0.78rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span>
                    <strong>Verdict:</strong> {preset.verdictSummary}
                  </span>
                  {prediction !== null && (
                    <span
                      className="mono"
                      style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}
                    >
                      {predictionMatched
                        ? 'Prediction matched ✓'
                        : `Your prediction (${PREDICTION_LABELS[prediction]}) differed`}
                    </span>
                  )}
                </div>
                <div>
                  <strong>Staff Remediation:</strong> {preset.fixAction}
                </div>
                <div className="mono" style={{ color: 'var(--accent)', fontSize: '0.74rem' }}>
                  $ {preset.cliCommand}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
