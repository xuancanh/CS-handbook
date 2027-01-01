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

function LcrqFaaVsCasSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Contended CAS queue serializing all N threads on one tail pointer versus Fetch-and-Add FAAArrayQueue / LCRQ assigning unique ring slots in one round-trip"
    >
      {/* Left: Contended M&S CAS */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Contended CAS Queue (O(N) Wasted RFO Retries)
      </text>

      {['T0', 'T1', 'T2', 'T3'].map((t, idx) => (
        <g key={t} transform={`translate(26, ${48 + idx * 32})`}>
          <rect x="0" y="0" width="44" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="22" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{t}</text>
          <rect x="54" y="0" width="168" height="24" rx="4" fill={idx === 0 ? 'var(--ok-soft)' : 'var(--danger-soft)'} stroke={idx === 0 ? 'var(--ok)' : 'var(--danger-border)'} />
          <text x="138" y="16" textAnchor="middle" fontSize="9.4" fontWeight="650" fontFamily="var(--font-mono)" fill={idx === 0 ? 'var(--ok)' : 'var(--danger)'}>
            {idx === 0 ? 'CAS(&tail) WINS (1/round)' : 'CAS FAILS → retry loop!'}
          </text>
        </g>
      ))}
      <rect x="262" y="54" width="124" height="110" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="324" y="84" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Q-&gt;tail
      </text>
      <text x="324" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        1 cache line
      </text>
      <text x="324" y="122" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        N−1 threads fail
      </text>
      <text x="324" y="140" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        RFO storm!
      </text>

      <rect x="26" y="176" width="360" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="206" y="194" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Throughput collapses as core count scales (32–128 cores)
      </text>

      {/* Right: LCRQ / FAAArrayQueue */}
      <rect x="416" y="10" width="412" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. LCRQ / FAAArrayQueue (Fetch-and-Add Ticket Slots)
      </text>

      <rect x="430" y="46" width="384" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="622" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        idx = FAA(&amp;ring-&gt;tail, 1)  (LOCK XADD / LDADDAL — NEVER FAILS!)
      </text>

      {[
        { slot: 'slot[8]', owner: 'T0 → val A', tone: 'ok' },
        { slot: 'slot[9]', owner: 'T1 → val B', tone: 'ok' },
        { slot: 'slot[10]', owner: 'T2 (slow) → TAKEN!', tone: 'warn' },
        { slot: 'slot[11]', owner: 'T3 → val D', tone: 'ok' },
      ].map((s, idx) => (
        <g key={s.slot} transform={`translate(${430 + idx * 97}, 94)`}>
          <rect
            x="0"
            y="0"
            width="91"
            height="68"
            rx="6"
            fill={s.tone === 'warn' ? 'var(--warn-soft)' : 'var(--accent-soft)'}
            stroke={s.tone === 'warn' ? 'var(--warn)' : 'var(--accent-border)'}
          />
          <text x="45.5" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {s.slot}
          </text>
          <text x="45.5" y="40" textAnchor="middle" fontSize="9" fontWeight="650" fontFamily="var(--font-mono)" fill={s.tone === 'warn' ? 'var(--warn)' : 'var(--accent)'}>
            {s.owner.split(' → ')[0]}
          </text>
          <text x="45.5" y="56" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s.owner.split(' → ')[1]}
          </text>
        </g>
      ))}

      <rect x="430" y="176" width="384" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="622" y="194" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Disjoint slots write in parallel; stalled T2 slot marked TAKEN
      </text>
    </svg>
  );
}

function EbrOomCliffSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="How a single thread stalling while holding an EBR Guard across blocking I/O or CFS throttling freezes global epoch reclamation and drives heap memory to OOM"
    >
      <defs>
        <marker id="oom-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="12" y="12" width="234" height="174" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="129" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        1. Thread T7 Pins Epoch e=42
      </text>
      <rect x="26" y="48" width="206" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="129" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        let guard = epoch::pin();
      </text>
      <text x="129" y="83" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        T7 calls blocking RPC / mutex / CFS pause
      </text>
      <rect x="26" y="106" width="206" height="64" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="129" y="126" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        local_epoch[T7] = 42 (STUCK)
      </text>
      <text x="129" y="144" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        While T7 sleeps, global_epoch
      </text>
      <text x="129" y="159" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        cannot advance past 43!
      </text>

      <line x1="246" y1="99" x2="292" y2="99" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#oom-arr)" />

      <rect x="296" y="12" width="260" height="174" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="426" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Active Workers Keep Retiring
      </text>
      <text x="426" y="56" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        T0..T6 run 500k ops/s retiring nodes
      </text>
      <rect x="312" y="72" width="228" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="426" y="92" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        garbage[e=43]: 1.2M nodes (FROZEN)
      </text>
      <rect x="312" y="112" width="228" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="426" y="132" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        garbage[e=42]: 840k nodes (FROZEN)
      </text>
      <text x="426" y="168" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        0 bytes returned to allocator!
      </text>

      <line x1="556" y1="99" x2="602" y2="99" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#oom-arr)" />

      <rect x="606" y="12" width="222" height="174" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="717" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        3. Container OOM Kill!
      </text>
      <text x="717" y="64" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        RSS climbs linearly
      </text>
      <text x="717" y="84" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        CPU usage stays low
      </text>
      <rect x="622" y="102" width="190" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="717" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Fixes:
      </text>
      <text x="717" y="140" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1. Drop guard before I/O/locks
      </text>
      <text x="717" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        2. Use HP / DEBRA+ / IBR
      </text>
    </svg>
  );
}

export const safeMemoryReclamationSotaTopic: Topic = {
  id: 'safe-memory-reclamation-sota',
  number: '5.2',
  title: 'Safe Memory Reclamation (SMR), FAA Rings & Production Verification',
  summary:
    'Solving the load-to-dereference reclamation paradox: Hazard Pointers (Michael 2004 / C++26), 3-Epoch Reclamation (Fraser 2004 / crossbeam-epoch), IBR/DEBRA+ hybrids, Fetch-and-Add LCRQ rings, and live perf/loom/jemalloc diagnostics.',
  status: 'ready',
  sections: [
    {
      id: 'smr-hazard-pointers-and-ebr',
      number: '5.2.1',
      title: 'Safe Memory Reclamation: Hazard Pointers, EBR & Hybrids',
      depth: 'internals',
      summary:
        'Formalizing the load-to-dereference UAF race, Hazard Pointer seq_cst validation, why 3 epochs suffice in EBR, and the read-fence vs. bounded-garbage trade-off.',
      prerequisites: [
        'Topic 5.1: Treiber Stack, Harris List, ABA hazard, and why DWCAS alone does not prevent Use-After-Free',
        'Chapter 2: x86-TSO store-buffer reordering (SB litmus test) and memory_order_seq_cst fences',
      ],
      terms: [
        'Safe Memory Reclamation (SMR)',
        'Hazard Pointers',
        'Epoch-Based Reclamation (EBR)',
        'Quiescent-State-Based Reclamation (QSBR)',
        'DEBRA+',
        'Interval-Based Reclamation (IBR)',
      ],
      slides: [
        {
          id: 'why-free-fails-in-lock-free',
          title: 'The Reclamation Paradox: Load-to-Dereference Window',
          subtitle: 'Why manual memory management breaks lock-free reads—and the three competing SMR axioms',
          tag: 'Internals · SMR Problem',
          takeaway:
            'Between loading a pointer p = head.load() and dereferencing p->next, another thread can unlink and free(p); every SMR algorithm trades read-side fence cost against bounded garbage.',
          visual: (
            <SequenceDiagram
              title="The Exact Load-to-Dereference Use-After-Free Window (Even With 128-bit DWCAS!)"
              actors={[
                { id: 'r', label: 'Reader T1', sublabel: 'pop() / search()' },
                { id: 'mem', label: 'Node N (0x1000)', sublabel: 'shared heap object' },
                { id: 'w', label: 'Unlinker T2', sublabel: 'pop() + allocator' },
              ]}
              steps={[
                {
                  from: 'r',
                  to: 'mem',
                  label: 'T1 loads pointer p = head.load(acquire) → 0x1000',
                  detail: 'T1 now holds a local register copy of 0x1000, but has NOT yet read N->next or N->val, and has NOT advertised its interest anywhere in shared memory.',
                  cost: 'acquire load',
                },
                {
                  from: 'r',
                  to: 'r',
                  label: 'T1 preempted before dereferencing p->next!',
                  detail: 'A single OS context switch or cache miss leaves T1 sitting on register p = 0x1000.',
                  kind: 'fault',
                },
                {
                  from: 'w',
                  to: 'mem',
                  label: 'T2 unlinks N via CAS & calls free(0x1000)',
                  detail: 'Because T2 has no way to see T1’s private CPU register, T2 assumes N is unreachable and frees it. Allocator may even call madvise(MADV_DONTNEED) or munmap().',
                  cost: '1 CAS + free()',
                },
                {
                  from: 'r',
                  to: 'mem',
                  label: 'T1 wakes up & reads p->next (0x1000 + 8)',
                  detail: 'BOOM: Use-After-Free! T1 reads overwritten allocator metadata, another type’s payload, or triggers SIGSEGV on an unmapped virtual page.',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Every Safe Memory Reclamation (SMR) scheme bridges that gap between{' '}
                <em>reading a pointer</em> and <em>dereferencing it</em>, balancing three competing goals:
              </p>
              <ul>
                <li>
                  <strong>1. Memory Safety:</strong> Never <code>free()</code> (or return to the OS/allocator) a node
                  while any concurrent thread holds a hazardous local reference to it.
                </li>
                <li>
                  <strong>2. Bounded Unreclaimed Garbage:</strong> Even if a thread stalls indefinitely (preempted, CFS
                  throttled, swapped out), total retired-but-unfreed memory stays bounded (ideally{' '}
                  <span className="mono">O(T·K)</span>).
                </li>
                <li>
                  <strong>3. Zero-Fence / Wait-Free Read Fast Path:</strong> Readers should traverse nodes without{' '}
                  <code>seq_cst</code> store-load fences or unbounded retries.
                </li>
              </ul>
              <Callout kind="research" title="Fundamental SMR Trade-Off (Cohen & Petrank SPAA 2015 / Brown PODC 2015)">
                Classical Hazard Pointers achieve bounded garbage at the cost of a per-pointer store-load fence; classical
                EBR achieves zero per-pointer read fences at the cost of unbounded garbage on stalled threads. Modern
                hybrids (DEBRA+, IBR, Hazard Eras) use OS signals or per-node birth/retire intervals to reconcile both.
              </Callout>
            </>
          ),
        },
        {
          id: 'hazard-pointers-internals',
          title: 'Hazard Pointers (Michael 2004; C++26 std::hazard_pointer)',
          subtitle: 'Per-thread single-writer protection slots + mandatory seq_cst store-load fence',
          tag: 'Internals · Hazard Pointers',
          takeaway:
            'Hazard Pointers bound unreclaimed memory to O(T·K) even if threads stall forever—by paying one seq_cst store-load fence per protected pointer load.',
          visual: (
            <CodeWalkthrough
              title="Hazard Pointer Acquire-and-Validate Loop (C++20 / C++26 Pattern)"
              filename="hazard_pointer.cpp"
              language="c"
              code={`Node* protect_load(std::atomic<Node*>& src, std::atomic<Node*>& hp) {
  Node* p = src.load(std::memory_order_relaxed);
  while (true) {
    hp.store(p, std::memory_order_release);         // 1. Publish hazard
    std::atomic_thread_fence(std::memory_order_seq_cst); // 2. Store-Load!
    Node* check = src.load(std::memory_order_acquire);   // 3. Re-validate
    if (check == p) return p;                       // Safe to deref p!
    p = check;
  }
}

void retire(Node* node) {
  tls_retired.push_back(node);
  if (tls_retired.size() >= 2 * total_hp_slots) {
    // Reclaimer must issue seq_cst fence (or seq_cst RMW) after unlinking
    // before scanning hp[] with seq_cst/acquire loads!
    scan_and_reclaim(); // Collect hp[] into sorted/hash set; free unpinned
  }
}`}
              steps={[
                {
                  title: 'Publish pointer into thread-local HP slot',
                  lines: [2, 3, 4],
                  tag: 'Step 1',
                  explanation:
                    'Each thread owns K single-writer atomic HP slots (e.g., K=2 for Harris list prev/curr). The reader announces p to all reclaimers.',
                },
                {
                  title: 'Mandatory seq_cst Store-Load fence (MFENCE / DMB ISH)',
                  lines: [5],
                  tag: 'Critical Barrier',
                  explanation:
                    'On x86-TSO and ARM64, the store hp=p sits in the CPU Store Buffer and could reorder AFTER line 6’s load of src (the Ch 2 SB litmus pattern!). This seq_cst fence drains the store buffer before validation.',
                },
                {
                  title: 'Re-validate src == p before dereference',
                  lines: [6, 7, 8],
                  tag: 'Validation',
                  explanation:
                    'If src still equals p AFTER hp became globally visible, any thread that unlinks p later is guaranteed to observe hp == p during its scan and spare p!',
                },
                {
                  title: 'Amortized O(H) batch retire scan',
                  lines: [11, 12, 13, 14, 15, 16, 17],
                  tag: 'Bounded Garbage',
                  explanation:
                    'Setting batch threshold R = 2·H (where H = T·K) ensures each O(H) scan frees at least H nodes—giving O(1) amortized reclaim cost per retire and strict O(H) memory ceiling! Formally, BOTH reader publication+validation AND reclaimer unlink-then-scan require seq_cst ordering.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why the Asymmetric-Barrier Optimization Exists (<code>sys_membarrier</code>):</strong> On read-heavy
                workloads, paying a hardware <code>MFENCE</code> / <code>DMB ISH</code> on every traversal dominates CPU
                cycles. Linux’s <code>membarrier(MEMBARRIER_CMD_PRIVATE_EXPEDITED)</code> (and Meta’s{' '}
                <code>folly::hazptr</code>) lets readers replace <code>seq_cst</code> with a plain compiler barrier (
                <code>asm volatile("" ::: "memory")</code>) while the infrequent <code>scan_and_reclaim()</code> path
                issues an OS-wide Inter-Processor Interrupt (IPI) memory barrier on active cores! In standard C++20
                without asymmetric barriers, both reader publication/validation and reclaimer unlink-then-scan must form
                a total <code>seq_cst</code> order so neither thread misses the other.
              </p>
              <Callout kind="invariant" title="Dual Guarantee: Safety + No ABA">
                Because a retired node <code>A</code> cannot be freed or reallocated while <code>hp[tid] == A</code>,{' '}
                <code>A</code>’s address can <em>never</em> reappear on the stack or queue while <code>T1</code> holds
                a hazard pointer to it—eliminating ABA for free!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Hazard Pointers: Safe Memory Reclamation for Lock-Free Objects',
              authors: 'Maged M. Michael',
              venue: 'IEEE Transactions on Parallel and Distributed Systems (TPDS)',
              year: 2004,
              note: 'Original HP protocol, amortized O(1) batch threshold R = Ω(H), and strict O(H) bound.',
            },
            {
              label: 'P2530R3: Hazard Pointers for C++26',
              authors: 'Maged M. Michael, Michael Wong, Paul E. McKenney, et al.',
              venue: 'ISO/IEC JTC1/SC22/WG21 (C++26)',
              year: 2023,
              note: 'Standardizes std::hazard_pointer and std::hazard_pointer_obj_base into C++26.',
            },
          ],
        },
        {
          id: 'ebr-epoch-based-reclamation',
          title: 'Epoch-Based Reclamation (Fraser 2004): Why 3 Epochs Suffice',
          subtitle: 'Zero per-node read fences via global 3-epoch rings—and the exact inductive proof',
          tag: 'Internals · EBR Proof',
          takeaway:
            'EBR pays one fence at pin() entry and zero fences per pointer read; 3 epochs (mod 3) suffice because advancing e−1 → e proves no thread remains in e−2.',
          visual: (
            <Derivation
              title="Why EBR Needs 3 Epochs (e, e−1, e−2 mod 3) — Never 2!"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Thread State & Pinning Protocol',
                  tex: '\\text{pin}(t):\\; \\text{active}[t] \\leftarrow \\mathbf{true};\\; \\text{fence}(\\text{seq\\_cst});\\; \\text{epoch}[t] \\leftarrow E_{\\text{global}}',
                  note: 'A thread pays ONE fence when entering the lock-free operation, then traverses arbitrarily many pointers with zero fences before unpinning.',
                },
                {
                  label: 'Why 2 Epochs {0, 1} Break Immediately',
                  tex: 'T_1 \\text{ pins at } E=0;\\; T_2 \\text{ retires } X \\text{ in } E=0, \\text{ flips } E \\to 1 \\text{ (wrong!)}',
                  note: 'With only 2 epochs, nodes retired during E=0 might still be read by T1 inside E=0, yet flipping to E=1 cannot distinguish "old E=0" from "previous E=1" after wrap-around.',
                },
                {
                  label: 'Epoch Advance Condition (Quiescent Observation)',
                  tex: '\\forall t:\\; \\neg\\text{active}[t] \\;\\lor\\; \\text{epoch}[t] = e \\;\\Longrightarrow\\; E_{\\text{global}}: e \\to (e + 1) \\bmod 3',
                  note: 'We advance global epoch from e to e+1 ONLY after every active thread has already observed epoch e.',
                },
                {
                  label: '3-Epoch Safe Reclamation Invariant',
                  tex: 'E_{\\text{global}} = e \\;\\land\\; \\text{all active } t \\text{ at } e \\;\\Longrightarrow\\; \\text{garbage}[(e - 2) \\bmod 3] \\text{ is unreachable!}',
                  note: 'Proof: Every node retired in (e−2) was unlinked before E moved to (e−1). Moving (e−1) → e required every active thread to finish its prior pin() and observe (e−1), so no pointer to (e−2) can exist.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>What About QSBR (Quiescent-State-Based Reclamation)?</strong> Linux kernel{' '}
                <strong>RCU (Read-Copy Update)</strong> and Seastar/DPDK quiescent-state reclaimers go one step further
                than EBR: <code>rcu_read_lock()</code> does not even execute a hardware fence or atomic store on
                preempt-disabled kernels—it relies on the thread scheduler or event loop periodically passing through a
                known <em>quiescent state</em> (context switch, idle loop, syscall return) where zero reader pointers are
                held.
              </p>
              <Callout kind="production" title="Rust crossbeam-epoch Internals">
                <code>crossbeam-epoch</code> uses the 3-epoch ring (plus a pinned bit in each thread’s local epoch
                word). Each <code>pin()</code> increments a thread-local reentrant guard counter; only the outermost{' '}
                <code>pin()</code> executes the <code>SeqCst</code> store-load fence (on x86-64/ARM64), so nested calls
                inside one operation cost ~1 ns. Reclaimers scan participant epochs every 64 pins (<code>COLLECT_STEPS</code>) and
                advance the global epoch when all active threads match.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Practical Lock-Freedom',
              authors: 'Keir Fraser',
              venue: 'University of Cambridge Technical Report UCAM-CL-TR-579',
              year: 2004,
              note: 'Introduces 3-epoch Epoch-Based Reclamation (EBR) for lock-free skiplists and trees.',
            },
          ],
        },
        {
          id: 'smr-latency-and-memory-comparison',
          title: 'SMR Design Space: HP vs. EBR vs. QSBR vs. Hybrids',
          subtitle: 'Read-side traversal cost, stalled-reader garbage bounds, and modern hybrid algorithms',
          tag: 'Internals · Trade-Off Matrix',
          takeaway:
            'No single SMR dominates everywhere: pick HP for strict memory bounds under untrusted stalls, EBR/QSBR for peak read throughput, and IBR/DEBRA+ when you need both.',
          visual: (
            <div className="lab-card">
              <MetricChart
                title="Typical Read-Side Hardware Barrier Cost per Linked-List Node Traversal (ns, ~3 GHz x86-64)"
                defaultScale="linear"
                items={[
                  {
                    label: 'QSBR / Linux RCU (PREEMPT_NONE)',
                    sublabel: 'Compiler barrier only; quiescent state at loop/context switch',
                    value: 0.4,
                    displayValue: '~0.4 ns (0 fences)',
                    tone: 'ok',
                  },
                  {
                    label: 'EBR (crossbeam-epoch)',
                    sublabel: '1 SeqCst at pin(), 0 fences per traversed node',
                    value: 1.0,
                    displayValue: '~1 ns/node (amortized)',
                    tone: 'teal',
                  },
                  {
                    label: 'IBR / Hazard Eras (Hybrid)',
                    sublabel: 'Epoch check + conditional store when epoch advances',
                    value: 2.2,
                    displayValue: '~2 ns/node (rare fence)',
                    tone: 'accent',
                  },
                  {
                    label: 'Standard Hazard Pointers (HP)',
                    sublabel: 'MFENCE / DMB ISH store-load barrier on every pointer load',
                    value: 14.0,
                    displayValue: '~10–18 ns/node',
                    tone: 'warn',
                  },
                ]}
                footnote="Representative single-thread traversal cost on modern x86-64; exact ns depend on L1/L3 hits and whether asymmetric sys_membarrier is enabled for HP."
              />

              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>SMR Scheme</th>
                      <th>Stalled Thread Impact</th>
                      <th>Integration Effort</th>
                      <th>Best Production Fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 650 }}>Hazard Pointers</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Bounded O(T·K)</td>
                      <td>Explicit protect/unprotect per hop</td>
                      <td>C++26 <code>std::hazard_pointer</code>, untrusted stalls</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 650 }}>EBR / QSBR</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 600 }}>Unbounded OOM risk!</td>
                      <td>Drop-in Guard scope (<code>pin()</code>)</td>
                      <td>Rust <code>crossbeam-epoch</code>, short non-blocking ops</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 650 }}>DEBRA+ / IBR / HE</td>
                      <td style={{ color: 'var(--teal)', fontWeight: 600 }}>Bounded (neutralize / interval)</td>
                      <td>Birth/retire epochs or POSIX signals</td>
                      <td>High-throughput trees/queues under oversubscription</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How Hybrids Solve the HP vs. EBR Dilemma:</strong>
              </p>
              <ul>
                <li>
                  <strong>DEBRA+ (Brown, PODC 2015):</strong> Distributed EBR with per-thread amortized scanning plus
                  POSIX signal neutralization (<code>SIGUSR1</code> + restartable checkpoint): if a stalled thread blocks
                  epoch advance too long, a reclaimer sends it a signal forcing it to abort/restart its read cleanly.
                </li>
                <li>
                  <strong>Hazard Eras (Ramalhete &amp; Correia, SPAA 2017) &amp; IBR (Wen et al., PPoPP 2018):</strong>{' '}
                  Tag each node with its <code>birth_epoch</code> and <code>retire_epoch</code>. Readers only publish
                  their active epoch counter (amortizing fences!) and reclaimers free any node whose{' '}
                  <code>[birth, retire]</code> interval does not overlap any reader’s published era.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Reclaiming Memory for Lock-Free Data Structures: There has to be a Better Way',
              authors: 'Trevor A. Brown',
              venue: 'ACM PODC',
              year: 2015,
              note: 'Introduces DEBRA and DEBRA+ bounded-garbage EBR with signal neutralization.',
            },
            {
              label: 'Interval-Based Memory Reclamation',
              authors: 'Haosen Wen, Joseph Izraelevitz, Wentao Cai, H. Alan Beadle, & Michael L. Scott',
              venue: 'ACM SIGPLAN PPoPP',
              year: 2018,
              note: 'Tags nodes with [birth, retire] intervals to bound memory without per-hop fences.',
            },
          ],
        },
        {
          id: 'check-hp-fence-and-ebr-oom',
          title: 'Diagnostic Check: The Missing Store-Load Fence in Hazard Pointers',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          takeaway:
            'Without a seq_cst store-load barrier between publishing hp[tid] = p and re-loading head, x86-TSO store buffers let both threads miss each other—causing Use-After-Free.',
          visual: (
            <CheckQuestion
              scenario="To optimize a Hazard Pointer reader on x86-64, an engineer replaces std::atomic_thread_fence(seq_cst) between hp[tid].store(p, release) and head.load(acquire) with a plain compiler barrier, leaving the reclaimer’s scan using acquire loads."
              prompt="What exact hardware reordering on x86-TSO breaks Hazard Pointer safety here?"
              options={[
                {
                  id: 'a',
                  label: 'hp[tid] store sits in T1’s store buffer while head.load() reads ahead',
                  detail: 'T2 unlinks & scans before hp[tid] drains, freeing p under T1.',
                },
                {
                  id: 'b',
                  label: 'x86-TSO reorders two consecutive loads in T1’s validation check',
                  detail: 'Validation reads head before initial p load enters the L1 cache.',
                },
                {
                  id: 'c',
                  label: 'release store flushes T1’s store buffer and stalls T2 via RFO locks',
                  detail: 'Extra coherence traffic serializes T2 into an unbounded livelock.',
                },
                {
                  id: 'd',
                  label: 'compiler barrier disables 64-bit pointer alignment in malloc()',
                  detail: 'Harris mark bits leak into hp[tid] and corrupt the scan hash set.',
                },
              ]}
              correctId="a"
              explanation="This is the exact Store Buffering (SB) litmus anomaly from Chapter 2! On x86-TSO, a store followed by a load to a different address (hp[tid] = p; check = head;) can execute out of order in hardware because hp[tid] = p buffers in T1’s Store Buffer while head.load() reads from cache. Meanwhile, T2 unlinks p from head (head = next) in its store buffer and scans hp[] before T1’s hp[tid] = p becomes visible—so T1 sees head == p and T2 sees hp[tid] == NULL, causing Use-After-Free!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Tracing the Mutual Blind Spot:</strong> Map this directly onto Chapter 2’s Store Buffering (SB)
                litmus trace: Thread 1 executes <code>hp[tid] = p</code> (a store) followed by <code>check = head</code>{' '}
                (a load to a different variable). On x86-TSO, a plain compiler barrier leaves the hardware free to
                buffer <code>hp[tid] = p</code> in T1’s store buffer while <code>head.load()</code> reads the old cache
                value ahead of it.
              </p>
              <p>
                Simultaneously, Thread 2 unlinks <code>p</code> from <code>head</code> (sitting in T2’s store buffer)
                and scans <code>hp[]</code> before T1’s store drains—concluding nobody protects <code>p</code> and
                freeing it right underneath T1! Every Dekker-style protocol (Hazard Pointers included) requires a true
                store-load barrier (<code>MFENCE</code>/<code>LOCK</code> on x86-64, <code>DMB ISH</code> on ARM64, or
                OS-wide <code>sys_membarrier()</code> on the reclaimer path).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lcrq-allocator-cliffs-and-diagnostics',
      number: '5.2.2',
      title: 'FAA Rings (LCRQ), Allocator Cliffs & Production Verification',
      depth: 'sota',
      summary:
        'Scaling past contended CAS with Fetch-and-Add LCRQ / FAAArrayQueue, debugging stalled-EBR OOM and jemalloc/tcache ABA cliffs, C++26 SMR, and live perf c2c / loom / MIRI verification.',
      prerequisites: [
        'Section 5.2.1: Hazard Pointers, EBR, and SMR trade-offs',
      ],
      terms: [
        'LCRQ (Linked-list Concurrent Ring Queue)',
        'FAAArrayQueue',
        'Fetch-and-Add (FAA)',
        'jemalloc tcache',
        'perf c2c',
        'Rust loom',
      ],
      slides: [
        {
          id: 'lcrq-and-faa-queues',
          title: 'Beyond Contended CAS: LCRQ & FAAArrayQueue (PPoPP 2013)',
          subtitle: 'Replacing O(N) CAS retry storms with hardware Fetch-and-Add tickets across disjoint ring slots',
          tag: 'SOTA · Scalable Queues',
          fragments: 3,
          takeaway:
            'Fetch-and-Add (LOCK XADD / LDADDAL) hands every caller a distinct ring index in one hardware round-trip—turning N-way CAS contention into disjoint slot writes.',
          visual: (
            <div className="lab-card">
              <LcrqFaaVsCasSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Why CAS Queues Collapse</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Michael–Scott’s queue, all <span className="mono">N</span> producers contend on one{' '}
                      <code>tail</code> pointer: at most 1 succeeds per cache-line RTT, leaving{' '}
                      <span className="mono">N−1</span> threads wasting cycles on failed <code>CAS</code> retries.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">FAA Ticket + Stalled Producer</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>FAA(&amp;tail, 1)</code> never fails. If Producer T2 stalls after claiming{' '}
                      <code>slot[10]</code>, a fast dequeuer arriving at <code>10</code> sets{' '}
                      <code>CAS(&amp;slot[10], EMPTY, TAKEN)</code> so T2 later sees <code>TAKEN</code> and retries on a
                      new ticket!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">LCRQ &amp; Unbounded Segments</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>LCRQ</strong> (Morrison &amp; Afek, PPoPP 2013) links bounded ring segments into an
                      unbounded MPMC queue (using <code>DWCAS</code> per slot); <strong>FAAArrayQueue</strong>{' '}
                      (Ramalhete &amp; Correia) uses single-word <code>FAA</code> + <code>CAS</code> on ring nodes
                      reclaimed via HP/EBR!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>LCRQ</code> and <code>FAAArrayQueue</code> sit right at the intersection of Chapter 1
                (Consensus Hierarchy: remember pure <code>Fetch-and-Add</code> only has <code>CN = 2</code>, so wait-free
                MPMC queues still combine <code>FAA</code> for contention-free slot indexing with <code>CAS</code> on
                each individual slot to handle stalled producers!) and Chapter 5’s SMR (retired ring segments are freed
                via Hazard Pointers or EBR).
              </p>
              <Callout kind="research" title="Wait-Free Queues in SOTA (Yang & Mellor-Crummey PPoPP 2016)">
                While LCRQ/FAAArrayQueue are <em>lock-free</em> (a slow producer could repeatedly have its slots marked{' '}
                <code>TAKEN</code>), Yang &amp; Mellor-Crummey’s <strong>WFQueue</strong> (PPoPP 2016) adds a bounded
                helping table so even a preempted producer completes in strictly <em>wait-free</em> bounded steps using
                only single-word <code>FAA</code> and <code>CAS</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Fast Concurrent Queues for x86 Processors',
              authors: 'Adam Morrison & Yehuda Afek',
              venue: 'ACM SIGPLAN PPoPP',
              year: 2013,
              note: 'Introduces LCRQ (Linked Concurrent Ring Queue) using Fetch-and-Add.',
            },
          ],
        },
        {
          id: 'ebr-stalled-reader-oom-and-allocator-cliffs',
          title: 'Production Tuning Cliffs: Stalled-EBR OOM & Allocator Traps',
          subtitle: 'Why textbook lock-free designs explode in containers, jemalloc tcache, and 64-byte cache lines',
          tag: 'SOTA · Production Cliffs',
          fragments: 3,
          takeaway:
            'Never hold an EBR Guard across blocking I/O, mutexes, or CFS-throttled waits, never leave head/tail unpadded, and never ignore jemalloc LIFO tcache ABA amplification.',
          visual: (
            <div className="lab-card">
              <EbrOomCliffSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Cliff 1: Stalled-EBR Guard OOM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Pinning <code>crossbeam_epoch::pin()</code> across an <code>.await</code>, disk read, or mutex
                      freeze-locks <code>global_epoch</code>. In Kubernetes pods with tight <code>cpu.max</code> CFS
                      quotas, one throttled reader can freeze garbage until the OOM killer terminates the pod!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Cliff 2: jemalloc tcache &amp; MADV_DONTNEED
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>jemalloc</code>/<code>tcmalloc</code> per-thread LIFO caches immediately recycle freed
                      addresses (maximizing ABA!). Conversely, background purge (<code>madvise(MADV_DONTNEED)</code>)
                      turns unguarded UAF into zeroed-page corruption or <code>SIGSEGV</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Cliff 3: Cache-Line &amp; 2-Slot Ring Trap</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Co-locating <code>head</code>/<code>tail</code> without <code>alignas(64)</code> /{' '}
                      <code>CachePadded</code> destroys LCRQ/SPSC speed. Also pad <code>LCRQ</code> slot stride or
                      allocate ring buffers per NUMA node to avoid remote DRAM RFO stalls.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Real Operational Postmortem Pattern (Async + EBR Deadlock/OOM):</strong> In Rust async services,
                holding an EBR <code>Guard</code> across an <code>.await</code> is doubly fatal: first,{' '}
                <code>Guard</code> is intentionally <code>!Send</code> in <code>crossbeam-epoch</code> (so multi-threaded
                work-stealing executors like Tokio reject compiling it across <code>.await</code>); second, even on
                single-threaded/local tasks, yielding while pinned lets a stalled future pin the epoch indefinitely!
              </p>
              <Callout kind="pitfall" title="Diagnostic Signature of Stalled-EBR Leaks">
                <code>jemalloc</code> reports rising <code>stats.resident</code> and <code>stats.allocated</code> while
                your application’s logical item count (e.g. map entries) stays flat—and heap profiling (
                <code>jeprof</code>) points to <code>crossbeam_epoch::internal::Local::retire</code> or deferred garbage
                bags rather than live user structs.
              </Callout>
            </>
          ),
        },
        {
          id: 'sota-cpp26-smr-and-live-diagnostics',
          title: 'SOTA (2024–2026) & Live Verification: C++26, Loom, perf c2c',
          subtitle: 'Standardized SMR in C++26 and the exact CLI toolkit to prove lock-free correctness & cache locality',
          tag: 'SOTA · Tooling & Verification',
          takeaway:
            'Combine compile-time/model-checking verification (Rust loom, MIRI, TSan/ASan) with hardware counters (perf c2c HITM, perf stat LLC-load-misses) before shipping lock-free code.',
          visual: (
            <CodeWalkthrough
              title="Staff Practitioner Lock-Free & SMR Verification Pipeline"
              filename="verify_lockfree.sh"
              language="bash"
              code={`# 1. Exhaustive atomic interleaving check (DPOR) + Tree Borrows UB check
RUSTFLAGS="--cfg loom" cargo test --release
MIRIFLAGS="-Zmiri-tree-borrows -Zmiri-strict-provenance" cargo +nightly miri test

# 2. C++26 Hazard Pointers / RCU with TSan + ASan (catches UAF & data races)
clang++ -std=c++26 -O2 -mcx16 -fsanitize=thread,undefined lf_queue.cpp -o lf_tsan
clang++ -std=c++26 -O2 -mcx16 -fsanitize=address,undefined lf_queue.cpp -o lf_asan

# 3. Hardware cache-line bouncing & false sharing (HITM) + LLC misses
perf stat -e cycles,instructions,LLC-load-misses,cache-misses ./lf_bench
perf c2c record -F 60000 -- ./lf_bench && perf c2c report --stdio

# 4. Profile deferred SMR retention (requires jemalloc built with --enable-prof)
MALLOC_CONF="prof:true,lg_prof_interval:30" ./my_service
jeprof --show_bytes --pdf ./my_service jeprof.*.heap > smr_retention.pdf`}
              steps={[
                {
                  title: 'Exhaustive schedule exploration (loom & MIRI)',
                  lines: [1, 2, 3],
                  tag: 'Model Check + UB',
                  explanation:
                    'loom (Ch 10) uses Dynamic Partial Order Reduction to test every valid C++11/Rust atomic interleaving (catching rare ABA & missing fences). MIRI verifies pointer provenance and Use-After-Free.',
                },
                {
                  title: 'C++26 SMR with TSan & ASan sanitizers',
                  lines: [5, 6, 7],
                  tag: 'Sanitizers',
                  explanation:
                    'C++26 standardizes std::hazard_pointer and std::rcu_domain. Compile with -mcx16 (so 128-bit atomics don’t fall back to mutexes!) and run TSan for data races plus ASan to trap immediate UAF.',
                },
                {
                  title: 'Measure false sharing & RFO stalls with perf c2c / stat',
                  lines: [9, 10, 11],
                  tag: 'Live Silicon',
                  explanation:
                    'High LLC (Last-Level Cache) misses or Remote/Local HITM lines in perf c2c report pinpoint contended CAS lines or unpadded head/tail false sharing across cores/NUMA nodes.',
                },
                {
                  title: 'Profile deferred SMR retention with jemalloc & jeprof',
                  lines: [13, 14, 15],
                  tag: 'Memory / OOM',
                  explanation:
                    'Periodic jemalloc heap dumps (built with --enable-prof) plus jeprof expose stalled-EBR garbage bags before a container hits cgroup memory.max.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>2024–2026 Industry Frontier Summary:</strong>
              </p>
              <ul>
                <li>
                  <strong>C++26 Standardized SMR:</strong> Both <code>&lt;hazard_pointer&gt;</code> (<code>P2530</code>)
                  and <code>&lt;rcu&gt;</code> (<code>P2545</code>) enter the C++26 standard library, ending decades of
                  bespoke, subtly buggy ad-hoc reclamation implementations.
                </li>
                <li>
                  <strong>Rust Ecosystem:</strong> <code>crossbeam-epoch</code> remains the workhorse for lock-free
                  maps/queues (<code>crossbeam-skiplist</code>, <code>scc</code>, Ch 7), while newer reclaimers like{' '}
                  <code>seize</code> (used in <code>papaya</code> concurrent hash tables, Ch 7) adopt hybrid batch-based
                  reclamation to reduce stalled-thread memory bloat.
                </li>
                <li>
                  <strong>Lock-Free Resizable Hash Tables (Split-Ordered Lists, Ch 7):</strong> Shalev &amp; Shavit (JACM 2006)
                  build resizable lock-free hash maps on top of Harris’s sorted linked list using bit-reversed keys and
                  sentinel bucket nodes—allowing lock-free table doubling without moving existing nodes.
                </li>
                <li>
                  <strong>Hardware Atomic Evolution:</strong> ARMv8.1 LSE (<code>LDADDAL</code>, <code>CASAL</code>) and
                  x86-64 far atomics make Fetch-and-Add queues (<code>FAAArrayQueue</code> / <code>LCRQ</code>) scale
                  cleanly across 64–192 core cloud CPUs (AWS Graviton4, AMD EPYC Turin).
                </li>
              </ul>
              <Callout kind="invariant" title="SMR Memory-Budget Sizing Formula">
                For Hazard Pointers with batch threshold <span className="mono">R = 2·T·K</span>, retained memory is
                strictly bounded by <span className="mono">2 · T · K · node_bytes</span>. Under stalled EBR, retained
                garbage grows unboundedly as <span className="mono">retire_rate (nodes/s) × stall_sec × node_bytes</span>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'P2545R4: Read-Copy Update (RCU) for C++26',
              authors: 'Paul E. McKenney, Maged M. Michael, Michael Wong, et al.',
              venue: 'ISO/IEC JTC1/SC22/WG21 (C++26)',
              year: 2023,
              note: 'Standardizes std::rcu_domain and std::rcu_obj_base alongside std::hazard_pointer.',
            },
            {
              label: 'Split-Ordered Lists: Lock-Free Extensible Hash Tables',
              authors: 'Ori Shalev & Nir Shavit',
              venue: 'Journal of the ACM (JACM), 53(3), pp. 379–405',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-chapter4-synthesis',
          title: 'Chapter 5 Synthesis Check: 3 AM Lock-Free Production Incident',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          takeaway:
            'Pinned EBR guards held across slow/blocking paths freeze epoch advancement and cause unbounded RSS growth; isolate guards to non-blocking critical sections or switch to HP/IBR.',
          visual: (
            <CheckQuestion
              scenario="A Rust telemetry router stores live routing rules in a lock-free skip list using crossbeam-epoch. During downstream Kafka slowdowns, RSS climbs steadily from 2 GiB to 16 GiB (OOM kill) even though active rule count is constant at 50k and CPU utilization is under 15%."
              prompt="What is the most likely root cause in the reclamation layer, and which fix resolves it cleanly?"
              options={[
                {
                  id: 'a',
                  label: '128-bit DWCAS tag wrap-around; add 64-byte padding around head and tail',
                  detail: 'Tag overflow leaks unlinked nodes while cache bouncing stalls threads.',
                },
                {
                  id: 'b',
                  label: 'Hazard pointer seq_cst fences; disable jemalloc tcache with MADV_DONTNEED',
                  detail: 'Store-load barriers delay retire scans until pages unmap from RSS.',
                },
                {
                  id: 'c',
                  label: 'An EBR Guard is held across Kafka I/O; drop Guard before blocking or use HP',
                  detail: 'One stalled pinned thread blocks global_epoch advance and freezes freeing.',
                },
                {
                  id: 'd',
                  label: 'Harris mark bits leaked into pointers; switch CAS to memory_order_relaxed',
                  detail: 'Marked LSB pointers bypass free() scans and accumulate in local queues.',
                },
              ]}
              correctId="c"
              explanation="In Epoch-Based Reclamation (crossbeam-epoch), calling epoch::pin() inside a request handler and keeping that Guard alive across a slow/blocking downstream Kafka call (or mutex wait) freezes global_epoch progression for the entire process. Active updater threads keep retiring old routing nodes into garbage bags that can never be freed while one pinned thread lags behind—driving steady RSS growth to OOM at low CPU! Scoping the Guard strictly around the non-blocking lookup (copying out an Arc/value and dropping Guard before I/O), or switching to Hazard Pointers / IBR, bounds memory strictly."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Diagnostic Walkthrough of the 3 AM Symptoms:</strong> Notice why the telemetry rules out
                Options A, B, and D: CPU usage is low (&lt; 15%) and logical items stay flat at 50k, so there is no CAS
                contention storm (A), Hazard Pointers are not even in use (B), and marked LSB bits would crash
                immediately on dereference rather than leaking RSS smoothly (D).
              </p>
              <p>
                Only Option C explains rising RSS at near-idle CPU: holding an EBR <code>Guard</code> across slow
                downstream Kafka I/O pins <code>local_epoch[tid]</code>, freezing <code>global_epoch</code> advancement
                while active writers keep adding retired nodes to deferred garbage bags. Inspecting heap profiles via{' '}
                <code>jeprof</code> confirms deferred EBR bags dominating resident memory; dropping the <code>Guard</code>{' '}
                before any I/O or using Hazard Pointers / IBR bounds memory strictly.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
