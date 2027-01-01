import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function StructuredVsUnstructuredSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Unstructured spawn leaking orphan child tasks when parent returns early versus Structured Concurrency nursery awaiting and cancelling all children inside lexical scope"
    >
      <defs>
        <marker id="sc-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="sc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Unstructured Go / Spawn */}
      <rect x="12" y="10" width="400" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Unstructured Spawn (Fire-and-Forget Leak)
      </text>

      <rect x="26" y="48" width="180" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="116" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        handle_req() returns Err!
      </text>

      <path d="M 100 76 L 100 104 L 380 104" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#sc-arr-bad)" />
      <rect x="114" y="90" width="244" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="236" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Child 1 (spawned): ORPHANED FOREVER!
      </text>

      <path d="M 140 76 L 140 144 L 380 144" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" />
      <rect x="154" y="130" width="214" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="261" y="148" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Child 2 panics silently (dropped!)
      </text>

      <text x="26" y="186" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Requires &apos;static lifetimes · leaks sockets &amp; goroutines
      </text>

      {/* Right: Structured Concurrency */}
      <rect x="428" y="10" width="400" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="442" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Structured Concurrency (Nursery / JoinSet)
      </text>

      <rect x="442" y="48" width="372" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeDasharray="5 3" />
      <text x="456" y="67" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        scope / JoinSet {'{'}  (Lexical Lifetime Boundary)
      </text>

      <rect x="462" y="80" width="206" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="565" y="97" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Task 1 fails → propagates Err
      </text>

      <rect x="462" y="114" width="256" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="590" y="131" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Task 2 cancelled &amp; joined before exit
      </text>

      <text x="456" y="159" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'}'} // Parent CANNOT return until Task 1 &amp; Task 2 finish!
      </text>

      <text x="442" y="191" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Zero orphan leaks · safe &amp;T stack borrows · deterministic cleanup
      </text>
    </svg>
  );
}

function DeadlockAndBlockingSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Circular bounded channel send deadlock between two actors and blocking syscall starving 400 queued async tasks on an executor OS thread"
    >
      {/* Left: Bounded Channel Cycle Deadlock */}
      <rect x="12" y="10" width="396" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Bounded Backpressure Cycle Deadlock
      </text>

      <rect x="28" y="54" width="134" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="95" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Actor A</text>
      <text x="95" y="94" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">ch_ab.send().await</text>
      <text x="95" y="112" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">blocked: ch_ab FULL</text>

      <rect x="256" y="54" width="134" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="323" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Actor B</text>
      <text x="323" y="94" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">ch_ba.send().await</text>
      <text x="323" y="112" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">blocked: ch_ba FULL</text>

      <rect x="172" y="58" width="74" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="209" y="73" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">ch_ab [K/K]</text>
      <rect x="172" y="100" width="74" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="209" y="115" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">ch_ba [K/K]</text>

      <rect x="28" y="142" width="362" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="162" fontSize="9.4" fontWeight="650" fill="var(--text)">
        Neither actor can return to its recv() loop!
      </text>
      <text x="40" y="180" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fix: DAG channel topology, select! recv/send, or try_send shed
      </text>

      {/* Right: Blocking on Executor */}
      <rect x="424" y="10" width="404" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="438" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        B. Blocking-on-Executor Starvation (Tokio Worker M0)
      </text>

      <rect x="438" y="48" width="376" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="626" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Worker M0 STUCK in std::fs::read() / std::sync::Mutex (180 ms!)
      </text>
      <text x="626" y="83" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        OS thread M0 sleeps inside kernel; never returns Poll::Pending
      </text>

      <rect x="438" y="104" width="376" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="626" y="126" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        M0 Local RunQ: [Task 1, Task 2, ... Task 412] STARVING (p99 spike!)
      </text>

      <rect x="438" y="150" width="376" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="626" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fix 1: tokio::task::spawn_blocking() → dedicated blocking pool
      </text>
      <text x="626" y="184" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fix 2: Rayon threadpool + oneshot channel for CPU-heavy work
      </text>
    </svg>
  );
}

function ThreadPerCoreSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Work-stealing cross-core cache line bouncing versus thread-per-core shared-nothing shards communicating strictly over wait-free SPSC ring buffers"
    >
      {/* Left: Work-Stealing */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Work-Stealing Shared Heap (Cache Bouncing)
      </text>

      <rect x="26" y="48" width="166" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="109" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Core 0 Worker</text>
      <text x="109" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">steals Task X from C1</text>

      <rect x="220" y="48" width="166" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="303" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Core 1 Worker</text>
      <text x="303" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ran Task X earlier</text>

      <rect x="26" y="120" width="360" height="76" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Shared State + Mutex / Atomics + Cold L1/L2
      </text>
      <text x="206" y="162" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Migrating Task X triggers cross-socket RFO misses
      </text>
      <text x="206" y="180" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Synchronization overhead dominates at &lt;5 µs requests
      </text>

      {/* Right: Thread-per-Core */}
      <rect x="416" y="10" width="412" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="430" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Thread-per-Core Shared-Nothing (Seastar / Glommio)
      </text>

      <rect x="430" y="48" width="164" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="512" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Shard 0 (Pinned Core 0)</text>
      <text x="512" y="85" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">• Local Partition RAM</text>
      <text x="512" y="102" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">• Own io_uring SQ/CQ</text>
      <text x="512" y="119" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">• ZERO Locks / Atomics</text>
      <text x="512" y="138" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">100% L1/L2 cache hit</text>

      <rect x="650" y="48" width="164" height="106" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="732" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">Shard 1 (Pinned Core 1)</text>
      <text x="732" y="85" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">• Local Partition RAM</text>
      <text x="732" y="102" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">• Own io_uring SQ/CQ</text>
      <text x="732" y="119" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">• ZERO Locks / Atomics</text>
      <text x="732" y="138" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">100% L1/L2 cache hit</text>

      <rect x="598" y="80" width="48" height="40" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="622" y="98" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">SPSC</text>
      <text x="622" y="111" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Ring</text>

      <rect x="430" y="166" width="384" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="622" y="185" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cross-core RPC uses N×(N−1) wait-free SPSC rings (Ch 5!)
      </text>
    </svg>
  );
}

function IoUringRingsSvg() {
  return (
    <svg
      viewBox="0 0 840 162"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux io_uring shared memory-mapped Submission Queue and Completion Queue rings between user space and kernel space enabling batched zero-syscall I/O"
    >
      <defs>
        <marker id="ur-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ur-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* User space */}
      <rect x="12" y="10" width="236" height="142" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="130" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">User-Space Shard</text>
      <text x="130" y="52" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">1. Write SQE (op, fd, addr)</text>
      <text x="130" y="72" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">2. store_release(&amp;sq.tail)</text>
      <text x="130" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">4. load_acquire(&amp;cq.tail)</text>
      <text x="130" y="116" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">5. Wake local Future!</text>
      <text x="130" y="138" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">0 syscalls under SQPOLL</text>

      {/* Shared mmap Rings */}
      <rect x="284" y="10" width="272" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="420" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Submission Queue Ring (SQ · mmap)
      </text>
      <text x="420" y="48" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [SQE 0][SQE 1][SQE 2] · SPSC User → Kernel
      </text>
      <text x="420" y="64" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Batches N reads/writes/fsyncs in 1 ring update
      </text>

      <rect x="284" y="88" width="272" height="64" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Completion Queue Ring (CQ · mmap)
      </text>
      <text x="420" y="126" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [CQE: user_data, res] · SPSC Kernel → User
      </text>
      <text x="420" y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Delivers finished bytes (not mere readiness!)
      </text>

      {/* Kernel space */}
      <rect x="592" y="10" width="236" height="142" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="710" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">Linux Kernel (io-wq / NVMe)</text>
      <text x="710" y="56" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">3a. Consume SQEs asynchronously</text>
      <text x="710" y="78" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">3b. DMA directly into fixed bufs</text>
      <text x="710" y="100" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">3c. Async NVMe disk + TCP I/O</text>
      <text x="710" y="124" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">3d. Post CQE &amp; advance cq.tail</text>

      <line x1="248" y1="42" x2="280" y2="42" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ur-arr)" />
      <line x1="556" y1="42" x2="588" y2="42" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ur-arr)" />
      <line x1="592" y1="120" x2="560" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ur-ok)" />
      <line x1="284" y1="120" x2="252" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ur-ok)" />
    </svg>
  );
}

const DIAGNOSTICS_CLI_CODE = `# 1. Rust Tokio: requires tokio "tracing" feature + console_subscriber::init()
RUSTFLAGS="--cfg tokio_unstable" cargo build --release
tokio-console http://127.0.0.1:6669
# Watch columns:
#   BUSY  > 10ms  -> Task held OS worker without .await! (Move to spawn_blocking)
#   WAKES >> POLL -> Spurious wakeups or busy-looping Waker::wake_by_ref()

# 2. Go GMP: inspect parked goroutines & scheduler runq queues live
GODEBUG=schedtrace=1000,scheddetail=1 ./my-service
# Output every 1s:
#   SCHED 4002ms: gomaxprocs=8 idleprocs=0 threads=42 runqueue=128
#   G1984: status=4(chan receive) waitreason="chan receive"  <- leaked consumer!

# 3. Java 21-24 Virtual Threads: verify zero carrier-pinning stalls via JFR
jcmd <pid> JFR.start settings=profile duration=30s filename=vt.jfr
jfr print --events jdk.VirtualThreadPinned vt.jfr
# On JDK 21-23, synchronized{} + socket I/O pins carrier OS threads;
# JDK 24 (JEP 491) unmounts synchronized monitors cleanly without pinning.

# 4. Linux perf & io_uring: measure cross-core cache misses & syscall rates
perf stat -e context-switches,LLC-load-misses,syscalls:sys_enter_io_uring_enter -p <pid>`;

export const structuredConcurrencyAndThreadPerCoreTopic: Topic = {
  id: 'structured-concurrency-and-thread-per-core',
  number: '9.2',
  title: 'Structured Concurrency, Backpressure & Thread-per-Core SOTA',
  summary:
    'Lexical task lifetimes (JoinSet / StructuredTaskScope), Little’s Law queue explosion and reactive backpressure, blocking-on-executor starvation cliffs, live runtime tooling, and Thread-per-Core io_uring engines.',
  status: 'ready',
  sections: [
    {
      id: 'structured-concurrency-and-backpressure',
      number: '9.2.1',
      title: 'Structured Concurrency, Little’s Law & Backpressure',
      depth: 'internals',
      summary:
        'Eliminating orphaned tasks via lexical nurseries, deriving bounded queue latency with Little’s Law, preventing backpressure cycles and blocking-on-executor starvation, and diagnosing live runtimes.',
      prerequisites: ['Topic 9.1 (CSP channels, actors, stackless Futures)', 'Chapter 8 (Tokio, Go GMP, Virtual Threads)'],
      terms: [
        'Structured Concurrency',
        'Nursery / JoinSet',
        "Little's Law (L = λW)",
        'Backpressure',
        'Load Shedding',
        'Blocking-on-Executor Starvation',
      ],
      slides: [
        {
          id: 'unstructured-detached-task-leaks',
          title: 'Structured Concurrency: Ending "Fire-and-Forget" Task Leaks',
          subtitle: 'Why raw go fn() and detached tokio::spawn break error propagation, cancellation, and stack borrowing',
          tag: 'Internals · Lifetime Scoping',
          fragments: 3,
          takeaway:
            'Structured concurrency binds child task lifetimes to a lexical parent scope—guaranteeing zero orphan tasks, automatic sibling cancellation on error, and safe non-static stack borrows.',
          visual: (
            <div className="lab-card">
              <StructuredVsUnstructuredSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">The Detached-Spawn Trap</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unstructured <code>go worker()</code> or <code>tokio::spawn</code> behaves like <code>goto</code>:
                      when a caller times out or returns an error, children continue running unmonitored—leaking DB
                      connections and memory across hours of tail traffic.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Nursery / Scope Invariant</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In Sustrik’s <code>libdill</code>, Smith’s <code>trio</code>, Rust <code>JoinSet</code> /{' '}
                      <code>FuturesUnordered</code>, and Java <code>StructuredTaskScope</code>, control cannot exit the
                      scope block until every child completes or is cancelled and joined.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Safe Non-&apos;static Borrows</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because the parent frame stays alive until all children join, scoped APIs (e.g.,{' '}
                      <code>std::thread::scope</code>, <code>rayon::scope</code>) let workers safely borrow local{' '}
                      <code>&amp;T</code> buffers with zero <code>Arc</code> heap overhead.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Warning on Rust Async Cancellation Subtlety:</strong> In Rust, dropping a{' '}
                <code>tokio::task::JoinSet</code> aborts spawned tasks asynchronously—it sends an abort signal and drops
                the handle, but a spawned task running on another worker thread finishes its current poll (or drop)
                asynchronously! Therefore, true <em>synchronous</em> structured-concurrency guarantees in Rust require
                either intra-task concurrency (<code>join!</code>, <code>FuturesUnordered</code>) or explicitly
                awaiting <code>while set.join_next().await.is_some() {'{}'}</code> after <code>set.shutdown().await</code>.
              </p>
              <Callout kind="research" title="From Dijkstra’s Go-To (1968) to Structured Concurrency (2016–2025)">
                Nathaniel J. Smith (2018, <em>&ldquo;Notes on structured concurrency, or: Go statement considered harmful&rdquo;</em>)
                drew the exact analogy to Edsger Dijkstra’s 1968 <em>goto</em> critique: just as structured{' '}
                <code>if/while</code> loops restored single-entry/single-exit reasoning for sequential control flow,
                nurseries restore tree-shaped call-graph reasoning for concurrent control flow—now standardized in Java’s{' '}
                <code>StructuredTaskScope</code> (JEP 480/505) and Swift <code>TaskGroup</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Notes on structured concurrency, or: Go statement considered harmful',
              authors: 'Nathaniel J. Smith',
              venue: 'vorpus.org / Python Trio Design Essay',
              year: 2018,
              note: 'Popularized nurseries and the control-flow analogy to structured programming.',
            },
          ],
        },
        {
          id: 'littles-law-queueing-and-backpressure',
          title: 'Little’s Law (L = λW) & Bounded Reactive Backpressure',
          subtitle: 'Mathematical proof of why unbounded queues convert temporary load spikes into OOM and multi-second tail latency',
          tag: 'Internals · Queueing Theory',
          takeaway:
            'Under Little’s Law (L = λW), unbounded queues let occupancy L grow without limit whenever arrival rate λ exceeds service rate μ—turning backpressure into an essential latency and memory cap.',
          visual: (
            <Derivation
              title="From Little’s Law (1961) to Bounded Backpressure & Load Shedding"
              revealAllByDefault={false}
              steps={[
                {
                  label: "Little's Law (Distribution-Free Invariant)",
                  tex: 'L = \\lambda \\cdot W',
                  note: 'In any stable system, mean item count L equals mean arrival rate λ multiplied by mean residence time W (holds for arbitrary arrival/service distributions!).',
                },
                {
                  label: 'Unbounded Queue Overload (λ > μ)',
                  tex: '\\lambda > \\mu \\implies L(t) \\approx (\\lambda - \\mu)t \\xrightarrow{t\\to\\infty} \\infty \\implies W(t) = \\frac{L(t)}{\\lambda} \\to \\infty',
                  note: 'If producers push 60k req/s into an unbounded channel/mailbox drained at μ = 50k req/s, backlog grows by 10k items/s: within 30s, L = 300k and queueing delay W reaches 6s before OOM!',
                },
                {
                  label: 'Bounded Capacity B Caps Worst-Case Queue Delay',
                  tex: 'L \\le B \\implies W_{\\text{queue}} \\le \\frac{B}{\\mu}',
                  note: 'Bounding a channel to B = 500 items with service rate μ = 50k/s mathematically bounds worst-case queueing wait to 500 / 50,000 = 10 ms!',
                },
                {
                  label: 'Reactive Backpressure Policies at Boundary B',
                  tex: '\\text{Full}(B) \\implies \\begin{cases} \\text{try\\_send()} \\to \\text{Load Shed (HTTP 429)} \\\\ \\text{send().await} \\to \\text{Throttle Upstream Producer} \\\\ \\text{request}(n) \\to \\text{Credit/Pull Flow Control} \\end{cases}',
                  note: 'Wait-only backpressure propagates stalls upstream; edge ingress proxies MUST convert sustained saturation into fast Load Shedding (LIFO/CoDel/429) so healthy traffic meets SLOs.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Pull Credits vs. Push Saturation:</strong> In Reactive Streams (RSocket, Reactor, Akka Streams,
                HTTP/2 flow-control windows, QUIC <code>MAX_DATA</code>), consumers advertise explicit demand{' '}
                <code>request(n)</code> tokens upstream. A producer may never emit more than <code>n</code> items—turning
                push overload into pull-paced execution.
              </p>
              <Callout kind="production" title="LIFO / CoDel Queueing Under Overload">
                Even with a bounded queue of depth <code>B</code>, FIFO ordering hurts during a burst: every queued
                request waits <code>W = B / μ</code> and likely times out at the client right before it is served
                (<em>goodput collapse</em>). Edge services often shed from the <strong>oldest</strong> head (CoDel /
                deadline-aware drop) or process the newest LIFO arrivals so fresh requests succeed inside their timeout
                budget.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λW',
              authors: 'John D. C. Little',
              venue: 'Operations Research, Vol. 9, No. 3',
              year: 1961,
              note: 'Distribution-free theorem connecting concurrency/queue depth, throughput, and latency.',
            },
          ],
        },
        {
          id: 'bounded-channel-deadlock-and-blocking-starvation',
          title: 'Two Runtime Cliffs: Backpressure Cycles & Blocking Starvation',
          subtitle: 'How bounded channels create circular waits and synchronous OS calls stall hundreds of async peers',
          tag: 'Internals · Failure Cliffs',
          fragments: 3,
          takeaway:
            'Bounded backpressure channels deadlock if actors form a send cycle, and a single blocking syscall or synchronous mutex on an async worker starves every queued task on that OS thread.',
          visual: (
            <div className="lab-card">
              <DeadlockAndBlockingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Circular Backpressure Deadlock</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If Actor A fills <code>ch_ab</code> and blocks on <code>ch_ab.send().await</code> while Actor B
                      simultaneously fills <code>ch_ba</code> and blocks on <code>ch_ba.send().await</code>, neither
                      actor reaches its <code>recv()</code> branch—producing a permanent async deadlock!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Blocking-on-Executor Starvation</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unlike Go’s <code>sysmon</code> (which spawns a fresh <code>M</code> if a syscall stalls), Rust
                      Tokio’s cooperative workers cannot preempt a task running <code>std::fs::read</code>,{' '}
                      <code>getaddrinfo</code>, or CPU-bound Argon2 hashing—freezing the entire worker core!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>Rule of 10–100 µs Poll Budget</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Keep single <code>Future::poll()</code> invocations under ~10–100 µs. Offload blocking FFI/file
                      I/O to <code>tokio::task::spawn_blocking</code>, and offload heavy parallel CPU math to a
                      separate <code>rayon</code> pool bridged via a <code>oneshot</code> channel.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Hidden Blocking Culprits in Async Code:</strong>
              </p>
              <ul>
                <li>
                  <strong>Buffered File I/O on Linux:</strong> Standard <code>std::fs</code> (and even Tokio’s{' '}
                  <code>tokio::fs</code>!) runs POSIX <code>read()</code>/<code>write()</code> inside a{' '}
                  <code>spawn_blocking</code> thread pool because Linux <code>epoll</code> always reports regular files
                  as immediately ready, yet page-cache misses block in disk I/O! True zero-pool async disk I/O requires{' '}
                  <code>io_uring</code> (Section 9.2.2).
                </li>
                <li>
                  <strong><code>std::sync::Mutex</code> Held Across <code>.await</code>:</strong> Holding a blocking OS
                  mutex guard across an <code>.await</code> point risks single-worker re-entrancy deadlock if the resumed
                  task on the same thread attempts to lock the same mutex—hence why Tokio’s async-aware{' '}
                  <code>tokio::sync::Mutex</code> yields instead of parking the OS thread.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'diagnostics-tokio-console-and-go-sched',
          title: 'Live Diagnostics: tokio-console, GODEBUG, JFR & perf',
          subtitle: 'Proving executor starvation, leaked tasks, and Virtual Thread carrier pinning on live production nodes',
          tag: 'Internals · Production Tooling',
          takeaway:
            'Instrument async runtimes directly: tokio-console BUSY time exposes blocking polls, GODEBUG=schedtrace exposes parked channel leaks, and JFR VirtualThreadPinned catches monitor stalls.',
          visual: (
            <CodeWalkthrough
              title="Live Async Runtime Observability & Starvation Triage Commands"
              filename="async_triage.sh"
              language="bash"
              code={DIAGNOSTICS_CLI_CODE}
              steps={[
                {
                  title: 'Rust tokio-console (BUSY vs. IDLE Time)',
                  lines: [1, 2, 3, 4, 5, 6],
                  tag: 'Rust / Tokio',
                  explanation:
                    'Requires enabling Tokio’s "tracing" feature and calling console_subscriber::init() in main() so the binary serves gRPC telemetry on port 6669. tokio-console then exposes any task with high BUSY time (>10 ms in one poll) or spin-polling (WAKES >> POLL).',
                },
                {
                  title: 'Go GODEBUG=schedtrace (Leaked Goroutines)',
                  lines: [8, 9, 10, 11, 12],
                  tag: 'Go GMP',
                  explanation:
                    'schedtrace prints runqueue backlog and thread counts every 1000ms. Combining with /debug/pprof/goroutine?debug=2 reveals thousands of goroutines stuck in "chan receive" due to unclosed channels.',
                },
                {
                  title: 'Java JFR VirtualThreadPinned Event',
                  lines: [14, 15, 16, 17, 18],
                  tag: 'JVM Loom',
                  explanation:
                    'Java Flight Recorder captures jdk.VirtualThreadPinned whenever a virtual thread blocks while pinned to its OS carrier thread (fixed for synchronized monitors in JDK 24 JEP 491, though JNI native frames still pin).',
                },
                {
                  title: 'Linux perf Context Switches & io_uring',
                  lines: [20, 21],
                  tag: 'Kernel Telemetry',
                  explanation:
                    'perf stat verifies whether an async service actually avoids OS context switches and LLC cache misses, and counts io_uring_enter syscalls per second.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through the Four Runtime Observability Tools:</strong> Each command above pinpoints a
                different failure mode from Section 9.2.1: (1) <code>tokio-console</code> flags individual{' '}
                <code>Future::poll()</code> calls whose <code>BUSY</code> time exceeds ~10 ms (proving a task blocked an
                executor OS thread without yielding) or whose <code>WAKES &gt;&gt; POLL</code> reveals spurious wake
                loops; (2) <code>GODEBUG=schedtrace=1000</code> + <code>/debug/pprof/goroutine?debug=2</code> catches
                goroutines parked permanently in <code>chan receive</code>; (3) Java Flight Recorder’s{' '}
                <code>jdk.VirtualThreadPinned</code> pinpoints carrier starvation; and (4) <code>perf stat</code>{' '}
                verifies context-switch and <code>io_uring_enter</code> rates.
              </p>
              <Callout kind="production" title="Postmortem Pattern: Synchronous DNS / TLS Cert Reload on Async Loop">
                A classic production outage occurs when an async service calls libc <code>getaddrinfo()</code> (which
                blocks synchronously reading <code>/etc/resolv.conf</code> + UDP DNS) or loads a large TLS bundle via{' '}
                <code>std::fs::read</code> inside an async request path during a DNS hiccup. All 8 Tokio worker threads
                freeze on DNS retries, health-check endpoints stop responding to Kubernetes probes, and the pod is
                restarted in a cascade—even at 5% CPU utilization!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-backpressure-and-starvation',
          title: 'Diagnostic Check: Little’s Law & Executor Starvation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.1',
          takeaway:
            'Synchronous blocking work inside an async worker thread prevents Poll::Pending from yielding the carrier OS thread, starving all ready peers on that worker.',
          visual: (
            <CheckQuestion
              scenario="An 8-core Rust Tokio service normally serves 40,000 req/s at 2 ms p99 latency. After shipping a feature that parses 4 MiB JSON payloads synchronously inside an async handler (120 ms CPU per payload) whenever a feature flag fires, unrelated /healthz probes time out at 2,000 ms while CPU stays near 35%."
              prompt="Why do unrelated /healthz probes time out even though /healthz takes 0.05 ms and 65% of cluster CPU appears idle?"
              options={[
                {
                  id: 'a',
                  label: 'The 120 ms sync parse hogs worker threads without yielding at .await',
                  detail: 'Queued tasks on busy workers starve until the synchronous poll finishes.',
                },
                {
                  id: 'b',
                  label: 'Little’s Law forces /healthz latency up whenever any queue is bounded',
                  detail: 'Bounded mpsc channels stall unrelated TCP sockets across the kernel.',
                },
                {
                  id: 'c',
                  label: 'Tokio’s epoll reactor drops incoming /healthz readiness events on load',
                  detail: 'The Linux kernel discards edge-triggered events above 10,000 sockets.',
                },
                {
                  id: 'd',
                  label: 'Rust’s Pin<!Unpin> guard locks the worker thread during JSON allocation',
                  detail: 'Pinned futures disable work-stealing across all 8 cores simultaneously.',
                },
              ]}
              correctId="a"
              explanation="Because Tokio uses cooperative stackless futures, a worker thread cannot switch away from a task until its poll() returns Poll::Pending (at an .await). A 120 ms synchronous JSON parse holds that worker OS thread hostage; if a few requests land across workers (or /healthz sits in a busy worker's LIFO/local queue while work-stealing lags), /healthz starves behind multi-hundred-millisecond polls. Offloading heavy CPU parsing to Rayon or spawn_blocking keeps poll() under 100 µs."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Connecting Low Aggregate CPU to 2,000 ms Timeouts:</strong> Because Tokio uses cooperative
                stackless futures, an OS worker thread cannot preempt a running <code>Future::poll()</code> until it
                returns <code>Poll::Pending</code> at an <code>.await</code>. When 3 of 8 workers run a 120 ms
                synchronous JSON parse, cluster CPU averages ~35–40%, yet every <code>/healthz</code> task sitting in
                those busy workers’ local queues stalls behind the 120 ms parses (Option A).
              </p>
              <p>
                Options B, C, and D misstate runtime internals: bounded channels don’t throttle unrelated handlers,{' '}
                <code>epoll</code> doesn’t drop sockets at 10k connections, and <code>Pin&lt;!Unpin&gt;</code> never
                disables work-stealing across cores. Offload CPU-heavy parsing to <code>rayon</code> or{' '}
                <code>spawn_blocking</code> so polls stay under 100 µs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'thread-per-core-io-uring-sota',
      number: '9.2.2',
      title: 'Thread-per-Core Engines, io_uring & Shared-Nothing SOTA',
      depth: 'sota',
      summary:
        'Eliminating cross-core cache bouncing and lock contention with Thread-per-Core shared-nothing architectures (Seastar, ScyllaDB, Redpanda, Glommio), Linux io_uring SQ/CQ rings, and choosing between Work-Stealing and Shared-Nothing.',
      prerequisites: ['Section 9.2.1 (structured concurrency, backpressure, blocking cliffs)', 'Chapter 5 (SPSC rings)', 'Chapter 8 (work-stealing)'],
      terms: [
        'Thread-per-Core (Shared-Nothing)',
        'Shard',
        'io_uring',
        'Submission Queue (SQ) / Completion Queue (CQ)',
        'IORING_SETUP_SQPOLL',
        'Work-Skew Cliff',
      ],
      slides: [
        {
          id: 'work-stealing-vs-thread-per-core',
          title: 'Work-Stealing vs. Thread-per-Core Shared-Nothing',
          subtitle: 'Trading dynamic load-balancing for zero locks, zero RFO cache bouncing, and 100% L1/L2 locality',
          tag: 'State of the Art · Architecture',
          fragments: 3,
          takeaway:
            'Thread-per-Core pins one event loop per CPU core with partitioned memory and SPSC inter-core rings—eliminating mutexes and cross-core cache invalidations at microsecond request scales.',
          visual: (
            <div className="lab-card">
              <ThreadPerCoreSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Why Work-Stealing Hits a Ceiling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In high-IOPS engines (NVMe storage, 100 Gbps brokers), stealing tasks across cores evicts warm L1/L2
                      cache lines and forces shared index/buffer structures through <code>atomic</code> RFO coherence
                      traffic across NUMA sockets.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Shared-Nothing Sharding</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Seastar</strong> (ScyllaDB, Redpanda) and Rust <strong>Glommio / Monoio</strong> pin
                      exactly 1 OS thread per core (<code>sched_setaffinity</code>). Each shard owns a slice of RAM,
                      disk ranges, and NIC queues—mutating local data with <em>non-atomic</em> instructions!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">N×(N−1) SPSC Cross-Core Mesh</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When Shard 0 needs a key owned by Shard 3, it pushes an RPC message onto a dedicated{' '}
                      <strong>wait-free SPSC ring</strong> (Chapter 5!) with shadow-cached indices—zero CAS retries and
                      predictable cache-line transfers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Real Production Lineage:</strong> ScyllaDB rewrote Apache Cassandra’s multi-threaded JVM architecture
                into C++20 <strong>Seastar</strong> shards, eliminating GC pauses, lock contention on memtables, and
                cross-core cache thrashing—sustaining millions of IOPS per node with sub-millisecond p99 tail latency.
                Redpanda applied the identical Seastar shared-nothing model to Kafka-compatible streaming logs, while Rust
                runtimes <strong>Glommio</strong> (Datadog) and <strong>Monoio</strong> (ByteDance) bring thread-per-core{' '}
                <code>!Send</code> futures and <code>io_uring</code> to Rust.
              </p>
              <Callout kind="invariant" title="Futures Do Not Need Send in Thread-per-Core! (Plus HFT Kernel Isolation)">
                In Tokio’s <code>multi_thread</code> work-stealing runtime, every spawned task must implement{' '}
                <code>Send</code> (and shared state needs <code>Arc&lt;Mutex&lt;T&gt;&gt;</code>) because any worker can
                steal the task. In a Thread-per-Core engine, tasks never migrate between cores—so shared shard state uses
                fast, non-atomic <code>Rc&lt;RefCell&lt;T&gt;&gt;</code>! For HFT and sub-10 µs data planes, pinning with{' '}
                <code>sched_setaffinity</code> alone is insufficient: pair it with Linux boot/sysfs core isolation (
                <code>isolcpus</code>, <code>nohz_full</code>, <code>rcu_nocbs</code>, and NIC/NVMe{' '}
                <code>/proc/irq/*/smp_affinity</code> steering) so kernel ticks, RCU callbacks, and softirqs never preempt
                pinned shards.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Seastar: High Performance Server Application Framework (Shard-per-Core Architecture)',
              authors: 'Avi Kivity, Glauber Costa, et al.',
              venue: 'ScyllaDB Technical Architecture',
              year: 2015,
              note: 'C++ asynchronous shared-nothing shard-per-core engine powering ScyllaDB and Redpanda.',
            },
          ],
        },
        {
          id: 'io-uring-completion-rings-internals',
          title: 'Linux io_uring Internals: True Async Completion Rings',
          subtitle: 'Replacing epoll readiness syscalls and blocking buffered file I/O with mmap SQ/CQ SPSC rings',
          tag: 'State of the Art · Kernel I/O',
          takeaway:
            'io_uring shares lockless mmap Submission and Completion rings between user space and kernel—supporting true async disk + socket I/O with batched or zero-syscall SQPOLL submission.',
          visual: (
            <div className="lab-card">
              <IoUringRingsSvg />
              <SequenceDiagram
                title="epoll Readiness Loop vs. io_uring Completion Pipeline"
                actors={[
                  { id: 'app', label: 'Async Shard', sublabel: 'Pinned Core 0' },
                  { id: 'ring', label: 'SQ / CQ mmap', sublabel: 'Shared Ring' },
                  { id: 'kern', label: 'Linux Kernel', sublabel: 'NVMe + TCP' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'kern',
                    label: 'Legacy epoll: epoll_wait() + read() + pread()',
                    kind: 'fault',
                    cost: '2–3 syscalls',
                    detail:
                      'epoll only reports readiness for sockets (requiring a second read() syscall) and does NOT work asynchronously for regular disk files—forcing blocking pread() onto helper thread pools.',
                  },
                  {
                    from: 'app',
                    to: 'ring',
                    label: 'io_uring: enqueue N SQEs + store_release(sq.tail)',
                    cost: '~0 syscalls',
                    detail:
                      'Application writes Submission Queue Entries (read, write, fsync, recv) into pre-mapped user/kernel shared memory using fixed pre-registered fd indices (IOSQE_FIXED_FILE) and DMA buffers.',
                  },
                  {
                    from: 'ring',
                    to: 'kern',
                    label: 'Kernel (or SQPOLL thread) executes async DMA',
                    cost: 'True Async',
                    detail:
                      'With IORING_SETUP_SQPOLL, a kernel poller thread consumes SQEs without even invoking io_uring_enter()! NVMe disk and socket completions run asynchronously end-to-end.',
                  },
                  {
                    from: 'kern',
                    to: 'app',
                    label: 'Kernel posts CQE → app reads cq.tail & wakes Future',
                    kind: 'return',
                    cost: 'Completion',
                    detail:
                      'Once bytes have actually landed in the registered buffer, the kernel posts a Completion Queue Entry (user_data = task_ptr, res = bytes_read). No extra read() syscall is needed!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Readiness (<code>epoll</code>) vs. Completion (<code>io_uring</code>) Buffer Ownership:</strong>{' '}
                In readiness-based <code>epoll</code>, the application passes a buffer slice only during the{' '}
                <code>read()</code> syscall—meaning dropping a future never exposes a kernel DMA buffer. In{' '}
                completion-based <code>io_uring</code>, the kernel holds a pointer to the buffer while the SQE is
                in-flight! If a Rust future holding an inline stack buffer were dropped mid-I/O, the kernel could DMA into
                freed stack memory (Use-After-Free!). Therefore, safe Rust <code>io_uring</code> wrappers (
                <code>tokio-uring</code>, <code>monoio</code>, <code>glommio</code>) require{' '}
                <strong>ownership-passing APIs</strong> (<code>Buf</code> moved into the kernel until the CQE returns
                it) or pre-registered ring-owned buffer pools.
              </p>
              <Callout kind="pitfall" title="io_uring Security Surface & Container Seccomp Defaults">
                Because <code>io_uring</code> bypasses traditional per-syscall entry hooks (and early kernel versions had
                several privilege-escalation CVEs in kernel worker threads), Docker, Kubernetes default seccomp profiles,
                and Android disabled <code>io_uring_setup</code> by default—requiring explicit seccomp allowlisting in
                hardened multi-tenant clouds while thriving on dedicated storage/data-plane nodes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Efficient IO with io_uring',
              authors: 'Jens Axboe',
              venue: 'Linux Kernel Design Paper (kernel.dk)',
              year: 2019,
              note: 'Introduces Linux’s dual-ring shared-memory completion I/O interface.',
            },
          ],
        },
        {
          id: 'sota-architecture-decision-matrix',
          title: 'Production Runtime Decision Matrix & The Work-Skew Cliff',
          subtitle: 'Choosing between Go GMP, Rust Tokio, Java 24 Virtual Threads, and Thread-per-Core SOTA',
          tag: 'State of the Art · Synthesis',
          takeaway:
            'Thread-per-Core wins at uniform microsecond IOPS and cache-sensitive storage/brokers, whereas Work-Stealing wins when request CPU costs vary wildly (work skew) or business logic shares mutable state.',
          visual: (
            <div className="lab-card">
              <div className="panel-box" style={{ padding: '0.6rem 0.75rem', overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>Runtime Model</th>
                      <th>Task Frame</th>
                      <th>Preemption</th>
                      <th>Disk / Net I/O</th>
                      <th>Cross-Core Sharing</th>
                      <th>Best Production Fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Go GMP</td>
                      <td>~2 KiB stackful</td>
                      <td>Async signal (1.14+)</td>
                      <td>epoll + OS pool</td>
                      <td>Channels / Mutex</td>
                      <td>General microservices, RPC gateways</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Java 24 Loom</td>
                      <td>Heap stack-chunks</td>
                      <td>Yield on I/O + JEP 491</td>
                      <td>epoll / virtualized</td>
                      <td>Shared heap + locks</td>
                      <td>Legacy blocking JDBC/HTTP stacks at scale</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Rust Tokio</td>
                      <td>~64–256 B stackless</td>
                      <td>Cooperative (.await)</td>
                      <td>epoll + spawn_blocking</td>
                      <td>Send + Arc/Channels</td>
                      <td>Mixed-latency proxies, skewed CPU/IO tails</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>Seastar / Glommio</td>
                      <td>Stackless / Arena</td>
                      <td>Cooperative (shard)</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 650 }}>io_uring (true async)</td>
                      <td>N×(N−1) SPSC rings</td>
                      <td>DBs (Scylla), Brokers (Redpanda), HFT</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <MetricChart
                title="Representative Per-Core Cross-Socket Cache Misses (1M Uniform 4 KiB Ops/s)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Work-Stealing + Shared Concurrent HashMap',
                    sublabel: 'Tasks migrate cores; CAS + lock lines bounce across sockets',
                    value: 100,
                    displayValue: '100% (baseline RFO misses)',
                    tone: 'danger',
                  },
                  {
                    label: 'Work-Stealing + Tokio LIFO Slot Pinning',
                    sublabel: 'Recent wake stays local unless stolen by idle sibling',
                    value: 38,
                    displayValue: '~38% (steal-rate dependent)',
                    tone: 'warn',
                  },
                  {
                    label: 'Thread-per-Core Shard + SPSC + io_uring',
                    sublabel: 'Partitioned keyspace; zero locks & zero task migration',
                    value: 8,
                    displayValue: '~8% (cross-shard RPC only)',
                    tone: 'ok',
                  },
                ]}
                footnote="Caveat — The Work-Skew Cliff: if 5% of keys drive 80% of CPU work (hot shard), Thread-per-Core cannot steal work from Core 3 onto idle Core 7 without application-level re-sharding—causing Core 3 to saturate while total CPU reads <20%!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>The Work-Skew Cliff (When NOT to Use Thread-per-Core):</strong> A Staff engineer’s most important
                check before adopting Seastar/Glommio is <em>partition skew</em>. Work-stealing schedulers (Chapter 8)
                automatically rebalance when one request runs 10 ms of regex/compression while 99 requests take 50 µs.
                Shared-nothing engines forbid cross-core task stealing by design—so a single hot tenant key or heavy
                query on Shard 3 queues behind itself while Cores 0–2 and 4–7 sit 100% idle!
              </p>
              <Callout kind="research" title="2024–2026 Frontier: Hybrid Shard-Aware Executors & JDK 24 JEP 491">
                Modern systems increasingly blend both worlds: (1) <strong>Java 24 (JEP 491, 2025)</strong> eliminated{' '}
                <code>synchronized</code> monitor carrier-pinning so millions of Virtual Threads scale cleanly on legacy
                libraries; (2) <strong>Tokio</strong> pairs a core-sticky <em>LIFO slot</em> with bounded work-stealing;
                and (3) <strong>Seastar / ScyllaDB</strong> added shard-level CPU/I/O schedulers (isolation classes) so
                compaction background tasks cannot starve foreground query shards.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-thread-per-core-sota',
          title: 'Diagnostic Check: Thread-per-Core vs. Work-Stealing & io_uring',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.2',
          takeaway:
            'Thread-per-Core eliminates cross-core cache bouncing and requires completion-based io_uring for non-blocking disk I/O, but cannot automatically rebalance skewed CPU hotspots across cores.',
          visual: (
            <CheckQuestion
              scenario="A team migrates a multi-tenant SQL analytics engine (where 2% of analytical queries burn 400 ms of CPU aggregation and 98% take 0.5 ms) from a Tokio multi_thread work-stealing pool onto a strict Thread-per-Core shared-nothing runtime partitioned by tenant_id."
              prompt="Under a skewed burst where 6 heavy queries arrive for tenants hashed onto Shard 2, what happens compared to work-stealing?"
              options={[
                {
                  id: 'a',
                  label: 'The SPSC inter-core rings automatically migrate excess queries to Shard 5',
                  detail: 'Shared-nothing rings act as work-stealing deques whenever queues grow.',
                },
                {
                  id: 'b',
                  label: 'io_uring IORING_SETUP_SQPOLL balances Shard 2 CPU across idle cores',
                  detail: 'Kernel poller threads execute user-space SQL aggregations on free CPUs.',
                },
                {
                  id: 'c',
                  label: 'Stackless Futures split the 400 ms CPU loop automatically every 100 µs',
                  detail: 'Rust compilers insert preemption yield points inside synchronous loops.',
                },
                {
                  id: 'd',
                  label: 'Shard 2 saturates while idle cores cannot steal its heavy local queries',
                  detail: 'Shared-nothing forbids stealing, causing head-of-line latency on Shard 2.',
                },
              ]}
              correctId="d"
              explanation="Thread-per-Core engines intentionally pin tasks and state to one core to eliminate locks and RFO cache bouncing. Because Shard 2 owns those tenants' memory with non-thread-safe (!Send) structures, idle cores cannot steal its queued 400 ms CPU queries. Without explicit scatter-gather sub-task splitting or work-stealing offload (e.g., Rayon), Shard 2 suffers severe head-of-line blocking even while other cores sit idle."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Work-Skew Exposes Shared-Nothing Limits:</strong> Options A, B, and C attribute magic
                work-stealing behavior to mechanisms that lack it: SPSC inter-core rings only forward explicit RPCs,{' '}
                <code>io_uring SQPOLL</code> runs kernel I/O submissions rather than user SQL code, and stackless futures
                only yield at explicit <code>.await</code> points. Because Shard 2 owns its tenants’ memory via
                non-thread-safe (<code>!Send</code>) structures, idle shards cannot steal its 400 ms queries (Option D).
              </p>
              <p>
                <strong>Architectural Takeaway:</strong> Use Thread-per-Core + <code>io_uring</code> when work per shard
                is small, uniform, and I/O/cache-bound (storage engines, message brokers, L7 proxies); use Work-Stealing
                (or hybrid shard + worker offload) when task durations are skewed or unpredictable.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
