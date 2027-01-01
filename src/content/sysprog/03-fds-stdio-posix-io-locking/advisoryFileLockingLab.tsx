import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { StdioPosixLockingLab } from './labs/StdioPosixLockingLab';

function LockOwnershipModelsSvg() {
  return (
    <svg
      viewBox="0 0 820 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of BSD flock (OFD-bound whole-file), POSIX fcntl F_SETLK (PID-plus-Inode-bound byte-range with close hazard), and Linux F_OFD_SETLK (OFD-bound byte-range)"
    >
      {[
        {
          x: 14,
          w: 254,
          title: '1. BSD flock(fd, LOCK_EX)',
          owner: 'Key: Open File Description (OFD)',
          scope: 'Granularity: Whole file only',
          forkRule: 'fork()/dup(): Shared (same OFD)',
          closeRule: 'close(other_fd): SAFE ✓',
          tone: 'ok',
        },
        {
          x: 283,
          w: 254,
          title: '2. POSIX fcntl(F_SETLK)',
          owner: 'Key: (PID, Inode) pair!',
          scope: 'Granularity: Byte range [start, len)',
          forkRule: 'fork(): NOT inherited by child',
          closeRule: 'close(ANY fd to inode): DROPS LOCK! ⚠',
          tone: 'danger',
        },
        {
          x: 552,
          w: 254,
          title: '3. Linux / POSIX F_OFD_SETLK',
          owner: 'Key: Open File Description (OFD)',
          scope: 'Granularity: Byte range [start, len)',
          forkRule: 'fork()/dup(): Shared · Threads isolate!',
          closeRule: 'close(other_fd): SAFE ✓',
          tone: 'accent',
        },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="12" width={c.w} height="162" rx="9" fill="var(--bg-subtle)" stroke={`var(--${c.tone})`} strokeWidth="1.6" />
          <rect x={c.x + 10} y="22" width={c.w - 20} height="28" rx="5" fill={`var(--${c.tone}-soft)`} stroke={`var(--${c.tone})`} />
          <text x={c.x + c.w / 2} y="40" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${c.tone})`}>
            {c.title}
          </text>
          <text x={c.x + c.w / 2} y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
            {c.owner}
          </text>
          <text x={c.x + c.w / 2} y="96" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
            {c.scope}
          </text>
          <text x={c.x + c.w / 2} y="120" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
            {c.forkRule}
          </text>
          <line x1={c.x + 14} y1="134" x2={c.x + c.w - 14} y2="134" stroke="var(--border)" />
          <text x={c.x + c.w / 2} y="156" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${c.tone})`}>
            {c.closeRule}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const advisoryFileLockingLabTopic: Topic = {
  id: 'advisory-file-locking-lab',
  number: '3.3',
  title: 'Advisory File Locking (flock, fcntl F_SETLK, F_OFD_SETLK) & Interactive Lab',
  summary:
    'Master POSIX vs. BSD vs. OFD advisory file locks, avoid the catastrophic fcntl(F_SETLK) close-drops-all-locks trap, design reliable daemon lockfiles, and experiment in the stdio + locking simulator.',
  status: 'ready',
  sections: [
    {
      id: 'flock-vs-fcntl-vs-ofd-locks',
      number: '3.3.1',
      title: 'flock() vs. POSIX fcntl(F_SETLK) vs. Linux F_OFD_SETLK',
      depth: 'sota',
      summary:
        'Why POSIX fcntl() silently drops locks when an unrelated library closes a second FD to the same file—and how flock() and F_OFD_SETLK eliminate the hazard.',
      prerequisites: ['Topic 3.1 (3-Level FD/OFD/Inode Model)', 'Topic 3.2 (POSIX I/O)'],
      terms: ['advisory lock', 'flock', 'LOCK_EX', 'fcntl', 'F_SETLK', 'F_OFD_SETLK', 'close hazard', 'SQLite'],
      slides: [
        {
          id: 'advisory-lock-models-compared',
          title: 'Three Advisory Locking APIs — Ownership Keys & One Notorious Trap',
          subtitle: 'Advisory locks cooperate between consenting callers; the critical difference lies in WHICH kernel object owns the lock.',
          tag: 'Lock Ownership',
          fragments: 1,
          takeaway: 'POSIX fcntl(F_SETLK) binds locks to (PID, inode), so closing ANY fd to that inode drops ALL locks in the process; flock() and F_OFD_SETLK bind locks to the Open File Description.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    Advisory vs. Mandatory Locking (Removed in Linux 5.15)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <strong>Advisory lock:</strong> Cooperating callers agree to check/acquire a lock before reading or
                    writing, but an uncooperative process calling <code>open()</code> + <code>write()</code> directly
                    still succeeds! <strong>Mandatory lock</strong> (kernel blocks uncooperative <code>write()</code> via{' '}
                    <code>mount -o mand</code> + setgid) was permanently removed in <strong>Linux 5.15</strong> due to
                    deadlocks and trivial unlink/truncate bypasses.
                  </p>
                </div>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Lock Ownership Key: (PID, Inode) vs. Open File Description (OFD)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    A lock&apos;s <strong>ownership key</strong> is the kernel object that holds it. Keying by{' '}
                    <code>(PID, Inode)</code> (<code>F_SETLK</code>) ties the lock to the entire process—so{' '}
                    <code>close()</code> on <em>any</em> FD drops it and threads share one key. Keying by{' '}
                    <code>OFD</code> (<code>flock</code> / <code>F_OFD_SETLK</code>) isolates each <code>open()</code>{' '}
                    and survives <code>dup()</code>/unrelated <code>close()</code>.
                  </p>
                </div>
              </div>

              <LockOwnershipModelsSvg />

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      Close Hazard &amp; Thread Isolation Summary
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      If a helper library opens and closes the same file (<code>close(tmp_fd)</code>),{' '}
                      <code>fcntl(F_SETLK)</code> drops your process&apos;s lock immediately! Worse, two threads in one
                      PID calling <code>open()</code> + <code>F_SETLK</code> overwrite each other&apos;s lock instead of
                      blocking. Both bugs disappear with <code>OFD</code>-owned locks.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2024–2026 Standard: F_OFD_SETLK (Linux 3.15+ &amp; POSIX.1-2024)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Introduced in Linux 3.15 and standardized in <strong>POSIX.1-2024</strong> (IEEE Std 1003.1-2024),{' '}
                      <code>F_OFD_SETLK</code> / <code>F_OFD_SETLKW</code> combine byte-range locking (like{' '}
                      <code>F_SETLK</code>) with clean OFD ownership (like <code>flock</code>)—fixing both the close
                      hazard AND thread-isolation across independent <code>open()</code> calls! (Requires{' '}
                      <code>_GNU_SOURCE</code> and <code>fl.l_pid = 0</code>.)
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the three columns of LockOwnershipModelsSvg from left to right:</strong>
              </p>
              <ol>
                <li>
                  <strong>Column 1 — BSD flock(fd, LOCK_EX):</strong> Its ownership key is the{' '}
                  <strong>Open File Description (OFD)</strong>, and its granularity is the <strong>whole file</strong>.
                  Because <code>fork()</code> and <code>dup()</code> share the same OFD, the lock stays shared until the
                  last FD pointing to that OFD closes—and closing some <em>other</em> FD opened separately to the same
                  file is 100% safe.
                </li>
                <li>
                  <strong>Column 2 — POSIX fcntl(F_SETLK):</strong> Its ownership key is the{' '}
                  <strong>(PID, Inode) pair</strong>, with byte-range granularity <code>[start, len)</code>. Notice the
                  two traps highlighted in red: (a) <code>fork()</code> does not inherit the lock to the child, and (b){' '}
                  <code>close(ANY fd to inode)</code> immediately drops ALL <code>F_SETLK</code> locks held by that PID
                  on that inode—even if your primary <code>lock_fd</code> is still open!
                </li>
                <li>
                  <strong>Column 3 — Linux / POSIX.1-2024 F_OFD_SETLK:</strong> Gives you the best of both worlds—{' '}
                  <strong>OFD ownership</strong> (safe across unrelated <code>close()</code> calls, and independent{' '}
                  <code>open()</code> calls by different threads mutually exclude each other!) combined with{' '}
                  <strong>byte-range</strong> <code>[start, len)</code> granularity.
                </li>
              </ol>
              <p>
                Notice that extra multithreaded trap with <strong>POSIX <code>F_SETLK</code></strong>: because all
                threads share one PID, Thread 2 calling <code>open()</code> + <code>fcntl(F_SETLK, F_WRLCK)</code> on the
                same file silently succeeds or overwrites Thread 1&apos;s lock rather than blocking! With{' '}
                <code>F_OFD_SETLK</code> (or <code>flock</code> on separate <code>open()</code> calls), Thread 1 and
                Thread 2 get distinct OFDs and mutually exclude each other properly.
              </p>
              <Callout kind="production" title="How SQLite Survives the POSIX fcntl() Close Hazard">
                SQLite defaults to POSIX <code>fcntl(F_SETLK)</code> for broad UNIX portability (including macOS/BSD where
                Linux <code>F_OFD_SETLK</code> may not exist). To prevent an app closing a second connection from dropping
                another connection&apos;s lock inside the same process, SQLite maintains a process-global mutex-protected{' '}
                <code>unixInodeInfo</code> list of pending-close file descriptors—deferring <code>close()</code> until the
                last active lock on that inode is released!
              </Callout>
            </>
          ),
        },
        {
          id: 'fcntl-close-hazard-and-pidfile-recipes',
          title: 'Tracing the fcntl() Close Hazard & Writing Safe Daemon Lockfiles',
          subtitle: 'Why unlink() on a flock() lockfile creates a split-brain race—and the exact non-unlink daemon lock pattern.',
          tag: 'Production Recipes',
          takeaway: 'Never unlink() an active flock() lockfile on exit (a third process can lock a newly created inode while a second still holds the old unlinked inode!).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div style={{ minWidth: 0 }}>
                <StateTrace
                  title="The flock() + unlink() Split-Brain Race"
                  columns={['Step', 'Path / Inode State', 'Lock Owner']}
                  steps={[
                    {
                      label: 'Daemon A locks /run/svc.lock',
                      summary: 'Daemon A opens /run/svc.lock (Inode #10) and takes flock(LOCK_EX | LOCK_NB).',
                      status: 'normal',
                      state: {
                        '/run/svc.lock': '→ Inode #10',
                        'Daemon A': 'Holds LOCK_EX on Inode #10',
                        'Daemon B': 'Waiting on Inode #10',
                      },
                    },
                    {
                      label: 'Daemon A unlinks before exit!',
                      summary: 'Daemon A calls unlink("/run/svc.lock") BEFORE closing fd. Now path has NO inode, but B still holds fd to Inode #10!',
                      status: 'fault',
                      state: {
                        '/run/svc.lock': '(unlinked!)',
                        'Daemon A': 'Closes Inode #10 → exits',
                        'Daemon B': 'Wakes up & acquires LOCK_EX on OLD Inode #10!',
                      },
                    },
                    {
                      label: 'Daemon C starts fresh!',
                      summary: 'Daemon C calls open("/run/svc.lock", O_CREAT) → gets BRAND NEW Inode #11 and locks it immediately!',
                      status: 'fault',
                      state: {
                        '/run/svc.lock': '→ Inode #11 (NEW!)',
                        'Daemon B': 'Running! Holds LOCK_EX on #10',
                        'Daemon C': 'Running! Holds LOCK_EX on #11 (SPLIT-BRAIN!)',
                      },
                    },
                  ]}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="Production Lockfile Pattern (F_OFD_SETLK / flock)"
                  filename="lockfile.c"
                  language="c"
                  code={`#define _GNU_SOURCE
#include <fcntl.h>
#include <unistd.h>

int acquire_singleton_lock(const char *path) {
    int fd = open(path, O_CREAT | O_RDWR | O_CLOEXEC, 0644);
    if (fd < 0) return -1;

    struct flock fl = {
        .l_type = F_WRLCK, .l_whence = SEEK_SET,
        .l_start = 0, .l_len = 0, .l_pid = 0, // l_pid MUST be 0!
    };
    if (fcntl(fd, F_OFD_SETLK, &fl) < 0) {
        close(fd); // Held by another live instance (EAGAIN)
        return -1;
    }
    // Keep fd open until exit; NEVER unlink(path)!
    ftruncate(fd, 0);
    dprintf(fd, "%ld\\n", (long)getpid());
    return fd;
}`}
                  steps={[
                    {
                      title: 'Always set O_CLOEXEC on lock FDs',
                      lines: [6],
                      tag: 'O_CLOEXEC',
                      explanation:
                        'Without O_CLOEXEC, any spawned child process inherits the open FD to the OFD—keeping the exclusive lock alive even after the parent daemon crashes!',
                    },
                    {
                      title: 'F_OFD_SETLK requires l_pid = 0',
                      lines: [9, 10, 11, 13],
                      tag: 'F_OFD_SETLK',
                      explanation:
                        'Unlike F_SETLK, F_OFD_SETLK returns EINVAL if l_pid != 0. Setting l_len = 0 locks the entire file from offset 0 through future EOF.',
                    },
                    {
                      title: 'Keep lockfile on disk; truncate + write PID after locking',
                      lines: [17, 18, 19],
                      tag: 'No unlink()',
                      explanation:
                        'Never use O_TRUNC inside open() (that wipes the old PID BEFORE you win the lock!). Truncate only AFTER acquiring the lock, and never unlink() on shutdown.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the split-brain trace on the left:</strong> In Step 1, Daemon A holds{' '}
                <code>LOCK_EX</code> on Inode #10 while Daemon B is already open and waiting on Inode #10. In Step 2,
                Daemon A tries to &quot;clean up&quot; by calling <code>unlink(&quot;/run/svc.lock&quot;)</code> before
                exiting. Unlinking removes the directory entry, so when Daemon A closes its FD, Daemon B wakes up and
                acquires the lock on the now-nameless Inode #10! Seconds later in Step 3, Daemon C opens{' '}
                <code>/run/svc.lock</code> with <code>O_CREAT</code>, creating a brand-new Inode #11 and locking it
                immediately. Now both Daemon B and Daemon C believe they are the sole singleton!
              </p>
              <p>
                On the right, notice that tiny detail on lines 6 and 18: if you passed <code>O_TRUNC</code> inside{' '}
                <code>open()</code>, a second racing process that fails to acquire the lock would still zero out the
                running daemon&apos;s PID file! Open with <code>O_CREAT | O_RDWR | O_CLOEXEC</code>, win the lock, and
                only THEN call <code>ftruncate(fd, 0)</code> + <code>dprintf(fd, ...)</code>—and leave the empty
                lockfile on disk forever.
              </p>
              <Callout kind="pitfall" title="Do NOT Mix flock() and fcntl() on Linux">
                On Linux, <code>flock()</code> locks and <code>fcntl()</code> (<code>F_SETLK</code> /{' '}
                <code>F_OFD_SETLK</code>) locks are completely independent subsystems! One process holding{' '}
                <code>flock(LOCK_EX)</code> will NOT block another process calling <code>fcntl(F_SETLK, F_WRLCK)</code>.
                Pick one locking family across all cooperating processes (and note over NFSv3/v4, POSIX{' '}
                <code>fcntl</code> / NLM is the standard distributed lock mechanism—check mount options like{' '}
                <code>local_lock</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'stdio-posix-locking-lab-slide',
          title: 'Interactive Lab: FILE* Buffer vs. Kernel Offset & Advisory Locking Simulator',
          subtitle: 'Trigger fork() double-flush corruption, mix fprintf() with raw write(), and watch POSIX fcntl(F_SETLK) silently drop locks on an unrelated close().',
          tag: 'Interactive Lab',
          visual: <StdioPosixLockingLab />,
          notes: (
            <>
              <p>Try both halves of this interactive lab:</p>
              <ol>
                <li>
                  In <strong>FILE* Buffer &amp; fork()</strong>: under <code>_IOFBF</code>, click{' '}
                  <code>fprintf(&quot;hello &quot;)</code>, click <code>write(fd, &quot;RAW!&quot;, 4)</code> to see{' '}
                  <code>&quot;RAW!&quot;</code> overtake buffered stdio bytes, then click <code>fork()</code> and{' '}
                  <code>Both exit()</code> to observe double-flush corruption vs. <code>Child _exit()</code>.
                </li>
                <li>
                  In <strong>flock vs. fcntl Close Hazard</strong>: with <code>POSIX fcntl(F_SETLK)</code> selected, click
                  step 1 (PID 100 locks fd 3), then step 2 (helper opens &amp; closes fd 4), then step 4 (PID 200 tries
                  to lock) to witness split-brain corruption. Repeat with <code>BSD flock()</code> or{' '}
                  <code>Linux F_OFD_SETLK</code> to watch mutual exclusion hold!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-advisory-locking-hazards',
          title: 'Retrieval Check: flock vs. fcntl Close Hazard & O_CLOEXEC',
          subtitle: 'Diagnose a subtle multi-process database lock failure after adding a config-reloading helper.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A daemon acquires an exclusive POSIX fcntl(lock_fd, F_SETLK, &fl) lock on /var/lib/app/data.db at startup. Later, a logging library inside the SAME process opens /var/lib/app/data.db read-only to check its mtime/header and calls close(tmp_fd). Seconds later, a second daemon instance starts and ALSO acquires F_SETLK on /var/lib/app/data.db."
              prompt="Why did the second daemon acquire the lock while the first daemon never closed lock_fd?"
              options={[
                {
                  id: 'a',
                  label: 'Opening a file O_RDONLY upgrades any existing F_WRLCK to F_RDLCK.',
                  detail: 'open() does not mutate lock types; close() is the culprit.',
                },
                {
                  id: 'b',
                  label: 'POSIX fcntl(F_SETLK) locks are bound to the (PID, inode) pair, NOT the FD or OFD—so closing ANY file descriptor referencing that inode (close(tmp_fd)) drops ALL fcntl locks held by that PID on that file. Switching to F_OFD_SETLK (or flock) binds the lock to the OFD and eliminates the hazard.',
                  detail: 'POSIX explicitly mandates that closing any fd associated with the inode releases all F_SETLK locks held by the process.',
                },
                {
                  id: 'c',
                  label: 'fstat() automatically releases advisory locks on Linux unless O_CLOEXEC is set.',
                  detail: 'fstat() never touches locks, and O_CLOEXEC only closes FDs on execve().',
                },
                {
                  id: 'd',
                  label: 'Because Linux 5.15 removed mandatory locking, F_SETLK no longer blocks a second process.',
                  detail: 'Advisory F_SETLK / F_OFD_SETLK / flock still block cooperating processes acquiring locks.',
                },
              ]}
              correctId="b"
              explanation="Under POSIX.1 semantics for fcntl(F_SETLK), locks are owned by (process, inode). Closing ANY descriptor referring to that inode (close(tmp_fd)) immediately releases all F_SETLK locks that process held on that inode—even though lock_fd stayed open! Using Linux/POSIX.1-2024 F_OFD_SETLK (or flock() for whole-file locks) ties ownership to the Open File Description so close(tmp_fd) leaves lock_fd's lock untouched."
            />
          ),
          notes: (
            <p>
              Always remember: in production C/Rust services, audit every third-party library or helper that might{' '}
              <code>open()+close()</code> a locked data file—or better yet, use <code>F_OFD_SETLK</code> /{' '}
              <code>flock()</code> on a dedicated lockfile (which also avoids accidentally unlinking or mixing file
              descriptors).
            </p>
          ),
        },
      ],
    },
  ],
};
