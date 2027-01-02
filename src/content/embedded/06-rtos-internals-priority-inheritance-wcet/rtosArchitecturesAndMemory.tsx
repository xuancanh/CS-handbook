import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function RtosVsSuperloopSvg() {
  return (
    <svg
      viewBox="0 0 820 280"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of bare-metal superloop, preemptive RTOS threads, and Rust Embassy async executor"
    >
      {/* Column 1: Superloop */}
      <rect x="16" y="16" width="248" height="246" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="140" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Bare-Metal Superloop
      </text>
      <text x="140" y="60" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        1 stack · cooperative polling
      </text>
      <rect x="36" y="78" width="208" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="140" y="100" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--accent)">
        poll_sensor() (0.4 ms)
      </text>
      <rect x="36" y="124" width="208" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="140" y="146" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--warn)">
        format_json() (14 ms!)
      </text>
      <rect x="36" y="170" width="208" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="140" y="192" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--danger)">
        pid_motor() — LATE!
      </text>
      <text x="140" y="236" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        RAM: ~0 B OS · Worst jitter: sum(all)
      </text>

      {/* Column 2: Preemptive RTOS */}
      <rect x="286" y="16" width="248" height="246" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="410" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        FreeRTOS / Zephyr
      </text>
      <text x="410" y="60" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        N stacks · PendSV preemption
      </text>
      <rect x="306" y="78" width="98" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="355" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Motor Task
      </text>
      <text x="355" y="120" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Prio 1 (Stack 1)
      </text>
      <rect x="416" y="78" width="98" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.2" />
      <text x="465" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        JSON Task
      </text>
      <text x="465" y="120" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Prio 3 (Stack 2)
      </text>
      <rect x="306" y="148" width="208" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="410" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Scheduler: O(1) Ready Bitmap
      </text>
      <text x="410" y="183" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Saves r4-r11 + PSP per switch (~1-3 us)
      </text>
      <text x="410" y="236" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        RAM: N x stack + TCB · Deterministic
      </text>

      {/* Column 3: Rust Embassy */}
      <rect x="556" y="16" width="248" height="246" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="680" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        Rust Embassy (async)
      </text>
      <text x="680" y="60" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        1 stack per prio · state machines
      </text>
      <rect x="576" y="78" width="208" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="680" y="101" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Exact-Sized Task Futures
      </text>
      <text x="680" y="119" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Compiler computes max frame at build
      </text>
      <rect x="576" y="148" width="208" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="680" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Waker Queue + WFE Sleep
      </text>
      <text x="680" y="183" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Multi-priority executors via NVIC IRQs
      </text>
      <text x="680" y="236" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        RAM: Tightest · Zero hidden heap
      </text>
    </svg>
  );
}

function TicklessIdleSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of periodic 1 ms SysTick waking the CPU versus tickless idle sleeping until the next task deadline"
    >
      {/* Top row: Periodic tick */}
      <text x="20" y="34" fontSize="12" fontWeight="700" fill="var(--danger)">
        Periodic 1 ms SysTick (Wastes Power)
      </text>
      <rect x="20" y="48" width="780" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <g key={i}>
          <rect x={36 + i * 62} y="52" width="12" height="34" rx="2" fill="var(--danger)" />
        </g>
      ))}
      <text x="410" y="108" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        1,000 interrupts/second even when every task is blocked for 500 ms!
      </text>

      {/* Bottom row: Tickless idle */}
      <text x="20" y="140" fontSize="12" fontWeight="700" fill="var(--ok)">
        Tickless Idle (Suppress Ticks Until Next Deadline)
      </text>
      <rect x="20" y="154" width="780" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <rect x="36" y="158" width="16" height="34" rx="2" fill="var(--accent)" />
      <text x="410" y="179" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ok)">
        Deep Sleep (STOP2 / WFI) — 498 ms untouched by SysTick — RTC COMPARE armed
      </text>
      <rect x="758" y="158" width="16" height="34" rx="2" fill="var(--accent)" />
      <text x="410" y="212" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        On wake: kernel advances tick counter by elapsed RTC ticks (e.g. +500 ms) in one step
      </text>
    </svg>
  );
}

export const rtosArchitecturesAndMemoryTopic: Topic = {
  id: 'rtos-architectures-and-memory',
  number: '6.1',
  title: 'Superloops, RTOS Kernels, Async Rust & Static Memory',
  summary:
    'Why bare-metal superloops break under latency deadlines, how FreeRTOS and Zephyr preempt with PendSV, how Rust Embassy eliminates per-task stacks, and how static pools plus tickless idle deliver predictable RAM and microamp sleep.',
  status: 'ready',
  sections: [
    {
      id: 'emb-06-sec-01',
      number: '6.1.1',
      title: 'Concurrency Models: Superloop vs. Preemptive RTOS vs. Embassy',
      depth: 'concept',
      summary:
        'A self-contained lesson comparing cooperative polling, thread-based preemption, and compiler-generated async state machines on microcontrollers.',
      terms: ['Superloop', 'RTOS', 'TCB', 'PendSV', 'Preemption', 'Async Executor', 'Embassy'],
      slides: [
        {
          id: 'emb-06-s01',
          title: 'Why Bare-Metal Loops Miss Deadlines',
          subtitle: 'Every embedded firmware needs a rule for sharing one CPU across urgent and slow jobs',
          tag: 'Motivation & Vocab',
          visual: (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>The Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.5 }}>
                  Imagine a drone flight controller running on a single 168 MHz ARM Cortex-M4 CPU. It must run a motor
                  balance loop <strong>every 1 ms</strong>, read an IMU over SPI every 2 ms, and format a JSON telemetry
                  packet taking <strong>14 ms</strong> over UART. In a plain <code>while (1)</code> loop, the slow JSON
                  call blocks the motor loop — the drone flips out of the sky.
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Plain-English Vocabulary</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    <li><strong>Superloop:</strong> A single endless <code>while (1)</code> loop calling functions one after another.</li>
                    <li><strong>RTOS (Real-Time Operating System):</strong> A tiny kernel that guarantees the highest-priority ready task runs next within a bounded time.</li>
                    <li><strong>Preemption:</strong> Pausing a low-priority task mid-instruction so an urgent task can run right away.</li>
                  </ul>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Key Kernel Acronyms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    <li><strong>TCB (Task Control Block):</strong> Struct holding one task's saved stack pointer, priority, and wait state.</li>
                    <li><strong>PendSV:</strong> Lowest-priority ARM Cortex-M exception triggered to swap CPU registers cleanly between tasks.</li>
                    <li><strong>Async Executor (Embassy):</strong> Rust scheduler that turns <code>async fn</code> tasks into tiny state machines without separate OS stacks.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice that &quot;real-time&quot; does <strong>not</strong> mean &quot;as fast as possible.&quot; It means
                <strong>predictably on time</strong>. A Linux server can average 0.2 ms latency yet randomly stall for
                40 ms during garbage collection or page reclaim. A flight controller cares strictly about the{' '}
                <em>worst-case</em> deadline miss, not the average.
              </p>
              <p>
                Start by reading the two vocabulary boxes on the slide. You only need six terms to understand every
                modern microcontroller firmware stack in 2026: superloops, RTOS preemption, TCB, PendSV, and async
                executors like Rust Embassy.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s02',
          title: 'Three Ways to Multiplex One Microcontroller',
          subtitle: 'Visualizing stacks, context switches, and worst-case response jitter side by side',
          tag: 'Architecture Map',
          visual: <RtosVsSuperloopSvg />,
          notes: (
            <div>
              <p>Walk across the three columns from left to right:</p>
              <ol>
                <li>
                  <strong>Superloop (left):</strong> Every function shares one call stack. While{' '}
                  <code>format_json()</code> runs for 14 ms, <code>pid_motor()</code> cannot execute. Worst-case jitter
                  equals the sum of every other function in the loop.
                </li>
                <li>
                  <strong>FreeRTOS / Zephyr (middle):</strong> Each task gets its own private stack and TCB. When a
                  timer interrupt wakes the Motor Task (Priority 1), the kernel pends <code>PendSV</code>, saves
                  registers <code>r4–r11</code> onto the JSON Task's stack, swaps the Process Stack Pointer (
                  <code>PSP</code>), and resumes the Motor Task in ~1–3 microseconds.
                </li>
                <li>
                  <strong>Rust Embassy (right):</strong> Instead of allocating a 2–4 KB RAM stack for every task, the
                  Rust compiler measures the exact maximum size of local variables held across each <code>.await</code>{' '}
                  point and packs the task into a compact state-machine struct. Multiple priority executors nest cleanly
                  using ARM NVIC hardware interrupt priorities.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'emb-06-s03',
          title: 'Worked Example: RAM Cost for 12 Tasks on a 64 KB MCU',
          subtitle: 'Hand-calculating SRAM consumed by stacks and control blocks before writing application logic',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Scenario: 12 Concurrent Tasks (BLE Sensor Node, 64 KB Total SRAM)</div>
                <p style={{ margin: 0, fontSize: '0.86rem' }}>
                  Suppose each task averages <strong>220 bytes</strong> of live variables across wait points, while
                  worst-case nested calls + safety margin demand a <strong>2,048 B</strong> dedicated stack in a
                  traditional RTOS.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>FreeRTOS / Zephyr (12 Private Stacks)</div>
                    <div className="mono" style={{ fontSize: '0.82rem', lineHeight: 1.7 }}>
                      Stacks: 12 × 2,048 B = 24,576 B<br />
                      TCBs:   12 × 128 B   =  1,536 B<br />
                      <strong>Total: 26,112 B (39.8% of 64 KB!)</strong>
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>Rust Embassy (2 Prio Executors)</div>
                    <div className="mono" style={{ fontSize: '0.82rem', lineHeight: 1.7 }}>
                      Futures: 12 × 220 B   = 2,640 B<br />
                      2 Shared Stacks: 2×2K = 4,096 B<br />
                      <strong>Total: 6,736 B (10.3% of 64 KB)</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Memory Savings Without Losing Preemption">
                  Embassy saves <strong>19.4 KB</strong> — nearly a third of the entire chip's SRAM — because tasks
                  suspended at <code>.await</code> do not keep idle call-stack frames alive. Trade-off: blocking C
                  libraries (like a synchronous TLS handshake) stall their executor, so heavy blocking work must run in
                  a dedicated low-priority executor or thread.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every single number is plain multiplication you can check on scratch paper. On a Cortex-M0+ or Cortex-M4
                with 32–64 KB SRAM, stack sizing is the number one reason teams run out of memory — because every task
                must be provisioned for its <em>worst-case</em> nested call depth plus an interrupt safety margin.
              </p>
              <p>
                With async Rust, only the active executor needs a call stack; waiting tasks collapse to a struct holding
                only the variables that live across <code>.await</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s04',
          title: 'Inside FreeRTOS PendSV Context Switching & Zephyr Readiness',
          subtitle: 'Reading the minimal ARM Thumb-2 sequence that swaps one running task for another',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="FreeRTOS-Style PendSV Context Switch (Cortex-M4)"
              filename="pendsv_switch.s"
              language="nasm"
              code={`PendSV_Handler:
    mrs   r0, psp             ; read current task stack pointer
    isb
    ldr   r3, =pxCurrentTCB   ; load pointer to current TCB
    ldr   r2, [r3]
    stmdb r0!, {r4-r11, r14}  ; save callee-saved regs + EXC_RETURN
    str   r0, [r2]            ; store updated top-of-stack in TCB

    stmdb sp!, {r0, r3}
    bl    vTaskSwitchContext  ; O(1) CLZ bitmap picks highest prio
    ldmia sp!, {r0, r3}

    ldr   r1, [r3]            ; new pxCurrentTCB
    ldr   r0, [r1]            ; load new task's top-of-stack
    ldmia r0!, {r4-r11, r14}  ; restore new task's r4-r11
    msr   psp, r0             ; hardware unstacks r0-r3,r12,lr,pc,xpsr
    isb
    bx    r14                 ; exception return into next task`}
              steps={[
                {
                  title: 'Hardware already pushed half the frame',
                  lines: [2, 3],
                  explanation:
                    'When PendSV entered, the Cortex-M core automatically stacked r0-r3, r12, lr, pc, and xPSR onto the current task stack (PSP). We only grab PSP.',
                  tag: 'ENTRY',
                },
                {
                  title: 'Software saves callee-saved registers',
                  lines: [4, 5, 6, 7],
                  explanation:
                    'The ARM AAPCS requires saving r4-r11 (plus EXC_RETURN in r14, which encodes FPU state). Writing r0 back to TCB->pxTopOfStack checkpoints the task.',
                  tag: 'SAVE',
                },
                {
                  title: 'O(1) priority selection via CLZ',
                  lines: [9, 10, 11],
                  explanation:
                    'Both FreeRTOS (configUSE_PORT_OPTIMISED_TASK_SELECTION) and Zephyr store ready priorities in a 32-bit bitmask. A single CLZ (Count Leading Zeros) instruction finds the highest ready task in ~1 cycle.',
                  tag: 'SCHED',
                },
                {
                  title: 'Restore new task and return',
                  lines: [13, 14, 15, 16, 17, 18],
                  explanation:
                    'Switching PSP to the new TCB stack and branching to r14 (EXC_RETURN) triggers hardware unstacking of the new PC and resumes seamlessly.',
                  tag: 'RESUME',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Running <code>vTaskSwitchContext</code> inside <code>PendSV</code> (set to the <strong>lowest</strong>{' '}
                interrupt priority) guarantees a critical invariant: an RTOS never preempts an active hardware ISR. Even
                if a SPI DMA interrupt wakes a high-priority task, the context switch waits until all nested hardware
                ISRs finish unwinding.
              </p>
              <p>
                In 2024–2026 production firmware, both FreeRTOS v11 (with SMP support) and Zephyr v3.7+/v4.x (with
                standardized Devicetree and Kconfig) use this exact hardware-assisted pattern on ARM Cortex-M.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s05',
          title: 'Quick Check: Choosing a Concurrency Model',
          subtitle: 'Verify the stack and preemption trade-offs across architectures',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="You are designing firmware for a 32 KB SRAM Cortex-M0+ sensor hub with 10 periodic I2C/BLE tasks, and you want minimal RAM usage with zero heap allocation and compile-time checked task state sizes. Which architecture fits best?"
              options={[
                { id: 'a', label: 'Linux PREEMPT_RT with 10 pthreads' },
                { id: 'b', label: 'Rust Embassy async executor with interrupt-driven multi-priority scheduling' },
                { id: 'c', label: 'Single blocking superloop calling delay_ms(500) between sensors' },
                { id: 'd', label: 'FreeRTOS with malloc-backed pvPortMalloc() per packet' },
              ]}
              correctId="b"
              explanation="Embassy packs each async task into a compiler-sized state machine with zero dynamic heap and shares stacks per priority executor, fitting comfortably in 32 KB SRAM without blocking deadlines."
            />
          ),
          notes: (
            <div>
              <p>
                Option A needs an MMU and megabytes of RAM. Option C stalls every sensor during <code>delay_ms</code>.
                Option D risks heap fragmentation and non-deterministic allocation latency on a 32 KB chip.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'emb-06-sec-02',
      number: '6.1.2',
      title: 'Static Memory Pools & Tickless Idle Sleep',
      depth: 'mechanism',
      summary:
        'Eliminating heap fragmentation with O(1) fixed-size memory pools and saving milliamps by suppressing periodic SysTick interrupts.',
      terms: ['Static Allocation', 'Memory Pool', 'Fragmentation', 'Tickless Idle', 'WFI', 'RTC'],
      slides: [
        {
          id: 'emb-06-s06',
          title: 'Why Embedded Systems Ban malloc() After Boot',
          subtitle: 'External fragmentation turns a 10-year deployment into a ticking crash timer',
          tag: 'Memory Discipline',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>General-Purpose Heap (malloc/free)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <li>Variable-size splits leave tiny unusable holes (<strong>external fragmentation</strong>).</li>
                    <li>Free-list search makes latency <strong>unbounded</strong> — violates WCET.</li>
                    <li>A device with 12 KB free total can still fail a <code>malloc(256)</code> after 60 days!</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Static Fixed-Size Memory Pool (FreeRTOS/Zephyr k_mem_slab)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <li>Carves one static array into equal slots (e.g. 16 × 128 B).</li>
                    <li>Free slots form an intrusive singly-linked freelist inside the unused slots themselves.</li>
                    <li>Both alloc and free execute in <strong>strict O(1)</strong> (~8 CPU cycles) with zero fragmentation.</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Static Allocation in FreeRTOS & Zephyr">
                  Set <code>configSUPPORT_STATIC_ALLOCATION = 1</code> and <code>configSUPPORT_DYNAMIC_ALLOCATION = 0</code>{' '}
                  in <code>FreeRTOSConfig.h</code> so the linker catches accidental heap usage at build time and sizes
                  every task stack, queue, and mutex in the <code>.bss</code> section.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                On a server, virtual memory and swap hide heap fragmentation, and a daily container restart clears the
                slate. An implanted pacemaker or smart utility meter has <strong>no MMU</strong> and must run continuously
                for 5–15 years.
              </p>
              <p>
                Fixed-size memory pools eliminate fragmentation mathematically: if every block is 128 bytes, any freed
                block fits any future 128-byte request. You simply track the high-water mark of pool usage in testing.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s07',
          title: 'Tickless Idle: Stop Waking the CPU 1,000 Times a Second',
          subtitle: 'Suppressing periodic SysTick interrupts lets deep-sleep power drop 100x',
          tag: 'Visual Intuition',
          visual: <TicklessIdleSvg />,
          notes: (
            <div>
              <p>
                A classic RTOS configures the ARM <code>SysTick</code> timer to fire every 1 ms (1 kHz) so it can
                decrement task sleep timers. That creates a terrible paradox for battery devices: even when nothing
                needs to happen for 500 ms, the CPU wakes up <strong>500 times</strong> just to increment a counter and
                go back to sleep.
              </p>
              <p>
                With <strong>tickless idle</strong> (<code>configUSE_TICKLESS_IDLE = 1</code> in FreeRTOS or{' '}
                <code>CONFIG_TICKLESS_KERNEL=y</code> in Zephyr), the idle task asks: &quot;When is the earliest
                scheduled wake-up?&quot; It turns off SysTick, arms a low-power RTC compare register for that exact
                offset, and executes <code>WFI</code> (Wait For Interrupt). On wake, it reads the RTC and advances the
                kernel tick count in one atomic jump.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s08',
          title: 'State Trace: Tickless Idle Sleep & Early External Wakeup',
          subtitle: 'Handling a button GPIO interrupt that wakes the MCU 312 ms early without clock drift',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Tickless Kernel Clock Compensation on Early IRQ"
              columns={['Kernel / Timer Register', 'Value', 'Transition']}
              steps={[
                {
                  label: 'All tasks blocked',
                  summary: 'Next timer deadline is Task Telemetry at tick 1,500 (500 ticks ahead).',
                  status: 'normal',
                  state: {
                    xTickCount: '1000',
                    SysTick_CTRL: 'ENABLED (1 ms)',
                    RTC_COMPARE: 'disabled',
                    Power_Mode: 'RUN (4.5 mA)',
                  },
                },
                {
                  label: 'Enter tickless sleep',
                  summary: 'Kernel stops SysTick, saves RTC count (10,000), sets compare = +500 ms, executes WFI.',
                  status: 'ok',
                  state: {
                    xTickCount: '1000',
                    SysTick_CTRL: 'DISABLED',
                    RTC_COMPARE: '10,000 + 16,384 (500 ms)',
                    Power_Mode: 'STOP2 (2.2 uA)',
                  },
                },
                {
                  label: 'Early GPIO button IRQ',
                  summary: 'External pin wakes MCU after 188 ms (6,160 ticks of 32.768 kHz RTC).',
                  status: 'normal',
                  state: {
                    xTickCount: '1000 (stale)',
                    SysTick_CTRL: 'DISABLED',
                    RTC_COMPARE: 'elapsed = 6,160 / 32.768 = 188 ms',
                    Power_Mode: 'RUN (4.5 mA)',
                  },
                },
                {
                  label: 'Step tick & resume',
                  summary: 'vTaskStepTick(188) catches kernel clock up; remainder preserved with zero drift.',
                  status: 'ok',
                  state: {
                    xTickCount: '1188',
                    SysTick_CTRL: 'RE-ENABLED (1 ms)',
                    RTC_COMPARE: 'cleared',
                    Power_Mode: 'RUN (dispatch ISR task)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice step 3: the 32.768 kHz RTC clock keeps ticking accurately during STOP2 sleep while the main
                high-speed PLL is completely powered off. Dividing elapsed RTC ticks by 32.768 gives the exact
                millisecond delta to feed into <code>vTaskStepTick()</code>.
              </p>
              <p>
                <strong>Subtle bug to watch for:</strong> integer rounding of sub-millisecond remainders accumulates drift
                over days unless you carry the fractional RTC ticks across sleep cycles!
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s09',
          title: 'Measured Sleep Current Impact (Log Scale)',
          subtitle: 'Periodic ticks keep a battery node alive for weeks instead of years',
          tag: 'Metrics',
          visual: (
            <MetricChart
              title="Average Idle Current: Periodic SysTick vs. Tickless Deep Sleep"
              defaultScale="log"
              items={[
                { label: 'Busy-wait superloop (80 MHz)', sublabel: 'No WFI instruction', value: 8500, displayValue: '8,500 uA', tone: 'danger' },
                { label: 'RTOS WFI + 1 kHz SysTick', sublabel: 'RUN wake every 1 ms', value: 180, displayValue: '180 uA', tone: 'warn' },
                { label: 'RTOS Tickless STOP2 (32 kHz RTC)', sublabel: 'Wake once per 10 s', value: 2.8, displayValue: '2.8 uA', tone: 'ok' },
                { label: 'Embassy / Shutdown + RTC', sublabel: 'No SRAM retention except backup', value: 0.4, displayValue: '0.4 uA', tone: 'teal' },
              ]}
              footnote="Illustrative STM32L4/U5 class microcontroller values at 3.0 V, 25 C."
            />
          ),
          notes: (
            <div>
              <p>
                Switch between Log10 and Linear scale to appreciate the <strong>3,000x</strong> chasm between a
                busy-wait loop and tickless STOP2 sleep. Every single optimization in Chapter 7 builds on this exact
                foundation.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
