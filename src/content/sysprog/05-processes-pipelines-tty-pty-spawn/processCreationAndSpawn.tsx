import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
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
      prerequisites: ['Chapter 3 (FDs, Open File Descriptions)', 'OS Chapter 2 (PCB & Process Lifecycle)'],
      terms: ['fork', 'execve', '_exit', 'waitpid', 'WNOHANG', 'WIFEXITED', 'zombie', 'SIGCHLD', 'pidfd_open'],
      slides: [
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
                Beginners frequently write <code>if (execvp(...) &lt; 0) exit(1);</code> inside a forked child.
                Because <code>exit()</code> is a C library function, it flushes every buffered <code>FILE *</code>{' '}
                (<code>stdout</code>, log files) that the parent hadn&apos;t flushed yet—causing duplicated log lines—and
                runs <code>atexit()</code> destructors (potentially deleting parent temp files or closing shared locks).
                Always call the raw syscall wrapper <code>_exit(127)</code> in a forked child!
              </p>
              <Callout kind="invariant" title="Never Trust Raw waitpid Status Integers">
                A process exit code is <strong>not</strong> equal to the raw <code>int status</code> populated by{' '}
                <code>waitpid(pid, &amp;status, 0)</code>! Always check <code>WIFEXITED(status)</code> before reading{' '}
                <code>WEXITSTATUS(status)</code> (bits 15:8), and <code>WIFSIGNALED(status)</code> before reading{' '}
                <code>WTERMSIG(status)</code> (bits 6:0).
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
                  <div className="panel-box-title">1. Broken Single waitpid()</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Two children exit 2 μs apart. Because <code>SIGCHLD</code> is a 1-bit pending flag, the parent
                    receives <strong>one</strong> <code>SIGCHLD</code> invocation. Calling <code>waitpid()</code> once
                    reaps Child A and leaves Child B stuck in <code>Z</code> (zombie) state until parent exits!
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title">2. Safe SIGCHLD Reap Loop</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Save <code>errno</code>, then loop <code>while (waitpid(-1, &amp;st, WNOHANG) &gt; 0)</code> until
                    it returns <code>0</code> or <code>-1 (ECHILD)</code>. If you do not care about exit codes at all,
                    set <code>SA_NOCLDWAIT</code> (or <code>SIG_IGN</code> on Linux) so the kernel auto-reaps.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">3. Race-Free pidfd_open()</div>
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
            <p>
              Note that <code>waitpid(-1, &amp;st, WNOHANG)</code> in a global <code>SIGCHLD</code> handler can
              accidentally steal the exit status of a child spawned by a third-party library (e.g., Python{' '}
              <code>subprocess</code> or C++ helper). Using <code>pidfd_open()</code> (Linux 5.3+) or{' '}
              <code>clone3(CLONE_PIDFD)</code> lets each subsystem watch and reap only its own child descriptor!
            </p>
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
                  <div className="panel-box-title">The 2-Step TOCTOU Leak Race</div>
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
                  <div className="panel-box-title">Atomic Close-on-Exec Syscalls</div>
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
            <p>
              Leaked FDs across <code>execve()</code> are notorious in production: they keep sockets bound (blocking
              restarts with <code>EADDRINUSE</code>), hold advisory <code>flock()</code> locks, and prevent pipe{' '}
              <code>EOF</code>. Note the intentional subtlety of <code>dup2(fd, STDOUT_FILENO)</code> right before{' '}
              <code>execve()</code>: <code>dup2()</code> clears <code>FD_CLOEXEC</code> on the target descriptor so the
              exec&apos;d binary actually inherits <code>stdin/stdout/stderr</code>!
            </p>
          ),
        },
        {
          id: 'fork-stalls-huge-heap-gpu',
          title: 'Why fork() Stalls or Fails (ENOMEM / EAGAIN) on Huge-Heap & GPU Processes',
          subtitle: 'Even with Copy-on-Write, fork() must duplicate every Page Table Entry and account for worst-case commit.',
          tag: 'Scaling Cliff',
          takeaway: 'On a 128 GiB JVM/ML process, fork() copies ~256 MiB of page tables (stalling tens of ms), can fail with ENOMEM under strict overcommit, and breaks CUDA/GPU contexts—posix_spawn() fixes all three.',
          visual: (
            <Derivation
              title="Why fork() Breaks on 128 GiB & GPU Processes vs. posix_spawn()"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Page-Table Copy Cost of fork() on RSS = 128 GiB',
                  tex: 'N_{\\text{PTE}} = \\frac{128\\text{ GiB}}{4\\text{ KiB}} = 3.35 \\times 10^7 \\text{ PTEs} \\implies \\text{PTE memory} = 256\\text{ MiB}',
                  note: 'Even though CoW avoids copying data pages, fork() MUST allocate and write-protect 33.5 million PTEs inside mmap_lock—freezing the calling process for 20–100 ms and dirtying parent L3 caches!',
                },
                {
                  label: '2. Overcommit ENOMEM & RLIMIT_NPROC EAGAIN Cliffs',
                  tex: '\\text{Commit}_{\\text{after fork}} = \\text{Commit}_{\\text{parent}} + \\text{Writable}_{\\text{private}} > \\text{RAM} + \\text{Swap} \\implies \\text{ENOMEM}',
                  note: 'Under vm.overcommit_memory=2 (or tight cgroup memory.max), a 60 GiB process on a 64 GiB host CANNOT fork() just to run /bin/ls—it fails with ENOMEM! Hit RLIMIT_NPROC (nproc) -> EAGAIN.',
                },
                {
                  label: '3. posix_spawn() via clone(CLONE_VM | CLONE_VFORK)',
                  tex: '\\text{PTE copy} = 0\\text{ bytes}, \\quad \\text{Overcommit added} \\approx 32\\text{ KiB stack} \\implies \\sim 50\\text{--}150\\,\\mu\\text{s}',
                  note: 'glibc posix_spawn() clones ONLY a tiny 32 KiB helper stack sharing the parent VM (CLONE_VM) while pausing the caller (CLONE_VFORK) until execve() swaps the address space—zero PTE duplication and safe for GPU/CUDA processes.',
                },
              ]}
            />
          ),
          terms: ['ENOMEM', 'EAGAIN', 'overcommit', 'mmap_lock', 'CLONE_VM', 'CLONE_VFORK', 'posix_spawn'],
          notes: (
            <>
              <p>
                On GPU/CUDA/RDMA processes, calling <code>fork()</code> is doubly fatal: NVIDIA CUDA driver contexts
                and RDMA pinned memory regions (<code>MADV_DONTFORK</code>) either silently break or trigger driver
                errors if the child touches mapped device pages before <code>execve()</code>.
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
            <p>
              If you need to <code>chdir()</code> before <code>execve()</code>, glibc 2.29+ and POSIX.1-2024 provide{' '}
              <code>posix_spawn_file_actions_addchdir_np()</code> / <code>addchdir()</code>—eliminating almost every
              remaining reason to write raw <code>fork()</code> + <code>execve()</code> in multithreaded applications.
            </p>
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
              In Python 3.8+, <code>subprocess.Popen</code> defaults to <code>posix_spawn()</code> on Linux when no{' '}
              <code>preexec_fn</code> is passed—precisely for this reason (never pass <code>preexec_fn</code> in
              multithreaded Python servers!).
            </p>
          ),
        },
      ],
    },
  ],
};
