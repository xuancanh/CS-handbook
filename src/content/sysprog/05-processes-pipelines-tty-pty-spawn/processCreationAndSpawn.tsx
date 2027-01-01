import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

const POSIX_SPAWN_CODE = `#define _GNU_SOURCE
#include <errno.h>
#include <fcntl.h>
#include <spawn.h>
#include <sys/wait.h>
#include <unistd.h>

extern char **environ;

int spawn_worker(const char *path, char *const argv[], int out_fd, pid_t pgid) {
    posix_spawn_file_actions_t fa;
    posix_spawnattr_t attr;

    posix_spawn_file_actions_init(&fa);
    posix_spawnattr_init(&attr);

    // 1. Redirect child stdout -> out_fd inside vfork/clone(CLONE_VM|CLONE_VFORK)
    posix_spawn_file_actions_adddup2(&fa, out_fd, STDOUT_FILENO);
    posix_spawn_file_actions_addclose(&fa, out_fd);

    // 2. Unblock all signals & place child into its own process group atomically
    sigset_t empty;
    sigemptyset(&empty);
    posix_spawnattr_setsigmask(&attr, &empty);
    posix_spawnattr_setpgroup(&attr, pgid);
    posix_spawnattr_setflags(&attr, POSIX_SPAWN_SETSIGMASK | POSIX_SPAWN_SETPGROUP);

    pid_t pid = 0;
    // 3. Returns 0 or positive errno directly (does NOT set global errno!)
    int rc = posix_spawnp(&pid, path, &fa, &attr, argv, environ);

    posix_spawn_file_actions_destroy(&fa);
    posix_spawnattr_destroy(&attr);
    return (rc == 0) ? (int)pid : -rc;
}`;

export const processCreationAndSpawnTopic: Topic = {
  id: 'process-creation-waitpid-spawn',
  number: '5.1',
  title: 'Safe fork/execve/waitpid, FD Hygiene & posix_spawn',
  summary:
    'Master zombie reaping with waitpid(WNOHANG) and pidfd_open, close FD-leak races with O_CLOEXEC/pipe2/dup3, and avoid huge-heap/GPU fork() stalls via posix_spawn.',
  status: 'ready',
  sections: [
    {
      id: 'fork-exec-waitpid-zombies',
      number: '5.1.1',
      title: 'Safe fork / execve / waitpid, Zombie Reaping & pidfd_open',
      depth: 'concept',
      summary:
        'Trace the exact fork -> execve -> _exit lifecycle, decode waitpid status words without leaking zombies, and compare SIGCHLD coalescing with pidfd_open.',
      prerequisites: ['Chapter 3 (File Descriptors, Open File Descriptions)'],
      terms: ['fork', 'execve', '_exit', 'waitpid', 'WNOHANG', 'WIFEXITED', 'zombie', 'SIGCHLD', 'pidfd_open'],
      slides: [
        {
          id: 'fork-exec-primer',
          title: 'Why Launching a Program Splits into fork(), execve() & waitpid()',
          subtitle: 'How does a shell launch a new program without destroying itself—and why do dead child processes stick around as zombies?',
          tag: 'Vocabulary Primer',
          takeaway: 'Unix separates process cloning (fork) from binary replacement (execve) so a parent can rewire FDs and process groups safely before the new program starts; dead children remain zombies until waitpid() collects their exit status.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Motivating Problem: Launching ls Without Replacing the Shell
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  If a shell simply called <code>execve(&quot;/bin/ls&quot;, ...)</code> directly, the shell itself would
                  be overwritten and vanish when <code>ls</code> finished. Instead, the shell clones itself with{' '}
                  <code>fork()</code>, rewires standard input/output in the child, replaces only the child&apos;s
                  address space with <code>execve()</code>, and later reaps the dead child&apos;s exit code with{' '}
                  <code>waitpid()</code>.
                </p>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Creation &amp; Replacement Primitives
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span><code>task_struct</code> (PCB)</span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Kernel process control block holding PID, memory map, open FD table, signals, and exit status
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>fork()</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Copy-on-Write (CoW) clone; returns child PID in parent and 0 in the new child
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>execve()</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        In-place ELF binary replacement of the caller&apos;s memory; never returns on success
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>_exit()</code> vs <code>exit()</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        <code>_exit()</code> exits the kernel task immediately; <code>exit()</code> flushes{' '}
                        <code>FILE*</code> buffers &amp; runs <code>atexit()</code> hooks first
                      </span>
                    </div>
                  </div>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Termination &amp; Reaping Primitives
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span>Zombie (<code>TASK_ZOMBIE</code>)</span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Exited child whose RAM &amp; FDs are freed, but whose <code>task_struct</code> slot keeps its
                        PID and exit status until reaped
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>waitpid()</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Reads a child&apos;s packed status word and releases its zombie slot in the kernel table
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>SIGCHLD</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Asynchronous 1-bit pending signal sent to the parent when any child exits or stops
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>pidfd_open()</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Creates an <code>epoll</code>-waitable FD pinned to one child instance (no PID-reuse races)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['task_struct', 'fork', 'execve', '_exit', 'exit', 'TASK_ZOMBIE', 'waitpid', 'SIGCHLD', 'pidfd_open'],
          notes: (
            <>
              <p>
                Every process in Linux is represented inside the kernel by a <code>struct task_struct</code> (often
                called the Process Control Block, or PCB). Rather than having one monolithic syscall like Windows{' '}
                <code>CreateProcess()</code> that takes a dozen flags for redirection, working directory, and environment,
                Unix splits process launch into two steps: <code>fork()</code> creates a duplicate child, and{' '}
                <code>execve()</code> overlays that child&apos;s virtual memory with a new executable.
              </p>
              <p>
                That short window <em>between</em> <code>fork()</code> and <code>execve()</code> is where a shell runs{' '}
                <code>dup2()</code>/<code>dup3()</code> to wire pipes or redirect <code>stdout</code> to a file without
                disturbing the parent shell&apos;s own descriptors. Later, when the child finishes, the kernel cannot
                immediately erase its PID and exit code—otherwise a parent that calls <code>waitpid()</code> a
                millisecond later would see &quot;no such child&quot;. Instead, the kernel frees the child&apos;s memory
                and open files, leaves a tiny <code>TASK_ZOMBIE</code> record behind, notifies the parent via{' '}
                <code>SIGCHLD</code> (or a <code>pidfd</code>), and deletes the zombie only once reaped.
              </p>
            </>
          ),
        },
        {
          id: 'fork-exec-exit-sequence',
          title: 'The fork() → execve() → _exit() Lifecycle & stdio Double-Flush Trap',
          subtitle: 'Why a failed execve() in a forked child MUST call _exit(127) and never exit(127).',
          tag: 'Process Lifecycle',
          takeaway: 'fork() duplicates the caller’s open FDs and buffered FILE* streams; if execve() fails, calling exit() flushes the parent’s buffered stdout a second time and runs parent atexit() hooks!',
          visual: (
            <SequenceDiagram
              title="Safe Process Launch & Reaping Sequence"
              actors={[
                { id: 'parent', label: 'Parent Process', sublabel: 'PID 1000' },
                { id: 'kernel', label: 'Linux Kernel', sublabel: 'Ring 0' },
                { id: 'child', label: 'Child Process', sublabel: 'PID 1001' },
              ]}
              steps={[
                {
                  from: 'parent',
                  to: 'kernel',
                  label: 'fflush(NULL); fork()',
                  detail: 'Flush stdio buffers before fork() so buffered bytes are not duplicated into child user RAM.',
                  cost: '~30 us+',
                },
                {
                  from: 'kernel',
                  to: 'child',
                  label: 'Create task + CoW PTEs (returns 0)',
                  detail: 'Child inherits CoW address space, signal mask, and all open FDs without FD_CLOEXEC.',
                },
                {
                  from: 'child',
                  to: 'kernel',
                  label: 'execve(path, argv, envp)',
                  detail: 'Replaces address space with new ELF image; closes all FD_CLOEXEC descriptors automatically. Never returns on success!',
                },
                {
                  from: 'child',
                  to: 'kernel',
                  label: 'exit_group(rc) -> State TASK_ZOMBIE',
                  detail: 'On execve() failure, call _exit(127) immediately (NOT exit()!). Kernel retains PID + exit status in zombie slot.',
                  kind: 'fault',
                },
                {
                  from: 'kernel',
                  to: 'parent',
                  label: 'SIGCHLD + pidfd becomes readable',
                  detail: 'Parent wakes via waitpid() loop or epoll on pidfd, freeing the kernel zombie task_struct.',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['fork', 'execve', '_exit', 'fflush', 'zombie'],
          notes: (
            <>
              <p>
                Walk through the sequence diagram from top to bottom. In Step 1, the parent calls{' '}
                <code>fflush(NULL)</code> before <code>fork()</code>: any bytes sitting inside user-space{' '}
                <code>FILE *</code> buffers (such as <code>stdout</code> when redirected to a log file) live in normal
                heap memory, so <code>fork()</code> copies them into the child. Flushing first empties those buffers.
              </p>
              <p>
                In Step 2, the kernel clones the parent&apos;s page tables as Copy-on-Write (CoW) and returns{' '}
                <code>0</code> in the new child (PID 1001) while returning <code>1001</code> in the parent. In Step 3,
                the child invokes <code>execve()</code>, which discards the cloned user-space memory, loads the new ELF
                binary, and automatically closes any file descriptor marked <code>FD_CLOEXEC</code>.
              </p>
              <p>
                Step 4 shows the critical failure path: if <code>execve()</code> returns <code>-1</code> (for example,{' '}
                <code>ENOENT</code> because the binary path was wrong), beginners often write <code>exit(127)</code>.
                Because <code>exit()</code> is a libc function, it flushes every inherited <code>FILE *</code> buffer a
                second time—printing duplicate output lines—and executes the parent&apos;s <code>atexit()</code>{' '}
                destructors (potentially deleting parent temp files). Always call the raw syscall wrapper{' '}
                <code>_exit(127)</code>! Whether the new program later finishes normally or fails in <code>execve()</code>,
                the child transitions to <code>TASK_ZOMBIE</code>, and Step 5 wakes the parent via <code>SIGCHLD</code> or
                a readable <code>pidfd</code> so <code>waitpid()</code> can reap the zombie slot.
              </p>
              <Callout kind="invariant" title="Always Flush Before fork() and Use _exit() on Child Failure">
                Never call C-library <code>exit()</code> in a forked child before <code>execve()</code> succeeds: use{' '}
                <code>fflush(NULL)</code> in the parent before <code>fork()</code>, and call <code>_exit(127)</code>{' '}
                immediately if <code>execve()</code> fails.
              </Callout>
            </>
          ),
        },
        {
          id: 'waitpid-status-decoding',
          title: 'Worked Example: Decoding Raw waitpid() Status Integers',
          subtitle: 'Why status is a bit-packed 16-bit field—never compare raw status == 2!',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'waitpid(pid, &status, 0) packs exit code, core-dump flag, and signal number into separate bit ranges; always test WIFEXITED(status) or WIFSIGNALED(status) before shifting or masking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BitField
                title="Linux waitpid() Packed Status Word (Lower 16 Bits)"
                wordWidthLabel="bits 15:0 of int status"
                segments={[
                  {
                    id: 'upper',
                    bits: '15:8',
                    name: 'Exit Code / Stop Signal',
                    value: '(status >> 8) & 0xff',
                    widthWeight: 2.2,
                    tone: 'accent',
                    description:
                      'Holds WEXITSTATUS(status) when bits 6:0 == 0, or WSTOPSIG(status) when bits 6:0 == 0x7f.',
                    hardwareEffect: 'Populated by kernel exit_group(code) or ptrace/job-control stop.',
                  },
                  {
                    id: 'core',
                    bits: '7',
                    name: 'Core Flag',
                    value: '(status >> 7) & 1',
                    widthWeight: 0.9,
                    tone: 'warn',
                    description:
                      'WCOREDUMP(status): set to 1 (0x80) if a terminating signal generated a core dump file.',
                  },
                  {
                    id: 'low7',
                    bits: '6:0',
                    name: 'Term Signal / Tag',
                    value: 'status & 0x7f',
                    widthWeight: 2.0,
                    tone: 'danger',
                    description:
                      '0x00 means normal exit (WIFEXITED). 0x7f means stopped (WIFSTOPPED). Values 1..126 mean killed by signal WTERMSIG(status) (WIFSIGNALED).',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Example A: status = 0x0200 (Normal Exit)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div className="kv-row">
                        <span>Binary (16-bit):</span>
                        <code className="mono">0000 0010 0000 0000</code>
                      </div>
                      <div className="kv-row">
                        <span>Low 7 bits (<code>status &amp; 0x7f</code>):</span>
                        <code className="mono">0x00 → WIFEXITED = true</code>
                      </div>
                      <div className="kv-row">
                        <span>Upper byte (<code>0x0200 &gt;&gt; 8</code>):</span>
                        <strong className="mono" style={{ color: 'var(--accent)' }}>
                          WEXITSTATUS = 2
                        </strong>
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Example B: status = 0x0009 (Killed by Signal)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div className="kv-row">
                        <span>Binary (16-bit):</span>
                        <code className="mono">0000 0000 0000 1001</code>
                      </div>
                      <div className="kv-row">
                        <span>Low 7 bits (<code>status &amp; 0x7f</code>):</span>
                        <code className="mono">9 (≠ 0, ≠ 0x7f) → WIFSIGNALED = true</code>
                      </div>
                      <div className="kv-row">
                        <span>Signal &amp; core bit (<code>0x0009 &amp; 0x80</code>):</span>
                        <strong className="mono" style={{ color: 'var(--danger)' }}>
                          WTERMSIG = 9 (SIGKILL), core = 0
                        </strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['WIFEXITED', 'WEXITSTATUS', 'WIFSIGNALED', 'WTERMSIG', 'WCOREDUMP', 'WIFSTOPPED'],
          notes: (
            <>
              <p>
                A frequent mistake is treating the integer written by <code>waitpid(pid, &amp;status, 0)</code> as the
                child&apos;s exit code directly. Look at the bitfield bar at the top: Linux packs three separate pieces
                of information into the lower 16 bits of <code>status</code>.
              </p>
              <p>
                Trace <strong>Example A</strong> (<code>status = 0x0200</code>, which is decimal <code>512</code>): the
                low 7 bits (<code>0x0200 &amp; 0x7f</code>) equal <code>0</code>, so <code>WIFEXITED(status)</code> is
                true. Shifting right by 8 bits gives <code>WEXITSTATUS(0x0200) = 0x0200 &gt;&gt; 8 = 2</code>—meaning the
                child called <code>exit(2)</code> or returned <code>2</code> from <code>main()</code>.
              </p>
              <p>
                Now trace <strong>Example B</strong> (<code>status = 0x0009</code>): the low 7 bits equal <code>9</code>{' '}
                (neither <code>0</code> nor <code>0x7f</code>), so <code>WIFSIGNALED(status)</code> is true and{' '}
                <code>WTERMSIG(0x0009) = 9</code> (<code>SIGKILL</code>). Bit 7 is <code>0</code>, so no core dump was
                written; by contrast, a segfault with a core dump would set bit 7 (<code>0x80 | 11 = 0x008b</code>).
              </p>
              <Callout kind="invariant" title="Never Read WEXITSTATUS Without Checking WIFEXITED First">
                On <code>status = 0x0009</code>, <code>(status &gt;&gt; 8)</code> is <code>0</code>! If you skip{' '}
                <code>WIFEXITED(status)</code> and call <code>WEXITSTATUS(status)</code> on a signal-killed child, your
                supervisor will falsely report exit code 0 (success) when the worker actually crashed.
              </Callout>
            </>
          ),
        },
        {
          id: 'waitpid-reaping-sigchld-vs-pidfd',
          title: 'Reaping Zombies: SIGCHLD + WNOHANG Loop vs. pidfd_open()',
          subtitle: 'Standard SIGCHLD coalesces if two children exit together—leaving permanent Z-state zombies if you only wait once.',
          tag: 'Reaping Hygiene',
          fragments: 2,
          takeaway: 'In SIGCHLD handlers, always loop while (waitpid(-1, &st, WNOHANG) > 0); or skip SIGCHLD races altogether with pidfd_open() + waitid(P_PIDFD).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    1. Broken Single waitpid()
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Two children exit 2 μs apart. Because <code>SIGCHLD</code> is a 1-bit pending flag, the parent
                    receives <strong>one</strong> <code>SIGCHLD</code> invocation. Calling <code>waitpid()</code> once
                    reaps Child A and leaves Child B stuck in <code>Z</code> (zombie) state until the parent exits!
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    2. Safe SIGCHLD Reap Loop
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Save <code>errno</code>, then loop <code>while (waitpid(-1, &amp;st, WNOHANG) &gt; 0)</code> until
                    it returns <code>0</code> or <code>-1 (ECHILD)</code>. If you do not care about exit codes at all,
                    set <code>SA_NOCLDWAIT</code> (or <code>SIG_IGN</code> on Linux) so the kernel auto-reaps.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    3. Race-Free pidfd_open()
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <code>int pfd = pidfd_open(pid, 0);</code> (or atomic <code>clone3(CLONE_PIDFD)</code>) creates an{' '}
                    <code>epoll</code>-waitable FD pinned to that exact process instance—zero PID-reuse TOCTOU and clean{' '}
                    <code>waitid(P_PIDFD, pfd, &amp;si, WEXITED)</code> reaping inside your event loop.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['waitpid', 'WNOHANG', 'SIGCHLD', 'SA_NOCLDWAIT', 'pidfd_open', 'waitid', 'P_PIDFD'],
          notes: (
            <>
              <p>
                Compare the three strategies from left to right. In Card 1, standard POSIX signals like{' '}
                <code>SIGCHLD</code> are not queued: the kernel records only a single pending bit per signal number. If
                two workers crash while <code>SIGCHLD</code> is already pending or masked, your handler runs once—and a
                single <code>waitpid()</code> leaves the second worker as a permanent zombie consuming a PID slot.
              </p>
              <p>
                Card 2 fixes signal coalescing by draining every finished child in a non-blocking{' '}
                <code>WNOHANG</code> loop (saving and restoring <code>errno</code> so interrupted syscalls in the main
                thread do not see a corrupted <code>ECHILD</code>). However, <code>waitpid(-1, ...)</code> in a global{' '}
                <code>SIGCHLD</code> handler still has a subtle modularity hazard: it can accidentally reap a child
                spawned by a third-party library (like Python <code>subprocess</code> or a C++ helper) before that
                library checks its own child.
              </p>
              <p>
                Card 3 solves both problems cleanly on Linux 5.3+: <code>pidfd_open(pid, 0)</code> (or atomic{' '}
                <code>clone3(CLONE_PIDFD)</code>) binds a file descriptor directly to that kernel{' '}
                <code>task_struct</code> instance. Your event loop waits on the <code>pidfd</code> in{' '}
                <code>epoll</code>/<code>poll</code> alongside sockets, and calls{' '}
                <code>waitid(P_PIDFD, pfd, &amp;si, WEXITED)</code> to reap only its own child without ever touching
                global <code>SIGCHLD</code> handlers or risking PID-reuse races.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fd-cloexec-and-posix-spawn',
      number: '5.1.2',
      title: 'O_CLOEXEC / pipe2 / dup3 & Why fork() Fails on Huge Heaps (posix_spawn)',
      depth: 'mechanism',
      summary:
        'Eliminate multithreaded FD leaks with atomic O_CLOEXEC APIs, derive why fork() hits ENOMEM/stalls on multi-GB or GPU processes, and implement posix_spawn.',
      terms: ['O_CLOEXEC', 'pipe2', 'dup3', 'EAGAIN', 'ENOMEM', 'posix_spawn', 'CLONE_VFORK', 'CLONE_VM'],
      slides: [
        {
          id: 'cloexec-pipe2-dup3',
          title: 'Stopping FD Leaks & Pipe Hangs: O_CLOEXEC, pipe2 & dup3',
          subtitle: 'Calling fcntl(FD_CLOEXEC) after open() or pipe() has a fatal multithreaded race window.',
          tag: 'FD Hygiene',
          fragments: 1,
          takeaway: 'Always create FDs with O_CLOEXEC atomically (open, pipe2, dup3, socket SOCK_CLOEXEC, accept4) so concurrent threads calling execve() never leak pipes or locks to children.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    The 2-Step TOCTOU Leak Race
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>Thread A calls <code>pipe(fds)</code> — kernel creates FDs 5 &amp; 6 with <code>FD_CLOEXEC = 0</code>.</li>
                    <li>
                      <strong>Preemption window!</strong> Before Thread A runs <code>fcntl(fds[1], F_SETFD, FD_CLOEXEC)</code>,
                      Thread B calls <code>fork() + execve(&quot;sleep 3600&quot;)</code>.
                    </li>
                    <li>
                      <code>sleep</code> inherits <code>fds[1]</code> (pipe write end)! Even when Thread A closes{' '}
                      <code>fds[1]</code>, the pipe reader hangs for an hour waiting for <code>EOF</code>!
                    </li>
                  </ol>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Atomic Close-on-Exec Syscalls
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <code>open(path, O_RDONLY | O_CLOEXEC)</code>
                    </li>
                    <li>
                      <code>pipe2(fds, O_CLOEXEC | O_NONBLOCK)</code>
                    </li>
                    <li>
                      <code>dup3(oldfd, newfd, O_CLOEXEC)</code> (also returns <code>EINVAL</code> if{' '}
                      <code>oldfd == newfd</code>, unlike <code>dup2</code>!)
                    </li>
                    <li>
                      <code>socket(..., SOCK_STREAM | SOCK_CLOEXEC)</code> &amp; <code>accept4(..., SOCK_CLOEXEC)</code>
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['O_CLOEXEC', 'FD_CLOEXEC', 'pipe2', 'dup3', 'accept4', 'TOCTOU'],
          notes: (
            <>
              <p>
                Walk through the red card on the left: in a multithreaded server, file descriptors are shared across all
                threads of the process. If Thread A creates a descriptor with legacy <code>pipe()</code> or{' '}
                <code>open()</code> and plans to mark it close-on-exec one line later with <code>fcntl()</code>, the
                OS scheduler can preempt Thread A right between those two syscalls. If Thread B happens to{' '}
                <code>fork()</code> and <code>execve()</code> a long-lived helper during that microsecond window, the
                child permanently inherits a copy of Thread A&apos;s descriptor.
              </p>
              <p>
                Leaked FDs across <code>execve()</code> cause notorious production outages: they keep listening TCP
                sockets bound (blocking server restarts with <code>EADDRINUSE</code>), hold advisory{' '}
                <code>flock()</code> locks past process death, and prevent pipe readers from ever seeing{' '}
                <code>EOF</code>. The green card on the right lists the modern atomic replacements (<code>open</code>{' '}
                with <code>O_CLOEXEC</code>, <code>pipe2</code>, <code>dup3</code>, <code>accept4</code>) where the
                kernel sets <code>FD_CLOEXEC = 1</code> before returning the integer FD to user space. Note one deliberate
                twist when wiring child standard streams: calling <code>dup2(fd, STDOUT_FILENO)</code> or{' '}
                <code>dup3(fd, STDOUT_FILENO, 0)</code> clears <code>FD_CLOEXEC</code> on FD 1 so the exec&apos;d binary
                actually keeps its redirected <code>stdout</code>!
              </p>
            </>
          ),
        },
        {
          id: 'fork-stalls-huge-heap-gpu',
          title: 'Why fork() Stalls or Fails (ENOMEM / EAGAIN) on Huge-Heap & GPU Processes',
          subtitle: 'Even with Copy-on-Write, fork() must duplicate every Page Table Entry and account for worst-case commit.',
          tag: 'Scaling Cliff',
          takeaway: 'On a 128 GiB JVM/ML process, fork() copies ~256 MiB of page tables (stalling tens of ms), can fail with ENOMEM under strict overcommit, and breaks CUDA/GPU contexts—posix_spawn() fixes all three.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Why fork() Breaks on 128 GiB & GPU Processes vs. posix_spawn()"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Page-Table Copy Cost of fork() on RSS = 128 GiB',
                    tex: 'N_{\\text{PTE}} = \\frac{\\text{RSS}}{4\\text{ KiB}} = \\frac{128\\text{ GiB}}{4\\text{ KiB}} = 3.35 \\times 10^7 \\text{ PTEs} \\implies \\text{PTE memory} = 256\\text{ MiB}',
                    note: 'Variables: RSS = Resident Set Size (mapped 4 KiB RAM pages = 128 GiB); N_PTE = number of 8-byte Page Table Entries needed to map those pages (33.5 million x 8 B = 256 MiB). Even though Copy-on-Write avoids copying data pages, fork() MUST allocate and write-protect all 33.5 million PTEs inside mmap_lock—freezing the calling process for 20–100 ms and dirtying parent L3 caches!',
                  },
                  {
                    label: '2. Overcommit ENOMEM & RLIMIT_NPROC EAGAIN Cliffs',
                    tex: '\\text{Commit}_{\\text{after fork}} = \\text{Commit}_{\\text{parent}} + \\text{Writable}_{\\text{private}} > \\text{RAM} + \\text{Swap} \\implies \\text{ENOMEM}',
                    note: 'Variables: Commit = kernel-accounted virtual memory reservation; Writable_private = parent private writable anonymous mappings (heap/stacks); RAM + Swap = total physical backing limit; RLIMIT_NPROC = per-UID process/thread quota. Under vm.overcommit_memory=2 (or tight cgroup memory.max), a 60 GiB process on a 64 GiB host CANNOT fork() just to run /bin/ls—it fails with ENOMEM! Hitting RLIMIT_NPROC returns EAGAIN.',
                  },
                  {
                    label: '3. posix_spawn() via clone(CLONE_VM | CLONE_VFORK)',
                    tex: '\\text{PTE copy} = 0\\text{ bytes}, \\quad \\text{Overcommit added} \\approx 32\\text{ KiB stack} \\implies \\sim 50\\text{--}150\\,\\mu\\text{s}',
                    note: 'Variables: CLONE_VM = child temporarily borrows the parent page tables (zero PTE copies); CLONE_VFORK = kernel pauses the calling thread until the child calls execve() or _exit(). glibc posix_spawn() allocates only a tiny 32 KiB helper stack, adding near-zero Commit and avoiding GPU/CUDA page-table faults.',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', marginBottom: '0.25rem' }}>
                  Variable Key
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <code>RSS</code>: resident physical RAM pages · <code>N_PTE</code>: 8-byte Page Table Entries (1 per 4 KiB page) ·{' '}
                  <code>Commit</code>: worst-case private writable memory promised by kernel · <code>mmap_lock</code>: per-process VM lock held during PTE duplication ·{' '}
                  <code>RLIMIT_NPROC</code>: max processes/threads per UID.
                </div>
              </div>
            </div>
          ),
          terms: ['ENOMEM', 'EAGAIN', 'overcommit', 'mmap_lock', 'CLONE_VM', 'CLONE_VFORK', 'posix_spawn'],
          notes: (
            <>
              <p>
                Step through each line of the derivation using the reveal controls. Many engineers assume{' '}
                <code>fork()</code> is &quot;free&quot; because Copy-on-Write avoids copying user data pages. In reality,
                Step 1 shows that a 128 GiB Resident Set Size (<code>RSS</code>) still requires 33.5 million 8-byte
                Page Table Entries (<code>N_PTE</code>)—meaning the kernel must allocate and mark read-only{' '}
                <strong>256 MiB of new page tables</strong> while holding the process&apos;s <code>mmap_lock</code>,
                stalling concurrent threads for tens of milliseconds.
              </p>
              <p>
                Step 2 shows why huge processes hit hard errors even when plenty of free RAM appears available: under
                strict overcommit (<code>vm.overcommit_memory=2</code>), the kernel charges worst-case{' '}
                <code>Commit</code> assuming both parent and child might dirty all private writable pages before{' '}
                <code>execve()</code>, returning <code>ENOMEM</code>. (Similarly, hitting the per-user{' '}
                <code>RLIMIT_NPROC</code> cap fails with <code>EAGAIN</code>.)
              </p>
              <p>
                Step 3 explains how <code>posix_spawn()</code> bypasses all three cliffs: it calls{' '}
                <code>clone(CLONE_VM | CLONE_VFORK)</code> with a tiny 32 KiB helper stack, borrowing the parent&apos;s
                page tables with zero PTE copies until <code>execve()</code> installs the fresh binary&apos;s address
                space. On GPU/CUDA/RDMA workloads, calling <code>fork()</code> is doubly fatal: NVIDIA CUDA driver
                contexts and RDMA pinned memory regions (<code>MADV_DONTFORK</code>) silently break or trigger driver
                faults if touched before <code>execve()</code>, whereas <code>posix_spawn()</code> stays completely safe.
              </p>
              <Callout kind="production" title="Real-World Failure: JVM / Redis / PyTorch fork() Failures">
                Java&apos;s <code>ProcessBuilder</code> on Linux switched its default launch mechanism from{' '}
                <code>fork</code> to <code>posix_spawn</code> (<code>vfork</code> helper) precisely because multi-GB
                JVM heaps suffered 50 ms stop-the-world <code>fork()</code> latency spikes and spurious{' '}
                <code>ENOMEM</code> errors when spawning tiny shell commands.
              </Callout>
            </>
          ),
        },
        {
          id: 'posix-spawn-walkthrough',
          title: 'Implementing Safe Spawning with posix_spawn()',
          subtitle: 'Configure FD redirection, signal masks, and process groups declaratively without running user code in a poisoned child.',
          tag: 'C ABI Pattern',
          visual: (
            <CodeWalkthrough
              title="Declarative Child Setup via posix_spawn_file_actions & posix_spawnattr"
              filename="safe_spawn.c"
              language="c"
              code={POSIX_SPAWN_CODE}
              steps={[
                {
                  title: 'Initialize file actions & spawn attributes',
                  lines: [14, 15],
                  tag: 'Setup',
                  explanation:
                    'posix_spawn_file_actions_t records an ordered script of dup2/open/close actions executed safely inside the kernel/glibc trampoline before execve().',
                },
                {
                  title: 'Wire stdout and close redundant descriptor',
                  lines: [18, 19],
                  tag: 'FD Wiring',
                  explanation:
                    'adddup2(out_fd, STDOUT_FILENO) redirects stdout to out_fd (clearing CLOEXEC on fd 1), and addclose(out_fd) drops the original FD in the child.',
                },
                {
                  title: 'Reset signal mask & assign PGID atomically',
                  lines: [22, 23, 24, 25, 26],
                  tag: 'Job Control',
                  explanation:
                    'POSIX_SPAWN_SETSIGMASK unblocks signals masked by the parent event loop; POSIX_SPAWN_SETPGROUP assigns the child to pgid cleanly before execve().',
                },
                {
                  title: 'Invoke posix_spawnp() and check return value directly',
                  lines: [30],
                  tag: 'Error ABI',
                  explanation:
                    'CRITICAL ABI GOTCHA: Unlike fork(), posix_spawn() returns 0 on success or a positive errno code directly—never read global errno after posix_spawn()!',
                },
              ]}
            />
          ),
          terms: ['posix_spawn', 'posix_spawnp', 'posix_spawn_file_actions_t', 'posix_spawnattr_t', 'POSIX_SPAWN_SETSIGMASK'],
          notes: (
            <>
              <p>
                Walk through <code>safe_spawn.c</code> step by step. Because <code>posix_spawn()</code> runs the child
                setup inside a restricted glibc/kernel trampoline sharing <code>CLONE_VM</code>, you never execute
                arbitrary application C code in the half-cloned child—eliminating async-signal-safety bugs such as
                calling <code>malloc()</code> after <code>fork()</code> in a multithreaded process.
              </p>
              <p>
                In Steps 1 and 2, you build a declarative script of file-descriptor operations (<code>adddup2</code>,{' '}
                <code>addclose</code>) and process attributes (<code>setsigmask</code>, <code>setpgroup</code>) so the
                child launches with clean signals and the right process group. In Step 4, watch out for the C ABI trap:
                unlike most POSIX syscalls that return <code>-1</code> and write <code>errno</code>,{' '}
                <code>posix_spawnp()</code> returns <code>0</code> on success or the positive <code>errno</code> value
                directly. If you also need to <code>chdir()</code> before <code>execve()</code>, glibc 2.29+ and
                POSIX.1-2024 provide <code>posix_spawn_file_actions_addchdir_np()</code> / <code>addchdir()</code>.
              </p>
            </>
          ),
        },
        {
          id: 'check-fork-spawn-cloexec',
          title: 'Retrieval Check: Huge-Heap Spawn Failure & Leaked Pipe FDs',
          subtitle: 'Diagnose why a 48 GiB Python/CUDA inference server gets ENOMEM on subprocess calls and hangs on pipe EOF.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 48 GiB PyTorch inference process running on a 64 GiB host (vm.overcommit_memory=2) launches a 10 KB status script via fork() + execve(). Half the time fork() fails with ENOMEM. When it succeeds, a sibling thread that just called pipe() sees its reader hang forever even after the thread closes the write end."
              prompt="Which diagnosis and fix solves BOTH issues?"
              options={[
                {
                  id: 'a',
                  label: 'Increase RLIMIT_NOFILE and call exit(0) instead of _exit(0) in the child',
                  detail: 'Higher FD limits prevent pipe hangs',
                },
                {
                  id: 'b',
                  label: 'Switch from execve() to system() and remove O_NONBLOCK from all pipes',
                  detail: 'system() does not copy page tables',
                },
                {
                  id: 'c',
                  label: 'Use MAP_PRIVATE on stdout so fork() skips copying pipes; disable WNOHANG',
                  detail: 'MAP_PRIVATE prevents FD inheritance',
                },
                {
                  id: 'd',
                  label: 'Replace fork() with posix_spawn() (CLONE_VM|CLONE_VFORK skips 48 GiB PTE commit/copy & CUDA faults) and replace pipe() with pipe2(..., O_CLOEXEC) so concurrent execve() cannot inherit the write end',
                  detail: 'Atomic O_CLOEXEC closes the TOCTOU pipe-leak race; posix_spawn avoids virtual-commit ENOMEM',
                },
              ]}
              correctId="d"
              explanation="Under strict overcommit (vm.overcommit_memory=2), fork() checks whether RAM+Swap can cover duplicating the 48 GiB process's private writable commit, failing with ENOMEM—and also corrupts CUDA state. posix_spawn() uses clone(CLONE_VM|CLONE_VFORK) with negligible commit until execve(). Meanwhile, plain pipe() leaves FD_CLOEXEC=0 until a later fcntl(), creating a TOCTOU race where the spawned child inherits the pipe write end and blocks EOF forever; pipe2(fds, O_CLOEXEC) eliminates that race atomically."
            />
          ),
          terms: ['overcommit_memory', 'ENOMEM', 'posix_spawn', 'pipe2', 'O_CLOEXEC'],
          notes: (
            <p>
              Take a moment to verify both halves of the scenario before picking your answer. In Python 3.8+,{' '}
              <code>subprocess.Popen</code> defaults to <code>posix_spawn()</code> on Linux precisely to avoid this
              48 GiB commit cliff—<em>unless</em> you pass a <code>preexec_fn</code> callback, which forces Python back
              onto unsafe <code>fork()</code>! Always avoid <code>preexec_fn</code> in multithreaded or GPU services,
              and pair it with atomic <code>pipe2(..., O_CLOEXEC)</code> so sibling threads cannot leak pipe write ends.
            </p>
          ),
        },
      ],
    },
  ],
};
