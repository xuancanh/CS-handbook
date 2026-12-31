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
                  footnote="CRITICAL: Passing `-e trace=openat` to strace still incurs PTRACE_SYSCALL stops on EVERY read/write/futex syscall unless `--seccomp-bpf` (strace 5.3+) is active!"
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Surgical strace Flags When Needed
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>strace -ff -T -tt -s 256 -e trace=file,network -p PID</code>
                      <br />
                      <code>-ff</code> follows every thread/fork; <code>-T</code> prints per-syscall kernel duration;{' '}
                      <code>-tt</code> prints microsecond timestamps; <code>-s 256</code> avoids truncating paths. On
                      Linux 5.3+ with <code>strace --seccomp-bpf</code>, kernel skips ptrace stops for excluded syscalls!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      eBPF Safe Production Alternative
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>perf trace -p PID</code> or <code>bpftrace -e &apos;tracepoint:syscalls:sys_enter_openat /pid == 1234/ {'{'} printf(&quot;%s\\n&quot;, str(args-&gt;filename)); {'}'}&apos;</code>{' '}
                      attaches in-kernel without pausing the process via <code>SIGTRAP</code>, making it safe on live
                      latency-sensitive traffic.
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
                Why does <code>strace -e trace=openat</code> still slow down a tight <code>read()</code>/<code>futex()</code>{' '}
                loop? Because traditional <code>PTRACE_SYSCALL</code> wakes the tracer on <em>every</em> syscall entry and
                exit so <code>strace</code> can inspect the syscall number in <code>orig_rax</code> and decide whether to
                print it — 200,000 extra context switches per second! (Modern <code>strace</code> supports{' '}
                <code>--seccomp-bpf</code> when combined with <code>-e trace=...</code> to filter in-kernel before waking
                the tracer.)
              </p>
              <p>
                <code>ltrace</code> hooks dynamic library calls (such as <code>malloc</code>, <code>SSL_write</code>) by
                patching PLT entries with <code>INT3</code> breakpoints, making it invaluable for reversing or debugging
                userspace library wrappers in staging, but far too intrusive for hot production loops.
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
                Production /proc/&lt;pid&gt;/ Forensics Cheat Sheet
              </div>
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
                Notice a great trick with <code>/proc/&lt;pid&gt;/fdinfo/&lt;epfd&gt;</code>: when a service is hung inside{' '}
                <code>epoll_wait()</code>, reading the <code>fdinfo</code> of its epoll file descriptor lists every{' '}
                <code>tfd</code> (target FD), event mask (<code>events</code>), and user data cookie registered inside that
                epoll instance — letting you verify whether a socket was accidentally unregistered or missing{' '}
                <code>EPOLLIN</code> without touching the running binary!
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
          takeaway: 'Never hold a live production process paused in interactive gdb — run `gcore <pid>` (or `lldb -p <pid> -o "process save-core ..."`), detach immediately, and inspect `thread apply all bt` + mutex `__data.__owner` offline.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <CodeWalkthrough
                  title="Zero-Downtime Core Capture & Deadlock Owner Extraction in gdb"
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
                        'gcore attaches briefly, writes ELF PT_NOTE (registers/threads) + PT_LOAD memory segments to disk, and detaches immediately so health checks don’t time out.',
                    },
                    {
                      title: 'debuginfod & Full All-Thread Backtrace',
                      lines: [3, 4, 5],
                      tag: 'Symbols',
                      explanation:
                        'Even with stripped production binaries (using separate debuginfo or Build-ID), debuginfod resolves exact source lines and local variables.',
                    },
                    {
                      title: 'Read __data.__owner Directly From glibc Mutex',
                      lines: [6, 7, 8, 9, 10],
                      tag: 'Deadlock Root Cause',
                      explanation:
                        'In glibc NPTL, pthread_mutex_t.__data.__owner holds the exact kernel LWP/TID (gettid()) of the thread currently holding the lock — letting you jump straight to the culprit thread in `info threads`!',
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
                With <code>lldb</code> (macOS / LLVM toolchains), the equivalent commands are{' '}
                <code>lldb -p &lt;pid&gt;</code> followed by <code>bt all</code> (or{' '}
                <code>thread backtrace all</code>) and <code>process save-core /tmp/worker.core</code>. Note that{' '}
                <code>ptrace</code> attachment inside hardened containers requires <code>CAP_SYS_PTRACE</code> (and{' '}
                <code>kernel.yama.ptrace_scope &lt;= 1</code> on Ubuntu/Debian hosts, where scope <code>1</code> only
                permits attaching to direct descendants unless <code>CAP_SYS_PTRACE</code> is granted).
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
            <p>
              In Tab 1, toggle <code>NO_NEW_PRIVS</code> off and click any syscall to see why unprivileged kernels reject
              filter installation; then re-enable it and test <code>open(&quot;/etc/ssl/cert.pem&quot;, W)</code> vs{' '}
              <code>execve(&quot;/bin/sh&quot;)</code> to see how <code>seccomp-bpf</code> and <code>Landlock</code>{' '}
              cover complementary attack surfaces. In Tab 2, step through phases 1–5 of a socket-activated{' '}
              <code>Type=notify</code> service.
            </p>
          ),
        },
        {
          id: 'check-live-forensics',
          title: 'Retrieval Check: Production Incident Forensics',
          subtitle: 'Triage a live hung production daemon without melting latency or losing root-cause evidence.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A latency-critical C++ daemon (handling 80k req/s) suddenly stops responding on 2 of its 8 worker threads while the remaining 6 keep serving traffic. An engineer is about to attach `strace -ff -p <pid>` and leave an interactive `gdb -p <pid>` prompt open while investigating."
              prompt="What is the safest, highest-signal triage sequence instead?"
              options={[
                {
                  id: 'a',
                  label: 'Run `ltrace -f -p <pid>` first because PLT breakpoints have zero overhead compared to strace',
                  detail: 'ltrace avoids ptrace entirely',
                },
                {
                  id: 'b',
                  label: 'Send SIGKILL immediately so systemd restarts it without recording any state',
                  detail: 'Core dumps cannot capture hung mutexes',
                },
                {
                  id: 'c',
                  label: 'Inspect `/proc/<pid>/task/*/stack`, `/proc/<pid>/fd`, and `/proc/<pid>/status` first (zero pause); trace any suspect syscalls via `bpftrace`/`perf trace`; then run `gcore <pid>` + immediate detach to inspect `thread apply all bt` and mutex `__data.__owner` offline',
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
