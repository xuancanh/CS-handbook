import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function GoGmpTopologySvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Go GMP scheduler architecture showing P logical processors with 1-slot runnext and 256-slot local runq bound to M OS threads executing 2 KiB G goroutines, backed by Global Run Queue and epoll netpoller"
    >
      <defs>
        <marker id="gmp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="gmp-steal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="gmp-io" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* P0 */}
      <rect x="14" y="12" width="256" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        P0 (Processor Context)
      </text>
      <rect x="28" y="42" width="228" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="142" y="60" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        runnext: G7 (1-slot LIFO cache)
      </text>
      <rect x="28" y="76" width="228" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="142" y="96" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        runq[256]: [G1, G2, G3, G4]
      </text>
      <rect x="28" y="116" width="228" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="142" y="136" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        M0 (OS Thread) ↔ G0 (2 KiB stack)
      </text>

      {/* P1 */}
      <rect x="292" y="12" width="256" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="306" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        P1 (Idle → Steals Half of P0!)
      </text>
      <rect x="306" y="42" width="228" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="60" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        runnext: nil
      </text>
      <rect x="306" y="76" width="228" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="420" y="96" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        runq[256]: [] → steals n/2 = 2!
      </text>
      <rect x="306" y="116" width="228" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="420" y="136" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        M1 (OS Thread) polling findRunnable()
      </text>

      {/* Steal arrow P1 -> P0 */}
      <path d="M 304 92 L 258 92" fill="none" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#gmp-steal)" />

      {/* Right Column: GRQ + Netpoller + Syscall Handoff */}
      <rect x="568" y="12" width="258" height="66" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="582" y="32" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        GRQ (Global Run Queue · Mutex)
      </text>
      <text x="582" y="50" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Checked every 61st tick + overflow
      </text>
      <text x="582" y="66" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        runqput() spills half (128) here
      </text>

      <rect x="568" y="90" width="258" height="70" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="582" y="110" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Netpoller (epoll / kqueue / IOCP)
      </text>
      <text x="582" y="128" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Parked I/O goroutines wake non-blocking
      </text>
      <text x="582" y="145" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        netpoll(0) injects ready Gs to runq
      </text>

      {/* Bottom: Syscall Handoff strip */}
      <rect x="14" y="174" width="812" height="42" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="192" fontSize="10" fontWeight="700" fill="var(--text)">
        Blocking C / OS Syscall Handoff:
      </text>
      <text x="218" y="192" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        If G0 blocks in read() / cgo, M0 keeps G0, detaches P0 (handoffp), and M2 takes P0!
      </text>
      <text x="28" y="208" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Thus N (OS threads M) can exceed GOMAXPROCS (P) during blocking syscalls while active CPU threads stay ≤ P.
      </text>
    </svg>
  );
}

function TokioWorkerSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Rust Tokio multi_thread worker showing 1-slot lifo_slot capped at 3 polls, 256-slot local queue, global injection queue, and separate spawn_blocking pool"
    >
      {/* Left: Async Worker Core */}
      <rect x="14" y="12" width="496" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="28" y="33" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Tokio Worker Thread (Stackless Future::poll Loop)
      </text>

      <rect x="28" y="46" width="222" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="139" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        lifo_slot (1 Task · 0 Atomics)
      </text>
      <text x="139" y="81" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Capped at 3 consecutive LIFO polls!
      </text>

      <rect x="266" y="46" width="228" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="380" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Local Ring Queue [256 slots]
      </text>
      <text x="380" y="81" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Work-stealing steals n/2 tasks FIFO
      </text>

      <rect x="28" y="104" width="466" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="261" y="121" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Cooperative Budget (coop = 128 ops/poll): Ready channels yield before starving epoll
      </text>
      <text x="261" y="136" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Global Injection Queue checked every ~31–61 ticks (prevents spawned task starvation)
      </text>

      <rect x="28" y="154" width="466" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="261" y="175" textAnchor="middle" fontSize="9.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--danger)">
        NO signal preemption! Blocking mutex / CPU &gt; 1ms freezes this Worker OS thread!
      </text>

      {/* Right: Injection + Blocking Pool */}
      <rect x="528" y="12" width="298" height="86" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="542" y="33" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Global Injection Queue
      </text>
      <text x="542" y="53" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        External tokio::spawn() &amp; overflow
      </text>
      <text x="542" y="72" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tasks = intrusive RawTask alloc (~128 B)
      </text>

      <rect x="528" y="112" width="298" height="88" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="542" y="133" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        spawn_blocking Pool (Up to 512 Threads)
      </text>
      <text x="542" y="153" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Dedicated OS pool for sync FFI, std::fs,
      </text>
      <text x="542" y="171" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        compression, or heavy CPU loops (Ch 9).
      </text>
    </svg>
  );
}

function JavaLoomContinuationSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Java Virtual Thread mounting a heap Continuation StackChunk onto a ForkJoinPool carrier OS thread and unmounting cleanly onto the JVM heap when blocked on socket I/O"
    >
      <defs>
        <marker id="loom-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="loom-park" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* State A: Mounted */}
      <rect x="12" y="12" width="396" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="26" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        1. Mounted: VirtualThread Runs on Carrier Thread
      </text>
      <rect x="28" y="48" width="164" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="110" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Carrier OS Thread #0
      </text>
      <text x="110" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (ForkJoinPool worker)
      </text>
      <rect x="40" y="98" width="140" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="110" y="116" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        VT #42 Frames
      </text>
      <text x="110" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        handleReq() → sql()
      </text>

      <rect x="216" y="48" width="176" height="106" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="304" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ForkJoinPool Queue
      </text>
      <text x="304" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [VT #43, VT #44, VT #45]
      </text>
      <text x="304" y="112" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FIFO asyncMode = true
      </text>
      <text x="304" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        P = availableProcessors()
      </text>

      <rect x="28" y="166" width="364" height="28" rx="5" fill="var(--ok-soft)" />
      <text x="210" y="184" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        No stack-copy syscall: normal JIT speed while mounted
      </text>

      {/* State B: Unmounted on I/O */}
      <rect x="432" y="12" width="396" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="446" y="33" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Blocking JDK I/O: Continuation.yield() Unmounts!
      </text>

      <rect x="448" y="48" width="170" height="106" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="533" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Carrier OS Thread #0
      </text>
      <text x="533" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FREE immediately!
      </text>
      <rect x="460" y="98" width="146" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="533" y="116" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Now runs VT #43
      </text>
      <text x="533" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        zero OS blocking!
      </text>

      <rect x="642" y="48" width="170" height="106" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="727" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        JVM Heap (GC)
      </text>
      <rect x="654" y="82" width="146" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="727" y="102" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        VT #42 StackChunk
      </text>
      <text x="727" y="118" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Frozen Java frames
      </text>
      <text x="727" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Poller wakes on epoll
      </text>

      <line x1="618" y1="104" x2="640" y2="104" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#loom-park)" />

      <rect x="448" y="166" width="364" height="28" rx="5" fill="var(--purple-soft)" />
      <text x="630" y="184" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">
        1M+ VirtualThreads fit in heap (~few hundred B – few KiB each)
      </text>
    </svg>
  );
}

export const productionRuntimesGoTokioLoomTopic: Topic = {
  id: 'production-runtimes-go-tokio-loom',
  number: '8.2',
  title: 'Production Runtimes: Go GMP, Rust Tokio & Java Virtual Threads',
  summary:
    'How real-world M:N schedulers adapt work stealing for async I/O fairness, stackful vs. stackless continuations, cgroup GOMAXPROCS CFS throttling, JDK 24 JEP 491, and live profiling.',
  status: 'ready',
  sections: [
    {
      id: 'go-gmp-and-tokio-internals',
      number: '8.2.1',
      title: 'Go GMP Scheduler & Rust Tokio multi_thread Internals',
      depth: 'internals',
      summary:
        'Go’s G/M/P topology, runnext + schedtick%61 fairness, batch n/2 stealing, SIGURG async preemption, Tokio’s lifo_slot + cooperative budget, and container GOMAXPROCS CFS throttling.',
      prerequisites: [
        'Sec 5.1.1: M:N Scheduling & Work/Span',
        'Sec 5.1.2: Chase–Lev Deques & Atomics',
        'Ch 3: Futexes & Cache-Line Contention',
      ],
      terms: [
        'Go GMP',
        'runnext',
        'sysmon',
        'Async Preemption (SIGURG)',
        'Tokio lifo_slot',
        'Cooperative Budget',
        'CFS Quota Throttling',
        'GOMAXPROCS',
      ],
      slides: [
        {
          id: 'go-gmp-architecture',
          title: 'Go GMP Architecture: Decoupling G, M, and P',
          subtitle: 'Why Go inserts a logical Processor (P) between Goroutines (G) and OS Threads (M)',
          tag: 'Internals · Go Runtime',
          fragments: 3,
          takeaway:
            'P holds the local 256-slot runq and allocator mcache, allowing an M blocked in an OS syscall to hand off P to another M without losing CPU cache locality.',
          visual: (
            <div className="lab-card">
              <GoGmpTopologySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>G (Goroutine · ~2 KiB)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Stackful user coroutine starting at <strong>2 KiB</strong> contiguous stack, dynamically copied
                      2× on overflow (<code>morestack</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>P (Processor · GOMAXPROCS)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Logical execution token holding <code>runnext</code> (1-slot LIFO), <code>runq[256]</code>, and
                      lock-free per-P heap <code>mcache</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>M (Machine · OS Thread)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Kernel thread scheduled by OS CFS. Must acquire a <code>P</code> to execute Go code; detaches{' '}
                      <code>P</code> during blocking syscalls.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before Go 1.1 (2013), Go used only <code>G</code> and <code>M</code> with a single global mutex-protected
                runqueue—suffering severe lock contention and forcing every sleeping syscall thread to retain its{' '}
                <code>mcache</code> memory cache. Adding <strong><code>P</code></strong> (Dmitry Vyukov’s scalable Go
                scheduler design) solved both problems:
              </p>
              <ul>
                <li>
                  Memory allocator caches (<code>mcache</code>) and local <code>runq</code>s live on <code>P</code>, so
                  only <code>GOMAXPROCS</code> caches exist even if 500 OS threads <code>M</code> block in cgo/disk
                  syscalls.
                </li>
                <li>
                  Because <code>P</code> owns a fixed <code>runq[256]</code> array (modified locally by its bound{' '}
                  <code>M</code>), overflowing tasks spill half the local queue (128 tasks) in a single batch to the
                  mutex-protected Global Run Queue (<code>GRQ</code>), avoiding heap-allocated dynamic resizing and SMR!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'go-schedule-and-preemption',
          title: 'Go schedule() Pipeline, Batch Stealing & SIGURG Preemption',
          subtitle: 'How Go balances LIFO cache locality, GRQ anti-starvation, and tight-loop preemption',
          tag: 'Internals · Go Scheduling Loop',
          takeaway:
            'Go checks GRQ every 61st tick, checks runnext before runq, steals half (n/2) of a victim’s runq, and uses SIGURG (Go 1.14+) to preempt tight CPU loops after 10 ms.',
          visual: (
            <SequenceDiagram
              title="Go runtime.schedule() & sysmon Preemption Lifecycle"
              actors={[
                { id: 'P0', label: 'M0 / P0', sublabel: 'Local Worker' },
                { id: 'GRQ', label: 'GRQ / Netpoll', sublabel: 'Global + epoll' },
                { id: 'P1', label: 'Victim P1', sublabel: 'runq[256]' },
                { id: 'SYSMON', label: 'sysmon', sublabel: 'Background Thread' },
              ]}
              steps={[
                {
                  from: 'P0',
                  to: 'GRQ',
                  label: '1. Every 61st tick: globrunqget(P0, 1)',
                  detail:
                    'If P0.schedtick % 61 == 0, check GRQ first! Prevents ping-ponging local goroutines from starving tasks in the Global Run Queue indefinitely.',
                  cost: '1/61 ticks',
                },
                {
                  from: 'P0',
                  to: 'P0',
                  label: '2. Fast-path: check P0.runnext then P0.runq',
                  detail:
                    'P0.runnext holds the most recently readied G (1-slot LIFO cache, zero CAS). If nil, pop head of local P0.runq[256].',
                  cost: '~5 ns',
                },
                {
                  from: 'P0',
                  to: 'GRQ',
                  label: '3. findRunnable(): poll GRQ & netpoll(0)',
                  detail:
                    'Local queue empty: grab a batch min(len/P + 1, 128) from GRQ or inject socket-ready Gs from non-blocking epoll/kqueue netpoll(0).',
                  cost: 'Mutex / epoll',
                },
                {
                  from: 'P0',
                  to: 'P1',
                  label: '4. Work Steal: steal half (n/2) from random P1',
                  detail:
                    'In runqgrab, P0 atomically advances P1’s runqhead by n/2! Batch stealing amortizes cross-core CAS across up to 128 tasks instead of stealing 1-by-1.',
                  cost: 'Batch CAS',
                },
                {
                  from: 'SYSMON',
                  to: 'P0',
                  label: '5. Go 1.14+ Async Preemption: SIGURG after 10 ms',
                  detail:
                    'If a tight loop with zero function calls hogs M0 for > 10 ms, sysmon sends tgkill(SIGURG). Signal handler pushes G onto GRQ at safe PC points!',
                  cost: '10 ms slice',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why did Go 1.14 add Asynchronous Signal Preemption (2020)?</strong> Before Go 1.14, preemption
                checks only occurred inside function prologues (cooperative stack-growth check). A tight CPU-bound{' '}
                <code>for &#123;&#125;</code> loop with no calls could pin an <code>M</code> forever—and worse, stall
                Stop-The-World (STW) garbage collection pauses! Sending <code>SIGURG</code> via Linux{' '}
                <code>tgkill</code> interrupts the thread asynchronously and inspects compiler-emitted safe-point
                register maps (<code>asyncSafePoint</code>) so the goroutine yields cleanly to <code>GRQ</code>.
              </p>
              <Callout kind="invariant" title="Why Steal Half (n/2) Instead of 1 Task?">
                Chase–Lev steals 1 oldest subtree assuming recursive fork-join splitting. Async web services spawn
                thousands of independent flat request tasks! Stealing <strong>half</strong> (<code>n/2</code>) in Go
                and Tokio turns <code>O(N)</code> cross-core atomic steals into <code>O(log N)</code> steals.
              </Callout>
            </>
          ),
        },
        {
          id: 'tokio-multithread-internals',
          title: 'Rust Tokio multi_thread: Stackless Tasks, lifo_slot & Cooperative Budget',
          subtitle: 'Comparing stackless Future state machines against Go’s stackful goroutines',
          tag: 'Internals · Rust Tokio',
          fragments: 3,
          takeaway:
            'Tokio pairs a 1-slot lifo_slot (capped at 3 polls) and a 128-unit cooperative budget with a 256-slot stealable ring—but cannot preempt blocking code inside Future::poll.',
          visual: (
            <div className="lab-card">
              <TokioWorkerSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>lifo_slot + 3-Poll Cap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Like Go’s <code>runnext</code>, waking a local task places it in <code>lifo_slot</code> (zero
                      atomics!). Capped at <strong>3 consecutive LIFO polls</strong> (<code>MAX_LIFO_POLLS_PER_TICK</code>) to block ping-pong starvation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Coop Budget (128 Ops)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every <code>poll()</code> starts with 128 task-budget units; Tokio primitives decrement it and
                      return <code>Poll::Pending</code> at 0 so other tasks &amp; I/O run.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>No Async Preemption!</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Stackless coroutines have no independent stack to swap mid-instruction. Holding a{' '}
                      <code>std::sync::Mutex</code> or running <code>std::fs</code> stalls the worker thread!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Tokio’s <code>multi_thread</code> scheduler shares Go’s core insight (1-slot LIFO cache + 256-slot
                stealable queue + global injection queue + half-steal), yet behaves very differently under CPU or
                blocking pressure:
              </p>
              <ul>
                <li>
                  <strong>Zero-Allocation State Machine &amp; Intrusive <code>RawTask</code>:</strong> Each task’s{' '}
                  <code>Future</code> compiles into a fixed-size Rust <code>enum</code> (Ch 9), eliminating stack-copy
                  growth completely. Rather than boxing a separate trait object (<code>Pin&lt;Box&lt;dyn Future&gt;&gt;</code>),{' '}
                  <code>tokio::spawn</code> fuses the Arc-like atomic refcount/state header, waker vtable, and{' '}
                  <code>Future</code> state machine into a single intrusive <code>RawTask</code> (<code>NonNull&lt;Header&gt;</code>) heap allocation.
                </li>
                <li>
                  <strong>Tokio Cooperative Scheduling (<code>tokio::task::coop</code>):</strong> Because Rust cannot
                  use <code>SIGURG</code> to preempt a <code>Future::poll()</code> in flight, Tokio injects budget checks
                  inside its own channels, sockets, and timers. However, pure user CPU loops that never hit an{' '}
                  <code>.await</code>—or blocking OS calls like <code>std::thread::sleep</code>—freeze that worker
                  thread and starve every task parked in its 256-slot local queue until another worker steals them!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'gomaxprocs-cfs-throttling-cliff',
          title: 'Production Tuning Cliff: Container GOMAXPROCS & CFS Quota Stalls',
          subtitle: 'Worked calculation: why 64 Go threads on a 2-vCPU Kubernetes pod stall 97 ms every 100 ms',
          tag: 'Internals · Cloud & Containers',
          fragments: 2,
          takeaway:
            'Running GOMAXPROCS=64 inside a 2-CPU cgroup burns the 200 ms CFS quota in 3.1 ms and freezes all threads for 96.9 ms; use Go 1.25 container awareness or automaxprocs.',
          visual: (
            <div className="lab-card">
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.75rem 0.9rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Worked Math: 64-Core Host · Pod limit = 2 CPUs
                  </div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-secondary)' }}>cgroup v2 <code>cpu.max</code></span>
                      <strong className="mono">200000 100000 (200 ms / 100 ms)</strong>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-secondary)' }}>Pre-Go-1.25 default <code>GOMAXPROCS</code></span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>64 (reads host cores!)</strong>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-secondary)' }}>Time until 64 Ms burn 200 ms quota</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>200 ms / 64 = 3.125 ms!</strong>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-secondary)' }}>Mandatory CFS freeze per period</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>100 − 3.125 = 96.875 ms</strong>
                    </div>
                  </div>
                </div>

                <Fragment index={1}>
                  <MetricChart
                    title="p99 RPC Latency Under 2-CPU Pod Limit (Log₁₀ Scale)"
                    defaultScale="log"
                    items={[
                      { label: 'GOMAXPROCS=64 (CFS Throttled)', sublabel: '3.1 ms burst → 96.9 ms freeze', value: 194, displayValue: '~194 ms', tone: 'danger' },
                      { label: 'GOMAXPROCS=2 (Go 1.25 / automaxprocs)', sublabel: 'steady 2-core execution, 0 throttle', value: 4, displayValue: '~4 ms', tone: 'ok' },
                      { label: 'Tokio worker_threads=64 (Unconfigured)', sublabel: 'same cgroup CFS burst hazard!', value: 185, displayValue: '~185 ms', tone: 'warn' },
                    ]}
                  />
                </Fragment>
              </div>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.84rem' }}>
                  <strong>Modern Remediation (2025–2026):</strong> <strong>Go 1.25</strong> natively derives{' '}
                  <code>GOMAXPROCS</code> from Linux cgroup CPU bandwidth limits (replacing{' '}
                  <code>uber-go/automaxprocs</code> on older Go). For Rust Tokio / Java <code>ForkJoinPool</code> in
                  containers, check cgroup <code>cpu.max</code> or pass explicit thread counts (e.g.{' '}
                  <code>TOKIO_WORKER_THREADS=2</code> / <code>-XX:ActiveProcessorCount=2</code>)!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why does Linux CFS quota throttling create brutal tail latency?</strong> Kubernetes translates{' '}
                <code>resources.limits.cpu: "2"</code> into a cgroup v2 bandwidth cap of{' '}
                <code>200,000 µs</code> per <code>100,000 µs</code> wall-clock period. When a runtime ignores cgroup
                quotas and spawns 64 active worker threads on a 64-vCPU host, all 64 threads run in parallel on real
                silicon—consuming <code>64 × 3.125 ms = 200 ms</code> of CPU time in just <code>3.125 ms</code> of wall
                time! The kernel then throttles the <em>entire pod</em> for the remaining <code>96.9 ms</code>, even
                for sub-millisecond health checks and lock-holding threads.
              </p>
              <Callout kind="production" title="Watch the Second-Order Trap: Lock Convoys During CFS Freeze">
                If Thread A acquires a mutex or spin-guarded runtime structure at millisecond <code>3.124</code> and the
                cgroup hits quota at <code>3.125</code>, every request queued behind Thread A stalls for ~97 ms—causing
                cascading HTTP/gRPC timeouts across upstream microservices at only 30% average CPU utilization!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-go-tokio-internals',
          title: 'Internals Check: Container Scheduling & Starvation Cliffs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          takeaway:
            'Over-provisioning worker threads relative to cgroup cpu.max burns CFS quota in milliseconds and triggers ~97 ms stalls across the entire container.',
          visual: (
            <CheckQuestion
              scenario="A Go 1.22 microservice runs in a Kubernetes pod with limits.cpu: 2 on a 64-core node (GOMAXPROCS left unset). Prometheus shows CPU usage hovering around 45%, yet p99 RPC latency spikes periodically to ~100 ms every 100 ms interval."
              prompt="What is causing the periodic 100 ms p99 latency spikes, and what is the most direct fix?"
              options={[
                {
                  id: 'a',
                  label: 'GOMAXPROCS=64 burns 200 ms CFS quota in ~3 ms; set GOMAXPROCS=2 or Go 1.25',
                  detail: 'Linux cgroup throttling freezes all 64 M threads for ~97 ms per period.',
                },
                {
                  id: 'b',
                  label: 'schedtick % 61 polls GRQ too often; increase runq size from 256 to 4096',
                  detail: 'Global queue mutex locks only microsecond spans, not 100 ms stalls.',
                },
                {
                  id: 'c',
                  label: 'SIGURG async preemption fires at 100 ms; disable sysmon with GODEBUG flags',
                  detail: 'sysmon preemption triggers at 10 ms and prevents starvation, not stalls.',
                },
                {
                  id: 'd',
                  label: 'P.runnext causes LIFO cache misses; switch all channels to unbuffered CSP',
                  detail: 'runnext is a 1-slot L1 optimization that reduces rather than adds latency.',
                },
              ]}
              correctId="a"
              explanation="Prior to Go 1.25, GOMAXPROCS defaulted to host logical cores (64) rather than the cgroup cpu.max limit (2). Under burst traffic, up to 64 M threads exhaust the 200 ms per-100 ms CFS quota in ~3.1 ms, causing the kernel to throttle the entire container for the remaining ~96.9 ms of each 100 ms period. Setting GOMAXPROCS=2 (via uber-go/automaxprocs or upgrading to Go 1.25 native cgroup awareness) eliminates the CFS freeze."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Diagnosing Periodic ~100 ms Latency Spikes:</strong> Look at the telemetry clue in the scenario:
                CPU is only 45% on average, yet p99 latency spikes to <code>~100 ms</code> on an exact{' '}
                <code>100 ms</code> cadence—the unmistakable signature of Linux CFS quota throttling (where the default
                bandwidth period is <code>100 ms</code>). Because pre-Go-1.25 runtimes read the host’s 64 cores instead
                of the 2-CPU cgroup limit, 64 threads burn the 200 ms quota in ~3.1 ms and freeze for the rest of the
                period (Option A).
              </p>
              <p>
                Options B, C, and D point to fast local mechanisms (microsecond global queue checks, 10 ms{' '}
                <code>SIGURG</code> preemption, and 1-slot L1 <code>runnext</code>) that never cause 100 ms pauses. You
                can prove CFS throttling on a live pod in 5 seconds by reading <code>/sys/fs/cgroup/cpu.stat</code> and
                checking whether <code>nr_throttled</code> and <code>throttled_usec</code> climb every second.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'java-virtual-threads-sota-diagnostics',
      number: '8.2.2',
      title: 'Java Virtual Threads (Loom), SOTA Runtimes & Live Diagnostics',
      depth: 'sota',
      summary:
        'Java JDK 21+ heap Continuations, the synchronized carrier-pinning cliff fixed in JDK 24 JEP 491, runtime decision matrix, and live GODEBUG / tokio-console / JFR diagnostics.',
      prerequisites: [
        'Sec 5.2.1: Go GMP & Tokio Internals',
        'Ch 3: Blocking Mutexes & Lock Convoys',
      ],
      terms: [
        'Virtual Thread',
        'Heap Continuation',
        'Carrier Pinning',
        'JEP 491',
        'GODEBUG schedtrace',
        'tokio-console',
        'JFR VirtualThreadPinned',
      ],
      slides: [
        {
          id: 'java-virtual-threads-loom',
          title: 'Java Project Loom (JDK 21+): Stackful Heap Continuations',
          subtitle: 'Retrofitting M:N work stealing onto legacy thread-per-request blocking Java APIs',
          tag: 'SOTA · Java Project Loom',
          fragments: 3,
          takeaway:
            'Virtual threads compile blocking JDK I/O into Continuation.yield(), freezing only live Java StackChunk frames onto the GC heap and freeing the ForkJoinPool carrier.',
          visual: (
            <div className="lab-card">
              <JavaLoomContinuationSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Mount / Unmount</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>VirtualThread</code> executes on a <code>ForkJoinPool</code> carrier OS thread. Blocking on
                      sockets or <code>LockSupport.park()</code> yields to the heap.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>StackChunk Freezing</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike Go’s contiguous 2 KiB stack, Loom stores sparse frame chunks (<code>StackChunk</code>) on
                      the garbage-collected heap, shrinking idle footprints to ~few hundred bytes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>FIFO Carrier Pool</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Loom runs its carrier <code>ForkJoinPool</code> in <strong>FIFO mode</strong> (<code>asyncMode=true</code>)
                      for request-latency fairness rather than recursive fork-join LIFO.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why did Java choose Stackful Continuations (JEP 444, JDK 21) instead of Rust/C#-style{' '}
                <code>async/await</code>?</strong> Because the Java ecosystem has 25+ years of synchronous JDBC drivers,
                servlet filters, and <code>ThreadLocal</code> stacks. Stackless <code>async/await</code> splits a
                language into two incompatible worlds ("function coloring"); stackful continuations let existing
                imperative blocking code scale to 1M+ concurrent connections without rewriting libraries.
              </p>
              <Callout kind="pitfall" title="ThreadLocal & Pooling Anti-Patterns with Virtual Threads">
                Never pool Virtual Threads (<code>Executors.newFixedThreadPool</code>)—create one per task! Also beware
                large <code>ThreadLocal</code> caches (e.g. 64 KiB byte buffers): 1 million virtual threads each holding
                a 64 KiB <code>ThreadLocal</code> allocates 64 GiB of heap! Use <code>ScopedValue</code> (JDK 25+)
                instead.
              </Callout>
            </>
          ),
        },
        {
          id: 'jdk24-jep491-pinning-fix',
          title: 'The Carrier-Pinning Cliff (JDK 21–23) & JDK 24 JEP 491 (2025)',
          subtitle: 'How OS-bound object monitors starved carrier pools—and how JEP 491 unpinned synchronized',
          tag: 'SOTA · JDK 24 Breakthrough',
          takeaway:
            'In JDK 21–23, blocking inside synchronized pinned the OS carrier thread; JDK 24 JEP 491 tracks monitor ownership per VirtualThread so blocking unmounts cleanly.',
          visual: (
            <StateTrace
              title="Carrier Pinning Under synchronized { db.query(); }: JDK 21–23 vs. JDK 24 JEP 491"
              columns={['Runtime State', 'Value', 'Impact on Carrier Pool']}
              steps={[
                {
                  label: 'Enter synchronized',
                  summary: 'VT #1..#8 enter synchronized (poolLock) to check a connection pool and issue a slow socket read.',
                  state: {
                    'Carrier Threads': '8 / 8 busy (8-core container)',
                    'Monitor Owner': 'VT #1..#8 inside synchronized',
                    'JDK 21–23 Behavior': 'Monitor tied to OS Carrier Thread',
                    'JDK 24 (JEP 491)': 'Monitor owned by VirtualThread object',
                  },
                },
                {
                  label: 'Socket I/O Blocks',
                  summary: 'VT #1..#8 hit InputStream.read() waiting 50 ms for PostgreSQL response.',
                  status: 'fault',
                  state: {
                    'Carrier Threads': 'JDK 21: 8/8 PINNED! · JDK 24: 8/8 FREE!',
                    'Monitor Owner': 'Waiting on epoll readiness',
                    'JDK 21–23 Behavior': 'CANNOT unmount → all 8 OS carriers frozen!',
                    'JDK 24 (JEP 491)': 'Unmounts VT #1..#8 StackChunks to heap!',
                  },
                },
                {
                  label: 'New Requests Arrive',
                  summary: 'VT #9..#500 arrive on Netty/Tomcat virtual-thread-per-task executor.',
                  status: 'ok',
                  state: {
                    'Carrier Threads': 'JDK 21: 0 available (starved!) · JDK 24: 8 active',
                    'Monitor Owner': 'VT #1..#8 parked on heap',
                    'JDK 21–23 Behavior': 'Total throughput collapse! (Fix: ReentrantLock)',
                    'JDK 24 (JEP 491)': 'Carriers immediately run VT #9..#500!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Real Production Postmortem Pattern (JDK 21 Migration Outages):</strong> Teams migrating Spring
                Boot / JDBC services to JDK 21 Virtual Threads hit mysterious throughput freezes under load even at low
                CPU. Old logging appenders (<code>Logback</code>), legacy HikariCP/JDBC drivers, and{' '}
                <code>java.util.Vector</code>/<code>Hashtable</code> paths used <code>synchronized</code> around socket
                writes or pool waits—pinning every carrier OS thread in the <code>ForkJoinPool</code>!
              </p>
              <p>
                <strong>JDK 24 JEP 491 ("Synchronize Virtual Threads without Pinning", March 2025)</strong> rewrote JVM
                object monitor inflation so virtual threads acquire, hold, and wait on monitors independently of their
                carrier OS thread—eliminating <code>synchronized</code> pinning completely. Note that calling into{' '}
                <strong>JNI native C frames</strong> or blocking inside class static initializers (<code>&lt;clinit&gt;</code>)
                still pins the carrier because native C stack frames cannot be relocated to the JVM heap.
              </p>
            </>
          ),
          references: [
            {
              label: 'JEP 491: Synchronize Virtual Threads without Pinning',
              authors: 'Alan Bateman, Ron Pressler (OpenJDK Project Loom)',
              venue: 'JDK 24 Specification',
              year: 2025,
              note: 'Allows virtual threads blocked inside synchronized blocks/methods to unmount from carrier OS threads.',
            },
          ],
        },
        {
          id: 'runtime-architecture-matrix',
          title: 'Principal Reference Matrix: Principle vs. Production Runtimes',
          subtitle: 'Separating universal work-stealing principles from language runtime trade-offs',
          tag: 'SOTA · Architecture Matrix',
          fragments: 2,
          takeaway:
            'Choose stackful M:N (Go/Loom) for legacy/imperative I/O ergonomics, Chase–Lev fork-join (Rayon) for CPU DAGs, stackless Tokio for minimal footprint, and thread-per-core (Ch 9) for ultra-low tail latency.',
          visual: (
            <div className="lab-card">
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem', overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>Runtime</th>
                      <th>Task / Stack Model</th>
                      <th>Local Queue &amp; Steal</th>
                      <th>Preemption</th>
                      <th>Signature Production Cliff</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Rayon (Rust)</td>
                      <td>Closure / Call stack</td>
                      <td>Growable Chase–Lev (EBR) · Steal 1</td>
                      <td>None (CPU DAG)</td>
                      <td>Blocking I/O inside <code>par_iter</code> starves pool</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Go GMP (1.25)</td>
                      <td>2 KiB growable stack</td>
                      <td><code>runnext</code> + <code>runq[256]</code> · Steal <code>n/2</code></td>
                      <td>Async <code>SIGURG</code> (10 ms)</td>
                      <td>Pre-1.25 cgroup <code>GOMAXPROCS</code> CFS freeze</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Tokio (Rust)</td>
                      <td>Stackless <code>Future</code> enum</td>
                      <td><code>lifo_slot</code> + <code>ring[256]</code> · Steal <code>n/2</code></td>
                      <td>Coop budget (128)</td>
                      <td>Sync mutex/CPU in <code>poll()</code> stalls worker</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Java Loom (JDK 24)</td>
                      <td>Heap <code>StackChunk</code></td>
                      <td><code>ForkJoinPool</code> (FIFO) · Steal work</td>
                      <td>Yield at JDK I/O</td>
                      <td>JNI pinning; JDK 21–23 <code>synchronized</code></td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Seastar / Glommio</td>
                      <td>Pinned shard / Future</td>
                      <td><strong>No stealing!</strong> Shared-nothing SPSC</td>
                      <td>Coop / task quota</td>
                      <td>Skewed partition overloads 1 core (Ch 9)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Universal Principles (Enduring)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Work/Span lower bounds (<span className="mono">max(T₁/P, T_∞)</span>), 64 B cache-line
                      isolation, Store-Load barriers on shared index checks, and avoiding OS thread blocking on worker
                      cores.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>When Work Stealing Itself Hurts</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Cross-core stealing breaks L1/NUMA locality and requires atomics. Ultra-low-latency storage/HFT
                      engines (Seastar, ScyllaDB, Redpanda) eliminate stealing via <strong>Thread-per-Core</strong>{' '}
                      (Ch 9!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the bridge to <strong>Chapter 9</strong>: Work-stealing is optimal when task durations are
                unpredictable or dynamically forked across unknown workloads (general web servers, parallel sorting, RPC
                fan-out). However, when a data engine partitions state (e.g., shard-per-core B-trees or NVMe I/O queues),
                stealing a task onto another core forces expensive remote cache-line invalidations (Ch 3) and locks on
                shard state—motivating <strong>Thread-per-Core Shared-Nothing</strong> designs in Chapter 9.
              </p>
            </>
          ),
        },
        {
          id: 'live-runtime-diagnostics',
          title: 'Live Diagnostics: Inspecting Schedulers in Production',
          subtitle: 'Proving queue saturation, CFS throttling, long polls, and carrier pinning with real CLI tools',
          tag: 'SOTA · Practitioner Playbook',
          takeaway:
            'Never guess scheduler bottlenecks: inspect GODEBUG=schedtrace + cgroup cpu.stat for Go, tokio-console for Rust long polls, and JFR VirtualThreadPinned for Java.',
          visual: (
            <CodeWalkthrough
              title="Staff Practitioner Scheduler Observability Commands"
              filename="diagnose_schedulers.sh"
              language="bash"
              code={`# 1. Go GMP: live runqueue depth, spinning Ms & global queue every 1000 ms
GODEBUG=schedtrace=1000,scheddetail=1 ./my_go_svc
go tool trace trace.out   # Inspect Scheduler Latency & Goroutine Execution

# 2. Linux cgroup v2 CFS throttling proof (Kubernetes pod limits.cpu)
cat /sys/fs/cgroup/cpu.stat   # Look for climbing nr_throttled & throttled_usec!

# 3. Rust Tokio: requires tokio feature "tracing" + console_subscriber::init()
RUSTFLAGS="--cfg tokio_unstable" cargo build --release
tokio-console                 # Flags tasks with poll > 1ms blocking worker threads!

# 4. Java Virtual Threads: capture pinning & carrier starvation via JFR (default 20 ms threshold)
jcmd <pid> JFR.start name=loom settings=profile duration=30s filename=loom.jfr
jfr print --events jdk.VirtualThreadPinned,jdk.VirtualThreadSubmitFailed loom.jfr`}
              steps={[
                {
                  title: 'Go schedtrace & go tool trace',
                  lines: [1, 2, 3],
                  tag: 'Go GMP',
                  explanation:
                    'schedtrace=1000 prints global runqueue size, idle/spinning Ms, and each P’s runq length every second. If runqueue grows while idleprocs=0, CPU is saturated or Gs are spinning; go tool trace visualizes exact steal & syscall handoff gaps.',
                },
                {
                  title: 'Verify container CFS quota throttling',
                  lines: [5, 6],
                  tag: 'cgroups v2',
                  explanation:
                    'On Linux cgroup v2, nr_throttled and throttled_usec in /sys/fs/cgroup/cpu.stat confirm whether GOMAXPROCS or worker thread count is burning cpu.max and freezing the pod.',
                },
                {
                  title: 'Tokio Console for long poll() detection',
                  lines: [8, 9, 10],
                  tag: 'Rust Tokio',
                  explanation:
                    'Requires enabling Tokio’s "tracing" feature and calling console_subscriber::init() at startup (listening on port 6669). tokio-console attaches over gRPC to instrument every spawned Future; high "busy" time (> 1 ms) proves a poll() is blocking without spawn_blocking.',
                },
                {
                  title: 'Java Flight Recorder (JFR) carrier-pinning events',
                  lines: [12, 13, 14],
                  tag: 'JVM Loom',
                  explanation:
                    'jdk.VirtualThreadPinned records the stack trace whenever a virtual thread blocks while pinned. Note: profile.jfc defaults to a 20 ms duration threshold (and JFR sampling defaults to 20 ms)—lower the event threshold in a custom .jfc file to catch 1–19 ms pinning bursts!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Interpreting <code>GODEBUG=schedtrace=1000</code> Output:</strong>
              </p>
              <pre className="mono" style={{ fontSize: '0.78rem', padding: '0.6rem', background: 'var(--bg-code)', borderRadius: 6 }}>
                SCHED 3004ms: gomaxprocs=4 idleprocs=0 threads=18 spinningthreads=0 runqueue=12 [4 0 7 2]
              </pre>
              <ul>
                <li>
                  <code>gomaxprocs=4</code>, <code>idleprocs=0</code>: all 4 <code>P</code>s are actively executing Go
                  code.
                </li>
                <li>
                  <code>threads=18</code>: 18 OS <code>M</code> threads exist (14 likely parked or blocked in syscalls/cgo
                  after handing off <code>P</code>!).
                </li>
                <li>
                  <code>runqueue=12 [4 0 7 2]</code>: 12 tasks waiting in <code>GRQ</code> and 4/0/7/2 tasks in local{' '}
                  <code>P0..P3</code> runqs. Notice <code>P1</code> has <code>0</code> tasks—if it stays <code>0</code>{' '}
                  while others hold work, inspect whether a spinning/syscall condition slowed stealing.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-chapter5-synthesis',
          title: 'Chapter 8 Synthesis Check: 3 AM Runtime Starvation Incident',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          takeaway:
            'Blocking an executor OS thread—either via un-offloaded sync code in Tokio or pinned synchronized I/O on JDK 21–23 carriers—starves all queued tasks on that worker.',
          visual: (
            <CheckQuestion
              scenario="A high-throughput Java 21 service uses Virtual Threads (Executors.newVirtualThreadPerTaskExecutor) on an 8-vCPU pod. During peak traffic, DB connection pool latency rises and suddenly ALL HTTP endpoints—even static /healthz—stall for seconds while CPU stays at 12% and JFR emits thousands of jdk.VirtualThreadPinned events."
              prompt="What is the exact failure mechanism, and which remediation fixes it cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'StackChunk heap growth triggered Stop-The-World GC; switch to 2 KiB stacks',
                  detail: 'Heap continuation resizing causes short GC pauses, not VirtualThreadPinned.',
                },
                {
                  id: 'b',
                  label: 'ForkJoinPool LIFO mode starved FIFO tasks; enable GODEBUG=schedtrace=1000',
                  detail: 'Loom already runs carriers in FIFO mode, and GODEBUG is Go-specific.',
                },
                {
                  id: 'c',
                  label: 'Blocking DB wait inside synchronized pinned all 8 carriers; use ReentrantLock/JDK24',
                  detail: 'Unpinned monitor waiting (JEP 491) or ReentrantLock lets carriers unmount.',
                },
                {
                  id: 'd',
                  label: 'Chase–Lev bottom overflowed 256 slots; raise Tokio lifo_slot cap above 3',
                  detail: 'Tokio lifo_slot and 256-slot runq belong to Rust async, not Java Loom.',
                },
              ]}
              correctId="c"
              explanation="On JDK 21–23, parking on socket I/O or lock contention inside a synchronized block pins the VirtualThread to its ForkJoinPool carrier OS thread because monitor ownership is tied to the OS thread. Once 8 requests simultaneously block inside synchronized (e.g., a legacy JDBC driver or connection pool), all 8 carrier OS threads are frozen—starving /healthz even at 12% CPU! Replacing synchronized with ReentrantLock on JDK 21 (or upgrading to JDK 24 with JEP 491) lets virtual threads unmount cleanly."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Connecting JFR Evidence to Carrier Starvation:</strong> Notice why Options A, B, and D fail to
                match the telemetry: <code>jdk.VirtualThreadPinned</code> events are emitted specifically when a virtual
                thread parks while pinned to its carrier OS thread (here inside <code>synchronized</code> during slow
                DB socket waits). Once 8 virtual threads simultaneously pin all 8 carrier OS threads of the{' '}
                <code>ForkJoinPool</code>, even an unrelated <code>/healthz</code> handler cannot get a carrier thread
                despite 12% CPU!
              </p>
              <p>
                Contrast this with <strong>Rust Tokio</strong>: in Tokio, the exact same symptom (low CPU + stalled{' '}
                <code>/healthz</code>) happens when an <code>async fn</code> calls a synchronous blocking function (
                <code>std::fs</code>, synchronous Redis/Postgres driver, or <code>std::sync::Mutex</code> held across{' '}
                <code>.await</code>) without offloading to <code>tokio::task::spawn_blocking</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
