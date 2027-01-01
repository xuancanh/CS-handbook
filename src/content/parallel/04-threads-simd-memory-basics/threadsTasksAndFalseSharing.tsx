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
      line1: 'Dirty & exclusive copy.',
      line2: 'Only this L1D is valid; RAM stale.',
    },
    {
      code: 'E',
      name: 'Exclusive',
      x: 222,
      y: 28,
      color: 'var(--teal)',
      bg: 'var(--teal-soft)',
      line1: 'Clean & only cached copy.',
      line2: 'Silently upgrades E → M on write.',
    },
    {
      code: 'S',
      name: 'Shared',
      x: 410,
      y: 28,
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
      line1: 'Clean; ≥1 peers cache it.',
      line2: 'Writing requires an RFO first!',
    },
    {
      code: 'I',
      name: 'Invalid',
      x: 598,
      y: 28,
      color: 'var(--danger)',
      bg: 'var(--danger-soft)',
      line1: 'Stale or absent in L1D.',
      line2: 'Read/write misses to bus/dir.',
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
          <text x={s.x + 14} y={s.y + 52} fontSize="9.1" fill="var(--text-secondary)">
            {s.line1}
          </text>
          <text x={s.x + 14} y={s.y + 68} fontSize="9.1" fill="var(--text-secondary)">
            {s.line2}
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
          id: 'parallel-vocab-onramp',
          title: 'First-Principles On-Ramp: Cores, Threads & 4-Task Execution Trace',
          subtitle: 'Building a zero-jargon mental model of sequential vs. concurrent vs. parallel hardware before taxonomy or synchronization',
          tag: 'Concept · Opening On-Ramp',
          fragments: 2,
          takeaway:
            'A CPU core executes one instruction stream at a time; dividing 4 independent 1 ms tasks across 4 cores cuts wall-clock time from 4 ms to 1 ms—while 1 core interleaving them stays at 4 ms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Plain-English Hardware Vocabulary Primer
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>CPU Core:</strong> An independent hardware processor brain with its own registers,{' '}
                      <strong>Arithmetic Logic Unit (ALU)</strong>, and Program Counter (PC) tracking the next instruction.
                    </li>
                    <li>
                      <strong>Instruction Stream vs. Data Stream:</strong> The sequence of machine instructions a core
                      executes vs. the memory values those instructions read and modify.
                    </li>
                    <li>
                      <strong>Wall-Clock Time (Latency) vs. Throughput:</strong> How many milliseconds one job takes end-to-end
                      vs. how many total jobs or operations complete per second.
                    </li>
                  </ul>
                </div>
                <StateTrace
                  title="Concrete Example: 4 Independent 1-ms Tasks [T0, T1, T2, T3]"
                  columns={['Hardware Setup', 'Execution Timeline', 'Wall Time']}
                  steps={[
                    {
                      label: '1 Core (Serial)',
                      summary: 'Core 0 runs T0 → T1 → T2 → T3 back-to-back with zero switching.',
                      state: {
                        'Active Cores': '1 core (Core 0)',
                        'Order': 'T0 (0..1ms) → T1 (1..2ms) → T2 (2..3ms) → T3 (3..4ms)',
                        'Wall Time / Speedup': '4.0 ms (1.0× baseline)',
                      },
                    },
                    {
                      label: '1 Core (Concurrent)',
                      summary: 'Core 0 time-slices T0..T3 in 0.5 ms quanta so all 4 start early, but still 1 at a time.',
                      state: {
                        'Active Cores': '1 core (context-switching)',
                        'Order': 'T0a → T1a → T2a → T3a → T0b → ... (4 ms + switch tax)',
                        'Wall Time / Speedup': '≥ 4.0 ms (responsiveness ↑, speed ≤ 1.0×)',
                      },
                    },
                    {
                      label: '2 Cores (Parallel)',
                      summary: 'Core 0 runs [T0, T1] while Core 1 simultaneously runs [T2, T3].',
                      status: 'ok',
                      state: {
                        'Active Cores': '2 cores (Core 0 + Core 1)',
                        'Order': 'Core 0: T0 → T1 || Core 1: T2 → T3 (same clock!)',
                        'Wall Time / Speedup': '2.0 ms (2.0× speedup)',
                      },
                    },
                    {
                      label: '4 Cores (Parallel)',
                      summary: 'All 4 cores run T0, T1, T2, T3 simultaneously in the exact same 1 ms window.',
                      status: 'ok',
                      state: {
                        'Active Cores': '4 cores (Cores 0..3)',
                        'Order': 'Core 0: T0 || Core 1: T1 || Core 2: T2 || Core 3: T3',
                        'Wall Time / Speedup': '1.0 ms (4.0× speedup)',
                      },
                    },
                  ]}
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Single-Core Clocks Hit a Wall</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Until ~2004, CPU frequency doubled every 2 years—giving software "free" speedups. Physics (power density{' '}
                      <MathFormula tex="P \propto C V^2 f" /> and thermal limits) ended Dennard scaling, forcing chips to
                      multiply <strong>cores</strong> (4, 16, 128+) and <strong>vector lanes</strong> instead.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. What You Will Master in This Book
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Parallel speed is never automatic: hardware cache lines, synchronization, critical paths, memory
                      bandwidth, and network latency all limit scaling. This 10-chapter handbook builds every layer from
                      first principles up to multi-GPU and cluster runtimes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Let’s trace the four rows of the <strong>4-Task Trace</strong> on the right step by step so every term
                above feels concrete before we introduce formal diagrams:
              </p>
              <ol>
                <li>
                  <strong>1 Core (Serial):</strong> Core 0 has one Arithmetic Logic Unit (ALU) pipeline. It finishes{' '}
                  <code>T0</code> completely, then <code>T1</code>, <code>T2</code>, and <code>T3</code>—taking{' '}
                  <MathFormula tex="4.0\text{ ms}" /> total.
                </li>
                <li>
                  <strong>1 Core (Concurrent):</strong> If the Operating System (OS) rapidly swaps between the 4 tasks every{' '}
                  <MathFormula tex="0.5\text{ ms}" />, all 4 make early progress (useful when waiting on network/disk I/O),
                  yet only one instruction stream runs at any nanosecond—so total CPU work still takes at least{' '}
                  <MathFormula tex="4.0\text{ ms}" /> plus small switching overhead.
                </li>
                <li>
                  <strong>2 Cores &amp; 4 Cores (Parallel):</strong> Adding physical cores adds independent execution
                  pipelines, cutting wall-clock time cleanly from <MathFormula tex="4.0\text{ ms} \to 2.0\text{ ms} \to 1.0\text{ ms}" />.
                </li>
              </ol>
              <p>
                Notice the key equation inside Panel 1: dynamic power scales as <MathFormula tex="P \propto C V^2 f" />{' '}
                (capacitance × voltage² × frequency). Pushing frequency <MathFormula tex="f" /> up forces higher voltage{' '}
                <MathFormula tex="V" />, causing cubic heat spikes—which is why modern chips run many cooler cores in
                parallel instead of one ultra-hot 10 GHz core.
              </p>
            </>
          ),
          terms: ['Concurrency vs. Parallelism'],
        },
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
                Walk through the two side-by-side panels of the diagram above from left to right:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Concurrency on 1 Core):</strong> Follow the horizontal timeline under{' '}
                  <code>Core 0</code>: <code>Task A₁ → Task B₁ → Task A₂ → Task B₂</code>. Only <em>one</em> box is
                  active at any instant, so the core is alternating (interleaving) between two logical flows. As Rob Pike
                  put it: <em>“Concurrency is about dealing with lots of things at once; parallelism is about doing lots of
                  things at once.”</em>
                </li>
                <li>
                  <strong>Panel B (Parallelism on 2 Cores):</strong> Now look vertically at the same horizontal time
                  coordinate: <code>Core 0</code> executes <code>Task A₁</code> in the exact same clock cycle that{' '}
                  <code>Core 1</code> executes <code>Task B₁</code>. That physical overlap is parallelism.
                </li>
                <li>
                  <strong>Simultaneous Multithreading (SMT / Hyper-Threading):</strong> One physical core exposes 2
                  architectural register sets so a second thread can fill stalled ALU slots while thread 1 waits on cache—giving
                  partial concurrency + ~15–30% extra parallel throughput without doubling silicon.
                </li>
              </ul>
              <Callout kind="pitfall" title="Single-Core Concurrency Still Races">
                Developers sometimes assume single-core execution cannot have data races. False! Look at the orange banner
                at the bottom of Panel A: if the OS kernel preempts <code>Task A₁</code> right after it loads{' '}
                <code>counter</code> into a register and schedules <code>Task B₁</code>, both tasks compute stale updates
                and overwrite each other—requiring proper synchronization on 1 core just as on 64 cores.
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
                Read the 2×2 matrix above by crossing its two axes: <strong>Instruction Streams</strong> (Single vs.
                Multiple) and <strong>Data Streams</strong> (Single vs. Multiple), introduced by Michael Flynn in 1972:
              </p>
              <ul>
                <li>
                  <strong>Top-Left — SISD (Single Instruction, Single Data):</strong> One sequential program counter feeding
                  one Arithmetic Logic Unit (ALU) on one scalar word at a time.
                </li>
                <li>
                  <strong>Top-Right — SIMD (Single Instruction, Multiple Data):</strong> One instruction counter drives 4, 8,
                  or 16 identical vector lanes simultaneously—zero extra instruction-fetch/decode energy per lane.
                </li>
                <li>
                  <strong>Bottom-Left — MISD (Multiple Instruction, Single Data):</strong> Rare outside safety-critical
                  aerospace voting systems, where multiple independent programs check the exact same sensor stream.
                </li>
                <li>
                  <strong>Bottom-Right — MIMD (Multiple Instruction, Multiple Data):</strong> Today’s dominant multi-core
                  and cluster model—every core has its own program counter, registers, and private L1/L2 caches.
                </li>
              </ul>
              <p>
                Now connect Panel 1 &amp; Panel 2 below the matrix: <strong>Data parallelism</strong> maps naturally onto
                SIMD vector units (same operation across array elements), whereas <strong>Task parallelism</strong> and{' '}
                <strong>Pipeline parallelism</strong> execute across MIMD cores. Real servers stack both: 64 MIMD cores,
                each running 8–16 SIMD lanes internally!
              </p>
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
            <>
              <p>
                Walk through the two dimensions in the question cleanly:
              </p>
              <ol>
                <li>
                  <strong>Across the 16 CPU cores:</strong> Each core runs its own OS worker thread with an independent
                  Program Counter and independent call stack—that is <strong>MIMD</strong> (Multiple Instruction, Multiple
                  Data).
                </li>
                <li>
                  <strong>Inside each CPU core:</strong> Each 256-bit Advanced Vector Extensions 2 (AVX2) instruction
                  executes one math operation across 8 separate 32-bit floats simultaneously—that is <strong>SIMD</strong>{' '}
                  (Single Instruction, Multiple Data).
                </li>
              </ol>
              <p>
                Real-world performance engineering always stacks both layers (<MathFormula tex="16 \times 8 = 128" /> floats
                in flight per cycle): coarse-grained <strong>MIMD partitioning</strong> across cores and fine-grained{' '}
                <strong>SIMD vectorization</strong> inside each core.
              </p>
            </>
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
                Read the Log₁₀ bar chart above from top to bottom—notice the horizontal axis jumps by{' '}
                <strong>orders of magnitude (10× per tick)</strong>, not linearly:
              </p>
              <ul>
                <li>
                  <strong>Top two bars (OS Kernel Threads):</strong> Spawning an OS thread via Linux <code>clone()</code>{' '}
                  allocates kernel metadata (<code>task_struct</code>) and reserves 2–8 MiB of virtual stack (~10–20 µs),
                  and every OS context switch traps into the kernel, flushes scheduler queues, and warms Translation
                  Lookaside Buffer (TLB) entries (~1,500–3,000 ns). Beyond ~10,000 threads, kernel scheduling and TLB
                  pressure degrade throughput nonlinearly.
                </li>
                <li>
                  <strong>Bottom two bars (User-Space Tasks):</strong> A lightweight task (Go goroutine, Tokio future, or
                  Rayon closure) is just a tiny user-space frame pushed onto a local queue (~20–60 ns to spawn, ~15–40 ns
                  to switch)—roughly <strong>50×–300× cheaper</strong> than OS kernel threads!
                </li>
              </ul>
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
                Step through all four stages of the <code>StateTrace</code> table above and watch how{' '}
                <code>counter++</code> fails even though it looks like one line of C:
              </p>
              <ol>
                <li>
                  <strong>Init &amp; C0 Load:</strong> Shared memory holds <code>42</code>. Core 0 executes a{' '}
                  <code>LOAD</code> (<code>MOV eax, [counter]</code>), copying <code>42</code> into its private register{' '}
                  <code>eax</code>.
                </li>
                <li>
                  <strong>C1 Load (Fault):</strong> Before Core 0 writes back, Core 1 runs its own <code>LOAD</code>,
                  also reading <code>42</code> into <code>ebx</code>. Both cores now hold the stale value <code>42</code>!
                </li>
                <li>
                  <strong>Both Add &amp; Store (Lost Update):</strong> Core 0 computes <code>42 + 1 = 43</code> and stores
                  <code>43</code>; Core 1 computes <code>42 + 1 = 43</code> and overwrites RAM with <code>43</code>. Two
                  increments happened, yet memory only advanced by +1!
                </li>
              </ol>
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
                Click through the three highlighted blocks in <code>sync_primitives.c</code> above to match each tool to its
                exact job:
              </p>
              <ul>
                <li>
                  <strong>1. Mutex (lines 5–9):</strong> Protects multi-field updates (like updating both{' '}
                  <code>q-&gt;buf[...]</code> and <code>q-&gt;tail</code> together). Fast in user space (~15–25 ns) when
                  uncontended, sleeping in the Linux kernel via <code>futex</code> when contended.
                </li>
                <li>
                  <strong>2. Hardware Atomic RMW (lines 12–14):</strong> Compiles to one CPU instruction (
                  <code>LOCK XADD</code> on x86-64, <code>LDADDAL</code> on ARM64). Here <code>memory_order_relaxed</code>{' '}
                  guarantees atomicity (no lost updates) without extra cross-variable fences—yet as Panel 1 notes, 64 cores
                  hammering one address still serialize on cache-line ownership (~100 ns/op)!
                </li>
                <li>
                  <strong>3. Barrier (lines 17–21):</strong> Separates independent phases so all <MathFormula tex="P" />{' '}
                  workers finish writing Phase 1 before any worker reads neighbor data in Phase 2.
                </li>
              </ul>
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
            <>
              <p>
                Trace why options (a), (b), and (d) fail on a 64-core counter receiving 100M updates/sec:
              </p>
              <ul>
                <li>
                  <strong>Why shared atomics and mutexes stall:</strong> Even with <code>memory_order_relaxed</code>,{' '}
                  <code>LOCK XADD</code> requires the writing core to hold exclusive ownership of that single 64-byte cache
                  line. Passing one cache line sequentially across 64 cores limits throughput to ~10M ops/s (~100 ns/op),
                  well below 100M packets/sec.
                </li>
                <li>
                  <strong>Why private local counters win:</strong> Giving each of the 64 workers its own private local
                  counter keeps every increment inside its own register or L1 cache (0 cross-core transfers on the hot
                  path!), and a single final sum of 64 integers takes nanoseconds—the exact design behind Linux kernel{' '}
                  <code>percpu_counter</code> and Prometheus/eBPF per-CPU metrics.
                </li>
              </ul>
            </>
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
                Read the two halves of <code>MesiCacheLineSvg</code> above from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Top Row (4 Coherence States — M, E, S, I):</strong> Hardware tracks ownership so a cache line
                  never has two conflicting writers at once. If a line is <code>E</code> (Exclusive) or{' '}
                  <code>M</code> (Modified) in Core 0’s L1D, Core 0 writes locally in ~1 ns. If the line is{' '}
                  <code>S</code> (Shared across multiple cores) or <code>I</code> (Invalid), Core 0 must first broadcast
                  a <strong>Read-For-Ownership (RFO)</strong> request (~30–80 ns same-socket, &gt;120 ns cross-socket) to
                  invalidate all peer copies before writing.
                </li>
                <li>
                  <strong>Bottom Bar (64-Byte Cache Line Anatomy):</strong> Notice the 8 boxes labeled{' '}
                  <code>+0B (8B)</code> through <code>+56B (8B)</code> sharing a <em>single</em>{' '}
                  <code>Tag + MESI</code> header! Cache hardware identifies blocks by <code>address &gt;&gt; 6</code>, so
                  eight independent 8-byte counters at <code>0x1000, 0x1008, ..., 0x1038</code> share one MESI state.
                </li>
              </ol>
              <p>
                Modern x86-64 CPUs use 5-state extensions like <strong>MESIF</strong> (Intel adds <em>Forward</em>) or{' '}
                <strong>MOESI</strong> (AMD adds <em>Owned</em>), while Apple Silicon M-series uses <strong>128-byte</strong>{' '}
                cache lines—all obeying the same Single-Writer / Multiple-Reader rule.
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
          id: 'false-sharing-worked-example',
          title: 'Worked Example: 4 Cores Writing Adjacent Counters on One 64B Line',
          subtitle: 'Hand-tracing byte offsets +0, +8, +16, +24 across Core 0..Core 3 to see why independent variables serialize',
          tag: 'Internals · Concrete Trace',
          fragments: 2,
          takeaway:
            'Four threads writing disjoint slots stats[0..3] (32 bytes total) still sit inside the exact same 64-byte cache line [0x1000..0x103F], forcing serial ownership handoffs on every write.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="4-Core False Sharing Trace: uint64_t stats[4] at Base Address 0x1000 (1 Cache Line = 0x1000..0x103F)"
                columns={['Step / Event', 'Cache Line 0x1000 State per Core', 'Cost & Ownership']}
                steps={[
                  {
                    label: '0. Cold Start',
                    summary: 'All 4 cores read stats[] during setup; every core holds line 0x1000 in Shared (S) state.',
                    state: {
                      'Core 0 (writes stats[0] @ +0B)': 'S (clean copy)',
                      'Core 1 (writes stats[1] @ +8B)': 'S (clean copy)',
                      'Core 2 (writes stats[2] @ +16B)': 'S (clean copy)',
                      'Core 3 (writes stats[3] @ +24B)': 'S (clean copy)',
                    },
                  },
                  {
                    label: '1. Core 0 writes stats[0]',
                    status: 'fault',
                    summary: 'Core 0 sends RFO to upgrade S → M; Cores 1, 2, 3 are all invalidated to I!',
                    state: {
                      'Core 0 (writes stats[0] @ +0B)': 'M (owner, writes +0B)',
                      'Core 1 (writes stats[1] @ +8B)': 'I (INVALIDATED!)',
                      'Core 2 (writes stats[2] @ +16B)': 'I (INVALIDATED!)',
                      'Core 3 (writes stats[3] @ +24B)': 'I (INVALIDATED!)',
                    },
                  },
                  {
                    label: '2. Core 1 writes stats[1]',
                    status: 'fault',
                    summary: 'Core 1 misses (I), stalls ~45 ns while stealing 64B line 0x1000 from Core 0, and invalidates Core 0!',
                    state: {
                      'Core 0 (writes stats[0] @ +0B)': 'I (INVALIDATED!)',
                      'Core 1 (writes stats[1] @ +8B)': 'M (owner, writes +8B)',
                      'Core 2 (writes stats[2] @ +16B)': 'I (INVALID)',
                      'Core 3 (writes stats[3] @ +24B)': 'I (INVALID)',
                    },
                  },
                  {
                    label: '3. Cores 2 & 3 repeat',
                    status: 'fault',
                    summary: 'Core 2 steals from Core 1 (~45 ns), then Core 3 steals from Core 2 (~45 ns). 4 cores serialize 1-by-1!',
                    state: {
                      'Core 0..2': 'I (waiting in RFO queue)',
                      'Core 3 (writes stats[3] @ +24B)': 'M (owner, writes +24B)',
                      'Aggregate Speedup': '~0.04× (25× SLOWER than 1 core!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why 4 Cores Lose to 1 Core</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      On <strong>1 core</strong>, <code>stats[0]</code> stays in state <code>M</code> in L1D (~1 ns/write).
                      On <strong>4 cores</strong>, every write by Core <MathFormula tex="k" /> must pull the entire
                      64-byte line across the interconnect (~45 ns/handoff), turning 1 ns hits into 45 ns stalls!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Debuggers &amp; Race Detectors Miss It
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>stats[0]</code> through <code>stats[3]</code> are 4 completely separate memory addresses—so
                      ThreadSanitizer reports <strong>zero data races</strong> and outputs are 100% correct, yet
                      throughput collapses as you add cores!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step trace above carefully:
              </p>
              <ol>
                <li>
                  <strong>Address arithmetic:</strong> Because a cache line is 64 bytes aligned at multiples of 64 (
                  <code>0x1000..0x103F</code>), all four 8-byte elements <code>stats[0]</code> (<code>0x1000</code>),{' '}
                  <code>stats[1]</code> (<code>0x1008</code>), <code>stats[2]</code> (<code>0x1010</code>), and{' '}
                  <code>stats[3]</code> (<code>0x1018</code>) live inside the exact same coherence block.
                </li>
                <li>
                  <strong>Serializing RFO chain:</strong> In Step 1, Core 0 writes <code>+0B</code> and invalidates Cores
                  1–3. In Step 2, Core 1 writes <code>+8B</code>, hits <code>Invalid (I)</code>, and stalls ~45 ns waiting
                  for Core 0 to flush the dirty 64-byte line. In Step 3, Cores 2 and 3 take turns stealing ownership.
                </li>
              </ol>
              <p>
                Even though zero logical synchronization exists in the C source code, the hardware cache-coherence directory
                effectively wraps every loop iteration in a hidden cross-core lock!
              </p>
            </>
          ),
          terms: ['False Sharing', 'Read-For-Ownership (RFO)'],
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
                Read the <code>SequenceDiagram</code> from top to bottom as two cores fight over byte offsets{' '}
                <code>+0B</code> and <code>+8B</code> on the same 64B line, then step through the 2-step{' '}
                <code>Derivation</code> below it:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–3 of the Sequence:</strong> Both cores start in <code>Shared (S)</code>. Core 0’s write
                  to <code>c[0]</code> forces the <code>L3 Directory</code> to invalidate Core 1’s copy (<code>S → I</code>).
                </li>
                <li>
                  <strong>Steps 4–5 of the Sequence:</strong> Immediately afterward, Core 1 writes its own variable{' '}
                  <code>c[1]</code>, hits <code>Invalid (I)</code>, and triggers a ~45 ns <code>RFO</code> stall to pull
                  the dirty 64B line back across the interconnect.
                </li>
                <li>
                  <strong>Quantified Slowdown (Derivation):</strong> Compare <MathFormula tex="0.10\text{ s}" /> (padded
                  1 ns L1 hits) against <MathFormula tex="9.0\text{ s}" /> (two cores bouncing 45 ns RFOs)—a ~90× wall-clock
                  collapse! Because cross-core invalidation cost grows as cores are added, False Sharing causes{' '}
                  <strong>retrograde scaling</strong> (adding cores makes throughput worse—a quadratic coherence penalty
                  formalized in Chapter 2 as Gunther’s <MathFormula tex="\beta" />).
                </li>
              </ul>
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
                Step through the 3 highlights in <code>pad_and_profile.c</code> and the 2 panels below it:
              </p>
              <ul>
                <li>
                  <strong>Lines 4–5 vs. 8–11:</strong> <code>uint64_t hits[8]</code> packs all 8 slots into 64 bytes (1
                  cache line). Adding <code>alignas(64)</code> plus explicit trailing padding forces each worker’s slot onto
                  its own 64-byte line.
                </li>
                <li>
                  <strong>Lines 13–15 (128-Byte Guard):</strong> Apple Silicon M-series uses 128-byte cache lines, and
                  Intel’s L2 spatial prefetcher pairs adjacent 64B lines into 128B blocks—which is why Rust’s{' '}
                  <code>crossbeam_utils::CachePadded</code> aligns to 128 bytes.
                </li>
                <li>
                  <strong>Production Diagnosis (Panel 1):</strong> Run <code>perf c2c record</code> and look for high{' '}
                  <strong>HITM (Hit-In-Modified)</strong> counts where distinct thread IDs write to different byte offsets
                  inside the same cache-line address. Also watch heap allocators (Panel 2) packing small per-thread structs
                  onto one 64B slab line!
                </li>
              </ul>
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
        {
          id: 'check-mesi-false-sharing',
          title: 'Diagnostic Check: MESI Cache-Line False Sharing',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.3',
          fragments: 0,
          takeaway:
            'Two threads writing disjoint variables inside the same 64-byte cache line bounce Modified (M) ownership via RFO invalidations; isolating write-hot fields to separate 64B/128B lines eliminates the stall.',
          visual: (
            <CheckQuestion
              scenario="A high-frequency matching engine pins Producer Thread 0 to Core 0 and Consumer Thread 1 to Core 1. They communicate via a ring buffer whose struct RingMeta { uint64_t head; uint64_t tail; } places head at offset +0B and tail at offset +8B on a CPU with 64-byte cache lines."
              prompt="Thread 0 only writes head, and Thread 1 only writes tail. Why does throughput degrade dramatically, and how do you fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Both head and tail sit in the same 64B cache line, causing continuous MESI RFO invalidations (False Sharing); align head and tail to separate 64B/128B boundaries (alignas(64)/alignas(128))',
                  detail: 'Separating write-hot producer and consumer indices onto distinct cache lines lets each stay in local M state.',
                },
                {
                  id: 'b',
                  label: 'Thread 0 and Thread 1 share the same CPU register file, causing register spills',
                  detail: 'Separate physical cores have completely separate register files.',
                },
                {
                  id: 'c',
                  label: 'Converting uint64_t head and tail to uint32_t cuts cache-line size in half',
                  detail: 'Hardware cache lines remain 64 bytes; packing fields tighter keeps them on the same line.',
                },
                {
                  id: 'd',
                  label: 'Wrapping both indices in one pthread_mutex eliminates cache-line transfers',
                  detail: 'A shared mutex adds kernel/CAS contention on top of cache-line bouncing.',
                },
              ]}
              correctId="a"
              explanation="Because head (+0B) and tail (+8B) share one 64-byte cache line, every write to head by Core 0 invalidates Core 1’s cached copy of tail (and vice versa) via MESI Read-For-Ownership (RFO) messages. Placing alignas(64) (or alignas(128) to guard against 128B lines / L2 spatial prefetching) between head and tail isolates them onto separate cache lines, restoring ~1 ns L1D hits."
            />
          ),
          notes: (
            <>
              <p>
                Real-world confirmation: high-performance queues like LMAX Disruptor, DPDK <code>rte_ring</code>, and
                Linux kernel <code>struct net_device</code> explicitly separate producer and consumer fields with{' '}
                <code>alignas(64)</code> / <code>____cacheline_aligned_in_smp</code> for this exact reason—and you can
                verify zero cross-core contention afterward using <code>perf c2c report</code> (checking that{' '}
                <code>HITM</code> stalls drop to zero).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
