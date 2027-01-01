import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function MicrobenchmarkIllusionLayersSvg() {
  const layers = [
    {
      title: '1. Compiler Optimizations',
      items: 'Dead-Code Elimination (DCE), Constant Folding, LICM',
      risk: 'Erases pure loops to 0.2 ns timer delta',
      tone: 'danger' as const,
    },
    {
      title: '2. Runtime & JIT Compilation',
      items: 'Cold Interpreter, On-Stack Replacement (OSR), GC Pauses',
      risk: 'Early iterations run 10x slower than steady state',
      tone: 'warn' as const,
    },
    {
      title: '3. Silicon & OS Dynamics',
      items: 'Turbo Boost (PL2 -> PL1), DVFS Governor, Core Migration',
      risk: 'Clock drifts 1.4 GHz <-> 4.8 GHz mid-run',
      tone: 'accent' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three illusion layers separating a naive timing loop from true instruction cost: compiler optimizations, JIT runtime compilation, and silicon DVFS dynamics"
    >
      <defs>
        <marker id="mb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Why Naive Timing Loops Lie: 3 Distortion Layers Between Your Code and True Silicon Cost
      </text>

      {/* Left Source Box */}
      <rect x="28" y="54" width="138" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="97" y="84" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Naive Loop
      </text>
      <text x="97" y="104" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        t0 = now();
      </text>
      <text x="97" y="119" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        for i in 0..N
      </text>
      <text x="97" y="134" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        work(x);
      </text>
      <text x="97" y="152" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Unpinned &amp; cold
      </text>

      <line x1="168" y1="111" x2="190" y2="111" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#mb-arr)" />

      {/* 3 Middle Distortion Layers */}
      <g transform="translate(196, 48)">
        {layers.map((layer, idx) => {
          const y = idx * 44;
          const fill =
            layer.tone === 'danger'
              ? 'var(--danger-soft)'
              : layer.tone === 'warn'
              ? 'var(--warn-soft)'
              : 'var(--accent-soft)';
          const stroke =
            layer.tone === 'danger'
              ? 'var(--danger)'
              : layer.tone === 'warn'
              ? 'var(--warn)'
              : 'var(--accent)';
          return (
            <g key={layer.title} transform={`translate(0, ${y})`}>
              <rect x="0" y="0" width="430" height="36" rx="6" fill={fill} stroke={stroke} strokeWidth="1.3" />
              <text x="12" y="15" fontSize="9.8" fontWeight="700" fill={stroke}>
                {layer.title}: <tspan fill="var(--text-secondary)" fontWeight="500">{layer.items}</tspan>
              </text>
              <text x="12" y="29" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Impact: {layer.risk}
              </text>
            </g>
          );
        })}
      </g>

      <line x1="628" y1="111" x2="650" y2="111" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#mb-arr)" />

      {/* Right Result Box */}
      <rect x="656" y="54" width="136" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="724" y="82" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        True Cost
      </text>
      <text x="724" y="102" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Requires:
      </text>
      <text x="724" y="119" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        black_box()
      </text>
      <text x="724" y="135" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Warmup + Pin
      </text>
      <text x="724" y="151" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Fixed Clock
      </text>
    </svg>
  );
}

function CacheLineFalseSharingSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of false sharing where two CPU cores bounce one 64-byte cache line via MESI RFO versus 64-byte aligned padding keeping each counter in its own cache line"
    >
      <defs>
        <marker id="fs-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="fs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: False Sharing */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. False Sharing — Shared 64 B Cache Line
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Adjacent 8 B counters share one line -&gt; MESI RFO ping-pong
      </text>

      <rect x="34" y="64" width="142" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="105" y="81" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0 Writes c[0]
      </text>
      <text x="105" y="95" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Invalidates Core 1!
      </text>

      <rect x="238" y="64" width="142" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="309" y="81" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1 Writes c[1]
      </text>
      <text x="309" y="95" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Invalidates Core 0!
      </text>

      <line x1="125" y1="104" x2="155" y2="132" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fs-arr-danger)" />
      <line x1="289" y1="104" x2="259" y2="132" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fs-arr-danger)" />

      {/* Single 64B cache line box */}
      <rect x="44" y="138" width="326" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="207" y="154" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cache Line 0 (64 Bytes): [ c[0]: 8B | c[1]: 8B | ... 48B ]
      </text>
      <text x="207" y="172" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        40–100 ns per write across interconnects (~15x slowdown)
      </text>

      {/* Right: 64-Byte Aligned */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. #[repr(align(64))] — Isolated Cache Lines
      </text>
      <text x="436" y="49" fontSize="9.8" fill="var(--text-muted)">
        Each hot counter owns a dedicated 64 B line (Modified state)
      </text>

      <rect x="440" y="64" width="142" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="511" y="81" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0 Writes c[0]
      </text>
      <text x="511" y="95" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        Local L1 hit (~1 ns)
      </text>

      <rect x="644" y="64" width="142" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="715" y="81" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1 Writes c[1]
      </text>
      <text x="715" y="95" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        Local L1 hit (~1 ns)
      </text>

      <line x1="511" y1="104" x2="511" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fs-arr-ok)" />
      <line x1="715" y1="104" x2="715" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fs-arr-ok)" />

      {/* Two separate 64B cache line boxes */}
      <rect x="438" y="138" width="166" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="521" y="156" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Line 0 (64 B)
      </text>
      <text x="521" y="172" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [ c[0] | 56 B pad ]
      </text>

      <rect x="622" y="138" width="166" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="705" y="156" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Line 1 (64 B)
      </text>
      <text x="705" y="172" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [ c[1] | 56 B pad ]
      </text>
    </svg>
  );
}

export const microbenchmarksAndSympathyTopic: Topic = {
  id: 'microbenchmarks-and-sympathy',
  number: '6.1',
  title: 'Microbenchmark Rigor & Mechanical Sympathy',
  summary:
    'Defeating Dead-Code Elimination (DCE), constant folding, Just-In-Time (JIT) On-Stack Replacement (OSR), and Turbo Boost drift—then writing hardware-friendly code aligned to 64 B cache lines, branchless Lookup Tables (LUTs), and Transparent Huge Pages (THP).',
  status: 'ready',
  sections: [
    {
      id: 'microbenchmark-failure-modes',
      number: '6.1.1',
      title: 'Microbenchmark Failure Modes: Compilers, JITs & Clocks',
      depth: 'concept',
      summary:
        'Why naive timing loops mislead by 10x–1000x, how std::hint::black_box defeats compiler Dead-Code Elimination (DCE) and constant folding, and how to tame JIT warmup and CPU clock scaling.',
      prerequisites: ['perf-01-tail-hdr', 'perf-02-flame-tma'],
      terms: [
        'Dead-Code Elimination (DCE)',
        'Constant Folding',
        'Loop-Invariant Code Motion (LICM)',
        'Just-In-Time (JIT)',
        'On-Stack Replacement (OSR)',
        'Dynamic Voltage and Frequency Scaling (DVFS)',
        'std::hint::black_box',
      ],
      slides: [
        {
          id: 'microbenchmark-illusion-layers',
          title: 'Why Microbenchmarks Lie: The Three Illusion Layers',
          subtitle:
            'Optimizing compilers, Just-In-Time (JIT) runtimes, and Dynamic Voltage and Frequency Scaling (DVFS) transform naive timing loops beyond recognition',
          tag: 'Concept · Measurement Rigor',
          fragments: 3,
          takeaway:
            'A microbenchmark only measures real work if you defeat compiler Dead-Code Elimination (DCE), wait past JIT On-Stack Replacement (OSR) warmup, and pin CPU frequency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MicrobenchmarkIllusionLayersSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Compiler Layer
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Dead-Code Elimination (DCE)</strong>, constant folding, and{' '}
                      <strong>Loop-Invariant Code Motion (LICM)</strong> delete pure loops whose outputs have no
                      observable side effect.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Runtime &amp; JIT Layer
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Cold bytecode, <strong>On-Stack Replacement (OSR)</strong> mid-loop compilation, and{' '}
                      <strong>Garbage Collection (GC)</strong> pauses contaminate early iterations with 10x+ outliers.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Silicon &amp; OS Layer
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Central Processing Unit (CPU)</strong> Turbo Boost thermal throttling,{' '}
                      <strong>Operating System (OS)</strong> governor ramps, and core migration vary clock speed by 3x.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Microbenchmarking is deceptively treacherous: unlike macrobenchmarks over sockets and disk, a tight
                nanosecond-scale loop gives the optimizing compiler, runtime VM, and silicon power controller total
                freedom to reshape execution.
              </p>
              <Callout kind="pitfall" title="The 0.2 ns Benchmark Fallacy">
                Whenever a microbenchmark reports sub-nanosecond latencies (less than 1–2 CPU clock cycles) for a
                non-trivial function like hashing or JSON parsing, the compiler almost certainly deleted the work at
                compile time. Always verify generated assembly (<code>objdump</code> / <code>cargo asm</code>) or
                hardware instruction counts (<code>perf stat</code>).
              </Callout>
            </>
          ),
          terms: [
            'Dead-Code Elimination (DCE)',
            'Loop-Invariant Code Motion (LICM)',
            'Just-In-Time (JIT)',
            'On-Stack Replacement (OSR)',
            'Dynamic Voltage and Frequency Scaling (DVFS)',
          ],
          references: [
            {
              label: 'Statistically Rigorous Java Performance Evaluation',
              authors: 'Georges, A., Buytaert, D., & Eeckhout, L.',
              venue: 'ACM SIGPLAN OOPSLA, pp. 57–76',
              year: 2007,
            },
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd Ed., Ch. 12 Benchmarking)',
              authors: 'Gregg, B.',
              venue: 'Addison-Wesley Professional',
              year: 2020,
            },
          ],
        },
        {
          id: 'compiler-dce-black-box',
          title: 'Compiler Traps: Dead-Code Elimination, Constant Folding & black_box',
          subtitle:
            'How compiler Intermediate Representation (IR) passes optimize away pure loops, and how std::hint::black_box and Java Microbenchmark Harness (JMH) Blackholes stop them',
          tag: 'Mechanism · Compiler Barriers',
          fragments: 0,
          takeaway:
            'Wrap BOTH benchmark inputs and outputs with std::hint::black_box (or Blackhole.consume) so the compiler can neither constant-fold inputs nor delete unused outputs.',
          visual: (
            <CodeWalkthrough
              title="Defeating Dead-Code Elimination (DCE) & Constant Folding in Rust"
              filename="benches/hash_bench.rs"
              language="rust"
              code={`use std::hint::black_box;
use std::time::Instant;

#[inline(never)]
fn fnv1a_step(state: u64, byte: u8) -> u64 {
    (state ^ (byte as u64)).wrapping_mul(0x100000001b3)
}

pub fn broken_bench() -> u128 {
    let t0 = Instant::now();
    for i in 0..1_000_000u64 {
        let _ = fnv1a_step(0xcbf29ce484222325, (i & 0xff) as u8);
    }
    t0.elapsed().as_nanos() // DCE deletes loop: ~15 ns total!
}

pub fn sound_bench(seed: u64) -> u128 {
    let t0 = Instant::now();
    let mut acc = black_box(seed);
    for i in 0..1_000_000u64 {
        let b = black_box((i & 0xff) as u8);
        acc = fnv1a_step(acc, b);
    }
    black_box(acc); // Opaque sink forces every loop iteration
    t0.elapsed().as_nanos()
}`}
              steps={[
                {
                  title: 'Pure Computation Has No Side Effects',
                  lines: [4, 5, 6, 7],
                  tag: 'Pure IR',
                  explanation:
                    'fnv1a_step only performs integer arithmetic on registers—no I/O, no volatile write, no atomic store. In the compiler Control Flow Graph (CFG), if its return value is unused, the call has zero observable effect.',
                },
                {
                  title: 'Broken Loop Deleted by DCE',
                  lines: [9, 10, 11, 12, 13, 14],
                  tag: 'DCE Bug',
                  explanation:
                    'Even with #[inline(never)], LLVM interprocedural analysis sees the return value is discarded (`let _ = ...`). Dead-Code Elimination erases the entire 1,000,000-iteration loop, leaving Instant::now() back-to-back.',
                },
                {
                  title: 'black_box(seed) & black_box(b) Defeat Constant Folding & LICM',
                  lines: [19, 21, 22],
                  tag: 'Input Fence',
                  explanation:
                    'std::hint::black_box emits a zero-instruction inline-assembly opaque value constraint (`asm!("", inlateout(reg) v)`). The compiler must treat `acc` and `b` as unknown at compile time, blocking constant folding and Loop-Invariant Code Motion.',
                },
                {
                  title: 'black_box(acc) Forces Real Execution',
                  lines: [24, 25],
                  tag: 'Output Sink',
                  explanation:
                    'Passing `acc` into black_box(acc) creates an observable escape sink at the loop exit. Now every iteration is required to compute the final `acc`, while adding zero extra runtime instructions.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two subtleties make naive fixes fail: (1) protecting only the <em>output</em> still lets the compiler
                constant-fold or hoist a fixed input out of the loop (LICM), computing the answer once before the
                loop starts; (2) simply marking a function <code>volatile</code> or writing to a global inside the loop
                adds real memory-store overhead that skews sub-nanosecond timings.
              </p>
              <Callout kind="production" title="Cross-Language Equivalents">
                <ul>
                  <li>
                    <strong>Rust:</strong> <code>std::hint::black_box(val)</code> (stabilized in Rust 1.66) — uses an
                    empty inline assembly barrier on LLVM.
                  </li>
                  <li>
                    <strong>C++ (Google Benchmark):</strong> <code>benchmark::DoNotOptimize(val)</code> and{' '}
                    <code>benchmark::ClobberMemory()</code>.
                  </li>
                  <li>
                    <strong>Java (JMH):</strong> Return the computed value from the <code>@Benchmark</code> method or pass
                    it to <code>Blackhole.consume(val)</code> (compiler-intrinsic blackhole in modern HotSpot).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Dead-Code Elimination (DCE)', 'Constant Folding', 'std::hint::black_box', 'Java Microbenchmark Harness (JMH)'],
          references: [
            {
              label: 'Rust Standard Library: std::hint::black_box Documentation',
              authors: 'The Rust Project Developers',
              venue: 'doc.rust-lang.org/std/hint/fn.black_box.html',
              year: 2022,
            },
            {
              label: 'JMH (Java Microbenchmark Harness) Blackhole & Nanotrusting',
              authors: 'Shipilëv, A.',
              venue: 'OpenJDK Code Tools / JMH Samples',
              year: 2014,
            },
          ],
        },
        {
          id: 'jit-osr-turbo-drift',
          title: 'JIT Warmup, On-Stack Replacement (OSR) & Turbo Boost Drift',
          subtitle:
            'Tracing tiered Java Virtual Machine (JVM) C1/C2 compilation, Instructions Per Cycle (IPC), Power Limit 2/1 (PL2/PL1) Turbo throttling, and Simultaneous Multithreading (SMT)',
          tag: 'Mechanism · Runtime & Silicon',
          fragments: 0,
          takeaway:
            'Never measure inside a cold single-invocation loop: OSR produces sub-optimal code, and Turbo Boost + powersave governors drift clock frequency mid-run.',
          visual: (
            <StateTrace
              title="Lifecycle of a Microbenchmark Across JIT Tiers & Silicon Power States"
              columns={['Runtime / Silicon State', 'Active Value', 'Transition Impact']}
              steps={[
                {
                  label: 'Cold + Powersave',
                  status: 'fault',
                  summary:
                    'First 100 calls execute in the bytecode interpreter while the Linux powersave DVFS governor sits at 1.4 GHz before noticing load.',
                  state: {
                    'JIT Tier': 'Interpreter (0)',
                    'CPU Clock': '1.4 GHz (powersave)',
                    'IPC (Instr/Cycle)': '0.45',
                    'Reported ns/op': '410 ns',
                  },
                },
                {
                  label: 'OSR Mid-Loop',
                  status: 'fault',
                  summary:
                    'Back-edge counter trips threshold inside a single giant loop: HotSpot triggers On-Stack Replacement (OSR), generating code with conservative loop-entry state and un-inlined cold branches.',
                  state: {
                    'JIT Tier': 'C1 / OSR Mid-Loop',
                    'CPU Clock': '3.6 GHz (ramping)',
                    'IPC (Instr/Cycle)': '1.35',
                    'Reported ns/op': '95 ns',
                  },
                },
                {
                  label: 'Turbo PL2 Burst',
                  status: 'normal',
                  summary:
                    'Method exits and is re-invoked cleanly under Tier-2 C2 JIT with full inlining. Meanwhile Intel Turbo Boost spikes 1 core to 4.8 GHz inside its short PL2 thermal budget (~28 s).',
                  state: {
                    'JIT Tier': 'C2 Full Method',
                    'CPU Clock': '4.8 GHz (PL2 Burst)',
                    'IPC (Instr/Cycle)': '2.90',
                    'Reported ns/op': '31 ns',
                  },
                },
                {
                  label: 'Pinned Steady-State',
                  status: 'ok',
                  summary:
                    'After warmup, with Turbo Boost disabled, governor locked to performance (base 3.0 GHz), and core pinned away from SMT sibling noise, measurements stabilize within 1%.',
                  state: {
                    'JIT Tier': 'C2 Full Method',
                    'CPU Clock': '3.0 GHz (Locked Base)',
                    'IPC (Instr/Cycle)': '2.90',
                    'Reported ns/op': '48.0 ± 0.4 ns',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why On-Stack Replacement (OSR) misleads:</strong> When a benchmark puts its timing loop inside{' '}
                <code>main()</code> without splitting each measurement iteration into a separate helper method, the JVM
                compiles the loop mid-flight via OSR. OSR code cannot optimize loop-invariant state set before the loop
                started and exhibits worse register allocation than a standard method entry compiled by C2.
              </p>
              <Callout kind="production" title="Linux Benchmark Hygiene Checklist">
                <pre style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
                  {`sudo cpupower frequency-set -g performance
echo 1 | sudo tee /sys/devices/system/cpu/intel_pstate/no_turbo
taskset -c 2 ./target/release/my_bench`}
                </pre>
                Pin to an isolated physical core (avoiding Simultaneous Multithreading (SMT) sibling contention), lock the
                governor to <code>performance</code>, and fork separate OS processes across trials so random ASLR/heap
                layouts average out.
              </Callout>
            </>
          ),
          terms: ['On-Stack Replacement (OSR)', 'Java Virtual Machine (JVM)', 'Instructions Per Cycle (IPC)', 'Simultaneous Multithreading (SMT)'],
          references: [
            {
              label: 'The Java HotSpot Server Compiler',
              authors: 'Paleczny, M., Vick, C., & Click, C.',
              venue: 'Proceedings of the Java Virtual Machine Research and Technology Symposium (JVM ’01)',
              year: 2001,
            },
          ],
        },
        {
          id: 'check-microbenchmark-traps',
          title: 'Diagnostic Check: Microbenchmark Failure Modes',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Always pair black_box on both inputs and outputs with post-warmup steady-state measurement under a locked CPU frequency.',
          visual: (
            <CheckQuestion
              scenario="An engineer benchmarks a pure Rust CRC32 checksum function in a tight 1,000,000-iteration loop on a laptop: for i in 0..1_000_000 { crc32(0x1234, i); }. The run finishes in 2 ns total (~0.000002 ns/op). After fixing the loop, throughput is initially high for 20 seconds, then drops by 35% and stays lower."
              prompt="Which pair of root causes explains BOTH the 2 ns initial run and the 35% drop after 20 seconds?"
              options={[
                {
                  id: 'a',
                  label: 'Dead-Code Elimination (DCE) erased the unused loop, then Turbo Boost PL2->PL1 throttled the CPU',
                  detail: 'Unused pure calls are removed by LLVM; later, sustained load exhausts the Turbo thermal budget.',
                },
                {
                  id: 'b',
                  label: 'std::hint::black_box flushed the L1 cache, then On-Stack Replacement (OSR) deoptimized Rust',
                  detail: 'Rust uses an OSR JIT tier that falls back to interpretation when loops run over 20 seconds.',
                },
                {
                  id: 'c',
                  label: 'The CPU branch predictor mispredicted loop exit, then Garbage Collection (GC) paused Rust threads',
                  detail: 'Branch misses cost 2 ns total and Rust background GC compacts the stack after 20 seconds.',
                },
                {
                  id: 'd',
                  label: 'Constant folding accelerated the first 20 seconds, then Transparent Huge Pages (THP) paged out',
                  detail: 'Constant folding only applies at runtime for 20 seconds before the OS swaps out pages.',
                },
              ]}
              correctId="a"
              explanation="First, because crc32(0x1234, i) is pure and its result is discarded, LLVM Dead-Code Elimination (DCE) deletes the entire loop—leaving 2 ns of empty timer overhead. Second, once black_box forces real execution, the laptop CPU boosts to a higher PL2 Turbo frequency for ~20 seconds before thermally throttling down to its sustained PL1 clock, reducing throughput by ~35%."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through both phases step by step:</strong> Whenever a benchmark returns a sub-nanosecond
                per-iteration cost (<code>0.000002 ns/op</code>), the optimizing compiler deleted the pure loop because
                its return value escaped nowhere. Once <code>std::hint::black_box</code> forces real CPU work, Intel/AMD
                power controllers grant a short Power Limit 2 (<code>PL2</code>) Turbo Boost burst (~20 seconds) before
                thermally throttling down to steady-state <code>PL1</code> base frequency.
              </p>
              <p>
                Rust compiles ahead-of-time via LLVM (no OSR JIT, no GC), eliminating Options B and C immediately. And
                constant folding happens at compile time, never "for 20 seconds" at runtime (eliminating Option D).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mechanical-sympathy-hardware',
      number: '6.1.2',
      title: 'Mechanical Sympathy: Cache Alignment, Huge Pages & Branchless LUTs',
      depth: 'mechanism',
      summary:
        'Aligning hot structs to 64-byte (64 B) cache lines to prevent MESI Read-For-Ownership (RFO) false sharing, replacing unpredictable branches with L1-resident Lookup Tables (LUTs), and expanding TLB reach with Transparent Huge Pages (THP).',
      prerequisites: ['Section 6.1.1 (Microbenchmark Rigor)'],
      terms: [
        'Mechanical Sympathy',
        'False Sharing',
        'Read-For-Ownership (RFO)',
        'Branchless Lookup Table (LUT)',
        'Translation Lookaside Buffer (TLB)',
        'Transparent Huge Pages (THP)',
      ],
      slides: [
        {
          id: 'mechanical-sympathy-cache-alignment',
          title: 'Mechanical Sympathy & 64-Byte (64 B) Cache-Line Alignment',
          subtitle:
            'Level 1/2/3 (L1/L2/L3) cache granularity, Modified-Exclusive-Shared-Invalid (MESI) Read-For-Ownership (RFO) false sharing, and Array of Structures (AoS) vs. Structure of Arrays (SoA)',
          tag: 'Mechanism · Cache Architecture',
          fragments: 2,
          takeaway:
            'Hardware moves memory in 64 B cache lines, not individual bytes: isolate contended per-core writes with #[repr(align(64))] and pack hot read-only fields tightly via SoA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CacheLineFalseSharingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. False Sharing Tax (MESI RFO)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Even though Core 0 writes <code>c[0]</code> and Core 1 writes <code>c[1]</code> (zero data race!),
                      hardware coherency tracks ownership at <strong>64 B</strong> granularity—forcing a{' '}
                      <code>40–100 ns</code> cross-core invalidation stall on every write.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Alignment + Spatial Packing (SoA)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Pad contended atomics with <code>#[repr(align(64))]</code> (or C++ <code>alignas(64)</code>). For
                      read-heavy scans, convert <strong>AoS</strong> (cold fields polluting the 64 B line) into{' '}
                      <strong>SoA</strong> so hardware prefetchers stream contiguous hot keys in Dynamic Random-Access
                      Memory (DRAM).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Coined by Martin Thompson (inspired by Jackie Stewart’s racing maxim), <strong>Mechanical Sympathy</strong>{' '}
                means designing algorithms and memory layouts around the physical reality of silicon: 64-byte cache
                lines, hardware spatial prefetchers, and store buffers.
              </p>
              <Callout kind="invariant" title="Spatial Locality Rule of Thumb">
                Loading 1 byte from DRAM fetches an entire 64 B cache line (~60–100 ns). If a 128 B struct only uses 8 B
                inside a tight scan loop, you waste 93.75% of memory bandwidth and L1/L2 cache capacity! Split hot vs.
                cold fields (Structure of Arrays) or pad shared mutables onto separate 64 B lines.
              </Callout>
            </>
          ),
          terms: ['Mechanical Sympathy', 'False Sharing', 'Read-For-Ownership (RFO)', 'Structure of Arrays (SoA)'],
          references: [
            {
              label: 'What Every Programmer Should Know About Memory',
              authors: 'Drepper, U.',
              venue: 'Red Hat, Inc. Technical Report',
              year: 2007,
            },
            {
              label: 'LMAX Disruptor: High Performance Alternative to Bounded Queues for Exchanging Data Between Threads',
              authors: 'Thompson, M., Farley, D., Barker, M., Gee, P., & Stewart, A.',
              venue: 'LMAX Technical Paper',
              year: 2011,
            },
          ],
        },
        {
          id: 'branchless-luts-misprediction',
          title: 'Branchless Lookup Tables (LUTs) vs. Branch Misprediction',
          subtitle:
            'Eliminating 15–20 cycle Out-of-Order (OoO) pipeline flushes on unpredictable American Standard Code for Information Interchange (ASCII) & state transitions',
          tag: 'Mechanism · Control Flow',
          fragments: 0,
          takeaway:
            'An unpredictable 50/50 branch costs ~15–20 cycles per misprediction; an L1-resident branchless Lookup Table (LUT) or conditional move (cmov) executes in constant 1–4 cycles.',
          visual: (
            <CodeWalkthrough
              title="Branchy Parser vs. 256-Byte Branchless Lookup Table (LUT)"
              filename="hex_lut.c"
              language="c"
              code={`#include <stdint.h>

// Branchy: unpredictable mix of '0'-'9', 'a'-'f', 'A'-'F'
int hex_val_branchy(uint8_t c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'a' && c <= 'f') return c - 'a' + 10;
    if (c >= 'A' && c <= 'F') return c - 'A' + 10;
    return -1;
}

// Branchless: 256 B table = 4 cache lines (fits in 32 KiB L1d!)
static const int8_t HEX_LUT[256] = {
    ['0'] = 0, ['1'] = 1, ['2'] = 2, ['3'] = 3, ['4'] = 4,
    ['5'] = 5, ['6'] = 6, ['7'] = 7, ['8'] = 8, ['9'] = 9,
    ['a'] = 10, ['b'] = 11, ['c'] = 12, ['d'] = 13, ['e'] = 14, ['f'] = 15,
    ['A'] = 10, ['B'] = 11, ['C'] = 12, ['D'] = 13, ['E'] = 14, ['F'] = 15
    // Remaining entries initialized via sentinel macro / -1
};

int hex_val_branchless(uint8_t c) {
    return HEX_LUT[c]; // Single L1 load (~4 cycles, 0 mispredicts!)
}`}
              steps={[
                {
                  title: 'Branch Misprediction Pipeline Flush',
                  lines: [4, 5, 6, 7, 8],
                  tag: '15–20 cyc/miss',
                  explanation:
                    'On random UUID or JSON hex payloads, characters jump unpredictably among digits, lowercase, and uppercase. Each mispredicted branch flushes 15–20 stages of speculative Out-of-Order (OoO) micro-ops.',
                },
                {
                  title: '256-Byte LUT Fits in 4 Cache Lines',
                  lines: [12, 13, 14, 15, 16],
                  tag: '256 B L1d',
                  explanation:
                    'A 256-entry int8_t Lookup Table occupies just 256 bytes (4 cache lines) out of a 32–48 KiB L1 Data Cache. Once warm, it never evicts.',
                },
                {
                  title: 'Constant-Time Zero-Branch Indexing',
                  lines: [20, 21, 22],
                  tag: '1 L1 Load',
                  explanation:
                    'HEX_LUT[c] compiles to a single `movsbl` load instruction. Zero branches, zero speculation flushes, and deterministic throughput independent of input entropy.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>When branchless loses:</strong> If a branch is <em>99.9% predictable</em> (for example, checking an
                error path that fires once in 10,000 requests), the CPU branch predictor gets it right nearly every time
                at <code>0–1</code> cycle effective cost—and keeping the cold error path out of line is actually{' '}
                <em>faster</em> than computing both sides with <code>cmov</code> or hitting L1 memory via a LUT.
              </p>
              <Callout kind="pitfall" title="LUT Size Budget">
                Branchless LUTs shine when the table fits in L1d (<code>&le; 32 KiB</code>). A <code>16 MiB</code> LUT
                causes L2/L3 cache misses and TLB misses that cost <code>100–300</code> cycles—far worse than a branch!
              </Callout>
            </>
          ),
          terms: ['Branchless Lookup Table (LUT)', 'Out-of-Order (OoO)'],
          references: [
            {
              label: 'The Microarchitecture of Intel, AMD, and VIA CPUs',
              authors: 'Fog, A.',
              venue: 'Technical University of Denmark (agner.org/optimize)',
              year: 2024,
            },
          ],
        },
        {
          id: 'tlb-and-transparent-huge-pages',
          title: 'Translation Lookaside Buffer (TLB) & Transparent Huge Pages (THP)',
          subtitle:
            'Why 4 KiB pages exhaust the ~1,536-entry TLB at 6 MiB, how 2 MiB Transparent Huge Pages (THP) expand reach 512x, and avoiding synchronous compaction stalls',
          tag: 'Internals · Virtual Memory',
          fragments: 2,
          takeaway:
            'A 2 MiB page expands L2 TLB reach from ~6 MiB to 3 GiB (512x), but configure THP=madvise rather than THP=always to prevent synchronous compaction latency spikes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="L2 TLB Addressable Working Set (Assuming 1,536 Entries) & Page-Walk Depth"
                defaultScale="log"
                items={[
                  {
                    label: '4 KiB Standard Pages',
                    sublabel: '4-level page walk (~200 cyc miss)',
                    value: 6,
                    displayValue: '6 MiB TLB reach',
                    tone: 'danger',
                  },
                  {
                    label: '2 MiB THP (Transparent Huge Pages)',
                    sublabel: '3-level walk (512x fewer misses)',
                    value: 3072,
                    displayValue: '3,072 MiB (3 GiB)',
                    tone: 'ok',
                  },
                  {
                    label: '1 GiB Explicit HugeTLBFS',
                    sublabel: '2-level walk (zero swap, DB/DPDK)',
                    value: 1536000,
                    displayValue: '1.5 TiB reach',
                    tone: 'accent',
                  },
                ]}
                footnote="Logarithmic scale highlights the 512x coverage jump per page-size tier on x86-64."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Why 4 KiB Thrashing Hurts Random Lookups
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A <code>64 MiB</code> hash table backed by <code>4 KiB</code> pages exceeds the{' '}
                      <code>6 MiB</code> L2 TLB by 10x. Every miss triggers up to 4 dependent DRAM reads in the hardware
                      page-walker, burning <strong>10–25% of total CPU cycles</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. THP Pitfall: always vs. madvise
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Setting <code>THP=always</code> lets Linux stall allocator threads during synchronous memory
                      compaction (and inflates sparse heaps to <code>2 MiB</code> faults). Production allocators (
                      <code>jemalloc</code>) prefer <code>THP=madvise</code> + explicit{' '}
                      <code>madvise(MADV_HUGEPAGE)</code> on dense hot arenas, or <code>HugeTLBFS</code> pools.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how this connects directly to Chapter 3’s Top-Down Microarchitecture Analysis (TMA): high{' '}
                <code>dTLB-load-misses</code> and <code>dtlb_load_misses.walk_active</code> show up under{' '}
                <strong>Backend Bound → Memory Bound</strong> even when your data fits in L3 cache!
              </p>
              <Callout kind="production" title="Inspecting TLB Pressure & THP Mode">
                <pre style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
                  {`perf stat -e dTLB-loads,dTLB-load-misses,dtlb_load_misses.walk_active ./svc
cat /sys/kernel/mm/transparent_hugepage/enabled   # prefer [madvise]
cat /sys/kernel/mm/transparent_hugepage/defrag    # defer+madvise avoids sync stalls`}
                </pre>
                Recall <MathFormula tex="\text{Reach} = N_{\text{TLB}} \times \text{PageSize}" />: upgrading from{' '}
                <code>4 KiB</code> to <code>2 MiB</code> multiplies reach by <MathFormula tex="512\times" /> without
                touching a single line of application logic.
              </Callout>
            </>
          ),
          terms: ['Translation Lookaside Buffer (TLB)', 'Transparent Huge Pages (THP)', 'HugeTLBFS'],
          references: [
            {
              label: 'Coordinated and Efficient Huge Page Management with Ingens',
              authors: 'Kwon, Y., Yu, H., Peter, S., Rossbach, C. J., & Witchel, E.',
              venue: 'USENIX Symposium on Operating Systems Design and Implementation (OSDI)',
              year: 2016,
            },
            {
              label: 'Linux Kernel Documentation: Transparent Hugepage Support',
              authors: 'Linux Kernel Contributors',
              venue: 'docs.kernel.org/admin-guide/mm/transhuge.html',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-mechanical-sympathy',
          title: 'Diagnostic Check: Mechanical Sympathy & Hardware Layout',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Use #[repr(align(64))] to stop false sharing, small L1-resident LUTs for unpredictable branches, and THP=madvise for large random-access arenas.',
          visual: (
            <CheckQuestion
              scenario="A 64 MiB in-memory key-value index suffers 19% dTLB-load-misses under 4 KiB pages. After an operator sets Transparent Huge Pages globally to THP=always and defrag=always, average throughput improves by 18%, but P99.9 latency spikes randomly to 85 ms under memory pressure."
              prompt="What caused the 85 ms P99.9 spikes, and what is the production-safe remedy?"
              options={[
                {
                  id: 'a',
                  label: '2 MiB pages double MESI RFO false sharing; switch back to 4 KiB pages and add branchy checks',
                  detail: 'Larger virtual pages force cache lines to expand from 64 B to 2 MiB across cores.',
                },
                {
                  id: 'b',
                  label: 'Synchronous THP compaction stalled allocations; use THP=madvise + MADV_HUGEPAGE on the index arena',
                  detail: 'Restricting huge pages to the dense 64 MiB index with defer+madvise avoids synchronous defrag pauses.',
                },
                {
                  id: 'c',
                  label: 'The 2 MiB LUT evicted the L1 instruction cache; pad every struct to 4,096 bytes',
                  detail: 'TLB entries live in L1i and overwrite decoded micro-ops on every pointer dereference.',
                },
                {
                  id: 'd',
                  label: 'THP disables std::hint::black_box; enable simultaneous multithreading to flush the TLB',
                  detail: 'Hyperthreading shares TLB entries to eliminate page-walk stalls.',
                },
              ]}
              correctId="b"
              explanation="With THP=always and defrag=always, any random 2 MiB fault under fragmented memory blocks the requesting thread while the kernel performs synchronous memory compaction—producing tens-of-milliseconds tail stalls. Switching to THP=madvise (with defrag=defer+madvise) and calling madvise(..., MADV_HUGEPAGE) only on the dense 64 MiB index keeps the 512x TLB reach win without blocking other allocations."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the trade-off cleanly:</strong> Moving a <code>64 MiB</code> index from{' '}
                <code>4 KiB</code> to <code>2 MiB</code> pages expands L2 TLB reach by <code>512×</code> (from{' '}
                <code>6 MiB</code> to <code>3 GiB</code>), explaining the <code>+18%</code> throughput boost. However,
                <code>THP=always</code> + <code>defrag=always</code> forces allocating threads to block synchronously
                while the kernel compacts fragmented 4 KiB frames into contiguous 2 MiB chunks!
              </p>
              <p>
                Cache coherency always operates at 64-byte cache-line granularity regardless of virtual page size (ruling
                out Option A), and TLBs are dedicated address-translation caches separate from L1i (ruling out Option C).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
