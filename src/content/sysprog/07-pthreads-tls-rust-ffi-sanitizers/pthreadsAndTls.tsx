import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { PthreadsTlsFfiLab } from './labs/PthreadsTlsFfiLab';

function PthreadStackAndTlsSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Virtual memory layout of a pthread mmap allocation showing guard page, thread user stack, TCB and static TLS block, and pthread_join zombie vs detached reclamation"
    >
      {/* Container mmap block */}
      <rect x="20" y="14" width="760" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="400" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        glibc pthread_create() Single mmap(MAP_ANONYMOUS | MAP_STACK) Region (~8 MiB default)
      </text>

      {/* Guard Page */}
      <rect x="38" y="52" width="120" height="106" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="98" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Guard Page
      </text>
      <text x="98" y="106" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PROT_NONE (4 KiB)
      </text>
      <text x="98" y="124" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Overflow -&gt; SIGSEGV
      </text>

      {/* Uncommitted / Stack Growth */}
      <rect x="168" y="52" width="350" height="106" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="343" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Thread User Stack (grows downward &lt;- RSP)
      </text>
      <text x="343" y="102" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Virtual: ulimit -s (8 MiB glibc / 128 KiB musl)
      </text>
      <text x="343" y="120" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Physical RAM faulted lazily on first page write (4 KiB steps)
      </text>
      <text x="343" y="138" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
        pthread_attr_setstacksize(&amp;attr, ...) overrides default
      </text>

      {/* TCB + Static TLS */}
      <rect x="528" y="52" width="234" height="106" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="645" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Static TLS + struct pthread (TCB)
      </text>
      <text x="645" y="99" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        %fs:0 (x86-64) -&gt; TCB &amp; __thread
      </text>
      <text x="645" y="117" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Joinable until join() or detach()!
      </text>
      <text x="645" y="135" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Forgot join/detach -&gt; 8 MiB VM leak
      </text>

      {/* Footer note */}
      <text x="400" y="186" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Low Address (0x7f...0000) ──────────────────────────────────────────────────────────▶ High Address (Stack Top + TCB)
      </text>
    </svg>
  );
}

function ElfTlsModelsSvg() {
  return (
    <svg
      viewBox="0 0 800 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of ELF TLS access models: local-exec, initial-exec, and global-dynamic via __tls_get_addr and DTV"
    >
      {/* Left: local-exec / initial-exec */}
      <rect x="16" y="12" width="374" height="186" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="203" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Static TLS Models (Fast: 1 Instruction)
      </text>
      <rect x="30" y="46" width="346" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="64" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        local-exec (Main Executable)
      </text>
      <text x="42" y="81" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        mov %fs:-0x18, %eax  (link-time fixed %fs offset)
      </text>
      <text x="42" y="97" fontSize="8" fill="var(--text-muted)">
        Zero GOT indirection, zero function calls.
      </text>

      <rect x="30" y="116" width="346" height="70" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="42" y="134" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        initial-exec (Startup .so + GOT offset)
      </text>
      <text x="42" y="151" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        mov tls_var@GOTTPOFF(%rip), %rax; mov %fs:(%rax), %eax
      </text>
      <text x="42" y="168" fontSize="8" fill="var(--danger)">
        TRAP: dlopen() fails if surplus static TLS slots exhausted!
      </text>

      {/* Right: global-dynamic */}
      <rect x="410" y="12" width="374" height="186" rx="9" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="597" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Dynamic TLS Models (dlopen-Safe)
      </text>
      <rect x="424" y="46" width="346" height="76" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="436" y="64" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        global-dynamic (Default for -fPIC .so)
      </text>
      <text x="436" y="81" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        call __tls_get_addr(module_id, offset)
      </text>
      <text x="436" y="98" fontSize="8" fill="var(--text-secondary)">
        Looks up Thread DTV[module_id] + offset (lazy alloc on 1st touch).
      </text>
      <text x="436" y="112" fontSize="7.8" fill="var(--text-muted)">
        TLSDESC (-mtls-dialect=gnu2) shrinks fast path to indirect call.
      </text>

      <rect x="424" y="130" width="346" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="436" y="148" fontSize="8.5" fontWeight="700" fill="var(--text)">
        local-dynamic (Same .so module)
      </text>
      <text x="436" y="165" fontSize="8" fill="var(--text-muted)">
        One __tls_get_addr(mod, 0) per function, reused across vars.
      </text>
    </svg>
  );
}

export const pthreadsAndTlsTopic: Topic = {
  id: 'pthreads-and-tls',
  number: '7.1',
  title: 'POSIX Threads, Synchronization Primitives & ELF TLS',
  summary:
    'Thread creation, stack limits, mutex variants, condition variable invariants, RWLock starvation, ELF TLS models, and multithreaded fork() traps.',
  status: 'ready',
  sections: [
    {
      id: 'pthreads-lifecycle-mutexes',
      number: '7.1.1',
      title: 'pthreads Lifecycle, Stack Limits, Mutexes & call_once',
      depth: 'concept',
      summary:
        'Why unjoined threads leak virtual address space, how glibc configures guard pages and stacks, and how futex-backed mutexes and call_once guarantee exclusivity.',
      terms: [
        'pthread_create',
        'pthread_join',
        'pthread_detach',
        'pthread_attr_setstacksize',
        'PTHREAD_MUTEX_ERRORCHECK',
        'PTHREAD_MUTEX_ROBUST',
        'EOWNERDEAD',
        'pthread_once',
      ],
      slides: [
        {
          id: 'pthreads-primer-and-memory-model',
          title: 'Threads, Virtual Stacks & Futex Vocabulary Primer',
          subtitle:
            'How do threads share one process address space while keeping private stacks, and why do 1,000 idle threads reserve 8 GiB of virtual memory?',
          tag: 'Problem & Primer',
          fragments: 1,
          takeaway:
            'A Linux pthread shares virtual memory via clone(CLONE_VM | CLONE_THREAD), reserves its own mmap stack + PROT_NONE guard page + TCB, and synchronizes in userspace via futex fast-paths.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.82rem' }}>
                  <strong>Motivating Puzzle:</strong> A server spawns <strong>1,000 idle worker threads</strong> on 64-bit
                  Linux (glibc). Each thread touches only <strong>12 KiB</strong> of stack variables, yet{' '}
                  <code>VSZ</code> (virtual memory) jumps by <code>1,000 × 8 MiB = 8,000 MiB (~7.81 GiB)</code>, while{' '}
                  <code>RSS</code> (physical RAM) rises by only <code>1,000 × 12 KiB = 12 MiB</code>. Why? Because{' '}
                  <code>pthread_create()</code> reserves the entire <code>RLIMIT_STACK</code> virtual region upfront via{' '}
                  <code>mmap()</code>, while physical 4 KiB pages are faulted in lazily on first write.
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Thread &amp; Memory Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>POSIX thread (<code>clone</code> with <code>CLONE_VM | CLONE_THREAD</code>):</strong> A
                        kernel-scheduled execution context sharing virtual address space, open file descriptors, and signal
                        handlers with sibling threads, while keeping private CPU registers and stack.
                      </li>
                      <li>
                        <strong>Thread Control Block (<code>struct pthread</code> / TCB):</strong> glibc metadata at the top
                        of the thread region, addressed via <code>%fs:0</code> (x86-64) or <code>tpidr_el0</code> (ARM64),
                        storing thread ID, join state, robust mutex list, and static TLS.
                      </li>
                      <li>
                        <strong>Thread stack + <code>PROT_NONE</code> guard page:</strong> Private <code>mmap()</code> stack
                        (8 MiB default in glibc, 128 KiB in musl) bordered at the low address by an unaccessible{' '}
                        <code>PROT_NONE</code> page that traps linear overflow with <code>SIGSEGV</code>.
                      </li>
                      <li>
                        <strong>Joinable vs. detached:</strong> Default <code>PTHREAD_CREATE_JOINABLE</code> pins TCB and
                        stack until <code>pthread_join()</code> reaps them; <code>pthread_detach()</code> reclaims them
                        automatically on thread exit.
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      Synchronization Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Mutex (<code>pthread_mutex_t</code>):</strong> Mutual-exclusion lock guarding shared state
                        so only one thread enters a critical section at a time (<code>NORMAL</code>,{' '}
                        <code>ERRORCHECK</code>, <code>RECURSIVE</code>, or <code>ROBUST</code>).
                      </li>
                      <li>
                        <strong>Futex fast-path (<code>lock cmpxchg</code> vs <code>FUTEX_WAIT</code>):</strong> Fast
                        Userspace Mutex — uncontended lock acquisition succeeds with one atomic CAS (<code>lock cmpxchg</code>,
                        ~5–15 ns, zero syscalls); only on contention does glibc enter the kernel via{' '}
                        <code>futex(FUTEX_WAIT)</code>.
                      </li>
                      <li>
                        <strong>Robust mutex (<code>EOWNERDEAD</code>):</strong> A shared-memory mutex (
                        <code>PTHREAD_MUTEX_ROBUST</code>) tracked by the kernel via <code>set_robust_list()</code>. If the
                        holding process crashes or receives <code>SIGKILL</code>, the kernel wakes the next waiter with{' '}
                        <code>EOWNERDEAD</code> so it can repair invariants and call{' '}
                        <code>pthread_mutex_consistent()</code>.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'POSIX thread',
            'CLONE_VM',
            'CLONE_THREAD',
            'struct pthread',
            'PROT_NONE',
            'futex',
            'EOWNERDEAD',
          ],
          notes: (
            <>
              <p>
                A common misconception is that threads are &ldquo;free&rdquo; compared to processes. In Linux, both
                processes and threads are kernel tasks created by <code>clone()</code>/<code>clone3()</code>. Passing{' '}
                <code>CLONE_VM | CLONE_THREAD</code> tells the kernel to share the page tables, heap, and file-descriptor
                table while giving the new thread its own register set and stack pointer.
              </p>
              <p>
                Look at the two vocabulary panels above as a lifecycle chain: first, <code>pthread_create()</code> reserves
                an 8 MiB virtual region holding the <strong>guard page</strong>, <strong>stack</strong>, and{' '}
                <strong>TCB</strong>; second, you choose whether the thread is <strong>joinable</strong> or{' '}
                <strong>detached</strong> so that virtual region is eventually freed; third, when threads share heap or
                shared-memory data, they coordinate with <strong>mutexes</strong> backed by the <strong>futex</strong>{' '}
                fast-path (or <strong>robust mutexes</strong> across processes).
              </p>
            </>
          ),
        },
        {
          id: 'pthread-lifecycle-stacks',
          title: 'pthread_create, Stack Limits & Joinable Zombie Leaks',
          subtitle: 'Every thread allocates a private stack + guard page + TCB inside the shared address space.',
          tag: 'Lifecycle & Memory',
          fragments: 1,
          takeaway: 'Every created pthread MUST be either pthread_join()ed or pthread_detach()ed — otherwise its 8 MiB stack, TCB, and kernel descriptor leak until process exit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <PthreadStackAndTlsSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Stack Limits &amp; Guard Pages
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>glibc default:</strong> inherits <code>RLIMIT_STACK</code> (commonly 8 MiB on x86-64; capped at 2 MiB if unlimited).</li>
                      <li><strong>musl libc default:</strong> only <strong>128 KiB</strong>! Deep recursion or large stack VLAs overflow musl stacks quickly.</li>
                      <li><strong>Guard page:</strong> 1+ <code>PROT_NONE</code> page at stack bottom traps linear stack overflow with <code>SIGSEGV</code> (note: jumping over the guard via a 16 KiB array skips the trap!).</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Joinable vs. Detached Ownership
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Default (<code>PTHREAD_CREATE_JOINABLE</code>):</strong> When a thread returns, its <code>struct pthread</code> + stack stay pinned in RAM waiting for <code>pthread_join()</code>.</li>
                      <li><strong>Detached (<code>pthread_detach</code> / <code>PTHREAD_CREATE_DETACHED</code>):</strong> Reclaims stack/TCB automatically on exit, but you can no longer <code>join()</code> or synchronize on its completion.</li>
                      <li><strong>Rule:</strong> Never detach threads that borrow stack variables or shutdown state without explicit refcounting.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['pthread_create', 'pthread_join', 'pthread_detach', 'guard page', 'RLIMIT_STACK', 'musl'],
          notes: (
            <>
              <p>
                Walk through the memory diagram from left (low virtual address) to right (high virtual address):
              </p>
              <ol>
                <li>
                  <strong>Start on the far-left dashed red box (Guard Page):</strong> glibc calls <code>mprotect(..., PROT_NONE)</code>{' '}
                  on at least one 4 KiB page at the bottom of the <code>mmap()</code> region. Any linear stack growth that
                  steps onto this page triggers an immediate hardware page fault delivered as <code>SIGSEGV</code> rather
                  than silently corrupting an adjacent mapping. (Beware: allocating a single 16 KiB stack buffer and
                  writing only to its base can jump cleanly <em>past</em> a 4 KiB guard page!)
                </li>
                <li>
                  <strong>Move right into the large purple box (Thread User Stack):</strong> on x86-64, <code>RSP</code>{' '}
                  starts near the high end of this region and grows leftward (downward in addresses) as functions push
                  frames. Physical 4 KiB pages are committed lazily by the kernel only when touched.
                </li>
                <li>
                  <strong>Finish on the far-right green box (Static TLS + struct pthread TCB):</strong> at the top of the
                  allocation sits the Thread Control Block, anchored by segment register <code>%fs:0</code>, plus static
                  thread-local storage. When a joinable thread exits, this entire 8 MiB region remains reserved until
                  another thread calls <code>pthread_join()</code>.
                </li>
              </ol>
              <Callout kind="pitfall" title="10,000 Threads × 8 MiB = 80 GiB Virtual Address Space">
                Even though physical pages are faulted lazily, 32-bit processes or containers with tight{' '}
                <code>RLIMIT_AS</code> / <code>vm.max_map_count</code> limits exhaust virtual memory quickly if you spawn
                many threads with default 8 MiB stacks, or if you forget <code>pthread_join()</code> /{' '}
                <code>pthread_detach()</code> in short-lived worker threads. Call{' '}
                <code>pthread_attr_setstacksize(&amp;attr, 256 * 1024)</code> (above <code>PTHREAD_STACK_MIN</code>) for
                lightweight worker pools, or prefer an event loop + bounded thread pool.
              </Callout>
            </>
          ),
        },
        {
          id: 'posix-mutex-types-robustness',
          title: 'POSIX Mutex Variants, Futex Fast-Path & Robust Mutexes',
          subtitle: 'Not all pthread_mutex_t objects fail loudly on misuse — or survive a crashing owner across shared memory.',
          tag: 'Synchronization',
          fragments: 1,
          takeaway: 'Use PTHREAD_MUTEX_ERRORCHECK in debug builds to catch self-deadlock/wrong-owner unlocks, and PTHREAD_MUTEX_ROBUST (handling EOWNERDEAD) when mutexes live in shared memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    POSIX Mutex Types (pthread_mutexattr_settype) &amp; Behavior
                  </div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Mutex Type / Attribute</th>
                        <th>Re-lock by Owner</th>
                        <th>Unlock by Non-Owner</th>
                        <th>Production Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">PTHREAD_MUTEX_NORMAL</td>
                        <td>Deadlocks forever</td>
                        <td>Undefined Behavior</td>
                        <td>Fastest default; zero owner tracking overhead</td>
                      </tr>
                      <tr>
                        <td className="mono">PTHREAD_MUTEX_ERRORCHECK</td>
                        <td style={{ color: 'var(--ok)' }}>Returns EDEADLK</td>
                        <td style={{ color: 'var(--ok)' }}>Returns EPERM</td>
                        <td>Debug / staging builds to trap lock bugs fast</td>
                      </tr>
                      <tr>
                        <td className="mono">PTHREAD_MUTEX_RECURSIVE</td>
                        <td>Increments depth count</td>
                        <td>Returns EPERM</td>
                        <td>Legacy re-entrant callbacks (avoid in new designs)</td>
                      </tr>
                      <tr>
                        <td className="mono">PTHREAD_MUTEX_ROBUST</td>
                        <td>Configurable</td>
                        <td>Returns EPERM</td>
                        <td><code>PTHREAD_PROCESS_SHARED</code> SHM: returns <code>EOWNERDEAD</code> if holder dies!</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Futex Userspace Fast-Path
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Uncontended <code>pthread_mutex_lock()</code> is a single atomic CAS (<code>lock cmpxchg</code>)
                      from <code>0 -&gt; 1</code> in user RAM (~5–15 ns, <strong>zero syscalls</strong>). Only on contention
                      does glibc call <code>futex(FUTEX_WAIT)</code> to sleep in the kernel wait queue.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      Robust Mutex Recovery Protocol
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If Process A dies holding a <code>PTHREAD_MUTEX_ROBUST</code> SHM lock, the kernel marks the robust
                      list entry and wakes Process B with <code>EOWNERDEAD</code>. B MUST repair shared state and call{' '}
                      <code>pthread_mutex_consistent(&amp;mu)</code> before unlocking — else the lock stays permanently{' '}
                      <code>ENOTRECOVERABLE</code>.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PTHREAD_MUTEX_ERRORCHECK', 'PTHREAD_MUTEX_ROBUST', 'EOWNERDEAD', 'pthread_mutex_consistent', 'futex'],
          notes: (
            <>
              <p>
                Read the table row by row to match the mutex attribute to your bug-catching or performance needs.{' '}
                <code>PTHREAD_MUTEX_NORMAL</code> skips recording which thread owns the lock; that makes it fast, but if a
                thread accidentally calls <code>pthread_mutex_lock()</code> twice on the same lock, it deadlocks itself
                silently. Switching to <code>PTHREAD_MUTEX_ERRORCHECK</code> in debug or CI builds stores the owner TID
                and fails loudly with <code>EDEADLK</code> (re-lock) or <code>EPERM</code> (wrong-thread unlock).{' '}
                <code>PTHREAD_MUTEX_RECURSIVE</code> increments an internal nesting counter, which hides lock-ownership
                bugs and interacts poorly with condition variables (since <code>pthread_cond_wait</code> only releases one
                lock level).
              </p>
              <p>
                Beneath the API, Linux implements all of these over a single 32-bit integer in user RAM using{' '}
                <strong>futex</strong>. When no thread holds the lock, <code>lock cmpxchg</code> flips{' '}
                <code>0 -&gt; 1</code> in ~5–15 ns without entering the kernel. Only when the CAS sees the lock is already
                held does glibc call <code>futex(FUTEX_WAIT)</code> to put the thread to sleep on a kernel wait queue.
              </p>
              <p>
                For cross-process locks placed inside POSIX shared memory (<code>shm_open</code> +{' '}
                <code>mmap(MAP_SHARED)</code>), you must enable <code>PTHREAD_MUTEX_ROBUST</code>. At thread startup,
                glibc registers a per-thread <code>set_robust_list()</code> pointer with the Linux kernel. If Process A is
                killed (even by <code>SIGKILL</code>) while holding a robust mutex, the kernel walks that list during task
                teardown and wakes Process B with <code>FUTEX_OWNER_DIED</code>, which glibc surfaces as{' '}
                <code>EOWNERDEAD</code>. Process B now owns the lock, must repair any half-updated shared data structures,
                and must call <code>pthread_mutex_consistent(&amp;mu)</code> before unlocking — otherwise the mutex becomes
                permanently unusable (<code>ENOTRECOVERABLE</code>).
              </p>
            </>
          ),
        },
        {
          id: 'pthread-once-call-once',
          title: 'One-Time Initialization: pthread_once & std::call_once',
          subtitle: 'Why naive boolean flags and broken Double-Checked Locking fail under weak memory models and data races.',
          tag: 'Initialization',
          takeaway: 'Never hand-roll lazy singleton init with plain booleans; pthread_once and std::call_once serialize concurrent callers via futex wait + acquire-release publication.',
          visual: (
            <StateTrace
              title="Concurrent Callers Racing on pthread_once(&once_control, init_fn)"
              columns={['Component', 'State Value', 'Transition']}
              steps={[
                {
                  label: 'Uninit (0)',
                  summary: 'Two threads call pthread_once(&once, init_fn) simultaneously. State is 0 (UNINIT).',
                  status: 'normal',
                  state: {
                    once_control: '0 (UNINIT)',
                    'Thread A': 'Enters pthread_once()',
                    'Thread B': 'Enters pthread_once()',
                    init_fn_runs: '0',
                  },
                },
                {
                  label: 'Winner CAS (1)',
                  summary: 'Thread A wins atomic CAS (0 -> IN_PROGRESS). Thread B sees IN_PROGRESS and sleeps on futex.',
                  status: 'normal',
                  state: {
                    once_control: '1 (IN_PROGRESS | waiters)',
                    'Thread A': 'Executing init_fn()',
                    'Thread B': 'Blocked in futex(FUTEX_WAIT)',
                    init_fn_runs: '1 (in progress)',
                  },
                },
                {
                  label: 'Cancel / Exception',
                  summary: 'If Thread A is pthread_cancel()ed or throws (in std::call_once), state resets to UNINIT and wakes B to retry!',
                  status: 'fault',
                  state: {
                    once_control: '0 (RESET ON ABORT)',
                    'Thread A': 'Unwound / Cancelled',
                    'Thread B': 'Woken to become new initializer',
                    init_fn_runs: '0 completed',
                  },
                },
                {
                  label: 'Committed (2)',
                  summary: 'On normal return, Thread A performs atomic store-release DONE (2) and FUTEX_WAKE(ALL). Future callers take 1-load fast path!',
                  status: 'ok',
                  state: {
                    once_control: '2 (DONE · release)',
                    'Thread A': 'Returns; ptr visible to all',
                    'Thread B': 'Returns; load-acquire sees DONE',
                    init_fn_runs: '1 (complete)',
                  },
                },
              ]}
            />
          ),
          terms: ['pthread_once', 'std::call_once', 'double-checked locking', 'acquire-release', 'futex'],
          notes: (
            <>
              <p>
                Follow the four rows of the state trace from top to bottom to see how one-time initialization avoids both
                duplicate execution and torn reads:
              </p>
              <ol>
                <li>
                  <strong>Uninit (0):</strong> Both Thread A and Thread B enter <code>pthread_once()</code> while{' '}
                  <code>once_control</code> is <code>0</code>.
                </li>
                <li>
                  <strong>Winner CAS (1):</strong> Thread A wins the atomic compare-and-swap (<code>0 -&gt; 1</code>) and
                  runs <code>init_fn()</code>. Thread B sees state <code>1</code> (in progress), sets the waiter bit, and
                  sleeps on <code>futex(FUTEX_WAIT)</code> instead of spinning.
                </li>
                <li>
                  <strong>Cancel / Exception rollback:</strong> If Thread A is cancelled via <code>pthread_cancel()</code>{' '}
                  (or throws an exception in C++ <code>std::call_once</code>), cleanup handlers reset{' '}
                  <code>once_control</code> back to <code>0</code> and wake Thread B so initialization can be retried.
                </li>
                <li>
                  <strong>Committed (2):</strong> Once <code>init_fn()</code> finishes, Thread A executes a{' '}
                  <strong>store-release</strong> setting <code>once_control = 2</code> and calls{' '}
                  <code>FUTEX_WAKE</code>. Every subsequent caller performs a single <strong>load-acquire</strong> check
                  that sees <code>2</code>, guaranteeing all memory writes performed inside <code>init_fn()</code> are
                  globally visible.
                </li>
              </ol>
              <p>
                Why not hand-roll Double-Checked Locking (<code>if (!inited) {'{'} lock(); if (!inited) ... {'}'}</code>)?
                Without C11/C++11 atomics (<code>memory_order_acquire</code> / <code>memory_order_release</code>), reading{' '}
                <code>inited</code> outside the lock is a formal data race, and the CPU or compiler may publish{' '}
                <code>inited = 1</code> before the singleton’s fields are written to RAM. In C++11+, function-local{' '}
                <code>static</code> variables (&ldquo;magic statics&rdquo;) compile to this exact guard-variable protocol (
                <code>__cxa_guard_acquire</code> / <code>__cxa_guard_release</code>).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'condvars-rwlocks-tls',
      number: '7.1.2',
      title: 'Condition Variables, RWLock Starvation & ELF TLS Models',
      depth: 'mechanism',
      summary:
        'Why condition variables require a while-loop predicate, how reader-preference rwlocks starve writers, and how ELF TLS models interact with dlopen() and destructors.',
      terms: [
        'pthread_cond_wait',
        'spurious wakeup',
        'Mesa semantics',
        'CLOCK_MONOTONIC',
        'writer starvation',
        '__thread',
        '_Thread_local',
        'global-dynamic',
        'initial-exec',
        'pthread_key_create',
      ],
      slides: [
        {
          id: 'condvar-spurious-wakeups',
          title: 'Condition Variables: Spurious Wakeups & The while-Loop Invariant',
          subtitle: 'Mesa semantics guarantee only that the condition MIGHT be true when pthread_cond_wait() returns.',
          tag: 'Core Invariant',
          fragments: 2,
          takeaway: 'ALWAYS wrap pthread_cond_wait(&cv, &mu) in while (!predicate) and configure CLOCK_MONOTONIC via pthread_condattr_setclock() before calling pthread_cond_timedwait().',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Condvar Semantics Vocabulary (Read Before the Code)
                  </div>
                  <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Mesa monitor semantics:</strong> Signaling is a <em>hint</em>, not an instant handoff. The
                        woken waiter must re-acquire <code>mu</code> and re-check its predicate before proceeding (unlike
                        Hoare monitors, which transfer lock + CPU atomically).
                      </li>
                      <li>
                        <strong>Spurious wakeup:</strong> <code>pthread_cond_wait()</code> may return even when nobody called{' '}
                        <code>signal()</code> or <code>broadcast()</code> (e.g., due to signal interrupts or futex races).
                      </li>
                    </ul>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Stolen wakeup:</strong> A producer signals Consumer 1, unlocks <code>mu</code>, and Consumer 2
                        grabs <code>mu</code> first and drains the queue — leaving the queue empty when Consumer 1 resumes.
                      </li>
                      <li>
                        <strong>Lost wakeup:</strong> The bug prevented by atomic unlock+wait: if a thread unlocked{' '}
                        <code>mu</code> and slept in two separate steps, a signal arriving in between would vanish unseen.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Canonical POSIX Producer-Consumer with Monotonic Timed Wait"
                  filename="condvar_queue.c"
                  language="c"
                  code={`pthread_condattr_t cattr;
pthread_condattr_init(&cattr);
pthread_condattr_setclock(&cattr, CLOCK_MONOTONIC); // immune to NTP jumps!
pthread_cond_init(&cv, &cattr);

// Consumer thread:
pthread_mutex_lock(&mu);
while (queue_is_empty(&q) && !shutting_down) {
    // Atomically unlocks mu, sleeps on futex, and RE-LOCKS mu on wakeup
    int rc = pthread_cond_timedwait(&cv, &mu, &deadline_monotonic);
    if (rc == ETIMEDOUT) break;
}
item_t item = queue_is_empty(&q) ? NULL : queue_pop(&q);
pthread_mutex_unlock(&mu);`}
                  steps={[
                    {
                      title: 'Use CLOCK_MONOTONIC, not CLOCK_REALTIME',
                      lines: [1, 2, 3, 4],
                      tag: 'Clock Trap',
                      explanation:
                        'By default pthread_cond_timedwait() uses wall-clock CLOCK_REALTIME. If NTP steps the system clock backward by 1 hour, your 500 ms timeout silently turns into a 3600.5 s hang!',
                    },
                    {
                      title: 'while (!pred), NEVER if (!pred)',
                      lines: [8, 9, 10],
                      tag: 'Invariant',
                      explanation:
                        'Two hazards violate an if check: (1) Stolen wakeup — a third thread acquires mu and drains the queue before the woken waiter re-acquires mu; (2) Spurious wakeup — futex or signal interrupts can wake a thread with zero signal sent.',
                    },
                    {
                      title: 'Atomic Unlock + Sleep + Re-lock',
                      lines: [10],
                      tag: 'Atomicity',
                      explanation:
                        'If unlock(mu) and sleep(&cv) were separate steps, a producer could call signal(&cv) in between (the lost-wakeup bug). The kernel futex re-queue makes unlock + wait atomic.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="invariant" title="Should You Signal While Holding or After Releasing the Mutex?">
                  Signaling <em>after</em> unlocking <code>mu</code> avoids the &ldquo;hurry-up-and-block&rdquo; convoy
                  (where the woken consumer immediately bounces back to sleep because the producer still holds <code>mu</code>),
                  EXCEPT when the condition variable or mutex itself might be destroyed immediately by the woken thread
                  (e.g., shutdown barrier). Note: glibc uses <code>FUTEX_CMP_REQUEUE</code> on broadcast to move waiters
                  from the condvar futex directly onto the mutex wait queue without thundering-herd wakeups.
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['pthread_cond_wait', 'spurious wakeup', 'stolen wakeup', 'CLOCK_MONOTONIC', 'pthread_cond_timedwait'],
          notes: (
            <>
              <p>
                Begin with the top vocabulary panel, then walk down through the C snippet line by line:
              </p>
              <ol>
                <li>
                  <strong>Lines 1–4 (Clock configuration):</strong> <code>pthread_cond_timedwait()</code> takes an absolute
                  deadline, not a relative duration. By default that deadline is compared against <code>CLOCK_REALTIME</code>{' '}
                  (wall time). Setting <code>CLOCK_MONOTONIC</code> via <code>pthread_condattr_setclock()</code> ensures
                  NTP adjustments or manual clock changes never stretch or prematurely expire your wait.
                </li>
                <li>
                  <strong>Lines 7–12 (The <code>while</code> invariant):</strong> Under POSIX <strong>Mesa semantics</strong>,
                  <code>pthread_cond_signal()</code> only moves a waiter toward the mutex queue — it does not guarantee the
                  condition stays true until the waiter runs. Both <strong>stolen wakeups</strong> (another consumer grabs
                  the item first) and <strong>spurious wakeups</strong> (kernel wakes the waiter with no signal) become
                  completely harmless when the predicate is re-evaluated in a <code>while</code> loop.
                </li>
                <li>
                  <strong>Line 10 (Atomic transition):</strong> Inside <code>pthread_cond_timedwait()</code>, the kernel
                  atomically unlocks <code>mu</code> and puts the thread to sleep on <code>cv</code>, preventing the{' '}
                  <strong>lost-wakeup</strong> race, then re-acquires <code>mu</code> before returning to line 11.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'rwlock-writer-starvation',
          title: 'Reader-Writer Locks & Writer Starvation Cliffs',
          subtitle: 'Continuous overlapping readers can lock out a waiting writer indefinitely unless writer preference is enforced.',
          tag: 'Concurrency Cliff',
          fragments: 1,
          takeaway: 'glibc’s default PTHREAD_RWLOCK_DEFAULT_NP prefers readers, causing unbounded writer starvation under steady read traffic; opt into PTHREAD_RWLOCK_PREFER_WRITER_NONRECURSIVE_NP or RCU/seq-locks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                    Key Terms: Writer Starvation &amp; Cache-Line Ping-Pong
                  </div>
                  <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Writer starvation:</strong> When overlapping shared readers keep{' '}
                      <code>active_readers &gt; 0</code> continuously, a queued exclusive writer never observes zero readers
                      and blocks indefinitely.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Cache-line ping-pong (MESI):</strong> Because <code>pthread_rwlock_rdlock()</code> mutates a
                      shared reader count in memory, 64 concurrent reader cores bounce that single 64-byte cache line across
                      cores on every lock/unlock.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Reader-Preference Starvation (glibc Default)
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>Reader 1 holds <code>rdlock</code> (active_readers = 1).</li>
                      <li>Writer calls <code>pthread_rwlock_wrlock()</code> -&gt; blocks.</li>
                      <li>Reader 2 calls <code>rdlock()</code> -&gt; granted immediately! (readers = 2).</li>
                      <li>Reader 1 unlocks (readers = 1), Reader 3 enters (readers = 2)...</li>
                      <li><strong>Result:</strong> <code>active_readers</code> never hits 0; Writer starves for minutes or forever!</li>
                    </ol>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Fixes &amp; Modern Alternatives
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Linux/glibc attribute:</strong>{' '}
                        <code>pthread_rwlockattr_setkind_np(&amp;a, PTHREAD_RWLOCK_PREFER_WRITER_NONRECURSIVE_NP)</code>{' '}
                        blocks new readers once a writer queues. (Warning: if a reader recursively re-locks, it self-deadlocks!)
                      </li>
                      <li>
                        <strong>Note on <code>PTHREAD_RWLOCK_PREFER_WRITER_NP</code>:</strong> Because POSIX allows recursive read
                        locks, glibc historically ignored writer preference under <code>PREFER_WRITER_NP</code> to avoid
                        recursive-reader deadlock! Always use <code>_NONRECURSIVE_NP</code>.
                      </li>
                      <li>
                        <strong>High-core scaling:</strong> Shared reader counter cache-line bounces across cores; use sharded
                        locks, seqlocks, or userspace RCU for read-mostly hot paths.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['pthread_rwlock_t', 'writer starvation', 'PTHREAD_RWLOCK_PREFER_WRITER_NONRECURSIVE_NP', 'cache-line ping-pong'],
          notes: (
            <>
              <p>
                Walk through the 5-step starvation timeline in the left red card: even though the writer arrived at Step 2
                (before Reader 2 and Reader 3), glibc’s default reader-preference policy lets Reader 2 and Reader 3 jump
                ahead of the waiting writer as long as <code>active_readers &gt; 0</code>. Under steady read load, the
                writer never gets a turn.
              </p>
              <p>
                Now look at the right green card for the subtle glibc trap: <code>PTHREAD_RWLOCK_PREFER_WRITER_NP</code>{' '}
                sounds like it prefers writers, yet it still admits new readers whenever a reader already holds the lock
                (to stay compliant with POSIX recursive read-locks, where the same thread locks twice). To actually block
                new readers when a writer is waiting, you must pass{' '}
                <code>PTHREAD_RWLOCK_PREFER_WRITER_NONRECURSIVE_NP</code> and guarantee no thread recursively calls{' '}
                <code>rdlock()</code>.
              </p>
              <p>
                Finally, remember the hardware cost noted in the top box: even read-only <code>rdlock()</code> calls must
                atomically increment and decrement a shared <code>__readers</code> word, causing MESI cache-line
                invalidations across cores. For read-heavy data on 32+ cores, sharded locks, seqlocks, or userspace RCU
                eliminate that shared counter bottleneck.
              </p>
            </>
          ),
        },
        {
          id: 'elf-tls-models-and-destructors',
          title: 'Thread-Local Storage: ELF TLS Models, dlopen() Traps & Destructors',
          subtitle: 'How _Thread_local / __thread compiles to %fs offsets vs __tls_get_addr(), and why initial-exec breaks dlopen().',
          tag: 'Compiler & ABI',
          fragments: 2,
          takeaway: 'Compile shared libraries with global-dynamic (or TLSDESC) so dlopen() never exhausts static TLS slots; destructors run in up to PTHREAD_DESTRUCTOR_ITERATIONS (4) passes on thread exit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    ELF TLS Vocabulary: Static vs. Dynamic Access
                  </div>
                  <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong><code>local-exec</code>:</strong> Variable lives in the main executable; compiler emits a
                        fixed compile-time offset from the thread pointer (<code>%fs:-offset</code>). Fastest (1 instruction).
                      </li>
                      <li>
                        <strong><code>initial-exec</code>:</strong> Variable lives in a startup shared library; offset is read
                        from the GOT (<code>@GOTTPOFF</code>) and indexed into the fixed static TLS block inside each TCB.
                      </li>
                    </ul>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong><code>global-dynamic</code> / <code>local-dynamic</code>:</strong> Default for{' '}
                        <code>-fPIC</code> shared libraries; looks up <code>(module_id, offset)</code> via{' '}
                        <code>__tls_get_addr()</code> into the per-thread <strong>DTV (Dynamic Thread Vector)</strong>.
                      </li>
                      <li>
                        <strong><code>TLSDESC</code> (<code>-mtls-dialect=gnu2</code>):</strong> Modern descriptor-based
                        dynamic TLS calling a tiny function pointer per module — nearly as fast as static TLS while staying{' '}
                        <code>dlopen()</code>-safe.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <ElfTlsModelsSvg />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      The dlopen() Static TLS Exhaustion Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      glibc pre-allocates a small <strong>static TLS surplus</strong> (~1664 bytes by default, tuned by{' '}
                      <code>GLIBC_TUNABLES=glibc.rtld.optional_static_tls=...</code>) in every thread’s TCB. If plugins
                      compiled with <code>-ftls-model=initial-exec</code> (common in jemalloc/OpenMP/CUDA) are loaded via{' '}
                      <code>dlopen()</code>, <code>dlopen()</code> fails with:{' '}
                      <code>cannot allocate memory in static TLS block</code>!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      TLS Destructor Order &amp; Re-Creation Loop
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>C++ <code>thread_local</code> destructors run <strong>before</strong> <code>pthread_key_create</code> destructors (via <code>__cxa_thread_atexit</code>) in reverse construction order.</li>
                      <li>POSIX <code>pthread_key_create</code> destructor order is <strong>unspecified</strong> and repeats up to <code>PTHREAD_DESTRUCTOR_ITERATIONS</code> (4) rounds if one destructor sets another key non-NULL!</li>
                      <li>Exiting <code>main()</code> via <code>exit()</code> skips non-main thread TLS destructors (only <code>pthread_exit()</code> runs them).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['_Thread_local', '__thread', 'initial-exec', 'global-dynamic', '__tls_get_addr', 'dlopen', 'pthread_key_create', 'PTHREAD_DESTRUCTOR_ITERATIONS'],
          notes: (
            <>
              <p>
                Read the ELF TLS diagram from left to right to compare how static vs. dynamic models resolve a{' '}
                <code>__thread</code> / <code>_Thread_local</code> address:
              </p>
              <ol>
                <li>
                  <strong>Left box (Static TLS Models — green border):</strong> Both models store TLS data directly inside
                  the fixed static block next to the thread’s TCB (<code>%fs:0</code> on x86-64, <code>tpidr_el0</code> on
                  ARM64). In <code>local-exec</code> (top), the linker knows the exact negative byte offset at link time,
                  emitting a single instruction (<code>mov %fs:-0x18, %eax</code>). In <code>initial-exec</code> (bottom),
                  the shared library loads the static offset from its GOT entry (<code>@GOTTPOFF</code>) and adds it to{' '}
                  <code>%fs</code> — fast, but every <code>initial-exec</code> library consumes scarce static TLS surplus
                  slots, causing <code>dlopen()</code> to fail once those slots fill up.
                </li>
                <li>
                  <strong>Right box (Dynamic TLS Models — purple border):</strong> For <code>-fPIC</code> libraries that may
                  be loaded at runtime via <code>dlopen()</code>, the compiler cannot place variables in the fixed TCB.
                  Instead, <code>global-dynamic</code> calls <code>__tls_get_addr(module_id, offset)</code> (or the newer{' '}
                  <code>TLSDESC</code> indirect call under <code>-mtls-dialect=gnu2</code>), which indexes the thread’s{' '}
                  <strong>Dynamic Thread Vector (DTV)</strong> and allocates the module’s TLS block lazily on first access.
                  <code>local-dynamic</code> optimizes multiple TLS accesses in the same <code>.so</code> by computing the
                  module base pointer once per function.
                </li>
              </ol>
              <p>
                Finally, notice the bottom cards: if you load third-party plugins with <code>dlopen()</code>, avoid{' '}
                <code>initial-exec</code>; and when shutting down threads, remember that <code>exit()</code> terminates
                the process immediately without running TLS destructors for sibling threads, whereas{' '}
                <code>pthread_exit()</code> runs C++ <code>thread_local</code> destructors first and then loops over POSIX{' '}
                <code>pthread_key_create</code> destructors up to 4 times.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mt-fork-and-lab',
      number: '7.1.3',
      title: 'Multithreaded fork() Lock Poisoning, pthread_atfork() & Interactive Lab',
      depth: 'internals',
      summary:
        'Why fork() clones only the calling thread, why pthread_atfork() fails in real dependency graphs, and hands-on simulation of condvars, MT fork(), and FFI.',
      terms: ['multithreaded fork', 'lock poisoning', 'pthread_atfork', 'async-signal-safe', 'posix_spawn'],
      slides: [
        {
          id: 'mt-fork-pthread-atfork-pitfalls',
          title: 'Multithreaded fork() Poisoning & Why pthread_atfork() Fails',
          subtitle: 'POSIX clones only the calling thread; sibling-held locks become permanent tombstones in the child.',
          tag: 'Production Hazard',
          fragments: 1,
          takeaway: 'Never call non-async-signal-safe functions between fork() and execve() in a multithreaded process; replace fork+exec with posix_spawn() or a pre-thread forkserver.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Why pthread_atfork(prepare, parent, child) Breaks
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Global Lock-Order Inversion (ABBA):</strong> Library A registers <code>prepare()</code> acquiring <code>lock_A</code>; Library B registers <code>prepare()</code> acquiring <code>lock_B</code>. Meanwhile a worker thread locks <code>lock_B -&gt; lock_A</code>. Calling <code>fork()</code> deadlocks the <em>parent</em>!</li>
                      <li><strong>C++ / Third-Party Blindness:</strong> You cannot reliably enumerate and re-init <code>std::mutex</code> (unlocking an unowned <code>std::mutex</code> is UB) or third-party allocator/OpenSSL/gRPC pools.</li>
                      <li><strong>No Unregister API:</strong> Unloading a <code>dlopen()</code> plugin without careful cleanup leaves dangling <code>atfork</code> function pointers.</li>
                    </ol>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Safe Production Patterns
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong><code>posix_spawn()</code> / <code>posix_spawnp()</code>:</strong> Performs FD dup/close, signal mask, and <code>execve()</code> via safe kernel clone without running user code on poisoned heaps.</li>
                      <li><strong>Async-signal-safe strictly:</strong> If you must call <code>fork()</code>, execute ONLY async-signal-safe syscalls (<code>close</code>, <code>dup2</code>, <code>execve</code>, <code>_exit</code>) — zero <code>malloc</code>, <code>printf</code>, or PLT lazy resolution (link with <code>-Wl,-z,now</code>!).</li>
                      <li><strong>Zygote / Forkserver:</strong> Fork a single-threaded helper <em>before</em> spawning any threads (Android Zygote, Python 3.14 <code>multiprocessing</code> default).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Hidden PLT Lazy-Binding Lock in fork() Children">
                  Even calling an async-signal-safe function like <code>_exit()</code> or <code>execve()</code> for the
                  <em>very first time</em> in a dynamically linked child with lazy PLT binding triggers{' '}
                  <code>_dl_runtime_resolve()</code>, which acquires <code>ld.so</code>’s internal dynamic-linker mutex!
                  If another thread was inside <code>dlopen()</code> or resolving a symbol during <code>fork()</code>, the
                  child deadlocks inside <code>ld.so</code>. Full RELRO (<code>-Wl,-z,relro,-z,now</code>) eliminates lazy
                  PLT resolution altogether.
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['pthread_atfork', 'ABBA deadlock', 'posix_spawn', 'async-signal-safe', 'RELRO'],
          notes: (
            <>
              <p>
                When a multithreaded process calls <code>fork()</code>, Linux clones <strong>only the calling thread</strong>{' '}
                into the child process. Every other thread simply vanishes mid-execution — along with whatever heap, stdio, or
                library locks it happened to hold, leaving those locks permanently stuck in the child’s copy-on-write memory.
              </p>
              <p>
                Walk through the two cards above to see why the classic workaround fails and what replaces it:
              </p>
              <ul>
                <li>
                  <strong>Left card (<code>pthread_atfork</code> failures):</strong> POSIX originally offered{' '}
                  <code>pthread_atfork(prepare, parent, child)</code> so libraries could lock mutexes before{' '}
                  <code>fork()</code> and unlock them afterward. In practice, composing independent libraries creates global
                  ABBA lock-order inversions in <code>prepare()</code> that freeze the <em>parent</em>, C++{' '}
                  <code>std::mutex</code> cannot be safely unlocked from a child without Undefined Behavior, and unloading
                  plugins leaves dangling callbacks.
                </li>
                <li>
                  <strong>Right card &amp; Callout (Safe alternatives):</strong> Prefer <code>posix_spawn()</code> (which
                  performs file-descriptor actions and <code>execve()</code> safely without running user heap/stdio code in
                  the child) or fork a single-threaded zygote helper before spawning worker threads. If you must call{' '}
                  <code>fork()</code> directly, execute only async-signal-safe syscalls and link with{' '}
                  <code>-Wl,-z,relro,-z,now</code> so lazy PLT symbol resolution cannot acquire <code>ld.so</code>’s lock
                  in the child.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'pthreads-tls-ffi-lab-slide',
          title: 'Interactive Lab: Condvars, Multithreaded fork() & C/Rust FFI',
          subtitle: 'Trigger stolen/spurious wakeups, MT fork() lock poisoning, and FFI ABI/ownership traps hands-on.',
          tag: 'Interactive Lab',
          visual: <PthreadsTlsFfiLab />,
          terms: ['spurious wakeup', 'pthread_atfork', 'posix_spawn', 'Box::into_raw', '#[repr(C)]'],
          notes: (
            <>
              <p>
                Use the three mode buttons at the top of the lab to test each concurrency trap interactively:
              </p>
              <ol>
                <li>
                  <strong>Condvar Wakeups:</strong> Keep <em>Buggy: if (empty)</em> selected, click{' '}
                  <em>1. Producer: push + signal</em>, then <em>2a. Fast Consumer Steals!</em> (or{' '}
                  <em>2b. Spurious Wakeup</em>), and finally <em>3. Resume Consumer 1</em> to watch it crash on an empty
                  queue. Switch to <em>Invariant: while (empty)</em> and repeat to see it re-wait safely.
                </li>
                <li>
                  <strong>MT fork() Trap:</strong> Step through <em>Naive fork()</em> (child hangs on ghost Thread 1’s{' '}
                  <code>malloc</code> lock), <em>pthread_atfork()</em> (parent hits an ABBA deadlock), and{' '}
                  <em>posix_spawn()</em> (clean child execution).
                </li>
                <li>
                  <strong>C ↔ Rust FFI:</strong> Compare <em>Safe Opaque Handle</em> against <em>Panic Across FFI</em>,{' '}
                  <em>Mismatched Free</em>, and <em>Missing #[repr(C)]</em> before diving into Topic 7.2.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-condvar-tls-fork',
          title: 'Retrieval Check: Condvars, TLS Models & MT fork()',
          subtitle: 'Diagnose three classic pthreads production incidents in one scenario.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-throughput C++ plugin loaded via dlopen() uses __thread buffers compiled with -ftls-model=initial-exec, a worker pool waiting on pthread_cond_timedwait() (default attributes), and occasionally calls fork() + printf() before execve()."
              prompt="Which diagnosis accurately identifies the three production failures?"
              options={[
                {
                  id: 'a',
                  label: 'global-dynamic TLS breaks dlopen(); CLOCK_MONOTONIC causes NTP hangs; fork() unmaps the child’s heap immediately',
                  detail: 'global-dynamic uses static TLS slots and monotonic clocks step backward',
                },
                {
                  id: 'b',
                  label: 'initial-exec can fail dlopen() with static TLS exhaustion; default CLOCK_REALTIME timedwait stalls if NTP steps time backward; fork() + printf() risks deadlocking on a sibling-held stdio/malloc lock',
                  detail: 'Fix with global-dynamic/TLSDESC, pthread_condattr_setclock(CLOCK_MONOTONIC), and posix_spawn()',
                },
                {
                  id: 'c',
                  label: 'pthread_cond_wait() requires PTHREAD_MUTEX_RECURSIVE; initial-exec only fails if PTHREAD_DESTRUCTOR_ITERATIONS > 4; pthread_atfork() guarantees printf() is safe',
                  detail: 'Recursive mutexes are required for condition variables',
                },
                {
                  id: 'd',
                  label: 'musl and glibc always allocate 64 MiB stacks per thread, causing dlopen() to fail with ENOMEM',
                  detail: 'Stack size and static TLS surplus are the same region',
                },
              ]}
              correctId="b"
              explanation="Compiling a dlopen()-loaded plugin with -ftls-model=initial-exec consumes scarce static TLS surplus slots in every thread’s TCB and fails once exhausted (use global-dynamic / TLSDESC). Default pthread_cond_timedwait() uses CLOCK_REALTIME, which hangs if NTP steps wall time backward (configure CLOCK_MONOTONIC via pthread_condattr_setclock). Finally, fork() in a multithreaded process clones only the calling thread, so calling printf()/malloc() in the child can deadlock forever on a lock held by an uncloned sibling thread (use posix_spawn() or async-signal-safe syscalls only)."
            />
          ),
          terms: ['initial-exec', 'CLOCK_MONOTONIC', 'multithreaded fork', 'posix_spawn'],
          notes: (
            <p>
              Each of these three failures passes unit tests on a quiet developer laptop and surfaces intermittently under
              production plugin loading, NTP clock slews or backward steps, and concurrent fork/exec load. Keeping
              dynamic TLS (<code>global-dynamic</code> / <code>TLSDESC</code>), monotonic condvar clocks, and{' '}
              <code>posix_spawn()</code> as your defaults prevents all three classes of outages.
            </p>
          ),
        },
      ],
    },
  ],
};
