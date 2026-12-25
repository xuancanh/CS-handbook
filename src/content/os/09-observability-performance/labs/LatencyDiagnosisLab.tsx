import { useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, Cpu, Search, Terminal } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type IncidentId = 'cgroup-throttle' | 'direct-reclaim' | 'futex-convoy' | 'numa-tlb';
type ToolId = 'perf' | 'runqlat' | 'offcputime' | 'numastat';

interface ToolProbeResult {
  signal: 'root-cause' | 'partial' | 'false-lead';
  verdict: string;
  command: string;
  output: string;
  interpretation: string;
}

interface IncidentProfile {
  id: IncidentId;
  shortTitle: string;
  title: string;
  symptomBanner: string;
  p99Ms: number;
  baselineP99Ms: number;
  hostCpuUtilPct: number;
  wallClock: {
    onCpuMs: number;
    runnableMs: number;
    blockedMs: number;
    blockedLabel: string;
  };
  psi: {
    cpuSome: number;
    memSome: number;
    memFull: number;
    ioSome: number;
    ioFull: number;
  };
  pmu: {
    ipc: number;
    llcMissPct: number;
    dtlbWalkPct: number;
  };
  rootCauseSummary: string;
  remediation: string;
  tools: Record<ToolId, ToolProbeResult>;
}

const INCIDENTS: IncidentProfile[] = [
  {
    id: 'cgroup-throttle',
    shortTitle: '1. cgroup cpu.max Throttling',
    title: 'Container CFS/EEVDF Bandwidth Quota Exhaustion',
    symptomBanner: 'p99 latency spiked 4 ms → 92 ms, yet host CPU is only 38% busy!',
    p99Ms: 92,
    baselineP99Ms: 4,
    hostCpuUtilPct: 38,
    wallClock: {
      onCpuMs: 6,
      runnableMs: 83,
      blockedMs: 3,
      blockedLabel: 'Blocked (I/O)',
    },
    psi: {
      cpuSome: 64.2,
      memSome: 0.1,
      memFull: 0.0,
      ioSome: 0.4,
      ioFull: 0.0,
    },
    pmu: {
      ipc: 1.84,
      llcMissPct: 4.2,
      dtlbWalkPct: 1.8,
    },
    rootCauseSummary:
      '8 worker threads burn a 2-core cgroup v2 quota (cpu.max = 200000 100000) in the first ~25 ms of each 100 ms period, then sit forcibly descheduled (throttled) for ~75 ms despite idle host cores.',
    remediation:
      'Raise or remove cpu.max limits for latency-sensitive bursty pods (rely on cpu.weight for contention), or shorten period_us cautiously; avoid pairing many threads with tight quotas.',
    tools: {
      runqlat: {
        signal: 'root-cause',
        verdict: 'ROOT CAUSE ISOLATED — Bimodal run-queue wait peaking at 64–128 ms',
        command: 'runqlat -m 1 5  &&  cat /sys/fs/cgroup/app.slice/cpu.stat',
        output: `usecs (ms)       : count    distribution
   0 -> 1        : 4120     |****************************************|
  64 -> 127      : 1842     |******************                      |
nr_periods 42100  |  nr_throttled 19840 (47.1%)  |  throttled_usec 1492810000`,
        interpretation:
          'Classic bandwidth-throttling bimodal spike near the 100 ms quota period, confirmed by cpu.stat nr_throttled and high cgroup cpu.pressure (some=64.2%).',
      },
      perf: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Code runs fast whenever it actually gets a CPU',
        command: 'perf stat -p $(pidof api-srv) -e cycles,instructions,LLC-load-misses -- sleep 5',
        output: `  12,410,920,104  cycles
  22,836,092,991  instructions              # 1.84 insn per cycle
       8,142,310  LLC-load-misses           #  4.2% of all LL-cache accesses`,
        interpretation:
          'IPC is a healthy 1.84 and cache misses are tiny. On-CPU profiling cannot see threads parked off-CPU by cgroup bandwidth throttling.',
      },
      offcputime: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Threads are TASK_RUNNING (throttled), not sleeping',
        command: 'offcputime -p $(pidof api-srv) -df 5',
        output: `  ep_poll;do_epoll_wait;__x64_sys_epoll_wait   2.9 ms (idle event loop)
  (No significant TASK_INTERRUPTIBLE / TASK_UNINTERRUPTIBLE stalls)`,
        interpretation:
          'Standard off-CPU sleep tracers filter for voluntary sleeps (S/D state); throttled threads remain runnable inside a throttled cfs_rq until quota refills.',
      },
      numastat: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Memory locality is clean across NUMA nodes',
        command: 'numastat -p $(pidof api-srv)',
        output: `                  Node 0    Node 1     Total
Private (MB)      1420.4      12.8    1433.2
numa_miss              0         0`,
        interpretation:
          '99% of allocations reside on local Node 0. NUMA placement is completely unrelated to the 83 ms scheduler wait.',
      },
    },
  },
  {
    id: 'direct-reclaim',
    shortTitle: '2. Direct Memory Reclaim Thrash',
    title: 'Synchronous Direct Reclaim & Page-Cache Thrashing',
    symptomBanner: 'p99 latency exploded 8 ms → 310 ms; system feels sluggish with heavy D-state threads.',
    p99Ms: 310,
    baselineP99Ms: 8,
    hostCpuUtilPct: 62,
    wallClock: {
      onCpuMs: 48,
      runnableMs: 14,
      blockedMs: 248,
      blockedLabel: 'Blocked (D-state Reclaim/IO)',
    },
    psi: {
      cpuSome: 6.4,
      memSome: 78.5,
      memFull: 41.8,
      ioSome: 54.6,
      ioFull: 23.9,
    },
    pmu: {
      ipc: 0.94,
      llcMissPct: 16.5,
      dtlbWalkPct: 7.4,
    },
    rootCauseSummary:
      'Working set exceeds cgroup memory.high/memory.max. Allocating threads enter __alloc_pages_slowpath() → try_to_free_pages() synchronously, evicting active executable/page-cache pages that immediately refault from NVMe (refault thrashing).',
    remediation:
      'Increase memory.high / memory.max or reduce heap/page-cache footprint; enable MGLRU (Linux 6.1+) and monitor memory.pressure full > 10% with systemd-oomd to shed load before live-lock.',
    tools: {
      offcputime: {
        signal: 'root-cause',
        verdict: 'ROOT CAUSE ISOLATED — Threads stall 248 ms inside try_to_free_pages() / folio_wait_bit',
        command: 'offcputime -p $(pidof worker) --state 2 5  # D-state (TASK_UNINTERRUPTIBLE)',
        output: `  folio_wait_bit_common -> filemap_fault -> handle_mm_fault      141.2 ms
  shrink_lruvec -> try_to_free_mem_cgroup_pages -> __alloc_pages 106.8 ms
  /proc/vmstat: pgscan_direct +482,190   workingset_refault_file +91,404`,
        interpretation:
          'Off-CPU stack traces plus memory PSI (some=78.5%, full=41.8%) prove threads are synchronously blocked in direct memory reclaim and thrashing refaults.',
      },
      perf: {
        signal: 'partial',
        verdict: 'PARTIAL SIGNAL — Shows kernel CPU burn in shrink_folio_list, misses 248 ms sleep',
        command: 'perf stat -p $(pidof worker) -e cycles,instructions,LLC-load-misses -- sleep 5',
        output: `  19,840,112,004  cycles
  18,649,705,283  instructions              # 0.94 insn per cycle
  perf top: 31% [kernel] shrink_folio_list  |  18% [kernel] __lruvec_stat_mod`,
        interpretation:
          'On-CPU sampling exposes the 48 ms spent scanning LRUs in kernel mode, but hides the 248 ms spent sleeping in D-state waiting for page writeback/refault I/O.',
      },
      runqlat: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Run-queue latency is modest (14 ms)',
        command: 'runqlat -m 1 5',
        output: `usecs (ms)       : count    distribution
   0 -> 1        : 5810     |****************************************|
   8 -> 15       :  310     |**                                      |`,
        interpretation:
          'Threads are not starving for CPU turns (cpu some = 6.4%); they are blocked in TASK_UNINTERRUPTIBLE waiting on RAM reclaim and block I/O.',
      },
      numastat: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Both nodes under global cgroup cap, not single-node skew',
        command: 'numastat -p $(pidof worker)',
        output: `                  Node 0    Node 1     Total
Private (MB)      3980.1    4012.4    7992.5  (cgroup memory.max = 8192 MB)`,
        interpretation:
          'Memory is balanced across nodes; the failure is total cgroup working-set exhaustion triggering synchronous direct reclaim.',
      },
    },
  },
  {
    id: 'futex-convoy',
    shortTitle: '3. Futex Lock Convoy',
    title: 'Application Mutex Contention & Wake-Up Storm',
    symptomBanner: 'p99 latency jumped 3 ms → 68 ms while CPU is 22% and ALL PSI metrics read ~0%!',
    p99Ms: 68,
    baselineP99Ms: 3,
    hostCpuUtilPct: 22,
    wallClock: {
      onCpuMs: 4,
      runnableMs: 7,
      blockedMs: 57,
      blockedLabel: 'Blocked (S-state futex_wait)',
    },
    psi: {
      cpuSome: 0.4,
      memSome: 0.0,
      memFull: 0.0,
      ioSome: 0.1,
      ioFull: 0.0,
    },
    pmu: {
      ipc: 1.42,
      llcMissPct: 14.1,
      dtlbWalkPct: 2.1,
    },
    rootCauseSummary:
      '64 RPC handler threads serialize on a single coarse-grained pthread_mutex protecting a shared metrics map. Threads spend 84% of wall-clock sleeping in futex(FUTEX_WAIT). Because no hardware resource is saturated, Linux PSI stays near 0%!',
    remediation:
      'Shard the mutex (per-CPU / striped locks), convert read-mostly paths to RCU / seqlock / per-thread counters, and eliminate I/O or allocations inside critical sections.',
    tools: {
      offcputime: {
        signal: 'root-cause',
        verdict: 'ROOT CAUSE ISOLATED — 57 ms/req spent in futex_wait_queue() under MetricsMap::record()',
        command: 'offcputime -p $(pidof rpc-server) -m 100 5',
        output: `  futex_wait_queue -> __futex_wait -> do_futex -> __x64_sys_futex
  -> __lll_lock_wait -> pthread_mutex_lock -> MetricsMap::record()
     Blocked time: 57.1 ms / req  (83.9% of total wall-clock!)`,
        interpretation:
          'PSI only tracks kernel hardware/cgroup resource contention (CPU/RAM/IO) — it is blind to userspace mutexes. Off-CPU flamegraphs immediately expose the exact mutex call stack.',
      },
      perf: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — CPU samples miss the 57 ms spent asleep in futex_wait',
        command: 'perf stat -p $(pidof rpc-server) -e cycles,instructions,LLC-load-misses -- sleep 5',
        output: `   6,910,402,110  cycles
   9,812,770,996  instructions              # 1.42 insn per cycle
      24,180,221  LLC-load-misses           # 14.1% (lock cacheline bouncing)`,
        interpretation:
          'On-CPU perf sampling only observes the 4 ms where threads run; slightly elevated LLC misses hint at cacheline ping-pong, but the dominant 57 ms wait is invisible on-CPU.',
      },
      runqlat: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Small 7 ms wake-up bump, not the 57 ms primary stall',
        command: 'runqlat -m 1 5',
        output: `usecs (ms)       : count    distribution
   0 -> 1        : 9120     |****************************************|
   4 -> 7        :  940     |****                                    |`,
        interpretation:
          'Woken threads experience minor run-queue queuing after mutex handoff, but 84% of request latency is spent asleep (TASK_INTERRUPTIBLE), not waiting in the run queue.',
      },
      numastat: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Balanced NUMA pages; contention is logical synchronization',
        command: 'numastat -p $(pidof rpc-server)',
        output: `                  Node 0    Node 1     Total
Private (MB)      2104.2    2088.6    4192.8
numa_miss              4         2`,
        interpretation:
          'Even on a single socket this global mutex serializes throughput. Application synchronization — not DRAM placement — is the bottleneck.',
      },
    },
  },
  {
    id: 'numa-tlb',
    shortTitle: '4. L3/TLB NUMA Remote Traffic',
    title: 'Cross-Socket NUMA Remote DRAM & 4 KiB TLB Thrashing',
    symptomBanner: 'p99 tripled 12 ms → 39 ms with 94% On-CPU time, 0% PSI, and no blocking!',
    p99Ms: 39,
    baselineP99Ms: 12,
    hostCpuUtilPct: 89,
    wallClock: {
      onCpuMs: 36.7,
      runnableMs: 1.5,
      blockedMs: 0.8,
      blockedLabel: 'Blocked (I/O)',
    },
    psi: {
      cpuSome: 1.8,
      memSome: 0.0,
      memFull: 0.0,
      ioSome: 0.0,
      ioFull: 0.0,
    },
    pmu: {
      ipc: 0.34,
      llcMissPct: 41.6,
      dtlbWalkPct: 28.4,
    },
    rootCauseSummary:
      'A 128 GiB hash index was first-touched on NUMA Node 0 using 4 KiB pages, while worker threads run on Node 1. Every pointer chase misses L2 STLB (28.4% cycles in 4-level page walks) and traverses the cross-socket UPI/xGMI interconnect (41.6% LLC misses), collapsing IPC to 0.34!',
    remediation:
      'Enable 2 MiB Transparent/Explicit Huge Pages (cuts TLB misses 512× and page-walk depth 4→3) and bind threads + memory to matching NUMA nodes (or numactl --interleave=all for shared indices).',
    tools: {
      perf: {
        signal: 'root-cause',
        verdict: 'ROOT CAUSE ISOLATED — Backend-bound stall: IPC=0.34, 41.6% LLC miss, 28.4% dTLB walk cycles',
        command: 'perf stat -p $(pidof indexd) -e cycles,instructions,LLC-load-misses,dtlb_load_misses.walk_active -- sleep 5',
        output: ` 118,420,910,331  cycles
  40,263,109,512  instructions              # 0.34 insn per cycle  <-- MEMORY STALLED!
     812,440,120  LLC-load-misses           # 41.6% of all LL-cache accesses
  33,631,538,534  dtlb_load_misses.walk_active  # 28.4% of total CPU cycles!`,
        interpretation:
          'When wall-clock is 94% On-CPU, OS scheduler tracers see nothing wrong — only hardware PMU counters reveal that the CPU spends >65% of retired cycles stalled on DRAM & page walks.',
      },
      numastat: {
        signal: 'root-cause',
        verdict: 'ROOT CAUSE ISOLATED — 126 GiB pinned on Node 0 while Node 1 cores remote-fetch',
        command: 'numastat -p $(pidof indexd)  &&  perf mem report --sort=mem',
        output: `                  Node 0      Node 1       Total
Private (MB)    129420.6      1612.2    131032.8  <-- 98.8% on Node 0!
perf mem: 79.4% Remote RAM (1 hop UPI/xGMI, ~145 ns/access vs ~75 ns local)`,
        interpretation:
          'Confirms extreme NUMA first-touch imbalance: Node 1 workers cross the inter-socket link on both L3 misses and 4-level page-table walks.',
      },
      runqlat: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Threads stay smoothly scheduled on cores (1.5 ms runq)',
        command: 'runqlat -m 1 5',
        output: `usecs (ms)       : count    distribution
   0 -> 1        : 8420     |****************************************|
   1 -> 2        :  190     |*                                       |`,
        interpretation:
          'The OS scheduler is doing its job cleanly; the bottleneck lives inside CPU microarchitecture (TLB/L3/interconnect stalls), not the run queue.',
      },
      offcputime: {
        signal: 'false-lead',
        verdict: 'LOW SIGNAL — Only 0.8 ms/req off-CPU; threads are burning cycles On-CPU',
        command: 'offcputime -p $(pidof indexd) 5',
        output: `  (Total off-CPU time < 2% of wall-clock — workload is 94% On-CPU)`,
        interpretation:
          'A CPU can report 89% utilization while doing barely 0.34 instructions/cycle — "busy" in top/mpstat includes cycles stalled waiting on remote DRAM!',
      },
    },
  },
];

const TOOL_LABELS: Array<{ id: ToolId; name: string; scope: string }> = [
  { id: 'perf', name: 'perf stat', scope: 'Hardware PMU' },
  { id: 'runqlat', name: 'runqlat / cpu.stat', scope: 'Scheduler / cgroup' },
  { id: 'offcputime', name: 'offcputime', scope: 'Off-CPU Stacks' },
  { id: 'numastat', name: 'numastat / perf mem', scope: 'NUMA Locality' },
];

export function LatencyDiagnosisLab() {
  const { reducedMotion } = useSlidePlayback();
  const [incidentId, setIncidentId] = useState<IncidentId>('cgroup-throttle');
  const [toolId, setToolId] = useState<ToolId>('perf');

  const incident = INCIDENTS.find((i) => i.id === incidentId) ?? INCIDENTS[0];
  const probe = incident.tools[toolId];

  const totalWall =
    incident.wallClock.onCpuMs + incident.wallClock.runnableMs + incident.wallClock.blockedMs;
  const onCpuPct = (incident.wallClock.onCpuMs / totalWall) * 100;
  const runnablePct = (incident.wallClock.runnableMs / totalWall) * 100;
  const blockedPct = (incident.wallClock.blockedMs / totalWall) * 100;

  const psiColor = (val: number) =>
    val >= 25 ? 'var(--danger)' : val >= 5 ? 'var(--warn)' : 'var(--ok)';

  return (
    <CustomLab
      title="Staff Production Latency, PSI & PMU Triage Console"
      badge="Interactive Incident Lab"
    >
      {/* Incident selector */}
      <div className="step-pills" role="tablist" aria-label="Production Incident Scenarios">
        {INCIDENTS.map((inc) => (
          <button
            key={inc.id}
            type="button"
            role="tab"
            aria-selected={incident.id === inc.id}
            className={`step-pill ${incident.id === inc.id ? 'active' : ''}`}
            onClick={() => setIncidentId(inc.id)}
          >
            {inc.shortTitle}
          </button>
        ))}
      </div>

      {/* Symptom Banner */}
      <div className="lab-banner lab-banner--warn" style={{ padding: '0.5rem 0.8rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
          <AlertTriangle size={15} style={{ color: 'var(--warn)', flexShrink: 0 }} />
          <span>
            <strong>Incident:</strong> {incident.symptomBanner}
          </span>
        </div>
        <div className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--text)' }}>
          p99: {incident.p99Ms} ms (base {incident.baselineP99Ms} ms) · Host CPU: {incident.hostCpuUtilPct}%
        </div>
      </div>

      {/* Wall-clock stacked decomposition */}
      <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '0.4rem',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <span className="panel-box-title" style={{ margin: 0 }}>
            Request Wall-Clock Decomposition ({totalWall.toFixed(1)} ms p99)
          </span>
          <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.75rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ color: 'var(--accent)', fontWeight: 650 }}>
              ● On-CPU: {incident.wallClock.onCpuMs} ms ({onCpuPct.toFixed(0)}%)
            </span>
            <span className="mono" style={{ color: 'var(--warn)', fontWeight: 650 }}>
              ● Runnable/Throttled: {incident.wallClock.runnableMs} ms ({runnablePct.toFixed(0)}%)
            </span>
            <span className="mono" style={{ color: 'var(--purple)', fontWeight: 650 }}>
              ● {incident.wallClock.blockedLabel}: {incident.wallClock.blockedMs} ms ({blockedPct.toFixed(0)}%)
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            height: 22,
            borderRadius: 6,
            overflow: 'hidden',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
          }}
          aria-label="Wall-clock latency breakdown bar"
        >
          <div
            style={{
              width: `${onCpuPct}%`,
              background: 'var(--accent)',
              transition: reducedMotion ? 'none' : 'width 0.25s ease',
            }}
            title={`On-CPU: ${incident.wallClock.onCpuMs} ms`}
          />
          <div
            style={{
              width: `${runnablePct}%`,
              background: 'var(--warn)',
              transition: reducedMotion ? 'none' : 'width 0.25s ease',
            }}
            title={`Runnable / Throttled: ${incident.wallClock.runnableMs} ms`}
          />
          <div
            style={{
              width: `${blockedPct}%`,
              background: 'var(--purple)',
              transition: reducedMotion ? 'none' : 'width 0.25s ease',
            }}
            title={`${incident.wallClock.blockedLabel}: ${incident.wallClock.blockedMs} ms`}
          />
        </div>
      </div>

      {/* PSI + PMU 2-column telemetry */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Activity size={13} /> Linux PSI (/proc/pressure &amp; cgroup v2 · avg10)
          </div>
          <div className="kv-list" style={{ fontSize: '0.78rem' }}>
            {(
              [
                ['cpu some', incident.psi.cpuSome],
                ['memory some', incident.psi.memSome],
                ['memory full', incident.psi.memFull],
                ['io some', incident.psi.ioSome],
                ['io full', incident.psi.ioFull],
              ] as const
            ).map(([label, val]) => (
              <div
                key={label}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '94px 1fr 52px',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                  {label}
                </span>
                <div
                  style={{
                    height: 10,
                    borderRadius: 4,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(100, Math.max(val > 0 ? 3 : 0, val))}%`,
                      height: '100%',
                      background: psiColor(val),
                      transition: reducedMotion ? 'none' : 'width 0.25s ease',
                    }}
                  />
                </div>
                <strong className="mono" style={{ textAlign: 'right', color: psiColor(val) }}>
                  {val.toFixed(1)}%
                </strong>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Cpu size={13} /> Hardware PMU Counters (perf stat)
          </div>
          <div className="kv-list" style={{ fontSize: '0.79rem' }}>
            <div className="kv-row">
              <span>CPU IPC (insns / cycle)</span>
              <strong
                className="mono"
                style={{
                  color:
                    incident.pmu.ipc < 0.7
                      ? 'var(--danger)'
                      : incident.pmu.ipc < 1.1
                      ? 'var(--warn)'
                      : 'var(--ok)',
                }}
              >
                {incident.pmu.ipc.toFixed(2)} {incident.pmu.ipc < 0.7 ? '(stalled!)' : '(healthy)'}
              </strong>
            </div>
            <div className="kv-row">
              <span>LLC-load-misses %</span>
              <strong
                className="mono"
                style={{
                  color:
                    incident.pmu.llcMissPct > 25
                      ? 'var(--danger)'
                      : incident.pmu.llcMissPct > 12
                      ? 'var(--warn)'
                      : 'var(--ok)',
                }}
              >
                {incident.pmu.llcMissPct.toFixed(1)}%
              </strong>
            </div>
            <div className="kv-row">
              <span>dtlb_load_misses.walk_active</span>
              <strong
                className="mono"
                style={{
                  color:
                    incident.pmu.dtlbWalkPct > 15
                      ? 'var(--danger)'
                      : incident.pmu.dtlbWalkPct > 6
                      ? 'var(--warn)'
                      : 'var(--ok)',
                }}
              >
                {incident.pmu.dtlbWalkPct.toFixed(1)}% cycles
              </strong>
            </div>
            <div
              style={{
                marginTop: '0.3rem',
                paddingTop: '0.35rem',
                borderTop: '1px solid var(--border)',
                fontSize: '0.76rem',
                color: 'var(--text-muted)',
              }}
            >
              <strong>Rule of thumb:</strong> CPU IPC (insns/cycle) &lt; 0.7 = backend/memory-stalled; PSI = 0% + high Blocked
              = userspace lock / RPC wait!
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic Tool Probe */}
      <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '0.55rem',
          }}
        >
          <span className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Search size={13} /> Run Diagnostic Tool to Isolate Root Cause
          </span>
          <div className="prim-controls">
            {TOOL_LABELS.map((t) => {
              const isSelected = toolId === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`step-btn ${isSelected ? 'primary' : ''}`}
                  onClick={() => setToolId(t.id)}
                  title={`${t.name} (${t.scope})`}
                >
                  <Terminal size={12} />
                  <span>{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Verdict strip */}
        <div
          className={`lab-banner ${
            probe.signal === 'root-cause'
              ? 'lab-banner--ok'
              : probe.signal === 'partial'
              ? 'lab-banner--warn'
              : 'lab-banner--danger'
          }`}
          style={{ padding: '0.45rem 0.75rem', marginBottom: '0.5rem', fontSize: '0.79rem' }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 650 }}>
            {probe.signal === 'root-cause' ? (
              <CheckCircle2 size={14} style={{ color: 'var(--ok)', flexShrink: 0 }} />
            ) : (
              <AlertTriangle
                size={14}
                style={{
                  color: probe.signal === 'partial' ? 'var(--warn)' : 'var(--danger)',
                  flexShrink: 0,
                }}
              />
            )}
            {probe.verdict}
          </span>
        </div>

        <pre
          className="mono"
          style={{
            margin: '0 0 0.5rem',
            padding: '0.55rem 0.7rem',
            borderRadius: 6,
            background: 'var(--bg-code)',
            border: '1px solid var(--border)',
            fontSize: '0.74rem',
            lineHeight: 1.5,
            overflowX: 'auto',
            color: 'var(--text)',
          }}
        >
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>$ {probe.command}</span>
          {'\n'}
          {probe.output}
        </pre>

        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          <strong>Analysis:</strong> {probe.interpretation}{' '}
          {probe.signal === 'root-cause' && (
            <span style={{ color: 'var(--ok)' }}>
              <strong>Fix:</strong> {incident.remediation}
            </span>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
