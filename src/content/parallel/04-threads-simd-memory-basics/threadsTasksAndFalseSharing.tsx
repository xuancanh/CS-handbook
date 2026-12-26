import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function ConcurrencyVsParallelismSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Concurrency on 1 CPU core interleaving Task A and Task B over time versus Parallelism on 2 CPU cores executing Task A and Task B simultaneously"
    >
      {/* Left Panel: Concurrency (1 Core) */}
      <rect x="14" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Concurrency (Structure) — 1 Core Time-Slicing
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Overlapping task lifetimes; Operating System (OS) context-switches
      </text>

      <text x="30" y="96" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0
      </text>
      <rect x="86" y="72" width="70" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="121" y="94" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task A₁
      </text>

      <rect x="162" y="72" width="70" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="197" y="94" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task B₁
      </text>

      <rect x="238" y="72" width="70" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="273" y="94" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task A₂
      </text>

      <rect x="314" y="72" width="70" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="349" y="94" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task B₂
      </text>

      <line x1="86" y1="124" x2="384" y2="124" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="235" y="140" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        time → (1 instruction stream active at any instant)
      </text>

      <rect x="30" y="154" width="354" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Preemption between load &amp; store still creates data races!
      </text>
      <text x="207" y="187" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Concurrency = dealing with multiple logical flows at once
      </text>

      {/* Right Panel: Parallelism (2 Cores) */}
      <rect x="420" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Parallelism (Execution) — 2 Cores Simultaneous
      </text>
      <text x="436" y="50" fontSize="10" fill="var(--text-muted)">
        Two independent hardware pipelines execute in the same clock cycle
      </text>

      <text x="436" y="88" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0
      </text>
      <rect x="494" y="66" width="142" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="565" y="85" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task A₁
      </text>
      <rect x="644" y="66" width="144" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="716" y="85" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task A₂
      </text>

      <text x="436" y="126" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1
      </text>
      <rect x="494" y="104" width="142" height="30" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="565" y="123" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task B₁
      </text>
      <rect x="644" y="104" width="144" height="30" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="716" y="123" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task B₂
      </text>

      <rect x="436" y="154" width="354" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        True simultaneous execution across physical cores
      </text>
      <text x="613" y="187" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Parallelism = physically executing multiple streams at once
      </text>
    </svg>
  );
}

function FlynnsTaxonomySvg() {
  const cells = [
    {
      x: 16,
      y: 12,
      code: 'SISD',
      title: 'Single Instruction, Single Data',
      desc: 'Classic scalar Central Processing Unit (CPU) pipeline',
      ex: '1 instruction → 1 Arithmetic Logic Unit (ALU) → 1 scalar word',
      tone: 'var(--text-muted)',
      bg: 'var(--bg-subtle)',
      bd: 'var(--border-strong)',
    },
    {
      x: 416,
      y: 12,
      code: 'SIMD',
      title: 'Single Instruction, Multiple Data',
      desc: 'Vector registers executing lockstep lanes in 1 cycle',
      ex: 'x86 & ARM vector register units, Graphics Processing Unit (GPU) warps',
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
      bd: 'var(--accent)',
    },
    {
      x: 16,
      y: 122,
      code: 'MISD',
      title: 'Multiple Instruction, Single Data',
      desc: 'Rare: multiple independent programs check 1 data stream',
      ex: 'Fault-tolerant triple-modular voting (Space Shuttle flight computers)',
      tone: 'var(--purple)',
      bg: 'var(--purple-soft)',
      bd: 'var(--purple)',
    },
    {
      x: 416,
      y: 122,
      code: 'MIMD',
      title: 'Multiple Instruction, Multiple Data',
      desc: 'Multi-core CPUs & distributed clusters running independent PCs',
      ex: 'Multi-core OS threads, async work-stealing pools, clusters',
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
      bd: 'var(--ok)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Flynn's Taxonomy 2 by 2 matrix covering SISD, SIMD, MISD, and MIMD computer architectures"
    >
      {cells.map((c) => (
        <g key={c.code}>
          <rect x={c.x} y={c.y} width="388" height="96" rx="10" fill="var(--bg-elevated)" stroke={c.bd} strokeWidth="1.6" />
          <rect x={c.x + 14} y={c.y + 12} width="64" height="24" rx="5" fill={c.bg} stroke={c.bd} />
          <text x={c.x + 46} y={c.y + 28} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.tone}>
            {c.code}
          </text>
          <text x={c.x + 88} y={c.y + 28} fontSize="11.2" fontWeight="700" fill="var(--text)">
            {c.title}
          </text>
          <text x={c.x + 14} y={c.y + 56} fontSize="10.2" fill="var(--text-secondary)">
            {c.desc}
          </text>
          <text x={c.x + 14} y={c.y + 77} fontSize="9.6" fontFamily="var(--font-mono)" fill={c.tone}>
            e.g. {c.ex}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MesiCacheLineSvg() {
  const states = [
    {
      code: 'M',
      name: 'Modified',
      x: 34,
      y: 28,
      color: 'var(--ok)',
      bg: 'var(--ok-soft)',
      desc: 'Dirty & exclusive. Only this L1D holds valid data; RAM is stale.',
    },
    {
      code: 'E',
      name: 'Exclusive',
      x: 222,
      y: 28,
      color: 'var(--teal)',
      bg: 'var(--teal-soft)',
      desc: 'Clean & only copy. Can silently upgrade E → M on local write.',
    },
    {
      code: 'S',
      name: 'Shared',
      x: 410,
      y: 28,
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
      desc: 'Clean; ≥1 other core may also cache it. Write requires RFO!',
    },
    {
      code: 'I',
      name: 'Invalid',
      x: 598,
      y: 28,
      color: 'var(--danger)',
      bg: 'var(--danger-soft)',
      desc: 'Stale/absent. Any read or write misses L1D and triggers bus/dir.',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="MESI cache coherence states Modified, Exclusive, Shared, Invalid and 64-byte cache line structure"
    >
      <rect x="14" y="10" width="792" height="120" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="25" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        MESI (Modified – Exclusive – Shared – Invalid) Per-Cache-Line Coherence States
      </text>

      {states.map((s) => (
        <g key={s.code}>
          <rect x={s.x} y={s.y + 8} width="176" height="82" rx="8" fill={s.bg} stroke={s.color} strokeWidth="1.6" />
          <text x={s.x + 14} y={s.y + 30} fontSize="14" fontWeight="800" fontFamily="var(--font-mono)" fill={s.color}>
            {s.code}
          </text>
          <text x={s.x + 36} y={s.y + 30} fontSize="11.2" fontWeight="700" fill="var(--text)">
            {s.name}
          </text>
          <text x={s.x + 14} y={s.y + 52} fontSize="9.2" fill="var(--text-secondary)">
            {s.desc.slice(0, 32)}
          </text>
          <text x={s.x + 14} y={s.y + 68} fontSize="9.2" fill="var(--text-secondary)">
            {s.desc.slice(32)}
          </text>
        </g>
      ))}

      {/* Cache Line Anatomy */}
      <rect x="14" y="142" width="792" height="68" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="162" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Hardware Level-1 Data Cache (L1D) Line = 64 Bytes (512 Bits) — Minimum Coherence Unit
      </text>
      <rect x="30" y="172" width="108" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="84" y="190" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Tag + MESI
      </text>

      {Array.from({ length: 8 }, (_, idx) => {
        const bx = 148 + idx * 80;
        return (
          <g key={idx}>
            <rect x={bx} y="172" width="74" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x={bx + 37} y="190" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              +{idx * 8}B (8B)
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const threadsTasksAndFalseSharingTopic: Topic = {
  id: 'threads-tasks-false-sharing',
  number: '1.1',
  title: 'Parallelism Taxonomy, Threads vs. Tasks & Shared-Memory Pitfalls',
  summary:
    'Distinguish concurrent program structure from parallel hardware execution, classify architectures under Flynn’s Taxonomy, compare OS threads with lightweight tasks, trace Read-Modify-Write data races, and eliminate MESI False Sharing.',
  status: 'ready',
  sections: [
    {
      id: 'concurrency-parallelism-flynn',
      number: '1.1.1',
      title: 'Concurrency vs. Parallelism & Flynn’s Taxonomy',
      depth: 'concept',
      summary:
        'Separate concurrency (interleaved task structure) from parallelism (simultaneous hardware execution), classify processors using Flynn’s Taxonomy (SISD, SIMD, MISD, MIMD), and compare data, task, and pipeline decomposition.',
      prerequisites: [],
      terms: [
        'Concurrency vs. Parallelism',
        'Flynn’s Taxonomy (SISD / SIMD / MISD / MIMD)',
        'Data / Task / Pipeline Parallelism',
        'Simultaneous Multithreading (SMT)',
      ],
      slides: [
        {
          id: 'concurrency-vs-parallelism',
          title: 'Concurrency (Structure) vs. Parallelism (Hardware Execution)',
          subtitle:
            'Why a single Central Processing Unit (CPU) core can be concurrent without parallelism—and why both still suffer data races',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Concurrency is a structural property of interleaved tasks; parallelism is the simultaneous physical execution of multiple instruction streams on separate hardware.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConcurrencyVsParallelismSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Concurrency — Composition of Independent Flows</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An event loop or Operating System (OS) scheduler multiplexing 10,000 Input/Output (I/O) sockets on
                      1 core is <strong>concurrent</strong>: tasks make interleaved progress without running in the
                      same clock cycle.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Parallelism — Simultaneous Physical Throughput
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Multiple cores—or Simultaneous Multithreading (SMT) hardware threads and vector lanes—execute
                      independent work <strong>in the same nanosecond</strong> to reduce wall-clock runtime or boost
                      throughput.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                As Rob Pike famously summarized: <em>“Concurrency is about dealing with lots of things at once;
                parallelism is about doing lots of things at once.”</em> A concurrent program is structured so that
                subtasks can progress out of order without deadlocking; whether it executes in parallel depends on
                available hardware cores and vector units.
              </p>
              <Callout kind="pitfall" title="Single-Core Concurrency Still Races">
                Developers sometimes assume single-core execution cannot have data races. False! If the OS kernel
                preempts Task A right after it loads <code>counter</code> into a register and schedules Task B, both
                tasks compute stale updates and overwrite each other—requiring proper synchronization on 1 core just as
                on 64 cores.
              </Callout>
            </>
          ),
          terms: ['Concurrency vs. Parallelism', 'Simultaneous Multithreading (SMT)'],
          references: [
            {
              label: 'Concurrency is not Parallelism',
              authors: 'Pike, R.',
              venue: 'Heroku Waza Conference',
              year: 2012,
            },
            {
              label: 'The Art of Multiprocessor Programming (2nd ed., Ch. 1)',
              authors: 'Herlihy, M., Shavit, N., Luchangco, V., & Spear, M.',
              venue: 'Morgan Kaufmann',
              year: 2020,
            },
          ],
        },
        {
          id: 'flynns-taxonomy-decomposition',
          title: 'Flynn’s Taxonomy (SISD, SIMD, MISD, MIMD) & Decomposition Patterns',
          subtitle:
            'Classifying hardware by instruction and data streams, and mapping workloads to Data, Task, and Pipeline parallelism',
          tag: 'Concept · Architecture Taxonomy',
          fragments: 2,
          takeaway:
            'Modern servers combine MIMD multi-core execution with SIMD vector units inside every core; workloads decompose via Data, Task, or Pipeline parallelism.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FlynnsTaxonomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Data vs. Task Parallelism</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Data parallelism</strong> applies the same kernel across array slices (ideal for Single
                      Instruction, Multiple Data [SIMD] and GPU warps). <strong>Task parallelism</strong> schedules
                      heterogeneous Directed Acyclic Graph (DAG) functions across Multiple Instruction, Multiple Data
                      (MIMD) cores.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Pipeline Parallelism &amp; Hybrid Hardware
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Pipeline parallelism</strong> streams items through ordered stages (Decode → Transform →
                      Compress) bounded by the slowest stage. A modern 64-core server CPU runs 64-way MIMD threads, each
                      issuing 8- or 16-wide vector Single Instruction, Multiple Data (SIMD) lanes inside every core!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Michael Flynn’s 1972 taxonomy classifies computers along two orthogonal axes: how many{' '}
                <strong>instruction streams</strong> are decoded per cycle (Single vs. Multiple) and how many{' '}
                <strong>data items</strong> each instruction operates on (Single vs. Multiple).
              </p>
              <ul>
                <li>
                  <strong>SISD:</strong> Traditional uniprocessor executing one instruction stream on one scalar datum
                  (still features instruction-level pipelining and superscalar dispatch under the hood).
                </li>
                <li>
                  <strong>SIMD:</strong> One instruction counter drives 4, 8, or 16 parallel lanes simultaneously—zero
                  extra instruction-fetch/decode energy per lane.
                </li>
                <li>
                  <strong>MISD:</strong> Almost nonexistent in general-purpose compute; used in safety-critical aerospace
                  voting systems where N distinct software stacks verify one sensor stream.
                </li>
                <li>
                  <strong>MIMD:</strong> Today’s dominant multi-core and distributed paradigm—every core maintains its own
                  program counter, registers, and private L1/L2 caches.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Flynn’s Taxonomy (SISD / SIMD / MISD / MIMD)',
            'Data / Task / Pipeline Parallelism',
          ],
          references: [
            {
              label: 'Some Computer Organizations and Their Effectiveness',
              authors: 'Flynn, M. J.',
              venue: 'IEEE Transactions on Computers, C-21(9), pp. 948–960',
              year: 1972,
            },
            {
              label: 'Computer Architecture: A Quantitative Approach (6th ed., Ch. 4)',
              authors: 'Hennessy, J. L. & Patterson, D. A.',
              venue: 'Morgan Kaufmann',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-flynn-concurrency',
          title: 'Diagnostic Check: Concurrency, Parallelism & Flynn’s Taxonomy',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'A multi-core CPU executing AVX2 vector kernels combines MIMD across cores with SIMD inside each core; an async event loop on 1 core is concurrent without hardware parallelism.',
          visual: (
            <CheckQuestion
              scenario="A high-frequency telemetry service runs 16 Operating System (OS) worker threads pinned to 16 physical Central Processing Unit (CPU) cores, and each worker computes dot products using 256-bit Advanced Vector Extensions 2 (AVX2) registers."
              prompt="Which classification accurately describes this system’s hardware execution model?"
              options={[
                {
                  id: 'a',
                  label: 'Pure SISD concurrency because the workers belong to one OS process',
                  detail: 'OS process boundaries do not prevent simultaneous hardware execution.',
                },
                {
                  id: 'b',
                  label: 'Hybrid MIMD across the 16 cores with SIMD data parallelism inside each core',
                  detail: '16 independent program counters (MIMD) each drive 8-wide 256-bit vector lanes (SIMD).',
                },
                {
                  id: 'c',
                  label: 'MISD pipeline parallelism because all 16 threads share one virtual address space',
                  detail: 'MISD feeds one identical data stream to multiple differing instruction streams.',
                },
                {
                  id: 'd',
                  label: 'Pure SIMD across the whole socket, so all 16 cores share one program counter',
                  detail: 'CPU cores have independent program counters; only lanes inside each core share one instruction.',
                },
              ]}
              correctId="b"
              explanation="Each of the 16 CPU cores fetches and executes its own instruction stream independently (MIMD), while each AVX2 instruction inside a core executes one operation across eight 32-bit floats simultaneously (SIMD). Combining MIMD + SIMD yields 16 × 8 = 128 floats per vector step."
            />
          ),
          notes: (
            <p>
              Real-world performance engineering always stacks both layers: coarse-grained{' '}
              <strong>MIMD task/data partitioning</strong> across cores and fine-grained <strong>SIMD vectorization</strong>{' '}
              inside each core.
            </p>
          ),
        },
      ],
    },
    {
      id: 'threads-tasks-races-sync',
      number: '1.1.2',
      title: 'OS Threads vs. Lightweight Tasks, Data Races & Synchronization',
      depth: 'mechanism',
      summary:
        'Contrast kernel-scheduled Operating System (OS) threads against user-space lightweight tasks, trace non-atomic Read-Modify-Write (RMW) lost updates, and compare mutexes, hardware atomics, and barriers.',
      terms: [
        'OS Thread vs. Lightweight Task',
        'Read–Modify–Write (RMW) Race',
        'Mutex & Futex',
        'Hardware Atomic Fetch-Add (LOCK XADD)',
        'Barrier Synchronization',
      ],
      slides: [
        {
          id: 'os-threads-vs-tasks',
          title: 'Operating System (OS) Threads vs. Lightweight User-Space Tasks',
          subtitle:
            'Why spawning 100,000 Portable Operating System Interface (POSIX) threads fails while 100,000 tasks thrive',
          tag: 'Mechanism · Execution Units',
          fragments: 2,
          takeaway:
            'Kernel OS threads (1:1) cost ~1–3 µs per context switch and reserve megabytes of stack; M:N lightweight tasks switch in ~20 ns in user space atop a P-core worker pool.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Approximate Runtime Overhead: OS Kernel Thread vs. User-Space Task (Linux x86-64)"
                defaultScale="log"
                items={[
                  {
                    label: 'OS Thread Context Switch',
                    sublabel: 'Kernel trap, scheduler runqueue, Translation Lookaside Buffer (TLB) / cache pressure',
                    value: 2000,
                    displayValue: '~1,500–3,000 ns',
                    tone: 'danger',
                  },
                  {
                    label: 'OS Thread Spawn (clone)',
                    sublabel: 'mmap 2–8 MiB stack, kernel task_struct allocation',
                    value: 12000,
                    displayValue: '~10,000–20,000 ns',
                    tone: 'warn',
                  },
                  {
                    label: 'User-Space Task Switch',
                    sublabel: 'Go goroutine / Tokio future / Rayon task on work-stealing deque',
                    value: 25,
                    displayValue: '~15–40 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'User-Space Task Spawn',
                    sublabel: 'Arena push or 2 KiB stack / state-machine frame',
                    value: 40,
                    displayValue: '~20–60 ns',
                    tone: 'accent',
                  },
                ]}
                footnote="Log₁₀ scale highlights the ~50×–300× cost gap between kernel-scheduled 1:1 threads and M:N user-space schedulers."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Kernel Threads (1:1 Model)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Managed by the kernel scheduler (<code>pthread_create</code> / Linux <code>clone()</code>).
                      Preemptive time-slicing guarantees fairness across blocking syscalls, but default 2–8 MiB virtual
                      stacks and kernel-mode transitions limit practical concurrency to roughly{' '}
                      <MathFormula tex="O(P)" /> to a few thousand threads.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Lightweight Tasks (M:N Work-Stealing Model)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Runtimes like Rayon, Intel Threading Building Blocks (TBB), Go, and Tokio multiplex{' '}
                      <MathFormula tex="M" /> logical tasks onto <MathFormula tex="N \approx P" /> pinned kernel worker
                      threads. Tasks avoid kernel traps on yield and naturally saturate all cores without oversubscription.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic mistake in parallel C++/Rust services is spawning one OS thread per sub-task or per network
                connection. Beyond ~10,000 threads, Linux CFS/EEVDF runqueue contention, TLB shootdowns, and L1/L2 cache
                thrashing degrade latency nonlinearly.
              </p>
              <Callout kind="production" title="Rule of Thumb for Thread Pools">
                Pin <strong>compute-bound</strong> worker pools to physical core count (<MathFormula tex="P" /> or{' '}
                <MathFormula tex="P - 1" />), and express fine-grained parallelism as lightweight tasks pushed onto
                per-worker deques. Never run blocking synchronous disk/network I/O inside a fixed compute worker thread
                without offloading to an async reactor or dedicated I/O pool.
              </Callout>
            </>
          ),
          terms: ['OS Thread vs. Lightweight Task'],
          references: [
            {
              label: 'Scheduling Multithreaded Computations by Work Stealing',
              authors: 'Blumofe, R. D. & Leiserson, C. E.',
              venue: 'Journal of the ACM, 46(5), pp. 720–748',
              year: 1999,
            },
            {
              label: 'Native POSIX Thread Library (nptl(7)) & clone(2)',
              authors: 'Linux man-pages project',
              venue: 'Linux Kernel Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'race-conditions-rmw',
          title: 'Data Races: Hand-Tracing a Non-Atomic Read–Modify–Write (RMW) Lost Update',
          subtitle:
            'Why a single C statement (counter++) compiles into three separate machine instructions that interleave unsafely',
          tag: 'Mechanism · Data Races',
          fragments: 2,
          takeaway:
            'A data race occurs when two threads access the same memory location concurrently, at least one access is a write, and no happens-before synchronization orders them—causing lost updates and compiler UB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Tracing Two Cores Executing Unsynchronized counter++ (Initial Value = 42)"
                columns={['Hardware State', 'Value', 'Transition']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Shared memory counter = 42. Both Core 0 and Core 1 call counter++.',
                    state: {
                      'RAM / Shared counter': '42',
                      'Core 0 reg eax': '—',
                      'Core 1 reg ebx': '—',
                    },
                  },
                  {
                    label: 'C0 Load',
                    summary: 'Core 0 executes MOV eax, [counter], reading 42 into its private register.',
                    state: {
                      'RAM / Shared counter': '42',
                      'Core 0 reg eax': '42',
                      'Core 1 reg ebx': '—',
                    },
                  },
                  {
                    label: 'C1 Load',
                    summary: 'Before Core 0 stores back, Core 1 also executes MOV ebx, [counter], reading stale 42!',
                    status: 'fault',
                    state: {
                      'RAM / Shared counter': '42',
                      'Core 0 reg eax': '42',
                      'Core 1 reg ebx': '42 (STALE!)',
                    },
                  },
                  {
                    label: 'Both Add & Store',
                    summary: 'Core 0 stores 42 + 1 = 43, then Core 1 stores 42 + 1 = 43. Expected 44; 1 update is silently lost!',
                    status: 'fault',
                    state: {
                      'RAM / Shared counter': '43 (LOST UPDATE!)',
                      'Core 0 reg eax': '43',
                      'Core 1 reg ebx': '43',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Hardware Root Cause</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A plain Read–Modify–Write (RMW) decomposes into 3 micro-steps: <code>LOAD</code>,{' '}
                      <code>ADD</code>, and <code>STORE</code>. Without bus/cache-line locking, another core can slip
                      between <code>LOAD</code> and <code>STORE</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Compiler Undefined Behavior (UB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Under C11/C++11 and Rust, a data race is <strong>Undefined Behavior</strong>: with{' '}
                      <code>-O2</code>, compilers assume no other thread mutates non-atomic globals and may hoist{' '}
                      <code>while (!done)</code> into an infinite register loop!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that even if a single-word aligned <code>STORE</code> is atomic on x86-64/ARM64, a compound{' '}
                <strong>Read–Modify–Write (RMW)</strong> like <code>counter++</code> or <code>map[k] += v</code> is{' '}
                <em>never</em> atomic unless explicitly compiled to a hardware atomic RMW instruction.
              </p>
              <Callout kind="pitfall" title="Why volatile Does NOT Fix Data Races in C/C++">
                <code>volatile</code> only prevents the compiler from caching a variable in a register or eliding loads;
                it provides <strong>zero atomicity</strong> for RMW operations and <strong>zero memory-ordering guarantees</strong>{' '}
                across CPU store buffers. Always use <code>std::atomic</code> (C++), <code>stdatomic.h</code> (C11), or{' '}
                <code>std::sync::atomic</code> (Rust).
              </Callout>
            </>
          ),
          terms: ['Read–Modify–Write (RMW) Race'],
          references: [
            {
              label: 'Threads Cannot Be Implemented as a Library',
              authors: 'Boehm, H.-J.',
              venue: 'ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)',
              year: 2005,
            },
          ],
        },
        {
          id: 'mutex-atomics-barriers',
          title: 'Synchronization Primitives: Mutexes (Futex), Hardware Atomics & Barriers',
          subtitle:
            'Choosing the right coordination mechanism across Fast Userspace Mutex (futex) locks, LOCK XADD atomics, and phase barriers',
          tag: 'Mechanism · Synchronization',
          fragments: 2,
          takeaway:
            'Use mutexes for multi-field invariants, atomic fetch_add for isolated counters (sharded locally to avoid contention), and barriers to separate parallel DAG phases.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Comparing Mutex, Hardware Atomic RMW, and Barrier Synchronization in C11 / POSIX"
                filename="sync_primitives.c"
                language="c"
                code={`#include <stdatomic.h>
#include <pthread.h>

// 1. Mutex: protects multi-word invariants via Compare-And-Swap (CAS) + futex
void push_safe(pthread_mutex_t *mtx, Queue *q, int item) {
    pthread_mutex_lock(mtx);     // uncontended ~20 ns; contended -> kernel futex sleep
    q->buf[q->tail++] = item;    // multi-field critical section
    pthread_mutex_unlock(mtx);
}

// 2. Hardware Atomic RMW: single-instruction LOCK XADD (x86) / LDADDAL (ARM64)
void count_atomic(atomic_uint_fast64_t *total) {
    atomic_fetch_add_explicit(total, 1, memory_order_relaxed);
}

// 3. Barrier: all P threads must arrive before any thread enters Phase 2
void run_phased_step(pthread_barrier_t *bar, double *grid) {
    update_interior(grid);
    pthread_barrier_wait(bar);   // wait for all P workers to finish Phase 1
    swap_ghost_cells(grid);
}`}
                steps={[
                  {
                    title: 'Mutex (CAS fast-path + OS futex sleep)',
                    lines: [5, 6, 7, 8, 9],
                    tag: 'Coarse Invariants',
                    explanation:
                      'Modern mutexes attempt a user-space atomic Compare-And-Swap (CAS) first (~15–25 ns uncontended). Only when contended does the thread invoke the Linux Fast Userspace Mutex (futex) syscall to sleep in the kernel instead of burning CPU cycles.',
                  },
                  {
                    title: 'Hardware Atomic Fetch-Add (LOCK XADD / LDADDAL)',
                    lines: [12, 13, 14],
                    tag: 'Lock-Free Scalar',
                    explanation:
                      'Compiles directly to one Instruction Set Architecture (ISA) instruction (LOCK XADD on x86-64, Load-Add-Acquire-Release LDADDAL on ARMv8.1+). Zero kernel traps and deadlock-free, though still bottlenecked by cache-line ownership under heavy multi-core contention.',
                  },
                  {
                    title: 'Phase Barrier (Fork–Join / Bulk Synchronous)',
                    lines: [17, 18, 19, 20, 21],
                    tag: 'Phase Ordering',
                    explanation:
                      'Ensures all P threads complete Phase 1 writes before any thread reads neighbor outputs in Phase 2. Cost grows as O(log P) for tree barriers or O(P) for naive centralized sense-reversing counters.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Contention Scaling Trade-Off</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Replacing a mutex with <code>atomic_fetch_add</code> eliminates lock convoying, but 64 cores hammering
                      a <em>single</em> atomic variable still serialize on Level-1 (L1) cache-line ownership (~100 ns/op → 10M ops/s max).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production Fix: Thread-Local Aggregation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Accumulate in thread-local variables (or cache-line-padded per-core slots) during the hot loop and
                      merge once at the end—scaling throughput linearly to billions of increments/s!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice <code>memory_order_relaxed</code> on a pure statistics counter: it guarantees{' '}
                <strong>atomicity</strong> (zero lost updates) and per-variable modification order without inserting
                unnecessary cross-variable memory fences on weakly ordered architectures like ARM64.
              </p>
              <Callout kind="invariant" title="When Atomics Cannot Replace a Mutex">
                A lock-free atomic instruction only modifies one aligned word (or 16B double-word with{' '}
                <code>LOCK CMPXCHG16B</code>). Whenever an invariant spans multiple disjoint locations (e.g., updating a
                doubly-linked list or debiting Account A + crediting Account B), you need either a mutex or a carefully
                verified multi-step lock-free protocol.
              </Callout>
            </>
          ),
          terms: ['Mutex & Futex', 'Hardware Atomic Fetch-Add (LOCK XADD)', 'Barrier Synchronization'],
          references: [
            {
              label: 'Fuss, Futexes and Furwocks: Fast Userlevel Locking in Linux',
              authors: 'Franke, H., Russell, R., & Kirkwood, M.',
              venue: 'Ottawa Linux Symposium (OLS)',
              year: 2002,
            },
            {
              label: 'Intel 64 and IA-32 Architectures Software Developer’s Manual, Vol. 3A (Ch. 9: Multiple-Processor Management)',
              authors: 'Intel Corporation',
              venue: 'Technical Reference Manual',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-rmw-sync',
          title: 'Diagnostic Check: Contention Scaling & Synchronization Choices',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'Thread-local aggregation with a single final reduction beats both mutexes and shared atomics by orders of magnitude under high core counts.',
          visual: (
            <CheckQuestion
              scenario="A 64-core packet classifier counts matched rules across 64 worker threads (100M packets/sec total). Currently all 64 threads increment one global atomic_uint64_t packet_hits counter via atomic_fetch_add(&packet_hits, 1, memory_order_relaxed), causing 75% CPU time in cache-line stalls."
              prompt="Which redesign eliminates the 64-core coherence bottleneck while preserving exact total counts?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from atomic_fetch_add to pthread_mutex_lock around packet_hits++',
                  detail: 'A mutex still serializes all 64 cores on a single lock word plus futex overhead.',
                },
                {
                  id: 'b',
                  label: 'Change atomic_fetch_add to volatile uint64_t packet_hits++',
                  detail: 'volatile is non-atomic for RMW operations and loses updates silently.',
                },
                {
                  id: 'c',
                  label: 'Give each thread a private local counter (or cache-line-padded slot) and reduce once at read/join time',
                  detail: 'Turns 100M cross-core cache-line transfers/sec into 0 cross-core traffic on the hot path.',
                },
                {
                  id: 'd',
                  label: 'Upgrade memory_order_relaxed to memory_order_seq_cst on the shared atomic',
                  detail: 'Stronger memory ordering adds fence overhead and does not stop cache-line bouncing.',
                },
              ]}
              correctId="c"
              explanation="Even with relaxed ordering, 64 cores executing LOCK XADD on one shared address must pass exclusive ownership of that single 64-byte cache line around all 64 L1D caches sequentially. Thread-local counters keep every write in the core’s own L1D (or register) and reduce 64 values only periodically or at thread join."
            />
          ),
          notes: (
            <p>
              This is the exact pattern used inside Linux kernel <code>percpu_counter</code> and high-throughput
              metrics collectors (e.g., Prometheus/eBPF per-CPU maps).
            </p>
          ),
        },
      ],
    },
    {
      id: 'mesi-and-false-sharing',
      number: '1.1.3',
      title: 'Cache Coherence (MESI) & The False Sharing Performance Cliff',
      depth: 'internals',
      summary:
        'Trace the Modified–Exclusive–Shared–Invalid (MESI) protocol on 64-byte cache lines, quantify False Sharing invalidation ping-pong, and apply alignas(64) padding and Linux perf c2c diagnostics.',
      terms: [
        'MESI Coherence Protocol',
        '64-Byte Cache Line',
        'Read-For-Ownership (RFO)',
        'False Sharing',
        'perf c2c / HITM',
      ],
      slides: [
        {
          id: 'mesi-cache-line-basics',
          title: '64-Byte Cache Lines & The MESI Cache Coherence Protocol',
          subtitle:
            'Why hardware tracks Modified, Exclusive, Shared, and Invalid (MESI) states per 64-byte Level-1 Data Cache (L1D) line—never per variable',
          tag: 'Internals · Cache Coherence',
          fragments: 2,
          takeaway:
            'Multi-core caches preserve the Single-Writer / Multiple-Reader invariant at 64-byte cache-line granularity using MESI state transitions and Read-For-Ownership (RFO) invalidations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MesiCacheLineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Single-Writer / Multiple-Reader Invariant</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At any moment, a 64-byte line may have <strong>many readers</strong> in state <code>S</code>{' '}
                      (Shared) OR <strong>at most one writer</strong> in state <code>M</code>/<code>E</code>{' '}
                      (Modified/Exclusive). Before any core can write, it must invalidate all peer copies.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Read-For-Ownership (RFO) Upgrade Cost
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Writing to a line in state <code>S</code> or <code>I</code> triggers a{' '}
                      <strong>Read-For-Ownership (RFO)</strong> message on the ring/mesh interconnect (~30–80 ns across
                      cores, &gt;120 ns across Non-Uniform Memory Access [NUMA] sockets), compared to ~1 ns for a local <code>M</code> hit.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern x86-64 CPUs actually use 5-state extensions like <strong>MESIF</strong> (Intel adds{' '}
                <em>Forward</em>) or <strong>MOESI</strong> (AMD adds <em>Owned</em> so dirty lines can be shared
                without writing back to DRAM immediately), while Apple Silicon M-series uses <strong>128-byte</strong>{' '}
                cache lines. All share the same 4-state MESI core logic.
              </p>
              <p>
                Crucially, cache tags identify <code>address &gt;&gt; 6</code> (64-byte aligned blocks). Two distinct
                8-byte integers at <code>0x1000</code> and <code>0x1008</code> are indistinguishable to the coherence
                directory!
              </p>
            </>
          ),
          terms: ['MESI Coherence Protocol', '64-Byte Cache Line', 'Read-For-Ownership (RFO)'],
          references: [
            {
              label: 'A Low-Overhead Coherence Solution for Multiprocessors with Private Cache Memories',
              authors: 'Papamarcos, M. S. & Patel, J. H.',
              venue: 'ACM SIGARCH International Symposium on Computer Architecture (ISCA)',
              year: 1984,
            },
            {
              label: 'A Primer on Memory Consistency and Cache Coherence (2nd ed., Ch. 6–7)',
              authors: 'Sorin, D. J., Hill, M. D., & Wood, D. A.',
              venue: 'Morgan & Claypool Synthesis Lectures on Computer Architecture',
              year: 2020,
            },
          ],
        },
        {
          id: 'false-sharing-ping-pong',
          title: 'False Sharing: Independent Variables, Shared 64-Byte Cache Line',
          subtitle:
            'Tracing Read-For-Ownership (RFO) ping-pong across Core 0 L1D, Level-3 (L3) Directory, and Core 1 L1D under MESI',
          tag: 'Internals · False Sharing',
          fragments: 0,
          takeaway:
            'False Sharing occurs when cores write disjoint variables on the same 64-byte cache line, turning ~1 ns local L1D hits into ~45 ns cross-core RFO ping-pongs and retrograde slowdowns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="False Sharing Trace: Core 0 writes c[0] (+0B) while Core 1 writes c[1] (+8B) on Line 0x..00"
                actors={[
                  { id: 'c0', label: 'Core 0 L1D', sublabel: 'writes c[0] (+0B)' },
                  { id: 'dir', label: 'L3 Directory / Bus', sublabel: 'Line 0x..00 (64B)' },
                  { id: 'c1', label: 'Core 1 L1D', sublabel: 'writes c[1] (+8B)' },
                ]}
                steps={[
                  {
                    from: 'c0',
                    to: 'c0',
                    label: 'Both hold Line 0x..00 in S',
                    detail: 'Initial cold read puts the shared array counters[0..7] into both private L1D caches in state Shared (S).',
                    cost: 'State: S / S',
                  },
                  {
                    from: 'c0',
                    to: 'dir',
                    label: 'C0 Write c[0] → RFO Invalidate',
                    detail: 'Core 0 cannot write to S; it sends Read-For-Ownership (RFO) to L3 directory to claim exclusive Modified (M) rights.',
                    cost: '~15 ns',
                  },
                  {
                    from: 'dir',
                    to: 'c1',
                    label: 'Invalidate Core 1 Copy (S → I)',
                    detail: 'Directory invalidates Core 1’s copy even though Core 1 never reads c[0]! Core 0 upgrades to M and writes c[0].',
                    cost: 'C1 → I',
                    kind: 'fault',
                  },
                  {
                    from: 'c1',
                    to: 'dir',
                    label: 'C1 Write c[1] → Miss (I) + RFO!',
                    detail: 'Core 1 writes its own private c[1], hits state I, stalls pipeline, and fires RFO back to steal Line 0x..00.',
                    cost: '~45 ns stall',
                    kind: 'fault',
                  },
                  {
                    from: 'c0',
                    to: 'c1',
                    label: 'Dirty 64B Line Forward (C0 → I, C1 → M)',
                    detail: 'Core 0 flushes its dirty 64B line across the interconnect to Core 1 and drops to Invalid (I). Next iteration repeats in reverse!',
                    cost: 'Ping-pong!',
                    kind: 'fault',
                  },
                ]}
              />
              <Derivation
                title="Quantifying the False Sharing Slowdown Factor (N = 10⁸ Increments)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Padded Local L1D Hit Latency',
                    tex: 'T_{\\text{padded}} = N \\cdot t_{\\text{L1-hit}} = 10^8 \\times 1\\text{ ns} = 0.10\\text{ s}',
                    note: 'When c[0] and c[1] sit on separate 64B cache lines, both cores stay in state M and retire stores every ~1 ns in parallel.',
                  },
                  {
                    label: 'False-Sharing Cross-Core Ping-Pong',
                    tex: 'T_{\\text{false}} \\approx 2N \\cdot t_{\\text{RFO}} = 2 \\times 10^8 \\times 45\\text{ ns} = 9.0\\text{ s}',
                    note: 'Serialized RFO handoffs across 2 cores turn 0.10 s of parallel work into ~9.0 s (~90× slower, or ~45× slower than 1 thread)!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why False Sharing is so insidious in code review: <strong>there is zero logical bug</strong>!
                Mutexes aren’t needed, race detectors (TSan) report zero data races (because <code>c[0]</code> and{' '}
                <code>c[1]</code> are disjoint addresses), yet multi-threaded throughput collapses far below single-threaded
                execution.
              </p>
              <p>
                In terms of Gunther’s Universal Scalability Law (Chapter 1 of this series), False Sharing injects a large
                quadratic coherence penalty <MathFormula tex="\beta &gt; 0" />, causing severe retrograde scaling as you
                add cores.
              </p>
            </>
          ),
          terms: ['False Sharing', 'Read-For-Ownership (RFO)'],
          references: [
            {
              label: 'False Sharing and Spatial Locality in Multiprocessor Caches',
              authors: 'Torrellas, J., Lam, M. S., & Hennessy, J. L.',
              venue: 'IEEE Transactions on Computers, 43(6), pp. 651–663',
              year: 1994,
            },
            {
              label: 'What Every Programmer Should Know About Memory',
              authors: 'Drepper, U.',
              venue: 'Red Hat, Inc. Technical Paper',
              year: 2007,
            },
          ],
        },
        {
          id: 'false-sharing-mitigation-sota',
          title: 'Mitigating False Sharing & 2024–2026 Production Diagnostics (perf c2c)',
          subtitle:
            'Using alignas(64) / 128-byte spatial spacing and Hardware Performance Monitoring Unit (PMU) Hit Modified (HITM) Cache-to-Cache (c2c) profiling',
          tag: 'SOTA · Staff Diagnostics',
          fragments: 2,
          takeaway:
            'Pad hot per-thread structs to cache-line boundaries (64B on x86, 128B on Apple Silicon / Intel spatial-prefetcher workloads) and verify zero HITM stalls in production using Linux perf c2c.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Fixing False Sharing in C++17/C11 & Diagnosing HITM Stalls via Linux perf c2c"
                filename="pad_and_profile.c"
                language="c"
                code={`#include <stdalign.h>
#include <stdint.h>

// BAD: 8 threads writing counters[tid] share 1 cache line (False Sharing!)
struct BadMetrics { uint64_t hits[8]; };

// GOOD: isolate each worker slot onto its own 64B (or 128B) cache line
struct alignas(64) PaddedSlot {
    uint64_t hits;
    uint8_t  pad[64 - sizeof(uint64_t)];
};

// SOTA C++17 / Rust:
// C++17: alignas(std::hardware_destructive_interference_size) uint64_t hits;
// Rust:  crossbeam_utils::CachePadded<AtomicU64> (128B for ARM64/Intel L2!)`}
                steps={[
                  {
                    title: 'Unpadded array packs 8 counters into 64 bytes',
                    lines: [4, 5],
                    tag: 'Anti-Pattern',
                    explanation:
                      'sizeof(uint64_t[8]) == 64 bytes. Threads 0..7 all contend for the exact same L1D cache line tag, causing continuous MESI invalidations.',
                  },
                  {
                    title: 'alignas(64) + explicit padding isolates each slot',
                    lines: [8, 9, 10, 11],
                    tag: '64B Isolation',
                    explanation:
                      'alignas(64) forces the compiler and allocator to align each struct at a 64-byte boundary, ensuring sizeof(PaddedSlot) == 64 so array elements never share a line.',
                  },
                  {
                    title: '128-Byte CachePadded & C++17 Interference Constant',
                    lines: [13, 14, 15],
                    tag: '2024–2026 SOTA',
                    explanation:
                      'Apple Silicon (M1–M4) uses 128-byte L1/L2 lines, and Intel’s L2 spatial prefetcher pairs adjacent 64B lines into 128B blocks—which is why crossbeam_utils::CachePadded uses 128-byte alignment.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. CLI Detection: perf c2c (Cache-to-Cache)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Run <code>perf c2c record -F 60000 -a -- ./app</code> followed by{' '}
                      <code>perf c2c report --stdio</code>. Look for cache lines with high{' '}
                      <strong>Remote/Local Hit Modified (HITM)</strong> counts and multiple writer threads hitting distinct
                      byte offsets within the same 64B line.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Hidden Production Culprits (NUMA &amp; Malloc)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      False Sharing also strikes inside <strong>heap allocators</strong> (two threads allocating 32B objects
                      from the same slab page) and across Non-Uniform Memory Access (NUMA) sockets where cross-socket
                      HITM stalls spike above 150 ns!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A famous real-world production case: Linux kernel <code>struct net_device</code> and lock-free ring buffers
                (such as Disruptor / DPDK / Tokio queues) carefully separate producer <code>head</code> and consumer{' '}
                <code>tail</code> indices by 64–128 bytes specifically to prevent read/write false sharing between the
                enqueue thread and dequeue thread.
              </p>
              <Callout kind="production" title="Read-Mostly vs. Write-Hot Fields">
                Never pad cold read-only fields away from each other—putting read-only configuration constants together on
                one shared cache line improves spatial locality! Only isolate <strong>write-hot</strong> fields mutated by
                distinct threads.
              </Callout>
            </>
          ),
          terms: ['perf c2c / HITM', 'False Sharing'],
          references: [
            {
              label: 'C2C — False Sharing Detection in Linux Perf',
              authors: 'Mario, J.',
              venue: 'Red Hat Developer / Linux perf-c2c(1) Documentation',
              year: 2016,
            },
            {
              label: 'Apple Silicon CPU Optimization Guide (128-Byte Cache Line Architecture)',
              authors: 'Apple Inc.',
              venue: 'Developer Technical Documentation',
              year: 2024,
            },
          ],
        },
      ],
    },
  ],
};
