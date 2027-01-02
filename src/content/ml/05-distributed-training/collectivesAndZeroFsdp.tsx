import { useState } from 'react';
import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function SingleGpuMemoryWallSvg() {
  const rows = [
    {
      label: '1× H100 HBM3 Limit',
      total: '80 GB',
      wW: 0,
      wG: 0,
      wO: 0,
      limit: true,
      note: 'Physical GPU ceiling',
    },
    {
      label: '7B Model (BF16 + AdamW)',
      total: '112 GB',
      wW: 10,
      wG: 10,
      wO: 60,
      limit: false,
      note: '1.4× H100 · OOM before activations',
    },
    {
      label: '70B Model (Llama-3-70B)',
      total: '1,120 GB',
      wW: 40,
      wG: 40,
      wO: 240,
      limit: false,
      note: '14× H100 static (compressed bar · +acts)',
    },
    {
      label: '405B Model (Llama-3-405B)',
      total: '6,480 GB',
      wW: 60,
      wG: 60,
      wO: 360,
      limit: false,
      note: '81× H100 static (log-compressed bar)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Static mixed-precision AdamW memory footprint for 7B, 70B, and 405B models compared to one 80 GB NVIDIA H100 GPU"
    >
      <rect
        x="8"
        y="6"
        width="804"
        height="208"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border)"
      />
      <text x="24" y="28" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Static Mixed-Precision Training State (16 Bytes / Parameter — Ch 3 AdamW Derivation)
      </text>
      <text x="796" y="28" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2B BF16 Weights + 2B BF16 Grads + 12B FP32 Opt (Master, m, v)
      </text>

      {/* 80 GB dashed reference line */}
      <line
        x1="280"
        y1="42"
        x2="280"
        y2="188"
        stroke="var(--danger)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <text x="284" y="52" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        80 GB H100 Limit
      </text>

      {rows.map((r, idx) => {
        const y = 62 + idx * 33;
        return (
          <g key={r.label}>
            <text x="24" y={y + 13} fontSize="10.2" fontWeight="650" fill={r.limit ? 'var(--danger)' : 'var(--text)'}>
              {r.label}
            </text>
            {r.limit ? (
              <rect
                x="220"
                y={y + 1}
                width="60"
                height="16"
                rx="3"
                fill="var(--danger-soft)"
                stroke="var(--danger)"
                strokeWidth="1.4"
              />
            ) : (
              <g>
                <rect x="220" y={y + 1} width={r.wW} height="16" rx="2" fill="var(--accent)" />
                <rect x={220 + r.wW} y={y + 1} width={r.wG} height="16" fill="var(--teal)" />
                <rect
                  x={220 + r.wW + r.wG}
                  y={y + 1}
                  width={r.wO}
                  height="16"
                  rx="2"
                  fill="var(--purple)"
                />
              </g>
            )}
            <text
              x={r.limit ? 288 : 228 + r.wW + r.wG + r.wO}
              y={y + 13}
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={r.limit ? 'var(--danger)' : 'var(--text)'}
            >
              {r.total}
            </text>
            <text x="796" y={y + 13} textAnchor="end" fontSize="9.2" fill="var(--text-muted)">
              {r.note}
            </text>
          </g>
        );
      })}

      {/* Legend */}
      <g transform="translate(24, 196)">
        <rect x="0" y="-8" width="10" height="10" rx="2" fill="var(--accent)" />
        <text x="15" y="1" fontSize="9.2" fill="var(--text-secondary)">
          Weights (2 B/p · 12.5%)
        </text>
        <rect x="165" y="-8" width="10" height="10" rx="2" fill="var(--teal)" />
        <text x="180" y="1" fontSize="9.2" fill="var(--text-secondary)">
          Gradients (2 B/p · 12.5%)
        </text>
        <rect x="335" y="-8" width="10" height="10" rx="2" fill="var(--purple)" />
        <text x="350" y="1" fontSize="9.2" fill="var(--text-secondary)">
          AdamW Optimizer State: FP32 Master + m + v (12 B/p · 75% of static VRAM!)
        </text>
      </g>
    </svg>
  );
}

function TwoNodeFabricSvg() {
  return (
    <svg
      viewBox="0 0 820 154"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two 8-GPU server nodes showing fast 900 GB/s intra-node NVLink via NVSwitch and 50 to 100 GB/s inter-node InfiniBand or RoCEv2 links"
    >
      {/* Node 0 */}
      <rect
        x="14"
        y="12"
        width="315"
        height="130"
        rx="10"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.6"
      />
      <text x="28" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Node 0 (1 Server Box · 8× H100 GPUs)
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={`n0-${i}`} transform={`translate(${28 + i * 73}, 44)`}>
          <rect
            width="64"
            height="30"
            rx="5"
            fill="var(--bg-elevated)"
            stroke="var(--ok)"
            strokeWidth="1.2"
          />
          <text x="32" y="19" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            GPU {i * 2}/{i * 2 + 1}
          </text>
        </g>
      ))}
      <rect
        x="28"
        y="90"
        width="287"
        height="38"
        rx="6"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="171" y="107" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        NVSwitch All-to-All Copper Fabric
      </text>
      <text x="171" y="121" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        900 GB/s bidir (450 GB/s uni) per GPU · ~1–2 µs
      </text>

      {/* Inter-node bridge */}
      <line x1="329" y1="68" x2="491" y2="68" stroke="var(--danger)" strokeWidth="3.2" strokeDasharray="6 4" />
      <rect
        x="345"
        y="40"
        width="130"
        height="56"
        rx="8"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
        strokeWidth="1.5"
      />
      <text x="410" y="59" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        9×–18× CLIFF
      </text>
      <text x="410" y="74" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        400G IB NDR / RoCEv2
      </text>
      <text x="410" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        50 GB/s uni (100 bidir)
      </text>

      {/* Node 1 */}
      <rect
        x="491"
        y="12"
        width="315"
        height="130"
        rx="10"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
        strokeWidth="1.6"
      />
      <text x="505" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Node 1 (Next Server Box · 8× H100 GPUs)
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={`n1-${i}`} transform={`translate(${505 + i * 73}, 44)`}>
          <rect
            width="64"
            height="30"
            rx="5"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="1.2"
          />
          <text x="32" y="19" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            GPU {8 + i * 2}/{9 + i * 2}
          </text>
        </g>
      ))}
      <rect
        x="505"
        y="90"
        width="287"
        height="38"
        rx="6"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="648" y="107" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        NVSwitch All-to-All Copper Fabric
      </text>
      <text x="648" y="121" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        900 GB/s bidir · RDMA NICs bypass Host CPU
      </text>
    </svg>
  );
}

type CollectiveId = 'broadcast' | 'allgather' | 'reducescatter' | 'allreduce' | 'alltoall';

interface CollectiveSpec {
  id: CollectiveId;
  name: string;
  formula: string;
  usedIn: string;
  summary: string;
  before: string[][];
  after: string[][];
  highlightCols?: number[];
}

const COLLECTIVES: Record<CollectiveId, CollectiveSpec> = {
  broadcast: {
    id: 'broadcast',
    name: 'Broadcast',
    formula: 'Rank 0 → All Ranks · Vol: ~Ψ',
    usedIn: 'Weight init sync, hyperparameter & RNG seed distribution',
    summary: 'One source rank (Rank 0) sends an identical copy of its tensor to every other rank in the group.',
    before: [
      ['10', '20', '30', '40'],
      ['·', '·', '·', '·'],
      ['·', '·', '·', '·'],
      ['·', '·', '·', '·'],
    ],
    after: [
      ['10', '20', '30', '40'],
      ['10', '20', '30', '40'],
      ['10', '20', '30', '40'],
      ['10', '20', '30', '40'],
    ],
  },
  allgather: {
    id: 'allgather',
    name: 'AllGather',
    formula: '1 shard → Full tensor on every rank · Vol: (N−1)/N · Ψ ≈ 1Ψ',
    usedIn: 'ZeRO-3 / FSDP forward & backward weight materialization, Sequence Parallelism',
    summary: 'Each rank starts with 1/N of a tensor; after AllGather every rank holds the full concatenated tensor.',
    before: [
      ['W₀', '·', '·', '·'],
      ['·', 'W₁', '·', '·'],
      ['·', '·', 'W₂', '·'],
      ['·', '·', '·', 'W₃'],
    ],
    after: [
      ['W₀', 'W₁', 'W₂', 'W₃'],
      ['W₀', 'W₁', 'W₂', 'W₃'],
      ['W₀', 'W₁', 'W₂', 'W₃'],
      ['W₀', 'W₁', 'W₂', 'W₃'],
    ],
  },
  reducescatter: {
    id: 'reducescatter',
    name: 'ReduceScatter',
    formula: 'Sum across ranks + partition shards · Vol: (N−1)/N · Ψ ≈ 1Ψ',
    usedIn: 'ZeRO-1/2/3 & FSDP gradient sharding, Sequence Parallelism output split',
    summary: 'Sums tensors elementwise across all ranks AND delivers only chunk i of the sum to rank i.',
    before: [
      ['1', '2', '3', '4'],
      ['1', '2', '3', '4'],
      ['1', '2', '3', '4'],
      ['1', '2', '3', '4'],
    ],
    after: [
      ['Σ=4', '·', '·', '·'],
      ['·', 'Σ=8', '·', '·'],
      ['·', '·', 'Σ=12', '·'],
      ['·', '·', '·', 'Σ=16'],
    ],
  },
  allreduce: {
    id: 'allreduce',
    name: 'AllReduce (= ReduceScatter + AllGather)',
    formula: 'Full elementwise sum on every rank · Vol: 2(N−1)/N · Ψ ≈ 2Ψ',
    usedIn: 'DDP gradient averaging, Megatron Tensor Parallelism row-parallel GEMM sync',
    summary: 'Every rank ends with the complete elementwise sum. In NCCL rings, implemented as ReduceScatter followed by AllGather!',
    before: [
      ['1', '2', '3', '4'],
      ['1', '2', '3', '4'],
      ['1', '2', '3', '4'],
      ['1', '2', '3', '4'],
    ],
    after: [
      ['4', '8', '12', '16'],
      ['4', '8', '12', '16'],
      ['4', '8', '12', '16'],
      ['4', '8', '12', '16'],
    ],
  },
  alltoall: {
    id: 'alltoall',
    name: 'All-to-All',
    formula: 'Personalized transpose (Rank i sends chunk j → Rank j) · Vol: (N−1)/N · Ψ',
    usedIn: 'Mixture-of-Experts (MoE) token dispatch/combine (Ch 9), Ulysses sequence-to-head switch',
    summary:
      'Distributed matrix transpose: each rank sends a distinct slice to every other rank. Stress-tests switch bisection bandwidth (aggregate capacity across a 50/50 cluster cut).',
    before: [
      ['A₀', 'A₁', 'A₂', 'A₃'],
      ['B₀', 'B₁', 'B₂', 'B₃'],
      ['C₀', 'C₁', 'C₂', 'C₃'],
      ['D₀', 'D₁', 'D₂', 'D₃'],
    ],
    after: [
      ['A₀', 'B₀', 'C₀', 'D₀'],
      ['A₁', 'B₁', 'C₁', 'D₁'],
      ['A₂', 'B₂', 'C₂', 'D₂'],
      ['A₃', 'B₃', 'C₃', 'D₃'],
    ],
  },
};

const RANK_COLORS = ['var(--accent)', 'var(--teal)', 'var(--purple)', 'var(--warn)'];

function CollectivesInteractivePanel() {
  const [selected, setSelected] = useState<CollectiveId>('allreduce');
  const spec = COLLECTIVES[selected];

  return (
    <div className="prim-shell">
      <div className="prim-header">
        <div className="prim-title">
          <span>4-GPU Collective Primitives (NCCL) — Worked Tensor Trace</span>
        </div>
        <div className="prim-controls">
          {(Object.keys(COLLECTIVES) as CollectiveId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-btn ${selected === id ? 'active' : ''}`}
              onClick={() => setSelected(id)}
            >
              {id === 'allreduce' ? 'AllReduce' : COLLECTIVES[id].name}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 820 206"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
        role="img"
        aria-label={`Before and after state across 4 GPU ranks for ${spec.name}`}
      >
        <rect x="6" y="4" width="808" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="24" y="26" fontSize="11" fontWeight="700" fill="var(--text-muted)">
          BEFORE ({spec.name})
        </text>
        <text x="486" y="26" fontSize="11" fontWeight="700" fill="var(--accent)">
          AFTER ({spec.name})
        </text>

        {/* Center Arrow */}
        <line x1="364" y1="112" x2="452" y2="112" stroke="var(--accent)" strokeWidth="2.5" />
        <polygon points="452,106 464,112 452,118" fill="var(--accent)" />
        <text x="412" y="98" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          NCCL
        </text>
        <text x="412" y="130" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {selected === 'allreduce' ? 'RS + AG' : 'Collective'}
        </text>

        {[0, 1, 2, 3].map((r) => {
          const y = 40 + r * 38;
          return (
            <g key={r}>
              {/* Before Rank */}
              <text x="24" y={y + 19} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={RANK_COLORS[r]}>
                GPU {r}
              </text>
              {spec.before[r].map((cell, c) => (
                <g key={`b-${r}-${c}`} transform={`translate(${76 + c * 68}, ${y})`}>
                  <rect
                    width="60"
                    height="28"
                    rx="5"
                    fill={cell === '·' ? 'var(--bg-subtle)' : 'var(--bg)'}
                    stroke={cell === '·' ? 'var(--border)' : RANK_COLORS[r]}
                    strokeWidth={cell === '·' ? 1 : 1.4}
                  />
                  <text
                    x="30"
                    y="18"
                    textAnchor="middle"
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={cell === '·' ? 'var(--text-faint)' : 'var(--text)'}
                  >
                    {cell}
                  </text>
                </g>
              ))}

              {/* After Rank */}
              <text x="486" y={y + 19} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={RANK_COLORS[r]}>
                GPU {r}
              </text>
              {spec.after[r].map((cell, c) => (
                <g key={`a-${r}-${c}`} transform={`translate(${536 + c * 68}, ${y})`}>
                  <rect
                    width="60"
                    height="28"
                    rx="5"
                    fill={cell === '·' ? 'var(--bg-subtle)' : 'var(--accent-soft)'}
                    stroke={cell === '·' ? 'var(--border)' : 'var(--accent-border)'}
                    strokeWidth={cell === '·' ? 1 : 1.5}
                  />
                  <text
                    x="30"
                    y="18"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={cell === '·' ? 'var(--text-faint)' : 'var(--text)'}
                  >
                    {cell}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>

      <div className="state-step-summary" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <strong>{spec.name}:</strong>
          <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 700 }}>
            {spec.formula}
          </span>
        </div>
        <div>{spec.summary}</div>
        <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
          <strong>Used in:</strong> {spec.usedIn}
        </div>
      </div>
    </div>
  );
}

function RingTopologyMiniSvg() {
  const initVecs = [
    [1, 2, 3, 4],
    [10, 20, 30, 40],
    [100, 200, 300, 400],
    [1000, 2000, 3000, 4000],
  ];

  // Exact 6-step Ring AllReduce trace: GPU i sends to (i+1) mod 4, receives from (i-1) mod 4
  const steps: {
    t: string;
    vecs: number[][];
    hi: number[];
    done: number[][];
    mode: 'init' | 'rs' | 'rs-done' | 'ag' | 'ag-done';
    phase: string;
  }[] = [
    {
      t: 'Init',
      vecs: initVecs,
      hi: [-1, -1, -1, -1],
      done: [[], [], [], []],
      mode: 'init',
      phase: 'Local input',
    },
    {
      t: 'RS t=0',
      vecs: [
        [1, 2, 3, 4004],
        [11, 20, 30, 40],
        [100, 220, 300, 400],
        [1000, 2000, 3300, 4000],
      ],
      hi: [3, 0, 1, 2],
      done: [[], [], [], []],
      mode: 'rs',
      phase: 'RS 1/3 (+)',
    },
    {
      t: 'RS t=1',
      vecs: [
        [1, 2, 3303, 4004],
        [11, 20, 30, 4044],
        [111, 220, 300, 400],
        [1000, 2220, 3300, 4000],
      ],
      hi: [2, 3, 0, 1],
      done: [[], [], [], []],
      mode: 'rs',
      phase: 'RS 2/3 (+)',
    },
    {
      t: 'RS t=2',
      vecs: [
        [1, 2222, 3303, 4004],
        [11, 20, 3333, 4044],
        [111, 220, 300, 4444],
        [1111, 2220, 3300, 4000],
      ],
      hi: [1, 2, 3, 0],
      done: [[1], [2], [3], [0]],
      mode: 'rs-done',
      phase: 'RS 3/3 (Σ!)',
    },
    {
      t: 'AG t=3',
      vecs: [
        [1111, 2222, 3303, 4004],
        [11, 2222, 3333, 4044],
        [111, 220, 3333, 4444],
        [1111, 2220, 3300, 4444],
      ],
      hi: [0, 1, 2, 3],
      done: [[0, 1], [1, 2], [2, 3], [0, 3]],
      mode: 'ag',
      phase: 'AG 1/3 (=)',
    },
    {
      t: 'AG t=4',
      vecs: [
        [1111, 2222, 3303, 4444],
        [1111, 2222, 3333, 4044],
        [111, 2222, 3333, 4444],
        [1111, 2220, 3333, 4444],
      ],
      hi: [3, 0, 1, 2],
      done: [[0, 1, 3], [0, 1, 2], [1, 2, 3], [0, 2, 3]],
      mode: 'ag',
      phase: 'AG 2/3 (=)',
    },
    {
      t: 'AG t=5',
      vecs: [
        [1111, 2222, 3333, 4444],
        [1111, 2222, 3333, 4444],
        [1111, 2222, 3333, 4444],
        [1111, 2222, 3333, 4444],
      ],
      hi: [2, 3, 0, 1],
      done: [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3]],
      mode: 'ag-done',
      phase: 'All done!',
    },
  ];

  const rowY = (idx: number) => 98 + idx * 22 + (idx >= 4 ? 6 : 0);

  return (
    <svg
      viewBox="0 0 820 290"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="4-GPU Ring AllReduce topology and complete 6-step concrete numeric trace across ReduceScatter (t=0,1,2) and AllGather (t=3,4,5) summing to [1111, 2222, 3333, 4444]"
    >
      <rect x="6" y="4" width="808" height="282" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      {[0, 1, 2, 3].map((i) => {
        const x = 32 + i * 193;
        return (
          <g key={i}>
            <rect
              x={x}
              y="14"
              width="138"
              height="36"
              rx="7"
              fill="var(--accent-soft)"
              stroke={RANK_COLORS[i]}
              strokeWidth="1.5"
            />
            <text x={x + 69} y="29" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              GPU {i} (Ψ/4/slot)
            </text>
            <text x={x + 69} y="42" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              [{initVecs[i].join(',')}]
            </text>
            {i < 3 && (
              <g>
                <line x1={x + 138} y1="32" x2={x + 186} y2="32" stroke="var(--accent)" strokeWidth="2" />
                <polygon points={`${x + 184},28 ${x + 193},32 ${x + 184},36`} fill="var(--accent)" />
                <text x={x + 165} y="25" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Ψ/4
                </text>
              </g>
            )}
          </g>
        );
      })}
      {/* Wrap-around ring link GPU 3 -> GPU 0 */}
      <path
        d="M 749 32 L 786 32 L 786 64 L 18 64 L 18 32 L 26 32"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
      />
      <polygon points="24,28 32,32 24,36" fill="var(--teal)" />
      <text x="410" y="60" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Wrap-around (GPU 3 → GPU 0): All 4 links active simultaneously — zero central bottleneck
      </text>

      {/* Complete 6-step concrete trace table */}
      <line x1="20" y1="74" x2="800" y2="74" stroke="var(--border)" strokeWidth="1" />
      <text x="22" y="90" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Step
      </text>
      {[0, 1, 2, 3].map((g) => (
        <text
          key={`hdr-${g}`}
          x={84 + g * 158 + 76}
          y="90"
          textAnchor="middle"
          fontSize="8.6"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={RANK_COLORS[g]}
        >
          GPU {g}
        </text>
      ))}
      <text x="798" y="90" textAnchor="end" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Phase
      </text>

      {/* RS -> AG phase boundary divider */}
      <line x1="20" y1="187" x2="800" y2="187" stroke="var(--teal-border)" strokeWidth="1" strokeDasharray="4 3" />

      {steps.map((st, idx) => {
        const y = rowY(idx);
        return (
          <g key={st.t}>
            <text
              x="22"
              y={y + 12}
              fontSize="8.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={st.mode === 'rs-done' ? 'var(--teal)' : st.mode === 'ag-done' ? 'var(--ok)' : 'var(--text)'}
            >
              {st.t}
            </text>
            {st.vecs.map((vec, g) => {
              const bx = 84 + g * 158;
              const hiIdx = st.hi[g];
              const doneSet = st.done[g];
              const boxFill =
                st.mode === 'ag-done'
                  ? 'var(--ok-soft)'
                  : st.mode === 'rs-done'
                    ? 'var(--teal-soft)'
                    : 'var(--bg-subtle)';
              const boxStroke =
                st.mode === 'ag-done'
                  ? 'var(--ok-border)'
                  : st.mode === 'rs-done'
                    ? 'var(--teal-border)'
                    : 'var(--border)';
              return (
                <g key={`${st.t}-${g}`}>
                  <rect x={bx} y={y} width="152" height="17" rx="4" fill={boxFill} stroke={boxStroke} strokeWidth="1" />
                  <text
                    x={bx + 76}
                    y={y + 11.5}
                    textAnchor="middle"
                    fontSize="8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    [
                    {vec.map((val, c) => {
                      const isHi = c === hiIdx;
                      const isDone = doneSet.includes(c);
                      const fill =
                        st.mode === 'ag-done'
                          ? 'var(--ok)'
                          : isHi && st.mode === 'rs'
                            ? 'var(--accent)'
                            : isHi && st.mode === 'rs-done'
                              ? 'var(--teal)'
                              : isHi && st.mode === 'ag'
                                ? 'var(--ok)'
                                : isDone
                                  ? 'var(--teal)'
                                  : 'var(--text-secondary)';
                      return (
                        <tspan key={c} fill={fill} fontWeight={isHi || st.mode === 'ag-done' ? 700 : 400}>
                          {c > 0 ? ',' : ''}
                          {val}
                        </tspan>
                      );
                    })}
                    ]
                  </text>
                </g>
              );
            })}
            <text
              x="798"
              y={y + 12}
              textAnchor="end"
              fontSize="7.9"
              fontWeight={st.mode === 'rs-done' || st.mode === 'ag-done' ? 700 : 400}
              fontFamily="var(--font-mono)"
              fill={st.mode === 'rs-done' ? 'var(--teal)' : st.mode === 'ag-done' ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {st.phase}
            </text>
          </g>
        );
      })}

      {/* Legend & exact send rule */}
      <text x="410" y="264" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Rule (GPU i → (i+1) mod 4): RS t=0..2 sends slot (i−t) mod 4 &amp; adds into recv slot · AG t=3..5 sends slot (i+4−t) mod 4 &amp; copies.
      </text>
      <text x="410" y="278" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        <tspan fill="var(--accent)" fontWeight="700">accent</tspan> = updated partial sum ·{' '}
        <tspan fill="var(--teal)" fontWeight="700">teal</tspan> = completed Σ (1111/2222/3333/4444) ·{' '}
        <tspan fill="var(--ok)" fontWeight="700">green</tspan> = copied via AllGather
      </text>
    </svg>
  );
}

function RingVsTreeAllReduceSvg() {
  const ringNodes = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const angle = (i * 2 * Math.PI) / 8 - Math.PI / 2;
    return { i, x: 202 + Math.cos(angle) * 60, y: 120 + Math.sin(angle) * 60 };
  });

  const gx = (i: number) => 444 + i * 48;

  const rhdStages: { label: string; size: string; pairs: [number, number][]; y: number; color: string }[] = [
    { label: 'Hop 1', size: '±1 (Ψ/2)', pairs: [[0, 1], [2, 3], [4, 5], [6, 7]], y: 94, color: 'var(--accent)' },
    { label: 'Hop 2', size: '±2 (Ψ/4)', pairs: [[0, 2], [1, 3], [4, 6], [5, 7]], y: 128, color: 'var(--teal)' },
    { label: 'Hop 3', size: '±4 (Ψ/8)', pairs: [[0, 4], [1, 5], [2, 6], [3, 7]], y: 162, color: 'var(--purple)' },
  ];

  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison on 8 GPUs of Ring AllReduce taking 14 sequential latency hops versus Recursive Halving-Doubling and Double-Binary-Tree taking 6 latency hops with the same ~2Ψ transfer volume"
    >
      {/* Left panel: Ring AllReduce on 8 GPUs */}
      <rect x="6" y="4" width="394" height="256" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="22" y="25" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Ring AllReduce (N = 8 GPUs)
      </text>
      <text x="22" y="40" fontSize="8.3" fill="var(--text-muted)">
        Sequential pipeline: each chunk walks all 7 hops in RS + 7 in AG
      </text>

      {ringNodes.map((n, idx) => {
        const next = ringNodes[(idx + 1) % 8];
        return (
          <line
            key={`rl-${idx}`}
            x1={n.x}
            y1={n.y}
            x2={next.x}
            y2={next.y}
            stroke="var(--warn)"
            strokeWidth="2"
          />
        );
      })}
      {ringNodes.map((n) => (
        <g key={`rn-${n.i}`}>
          <circle cx={n.x} cy={n.y} r="13" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            G{n.i}
          </text>
        </g>
      ))}
      <text x="202" y="114" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        7 RS + 7 AG
      </text>
      <text x="202" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        14 Hops
      </text>

      <rect x="20" y="198" width="366" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="32" y="214" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Latency:  2(N−1) = 14 hops   ·   O(N)
      </text>
      <text x="32" y="227" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Volume:   2((N−1)/N)Ψ = 1.75Ψ  (≈ 2Ψ)
      </text>
      <text x="32" y="240" fontSize="8.1" fontWeight="700" fill="var(--warn)">
        Best: Large messages / low N (bandwidth-bound)
      </text>

      {/* Right panel: Rabenseifner / Double-Binary-Tree on 8 GPUs */}
      <rect x="414" y="4" width="400" height="256" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="430" y="25" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Tree / Halving-Doubling (N = 8 GPUs)
      </text>
      <text x="430" y="40" fontSize="8.3" fill="var(--text-muted)">
        Logarithmic pairing: RS = 3 hops (Ψ/2+Ψ/4+Ψ/8 = 7/8 Ψ) + AG = 3 hops
      </text>

      {/* 8 GPU nodes header */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={`tn-${i}`}>
          <line x1={gx(i)} y1="74" x2={gx(i)} y2="180" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
          <rect x={gx(i) - 13} y="53" width="26" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x={gx(i)} y="66.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            G{i}
          </text>
        </g>
      ))}

      {rhdStages.map((st) => (
        <g key={st.label}>
          {st.pairs.map(([a, b], pIdx) => {
            const x1 = gx(a);
            const x2 = gx(b);
            const arcH = st.label === 'Hop 1' ? 12 : st.label === 'Hop 2' ? 16 : 20;
            return (
              <g key={`${st.label}-${pIdx}`}>
                <path
                  d={`M ${x1} ${st.y} Q ${(x1 + x2) / 2} ${st.y + arcH} ${x2} ${st.y}`}
                  fill="none"
                  stroke={st.color}
                  strokeWidth="1.7"
                />
                <circle cx={x1} cy={st.y} r="3" fill={st.color} />
                <circle cx={x2} cy={st.y} r="3" fill={st.color} />
              </g>
            );
          })}
          <rect x="424" y={st.y - 17} width="96" height="14" rx="3" fill="var(--bg-elevated)" />
          <text x="428" y={st.y - 7} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={st.color}>
            {st.label} {st.size}
          </text>
        </g>
      ))}

      <text x="614" y="191" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        RS (3) + AG mirror (3) = 6 hops (2.3× vs Ring at N=8; 102× at N=1024)
      </text>

      <rect x="428" y="198" width="372" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="440" y="214" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Latency:  2 log₂(N) = 6 hops   ·   O(log N)
      </text>
      <text x="440" y="227" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Volume:   1.75Ψ (RHD) · 2Ψ (NCCL 2×Tree, Ψ/2 each)
      </text>
      <text x="440" y="240" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        Best: Small messages / large N (latency-bound)
      </text>
    </svg>
  );
}

function DdpBucketOverlapSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Timeline comparing naive serial DDP waiting for full backward before AllReduce versus PyTorch bucketed DDP overlapping asynchronous AllReduce with backward computation"
    >
      <rect x="6" y="4" width="808" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />

      {/* Naive Serial DDP */}
      <text x="24" y="28" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. Naive Serial DDP — Compute &amp; Network Never Overlap (GPU Stalls During AllReduce)
      </text>
      <text x="24" y="54" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Compute
      </text>
      <rect x="92" y="38" width="160" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="172" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Forward (L₁ → Lₙ)
      </text>
      <rect x="256" y="38" width="240" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="376" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Backward (Lₙ → L₁)
      </text>
      <rect x="500" y="38" width="210" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="605" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        IDLE (Waiting for AllReduce)
      </text>
      <rect x="714" y="38" width="80" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="754" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        AdamW
      </text>

      <text x="24" y="84" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Network
      </text>
      <rect x="500" y="68" width="210" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="605" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Full AllReduce (2Ψ)
      </text>

      {/* PyTorch Bucketed DDP */}
      <text x="24" y="118" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. PyTorch Bucketed DDP — Async Ring AllReduce Hidden Behind Backward Compute
      </text>
      <text x="24" y="144" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Compute
      </text>
      <rect x="92" y="128" width="160" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="172" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Forward (L₁ → Lₙ)
      </text>
      {['Bwd B1', 'Bwd B2', 'Bwd B3', 'Bwd B4'].map((b, i) => (
        <g key={b} transform={`translate(${256 + i * 60}, 128)`}>
          <rect width="57" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x="28.5" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">
            {b}
          </text>
        </g>
      ))}
      <rect x="500" y="128" width="46" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="3 2" />
      <text x="523" y="144" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        Tail
      </text>
      <rect x="550" y="128" width="80" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="590" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        AdamW
      </text>
      <text x="646" y="144" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        ← ~30% faster step time!
      </text>

      <text x="24" y="176" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Network
      </text>
      {['AR B1', 'AR B2', 'AR B3', 'AR B4'].map((b, i) => (
        <g key={b} transform={`translate(${316 + i * 58}, 160)`}>
          <rect width="54" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x="27" y="15" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            {b}
          </text>
        </g>
      ))}
      <text x="560" y="175" fontSize="8.8" fill="var(--text-muted)">
        25 MB default buckets amortize NCCL launch latency
      </text>
    </svg>
  );
}

function ZeroStagesSvg() {
  const stages = [
    {
      name: 'DDP Baseline',
      sub: 'Replicate all',
      formula: '2Ψ + 2Ψ + 12Ψ',
      gb70B: '1,120 GB',
      comm: '2Ψ',
      commTone: 'var(--ok)',
      wW: 48,
      wG: 48,
      wO: 288,
      fit: 'OOM (14×)',
      fitTone: 'var(--danger)',
    },
    {
      name: 'ZeRO-1 (Pos)',
      sub: 'Shard Opt ÷64',
      formula: '2Ψ + 2Ψ + 12Ψ/Nd',
      gb70B: '293 GB',
      comm: '2Ψ (Same!)',
      commTone: 'var(--ok)',
      wW: 48,
      wG: 48,
      wO: 12,
      fit: 'OOM (3.7×)',
      fitTone: 'var(--danger)',
    },
    {
      name: 'ZeRO-2 (Pos+g)',
      sub: 'Shard Opt+Grad ÷64',
      formula: '2Ψ + 14Ψ/Nd',
      gb70B: '155 GB',
      comm: '2Ψ (Same!)',
      commTone: 'var(--ok)',
      wW: 48,
      wG: 6,
      wO: 12,
      fit: 'OOM (1.9×)',
      fitTone: 'var(--warn)',
    },
    {
      name: 'ZeRO-3 / FSDP',
      sub: 'Shard All ÷64',
      formula: '16Ψ / Nd',
      gb70B: '17.5 GB',
      comm: '3Ψ (1.5×)',
      commTone: 'var(--warn)',
      wW: 6,
      wG: 6,
      wO: 12,
      fit: 'FITS! (64× cut)',
      fitTone: 'var(--ok)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Per-GPU static memory and collective communication volume for 70B model on 64 GPUs across DDP, ZeRO-1, ZeRO-2, and ZeRO-3"
    >
      <rect x="6" y="4" width="808" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="24" y="26" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Worked Example: 70B Model (Ψ = 70B params) across N_d = 64 GPUs
      </text>
      <text x="640" y="26" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        COMM / STEP
      </text>
      <text x="796" y="26" textAnchor="end" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        80 GB H100?
      </text>

      {stages.map((s, idx) => {
        const y = 44 + idx * 42;
        return (
          <g key={s.name}>
            <text x="24" y={y + 13} fontSize="10.4" fontWeight="700" fill="var(--text)">
              {s.name}
            </text>
            <text x="24" y={y + 26} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {s.formula}
            </text>

            {/* Stacked memory bar */}
            <rect x="176" y={y + 3} width={s.wW} height="19" rx="2" fill="var(--accent)" />
            <rect x={176 + s.wW} y={y + 3} width={s.wG} height="19" fill="var(--teal)" />
            <rect x={176 + s.wW + s.wG} y={y + 3} width={s.wO} height="19" rx="2" fill="var(--purple)" />
            <text
              x={184 + s.wW + s.wG + s.wO}
              y={y + 16}
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {s.gb70B}
            </text>

            {/* Comm */}
            <text x="640" y={y + 16} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={s.commTone}>
              {s.comm}
            </text>
            {/* Status */}
            <text x="796" y={y + 16} textAnchor="end" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={s.fitTone}>
              {s.fit}
            </text>
          </g>
        );
      })}

      {/* Legend */}
      <g transform="translate(24, 212)">
        <rect x="0" y="-8" width="10" height="10" rx="2" fill="var(--accent)" />
        <text x="15" y="1" fontSize="9" fill="var(--text-secondary)">
          Weights (2Ψ)
        </text>
        <rect x="108" y="-8" width="10" height="10" rx="2" fill="var(--teal)" />
        <text x="123" y="1" fontSize="9" fill="var(--text-secondary)">
          Gradients (2Ψ)
        </text>
        <rect x="225" y="-8" width="10" height="10" rx="2" fill="var(--purple)" />
        <text x="240" y="1" fontSize="9" fill="var(--text-secondary)">
          Optimizer State (12Ψ) · Note: ZeRO-1/2 replace AllReduce with ReduceScatter + AllGather = exact same 2Ψ!
        </text>
      </g>
    </svg>
  );
}

function HsdpTopologySvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Flat FSDP running per-layer AllGather across slow inter-node InfiniBand versus HSDP confining AllGather inside 8-GPU NVLink nodes"
    >
      {/* Left: Flat FSDP */}
      <rect x="10" y="8" width="388" height="186" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11" fontWeight="700" fill="var(--danger)">
        Flat ZeRO-3 / FSDP (64 GPUs = 8 Nodes)
      </text>
      <text x="26" y="46" fontSize="9.3" fill="var(--text-secondary)">
        Every layer runs 2× AllGather + 1× ReduceScatter across ALL 8 nodes
      </text>
      {[0, 1, 2, 3].map((n) => (
        <g key={`flat-${n}`} transform={`translate(${26 + n * 92}, 62)`}>
          <rect width="80" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.2" />
          <text x="40" y="20" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Node {n}
          </text>
          <text x="40" y="35" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            1/64 shard
          </text>
        </g>
      ))}
      <path d="M 66 112 L 66 132 L 342 132 L 342 112" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="204" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Per-Layer AllGather over 50 GB/s IB (Stalls SMs!)
      </text>
      <text x="204" y="172" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        At small micro-batch, IB latency dominates every Transformer layer
      </text>

      {/* Right: HSDP */}
      <rect x="422" y="8" width="388" height="186" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="438" y="30" fontSize="11" fontWeight="700" fill="var(--ok)">
        Hybrid Sharded Data Parallel (HSDP · 2D Mesh)
      </text>
      <text x="438" y="46" fontSize="9.3" fill="var(--text-secondary)">
        13B Model (208 GB static) → 26 GB/GPU inside each 8-GPU NVLink box!
      </text>
      {[0, 1, 2, 3].map((n) => (
        <g key={`hsdp-${n}`} transform={`translate(${438 + n * 92}, 62)`}>
          <rect width="80" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
          <text x="40" y="18" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Node {n}
          </text>
          <text x="40" y="32" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            FSDP ÷8
          </text>
          <text x="40" y="45" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            NVLink AG
          </text>
        </g>
      ))}
      <path d="M 478 120 L 478 140 L 754 140 L 754 120" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="616" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Inter-Node IB: Only 1× Grad AllReduce / Step
      </text>
      <text x="616" y="176" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Fast 900 GB/s NVLink handles all per-layer weight streaming!
      </text>
    </svg>
  );
}

export const collectivesAndZeroFsdpTopic: Topic = {
  id: 'collectives-and-zero-fsdp',
  number: '7.1',
  title: 'GPU Collectives & Data Parallelism (DDP, ZeRO, FSDP)',
  summary:
    'Why frontier LLM training shatters single-GPU VRAM, the 9–18× NVLink-to-InfiniBand bandwidth cliff, NCCL collective primitives, Ring AllReduce bandwidth optimality, DDP gradient bucketing, DeepSpeed ZeRO Stages 1–3, PyTorch FSDP2, and Hybrid Sharded Data Parallel (HSDP).',
  status: 'ready',
  sections: [
    {
      id: 'memory-wall-bandwidth-cliff-collectives',
      number: '7.1.1',
      title: 'Memory Wall, Interconnect Cliff & GPU Collectives',
      depth: 'concept',
      summary:
        'First-principles hardware physics behind distributed training: static memory math, intra-node NVLink vs. inter-node InfiniBand/RoCEv2, collective communication primitives, and the Ring AllReduce bandwidth optimality proof.',
      prerequisites: [
        'ML Ch 3 (AdamW 16 B/param mixed-precision static state, backprop, activation checkpointing)',
        'ML Ch 4–6 (Transformer layers, BF16/FP8 bytes, H100 80 GB HBM3)',
      ],
      terms: [
        'NVLink / NVSwitch',
        'InfiniBand / RoCEv2',
        'RDMA',
        'NCCL',
        'Rank',
        'Broadcast',
        'AllGather',
        'ReduceScatter',
        'AllReduce',
        'All-to-All',
        'Ring AllReduce',
      ],
      slides: [
        {
          id: 'ml-dist-memory-wall',
          title: 'Why One GPU Cannot Train a Frontier LLM',
          subtitle: '70B mixed-precision AdamW needs 1,120 GB of static state before storing a single activation',
          tag: 'Motivation',
          fragments: 2,
          takeaway:
            'Training a 70B LLM requires 1,120 GB of static state plus activations—14× one 80 GB H100—forcing us to partition both memory and FLOPs across GPU clusters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SingleGpuMemoryWallSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Wall 1 · Memory Capacity (14× Over HBM3)</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      From Ch 3, mixed-precision AdamW requires{' '}
                      <span className="mono">2 + 2 + 12 = 16 B/param</span>. A 70B model consumes{' '}
                      <strong>140 GB weights + 140 GB grads + 840 GB optimizer = 1,120 GB</strong>—before any forward activations!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Wall 2 · Compute Time &amp; MFU vs. HFU</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Model FLOPs: <MathFormula tex="C \approx 6 \cdot N \cdot D" /> (70B × 15T tokens ={' '}
                      <span className="mono">6.3×10²⁴</span>, ~505 yrs on 1 H100 @ 40% MFU).{' '}
                      <strong>MFU</strong> = <span className="mono">(6·N·tokens/step_s) / (P·Peak)</span> measures
                      useful model FLOPs; <strong>HFU</strong> counts extra activation-recompute FLOPs too.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Chapters 3–6 squeezed maximum efficiency out of a single GPU via mixed precision (BF16/FP8),
                FlashAttention SRAM tiling, and activation checkpointing. Yet frontier models break a single GPU
                along two independent walls:
              </p>
              <ul>
                <li>
                  <strong>The Capacity Wall:</strong> Even storing a 70B model’s static training state requires{' '}
                  <code>70 × 10⁹ × 16 B = 1,120 GB</code> (14× an 80 GB H100). Notice that{' '}
                  <strong>75% of static memory (840 GB)</strong> is just the FP32 AdamW optimizer state (master
                  weights + first moment <em>m</em> + second moment <em>v</em>).
                </li>
                <li>
                  <strong>The Wall-Clock Compute Wall:</strong> Forward pass uses ~2 FLOPs per parameter per token
                  and backward uses ~4 FLOPs (2 for input gradients + 2 for weight gradients), totaling{' '}
                  <code>6 N D</code> FLOPs. Training Llama-3-70B on 15T tokens requires <code>6.3 × 10²⁴</code> FLOPs; at
                  <strong>40% Model FLOPs Utilization (MFU)</strong> on an H100 (<code>0.40 × 989 ≈ 396 TFLOPS</code>{' '}
                  effective), one GPU would run for <strong>~505 years</strong>. Scaling to 8,192 GPUs brings wall-clock
                  time down to ~3.2 weeks (vs. ~577 years at 35% MFU on 1 GPU).
                </li>
              </ul>
              <Callout kind="invariant" title="Static Memory Rule of Thumb">
                Multiply parameter count in billions by <strong>16 GB</strong> for standard BF16 + FP32 AdamW static
                state: <code>7B → 112 GB</code>, <code>70B → 1,120 GB</code>, <code>405B → 6,480 GB</code>.
              </Callout>
            </>
          ),
          terms: ['Model FLOPs Utilization (MFU)', 'Static Training State'],
        },
        {
          id: 'ml-dist-bandwidth-cliff',
          title: 'The Interconnect Hierarchy: NVLink vs. InfiniBand',
          subtitle: 'Crossing the 8-GPU SXM5 server boundary triggers a 9× (400G NDR) to 18× (200G HDR) bandwidth cliff',
          tag: 'Hardware Physics',
          fragments: 2,
          takeaway:
            'Inside an 8-GPU SXM5 node, NVSwitch delivers 900 GB/s bidir per GPU; inter-node 400G IB NDR/RoCEv2 RDMA NICs deliver 50 GB/s uni (100 GB/s bidir)—a 9×–18× cliff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="Per-GPU Bandwidth Hierarchy (NVIDIA H100 SXM5 Cluster — GB/s)"
                defaultScale="log"
                items={[
                  {
                    label: 'GPU HBM3 (On-Package)',
                    sublabel: 'Single GPU memory bus',
                    value: 3350,
                    displayValue: '3,350 GB/s',
                    tone: 'purple',
                  },
                  {
                    label: 'NVLink Gen4 + NVSwitch',
                    sublabel: 'Intra-node (8 SXM5 GPUs/box, bidir)',
                    value: 900,
                    displayValue: '900 GB/s',
                    tone: 'ok',
                  },
                  {
                    label: 'NVLink Unidirectional',
                    sublabel: 'Intra-node send bandwidth / GPU',
                    value: 450,
                    displayValue: '450 GB/s',
                    tone: 'teal',
                  },
                  {
                    label: 'PCIe Gen5 ×16',
                    sublabel: 'Host CPU RAM ↔ GPU',
                    value: 64,
                    displayValue: '64 GB/s',
                    tone: 'warn',
                  },
                  {
                    label: '400G IB NDR / RoCEv2',
                    sublabel: '400 Gbps/8 = 50 GB/s uni (100 bidir)',
                    value: 50,
                    displayValue: '50 GB/s',
                    tone: 'danger',
                  },
                ]}
                footnote="9× cliff = 900 GB/s NVLink vs. 100 GB/s bidir 400G NDR IB; 18× cliff = vs. 50 GB/s bidir 200G HDR IB (or 900 vs. 50 GB/s uni)."
              />
              <Fragment index={1} focusMode="keep">
                <TwoNodeFabricSvg />
              </Fragment>
              <Fragment index={2} focusMode="keep">
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Hardware Terms:</strong> <strong>SXM5</strong> = socketed 8-GPU NVLink module ·{' '}
                  <strong>NVSwitch</strong> = all-to-all intra-node switch silicon ·{' '}
                  <strong>400G</strong> = 400 Gbps = <code>50 GB/s</code> uni ·{' '}
                  <strong>IB NDR / RoCEv2</strong> = InfiniBand / Converged Ethernet fabrics using{' '}
                  <strong>RDMA</strong> (NIC copies GPU HBM ↔ remote GPU HBM bypassing CPU OS).{' '}
                  <span style={{ color: 'var(--accent)' }}>
                    (See <strong>net/07</strong> for RoCEv2 PFC deadlocks, ECMP elephant polarization &amp; UEC packet spraying.)
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every distributed training algorithm is ultimately an exercise in respecting the physical bandwidth
                hierarchy of a GPU cluster. No networking background is needed—just four hardware building blocks:
              </p>
              <ul>
                <li>
                  <strong>Node (Server):</strong> A single physical machine housing <strong>8 GPUs</strong> (e.g., an
                  NVIDIA DGX/HGX H100 chassis) plus host CPUs and DRAM.
                </li>
                <li>
                  <strong>NVLink &amp; NVSwitch (Intra-Node):</strong> Dedicated high-speed copper links wired into
                  on-board NVSwitch silicon so any of the 8 GPUs inside a node talks to any other at full{' '}
                  <strong>900 GB/s bidirectional (450 GB/s send + 450 GB/s receive)</strong> with ~1–2 µs latency.
                </li>
                <li>
                  <strong>InfiniBand (IB) / RoCEv2 (Inter-Node):</strong> To connect GPUs across <em>different</em>{' '}
                  servers, each GPU is paired with a 400 Gbps (<strong>50 GB/s unidirectional</strong>, 100 GB/s
                  bidirectional) network card (NIC) connected via optical cables to rack switches. Both InfiniBand
                  and <strong>RoCEv2</strong> (RDMA over Converged Ethernet v2) use{' '}
                  <strong>RDMA (Remote Direct Memory Access)</strong>—letting NICs copy tensors directly from GPU A’s
                  HBM to remote GPU B’s HBM without waking the host OS kernel or copying through CPU RAM.
                </li>
              </ul>
              <Callout kind="invariant" title="The Golden Rule of Distributed ML">
                Put <strong>high-frequency, latency-sensitive communication</strong> (every layer) inside the 8-GPU
                NVLink domain. Push only <strong>low-frequency or small-tensor communication</strong> (once per step
                or stage boundaries) across inter-node InfiniBand/RoCEv2.
              </Callout>
            </>
          ),
          terms: ['NVLink', 'NVSwitch', 'InfiniBand NDR', 'RoCEv2', 'RDMA', 'Bandwidth Cliff'],
        },
        {
          id: 'ml-dist-collectives-primitives',
          title: 'GPU Collective Communication Primitives',
          subtitle: 'Five synchronized NCCL operations that compose every distributed training algorithm',
          tag: 'Core Primitives',
          takeaway:
            'AllReduce is not atomic—NCCL decomposes it into ReduceScatter followed by AllGather, the exact two primitives ZeRO and FSDP decouple to eliminate memory redundancy.',
          visual: <CollectivesInteractivePanel />,
          notes: (
            <>
              <p>
                In a distributed job, each GPU process is assigned an integer ID called its <strong>Rank</strong>{' '}
                (<code>0, 1, …, N−1</code>). Rather than writing manual point-to-point socket sends, frameworks call
                synchronized group operations called <strong>collectives</strong>, implemented in{' '}
                <strong>NCCL</strong> (NVIDIA Collective Communications Library).
              </p>
              <ul>
                <li>
                  <strong>Broadcast:</strong> Rank 0 copies identical data to all ranks (used at step 0 to ensure
                  identical initial weights).
                </li>
                <li>
                  <strong>AllGather:</strong> Gathers shards from every rank and places the full concatenated tensor
                  on every rank. Volume per GPU: <code>((N−1)/N) · Ψ ≈ 1Ψ</code>.
                </li>
                <li>
                  <strong>ReduceScatter:</strong> Sums tensors across all ranks and scatters distinct shards so rank{' '}
                  <em>i</em> holds only shard <em>i</em> of the sum. Volume per GPU: <code>((N−1)/N) · Ψ ≈ 1Ψ</code>.
                </li>
                <li>
                  <strong>AllReduce:</strong> Every rank gets the full elementwise sum. Crucially,{' '}
                  <strong>AllReduce = ReduceScatter + AllGather</strong>, costing <code>2((N−1)/N) · Ψ ≈ 2Ψ</code>.
                </li>
                <li>
                  <strong>All-to-All:</strong> Every rank sends a distinct chunk to every other rank (a distributed
                  matrix transpose). Used heavily in Mixture-of-Experts (Chapter 9) to route tokens to remote experts.
                </li>
              </ul>
              <Callout kind="production" title="Why Decomposing AllReduce Matters">
                Recognizing that <code>AllReduce = ReduceScatter + AllGather</code> is the single most important
                insight in modern distributed training. It explains both why <strong>ZeRO-1/2</strong> cost zero
                extra bytes over DDP AND why <strong>Sequence Parallelism</strong> costs zero extra bytes over
                Tensor Parallelism!
              </Callout>
            </>
          ),
          terms: ['Rank', 'NCCL', 'Broadcast', 'AllGather', 'ReduceScatter', 'AllReduce', 'All-to-All'],
        },
        {
          id: 'ml-dist-ring-allreduce-proof',
          title: 'Ring AllReduce: Bandwidth Optimality Proof',
          subtitle: 'Matching the 2((N−1)/N)·Ψ/B lower bound under the Hockney α–β bidirectional single-port model',
          tag: 'Derivation',
          takeaway:
            'Ring AllReduce hits the information-theoretic 2((N−1)/N)Ψ/B bandwidth lower bound (O(1) in N), while Double-Binary-Tree / Rabenseifner cuts latency from O(N) to O(log N) and SHARP cuts link volume toward 1Ψ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <RingTopologyMiniSvg />
              <Derivation
                title="Hockney α–β Cost Model & Bandwidth-Optimality Proof (Patarasuk & Yuan, JPDC 2009)"
                steps={[
                  {
                    label: 'Hockney α–β Single-Port Model',
                    tex: 'T(m) = \\alpha + \\frac{m}{B} \\quad (\\alpha = \\text{per-hop latency},\\; B = \\text{link bandwidth},\\; 1 \\text{ send + } 1 \\text{ recv/step})',
                    note: 'Every GPU can simultaneously send m bytes and receive m bytes over its single network port at rate B.',
                  },
                  {
                    label: 'Matching Bandwidth Lower Bound',
                    tex: 'T_{\\text{AllReduce}} \\ge 2 \\cdot \\frac{N - 1}{N} \\cdot \\frac{\\Psi}{B}',
                    note: 'Each GPU holds Ψ/N unique result bytes and must acquire (N−1)Ψ/N remote contributions to reduce + (N−1)Ψ/N reduced bytes to disseminate — at least 2((N−1)/N)Ψ bytes traverse each port!',
                  },
                  {
                    label: 'Ring Phase 1 (RS) + Phase 2 (AG)',
                    tex: 'V_{\\text{Ring}} = (N-1)\\frac{\\Psi}{N} + (N-1)\\frac{\\Psi}{N} = 2\\frac{N-1}{N}\\Psi \\;\\xrightarrow{N\\gg 1}\\; 2\\Psi',
                    note: 'In N−1 ReduceScatter steps (t=0..2 above) each GPU finishes 1 chunk; N−1 AllGather steps (t=3..5) circulate finished chunks. Achieves the exact lower bound!',
                  },
                  {
                    label: 'Latency Trade-off: Ring O(N) vs. Rabenseifner / Tree O(log N)',
                    tex: 'T_{\\text{Ring}} = \\frac{2(N-1)}{N}\\frac{\\Psi}{B} + 2(N-1)\\alpha \\quad\\text{vs.}\\quad T_{\\text{Rabenseifner}} = \\frac{2(N-1)}{N}\\frac{\\Psi}{B} + 2\\log_2(N)\\alpha',
                    note: 'NCCL switches from Ring (low-N, huge Ψ) to Double-Binary-Tree (O(log N) hops for large N / small tensors); NVLink/IB SHARP sums inside switches to approach 1Ψ!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Before Ring AllReduce, early distributed ML systems used a central <strong>Parameter Server</strong>:
                all <em>N</em> workers pushed gradients of size Ψ to a coordinator, forcing the coordinator NIC to
                handle <code>2·N·Ψ</code> bytes—an O(N) bottleneck that collapses past ~8 nodes.
              </p>
              <p>
                <strong>Step-by-step concrete 4-GPU trace</strong> (every cell matches the diagram above): start with{' '}
                <code>G0=[1,2,3,4]</code>, <code>G1=[10,20,30,40]</code>, <code>G2=[100,200,300,400]</code>,{' '}
                <code>G3=[1000,2000,3000,4000]</code>. Each step sends 1 slot clockwise (<code>i → (i+1) mod 4</code>):
              </p>
              <ul>
                <li>
                  <strong>RS t=0 (add):</strong> <code>G0[0]=1→G1</code> (G1 gets <code>11</code>),{' '}
                  <code>G1[1]=20→G2</code> (G2 gets <code>220</code>), <code>G2[2]=300→G3</code> (G3 gets{' '}
                  <code>3300</code>), <code>G3[3]=4000→G0</code> (G0 gets <code>4004</code>).
                </li>
                <li>
                  <strong>RS t=1 (add):</strong> Forward the newly summed slots: <code>G0[3]=4004→G1</code>{' '}
                  (<code>4044</code>), <code>G1[0]=11→G2</code> (<code>111</code>), <code>G2[1]=220→G3</code>{' '}
                  (<code>2220</code>), <code>G3[2]=3300→G0</code> (<code>3303</code>).
                </li>
                <li>
                  <strong>RS t=2 (add → 1 final Σ/GPU):</strong> <code>G0[2]=3303→G1</code> (<strong><code>3333</code></strong>),{' '}
                  <code>G1[3]=4044→G2</code> (<strong><code>4444</code></strong>), <code>G2[0]=111→G3</code>{' '}
                  (<strong><code>1111</code></strong>), <code>G3[1]=2220→G0</code> (<strong><code>2222</code></strong>).
                </li>
                <li>
                  <strong>AG t=3 (overwrite):</strong> Broadcast each completed Σ clockwise: <code>G0[1]=2222→G1</code>,{' '}
                  <code>G1[2]=3333→G2</code>, <code>G2[3]=4444→G3</code>, <code>G3[0]=1111→G0</code>.
                </li>
                <li>
                  <strong>AG t=4 (overwrite):</strong> <code>G0[0]=1111→G1</code>, <code>G1[1]=2222→G2</code>,{' '}
                  <code>G2[2]=3333→G3</code>, <code>G3[3]=4444→G0</code> (3 of 4 slots complete on every GPU).
                </li>
                <li>
                  <strong>AG t=5 (overwrite → done):</strong> <code>G0[3]=4444→G1</code>, <code>G1[0]=1111→G2</code>,{' '}
                  <code>G2[1]=2222→G3</code>, <code>G3[2]=3333→G0</code>. Every GPU now holds{' '}
                  <strong><code>[1111, 2222, 3333, 4444]</code></strong>!
                </li>
              </ul>
              <p>
                In general (Patarasuk &amp; Yuan, 2009), every link stays 100% saturated for both{' '}
                <code>N−1</code> RS hops and <code>N−1</code> AG hops. Even scaling from <code>N = 8</code> to{' '}
                <code>N = 1,024</code> GPUs, transfer volume per GPU barely moves from <code>1.75Ψ</code> to{' '}
                <code>1.998Ψ</code>!
              </p>
              <Callout kind="pitfall" title="The Latency Catch: O(N) Hops for Small Messages">
                Look closely at the second term: <code>2(N−1)α</code>, where <code>α</code> is per-hop network
                latency (~2–10 µs). On 1,024 GPUs, 2,046 sequential ring hops take ~10–20 ms even for a 1 KB tensor!
                See the next slide for how <strong>Double-Binary-Tree &amp; Rabenseifner AllReduce</strong> slash
                latency from <code>O(N)</code> to <code>O(log N)</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Bandwidth Optimal All-reduce Algorithms for Clusters of Workstations',
              authors: 'P. Patarasuk, X. Yuan',
              venue: 'Journal of Parallel and Distributed Computing (JPDC)',
              year: 2009,
              note: 'Proves 2((N−1)/N)Ψ lower bound and ring algorithm optimality.',
            },
          ],
          terms: ['Ring AllReduce', 'Parameter Server', 'Double-Binary-Tree AllReduce'],
        },
        {
          id: 'ml-dist-ring-vs-tree-allreduce',
          title: 'Ring vs. Double-Binary-Tree & Rabenseifner AllReduce',
          subtitle: 'Why both transfer ~2Ψ bytes—yet NCCL switches to Tree when latency dominates at large N or small tensors',
          tag: 'Algorithm Trade-off',
          fragments: 2,
          takeaway:
            'Ring and Tree/Rabenseifner both move ≈2Ψ bytes per GPU, but Ring takes 2(N−1) latency hops while Tree/RHD takes 2 log₂(N)—so NCCL picks Tree for latency-bound small messages and Ring for bandwidth-bound large tensors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <RingVsTreeAllReduceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Latency Wins at Small Messages / Large N</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Total time is <MathFormula tex="\text{latency} + \text{volume}/B" />. When{' '}
                      <span className="mono">Ψ</span> is tiny (e.g., LayerNorm scales or loss sync) or{' '}
                      <span className="mono">N = 1,024</span>, the <span className="mono">α</span> term dominates:{' '}
                      <strong>14 vs. 6 hops</strong> at N=8, <strong>126 vs. 12</strong> at N=64, and{' '}
                      <strong>2,046 vs. 20</strong> at N=1,024 (<strong>102× fewer hops!</strong>).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">How NCCL Picks Ring vs. Tree at Runtime</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>Large buckets (tens–hundreds MB, low N):</strong> NCCL chooses <strong>Ring</strong>{' '}
                      (perfect pipelining, minimal coordination overhead). <strong>Small tensors or high N:</strong>{' '}
                      NCCL switches to <strong>Double-Binary-Tree</strong> (two complementary trees carrying{' '}
                      <span className="mono">Ψ/2</span> each so leaves of A are internal nodes of B — full{' '}
                      <span className="mono">2Ψ</span> bandwidth with zero root bottleneck!).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that Ring AllReduce always wins because it is bandwidth-optimal. That is
                only true in the <strong>bandwidth-bound regime</strong> (large tensor <code>Ψ</code> relative to{' '}
                <code>N · α · B</code>). Comparing Ring against logarithmic algorithms on <strong>8 GPUs</strong>:
              </p>
              <ul>
                <li>
                  <strong>Ring AllReduce:</strong> <code>N−1 = 7</code> ReduceScatter hops + <code>7</code> AllGather
                  hops = <strong><code>2(N−1) = 14</code> sequential latency hops</strong>. Volume per GPU is{' '}
                  <code>2((8−1)/8)Ψ = 1.75Ψ</code>.
                </li>
                <li>
                  <strong>Rabenseifner (Recursive Halving-Doubling, power-of-2 N):</strong> In ReduceScatter, each GPU
                  exchanges <code>Ψ/2</code> at stride 1, <code>Ψ/4</code> at stride 2, and <code>Ψ/8</code> at stride
                  4—totaling <code>7/8 Ψ</code> in just <strong>3 hops</strong>! Mirroring for AllGather finishes in{' '}
                  <strong><code>2 log₂(8) = 6</code> hops</strong> with the <em>exact same</em>{' '}
                  <code>1.75Ψ</code> lower-bound volume.
                </li>
                <li>
                  <strong>NCCL Double-Binary-Tree:</strong> Unlike a naive single binary tree (where the root is
                  bottlenecked at <code>2Ψ</code> while leaves sit half-idle), overlaying <em>two</em> edge-disjoint
                  binary trees (each carrying <code>Ψ/2</code>) makes every GPU a leaf in one tree and an interior node
                  in the other—achieving full <code>2Ψ</code> full-duplex throughput AND <code>O(log N)</code> latency
                  for arbitrary non-power-of-2 cluster sizes!
                </li>
              </ul>
              <Callout kind="production" title="Tuning Heuristic: NCCL_ALGO=Ring|Tree">
                By default NCCL automatically picks between <code>Tree</code>, <code>Ring</code>, and{' '}
                <code>CollNet</code> (SHARP) using an internal cost model over message size and node count. You rarely
                override <code>NCCL_ALGO</code> manually unless benchmarking reveals a crossover mismatch on a custom
                fabric.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Massively Parallel Allreduce with Double Binary Trees',
              authors: 'S. Jeaugey (NVIDIA)',
              venue: 'NVIDIA Technical Blog / NCCL 2.4',
              year: 2019,
              note: 'Explains why NCCL pairs two complementary binary trees to achieve full-duplex bandwidth with O(log N) latency.',
            },
            {
              label: 'Optimization of Collective Reduction Operations',
              authors: 'R. Rabenseifner',
              venue: 'International Conference on Computational Science (ICCS)',
              year: 2004,
              note: 'Introduces recursive halving-doubling achieving 2((N−1)/N)Ψ bandwidth with 2 log₂(N) latency steps.',
            },
          ],
          terms: ['Double-Binary-Tree AllReduce', 'Rabenseifner Algorithm', 'Recursive Halving-Doubling'],
        },
        {
          id: 'ml-dist-concept-check',
          title: 'Retrieval Check: Collective Volume vs. Fabric Cliff',
          subtitle: 'Predict → Observe → Explain on scaling a 7B gradient AllReduce across nodes',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="7B BF16 gradient tensor (Ψ = 14 GB). Config A: 8× H100 inside 1 NVLink node (450 GB/s uni/GPU). Config B: 64× H100 across 8 nodes linked by 400G IB (50 GB/s uni/GPU)."
              prompt="When scaling Ring AllReduce from 8 GPUs (1 node) to 64 GPUs (8 nodes), why does wall-clock AllReduce time jump ~10× even though Ring AllReduce is bandwidth-optimal?"
              options={[
                {
                  id: 'a',
                  label: 'Per-GPU transfer volume scales linearly with N, sending 8× more bytes across 64 GPUs',
                  detail: 'Ring AllReduce sends N·Ψ bytes per GPU as the cluster expands.',
                },
                {
                  id: 'b',
                  label: 'Per-GPU volume barely rises (1.75Ψ → 1.97Ψ), but bottleneck link drops 9× (NVLink → IB)',
                  detail: '450 GB/s intra-node NVLink drops to 50 GB/s uni inter-node IB, giving ~1.13 × 9 ≈ 10.1× slower transfer.',
                },
                {
                  id: 'c',
                  label: 'ReduceScatter finishes over NVLink, while AllGather routes through host CPU PCIe RAM',
                  detail: 'Host-memory copies slow down the second half of Ring AllReduce.',
                },
                {
                  id: 'd',
                  label: 'FP32 AdamW optimizer states get packed inside the DDP gradient AllReduce payload',
                  detail: 'Sending 112 GB instead of 14 GB saturates the InfiniBand fabric.',
                },
              ]}
              correctId="b"
              explanation="Ring AllReduce per-GPU volume is 2((N−1)/N)Ψ: 1.75 × 14 = 24.5 GB at N=8 vs. 1.97 × 14 = 27.6 GB at N=64 (only 1.13× more bytes!). The ~10× slowdown comes almost entirely from crossing the 8-GPU node boundary, where the ring's slowest link drops 9× from 450 GB/s NVLink to 50 GB/s InfiniBand (24.5/450 ≈ 54 ms vs. 27.6/50 ≈ 551 ms)."
            />
          ),
          notes: (
            <>
              <p>
                Always separate <strong>algorithmic volume scaling</strong> from <strong>physical link speed</strong>:
              </p>
              <ul>
                <li>
                  At <code>N = 8</code> (1 node): <code>2 × (7/8) × 14 GB = 24.5 GB</code> over 450 GB/s NVLink ≈{' '}
                  <strong>54 ms</strong>.
                </li>
                <li>
                  At <code>N = 64</code> (8 nodes): <code>2 × (63/64) × 14 GB = 27.6 GB</code> bottlenecked by 50 GB/s
                  inter-node IB ≈ <strong>551 ms</strong> (~10.1× slower).
                </li>
              </ul>
              <p>
                Notice also that RDMA NICs bypass CPU RAM completely (ruling out C), and DDP only AllReduces BF16
                gradients (14 GB), never the FP32 optimizer states (ruling out D).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ddp-zero-fsdp-hsdp',
      number: '7.1.2',
      title: 'Data Parallelism: DDP, DeepSpeed ZeRO & PyTorch FSDP2',
      depth: 'mechanism',
      summary:
        'How Distributed Data Parallel overlaps bucketed AllReduces with backprop, how DeepSpeed ZeRO Stages 1/2/3 eliminate 16Ψ memory redundancy step-by-step, PyTorch FSDP2 per-parameter streaming, and 2D Hybrid Sharded Data Parallel (HSDP).',
      prerequisites: [
        'Section 7.1.1 (NVLink vs. IB cliff, AllGather, ReduceScatter, AllReduce = RS + AG, 2Ψ Ring AllReduce)',
      ],
      terms: [
        'Distributed Data Parallel (DDP)',
        'Gradient Bucketing',
        'ZeRO-1 / ZeRO-2 / ZeRO-3',
        'PyTorch FSDP / FSDP2',
        'DTensor',
        'Hybrid Sharded Data Parallel (HSDP)',
      ],
      slides: [
        {
          id: 'ml-dist-ddp-overlap',
          title: 'Distributed Data Parallel (DDP) & Bucketed Overlap',
          subtitle: 'Replicate the model, shard the batch, and hide 2Ψ gradient AllReduce behind backward compute',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'PyTorch DDP hides gradient AllReduce behind backward compute via 25 MB gradient buckets, but replicating all 16Ψ bytes of state OOMs above ~4–5B params on an 80 GB GPU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DdpBucketOverlapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Bucketing Works (Li et al., PVLDB 2020)</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Backprop computes gradients from <strong>layer L → layer 1</strong>. Instead of waiting for
                      layer 1, DDP packs finished gradients into ~25 MB contiguous buckets and launches async NCCL
                      AllReduce on bucket <em>k</em> while Tensor Cores compute layer <em>k−1</em>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      DDP’s Fatal Limitation: 100% State Redundancy
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Every GPU stores an identical copy of all <strong>16Ψ bytes</strong> (weights + grads + AdamW).
                      Adding 64 or 1,024 GPUs increases batch throughput—but saves <strong>0 bytes</strong> of model
                      VRAM per GPU!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Distributed Data Parallel (DDP)</strong> is the baseline scaling algorithm in deep learning.
                Split a global batch of <em>B</em> sequences evenly across <em>N</em> GPUs (<code>B/N</code> per GPU).
                Each GPU runs an independent forward and backward pass on its local mini-batch, then all ranks average
                their gradients via <code>AllReduce</code>. Because every GPU starts with identical weights and applies
                the exact same averaged gradient to its identical AdamW state, all replicas stay mathematically synced.
              </p>
              <p>
                <strong>Why not launch one AllReduce per parameter tensor?</strong> A Transformer has hundreds of tiny
                parameter tensors (e.g., RMSNorm scales of 16 KB). Launching hundreds of small NCCL kernels incurs
                severe launch latency (<code>α</code>) and under-utilizes network bandwidth. Grouping parameters in
                reverse backward order into 25 MB <strong>buckets</strong> saturates link bandwidth while starting
                communication seconds before backward finishes.
              </p>
              <Callout kind="production" title="Gradient Accumulation Trick">
                In PyTorch DDP, wrapping intermediate micro-batches in <code>model.no_sync()</code> skips AllReduce
                until the final accumulation step—cutting inter-node IB traffic by the accumulation factor{' '}
                <em>K</em> with zero change to math.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PyTorch Distributed: Experiences on Accelerating Data Parallel Training',
              authors: 'S. Li, Y. Zhao, R. Varma, O. Salpekar, P. Noordhuis, et al.',
              venue: 'PVLDB',
              year: 2020,
              note: 'Canonical architecture of PyTorch DDP gradient bucketing and backward overlap.',
            },
          ],
          terms: ['Distributed Data Parallel (DDP)', 'Gradient Bucketing', 'no_sync'],
        },
        {
          id: 'ml-dist-zero-stages',
          title: 'DeepSpeed ZeRO Stages 1, 2, 3: Sharding Redundant State',
          subtitle: 'Eliminating 16Ψ memory duplication across data-parallel GPUs (Rajbhandari et al., SC 2020)',
          tag: 'Core Mechanism',
          fragments: 2,
          takeaway:
            'ZeRO-1 and ZeRO-2 cut static memory up to 8× at ZERO extra communication (still 2Ψ); ZeRO-3 achieves linear 1/N memory scaling for just 1.5× traffic (3Ψ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ZeroStagesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Why ZeRO-1 &amp; ZeRO-2 Have ZERO Extra Comm (Still 2Ψ!)</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      DDP runs <code>AllReduce = ReduceScatter (1Ψ) + AllGather (1Ψ)</code> on gradients. ZeRO-1/2
                      simply <strong>insert the local AdamW step in the middle</strong>: <code>ReduceScatter</code>{' '}
                      gradients (1Ψ) → each GPU updates its <code>1/N</code> optimizer shard → <code>AllGather</code>{' '}
                      fresh BF16 weights (1Ψ). Total = <strong>exact same 2Ψ!</strong>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Why ZeRO-3 Adds Exactly +1Ψ (Total 3Ψ)</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      ZeRO-3 shards weights too, so no GPU keeps a full model copy. Each layer must{' '}
                      <code>AllGather</code> weights during <strong>forward (+1Ψ)</strong>, discard them, then{' '}
                      <code>AllGather</code> again during <strong>backward (+1Ψ)</strong> + <code>ReduceScatter</code>{' '}
                      grads (+1Ψ) = <strong>3Ψ</strong>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>ZeRO (Zero Redundancy Optimizer)</strong> by Rajbhandari et al. (Microsoft DeepSpeed, SC 2020)
                recognized that DDP wastes up to <code>N×</code> GPU memory storing identical copies of optimizer states,
                gradients, and parameters across <code>N_d</code> data-parallel workers:
              </p>
              <ul>
                <li>
                  <strong>ZeRO-1 (<code>P_os</code> — Optimizer State Sharding):</strong> Each GPU owns only{' '}
                  <code>1/N_d</code> of the FP32 master weights, <em>m</em>, and <em>v</em>. Because optimizer state is
                  75% of static VRAM (12 B out of 16 B), ZeRO-1 delivers up to a <strong>4× memory reduction</strong>{' '}
                  for <strong>0 extra communication bytes</strong>!
                </li>
                <li>
                  <strong>ZeRO-2 (<code>P_os+g</code> — + Gradient Sharding):</strong> As each layer finishes backward,
                  its gradients are immediately <code>ReduceScatter</code>ed so rank <em>i</em> retains only its{' '}
                  <code>1/N_d</code> gradient slice and frees the rest. Up to <strong>8× memory reduction</strong>,
                  still at <strong>2Ψ communication</strong>!
                </li>
                <li>
                  <strong>ZeRO-3 (<code>P_os+g+p</code> — + Parameter Sharding):</strong> Shards weights too, yielding
                  exact <strong>linear <code>N_d×</code> static memory reduction</strong> (<code>16Ψ / N_d</code> per
                  GPU) at only <strong>1.5× communication volume (3Ψ)</strong>.
                </li>
              </ul>
              <Callout kind="invariant" title="ZeRO Does NOT Shard Activations">
                Even under ZeRO-3 on 512 GPUs, each GPU still runs full forward/backward passes for its local
                micro-batch and stores its full layer activations—which is why activation checkpointing and Tensor /
                Sequence Parallelism remain essential!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ZeRO: Memory Optimizations Toward Training Trillion Parameter Models',
              authors: 'S. Rajbhandari, J. Rasley, O. Ruwase, Y. He',
              venue: 'SC (Supercomputing)',
              year: 2020,
              note: 'Introduced ZeRO-1, ZeRO-2, and ZeRO-3 static state partitioning.',
            },
          ],
          terms: ['ZeRO-1', 'ZeRO-2', 'ZeRO-3', 'Optimizer State Sharding'],
        },
        {
          id: 'ml-dist-fsdp-lifecycle',
          title: 'PyTorch FSDP & FSDP2: Layer-by-Layer Execution Lifecycle',
          subtitle: 'Streaming weights on demand with prefetched AllGather and immediate freeing (Zhao et al., PVLDB 2023)',
          tag: 'Execution Trace',
          takeaway:
            'FSDP materializes only 1–2 Transformer layers of unsharded weights at a time via overlapped AllGather prefetching, keeping peak weight VRAM O(1/N) while hiding network latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="PyTorch FSDP2 Execution Trace for One Transformer Layer l (4 GPUs)"
                actors={[
                  { id: 'hbm', label: 'GPU HBM (Local)', sublabel: '1/N DTensor shards' },
                  { id: 'nccl', label: 'NCCL Stream', sublabel: 'Async comm engine' },
                  { id: 'tc', label: 'Tensor Cores', sublabel: 'Compute stream' },
                ]}
                steps={[
                  {
                    from: 'hbm',
                    to: 'nccl',
                    label: 'Forward Prefetch: AllGather(W_l)',
                    cost: '+1Ψ/L',
                    detail:
                      'While Tensor Cores are still finishing layer l−1, the async NCCL stream fetches the remaining (N−1)/N shards of layer l BF16 weights from peer GPUs.',
                  },
                  {
                    from: 'nccl',
                    to: 'tc',
                    label: 'Forward Compute (GEMM + FlashAttn)',
                    cost: 'Peak: 1 full layer',
                    detail:
                      'Layer l executes with full unsharded BF16 weights W_l. Because AllGather was prefetched, Tensor Cores experience zero stall.',
                  },
                  {
                    from: 'tc',
                    to: 'hbm',
                    label: 'Free Unsharded W_l Immediately',
                    cost: 'Retain 1/N shard',
                    kind: 'return',
                    detail:
                      'Right after layer l forward finishes, FSDP discards the gathered shards—returning HBM footprint to 1/N before moving to layer l+1.',
                  },
                  {
                    from: 'hbm',
                    to: 'nccl',
                    label: 'Backward Prefetch: AllGather(W_l)',
                    cost: '+1Ψ/L',
                    detail:
                      'During backprop (while computing layer l+1 gradients), FSDP asynchronously re-gathers W_l needed for dX and dW GEMMs.',
                  },
                  {
                    from: 'tc',
                    to: 'nccl',
                    label: 'Backward Compute → ReduceScatter(dW_l)',
                    cost: '+1Ψ/L',
                    detail:
                      'Compute full gradient dW_l, immediately ReduceScatter across ranks so each GPU receives its 1/N averaged gradient shard, and free full W_l + dW_l.',
                  },
                  {
                    from: 'hbm',
                    to: 'hbm',
                    label: 'Local AdamW Step on 1/N Shard',
                    cost: '0 comm bytes!',
                    kind: 'return',
                    detail:
                      'Each GPU updates its own 1/N FP32 master weights, m, v using its 1/N gradient shard and casts the updated 1/N BF16 weights—ready for the next step!',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.5rem 0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                <strong>PyTorch DTensor &amp; FSDP2:</strong> A <code>DTensor</code> pairs a local GPU shard with a{' '}
                <code>DeviceMesh</code> and placement (<code>Shard</code> / <code>Replicate</code> / <code>Partial</code>).
                Unlike FSDP1’s monolithic <code>FlatParameter</code>, <strong>FSDP2</strong> (<code>fully_shard</code>)
                shards each parameter individually—enabling <code>torch.compile</code> fusion and native{' '}
                <strong>FP8 AllGather</strong> (halving weight comm bytes).
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>PyTorch FSDP (Fully Sharded Data Parallel)</strong> is PyTorch’s production implementation of
                ZeRO-3 (Zhao et al., PVLDB 2023). The secret to FSDP’s efficiency is{' '}
                <strong>two-stream pipelining</strong>: an asynchronous NCCL communication stream prefetches layer{' '}
                <code>l+1</code>’s weights while the GPU compute stream executes layer <code>l</code>.
              </p>
              <Callout kind="production" title="FSDP1 (FlatParameter) vs. FSDP2 (Per-Parameter DTensor)">
                Original FSDP1 concatenated all tensors in a module into one giant 1D <code>FlatParameter</code>{' '}
                buffer—which caused CUDA caching allocator fragmentation, complicated partial parameter freezing (like
                LoRA), and fought against <code>torch.compile</code>. Modern <strong>PyTorch FSDP2</strong>{' '}
                (<code>fully_shard</code>) represents each weight directly as a sharded <code>DTensor</code> split
                along dimension 0, enabling clean <code>torch.compile</code> fusion, communication-free state dicts,
                and native <strong>FP8 AllGather</strong> (cutting AllGather bytes in half!).
              </Callout>
              <Callout kind="pitfall" title="When Does FSDP Prefetch Fail to Hide Latency?">
                Overlap succeeds only when <code>T_compute(layer) ≥ T_AllGather(layer)</code>. If per-GPU batch size
                is tiny (low compute FLOPs per layer) or AllGather crosses slow 50 GB/s inter-node InfiniBand across
                hundreds of GPUs, compute finishes early and Tensor Cores sit idle waiting for weights.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PyTorch FSDP: Experiences on Scaling Fully Sharded Data Parallel',
              authors: 'Y. Zhao, A. Gu, R. Varma, L. Luo, C.-C. Huang, et al.',
              venue: 'PVLDB',
              year: 2023,
              note: 'Production architecture of PyTorch FSDP, prefetching, rate limiting, and hybrid sharding.',
            },
          ],
          terms: ['PyTorch FSDP', 'FSDP2', 'DTensor', 'AllGather Prefetching'],
        },
        {
          id: 'ml-dist-hsdp',
          title: 'Hybrid Sharded Data Parallel (HSDP): Respecting the Node Boundary',
          subtitle: 'Confine high-frequency AllGathers inside 900 GB/s NVLink; replicate across 50 GB/s InfiniBand',
          tag: 'Production Architecture',
          fragments: 1,
          takeaway:
            'HSDP shards weights/optimizer strictly inside fast 8-GPU NVLink nodes and replicates across nodes—trading modest memory for dramatic inter-node IB traffic savings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HsdpTopologySvg />
              <Fragment index={1} focusMode="keep">
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Intra-Node Axis (Shard = 8)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Full FSDP/ZeRO-3 (<code>AllGather</code> + <code>ReduceScatter</code>) runs strictly on{' '}
                      <strong style={{ color: 'var(--ok)' }}>900 GB/s NVLink</strong>. Zero inter-node weight traffic!
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Inter-Node Axis (Replicate = M)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Each 8-GPU node holds one full sharded replica. Only{' '}
                      <strong>1 gradient AllReduce per step</strong> crosses 50 GB/s IB (hidden via grad accum!).
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">When Does 1-Node HSDP Fit?</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      8× H100 = 640 GB total HBM. Fits static state + activations for models up to{' '}
                      <strong>~20–30B params</strong> (e.g., 13B = 208/8 = 26 GB/GPU). Bigger models use 2-node shard
                      groups or 3D Parallelism!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Hybrid Sharded Data Parallel (HSDP)</strong>—also known as <strong>ZeRO++ / 2D FSDP</strong>—
                directly applies the bandwidth-cliff principle from Section 7.1.1. Instead of forming one flat FSDP
                sharding group across all 512 GPUs (which forces every layer’s forward and backward weight{' '}
                <code>AllGather</code> across slow inter-node InfiniBand), HSDP arranges GPUs into a 2D device mesh{' '}
                <code>(N_rep, N_shard)</code>:
              </p>
              <ul>
                <li>
                  <strong>Inner dimension (<code>N_shard = 8</code>, intra-node):</strong> Runs full ZeRO-3 / FSDP over
                  NVLink. Every 8-GPU server holds a complete copy of the model sharded across its 8 GPUs.
                </li>
                <li>
                  <strong>Outer dimension (<code>N_rep</code>, inter-node):</strong> Runs DDP-style gradient{' '}
                  <code>AllReduce</code> across corresponding ranks in different nodes (GPU <em>i</em> in Node 0 talks
                  to GPU <em>i</em> in Nodes 1…<em>M−1</em>) only after each rank’s local <code>ReduceScatter</code>!
                  Better yet, each rank only AllReduces its <code>1/8</code> gradient shard across IB!
                </li>
              </ul>
              <Callout kind="research" title="What If the Model Exceeds 640 GB (e.g., 70B or 405B)?">
                A 70B model needs 1,120 GB of static state, so 8 GPUs (640 GB total) cannot hold one full replica. You
                can set <code>N_shard = 16</code> or <code>32</code>, OR—even better for giant models with long
                contexts where <em>activations</em> also explode—introduce <strong>Tensor Parallelism (TP)</strong> and{' '}
                <strong>Pipeline Parallelism (PP)</strong> in Topic 7.2!
              </Callout>
            </>
          ),
          terms: ['Hybrid Sharded Data Parallel (HSDP)', '2D Device Mesh'],
        },
        {
          id: 'ml-dist-dataloader-gds-io',
          title: 'Petabyte Training Data I/O & Streaming DataLoaders',
          subtitle: 'Keeping 16,384 GPUs fed without POSIX metadata storms, Python GIL stalls, or fork()+CUDA deadlocks',
          tag: 'Systems & I/O',
          fragments: 2,
          takeaway:
            'Cluster goodput collapses if GPUs starve on data I/O: pack 15T tokens into sequential shards (WebDataset / MosaicML Streaming / Lance), pin host DMA buffers, avoid fork() after CUDA init, and use GPUDirect Storage (GDS) where supported.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    3 Silent Data-Pipeline Killers at Scale
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>POSIX Small-File IOPS Storms:</strong> Opening 100M+ tiny JSON/image files across 2,048 nodes
                      DDoSes Lustre/NFS metadata servers (MDS), dropping GPU SM utilization to &lt;15%.
                    </li>
                    <li>
                      <strong>Python GIL &amp; Tokenization Stalls:</strong> On-the-fly BPE tokenization on 1 process
                      saturates 1 CPU core while 8× H100s wait. Pre-tokenize offline or spread across{' '}
                      <code>num_workers</code>.
                    </li>
                    <li>
                      <strong><code>fork()</code> + CUDA Context Poisoning:</strong> Spawning <code>DataLoader</code>{' '}
                      workers via Linux <code>fork()</code> after CUDA init duplicates live driver state and deadlocks!
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Production Streaming Stack (15T+ Tokens)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Sequential Shards &amp; 10K-GPU Math:</strong> Pack samples into 64–256 MB sequential blobs (
                      <strong>WebDataset</strong> <code>.tar</code>, <strong>MosaicML Streaming</strong>{' '}
                      <code>.mds</code>, or columnar <strong>Lance</strong>). At 10,000 GPUs × ~20K tok/s/GPU ={' '}
                      <strong>200M tok/s</strong> (<code>uint16/32</code> = <strong>400–800 GB/s</strong> aggregate),
                      sequential streaming saturates object-store/NVMe caches while 10K random small-file{' '}
                      <code>stat()/open()</code> RPCs DDoS Lustre MDS!
                    </li>
                    <li>
                      <strong>DMA + Worker Isolation:</strong> Set <code>pin_memory=True</code> (locks page-aligned host
                      RAM for async 64 GB/s PCIe DMA) and <code>multiprocessing_context=&apos;spawn&apos;</code>.
                    </li>
                    <li>
                      <strong>Deterministic Resume:</strong> Persist exact global shard index + sample offset + per-rank
                      RNG state inside checkpoints so restarts never replay or skip tokens.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1} focusMode="keep">
                <div className="panel-box">
                  <div className="panel-box-title">
                    GPUDirect Storage (GDS / cuFile) &amp; Cross-Subsystem Bridges
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>GPUDirect Storage (GDS)</strong> establishes a direct DMA path between local NVMe SSDs /
                    NVMe-oF storage NICs and GPU HBM—bypassing the host OS kernel page cache and CPU bounce buffers.{' '}
                    <span style={{ color: 'var(--accent)' }}>
                      <strong>Cross-Module Bridges:</strong> See <strong>os/10</strong> for <code>fork()</code>+CUDA
                      driver hazards, pinned-page accounting, and HMM/GDS kernel paths; see <strong>net/07</strong> for
                      RoCEv2 Priority Flow Control (PFC) pause-frame deadlocks, ECMP elephant-flow collisions, and Ultra
                      Ethernet Consortium (UEC) packet spraying.
                    </span>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="keep">
                <Callout kind="production" title="Rule of Thumb: Pre-Tokenize + Memory-Map">
                  For text pretraining (e.g., Llama 3 15.6T tokens), tokenize <em>once</em> offline into flat binary{' '}
                  <code>uint32</code> / <code>uint16</code> shard files and <code>mmap</code> or stream sequential slices—turning
                  CPU-bound DataLoader stalls into near-zero overhead.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Distributed training benchmarks often assume data magically appears in GPU HBM. In real clusters, a
                misconfigured DataLoader or shared POSIX filesystem can silently bottleneck a $400M GPU fleet just as
                badly as a 50 GB/s InfiniBand link.
              </p>
              <ul>
                <li>
                  <strong>Why Sharded Formats Win:</strong> Reading 10,000 small files incurs 10,000 <code>open()</code>/
                  <code>stat()</code> RPCs to the distributed filesystem metadata server. Packing them into sequential
                  100 MB shards (WebDataset, MosaicML Streaming, Lance, or pre-tokenized Megatron <code>.bin/.idx</code>)
                  turns random metadata IOPS into sustained sequential throughput.
                </li>
                <li>
                  <strong><code>pin_memory=True</code> + Non-Blocking H2D:</strong> Pinned (page-locked) host memory
                  allows the GPU’s DMA copy engine to pull batches asynchronously via{' '}
                  <code>tensor.to(device, non_blocking=True)</code> while the previous step’s backward pass runs.
                </li>
                <li>
                  <strong>Cross-Subject Synthesis:</strong> Distributed ML sits directly on top of OS virtual memory
                  and DMA (<strong>os/10</strong>) plus lossless RDMA data-center fabrics (<strong>net/07</strong>).
                </li>
              </ul>
            </>
          ),
          terms: ['WebDataset / Lance', 'GPUDirect Storage (GDS)', 'pin_memory', 'Deterministic Resume'],
        },
        {
          id: 'ml-dist-zero-check',
          title: 'Retrieval Check: Diagnosing an FSDP Throughput Collapse',
          subtitle: 'Predict → Observe → Explain on a 13B model across 8 nodes (64× H100)',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Training a 13B LLM (208 GB static state) on 64× H100 (8 nodes × 8 GPUs, 400G IB) with small per-GPU micro-batch size. Switching from ZeRO-2 to flat ZeRO-3/FSDP across all 64 GPUs cuts VRAM nicely, but step throughput drops 38% and GPU SM utilization oscillates between 95% and 10%."
              prompt="What is causing the oscillating SM stalls under flat ZeRO-3, and what is the cleanest fix?"
              options={[
                {
                  id: 'a',
                  label: 'ZeRO-3 doubles AdamW FLOPs per step; revert to DDP with gradient bucketing across all 64 GPUs',
                  detail: 'DDP eliminates weight sharding overhead and fits 208 GB cleanly inside one 80 GB H100.',
                },
                {
                  id: 'b',
                  label: 'ZeRO-3 scales communication to 8Ψ across 8 nodes; disable activation checkpointing to recover speed',
                  detail: 'Disabling checkpointing eliminates backward recomputation and drops collective volume back to 2Ψ.',
                },
                {
                  id: 'c',
                  label: 'Flat ZeRO-3 runs per-layer AllGather over 50 GB/s IB; switch to HSDP (shard=8 NVLink, rep=8 IB)',
                  detail: '208 GB / 8 = 26 GB/GPU static fits inside each 8-GPU NVLink node, eliminating inter-node weight AllGathers.',
                },
                {
                  id: 'd',
                  label: 'NCCL Ring AllGather deadlocks at 64 GPUs; route gradient reduction through a CPU Parameter Server',
                  detail: 'Moving reduction onto host PCIe avoids InfiniBand switch congestion across all 8 server nodes.',
                },
              ]}
              correctId="c"
              explanation="At small micro-batch size, compute time per layer is too short to hide two per-layer AllGathers + one ReduceScatter crossing 50 GB/s uni inter-node InfiniBand across all 8 nodes—causing Tensor Cores to stall repeatedly (95% → 10%). Because 13B needs only 208 GB / 8 = 26 GB static state per GPU inside a single 8-GPU node, switching to HSDP (N_shard=8 intra-node NVLink, N_rep=8 inter-node IB) moves all weight streaming onto 900 GB/s NVLink!"
            />
          ),
          notes: (
            <>
              <p>
                Let’s check why each distractor fails:
              </p>
              <ul>
                <li>
                  <strong>A fails:</strong> DDP needs all <code>208 GB</code> on every GPU → instant CUDA OOM on an 80
                  GB H100.
                </li>
                <li>
                  <strong>B fails:</strong> ZeRO-3 volume is <code>3Ψ</code> (independent of node count), not{' '}
                  <code>8Ψ</code>, and disabling activation checkpointing increases VRAM without reducing weight
                  AllGather bytes.
                </li>
                <li>
                  <strong>D fails:</strong> Ring AllGather does not deadlock on 64 GPUs, and a central CPU Parameter
                  Server creates a catastrophic O(N) host bottleneck.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
