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

type PresetId = 'slab-frag' | 'gc-cliff' | 'blk-q2d' | 'vm-reclaim';
type PredictionChoice = 'allocator-slab' | 'gc-thrash' | 'blk-q2d' | 'vm-reclaim';

interface LabMetricRow {
  label: string;
  value: string;
  tone: 'ok' | 'warn' | 'danger';
}

interface DiagnosticPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  questionStem: string;
  truth: PredictionChoice;
  symptoms: {
    memoryOrQueue: string;
    p99Latency: string;
    psiLine: string;
    workload: string;
  };
  altToggleLabel: string;
  altToggleDefaultName: string;
  altToggleAltName: string;
  counters: LabMetricRow[];
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  fixAction: string;
  cliCommand: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'allocator-slab': 'Cross-Thread Slab Bloat & False Sharing',
  'gc-thrash': 'Go GOMEMLIMIT / Mark-Assist GC Cliff',
  'blk-q2d': 'Kernel Block-Queue Delay (Q2D)',
  'vm-reclaim': 'Page-Cache Direct Reclaim & Major Faults',
};

const PRESETS: Record<PresetId, DiagnosticPreset> = {
  'slab-frag': {
    id: 'slab-frag',
    shortLabel: '1. Cross-Thread Slab Bloat',
    title: 'Producer-Consumer Heap Growth in glibc ptmalloc2',
    questionStem:
      'Live objects total 1.2 GiB, yet Resident Set Size (RSS) climbed to 4.1 GiB and write Cycles Per Instruction (CPI) doubled. Predict the root cause:',
    truth: 'allocator-slab',
    symptoms: {
      memoryOrQueue: 'RSS 4.1 GiB vs. 1.2 GiB live (3.4×)',
      p99Latency: '24 ms (up from 3 ms)',
      psiLine: 'mem 0.0% · io 0.0% (no kernel stall)',
      workload: '8 producers alloc 64 B structs → 1 consumer frees',
    },
    altToggleLabel: 'Allocator Policy',
    altToggleDefaultName: 'glibc ptmalloc2 (64 arenas)',
    altToggleAltName: 'jemalloc (decay purge + 64 B pad)',
    counters: [
      { label: 'Active ptmalloc2 arenas', value: '64 heaps (64 MiB each)', tone: 'danger' },
      { label: 'Unpurged dirty slab pages', value: '2.7 GiB retained in RSS', tone: 'danger' },
      { label: 'L1d cache-line ping-pong (HITM)', value: '41% of store retired cycles', tone: 'warn' },
      { label: 'OS page-cache / NVMe pressure', value: '0% PSI · 90 us D2C', tone: 'ok' },
    ],
    stepSummaries: [
      'RSS is 3.4× higher than live data while Linux Pressure Stall Information (PSI) is 0%. Select your prediction above before inspecting the allocator slabs.',
      'In ptmalloc2, 8 producer threads pin separate arenas while 1 consumer thread frees chunks into its own arena—causing cross-thread slab hoarding and 64 B cache-line false sharing. Toggle Allocator Policy to compare jemalloc.',
      'Hardware and allocator counters confirm 2.7 GiB of dirty unpurged pages and 41% L1d Hit-Modified (HITM) false-sharing coherence stalls—zero kernel swap or disk stalls.',
      'Cross-Thread Slab Bloat & False Sharing confirmed! Switching to jemalloc with dirty_decay_ms purging plus 64 B struct alignment collapses RSS to ~1.4 GiB and removes cache-line bouncing.',
    ],
    verdictSummary:
      'Asymmetric producer-consumer allocation orphans freed slabs across ptmalloc2 arenas while adjacent 64 B structs share cache lines across cores.',
    fixAction:
      'Set MALLOC_ARENA_MAX=2 or link jemalloc (MALLOC_CONF="dirty_decay_ms:1000,prof:true"), and align shared producer slots to 64 B.',
    cliCommand: 'MALLOC_CONF="prof:true,lg_prof_interval:30,dirty_decay_ms:1000" LD_PRELOAD=/usr/lib/libjemalloc.so.2 ./svc',
  },
  'gc-cliff': {
    id: 'gc-cliff',
    shortLabel: '2. Go GOGC / GOMEMLIMIT Cliff',
    title: 'Go Runtime Thrashing Near Soft Memory Cap',
    questionStem:
      'Go service live heap grew from 2.2 GiB to 3.6 GiB with GOGC=100 and GOMEMLIMIT=4.0 GiB; P99 latency spiked to 380 ms. Predict the dominant bottleneck:',
    truth: 'gc-thrash',
    symptoms: {
      memoryOrQueue: 'Live Heap 3.6 GiB / 4.0 GiB Limit (90%)',
      p99Latency: '380 ms (Service Level Objective 25 ms)',
      psiLine: 'GC CPU 68% · Mark Assist active',
      workload: '420 MiB/s request allocation rate',
    },
    altToggleLabel: 'GOMEMLIMIT Headroom',
    altToggleDefaultName: 'Clamped (4.0 GiB cap)',
    altToggleAltName: 'Sized (6.0 GiB + sync.Pool)',
    counters: [
      { label: 'Effective Heap Goal (H_target)', value: '4.0 GiB (clamped from 7.2 GiB)', tone: 'danger' },
      { label: 'Remaining GC headroom', value: '400 MiB (triggers GC every ~0.95 s)', tone: 'danger' },
      { label: 'Go Mark Assist mutator throttle', value: '68% of goroutine CPU stolen', tone: 'warn' },
      { label: 'Stop-The-World (STW) sweep pause', value: '0.4 ms (small) · Assist dominates', tone: 'ok' },
    ],
    stepSummaries: [
      'Stop-The-World (STW) pauses are tiny (0.4 ms), yet P99 latency exploded to 380 ms as live heap reached 90% of GOMEMLIMIT. Predict the mechanism causing the stall.',
      'Normally GOGC=100 sets H_target = 2 × 3.6 = 7.2 GiB, but GOMEMLIMIT=4.0 GiB clamps the target down to 4.0 GiB. Only 400 MiB of headroom remains at 420 MiB/s allocation rate—forcing continuous GC! Toggle GOMEMLIMIT Headroom to see the recovery.',
      'Runtime traces prove STW pause is only 0.4 ms; instead, Go Mark Assist forces request goroutines to scan heap pointers before allocating—stealing 68% of CPU.',
      'Go GOMEMLIMIT / Mark-Assist GC Cliff confirmed! Giving >= 40% headroom (or cutting allocation rate with sync.Pool) moves cycles back to useful request work.',
    ],
    verdictSummary:
      'Clamping GOMEMLIMIT within ~10% of live heap starves GC headroom, forcing continuous cycles and Mark Assist mutator throttling rather than long STW pauses.',
    fixAction:
      'Keep GOMEMLIMIT >= 1.4x steady-state live heap (raise container limit to 6 GiB) and pool hot per-request byte slices with sync.Pool.',
    cliCommand: 'GODEBUG=gctrace=1 GOMEMLIMIT=5400MiB GOGC=100 ./api-server',
  },
  'blk-q2d': {
    id: 'blk-q2d',
    shortLabel: '3. blktrace Q2D vs. D2C',
    title: 'High iostat await (18.4 ms) on Enterprise NVMe',
    questionStem:
      'iostat -xz shows %util = 99%, aqu-sz = 42, and await = 18.4 ms on a Non-Volatile Memory Express (NVMe) SSD rated for 250 us reads. Predict where the 18.4 ms goes:',
    truth: 'blk-q2d',
    symptoms: {
      memoryOrQueue: 'aqu-sz = 42.0 · await = 18.4 ms',
      p99Latency: '18.4 ms block I/O P99',
      psiLine: 'mem 0.0% · io some 34.0%',
      workload: 'Buffered checkpoint bursts + cgroup io.max',
    },
    altToggleLabel: 'I/O Path Config',
    altToggleDefaultName: 'Buffered + mq-deadline + io.max',
    altToggleAltName: 'io_uring O_DIRECT + none sched',
    counters: [
      { label: 'blktrace Q2D (OS Queue Wait W)', value: '18.12 ms P99 (98.5% of await)', tone: 'danger' },
      { label: 'blktrace D2C (NVMe Hardware S)', value: '0.28 ms P99 (1.5% of await)', tone: 'ok' },
      { label: 'iostat %util (multi-queue trap)', value: '99.2% (does NOT prove SSD stall)', tone: 'warn' },
      { label: 'Page-cache dirty writeback queue', value: '1.8 GiB queued behind throttle', tone: 'warn' },
    ],
    stepSummaries: [
      'iostat reports %util = 99% and await = 18.4 ms, tempting engineers to replace the NVMe drive. Predict whether the delay is inside the OS queue (Q2D) or NVMe silicon (D2C).',
      'blktrace / eBPF biolatency splits Q2C (total await = 18.40 ms) at block_rq_issue: Queue-to-Driver (Q2D) is 18.12 ms while Driver-to-Completion (D2C) on NVMe is only 0.28 ms! Toggle I/O Path Config to compare.',
      'The NVMe controller completes commands in 280 us. The 18.12 ms wait is purely inside the Linux block-layer cgroup io.max throttle and dirty-page writeback queue.',
      'Kernel Block-Queue Delay (Q2D) confirmed! Removing the restrictive cgroup io.max burst cap, setting scheduler=none, and pacing O_DIRECT io_uring writes drops await from 18.4 ms to 0.35 ms.',
    ],
    verdictSummary:
      'iostat lumps OS queue wait and hardware service into await, and %util saturates easily on multi-queue NVMe. blktrace Q2D vs. D2C proves the SSD is fast (280 us) while the OS queue holds requests for 18.1 ms.',
    fixAction:
      'Verify with biolatency -Q, lift/tune cgroup io.max burst limits, set /sys/block/nvme0n1/queue/scheduler to none, and bound io_uring O_DIRECT depth.',
    cliCommand: 'sudo biolatency -Q -m 1 5  # or: blktrace -d /dev/nvme0n1 -o - | blkparse -i -',
  },
  'vm-reclaim': {
    id: 'vm-reclaim',
    shortLabel: '4. Page-Cache Direct Reclaim',
    title: 'Major Page Faults Under Uncapped Buffered Scan',
    questionStem:
      'Analytical table scans evicted hot index pages; PSI memory full hit 24% and pgmajfault/s jumped to 8,400 while NVMe D2C stayed at 300 us. Predict the root cause:',
    truth: 'vm-reclaim',
    symptoms: {
      memoryOrQueue: 'pgmajfault = 8,400/s · pgsteal_direct = 62k/s',
      p99Latency: '290 ms (request tail cliff)',
      psiLine: 'mem full 24.2% · io full 19.8%',
      workload: 'Sequential buffered scan + mmap B-tree index',
    },
    altToggleLabel: 'Scan I/O Mode',
    altToggleDefaultName: 'Buffered read() pollutes Page Cache',
    altToggleAltName: 'O_DIRECT scan preserves hot index',
    counters: [
      { label: '/proc/pressure/memory (full avg10)', value: '24.2% all tasks stalled', tone: 'danger' },
      { label: 'Direct Reclaim (pgsteal_direct)', value: '62,000 pages/s synchronous stall', tone: 'danger' },
      { label: 'workingset_refault_file', value: '8,400/s hot index refaults', tone: 'warn' },
      { label: 'NVMe physical D2C latency', value: '300 us (device healthy)', tone: 'ok' },
    ],
    stepSummaries: [
      'NVMe hardware completes reads in 300 us, yet application P99 jumped to 290 ms and PSI memory full hit 24.2%. Predict which VM mechanism caused the cliff.',
      'Streaming buffered read() fills the inactive page cache, evicting active mmap B-tree pages. When kswapd falls behind, allocating threads enter synchronous Direct Reclaim and hit major faults re-reading evicted index pages.',
      'Kernel vmstat and PSI confirm 62k pages/s reclaimed synchronously in Direct Reclaim (alloc_pages stall) and 8,400/s major page faults refaulting the B-tree.',
      'Page-Cache Direct Reclaim & Major Faults confirmed! Switching the analytical scanner to O_DIRECT (or POSIX_FADV_DONTNEED) protects the hot Page Cache and restores P99 < 4 ms.',
    ],
    verdictSummary:
      'Uncapped buffered sequential scans thrash the Linux Page Cache, starving kswapd and forcing latency-critical threads into synchronous Direct Reclaim and major faults.',
    fixAction:
      'Open analytical scan files with O_DIRECT (or call posix_fadvise(..., POSIX_FADV_DONTNEED)) and protect critical cgroup working sets via memory.low.',
    cliCommand: 'cat /proc/pressure/memory && vmstat -s | grep -E "pages|fault" && sar -B 1 5',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Subsystem View',
  '3. Kernel & Runtime Counters',
  '4. Verdict & Fix',
] as const;

const TONE_COLOR: Record<LabMetricRow['tone'], string> = {
  ok: 'var(--ok)',
  warn: 'var(--warn)',
  danger: 'var(--danger)',
};

function SubsystemSvg({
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
  const svgH = 204;

  if (!revealed) {
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Locked diagnostic visualization awaiting user prediction"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="188"
          rx="10"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
        />
        <rect
          x="32"
          y="56"
          width="756"
          height="84"
          rx="8"
          fill="var(--bg-subtle)"
          stroke="var(--border-strong)"
          strokeDasharray="5 4"
        />
        <text
          x={svgW / 2}
          y="94"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text)"
        >
          Step 0 (Predict First): Select a hypothesis above, then click Next
        </text>
        <text
          x={svgW / 2}
          y="116"
          textAnchor="middle"
          fontSize="10.2"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          Reveals allocator slabs, Go GOGC/GOMEMLIMIT headroom, blktrace Q2D vs. D2C, or VM reclaim paths
        </text>
      </svg>
    );
  }

  if (presetId === 'slab-frag') {
    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Cross-thread slab fragmentation and false sharing comparison"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="188"
          rx="10"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
        />
        <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
          {altMode
            ? 'jemalloc Mode: Decay-Based Dirty-Page Purge + 64 B Cache-Line Padding'
            : 'glibc ptmalloc2 Mode: Cross-Thread Arena Hoarding & 64 B False Sharing'}
        </text>
        <text x="794" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
          {altMode ? 'RSS: 1.4 GiB (1.17× live)' : 'RSS: 4.1 GiB (3.4× live)'}
        </text>

        {/* Producer Threads */}
        <rect x="26" y="46" width="220" height="132" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="136" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
          8 Producer Threads (malloc 64 B)
        </text>
        <rect x="42" y="78" width="188" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="136" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
          {altMode ? 'alloc 64 B padded slab' : 'alloc from Arena 1..8'}
        </text>
        <rect x="42" y="124" width="188" height="40" rx="5" fill={altMode ? 'var(--ok-soft)' : 'var(--warn-soft)'} stroke={altMode ? 'var(--ok)' : 'var(--warn)'} />
        <text x="136" y="142" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={altMode ? 'var(--ok)' : 'var(--warn)'}>
          {altMode ? 'Own 64 B cache line (0 bounces)' : 'False sharing on 64 B line!'}
        </text>
        <text x="136" y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {altMode ? 'No coherence bounce across cores' : '41% L1 data Hit-Modified (HITM) stall'}
        </text>

        {/* Arrow */}
        <line x1="246" y1="112" x2="294" y2="112" stroke="var(--accent)" strokeWidth="2" />
        <polygon points="294,107 302,112 294,117" fill="var(--accent)" />

        {/* Consumer & Arena State */}
        <rect x="304" y="46" width="234" height="132" rx="8" fill={altMode ? 'var(--teal-soft)' : 'var(--danger-soft)'} stroke={altMode ? 'var(--teal)' : 'var(--danger)'} strokeWidth="1.5" />
        <text x="421" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={altMode ? 'var(--teal)' : 'var(--danger)'}>
          1 Consumer Thread (free)
        </text>
        <rect x="320" y="78" width="202" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="421" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
          {altMode ? 'Returns slab to origin arena' : 'Locks producer Arena 1..8'}
        </text>
        <text x="421" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {altMode ? 'dirty_decay_ms:1000 active' : 'Hoards chunks in local tcache'}
        </text>
        <rect x="320" y="128" width="202" height="36" rx="5" fill="var(--bg-elevated)" stroke={altMode ? 'var(--ok)' : 'var(--danger)'} />
        <text x="421" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
          {altMode ? 'madvise(MADV_DONTNEED) ✓' : 'No OS page return (2.7 GiB dead)'}
        </text>

        {/* Arrow to OS */}
        <line x1="538" y1="112" x2="582" y2="112" stroke={altMode ? 'var(--ok)' : 'var(--danger)'} strokeWidth="2" />
        <polygon points={altMode ? '582,107 590,112 582,117' : '582,107 590,112 582,117'} fill={altMode ? 'var(--ok)' : 'var(--danger)'} />

        {/* RSS Meter */}
        <rect x="592" y="46" width="202" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="693" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
          Linux Kernel RSS Footprint
        </text>
        <rect x="610" y="84" width="166" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="610" y="84" width={altMode ? 62 : 162} height="24" rx="4" fill={altMode ? 'var(--ok-soft)' : 'var(--danger-soft)'} stroke={altMode ? 'var(--ok)' : 'var(--danger)'} />
        <text x="693" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          {altMode ? '1.4 GiB / 4.5 GiB' : '4.1 GiB / 4.5 GiB'}
        </text>
        <text x="693" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          Live objects: 1.2 GiB
        </text>
        <text x="693" y="152" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--warn)'}>
          {altMode ? 'P99 Latency: 2.8 ms' : 'P99 Latency: 24.0 ms'}
        </text>
      </svg>
    );
  }

  if (presetId === 'gc-cliff') {
    const capGiB = altMode ? 6.0 : 4.0;
    const liveGiB = altMode ? 2.4 : 3.6;
    const headroom = capGiB - liveGiB;
    const maxScale = 7.5;
    const barW = 540;
    const liveW = (liveGiB / maxScale) * barW;
    const capX = 32 + (capGiB / maxScale) * barW;

    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="Go runtime heap pacing showing GOGC target clamped by GOMEMLIMIT"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="188"
          rx="10"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
        />
        <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
          {altMode
            ? 'Sized Regime: GOMEMLIMIT = 6.0 GiB + sync.Pool (Headroom = 3.6 GiB)'
            : 'Thrash Cliff: GOMEMLIMIT = 4.0 GiB clamps GOGC=100 (Headroom = 0.4 GiB)'}
        </text>
        <text x="794" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
          {altMode ? 'GC CPU: 6% · P99: 14 ms' : 'GC CPU: 68% · P99: 380 ms'}
        </text>

        {/* Heap scale bar */}
        <rect x="32" y="64" width={barW} height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <rect x="32" y="64" width={liveW} height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x={32 + liveW / 2} y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Live Heap H_live = {liveGiB.toFixed(1)} GiB
        </text>

        {/* Headroom segment */}
        <rect
          x={32 + liveW}
          y="64"
          width={Math.max(8, capX - (32 + liveW))}
          height="38"
          rx="4"
          fill={altMode ? 'var(--ok-soft)' : 'var(--danger-soft)'}
          stroke={altMode ? 'var(--ok)' : 'var(--danger)'}
          strokeWidth="1.5"
        />
        <text
          x={32 + liveW + (capX - (32 + liveW)) / 2}
          y="55"
          textAnchor="middle"
          fontSize="9.4"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={altMode ? 'var(--ok)' : 'var(--danger)'}
        >
          Headroom = {headroom.toFixed(1)} GiB
        </text>

        {/* GOMEMLIMIT line */}
        <line x1={capX} y1="54" x2={capX} y2="112" stroke={altMode ? 'var(--ok)' : 'var(--danger)'} strokeWidth="2.5" strokeDasharray="4 3" />
        <text x={capX} y="126" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
          GOMEMLIMIT ({capGiB.toFixed(1)} GiB)
        </text>

        {/* Unclamped GOGC=100 marker */}
        {!altMode && (
          <>
            <line x1={32 + (7.2 / maxScale) * barW} y1="56" x2={32 + (7.2 / maxScale) * barW} y2="108" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="3 3" />
            <text x={32 + (7.2 / maxScale) * barW} y="126" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              2×H_live (7.2 GiB)
            </text>
          </>
        )}

        {/* Right telemetry box */}
        <rect x="596" y="48" width="198" height="132" rx="8" fill={altMode ? 'var(--ok-soft)' : 'var(--warn-soft)'} stroke={altMode ? 'var(--ok)' : 'var(--warn)'} />
        <text x="695" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={altMode ? 'var(--ok)' : 'var(--warn)'}>
          GC Cycle Frequency
        </text>
        <text x="695" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          {altMode ? 'Every 20.0 sec' : 'Every 0.95 sec!'}
        </text>
        <text x="695" y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {altMode ? 'Alloc rate: 180 MiB/s' : 'Alloc rate: 420 MiB/s'}
        </text>
        <text x="695" y="140" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
          {altMode ? 'Mark Assist: 0% stall' : 'Mark Assist: 68% CPU'}
        </text>
        <text x="695" y="162" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          STW pause: ~0.4 ms
        </text>

        <rect x="32" y="144" width="540" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="302" y="166" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          T_gc_interval = (H_target − H_live) / R_alloc → shrinks linearly to 0 as H_live → GOMEMLIMIT
        </text>
      </svg>
    );
  }

  if (presetId === 'blk-q2d') {
    const q2dMs = altMode ? 0.06 : 18.12;
    const d2cMs = altMode ? 0.29 : 0.28;
    const totalMs = q2dMs + d2cMs;
    const q2dW = altMode ? 105 : 476;
    const d2cW = altMode ? 245 : 74;

    return (
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
        role="img"
        aria-label="blktrace breakdown comparing Q2D kernel block queue wait versus D2C NVMe device latency"
      >
        <rect
          x="10"
          y="8"
          width="800"
          height="188"
          rx="10"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
        />
        <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
          {altMode
            ? 'io_uring O_DIRECT + none Scheduler: Zero OS Queue Buildup'
            : 'blktrace / biolatency Decomposition: Q2C (await) = Q2D + D2C'}
        </text>
        <text x="794" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
          Total await (Q2C): {totalMs.toFixed(2)} ms
        </text>

        {/* Three tracepoint milestones */}
        <rect x="28" y="48" width="150" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="103" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          Q: block_rq_insert
        </text>
        <text x="103" y="82" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          Enters OS blk-mq queue
        </text>

        <line x1="178" y1="70" x2="404" y2="70" stroke={altMode ? 'var(--ok)' : 'var(--danger)'} strokeWidth="2.2" />
        <polygon points="404,65 412,70 404,75" fill={altMode ? 'var(--ok)' : 'var(--danger)'} />
        <text x="292" y="62" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
          Q2D = {q2dMs.toFixed(2)} ms ({altMode ? '17%' : '98.5%'})
        </text>

        <rect x="414" y="48" width="154" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
        <text x="491" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
          D: block_rq_issue
        </text>
        <text x="491" y="82" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          Sent to NVMe SQ ring
        </text>

        <line x1="568" y1="70" x2="626" y2="70" stroke="var(--ok)" strokeWidth="2.2" />
        <polygon points="626,65 634,70 626,75" fill="var(--ok)" />
        <text x="598" y="62" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          D2C {d2cMs.toFixed(2)} ms
        </text>

        <rect x="636" y="48" width="156" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="714" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          C: block_rq_complete
        </text>
        <text x="714" y="82" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          NVMe MSI-X IRQ done
        </text>

        {/* Proportional latency bar */}
        <text x="28" y="118" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">
          Latency Share in iostat await:
        </text>
        <rect x="28" y="128" width={q2dW} height="30" rx="5" fill={altMode ? 'var(--teal-soft)' : 'var(--danger-soft)'} stroke={altMode ? 'var(--teal)' : 'var(--danger)'} strokeWidth="1.5" />
        <text x={28 + q2dW / 2} y="147" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Q2D OS Queue: {q2dMs.toFixed(2)} ms
        </text>

        <rect x={34 + q2dW} y="128" width={d2cW} height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
        <text x={34 + q2dW + d2cW / 2} y="147" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          D2C: {d2cMs.toFixed(2)} ms
        </text>

        <text x="28" y="178" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {altMode
            ? 'Healthy: Kernel queue wait eliminated; total I/O time matches physical NVMe media (~350 us).'
            : 'Trap: iostat %util=99% reflects concurrent queue occupancy, NOT slow NVMe hardware (D2C = 280 us)!'}
        </text>
      </svg>
    );
  }

  // vm-reclaim
  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
      role="img"
      aria-label="Linux Page Cache eviction, Direct Reclaim, and major page fault cascade"
    >
      <rect
        x="10"
        y="8"
        width="800"
        height="188"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        {altMode
          ? 'O_DIRECT Analytical Scan: Page Cache Protected, Zero Direct Reclaim'
          : 'Buffered Scan Pollution: Page-Cache Thrashing → Direct Reclaim → Major Faults'}
      </text>
      <text x="794" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
        {altMode ? 'PSI mem full: 0.0% · majflt: 0/s' : 'PSI mem full: 24.2% · majflt: 8,400/s'}
      </text>

      <rect x="26" y="50" width="228" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="140" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. Analytical Table Scanner
      </text>
      <text x="140" y="92" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {altMode ? 'read() with O_DIRECT' : 'Buffered read() 1.2 GB/s'}
      </text>
      <text x="140" y="112" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        {altMode ? 'DMA directly to user buffer' : 'Floods Inactive File LRU list'}
      </text>
      <text x="140" y="138" textAnchor="middle" fontSize="9" fontWeight="700" fill={altMode ? 'var(--ok)' : 'var(--warn)'}>
        {altMode ? '0 Page Cache pages touched' : 'Pushes Page Cache past min'}
      </text>

      <line x1="254" y1="111" x2="292" y2="111" stroke={altMode ? 'var(--ok)' : 'var(--danger)'} strokeWidth="2" />
      <polygon points="292,106 300,111 292,116" fill={altMode ? 'var(--ok)' : 'var(--danger)'} />

      <rect x="302" y="50" width="234" height="122" rx="8" fill={altMode ? 'var(--ok-soft)' : 'var(--warn-soft)'} stroke={altMode ? 'var(--ok)' : 'var(--warn)'} />
      <text x="419" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={altMode ? 'var(--ok)' : 'var(--warn)'}>
        2. Linux Memory Reclaim
      </text>
      <text x="419" y="94" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {altMode ? 'Hot mmap index stays resident' : 'kswapd saturated → Direct Reclaim'}
      </text>
      <text x="419" y="114" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        {altMode ? 'Free pages stay above high mark' : 'Threads stall inside alloc_pages()'}
      </text>
      <text x="419" y="140" textAnchor="middle" fontSize="9" fontWeight="700" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
        {altMode ? 'pgsteal_direct = 0' : '62,000 pages/s stolen synchronously'}
      </text>

      <line x1="536" y1="111" x2="574" y2="111" stroke={altMode ? 'var(--ok)' : 'var(--danger)'} strokeWidth="2" />
      <polygon points="574,106 582,111 574,116" fill={altMode ? 'var(--ok)' : 'var(--danger)'} />

      <rect x="584" y="50" width="210" height="122" rx="8" fill={altMode ? 'var(--teal-soft)' : 'var(--danger-soft)'} stroke={altMode ? 'var(--teal)' : 'var(--danger)'} />
      <text x="689" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={altMode ? 'var(--teal)' : 'var(--danger)'}>
        3. Request Thread Impact
      </text>
      <text x="689" y="94" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {altMode ? '100% minor/in-RAM hits' : '8,400/s Major Faults'}
      </text>
      <text x="689" y="114" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        {altMode ? '0 off-CPU refault sleeps' : 'Hot B-tree refaulted from NVMe'}
      </text>
      <text x="689" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={altMode ? 'var(--ok)' : 'var(--danger)'}>
        {altMode ? 'Request P99: 3.2 ms' : 'Request P99: 290 ms'}
      </text>
    </svg>
  );
}

export function AllocatorGcIoCliffLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('slab-frag');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [altMode, setAltMode] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setAltMode(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.alloc-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, altMode, reducedMotion] }
  );

  const showCounters = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  return (
    <CustomLab
      title="Interactive Diagnostic Lab: Allocators, GC Cliffs & NVMe I/O"
      badge="Memory & I/O · POE"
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
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Presets */}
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

        {/* Step Navigation Pills */}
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

        {/* Symptom Strip (Always visible at Step 0+) */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
            gap: '0.45rem',
            fontSize: '0.76rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Memory / Queue: </span>
            <strong className="mono">{preset.symptoms.memoryOrQueue}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>P99 Latency: </span>
            <strong className="mono" style={{ color: 'var(--warn)' }}>
              {preset.symptoms.p99Latency}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>PSI / Runtime: </span>
            <strong className="mono">{preset.symptoms.psiLine}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Workload: </span>
            <strong className="mono">{preset.symptoms.workload}</strong>
          </div>
        </div>

        {/* Prediction Question Stem Directly Above Predict: Buttons */}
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

        {/* Primary Subsystem Visualization */}
        <div className="panel-box alloc-lab-anim" style={{ padding: '0.55rem 0.75rem' }}>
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
                  {preset.altToggleLabel}:
                </span>
                <button
                  type="button"
                  className={`step-btn ${!altMode ? 'active' : ''}`}
                  onClick={() => setAltMode(false)}
                >
                  {preset.altToggleDefaultName}
                </button>
                <button
                  type="button"
                  className={`step-btn ${altMode ? 'active' : ''}`}
                  onClick={() => setAltMode(true)}
                >
                  {preset.altToggleAltName}
                </button>
              </div>
            )}
          </div>
          <SubsystemSvg presetId={presetId} step={step} altMode={altMode} />
        </div>

        {/* Kernel & Runtime Counters (Step 2+) */}
        <div className="panel-box alloc-lab-anim" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.77rem' }}>
              Kernel, Allocator &amp; Garbage Collector (GC) Telemetry
            </strong>
            <span className="status-pill">{showCounters ? 'Live Counters' : 'Hidden until Step 3'}</span>
          </div>
          {showCounters ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '0.45rem',
                fontSize: '0.76rem',
              }}
            >
              {preset.counters.map((row) => (
                <div
                  key={row.label}
                  style={{
                    padding: '0.35rem 0.55rem',
                    borderRadius: 6,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.15rem',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{row.label}</span>
                  <strong className="mono" style={{ color: TONE_COLOR[row.tone] }}>
                    {row.value}
                  </strong>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', padding: '0.35rem 0' }}>
              Advance to <strong>Step 3 (Kernel &amp; Runtime Counters)</strong> to verify hardware, GC, and block-layer telemetry.
            </div>
          )}
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div
          className={`lab-banner ${
            showVerdict
              ? prediction === null || predictionMatched
                ? 'lab-banner--ok'
                : 'lab-banner--warn'
              : ''
          }`}
          style={{ fontSize: '0.8rem' }}
        >
          <div>
            <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
          </div>
          {showVerdict && (
            <div style={{ marginTop: '0.45rem', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                {prediction === null ? (
                  <AlertTriangle size={15} style={{ color: 'var(--warn)', flexShrink: 0 }} />
                ) : predictionMatched ? (
                  <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                ) : (
                  <AlertTriangle size={15} style={{ color: 'var(--warn)', flexShrink: 0 }} />
                )}
                <span>
                  <strong>Verdict ({PREDICTION_LABELS[preset.truth]}):</strong> {preset.verdictSummary}
                </span>
              </div>
              {prediction !== null && !predictionMatched && (
                <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                  Your prediction was <strong>{PREDICTION_LABELS[prediction]}</strong> — revisit Step 2 &amp; Step 3 to see
                  which counter exposed the bottleneck.
                </div>
              )}
              <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--ok)' }}>
                Engineering Fix: {preset.fixAction}
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '0.73rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-subtle)',
                  padding: '0.28rem 0.5rem',
                  borderRadius: 5,
                  border: '1px solid var(--border)',
                }}
              >
                $ {preset.cliCommand}
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
