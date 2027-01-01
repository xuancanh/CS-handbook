import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { LatencyDiagnosisLab } from './labs/LatencyDiagnosisLab';

function ObservabilityStackSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four-layer Linux observability stack from always-on kernel counters to hardware PMU sampling, dynamic eBPF and ftrace tracing, and post-mortem forensics"
    >
      <defs>
        <marker id="obsStackArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left vertical progression bar */}
      <line x1="28" y1="26" x2="28" y2="202" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#obsStackArrow)" />
      <text
        x="16"
        y="114"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="var(--accent)"
        transform="rotate(-90 16 114)"
      >
        DRILL DOWN (HIGHER DETAIL)
      </text>

      {/* Layer 1: Always-On Counters */}
      <rect x="46" y="10" width="546" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="60" y="29" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Always-On Kernel Counters (~0% overhead) — Section 11.1
      </text>
      <text x="60" y="45" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        /proc/* · /sys/fs/cgroup · Linux PSI · mpstat · vmstat · iostat · sar
      </text>
      <rect x="604" y="10" width="206" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="707" y="29" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Question Answered
      </text>
      <text x="707" y="44" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Which resource has pressure?
      </text>

      {/* Layer 2: PMU Hardware Sampling */}
      <rect x="46" y="62" width="546" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="60" y="81" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Hardware PMU Sampling (&lt;1% overhead) — Section 11.1.2
      </text>
      <text x="60" y="97" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        perf stat (IPC, LLC, dTLB, TMA) · perf record -F 99 -g (Flamegraphs)
      </text>
      <rect x="604" y="62" width="206" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="707" y="81" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Question Answered
      </text>
      <text x="707" y="96" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Which functions &amp; CPU stalls?
      </text>

      {/* Layer 3: Dynamic Tracing */}
      <rect x="46" y="114" width="546" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="60" y="133" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Dynamic In-Kernel Tracing (~1–2% budgeted) — Section 11.2
      </text>
      <text x="60" y="149" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        eBPF (tp_btf, fentry, kprobe, uprobe) · ftrace function_graph · runqlat / offcputime
      </text>
      <rect x="604" y="114" width="206" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="707" y="133" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Question Answered
      </text>
      <text x="707" y="148" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Exact per-event latency &amp; sleeps?
      </text>

      {/* Layer 4: Forensics & Sanitizers */}
      <rect x="46" y="166" width="546" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="60" y="185" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        4. Crash Forensics &amp; Runtime Sanitizers — Section 11.3
      </text>
      <text x="60" y="201" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Kernel Oops/dmesg · kdump/crash · Lockdep · KASAN/MTE/KFENCE · KCSAN
      </text>
      <rect x="604" y="166" width="206" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="707" y="185" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Question Answered
      </text>
      <text x="707" y="200" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Why did Ring 0 crash or wedge?
      </text>
    </svg>
  );
}

function PsiTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-thread Linux PSI timeline illustrating some as union of stall intervals and full as intersection where all non-idle tasks stall simultaneously"
    >
      {/* Background container */}
      <rect x="8" y="8" width="804" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Header */}
      <text x="24" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Linux PSI Math Over a 10-Second Window (avg10) — Two Runnable Tasks
      </text>
      <text x="796" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        t = 0s → 10s
      </text>

      {/* Grid lines */}
      {[140, 260, 380, 500, 620, 740].map((x, idx) => (
        <g key={x}>
          <line x1={x} y1="42" x2={x} y2="162" stroke="var(--border)" strokeDasharray="3 3" />
          <text x={x} y="176" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {idx * 2}s
          </text>
        </g>
      ))}

      {/* Row 1: Thread A */}
      <text x="24" y="65" fontSize="10.5" fontWeight="650" fill="var(--text)">
        Thread A
      </text>
      <rect x="140" y="48" width="120" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="200" y="64" textAnchor="middle" fontSize="9.5" fill="var(--ok)">Running</text>

      <rect x="260" y="48" width="240" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="380" y="64" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--danger)">Stalled (Direct Reclaim)</text>

      <rect x="500" y="48" width="240" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="620" y="64" textAnchor="middle" fontSize="9.5" fill="var(--ok)">Running</text>

      {/* Row 2: Thread B */}
      <text x="24" y="101" fontSize="10.5" fontWeight="650" fill="var(--text)">
        Thread B
      </text>
      <rect x="140" y="84" width="240" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="260" y="100" textAnchor="middle" fontSize="9.5" fill="var(--ok)">Running</text>

      <rect x="380" y="84" width="240" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="500" y="100" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--danger)">Stalled (Direct Reclaim)</text>

      <rect x="620" y="84" width="120" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="680" y="100" textAnchor="middle" fontSize="9.5" fill="var(--ok)">Running</text>

      {/* Row 3: PSI some (Union) */}
      <text x="24" y="133" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        PSI some
      </text>
      <rect x="260" y="118" width="360" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="440" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Union (≥1 task stalled): 6s / 10s = 60.0%
      </text>

      {/* Row 4: PSI full (Intersection) */}
      <text x="24" y="159" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        PSI full
      </text>
      <rect x="380" y="144" width="120" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="440" y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Intersection (ALL): 20%
      </text>

      {/* Legend note */}
      <text x="410" y="191" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">
        some = latency impact (at least 1 task blocked)  ·  full = total stall (0% productive CPU progress → thrashing!)
      </text>
    </svg>
  );
}

function TopDownTmaSvg() {
  return (
    <svg
      viewBox="0 0 820 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Intel and AMD Top-Down Microarchitecture Analysis 4-way pipeline slot tree"
    >
      {/* Root: 100% Pipeline Slots */}
      <rect x="240" y="8" width="340" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="410" y="25" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        100% Superscalar Pipeline Slots (4–6 slots/cycle)
      </text>
      <text x="410" y="39" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        perf stat --topdown (Yasin, ISPASS 2014)
      </text>

      {/* Tree branches Level 1 */}
      <line x1="410" y1="44" x2="108" y2="68" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="410" y1="44" x2="306" y2="68" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="410" y1="44" x2="504" y2="68" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="410" y1="44" x2="706" y2="68" stroke="var(--danger)" strokeWidth="1.8" />

      {/* 1. Retiring */}
      <rect x="14" y="68" width="186" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="107" y="87" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Retiring (Good!)
      </text>
      <text x="107" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Useful µops completed.
      </text>
      <text x="107" y="119" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Optimize via SIMD /
      </text>
      <text x="107" y="132" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        better algorithms.
      </text>

      {/* 2. Bad Speculation */}
      <rect x="212" y="68" width="186" height="72" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="305" y="87" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. Bad Speculation
      </text>
      <text x="305" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Branch mispredicts &amp;
      </text>
      <text x="305" y="119" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        pipeline flushes (~15–20 cyc).
      </text>
      <text x="305" y="132" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Fix: branchless CMOV.
      </text>

      {/* 3. Frontend Bound */}
      <rect x="410" y="68" width="186" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="503" y="87" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Frontend Bound
      </text>
      <text x="503" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Instruction fetch/decode
      </text>
      <text x="503" y="119" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        starved (iCache / iTLB misses).
      </text>
      <text x="503" y="132" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Fix: PGO / BOLT / huge text.
      </text>

      {/* 4. Backend Bound */}
      <rect x="608" y="68" width="198" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="707" y="87" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        4. Backend Bound
      </text>
      <text x="707" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Execution units or memory
      </text>
      <text x="707" y="119" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        subsystem cannot accept µops.
      </text>
      <text x="707" y="132" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--danger)">
        Most common server bottleneck!
      </text>

      {/* Level 2 split under Backend Bound */}
      <line x1="660" y1="140" x2="495" y2="164" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="752" y1="140" x2="725" y2="164" stroke="var(--accent)" strokeWidth="1.5" />

      <rect x="356" y="164" width="278" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="495" y="181" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Memory Bound (DRAM / L3 / dTLB)
      </text>
      <text x="495" y="196" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Pointer chasing, L3 misses, NUMA,
      </text>
      <text x="495" y="208" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        and 4 KiB TLB page walks
      </text>
      <text x="495" y="222" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fix: 2 MiB Huge Pages · NUMA pin
      </text>
      <text x="495" y="233" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        · cache-friendly struct layout
      </text>

      <rect x="644" y="164" width="162" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="725" y="181" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Core Bound (Ports)
      </text>
      <text x="725" y="196" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        ALU (logic) / divider /
      </text>
      <text x="725" y="208" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        execution port saturation
      </text>
      <text x="725" y="222" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fix: break dep chains
      </text>
      <text x="725" y="233" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        to increase ILP
      </text>
    </svg>
  );
}

function FlamegraphComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of On-CPU sampling flamegraph versus Off-CPU scheduler trace flamegraph with alphabetical X-axis rule"
    >
      {/* Top golden rule banner */}
      <rect x="12" y="4" width="796" height="24" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="410" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        #1 Flamegraph Rule: X-axis is ALPHABETICAL (merged sample proportion), NOT chronological time! Y-axis = call-stack depth (top = leaf).
      </text>

      {/* Left panel: On-CPU Flamegraph */}
      <rect x="12" y="34" width="388" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="56" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        On-CPU Flamegraph (perf record -F 99 -g)
      </text>
      <text x="206" y="72" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Width = % of CPU cycles while thread is RUNNING on a core
      </text>

      {/* Stacked hot frames (bottom-up) */}
      <rect x="28" y="228" width="356" height="26" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="206" y="245" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        all (100% sampled On-CPU cycles)
      </text>

      <rect x="28" y="198" width="230" height="26" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="143" y="215" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        handle_rpc() (64%)
      </text>
      <rect x="262" y="198" width="122" height="26" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="323" y="215" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        kernel_net (34%)
      </text>

      <rect x="28" y="168" width="164" height="26" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="110" y="185" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        json_parse() (42%)
      </text>
      <rect x="196" y="168" width="62" height="26" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="227" y="185" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        zstd 21%
      </text>
      <rect x="262" y="168" width="122" height="26" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="323" y="185" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        tcp_sendmsg()
      </text>

      <rect x="28" y="138" width="164" height="26" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="110" y="155" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        hash_probe() ← Plateau!
      </text>

      <rect x="28" y="88" width="356" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="206" y="104" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text)">
        Blind spot: ZERO visibility into sleeping / blocked threads
      </text>
      <text x="206" y="119" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Pair with PMU events (-e LLC-load-misses) to see WHY cycles stalled
      </text>

      {/* Right panel: Off-CPU Flamegraph */}
      <rect x="420" y="34" width="388" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="614" y="56" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Off-CPU Flamegraph (scheduler-switch tracer)
      </text>
      <text x="614" y="72" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Width = total wall-clock time thread was BLOCKED off-CPU
      </text>

      <rect x="436" y="228" width="356" height="26" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="614" y="245" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        all (100% blocked / off-CPU wall time)
      </text>

      <rect x="436" y="198" width="202" height="26" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="537" y="215" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        pthread_mutex_lock (60%)
      </text>
      <rect x="642" y="198" width="150" height="26" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="717" y="215" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        fsync() (38%)
      </text>

      <rect x="436" y="168" width="202" height="26" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="537" y="185" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        __x64_sys_futex()
      </text>
      <rect x="642" y="168" width="150" height="26" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="717" y="185" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        jbd2_log_wait_commit
      </text>

      <rect x="436" y="138" width="202" height="26" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="537" y="155" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        futex_wait_queue() ← Lock!
      </text>
      <rect x="642" y="138" width="150" height="26" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="717" y="155" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        io_schedule() ← Disk
      </text>

      <rect x="436" y="88" width="356" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="614" y="104" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text)">
        Captures exact stacks where threads deschedule &amp; sleep
      </text>
      <text x="614" y="119" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        jbd2 = ext4 journal · io_schedule = disk I/O sleep (filter idle)
      </text>
    </svg>
  );
}

export const performanceMethodologyTopic: Topic = {
  id: 'performance-methodology',
  number: '11.1',
  title: 'Performance Methodology, PMU Counters & Latency Decomposition',
  summary:
    'Orient on the 4-layer Linux observability stack, apply Brendan Gregg’s USE method and Little’s Law queueing math, decompose request latency into On-CPU, Runnable, and Blocked buckets via PSI and hardware PMU counters, and master flamegraphs & Top-Down TMA.',
  status: 'ready',
  sections: [
    {
      id: 'use-method-and-queueing-theory',
      number: '11.1.1',
      title: 'The Observability Stack, USE Method & Queueing Latency Knee',
      depth: 'mechanism',
      summary:
        'See how Linux’s four observability layers fit together, replace ad-hoc debugging with Brendan Gregg’s USE checklist, and derive why tail latency explodes past ~80% utilization.',
      prerequisites: ['Chapter 3 (CPU Scheduling)', 'Chapter 7 (I/O & Interrupts)', 'Chapter 9 (cgroups)'],
      terms: ['observability stack', 'strace overhead', 'USE method', 'Utilization', 'Saturation', 'Errors', 'Little’s Law', 'Kendall notation', 'M/M/1 queue', 'queueing knee', 'Kingman VUT', 'Coordinated Omission'],
      slides: [
        {
          id: 'observability-stack-overview',
          title: 'The Linux Observability Stack: From Always-On Counters to Post-Mortem Forensics',
          subtitle: 'Before touching a profiler, pick the lowest-overhead layer that can falsify your hypothesis.',
          tag: 'Chapter Roadmap',
          takeaway: 'Start at Layer 1 (~0% kernel counters & PSI), drill down to Layer 2 (PMU sampling) or Layer 3 (eBPF/ftrace) — and never run strace on a hot production service!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ObservabilityStackSvg />
              <div className="panel-box" style={{ padding: '0.5rem 0.8rem', borderLeft: '4px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                  On-Canvas Stack Glossary (Zero-External-Lookup)
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Layer 1–2:</strong> <strong>PSI</strong> = Pressure Stall Information (% time tasks wait on CPU/RAM/I/O) ·{' '}
                  <strong>PMU</strong> = hardware Performance Monitoring Unit · <strong>TMA</strong> = Top-Down Microarchitecture Analysis.{' '}
                  <strong>Layer 3 (eBPF hooks):</strong> <code>tp_btf</code> = typed static tracepoint · <code>fentry</code> = direct function-entry trampoline ·{' '}
                  <code>kprobe</code> / <code>uprobe</code> = dynamic kernel / userspace breakpoint probes.{' '}
                  <strong>Layer 4 (Forensics):</strong> <code>kdump</code> = kexec crash RAM capture · <strong>Lockdep</strong> = runtime lock-order deadlock prover ·{' '}
                  <strong>KASAN</strong> (Kernel Address Sanitizer), <strong>MTE</strong> (ARM64 Memory Tagging Extension), <strong>KFENCE</strong> (sampling guard-page slab detector), <strong>KCSAN</strong> (Kernel Concurrency Sanitizer for data races).
                </div>
              </div>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)', padding: '0.55rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                  Why strace Kills Production Services (ptrace SIGTRAP Storms)
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <code>strace</code> uses <code>ptrace()</code> to halt the target thread with a <code>SIGTRAP</code>{' '}
                  signal <strong>twice per syscall</strong> (entry + exit), forcing two extra context switches into the
                  tracer process every single time — imposing <strong>10×–100× slowdown</strong>. Modern Staff engineers
                  use in-kernel <strong>eBPF</strong> (Section 11.2) or <strong>ftrace</strong> (Section 11.3.1) instead:
                  zero process stops, ~20 ns overhead!
                </p>
              </div>
            </div>
          ),
          terms: ['observability stack', 'ptrace', 'strace', 'SIGTRAP', 'PMU', 'eBPF', 'ftrace'],
          notes: (
            <>
              <p>
                This capstone chapter synthesizes Chapters 1–10 into a disciplined production-triage workflow.
                Notice the progression across our three topics:
              </p>
              <ul>
                <li>
                  <strong>Topic 11.1 (Counters, Queueing &amp; PMU):</strong> Use zero-overhead OS counters,
                  Little’s Law, Linux PSI (Pressure Stall Information), and hardware PMU (Performance Monitoring
                  Unit) sampling to pinpoint <em>which layer</em> owns the latency.
                </li>
                <li>
                  <strong>Topic 11.2 (Dynamic Tracing &amp; eBPF):</strong> Attach safe, JIT-compiled in-kernel
                  tracers dynamically without stopping processes or loading risky kernel modules.
                </li>
                <li>
                  <strong>Topic 11.3 (Kernel Forensics &amp; Sanitizers):</strong> Decode Kernel Oops/Panics,
                  capture post-mortem RAM via <code>kdump</code>, run live <code>ftrace</code> call graphs,
                  and prevent/triage OOM kills, lockups, RCU stalls, and NUMA pathologies.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'use-method-framework',
          title: 'Brendan Gregg’s USE Method: Systematic Resource Triage',
          subtitle: 'For every physical or virtual resource in the system, inspect three orthogonal signals before guessing.',
          tag: 'Methodology',
          fragments: 2,
          takeaway: 'Never stop at Utilization: a resource at 50% average utilization can still suffer severe micro-burst Saturation or silent hardware Errors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      U — Utilization
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Fraction of time a resource is busy servicing work (or fraction of capacity consumed, e.g., RAM).
                    </p>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      mpstat -P ALL · free -m · iostat -xz · sar -n DEV
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      S — Saturation
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Extra work queued, waiting, or throttled because the resource cannot service it immediately.
                    </p>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      PSI (/proc/pressure/*) · vmstat si/so · iostat aqu-sz
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      E — Errors
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hardware, driver, or protocol faults triggering silent retries, packet drops, or failovers.
                    </p>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      dmesg · ethtool -S · nvme smart-log · edac-util
                    </div>
                  </div>
                </Fragment>
              </div>

              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Production USE Resource Checklist (Linux — every tool/signal defined)
                </div>
                <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                  <thead>
                    <tr>
                      <th>Resource</th>
                      <th>Utilization</th>
                      <th>Saturation (Queueing / Stalls)</th>
                      <th>Errors (Hardware / Driver Faults)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 600 }}>CPU</td>
                      <td><code>mpstat -P ALL</code> (per-core %usr/%sys)</td>
                      <td><code>cpu.pressure</code> (PSI = Pressure Stall Info, Section 11.1.2), <code>runqlat</code> (eBPF wait)</td>
                      <td>Machine Check Exceptions (<code>mcelog</code>)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 600 }}>Memory</td>
                      <td><code>free</code> / cgroup <code>memory.current</code></td>
                      <td><code>memory.pressure</code>, <code>vmstat si/so</code> (swap), <code>pgscan_direct</code> (sync reclaim)</td>
                      <td><code>edac-util</code> (ECC = Error-Correcting Code DRAM errors), OOM kills</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 600 }}>Storage</td>
                      <td><code>iostat -xz</code> (%util, r/w IOPS)</td>
                      <td><code>io.pressure</code>, <code>aqu-sz</code> (avg queue depth)</td>
                      <td><code>nvme smart-log</code>, blk-mq timeouts</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 600 }}>Network</td>
                      <td><code>sar -n DEV</code> (%ifutil, packets/s)</td>
                      <td><code>/proc/net/softnet_stat</code> (RX drops), TCP retrans</td>
                      <td><code>ethtool -S</code> (<code>rx_missed</code> ring drops, CRC)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 600 }}>Interconnect</td>
                      <td><code>perf stat</code> UPI (Intel) / xGMI (AMD) / PCIe bw</td>
                      <td><code>perf mem</code> remote-NUMA latency, L3 stalls</td>
                      <td>PCIe AER (Advanced Error Reporting) logs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          terms: ['USE method', 'Utilization', 'Saturation', 'Errors', 'RED method', 'interconnect', 'pgscan_direct', 'aqu-sz'],
          notes: (
            <>
              <p>
                Most engineers debug incidents using the <em>Streetlight Anti-Method</em>: running{' '}
                <code>top</code>, seeing 40% CPU, and randomly tweaking thread pools or garbage-collector flags.
                Brendan Gregg’s <strong>USE Method</strong> turns performance triage into an exhaustive traversal
                over every hardware and virtual component: <em>for every resource, check Utilization, Saturation,
                and Errors.</em>
              </p>
              <Callout kind="invariant" title="USE (Resources) vs. RED (Requests)">
                Combine <strong>RED</strong> (<em>Rate, Errors, Duration</em> — Tom Wilkie) at the RPC/service
                boundary to detect user-facing pain, then drop immediately into <strong>USE</strong> across
                CPU, Memory, Storage, Network, and Interconnect (UPI/xGMI/PCIe) to isolate the physical or
                cgroup bottleneck.
              </Callout>
              <p>
                Watch out for two subtle traps in Linux metrics: (1) <strong><code>iostat %util</code></strong>{' '}
                reports 100% as soon as <em>one</em> request is in flight on an NVMe drive capable of 64+
                parallel queues — so <code>%util=100%</code> does <em>not</em> mean an NVMe SSD is saturated;
                watch <code>await</code>, <code>aqu-sz</code> (average queue size), and <code>io.pressure</code>{' '}
                (Linux PSI, covered in Section 11.1.2) instead. (2) <strong><code>top</code> CPU%</strong> counts
                stalled cycles waiting on remote DRAM as "busy CPU" — only hardware <strong>PMU</strong>{' '}
                (Performance Monitoring Unit) <strong>CPU IPC</strong> (Instructions Per Cycle, distinct from
                Inter-Process Communication; covered in Section 11.1.2) distinguishes productive compute from memory stalls!
              </p>
            </>
          ),
          references: [
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd ed.)',
              authors: 'Brendan Gregg',
              venue: 'Addison-Wesley',
              year: 2020,
              note: 'Definitive reference for the USE method, Linux observability tools, flamegraphs, and BPF.',
            },
          ],
        },
        {
          id: 'littles-law-and-mm1-derivation',
          title: 'Worked Derivation: Little’s Law, Kendall’s M/M/1 & the Latency Knee',
          subtitle: 'From distribution-free concurrency math to why pushing utilization from 85% to 95% triples queueing latency.',
          tag: 'Worked Derivation',
          takeaway: 'Little’s Law (L = λW) bounds every connection pool; in an M/M/1 queue, latency scales as 1/(1 − ρ) so halving headroom doubles latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.8rem', borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Kendall’s Notation (A / S / c):</strong>{' '}
                  <strong>A</strong> = arrival process, <strong>S</strong> = service-time distribution,{' '}
                  <strong>c</strong> = parallel servers.{' '}
                  <code>M/M/1</code> = <strong>M</strong>arkovian (memoryless Poisson arrivals &amp; exponential service),{' '}
                  <strong>1</strong> server. <code>M/M/k</code> = <em>k</em> servers sharing one queue;{' '}
                  <code>G/G/1</code> = <strong>G</strong>eneral (arbitrary bursty/heavy-tailed) distributions.
                </div>
              </div>

              <Derivation
                title="From Little’s Law + PASTA to M/M/1, Pollaczek–Khinchin (M/G/1) & the Knee"
                steps={[
                  {
                    label: '1. Little’s Law (conservation invariant under stability)',
                    tex: 'L = \\lambda \\cdot W',
                    note: 'Holds for ANY arrival/service distribution provided the system is stable and rate-conserving: asymptotic arrival rate equals departure rate (no unbounded queue growth), and finite means L, W exist in a stationary/empty-return regime.',
                  },
                  {
                    label: '2. M/M/1 latency via PASTA + exponential memorylessness',
                    tex: '\\rho = \\lambda S < 1; \\quad W = S + L \\cdot S = S + (\\lambda W)S \\implies W = \\frac{S}{1 - \\rho}',
                    note: 'PASTA (Poisson Arrivals See Time Averages) gives mean backlog L; ONLY because exponential service is memoryless does the residual work of the in-service job also equal S. Headroom (1 − ρ) sits in the denominator!',
                  },
                  {
                    label: '3. M/G/1 Pollaczek–Khinchin (general service variance bridges to Kingman)',
                    tex: 'W_q = \\frac{\\lambda \\mathbb{E}[S^2]}{2(1 - \\rho)} = \\left(\\frac{1 + C_s^2}{2}\\right)\\left(\\frac{\\rho}{1 - \\rho}\\right) S',
                    note: 'For non-memoryless service (G), residual work depends on the 2nd moment E[S²], scaling queue wait by (1 + C_s²)/2 where C_s² = Var[S]/S² (bridges directly to Kingman’s G/G/1 VUT!).',
                  },
                  {
                    label: '4. Evaluate the latency knee: 85% → 95% utilization (+10 pts)',
                    tex: '\\frac{W(\\rho=0.95)}{W(\\rho=0.85)} = \\frac{S / 0.05}{S / 0.15} = \\frac{20\\,S}{6.67\\,S} = 3.0\\times \\text{ latency jump!}',
                    note: 'Adding just 10 percentage points cuts remaining headroom by 3× (15% → 5%), instantly tripling mean latency — and exploding p99 even harder when C_s² > 1.',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                  Worked Capacity Sanity Check (Little’s Law on a Database Connection Pool)
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Target: <code>λ = 20,000 req/s</code> at mean DB query latency <code>W = 5 ms (0.005 s)</code> →{' '}
                  required mean concurrency{' '}
                  <strong className="mono" style={{ color: 'var(--text)' }}>L = 20,000 × 0.005 = 100</strong>{' '}
                  in-flight queries. If your connection pool is capped at <strong>32 connections</strong>, achieving
                  20,000 req/s at 5 ms is <em>mathematically impossible</em> (max throughput is{' '}
                  <code>32 / 0.005 = 6,400 req/s</code>) — excess requests queue outside the pool!
                </div>
              </div>
            </div>
          ),
          terms: ['Little’s Law', 'Kendall notation', 'M/M/1', 'PASTA', 'utilization', 'queueing knee', 'Kingman VUT'],
          notes: (
            <>
              <p>
                Notice how cleanly the 2-line PASTA derivation connects Little’s Law to the M/M/1 queueing formula:
                because exponential service times are memoryless, the remaining service time of the job currently
                running has the same mean <MathFormula tex="S" /> as every queued job behind it, so an arrival
                finding <MathFormula tex="L" /> jobs in the system waits <MathFormula tex="L \cdot S" /> in queue
                plus its own <MathFormula tex="S" />. Substituting <MathFormula tex="L = \lambda W" /> immediately
                yields <MathFormula tex="W = S / (1 - \rho)" /> and queueing wait{' '}
                <MathFormula tex="W_q = W - S = S \cdot \frac{\rho}{1 - \rho}" />.
              </p>
              <Callout kind="production" title="Pollaczek–Khinchin & Kingman’s VUT: Why Production p99 Explodes Earlier">
                Real traffic is neither Poisson nor exponential. Notice how the exact <code>M/G/1</code>{' '}
                <strong>Pollaczek–Khinchin</strong> formula (<MathFormula tex="C_a^2 = 1" />) generalizes cleanly into{' '}
                <strong>Kingman’s VUT approximation</strong> for a general <code>G/G/1</code> queue:
                <div style={{ margin: '0.45rem 0' }}>
                  <MathFormula
                    tex="W_q \approx \left(\frac{C_a^2 + C_s^2}{2}\right) \cdot \left(\frac{\rho}{1 - \rho}\right) \cdot S"
                    display
                  />
                </div>
                Here <MathFormula tex="C^2 = \text{Var} / \text{Mean}^2" /> is the{' '}
                <strong>squared coefficient of variation</strong> (equal to 1 for exponential/Poisson):{' '}
                <MathFormula tex="C_a^2" /> captures arrival burstiness and <MathFormula tex="C_s^2" /> captures
                service-time variance (e.g., GC pauses or occasional disk misses). Heavy-tailed service times (
                <MathFormula tex="C_s^2 \gg 1" />) amplify the <MathFormula tex="\rho/(1-\rho)" /> knee
                dramatically — which is why production SLO services typically autoscale around{' '}
                <strong>60%–70%</strong> CPU utilization rather than 95%.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λ W',
              authors: 'John D. C. Little',
              venue: 'Operations Research, Vol. 9, No. 3',
              year: 1961,
            },
            {
              label: 'Performance Modeling and Design of Computer Systems: Queueing Theory in Action',
              authors: 'Mor Harchol-Balter',
              venue: 'Cambridge University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'queueing-knee-chart',
          title: 'Visualizing the Hockey-Stick Knee & Tail-Latency Measurement Traps',
          subtitle: 'Mean M/M/1 residence time W / S = 1 / (1 − ρ) as utilization approaches saturation — plus two Staff benchmarking pitfalls.',
          tag: 'Cost Model',
          takeaway: 'Going from 50% → 70% costs +1.33× service time; going from 90% → 98% costs +40× — and bad load generators or averaged p99 dashboards completely hide it!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="M/M/1 Residence-Time Multiplier W / S = 1 / (1 − ρ)"
                defaultScale="linear"
                items={[
                  { label: 'ρ = 50% utilization', sublabel: '50% headroom', value: 2.0, displayValue: '2.0× S', tone: 'ok' },
                  { label: 'ρ = 70% utilization', sublabel: '30% headroom', value: 3.33, displayValue: '3.3× S', tone: 'ok' },
                  { label: 'ρ = 80% utilization', sublabel: '20% headroom (knee begins)', value: 5.0, displayValue: '5.0× S', tone: 'accent' },
                  { label: 'ρ = 85% utilization', sublabel: '15% headroom', value: 6.67, displayValue: '6.7× S', tone: 'warn' },
                  { label: 'ρ = 90% utilization', sublabel: '10% headroom', value: 10.0, displayValue: '10.0× S', tone: 'warn' },
                  { label: 'ρ = 95% utilization', sublabel: '5% headroom (3× worse than 85%!)', value: 20.0, displayValue: '20.0× S', tone: 'danger' },
                  { label: 'ρ = 98% utilization', sublabel: '2% headroom (collapse)', value: 50.0, displayValue: '50.0× S', tone: 'danger' },
                ]}
                footnote="Toggle Linear vs. Log₁₀ scale. Multi-server M/M/k pools (k cores sharing one queue) soften the knee via statistical multiplexing, but per-core pinning, lock serialization, or cgroup throttling restores sharp single-queue behavior."
              />

              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.55rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                    Staff Pitfall 1: Coordinated Omission
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    Closed-loop load generators (naive <code>wrk</code>/<code>ab</code>) wait for a slow reply before
                    sending the next request — silently <em>omitting</em> all requests that would have queued during a
                    500 ms GC or reclaim pause! Use open-loop generators (<code>wrk2</code>, <code>k6</code> constant-arrival-rate)
                    that measure latency from <em>scheduled</em> send time.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.55rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                    Staff Pitfall 2: Never Average p99 Across Hosts
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    Percentiles are <strong>non-additive</strong>: averaging 100 hosts’ p99 values hides a single
                    degraded host serving 100% timeouts! Emit mergeable latency distributions instead:{' '}
                    <strong>HDR Histograms</strong>, <strong>DDSketch</strong>, or in-kernel{' '}
                    <strong>eBPF log₂ histograms</strong>.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['hockey-stick curve', 'headroom', 'tail latency', 'M/M/k', 'Coordinated Omission', 'HDR Histogram', 'DDSketch'],
          notes: (
            <>
              <p>
                Notice how misleading average utilization dashboards are when capacity planning: a cluster running at
                85% average CPU looks "15% underutilized" on a finance spreadsheet, yet a routine 10% traffic
                microburst pushes it to 95%, instantly tripling queueing latency and triggering client retries that
                push <MathFormula tex="\rho > 1" /> (a classic retry storm / metastable failure).
              </p>
              <p>
                <strong>Never Average p99 Across Hosts:</strong> Percentiles are non-additive order statistics, not
                linear means. Suppose 99 healthy hosts serve at <code>p99 = 5 ms</code> while 1 degraded host fails
                requests at <code>p99 = 5,000 ms</code> (and handles 10× fewer QPS because slow calls tie up its
                workers). Taking a naive mean of per-host p99s yields <code>(99 × 5 + 5,000) / 100 ≈ 55 ms</code> —
                completely hiding an outage on Host 100, and ignoring traffic weighting! Instead, emit mergeable
                distributions (<strong>HDR Histograms</strong>, <strong>DDSketch</strong>, or eBPF{' '}
                <code>BPF_MAP_TYPE_PERCPU_ARRAY</code> log₂ latency buckets) so your aggregator sums exact counts per
                bucket across all hosts before computing the true global <code>p99</code>.
              </p>
              <Callout kind="pitfall" title="Why Coordinated Omission Produces Fake 10×-Better Benchmarks">
                As Gil Tene demonstrated in <em>How NOT to Measure Latency</em>, if a server freezes for 5 seconds
                out of a 100-second test, a closed-loop client records only <em>one</em> 5-second outlier (hiding it
                at p99.999) instead of the thousands of requests that arrived during those 5 seconds and suffered
                0–5 s queueing delay (which pushes p95–p99 into seconds!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'How NOT to Measure Latency (Coordinated Omission & HdrHistogram)',
              authors: 'Gil Tene',
              venue: 'QCon / Strange Loop',
              year: 2015,
            },
            {
              label: 'DDSketch: A Fast and Fully-Mergeable Quantile Sketch with Relative-Error Guarantees',
              authors: 'Charles Masson, Jee E. Rim, Homin K. Lee (Datadog)',
              venue: 'VLDB',
              year: 2019,
            },
          ],
        },
        {
          id: 'use-queueing-check',
          title: 'Retrieval Check: Little’s Law & the NVMe iostat %util Trap',
          subtitle: 'Combine USE Saturation vs. Utilization with Little’s Law to reject a false bottleneck on the first pass.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A transactional database must sustain λ = 10,000 req/s with mean query latency W = 6 ms. Monitoring shows its NVMe SSD at iostat -xz: %util = 100%, aqu-sz = 2.1, await = 0.35 ms, io.pressure some = 0.0%. Meanwhile, the application’s DB connection pool is capped at 32 connections and clients observe 40 ms p99 wait."
              prompt="Using Little’s Law and the USE method, what is the actual bottleneck — and why is NVMe %util = 100% a red herring?"
              options={[
                {
                  id: 'a',
                  label: 'The 32-connection pool is mathematically undersized (L = λW = 60 in-flight queries required); NVMe %util = 100% merely means ≥1 I/O is always in flight on a 64-queue SSD, with zero saturation (await = 0.35 ms, io.pressure = 0%)',
                  detail: '32 connections at 6 ms caps throughput at 5,333 req/s; NVMe Saturation (aqu-sz, await, PSI) proves the disk is nearly idle',
                },
                {
                  id: 'b',
                  label: 'The NVMe SSD is 100% saturated and at the ρ → 1 queueing knee — replacing it with a faster SSD immediately solves the 40 ms p99',
                  detail: 'iostat %util = 100% always means a block device has zero remaining parallel headroom',
                },
                {
                  id: 'c',
                  label: 'Little’s Law only applies to M/M/1 exponential distributions, so L = λW cannot be used on real database pools',
                  detail: 'Little’s Law requires Poisson arrivals to bound concurrency',
                },
                {
                  id: 'd',
                  label: 'Average p99 across all client hosts should be checked first before looking at connection pools or storage saturation',
                  detail: 'Averaging per-host p99 accurately estimates fleet-wide tail latency',
                },
              ]}
              correctId="a"
              explanation="Little’s Law (L = λ·W) is completely distribution-free: sustaining 10,000 req/s at 6 ms requires an average of L = 10,000 × 0.006 = 60 concurrent in-flight queries. A 32-connection pool physically caps throughput at ~5,333 req/s and forces callers to queue outside the pool! Meanwhile, iostat %util simply measures the fraction of time at least ONE request is in flight — on a modern multi-queue NVMe SSD, %util hits 100% at trivial load while aqu-sz = 2.1, await = 0.35 ms, and io.pressure = 0% confirm zero Saturation."
            />
          ),
          terms: ['Little’s Law', 'iostat %util trap', 'USE Saturation', 'connection pool sizing'],
          notes: (
            <>
              <p>
                This exact pair of insights — using <strong>Little’s Law</strong> to verify concurrency caps and
                checking <strong>Saturation</strong> (<code>await</code>, <code>aqu-sz</code>, PSI) instead of
                naive <code>%util</code> on parallel hardware — immediately separates disciplined triage from
                dashboard-glancing:
              </p>
              <ul>
                <li>
                  <strong>Why (a) is right:</strong> <code>L = 10,000 × 0.006 = 60</code> concurrent queries exceeds
                  the 32-connection pool (<code>max = 32 / 0.006 = 5,333 req/s</code>), forcing callers to queue in front of the
                  pool while the 64-queue NVMe device sits comfortably at <code>aqu-sz = 2.1</code> and{' '}
                  <code>0.35 ms</code> latency.
                </li>
                <li>
                  <strong>Why (b), (c), and (d) fail:</strong> <code>iostat %util</code> measures Utilization (at
                  least 1 I/O active), not Saturation on parallel NVMe queues; Little’s Law holds for <em>any</em>{' '}
                  stable arrival/service distribution; and averaging per-host p99 across hosts is statistically
                  invalid because quantiles are non-additive.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'wall-clock-psi-and-pmu',
      number: '11.1.2',
      title: 'Wall-Clock Decomposition, Linux PSI, PMU Counters & Flamegraphs',
      depth: 'internals',
      summary:
        'Partition every millisecond of request latency into On-CPU, Runnable, and Blocked time — then wield Linux PSI, hardware PMU counters (CPU IPC, LLC misses, dTLB walks), flamegraphs, and Top-Down TMA to isolate production bottlenecks.',
      prerequisites: ['Section 11.1.1 (USE Method & Queueing)', 'Chapter 3 (CFS/EEVDF)', 'Chapter 4 (TLB/Reclaim)', 'Chapter 9 (cgroup v2)'],
      terms: ['On-CPU', 'Runnable', 'Blocked', 'PSI', 'some vs full', 'PMU', 'CPU IPC', 'LLC-load-misses', 'dtlb_load_misses.walk_active', 'ORC unwinder', 'Top-Down TMA', 'off-CPU flamegraph'],
      slides: [
        {
          id: 'wall-clock-and-psi-foundation',
          title: 'Wall-Clock Decomposition & Linux PSI (Pressure Stall Information: some vs. full)',
          subtitle: 'Before running any profiler, partition request latency into 3 mutually exclusive OS thread states — then read PSI.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Every ms of latency is On-CPU, Runnable, or Blocked; Linux PSI tracks kernel resource stalls (some = ≥1 task, full = ALL tasks) — but is blind to userspace locks!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      1. On-CPU (TASK_RUNNING)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Executing instructions (or stalled on DRAM/TLB) on a core. Inspect with{' '}
                      <strong>PMU (Performance Monitoring Unit, <code>perf stat</code>)</strong> &amp; On-CPU flamegraphs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                      2. Runnable / Throttled
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Ready (<code>TASK_RUNNING</code>) waiting in scheduler <code>cfs_rq</code> or parked by cgroup{' '}
                      <code>cpu.max</code>. Inspect with <strong><code>cpu.pressure</code></strong> &amp;{' '}
                      <code>runqlat</code> (eBPF run-queue latency histogram).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      3. Blocked (S / D State)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Off-CPU in <strong>S</strong> (<code>TASK_INTERRUPTIBLE</code>: futex/socket sleep) or{' '}
                      <strong>D</strong> (<code>TASK_UNINTERRUPTIBLE</code>: unkillable disk I/O or direct reclaim like{' '}
                      <code>shrink_folio_list</code> / <code>folio_wait_bit_common</code>). Inspect with{' '}
                      <strong><code>memory/io.pressure</code></strong> &amp; <code>offcputime</code>.
                    </p>
                  </div>
                </Fragment>
              </div>

              <PsiTimelineSvg />

              <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)', padding: '0.5rem 0.8rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--purple)' }}>Critical PSI Blind Spot (PSI = 0% + High Blocked):</strong>{' '}
                  <code>/proc/pressure/&#123;cpu,memory,io&#125;</code> only tracks <em>kernel-managed hardware/cgroup</em>{' '}
                  stalls (run-queue/quota, direct reclaim/refaults, block I/O). If Blocked time is huge yet all PSI metrics
                  read <strong>0.0%</strong>, threads are blocked on a <strong>userspace lock (<code>futex</code>)</strong>{' '}
                  or downstream RPC wait — run <code>offcputime</code> (an eBPF off-CPU stack tracer, internals in Section 11.2)!
                </div>
              </div>
            </div>
          ),
          terms: ['Wall-Clock Decomposition', 'Linux PSI', 'some vs full', 'avg10', 'cfs_rq', 'runqlat', 'offcputime', 'MGLRU', 'systemd-oomd'],
          notes: (
            <>
              <p>
                <strong>Linux PSI (Pressure Stall Information, Linux 4.20+)</strong> reports 10 s, 60 s, and 300 s
                rolling averages (<code>avg10</code>, <code>avg60</code>, <code>avg300</code>) both system-wide (
                <code>/proc/pressure/*</code>) and per cgroup v2 (<code>cpu.pressure</code>,{' '}
                <code>memory.pressure</code>, <code>io.pressure</code>).
              </p>
              <p>
                Walk the two-thread math in <code>PsiTimelineSvg</code> over the 10-second window:
              </p>
              <ul>
                <li>
                  <strong>Thread A</strong> is stalled in Direct Reclaim from <code>t = 2s</code> to <code>6s</code>{' '}
                  (4 s); <strong>Thread B</strong> is stalled from <code>t = 4s</code> to <code>8s</code> (4 s).
                </li>
                <li>
                  <strong><code>PSI some</code> (Union):</strong> measures the fraction of time <em>at least one</em>{' '}
                  non-idle task is stalled — the union <code>[2s, 8s]</code> spans <code>6s / 10s = 60.0%</code>,
                  signaling direct latency impact on requests.
                </li>
                <li>
                  <strong><code>PSI full</code> (Intersection):</strong> measures the fraction of time <em>all</em>{' '}
                  non-idle tasks are stalled simultaneously — the overlap <code>[4s, 6s]</code> spans{' '}
                  <code>2s / 10s = 20.0%</code>, during which 0% productive CPU work occurred (classic thrashing!).
                </li>
              </ul>
              <p>
                Key kernel reclaim terms you will encounter in Incident 2 of the upcoming lab:
              </p>
              <ul>
                <li>
                  <strong><code>shrink_folio_list</code> / <code>folio_wait_bit_common</code>:</strong> kernel
                  functions executed when a thread hits synchronous direct memory reclaim or sleeps waiting on an
                  in-flight page-cache disk read (folio = Linux’s modern page/compound-page abstraction).
                </li>
                <li>
                  <strong><code>workingset_refault_file</code>:</strong> counter in <code>/proc/vmstat</code>{' '}
                  incrementing whenever a recently evicted file page is immediately faulted back from disk (proof
                  of page-cache thrashing!).
                </li>
                <li>
                  <strong><code>MGLRU</code> (Multi-Gen LRU, Linux 6.1+) &amp; <code>systemd-oomd</code>:</strong>{' '}
                  modern page-reclaim algorithm that reduces thrashing, paired with a userspace daemon that watches
                  cgroup <code>memory.pressure full</code> and kills thrashing cgroups before the host livelocks.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: PSI — Pressure Stall Information',
              authors: 'Johannes Weiner (Meta)',
              venue: 'Linux 4.20+ (Documentation/accounting/psi.rst)',
              year: 2018,
            },
          ],
        },
        {
          id: 'pmu-counters-and-ipc',
          title: 'Hardware PMU Counters & Superscalar CPU IPC',
          subtitle: 'When a thread is 95% On-CPU with 0% PSI, only silicon Performance Monitoring Unit counters explain why it is slow.',
          tag: 'Hardware Telemetry',
          fragments: 2,
          takeaway: 'CPU IPC (Instructions Per Cycle — NOT Inter-Process Communication!) < 0.7 exposes a memory/TLB-stalled core that top/mpstat blindly reports as "100% busy CPU".',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)', padding: '0.55rem 0.85rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--danger)' }}>Acronym Disambiguation:</strong> In Chapters 1–8,{' '}
                  <code>IPC</code> meant <em>Inter-Process Communication</em> (pipes/sockets/shm). Inside CPU
                  performance analysis (<code>perf stat</code>), <strong>CPU IPC = Instructions Per Cycle</strong>{' '}
                  (<code>instructions / cycles</code>) — a measure of superscalar execution efficiency!
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      What Is a Hardware PMU?
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every x86-64 / ARM64 core contains a silicon <strong>Performance Monitoring Unit (PMU)</strong>{' '}
                      with dedicated hardware event registers read by <code>perf stat</code> at near-zero overhead:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                      <li><strong>Fixed counters:</strong> always count <code>cycles</code>, <code>instructions</code>, and <code>ref-cycles</code> simultaneously.</li>
                      <li><strong>Programmable counters:</strong> typically 4–8 hardware registers per core; requesting more triggers kernel <strong>time-multiplexing</strong> (scaled estimates!).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Interpreting Superscalar CPU IPC
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Modern out-of-order cores can retire <strong>4–6 instructions/cycle</strong> peak:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                      <li><strong style={{ color: 'var(--ok)' }}>CPU IPC &gt; 1.2:</strong> compute-healthy — code fits in L1/L2 caches and retires smoothly.</li>
                      <li><strong style={{ color: 'var(--danger)' }}>CPU IPC &lt; 0.7:</strong> <strong>backend / memory-stalled!</strong> Core burns 200+ cycles stalled waiting on DRAM or page walks while <code>top</code> reports 100% CPU.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.55rem 0.85rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                    Essential Hardware Counters for Production Triage (<code>perf stat -e ...</code>)
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.76rem' }}>
                    <thead>
                      <tr>
                        <th>PMU Event</th>
                        <th>What It Measures in Silicon</th>
                        <th>Diagnostic Meaning &amp; Primary Fix</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 600 }}>cycles, instructions</td>
                        <td>Core clock ticks &amp; retired instructions</td>
                        <td>Ratio gives <strong>CPU IPC</strong>; &lt; 0.7 signals memory/TLB stalls</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 600 }}>LLC-load-misses</td>
                        <td>Loads missing Last-Level (L3) Cache → DRAM</td>
                        <td>&gt; 25% = cache thrash or remote NUMA (~145 ns vs ~75 ns local)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 600 }}>dtlb_load_misses.walk_active</td>
                        <td>Cycles spent in hardware 4-level page-table walks after an <strong>L2 STLB</strong> (Shared TLB) miss</td>
                        <td>&gt; 15% cycles = 4 KiB TLB thrash → fix with <strong>2 MiB Huge Pages</strong> (512× reach!)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PMU', 'CPU IPC', 'fixed counters', 'PMU multiplexing', 'LLC-load-misses', 'L2 STLB', 'dtlb_load_misses.walk_active', 'vPMU'],
          notes: (
            <>
              <p>
                With Wall-Clock Decomposition, Linux PSI, and Hardware PMU counters in hand, you now have the full
                diagnostic mental model needed for the interactive Staff Triage Lab on the next slide!
              </p>
              <Callout kind="pitfall" title="Cloud VM Trap: vPMU Unavailability (<not supported>)">
                On many shared multi-tenant cloud VMs (AWS, GCP, Azure smaller instance sizes), hypervisors disable
                virtual PMU (<strong>vPMU</strong>) passthrough to prevent side-channel attacks or counter leakage.
                Running <code>perf stat</code> will print <code>&lt;not supported&gt;</code> for hardware events
                like <code>cycles</code> or <code>LLC-load-misses</code> — you must use bare-metal / dedicated
                large instances (e.g., AWS <code>.metal</code> or full-socket VMs with vPMU enabled) for hardware
                PMU and Top-Down TMA profiling, falling back to software <code>cpu-clock</code> timers elsewhere.
              </Callout>
            </>
          ),
        },
        {
          id: 'latency-diagnosis-lab',
          title: 'Interactive Staff Triage Lab: Wall-Clock, PSI & Hardware PMU',
          subtitle: 'Switch between 4 real production incidents, read the Wall-Clock/PSI/PMU telemetry, and pick the right tool to isolate the smoking gun.',
          tag: 'Flagship Interactive Lab',
          takeaway: 'Every millisecond of request wall-clock belongs to exactly one bucket: On-CPU (PMU/perf), Runnable (runqlat/cpu.pressure), or Blocked (offcputime/memory+io PSI).',
          visual: <LatencyDiagnosisLab />,
          terms: ['cgroup cpu.max', 'direct reclaim', 'futex convoy', 'NUMA remote', 'PSI', 'CPU IPC', 'runqlat', 'offcputime'],
          notes: (
            <>
              <p>
                Walk through all four incidents in the lab above without guessing — use the <strong>diagnostic
                decision tree</strong> from the two foundation slides to pick the winning tool on your very first
                click:
              </p>
              <ol>
                <li>
                  <strong>High Runnable + High <code>cpu some</code> PSI (Incident 1):</strong> Run{' '}
                  <code>runqlat</code> &amp; inspect cgroup <code>cpu.stat</code> (<code>nr_throttled</code>).
                </li>
                <li>
                  <strong>High Blocked (D-state) + High <code>memory some/full</code> PSI (Incident 2):</strong> Run{' '}
                  <code>offcputime --state 2</code> &amp; check <code>pgscan_direct</code> /{' '}
                  <code>workingset_refault_file</code>.
                </li>
                <li>
                  <strong>High Blocked (S-state) + <code>0.0%</code> PSI across all resources (Incident 3):</strong>{' '}
                  Userspace lock/RPC wait! Run <code>offcputime</code> to expose the <code>futex_wait_queue()</code>{' '}
                  mutex stack.
                </li>
                <li>
                  <strong>94% On-CPU + <code>0%</code> PSI + CPU IPC = 0.34 (Incident 4):</strong> Hardware memory/TLB
                  stall! Run <code>perf stat</code> + <code>numastat</code> / <code>perf mem</code>.
                </li>
              </ol>
              <Callout kind="production" title="Kubernetes limits.cpu vs. requests.cpu & Container /proc Traps">
                Incident 1 (<code>cpu.max</code> throttling) is the #1 self-inflicted tail-latency outage in
                Kubernetes fleets:
                <ul>
                  <li>
                    <strong><code>requests.cpu</code> vs. <code>limits.cpu</code>:</strong> <code>requests.cpu</code>{' '}
                    maps to cgroup v2 <code>cpu.weight</code> (proportional sharing <em>only</em> when the node is
                    saturated), whereas <code>limits.cpu</code> imposes a hard <code>cpu.max</code> quota that
                    forcibly stalls bursty multi-threaded pods even on a 38%-utilized node! Many latency-sensitive
                    production fleets omit <code>limits.cpu</code> (or set generous burst headroom) and rely on{' '}
                    <code>requests.cpu</code> + Horizontal Pod Autoscaling instead.
                  </li>
                  <li>
                    <strong><code>top</code> / <code>free</code> Namespace Trap:</strong> Inside a container, legacy
                    tools reading <code>/proc/meminfo</code> and <code>/proc/cpuinfo</code> display the{' '}
                    <em>host’s</em> total RAM and CPU cores rather than the container’s cgroup v2 limits (unless
                    masked by <code>lxcfs</code>) — causing JVM/Go/C++ runtimes to over-spawn threads and trigger
                    severe <code>cpu.max</code> throttling! Always read <code>/sys/fs/cgroup/*</code> directly.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: PSI — Pressure Stall Information',
              authors: 'Johannes Weiner (Meta)',
              venue: 'Linux 4.20+ (Documentation/accounting/psi.rst)',
              year: 2018,
            },
            {
              label: 'A Top-Down Method for Performance Analysis and Counters Architecture (TMA)',
              authors: 'Ahmad Yasin',
              venue: 'IEEE ISPASS',
              year: 2014,
              note: 'Partitions CPU pipeline slots into Retiring, Bad Speculation, Frontend Bound, and Backend Bound.',
            },
          ],
        },
        {
          id: 'flamegraphs-and-tma',
          title: 'Reading On-CPU & Off-CPU Flamegraphs (and Stack Unwinding)',
          subtitle: 'Master flamegraph reading rules, stack unwinding mechanisms (Frame Pointers, ORC, DWARF), and why containers print [unknown].',
          tag: 'Internals',
          fragments: 2,
          takeaway: 'Never read a flamegraph left-to-right as time! Wide top plateaus reveal hot CPU or Off-CPU stacks — and broken unwinding silently blinds your profiler.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FlamegraphComparisonSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      1. Frame Pointers (RBP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <code>-fno-omit-frame-pointer</code> chains saved <code>RBP</code> links across stack frames.
                      Fastest unwinder (~ns inside NMI — Non-Maskable Interrupt — 99 Hz samples); enables always-on
                      fleet profiling (~1–2% overhead).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      2. Kernel ORC vs. DWARF
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <strong>ORC</strong> (<em>Oops Rewind Capability</em>): compact Linux kernel unwind tables safe
                      in NMI context. <strong>DWARF</strong> (Debugging With Attributed Record Formats,{' '}
                      <code>--call-graph dwarf</code>): copies ~8 KiB of user stack per sample offline — heavy overhead
                      when frame pointers are missing.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      3. Diff Graphs &amp; [unknown]
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <strong>Differential flamegraphs</strong> color regressions red &amp; wins blue across deploys.
                      Containers/JITs (JVM/Node/Go) print <code>[unknown]</code> unless symbol maps (
                      <code>/tmp/perf-&lt;pid&gt;.map</code>) or unstripped ELFs are visible to the host profiler!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['On-CPU flamegraph', 'Off-CPU flamegraph', 'differential flamegraph', 'frame pointer', 'ORC unwinder', 'DWARF unwinding', '99 Hz sampling', 'NMI'],
          notes: (
            <>
              <p>
                Walk through the two flamegraph panels side-by-side: remember that the X-axis is sorted{' '}
                <strong>alphabetically</strong> by function name (merging identical call prefixes into wider bars),
                not by chronological time, while the Y-axis stacks caller → callee from bottom to top:
              </p>
              <ul>
                <li>
                  <strong>Left — On-CPU Flamegraph (<code>perf record -F 99 -g</code>):</strong> captures only threads
                  actively running on a CPU core. Here <code>handle_rpc()</code> (64% of sampled cycles) splits into{' '}
                  <code>json_parse()</code> (42%) and <code>zstd</code> (21%), with a wide leaf plateau at{' '}
                  <code>hash_probe()</code> — proving CPU time is burning in hash lookups (pair with PMU{' '}
                  <code>LLC-load-misses</code> to see if those cycles are cache stalls).
                </li>
                <li>
                  <strong>Right — Off-CPU Flamegraph (<code>sched_switch</code> tracer):</strong> captures threads
                  descheduled off-CPU, weighted by blocked wall-clock time. Here <code>pthread_mutex_lock</code> →{' '}
                  <code>__x64_sys_futex()</code> → <code>futex_wait_queue()</code> accounts for 60% of blocked wall
                  time (lock contention), while <code>fsync()</code> → <code>jbd2_log_wait_commit</code> →{' '}
                  <code>io_schedule()</code> accounts for 38% (ext4 journal block I/O sleep), after filtering out
                  idle polling loops like <code>epoll_wait</code>.
                </li>
              </ul>
              <p>
                A frequent production trap with <code>perf record -g</code> is broken stack unwinding: compilers
                historically defaulted to <code>-fomit-frame-pointer</code> on x86-64, causing <code>perf</code> to
                print useless single-frame stubs unless you compile with <code>-fno-omit-frame-pointer</code> (now
                default in Fedora 38+ and Ubuntu 24.04 for continuous fleet profiling) or use{' '}
                <code>--call-graph dwarf</code>. For JIT runtimes like OpenJDK or V8, pass{' '}
                <code>-XX:+PreserveFramePointer</code> + <code>perf-map-agent</code> (or{' '}
                <code>--perf-basic-prof</code>) so addresses resolve to method names instead of <code>[unknown]</code>.
              </p>
              <Callout kind="production" title="Why 99 Hz Instead of 100 Hz (and Why NMIs)?">
                Sampling at <code>99 Hz</code> (or <code>49 Hz</code>) deliberately avoids harmonizing with
                periodic 10 ms / 100 ms timers, GC ticks, or <code>cfs_period_us</code> boundaries, preventing
                systematic lockstep aliasing bias in CPU flamegraphs. Hardware PMU samples fire as{' '}
                <strong>NMIs (Non-Maskable Interrupts)</strong> so even spinlock-held IRQ-disabled kernel code
                shows up accurately on the flamegraph!
              </Callout>
              <Callout kind="production" title="Real-World Application: PSI-Driven Kubernetes Fleets">
                In multi-tenant Kubernetes and hyperscaler fleets, raw RAM usage (<code>RSS / limit</code>) is
                a noisy trigger because clean page cache is reclaimable. Modern clusters feed cgroup v2{' '}
                <strong>PSI</strong> (<code>memory.pressure</code> / <code>cpu.pressure</code>) directly into
                right-sizing / autoscaling controllers and proactive OOM daemons (<code>systemd-oomd</code>,
                Meta’s <code>oomd</code>) to evict thrashing pods when <code>memory full &gt; 10%</code> for
                several seconds — long before the kernel livelocks in direct reclaim.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Flame Graph',
              authors: 'Brendan Gregg',
              venue: 'Communications of the ACM, Vol. 59, No. 6',
              year: 2016,
            },
          ],
        },
        {
          id: 'top-down-tma-and-jitter',
          title: 'Top-Down Microarchitecture Analysis (TMA) & Low-Latency Jitter Hunting',
          subtitle: 'Classify every wasted superscalar pipeline slot via perf stat --topdown — and hunt microsecond OS/BIOS jitter.',
          tag: 'Microarchitecture & HFT',
          fragments: 1,
          takeaway: 'TMA pinpoints whether On-CPU time is Frontend, Backend-Memory, Backend-Core, or Speculation bound; HFT jitter hunting eliminates scheduler ticks, IRQs, C-states, and BIOS SMIs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TopDownTmaSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      OS Jitter Sources (Scheduler &amp; IRQs)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Timer ticks &amp; RCU:</strong> isolate critical cores with <code>isolcpus</code>, <code>nohz_full</code> (tickless when 1 runnable task), and <code>rcu_nocbs</code> (offload RCU callbacks).</li>
                      <li><strong>IRQ storms:</strong> stop <code>irqbalance</code> on isolated cores and steer NIC/NVMe IRQs to housekeeping cores via <code>/proc/irq/*/smp_affinity</code>.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      Hardware &amp; Firmware Jitter (C-States &amp; BIOS SMIs)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Power states:</strong> deep sleep <strong>C-States</strong> (C6 = 50–200 µs wake-up) &amp; <strong>P-State</strong> freq ramps — hold C0/C1 via <code>/dev/cpu_dma_latency</code> + <code>performance</code> governor.</li>
                      <li><strong>BIOS SMIs:</strong> System Management Interrupts hijack cores in <strong>Ring −2 (SMM)</strong> invisibly to Linux — expose via <code>hwlatdetect</code> / <code>MSR_SMI_COUNT</code> (and <code>rtla osnoise</code> / <code>oslat</code>).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ padding: '0.45rem 0.8rem', borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Acronyms Used Above:</strong>{' '}
                  <strong>CMOV</strong> = Conditional Move instruction (branchless select) ·{' '}
                  <strong>PGO / BOLT</strong> = Profile-Guided Optimization / Binary Optimization &amp; Layout Tool ·{' '}
                  <strong>ALU</strong> = Arithmetic Logic Unit ·{' '}
                  <strong>ILP</strong> = Instruction-Level Parallelism ·{' '}
                  <strong>RCU</strong> = Read-Copy-Update synchronization.
                </div>
              </div>
            </div>
          ),
          terms: ['Top-Down TMA', 'Retiring', 'Bad Speculation', 'Frontend Bound', 'Backend Bound', 'isolcpus', 'nohz_full', 'C-States', 'BIOS SMI', 'hwlatdetect'],
          notes: (
            <>
              <p>
                <strong>Top-Down Microarchitecture Analysis (TMA)</strong> (Ahmad Yasin, 2014) replaces guesswork
                over hundreds of cryptic PMU events with a strict hierarchical tree: start at Level 1 (
                <code>perf stat --topdown</code>) to see which of the 4 buckets consumes the most pipeline slots,
                then drill down only into that single branch (e.g., <em>Backend Bound → Memory Bound → L3/DRAM vs.
                dTLB</em>).
              </p>
              <Callout kind="production" title="Hunting 50–500 µs Spikes in HFT, Telco & Real-Time Systems">
                Even when average RPC latency is 3 µs, a single BIOS <strong>SMI</strong> (System Management
                Interrupt executing vendor firmware in Ring −2 SMM) freezes the core for 100–500 µs while halting
                OS clocks — making it completely invisible to <code>perf</code> and <code>ftrace</code>! Engineers
                run busy-spin hardware latency detectors (<code>hwlatdetect</code>, <code>rtla osnoise</code>,{' '}
                <code>oslat</code>) comparing consecutive hardware TSC reads and checking model-specific register{' '}
                <code>MSR_SMI_COUNT</code> to prove firmware interference.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Top-Down Method for Performance Analysis and Counters Architecture (TMA)',
              authors: 'Ahmad Yasin',
              venue: 'IEEE ISPASS',
              year: 2014,
            },
            {
              label: 'Linux Kernel Documentation: RTLA — Real-Time Linux Analysis Tool (osnoise / timerlat)',
              authors: 'Daniel Bristot de Oliveira',
              venue: 'Linux 5.17+ (Documentation/tools/rtla/)',
              year: 2022,
            },
          ],
        },
        {
          id: 'perf-methodology-check',
          title: 'Retrieval Check: Zero PSI, Low CPU, 10× p99 Latency',
          subtitle: 'Apply wall-clock decomposition and PSI semantics to pinpoint the right tool on the first try.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-throughput C++ microservice’s p99 latency jumps from 4 ms to 45 ms during peak traffic. Host CPU is 24%, perf stat reports CPU IPC = 1.55 and LLC-load-misses = 5%, and /proc/pressure/{cpu,memory,io} all report some=0.00% and full=0.00%."
              prompt="Which wall-clock bucket dominates the 45 ms latency, and which tool directly isolates the root cause?"
              options={[
                {
                  id: 'a',
                  label: 'Blocked (Off-CPU) on an application mutex/futex or downstream wait → isolate with offcputime',
                  detail: 'PSI only measures kernel hardware/cgroup contention (CPU, RAM, IO), never userspace locks',
                },
                {
                  id: 'b',
                  label: 'On-CPU Backend Bound on 4-level TLB page walks → isolate with perf stat dtlb_load_misses',
                  detail: 'Memory stalls always show up with CPU IPC = 1.55',
                },
                {
                  id: 'c',
                  label: 'Runnable (Throttled) inside cgroup cpu.max → isolate with runqlat',
                  detail: 'cgroup CPU throttling leaves cgroup cpu.pressure at 0.00%',
                },
                {
                  id: 'd',
                  label: 'Blocked in Direct Memory Reclaim → isolate with vmstat',
                  detail: 'Direct reclaim leaves memory.pressure at 0.00%',
                },
              ]}
              correctId="a"
              explanation="Because CPU IPC is healthy (1.55) and CPU utilization is low (24%), the threads are NOT On-CPU bound. Because cpu/memory/io PSI are all 0.00%, threads are neither waiting for CPU quota/run-queue nor stalled in direct memory reclaim or disk I/O. The remaining bucket is Off-CPU voluntary blocking (e.g., futex_wait on a contended userspace lock or synchronous downstream RPC), which offcputime immediately exposes with full kernel+user stacks."
            />
          ),
          terms: ['PSI blind spot', 'futex contention', 'offcputime', 'wall-clock decomposition'],
          notes: (
            <>
              <p>
                This exact diagnostic signature — <em>low CPU + high p99 + zero PSI</em> — is one of the highest-signal
                patterns in Staff-level incident response. Recognizing immediately that PSI measures only OS-managed
                hardware/cgroup contention saves hours of barking up the wrong kernel subsystem:
              </p>
              <ul>
                <li>
                  <strong>Why (a) is right:</strong> <code>24%</code> CPU + healthy <code>CPU IPC = 1.55</code> and{' '}
                  <code>5% LLC-load-misses</code> rule out On-CPU compute or memory stalls; <code>0.00%</code> across{' '}
                  <code>cpu/memory/io</code> PSI rules out scheduler run-queue/quota throttling, direct reclaim, and
                  block I/O waits. The remaining bucket is Off-CPU voluntary blocking (e.g., <code>futex_wait</code>{' '}
                  on a mutex or synchronous RPC wait), immediately surfaced by <code>offcputime</code>.
                </li>
                <li>
                  <strong>Why (b), (c), and (d) fail:</strong> TLB page-walk stalls drive <code>CPU IPC</code> below
                  ~0.7 (not 1.55); cgroup <code>cpu.max</code> throttling spikes <code>cpu.pressure</code>; and direct
                  memory reclaim spikes <code>memory.pressure</code>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
