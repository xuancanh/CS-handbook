import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart, SequenceDiagram } from '@/primitives';

const SEQLOCK_CODE = `// Linux Seqlock (seqcount_t): Zero-Write Readers for Flat Data (e.g., ktime)
// seq is EVEN when stable, ODD while a writer is mutating the payload.

// WRITER (serialized against other writers by internal spinlock):
void write_seqlock_update(struct timekeeper *tk, u64 new_sec, u64 new_ns) {
    spin_lock(&tk->lock);
    WRITE_ONCE(tk->seq, tk->seq + 1);  // EVEN -> ODD (write in progress!)
    smp_wmb();                         // order seq increment BEFORE payload writes
    tk->sec = new_sec;
    tk->nsec = new_ns;
    smp_wmb();                         // order payload writes BEFORE seq even
    WRITE_ONCE(tk->seq, tk->seq + 1);  // ODD -> EVEN (publish consistent snapshot)
    spin_unlock(&tk->lock);
}

// READER (NEVER writes to shared cache line! Zero MESI invalidations!):
u64 read_time_snapshot(const struct timekeeper *tk, u64 *out_ns) {
    unsigned seq;
    u64 sec, nsec;
    do {
        seq = READ_ONCE(tk->seq);      // 1. Sample sequence counter
        if (seq & 1) { cpu_relax(); continue; } // Writer active -> retry
        smp_rmb();                     // 2. Order seq load BEFORE payload loads
        sec  = READ_ONCE(tk->sec);     // 3. Copy flat value fields
        nsec = READ_ONCE(tk->nsec);
        smp_rmb();                     // 4. Order payload loads BEFORE re-check
    } while (READ_ONCE(tk->seq) != seq); // 5. Retry if writer intervened!
    *out_ns = nsec;
    return sec;
}`;

function ReadersWritersSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Readers-Writers concurrency modes: Shared Read Mode permits multiple concurrent readers simultaneously while blocking writers; Exclusive Write Mode permits exactly one writer while blocking all readers and other writers"
    >
      {/* Left: Shared Read Mode */}
      <rect x="14" y="12" width="386" height="166" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="207" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Shared Mode: Multiple Concurrent Readers Allowed
      </text>

      {[
        { x: 32, label: 'Reader 1' },
        { x: 152, label: 'Reader 2' },
        { x: 272, label: 'Reader N' },
      ].map((r) => (
        <g key={r.label}>
          <rect x={r.x} y="48" width="108" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x={r.x + 54} y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
            {r.label} (read)
          </text>
        </g>
      ))}

      <rect x="44" y="96" width="326" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="207" y="115" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Data Structure (Read-Only Access: Safe!)
      </text>

      <rect x="74" y="138" width="266" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="4 3" />
      <text x="207" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Writers BLOCKED until active readers == 0
      </text>

      {/* Right: Exclusive Write Mode */}
      <rect x="420" y="12" width="386" height="166" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="613" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Exclusive Mode: Single Writer Only
      </text>

      <rect x="525" y="48" width="176" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="613" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Writer 1 (Exclusive Mutate)
      </text>

      <rect x="450" y="96" width="326" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="613" y="115" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Data Structure (Safe In-Place Update)
      </text>

      <rect x="450" y="138" width="326" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="4 3" />
      <text x="613" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        ALL Readers &amp; Other Writers BLOCKED
      </text>
    </svg>
  );
}

function TreeRcuSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tree RCU hierarchical rcu_node combining tree aggregating quiescent states from 256 CPUs up to the root rcu_node"
    >
      {/* Root rcu_node */}
      <rect x="270" y="12" width="280" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="410" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Root rcu_node (level 0 · qsmask)
      </text>
      <text x="410" y="47" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Grace Period Ends when root qsmask == 0!
      </text>

      {/* Connector lines Root -> Leaves */}
      <line x1="350" y1="56" x2="145" y2="92" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="410" y1="56" x2="410" y2="92" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="470" y1="56" x2="675" y2="92" stroke="var(--border-strong)" strokeWidth="1.8" />

      {/* Leaf rcu_nodes */}
      {[
        { x: 30, label: 'Leaf rcu_node 0', sub: 'CPUs 0..15 · own lock' },
        { x: 295, label: 'Leaf rcu_node 1', sub: 'CPUs 16..31 · own lock' },
        { x: 560, label: 'Leaf rcu_node k', sub: 'CPUs 240..255 · own lock' },
      ].map((leaf) => (
        <g key={leaf.label}>
          <rect x={leaf.x} y="92" width="230" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
          <text x={leaf.x + 115} y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
            {leaf.label}
          </text>
          <text x={leaf.x + 115} y="125" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {leaf.sub}
          </text>
        </g>
      ))}

      {/* Lines Leaf -> CPUs */}
      {[145, 410, 675].map((cx) => (
        <g key={cx}>
          <line x1={cx - 60} y1="134" x2={cx - 75} y2="164" stroke="var(--border-strong)" strokeWidth="1.4" />
          <line x1={cx} y1="134" x2={cx} y2="164" stroke="var(--border-strong)" strokeWidth="1.4" />
          <line x1={cx + 60} y1="134" x2={cx + 75} y2="164" stroke="var(--border-strong)" strokeWidth="1.4" />
        </g>
      ))}

      {/* Per-CPU rcu_data blocks */}
      {[
        { x: 25, label: 'CPU 0..15 rcu_data (local QS + cblist)' },
        { x: 290, label: 'CPU 16..31 rcu_data (local QS + cblist)' },
        { x: 555, label: 'CPU 240..255 rcu_data (local QS + cblist)' },
      ].map((cpu) => (
        <g key={cpu.label}>
          <rect x={cpu.x} y="164" width="240" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x={cpu.x + 120} y="183" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--ok)">
            {cpu.label}
          </text>
          <text x={cpu.x + 120} y="198" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
            Only last CPU in leaf propagates ↑ to root!
          </text>
        </g>
      ))}
    </svg>
  );
}

function RcuGracePeriodSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Multi-CPU RCU Grace Period timeline showing CPU 0 and CPU 2 finishing pre-existing v1 readers and hitting Quiescent States while CPU 3 starts a post-publish v2 reader that does not delay kfree(v1)"
    >
      {/* Background container */}
      <rect x="10" y="8" width="800" height="204" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Grace Period shaded window */}
      <rect x="260" y="34" width="330" height="150" fill="var(--purple-soft)" opacity="0.55" />
      <text x="425" y="25" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        ←——— Grace Period (GP): Every CPU Passes ≥ 1 Quiescent State ———→
      </text>

      {/* Vertical dashed boundary: t_pub */}
      <line x1="260" y1="30" x2="260" y2="192" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="260" y="205" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        t_pub: publish v2
      </text>

      {/* Vertical dashed boundary: t_end */}
      <line x1="590" y1="30" x2="590" y2="192" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="590" y="205" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        t_end: kfree(v1) SAFE!
      </text>

      {/* CPU 0: Pre-existing Reader A -> QS early */}
      <text x="24" y="62" fontSize="10" fontWeight="700" fill="var(--text)">CPU 0</text>
      <line x1="80" y1="58" x2="788" y2="58" stroke="var(--border)" strokeWidth="1.5" />
      <rect x="120" y="45" width="235" height="24" rx="5" fill="var(--accent)" />
      <text x="237" y="61" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">Pre-existing Reader A (reads v1)</text>
      <circle cx="385" cy="58" r="8" fill="var(--ok)" />
      <text x="385" y="61" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">QS</text>
      <text x="438" y="53" fontSize="8.5" fill="var(--ok)">ctx switch / user mode</text>

      {/* CPU 1: Idle / User Mode -> immediate QS */}
      <text x="24" y="100" fontSize="10" fontWeight="700" fill="var(--text)">CPU 1</text>
      <line x1="80" y1="96" x2="788" y2="96" stroke="var(--border)" strokeWidth="1.5" />
      <circle cx="308" cy="96" r="8" fill="var(--ok)" />
      <text x="308" y="99" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">QS</text>
      <text x="326" y="92" fontSize="8.7" fill="var(--ok)">Already in idle / user space → instant QS!</text>

      {/* CPU 2: Pre-existing Reader B -> longest reader, ends GP */}
      <text x="24" y="138" fontSize="10" fontWeight="700" fill="var(--text)">CPU 2</text>
      <line x1="80" y1="134" x2="788" y2="134" stroke="var(--border)" strokeWidth="1.5" />
      <rect x="175" y="121" width="380" height="24" rx="5" fill="var(--warn)" />
      <text x="365" y="137" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">Pre-existing Reader B (reads v1 — holds GP open!)</text>
      <circle cx="580" cy="134" r="8" fill="var(--ok)" />
      <text x="580" y="137" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">QS</text>

      {/* CPU 3: Post-publish Reader C (sees ONLY v2!) */}
      <text x="24" y="176" fontSize="10" fontWeight="700" fill="var(--text)">CPU 3</text>
      <line x1="80" y1="172" x2="788" y2="172" stroke="var(--border)" strokeWidth="1.5" />
      <circle cx="290" cy="172" r="8" fill="var(--ok)" />
      <text x="290" y="175" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">QS</text>
      <rect x="330" y="159" width="430" height="24" rx="5" fill="var(--teal)" />
      <text x="545" y="175" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">Post-publish Reader C (reads ONLY v2 → NEVER blocks kfree(v1)!)</text>
    </svg>
  );
}

function SrcuTwoSlotSvg() {
  return (
    <svg
      viewBox="0 0 820 82"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="SRCU 2-slot per-CPU counter flip showing writer toggling active index from slot 0 to slot 1 so new sleeping readers enter slot 1 while writer drains only slot 0"
    >
      <rect x="10" y="6" width="800" height="70" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="24" y="25" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        How SRCU Lets Readers Sleep Without Stalling Global RCU (2-Slot Counter Flip):
      </text>
      <rect x="24" y="34" width="236" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="142" y="48" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Old Slot [idx = 0]: Draining</text>
      <text x="142" y="60" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Pre-existing sleeping readers finish here</text>

      <text x="305" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">flip idx: 0 → 1</text>

      <rect x="352" y="34" width="232" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="468" y="48" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">New Slot [idx = 1]: Active</text>
      <text x="468" y="60" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">New readers increment local cpu[1]!</text>

      <rect x="600" y="34" width="196" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="698" y="48" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">When Σ(slot 0) == 0</text>
      <text x="698" y="60" textAnchor="middle" fontSize="8.3" fill="var(--ok)">SRCU Grace Period ends!</text>
    </svg>
  );
}

export const seqlocksAndRcuTopic: Topic = {
  id: 'seqlocks-and-rcu',
  number: '5.4',
  title: 'Lock-Free Reads — Seqlocks & RCU',
  summary:
    'Why traditional reader-writer locks collapse at 64–128 cores due to hidden atomic writes, how Seqlocks give zero-write reads for flat structs (and break on pointers), and deep Linux RCU internals (publish/subscribe, grace periods, Classic/Preempt/SRCU, Tree RCU, and stall/OOM failure modes).',
  status: 'ready',
  sections: [
    {
      id: 'why-rwlocks-collapse',
      number: '5.4.1',
      title: 'The Readers–Writers Problem, Classic RW-Locks & Multi-Socket Collapse',
      depth: 'concept',
      summary:
        'The formal Readers–Writers problem and starvation trade-offs, how classic reader-writer locks track active readers via a shared counter, and why that hidden atomic write collapses throughput on 64-core servers.',
      prerequisites: ['Topic 5.1 (MESI Cache Coherence & Atomics)', 'Topic 5.2 (Spinlock Cache-Line Storms)'],
      terms: ['readers-writers problem', 'readers-preference', 'writers-preference', 'writer starvation', 'readers_count', 'rwlock', 'rw_semaphore', 'shared reader count', 'cache-line ping-pong', 'NUMA collapse', 'read-mostly scaling'],
      slides: [
        {
          id: 'readers-writers-problem',
          title: 'The Readers–Writers Problem & Starvation Trade-Offs',
          subtitle: 'Many real workloads (routing tables, caches, VFS paths) are 99% reads. Serializing pure readers with a plain mutex throws away parallelism — but scheduling readers vs. writers introduces fairness hazards.',
          tag: 'Concurrency Foundations',
          fragments: 1,
          takeaway: 'Readers never conflict with other readers, while writers require exclusivity — choosing Readers-Preference vs. Writers-Preference trades throughput against starvation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ReadersWritersSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Readers-Preference (First Readers–Writers Problem)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      No reader waits unless a writer currently holds the lock — new readers can “barge in” while
                      existing readers are inside. <strong>Hazard:</strong> under a continuous stream of overlapping
                      readers, a waiting writer can suffer <strong>indefinite writer starvation</strong>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Writers-Preference &amp; Fair / FIFO Policies
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Once a writer arrives, incoming readers queue behind it so active readers drain and the writer
                      runs promptly (<em>Second Readers–Writers Problem</em>). <strong>Hazard:</strong> bursty writers
                      can starve readers. Production locks (Linux <code>qrwlock</code> / <code>rwsem</code>) use{' '}
                      <strong>FIFO / phase-fair queuing</strong> so neither side starves!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['readers-writers problem', 'Courtois Heymans Parnas', 'readers-preference', 'writers-preference', 'writer starvation', 'phase-fair rwlock'],
          notes: (
            <>
              <p>
                Formulated by Courtois, Heymans, and Parnas (CACM 1971), the <strong>Readers–Writers Problem</strong>{' '}
                models any shared data structure where reads outnumber writes by 10×–10,000×:
              </p>
              <ul>
                <li>
                  <strong>Why a plain mutex hurts read-heavy workloads:</strong> A mutex enforces 1-at-a-time
                  exclusion even when 32 threads only want to read an immutable routing entry — capping throughput at
                  single-core speed.
                </li>
                <li>
                  <strong>Compatibility matrix:</strong> Read+Read = Compatible; Read+Write = Conflict; Write+Write =
                  Conflict.
                </li>
                <li>
                  <strong>Beware of lock upgrading (Read → Write):</strong> If two threads both hold a read lock and
                  try to upgrade to a write lock in place, each waits for the other reader to leave — an instant{' '}
                  <strong>upgrade deadlock</strong>! Always release the read lock and re-acquire as writer (then
                  re-validate state), or use a dedicated upgrade lock.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Concurrent Control with “Readers” and “Writers”',
              authors: 'P. J. Courtois, F. Heymans, & D. L. Parnas',
              venue: 'Communications of the ACM',
              year: 1971,
            },
          ],
        },
        {
          id: 'classic-rwlock-mechanism',
          title: 'How a Classic Reader-Writer Lock Works (readers_count + writer_lock)',
          subtitle: 'To know when it is safe to admit a writer, the lock must count how many readers are currently inside — by mutating a shared counter on EVERY read.',
          tag: 'Lock Anatomy',
          fragments: 1,
          takeaway: 'Every classic RW-lock reader increments a shared readers_count on entry and decrements it on exit — first reader locks writer_lock, last reader unlocks it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Textbook Reader-Writer Lock (Mutex + Counter)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.5rem 0.6rem', borderRadius: 6, fontSize: '0.73rem', lineHeight: 1.52 }}>
                      <span style={{ color: 'var(--text-muted)' }}>// Reader Entry:</span><br />
                      lock(&amp;count_mutex);<br />
                      <strong style={{ color: 'var(--danger)' }}>readers_count++</strong>;<br />
                      if (readers_count == 1)<br />
                      &nbsp;&nbsp;lock(&amp;writer_lock); <span style={{ color: 'var(--text-muted)' }}>// block writers</span><br />
                      unlock(&amp;count_mutex);<br /><br />
                      <span style={{ color: 'var(--ok)' }}>/* ... Concurrent Read Critical Section ... */</span><br /><br />
                      <span style={{ color: 'var(--text-muted)' }}>// Reader Exit:</span><br />
                      lock(&amp;count_mutex);<br />
                      <strong style={{ color: 'var(--danger)' }}>readers_count--</strong>;<br />
                      if (readers_count == 0)<br />
                      &nbsp;&nbsp;unlock(&amp;writer_lock); <span style={{ color: 'var(--text-muted)' }}>// admit writer</span><br />
                      unlock(&amp;count_mutex);
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Modern Single-Word Atomic rwlock (Same Shared Counter!)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.5rem 0.6rem', borderRadius: 6, fontSize: '0.73rem', lineHeight: 1.52, marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>// 32-bit state: [writer_bit | readers_count]</span><br />
                      read_lock():<br />
                      &nbsp;&nbsp;<strong style={{ color: 'var(--danger)' }}>atomic_fetch_add(&amp;rw-&gt;cnt, +1)</strong>;<br />
                      &nbsp;&nbsp;if (writer_active) slowpath_wait();<br /><br />
                      read_unlock():<br />
                      &nbsp;&nbsp;<strong style={{ color: 'var(--danger)' }}>atomic_fetch_sub(&amp;rw-&gt;cnt, +1)</strong>;<br /><br />
                      write_lock():<br />
                      &nbsp;&nbsp;wait until (cnt == 0) → CAS(0 → WRITER);
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Packing <code>writer_bit</code> and <code>readers_count</code> into one atomic word eliminates{' '}
                      <code>count_mutex</code>, <strong>but notice the red lines:</strong> EVERY reader STILL executes
                      two shared atomic <strong>writes</strong> (<code>+1</code> and <code>-1</code>) to the exact same
                      64-byte cache line!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['readers_count', 'writer_lock', 'atomic_fetch_add', 'qrwlock', 'read_lock', 'read_unlock'],
          notes: (
            <>
              <p>
                Notice the progression from the classic semaphore/mutex textbook design (left) to a modern production{' '}
                <code>rwlock_t</code> / <code>pthread_rwlock_t</code> (right):
              </p>
              <ul>
                <li>
                  In the textbook version, the first reader acquires <code>writer_lock</code> (locking out writers) and
                  the last reader releases <code>writer_lock</code> (waking a waiting writer). Notice this is
                  naturally <strong>Readers-Preference</strong>: as long as <code>readers_count &gt; 0</code>, new
                  readers never touch <code>writer_lock</code> and keep piling in!
                </li>
                <li>
                  In the single-word atomic version, writers spin/block until <code>cnt == 0</code> and set a high{' '}
                  <code>WRITER</code> bit; readers increment <code>readers_count</code> with a single atomic RMW.
                </li>
                <li>
                  <strong>The hidden hardware bomb (next slide!):</strong> Both designs look fast on 2–4 cores, yet
                  both force every single reader to <em>write</em> to one global <code>readers_count</code> variable —
                  destroying multi-socket MESI cache coherence at 64+ cores!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rwlock-hidden-write-collapse',
          title: 'The Hidden Write Inside rwlock / rwsem Read-Acquire',
          subtitle: 'Textbook intuition says “readers don’t conflict with readers.” Multi-core MESI hardware disagrees violently!',
          tag: 'Scaling Cliff',
          takeaway: 'Every rwlock read_lock() atomically WRITES the shared reader-count cache line — turning 64 concurrent readers into a cross-socket write storm!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <MetricChart
                title="Aggregate Read Throughput of a Short (50 ns) Read-Only Lookup on a 64-Core Server"
                defaultScale="log"
                items={[
                  {
                    label: 'Global rwlock_t / rwsem (64 readers)',
                    sublabel: 'Every read_lock() + read_unlock() does atomic_inc/dec on ONE shared cache line!',
                    value: 6,
                    displayValue: '~6M reads/s (collapses!)',
                    tone: 'danger',
                  },
                  {
                    label: 'Single-Threaded (1 core, no contention)',
                    sublabel: 'Cache line stays hot in L1d Modified state',
                    value: 18,
                    displayValue: '~18M reads/s (3× faster than 64 cores!)',
                    tone: 'warn',
                  },
                  {
                    label: 'Per-CPU rwsem (percpu_rw_semaphore)',
                    sublabel: 'Readers touch only local per-CPU counter (zero cross-core writes)',
                    value: 720,
                    displayValue: '~720M reads/s (near-linear)',
                    tone: 'accent',
                  },
                  {
                    label: 'Seqlock / RCU (Read-Copy-Update, 5.4.2) Read-Side (64 readers)',
                    sublabel: 'ZERO writes to shared memory; cache line stays MESI Shared in every L1!',
                    value: 1150,
                    displayValue: '~1,150M reads/s (64× linear!)',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative order-of-magnitude scaling on a 2-socket 64-core x86-64/ARM64 server for a ~50 ns lookup (e.g., routing table or VFS [Virtual File System, Ch 6] dentry lookup)."
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>What rwlock_t Actually Executes</div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    read_lock():   lock xadd [rw-&gt;cnt], +1  // RFO over UPI! Invalidates 63 L1s!<br />
                    &lt;50 ns read&gt;<br />
                    read_unlock(): lock xadd [rw-&gt;cnt], -1  // RFO over UPI! Invalidates 63 L1s!
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>The Golden Rule of Read-Mostly Scaling</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    To scale linearly to 64–256 cores, readers MUST execute <strong>zero writes to any shared cache
                    line</strong>. Shared data must stay in MESI <strong>Shared (S)</strong> state in every core’s
                    private L1 cache simultaneously!
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', background: 'var(--accent-soft)', padding: '0.5rem 0.8rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong style={{ color: 'var(--accent)' }}>Key Terms:</strong>{' '}
                  <strong>UPI (Ultra Path Interconnect)</strong> links separate CPU sockets (~150–300 ns per bounced cache
                  line); <strong>VFS (Virtual File System, Ch 6)</strong> is the kernel’s unified directory/file lookup
                  layer; <strong>RCU (Read-Copy-Update, taught in 5.4.2)</strong> lets readers traverse snapshots with
                  zero writes while writers defer freeing old copies.
                </div>
              </div>
            </div>
          ),
          terms: ['rwlock_t', 'rw_semaphore', 'percpu_rw_semaphore', 'MESI Shared state', 'UPI interconnect', 'negative scaling'],
          notes: (
            <>
              <p>
                This is one of the most important Staff/Principal systems insights in modern OS design:{' '}
                <strong>logical concurrency ≠ hardware concurrency</strong>. Logically, a reader-writer lock allows
                64 threads into the critical section at once. Physically, to track how many readers are inside (so a
                writer knows when it is safe to proceed), every reader performs <em>two</em> atomic writes to the
                shared counter — forcing the hardware interconnect to bounce that 64-byte cache line across CPU sockets
                at ~150–300 ns per hop!
              </p>
              <p>
                <strong>How <code>percpu_rw_semaphore</code> fixes reader scaling:</strong> Instead of one global
                counter, each CPU owns a private reader counter on its own cache line — so{' '}
                <code>percpu_down_read()</code> increments only its local core’s counter with zero cross-core writes!
                When a rare writer arrives, it flips a global slow-path flag, waits for an RCU grace period (Section
                5.4.2) so all cores see the flag, and drains the sum of every CPU’s counter to zero — trading expensive
                writes for near-linear multi-core read throughput.
              </p>
              <Callout kind="production" title="High-Core-Count Servers (64–128+ Cores): Routing & Policy Tables">
                On a 128-core Linux router, Kubernetes node (nftables/Cilium eBPF maps), or high-QPS web server
                resolving file paths (VFS <code>dcache</code>), every packet or syscall reads a shared lookup table
                that updates only a few times per second. Protecting Linux’s IPv4/IPv6 FIB routing table or VFS path
                lookup with an <code>rwlock</code> collapses throughput catastrophically at 64–128 cores. Linux
                replaced <code>rwlock</code> across almost every hot read-mostly subsystem (VFS RCU-walk, routing FIB,
                socket/netfilter policy tables, module lists, PID/task lists) with <strong>RCU</strong> and{' '}
                <strong>Seqlocks</strong> — achieving near-100% linear multi-socket read scaling!
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'seqlocks-and-rcu-mechanism',
      number: '5.4.2',
      title: 'Seqlocks vs. Read-Copy-Update (RCU)',
      depth: 'mechanism',
      summary:
        'How Seqlocks achieve zero-write reads via optimistic odd/even sequence validation (and why chasing pointers inside a seqlock crashes), followed by RCU’s publish/subscribe/grace-period protocol.',
      prerequisites: ['Section 5.4.1 (Why RW-Locks Collapse)', 'Section 5.1.2 (Release/Acquire Ordering)'],
      terms: ['seqlock', 'seqcount_t', 'read_seqbegin', 'read_seqretry', 'RCU', 'rcu_assign_pointer', 'rcu_dereference', 'rcu_read_lock', 'synchronize_rcu', 'grace period', 'quiescent state'],
      slides: [
        {
          id: 'seqlock-walkthrough',
          title: 'Seqlocks (seqcount_t): Zero-Write Optimistic Reads for Flat Data',
          subtitle: 'Step through how Linux reads 64-bit timekeeping (ktime / vDSO clock_gettime) across 128 cores with zero reader writes — and why pointers break it.',
          tag: 'Code Walkthrough',
          takeaway: 'Seqlocks give zero-write reads and never block writers, but are UNSAFE for pointer chasing because readers can see torn pointers before retrying.',
          visual: (
            <CodeWalkthrough
              title="Linux Seqlock Reader/Writer Protocol (e.g., kernel/time/timekeeping.c)"
              filename="seqlock_time.c"
              language="c"
              code={SEQLOCK_CODE}
              steps={[
                {
                  title: 'Writer Marks Odd Sequence + Write Barrier',
                  tag: 'Writer Enter',
                  lines: [6, 7, 8],
                  explanation:
                    'Writer acquires an internal spinlock (serializing multiple writers) and increments seq from EVEN to ODD. smp_wmb() (write-write barrier from Section 5.1.2) guarantees every reader observes the odd value BEFORE any payload field changes.',
                },
                {
                  title: 'Writer Mutates Payload & Publishes Even Sequence',
                  tag: 'Writer Exit',
                  lines: [9, 10, 11, 12, 13],
                  explanation:
                    'Writer updates the flat fields (sec, nsec), issues smp_wmb(), then increments seq from ODD to EVEN. Notice writers NEVER wait for readers — zero writer starvation!',
                },
                {
                  title: 'Reader Samples Sequence Counter (Read-Only!)',
                  tag: 'Zero MESI Writes',
                  lines: [21, 22, 23],
                  explanation:
                    'Reader loads tk->seq with READ_ONCE(). If bit 0 is set (odd), a writer is mid-update, so reader spins briefly and retries. No atomic write ever happens — tk stays in MESI Shared state on all 128 cores!',
                },
                {
                  title: 'Reader Copies Flat Value Fields Speculatively',
                  tag: 'Speculative Copy',
                  lines: [24, 25, 26],
                  explanation:
                    'CRITICAL LIMITATION: While the reader is executing lines 24–25, a writer MIGHT start updating! If sec/nsec were pointers into dynamically freed structs, the reader could dereference a freed or half-written pointer and crash with #PF/Oops BEFORE reaching line 27!',
                },
                {
                  title: 'Reader Validates Sequence Unchanged',
                  tag: 'Commit Check',
                  lines: [27],
                  explanation:
                    'After smp_rmb() (read-read barrier from Section 5.1.2), the reader re-reads tk->seq. If it still equals the initial even seq, no writer touched the payload during the read — the snapshot (sec, nsec) is guaranteed 100% consistent! Otherwise, loop and retry.',
                },
              ]}
            />
          ),
          terms: ['seqlock', 'seqcount_t', 'vDSO clock_gettime', 'smp_wmb', 'smp_rmb', 'pointer chasing hazard'],
          notes: (
            <>
              <p>
                Notice why <code>vDSO clock_gettime()</code> works completely in <strong>User Mode (Ring 3)</strong>{' '}
                without a syscall! The Linux kernel maps its <code>vdso_data</code> timekeeping page read-only into
                every process’s virtual address space. Because a Seqlock reader performs <strong>only reads</strong>,
                unprivileged user-space code can run the exact same <code>seqcount</code> retry loop directly against
                the kernel-updated page at ~15–25 ns per call!
              </p>
              <Callout kind="pitfall" title="Why Seqlocks Are Unsafe for Pointer Chasing (Linked Lists / Trees)">
                Because a seqlock reader does not block writers, a concurrent writer can free a node or corrupt an
                intermediate pointer <em>between</em> line 23 and line 27. Dereferencing a torn or freed pointer
                crashes immediately before <code>read_seqretry()</code> gets a chance to discard the result! (Linux
                VFS <code>dcache</code> RCU-walk actually combines a seqlock with RCU so pointers stay safely valid
                while the seqlock detects concurrent renames.) For general lock-free pointer-rich data structures, we
                need <strong>RCU</strong>.
              </Callout>
            </>
          ),
        },
        {
          id: 'rcu-publish-subscribe-reclaim',
          title: 'Read-Copy-Update (RCU): Publish, Subscribe & Grace-Period Reclamation',
          subtitle: 'Instead of mutating a shared object in place, RCU writers publish a complete new copy via one atomic pointer swap — and defer freeing the old copy until every active reader finishes.',
          tag: 'RCU Lifecycle',
          takeaway: 'RCU separates REMOVAL (instant atomic pointer publish) from RECLAMATION (deferred until a Grace Period proves zero pre-existing readers remain).',
          visual: (
            <SequenceDiagram
              title="RCU Update Lifecycle on a Shared Routing Entry (g_route → Old v1 → New v2)"
              actors={[
                { id: 'r1', label: 'Reader A (Core 0)', sublabel: 'Pre-existing reader' },
                { id: 'ptr', label: 'Shared g_route', sublabel: 'Atomic Pointer' },
                { id: 'w', label: 'Updater (Core 2)', sublabel: 'Route table change' },
                { id: 'r2', label: 'Reader B (Core 1)', sublabel: 'Later reader' },
              ]}
              steps={[
                {
                  from: 'r1',
                  to: 'ptr',
                  label: 'rcu_read_lock(); p = rcu_dereference(g_route) → v1',
                  detail:
                    'Reader A enters an RCU read-side critical section (0 atomic writes, 0 locks!) and subscribes to g_route, getting v1. rcu_dereference() stops compiler reload and relies on hardware address dependency (reading p->gw naturally waits for loading p!).',
                  cost: '~0 ns overhead',
                },
                {
                  from: 'w',
                  to: 'w',
                  label: 'Copy & Modify: v2 = kmalloc(); *v2 = *v1; v2->gw = new_gw',
                  detail:
                    'Updater allocates a brand-new struct v2 and populates ALL fields offline while readers continue traversing v1 at full L1 speed.',
                  cost: 'Private allocation',
                },
                {
                  from: 'w',
                  to: 'ptr',
                  label: 'Publish: rcu_assign_pointer(g_route, v2)',
                  detail:
                    'rcu_assign_pointer() issues smp_store_release(&g_route, v2): guarantees all writes initializing v2 are globally visible BEFORE g_route switches from v1 to v2. Removal of v1 is now complete!',
                  cost: '1 release store',
                },
                {
                  from: 'r2',
                  to: 'ptr',
                  label: 'rcu_read_lock(); p = rcu_dereference(g_route) → v2',
                  detail:
                    'Reader B arrives after publish and sees the complete, consistent v2. Meanwhile Reader A is STILL safely reading v1! Both v1 and v2 coexist seamlessly — zero blocking!',
                  cost: 'Lock-free!',
                },
                {
                  from: 'w',
                  to: 'r1',
                  label: 'synchronize_rcu() — Wait for Grace Period',
                  detail:
                    'Updater CANNOT kfree(v1) yet because Reader A still holds a pointer to v1! synchronize_rcu() waits for a Grace Period — until every CPU passes a safe Quiescent State (e.g., context switch after Reader A calls rcu_read_unlock(), visualized next!).',
                  cost: 'Grace Period (~ms)',
                },
                {
                  from: 'w',
                  to: 'w',
                  label: 'Reclaim: kfree(v1) — 100% Safe!',
                  detail:
                    'Once the Grace Period ends, every reader that could possibly have observed v1 has exited its RCU read-side critical section. kfree(v1) is guaranteed free of Use-After-Free!',
                  kind: 'return',
                  cost: 'Zero UAF!',
                },
              ]}
            />
          ),
          terms: ['RCU', 'rcu_assign_pointer', 'rcu_dereference', 'rcu_read_lock', 'synchronize_rcu', 'call_rcu', 'grace period', 'quiescent state'],
          notes: (
            <>
              <p>
                Invented by Paul E. McKenney and John D. Slingwine (Sequent / IBM, PDCS 1998) and merged into Linux
                2.5.43 (2002), <strong>Read-Copy-Update (RCU)</strong> is arguably the single most important
                synchronization primitive in the modern Linux kernel (over 18,000+ call sites in Linux 6.x!).
              </p>
              <ul>
                <li>
                  <strong>Publish (<code>rcu_assign_pointer</code>):</strong> Maps to <code>smp_store_release()</code>{' '}
                  so no reader can follow the new pointer and observe uninitialized fields.
                </li>
                <li>
                  <strong>Subscribe (<code>rcu_dereference</code>):</strong> Uses <code>READ_ONCE()</code> plus
                  hardware data-dependency ordering (free on x86-64, ARM64, RISC-V, POWER — only DEC Alpha historically
                  required an explicit <code>smp_mb()</code> here!). It is strictly cheaper than{' '}
                  <code>smp_load_acquire()</code> on ARM64 because dereferencing <code>p-&gt;field</code> carries a
                  hardware address dependency from loading <code>p</code>.
                </li>
                <li>
                  <strong>Asynchronous reclamation (<code>call_rcu(&amp;old-&gt;rcu, free_cb)</code>):</strong>{' '}
                  Instead of blocking the updater inside <code>synchronize_rcu()</code> for milliseconds, updaters
                  usually enqueue a callback via <code>call_rcu()</code> and return immediately; RCU invokes{' '}
                  <code>free_cb</code> automatically after the next grace period finishes!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Read-Copy Update: Using Execution History to Solve Concurrency Problems',
              authors: 'Paul E. McKenney & John D. Slingwine',
              venue: 'PDCS',
              year: 1998,
            },
            {
              label: 'Is Parallel Programming Hard, And, If So, What Can You Do About It?',
              authors: 'Paul E. McKenney',
              note: 'Comprehensive reference book on RCU, memory ordering, and scalable synchronization (kernel.org).',
            },
          ],
        },
        {
          id: 'rcu-grace-period-timeline',
          title: 'Quiescent States & Grace Periods: How RCU Proves Zero Readers Remain',
          subtitle: 'RCU never counts individual readers on a global cache line — instead it observes when every CPU passes a Quiescent State proving all pre-existing readers finished.',
          tag: 'Grace-Period Proof',
          takeaway: 'A Grace Period ends the instant every CPU passes one Quiescent State after publish — post-publish readers see ONLY v2 and NEVER delay kfree(v1)!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RcuGracePeriodSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    What Is a Quiescent State (QS)?
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A point in a CPU’s execution where it is <strong>guaranteed NOT inside</strong> any classic RCU
                    read-side critical section — specifically: a <strong>context switch</strong>, executing in{' '}
                    <strong>user space</strong>, or running the <strong>idle loop</strong> (because classic RCU readers
                    cannot block or context-switch!).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why Post-Publish Readers (CPU 3) Never Delay Reclamation
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Once <code>t_pub</code> publishes <code>g_route = v2</code>, no future reader can ever obtain a
                    pointer to <code>v1</code>! Therefore, even if Reader C starts right after <code>t_pub</code> and
                    runs for 10 ms, CPU 3 already passed a QS before starting C — so <code>kfree(v1)</code> completes at{' '}
                    <code>t_end</code>!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['quiescent state', 'grace period', 'pre-existing readers', 'post-publish readers', 'MVCC', 'VACUUM', 'snapshot reclamation'],
          notes: (
            <>
              <p>
                This timeline unlocks the magic of RCU: because classic RCU readers are forbidden from blocking or
                sleeping, the mere fact that CPU 0 performed a context switch (or entered user mode / idle) after{' '}
                <code>t_pub</code> mathematically proves that any RCU reader running on CPU 0 before <code>t_pub</code>{' '}
                has already called <code>rcu_read_unlock()</code>! Notice that <strong>multiple concurrent updates</strong>{' '}
                batch effortlessly onto the exact same Grace Period (amortizing GP overhead to ~nanoseconds per update!).
              </p>
              <Callout kind="production" title="Database Engineering Bridge: RCU Grace Periods vs. PostgreSQL & InnoDB MVCC">
                If you have ever debugged a production database, you already know RCU under another name:{' '}
                <strong>Multi-Version Concurrency Control (MVCC)</strong>!
                <ul>
                  <li>
                    <strong>Copy-on-Update (Publish):</strong> Just like RCU writers allocate <code>v2</code> instead
                    of mutating <code>v1</code> in place, PostgreSQL/InnoDB writers append a new row version (tuple)
                    without locking out concurrent <code>SELECT</code> readers!
                  </li>
                  <li>
                    <strong>Grace Period = Oldest Active Snapshot Horizon:</strong> PostgreSQL <code>VACUUM</code> (and
                    MySQL InnoDB’s purge thread) cannot reclaim dead row versions until every transaction snapshot
                    started <em>before</em> the <code>UPDATE</code> commits — the exact database analogue of waiting for
                    pre-existing RCU readers to finish!
                  </li>
                  <li>
                    <strong>Same Production Failure Mode:</strong> A single forgotten <code>IDLE IN TRANSACTION</code>{' '}
                    session in PostgreSQL pins the snapshot horizon and causes massive table/index bloat — the exact
                    same mechanism by which a stalled RCU reader causes <code>call_rcu()</code> callback OOM flooding
                    (Section 5.4.3)!
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'rcu-flavors-tree-and-stalls',
      number: '5.4.3',
      title: 'RCU Flavors, Tree RCU Hierarchical Combining & Production Failure Modes',
      depth: 'internals',
      summary:
        'Classic vs. Preemptible RCU vs. Sleepable RCU (SRCU), how Tree RCU scales grace-period detection to 1,000+ CPUs via hierarchical rcu_node combining, and production failure modes (RCU CPU stalls & callback OOM flooding).',
      prerequisites: ['Section 5.4.2 (RCU Publish/Subscribe/Grace Period)'],
      terms: ['Classic RCU', 'CONFIG_PREEMPT_RCU', 'SRCU', 'Tree RCU', 'rcu_node', 'qsmask', 'RCU CPU stall', 'rcu_nocbs', 'callback flooding'],
      slides: [
        {
          id: 'rcu-flavors-comparison',
          title: 'Three Linux RCU Flavors: Classic vs. Preemptible vs. Sleepable (SRCU)',
          subtitle: 'Choosing an RCU flavor trades read-side zero-instruction speed against preemptibility and the ability to sleep inside a read critical section.',
          tag: 'Kernel Flavors',
          fragments: 2,
          takeaway: 'Classic RCU compiles to zero instructions on non-preemptible kernels; Preemptible RCU tracks preempted tasks; SRCU allows sleeping per domain.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Classic RCU (Non-Preemptible)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.45rem' }}>
                      rcu_read_lock() == preempt_disable()
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>On <code>CONFIG_PREEMPT_NONE</code>, <code>rcu_read_lock()</code> is literally a compiler{' '}
                        <code>barrier()</code> — <strong>0 CPU instructions!</strong></li>
                      <li><strong>Quiescent state:</strong> any context switch, idle loop, or user-mode execution.</li>
                      <li><strong>Rule:</strong> Readers may <strong>NOT</strong> sleep or be preempted.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Preemptible RCU (CONFIG_PREEMPT_RCU)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.45rem' }}>
                      current-&gt;rcu_read_lock_nesting++
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>Required by low-latency desktop &amp; <code>PREEMPT_RT</code> kernels so real-time tasks can
                        preempt long RCU readers.</li>
                      <li>Fast path increments a task-private counter (still zero shared writes!).</li>
                      <li>If preempted mid-reader, scheduler queues task on a per-group blocked-reader list
                        (<code>rcu_node-&gt;blkd_tasks</code>, next slide); GP waits until task unlocks.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Sleepable RCU (SRCU)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.45rem' }}>
                      idx = srcu_read_lock(&amp;sp);<br />
                      /* may sleep / I/O! */<br />
                      srcu_read_unlock(&amp;sp, idx);
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>Scoped to an explicit <code>struct srcu_struct</code> domain (used by KVM VM guest-memory
                        tables [<code>memslots</code>] &amp; notifier chains).</li>
                      <li>Uses 2-slot per-CPU counters (below); writers flip active index <code>0 ↔ 1</code> and drain
                        the old slot.</li>
                      <li>A sleeping SRCU reader never stalls the global kernel RCU grace period!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <SrcuTwoSlotSvg />
            </div>
          ),
          terms: ['CONFIG_PREEMPT_RCU', 'rcu_read_lock_nesting', 'blkd_tasks', 'SRCU', 'srcu_struct', 'quiescent state'],
          notes: (
            <>
              <p>
                Notice how cleanly <code>CONFIG_PREEMPT_RCU</code> preserves zero-contention read-side performance:
                because <code>current-&gt;rcu_read_lock_nesting</code> lives inside the thread’s own{' '}
                <code>task_struct</code>, incrementing and decrementing it requires <strong>no atomic instruction, no
                memory barrier, and no shared cache line</strong>. Only when a reader actually gets preempted inside
                an RCU critical section (the rare slow path) does the scheduler link it onto the leaf{' '}
                <code>rcu_node-&gt;blkd_tasks</code> list (and optionally apply <strong>RCU Priority Boosting</strong>{' '}
                if a low-priority preempted reader blocks a grace period for too long!).
              </p>
              <p>
                <strong>How SRCU’s 2-slot flip works (diagram above):</strong>
              </p>
              <ol>
                <li>
                  <strong>Reader entry (<code>idx = srcu_read_lock(&amp;sp)</code>):</strong> The reader samples the
                  domain’s current active index (<code>0</code> or <code>1</code>), increments its own CPU’s local
                  counter <code>per_cpu(sp-&gt;sda-&gt;lock_count[idx])</code> (zero cross-core cache contention!), and
                  saves <code>idx</code>. Even if the reader later sleeps on disk I/O or migrates to another CPU, it
                  passes that saved <code>idx</code> to <code>srcu_read_unlock(&amp;sp, idx)</code> so the decrement lands
                  in the exact same slot parity (the sum across CPUs still balances to zero!).
                </li>
                <li>
                  <strong>Writer flips active index (<code>0 → 1</code>):</strong> When an updater calls{' '}
                  <code>synchronize_srcu(&amp;sp)</code>, it flips the domain’s active index from Slot 0 to Slot 1 and
                  waits briefly for all CPUs to observe the new index. All newly arriving readers now enter Slot 1 (
                  <code>cpu[1]</code>) and are never blocked.
                </li>
                <li>
                  <strong>Writer drains ONLY Slot 0:</strong> The updater polls the sum of Slot 0 across all CPUs. As soon
                  as <code>Σ(slot 0) == 0</code>, every pre-existing sleeping reader from before the flip has exited —
                  ending the SRCU grace period without ever stalling global kernel RCU!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'tree-rcu-and-production-failures',
          title: 'Tree RCU Hierarchical Combining & Production Failure Modes',
          subtitle: 'How Linux coordinates grace periods across 1,000+ CPUs without a global lock — and the two RCU incidents every Staff SRE sees in production.',
          tag: 'Production Internals',
          takeaway: 'Tree RCU aggregates quiescent states bottom-up through rcu_node trees; watch for RCU CPU Stalls (21s) and call_rcu() OOM flooding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <TreeRcuSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Failure Mode 1: RCU CPU Stall (dmesg 21s Warning)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    If ANY online CPU fails to report a quiescent state for 21 seconds (<code>rcu_cpu_stall_timeout</code>) —
                    due to an infinite kernel loop, spinlock deadlock, runaway softirq, or hypervisor-starved vCPU —
                    the grace period freezes system-wide and Linux dumps{' '}
                    <code>rcu: INFO: rcu_sched self-detected stall on CPU</code>!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Failure Mode 2: RCU Callback Flooding → OOM
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Writers calling <code>call_rcu()</code> at millions/sec (e.g., churning network sockets or dentries)
                    queue freed objects on a per-CPU segmented callback queue (<code>rcu_segcblist</code>). If a
                    stalled reader or long GP delays reclamation, tens of millions of queued objects exhaust RAM!
                    Mitigated via <code>rcu_nocbs</code> kthread offloading &amp; callback batch throttling.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['Tree RCU', 'rcu_node', 'qsmask', 'rcu_data', 'RCU CPU stall', 'rcu_cpu_stall_timeout', 'rcu_segcblist', 'rcu_nocbs'],
          notes: (
            <>
              <p>
                Early Linux Classic RCU used a single global bitmask (<code>cpumask</code>) protected by one global
                spinlock. On a 256-core or 1,024-core NUMA machine, every CPU reporting its quiescent state contended
                on that single lock!
              </p>
              <p>
                <strong>Tree RCU</strong> (merged Linux 2.6.29) arranges CPUs into a balanced combining tree of{' '}
                <code>struct rcu_node</code>s (default fanout 16 on 64-bit CPUs, or up to 64 per node):
              </p>
              <ul>
                <li>
                  Each CPU reports its quiescent state by clearing its own bit in its <strong>leaf</strong>{' '}
                  <code>rcu_node-&gt;qsmask</code> (contending with at most 15 neighbors on the same NUMA node).
                </li>
                <li>
                  Only the <strong>last CPU</strong> in that leaf to clear its bit propagates a single update upward
                  to the parent <code>rcu_node</code>! When the root <code>rcu_node-&gt;qsmask</code> reaches 0, the
                  grace period completes and all CPUs can safely invoke their deferred <code>call_rcu()</code>{' '}
                  reclamation callbacks.
                </li>
                <li>
                  <strong><code>rcu_nocbs</code> for HFT / RT cores:</strong> On latency-sensitive isolated cores,
                  running thousands of deferred <code>kfree()</code> callbacks inside the RCU softirq handler (
                  <code>RCU_SOFTIRQ</code>) causes microsecond jitter spikes. Booting with <code>rcu_nocbs=2-15</code>{' '}
                  offloads callback execution off those cores onto dedicated housekeeping grace-period/callback kernel
                  threads (<code>rcuog</code> / <code>rcuop</code>)!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Tour Through TREE_RCU’s Data Structures (Documentation/RCU/Design/Data-Structures)',
              authors: 'Paul E. McKenney',
              note: 'Detailed kernel documentation of rcu_state, rcu_node combining trees, and rcu_data.',
            },
          ],
        },
        {
          id: 'rcu-vs-seqlock-vs-rwlock-check',
          title: 'Retrieval Check: Designing a 128-Core Kernel Routing Table',
          subtitle: 'Choose the right synchronization primitive based on hardware cache behavior and pointer safety.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You are designing an in-kernel IPv6 routing table (a linked trie of heap-allocated route nodes) on a 128-core multi-socket Linux router. Workload: 99.99% packet lookups traversing 4–6 pointers per packet, ~5 route updates per second."
              prompt="Which synchronization primitive provides linear 128-core read scaling WITHOUT risking crashes on freed pointers?"
              options={[
                {
                  id: 'a',
                  label: 'rwlock_t — allows all 128 reader cores into the lookup path concurrently with zero cache contention',
                  detail: 'Multiple readers never conflict in hardware',
                },
                {
                  id: 'b',
                  label: 'seqlock_t alone — readers never write shared memory and simply retry if a writer frees a trie node mid-traversal',
                  detail: 'read_seqretry() catches freed-pointer dereferences safely',
                },
                {
                  id: 'c',
                  label: 'RCU (rcu_read_lock + rcu_dereference for readers; rcu_assign_pointer + call_rcu for writers)',
                  detail: 'Zero shared writes on reads + Grace Period guarantees no trie node is freed while any reader can still follow a pointer to it',
                },
                {
                  id: 'd',
                  label: 'Global qspinlock — MCS O(1) handoff lets 128 readers scale linearly',
                  detail: 'qspinlock eliminates reader serialization',
                },
              ]}
              correctId="c"
              explanation="rwlock_t collapses at 128 cores because every read_lock() atomically writes the shared reader-count cache line. A bare seqlock_t is UNSAFE for pointer-chasing tries because a reader can follow a stale/freed pointer and trigger a kernel #PF Oops before ever reaching read_seqretry(). qspinlock serializes readers completely. RCU gives zero shared writes on the read path (linear 128-core scaling!) AND defers kfree() until a grace period guarantees zero readers hold a reference to the old trie node."
            />
          ),
          terms: ['RCU', 'seqlock pointer hazard', 'rwlock collapse', 'routing table'],
          notes: (
            <p>
              This exact decision matrix summarizes all of Chapter 5: use <strong><code>qspinlock</code></strong> for
              ultra-short non-sleeping mutual exclusion; <strong>adaptive <code>struct mutex</code> / <code>futex</code></strong>{' '}
              when holders may sleep or hold longer; <strong><code>seqlock_t</code></strong> for read-mostly flat
              value structs (like timekeeping); and <strong>RCU</strong> for read-mostly pointer-rich data structures
              at high core counts!
            </p>
          ),
        },
        {
          id: 'ch5-production-debugging-and-decision-matrix',
          title: 'Chapter 5 Capstone: Primitive Decision Matrix & Production Debugging Toolkit',
          subtitle: 'Knowing every lock’s internals is half the battle — the other half is picking the simplest scalable design (often Lock Sharding!) and diagnosing contention live in production.',
          tag: 'Staff+ Synthesis',
          fragments: 3,
          takeaway: 'Start with lock sharding before lock-free heroics; diagnose live production contention via perf lock contention, eBPF offcputime/klockstat, and /proc/<pid>/wchan.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div style={{ overflowX: 'auto' }}>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Primitive</th>
                        <th>Typical Hold Time</th>
                        <th>May Sleep?</th>
                        <th>Reader Cache Writes</th>
                        <th>When to Pick (Staff+ Rule of Thumb)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650, color: 'var(--warn)' }}>qspinlock</td>
                        <td>ns – few µs</td>
                        <td style={{ color: 'var(--danger)' }}>No (IRQ-safe)</td>
                        <td>Exclusive (RFO)</td>
                        <td style={{ fontSize: '0.76rem' }}>Ultra-short kernel/IRQ critical sections; NEVER hold across I/O or K8s throttled user threads!</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650, color: 'var(--accent)' }}>mutex / futex</td>
                        <td>µs – ms</td>
                        <td style={{ color: 'var(--ok)' }}>Yes</td>
                        <td>Exclusive (CAS)</td>
                        <td style={{ fontSize: '0.76rem' }}>Default choice in user space &amp; process context; add <code>FUTEX_LOCK_PI</code> for RT deadlines.</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650, color: 'var(--teal)' }}>Lock Sharding</td>
                        <td>Any</td>
                        <td style={{ color: 'var(--ok)' }}>Yes / No</td>
                        <td>1/N contention</td>
                        <td style={{ fontSize: '0.76rem' }}>Hash keys across <em>N</em> <code>alignas(64)</code> lock buckets (e.g., 64–256 shards) to slash contention N× simply!</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650, color: 'var(--purple)' }}>seqlock_t</td>
                        <td>Read-mostly</td>
                        <td style={{ color: 'var(--danger)' }}>Writer: No</td>
                        <td style={{ color: 'var(--ok)', fontWeight: 700 }}>ZERO writes!</td>
                        <td style={{ fontSize: '0.76rem' }}>Flat value structs (<code>ktime</code>, counters, vDSO); NEVER chase pointers inside a seqlock!</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650, color: 'var(--ok)' }}>RCU / MVCC</td>
                        <td>99%+ reads</td>
                        <td style={{ color: 'var(--ok)' }}>SRCU: Yes</td>
                        <td style={{ color: 'var(--ok)', fontWeight: 700 }}>ZERO writes!</td>
                        <td style={{ fontSize: '0.76rem' }}>Pointer-rich read-mostly graphs (routing tables, VFS dcache, eBPF maps, config snapshots) at 64+ cores.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. perf lock contention -ab
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Uses kernel eBPF tracepoints (Linux 5.19+) to rank the exact top contended kernel locks by total
                      wait time, max wait, and caller stack trace (<code>-b</code> = low-overhead BPF mode).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. eBPF offcputime &amp; klockstat
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <code>offcputime</code> builds flame graphs of threads blocked off-CPU (exposing futex/I/O waits
                      invisible to CPU profilers!); <code>klockstat</code> histograms hold vs. acquire latency per lock.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. /proc/&lt;pid&gt;/wchan &amp; Sharding
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Zero-setup triage: <code>cat /proc/&lt;pid&gt;/wchan</code> instantly reveals{' '}
                      <code>futex_wait_queue</code> or <code>rwsem_down_write_slowpath</code>. First fix for a hot global
                      lock: <strong>lock striping / sharding</strong> on 64-byte boundaries!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['perf lock contention', 'offcputime', 'klockstat', '/proc/pid/wchan', 'futex_wait_queue', 'lock sharding', 'lock striping', 'primitive decision matrix'],
          notes: (
            <>
              <p>
                <strong>The Staff Engineer’s Escalation Ladder for Lock Contention:</strong>
              </p>
              <ol>
                <li>
                  <strong>Measure first, never guess:</strong> Run <code>offcputime-bpfcc</code> (for sleeping futexes)
                  or <code>perf c2c</code> (for cache-line ping-pong / false sharing) and{' '}
                  <code>perf lock contention -ab -- sleep 5</code> (for kernel locks like <code>mmap_lock</code> or{' '}
                  <code>dcache</code>). Check <code>/proc/&lt;pid&gt;/task/*/wchan</code> to spot stuck threads in{' '}
                  <code>futex_wait_queue</code> within 1 second.
                </li>
                <li>
                  <strong>Shrink the critical section &amp; pad false sharing:</strong> Move memory allocation,
                  logging, and I/O <em>outside</em> the lock; align hot locks/counters to <code>64</code> bytes.
                </li>
                <li>
                  <strong>Lock Sharding (Lock Striping):</strong> Replacing one global hash-table mutex with 64 or 256
                  cache-line-padded shard mutexes (indexed by <code>hash(key) &amp; (N - 1)</code>, like Java’s{' '}
                  <code>ConcurrentHashMap</code> or Linux’s <code>futex_hash_bucket</code>) eliminates 98%+ of
                  contention with 10 lines of boring, provably correct code!
                </li>
                <li>
                  <strong>Upgrade to Lock-Free / Seqlock / RCU ONLY when profiling proves it:</strong> When a single
                  hot read-mostly object (like a routing table or global config snapshot) cannot be sharded across keys
                  and 64+ cores hammer it concurrently, reach for <strong>Seqlock</strong> (flat structs) or{' '}
                  <strong>RCU</strong> (pointer graphs).
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
