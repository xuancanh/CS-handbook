import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';
import { DebuggerPtraceRrReplayLab } from './labs/DebuggerPtraceRrReplayLab';

export const triageCoreDumpsAndRrTimeTravelTopic: Topic = {
  id: 'triage-core-dumps-and-rr-time-travel',
  number: '6.3',
  title: 'Core-Dump Triage & Deterministic Time-Travel Replay (Mozilla rr)',
  summary:
    'Triage unfamiliar production crashes via gdb/lldb core dumps, understand how Mozilla rr records nondeterminism (1-core scheduling, syscalls, RDTSC, PMU Retired Conditional Branches) to power instant reverse-continue/watchpoints, and practice in the Time-Travel Lab.',
  status: 'ready',
  sections: [
    {
      id: 'mozilla-rr-deterministic-replay',
      number: '6.3.1',
      title: 'Mozilla rr: Recording Nondeterminism for Instant Reverse Execution',
      depth: 'sota',
      summary:
        'How Mozilla rr achieves low-overhead deterministic record-and-replay in userspace—eliminating Heisenbugs and jumping backward from SIGSEGV directly to the root-cause memory write.',
      prerequisites: ['Topic 6.1 (ptrace & Watchpoints)', 'Topic 6.2 (DWARF)'],
      terms: ['Mozilla rr', 'reverse-continue', 'reverse-watchpoint', 'RCB', 'Retired Conditional Branches', 'seccomp-bpf'],
      slides: [
        {
          id: 'why-time-travel-debugging-works',
          title: 'First Principles: Deterministic Replay & Eliminating Heisenbugs',
          subtitle: 'Define Heisenbugs, seccomp-bpf syscall recording, RDTSC, and PMU RCBs before inspecting Mozilla rr.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'A CPU executing identical instructions from identical initial memory diverges only on external nondeterminism (thread switches, syscalls, hardware timestamps, async signals); capturing only those inputs enables exact forward and reverse time-travel debugging.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Heisenbugs &amp; Re-Running Fail
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    A <strong>Heisenbug</strong> is a race condition or heap corruption that disappears the moment you
                    add logging or attach a slow debugger, because timing shifts. Worse, when a crash fires at{' '}
                    <code>SIGSEGV</code>, the buggy pointer overwrite happened millions of instructions earlier—leaving
                    no trace of <em>who</em> wrote the bad value.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Key Terms Behind Mozilla rr
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>seccomp-bpf</code>:</strong> Linux syscall filter letting <code>rr</code> intercept
                      and log kernel results cheaply in userspace.
                    </li>
                    <li>
                      <strong><code>RDTSC</code>:</strong> x86 instruction reading the CPU timestamp counter (a source of
                      nondeterminism!).
                    </li>
                    <li>
                      <strong>PMU <code>RCB</code> (Retired Conditional Branches):</strong> A hardware counter tracking exact
                      branch count to deliver replayed async signals at the exact instruction.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Heisenbug', 'seccomp-bpf', 'RDTSC', 'PMU RCB', 'deterministic replay'],
          notes: (
            <>
              <p>
                Traditional debuggers only move forward: once a pointer is corrupted, you can inspect the crash site, but
                you cannot ask <em>&ldquo;which line wrote <code>0xdeadbeef</code> into this struct 10 milliseconds
                ago?&rdquo;</em> without restarting the process and hoping the race reproduces.
              </p>
              <p>
                Look at the right box for the three Linux/hardware mechanisms that allow Mozilla <strong><code>rr</code></strong>{' '}
                to record a single failing run at near-native speed and then jump backward (<code>reverse-continue</code>)
                deterministically every time.
              </p>
            </>
          ),
        },
        {
          id: 'rr-nondeterminism-interception',
          title: 'How Mozilla rr Captures Every Source of Nondeterminism Once',
          subtitle: 'If initial memory + CPU instruction stream + external inputs are identical, CPU execution is a deterministic state machine.',
          tag: 'Time-Travel Internals',
          fragments: 2,
          takeaway: '`rr` runs tracee threads on 1 pinned core, logs syscall/RDTSC outputs via `seccomp-bpf` + `ptrace`, and stamps async signals at exact hardware PMU Retired Conditional Branch (`RCB`) counts.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    4 Sources of Nondeterminism Captured by `rr`
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>1. Thread Interleavings:</strong> Pins all tracee threads to <strong>1 physical CPU core</strong> and schedules them deterministically—turning multi-core race conditions into replayable single-stream context switches!
                    </li>
                    <li>
                      <strong>2. System Calls &amp; I/O:</strong> Uses an in-process syscallbuf + <code>seccomp-bpf</code> to record return values and kernel-written buffers (<code>read()</code>, <code>getrandom()</code>, <code>clock_gettime()</code>).
                    </li>
                    <li>
                      <strong>3. <code>RDTSC</code> / Timestamps:</strong> Traps <code>RDTSC</code> via <code>prctl(PR_SET_TSC, PR_TSC_SIGSEGV)</code> (and patches CPUID/vDSO) so every timestamp instruction returns its exact recorded cycle value on replay.
                    </li>
                    <li>
                      <strong>4. Async Signals:</strong> Uses hardware PMU <strong>Retired Conditional Branches (<code>RCB</code>)</strong> to deliver <code>SIGALRM</code>/<code>SIGIO</code> at the exact `(RCB, RIP)` point!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why Reverse-Watchpoint Works at Near-Native Speed
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Record Overhead (~1.2×–2×):</strong> Never logs every register or memory write (unlike instruction-level tracing!). Only logs external inputs and context-switch boundaries.
                    </li>
                    <li>
                      <strong>Replay Checkpoints:</strong> Periodically calls <code>fork()</code> (Copy-on-Write OS pages) to save cheap state snapshots along the timeline.
                    </li>
                    <li>
                      <strong><code>reverse-continue</code>:</strong> To jump backward from tick 980 to a watchpoint hit at tick 142, <code>rr</code> switches to the preceding checkpoint (tick 100), arms <code>DR0</code>, and replays forward at native CPU speed until the trap fires!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ gridColumn: '1 / -1' }}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.8rem' }}>
                  <div>
                    <strong>Hardware &amp; Cloud VM Caveat:</strong> Deterministic PMU <code>RCB</code> counting requires bare-metal Intel/AMD Zen PMU support (or nested PMU passthrough). Cloud VMs that hide performance counters or overcount speculative branches cannot run <code>rr record</code>—check with <code>rr rerun</code> / hardware compatibility tests before relying on it in CI.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <Callout kind="research" title="Why Retired Conditional Branches (RCB) Instead of Instruction Count?">
                <p>
                  Because x86 hardware performance counters for total retired instructions can miscount on hardware interrupts/rep-string loops, O’Callahan et al. (<em>USENIX ATC 2017</em>) showed that <strong>Retired Conditional Branches</strong> (plus exact register state / <code>RIP</code>) uniquely disambiguates loop iterations deterministically—allowing <code>rr</code> to program a PMU overflow interrupt shortly before the target <code>RCB</code> and single-step the final few instructions!
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'rr-reverse-watchpoint-sequence',
          title: 'Tracing reverse-continue Across Checkpoints',
          subtitle: 'Why backwards debugging is actually fast forward replay from a COW checkpoint.',
          tag: 'Replay Engine',
          visual: (
            <SequenceDiagram
              title="How rr Executes `watch -l *ptr` + `reverse-continue` From a Crash"
              actors={[
                { id: 'user', label: 'Developer (gdb)', sublabel: 'rr replay client' },
                { id: 'rr', label: 'rr Replay Engine', sublabel: 'GDB RSP server' },
                { id: 'ckpt', label: 'COW Checkpoints', sublabel: 'fork() snapshots' },
              ]}
              steps={[
                {
                  from: 'user',
                  to: 'rr',
                  label: 'continue → hits SIGSEGV at event 980 (corrupt ptr = 0xdeadbeef)',
                  detail: 'Target crashes in parse_pkt() long after the actual out-of-bounds write happened.',
                  cost: '1× replay',
                },
                {
                  from: 'user',
                  to: 'rr',
                  label: 'watch -l *(uint32_t*)0x604010 ; reverse-continue',
                  detail: 'Developer arms a hardware write watchpoint on the corrupted address and asks rr to run backward.',
                  cost: 'GDB RSP',
                },
                {
                  from: 'rr',
                  to: 'ckpt',
                  label: 'Restore Checkpoint before event 980 → replay with DR0 armed',
                  detail: 'If interval [500..980] records a DR0 hit, rr stops at the LAST hit before 980; if none, jumps back to [100..500] and repeats!',
                  cost: 'ms',
                },
                {
                  from: 'ckpt',
                  to: 'user',
                  label: 'Stop at event 142: worker_buf[idx] = 0xdeadbeef!',
                  detail: 'Lands on the exact source line, exact thread, and exact callstack that corrupted the heap—zero guesswork.',
                  cost: 'Root cause!',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Contrast this with traditional debugging of a heap corruption bug: instead of adding <code>printf</code> statements that shift heap allocations and make the race disappear (Heisenbug), you capture the failure once with <code>rr record -h</code> (chaos mode randomizes scheduling to trigger races faster!) and inspect the recorded execution infinitely many times.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'core-dump-triage-and-lab',
      number: '6.3.2',
      title: 'Staff Core-Dump Triage Playbook & Interactive Debugger/rr Lab',
      depth: 'sota',
      summary:
        'Practical gdb/lldb recipes for triaging production core dumps and unfamiliar codebases, plus the interactive INT3/DR0/rr Time-Travel Simulator.',
      prerequisites: ['Section 6.3.1 (Mozilla rr)'],
      terms: ['coredumpctl', 'thread apply all bt', 'set substitute-path', 'lldb', 'rr replay'],
      slides: [
        {
          id: 'gdb-lldb-core-dump-triage-playbook',
          title: 'Production Core-Dump & Unfamiliar-Codebase Triage (gdb / lldb / rr)',
          subtitle: 'When a service crashes in production at 3 AM, extract maximum signal from the core dump before restarting.',
          tag: 'Production Triage',
          visual: (
            <CodeWalkthrough
              title="Staff Forensics: systemd-coredump, GDB/LLDB & rr Commands"
              filename="core_triage.sh"
              language="bash"
              code={`# 1. Pull latest core dump + inspect all thread stacks (gdb)
coredumpctl gdb --debugger-arguments="-ex 'set pagination off' -ex 'thread apply all bt full'"

# 2. Remap CI build paths (/build/src) to local checkout & check memory maps
(gdb) set substitute-path /workspace/build /Users/dev/repo
(gdb) info proc mappings
(gdb) x/16gx $rsp

# 3. Equivalent LLDB triage (macOS / Linux clang toolchains)
lldb -c /cores/core.12345 ./server -o "bt all" -o "register read"

# 4. Hunt intermittent race under rr chaos mode, then rewind from crash
rr record -h ./build/test_ringbuffer --gtest_repeat=50
rr replay   # inside gdb: (rr) c -> SIGSEGV -> (rr) watch -l *bad_ptr -> (rr) rc`}
              steps={[
                {
                  title: 'Capture All Thread Backtraces Non-Interactively',
                  lines: [1, 2],
                  tag: 'gdb batch',
                  explanation:
                    'Crashes on thread 4 are often caused by thread 1 holding a mutex or corrupting shared state—`thread apply all bt full` reveals every thread’s locals and lock frames.',
                },
                {
                  title: 'Remap Deterministic Build Prefixes & Inspect Stack/Maps',
                  lines: [4, 5, 6, 7],
                  tag: 'Path & Memory',
                  explanation:
                    'When binaries are built with `-fdebug-prefix-map` in CI, `set substitute-path` points gdb to your local source tree; `info proc mappings` confirms whether a faulting address was unmapped, guard-page, or heap.',
                },
                {
                  title: 'LLDB Equivalent for macOS / LLVM Toolchains',
                  lines: [9, 10],
                  tag: 'lldb',
                  explanation:
                    'On macOS (`codesign` / entitlements restrict `task_for_pid`), `lldb` is the native debugger; `bt all` and `memory read -fx -s8 -c16 $sp` mirror gdb’s thread/stack inspection.',
                },
                {
                  title: 'Trigger Rare Races with Chaos Mode & Rewind via rr',
                  lines: [12, 13, 14],
                  tag: 'Time Travel',
                  explanation:
                    '`rr record -h` randomizes single-core thread scheduling timeslices to expose races quickly; once caught, `(rr) rc` (`reverse-continue`) finds the exact corrupting store.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <Callout kind="pitfall" title="Avoid Attaching Live gdb to Latency-Sensitive Prod Pods">
                <p>
                  Attaching <code>gdb</code> stops all threads in the target process until you detach—potentially tripping health-check probes and triggering cascading restarts. Prefer capturing a fast core dump (or <code>gcore</code> / <code>systemd-coredump</code>) or isolating a canary replica for <code>rr</code> recording.
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'debugger-ptrace-rr-interactive-lab',
          title: 'Interactive Lab: INT3 Breakpoints, DR0–DR3 Watchpoints & rr Replay',
          subtitle: 'Step through the 5-stage 0xCC patching dance, inspect DR7 hardware bitfields, and run reverse-watchpoint to catch a heap corruption.',
          tag: 'Interactive Lab',
          visual: <DebuggerPtraceRrReplayLab />,
          notes: (
            <p>
              Compare the two tabs: in <strong>INT3 vs. DR0–DR3</strong>, walk through why <code>RIP</code> overshoots by 1 byte on <code>0xCC</code>; in <strong>rr Reverse-Watchpoint</strong>, jump from the <code>SIGSEGV</code> at tick 980 backward through Checkpoint #1 directly to the out-of-bounds write at tick 142.
            </p>
          ),
        },
        {
          id: 'check-rr-and-core-dumps',
          title: 'Retrieval Check: Mozilla rr Nondeterminism & Reverse Execution',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A multi-threaded C++ worker corrupts a heap struct once every ~400 runs under production-like load. You capture one failing execution with `rr record`."
              prompt="How does `rr` replay the multi-threaded execution deterministically AND execute `reverse-continue` without storing a full memory diff after every single instruction?"
              options={[
                {
                  id: 'a',
                  label: 'It uses `-gsplit-dwarf` to reverse CPU instruction execution natively on x86-64 hardware.',
                  detail: 'x86-64 hardware cannot execute instructions backward',
                },
                {
                  id: 'b',
                  label: 'It runs a full-system QEMU emulator that records every CPU register and RAM store at 100× slowdown.',
                  detail: 'rr runs natively in userspace (~1.2–2× overhead), not under QEMU',
                },
                {
                  id: 'c',
                  label: 'It patches every heap write instruction in `.text` with `0xCC` (`INT3`) during replay.',
                  detail: 'Would trap millions of times per second',
                },
                {
                  id: 'd',
                  label: 'It pins all threads to 1 CPU core, logs external inputs (syscalls, RDTSC, async signals stamped by PMU RCBs) during record, and replays forward from periodic COW `fork()` checkpoints during reverse-continue.',
                  detail: 'Input-logging + COW checkpoints + deterministic forward replay',
                },
              ]}
              correctId="d"
              explanation="Because a single-core userspace thread stream is deterministic given identical external inputs, `rr` only needs to log syscalls, `RDTSC`, and PMU `RCB`-stamped signal deliveries—and implements `reverse-continue` by restoring a prior Copy-on-Write `fork()` checkpoint and replaying forward at native speed with `DR0` armed."
            />
          ),
          notes: (
            <p>
              That completes Chapters 4–6 of Developer Tools: dependency resolution &amp; hermetic package stores, incremental build systems &amp; remote execution, and process-level debuggers &amp; time-travel replay.
            </p>
          ),
        },
      ],
    },
  ],
};
