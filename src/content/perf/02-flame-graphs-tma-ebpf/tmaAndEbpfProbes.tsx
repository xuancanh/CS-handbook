import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';
import { FlameGraphTmaLab } from './labs/FlameGraphTmaLab';

function TmaPipelineAllocationSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Top-Down Microarchitecture Analysis decision tree partitioning every CPU pipeline allocation slot into Retiring, Bad Speculation, Frontend Bound, or Backend Bound"
    >
      {/* Root: Pipeline Issue Point */}
      <rect x="230" y="10" width="360" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="410" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Pipeline Allocation Slot (W = 4–6 uOps / cycle)
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Instruction Decode Queue (IDQ) → Reorder Buffer (ROB)
      </text>

      {/* Level 1 split lines */}
      <line x1="340" y1="54" x2="215" y2="86" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="480" y1="54" x2="605" y2="86" stroke="var(--warn)" strokeWidth="1.8" />

      <text x="256" y="72" textAnchor="end" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Slot Issued uOp? YES
      </text>
      <text x="564" y="72" textAnchor="start" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        Slot Empty? (Stall)
      </text>

      {/* Issued branch */}
      <rect x="115" y="88" width="200" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="215" y="108" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Did uOp Eventually Retire?
      </text>

      {/* Stall branch */}
      <rect x="505" y="88" width="200" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="605" y="108" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Did Frontend Deliver uOp?
      </text>

      {/* 4 Leaves */}
      <line x1="165" y1="120" x2="108" y2="146" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="265" y1="120" x2="310" y2="146" stroke="var(--warn)" strokeWidth="1.6" />
      <line x1="555" y1="120" x2="510" y2="146" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="655" y1="120" x2="712" y2="146" stroke="var(--danger)" strokeWidth="1.6" />

      {/* 1. Retiring */}
      <rect x="14" y="148" width="186" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="107" y="168" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        1. Retiring
      </text>
      <text x="107" y="185" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Useful committed work
      </text>
      <text x="107" y="201" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Target high (watch uCode / SIMD)
      </text>

      {/* 2. Bad Speculation */}
      <rect x="216" y="148" width="186" height="68" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="309" y="168" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        2. Bad Speculation
      </text>
      <text x="309" y="185" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Squashed uOps + recovery
      </text>
      <text x="309" y="201" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Branch mispredicts / clears
      </text>

      {/* 3. Frontend Bound */}
      <rect x="418" y="148" width="186" height="68" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="511" y="168" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        3. Frontend Bound
      </text>
      <text x="511" y="185" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        No uOp ready at IDQ
      </text>
      <text x="511" y="201" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ICache / ITLB / Decode stalls
      </text>

      {/* 4. Backend Bound */}
      <rect x="620" y="148" width="186" height="68" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="713" y="168" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        4. Backend Bound
      </text>
      <text x="713" y="185" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        ROB / Load-Store Queue full
      </text>
      <text x="713" y="201" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Last-Level Cache / DRAM stalls
      </text>
    </svg>
  );
}

function EbpfArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of legacy user-space event dumping versus Extended Berkeley Packet Filter in-kernel Verifier, JIT compilation, and BPF Map histogram aggregation"
    >
      {/* Left: Legacy event copying */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Legacy Event Dump (perf sched / strace)
      </text>
      <text x="30" y="50" fontSize="9.4" fill="var(--text-muted)">
        Copies every raw kernel event across boundary to disk/userspace
      </text>

      <rect x="30" y="68" width="150" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="105" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Kernel Tracepoint
      </text>
      <text x="105" y="102" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        500k events / sec
      </text>

      <line x1="180" y1="90" x2="224" y2="90" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="224,85 234,90 224,95" fill="var(--danger)" />

      <rect x="236" y="68" width="148" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="310" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        User Daemon / Disk
      </text>
      <text x="310" y="102" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        100+ MB/s perf.data
      </text>

      <rect x="30" y="130" width="354" height="56" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="150" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        High ring-buffer contention &amp; event drops
      </text>
      <text x="207" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        strace ptrace halts target thread twice/syscall (10–100× slower)
      </text>

      {/* Right: eBPF */}
      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. eBPF In-Kernel Aggregation (Zero Dump)
      </text>
      <text x="436" y="50" fontSize="9.4" fill="var(--text-muted)">
        Static Verifier → Just-In-Time (JIT) native code → Kernel Maps
      </text>

      <rect x="436" y="68" width="110" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="491" y="87" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        eBPF Verifier
      </text>
      <text x="491" y="102" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        bounded + safe
      </text>

      <line x1="546" y1="91" x2="564" y2="91" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="564,86 572,91 564,96" fill="var(--ok)" />

      <rect x="574" y="68" width="102" height="46" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="625" y="87" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        JIT Probe
      </text>
      <text x="625" y="102" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        runs in-kernel
      </text>

      <line x1="676" y1="91" x2="694" y2="91" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="694,86 702,91 694,96" fill="var(--ok)" />

      <rect x="704" y="68" width="88" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="748" y="87" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        BPF Map
      </text>
      <text x="748" y="102" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        log₂ buckets
      </text>

      <rect x="436" y="130" width="354" height="56" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="150" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        User space reads 64-slot histogram 1×/sec (~512 B/s!)
      </text>
      <text x="613" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Zero context-switch overhead/event · Safe without kernel modules
      </text>
    </svg>
  );
}

export const tmaAndEbpfProbesTopic: Topic = {
  id: 'tma-and-ebpf-probes',
  number: '3.2',
  title: 'Top-Down Microarchitecture Analysis (TMA) & eBPF Kernel Probes',
  summary:
    'Deconstruct CPU pipeline stalls using Intel’s 4-slot Top-Down Microarchitecture Analysis (TMA) hierarchy, aggregate kernel latency histograms safely via eBPF (biolatency, runqlat, profile), and diagnose realistic bottlenecks in the interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'tma-four-slot-pipeline-tree',
      number: '3.2.1',
      title: 'Top-Down Microarchitecture Analysis (TMA) 4-Slot Pipeline Tree',
      depth: 'internals',
      summary:
        'Partition every pipeline allocation slot into Retiring, Bad Speculation, Frontend Bound, and Backend Bound, derive exact Performance Monitoring Unit (PMU) counter equations, and avoid IPC illusions.',
      prerequisites: ['Section 3.1.1 (Performance Monitoring Unit)'],
      terms: [
        'Top-Down Microarchitecture Analysis (TMA)',
        'Instructions Per Cycle (IPC)',
        'Micro-Operation (uOp)',
        'Reorder Buffer (ROB)',
        'Instruction Decode Queue (IDQ)',
        'Last-Level Cache (LLC)',
      ],
      slides: [
        {
          id: 'tma-pipeline-issue-slots',
          title: 'Why IPC Alone Lies: Pipeline Issue Slots & The TMA 4-Way Partition',
          subtitle:
            'Moving past single-number Instructions Per Cycle (IPC) by classifying every Micro-Operation (uOp) slot at the Instruction Decode Queue (IDQ) to Reorder Buffer (ROB) boundary',
          tag: 'Internals · TMA Level 1',
          fragments: 2,
          takeaway:
            'Every pipeline allocation slot in every unhalted cycle belongs to exactly one of four mutually exclusive buckets summing to 100%: Retiring, Bad Speculation, Frontend Bound, or Backend Bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--border-strong)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Core Vocabulary:</strong> <strong>Instructions Per Cycle (IPC)</strong> measures average
                  instructions completed per clock tick (e.g., max 4.0 on a 4-wide core). Modern x86/ARM CPUs decode
                  instructions into tiny <strong>Micro-Operations (uOps)</strong> queued in the Frontend’s{' '}
                  <strong>Instruction Decode Queue (IDQ)</strong>, then issue up to <code>W = 4–6</code> uOps/cycle
                  into the Backend’s <strong>Reorder Buffer (ROB)</strong> for out-of-order execution.
                </div>
              </div>
              <TmaPipelineAllocationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Why Low IPC Is Ambiguous Without TMA
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Observing <code>IPC = 0.5</code> on a 4-wide superscalar core only tells you that <code>87.5%</code>{' '}
                      of theoretical bandwidth was lost. It could be <strong>Frontend Bound</strong> (instruction cache
                      misses in bloated binaries), <strong>Bad Speculation</strong> (random branches), or{' '}
                      <strong>Backend Bound</strong> (Dynamic Random-Access Memory (DRAM) cache misses). Each demands an
                      entirely different fix!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. The Allocation-Point Conservation Law
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because Ahmad Yasin’s <strong>Top-Down Microarchitecture Analysis (TMA)</strong> measures slots at
                      one single hardware interface—the <code>W</code>-wide rename/allocation stage—the four percentages
                      are strictly additive and sum to <code>100%</code> without double-counting overlapping stalls.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Older CPU counter methodologies counted raw <em>stall cycles</em> independently (L2 miss stalls, branch
                mispredict cycles, divider stalls), which frequently summed to <code>&gt; 200%</code> of runtime because
                an Out-of-Order core overlaps multiple misses concurrently! TMA solves this by measuring{' '}
                <em>pipeline slots</em> at the exact point where uOps leave the Frontend (<code>IDQ</code>) and enter
                the Backend (<code>ROB</code> / Reservation Station).
              </p>
            </>
          ),
          terms: [
            'Top-Down Microarchitecture Analysis (TMA)',
            'Instructions Per Cycle (IPC)',
            'Micro-Operation (uOp)',
            'Reorder Buffer (ROB)',
            'Instruction Decode Queue (IDQ)',
          ],
          references: [
            {
              label: 'A Top-Down Method for Performance Analysis and Counters Architecture',
              authors: 'Yasin, A.',
              venue: 'IEEE International Symposium on Performance Analysis of Systems and Software (ISPASS), pp. 35–44',
              year: 2014,
            },
          ],
        },
        {
          id: 'tma-pmu-slot-derivation',
          title: 'Deriving TMA Level-1 Formulas from Hardware PMU Counters',
          subtitle:
            'Exact Performance Monitoring Unit (PMU) counter equations for a W-wide superscalar core (W = 4 on Skylake/Zen2, W = 6 on Golden Cove/P-core)',
          tag: 'Internals · PMU Equations',
          fragments: 0,
          takeaway:
            'Four hardware PMU counters (CLK_UNHALTED, UOPS_RETIRED, UOPS_ISSUED, IDQ_NOT_DELIVERED) plus RECOVERY_CYCLES partition 100% of pipeline slots via perf stat --topdown.',
          visual: (
            <Derivation
              title="TMA Level-1 Slot Equations (Yasin, ISPASS 2014)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Total Available Pipeline Slots',
                  tex: '\\text{TotalSlots} = W \\times \\text{CPU\\_CLK\\_UNHALTED.THREAD}',
                  note: 'Every unhalted clock cycle exposes W allocation slots (e.g. W = 4 on Skylake, W = 6 on Alder/Raptor Lake P-cores). Halted/idle sleep cycles are excluded.',
                },
                {
                  label: 'Retiring Fraction (Useful Committed Work)',
                  tex: '\\text{Retiring} = \\frac{\\text{UOPS\\_RETIRED.RETIRE\\_SLOTS}}{\\text{TotalSlots}}',
                  note: 'Slots that carried a uOp which successfully reached architectural retirement. Note: high Retiring can still hide inefficiency if instructions are scalar instead of Single Instruction, Multiple Data (SIMD) or microcoded.',
                },
                {
                  label: 'Bad Speculation Fraction (Squashed Work + Flush Recovery)',
                  tex: '\\text{BadSpeculation} = \\frac{\\text{UOPS\\_ISSUED.ANY} - \\text{UOPS\\_RETIRED.RETIRE\\_SLOTS} + W \\times \\text{INT\\_MISC.RECOVERY\\_CYCLES}}{\\text{TotalSlots}}',
                  note: 'Counts two penalties: slots wasted issuing uOps down a wrong speculative path that never retired, plus W empty slots per cycle while the ROB rolls back after a branch misprediction or machine clear.',
                },
                {
                  label: 'Frontend Bound Fraction (Starved Decode/Fetch)',
                  tex: '\\text{FrontendBound} = \\frac{\\text{IDQ\\_UOPS\\_NOT\\_DELIVERED.CORE}}{\\text{TotalSlots}}',
                  note: 'Slots where the Backend was ready to accept work, but the Frontend delivered fewer than W uOps due to Instruction Cache (ICache) misses, Instruction Translation Lookaside Buffer (ITLB) misses, or decode bandwidth limits.',
                },
                {
                  label: 'Backend Bound Residual Invariant',
                  tex: '\\text{BackendBound} = 1 - \\bigl(\\text{Retiring} + \\text{BadSpeculation} + \\text{FrontendBound}\\bigr)',
                  note: 'Any remaining unallocated slot when the Frontend DID have uOps ready means the Backend could not accept them (ROB full, Load/Store buffers full on Last-Level Cache / DRAM misses, or Execution Port contention).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Modern Linux kernels expose TMA Level-1 directly via Intel’s dedicated fixed-function{' '}
                <code>PERF_METRICS</code> MSR (available since Ice Lake) when running <code>perf stat --topdown</code>,
                and Andi Kleen’s <code>toplev</code> (part of <code>pmu-tools</code>) automates recursive Level-1
                through Level-4 PMU counter multiplexing across Intel and AMD Zen processors.
              </p>
              <Callout kind="production" title="Hyper-Threading (SMT) Slot Normalization">
                When Simultaneous Multithreading (SMT) is enabled, two logical threads share the physical Frontend and
                Backend, so some counters (such as <code>IDQ_UOPS_NOT_DELIVERED.CORE</code> and{' '}
                <code>CPU_CLK_UNHALTED.THREAD_ANY</code>) must be normalized carefully across sibling hardware threads
                to prevent misattributing sibling contention.
              </Callout>
            </>
          ),
          terms: ['Simultaneous Multithreading (SMT)', 'perf stat --topdown'],
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures Optimization Reference Manual (TMA Appendix)',
              authors: 'Intel Corporation',
              venue: 'Intel Developer Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'tma-level2-drilldown-and-traps',
          title: 'TMA Level-2 Drilldown & Counter-Intuitive Bottleneck Traps',
          subtitle:
            'Trace four real workloads through TMA Level-1 and Level-2 counters—including why 75% Retiring can still be 8× slower than optimal',
          tag: 'Internals · Level-2 Triage',
          fragments: 2,
          takeaway:
            'Follow the highest Level-1 slot down to Level-2 (Memory vs. Core Bound, Fetch Latency vs. Bandwidth), and remember high Retiring without SIMD or cache efficiency can still leave 4–8× speedup on the table.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Workload Signatures Across TMA Level-1 & Level-2"
                columns={['PMU Metric / Level', 'Reading', 'Diagnostic State']}
                steps={[
                  {
                    label: 'DRAM Pointer Chase',
                    summary: 'Linked-list / pointer-chasing hash table exceeds Last-Level Cache (LLC) capacity.',
                    status: 'fault',
                    state: {
                      'IPC (4-wide)': '0.38',
                      'Retiring': '10%',
                      'Bad Speculation': '4%',
                      'Frontend Bound': '7%',
                      'Backend Bound (L1)': '79% -> L2: Memory Bound (DRAM Bound 68%)',
                    },
                  },
                  {
                    label: 'Port-Saturated Crypto',
                    summary: 'Tight scalar arithmetic / integer division loop saturating Execution Port 0/1 with zero cache misses.',
                    status: 'normal',
                    state: {
                      'IPC (4-wide)': '1.45',
                      'Retiring': '36%',
                      'Bad Speculation': '2%',
                      'Frontend Bound': '5%',
                      'Backend Bound (L1)': '57% -> L2: Core Bound (Port / Divider Stalls)',
                    },
                  },
                  {
                    label: 'Bloated Microservice',
                    summary: '120 MB static binary with deep virtual dispatch causes ICache & ITLB thrashing.',
                    status: 'fault',
                    state: {
                      'IPC (4-wide)': '0.88',
                      'Retiring': '22%',
                      'Bad Speculation': '9%',
                      'Frontend Bound': '52% -> L2: Fetch Latency (ICache & ITLB Miss)',
                      'Backend Bound (L1)': '17%',
                    },
                  },
                  {
                    label: 'High-Retiring Scalar Trap',
                    summary: 'Loop hits 74% Retiring (IPC = 2.95), yet processes 1 byte/iter instead of 32-byte AVX2 SIMD!',
                    status: 'ok',
                    state: {
                      'IPC (4-wide)': '2.95',
                      'Retiring': '74% -> L2: Light Operations (Scalar, non-SIMD)',
                      'Bad Speculation': '3%',
                      'Frontend Bound': '8%',
                      'Backend Bound (L1)': '15%',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Frontend Fix: Bolt / PGO / Huge Pages</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When <strong>Frontend Bound &gt; 30%</strong> (<code>Fetch Latency</code>), optimizing data structures
                      will not help! Fix code layout with Profile-Guided Optimization (PGO), Binary Optimization and Layout
                      Tool (BOLT), or <code>2 MiB</code> transparent huge pages for hot <code>.text</code> segments.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. High Retiring ≠ Peak Algorithmic Speed
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      TMA measures <em>microarchitectural utilization</em>, not algorithmic optimality! A scalar loop
                      with <code>74% Retiring</code> can run <code>8×</code> faster via Single Instruction, Multiple Data
                      (SIMD) vectorization—lowering Retiring % while multiplying throughput per second.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                TMA also separates <strong>Memory Bound</strong> (L1/L2/L3/DRAM latency and store-buffer pressure) from{' '}
                <strong>Core Bound</strong> (execution unit port starvation or long dependency chains) inside{' '}
                <code>Backend Bound</code>. Knowing that a loop is <em>Core Bound</em> tells you to break loop-carried
                data dependencies or replace integer division, whereas <em>Memory Bound</em> points directly to struct
                padding, prefetching, or cache-blocking.
              </p>
            </>
          ),
          terms: ['Profile-Guided Optimization (PGO)', 'Binary Optimization and Layout Tool (BOLT)', 'Single Instruction, Multiple Data (SIMD)'],
        },
        {
          id: 'check-tma-classification',
          title: 'Diagnostic Check: TMA Classification & Hardware Counters',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          takeaway:
            'Backend Bound = 1 − (Retiring + Bad Speculation + Frontend Bound); Memory Bound dominates when ROB fills waiting on LLC/DRAM misses.',
          visual: (
            <CheckQuestion
              scenario="On a 4-wide CPU core (W = 4), perf stat on a pointer-chasing hash-table benchmark reports IPC = 0.44, Retiring = 11%, Bad Speculation = 4%, and Frontend Bound = 6%."
              prompt="What is Backend Bound, and which Level-2 bucket explains why the core stalled?"
              options={[
                {
                  id: 'a',
                  label: 'Backend Bound = 21%, dominated by Frontend Fetch Bandwidth stalls',
                  detail: 'Stalls occur before rename because instruction decoding cannot keep up with W = 4.',
                },
                {
                  id: 'b',
                  label: 'Backend Bound = 79%, dominated by Bad Speculation branch recovery cycles',
                  detail: 'ROB slots are squashed on every loop iteration by unpredictable virtual calls.',
                },
                {
                  id: 'c',
                  label: 'Backend Bound = 79%, dominated by Memory Bound (LLC / DRAM latency stalls)',
                  detail: '1 − (11% + 4% + 6%) = 79%; dependent pointer loads fill the ROB while waiting on DRAM.',
                },
                {
                  id: 'd',
                  label: 'Backend Bound cannot be computed without knowing the Off-CPU futex sleep duration',
                  detail: 'TMA percentages sum to 100% only after adding OS scheduler sleep cycles.',
                },
              ]}
              correctId="c"
              explanation="TMA Level-1 slots are mutually exclusive and sum to 100% over unhalted clock cycles: Backend Bound = 100% − (11% + 4% + 6%) = 79%. Because the workload is pointer-chasing across a hash table, dependent cache misses fill the Reorder Buffer (ROB) waiting on Last-Level Cache (LLC) / DRAM loads, placing the bottleneck squarely in Backend Bound → Memory Bound."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Step through the TMA conservation math:</strong> Over unhalted clock cycles, the four Level-1
                categories must sum to 100%, so{' '}
                <code>Backend Bound = 100% − (11% + 4% + 6%) = 79%</code>. Since the workload chases pointers across a
                large hash table, dependent cache misses stall the execution backend waiting on DRAM—landing inside{' '}
                <strong>Backend Bound → Memory Bound</strong>.
              </p>
              <p>
                Notice Option D tests a crucial boundary: TMA divides strictly by{' '}
                <code>CPU_CLK_UNHALTED.THREAD</code> (active unhalted cycles), so OS scheduler sleep time is outside
                TMA’s denominator. That is precisely why we pair TMA with Off-CPU / eBPF tracing!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ebpf-probes-and-tma-lab',
      number: '3.2.2',
      title: 'eBPF Kernel Probes (biolatency, runqlat, profile) & Interactive Lab',
      depth: 'sota',
      summary:
        'Verify how eBPF runs JIT-compiled probes safely inside Linux, measure OS wait time and block I/O with runqlat/biolatency/profile, and triage 4 production scenarios in FlameGraphTmaLab.',
      prerequisites: ['Section 3.1.2 (On-CPU vs. Off-CPU)', 'Section 3.2.1 (TMA 4-Slot Tree)'],
      terms: [
        'Extended Berkeley Packet Filter (eBPF)',
        'BPF Compiler Collection (BCC)',
        'eBPF Verifier',
        'runqlat',
        'biolatency',
      ],
      slides: [
        {
          id: 'ebpf-verifier-jit-in-kernel-maps',
          title: 'eBPF Architecture: Safe In-Kernel Aggregation Without Copying Gigabytes',
          subtitle:
            'How the static Extended Berkeley Packet Filter (eBPF) Verifier, Just-In-Time (JIT) compiler, and BPF Maps enable low-overhead runqlat, biolatency, and profile probes',
          tag: 'SOTA · eBPF Architecture',
          fragments: 2,
          takeaway:
            'eBPF compiles statically verified bytecode directly to native machine code and aggregates timestamps into log₂ kernel maps—cutting telemetry traffic from 100+ MB/s to ~512 B/s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <EbpfArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. What the eBPF Verifier Guarantees</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Before loading any probe into the kernel, the static Verifier performs symbolic execution over all
                      paths: it rejects unbounded loops (requiring bounded <code>bpf_loop</code> / finite iterations),
                      uninitialized stack reads, out-of-bounds pointer arithmetic, and null dereferences—making crashes
                      impossible without writing kernel C modules.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Three Essential Production Probes
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.3rem' }}>
                      <div>
                        <code>profile -F 99</code>: aggregates unique kernel+user stack IDs directly in a{' '}
                        <code>BPF_MAP_TYPE_STACK_TRACE</code> map (no huge <code>perf.data</code> file!).
                      </div>
                      <div>
                        <code>runqlat</code>: measures CPU scheduler queue Wait Time (<code>W</code>) from{' '}
                        <code>sched_wakeup</code> to <code>sched_switch</code>.
                      </div>
                      <div>
                        <code>biolatency</code>: measures block device Service Time (<code>S</code>) from{' '}
                        <code>block_rq_issue</code> to <code>block_rq_complete</code>.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern eBPF observability stacks (<code>bpftrace</code>, <code>libbpf</code> CO-RE — Compile Once, Run
                Everywhere using Kernel BTF type info, and continuous profilers like Parca / Pyroscope) attach directly to
                stable kernel <strong>tracepoints</strong> or dynamic <strong>kprobes/uprobes</strong>. Because
                histograms (like Ch 2’s log₂ bucket indices) update atomically inside kernel maps, continuous always-on
                fleet profiling typically stays below <code>0.5%</code> CPU overhead.
              </p>
            </>
          ),
          terms: [
            'Extended Berkeley Packet Filter (eBPF)',
            'eBPF Verifier',
            'Compile Once – Run Everywhere (CO-RE)',
            'BPF Type Format (BTF)',
          ],
          references: [
            {
              label: 'BPF Performance Tools: Linux System and Application Observability',
              authors: 'Gregg, B.',
              venue: 'Addison-Wesley Professional',
              year: 2019,
            },
          ],
        },
        {
          id: 'ebpf-runqlat-biolatency-profile-code',
          title: 'Anatomy of Production eBPF Probes: profile, runqlat, and biolatency',
          subtitle:
            'Tracing scheduler run-queue latency (runqlat) and block storage I/O latency (biolatency) with in-kernel log₂ histograms',
          tag: 'SOTA · eBPF Probe Internals',
          fragments: 0,
          takeaway:
            'Each latency probe hashes an entity key (TID for runqlat, struct request* for biolatency) on start, computes delta = ktime_get_ns() − start on completion, and increments a kernel log₂ bucket.',
          visual: (
            <CodeWalkthrough
              title="In-Kernel eBPF Latency Probes (libbpf / bpftrace C semantics)"
              filename="ebpf_probes.c"
              language="c"
              code={`// 1. runqlat: CPU Scheduler Run-Queue Wait Time (W)
SEC("tp_btf/sched_wakeup")
int handle_wakeup(struct task_struct *p) {
    u32 tid = p->pid;
    u64 ts  = bpf_ktime_get_ns();
    bpf_map_update_elem(&q_start, &tid, &ts, BPF_ANY);
    return 0;
}
SEC("tp_btf/sched_switch")
int handle_switch(struct task_struct *prev, struct task_struct *next) {
    u32 tid = next->pid;
    u64 *tsp = bpf_map_lookup_elem(&q_start, &tid);
    if (tsp) {
        u64 delta_us = (bpf_ktime_get_ns() - *tsp) / 1000;
        u32 slot = log2_u64(delta_us);       // Ch 2 HdrHistogram log₂ bucket!
        __sync_fetch_and_add(&runqlat_hist[slot], 1);
        bpf_map_delete_elem(&q_start, &tid);
    }
    return 0;
}
// 2. biolatency: Block Device Service Time (S) (key = struct request *rq)
SEC("tp_btf/block_rq_issue")
int handle_bio_issue(struct request *rq) {
    u64 ts = bpf_ktime_get_ns();
    bpf_map_update_elem(&bio_start, &rq, &ts, BPF_ANY);
    return 0;
}`}
              steps={[
                {
                  title: 'Timestamp Thread Wakeup (runqlat)',
                  lines: [2, 3, 4, 5, 6, 7],
                  tag: 'SCHED WAKEUP',
                  explanation:
                    'When an unblocked or newly woken thread is placed onto a Linux Completely Fair Scheduler (CFS) run-queue, sched_wakeup records bpf_ktime_get_ns() keyed by Thread ID (tid).',
                },
                {
                  title: 'Compute Queue Delay on sched_switch',
                  lines: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
                  tag: 'RUNQLAT BUCKET',
                  explanation:
                    'When the scheduler actually dispatches that thread onto a CPU core, handle_switch computes delta_us, maps it to a log₂ histogram slot in kernel RAM, and deletes the map entry—never emitting a raw event to user space!',
                },
                {
                  title: 'Track Block I/O Issue → Complete (biolatency)',
                  lines: [21, 22, 23, 24, 25, 26],
                  tag: 'BIOLATENCY',
                  explanation:
                    'Using the kernel block request pointer (struct request *rq) as the map key cleanly separates OS page-cache/filesystem queueing from actual Non-Volatile Memory Express (NVMe) hardware service time measured between block_rq_issue and block_rq_complete.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <code>biolatency</code> attaches to <code>block_rq_issue</code> rather than{' '}
                <code>block_rq_insert</code> when isolating disk hardware health: <code>insert</code> happens when the
                request enters the Linux block I/O scheduler queue, whereas <code>issue</code> fires when the driver
                submits the request to the NVMe controller—giving you the exact breakdown between kernel I/O queueing
                (<code>W</code>) and physical device latency (<code>S</code>).
              </p>
              <Callout kind="research" title="Continuous Fleet Profiling: profile + DWARF/FP">
                Modern production continuous profilers (such as <code>Parca Agent</code>, <code>Pyroscope</code>, and{' '}
                <code>Polar Signals</code>) combine eBPF <code>perf_event</code> sampling with in-kernel{' '}
                <code>BPF_MAP_TYPE_STACK_TRACE</code> deduplication—and even an eBPF-based DWARF/eh_frame unwinder so
                unmodified Rust/Go/C++ binaries can be profiled continuously without 8 KiB ring-buffer stack copies.
              </Callout>
            </>
          ),
          terms: ['runqlat', 'biolatency', 'btf tracepoint (tp_btf)'],
          references: [
            {
              label: 'Linux Kernel eBPF Documentation & CO-RE Reference',
              authors: 'Starovoitov, A., Borkmann, D., & Nakryiko, A.',
              venue: 'Linux Kernel Documentation (Documentation/bpf/)',
              year: 2024,
            },
          ],
        },
        {
          id: 'flame-graph-tma-lab-slide',
          title: 'Interactive Lab: Flame Graph, Off-CPU & TMA Diagnostic Simulator',
          subtitle:
            'Predict → Observe → Explain (POE): triage DRAM pointer chasing, futex contention, branch misprediction, and CFS run-queue starvation',
          tag: 'Interactive Lab · Flame Graph & TMA',
          fragments: 0,
          takeaway:
            'On-CPU Flame Graphs show WHERE cycles went; Off-CPU Flame Graphs expose sleep waits; TMA explains WHY silicon stalled; eBPF runqlat/biolatency isolate kernel queueing.',
          visual: <FlameGraphTmaLab />,
          notes: (
            <>
              <p>
                Walk through each of the four production presets starting at Step 0 (make your prediction before
                opening the profiler tabs):
              </p>
              <ol>
                <li>
                  <strong>DRAM Pointer Chase:</strong> High CPU (98%), low IPC (0.38). On-CPU Flame Graph isolates{' '}
                  <code>hash_probe()</code>, and TMA proves <code>79% Backend Bound</code> (DRAM loads).
                </li>
                <li>
                  <strong>Global Lock Stall:</strong> Low CPU (14%), <code>410 ms</code> P99. On-CPU Flame Graph
                  misleads by stretching 14% to full width; toggling to Off-CPU exposes <code>futex_wait_queue</code>.
                </li>
                <li>
                  <strong>Random Branch Storm:</strong> Sorted vs. random keys keep CPU at 95% while halving IPC. TMA
                  immediately separates <code>56% Bad Speculation</code> from Backend stalls.
                </li>
                <li>
                  <strong>CPU Queue Starvation:</strong> Efficient On-CPU execution (61% Retiring), yet 128 threads on 8
                  vCPUs trigger <code>138 ms</code> P99 in <code>eBPF runqlat</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-flame-tma-ebpf-sota',
          title: 'Diagnostic Check: End-to-End Root-Cause Triage (Flame Graph + TMA + eBPF)',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          takeaway:
            'Match the symptom to the right instrument: On-CPU Flame Graph (hot function), TMA (pipeline slot), Off-CPU Flame Graph (futex/I/O sleep), eBPF runqlat (CPU run-queue wait).',
          visual: (
            <CheckQuestion
              scenario="A latency-critical microservice running 96 worker threads on an 8-vCPU container suddenly hits P₉₉ = 160 ms during traffic bursts. Each request performs only ~1.8 ms of CPU work with IPC = 1.95 and Retiring = 62% when running, and eBPF biolatency P₉₉ is 95 us."
              prompt="Which diagnostic finding explains the 160 ms P₉₉ tail, and why do On-CPU Flame Graphs and TMA miss it?"
              options={[
                {
                  id: 'a',
                  label: 'TMA Backend Memory Bound stalled the 8 vCPUs, and On-CPU Flame Graphs hid DRAM misses inside idle loops',
                  detail: 'Retiring = 62% proves DRAM stalls dominate unhalted clock cycles.',
                },
                {
                  id: 'b',
                  label: 'biolatency at 95 us indicates NVMe saturation; use DWARF unwinding to inspect block_rq_issue frames',
                  detail: 'NVMe block queues drop below 100 us only when the disk controller is overloaded.',
                },
                {
                  id: 'c',
                  label: '99 Hz PMU sampling aliased with the 1.8 ms request period; switch to gcc -pg instrumentation',
                  detail: 'Compiler hooks measure CPU queue time without NMI jitter.',
                },
                {
                  id: 'd',
                  label: 'eBPF runqlat exposes massive CPU run-queue starvation (W); On-CPU Flame Graphs & TMA only observe threads while scheduled on silicon',
                  detail: '96 runnable threads competing for 8 vCPUs wait tens of milliseconds in TASK_RUNNING before executing their fast 1.8 ms S.',
                },
              ]}
              correctId="d"
              explanation="When threads are runnable (TASK_RUNNING) waiting in the Linux Completely Fair Scheduler (CFS) run-queue for one of 8 vCPUs, they burn zero unhalted CPU cycles on silicon—so neither On-CPU Flame Graphs nor TMA (which divides by CPU_CLK_UNHALTED.THREAD) sees the delay! Only eBPF runqlat (sched_wakeup → sched_switch) captures the scheduler queue wait W."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the elimination logic:</strong> First, <code>IPC = 1.95</code> and{' '}
                <code>Retiring = 62%</code> rule out TMA Backend DRAM stalls (Option A). Second,{' '}
                <code>biolatency = 95 us</code> is blazingly fast NVMe flash, ruling out disk saturation (Option B).
                Third, <code>99 Hz</code> is deliberately coprime to periodic timers (Option C).
              </p>
              <p>
                Notice how cleanly Chapters 1–3 unify here: <code>R = W + S</code> is your diagnostic map across tools.{' '}
                <code>eBPF runqlat</code> measures CPU scheduler <code>W</code>, <code>Off-CPU</code> measures
                sleep/lock/I/O <code>W</code>, <code>On-CPU Flame Graphs</code> locate where <code>S</code> is spent,
                and <code>TMA</code> explains why <code>S</code> took that many clock cycles.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
