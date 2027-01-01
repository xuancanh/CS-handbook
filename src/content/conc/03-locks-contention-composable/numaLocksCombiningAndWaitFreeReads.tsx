import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function NumaTopologySvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-socket NUMA topology showing fast local L1/L3 cache transfers versus slow 100 ns cross-socket interconnect hops and Ticket Lock broadcast invalidations"
    >
      <defs>
        <marker id="numa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Socket 0 */}
      <rect x="16" y="14" width="330" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="181" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        NUMA Socket 0 (Cores 0–31)
      </text>
      <rect x="34" y="50" width="140" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="104" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Core 0 (Holder)
      </text>
      <text x="104" y="90" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        L1 hit ~1 ns
      </text>

      <rect x="188" y="50" width="140" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="258" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Core 1..31
      </text>
      <text x="258" y="90" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Local L3 ~18 ns
      </text>

      <rect x="34" y="118" width="294" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="181" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Shared L3 + Local DRAM Bank 0
      </text>
      <text x="181" y="158" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Ticket Lock unlock writes now_serving++ →
      </text>
      <text x="181" y="174" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        invalidates ALL N waiters’ L1 caches!
      </text>

      {/* Interconnect */}
      <line x1="346" y1="104" x2="490" y2="104" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#numa-arr)" />
      <line x1="494" y1="120" x2="350" y2="120" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#numa-arr)" />
      <rect x="358" y="54" width="124" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="420" y="71" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Cross-Socket Link
      </text>
      <text x="420" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        UPI / IF (~90–140 ns)
      </text>
      <text x="420" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        O(N) Coherence Traffic
      </text>

      {/* Socket 1 */}
      <rect x="494" y="14" width="330" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="659" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        NUMA Socket 1 (Cores 32–63)
      </text>
      <rect x="512" y="50" width="140" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="582" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Core 32 (Waiter)
      </text>
      <text x="582" y="90" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Remote read miss!
      </text>

      <rect x="666" y="50" width="140" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="736" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Core 33..63
      </text>
      <text x="736" y="90" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        All lines invalidated
      </text>

      <rect x="512" y="118" width="294" height="72" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="659" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Remote L3 + Local DRAM Bank 1
      </text>
      <text x="659" y="158" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Only ONE waiter wins the next ticket, yet
      </text>
      <text x="659" y="174" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        all 63 others suffer a cross-socket reload!
      </text>
    </svg>
  );
}

function McsVsClhSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="MCS queue lock where each thread spins on its own local qnode flag versus CLH implicit queue spinning on its predecessor node"
    >
      <defs>
        <marker id="mcs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mcs-wake" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: MCS Explicit Queue */}
      <rect x="16" y="12" width="808" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        MCS Queue Lock (Mellor-Crummey &amp; Scott 1991): Explicit List, Local Node Spin
      </text>

      {/* Nodes */}
      {[
        { title: 'Node T0 (Holder)', flag: 'locked = 0', state: 'In Critical Section', tone: 'ok', x: 34 },
        { title: 'Node T1 (Next)', flag: 'locked = 1', state: 'Spins on OWN flag!', tone: 'accent', x: 280 },
        { title: 'Node T2 (Tail)', flag: 'locked = 1', state: 'Spins on OWN flag!', tone: 'purple', x: 526 },
      ].map((n) => (
        <g key={n.title} transform={`translate(${n.x}, 48)`}>
          <rect
            x="0"
            y="0"
            width="196"
            height="72"
            rx="7"
            fill={n.tone === 'ok' ? 'var(--ok-soft)' : n.tone === 'accent' ? 'var(--accent-soft)' : 'var(--purple-soft)'}
            stroke={n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--purple)'}
          />
          <text x="98" y="19" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
            {n.title}
          </text>
          <text x="98" y="38" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.flag} · next
          </text>
          <text x="98" y="57" textAnchor="middle" fontSize="9.4" fontWeight="600" fill={n.tone === 'ok' ? 'var(--ok)' : 'var(--text-secondary)'}>
            {n.state}
          </text>
        </g>
      ))}

      {/* Arrows between MCS nodes */}
      <line x1="230" y1="84" x2="276" y2="84" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#mcs-wake)" />
      <text x="253" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        unlock
      </text>
      <line x1="476" y1="84" x2="522" y2="84" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mcs-arr)" />
      <text x="499" y="76" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        next
      </text>

      {/* Lock Tail pointer */}
      <rect x="742" y="56" width="66" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="775" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        tail
      </text>
      <text x="775" y="96" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        → T2
      </text>
      <line x1="742" y1="84" x2="725" y2="84" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mcs-arr)" />

      {/* Bottom: CLH Comparison */}
      <rect x="16" y="146" width="808" height="68" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="168" fontSize="11.5" fontWeight="700" fill="var(--text)">
        CLH Lock (Craig 1993 / Landin &amp; Hagersten 1994): Implicit Queue, Spin on Predecessor
      </text>
      <text x="32" y="188" fontSize="9.8" fill="var(--text-secondary)">
        CLH needs NO next pointer (smaller unlock code): T1 swaps tail and spins on T0’s node. Fast on cache-coherent UMA (one L3),
      </text>
      <text x="32" y="203" fontSize="9.8" fill="var(--warn)">
        but on NUMA, T1 may spin across the interconnect on T0’s remote socket memory—whereas MCS always spins strictly in local RAM!
      </text>
    </svg>
  );
}

function FlatCombiningSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Flat Combining architecture showing threads publishing requests to a thread-local publication list while one combiner executes the batch in local L1 cache"
    >
      <defs>
        <marker id="fc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fc-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Publication Records */}
      <rect x="16" y="14" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="210" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Publication List (1 Padded Record per Thread)
      </text>

      {[
        { tid: 'Thread 0 (Combiner)', req: 'op = POP()', res: 'active', tone: 'ok' },
        { tid: 'Thread 1 (Waiter)', req: 'op = PUSH(42)', res: 'spins on own slot', tone: 'accent' },
        { tid: 'Thread 2 (Waiter)', req: 'op = PUSH(99)', res: 'spins on own slot', tone: 'accent' },
        { tid: 'Thread 3 (Idle)', req: 'op = NONE', res: 'skipped by combiner', tone: 'muted' },
      ].map((r, idx) => (
        <g key={r.tid} transform={`translate(34, ${50 + idx * 38})`}>
          <rect
            x="0"
            y="0"
            width="352"
            height="31"
            rx="5"
            fill={r.tone === 'ok' ? 'var(--ok-soft)' : r.tone === 'accent' ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={r.tone === 'ok' ? 'var(--ok)' : r.tone === 'accent' ? 'var(--accent-border)' : 'var(--border)'}
          />
          <text x="10" y="20" fontSize="10" fontWeight="700" fill="var(--text)">
            {r.tid}
          </text>
          <text x="148" y="20" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
            {r.req}
          </text>
          <text x="252" y="20" fontSize="9" fill="var(--text-muted)">
            {r.res}
          </text>
        </g>
      ))}

      {/* Middle Arrow */}
      <path d="M 404 96 L 456 96" fill="none" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#fc-ok)" />
      <text x="430" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Batches
      </text>
      <text x="430" y="114" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        1 pass
      </text>

      {/* Right: Combiner Core */}
      <rect x="460" y="14" width="364" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="642" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        2. Combiner Executes Batch in Local L1 Cache
      </text>

      <rect x="480" y="52" width="324" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="642" y="72" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Data Structure Stays Hot in Core 0’s L1!
      </text>
      <text x="642" y="92" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        exec(POP) → exec(PUSH 42) → exec(PUSH 99)
      </text>

      <rect x="480" y="122" width="324" height="74" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="642" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Why It Beats Fine-Grained Locks Under Contention
      </text>
      <text x="642" y="160" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Zero cross-core cache-line migration of the stack/heap itself!
      </text>
      <text x="642" y="177" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Combiner writes results back to each slot and releases lock.
      </text>
    </svg>
  );
}

const MCS_LOCK_CODE = `typedef struct mcs_node {
    _Atomic(struct mcs_node *) next;
    _Atomic bool locked;
} mcs_node_t;

void mcs_lock(_Atomic(mcs_node_t *) *tail, mcs_node_t *me) {
    atomic_init(&me->next, NULL);
    atomic_init(&me->locked, true);
    mcs_node_t *prev = atomic_exchange_explicit(tail, me, memory_order_acq_rel);
    if (prev == NULL) return;                  // Uncontended: lock acquired!
    atomic_store_explicit(&prev->next, me, memory_order_release);
    while (atomic_load_explicit(&me->locked, memory_order_acquire))
        __builtin_ia32_pause();                // Spin strictly on LOCAL me->locked
}

void mcs_unlock(_Atomic(mcs_node_t *) *tail, mcs_node_t *me) {
    mcs_node_t *succ = atomic_load_explicit(&me->next, memory_order_acquire);
    if (succ == NULL) {
        mcs_node_t *expected = me;
        if (atomic_compare_exchange_strong_explicit(
                tail, &expected, NULL, memory_order_release, memory_order_relaxed))
            return;                            // Truly no successor!
        while ((succ = atomic_load_explicit(&me->next, memory_order_acquire)) == NULL)
            __builtin_ia32_pause();            // Wait for T_next to link prev->next!
    }
    atomic_store_explicit(&succ->locked, false, memory_order_release);
}`;

const PROFILING_CLI_CODE = `# 1. Pinpoint false sharing & lock-line bouncing (Remote/Local HITM)
perf c2c record -F 60000 -a -- ./server_bench
perf c2c report --stdio -d rmt

# 2. Measure kernel lock wait times (spinlock, rwsem, mutex, futex_hb)
sudo perf lock contention -ab -F contended,wait_total,wait_max -Y mutex,spinlock -- sleep 5

# 3. Userspace futex / pthread_mutex_t contention (FUTEX_CMD_MASK = 0x7f)
sudo bpftrace -e 'tracepoint:syscalls:sys_enter_futex { @[comm, args->op & 0x7f] = count(); }'

# 4. Detect data races & AB-BA lock-order inversions dynamically
clang++ -O2 -g -fsanitize=thread -pthread app.cpp -o app_tsan && ./app_tsan`;

export const numaLocksCombiningAndWaitFreeReadsTopic: Topic = {
  id: 'numa-locks-combining-and-wait-free-reads',
  number: '3.2',
  title: 'Scalable NUMA Locks, Flat Combining & Wait-Free Read Patterns',
  summary:
    'Queueing spinlocks (CLH, MCS), Linux qspinlock & Compact NUMA-Aware (CNA) locks, Flat Combining batching, Left-Right wait-free reads, and live contention profiling with perf c2c and bpftrace.',
  status: 'ready',
  sections: [
    {
      id: 'queue-locks-mcs-clh-and-numa-cna',
      number: '3.2.1',
      title: 'Queueing Spinlocks (CLH, MCS) & NUMA-Aware Kernel Locks',
      depth: 'internals',
      summary:
        'Why Ticket Locks fail across NUMA sockets, MCS vs. CLH local spinning internals, Linux 32-bit qspinlock bit layout, and Compact NUMA-Aware (CNA) socket-local handoff.',
      prerequisites: ['3.1.2: MESI Coherence & TTAS', 'Ch 2: Acquire/Release Atomics'],
      terms: [
        'NUMA (Non-Uniform Memory Access)',
        'Ticket Lock',
        'MCS Lock',
        'CLH Lock',
        'qspinlock',
        'Compact NUMA-Aware (CNA) Lock',
      ],
      slides: [
        {
          id: 'numa-topology-and-ticket-cliff',
          title: 'Why TTAS & Ticket Locks Fail at 64+ Cores: NUMA Topology',
          subtitle: 'Cross-socket coherence transfers cost 90–140 ns, turning O(N) unlock broadcasts into a wall',
          tag: 'NUMA Physics',
          fragments: 2,
          takeaway:
            'Ticket locks restore FIFO fairness but still broadcast every unlock across O(N) caches; multi-socket NUMA amplifies every broadcast across UPI/Infinity Fabric.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NumaTopologySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title">NUMA Latency Asymmetry</h4>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      In <strong>Non-Uniform Memory Access (NUMA)</strong> servers, cores access local socket L3/DRAM (~18–70 ns) far faster than a remote socket’s cache or DRAM (~90–140 ns over Intel UPI or AMD Infinity Fabric).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--danger)' }}>Why Ticket Locks Collapse</h4>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      A <strong>Ticket Lock</strong> issues <code>fetch_add(&amp;next_ticket, 1)</code> for FIFO order, but all 63 waiting cores spin on the <em>same</em> <code>now_serving</code> cache line—forcing 63 invalidations on every single unlock!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through the NUMA Topology Diagram:</strong> Look at the latency jump between Socket 0
                and Socket 1 above. Within a single socket, cores communicate through the shared L3 slice in ~18–40 ns.
                Once a cache line must cross the inter-socket link (Intel UPI or AMD Infinity Fabric), every coherence
                hop climbs to ~90–140 ns.
              </p>
              <p>
                A Ticket Lock solves unfairness by handing each thread a unique number, yet every waiting core still
                spins reading the <em>exact same</em> <code>now_serving</code> cache line. When the holder unlocks and
                writes <code>now_serving++</code>, hardware invalidates all 63 waiting caches—forcing an{' '}
                <code>O(N)</code> wave of cross-socket cache misses on every single unlock. Linux replaced ticket locks
                with <code>qspinlock</code> precisely to stop these 4-socket and 8-socket coherence storms in kernel
                paths like VFS dcache and virtual-memory locks.
              </p>
            </>
          ),
          terms: ['NUMA (Non-Uniform Memory Access)', 'Ticket Lock'],
        },
        {
          id: 'clh-and-mcs-local-spinning',
          title: 'MCS & CLH Queue Locks: O(1) Local-Spinning Handover',
          subtitle: 'Give each waiting thread its own cache line so unlock wakes exactly ONE successor',
          tag: 'Queue Locks',
          fragments: 3,
          takeaway:
            'Queue spinlocks convert O(N) global invalidations per unlock into O(1) point-to-point handoff by spinning on per-thread queue nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <McsVsClhSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title">1. Single RMW Enqueue</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Thread allocates a local <code>qnode</code> on its stack (or per-CPU array) and swaps <code>tail</code> via one <code>atomic_exchange</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--accent)' }}>2. Pure Local Spinning</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In MCS, thread spins on <code>me.locked</code> in its own socket’s L1 cache—generating <strong>zero</strong> interconnect traffic while waiting!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--ok)' }}>3. O(1) Point-to-Point Wakeup</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlocker writes <code>me.next-&gt;locked = false</code>, invalidating <strong>only</strong> the next waiter’s cache line while leaving all other waiters undisturbed.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Anderson’s array lock (1990)</strong>, <strong>Graunke–Thakkar (1990)</strong>, and{' '}
                <strong>Mellor-Crummey &amp; Scott’s MCS lock (1991)</strong> solved the <code>O(N)</code> bus broadcast bottleneck.
                Unlike Anderson’s fixed-size circular array, MCS uses dynamic stack/per-CPU nodes so a single lock word stays just
                8 bytes (a pointer to the tail).
              </p>
              <Callout kind="invariant" title="CLH vs. MCS Trade-Off">
                In <strong>CLH</strong>, each thread spins on its <em>predecessor’s</em> node and passes ownership of its own node
                to its successor—simpler unlock (no <code>next</code> link race!), but on NUMA machines a thread’s predecessor
                often resides on a remote socket. <strong>MCS</strong> keeps the spin location strictly in local memory.
              </Callout>
            </>
          ),
          terms: ['MCS Lock', 'CLH Lock'],
          references: [
            {
              label: 'Algorithms for Scalable Synchronization on Shared-Memory Multiprocessors',
              authors: 'Mellor-Crummey, Scott',
              venue: 'ACM Transactions on Computer Systems (TOCS)',
              year: 1991,
            },
            {
              label: 'Building FIFO and Priority-Queueing Spin Locks from Atomic Swap (CLH)',
              authors: 'Craig',
              venue: 'University of Washington TR 93-02-02',
              year: 1993,
            },
          ],
        },
        {
          id: 'mcs-code-walkthrough',
          title: 'MCS Acquire & Release Internals: The Tail-Link Race',
          subtitle: 'Why unlock must spin briefly if CAS(tail, me, NULL) fails while me->next is still NULL',
          tag: 'C11 Implementation',
          takeaway:
            'Between a successor swapping tail and storing prev->next = me, a tiny window exists where tail != me yet me->next == NULL; unlock must wait for that link.',
          visual: (
            <CodeWalkthrough
              title="MCS Lock with C11 Acquire/Release Atomics"
              filename="mcs_lock.c"
              language="c"
              code={MCS_LOCK_CODE}
              steps={[
                {
                  title: 'Acquire: Swap Tail Atomically',
                  lines: [7, 8, 9, 10],
                  tag: 'Enqueue',
                  explanation:
                    'atomic_exchange(tail, me, acq_rel) publishes me as the new tail and returns prev. If prev == NULL, the lock was free and this thread enters immediately.',
                },
                {
                  title: 'Acquire: Link Predecessor & Spin Locally',
                  lines: [11, 12, 13],
                  tag: 'Local Spin',
                  explanation:
                    'Write prev->next = me (release) so prev knows whom to wake, then spin on me->locked (acquire). This forms a Synchronizes-With edge on handoff!',
                },
                {
                  title: 'Unlock Fast Path: CAS Tail Back to NULL',
                  lines: [17, 18, 19, 20, 21, 22],
                  tag: 'No Successor',
                  explanation:
                    'If me->next is NULL, try CAS(tail, me, NULL). If it succeeds, nobody arrived after us and the lock is now free.',
                },
                {
                  title: 'Unlock Slow Path: Close the Tail-Link Window',
                  lines: [23, 24, 26],
                  tag: 'Subtle Race',
                  explanation:
                    'If CAS failed, a successor ALREADY swapped tail to itself (lines 9) but has NOT yet executed line 11 (prev->next = succ). Unlock spins until me->next becomes non-NULL, then stores succ->locked = false (release).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through the Acquire/Release Handoff:</strong> Step through the four stages of the code
                walkthrough above: in <code>mcs_lock</code>, a thread swaps its local <code>me</code> node into{' '}
                <code>tail</code> (line 9) and receives <code>prev</code>. Between line 9 and line 11 (
                <code>prev-&gt;next = me</code>), <code>tail</code> already points to the newcomer, yet{' '}
                <code>prev-&gt;next</code> is still <code>NULL</code>. That is why <code>mcs_unlock</code> cannot
                simply return when <code>me-&gt;next == NULL</code>—it must first try <code>CAS(tail, me, NULL)</code>{' '}
                and, if that fails, spin until the newcomer stores <code>me-&gt;next</code>.
              </p>
              <p>
                Notice how Chapter 2’s <code>release</code>/<code>acquire</code> memory orders make MCS correct on weakly
                ordered ARM64 and RISC-V CPUs without extra <code>seq_cst</code> barriers: <code>prev-&gt;next = me</code>{' '}
                uses <code>release</code> paired with unlock’s <code>acquire</code> load of <code>me-&gt;next</code>,
                and <code>succ-&gt;locked = false</code> uses <code>release</code> paired with the waiter’s{' '}
                <code>acquire</code> spin load—establishing full <em>Happens-Before</em> across critical sections.
              </p>
            </>
          ),
        },
        {
          id: 'linux-qspinlock-and-cna',
          title: 'Linux qspinlock & Compact NUMA-Aware (CNA) Locks',
          subtitle: 'Fitting a full MCS queue lock + pending fast-path into 32 bits—and batching handoffs per socket',
          tag: 'Linux Kernel',
          fragments: 2,
          takeaway:
            'Linux qspinlock packs lock state, 1-waiter pending bit, and tail CPU ID into 4 bytes; CNA adds intra-socket handoff batching without growing the lock struct.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitField
                title="Linux Kernel 32-bit qspinlock Word (NR_CPUS < 16384)"
                wordWidthLabel="32-bit atomic_t val"
                defaultSelectedId="pending"
                segments={[
                  {
                    id: 'tail_cpu',
                    bits: '31:18',
                    name: 'tail_cpu + 1',
                    value: '14 bits',
                    widthWeight: 3.2,
                    tone: 'purple',
                    description:
                      'Encodes (CPU_ID + 1) of the MCS queue tail; 0 means queue empty. Looks up the per-CPU mcs_node array in O(1) without storing 64-bit pointers inside the spinlock!',
                    hardwareEffect: 'Keeps spinlock_t at 4 bytes (critical for struct page & inode cache density).',
                  },
                  {
                    id: 'tail_idx',
                    bits: '17:16',
                    name: 'tail_idx',
                    value: '2 bits',
                    widthWeight: 1.4,
                    tone: 'teal',
                    description:
                      'Per-CPU nesting index (0..3) distinguishing task, softirq, hardirq, and NMI contexts so an interrupt handler never overwrites the interrupted task’s MCS node.',
                  },
                  {
                    id: 'reserved',
                    bits: '15:9',
                    name: 'zero',
                    value: '0',
                    widthWeight: 1.2,
                    tone: 'default',
                    description: 'Zero-padded upper bits of the 8-bit pending byte in standard <16K CPU kernels.',
                  },
                  {
                    id: 'pending',
                    bits: '8',
                    name: 'pending',
                    value: '1 bit',
                    widthWeight: 1.1,
                    tone: 'warn',
                    description:
                      'Fast-path optimization for the 1st waiter: if only 1 thread contends, it sets pending=1 and spins directly on locked==0 without touching per-CPU MCS nodes!',
                    hardwareEffect: 'Avoids an extra cache miss to the mcs_node array under mild 2-core contention.',
                  },
                  {
                    id: 'locked',
                    bits: '7:0',
                    name: 'locked',
                    value: '0x00/0x01',
                    widthWeight: 1.6,
                    tone: 'ok',
                    description:
                      '1-byte lock ownership flag. Only the head of the MCS queue (or the single pending waiter) spins waiting for locked to become 0.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <h4 className="panel-box-title" style={{ color: 'var(--accent)' }}>Cohort Locks vs. CNA (Dice &amp; Kogan, EuroSys 2019)</h4>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Earlier <strong>Cohort Locks</strong> (2012) required extra per-socket locks (growing lock size). <strong>Compact NUMA-Aware (CNA)</strong> locks preserve the exact 4-byte <code>qspinlock</code> struct by splitting waiting MCS nodes into a <em>primary</em> (current socket) chain and a <em>secondary</em> (remote socket) chain!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <h4 className="panel-box-title" style={{ color: 'var(--ok)' }}>Bounded Intra-Socket Fairness</h4>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      On unlock, CNA passes ownership to the next waiter on the <strong>same NUMA socket</strong> (keeping critical-section data hot in local L3!). After a bounded intra-socket batch threshold (e.g., 65,536 handoffs or time cap), CNA flushes the secondary chain to guarantee starvation-freedom.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Because Linux embeds <code>spinlock_t</code> inside millions of kernel objects (<code>struct inode</code>,{' '}
                <code>struct dentry</code>, page-table locks), growing a spinlock from 4 bytes to an 8-byte MCS tail pointer was
                unacceptable. <strong><code>qspinlock</code></strong> (introduced in Linux 4.2 by Long, Zijlstra et al.) encodes the
                MCS queue tail as a <code>(cpu + 1, idx)</code> pair inside 32 bits, indexing into static per-CPU arrays of 4{' '}
                <code>mcs_spinlock</code> slots!
              </p>
              <Callout kind="research" title="CNA Handoff Speedup on 4-Socket Servers">
                In Dice &amp; Kogan’s EuroSys 2019 evaluation, keeping lock ownership and guarded cache lines within one socket for a
                bounded batch eliminated up to ~80% of cross-socket cache-line migrations under heavy kernel contention, yielding 2–4x
                higher throughput on 4-socket machines compared to strict FIFO MCS.
              </Callout>
            </>
          ),
          terms: ['qspinlock', 'Compact NUMA-Aware (CNA) Lock'],
          references: [
            {
              label: 'CNA: A Compact NUMA-Aware Lock',
              authors: 'Dice, Kogan',
              venue: 'ACM EuroSys',
              year: 2019,
            },
            {
              label: 'Lock Cohorting: A General Technique for Designing NUMA Locks',
              authors: 'Dice, Marathe, Shavit',
              venue: 'ACM PPoPP',
              year: 2012,
            },
          ],
        },
        {
          id: 'metric-chart-lock-handoff',
          title: 'Quantitative Comparison: Uncontended vs. 64-Core Contended Handoff',
          subtitle: 'Order-of-magnitude gap between local cache hits, cross-socket RFO storms, and kernel sleeps',
          tag: 'Cost Model',
          takeaway:
            'Moving from an uncontended 8 ns CAS to a 64-core TTAS storm or kernel futex sleep spans 2–3 orders of magnitude in per-handoff latency.',
          visual: (
            <MetricChart
              title="Typical Handoff Latency per Critical Section (2-Socket x86-64 Server, Contended @ 64 Threads)"
              defaultScale="log"
              items={[
                {
                  label: 'Uncontended CAS / qspinlock',
                  sublabel: '0 waiters · L1 hit',
                  value: 8,
                  displayValue: '~8 ns',
                  tone: 'ok',
                },
                {
                  label: 'CNA NUMA-Local Handoff',
                  sublabel: 'Same-socket L3 transfer',
                  value: 35,
                  displayValue: '~35 ns',
                  tone: 'teal',
                },
                {
                  label: 'MCS / qspinlock (Cross-Socket)',
                  sublabel: 'O(1) remote node wake',
                  value: 140,
                  displayValue: '~140 ns',
                  tone: 'accent',
                },
                {
                  label: 'Ticket Lock (64 Threads)',
                  sublabel: 'O(N) broadcast invalidation',
                  value: 950,
                  displayValue: '~950 ns',
                  tone: 'warn',
                },
                {
                  label: 'Naive TAS Spinlock (64 Threads)',
                  sublabel: 'Continuous RFO bus storm',
                  value: 2800,
                  displayValue: '~2,800 ns',
                  tone: 'danger',
                },
                {
                  label: 'Futex Sleep / Wake Round-Trip',
                  sublabel: 'Syscall + OS scheduler switch',
                  value: 3500,
                  displayValue: '~3.5 us',
                  tone: 'purple',
                },
              ]}
              footnote="Representative hardware order-of-magnitude ranges (2-socket x86-64); exact nanoseconds depend on interconnect topology, critical-section length, and CPU generation."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to Read the Log₁₀ vs. Linear Chart:</strong> Toggle between <strong>Log₁₀</strong> and{' '}
                <strong>Linear</strong> scale to see three clear regimes across orders of magnitude: (1) an uncontended
                atomic CAS (~8 ns) or NUMA-local CNA handoff (~35 ns) stays inside local socket L1/L3 caches; (2) a
                cross-socket MCS handoff pays ~140 ns for one interconnect hop, whereas Ticket (~950 ns) and naive TAS
                (~2,800 ns) implode because all 64 cores broadcast RFOs simultaneously; and (3) a kernel{' '}
                <code>futex</code> sleep/wake round-trip jumps to ~3.5 µs due to syscall entry and OS scheduler wakeup.
              </p>
              <p>
                That 400× gap between an uncontended CAS and a futex sleep explains why adaptive spinning (a few hundred
                nanoseconds) pays off only when cores are <em>not</em> oversubscribed.
              </p>
            </>
          ),
        },
        {
          id: 'check-mcs-and-cna',
          title: 'Diagnostic Check: MCS Tail-Link Race & NUMA Handoff',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          takeaway:
            'MCS unlock must spin until me->next != NULL after a failed tail CAS because the successor swapped tail before writing prev->next.',
          visual: (
            <CheckQuestion
              scenario={`// Broken MCS unlock (missing wait loop):\nif (me->next == NULL) {\n  if (CAS(&tail, me, NULL)) return;\n}\nsucc = me->next; succ->locked = false; // NULL dereference!`}
              prompt="Under concurrent execution, this shortened mcs_unlock() occasionally dereferences a NULL pointer on the last line even though CAS(&tail, me, NULL) just returned false. Why?"
              options={[
                {
                  id: 'a',
                  label: 'A successor swapped tail via atomic_exchange but has not written me->next yet',
                  detail: 'CAS failed because tail already points to the successor, while me->next stays NULL until prev->next = succ runs.',
                },
                {
                  id: 'b',
                  label: 'The failed CAS re-wrote tail back to me and erased the successor pointer',
                  detail: 'Compare-and-swap writes the expected value on failure, overwriting the successor node address stored in tail.',
                },
                {
                  id: 'c',
                  label: 'The successor already finished its critical section and freed its own qnode',
                  detail: 'Waiters allocate qnodes locally and release them immediately upon failing to observe me->next before unlocking.',
                },
                {
                  id: 'd',
                  label: 'Acquire ordering on me->next prevents seeing writes from other NUMA sockets',
                  detail: 'Cross-socket coherence requires a seq_cst fence before reading me->next; acquire only orders local L1 reads.',
                },
              ]}
              correctId="a"
              explanation="In MCS, lock acquisition executes two separate steps: (1) prev = atomic_exchange(&tail, me) and (2) prev->next = me. Between step (1) and step (2), tail != prev yet prev->next == NULL. If the holder unlocks during that exact window, CAS(&tail, me, NULL) fails, so unlock MUST spin on while (me->next == NULL) until the successor finishes step (2)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Diagnosing the Two-Instruction Window:</strong> In MCS, acquiring the lock is split across two
                distinct memory writes: (1) <code>prev = atomic_exchange(&amp;tail, me)</code> and (2){' '}
                <code>prev-&gt;next = me</code>. When the current holder enters <code>mcs_unlock()</code> between step
                (1) and step (2), <code>me-&gt;next</code> is still <code>NULL</code>, yet{' '}
                <code>CAS(&amp;tail, me, NULL)</code> fails because <code>tail</code> already points to the newcomer.
                The broken snippet skips spinning on <code>while (me-&gt;next == NULL)</code> and immediately dereferences{' '}
                <code>NULL</code>.
              </p>
              <p>
                Options B, C, and D invent false behaviors: a failed CAS never overwrites memory, waiting threads hold
                their <code>qnode</code> until after unlocking, and <code>acquire</code> loads always observe coherent
                cross-socket writes once published with <code>release</code>. This exact two-instruction race is a classic
                unit test for systematic concurrency model checkers like Rust <code>loom</code> (Chapter 10).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'flat-combining-wait-free-reads-and-profiling',
      number: '3.2.2',
      title: 'Flat Combining, Wait-Free Reads & Live Contention Profiling',
      depth: 'sota',
      summary:
        'Flat Combining cache-hot batching (SPAA 2010), Left-Right wait-free double buffering, Seqlock vs. RCU trade-offs, async executor lock cliffs, and live diagnosis with perf c2c, perf lock, and bpftrace.',
      prerequisites: ['3.2.1: MCS & NUMA Coherence', 'Ch 1: Wait-Free Progress'],
      terms: [
        'Flat Combining',
        'Left-Right Pattern',
        'Seqlock',
        'RCU (Read-Copy-Update)',
        'perf c2c (HITM)',
      ],
      slides: [
        {
          id: 'flat-combining-mechanism',
          title: 'Flat Combining (SPAA 2010): Turning Contention Into Cache-Hot Batching',
          subtitle: 'When a structure cannot be sharded, stop migrating its cache lines and batch work on one core',
          tag: 'Combining',
          fragments: 3,
          takeaway:
            'Flat Combining keeps a contended sequential structure pinned in one combiner core’s L1 cache, turning N cross-core misses into sequential local hits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FlatCombiningSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title">1. Publish, Don’t Steal</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Each thread writes its request into a thread-local padded <strong>Publication Record</strong> once linked into a global list, then tries <code>try_lock(combiner)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--ok)' }}>2. Single-Core L1 Batch</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The lock winner acts as <strong>Combiner</strong>: it scans active slots and runs <em>every</em> pending operation against a plain sequential stack/queue—zero atomics inside the data structure!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--accent)' }}>3. Waiters Spin Locally</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Waiters spin on their own slot’s <code>done</code> flag. Periodically the combiner prunes idle thread records so scans stay proportional to active contenders.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Flat Combining</strong> (Hendler, Incze, Shavit &amp; Tzafrir, <em>SPAA</em> 2010) challenges the assumption
                that fine-grained locking or lock-free CAS loops always win for unshardable structures (like priority queues/heaps or
                single-ended stacks). Even with a fair MCS lock, migrating a 10-cache-line binary heap across 32 cores on every{' '}
                <code>delete_min()</code> incurs 10 cross-core cache misses per operation!
              </p>
              <Callout kind="research" title="Why Flat Combining Outperforms Lock-Free Stacks Under Heavy Load">
                With Flat Combining, if 32 threads arrive concurrently, one core pays the cache migration once and executes all 32
                heap/stack operations at L1 hit speed (~1–3 ns/op), delivering 3–5x higher throughput than lock-free Treiber stacks
                under saturation. Trade-off: higher tail latency if a combiner is preempted mid-batch (mitigated by capping batch passes).
              </Callout>
            </>
          ),
          terms: ['Flat Combining'],
          references: [
            {
              label: 'Flat Combining and the Synchronization-Parallelism Tradeoff',
              authors: 'Hendler, Incze, Shavit, Tzafrir',
              venue: 'ACM SPAA',
              year: 2010,
            },
          ],
        },
        {
          id: 'left-right-wait-free-reads',
          title: 'Left–Right Double Buffering: Truly Wait-Free Reads Alongside Writers',
          subtitle: 'Maintain two replicas so readers finish in bounded steps without ever blocking on or retrying behind writers',
          tag: 'Wait-Free Reads',
          takeaway:
            'Left–Right sacrifices 2x memory and 2x write execution to guarantee wait-free, zero-retry reads—unlike Seqlocks where continuous writes starve readers.',
          visual: (
            <StateTrace
              title="Left–Right Protocol Step-by-Step (Ramalhete & Correia 2015)"
              columns={['Component', 'State', 'Transition']}
              steps={[
                {
                  label: 'Steady Reads',
                  summary: 'versionIndex = 0 (Left). Readers increment readIndicator[0], read Left wait-free, and decrement readIndicator[0].',
                  status: 'normal',
                  state: {
                    versionIndex: '0 (Left active)',
                    'readIndicator[0]': '3 active readers',
                    'readIndicator[1]': '0 active readers',
                    writersMutex: 'unlocked',
                    'Left / Right': 'Left = {v1}, Right = {v1}',
                  },
                },
                {
                  label: 'Write Inactive Copy',
                  summary: 'Writer locks writersMutex and applies mutation ONLY to inactive Right instance. Left readers proceed undisturbed!',
                  status: 'normal',
                  state: {
                    versionIndex: '0 (Left active)',
                    'readIndicator[0]': '3 active readers',
                    'readIndicator[1]': '0 active readers',
                    writersMutex: 'LOCKED by Writer',
                    'Left / Right': 'Left = {v1}, Right = {v2}',
                  },
                },
                {
                  label: 'Flip Version Index',
                  summary: 'Writer stores versionIndex = 1 (release) so all NEW readers route immediately to Right (v2), wait-free!',
                  status: 'ok',
                  state: {
                    versionIndex: '1 (Right active)',
                    'readIndicator[0]': '3 draining (v1)',
                    'readIndicator[1]': '2 new readers (v2)',
                    writersMutex: 'LOCKED by Writer',
                    'Left / Right': 'Left = {v1}, Right = {v2}',
                  },
                },
                {
                  label: 'Drain Old Readers',
                  summary: 'Writer waits ONLY for readIndicator[0] == 0 (old Left readers finish). New readers on Right never block the writer!',
                  status: 'normal',
                  state: {
                    versionIndex: '1 (Right active)',
                    'readIndicator[0]': '0 (drained!)',
                    'readIndicator[1]': '4 active readers',
                    writersMutex: 'LOCKED by Writer',
                    'Left / Right': 'Left = {v1}, Right = {v2}',
                  },
                },
                {
                  label: 'Converge Left Copy',
                  summary: 'With zero readers on Left, writer applies {v2} to Left and unlocks writersMutex. Next write flips 1 → 0.',
                  status: 'ok',
                  state: {
                    versionIndex: '1 (Right active)',
                    'readIndicator[0]': '0 active readers',
                    'readIndicator[1]': '4 active readers',
                    writersMutex: 'unlocked',
                    'Left / Right': 'Left = {v2}, Right = {v2}',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Compare the three classic read-mostly synchronization families:
              </p>
              <ul>
                <li>
                  <strong>Seqlock</strong> (Linux <code>seqlock_t</code>): Zero memory duplication. Writers increment an odd/even
                  sequence counter before and after mutating Plain Old Data (POD) fields; readers read the counter before and after, retrying if odd or
                  changed. Great for small structs (timestamps/routing metrics), but readers are <em>not</em> wait-free and cannot
                  safely follow pointers that might be freed mid-read.
                </li>
                <li>
                  <strong>Left–Right</strong> (Ramalhete &amp; Correia 2015, Rust <code>evmap</code> / <code>left-right</code> crate):
                  Uses two full copies + sharded/distributed <code>readIndicator</code> counters (striped per core to avoid false sharing!).
                  Readers are strictly <strong>population-oblivious wait-free</strong>.
                </li>
                <li>
                  <strong>RCU (Read-Copy-Update)</strong> (McKenney): Writers publish a new version pointer atomically and defer freeing
                  the old version until a grace period finishes—generalized in Chapter 5 (Safe Memory Reclamation).
                </li>
              </ul>
            </>
          ),
          terms: ['Left-Right Pattern', 'Seqlock', 'RCU (Read-Copy-Update)'],
          references: [
            {
              label: 'Left-Right: A Concurrency Control Technique with Wait-Free Population Oblivious Reads',
              authors: 'Ramalhete, Correia',
              venue: 'DISC 2015 Brief Announcement (LNCS 9363) / HAL hal-01207881',
              year: 2015,
            },
          ],
        },
        {
          id: 'synchronization-pattern-decision-matrix',
          title: 'Staff Reference Matrix: Choosing the Right Synchronization Pattern',
          subtitle: 'Comparing progress guarantees, 64-core cache behavior, memory cost, and async-runtime safety',
          tag: 'Decision Matrix',
          fragments: 2,
          takeaway:
            'Match synchronization to workload shape: sharded futexes for general mutable maps, Flat Combining for unshardable hotspots, Left–Right/RCU for read-heavy control planes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem', overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.79rem' }}>
                  <thead>
                    <tr>
                      <th>Pattern</th>
                      <th>Read Progress</th>
                      <th>Write Progress</th>
                      <th>64-Core Cache Traffic</th>
                      <th>Memory Overhead</th>
                      <th>Best Workload</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono"><strong>Futex Mutex</strong></td>
                      <td>Blocking</td>
                      <td>Blocking</td>
                      <td>Low sleep; wakes stall</td>
                      <td>4 B (1 B parking_lot)</td>
                      <td>General coarse/medium CS</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>MCS / qspinlock</strong></td>
                      <td>Spin-FIFO</td>
                      <td>Spin-FIFO</td>
                      <td>O(1) local spin</td>
                      <td>4 B lock + per-CPU node</td>
                      <td>Kernel / pinned sub-us CS</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>Sharded RWLock</strong></td>
                      <td>Shared-Block</td>
                      <td>Exclusive</td>
                      <td>Divided by K shards</td>
                      <td>K × 64 B (padded)</td>
                      <td>Partitionable key-value maps</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>Flat Combining</strong></td>
                      <td>Blocking-Batch</td>
                      <td>Blocking-Batch</td>
                      <td>L1-hot on combiner</td>
                      <td>1 padded slot / thread</td>
                      <td>Contended heaps, lists, stacks</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>Seqlock</strong></td>
                      <td>Optimistic retry</td>
                      <td>Wait-free*</td>
                      <td>0 read RFOs (POD only)</td>
                      <td>8 B counter</td>
                      <td>Small POD stats / clocks</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>Left–Right / RCU</strong></td>
                      <td><strong>Wait-Free</strong></td>
                      <td>Serialized</td>
                      <td>0 read RFOs (distributed ctr)</td>
                      <td>2× state (or delta)</td>
                      <td>99% read routing/config tables</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.6rem 0.85rem' }}>
                    <h4 className="panel-box-title" style={{ color: 'var(--accent)' }}>Rule 1: Keep Mutex Sections Pure &amp; Short</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hold blocking mutexes only around fast in-memory updates (microseconds, zero I/O, zero nested callbacks) to prevent convoying and AB–BA deadlocks.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.6rem 0.85rem' }}>
                    <h4 className="panel-box-title" style={{ color: 'var(--ok)' }}>Rule 2: Isolate Read Paths &amp; Shard Hot Keys</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For read-heavy tables, avoid shared RWLock reader counters—use Left–Right/RCU or cache-line-padded sharding; for unshardable hotspots, use Flat Combining.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                *Note on Seqlock write progress: a single-writer seqlock (or writer protected by a spinlock) never waits on readers,
                though multiple concurrent writers still serialize on the write lock.
              </p>
              <Callout kind="research" title="Composable Alternative: Software & Hardware Transactional Memory (STM / HTM) & Opacity">
                Unlike locks, <strong>Transactional Memory</strong> (HTM: Herlihy &amp; Moss 1993; STM: Shavit &amp; Touitou 1995) composes atomic blocks declaratively without explicit lock ordering. Correctness requires <strong>Opacity</strong> (Guerraoui &amp; Kapalka 2008): even aborted/in-flight transactions must never observe an inconsistent memory snapshot (avoiding divide-by-zero or infinite loops before abort).
              </Callout>
              <Callout kind="production" title="Forward Preview (Ch 8–9): Blocking Mutexes in M:N & Async Runtimes">
                In user-space task runtimes, never hold an OS-blocking mutex across a suspension point: in Rust Tokio (Ch 9), holding <code>std::sync::MutexGuard</code> across <code>.await</code> can deadlock the worker thread (drop sync guards first, or use <code>tokio::sync::Mutex</code> only when guards span <code>.await</code>). Similarly, on JVM 21 virtual threads (Ch 8), blocking inside <code>synchronized</code> pinned the carrier thread until JDK 24 JEP 491 fixed monitor unmounting.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Transactional Memory: Architectural Support for Lock-Free Data Structures',
              authors: 'Herlihy, Moss',
              venue: 'ISCA',
              year: 1993,
            },
            {
              label: 'Software Transactional Memory',
              authors: 'Shavit, Touitou',
              venue: 'PODC',
              year: 1995,
            },
            {
              label: 'On the Correctness of Transactional Memory (Opacity)',
              authors: 'Guerraoui, Kapalka',
              venue: 'PPoPP',
              year: 2008,
            },
          ],
        },
        {
          id: 'live-contention-profiling-cli',
          title: 'Observing & Proving Contention in Production: perf c2c, perf lock & eBPF',
          subtitle: 'Never guess where contention lives—measure Remote HITM cache lines, futex waits, and lock-order graphs',
          tag: 'Live Diagnostics',
          takeaway:
            'Use perf c2c to catch false sharing (HITM offsets), perf lock contention for wait-time stacks, bpftrace for futex storms, and TSan/lockdep for AB-BA inversions.',
          visual: (
            <CodeWalkthrough
              title="Production Contention & False-Sharing Diagnostic Playbook"
              filename="contention_debug.sh"
              language="bash"
              code={PROFILING_CLI_CODE}
              steps={[
                {
                  title: 'perf c2c: Catch False Sharing & Lock Bouncing',
                  lines: [1, 2, 3],
                  tag: 'Hardware PMU',
                  explanation:
                    'Hardware PEBS (Processor Event-Based Sampling) / IBS (Instruction-Based Sampling) samples Remote HITM (Hit In Modified) and Local HITM events. The report (-d rmt) prints the exact 64-byte cache-line address, offending offsets (+0x00, +0x08), and source lines.',
                },
                {
                  title: 'perf lock contention: Kernel Lock Wait Attribution',
                  lines: [5, 6],
                  tag: 'eBPF Lock Profiler',
                  explanation:
                    'Uses kernel eBPF tracepoints (-b) to aggregate contended count, total wait, max wait (-F), and call stacks across kernel locks (-Y mutex,spinlock,rwsem,futex_hb). For userspace pthread_mutex_t wait attribution, pair with bpftrace uprobes or sys_enter_futex latency histograms.',
                },
                {
                  title: 'bpftrace: Spot Futex Convoying Live',
                  lines: [8, 9],
                  tag: 'Syscall Trace',
                  explanation:
                    'Masks FUTEX_CMD_MASK (args->op & 0x7f) to count FUTEX_WAIT (0) vs. FUTEX_WAKE (1) per binary. High WAIT/WAKE rates paired with context switches confirm userspace lock convoying.',
                },
                {
                  title: 'ThreadSanitizer: Catch Latent AB-BA Deadlocks',
                  lines: [11, 12],
                  tag: 'Dynamic Graph',
                  explanation:
                    'TSan tracks every lock-acquisition directed edge (L1 → L2) in its lock-order graph and flags lock-order-inversion cycles even if the deadlock did not actually trigger during the test run!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Reading <code>perf c2c report</code> output: sort by <code>RmtHitm</code> (cross-socket Hit-In-Modified) first, then{' '}
                <code>LclHitm</code> (same-socket L3 Hit-In-Modified). If one cache line shows multiple writers at <em>different</em>{' '}
                byte offsets (e.g., <code>0x00</code> and <code>0x08</code>), that is textbook <strong>false sharing</strong>—fixable
                with <code>alignas(64)</code>. If both reads and writes hit offset <code>0x00</code>, that is <strong>true sharing</strong>{' '}
                (a contended lock or unsharded atomic), fixable via sharding, MCS/CNA, or Flat Combining.
              </p>
            </>
          ),
          terms: ['perf c2c (HITM)'],
        },
        {
          id: 'production-cliffs-and-incidents',
          title: 'Production Tuning Cliffs & Real-World Lock Failure Modes',
          subtitle: 'Where textbook lock assumptions break under Linux CFS quotas, glibc defaults, and 64-core fleets',
          tag: 'Production Cliffs',
          fragments: 4,
          takeaway:
            'Production cliffs arise from container CPU throttling under spinlocks, 100%-read RWLock RFOs, unpadded shard arrays, and blocking inside async workers.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--danger)' }}>1. glibc pthread_rwlock 100%-Read Collapse</h4>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Teams convert a hot config mutex to <code>pthread_rwlock_t</code> expecting linear read scaling—only to see 64-core read QPS drop below single-core! Cause: every <code>rdlock()</code> / <code>unlock()</code> atomically mutates one shared counter line. Fix: thread-local/Left–Right/RCU reads.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--warn)' }}>2. Kubernetes cpu.max CFS Throttling + Spinlocks</h4>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    In containers capped at e.g. 2 vCPUs while spawning 16 worker threads, CFS quota exhaustion can freeze a spinlock holder for 100 ms! All remaining runnable threads burn quota spinning. Always use futex-backed mutexes in userspace.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--accent)' }}>3. Rust Mutex Poisoning &amp; Unchecked Unlocks</h4>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    <code>std::sync::Mutex</code> marks a lock <em>poisoned</em> if a thread panics while holding it—preventing silent invariant corruption. Calling <code>.lock().unwrap()</code> cascades panics across workers; audit invariants or use <code>parking_lot</code> only where panic safety holds.
                  </p>
                </div>
              </Fragment>
              <Fragment index={4} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--purple)' }}>4. Unpadded Sharded Tables &amp; Adjacent Prefetchers</h4>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Sharding 64 mutexes in an array <code>pthread_mutex_t locks[64]</code> packs locks on adjacent/same 64 B lines (and triggers 128 B L2 adjacent-line prefetchers on x86-64). Pad shard structs to 64–128 B and confirm zero <code>HITM</code> with <code>perf c2c</code>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Synthesizing the Four Production Cliffs:</strong> Every card above illustrates a case where a
                locally sensible choice fails under real cluster conditions: (1) swapping a mutex for{' '}
                <code>pthread_rwlock_t</code> hurts 95% read scaling because reader counters are shared writes; (2)
                user-space spinlocks collapse under Kubernetes CFS CPU quotas because throttled holders freeze spinners;
                (3) Rust <code>Mutex</code> poisoning converts one worker panic into cascading panics if callers blindly{' '}
                <code>.unwrap()</code>; and (4) adjacent array-packed shard locks trigger false sharing and hardware
                adjacent-line prefetchers unless padded to 64–128 bytes.
              </p>
              <Callout kind="pitfall" title="Diagnostic Checklist Before Choosing Lock-Free (Chapter 5)">
                Before rewriting a contended component into lock-free CAS queues or Hazard Pointers (Chapter 5), run{' '}
                <code>perf c2c</code> and <code>perf lock contention</code>: 80%+ of production lock bottlenecks dissolve via{' '}
                <strong>64 B cache-line padding + 16–64-way sharding + Left–Right/RCU reads</strong> without sacrificing lock invariants.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-combining-left-right-c2c',
          title: 'Diagnostic Check: Flat Combining, Left–Right & perf c2c HITM',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          takeaway:
            'Every pthread_rwlock_rdlock() mutates a shared reader counter line; Left–Right / RCU eliminates read-side RFOs via per-core read indicators.',
          visual: (
            <CheckQuestion
              scenario={`perf c2c report --stdio (64-core server, 95% reads / 5% writes):\n  Cacheline 0x7f12_4000: Total RmtHitm = 48,210\n    +0x00 (pthread_rwlock_t::__readers): 24,900 HITM\n    +0x04 (pthread_rwlock_t::__writers): 23,310 HITM`}
              prompt="An in-memory routing service replaced a global mutex with pthread_rwlock_t for a 95% read workload, yet 64-core throughput dropped and perf c2c flagged 48,210 Remote HITM stalls on +0x00. Which redesign eliminates reader coherence traffic while guaranteeing wait-free reads?"
              options={[
                {
                  id: 'a',
                  label: 'Replace pthread_rwlock_t with a single global Ticket Lock across cores',
                  detail: 'Ticket locks serialize readers fairly in FIFO order and reduce cross-socket HITM traffic to zero per read.',
                },
                {
                  id: 'b',
                  label: 'Pad the routing table payload structs to alignas(64) under the RWLock',
                  detail: 'Aligning routing entries prevents readers from colliding on payload bytes while still sharing __readers.',
                },
                {
                  id: 'c',
                  label: 'Switch to a pure TTAS spinlock with randomized exponential backoff',
                  detail: 'Waiters poll in MESI Shared state so read throughput scales linearly across all 64 cores under contention.',
                },
                {
                  id: 'd',
                  label: 'Switch to Left–Right double buffering with per-core readIndicator slots',
                  detail: 'Readers only update their own padded readIndicator and never contend on a shared lock or retry behind writes.',
                },
              ]}
              correctId="d"
              explanation="The perf c2c report proves true sharing on pthread_rwlock_t::__readers (+0x00): every read_lock/read_unlock performs an atomic write to the shared reader counter, bouncing that cache line across NUMA sockets. Left–Right double buffering with per-core padded readIndicator slots eliminates all shared cache-line writes on the read path and guarantees wait-free reads."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Reading the perf c2c Evidence:</strong> Notice the exact offsets in the scenario:{' '}
                <code>+0x00 (__readers)</code> and <code>+0x04 (__writers)</code> are inside the lock struct itself,
                proving <strong>true sharing</strong> on the RWLock’s internal reader counter (which eliminates Option B,
                since padding routing entries leaves <code>__readers</code> untouched). Ticket locks (Option A) serialize
                all readers and still bounce <code>now_serving</code>, while TTAS spinlocks (Option C) still serialize
                readers behind writers and fail under preemption. Only Option D (Left–Right) gives readers disjoint
                padded slots and wait-free progress.
              </p>
              <p>
                With this chapter complete, we know the physical limits of lock-based design—and when even padded
                sharding, MCS/CNA, or Flat Combining is not enough. Chapter 4 introduces{' '}
                <strong>Transactional Memory (STM, HTM) &amp; Opacity</strong> for composable multi-key updates, and
                Chapter 5 steps into <strong>Lock-Free Data Structures &amp; Safe Memory Reclamation (SMR)</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
