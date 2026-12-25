import { useState } from 'react';
import { Activity, Calculator, Cpu, RotateCcw, Terminal, Wrench } from 'lucide-react';
import { useSlidePlayback } from '@/components/SlideContext';
import { CustomLab } from '@/primitives';

type InterventionId = 'baseline' | 'mem-prefetch' | 'branchless-cmov' | 'bolt-huge-text' | 'simd-unroll';

interface TmaBreakdown {
  retiring: number;
  badSpec: number;
  frontend: number;
  backendMem: number;
  backendCore: number;
}

interface PmuMetrics {
  ipc: number;
  l3Mpki: number;
  branchMpki: number;
  l1iMpki: number;
  dramBoundPct: number;
  extraLabel: string;
  extraValue: string;
  extraAlert: boolean;
}

interface InterventionOption {
  id: InterventionId;
  shortLabel: string;
  targetBucket: string;
}

const INTERVENTIONS: InterventionOption[] = [
  { id: 'baseline', shortLabel: 'Baseline', targetBucket: 'Unoptimized' },
  { id: 'mem-prefetch', shortLabel: 'SoA + Prefetch + 2 MiB Pages', targetBucket: 'Memory Bound' },
  { id: 'branchless-cmov', shortLabel: 'Branchless CMOV + BFS Tree', targetBucket: 'Bad Speculation' },
  { id: 'bolt-huge-text', shortLabel: 'AutoFDO + BOLT + 2 MiB .text', targetBucket: 'Frontend Bound' },
  { id: 'simd-unroll', shortLabel: 'AVX-512 + Unroll + Intrinsics', targetBucket: 'Core Bound' },
];

interface TmaWorkload {
  id: string;
  shortName: string;
  title: string;
  serviceExample: string;
  dominantL1: 'Backend Bound' | 'Bad Speculation' | 'Frontend Bound';
  dominantL2: string;
  dominantL3: string;
  dominantTone: 'warn' | 'danger' | 'purple' | 'accent';
  bestIntervention: Exclude<InterventionId, 'baseline'>;
  perfCommand: string;
  baseline: {
    tma: TmaBreakdown;
    pmu: PmuMetrics;
    diagnosis: string;
  };
  optimized: {
    tma: TmaBreakdown;
    pmu: PmuMetrics;
    speedupLabel: string;
    summary: string;
  };
  wrongBucketFeedback: Record<Exclude<InterventionId, 'baseline'>, string>;
  playbookTitle: string;
  playbookSteps: string[];
}

const WORKLOADS: TmaWorkload[] = [
  {
    id: 'graph-hash',
    shortName: '1. Graph / Hash Join',
    title: 'Pointer-Chasing Graph Traversal & Hash Join',
    serviceExample: 'OLAP Hash Join · Social Graph BFS · Key-Value B-Tree Index',
    dominantL1: 'Backend Bound',
    dominantL2: 'Memory Bound (64%)',
    dominantL3: 'DRAM Latency Bound (48%) + dTLB Page Walks (14%)',
    dominantTone: 'warn',
    bestIntervention: 'mem-prefetch',
    perfCommand:
      'perf stat --topdown -e cycles,instructions,LLC-load-misses,dTLB-load-misses ./hash_join',
    baseline: {
      tma: { retiring: 14, badSpec: 6, frontend: 8, backendMem: 64, backendCore: 8 },
      pmu: {
        ipc: 0.62,
        l3Mpki: 28.4,
        branchMpki: 1.8,
        l1iMpki: 0.9,
        dramBoundPct: 48,
        extraLabel: 'dTLB Walk Cycles',
        extraValue: '14.2%',
        extraAlert: true,
      },
      diagnosis:
        'The 512-entry ROB fills waiting on a single dependent load at the ROB head (node->next). Hardware stride prefetchers fail on random pointers, and 4 KiB pages overflow the 1,536-entry L2 Shared TLB (STLB).',
    },
    optimized: {
      tma: { retiring: 44, badSpec: 5, frontend: 10, backendMem: 31, backendCore: 10 },
      pmu: {
        ipc: 1.95,
        l3Mpki: 9.2,
        branchMpki: 1.6,
        l1iMpki: 1.1,
        dramBoundPct: 19,
        extraLabel: 'dTLB Walk Cycles',
        extraValue: '1.5%',
        extraAlert: false,
      },
      speedupLabel: '3.1× IPC · 2.9× throughput',
      summary:
        'Batching 16–32 independent lookups into a software prefetch pipeline overlaps 10–16 concurrent DRAM misses (Memory-Level Parallelism), while 2 MiB huge pages eliminate ~90% of dTLB page-table walks.',
    },
    wrongBucketFeedback: {
      'mem-prefetch': '',
      'branchless-cmov':
        'Wrong bucket (+1.6% IPC): Branch mispredicts are only 6% of slots here. Removing branches does not hide 250-cycle DRAM pointer-chase latency.',
      'bolt-huge-text':
        'Wrong bucket (+1.1% IPC): L1i MPKI is only 0.9 and Frontend Bound is 8%. Packing hot code tighter leaves the Backend stalled on DRAM 64% of the time.',
      'simd-unroll':
        'Wrong bucket (+1.8% IPC): AVX-512 execution ports are already >80% idle waiting for DRAM fills. Wider vector ALUs cannot speed up serialized pointer chases!',
    },
    playbookTitle: 'SoA Layout + Batched Group Prefetch + 2 MiB Huge Pages',
    playbookSteps: [
      'Convert Array-of-Structs (AoS) into Structure-of-Arrays (SoA) or 64 B-aligned hash buckets so every DRAM burst carries useful keys.',
      'Overlap 10–16 concurrent DRAM misses (MLP) via batched group/coroutine prefetching (__builtin_prefetch(&bucket[h], 0, 1)).',
      'Back large hash tables with 2 MiB Huge Pages (madvise MADV_HUGEPAGE) so L2 Shared TLB reach expands 512× (6 MiB → 3 GiB).',
    ],
  },
  {
    id: 'hft-branch',
    shortName: '2. HFT / Tree Search',
    title: 'Unpredictable Order-Book Matching & Binary Search',
    serviceExample: 'Low-Latency Trading Filter · Binary Search · Radix Router',
    dominantL1: 'Bad Speculation',
    dominantL2: 'Branch Mispredicts (51%)',
    dominantL3: '50/50 Data-Dependent Conditional Branches (15–20 cyc ROB flush)',
    dominantTone: 'danger',
    bestIntervention: 'branchless-cmov',
    perfCommand:
      'perf stat --topdown -e cycles,instructions,branches,branch-misses ./order_matcher',
    baseline: {
      tma: { retiring: 22, badSpec: 54, frontend: 9, backendMem: 10, backendCore: 5 },
      pmu: {
        ipc: 0.71,
        l3Mpki: 2.1,
        branchMpki: 24.6,
        l1iMpki: 1.2,
        dramBoundPct: 4,
        extraLabel: 'Branch Miss Rate',
        extraValue: '16.4%',
        extraAlert: true,
      },
      diagnosis:
        'Over half of all pipeline slots are burned executing wrong-path µops that get squashed when high-entropy market/search comparisons resolve. Even TAGE predictors cannot predict random 50/50 keys.',
    },
    optimized: {
      tma: { retiring: 61, badSpec: 4, frontend: 7, backendMem: 14, backendCore: 14 },
      pmu: {
        ipc: 2.28,
        l3Mpki: 1.8,
        branchMpki: 0.6,
        l1iMpki: 1.0,
        dramBoundPct: 5,
        extraLabel: 'Branch Miss Rate',
        extraValue: '0.4%',
        extraAlert: false,
      },
      speedupLabel: '3.2× IPC · 68% lower p99 latency',
      summary:
        'Replacing unpredictable if/else jumps with predicated CMOV / bitmask arithmetic turns a 17-cycle pipeline flush into a 1-cycle data dependency, keeping the OOO ROB full of retiring work.',
    },
    wrongBucketFeedback: {
      'mem-prefetch':
        'Wrong bucket (+1.4% IPC): L3 MPKI is only 2.1 (4% DRAM bound). Prefetches issued down speculative paths get squashed on branch mispredicts before finishing!',
      'branchless-cmov': '',
      'bolt-huge-text':
        'Wrong bucket (+0.9% IPC): Hot matching loop already fits in L1i (Frontend Bound 9%). Code layout cannot help a 50/50 data-dependent branch.',
      'simd-unroll':
        'Wrong bucket (+1.5% IPC): Core execution ports are only 5% bound; unrolling around unpredictable branches still flushes 150 in-flight µops per mispredict.',
    },
    playbookTitle: 'Branchless CMOV / Bitmask Predication + Breadth-First Tree Layout',
    playbookSteps: [
      'Rewrite unpredictable inner-loop conditionals (if (key < mid)) into branchless CMOV or mask selection: lo = (key < mid) ? lo : mid + 1.',
      'Verify generated assembly with objdump/Godbolt (GCC/Clang -O3 sometimes re-inserts jumps; guard with __builtin_unpredictable or inline asm).',
      'Store static sorted keys in breadth-first (Eytzinger) array order so the top 4–5 tree levels remain hot in L1d cache.',
    ],
  },
  {
    id: 'giant-binary',
    shortName: '3. Giant Microservice',
    title: 'Warehouse-Scale C++ Monolith / RPC Microservice',
    serviceExample: 'Meta HHVM / Ad-Ranking · Google Search (>150 MiB .text binary)',
    dominantL1: 'Frontend Bound',
    dominantL2: 'Fetch Latency (41%) + Fetch Bandwidth (11%)',
    dominantL3: 'L1i Misses + iTLB Page Walks + BTB Thrashing + µop-Cache (DSB) Switches',
    dominantTone: 'purple',
    bestIntervention: 'bolt-huge-text',
    perfCommand:
      'perf stat --topdown -e cycles,instructions,L1-icache-load-misses,iTLB-load-misses ./rpc_server',
    baseline: {
      tma: { retiring: 21, badSpec: 11, frontend: 52, backendMem: 10, backendCore: 6 },
      pmu: {
        ipc: 0.68,
        l3Mpki: 3.4,
        branchMpki: 4.5,
        l1iMpki: 34.2,
        dramBoundPct: 6,
        extraLabel: 'iTLB Walk Cycles',
        extraValue: '12.1%',
        extraAlert: true,
      },
      diagnosis:
        'Backend execution ports are starved! Hot RPC handlers are scattered across thousands of 4 KiB pages mixed with cold error/logging paths — overflowing the 32 KiB L1i, µop cache (DSB), iTLB, and BTB.',
    },
    optimized: {
      tma: { retiring: 48, badSpec: 8, frontend: 22, backendMem: 13, backendCore: 9 },
      pmu: {
        ipc: 1.49,
        l3Mpki: 3.1,
        branchMpki: 3.2,
        l1iMpki: 8.7,
        dramBoundPct: 7,
        extraLabel: 'iTLB Walk Cycles',
        extraValue: '1.8%',
        extraAlert: false,
      },
      speedupLabel: '2.2× IPC · ~15–20% fleet CPU reclaimed',
      summary:
        'AutoFDO + BOLT/Propeller splits cold code out of hot paths and packs hot functions contiguously onto 2 MiB huge text pages — slashing L1i misses by 75% and iTLB page walks by 85%.',
    },
    wrongBucketFeedback: {
      'mem-prefetch':
        'Wrong bucket (+1.5% IPC): Data cache misses are tiny (L3 MPKI 3.4, DRAM Bound 6%). Optimizing data structs cannot fix a 52% instruction-fetch bottleneck.',
      'branchless-cmov':
        'Wrong bucket (+1.2% IPC): Bad Speculation is only 11%. Converting branches to CMOV can even bloat code size slightly and worsen L1i pressure!',
      'bolt-huge-text': '',
      'simd-unroll':
        'Wrong bucket (+0.7% IPC): Backend Core Bound is only 6%; execution units are starved waiting on instruction fetch from L2/L3!',
    },
    playbookTitle: 'AutoFDO + Meta BOLT / Google Propeller + 2 MiB Text Huge Pages',
    playbookSteps: [
      'Sample production taken-branch traces with perf record -e br_inst_retired.near_taken:pp -j any,u (:pp = precise PEBS IP; -j any,u = user-space LBR hardware trace).',
      'Feed samples into profile-guided AutoFDO for hot inlining, then run post-link layout (BOLT HFSort function clustering + Ext-TSP basic-block packing, or Google Propeller).',
      'Map compacted hot .text onto 2 MiB huge pages (MADV_HUGEPAGE / kernel large folios) to eliminate iTLB misses and page-table walks.',
    ],
  },
  {
    id: 'vector-crypto',
    shortName: '4. Vector Crypto / FFT',
    title: 'Compute-Heavy Scalar Crypto / Dense DSP Kernel',
    serviceExample: 'ChaCha20 · AES-GCM · Matrix Inner Product · Audio FFT',
    dominantL1: 'Backend Bound',
    dominantL2: 'Core Bound (51%)',
    dominantL3: 'ALU/Vector Execution Ports (0/1/5) Saturation & Dependency Chain',
    dominantTone: 'accent',
    bestIntervention: 'simd-unroll',
    perfCommand:
      'perf stat --topdown -e cycles,instructions,uops_executed.core,uops_dispatched_port.port_0 ./dsp_kernel',
    baseline: {
      tma: { retiring: 34, badSpec: 1, frontend: 5, backendMem: 9, backendCore: 51 },
      pmu: {
        ipc: 1.72,
        l3Mpki: 0.4,
        branchMpki: 0.1,
        l1iMpki: 0.2,
        dramBoundPct: 2,
        extraLabel: 'Exec Ports 0/1/5 Sat.',
        extraValue: '94.0%',
        extraAlert: true,
      },
      diagnosis:
        'Data fits in L1d cache and branches are 99.9% predictable, yet Backend Core Bound hits 51%: scalar ops stall on a single loop-carried dependency chain (e.g., 4-cycle fused multiply-add (FMA) or 14-cycle integer div) while wide SIMD lanes sit idle.',
    },
    optimized: {
      tma: { retiring: 76, badSpec: 1, frontend: 6, backendMem: 8, backendCore: 9 },
      pmu: {
        ipc: 3.64,
        l3Mpki: 0.5,
        branchMpki: 0.1,
        l1iMpki: 0.2,
        dramBoundPct: 3,
        extraLabel: 'Exec Ports 0/1/5 Sat.',
        extraValue: '62.0%',
        extraAlert: false,
      },
      speedupLabel: '2.1× IPC × 8× SIMD width = 12–16× ops/sec',
      summary:
        'Unrolling with 4–8 independent accumulators hides fused multiply-add (FMA) latency across execution ports, while AVX-512 / NEON / AES-NI multiplies work retired per instruction.',
    },
    wrongBucketFeedback: {
      'mem-prefetch':
        'Wrong bucket (+0.4% IPC): L3 MPKI is already 0.4 (DRAM Bound 2%). Huge pages and software prefetching waste instructions with zero memory bottleneck.',
      'branchless-cmov':
        'Wrong bucket (+0.2% IPC): Bad Speculation is only 1% (branch MPKI 0.1). Branches are already 99.9% predictable.',
      'bolt-huge-text':
        'Wrong bucket (+0.3% IPC): Tight numeric kernel already fits in the µop cache (Frontend Bound 5%, L1i MPKI 0.2).',
      'simd-unroll': '',
    },
    playbookTitle: 'AVX-512 / NEON Vectorization + Multi-Accumulator Unroll + ISA Intrinsics',
    playbookSteps: [
      'Unroll 4×–8× with independent accumulators (acc0..acc3) to saturate fused multiply-add (FMA) latency × throughput (4 cycles × 2 ports = 8 in-flight FMAs).',
      'Vectorize inner loops with AVX2/AVX-512 or ARM NEON/SVE so each retired µop processes 8–16 data lanes instead of 1 scalar lane.',
      'Use dedicated hardware ISA instructions where available: AES-NI / vector AES (VAES), SHA-NI, carry-less multiply (VPCLMULQDQ), or matrix tiles (Intel AMX / ARM SME).',
    ],
  },
];

function computeWrongBucketVariant(base: TmaWorkload['baseline']): { tma: TmaBreakdown; pmu: PmuMetrics } {
  const retiring = Math.min(96, base.tma.retiring + 1);
  const backendMem = base.tma.backendMem > 20 ? base.tma.backendMem - 1 : base.tma.backendMem;
  const backendCore = base.tma.backendMem > 20 ? base.tma.backendCore : Math.max(0, base.tma.backendCore - 1);
  return {
    tma: { ...base.tma, retiring, backendMem, backendCore },
    pmu: { ...base.pmu, ipc: Number((base.pmu.ipc * 1.015).toFixed(2)) },
  };
}

export function TopDownTmaLab() {
  const { reducedMotion } = useSlidePlayback();
  const [workloadId, setWorkloadId] = useState<string>(WORKLOADS[0].id);
  const [intervention, setIntervention] = useState<InterventionId>('baseline');
  const [showCalc, setShowCalc] = useState<boolean>(false);

  // Interactive L1 TMA perf stat counter calculator state (defaults match 4-wide 1,000-cycle worked example)
  const [calcWidth, setCalcWidth] = useState<number>(4);
  const [calcCycles, setCalcCycles] = useState<number>(1000);
  const [calcRetired, setCalcRetired] = useState<number>(1000);
  const [calcIssued, setCalcIssued] = useState<number>(1240);
  const [calcRecovery, setCalcRecovery] = useState<number>(40);
  const [calcNotDeliv, setCalcNotDeliv] = useState<number>(600);

  const workload = WORKLOADS.find((w) => w.id === workloadId) ?? WORKLOADS[0];
  const isBaseline = intervention === 'baseline';
  const isCorrectFix = intervention === workload.bestIntervention;
  const isWrongFix = !isBaseline && !isCorrectFix;

  const activeState = isBaseline
    ? workload.baseline
    : isCorrectFix
    ? workload.optimized
    : computeWrongBucketVariant(workload.baseline);

  const { tma, pmu } = activeState;
  const backendTotal = tma.backendMem + tma.backendCore;

  // Calculator math
  const totalSlots = Math.max(1, calcWidth * calcCycles);
  const rawRet = Math.max(0, Math.min(100, (calcRetired / totalSlots) * 100));
  const rawBad = Math.max(
    0,
    Math.min(100 - rawRet, ((Math.max(0, calcIssued - calcRetired) + calcWidth * calcRecovery) / totalSlots) * 100)
  );
  const rawFe = Math.max(0, Math.min(100 - rawRet - rawBad, (calcNotDeliv / totalSlots) * 100));
  const rawBe = Math.max(0, 100 - rawRet - rawBad - rawFe);

  const calcDominant =
    rawBe >= rawFe && rawBe >= rawBad && rawBe >= rawRet
      ? 'Backend Bound (Memory or Core)'
      : rawFe >= rawBad && rawFe >= rawRet
      ? 'Frontend Bound (L1i / iTLB / BTB / DSB)'
      : rawBad >= rawRet
      ? 'Bad Speculation (Branch Miss / Machine Clears)'
      : 'Retiring (Check Light vs. Heavy Ops & SIMD Width!)';

  const handleSelectWorkload = (id: string) => {
    setWorkloadId(id);
    setIntervention('baseline');
  };

  return (
    <CustomLab
      title="Top-Down Microarchitecture Analysis (TMA) Triage Console"
      badge="Interactive Triage Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${showCalc ? 'active' : ''}`}
            onClick={() => setShowCalc((v) => !v)}
          >
            <Calculator size={13} />
            {showCalc ? 'Back to Triage Lab' : 'Try Your Own perf stat'}
          </button>
          {!showCalc && !isBaseline && (
            <button type="button" className="step-btn" onClick={() => setIntervention('baseline')}>
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>
      }
    >
      {showCalc ? (
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
            <div className="panel-box-title" style={{ margin: 0 }}>
              Interactive Level-1 TMA Slot Calculator (Enter Raw Hardware PMU Counters)
            </div>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>
              Total Slots = {calcWidth} × {calcCycles.toLocaleString()} = {totalSlots.toLocaleString()}
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '0.5rem',
            }}
          >
            {[
              { label: 'Pipeline Width (W)', val: calcWidth, set: setCalcWidth, min: 2, max: 8, step: 1 },
              { label: 'CPU Cycles (C)', val: calcCycles, set: setCalcCycles, min: 100, max: 10000, step: 100 },
              { label: 'UOPS_RETIRED.SLOTS', val: calcRetired, set: setCalcRetired, min: 0, max: totalSlots, step: 50 },
              { label: 'UOPS_ISSUED.ANY', val: calcIssued, set: setCalcIssued, min: 0, max: totalSlots, step: 50 },
              { label: 'INT_MISC.RECOVERY_CYCLES', val: calcRecovery, set: setCalcRecovery, min: 0, max: calcCycles, step: 10 },
              { label: 'IDQ_UOPS_NOT_DELIVERED', val: calcNotDeliv, set: setCalcNotDeliv, min: 0, max: totalSlots, step: 50 },
            ].map((field) => (
              <label
                key={field.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem',
                  padding: '0.45rem 0.55rem',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.72rem',
                }}
              >
                <span className="mono" style={{ fontWeight: 650, color: 'var(--text-secondary)' }}>
                  {field.label}
                </span>
                <input
                  type="number"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={field.val}
                  onChange={(e) => field.set(Math.max(0, Number(e.target.value) || 0))}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    padding: '0.25rem 0.4rem',
                    borderRadius: '4px',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                  }}
                />
              </label>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              width: '100%',
              height: '34px',
              borderRadius: 'var(--radius-sm)',
              overflow: 'hidden',
              border: '1px solid var(--border-strong)',
            }}
          >
            {[
              { label: 'Retiring', pct: rawRet, color: 'var(--ok)' },
              { label: 'Bad Spec', pct: rawBad, color: 'var(--danger)' },
              { label: 'Frontend', pct: rawFe, color: 'var(--purple)' },
              { label: 'Backend', pct: rawBe, color: 'var(--warn)' },
            ].map((seg) => (
              <div
                key={seg.label}
                style={{
                  width: `${seg.pct}%`,
                  background: seg.color,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-mono)',
                  transition: reducedMotion ? 'none' : 'width 0.25s ease',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                }}
              >
                {seg.pct >= 9 ? `${seg.label} ${seg.pct.toFixed(0)}%` : ''}
              </div>
            ))}
          </div>

          <div className="lab-banner">
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <strong>Live L1 Diagnosis:</strong>{' '}
              <span className="mono" style={{ color: 'var(--text)', fontWeight: 700 }}>
                Retiring {rawRet.toFixed(1)}% · Bad Spec {rawBad.toFixed(1)}% · Frontend {rawFe.toFixed(1)}% · Backend{' '}
                {rawBe.toFixed(1)}%
              </span>
            </div>
            <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
              Dominant: {calcDominant}
            </span>
          </div>
        </div>
      ) : (
        <>
          {/* Row 1: Workload Picker + Intervention Picker */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div className="step-pills">
              {WORKLOADS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className={`step-pill ${w.id === workload.id ? 'active' : ''}`}
                  onClick={() => handleSelectWorkload(w.id)}
                >
                  {w.shortName}
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.32rem',
                padding: '0.35rem 0.5rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', marginRight: '0.2rem' }}>
                Test Optimization:
              </span>
              {INTERVENTIONS.map((opt) => {
                const selected = intervention === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${selected ? 'primary' : ''}`}
                    style={{ fontSize: '0.71rem', padding: '0.22rem 0.52rem' }}
                    onClick={() => setIntervention(opt.id)}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Workload Status Banner */}
          <div
            className={`lab-banner ${
              isCorrectFix
                ? 'lab-banner--ok'
                : isWrongFix
                ? 'lab-banner--danger'
                : workload.dominantTone === 'danger'
                ? 'lab-banner--danger'
                : workload.dominantTone === 'warn'
                ? 'lab-banner--warn'
                : ''
            }`}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.12rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text)' }}>
                {workload.title}{' '}
                <span
                  className="mono"
                  style={{
                    fontSize: '0.71rem',
                    fontWeight: 650,
                    marginLeft: '0.3rem',
                    padding: '0.08rem 0.42rem',
                    borderRadius: 'var(--radius-full)',
                    background: isCorrectFix
                      ? 'var(--ok-soft)'
                      : isWrongFix
                      ? 'var(--danger-soft)'
                      : 'var(--bg-elevated)',
                    border: `1px solid ${
                      isCorrectFix ? 'var(--ok-border)' : isWrongFix ? 'var(--danger-border)' : 'var(--border-strong)'
                    }`,
                    color: isCorrectFix ? 'var(--ok)' : isWrongFix ? 'var(--danger)' : 'var(--text-secondary)',
                  }}
                >
                  {isCorrectFix
                    ? workload.optimized.speedupLabel
                    : isWrongFix
                    ? 'WRONG-BUCKET FIX (<2% GAIN)'
                    : `Dominant: ${workload.dominantL1}`}
                </span>
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {isWrongFix
                  ? workload.wrongBucketFeedback[intervention as Exclude<InterventionId, 'baseline'>]
                  : `Production profile: ${workload.serviceExample}`}
              </div>
            </div>
            <div
              className="mono"
              style={{
                fontSize: '1.02rem',
                fontWeight: 750,
                color: isCorrectFix ? 'var(--ok)' : pmu.ipc < 1.0 ? 'var(--danger)' : 'var(--warn)',
                whiteSpace: 'nowrap',
              }}
            >
              IPC {pmu.ipc.toFixed(2)}
            </div>
          </div>

          {/* 100%-Stacked Pipeline Slot Breakdown Bar */}
          <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginBottom: '0.4rem',
              }}
            >
              <div className="panel-box-title" style={{ margin: 0 }}>
                Pipeline Issue Slots — 100% Accounting (4-Wide / 6-Wide OOO Core)
              </div>
              <span className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                {isCorrectFix
                  ? 'POST-OPTIMIZATION PROFILE'
                  : isWrongFix
                  ? 'WRONG-BUCKET EXPERIMENT (AMDAHL CEILING)'
                  : 'BASELINE PRODUCTION PROFILE'}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                width: '100%',
                height: '30px',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-subtle)',
              }}
              role="img"
              aria-label={`TMA breakdown: Retiring ${tma.retiring}%, Bad Speculation ${tma.badSpec}%, Frontend Bound ${tma.frontend}%, Backend Memory ${tma.backendMem}%, Backend Core ${tma.backendCore}%`}
            >
              {[
                { label: 'Retiring', pct: tma.retiring, color: 'var(--ok)' },
                { label: 'Bad Spec', pct: tma.badSpec, color: 'var(--danger)' },
                { label: 'Frontend', pct: tma.frontend, color: 'var(--purple)' },
                { label: 'Mem Bound', pct: tma.backendMem, color: 'var(--warn)' },
                { label: 'Core Bound', pct: tma.backendCore, color: 'var(--accent)' },
              ].map((seg) => (
                <div
                  key={seg.label}
                  title={`${seg.label}: ${seg.pct}%`}
                  style={{
                    width: `${seg.pct}%`,
                    background: seg.color,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    transition: reducedMotion ? 'none' : 'width 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {seg.pct >= 10 ? `${seg.pct}%` : ''}
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                gap: '0.35rem',
                marginTop: '0.45rem',
              }}
            >
              {[
                { name: 'Retiring', val: `${tma.retiring}%`, sub: 'Useful µops', color: 'var(--ok)' },
                { name: 'Bad Spec', val: `${tma.badSpec}%`, sub: 'Flushes/clears', color: 'var(--danger)' },
                { name: 'Frontend', val: `${tma.frontend}%`, sub: 'L1i/iTLB/DSB', color: 'var(--purple)' },
                { name: 'BE: Mem', val: `${tma.backendMem}%`, sub: `of ${backendTotal}% BE`, color: 'var(--warn)' },
                { name: 'BE: Core', val: `${tma.backendCore}%`, sub: 'Ports / ILP', color: 'var(--accent)' },
              ].map((item) => (
                <div
                  key={item.name}
                  style={{
                    padding: '0.32rem 0.45rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.25rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem', fontSize: '0.71rem', fontWeight: 650 }}>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 2,
                          background: item.color,
                          display: 'inline-block',
                          flexShrink: 0,
                        }}
                      />
                      {item.name}
                    </span>
                    <strong className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)' }}>
                      {item.val}
                    </strong>
                  </div>
                  <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lower Grid: PMU Telemetry + Diagnosis & Playbook */}
          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0.6rem 0.7rem' }}>
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', margin: 0 }}>
                <Activity size={13} /> Hardware PMU Telemetry (perf stat)
              </div>

              <div className="kv-list">
                <div className="kv-row">
                  <span>Instructions Per Cycle (IPC)</span>
                  <strong
                    className="mono"
                    style={{ color: isCorrectFix ? 'var(--ok)' : pmu.ipc < 1.0 ? 'var(--danger)' : 'var(--text)' }}
                  >
                    {pmu.ipc.toFixed(2)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>L3 Misses / 1K Inst (L3 MPKI)</span>
                  <strong className="mono" style={{ color: pmu.l3Mpki > 15 ? 'var(--danger)' : 'var(--text)' }}>
                    {pmu.l3Mpki.toFixed(1)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Branch Mispredicts / 1K Inst</span>
                  <strong className="mono" style={{ color: pmu.branchMpki > 10 ? 'var(--danger)' : 'var(--text)' }}>
                    {pmu.branchMpki.toFixed(1)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>L1i Misses / 1K Inst</span>
                  <strong className="mono" style={{ color: pmu.l1iMpki > 15 ? 'var(--purple)' : 'var(--text)' }}>
                    {pmu.l1iMpki.toFixed(1)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>DRAM Bound % · {pmu.extraLabel}</span>
                  <strong className="mono" style={{ color: pmu.extraAlert ? 'var(--danger)' : 'var(--ok)' }}>
                    {pmu.dramBoundPct}% · {pmu.extraValue}
                  </strong>
                </div>
              </div>

              <div
                style={{
                  padding: '0.42rem 0.55rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-code)',
                  border: '1px solid var(--border)',
                  fontSize: '0.71rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 650, marginBottom: '0.12rem', color: 'var(--text-muted)' }}>
                  <Cpu size={12} /> TMA Drill-Down (L1 → L2 → L3)
                </div>
                <div className="mono" style={{ lineHeight: 1.4 }}>
                  {workload.dominantL1} → {workload.dominantL2} → {workload.dominantL3}
                </div>
              </div>

              <div
                style={{
                  padding: '0.38rem 0.55rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-code)',
                  border: '1px solid var(--border)',
                  fontSize: '0.69rem',
                  color: 'var(--text-muted)',
                  overflowX: 'auto',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.1rem', fontWeight: 600 }}>
                  <Terminal size={12} /> Linux perf Triage Command
                </div>
                <code className="mono" style={{ whiteSpace: 'nowrap', color: 'var(--accent)' }}>
                  $ {workload.perfCommand}
                </code>
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0.6rem 0.7rem' }}>
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', margin: 0 }}>
                <Wrench size={13} />{' '}
                {isCorrectFix ? 'Observed Post-Fix Outcome' : isWrongFix ? 'Why This Intervention Missed' : 'Microarchitectural Root Cause'}
              </div>

              <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {isCorrectFix
                  ? workload.optimized.summary
                  : isWrongFix
                  ? workload.wrongBucketFeedback[intervention as Exclude<InterventionId, 'baseline'>]
                  : workload.baseline.diagnosis}
              </p>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.45rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.28rem' }}>
                  Matching Staff Playbook: {workload.playbookTitle}
                </div>
                <ol
                  style={{
                    margin: 0,
                    paddingLeft: '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.28rem',
                    fontSize: '0.76rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.44,
                  }}
                >
                  {workload.playbookSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </>
      )}
    </CustomLab>
  );
}
