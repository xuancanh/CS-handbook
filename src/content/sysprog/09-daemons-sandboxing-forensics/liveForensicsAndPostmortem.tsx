import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { DaemonSandboxForensicsLab } from './labs/DaemonSandboxForensicsLab';

export const liveForensicsAndPostmortemTopic: Topic = {
  id: 'live-forensics-and-postmortem',
  number: '9.2',
  title: 'Live Production Forensics: strace, ltrace, /proc & Core Dumps',
  summary:
    'ptrace syscall-stop overhead vs eBPF, ltrace PLT interception, /proc/<pid>/{maps,fd,status,stack} zero-stop inspection, gdb/lldb attach, and core-dump deadlock triage.',
  status: 'ready',
  sections: [
    {
      id: 'strace-ltrace-ebpf-proc',
      number: '9.2.1',
      title: 'strace/ltrace vs. eBPF, /proc/<pid>/ Triage & gdb/lldb Postmortems',
      depth: 'internals',
      summary:
        'Why strace can melt a busy production service via double ptrace context switches, how to read /proc/<pid> safely first, and how to extract mutex owners from core dumps.',
      terms: [
        'strace',
        'ptrace',
        'ltrace',
        'bpftrace',
        '/proc/pid/maps',
        '/proc/pid/fd',
        '/proc/pid/status',
        'gcore',
        'debuginfod',
      ],
      slides: [
        {
          id: 'strace-ptrace-overhead-vs-ebpf',
          title: 'strace, ltrace & The ptrace Overhead Cliff vs. eBPF',
          subtitle: 'Knowing when strace is safe — and when attaching it degrades production throughput by 50x.',
          tag: 'Tracing Overhead',
          fragments: 1,
          takeaway: 'strace halts the target process TWICE per syscall (entry + exit) via ptrace context switches; inspect /proc/<pid>/ or use eBPF (bpftrace / perf trace) on hot production services.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <MetricChart
                  title="Throughput Impact on a Syscall-Heavy Service (100k syscalls/s)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Uninstrumented Baseline',
                      sublabel: 'Normal production traffic',
                      value: 1,
                      displayValue: '1.0x (100% throughput)',
                      tone: 'ok',
                    },
                    {
                      label: 'eBPF / perf trace / bpftrace',
                      sublabel: 'In-kernel tracepoints -> lockless ringbuf (~1–3% CPU)',
                      value: 1.03,
                      displayValue: '~1.03x latency (negligible)',
                      tone: 'accent',
                    },
                    {
                      label: 'strace -ff -T -e trace=network',
                      sublabel: 'ptrace stops tracee at EVERY syscall entry & exit (even filtered ones!)',
                      value: 45,
                      displayValue: '~10x–100x slowdown!',
                      tone: 'danger',
                    },
                    {
                      label: 'ltrace (PLT Dynamic Calls)',
                      sublabel: 'INT3 software breakpoint on every libc/libssl call in userspace',
                      value: 120,
                      displayValue: '~50x–500x slowdown!',
                      tone: 'danger',
                    },
                  ]}
                  footnote="CRITICAL: Passing -e trace=openat to strace still incurs PTRACE_SYSCALL stops on EVERY read/write/futex syscall unless --seccomp-bpf (strace 5.3+) is active!"
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      ptrace, strace &amp; ltrace Mechanics
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>strace</code> uses the kernel <code>ptrace(PTRACE_SYSCALL)</code> debugging API to pause the
                      target thread on every syscall entry and exit; <code>ltrace</code> patches dynamic library{' '}
                      <code>PLT</code> (Procedure Linkage Table) entries with <code>INT3</code> breakpoints to log libc
                      calls. If you must run <code>strace</code>: use{' '}
                      <code>strace -ff -T -tt -s 256 -e trace=file,network -p PID</code> (<code>-ff</code> follows
                      threads, <code>-T</code> times syscalls, <code>-tt</code> prints microseconds) and add{' '}
                      <code>--seccomp-bpf</code> (Linux 5.3+) so excluded syscalls skip ptrace stops.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      eBPF / bpftrace Safe Production Alternative
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>eBPF</code> runs sandboxed bytecode inside kernel tracepoints and streams events over a
                      lockless ring buffer without pausing the process via <code>SIGTRAP</code>. Use{' '}
                      <code>perf trace -p PID</code> or{' '}
                      <code>bpftrace -e &apos;tracepoint:syscalls:sys_enter_openat /pid == 1234/ {'{'} printf(&quot;%s\\n&quot;, str(args-&gt;filename)); {'}'}&apos;</code>{' '}
                      on live latency-sensitive traffic.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['strace', 'ptrace', 'ltrace', 'bpftrace', 'perf trace', '--seccomp-bpf'],
          notes: (
            <>
              <p>
                Read the <strong>log-scale bar chart</strong> from top to bottom. An uninstrumented service handling{' '}
                <code>100,000 syscalls/s</code> runs at <code>1.0x</code> baseline. Attaching <code>eBPF</code> (
                <code>bpftrace</code> or <code>perf trace</code>) hooks kernel tracepoints directly and writes summaries
                into a per-CPU ring buffer, adding only ~1–3% CPU overhead without ever stopping the worker thread.
              </p>
              <p>
                Now look at the red bars below: attaching traditional <code>strace -e trace=openat</code> does{' '}
                <em>not</em> avoid pausing on <code>read()</code> or <code>futex()</code>! Under{' '}
                <code>PTRACE_SYSCALL</code>, the kernel halts the tracee twice per syscall (entry + exit) so{' '}
                <code>strace</code> can wake up, inspect <code>orig_rax</code>, and decide whether to print it — turning
                100,000 syscalls/s into <strong>200,000 extra context switches per second</strong> (~10x–100x slowdown).
                (Only modern <code>strace --seccomp-bpf</code> paired with <code>-e trace=...</code> pushes the filter
                into the kernel to skip ignored syscalls.)
              </p>
              <p>
                Finally, <code>ltrace</code> is even heavier (~50x–500x slowdown): it rewrites dynamic library call
                stubs in the <code>PLT</code> with <code>INT3</code> software trap instructions so every{' '}
                <code>malloc()</code> or <code>SSL_write()</code> traps into the kernel and wakes the tracer. Reserve{' '}
                <code>ltrace</code> for staging or reversing binaries, never hot production traffic.
              </p>
            </>
          ),
        },
        {
          id: 'proc-pid-zero-stop-forensics',
          title: 'Zero-Stop Inspection via /proc/<pid>/{maps,fd,status,stack}',
          subtitle: 'Read-only procfs snapshots expose memory leaks, leaked FDs, seccomp/cap state, and D-state kernel hangs without pausing the process.',
          tag: 'Non-Invasive Triage',
          takeaway: 'Before attaching gdb or strace in production, read /proc/<pid>/status, /proc/<pid>/fd + fdinfo, /proc/<pid>/maps + smaps_rollup, and /proc/<pid>/task/*/stack — zero ptrace pause!',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Production /proc/&lt;pid&gt;/ (procfs) Forensics Cheat Sheet
              </div>
              <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Linux <code>procfs</code> exposes live kernel metadata for process <code>&lt;pid&gt;</code> as
                read-only virtual files. Reading them takes microseconds and never sends <code>SIGSTOP</code> or{' '}
                <code>ptrace</code> traps.
              </p>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>procfs Path</th>
                    <th>What It Reveals Immediately</th>
                    <th>Classic Production Bug Caught</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">/proc/&lt;pid&gt;/maps &amp; smaps_rollup</td>
                    <td>Every VMA range, permissions (<code>rwxp</code>), file backing, RSS/PSS/Swap</td>
                    <td>Unbounded anonymous mmap leaks, <code>(deleted)</code> unlinked files still mapped, missing NX</td>
                  </tr>
                  <tr>
                    <td className="mono">/proc/&lt;pid&gt;/fd/ &amp; fdinfo/</td>
                    <td>Open FD symlinks + <code>pos</code>, <code>flags</code>, <code>tfd</code> (epoll targets!)</td>
                    <td><code>EMFILE</code> FD leaks, unlinked-but-open 40 GB log files holding disk full, <code>O_CLOEXEC</code> misses</td>
                  </tr>
                  <tr>
                    <td className="mono">/proc/&lt;pid&gt;/status</td>
                    <td><code>State</code>, <code>Threads</code>, <code>VmRSS</code>, <code>SigBlk/Cgt</code>, <code>CapEff</code>, <code>Seccomp</code></td>
                    <td>Check <code>Seccomp: 2</code> (filter active!), masked signals, unexpected <code>CapEff</code></td>
                  </tr>
                  <tr>
                    <td className="mono">/proc/&lt;pid&gt;/task/*/stack &amp; wchan</td>
                    <td>Exact kernel call stack of sleeping/blocked threads</td>
                    <td>Uninterruptible <code>D</code>-state NFS/NVMe I/O hangs (even when <code>gdb</code> cannot attach!)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          terms: ['/proc/pid/maps', '/proc/pid/smaps_rollup', '/proc/pid/fd', '/proc/pid/fdinfo', '/proc/pid/status', '/proc/pid/task/stack'],
          notes: (
            <>
              <p>
                Walk down the four rows of the <code>/proc/&lt;pid&gt;/</code> cheat sheet in order whenever a live
                production daemon misbehaves — every single read is completely non-invasive:
              </p>
              <p>
                <strong>Row 1 (Memory — <code>maps</code> &amp; <code>smaps_rollup</code>):</strong> Lists every virtual
                memory area (VMA), its permissions (<code>rwxp</code>), and its resident/proportional memory (RSS/PSS).
                Look here for growing anonymous <code>mmap</code> regions or files marked <code>(deleted)</code> that
                keep consuming RAM even after log rotation.
              </p>
              <p>
                <strong>Row 2 (File Descriptors — <code>fd/</code> &amp; <code>fdinfo/</code>):</strong> Lists every
                open FD symlink plus kernel cursor offset (<code>pos</code>) and flags. This catches <code>EMFILE</code>{' '}
                descriptor leaks and 40 GB unlinked log files still pinned open. Even better: reading{' '}
                <code>/proc/&lt;pid&gt;/fdinfo/&lt;epfd&gt;</code> on an <code>epoll</code> FD prints every{' '}
                <code>tfd</code> (target FD) and event mask (<code>EPOLLIN</code>/<code>EPOLLOUT</code>) registered
                inside that epoll instance — proving whether a socket was accidentally dropped without stopping the
                server!
              </p>
              <p>
                <strong>Row 3 (Process Credentials &amp; Signals — <code>status</code>):</strong> Verify{' '}
                <code>Seccomp: 2</code> (filter mode active), <code>CapEff</code> (should be <code>0000000000000000</code>{' '}
                after privilege drop), and <code>SigBlk</code>/<code>SigCgt</code> to spot accidentally masked signals.
              </p>
              <p>
                <strong>Row 4 (Kernel Wait Stacks — <code>task/*/stack</code> &amp; <code>wchan</code>):</strong> Prints
                the exact kernel function where each thread is sleeping. If a thread is stuck in uninterruptible{' '}
                <code>D</code>-state waiting on a dead NFS server or hung NVMe controller, even <code>gdb</code> or{' '}
                <code>SIGKILL</code> cannot interrupt it — <code>task/*/stack</code> immediately points to the blocking
                kernel subsystem.
              </p>
            </>
          ),
        },
        {
          id: 'gdb-lldb-gcore-postmortem',
          title: 'gdb/lldb Live Attach, gcore Snapshots & Mutex-Owner Postmortem',
          subtitle: 'Captures all thread stacks in seconds with gcore so production traffic resumes immediately while you debug offline.',
          tag: 'Postmortem Triage',
          fragments: 1,
          takeaway: 'Never hold a live production process paused in interactive gdb — run gcore <pid> (or lldb -p <pid> -o "process save-core ..."), detach immediately, and inspect thread apply all bt + mutex __data.__owner offline.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <CodeWalkthrough
                  title="Zero-Downtime Core Capture (gcore + debuginfod) & Deadlock Owner Extraction in gdb"
                  filename="postmortem_triage.sh"
                  language="bash"
                  code={`# 1. Capture core & detach immediately (< 1-2s pause; avoid interactive stall!)
gcore -o /tmp/worker.core 18422
# 2. Load offline (debuginfod fetches matching DWARF symbols automatically)
DEBUGINFOD_URLS="https://debuginfod.elfutils.org" gdb -q ./worker /tmp/worker.core
(gdb) thread apply all bt full
(gdb) thread 4
(gdb) frame 2    # inside __lll_lock_wait() -> pthread_mutex_lock(mu)
(gdb) print *(pthread_mutex_t *)mu
# $__data.__owner = 18429  <-- Kernel TID of the thread holding the lock!
(gdb) info threads        # find LWP 18429 -> switch to it & print bt!`}
                  steps={[
                    {
                      title: 'gcore Snapshots RAM Without Killing Process',
                      lines: [1, 2],
                      tag: 'Capture',
                      explanation:
                        'gcore attaches via ptrace briefly, writes an ELF core file containing PT_NOTE (registers/threads) and PT_LOAD memory segments to disk, and detaches immediately so health checks do not time out.',
                    },
                    {
                      title: 'debuginfod & Full All-Thread Backtrace',
                      lines: [3, 4, 5],
                      tag: 'Symbols',
                      explanation:
                        'debuginfod is an HTTP symbol server that matches the binary ELF Build-ID to fetch separate DWARF debug symbols automatically, resolving exact source lines and locals even on stripped production binaries.',
                    },
                    {
                      title: 'Read __data.__owner Directly From glibc Mutex',
                      lines: [6, 7, 8, 9, 10],
                      tag: 'Deadlock Root Cause',
                      explanation:
                        'In glibc NPTL, pthread_mutex_t.__data.__owner holds the exact kernel LWP/TID (gettid()) of the thread currently holding the lock — letting you jump straight to the culprit thread in info threads!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Core-Dump Readiness in Containers & systemd">
                  Production crashes often vanish without clues because <code>ulimit -c</code> defaults to <code>0</code>!
                  Configure <code>LimitCORE=infinity</code> (or <code>systemd-coredump</code> via{' '}
                  <code>/proc/sys/kernel/core_pattern</code>) with bounded disk retention so every unexpected{' '}
                  <code>SIGSEGV</code>/<code>SIGABRT</code>/<code>SIGSYS</code> leaves a postmortem core file, and always
                  preserve Build-IDs (<code>readelf -n ./bin</code>) in CI artifacts!
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['gcore', 'gdb', 'lldb', 'thread apply all bt', '__data.__owner', 'debuginfod', 'systemd-coredump', 'Build-ID'],
          notes: (
            <>
              <p>
                Follow the three-step offline deadlock triage workflow in the script above:
              </p>
              <p>
                <strong>Step 1 — Snapshot and release (<code>gcore</code>):</strong> Attaching interactive{' '}
                <code>gdb -p &lt;pid&gt;</code> sends <code>SIGSTOP</code> to the entire thread group, halting all
                traffic and risking a <code>systemd WatchdogSec</code> kill. Instead, <code>gcore -o /tmp/worker.core 18422</code>{' '}
                pauses the process just long enough to dump thread registers (<code>PT_NOTE</code>) and memory pages (
                <code>PT_LOAD</code>) into an ELF core file, then immediately detaches so traffic resumes.
              </p>
              <p>
                <strong>Step 2 — Symbol resolution (<code>debuginfod</code>):</strong> Production binaries are almost
                always stripped, yet they still carry a unique cryptographic <code>Build-ID</code> in an ELF note.
                Setting <code>DEBUGINFOD_URLS</code> lets <code>gdb</code> fetch matching DWARF symbols automatically
                so <code>thread apply all bt full</code> shows real function names, line numbers, and local variables.
              </p>
              <p>
                <strong>Step 3 — Find the mutex owner (<code>__data.__owner</code>):</strong> Switch to a hung thread
                blocked inside <code>__lll_lock_wait()</code>, select the <code>pthread_mutex_lock(mu)</code> frame,
                and print <code>*(pthread_mutex_t *)mu</code>. Its <code>__data.__owner</code> field stores the exact
                kernel thread ID (LWP/TID, e.g., <code>18429</code>) holding that lock. Run <code>info threads</code> to
                map <code>LWP 18429</code> to its <code>gdb</code> thread number, switch to it, and print its backtrace
                to uncover the deadlock cycle!
              </p>
              <p>
                With <code>lldb</code> (macOS / LLVM toolchains), use <code>lldb -p &lt;pid&gt;</code> with{' '}
                <code>process save-core /tmp/worker.core</code> and <code>thread backtrace all</code>. In hardened
                containers, <code>ptrace</code>/<code>gcore</code> also requires <code>CAP_SYS_PTRACE</code> and{' '}
                <code>kernel.yama.ptrace_scope &lt;= 1</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'daemon-forensics-lab-and-check',
      number: '9.2.2',
      title: 'Interactive Lab & End-to-End Production Triage',
      depth: 'sota',
      summary:
        'Test seccomp-bpf + Landlock rules and systemd Type=notify graceful draining hands-on, then verify diagnostic mastery.',
      terms: ['seccomp-bpf', 'Landlock', 'sd_notify', 'graceful drain', 'ptrace'],
      slides: [
        {
          id: 'daemon-sandbox-forensics-lab-slide',
          title: 'Interactive Lab: seccomp-bpf, Landlock & systemd Graceful Drain',
          subtitle: 'Probe syscall/path enforcement and step through zero-downtime socket-activated lifecycle phases.',
          tag: 'Interactive Lab',
          visual: <DaemonSandboxForensicsLab />,
          terms: ['PR_SET_NO_NEW_PRIVS', 'seccomp-bpf', 'Landlock', 'sd_notify', 'SD_LISTEN_FDS_START'],
          notes: (
            <>
              <p>
                <strong>Tab 1 (seccomp &amp; Landlock):</strong> Start by toggling <code>NO_NEW_PRIVS</code> to{' '}
                <strong>OFF</strong> and clicking any syscall button — notice that the kernel immediately rejects both{' '}
                <code>PR_SET_SECCOMP</code> and <code>landlock_restrict_self()</code> for an unprivileged process so
                it cannot trick a later <code>setuid</code> binary into misbehaving. Turn <code>NO_NEW_PRIVS</code> back
                to <strong>ON</strong>, then test <code>open(&quot;/etc/ssl/cert.pem&quot;, W)</code> vs.{' '}
                <code>open(&quot;/var/lib/app/state.db&quot;, RW)</code> vs. <code>execve(&quot;/bin/sh&quot;)</code>:
                you will see <code>seccomp-bpf</code> allow <code>openat</code> at the syscall gate (because it cannot
                safely dereference pathname pointers!) while <code>Landlock LSM</code> enforces the path-level read/write
                boundary inside the VFS.
              </p>
              <p>
                <strong>Tab 2 (systemd &amp; Drain):</strong> Click <em>Advance Lifecycle Phase</em> step-by-step from
                0/5 to 5/5 to watch how socket activation (<code>FD 3</code> pre-bound to <code>:443</code>),{' '}
                <code>setgroups</code> &rarr; <code>setresgid</code> &rarr; <code>setresuid</code> privilege drop,{' '}
                <code>READY=1</code> / <code>WATCHDOG=1</code>, and <code>SIGTERM</code> + <code>STOPPING=1</code>{' '}
                graceful draining coordinate without dropping a single client response.
              </p>
            </>
          ),
        },
        {
          id: 'check-live-forensics',
          title: 'Retrieval Check: Production Incident Forensics',
          subtitle: 'Triage a live hung production daemon without melting latency or losing root-cause evidence.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A latency-critical C++ daemon (handling 80k req/s) suddenly stops responding on 2 of its 8 worker threads while the remaining 6 keep serving traffic. An engineer is about to attach strace -ff -p <pid> and leave an interactive gdb -p <pid> prompt open while investigating."
              prompt="What is the safest, highest-signal triage sequence instead?"
              options={[
                {
                  id: 'a',
                  label: 'Run ltrace -f -p <pid> first because PLT breakpoints have zero overhead compared to strace',
                  detail: 'ltrace avoids ptrace entirely',
                },
                {
                  id: 'b',
                  label: 'Send SIGKILL immediately so systemd restarts it without recording any state',
                  detail: 'Core dumps cannot capture hung mutexes',
                },
                {
                  id: 'c',
                  label: 'Inspect /proc/<pid>/task/*/stack, /proc/<pid>/fd, and /proc/<pid>/status first (zero pause); trace any suspect syscalls via bpftrace/perf trace; then run gcore <pid> + immediate detach to inspect thread apply all bt and mutex __data.__owner offline',
                  detail: 'Zero-downtime observation + minimal-pause core snapshot for offline deadlock analysis',
                },
                {
                  id: 'd',
                  label: 'Attach interactive gdb for 10 minutes to single-step the 2 hung threads while the other 6 stay running',
                  detail: 'gdb pauses only the single thread you attach to',
                },
              ]}
              correctId="c"
              explanation="Attaching interactive gdb pauses ALL threads in the thread group (SIGSTOP), immediately dropping all 80k req/s and tripping WatchdogSec= SIGKILL; similarly, strace/ltrace inject massive ptrace/INT3 overhead across every syscall/call. Instead: (1) read /proc/<pid>/* with zero pause to check kernel sleep stacks, FDs, and status; (2) use eBPF (bpftrace/perf trace) for low-overhead live tracing; (3) capture an ELF core quickly via gcore and detach immediately so you can analyze all thread stacks and pthread_mutex_t.__data.__owner offline."
            />
          ),
          terms: ['/proc/pid/task/stack', 'bpftrace', 'gcore', '__data.__owner', 'ptrace'],
          notes: (
            <>
              <p>
                Notice why the other three choices fail under real production load: <strong>Option A</strong> is wrong
                because <code>ltrace</code> injects userspace <code>INT3</code> traps on every dynamic library call (even
                slower than <code>strace</code>); <strong>Option B</strong> destroys the deadlock evidence before you
                find which lock cycle caused it; and <strong>Option D</strong> forgets that <code>ptrace</code>/<code>gdb</code>{' '}
                pauses the <em>entire</em> thread group, instantly zeroing out the 6 healthy workers and triggering a{' '}
                <code>WatchdogSec</code> kill. Follow the three-step rulebook below on every live incident:
              </p>
              <Callout kind="production" title="Staff Systems Engineer Production Forensics Rulebook">
                <strong>1. Read-only first:</strong> <code>/proc/&lt;pid&gt;/status</code>, <code>fd/</code>,{' '}
                <code>maps</code>, <code>task/*/stack</code>.<br />
                <strong>2. Kernel-side observation second:</strong> <code>perf trace</code> / <code>bpftrace</code>{' '}
                (avoid unbounded <code>strace</code>/<code>ltrace</code> on hot paths).<br />
                <strong>3. Snapshot and release:</strong> <code>gcore</code> + immediate detach, then analyze{' '}
                <code>thread apply all bt</code> and <code>__data.__owner</code> safely offline.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
