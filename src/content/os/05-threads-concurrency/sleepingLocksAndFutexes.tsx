import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, SequenceDiagram } from '@/primitives';
import { DekkerWaitQueueLab } from './labs/DekkerWaitQueueLab';

const FUTEX_MUTEX_CODE = `// Ulrich Drepper's 3-State Futex Mutex ("Futexes Are Tricky")
// val == 0 : unlocked
// val == 1 : locked, NO waiters sleeping in kernel
// val == 2 : locked, one or more waiters MAY be sleeping

void mutex_lock(atomic_int *val) {
    int c = 0;
    if (atomic_compare_exchange_strong_acquire(val, &c, 1))
        return; // FAST PATH: 0 -> 1 in user space (ZERO syscalls!)

    if (c != 2)
        c = atomic_exchange_acquire(val, 2); // mark contended

    while (c != 0) {
        // Atomically verify (*val == 2) under kernel hash-bucket lock, then sleep
        futex_wait_private(val, 2);
        // After wakeup, MUST set state to 2 (another waiter may still sleep!)
        c = atomic_exchange_acquire(val, 2);
    }
}

void mutex_unlock(atomic_int *val) {
    // Decrement 1 -> 0 (fast path) or 2 -> 1 (contended slow path)
    if (atomic_fetch_sub_release(val, 1) != 1) {
        atomic_store_release(val, 0);        // fully release lock
        futex_wake_private(val, 1);          // wake ONE sleeping waiter
    }
}`;

function WaitQueueAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux wait_queue_head_t linked list of sleeping tasks alongside the 4-step transition from TASK_RUNNING to TASK_INTERRUPTIBLE via smp_store_mb, schedule off runqueue, and try_to_wake_up"
    >
      <defs>
        <marker id="wqAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="wqOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="wqWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top Strip: 4-Step Sleep/Wake Lifecycle */}
      <rect x="12" y="10" width="796" height="96" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="410" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Task Sleep / Wake State Machine (How wait_event() Safely Parks a Thread Off the CPU)
      </text>

      {/* Step 1 */}
      <rect x="26" y="40" width="164" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="108" y="57" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">1. Running (ON_RQ)</text>
      <text x="108" y="72" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">TASK_RUNNING</text>
      <text x="108" y="86" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Add self to wait_queue</text>

      <line x1="190" y1="67" x2="220" y2="67" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#wqAccent)" />

      {/* Step 2 */}
      <rect x="222" y="40" width="184" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="314" y="57" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">2. Publish Sleep + Barrier</text>
      <text x="314" y="72" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">set_current_state(INT)</text>
      <text x="314" y="86" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Wraps smp_store_mb()!</text>

      <line x1="406" y1="67" x2="436" y2="67" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#wqWarn)" />

      {/* Step 3 */}
      <rect x="438" y="40" width="174" height="54" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="525" y="57" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">3. Re-check &amp; Deschedule</text>
      <text x="525" y="72" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">if (!cond) schedule()</text>
      <text x="525" y="86" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Removed from RQ (0% CPU)</text>

      <line x1="612" y1="67" x2="642" y2="67" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#wqOk)" />

      {/* Step 4 */}
      <rect x="644" y="40" width="150" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="719" y="57" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">4. Waker Fires</text>
      <text x="719" y="72" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">try_to_wake_up(p)</text>
      <text x="719" y="86" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Back to TASK_RUNNING</text>

      {/* Bottom Strip: wait_queue_head_t data structure */}
      <rect x="12" y="118" width="796" height="80" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="138" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Kernel Wait Queue Structure:
      </text>

      <rect x="26" y="148" width="214" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="133" y="165" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">wait_queue_head_t</text>
      <text x="133" y="180" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">spinlock_t lock | list_head head</text>

      <line x1="240" y1="168" x2="282" y2="168" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wqAccent)" />

      <rect x="284" y="148" width="222" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="395" y="165" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">wait_queue_entry_t #1</text>
      <text x="395" y="180" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">private → Task A (TASK_INTERRUPTIBLE)</text>

      <line x1="506" y1="168" x2="548" y2="168" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wqAccent)" />

      <rect x="550" y="148" width="242" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="671" y="165" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">wait_queue_entry_t #2</text>
      <text x="671" y="180" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">private → Task B (TASK_INTERRUPTIBLE)</text>
    </svg>
  );
}

function FutexArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux Futex split architecture: user-space 32-bit atomic word for zero-syscall fast path above a dashed syscall boundary, and kernel futex_hash_bucket wait queues below for contended sleeping"
    >
      <defs>
        <marker id="fxOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fxWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* User Space (Ring 3) */}
      <rect x="12" y="10" width="796" height="76" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="28" y="29" fontSize="11" fontWeight="700" fill="var(--ok)">
        USER SPACE (Ring 3) — Fast Path: ~5–10 ns, ZERO Syscalls!
      </text>

      <rect x="24" y="39" width="246" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="147" y="55" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">atomic_int futex_word (4B)</text>
      <text x="147" y="70" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">addr = 0x7f10_0040 · val ∈ &#123;0,1,2&#125;</text>

      <line x1="270" y1="58" x2="314" y2="58" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fxOk)" />

      <rect x="316" y="39" width="242" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="437" y="55" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">Uncontended Lock / Unlock</text>
      <text x="437" y="70" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">CAS(0 → 1) / fetch_sub(1 → 0)</text>

      <rect x="574" y="39" width="218" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="683" y="55" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Only on Contention → Syscall</text>
      <text x="683" y="70" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">futex(addr, WAIT, expected)</text>

      {/* Ring boundary */}
      <line x1="12" y1="98" x2="808" y2="98" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="6 4" />
      <rect x="290" y="88" width="240" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="100" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
        Ring 3 ↔ Ring 0 Syscall Boundary (~1–3 µs)
      </text>

      {/* Down arrow on contention */}
      <line x1="683" y1="77" x2="683" y2="118" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#fxWarn)" />

      {/* Kernel Space (Ring 0) */}
      <rect x="12" y="112" width="796" height="84" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="28" y="131" fontSize="11" fontWeight="700" fill="var(--purple)">
        KERNEL SPACE (Ring 0) — On-Demand Wait-Queue Hash Table (Zero Per-Mutex Kernel RAM!)
      </text>

      <rect x="28" y="141" width="214" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="135" y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">hash(mm_struct, user_va)</text>
      <text x="135" y="174" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">Maps addr → futex_hash_bucket[i]</text>

      <line x1="242" y1="163" x2="274" y2="163" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#fxWarn)" />

      <rect x="276" y="141" width="268" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="410" y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Atomic Re-Check Under Bucket Lock</text>
      <text x="410" y="174" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">if (*addr != expected) return -EAGAIN!</text>

      <line x1="544" y1="163" x2="576" y2="163" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#fxWarn)" />

      <rect x="578" y="141" width="214" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="685" y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Bucket Wait Queue</text>
      <text x="685" y="174" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">Enqueue Task → schedule() (0% CPU)</text>
    </svg>
  );
}

function PriorityInversionSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Timeline comparing Unbounded Priority Inversion where Medium-priority thread preempts Low-priority lock holder starving High-priority thread, versus Priority Inheritance boosting L to H priority"
    >
      {/* Top Track: Unbounded Priority Inversion */}
      <rect x="12" y="8" width="796" height="96" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="27" fontSize="11" fontWeight="700" fill="var(--danger)">
        WITHOUT Priority Inheritance — Unbounded Priority Inversion (1997 Mars Pathfinder Reset Bug!)
      </text>

      {/* Row labels */}
      <text x="28" y="50" fontSize="9.5" fontWeight="700" fill="var(--danger)">High (H)</text>
      <text x="28" y="72" fontSize="9.5" fontWeight="700" fill="var(--warn)">Med (M)</text>
      <text x="28" y="94" fontSize="9.5" fontWeight="700" fill="var(--accent)">Low (L)</text>

      {/* L acquires M */}
      <rect x="92" y="81" width="110" height="18" rx="4" fill="var(--accent)" />
      <text x="147" y="93" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">L locks M</text>

      {/* H wakes and blocks on M */}
      <rect x="202" y="37" width="46" height="18" rx="4" fill="var(--danger)" />
      <text x="225" y="49" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#fff">H→M</text>
      <rect x="248" y="37" width="388" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="442" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">H BLOCKED INDEFINITELY waiting on L! (Watchdog resets!)</text>

      {/* M_cpu preempts L! */}
      <rect x="256" y="59" width="318" height="18" rx="4" fill="var(--warn)" />
      <text x="415" y="71" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">Medium-priority M_cpu preempts L indefinitely!</text>

      {/* L finally finishes late */}
      <rect x="574" y="81" width="62" height="18" rx="4" fill="var(--accent)" />
      <text x="605" y="93" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#fff">L unlock</text>

      {/* H runs far too late */}
      <rect x="636" y="37" width="148" height="18" rx="4" fill="var(--danger)" />
      <text x="710" y="49" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">H runs (DEADLINE MISSED)</text>

      {/* Bottom Track: With Priority Inheritance */}
      <rect x="12" y="114" width="796" height="96" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="26" y="133" fontSize="11" fontWeight="700" fill="var(--ok)">
        WITH Priority Inheritance (FUTEX_LOCK_PI / rt_mutex) — Bounded Delay!
      </text>

      <text x="28" y="156" fontSize="9.5" fontWeight="700" fill="var(--danger)">High (H)</text>
      <text x="28" y="178" fontSize="9.5" fontWeight="700" fill="var(--warn)">Med (M)</text>
      <text x="28" y="200" fontSize="9.5" fontWeight="700" fill="var(--accent)">Low (L)</text>

      {/* L locks M */}
      <rect x="92" y="187" width="110" height="18" rx="4" fill="var(--accent)" />
      <text x="147" y="199" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">L locks M</text>

      {/* H blocks -> boosts L! */}
      <rect x="202" y="143" width="46" height="18" rx="4" fill="var(--danger)" />
      <text x="225" y="155" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#fff">H→M</text>
      <rect x="248" y="143" width="106" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeDasharray="3 2" />
      <text x="301" y="155" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">Short wait</text>

      {/* L boosted to H priority! */}
      <rect x="248" y="187" width="106" height="18" rx="4" fill="var(--ok)" />
      <text x="301" y="199" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#fff">L boosted→H!</text>

      {/* H runs right away! */}
      <rect x="354" y="143" width="144" height="18" rx="4" fill="var(--ok)" />
      <text x="426" y="155" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">H finishes ON TIME!</text>

      {/* M_cpu runs AFTER H */}
      <rect x="498" y="165" width="286" height="18" rx="4" fill="var(--warn)" />
      <text x="641" y="177" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#fff">M_cpu runs AFTER H finishes (never delayed H!)</text>
    </svg>
  );
}

function RobustFutexListSvg() {
  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Robust futex user-space TLS robust_list_head and list_op_pending pointer walked by Linux kernel do_exit on SIGKILL to mark FUTEX_OWNER_DIED and wake Process B with EOWNERDEAD"
    >
      <defs>
        <marker id="rfAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="rfDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="rfOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Process A TLS */}
      <rect x="12" y="12" width="246" height="132" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="135" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Process A TLS (set_robust_list)</text>
      <rect x="26" y="42" width="218" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="135" y="57" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">robust_list_head.list</text>
      <text x="135" y="71" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Linked list of held shm locks</text>
      <rect x="26" y="88" width="218" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="135" y="104" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">list_op_pending</text>
      <text x="135" y="118" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Guards 2-step window if SIGKILL</text>
      <text x="135" y="128" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">hits mid-acquire before linking!</text>

      {/* Arrow to Shared Memory */}
      <line x1="258" y1="60" x2="294" y2="60" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#rfAccent)" />
      <line x1="258" y1="110" x2="294" y2="110" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#rfDanger)" />

      {/* Shared Memory Mutexes */}
      <rect x="296" y="12" width="240" height="132" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="416" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Shared Memory (shm) Mutexes</text>
      <rect x="312" y="42" width="208" height="38" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="416" y="58" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Mutex #1: FUTEX_OWNER_DIED</text>
      <text x="416" y="72" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Held by Process A (SIGKILLed!)</text>
      <rect x="312" y="92" width="208" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="416" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">Mutex #2 (pending lock)</text>
      <text x="416" y="122" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Kernel inspects via list_op_pending</text>

      {/* Arrow to Kernel & Process B */}
      <line x1="536" y1="78" x2="574" y2="78" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#rfOk)" />

      {/* Kernel do_exit + Process B recovery */}
      <rect x="576" y="12" width="232" height="132" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="692" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Kernel Recovery → Process B</text>
      <text x="692" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">1. do_exit() → exit_robust_list()</text>
      <text x="692" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">2. Sets FUTEX_OWNER_DIED bit</text>
      <text x="692" y="91" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">3. Wakes Process B → EOWNERDEAD</text>
      <rect x="590" y="103" width="204" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="692" y="122" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">repair() + pthread_mutex_consistent()</text>
    </svg>
  );
}

export const sleepingLocksAndFutexesTopic: Topic = {
  id: 'sleeping-locks-and-futexes',
  number: '5.3',
  title: 'Sleeping Locks, Wait Queues & Futexes',
  summary:
    'Competitive spin-vs-block analysis (Karlin et al.), the interactive Dekker wait-queue lost-wakeup lab, Ulrich Drepper’s 3-state futex mutex and FUTEX_CMP_REQUEUE, Linux adaptive struct mutex (OSQ spinning), and PI/WAITV/robust futex extensions.',
  status: 'ready',
  sections: [
    {
      id: 'spin-vs-block-breakeven',
      number: '5.3.1',
      title: 'Spin vs. Block, Condition Variables (Monitors) & Semaphores',
      depth: 'concept',
      summary:
        'When spinning beats sleeping (Karlin et al. 2-competitive bound), how Monitors and Condition Variables coordinate state changes under Mesa vs. Hoare semantics, and how counting Semaphores differ from owner-bound Mutexes.',
      prerequisites: ['Topic 5.2 (Spinlocks)', 'Chapter 3 (Context Switch Overhead)'],
      terms: ['spin-vs-block', 'breakeven threshold', '2-competitive', 'ski-rental problem', 'Karlin et al.', 'adaptive lock', '_mm_pause', 'condition variable', 'monitor', 'Mesa semantics', 'Hoare semantics', 'spurious wakeup', 'semaphore', 'Dijkstra P/V', 'mutex ownership'],
      slides: [
        {
          id: 'spin-vs-block-derivation',
          title: 'Worked Derivation: Spin-vs-Block Breakeven & Karlin et al. 2-Competitive Bound',
          subtitle: 'Blocking pays two context switches plus cold caches; spinning burns CPU cycles. How long should a thread spin before giving up and sleeping?',
          tag: 'Cost Model & Theory',
          takeaway: 'Spinning for exactly 2·T_switch before blocking is deterministically 2-competitive against an omniscient oracle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div
                  className="panel-box"
                  style={{ borderLeft: '4px solid var(--purple)', background: 'var(--purple-soft)', padding: '0.55rem 0.8rem' }}
                >
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong style={{ color: 'var(--purple)' }}>How a Sleeping Lock Parks &amp; Wakes a Thread:</strong>{' '}
                    Unlike a spinlock (which burns 100% CPU in a loop), a sleeping lock moves a blocked thread off the
                    CPU’s runnable queue onto a kernel <strong>wait queue</strong> (0% CPU) and switches to other work.
                    When the holder unlocks, it wakes the parked thread back onto a CPU (sending a cross-core{' '}
                    <strong>IPI [Inter-Processor Interrupt]</strong> if needed) — costing two context switches (
                    <code>2·T_switch</code>).
                  </div>
                </div>
                <div
                  className="panel-box"
                  style={{ borderLeft: '4px solid var(--accent)', background: 'var(--accent-soft)', padding: '0.55rem 0.8rem' }}
                >
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong style={{ color: 'var(--accent)' }}>Intuition (The Ski-Rental Breakeven Rule):</strong>{' '}
                    Imagine skiing without knowing how many days you’ll stay: renting costs <strong>$1/day</strong>, while
                    buying costs <strong>$B</strong>. An online policy is <strong>2-competitive</strong> if its worst-case
                    cost never exceeds 2× an omniscient oracle’s — renting for <em>B</em> days then buying guarantees ≤ 2×
                    optimal cost, and spinning for <code>2·T_switch</code> before sleeping obeys the exact same rule!
                  </div>
                </div>
              </div>
              <Derivation
                title="Optimal Offline Policy vs. Online Rent-or-Buy (Karlin, Li, Manasse, Owicki — SOSP 1991)"
                steps={[
                  {
                    label: 'Compare total CPU cost of blocking immediately vs. spinning for wait duration T_wait',
                    tex: 'C_{\\text{block}} = 2 \\cdot T_{\\text{switch}}, \\qquad C_{\\text{spin}}(T_{\\text{wait}}) = T_{\\text{wait}}',
                    note: 'Blocking incurs context switch out + kernel wait-queue enqueue + wakeup IPI (Inter-Processor Interrupt) + context switch back + cold L1/L2 cache & TLB penalty (typically 2·T_switch ≈ 3–10 µs on Linux).',
                  },
                  {
                    label: 'Compute the omniscient (offline) breakeven threshold',
                    tex: 'C_{\\text{spin}} < C_{\\text{block}} \\iff T_{\\text{wait}} < 2 \\cdot T_{\\text{switch}}',
                    note: 'If an oracle knew the lock holder would release in 200 ns, spinning wins by 25×. If the holder is blocked on NVMe I/O for 50 µs, sleeping wins immediately.',
                  },
                  {
                    label: 'Analyze the online deterministic Ski-Rental (spin-then-block) strategy with threshold τ',
                    tex: '\\text{Spin for } \\tau = 2 \\cdot T_{\\text{switch}}, \\text{ then block!}',
                    note: 'Without knowing T_wait in advance: if T_wait ≤ τ, we pay T_wait = OPT (1×). Worst case occurs if the lock releases at T_wait = τ + ε right after we commit to blocking!',
                  },
                  {
                    label: 'Derive the worst-case deterministic competitive ratio',
                    tex: '\\frac{C_{\\text{online}}}{C_{\\text{OPT}}} \\le \\frac{\\tau + 2 \\cdot T_{\\text{switch}}}{\\min(\\tau, 2 \\cdot T_{\\text{switch}})} = \\frac{4 \\cdot T_{\\text{switch}}}{2 \\cdot T_{\\text{switch}}} = 2',
                    note: 'No deterministic online algorithm can beat competitive ratio 2. Choosing τ randomly from an exponential distribution improves the expected ratio to e / (e − 1) ≈ 1.58!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['2-competitive', 'ski-rental', 'Karlin et al.', 'T_switch', 'adaptive spinning'],
          notes: (
            <>
              <p>
                This classical <strong>Rent-or-Buy (Ski-Rental)</strong> theorem directly underpins every modern
                production hybrid lock — including Linux’s adaptive <code>struct mutex</code>,{' '}
                <code>pthread_mutex_t</code> with <code>PTHREAD_MUTEX_ADAPTIVE_NP</code>, Go’s{' '}
                <code>runtime.mutex</code>, and JVM thin locks.
              </p>
              <Callout kind="production" title="HFT & Ultra-Low-Latency Systems: User-Space Busy-Spin (_mm_pause) vs. Futex Sleep">
                In High-Frequency Trading (HFT) order-book engines, market-data feed handlers, and{' '}
                <strong>DPDK</strong> (Data Plane Development Kit — kernel-bypass networking) packet pipelines, waking a
                thread from a Linux sleep syscall (<code>futex(FUTEX_WAIT)</code>, Section 5.3.2) incurs{' '}
                <strong>2–15 µs of tail latency</strong> (syscall entry, scheduler runqueue placement, cross-core{' '}
                <strong>reschedule IPI</strong> [Inter-Processor Interrupt], exiting hardware power-saving{' '}
                <strong>CPU C-states</strong> like C1/C6 back to active C0, and cold L1/L2 caches) — an eternity when
                wire-to-wire budgets are under <strong>1 µs</strong>!
                <br />
                Instead, HFT engines dedicate isolated physical cores via Linux boot flags (<code>isolcpus</code> to
                remove cores from the general scheduler, <code>nohz_full</code> to suppress periodic timer ticks,{' '}
                <code>irqbalance</code> disabled, C-states locked to C0) and communicate via lock-free SPSC ring
                buffers with user-space busy-spin loops calling <code>_mm_pause()</code> (x86-64) or{' '}
                <code>yield</code>/<code>wfe</code> (ARM64) — achieving <strong>~40–90 ns</strong> core-to-core
                handoff latency at the explicit cost of 100% dedicated CPU utilization and power. General-purpose
                multi-tenant servers cannot burn 100% CPU while idle, so they rely on adaptive spinning +{' '}
                <code>futex</code> blocking!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Empirical Studies of Competitive Spinning for a Shared-Memory Multiprocessor',
              authors: 'Anna R. Karlin, Kai Li, Mark S. Manasse, & Susan Owicki',
              venue: 'ACM SOSP',
              year: 1991,
            },
          ],
        },
        {
          id: 'condition-variables-monitors-mesa-vs-hoare',
          title: 'Condition Variables & Monitors: Why while (!ready) Beats if (!ready)',
          subtitle: 'Locks provide mutual exclusion; Condition Variables let threads sleep efficiently until shared state becomes true — trace the Mesa race live.',
          tag: 'Monitors & Sequence',
          takeaway: 'Always guard cond_wait() in a while (!cond) loop: under Mesa semantics, another thread can steal the condition before you run — and OS wakeups can be spurious.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Why if (count == 0) Breaks Under Mesa Semantics (Lampson & Redell 1980)"
                actors={[
                  { id: 'consA', label: 'Consumer A', sublabel: 'Sleeps first' },
                  { id: 'mutex', label: 'Mutex + CV', sublabel: 'Monitor (count=0)' },
                  { id: 'prod', label: 'Producer', sublabel: 'Pushes 1 item' },
                  { id: 'consB', label: 'Consumer B', sublabel: 'Barge-in thread' },
                ]}
                steps={[
                  {
                    from: 'consA',
                    to: 'mutex',
                    label: 'lock(&m); while (count==0) cond_wait(&cv, &m)',
                    detail: 'Consumer A finds count==0 and calls cond_wait(), atomically releasing m and sleeping on the CV wait queue so no signal can be lost.',
                    cost: 'count = 0',
                  },
                  {
                    from: 'prod',
                    to: 'mutex',
                    label: 'lock(&m); push(); cond_signal(&cv); unlock(&m)',
                    detail: 'Producer pushes 1 item (count=1) and calls cond_signal(&cv). Under Mesa semantics, Consumer A becomes RUNNABLE — it does NOT immediately run with m!',
                    cost: 'count = 1',
                  },
                  {
                    from: 'consB',
                    to: 'mutex',
                    label: 'BARGE IN: lock(&m); buf_pop(); unlock(&m)',
                    detail: 'Before Consumer A is scheduled and re-acquires m, newly arrived Consumer B grabs m, pops the sole item (count=0), and unlocks!',
                    cost: 'count = 0!',
                    kind: 'fault',
                  },
                  {
                    from: 'mutex',
                    to: 'consA',
                    label: 'cond_wait() returns with m locked — RE-CHECK!',
                    detail: 'Consumer A re-acquires m and resumes. With if (count == 0), it would pop an EMPTY buffer! With while (count == 0), it safely sees count==0 (or a spurious wakeup) and goes back to sleep.',
                    cost: 'while() saves!',
                    kind: 'return',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                    Canonical Monitor Pattern (POSIX / Linux / Rust / Java)
                  </div>
                  <div className="mono" style={{ fontSize: '0.72rem', background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, lineHeight: 1.45 }}>
                    mutex_lock(&amp;m);<br />
                    <strong style={{ color: 'var(--ok)' }}>while (count == 0)</strong> cond_wait(&amp;not_empty, &amp;m);<br />
                    item = buf_pop(); cond_signal(&amp;not_full); mutex_unlock(&amp;m);
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                    Hoare (1974) vs. Mesa (1980) &amp; Spurious Wakeups
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>Hoare</strong> transfers lock + CPU instantaneously on <code>signal()</code> (at high context-switch cost). Real OSes use <strong>Mesa</strong> + allow <strong>spurious wakeups</strong> (signals/futex races), making <code>while (!ready)</code> mandatory.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['condition variable', 'monitor', 'cond_wait', 'atomic unlock and sleep', 'Mesa semantics', 'Hoare semantics', 'spurious wakeup', 'bounded buffer'],
          notes: (
            <>
              <p>
                Why does <code>cond_wait(&amp;cv, &amp;m)</code> require passing the mutex <code>&amp;m</code> as a
                parameter?
              </p>
              <ul>
                <li>
                  <strong>Preventing the Sleep/Signal Lost Wakeup:</strong> Imagine if you manually called{' '}
                  <code>mutex_unlock(&amp;m)</code> and <em>then</em> <code>sleep(&amp;cv)</code>. Between those two
                  lines, the Producer could acquire <code>m</code>, push an item, call <code>cond_signal(&amp;cv)</code>{' '}
                  (nobody is sleeping yet — signal evaporates!), and unlock. Then the Consumer calls{' '}
                  <code>sleep(&amp;cv)</code> and sleeps <strong>forever</strong>!
                </li>
                <li>
                  <code>cond_wait(&amp;cv, &amp;m)</code> fuses enqueueing onto the wait queue and releasing{' '}
                  <code>m</code> into one indivisible operation (and transparently re-acquires <code>m</code> before
                  returning to the caller).
                </li>
                <li>
                  <strong>Why separate <code>not_empty</code> and <code>not_full</code> condition variables?</strong>{' '}
                  Using a single shared CV causes a Consumer’s <code>signal()</code> to accidentally wake another
                  sleeping Consumer instead of a Producer — leading to a deadlock where everyone sleeps! Always use
                  distinct CVs for distinct wait predicates (or <code>cond_broadcast()</code>).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Monitors: An Operating System Structuring Concept',
              authors: 'C. A. R. Hoare',
              venue: 'Communications of the ACM',
              year: 1974,
            },
            {
              label: 'Experience with Processes and Monitors in Mesa',
              authors: 'Butler W. Lampson & David D. Redell',
              venue: 'Communications of the ACM',
              year: 1980,
            },
          ],
        },
        {
          id: 'semaphores-vs-mutexes',
          title: 'Semaphores vs. Mutexes: Counting & Signaling vs. Strict Ownership',
          subtitle: 'A semaphore is NOT just a “fancy mutex” — understanding the ownership distinction explains why Priority Inheritance works on mutexes but fails on semaphores.',
          tag: 'Primitives Comparison',
          fragments: 1,
          takeaway: 'Semaphores coordinate N-slot resource pools and cross-thread signaling (no owner); Mutexes enforce mutual exclusion with strict owner-only unlock.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Counting Semaphore — Dijkstra’s P() &amp; V() (1965)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.45rem 0.6rem', borderRadius: 6, fontSize: '0.74rem', lineHeight: 1.5, marginBottom: '0.45rem' }}>
                      P(S) / sem_wait(S):  <span style={{ color: 'var(--text-muted)' }}>// Proberen (test/down)</span><br />
                      &nbsp;&nbsp;S.count--; if (S.count &lt; 0) sleep(S.q);<br />
                      V(S) / sem_post(S):  <span style={{ color: 'var(--text-muted)' }}>// Verhogen (inc/up)</span><br />
                      &nbsp;&nbsp;S.count++; if (S.count &lt;= 0) wake_one(S.q);
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Integer counter (N ≥ 0):</strong> Tracks available permits (e.g., <code>N = 16</code> DB connections or buffer slots).</li>
                      <li><strong>No ownership:</strong> Thread A (or an IRQ handler!) can call <code>V()</code> to wake Thread B blocked in <code>P()</code> — ideal for <strong>cross-thread signaling</strong> (init <code>S = 0</code>).</li>
                      <li><strong>Remembers signals:</strong> Calling <code>V()</code> before <code>P()</code> increments count to <code>1</code> so the signal is never lost!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Mutex — Strict Ownership Mutual Exclusion
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.45rem 0.6rem', borderRadius: 6, fontSize: '0.74rem', lineHeight: 1.5, marginBottom: '0.45rem' }}>
                      mutex_lock(&amp;M):   <span style={{ color: 'var(--text-muted)' }}>// sets M.owner = current</span><br />
                      &nbsp;&nbsp;/* Exclusive Critical Section */<br />
                      mutex_unlock(&amp;M): <span style={{ color: 'var(--text-muted)' }}>// asserts M.owner == current!</span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Strict owner-only unlock:</strong> ONLY the thread that acquired <code>M</code> is legally allowed to release <code>M</code>!</li>
                      <li><strong>Enables Priority Boosting:</strong> Knowing <code>M.owner</code> lets the kernel raise a low-priority holder’s priority when a high-priority thread blocks (Priority Inheritance, Section 5.3.3).</li>
                      <li><strong>Enables Adaptive Spinning &amp; Debugging:</strong> Kernel checks if the known owner is actively running on a CPU before sleeping (Section 5.3.3) and catches self-deadlocks immediately.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Property</th>
                      <th>Mutex (<code>struct mutex</code> / <code>pthread_mutex_t</code>)</th>
                      <th>Counting Semaphore (<code>sem_t</code> / <code>struct semaphore</code>)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 650 }}>Primary Use Case</td>
                      <td>Mutual exclusion around shared state</td>
                      <td>Resource pool throttling (<em>N</em> slots) &amp; producer→consumer signaling</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 650 }}>Unlock / Post Rule</td>
                      <td style={{ color: 'var(--accent)' }}>Same thread that locked MUST unlock</td>
                      <td style={{ color: 'var(--teal)' }}>Any thread (or interrupt handler via <code>up()</code>) may signal</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 650 }}>Priority Inheritance</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 650 }}>Supported (owner TID is known!)</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 650 }}>Impossible (kernel cannot know which thread will call <code>V()</code>!)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          terms: ['semaphore', 'Dijkstra P and V', 'counting semaphore', 'binary semaphore', 'mutex ownership', 'priority inheritance', 'signaling'],
          notes: (
            <>
              <p>
                Early Linux (2.0–2.6.15) famously used binary semaphores (<code>DECLARE_MUTEX</code>) everywhere in
                place of dedicated mutexes. In Linux 2.6.16 (2006), Ingo Molnar introduced a dedicated{' '}
                <code>struct mutex</code> subsystem specifically because <strong>strict ownership semantics</strong>{' '}
                unlocked optimizations impossible with semaphores:
              </p>
              <ul>
                <li>
                  <strong>Adaptive spinning:</strong> Checking <code>owner-&gt;on_cpu</code> requires knowing who the
                  owner is (Section 5.3.3).
                </li>
                <li>
                  <strong>Priority Inheritance (<code>rt_mutex</code> / <code>FUTEX_LOCK_PI</code>):</strong> If a
                  semaphore has count <code>0</code>, the OS has no idea <em>which</em> thread is supposed to call{' '}
                  <code>V()</code> next, so it cannot boost anyone’s priority!
                </li>
                <li>
                  <strong>Linux <code>struct completion</code>:</strong> For one-shot cross-thread signaling (“wait until
                  DMA or worker thread finishes”), modern Linux prefers <code>wait_for_completion()</code> /{' '}
                  <code>complete()</code> over raw semaphores.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Cooperating Sequential Processes (EWD-123)',
              authors: 'Edsger W. Dijkstra',
              venue: 'Technological University Eindhoven',
              year: 1965,
            },
          ],
        },
      ],
    },
    {
      id: 'wait-queues-and-drepper-futex',
      number: '5.3.2',
      title: 'Wait Queues, Lost-Wakeup Dekker Invariant & Drepper’s 3-State Futex',
      depth: 'mechanism',
      summary:
        'How Linux wait queues put threads to sleep off the runqueue, stepping live through the hardware store-buffer lost-wakeup race, how futexes split fast user-space atomics from on-demand kernel wait queues, and Ulrich Drepper’s 3-state futex mutex.',
      prerequisites: ['Section 5.1.2 (Store Buffers & smp_mb)', 'Section 5.3.1 (Spin vs. Block)'],
      terms: ['wait queue', 'wait_queue_head_t', 'TASK_INTERRUPTIBLE', 'lost wakeup', 'Dekker invariant', 'set_current_state', 'smp_store_mb', 'futex', 'futex_hash_bucket', '3-state mutex', 'FUTEX_WAIT_PRIVATE', 'FUTEX_WAKE_PRIVATE', 'FUTEX_CMP_REQUEUE'],
      slides: [
        {
          id: 'kernel-wait-queue-anatomy',
          title: 'How Kernel Wait Queues Put Threads to Sleep (and Why Lost Wakeups Happen)',
          subtitle: 'Sleeping is NOT magic — it is a two-step handshake between a task’s scheduler state and a linked list of waiting threads.',
          tag: 'Kernel Mechanism',
          takeaway: 'Always publish TASK_INTERRUPTIBLE (with smp_store_mb) BEFORE re-checking the condition and calling schedule() — otherwise a concurrent wakeup can evaporate!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <WaitQueueAnatomySvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    The 4-Line Kernel Wait Pattern (wait_event)
                  </div>
                  <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.45rem 0.6rem', borderRadius: 6, fontSize: '0.73rem', lineHeight: 1.5 }}>
                    prepare_to_wait(&amp;wq, &amp;entry, TASK_INTERRUPTIBLE);<br />
                    <span style={{ color: 'var(--text-muted)' }}>// sets state=SLEEPING + smp_store_mb()!</span><br />
                    if (!cond) schedule(); <span style={{ color: 'var(--text-muted)' }}>// leaves CPU runqueue</span><br />
                    finish_wait(&amp;wq, &amp;entry);
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Checking cond BEFORE Sleeping Causes a Deadlock
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    If Sleeper tests <code>if (!cond)</code> <em>before</em> setting <code>TASK_INTERRUPTIBLE</code>,
                    Waker can set <code>cond = 1</code> and call <code>try_to_wake_up()</code> in between — seeing
                    Sleeper still <code>TASK_RUNNING</code> and doing nothing! Even when ordered correctly in C, CPU
                    store buffers can still reorder them — simulated live on the next slide!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['wait_queue_head_t', 'wait_queue_entry_t', 'TASK_RUNNING', 'TASK_INTERRUPTIBLE', 'TASK_UNINTERRUPTIBLE', 'set_current_state', 'smp_store_mb', 'try_to_wake_up'],
          notes: (
            <>
              <p>
                When a thread blocks in Linux (waiting on a mutex, pipe, socket, or disk I/O), the kernel removes its{' '}
                <code>task_struct</code> from the CPU’s scheduler runqueue (<code>ON_RQ → off RQ</code>) so it consumes{' '}
                <strong>0% CPU</strong> while parked on a <code>wait_queue_head_t</code> doubly linked list:
              </p>
              <ul>
                <li>
                  <strong><code>TASK_INTERRUPTIBLE</code> (S-state in <code>ps</code>/<code>top</code>):</strong>{' '}
                  Sleeper wakes up either when Waker calls <code>wake_up()</code> OR if a POSIX signal (like{' '}
                  <code>SIGINT</code> / <code>SIGKILL</code>) arrives.
                </li>
                <li>
                  <strong><code>TASK_UNINTERRUPTIBLE</code> (D-state in <code>ps</code>/<code>top</code>):</strong>{' '}
                  Ignores signals — used for short, non-abortable disk/NFS I/O waits. (A process stuck in D-state
                  cannot even be killed with <code>kill -9</code> until the underlying I/O completes!)
                </li>
                <li>
                  <strong>Why <code>set_current_state()</code> uses <code>smp_store_mb()</code>:</strong> Publishing{' '}
                  <code>current-&gt;__state = TASK_INTERRUPTIBLE</code> must drain out of Core 0’s store buffer{' '}
                  <em>before</em> Core 0 reads <code>cond</code> — let’s step through that exact hardware race in our
                  interactive lab next!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'dekker-wait-queue-lab',
          title: 'Interactive Lab: Wait-Queue Lost-Wakeup & Store-Buffer Reordering',
          subtitle: 'Toggle smp_mb() OFF vs. ON and step through the Sleeper/Waker race to see why x86-TSO store buffers cause permanent deadlocks without a full barrier.',
          tag: 'Flagship Interactive Lab',
          takeaway: 'Every sleep/wake protocol obeys Dekker’s pattern: Sleeper writes state THEN reads cond; Waker writes cond THEN reads state — BOTH require smp_mb().',
          visual: <DekkerWaitQueueLab />,
          terms: ['lost wakeup', 'store buffer', 'smp_mb()', 'set_current_state', 'smp_store_mb', 'try_to_wake_up'],
          notes: (
            <>
              <p>
                Notice how this kernel synchronization bug is <strong>literally identical</strong> to the x86-TSO
                Dekker store-buffer litmus test from Section 5.1.2, mapped onto real scheduler variables:
              </p>
              <ul>
                <li>
                  <strong>Sleeper (Core 0):</strong> <code>set_current_state(TASK_INTERRUPTIBLE)</code> is defined in
                  Linux as <code>smp_store_mb(current-&gt;__state, TASK_INTERRUPTIBLE)</code>. On x86-64,{' '}
                  <code>smp_store_mb()</code> compiles to a single <code>xchg</code> instruction (implicit{' '}
                  <code>LOCK</code> prefix = full memory barrier), guaranteeing the store to{' '}
                  <code>current-&gt;__state</code> drains to coherent memory <em>before</em> Sleeper tests{' '}
                  <code>if (!cond)</code>.
                </li>
                <li>
                  <strong>Waker (Core 1):</strong> After updating <code>cond = 1</code>, <code>wake_up()</code> →{' '}
                  <code>try_to_wake_up()</code> executes a full barrier (<code>smp_mb__before_spinlock()</code> /{' '}
                  <code>smp_mb()</code>) <em>before</em> reading <code>p-&gt;__state</code>.
                </li>
                <li>
                  <strong>What if Sleeper reads <code>cond</code> BEFORE setting <code>SLEEPING</code>?</strong>{' '}
                  Even with a barrier, testing <code>cond</code> first causes a classic software TOCTOU race: Core 0
                  sees <code>cond == 0</code>, Core 1 sets <code>cond = 1</code> and runs <code>wake_up()</code>{' '}
                  (sees Core 0 still <code>RUNNING</code>, does nothing!), and then Core 0 sets <code>SLEEPING</code>{' '}
                  and calls <code>schedule()</code> forever! Always publish <code>SLEEPING</code> first, barrier,
                  then re-check <code>cond</code>!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Memory Barriers — Sleep and Wake-up Functions',
              authors: 'Linux Kernel Documentation (Documentation/memory-barriers.txt)',
              note: 'Formal proof of the set_current_state() / try_to_wake_up() Dekker pairing.',
            },
          ],
        },
        {
          id: 'futex-architecture-2-vs-3-state',
          title: 'Futex Architecture: Splitting Fast User-Space Atomics from Slow Kernel Wait Queues',
          subtitle: 'Old OS mutexes paid a ~1–3 µs kernel syscall on EVERY lock and unlock. Linux futexes stay 100% in user space unless two threads actually collide.',
          tag: 'System Architecture',
          takeaway: 'A futex pairs a 32-bit user-space word with an on-demand kernel hash-bucket wait queue — and needs 3 states (0/1/2) so uncontended unlock skips syscalls too.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FutexArchitectureSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why a Naive 2-State Futex (0 = free, 1 = locked) Still Fails
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    With only <code>0</code> and <code>1</code>, uncontended <code>lock()</code> is fast (CAS{' '}
                    <code>0 → 1</code>), <strong>but <code>unlock()</code> has no idea whether anyone is sleeping in
                    the kernel!</strong> So <code>unlock()</code> must conservatively call{' '}
                    <code>futex(FUTEX_WAKE)</code> on <strong>EVERY single unlock</strong> — throwing away half the
                    fast path!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    The 3-State Solution (0 = free, 1 = locked-alone, 2 = contended)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Adding state <code>2</code> (“locked, waiters may be sleeping”) lets <code>unlock()</code> check
                    the old value: if <code>1 → 0</code>, return immediately in user space (~5 ns,{' '}
                    <strong>zero syscalls</strong>)! Call <code>FUTEX_WAKE</code> <em>only</em> when unlocking from{' '}
                    <code>2</code> — as we trace line-by-line next!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['futex', 'Fast Userspace Mutex', 'futex_hash_bucket', '-EAGAIN', '2-state vs 3-state futex', 'FUTEX_WAIT', 'FUTEX_WAKE'],
          notes: (
            <>
              <p>
                Notice the two architectural breakthroughs of Linux <code>futex(2)</code> (Franke, Russell, &amp;
                Kirkwood, OLS 2002) shown in the Ring 3 / Ring 0 split diagram above:
              </p>
              <ol>
                <li>
                  <strong>Zero kernel memory for idle locks:</strong> A program can allocate 10 million{' '}
                  <code>pthread_mutex_t</code> objects in RAM without allocating a single byte in kernel space — the
                  kernel only creates a transient wait-queue entry inside a global <code>futex_hash_bucket[]</code>{' '}
                  while a thread is <em>actively sleeping</em> on that address!
                </li>
                <li>
                  <strong>Why 2 states fail on unlock:</strong> With only <code>0</code> (free) and <code>1</code>{' '}
                  (locked), an uncontended <code>lock()</code> stays in user space (<code>CAS 0 → 1</code>), yet{' '}
                  <code>unlock()</code> cannot tell whether a second thread is asleep in a kernel{' '}
                  <code>futex_hash_bucket</code> — forcing an expensive <code>FUTEX_WAKE</code> syscall on every
                  single unlock.
                </li>
                <li>
                  <strong>How state 2 restores zero-syscall unlocks:</strong> Contended waiters transition the word to{' '}
                  <code>2</code> (“locked, waiters may sleep”). An uncontended holder sees <code>1 → 0</code> and
                  returns in ~5 ns in Ring 3; only unlocking from <code>2</code> crosses into Ring 0 to wake a waiter.
                </li>
                <li>
                  <strong>Atomic check-and-sleep eliminates lost wakeups:</strong> Inside{' '}
                  <code>futex(addr, FUTEX_WAIT, expected)</code>, the kernel hashes <code>(mm_struct, user_va)</code>{' '}
                  to its bucket, locks the bucket spinlock, and re-reads <code>*addr</code>. If the holder already
                  unlocked before the waiter entered Ring 0 (<code>*addr != expected</code>), the syscall immediately
                  returns <code>-EAGAIN</code> instead of sleeping forever!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'drepper-3-state-futex',
          title: 'Ulrich Drepper’s 3-State Futex Mutex & FUTEX_CMP_REQUEUE',
          subtitle: 'Step through how Linux pthread_mutex_t achieves ~5 ns uncontended lock/unlock with ZERO syscalls, falling back to the kernel ONLY on contention.',
          tag: 'Code Walkthrough',
          takeaway: 'A 3-state futex (0=free, 1=locked-alone, 2=locked-contended) avoids kernel syscalls on BOTH uncontended lock AND uncontended unlock.',
          visual: (
            <CodeWalkthrough
              title="3-State User-Space Mutex Built on Linux futex(2)"
              filename="futex_mutex.c"
              language="c"
              code={FUTEX_MUTEX_CODE}
              steps={[
                {
                  title: 'Uncontended Lock Fast Path (0 → 1)',
                  tag: 'Zero Syscalls',
                  lines: [7, 8, 9],
                  explanation:
                    'A single atomic CAS tries 0 → 1 in user space. If the mutex was free, lock() returns immediately in ~5–10 ns — the Linux kernel never even learns this mutex exists!',
                },
                {
                  title: 'Contended Slow Path: Mark State = 2',
                  tag: 'Contention Bit',
                  lines: [11, 12],
                  explanation:
                    'Why do we need state 2 in addition to 0 and 1? With only 2 states (0/1), unlock() would never know whether any thread is sleeping and would have to invoke futex_wake() on EVERY unlock! Setting state = 2 signals unlock() that waiters exist.',
                },
                {
                  title: 'Atomic Check-and-Sleep in Kernel (FUTEX_WAIT_PRIVATE)',
                  tag: 'Lost-Wakeup Safe',
                  lines: [14, 15, 16],
                  explanation:
                    'Inside the kernel, futex_wait(val, 2) hashes the virtual address into a kernel futex_hash_bucket, locks its bucket spinlock, and re-checks (*val == 2). If the holder already unlocked (*val == 0) before we arrived, futex_wait returns -EAGAIN immediately instead of sleeping forever!',
                },
                {
                  title: 'Critical Post-Wakeup Transition: xchg(val, 2)',
                  tag: 'Drepper’s Subtle Bug Fix',
                  lines: [17, 18],
                  explanation:
                    'When woken from futex_wait(), the thread MUST acquire the lock using xchg(val, 2) — NOT cmpxchg(0, 1)! Why? Because unlock set *val = 0 and woke only ONE thread; if another waiter is still asleep, setting 1 would cause the new owner to skip futex_wake() on unlock and strand the second waiter forever!',
                },
                {
                  title: 'Uncontended vs. Contended Unlock',
                  tag: 'Zero-Syscall Unlock',
                  lines: [22, 23, 24, 25, 26, 27],
                  explanation:
                    'fetch_sub(1) turns 1 → 0 and returns old value 1: fast path returns in user space with ZERO syscalls! If old value was 2, waiters may be sleeping: store 0 (release) and issue futex_wake_private(val, 1) to wake exactly one waiter.',
                },
              ]}
            />
          ),
          terms: ['futex', 'Drepper 3-state mutex', 'FUTEX_WAIT_PRIVATE', 'FUTEX_WAKE_PRIVATE', 'FUTEX_CMP_REQUEUE', 'futex_hash_bucket', 'thundering herd'],
          notes: (
            <>
              <p>
                Introduced in Linux 2.5 (Franke, Russell, &amp; Kirkwood, OLS 2002), a <strong>Futex</strong>{' '}
                (<em>Fast Userspace Mutex</em>) is simply an aligned 32-bit integer in user memory paired with a
                kernel wait-queue hash table keyed by the word’s address. Passing <code>FUTEX_*_PRIVATE</code> tells
                the kernel the futex is process-private (not shared across <code>mmap</code> processes), allowing
                fast keying by <code>(mm_struct, user_va)</code> instead of taking the address-space{' '}
                <code>mmap_lock</code>/page refcounts (Chapter 4) to derive a physical/inode key!
              </p>
              <Callout kind="production" title="Eliminating Condition-Variable Thundering Herds with FUTEX_CMP_REQUEUE">
                Consider <code>pthread_cond_broadcast()</code> with 64 threads waiting on a condition variable paired
                with mutex <code>M</code>. Naive implementations call <code>FUTEX_WAKE(cond, 64)</code>: all 64
                threads wake up, immediately call <code>mutex_lock(&amp;M)</code>, 1 thread wins <code>M</code>, and
                the other 63 immediately re-enter the kernel via <code>FUTEX_WAIT(&amp;M)</code> — wasting 126
                useless context switches!
                <br />
                Instead, <code>glibc</code> calls <strong><code>FUTEX_CMP_REQUEUE(cond, 1, 63, &amp;M, expected_seq)</code></strong>:
                the kernel wakes <strong>exactly 1 thread</strong> and silently moves the remaining 63 wait-queue
                entries from <code>cond</code>’s bucket directly onto <code>M</code>’s kernel wait queue — zero
                spurious wakeups!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Futexes Are Tricky',
              authors: 'Ulrich Drepper',
              venue: 'Red Hat Technical Paper',
              year: 2011,
              note: 'Definitive walkthrough of why 2-state futexes fail and how the 3-state futex mutex works.',
            },
            {
              label: 'Fuss, Futexes and Furwocks: Fast Userlevel Locking in Linux',
              authors: 'Hubertus Franke, Rusty Russell, & Matthew Kirkwood',
              venue: 'Ottawa Linux Symposium (OLS)',
              year: 2002,
            },
          ],
        },
      ],
    },
    {
      id: 'adaptive-mutex-and-futex-extensions',
      number: '5.3.3',
      title: 'Linux Adaptive struct mutex (OSQ Spinning), PI Futexes & Robust Lists',
      depth: 'internals',
      summary:
        'How Linux struct mutex combines MCS-style Optimistic Spinning (OSQ) with handoff fairness, and how FUTEX_LOCK_PI, FUTEX_WAITV, and robust futex lists solve priority inversion, multi-wait, and process crashes.',
      prerequisites: ['Section 5.2.2 (MCS Queues)', 'Section 5.3.2 (Futexes & Wait Queues)'],
      terms: ['struct mutex', 'OSQ', 'optimistic_spin_queue', 'owner->on_cpu', 'MUTEX_FLAG_HANDOFF', 'FUTEX_LOCK_PI', 'priority inversion', 'FUTEX_WAITV', 'set_robust_list', 'EOWNERDEAD'],
      slides: [
        {
          id: 'linux-adaptive-mutex-osq',
          title: 'Linux Kernel Adaptive struct mutex & Optimistic Spinning Queue (OSQ)',
          subtitle: 'Why sleep for 5 µs if the mutex owner is actively running on Core 3 and will unlock in 300 ns? Linux combines fast CAS, MCS-serialized spinning, and fair sleeping.',
          tag: 'Kernel Internals',
          fragments: 2,
          takeaway: 'Linux struct mutex spins ONLY while owner->on_cpu is true, serialized through an MCS-like OSQ so only ONE waiter polls mutex->owner.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Tier 1: Fast Path (Single CAS)
                  </div>
                  <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.4rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.45rem' }}>
                    cmpxchg(&amp;lock-&gt;owner, 0, current)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Linux packs the <code>task_struct *</code> owner pointer (aligned to 8 bytes) AND 3 low status
                    flag bits — <code>WAITERS</code> (sleepers exist), <code>HANDOFF</code> (force next unlock to
                    head waiter), and <code>PICKUP</code> (handoff granted, awaiting waiter pickup) — into one 64-bit{' '}
                    <code>atomic_long_t owner</code>! Uncontended lock/unlock is one atomic CAS.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Tier 2: OSQ Optimistic Spinning
                  </div>
                  <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.4rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.45rem' }}>
                    while (owner-&gt;on_cpu &amp;&amp; !need_resched())
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    If contended, waiters queue on an MCS-based <strong>Optimistic Spin Queue (OSQ)</strong> so only
                    the <em>single</em> head spinner polls <code>lock-&gt;owner</code> (preventing cache-line storms!).
                    The instant <code>owner</code> sleeps, gets preempted (<code>!on_cpu</code>), or{' '}
                    <code>need_resched()</code> triggers, spinners bail out to sleep!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Tier 3: Wait Queue &amp; Handoff
                  </div>
                  <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.4rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.45rem' }}>
                    MUTEX_FLAG_WAITERS | HANDOFF
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Sleepers enqueue on <code>mutex-&gt;wait_list</code>. Normally Linux permits{' '}
                    <strong>lock stealing</strong> (an arriving running thread grabs a freshly released lock
                    immediately instead of waiting for a sleeping thread to wake — avoiding <em>lock convoys</em>, where
                    threads repeatedly sleep and wake in lockstep); if a woken waiter fails to acquire it, it sets{' '}
                    <code>MUTEX_FLAG_HANDOFF</code> so the next unlock assigns ownership strictly via{' '}
                    <code>MUTEX_FLAG_PICKUP</code> — preventing starvation!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['struct mutex', 'atomic_long_t owner', 'OSQ', 'osq_lock', 'owner->on_cpu', 'MUTEX_FLAG_HANDOFF', 'lock stealing'],
          notes: (
            <>
              <p>
                Why does OSQ spinning crush naive sleeping mutexes on modern multi-core Linux workloads (like VFS
                filesystem per-file reader-writer semaphores <code>inode-&gt;i_rwsem</code> [Section 5.4.1] or database
                page locks)?
              </p>
              <ul>
                <li>
                  Most kernel mutexes are held for <strong>&lt; 1 µs</strong> — they only use <code>struct mutex</code>{' '}
                  instead of <code>spinlock_t</code> because some rare slow path inside the critical section{' '}
                  <em>might</em> sleep (e.g., allocating memory or reading from disk).
                </li>
                <li>
                  Checking <code>owner-&gt;on_cpu</code> gives the kernel near-clairvoyant knowledge of Karlin et
                  al.’s spin-vs-block decision: if the owner is actively executing on another core, it will likely
                  unlock within hundreds of nanoseconds; if the owner went to sleep on I/O, <code>owner-&gt;on_cpu</code>{' '}
                  drops to <code>0</code> immediately and the waiter sleeps right away without wasting a single
                  microsecond spinning!
                </li>
                <li>
                  Unlike strict MCS locks, <strong>OSQ supports cancellation</strong>: if a waiting thread mid-queue
                  sees <code>need_resched()</code>, <code>osq_unlock()</code> unlinks itself safely from the middle
                  of the doubly linked per-CPU OSQ chain and yields to the scheduler.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'priority-inversion-and-pi-futex',
          title: 'Priority Inversion & Priority Inheritance (FUTEX_LOCK_PI)',
          subtitle: 'When a low-priority thread holds a lock needed by a high-priority thread, unrelated medium-priority CPU work can starve the high-priority thread indefinitely.',
          tag: 'Real-Time Safety',
          takeaway: 'FUTEX_LOCK_PI stores the owner TID in the futex word so the kernel can temporarily boost L’s priority to H via an in-kernel rt_mutex.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PriorityInversionSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Mars Pathfinder Reset in July 1997
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A low-priority meteorological task (<code>L</code>) held a shared bus mutex needed by the
                    high-priority bus-management task (<code>H</code>). Long medium-priority communications tasks (
                    <code>M_cpu</code>) kept preempting <code>L</code> — blocking <code>H</code> until the watchdog
                    timer rebooted the spacecraft! Enabling VxWorks Priority Inheritance remotely from Earth fixed it.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    How Linux FUTEX_LOCK_PI Keeps a Zero-Syscall Fast Path
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Instead of storing <code>0/1/2</code>, a PI futex stores the <strong>owner’s TID</strong> (CAS{' '}
                    <code>0 → my_tid</code> in user space!). On contention, the waiter enters{' '}
                    <code>futex(FUTEX_LOCK_PI)</code>: the kernel looks up the owner’s <code>task_struct</code> by TID,
                    links an in-kernel <code>rt_mutex</code>, and transitively boosts the owner’s priority until unlock!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['priority inversion', 'unbounded priority inversion', 'priority inheritance', 'FUTEX_LOCK_PI', 'rt_mutex', 'Mars Pathfinder', 'TID'],
          notes: (
            <>
              <p>
                Notice why <strong>Priority Inheritance (PI)</strong> is possible on a <strong>mutex</strong> (or{' '}
                <code>PTHREAD_PRIO_INHERIT</code> PI futex) and <strong>impossible on a semaphore</strong> (recall
                Section 5.3.1): to boost the lock holder’s priority, the kernel must know <em>which thread</em> owns the
                lock! By encoding the owner’s kernel <code>TID</code> directly in the 32-bit PI futex word (with high
                bit <code>FUTEX_WAITERS</code> marking contention), uncontended lock/unlock still stays 100% in user
                space while contended threads trigger transitive priority boosting across nested lock chains (if{' '}
                <code>H</code> waits on <code>M1</code> held by <code>L1</code>, which waits on <code>M2</code> held by{' '}
                <code>L2</code>, Linux boosts <em>both</em> <code>L1</code> and <code>L2</code> to <code>H</code>!).
              </p>
            </>
          ),
          references: [
            {
              label: 'Priority Inheritance Protocols: An Approach to Real-Time Synchronization',
              authors: 'Lui Sha, Ragunathan Rajkumar, & John P. Lehoczky',
              venue: 'IEEE Transactions on Computers',
              year: 1990,
            },
            {
              label: 'Linux Kernel Documentation: Documentation/locking/pi-futex.rst',
              authors: 'Ingo Molnar & Thomas Gleixner',
              note: 'Exact ABI specification of PI futex owner-TID encoding and kernel rt_mutex PI chains.',
            },
          ],
        },
        {
          id: 'production-futex-extensions',
          title: 'FUTEX_WAITV & Crash-Safe Robust Futex Lists (EOWNERDEAD)',
          subtitle: 'Beyond basic lock/unlock, production Linux systems need multi-object waits (games/runtimes) and recovery when a process is SIGKILLed while holding a shared-memory lock.',
          tag: 'Linux ABI Internals',
          fragments: 1,
          takeaway: 'FUTEX_WAITV awaits up to 128 futexes at once, while set_robust_list() + list_op_pending lets the kernel recover locks held by crashed processes via EOWNERDEAD.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RobustFutexListSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Robust Futex Lists (set_robust_list → EOWNERDEAD)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If Process A holds a <code>PTHREAD_PROCESS_SHARED</code> mutex in shared memory (<code>shm</code>)
                      and dies from <code>SIGKILL</code>, Process B would hang forever. Each thread registers a{' '}
                      <strong>Thread-Local Storage (TLS)</strong> <code>robust_list_head</code> +{' '}
                      <code>list_op_pending</code> slot (0 syscalls on lock/unlock!). On <code>do_exit()</code>, Linux
                      walks the list, marks <code>FUTEX_OWNER_DIED</code>, and wakes Process B with{' '}
                      <code>EOWNERDEAD</code> to repair shared state and call <code>pthread_mutex_consistent()</code>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Multi-Object Wait: FUTEX_WAITV (Linux 5.16+ / 6.7+)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Classic <code>futex(FUTEX_WAIT)</code> waits on only <em>one</em> 32-bit address — making Windows{' '}
                      <code>WaitForMultipleObjects()</code> (Wine/Proton/Steam Deck) or Go-style multi-channel{' '}
                      <code>select</code> require costly <code>eventfd</code>s or busy spinning.{' '}
                      <code>futex_waitv()</code> accepts a vector of up to <strong>128</strong> futex entries
                      (8/16/32/64-bit sizes in Linux 6.7+) and wakes the instant <em>any</em> one changes!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['FUTEX_WAITV', 'set_robust_list', 'robust_list_head', 'list_op_pending', 'FUTEX_OWNER_DIED', 'EOWNERDEAD', 'pthread_mutex_consistent'],
          notes: (
            <>
              <p>
                Walk left-to-right through <code>RobustFutexListSvg</code> to see how Linux recovers a{' '}
                <code>PTHREAD_PROCESS_SHARED</code> mutex with zero syscalls on the normal lock/unlock fast path:
              </p>
              <ol>
                <li>
                  <strong>Process A TLS registration (<code>set_robust_list</code>):</strong> Once at thread startup,{' '}
                  <code>glibc</code> gives the kernel the address of this thread’s Thread-Local Storage (TLS){' '}
                  <code>robust_list_head</code>. Whenever Process A acquires or releases a shared-memory (<code>shm</code>)
                  mutex, it links/unlinks the node in user space with two plain TLS pointer writes (zero syscalls!).
                </li>
                <li>
                  <strong>Closing the mid-acquire crash window (<code>list_op_pending</code>):</strong> Suppose Process A
                  is killed by <code>SIGKILL</code> in the tiny 2-instruction gap <em>after</em> its atomic CAS writes
                  its TID into Mutex #2 in <code>shm</code>, but <em>before</em> it links Mutex #2 onto{' '}
                  <code>robust_list_head.list</code>. Setting <code>list_op_pending = &amp;mutex2</code> right before
                  the CAS ensures the kernel always sees that pending lock too!
                </li>
                <li>
                  <strong>Kernel <code>do_exit() → exit_robust_list()</code> recovery:</strong> On process death, the
                  kernel walks both <code>robust_list_head.list</code> (Mutex #1) and <code>list_op_pending</code>{' '}
                  (Mutex #2), sets the <code>FUTEX_OWNER_DIED</code> bit in any futex still owned by the dead TID, and
                  wakes sleeping Process B.
                </li>
                <li>
                  <strong>Process B repairs shared state:</strong> Process B receives <code>EOWNERDEAD</code> from{' '}
                  <code>pthread_mutex_lock()</code>, repairs any half-written shared-memory invariant, and calls{' '}
                  <code>pthread_mutex_consistent()</code> before unlocking so future threads can use the mutex normally.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: Documentation/locking/robust-futexes.rst',
              authors: 'Ingo Molnar & Thomas Gleixner',
              note: 'Exact ABI specification of robust_list_head, list_op_pending, and FUTEX_OWNER_DIED.',
            },
          ],
        },
        {
          id: 'drepper-futex-and-mesa-check',
          title: 'Retrieval Check 1: Diagnosing Drepper’s 3-State Futex Lost-Waiter Bug',
          subtitle: 'Spot the subtle state-machine bug in a custom user-space mutex built on Linux futex(2).',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Staff engineer writes a 3-state futex mutex (0 = free, 1 = locked-alone, 2 = locked-contended). After waking up from futex_wait_private(val, 2), the woken thread tries to re-acquire the lock using CAS(val, 0 → 1) instead of Drepper’s xchg(val, 2). Three threads (A holding, B and C both sleeping in the kernel) contend on the lock."
              prompt="What happens when Thread A unlocks (sets *val = 0 and calls futex_wake(val, 1)) and Thread B wakes up?"
              options={[
                {
                  id: 'a',
                  label: 'Nothing breaks — CAS(0 → 1) is strictly faster than xchg(val, 2) and Thread C will wake automatically when Thread B unlocks',
                  detail: 'Kernel remembers Thread C is still in the bucket wait queue and wakes it without a syscall',
                },
                {
                  id: 'b',
                  label: 'Thread B acquires the lock with *val = 1, forgetting that Thread C is still asleep — so when Thread B unlocks (1 → 0), it skips futex_wake() and strands Thread C sleeping forever!',
                  detail: 'Losing the contention bit (2) breaks the invariant that unlock wakes a waiter whenever sleepers may exist',
                },
                {
                  id: 'c',
                  label: 'Thread B immediately returns -EAGAIN and enters an infinite busy-spin livelock',
                  detail: 'futex_wait rejects state 1 permanently',
                },
                {
                  id: 'd',
                  label: 'Thread B and Thread C both enter the critical section simultaneously, violating Mutual Exclusion',
                  detail: 'CAS(0 → 1) fails to provide atomicity across cores',
                },
              ]}
              correctId="b"
              explanation="When Thread A unlocks from state 2, it sets *val = 0 and wakes ONLY ONE waiter (Thread B). Thread C is still parked in the kernel futex_hash_bucket! Because Thread B cannot know whether other waiters remain asleep, it MUST acquire the lock via atomic_exchange(val, 2) — preserving state 2 so that when Thread B later unlocks, it will call futex_wake(val, 1) to wake Thread C. Replacing xchg(val, 2) with CAS(0 → 1) drops state to 1 and strands Thread C forever!"
            />
          ),
          terms: ['Drepper 3-state futex', 'xchg(val, 2)', 'lost waiter', 'FUTEX_WAKE_PRIVATE'],
          notes: (
            <p>
              This exact subtlety is why Ulrich Drepper titled his famous paper <em>“Futexes Are Tricky”</em>! Pair it
              with the two other ironclad Topic 5.3 invariants: (1) always guard <code>cond_wait()</code> in a{' '}
              <code>while (!ready)</code> loop (Mesa semantics + spurious wakeups, Section 5.3.1), and (2) always pair
              <code>set_current_state(SLEEPING)</code> and <code>wake_up()</code> with full <code>smp_mb()</code>{' '}
              barriers (Dekker invariant, Section 5.3.2).
            </p>
          ),
        },
        {
          id: 'priority-inversion-and-osq-check',
          title: 'Retrieval Check 2: Solving Real-Time Priority Inversion in Production',
          subtitle: 'Choose the right sleeping-lock mechanism when strict priority deadlines meet shared locks.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An embedded robotics controller runs on Linux with 3 threads pinned to Core 0: High-priority control loop H (SCHED_FIFO 80), Medium-priority telemetry encoder M (SCHED_FIFO 50, 100% CPU), and Low-priority sensor reader L (SCHED_FIFO 10). H and L share a sensor buffer lock. Occasionally H misses its 1 ms deadline by 40 ms whenever M is encoding."
              prompt="What is happening, and which synchronization primitive fixes the 40 ms stall?"
              options={[
                {
                  id: 'a',
                  label: 'Classic deadlock — switch to a counting semaphore (sem_t) so priority inheritance can boost L',
                  detail: 'Semaphores track owner TIDs and boost priority automatically',
                },
                {
                  id: 'b',
                  label: 'Unbounded Priority Inversion — replace the lock with a Priority-Inheriting mutex (PTHREAD_PRIO_INHERIT / FUTEX_LOCK_PI) so blocking H boosts L’s priority to 80 above M',
                  detail: 'Owner-TID tracking lets the kernel link an rt_mutex and boost L past M until L releases the lock',
                },
                {
                  id: 'c',
                  label: 'Cache-line false sharing — switch to an adaptive spinning mutex (PTHREAD_MUTEX_ADAPTIVE_NP) so H spins on Core 0 until L finishes',
                  detail: 'Spinning on Core 0 lets L release the lock faster',
                },
                {
                  id: 'd',
                  label: 'Spurious futex wakeups — wrap mutex_lock() in a Mesa while loop',
                  detail: 'Re-checking the mutex state eliminates M’s interference',
                },
              ]}
              correctId="b"
              explanation="This is textbook Unbounded Priority Inversion on Core 0: L holds the lock, H blocks on it, and M (priority 50 > 10) preempts L for 40 ms so L cannot unlock! Spinning on Core 0 (option c) would actually make it a permanent deadlock since H (priority 80) would starve L on the same CPU! Semaphores (option a) have NO owner concept so the kernel cannot know whom to boost. A Priority-Inheriting mutex (FUTEX_LOCK_PI) records L’s TID in the futex word so the instant H blocks, Linux boosts L to priority 80 — preempting M, releasing the lock in microseconds, and handing straight off to H!"
            />
          ),
          terms: ['priority inversion', 'FUTEX_LOCK_PI', 'PTHREAD_PRIO_INHERIT', 'SCHED_FIFO', 'semaphore vs mutex'],
          notes: (
            <p>
              Notice also why adaptive spinning (Linux <code>struct mutex</code> OSQ spinning) never deadlocks in this
              scenario: OSQ checks <code>owner-&gt;on_cpu</code>! Because <code>L</code> is preempted (not running on
              any CPU, <code>owner-&gt;on_cpu == 0</code>), an adaptive spinner bails out to sleep immediately instead of
              burning Core 0. To actually eliminate the delay from <code>M</code>, however, you need{' '}
              <strong>Priority Inheritance</strong> (<code>rt_mutex</code> / <code>FUTEX_LOCK_PI</code>).
            </p>
          ),
        },
      ],
    },
  ],
};
